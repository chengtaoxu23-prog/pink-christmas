/**
 * GestureService — self-hosted webcam + MediaPipe gesture recognition for the
 * pink Christmas site.
 *
 * This module owns exactly three things:
 *   1. loading the self-hosted MediaPipe Tasks Vision runtime + gesture model
 *      lazily (never before `enable()`),
 *   2. requesting / releasing the camera and running the (throttled, 30 fps)
 *      recognition loop,
 *   3. drawing a tasteful champagne-gold 21-point hand skeleton on an overlay
 *      canvas and reporting raw recognition frames / lifecycle status.
 *
 * It deliberately does NOT map gestures to site actions (the main app owns
 * that) and it never uploads, records, or stores camera frames.
 *
 * Asset layout (copied next to the page by the build, resolved from
 * `document.baseURI` so GitHub Pages sub-paths work):
 *   ./assets/gesture/vision_bundle.mjs      (MediaPipe tasks-vision ESM)
 *   ./assets/gesture/gesture_recognizer.task (8 MB hand gesture model)
 *   ./assets/gesture/wasm/vision_wasm_internal.{js,wasm}
 *
 * Public API (named export `GestureService`):
 *   const service = new GestureService({ video, overlay });
 *   await service.enable({ onFrame, onProgress, onStatus });
 *   await service.pause();   // tab hidden: camera stays open, loop stops
 *   await service.resume();  // tab visible: reopen preview, loop restarts
 *   service.disable();       // synchronous, idempotent: releases camera
 *   service.active;          // camera stream is live (ready or paused)
 *   service.ready;           // camera live AND detection loop running
 *
 * Callbacks:
 *   onProgress({ phase: 'model' | 'camera', progress: 0..1, label })
 *   onStatus({ type: 'ready' | 'tracking' | 'lost' | 'stopped' | 'error',
 *              message?, code? })
 *       - `ready`: camera live and the detection loop has started.
 *       - `tracking` / `lost`: transitions only (a hand is seen / has been
 *         absent for LOST_AFTER_FRAMES processed frames). Never per-frame.
 *       - `stopped`: emitted once by `disable()` (or `pagehide`) if a session
 *         was active/initializing.
 *       - `error`: emitted with `code` + `message` on failure. A cancelled
 *         initialization (disable during enable) rejects with code `aborted`
 *         but intentionally does NOT emit an `error` status.
 *   onFrame({ label, score, landmarks, aspect, timestamp })
 *       - Called once per processed frame, including frames with no hand.
 *       - `label` is the MediaPipe category name ('None', 'Closed_Fist',
 *         'Open_Palm', 'Pointing_Up', 'Thumb_Down', 'Thumb_Up', 'Victory',
 *         'ILoveYou') — never remapped here.
 *       - `score` is the top category confidence (0 when there is no hand).
 *       - `landmarks` is the raw, unmirrored MediaPipe 21-point array of
 *         `{x, y, z, ...}` normalized image coordinates (handMath.js expects
 *         raw/unmirrored input), or `null` when no hand is visible.
 *       - `aspect` is videoWidth / videoHeight (falls back to 4/3).
 *       - `timestamp` is a strictly increasing millisecond timestamp.
 *
 * Structured errors: every rejection from `enable()` / `resume()` is an Error
 * with `.code` in ERROR_CODES (`unsupported`, `insecure`, `permission`,
 * `notfound`, `busy`, `model`, `aborted`, `unknown`) and the original
 * DOMException/Error in `.cause` where applicable. Messages are English; the
 * main app localises from `.code`.
 *
 * Design notes / guarantees:
 *   - No camera access and no MediaPipe import until `enable()` is called.
 *   - Camera is requested only after the model is fully prepared.
 *   - A generation token guards every async step: calling `disable()` while
 *     `enable()` is in flight aborts the attempt, and a late-resolving
 *     `getUserMedia` stream is stopped immediately (onLate cleanup), so no
 *     camera track can leak. `enable()` serializes behind an unwinding
 *     cancelled attempt so two sessions never race for the camera.
 *   - `getUserMedia`, model download, module import, recognizer creation,
 *     `video.play()` and first-frame waits all have timeouts and abort on
 *     `disable()`. A stalled permission prompt therefore cannot hang forever.
 *   - Recognizer/module/model bytes are reused across disable/enable cycles;
 *     `disable()` releases the camera/loop/overlay but keeps the loaded model
 *     for a fast re-enable. Page unload frees it.
 *   - GPU delegate is tried first, then CPU. Repeated inference failures
 *     discard the recognizer, prefer CPU on the next `enable()`, release the
 *     camera and surface a `model` error instead of looping on errors.
 *   - `pagehide` releases the camera automatically. `visibilitychange` is NOT
 *     wired here: the main app should call `pause()` / `resume()` so it stays
 *     in control of its own paused state.
 */

const OVERLAY_WIDTH = 320;
const OVERLAY_HEIGHT = 240;
const DEFAULT_ASPECT = 4 / 3;

const LANDMARK_COUNT = 21;

/** Maximum inference rate (frames per second). rAF ticks above this are skipped. */
const MAX_FPS = 30;
const MIN_FRAME_INTERVAL_MS = 1000 / MAX_FPS;

/**
 * Processed no-hand frames required before emitting `lost`. At 30 fps this is
 * roughly 330 ms — long enough to ride out single dropped detections, short
 * enough to feel responsive.
 */
const LOST_AFTER_FRAMES = 10;

/** Consecutive inference exceptions tolerated before the session is failed. */
const MAX_CONSECUTIVE_INFERENCE_ERRORS = 3;

/** Generous upper bounds so blocked/restricted WebViews fail instead of hanging. */
const MODEL_PREP_TIMEOUT_MS = 60000;
const CAMERA_REQUEST_TIMEOUT_MS = 30000;
const VIDEO_PLAY_TIMEOUT_MS = 10000;
const VIDEO_READY_TIMEOUT_MS = 3000;

/** Fallback size used for download progress when Content-Length is absent. */
const MODEL_EXPECTED_BYTES = 8373440;

/** Self-hosted asset paths, relative to the page directory (document.baseURI). */
const VISION_BUNDLE_PATH = './assets/gesture/vision_bundle.mjs';
const WASM_DIR_PATH = './assets/gesture/wasm';
const MODEL_PATH = './assets/gesture/gesture_recognizer.task';

/** Overlay palette: champagne gold, ivory and blush — matching the site tokens. */
const SKELETON_GLOW = 'rgba(232, 188, 118, 0.20)';
const SKELETON_LINE = 'rgba(255, 236, 205, 0.88)';
const SKELETON_HALO = 'rgba(232, 188, 118, 0.28)';
const DOT_JOINT = '#fff1e6';
const DOT_FINGERTIP = '#ffd3e3';
const DOT_WRIST = '#ffe6c2';

const FINGERTIPS = new Set([4, 8, 12, 16, 20]);

/**
 * MediaPipe hand landmark connections (wrist 0, thumb 1-4, index 5-8,
 * middle 9-12, ring 13-16, pinky 17-20). Matches GestureRecognizer.HAND_CONNECTIONS.
 */
export const HAND_CONNECTIONS = Object.freeze(
  [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [0, 5],
    [5, 6],
    [6, 7],
    [7, 8],
    [5, 9],
    [9, 10],
    [10, 11],
    [11, 12],
    [9, 13],
    [13, 14],
    [14, 15],
    [15, 16],
    [13, 17],
    [0, 17],
    [17, 18],
    [18, 19],
    [19, 20],
  ].map((pair) => Object.freeze(pair)),
);

/** Stable error codes exposed via `error.code` and `onStatus({type:'error'})`. */
export const ERROR_CODES = Object.freeze({
  UNSUPPORTED: 'unsupported',
  INSECURE: 'insecure',
  PERMISSION: 'permission',
  NOTFOUND: 'notfound',
  BUSY: 'busy',
  MODEL: 'model',
  ABORTED: 'aborted',
  UNKNOWN: 'unknown',
});

const ERROR_CODE_SET = new Set(Object.values(ERROR_CODES));

const DEFAULT_ERROR_MESSAGES = Object.freeze({
  unsupported: 'Gesture mode is not supported in this browser.',
  insecure: 'Camera access requires a secure (HTTPS) page.',
  permission: 'Camera permission was denied or blocked by the browser.',
  notfound: 'No usable camera was found on this device.',
  busy: 'The camera is busy or could not be started. Close other apps using it and try again.',
  model: 'The gesture tracking model could not be loaded.',
  aborted: 'Gesture initialization was cancelled.',
  unknown: 'Gesture mode could not be started.',
});

/** DOMException name → structured error code. */
const DOM_EXCEPTION_CODES = Object.freeze({
  NotAllowedError: 'permission',
  PermissionDeniedError: 'permission',
  NotFoundError: 'notfound',
  DevicesNotFoundError: 'notfound',
  OverconstrainedError: 'notfound',
  ConstraintNotSatisfiedError: 'notfound',
  NotReadableError: 'busy',
  TrackStartError: 'busy',
  AbortError: 'aborted',
  SecurityError: 'insecure',
  NotSupportedError: 'unsupported',
  TypeError: 'unsupported',
});

const EMPTY_CALLBACKS = Object.freeze({ onFrame: null, onProgress: null, onStatus: null });

// ---------------------------------------------------------------------------
// Small pure helpers
// ---------------------------------------------------------------------------

/** Monotonic clock in ms (performance.now with a Date fallback). */
function nowMs() {
  if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
    return performance.now();
  }
  return Date.now();
}

/**
 * Resolve a project-relative asset path against the page directory. Using
 * `document.baseURI` keeps the site portable under a GitHub Pages sub-path
 * (e.g. https://user.github.io/pink-christmas/ → /pink-christmas/assets/...).
 */
function assetUrl(relativePath) {
  let base = 'http://localhost/';
  if (typeof document !== 'undefined' && document && typeof document.baseURI === 'string' && document.baseURI) {
    base = document.baseURI;
  } else if (typeof location !== 'undefined' && location && typeof location.href === 'string' && location.href) {
    base = location.href;
  }
  return new URL(relativePath, base).href;
}

/** Create an Error carrying a stable `.code`, optional `.cause`, and `.name`. */
function createError(code, message, cause) {
  const safeCode = ERROR_CODE_SET.has(code) ? code : ERROR_CODES.UNKNOWN;
  const error = new Error(message || DEFAULT_ERROR_MESSAGES[safeCode] || DEFAULT_ERROR_MESSAGES.unknown);
  error.name = 'GestureServiceError';
  error.code = safeCode;
  if (cause !== undefined) {
    try {
      error.cause = cause;
    } catch {
      /* non-extensible error object: ignore */
    }
  }
  return error;
}

function isStructuredError(error) {
  return Boolean(error) && typeof error === 'object' && typeof error.code === 'string' && ERROR_CODE_SET.has(error.code);
}

/** Map a DOMException-like error from getUserMedia to a structured error. */
function mapMediaError(error) {
  if (isStructuredError(error)) return error;
  const name = error && typeof error.name === 'string' ? error.name : '';
  const code = DOM_EXCEPTION_CODES[name] || ERROR_CODES.UNKNOWN;
  const message = code === ERROR_CODES.UNKNOWN
    ? 'Camera access failed. Please try again.'
    : DEFAULT_ERROR_MESSAGES[code];
  return createError(code, message, error);
}

/** Map a failure to start the <video> preview (play()) to a structured error. */
function mapPlaybackError(error) {
  if (isStructuredError(error)) return error;
  const name = error && typeof error.name === 'string' ? error.name : '';
  if (name === 'AbortError') return createError(ERROR_CODES.ABORTED, 'The camera preview was interrupted.', error);
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return createError(ERROR_CODES.BUSY, 'The camera preview could not read the camera stream.', error);
  }
  return createError(ERROR_CODES.UNKNOWN, 'The camera preview could not be started.', error);
}

/** Minimal AbortController fallback for very old WebViews. */
function createAbortController() {
  if (typeof AbortController === 'function') return new AbortController();
  const listeners = new Set();
  const signal = {
    aborted: false,
    addEventListener(type, listener) {
      if (type === 'abort') listeners.add(listener);
    },
    removeEventListener(type, listener) {
      if (type === 'abort') listeners.delete(listener);
    },
  };
  return {
    signal,
    abort() {
      if (signal.aborted) return;
      signal.aborted = true;
      for (const listener of Array.from(listeners)) {
        try {
          listener();
        } catch {
          /* ignore listener errors */
        }
      }
      listeners.clear();
    },
  };
}

/** Stop every track of a MediaStream (safe for partial/mock streams). */
function stopStream(stream) {
  if (!stream) return;
  let tracks = [];
  try {
    if (typeof stream.getTracks === 'function') {
      tracks = stream.getTracks() || [];
    } else {
      if (typeof stream.getVideoTracks === 'function') tracks = tracks.concat(stream.getVideoTracks() || []);
      if (typeof stream.getAudioTracks === 'function') tracks = tracks.concat(stream.getAudioTracks() || []);
    }
  } catch {
    tracks = [];
  }
  for (const track of tracks) {
    try {
      track.stop();
    } catch {
      /* already stopped/ended */
    }
  }
}

/** Invoke a consumer callback without ever letting it break the service. */
function safeInvoke(callback, argument) {
  if (typeof callback !== 'function') return;
  try {
    const result = callback(argument);
    if (result && typeof result.then === 'function') {
      // Callers may pass async callbacks; swallow their rejections so they
      // never surface as unhandled promise rejections from the frame loop.
      result.then(undefined, () => {});
    }
  } catch {
    /* Consumer callback errors must not crash the page or the camera loop. */
  }
}

/** Concatenate Uint8Array chunks into a single buffer. */
function concatChunks(chunks, totalBytes) {
  const output = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    output.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return output;
}

/**
 * Race `promise` against an abort signal and an optional timeout, with
 * optional cleanup for late resolutions (e.g. a getUserMedia stream that
 * arrives after disable() or after the timeout).
 *
 * @template T
 * @param {Promise<T>} promise
 * @param {{signal?: AbortSignal|null, timeoutMs?: number, timeoutError?: Error,
 *          abortError?: Error, onLate?: (value: T) => void}} [options]
 * @returns {Promise<T>}
 */
function guardPromise(promise, options = {}) {
  const { signal = null, timeoutMs = 0, timeoutError = null, abortError = null, onLate = null } = options;
  return new Promise((resolve, reject) => {
    let settled = false;
    let timer = null;
    let lateAttached = false;

    const cleanup = () => {
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
      if (signal && typeof signal.removeEventListener === 'function') {
        try {
          signal.removeEventListener('abort', handleAbort);
        } catch {
          /* ignore */
        }
      }
    };

    const attachLate = () => {
      if (lateAttached || typeof onLate !== 'function') return;
      lateAttached = true;
      Promise.resolve(promise).then(
        (value) => {
          try {
            onLate(value);
          } catch {
            /* late cleanup must never throw */
          }
        },
        () => {
          /* late rejection is expected for aborted requests */
        },
      );
    };

    const settle = (ok, value) => {
      if (settled) return;
      settled = true;
      cleanup();
      if (ok) resolve(value);
      else reject(value);
    };

    const handleAbort = () => {
      attachLate();
      settle(false, abortError || createError(ERROR_CODES.ABORTED, 'The operation was cancelled.'));
    };

    if (signal) {
      if (signal.aborted) {
        attachLate();
        settle(false, abortError || createError(ERROR_CODES.ABORTED, 'The operation was cancelled.'));
        return;
      }
      if (typeof signal.addEventListener === 'function') {
        signal.addEventListener('abort', handleAbort, { once: true });
      }
    }

    if (timeoutMs > 0 && Number.isFinite(timeoutMs)) {
      timer = setTimeout(() => {
        attachLate();
        settle(false, timeoutError || createError(ERROR_CODES.UNKNOWN, 'The operation timed out.'));
      }, Math.max(1, timeoutMs));
    }

    Promise.resolve(promise).then(
      (value) => {
        if (!settled) settle(true, value);
      },
      (error) => {
        if (!settled) settle(false, error);
      },
    );
  });
}

// ---------------------------------------------------------------------------
// GestureService
// ---------------------------------------------------------------------------

export class GestureService {
  /**
   * @param {{video?: HTMLVideoElement|null, overlay?: HTMLCanvasElement|null}} [elements]
   */
  constructor({ video = null, overlay = null } = {}) {
    /** @type {HTMLVideoElement|null} */
    this._video = video;
    /** @type {HTMLCanvasElement|null} */
    this._overlay = overlay;

    // --- Public-ish state -------------------------------------------------
    /** @type {'idle'|'starting'|'ready'|'paused'} */
    this._state = 'idle';
    /** Session generation token; bumped by every enable/disable/failure. */
    this._generation = 0;
    /** @type {Promise<void>|null} */
    this._enablePromise = null;
    /** @type {{signal: AbortSignal}|null} */
    this._sessionAbort = null;
    /** @type {{onFrame: Function|null, onProgress: Function|null, onStatus: Function|null}} */
    this._callbacks = { ...EMPTY_CALLBACKS };

    // --- Lazy loaded runtime + model (kept across disable/enable) ---------
    /** @type {any|null} */
    this._visionModule = null;
    /** @type {Promise<any>|null} */
    this._visionModulePromise = null;
    /** @type {Uint8Array|null} */
    this._modelBytes = null;
    /** @type {Promise<Uint8Array|null>|null} */
    this._modelBytesPromise = null;
    /** @type {any|null} */
    this._recognizer = null;
    /** @type {Promise<any>|null} */
    this._recognizerPromise = null;
    /** @type {'GPU'|'CPU'|null} */
    this._recognizerDelegate = null;
    /** After a GPU creation/runtime failure, build straight on CPU. */
    this._preferCpu = false;

    // --- Camera + loop ----------------------------------------------------
    /** @type {MediaStream|null} */
    this._stream = null;
    /** @type {MediaStreamTrack|null} */
    this._track = null;
    /** @type {Function|null} */
    this._trackEndedHandler = null;

    this._loopGen = null;
    this._loopActive = false;
    this._loopScheduled = false;
    /** @type {number|null} */
    this._loopTimerId = null;
    /** @type {'raf'|'timeout'|null} */
    this._loopTimerKind = null;
    this._boundTick = (time) => this._tick(time);

    this._pageHideAttached = false;
    this._boundPageHide = () => {
      try {
        this.disable();
      } catch {
        /* page is unloading; never throw from a pagehide handler */
      }
    };

    // --- Detection bookkeeping -------------------------------------------
    this._inferring = false;
    this._lastInferenceAt = 0;
    /** Strictly increasing MediaPipe timestamp, persisted across sessions. */
    this._lastTimestamp = 0;
    this._inferenceErrors = 0;
    this._noHandFrames = 0;
    /** @type {'ready'|'tracking'|'lost'|null} */
    this._status = null;
    /** @type {'environment'|'model'|'camera'|null} */
    this._stage = null;

    // --- Overlay ----------------------------------------------------------
    /** @type {CanvasRenderingContext2D|null} */
    this._overlayCtx = null;
    this._overlayCtxFailed = false;
    this._overlayDrawn = false;
  }

  // -------------------------------------------------------------------------
  // Getters
  // -------------------------------------------------------------------------

  /** True while the camera stream is live (ready, or paused with camera open). */
  get active() {
    return this._state === 'ready' || this._state === 'paused';
  }

  /** True when the camera is live AND the detection loop is running. */
  get ready() {
    return this._state === 'ready' && this._loopActive;
  }

  /** Current lifecycle state: 'idle' | 'starting' | 'ready' | 'paused'. */
  get state() {
    return this._state;
  }

  /** Delegate used by the loaded recognizer: 'GPU' | 'CPU' | null. */
  get delegate() {
    return this._recognizerDelegate;
  }

  // -------------------------------------------------------------------------
  // Public lifecycle API
  // -------------------------------------------------------------------------

  /**
   * Enable gesture mode: lazily load the engine + model, open the camera, then
   * start detection. Safe to call repeatedly:
   *   - while starting → joins the in-flight initialization,
   *   - while ready → updates callbacks and re-emits `ready` if callbacks changed,
   *   - while paused → resumes using the existing camera stream.
   *
   * @param {{onFrame?: Function, onProgress?: Function, onStatus?: Function}} [options]
   * @returns {Promise<this|void>} Resolves once camera is live and detection runs.
   * @throws {Error & {code: string}} Structured error (see ERROR_CODES).
   */
  async enable(options = {}) {
    const callbacksChanged = this._mergeCallbacks(options);

    // Already starting: share the in-flight attempt (callbacks were merged).
    if (this._state === 'starting' && this._enablePromise) {
      return this._enablePromise;
    }

    // A cancelled attempt may still be unwinding. Wait for it so its camera
    // cleanup completes before we request a new stream.
    if (this._enablePromise) {
      try {
        await this._enablePromise;
      } catch {
        /* Expected: the previous attempt was cancelled or failed. */
      }
    }

    // Re-evaluate: another enable() may have started while we waited.
    if (this._state === 'starting' && this._enablePromise) return this._enablePromise;
    if (this._state === 'ready') {
      if (callbacksChanged) this._emitStatusCurrent({ type: 'ready' });
      return;
    }
    if (this._state === 'paused') {
      await this.resume();
      return;
    }

    // Fresh session.
    const gen = ++this._generation;
    this._state = 'starting';
    this._sessionAbort = createAbortController();
    this._attachPageHide();
    this._resetOverlaySize();
    this._clearOverlay(true);
    this._overlayCtxFailed = false;

    // Defer the actual pipeline by one microtask so `_enablePromise` is set
    // before any callback (progress/status) can re-enter enable().
    const promise = Promise.resolve()
      .then(() => this._runEnable(gen))
      .then(() => {
        if (this._enablePromise === promise) this._enablePromise = null;
        return this;
      });
    // Attach a rejection handler solely to clear the reference; the caller
    // still receives the rejection through the returned promise.
    promise.then(undefined, () => {
      if (this._enablePromise === promise) this._enablePromise = null;
    });
    this._enablePromise = promise;
    return promise;
  }

  /**
   * Pause detection + video for tab visibility while keeping the camera stream
   * open. No status event is emitted; the main app owns the paused UI state.
   * Idempotent: no-op unless currently ready.
   *
   * @returns {Promise<void>}
   */
  async pause() {
    if (this._state !== 'ready') return;
    // Keep `_generation` and the live stream; only stop the loop and preview.
    this._cancelLoop();
    this._clearOverlay(true);
    const video = this._video;
    if (video) {
      try {
        video.pause();
      } catch {
        /* video may already be paused/detached */
      }
    }
    this._inferring = false;
    this._status = null;
    this._noHandFrames = 0;
    this._state = 'paused';
  }

  /**
   * Resume after `pause()` without reopening the camera when the stream is
   * still live. Emits `ready` again once detection restarts.
   *
   * If the camera track ended while paused, the service cleans up, emits an
   * `error` status with code `busy`, and rejects with a structured `busy`
   * error (the main app should call `enable()` again to reopen the camera).
   * Idempotent: no-op unless currently paused.
   *
   * @returns {Promise<void>}
   * @throws {Error & {code: string}}
   */
  async resume() {
    if (this._state !== 'paused') return;

    const gen = this._generation;
    const signal = this._sessionAbort ? this._sessionAbort.signal : null;
    const track = this._track;
    const stream = this._stream;

    const trackDead =
      !stream ||
      !track ||
      track.readyState === 'ended' ||
      stream.active === false;

    if (trackDead) {
      const error = createError(
        ERROR_CODES.BUSY,
        'The camera is no longer available. Please reopen gesture mode.',
      );
      this._failCurrentSession(error);
      throw error;
    }

    try {
      const video = this._video;
      if (!video) throw createError(ERROR_CODES.BUSY, 'The camera preview is not available.');

      video.muted = true;
      video.playsInline = true;

      let playResult;
      try {
        playResult = video.play();
      } catch (error) {
        throw mapPlaybackError(error);
      }
      if (playResult && typeof playResult.then === 'function') {
        try {
          await guardPromise(playResult, {
            signal,
            timeoutMs: VIDEO_PLAY_TIMEOUT_MS,
            timeoutError: createError(ERROR_CODES.BUSY, 'The camera preview did not start in time.'),
            abortError: createError(ERROR_CODES.ABORTED, 'Gesture resume was cancelled.'),
          });
        } catch (error) {
          throw isStructuredError(error) ? error : mapPlaybackError(error);
        }
      }

      if (gen !== this._generation) {
        throw createError(ERROR_CODES.ABORTED, 'Gesture resume was cancelled.');
      }
      if (track.readyState === 'ended') {
        throw createError(ERROR_CODES.BUSY, 'The camera is no longer available. Please reopen gesture mode.');
      }

      this._inferring = false;
      this._inferenceErrors = 0;
      this._noHandFrames = 0;
      this._lastInferenceAt = 0;
      this._status = 'ready';
      this._state = 'ready';
      this._startLoop(gen);
      this._emitStatus(gen, { type: 'ready' });
    } catch (error) {
      // disable() during resume: it already cleaned up and emitted `stopped`.
      if (gen !== this._generation) {
        throw createError(ERROR_CODES.ABORTED, 'Gesture resume was cancelled.');
      }
      const structured = isStructuredError(error) ? error : mapPlaybackError(error);
      this._failCurrentSession(structured);
      throw structured;
    }
  }

  /**
   * Stop the camera, cancel the loop, clear the overlay and return to idle.
   * Synchronous and idempotent; safe before enable() or while enable() is in
   * flight (the in-flight attempt then rejects with code `aborted`).
   *
   * Emits `onStatus({type:'stopped'})` once if a session was active or
   * initializing. Keeps the loaded MediaPipe recognizer/module/model bytes for
   * a fast next `enable()`.
   */
  disable() {
    const wasActive = this._state !== 'idle' || this._stream !== null || this._loopActive;
    const callbacks = this._callbacks;
    const controller = this._sessionAbort;
    this._sessionAbort = null;

    this._generation++;
    this._modelBytesPromise = null;
    if (controller) {
      try {
        controller.abort();
      } catch {
        /* abort listeners must never throw here */
      }
    }

    this._teardown();
    this._callbacks = { ...EMPTY_CALLBACKS };

    if (wasActive) {
      safeInvoke(callbacks && callbacks.onStatus, { type: 'stopped' });
    }
  }

  // -------------------------------------------------------------------------
  // Internal: callback plumbing & guards
  // -------------------------------------------------------------------------

  /** Merge callbacks from enable(); returns true when anything changed. */
  _mergeCallbacks(options) {
    const opts = options && typeof options === 'object' ? options : {};
    const previous = this._callbacks || EMPTY_CALLBACKS;
    const next = {
      onFrame: typeof opts.onFrame === 'function' ? opts.onFrame : previous.onFrame || null,
      onProgress: typeof opts.onProgress === 'function' ? opts.onProgress : previous.onProgress || null,
      onStatus: typeof opts.onStatus === 'function' ? opts.onStatus : previous.onStatus || null,
    };
    this._callbacks = next;
    return next.onFrame !== previous.onFrame
      || next.onProgress !== previous.onProgress
      || next.onStatus !== previous.onStatus;
  }

  _emitFrame(gen, frame) {
    if (gen !== this._generation) return;
    safeInvoke(this._callbacks && this._callbacks.onFrame, frame);
  }

  _emitProgress(gen, progressEvent) {
    if (gen !== this._generation) return;
    safeInvoke(this._callbacks && this._callbacks.onProgress, progressEvent);
  }

  _emitStatus(gen, statusEvent) {
    if (gen !== this._generation) return;
    safeInvoke(this._callbacks && this._callbacks.onStatus, statusEvent);
  }

  _emitStatusCurrent(statusEvent) {
    safeInvoke(this._callbacks && this._callbacks.onStatus, statusEvent);
  }

  _ensureCurrent(gen) {
    if (gen !== this._generation) {
      throw createError(ERROR_CODES.ABORTED, 'Gesture initialization was cancelled.');
    }
  }

  /** Remaining model-preparation budget; throws a model timeout if exhausted. */
  _remainingModelMs(deadline) {
    const remaining = deadline - nowMs();
    if (remaining <= 0) {
      throw createError(ERROR_CODES.MODEL, 'Loading the hand model timed out.');
    }
    return remaining;
  }

  // -------------------------------------------------------------------------
  // Internal: environment + page lifecycle
  // -------------------------------------------------------------------------

  /** Validate browser capabilities before loading anything. */
  _checkEnvironment() {
    if (typeof window === 'undefined' || typeof document === 'undefined' || !this._video) {
      throw createError(ERROR_CODES.UNSUPPORTED, 'Gesture mode is not available in this environment.');
    }

    if (window.isSecureContext === false) {
      throw createError(ERROR_CODES.INSECURE, 'Camera access requires a secure (HTTPS) page.');
    }

    const nav = typeof navigator !== 'undefined' ? navigator : null;
    const mediaDevices = nav && nav.mediaDevices;
    if (!mediaDevices || typeof mediaDevices.getUserMedia !== 'function') {
      const loc = typeof location !== 'undefined' ? location : null;
      const insecureHttp = Boolean(loc)
        && loc.protocol === 'http:'
        && !/^(localhost|127\.0\.0\.1|\[::1\])$/i.test(loc.hostname || '');
      if (window.isSecureContext === undefined && insecureHttp) {
        throw createError(ERROR_CODES.INSECURE, 'Camera access requires a secure (HTTPS) page.');
      }
      throw createError(ERROR_CODES.UNSUPPORTED, 'This browser does not support camera access.');
    }

    if (typeof WebAssembly === 'undefined') {
      throw createError(
        ERROR_CODES.UNSUPPORTED,
        'This browser does not support WebAssembly, which gesture tracking needs.',
      );
    }
  }

  _attachPageHide() {
    if (this._pageHideAttached) return;
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      try {
        window.addEventListener('pagehide', this._boundPageHide);
        this._pageHideAttached = true;
      } catch {
        /* ignore */
      }
    }
  }

  _detachPageHide() {
    if (!this._pageHideAttached) return;
    this._pageHideAttached = false;
    if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
      try {
        window.removeEventListener('pagehide', this._boundPageHide);
      } catch {
        /* ignore */
      }
    }
  }

  // -------------------------------------------------------------------------
  // Internal: enable pipeline
  // -------------------------------------------------------------------------

  async _runEnable(gen) {
    const sessionAbort = this._sessionAbort;
    const signal = sessionAbort ? sessionAbort.signal : null;
    const modelDeadline = nowMs() + MODEL_PREP_TIMEOUT_MS;

    try {
      this._ensureCurrent(gen);
      this._stage = 'environment';
      this._checkEnvironment();
      this._ensureCurrent(gen);

      // ---- Phase 1: lazy-load runtime + model (no camera yet) ------------
      this._stage = 'model';

      this._emitProgress(gen, { phase: 'model', progress: 0.02, label: 'Loading gesture engine…' });
      this._ensureCurrent(gen);
      const vision = await this._loadVisionModule(gen, signal, this._remainingModelMs(modelDeadline));
      this._ensureCurrent(gen);

      this._emitProgress(gen, { phase: 'model', progress: 0.12, label: 'Loading hand tracking model…' });
      this._ensureCurrent(gen);
      const modelBytes = await this._loadModelBytes(gen, signal, this._remainingModelMs(modelDeadline));
      this._ensureCurrent(gen);

      this._emitProgress(gen, { phase: 'model', progress: 0.78, label: 'Preparing hand tracking…' });
      this._ensureCurrent(gen);
      await this._getRecognizer(gen, vision, modelBytes, signal, this._remainingModelMs(modelDeadline));
      this._ensureCurrent(gen);

      this._emitProgress(gen, { phase: 'model', progress: 1, label: 'Hand tracking ready' });
      this._ensureCurrent(gen);

      // ---- Phase 2: camera (only after the model is ready) ---------------
      this._stage = 'camera';
      this._emitProgress(gen, { phase: 'camera', progress: 0.05, label: 'Requesting camera permission…' });
      this._ensureCurrent(gen);

      await this._openCamera(gen);
      this._ensureCurrent(gen);

      this._emitProgress(gen, { phase: 'camera', progress: 1, label: 'Camera ready' });
      this._ensureCurrent(gen);

      // ---- Phase 3: start the throttled detection loop -------------------
      this._inferring = false;
      this._inferenceErrors = 0;
      this._noHandFrames = 0;
      this._lastInferenceAt = 0;
      this._status = 'ready';
      this._state = 'ready';
      this._stage = null;
      this._startLoop(gen);
      this._emitStatus(gen, { type: 'ready' });

      // A ready handler is allowed to close gesture mode synchronously.
      this._ensureCurrent(gen);
    } catch (error) {
      if (gen !== this._generation) {
        // disable() already tore the session down (or a newer session owns the
        // camera now) — never touch shared resources from a stale attempt.
        throw createError(ERROR_CODES.ABORTED, 'Gesture initialization was cancelled.');
      }
      const structured = this._normalizeEnableError(error);
      this._failCurrentSession(structured);
      throw structured;
    }
  }

  /** Convert an unexpected enable failure into a structured error. */
  _normalizeEnableError(error) {
    if (isStructuredError(error)) return error;
    if (this._stage === 'model') {
      return createError(ERROR_CODES.MODEL, 'The hand tracking model could not be loaded.', error);
    }
    if (this._stage === 'camera') return mapMediaError(error);
    return createError(ERROR_CODES.UNKNOWN, 'Gesture mode could not be started.', error);
  }

  // -------------------------------------------------------------------------
  // Internal: lazy runtime + model loading
  // -------------------------------------------------------------------------

  /**
   * Dynamically import the self-hosted MediaPipe vision bundle. Kept lazy so
   * the page's main bundle never pulls MediaPipe in, and cached for reuse.
   */
  async _loadVisionModule(gen, signal, timeoutMs) {
    if (this._visionModule) return this._visionModule;

    let raw = this._visionModulePromise;
    if (!raw) {
      raw = (async () => {
        let moduleUrl;
        try {
          moduleUrl = assetUrl(VISION_BUNDLE_PATH);
        } catch (error) {
          throw createError(ERROR_CODES.MODEL, 'The gesture engine URL could not be resolved.', error);
        }
        let mod;
        try {
          // Variable URL: esbuild keeps this as a runtime import, not a
          // bundler dependency, so MediaPipe stays lazy and self-hosted.
          mod = await import(moduleUrl);
        } catch (error) {
          throw createError(ERROR_CODES.MODEL, 'The gesture engine could not be loaded.', error);
        }
        if (!mod || typeof mod.GestureRecognizer !== 'function' || !mod.FilesetResolver) {
          throw createError(ERROR_CODES.MODEL, 'The gesture engine is missing required exports.');
        }
        this._visionModule = mod;
        return mod;
      })();
      this._visionModulePromise = raw;
      const clear = () => {
        if (this._visionModulePromise === raw) this._visionModulePromise = null;
      };
      raw.then(clear, clear);
    }

    return guardPromise(raw, {
      signal,
      timeoutMs,
      timeoutError: createError(ERROR_CODES.MODEL, 'Loading the gesture engine timed out.'),
      abortError: createError(ERROR_CODES.ABORTED, 'Gesture initialization was cancelled.'),
    });
  }

  /**
   * Download the model once with progress so first-run UX can show bytes
   * actually arriving. Returns the bytes, or `null` when fetch is unavailable/
   * blocked and the recognizer should fall back to `modelAssetPath`.
   */
  async _loadModelBytes(gen, signal, timeoutMs) {
    if (this._modelBytes) {
      this._emitProgress(gen, { phase: 'model', progress: 0.3, label: 'Hand model ready' });
      return this._modelBytes;
    }

    let raw = this._modelBytesPromise;
    if (!raw) {
      raw = this._fetchModelBytes(gen, signal, timeoutMs);
      this._modelBytesPromise = raw;
      const clear = () => {
        if (this._modelBytesPromise === raw) this._modelBytesPromise = null;
      };
      raw.then(clear, clear);
    }

    return guardPromise(raw, {
      signal,
      // Inner fetch has its own timeout; this outer guard is a safety net.
      timeoutMs: timeoutMs + 100,
      timeoutError: createError(ERROR_CODES.MODEL, 'Loading the hand model timed out.'),
      abortError: createError(ERROR_CODES.ABORTED, 'Gesture initialization was cancelled.'),
    });
  }

  async _fetchModelBytes(gen, signal, timeoutMs) {
    let modelUrl;
    try {
      modelUrl = assetUrl(MODEL_PATH);
    } catch {
      return null;
    }

    this._emitProgress(gen, { phase: 'model', progress: 0.16, label: 'Downloading hand model…' });
    if (typeof fetch !== 'function') return null;

    const controller = createAbortController();
    let timedOut = false;
    const onSessionAbort = () => {
      try {
        controller.abort();
      } catch {
        /* ignore */
      }
    };
    if (signal) {
      if (signal.aborted) throw createError(ERROR_CODES.ABORTED, 'Gesture initialization was cancelled.');
      if (typeof signal.addEventListener === 'function') {
        signal.addEventListener('abort', onSessionAbort, { once: true });
      }
    }
    const timer = setTimeout(() => {
      timedOut = true;
      try {
        controller.abort();
      } catch {
        /* ignore */
      }
    }, Math.max(1, timeoutMs));

    try {
      let response;
      try {
        response = await fetch(modelUrl, {
          signal: controller.signal,
          credentials: 'same-origin',
        });
      } catch (error) {
        if (timedOut) throw createError(ERROR_CODES.MODEL, 'Loading the hand model timed out.', error);
        if (signal && signal.aborted) {
          throw createError(ERROR_CODES.ABORTED, 'Gesture initialization was cancelled.', error);
        }
        // Network/fetch may be restricted in an in-app browser. Let MediaPipe
        // try to load the model from its URL directly before giving up.
        return null;
      }

      if (!response || !response.ok) return null;

      const headerLength = response.headers && typeof response.headers.get === 'function'
        ? Number(response.headers.get('content-length'))
        : NaN;
      const expected = Number.isFinite(headerLength) && headerLength > 0 ? headerLength : MODEL_EXPECTED_BYTES;

      let bytes;
      if (response.body && typeof response.body.getReader === 'function') {
        const reader = response.body.getReader();
        const chunks = [];
        let received = 0;
        let lastNotified = 0;
        try {
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            if (value && value.byteLength) {
              chunks.push(value);
              received += value.byteLength;
              const fraction = Math.min(1, received / Math.max(1, expected));
              if (fraction - lastNotified >= 0.04 || fraction >= 1) {
                lastNotified = fraction;
                this._emitProgress(gen, {
                  phase: 'model',
                  progress: 0.16 + fraction * 0.58,
                  label: 'Downloading hand model…',
                });
              }
            }
          }
        } catch (error) {
          if (timedOut) throw createError(ERROR_CODES.MODEL, 'Loading the hand model timed out.', error);
          if (signal && signal.aborted) {
            throw createError(ERROR_CODES.ABORTED, 'Gesture initialization was cancelled.', error);
          }
          return null;
        }
        if (received <= 0) return null;
        bytes = concatChunks(chunks, received);
      } else {
        const buffer = await response.arrayBuffer();
        bytes = new Uint8Array(buffer);
      }

      // Reject an empty/obviously truncated body (e.g. an HTML error page).
      if (!bytes || bytes.byteLength < 1024) return null;

      this._modelBytes = bytes;
      this._emitProgress(gen, { phase: 'model', progress: 0.74, label: 'Hand model downloaded' });
      return bytes;
    } finally {
      clearTimeout(timer);
      if (signal && typeof signal.removeEventListener === 'function') {
        try {
          signal.removeEventListener('abort', onSessionAbort);
        } catch {
          /* ignore */
        }
      }
    }
  }

  /**
   * Return the shared GestureRecognizer, creating it once if needed. Creation
   * is shared across a disable/re-enable that happens mid-init, so a stale
   * attempt never duplicates a WASM graph.
   */
  async _getRecognizer(gen, vision, modelBytes, signal, timeoutMs) {
    if (this._recognizer) {
      this._emitProgress(gen, { phase: 'model', progress: 0.96, label: 'Hand tracking ready' });
      return this._recognizer;
    }

    let raw = this._recognizerPromise;
    if (!raw) {
      raw = this._createRecognizer(gen, vision, modelBytes);
      this._recognizerPromise = raw;
      const clear = () => {
        if (this._recognizerPromise === raw) this._recognizerPromise = null;
      };
      raw.then(clear, clear);
    } else {
      this._emitProgress(gen, { phase: 'model', progress: 0.84, label: 'Preparing hand tracking…' });
    }

    try {
      const recognizer = await guardPromise(raw, {
        signal,
        timeoutMs,
        timeoutError: createError(ERROR_CODES.MODEL, 'Preparing hand tracking timed out.'),
        abortError: createError(ERROR_CODES.ABORTED, 'Gesture initialization was cancelled.'),
      });
      this._emitProgress(gen, { phase: 'model', progress: 0.96, label: 'Hand tracking ready' });
      return recognizer;
    } catch (error) {
      if (isStructuredError(error)) throw error;
      throw createError(ERROR_CODES.MODEL, 'The hand tracking model could not be started.', error);
    }
  }

  /**
   * Build the GestureRecognizer in VIDEO mode (numHands: 1): WASM fileset from
   * the self-hosted wasm directory, then GPU delegate with CPU fallback.
   */
  async _createRecognizer(gen, vision, modelBytes) {
    let wasmBase;
    try {
      wasmBase = assetUrl(WASM_DIR_PATH).replace(/\/+$/, '');
    } catch (error) {
      throw createError(ERROR_CODES.MODEL, 'The hand tracking WASM path could not be resolved.', error);
    }

    let fileset;
    try {
      fileset = await vision.FilesetResolver.forVisionTasks(wasmBase);
      if (!fileset) throw new Error('Empty WASM fileset.');
    } catch (error) {
      throw createError(ERROR_CODES.MODEL, 'The hand tracking engine (WebAssembly) could not be loaded.', error);
    }

    const modelUrl = assetUrl(MODEL_PATH);
    const hasBytes = Boolean(modelBytes) && modelBytes.byteLength > 0;

    const buildOptions = (delegate) => {
      const baseOptions = { delegate };
      if (hasBytes) baseOptions.modelAssetBuffer = modelBytes;
      else baseOptions.modelAssetPath = modelUrl;
      return {
        baseOptions,
        runningMode: 'VIDEO',
        numHands: 1,
        // Defaults are 0.5; keep them explicit and easy to tune later.
        minHandDetectionConfidence: 0.5,
        minHandPresenceConfidence: 0.5,
        minTrackingConfidence: 0.5,
      };
    };

    const attempt = async (delegate) => {
      this._emitProgress(gen, {
        phase: 'model',
        progress: delegate === 'GPU' ? 0.84 : 0.9,
        label: delegate === 'GPU' ? 'Starting hand tracking (GPU)…' : 'Starting hand tracking (CPU)…',
      });
      return vision.GestureRecognizer.createFromOptions(fileset, buildOptions(delegate));
    };

    let recognizer = null;
    let delegate = 'CPU';
    let gpuError = null;

    if (!this._preferCpu) {
      try {
        recognizer = await attempt('GPU');
        delegate = 'GPU';
      } catch (error) {
        // GPU is often unavailable in headless/restricted WebViews. Remember
        // the failure and fall back to CPU rather than surfacing an error.
        gpuError = error;
        this._preferCpu = true;
      }
    }

    if (!recognizer) {
      try {
        recognizer = await attempt('CPU');
        delegate = 'CPU';
      } catch (cpuError) {
        throw createError(
          ERROR_CODES.MODEL,
          'The hand tracking model could not be started.',
          cpuError || gpuError,
        );
      }
    }

    if (!recognizer || typeof recognizer.recognizeForVideo !== 'function') {
      try {
        if (recognizer && typeof recognizer.close === 'function') recognizer.close();
      } catch {
        /* ignore */
      }
      throw createError(ERROR_CODES.MODEL, 'The hand tracking model could not be started.');
    }

    this._recognizer = recognizer;
    this._recognizerDelegate = delegate;
    return recognizer;
  }

  /** Close + forget the recognizer so a later enable() rebuilds it (CPU-first if GPU failed). */
  _discardRecognizer() {
    const recognizer = this._recognizer;
    this._recognizer = null;
    this._recognizerDelegate = null;
    if (recognizer && typeof recognizer.close === 'function') {
      try {
        recognizer.close();
      } catch {
        /* graph may already be gone */
      }
    }
  }

  // -------------------------------------------------------------------------
  // Internal: camera ownership
  // -------------------------------------------------------------------------

  /** Camera constraints (fresh object per request so browsers can't mutate ours). */
  _cameraConstraints() {
    return {
      video: {
        facingMode: 'user',
        width: { ideal: 640 },
        height: { ideal: 480 },
        frameRate: { ideal: 30, max: 30 },
      },
      audio: false,
    };
  }

  /**
   * Acquire the camera and start the <video> preview. Only called after the
   * model is ready. On any failure or abort, every resource acquired by this
   * attempt is released before the error propagates.
   */
  async _openCamera(gen) {
    const sessionAbort = this._sessionAbort;
    const signal = sessionAbort ? sessionAbort.signal : null;
    const nav = typeof navigator !== 'undefined' ? navigator : null;
    const mediaDevices = nav && nav.mediaDevices;
    if (!mediaDevices || typeof mediaDevices.getUserMedia !== 'function') {
      throw createError(ERROR_CODES.UNSUPPORTED, 'This browser does not support camera access.');
    }

    // 1. Request the camera. A stream that resolves after abort/timeout is
    //    stopped by `onLate` so it can never stay live.
    let gumPromise;
    try {
      gumPromise = mediaDevices.getUserMedia(this._cameraConstraints());
    } catch (error) {
      throw mapMediaError(error);
    }

    let stream = null;
    try {
      stream = await guardPromise(gumPromise, {
        signal,
        timeoutMs: CAMERA_REQUEST_TIMEOUT_MS,
        timeoutError: createError(ERROR_CODES.BUSY, 'The camera did not respond in time.'),
        abortError: createError(ERROR_CODES.ABORTED, 'Gesture initialization was cancelled.'),
        onLate: (lateStream) => stopStream(lateStream),
      });
    } catch (error) {
      throw isStructuredError(error) ? error : mapMediaError(error);
    }

    if (gen !== this._generation || (signal && signal.aborted)) {
      stopStream(stream);
      throw createError(ERROR_CODES.ABORTED, 'Gesture initialization was cancelled.');
    }

    // 2. Validate the track and wire the stream into the <video> element.
    let track = null;
    let endedHandler = null;
    try {
      track = typeof stream.getVideoTracks === 'function' ? stream.getVideoTracks()[0] || null : null;
      if (!track) throw createError(ERROR_CODES.NOTFOUND, 'No camera video track was found.');

      endedHandler = () => {
        // Ignore events from streams that belong to an older session.
        if (gen !== this._generation || this._stream !== stream) return;
        this._handleTrackEnded(gen);
      };
      if (typeof track.addEventListener === 'function') {
        track.addEventListener('ended', endedHandler);
      } else {
        track.onended = endedHandler;
      }

      // Publish ownership early so disable()/pagehide can release the camera
      // even while play()/first-frame waits are still pending. enable()
      // serializes behind cancelled attempts, so no other session can be
      // using these fields yet.
      this._stream = stream;
      this._track = track;
      this._trackEndedHandler = endedHandler;

      const video = this._video;
      if (!video) throw createError(ERROR_CODES.UNSUPPORTED, 'Video element is not available.');
      video.muted = true;
      video.playsInline = true;
      if (typeof video.setAttribute === 'function') {
        try {
          video.setAttribute('playsinline', '');
          video.setAttribute('muted', '');
        } catch {
          /* non-fatal on unusual video shims */
        }
      }
      video.srcObject = stream;

      this._emitProgress(gen, { phase: 'camera', progress: 0.5, label: 'Starting camera preview…' });
      this._ensureCurrent(gen);

      let playResult;
      try {
        playResult = video.play();
      } catch (error) {
        throw mapPlaybackError(error);
      }
      if (playResult && typeof playResult.then === 'function') {
        try {
          await guardPromise(playResult, {
            signal,
            timeoutMs: VIDEO_PLAY_TIMEOUT_MS,
            timeoutError: createError(ERROR_CODES.BUSY, 'The camera preview did not start in time.'),
            abortError: createError(ERROR_CODES.ABORTED, 'Gesture initialization was cancelled.'),
          });
        } catch (error) {
          throw isStructuredError(error) ? error : mapPlaybackError(error);
        }
      }
      this._ensureCurrent(gen);

      this._emitProgress(gen, { phase: 'camera', progress: 0.8, label: 'Waiting for the first camera frame…' });
      this._ensureCurrent(gen);

      await this._waitForVideoReady(signal, VIDEO_READY_TIMEOUT_MS);
      this._ensureCurrent(gen);

      if (track.readyState === 'ended') {
        throw createError(ERROR_CODES.BUSY, 'The camera stopped unexpectedly. Please reopen gesture mode.');
      }

      return stream;
    } catch (error) {
      // Release only the resources owned by this attempt. The video element is
      // cleared only if it still points at our stream.
      if (track && endedHandler) {
        if (typeof track.removeEventListener === 'function') {
          try {
            track.removeEventListener('ended', endedHandler);
          } catch {
            /* ignore */
          }
        } else if (track.onended === endedHandler) {
          try {
            track.onended = null;
          } catch {
            /* ignore */
          }
        }
      }
      if (this._stream === stream) {
        this._stream = null;
        this._track = null;
        this._trackEndedHandler = null;
      }
      if (this._video && this._video.srcObject === stream) {
        try {
          this._video.pause();
        } catch {
          /* ignore */
        }
        try {
          this._video.srcObject = null;
        } catch {
          /* ignore */
        }
      }
      stopStream(stream);
      this._clearOverlay(true);
      throw isStructuredError(error) ? error : mapMediaError(error);
    }
  }

  /** True when the <video> has dimensions and at least current-frame data. */
  _isVideoReady(video) {
    if (!video) return false;
    const hasFrame = Number(video.videoWidth) > 0 && Number(video.videoHeight) > 0;
    if (!hasFrame) return false;
    if (typeof video.readyState === 'number' && video.readyState < 2) return false;
    return true;
  }

  /** Resolve once the video reports dimensions, or reject with busy/aborted. */
  _waitForVideoReady(signal, timeoutMs) {
    const video = this._video;
    if (!video || this._isVideoReady(video)) return Promise.resolve();

    return new Promise((resolve, reject) => {
      let settled = false;
      const cleanups = [];
      const finish = (error) => {
        if (settled) return;
        settled = true;
        for (const cleanup of cleanups) {
          try {
            cleanup();
          } catch {
            /* ignore */
          }
        }
        if (error) reject(error);
        else resolve();
      };
      const check = () => {
        if (this._isVideoReady(video)) finish();
        else if (video.ended) finish(createError(ERROR_CODES.BUSY, 'The camera stream ended before any frames arrived.'));
      };

      if (typeof video.addEventListener === 'function') {
        for (const eventName of ['loadedmetadata', 'loadeddata', 'canplay', 'playing', 'resize', 'timeupdate']) {
          video.addEventListener(eventName, check);
          cleanups.push(() => {
            try {
              video.removeEventListener(eventName, check);
            } catch {
              /* ignore */
            }
          });
        }
      }
      const pollId = setInterval(check, 60);
      cleanups.push(() => clearInterval(pollId));
      const timerId = setTimeout(
        () => finish(createError(ERROR_CODES.BUSY, 'The camera did not start producing frames in time.')),
        Math.max(1, timeoutMs),
      );
      cleanups.push(() => clearTimeout(timerId));

      if (signal) {
        if (signal.aborted) {
          finish(createError(ERROR_CODES.ABORTED, 'Gesture initialization was cancelled.'));
          return;
        }
        if (typeof signal.addEventListener === 'function') {
          const onAbort = () => finish(createError(ERROR_CODES.ABORTED, 'Gesture initialization was cancelled.'));
          signal.addEventListener('abort', onAbort, { once: true });
          cleanups.push(() => {
            try {
              signal.removeEventListener('abort', onAbort);
            } catch {
              /* ignore */
            }
          });
        }
      }

      check();
    });
  }

  /** Track ended on its own (hardware removal, browser revoking camera, …). */
  _handleTrackEnded(gen) {
    if (gen !== this._generation) return;
    // During initialization the pipeline's own readiness check reports the
    // failure; only handle an unexpected end of a running/paused session.
    if (this._state !== 'ready' && this._state !== 'paused') return;
    this._failCurrentSession(
      createError(ERROR_CODES.BUSY, 'The camera stopped unexpectedly. Please reopen gesture mode.'),
    );
  }

  /** Stop the stream, detach listeners and clear the <video> element. */
  _stopCamera() {
    const stream = this._stream;
    const track = this._track;
    const handler = this._trackEndedHandler;
    this._stream = null;
    this._track = null;
    this._trackEndedHandler = null;

    if (track && handler) {
      if (typeof track.removeEventListener === 'function') {
        try {
          track.removeEventListener('ended', handler);
        } catch {
          /* ignore */
        }
      } else if (track.onended === handler) {
        try {
          track.onended = null;
        } catch {
          /* ignore */
        }
      }
    }
    if (stream) stopStream(stream);

    const video = this._video;
    if (video) {
      try {
        video.pause();
      } catch {
        /* ignore */
      }
      try {
        video.srcObject = null;
      } catch {
        /* ignore */
      }
    }
  }

  // -------------------------------------------------------------------------
  // Internal: session teardown
  // -------------------------------------------------------------------------

  /** Cancel loop, release camera, clear overlay/listeners and return to idle. */
  _teardown() {
    this._cancelLoop();
    this._stopCamera();
    this._clearOverlay(true);
    this._detachPageHide();
    this._inferring = false;
    this._noHandFrames = 0;
    this._inferenceErrors = 0;
    this._lastInferenceAt = 0;
    this._status = null;
    this._stage = null;
    if (this._state !== 'idle') this._state = 'idle';
  }

  /**
   * Fail the current session: abort pending work, clean up, emit an error
   * status and clear callbacks. Caller is expected to throw `error`.
   */
  _failCurrentSession(error) {
    const callbacks = this._callbacks;
    const controller = this._sessionAbort;
    this._sessionAbort = null;

    this._generation++;
    this._modelBytesPromise = null;
    if (controller) {
      try {
        controller.abort();
      } catch {
        /* ignore */
      }
    }
    this._teardown();
    this._callbacks = { ...EMPTY_CALLBACKS };
    safeInvoke(callbacks && callbacks.onStatus, {
      type: 'error',
      code: error.code,
      message: error.message,
    });
  }

  // -------------------------------------------------------------------------
  // Internal: detection loop
  // -------------------------------------------------------------------------

  _startLoop(gen) {
    this._loopGen = gen;
    this._loopActive = true;
    this._loopScheduled = false;
    this._loopTimerId = null;
    this._loopTimerKind = null;
    this._scheduleNextFrame();
  }

  _cancelLoop() {
    this._loopActive = false;
    this._loopScheduled = false;
    this._loopGen = null;
    const id = this._loopTimerId;
    const kind = this._loopTimerKind;
    this._loopTimerId = null;
    this._loopTimerKind = null;
    if (id !== null && id !== undefined) {
      try {
        if (kind === 'raf' && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(id);
        else if (kind === 'timeout') clearTimeout(id);
      } catch {
        /* ignore */
      }
    }
  }

  _scheduleNextFrame() {
    if (!this._loopActive || this._loopScheduled || this._state !== 'ready') return;
    if (this._loopGen !== this._generation) return;
    this._loopScheduled = true;
    if (typeof requestAnimationFrame === 'function') {
      this._loopTimerKind = 'raf';
      this._loopTimerId = requestAnimationFrame(this._boundTick);
    } else {
      // Fallback for environments without rAF (worker-ish shims, tests).
      this._loopTimerKind = 'timeout';
      this._loopTimerId = setTimeout(() => this._boundTick(nowMs()), 16);
    }
  }

  /**
   * One rAF tick: schedules the next tick first, then runs at most one
   * inference (throttled to ~30 fps, never overlapping).
   *
   * @param {number} [rafTime]
   */
  _tick(rafTime) {
    this._loopScheduled = false;
    this._loopTimerId = null;
    this._loopTimerKind = null;

    if (!this._loopActive || this._state !== 'ready') return;
    const gen = this._loopGen;
    if (gen !== this._generation) return;

    // Schedule first so slow inference never creates gaps in the loop.
    this._scheduleNextFrame();

    const now = typeof rafTime === 'number' && Number.isFinite(rafTime) ? rafTime : nowMs();

    // Throttle: rAF fires at 60/120 Hz; inference runs at <= 30 fps.
    if (this._lastInferenceAt && now - this._lastInferenceAt < MIN_FRAME_INTERVAL_MS - 1.5) return;
    // Never overlap inference calls.
    if (this._inferring) return;
    // Hidden tabs don't need inference (rAF is usually paused anyway).
    if (typeof document !== 'undefined' && document.hidden) return;

    const video = this._video;
    if (!video || !this._isVideoReady(video) || video.paused || video.ended) return;

    const recognizer = this._recognizer;
    if (!recognizer || typeof recognizer.recognizeForVideo !== 'function') return;

    // Strictly increasing timestamps for MediaPipe VIDEO mode, even across
    // pause/resume and reused recognizer instances.
    const timestamp = Math.max(Math.round(now), this._lastTimestamp + 1);
    this._lastTimestamp = timestamp;
    this._lastInferenceAt = now;
    this._inferring = true;

    let result;
    try {
      result = recognizer.recognizeForVideo(video, timestamp);
    } catch (error) {
      this._inferring = false;
      this._handleInferenceFailure(gen, error);
      return;
    }

    // MediaPipe's recognizeForVideo is synchronous today. If a future build
    // returns a promise, handle it without allowing overlapping calls.
    if (result && typeof result.then === 'function') {
      result.then(
        (resolved) => {
          try {
            if (gen === this._generation) this._processResult(gen, resolved, timestamp);
          } catch {
            /* _processResult is defensive; never break the loop */
          } finally {
            if (gen === this._generation) this._inferring = false;
          }
        },
        (error) => {
          if (gen === this._generation) {
            this._inferring = false;
            this._handleInferenceFailure(gen, error);
          }
        },
      );
      return;
    }

    this._inferring = false;
    this._processResult(gen, result, timestamp);
  }

  /** Count consecutive inference errors; fail cleanly after the threshold. */
  _handleInferenceFailure(gen, error) {
    if (gen !== this._generation) return;
    this._inferenceErrors++;
    if (this._inferenceErrors < MAX_CONSECUTIVE_INFERENCE_ERRORS) return;

    const usedGpu = this._recognizerDelegate === 'GPU';
    if (usedGpu) this._preferCpu = true;
    // Drop the broken graph so the next enable() rebuilds it (CPU-first if GPU).
    this._discardRecognizer();
    this._failCurrentSession(
      createError(ERROR_CODES.MODEL, 'Gesture recognition stopped unexpectedly.', error),
    );
  }

  /**
   * Process one GestureRecognizerResult: derive label/score/landmarks, emit
   * tracking/lost transitions, draw/clear the skeleton and report the frame.
   */
  _processResult(gen, result, timestamp) {
    if (gen !== this._generation || this._state !== 'ready') return;

    const video = this._video;
    const width = video ? Number(video.videoWidth) || 0 : 0;
    const height = video ? Number(video.videoHeight) || 0 : 0;
    const aspect = width > 0 && height > 0 ? width / height : DEFAULT_ASPECT;

    // First detected hand only (numHands: 1). Keep the raw, unmirrored
    // normalized landmarks so handMath.js sees the same coordinates as
    // MediaPipe; the overlay does the mirroring for display.
    let landmarks = null;
    const landmarkSets = result && Array.isArray(result.landmarks) ? result.landmarks : null;
    if (landmarkSets && landmarkSets.length > 0) {
      const first = landmarkSets[0];
      if (Array.isArray(first) && first.length >= LANDMARK_COUNT) landmarks = first;
    }

    let label = 'None';
    let score = 0;
    if (landmarks) {
      const gestureSets = result && Array.isArray(result.gestures) ? result.gestures : null;
      if (gestureSets && gestureSets.length > 0 && Array.isArray(gestureSets[0]) && gestureSets[0].length > 0) {
        // MediaPipe sorts categories by confidence; pick the highest defensively.
        let top = gestureSets[0][0];
        for (const category of gestureSets[0]) {
          if (
            category
            && typeof category.score === 'number'
            && top
            && typeof top.score === 'number'
            && category.score > top.score
          ) {
            top = category;
          }
        }
        if (top && typeof top.categoryName === 'string' && top.categoryName) label = top.categoryName;
        if (top && typeof top.score === 'number' && Number.isFinite(top.score)) score = top.score;
      }
    }

    // Reaching here means inference succeeded.
    this._inferenceErrors = 0;

    // --- Status transitions only (never per-frame status spam) ------------
    if (landmarks) {
      this._noHandFrames = 0;
      if (this._status !== 'tracking') {
        this._status = 'tracking';
        this._emitStatus(gen, { type: 'tracking' });
        if (gen !== this._generation || this._state !== 'ready') return;
      }
    } else {
      this._noHandFrames++;
      if (this._status !== 'lost' && this._noHandFrames >= LOST_AFTER_FRAMES) {
        this._status = 'lost';
        this._emitStatus(gen, { type: 'lost' });
        if (gen !== this._generation || this._state !== 'ready') return;
      }
    }

    // --- Overlay: skeleton when a hand is present, clear when it leaves ----
    if (landmarks) {
      this._drawSkeleton(landmarks);
    } else {
      this._clearOverlay(false);
    }
    if (gen !== this._generation || this._state !== 'ready') return;

    // --- Report the frame to the main app ---------------------------------
    this._emitFrame(gen, {
      label,
      score,
      landmarks,
      aspect,
      timestamp,
    });
  }

  // -------------------------------------------------------------------------
  // Internal: overlay rendering
  // -------------------------------------------------------------------------

  /** Force the overlay's internal bitmap to the 4:3 layout the CSS frames. */
  _resetOverlaySize() {
    const canvas = this._overlay;
    if (!canvas) return;
    try {
      if (canvas.width !== OVERLAY_WIDTH) canvas.width = OVERLAY_WIDTH;
      if (canvas.height !== OVERLAY_HEIGHT) canvas.height = OVERLAY_HEIGHT;
    } catch {
      /* unusual canvas shim: drawing is skipped gracefully below */
    }
  }

  _getOverlayContext() {
    if (this._overlayCtx) return this._overlayCtx;
    if (this._overlayCtxFailed || !this._overlay) return null;
    try {
      const ctx = typeof this._overlay.getContext === 'function' ? this._overlay.getContext('2d') : null;
      if (ctx) this._overlayCtx = ctx;
      else this._overlayCtxFailed = true;
    } catch {
      this._overlayCtxFailed = true;
    }
    return this._overlayCtx;
  }

  /** Clear the overlay (force=true even if we believe it is already clean). */
  _clearOverlay(force) {
    const canvas = this._overlay;
    if (!canvas) {
      this._overlayDrawn = false;
      return;
    }
    if (!force && !this._overlayDrawn) return;
    this._overlayDrawn = false;
    const ctx = this._getOverlayContext();
    if (!ctx) return;
    try {
      ctx.clearRect(0, 0, canvas.width || OVERLAY_WIDTH, canvas.height || OVERLAY_HEIGHT);
    } catch {
      /* missing/lost context: nothing else to do */
    }
  }

  /**
   * Draw the 21-point hand skeleton mirrored to match the mirrored <video>
   * preview: champagne-gold under-glow, thin ivory-gold lines and small
   * gold/ivory/blush dots. No neon, no heavy shadow blur.
   *
   * @param {Array<{x:number,y:number,z?:number}>} landmarks raw normalized landmarks
   */
  _drawSkeleton(landmarks) {
    const canvas = this._overlay;
    if (!canvas) return;
    const ctx = this._getOverlayContext();
    if (!ctx) return;

    const width = canvas.width || OVERLAY_WIDTH;
    const height = canvas.height || OVERLAY_HEIGHT;

    // Mirror x to match the CSS-mirrored video preview (scaleX(-1)).
    const points = new Array(LANDMARK_COUNT);
    for (let i = 0; i < LANDMARK_COUNT; i++) {
      const landmark = landmarks[i] || {};
      const rawX = Number.isFinite(landmark.x) ? landmark.x : 0.5;
      const rawY = Number.isFinite(landmark.y) ? landmark.y : 0.5;
      points[i] = { x: (1 - rawX) * width, y: rawY * height };
    }

    try {
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Soft champagne under-glow (two-pass stroke is cheaper than shadowBlur).
      ctx.strokeStyle = SKELETON_GLOW;
      ctx.lineWidth = 5;
      ctx.beginPath();
      for (const [from, to] of HAND_CONNECTIONS) {
        const a = points[from];
        const b = points[to];
        if (!a || !b) continue;
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
      }
      ctx.stroke();

      // Crisp, thin ivory-gold skeleton line.
      ctx.strokeStyle = SKELETON_LINE;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (const [from, to] of HAND_CONNECTIONS) {
        const a = points[from];
        const b = points[to];
        if (!a || !b) continue;
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
      }
      ctx.stroke();

      // Joints: tiny halo plus core dot; fingertips read as blush, wrist as gold.
      for (let i = 0; i < LANDMARK_COUNT; i++) {
        const point = points[i];
        const isTip = FINGERTIPS.has(i);
        const isWrist = i === 0;
        ctx.fillStyle = SKELETON_HALO;
        ctx.beginPath();
        ctx.arc(point.x, point.y, isWrist ? 4.6 : 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = isTip ? DOT_FINGERTIP : (isWrist ? DOT_WRIST : DOT_JOINT);
        ctx.beginPath();
        ctx.arc(point.x, point.y, isTip ? 2.6 : (isWrist ? 3 : 2.2), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      this._overlayDrawn = true;
    } catch {
      // A lost/broken 2D context must never break tracking. Mark dirty so a
      // later no-hand frame attempts a clear.
      this._overlayDrawn = true;
    }
  }
}
