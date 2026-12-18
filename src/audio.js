/**
 * Pink Christmas — self-contained soundscape engine (Web Audio, zero dependencies).
 *
 * Everything is generated at runtime: an original music-box waltz (F major, 3/4,
 * 80 BPM, 16-bar loop), a synthesized convolution reverb and a handful of soft
 * one-shot effects. No audio files, no network requests, no samples.
 *
 * Typical integration:
 *   import { Soundscape } from './audio.js';
 *   const audio = new Soundscape();        // no AudioContext is created yet
 *   await audio.unlock();                   // call from a user gesture
 *   await audio.startMusic();               // soft looping waltz
 *   audio.setMuted(!audio.muted);           // persisted in localStorage
 *   audio.chime(3); audio.sparkle(); audio.bell(); audio.letter(); ...
 *   document.addEventListener('visibilitychange', () => {
 *     if (document.hidden) audio.suspend(); else audio.resume();
 *   });
 *
 * Everything audible is routed through one master gain (~0.18), so muting is
 * instant and one-shot effects can never bypass the mute switch.
 */

/** localStorage key holding 'on' | 'off'. Missing or any other value means on. */
export const STORAGE_KEY = 'pinkmas.sound.v1';

/** Master output gain for the whole soundscape. */
const MASTER_VOLUME = 0.18;
const MUSIC_BUS_GAIN = 1.25;
const FX_BUS_GAIN = 0.85;
const REVERB_WET = 0.42;
const MUSIC_REVERB_SEND = 0.62;
const FX_REVERB_SEND = 0.38;

/** Scheduler: notes are queued up to this far ahead, checked on this interval. */
const SCHEDULE_AHEAD = 0.35;
const SCHEDULER_INTERVAL_MS = 100;
const MUSIC_START_DELAY = 0.12;
const MUSIC_FADE_OUT = 0.32;

/** Generated reverb impulse: dark, diffuse, ~2.4 s long. */
const IR_DURATION = 2.4;
const IR_DECAY = 3.2;
const IR_PREDELAY = 0.014;
const IR_DAMPING = 0.3;
const IR_SEED = 0x51f15e;
const IR_TARGET_PEAK = 0.82;

/** Reusable mono noise bed for wind, paper and shimmer. */
const NOISE_SECONDS = 4;
const NOISE_SEED = 0xc0ffee;

// ---------------------------------------------------------------------------
// Pure helpers (also exported for unit tests / tooling)
// ---------------------------------------------------------------------------

function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}

function safeDisconnect(node) {
  if (!node || typeof node.disconnect !== 'function') return;
  try {
    node.disconnect();
  } catch {
    // Already disconnected or never connected — nothing to clean up.
  }
}

/** Small deterministic PRNG (mulberry32) so generated noise/reverb is repeatable. */
export function createSeededRandom(seed = 0x9e3779b9) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Convert a MIDI note number to frequency in Hz (A4 = MIDI 69 = 440 Hz). */
export function midiToFrequency(midi) {
  const note = Number(midi);
  if (!Number.isFinite(note)) return 440;
  return 440 * Math.pow(2, (note - 69) / 12);
}

/** MIDI helpers used to keep the composition readable below. */
const N = {
  C3: 48,
  D3: 50,
  F3: 53,
  G3: 55,
  Bb3: 58,
  E4: 64,
  F4: 65,
  G4: 67,
  A4: 69,
  Bb4: 70,
  C5: 72,
  D5: 74,
  E5: 76,
  F5: 77,
  G5: 79,
  A5: 81,
  Bb5: 82,
  C6: 84,
  D6: 86,
  E6: 88,
  F6: 89,
  G6: 91,
  A6: 93,
  C7: 96,
};

/**
 * Original 16-bar waltz in F major (3/4, 80 BPM), written for this project.
 * Each bar: a root bass on beat 1, a two-note "pah" chord on beats 2 and 3,
 * and a music-box melody on top. Melody entries are [beatInBar, midi].
 */
const WALTZ_BARS = [
  // A — opening phrase
  { bass: N.F3, chord: [N.A4, N.C5], melody: [[0, N.A5], [1, N.C6], [2, N.A5]] },
  { bass: N.D3, chord: [N.F4, N.A4], melody: [[0, N.D6], [1, N.A5], [2, N.F5]] },
  { bass: N.Bb3, chord: [N.Bb4, N.D5], melody: [[0, N.Bb5], [1, N.D6], [1.5, N.C6], [2, N.Bb5]] },
  { bass: N.C3, chord: [N.G4, N.C5], melody: [[0, N.C6], [1, N.G5], [2, N.E5]] },
  { bass: N.F3, chord: [N.A4, N.C5], melody: [[0, N.A5], [1, N.C6], [2, N.F6]] },
  { bass: N.D3, chord: [N.F4, N.A4], melody: [[0, N.D6], [1, N.A5], [2, N.F5]] },
  { bass: N.Bb3, chord: [N.Bb4, N.D5], melody: [[0, N.Bb5], [1, N.D6], [2, N.C6]] },
  { bass: N.C3, chord: [N.E4, N.Bb4], melody: [[0, N.C6], [1, N.Bb5], [2, N.G5]] },
  // B — answering phrase
  { bass: N.Bb3, chord: [N.Bb4, N.D5], melody: [[0, N.Bb5], [1, N.D6], [2, N.Bb5]] },
  { bass: N.F3, chord: [N.A4, N.C5], melody: [[0, N.A5], [1, N.C6], [2, N.F6]] },
  { bass: N.G3, chord: [N.Bb4, N.D5], melody: [[0, N.G5], [1, N.Bb5], [1.5, N.A5], [2, N.G5]] },
  { bass: N.C3, chord: [N.G4, N.C5], melody: [[0, N.C6], [1, N.Bb5], [2, N.G5]] },
  { bass: N.Bb3, chord: [N.Bb4, N.D5], melody: [[0, N.Bb5], [1, N.D6], [1.5, N.C6], [2, N.D6]] },
  { bass: N.F3, chord: [N.A4, N.C5], melody: [[0, N.C6], [1, N.A5], [2, N.F5]] },
  { bass: N.C3, chord: [N.E4, N.Bb4], melody: [[0, N.C6], [1, N.Bb5], [2, N.G5]] },
  { bass: N.F3, chord: [N.A4, N.C5], melody: [[0, N.F5], [1, N.A5], [2, N.C6]] },
];

/** Waltz tempo in beats per minute. */
export const WALTZ_TEMPO_BPM = 80;
export const WALTZ_BEATS_PER_BAR = 3;
export const WALTZ_LOOP_BEATS = WALTZ_BARS.length * WALTZ_BEATS_PER_BAR;
export const WALTZ_LOOP_SECONDS = WALTZ_LOOP_BEATS * (60 / WALTZ_TEMPO_BPM);

/**
 * Flatten the loop into the event list consumed by the scheduler.
 * Events are `{ beat, midi, velocity, role, pan }` sorted by beat.
 */
export function buildWaltzEvents() {
  const events = [];
  WALTZ_BARS.forEach((bar, barIndex) => {
    const base = barIndex * WALTZ_BEATS_PER_BAR;
    // Oom: root bass on beat 1.
    events.push({ beat: base, midi: bar.bass, velocity: 0.44, role: 'bass', pan: 0 });
    // Pah: two soft chord tones on beats 2 and 3 (light stereo spread).
    events.push({ beat: base + 1, midi: bar.chord[0], velocity: 0.24, role: 'chord', pan: -0.12 });
    events.push({ beat: base + 1, midi: bar.chord[1], velocity: 0.24, role: 'chord', pan: 0.12 });
    events.push({ beat: base + 2, midi: bar.chord[0], velocity: 0.2, role: 'chord', pan: -0.1 });
    events.push({ beat: base + 2, midi: bar.chord[1], velocity: 0.2, role: 'chord', pan: 0.1 });
    // Melody: accented downbeat, softer off-beats and passing eighths.
    for (const [offset, midi] of bar.melody) {
      const offBeat = !Number.isInteger(offset);
      const velocity = offBeat ? 0.42 : offset === 0 ? 0.62 : offset === 1 ? 0.54 : 0.48;
      events.push({ beat: base + offset, midi, velocity, role: 'melody', pan: 0 });
    }
  });
  events.sort((a, b) => a.beat - b.beat);
  return events;
}

/** Flattened waltz loop and beat length, computed once at module load. */
const WALTZ_EVENTS = buildWaltzEvents();
const WALTZ_BEAT_SECONDS = 60 / WALTZ_TEMPO_BPM;

/** Pentatonic chime notes (F major pentatonic: C5 D5 F5 G5 A5 C6 D6). */
export const CHIME_NOTES = Object.freeze([72, 74, 77, 79, 81, 84, 86]);

/** Music-box spectrum: warm fundamental with a little bell/tine shimmer. */
const MUSIC_BOX_PARTIALS = Object.freeze([
  [1, 0.74],
  [2, 0.18],
  [3, 0.06],
  [4.2, 0.02],
]);

/** Hand-bell spectrum: soft hum, strong fundamental, a few inharmonic partials. */
const BELL_PARTIALS = Object.freeze([
  [0.5, 0.1],
  [1, 0.66],
  [2, 0.18],
  [2.76, 0.09],
  [4.07, 0.05],
]);

/** Slightly shorter ring for high notes, longer for bass; keeps the mix airy. */
function noteDecay(midi) {
  return clamp(1.95 - (midi - 48) * 0.024, 0.72, 1.95);
}

/** Roll off the top register a little so high music-box notes never feel shrill. */
function registerGain(midi) {
  return midi > 84 ? Math.max(0.72, 1 - (midi - 84) * 0.035) : 1;
}

/**
 * Build the stereo impulse response used by the ConvolverNode.
 * Dark, diffuse, decorrelated L/R noise with a short predelay, a few early
 * reflections and an exponential tail; normalized to a fixed peak.
 *
 * @param {{ sampleRate?: number, duration?: number, decay?: number, predelay?: number, damping?: number, seed?: number, targetPeak?: number }} [options]
 * @returns {{ sampleRate: number, duration: number, left: Float32Array, right: Float32Array }}
 */
export function createImpulseData(options = {}) {
  const sampleRate = Math.max(1, Math.floor(Number(options.sampleRate) || 48000));
  const duration = Math.max(
    0.05,
    Number.isFinite(Number(options.duration)) && options.duration !== null && options.duration !== ''
      ? Number(options.duration)
      : IR_DURATION,
  );
  const decay = Math.max(0.05, Number(options.decay) || IR_DECAY);
  const damping = clamp(Number(options.damping) || IR_DAMPING, 0.01, 1);
  const targetPeak = Math.max(0.001, Number(options.targetPeak) || IR_TARGET_PEAK);
  const seed = Number.isFinite(options.seed) ? options.seed : IR_SEED;
  const length = Math.max(1, Math.round(sampleRate * duration));
  const predelaySeconds =
    Number.isFinite(Number(options.predelay)) && options.predelay !== null && options.predelay !== ''
      ? Math.max(0, Number(options.predelay))
      : IR_PREDELAY;
  const predelay = clamp(Math.floor(predelaySeconds * sampleRate), 0, Math.max(0, length - 1));
  const rand = createSeededRandom(seed);
  const left = new Float32Array(length);
  const right = new Float32Array(length);

  const attackSeconds = 0.008;
  const tailSeconds = 0.14;
  let lpL = 0;
  let lpR = 0;
  for (let i = predelay; i < length; i++) {
    const t = (i - predelay) / sampleRate;
    const remain = (length - i) / sampleRate;
    const envelope =
      Math.min(1, t / attackSeconds) * Math.exp(-decay * t) * Math.min(1, remain / tailSeconds);
    // One-pole low-pass on white noise: removes fizz and leaves a warm room.
    lpL += damping * (rand() * 2 - 1 - lpL);
    lpR += damping * (rand() * 2 - 1 - lpR);
    left[i] = lpL * envelope;
    right[i] = lpR * envelope;
  }

  // A few soft early reflections suggest a small room / jewellery-box interior.
  const taps = [
    [0.011, 0.34, -0.18],
    [0.023, -0.22, 0.26],
    [0.037, 0.17, 0.14],
    [0.061, -0.1, -0.16],
  ];
  for (const [delay, gainL, gainR] of taps) {
    const idx = predelay + Math.round(delay * sampleRate);
    if (idx < length) {
      left[idx] += gainL;
      right[idx] += gainR;
    }
  }

  let peak = 0;
  for (let i = 0; i < length; i++) {
    const a = Math.abs(left[i]);
    const b = Math.abs(right[i]);
    if (a > peak) peak = a;
    if (b > peak) peak = b;
  }
  if (peak > 1e-9) {
    const scale = targetPeak / peak;
    for (let i = 0; i < length; i++) {
      left[i] *= scale;
      right[i] *= scale;
    }
  }
  return { sampleRate, duration: length / sampleRate, left, right };
}

// ---------------------------------------------------------------------------
// AudioParam / envelope helpers
// ---------------------------------------------------------------------------

/** Cancel pending automation and hold the parameter at its current value. */
function holdParam(param, at) {
  try {
    if (typeof param.cancelAndHoldAtTime === 'function') {
      param.cancelAndHoldAtTime(at);
      return;
    }
  } catch {
    // Fall through to the manual hold below.
  }
  const current = param.value;
  try {
    param.cancelScheduledValues(at);
  } catch {
    // Ignore.
  }
  try {
    param.setValueAtTime(current, at);
  } catch {
    // Ignore.
  }
}

/**
 * Click-free envelope: linear attack, flat hold, exponential release, tiny
 * linear landing at zero. Returns the time at which the node can be stopped.
 */
function shapeEnvelope(param, startAt, peak, attack, hold, release) {
  const a = Math.max(0.003, attack);
  const h = Math.max(0, hold);
  const r = Math.max(0.02, release);
  const holdEnd = startAt + a + h;
  const endAt = holdEnd + r;
  param.setValueAtTime(0, startAt);
  param.linearRampToValueAtTime(peak, startAt + a);
  param.setValueAtTime(peak, holdEnd);
  param.exponentialRampToValueAtTime(0.0001, endAt);
  param.linearRampToValueAtTime(0, endAt + 0.02);
  return endAt + 0.02;
}

function readStoredMuted() {
  try {
    const storage = globalThis.localStorage;
    return !!storage && storage.getItem(STORAGE_KEY) === 'off';
  } catch {
    return false;
  }
}

function writeStoredMuted(muted) {
  try {
    const storage = globalThis.localStorage;
    if (storage) storage.setItem(STORAGE_KEY, muted ? 'off' : 'on');
  } catch {
    // Private mode / storage disabled: keep the in-memory preference only.
  }
}

// ---------------------------------------------------------------------------
// Soundscape
// ---------------------------------------------------------------------------

/**
 * Lazily-created Web Audio soundscape: looping music-box waltz + soft one-shots.
 * Safe to construct anywhere (including Node): no AudioContext is touched until
 * `unlock()` (or `startMusic()`) is called from a user gesture.
 */
export class Soundscape {
  constructor() {
    /** @type {AudioContext | null} */
    this._ctx = null;
    /** @type {GainNode | null} */ this._master = null;
    /** @type {GainNode | null} */ this._musicBus = null;
    /** @type {GainNode | null} */ this._fxBus = null;
    /** @type {ConvolverNode | null} */ this._reverb = null;
    /** @type {GainNode | null} */ this._reverbWet = null;
    this._noiseBuffer = null;
    this._noiseBufferRate = 0;
    this._stateHandler = null;

    this._muted = readStoredMuted();
    this._unlocked = false;
    this._disposed = false;

    // Music transport state. `_musicWanted` remembers user intent across mute,
    // tab suspension and restarts; `_musicActive` is the live scheduler.
    this._musicWanted = false;
    this._musicActive = false;
    this._musicTimer = null;
    this._musicVoices = new Set();
    this._eventIndex = 0;
    this._loopBaseTime = 0;
    this._nextNoteTime = 0;
  }

  /** True when sound is muted (persisted preference; default is on). */
  get muted() {
    return this._muted;
  }

  /** True once an AudioContext exists and has been resumed by a user gesture. */
  get unlocked() {
    return (
      this._unlocked && !this._disposed && !!this._ctx && this._ctx.state !== 'closed'
    );
  }

  /** True while the waltz scheduler is running (false when muted/suspended/stopped). */
  get musicPlaying() {
    return (
      this._musicActive &&
      !this._muted &&
      !this._disposed &&
      !!this._ctx &&
      this._ctx.state === 'running'
    );
  }

  // -- lifecycle ------------------------------------------------------------

  /**
   * Create (if needed) and resume the AudioContext. Call from a user gesture.
   * Idempotent and safe to call repeatedly; resolves to true when audio is live.
   *
   * @returns {Promise<boolean>}
   */
  async unlock() {
    if (this._disposed) return false;
    const ctx = this._ensureContext();
    if (!ctx || ctx.state === 'closed') return false;
    if (ctx.state !== 'running') {
      try {
        await ctx.resume();
      } catch {
        // Autoplay policy blocked the resume; caller can retry on a later gesture.
      }
    }
    const running = ctx.state === 'running';
    this._unlocked = running;
    if (!running) return false;
    this._applyMasterGain(false);
    if (this._musicWanted && !this._muted && !this._musicActive) this._beginMusic();
    return true;
  }

  /**
   * Suspend audio for a hidden tab: pauses music (intent is remembered) and
   * suspends the context. Safe before unlock and safe to call repeatedly.
   *
   * @returns {Promise<void>}
   */
  async suspend() {
    if (this._disposed) return;
    const ctx = this._ctx;
    if (!ctx || ctx.state === 'closed') return;
    this._cancelScheduler();
    this._fadeOutMusicVoices(0.1);
    try {
      if (ctx.state !== 'closed') await ctx.suspend();
    } catch {
      // Nothing else to do; the tab is hidden anyway.
    }
  }

  /**
   * Resume a suspended, previously-unlocked context and restart wanted music.
   * Never creates an AudioContext. Resolves to true when audio is running.
   *
   * @returns {Promise<boolean>}
   */
  async resume() {
    if (this._disposed) return false;
    const ctx = this._ctx;
    if (!ctx || ctx.state === 'closed') return false;
    if (ctx.state !== 'running') {
      try {
        await ctx.resume();
      } catch {
        // Still blocked; a later gesture can try again.
      }
    }
    const running = ctx.state === 'running';
    if (!running) return false;
    this._unlocked = true;
    this._applyMasterGain(false);
    if (this._musicWanted && !this._muted && !this._musicActive) this._beginMusic();
    return true;
  }

  /**
   * Close the AudioContext, stop the scheduler and drop every timer/voice.
   * Idempotent; the instance is inert afterwards.
   *
   * @returns {Promise<void>}
   */
  async dispose() {
    if (this._disposed) return;
    this._disposed = true;
    this._musicWanted = false;
    this._unlocked = false;
    this._cancelScheduler();
    const ctx = this._ctx;
    const voices = Array.from(this._musicVoices);
    this._musicVoices.clear();
    for (const voice of voices) {
      try {
        voice.cleanup();
      } catch {
        // Ignore cleanup errors during teardown.
      }
    }
    if (ctx && this._stateHandler && typeof ctx.removeEventListener === 'function') {
      try {
        ctx.removeEventListener('statechange', this._stateHandler);
      } catch {
        // Ignore.
      }
    }
    this._stateHandler = null;
    this._noiseBuffer = null;
    this._noiseBufferRate = 0;
    this._master = null;
    this._musicBus = null;
    this._fxBus = null;
    this._reverb = null;
    this._reverbWet = null;
    this._ctx = null;
    if (ctx && ctx.state !== 'closed' && typeof ctx.close === 'function') {
      try {
        await ctx.close();
      } catch {
        // Context may already be closed by the browser.
      }
    }
  }

  // -- mute preference ------------------------------------------------------

  /**
   * Set the persisted mute preference. Muting fades the master gain, stops the
   * music scheduler (remembering the music intent); unmuting restores gain and
   * restarts the waltz if it was wanted and the context is already unlocked.
   * Safe before unlock, while muted and after dispose.
   *
   * @param {boolean} value
   */
  setMuted(value) {
    const next = Boolean(value);
    writeStoredMuted(next);
    if (this._muted === next) return;
    this._muted = next;
    if (this._disposed) return;

    if (next) {
      // Mute: silence the master instantly-ish and tear down music quickly.
      this._stopMusicInternal();
      this._applyMasterGain(true);
      return;
    }

    // Unmute: restore gain, then restart the waltz if it was wanted.
    this._applyMasterGain(false);
    const ctx = this._ctx;
    if (!ctx || ctx.state === 'closed') {
      // Only unlock automatically when music was explicitly wanted; an unmute
      // click is a user gesture, so creating the context here is allowed.
      if (this._musicWanted) void this.unlock();
      return;
    }
    if (ctx.state !== 'running') {
      void this.unlock();
      return;
    }
    this._unlocked = true;
    if (this._musicWanted && !this._musicActive) this._beginMusic();
  }

  // -- music transport ------------------------------------------------------

  /**
   * Start the looping music-box waltz. Unlocks the context if necessary; safe
   * to call while muted or repeatedly (never starts two schedulers).
   * Resolves to true when the waltz is playing after the call.
   *
   * @returns {Promise<boolean>}
   */
  async startMusic() {
    if (this._disposed) return false;
    this._musicWanted = true;
    if (this._muted) return false;
    const ok = await this.unlock();
    if (!ok || this._disposed || this._muted || !this._musicWanted) {
      return Boolean(this.musicPlaying);
    }
    if (!this._musicActive) this._beginMusic();
    return this.musicPlaying;
  }

  /**
   * Fade the waltz out and stop its scheduler. Safe to call while muted or
   * before unlock; also clears the "music wanted" intent so unmuting later
   * does not restart it.
   */
  stopMusic() {
    this._musicWanted = false;
    if (this._disposed) return;
    this._stopMusicInternal();
  }

  // -- one-shot effects -----------------------------------------------------

  /**
   * Play one pentatonic music-box note (index 0–6, clamped). Safe before
   * unlock and while muted (no-op). If a context already exists but is
   * suspended, it is resumed before the note plays.
   *
   * @param {number} [index]
   */
  chime(index = 0) {
    const parsed = Number(index);
    const noteIndex = Number.isFinite(parsed)
      ? clamp(Math.round(parsed), 0, CHIME_NOTES.length - 1)
      : 0;
    const midi = CHIME_NOTES[noteIndex];
    this._runFx((ctx, when) => {
      this._playPluck(ctx, this._fxBus, midiToFrequency(midi), when, {
        gain: 0.62,
        decay: 1.75,
      });
    });
  }

  /** A little cascade of high music-box twinkles with a breath of air. */
  sparkle() {
    this._runFx((ctx, when) => {
      const notes = [N.C6, N.D6, N.F6, N.G6, N.A6, N.C7];
      const pans = [-0.42, 0.34, -0.18, 0.46, -0.28, 0.22];
      const gains = [0.3, 0.27, 0.24, 0.21, 0.18, 0.15];
      notes.forEach((midi, i) => {
        this._playPluck(ctx, this._fxBus, midiToFrequency(midi), when + i * 0.055, {
          gain: gains[i],
          decay: 0.9 - i * 0.05,
          pan: pans[i],
        });
      });
      this._playNoise(ctx, this._fxBus, when + 0.02, {
        gain: 0.45,
        attack: 0.14,
        hold: 0.08,
        release: 0.6,
        filter: 'bandpass',
        freq: 2600,
        endFreq: 3600,
        q: 1.1,
        pan: 0.1,
      });
    });
  }

  /** A warm ascending wish arpeggio over a soft pad and a rising shimmer. */
  wish() {
    this._runFx((ctx, when) => {
      // Warm bed and a quiet rising sine for the "wish taking off" feeling.
      this._playTone(ctx, this._fxBus, when, {
        freq: midiToFrequency(N.F4),
        gain: 0.18,
        attack: 0.35,
        hold: 0.85,
        release: 0.85,
      });
      this._playTone(ctx, this._fxBus, when + 0.05, {
        freq: midiToFrequency(N.C5),
        endFreq: midiToFrequency(N.C6),
        gain: 0.09,
        attack: 0.4,
        hold: 0.45,
        release: 0.85,
        glide: 1.1,
      });
      const arp = [N.F5, N.A5, N.C6, N.F6];
      const pans = [-0.2, 0.15, -0.1, 0.25];
      arp.forEach((midi, i) => {
        this._playPluck(ctx, this._fxBus, midiToFrequency(midi), when + 0.02 + i * 0.13, {
          gain: 0.42 - i * 0.035,
          decay: 1.8 - i * 0.08,
          pan: pans[i],
        });
      });
      this._playNoise(ctx, this._fxBus, when + 0.1, {
        gain: 0.34,
        attack: 0.5,
        hold: 0.25,
        release: 0.8,
        filter: 'bandpass',
        freq: 1600,
        endFreq: 3000,
        q: 1,
        pan: 0.05,
      });
    });
  }

  /** Two soft heartbeats with a warm F–A third on top. */
  heart() {
    this._runFx((ctx, when) => {
      const thump = (at, freq, gain) => {
        this._playTone(ctx, this._fxBus, at, {
          freq,
          endFreq: freq * 0.5,
          gain,
          attack: 0.012,
          hold: 0.03,
          release: 0.2,
          glide: 0.16,
        });
      };
      thump(when, 128, 0.55);
      thump(when + 0.23, 112, 0.4);
      this._playPluck(ctx, this._fxBus, midiToFrequency(N.F5), when + 0.04, {
        gain: 0.25,
        decay: 1.5,
        pan: -0.12,
      });
      this._playPluck(ctx, this._fxBus, midiToFrequency(N.A5), when + 0.15, {
        gain: 0.21,
        decay: 1.5,
        pan: 0.12,
      });
    });
  }

  /** A soft wind swell: two filtered-noise gusts and a low body, ~3.8 s. */
  storm() {
    this._runFx((ctx, when) => {
      this._playNoise(ctx, this._fxBus, when, {
        gain: 1.9,
        attack: 1.2,
        hold: 0.7,
        release: 1.7,
        filter: 'bandpass',
        freq: 300,
        endFreq: 660,
        settleFreq: 340,
        q: 0.7,
        pan: -0.35,
        offset: 0,
      });
      this._playNoise(ctx, this._fxBus, when + 0.15, {
        gain: 1.0,
        attack: 1.35,
        hold: 0.55,
        release: 1.6,
        filter: 'bandpass',
        freq: 780,
        endFreq: 1250,
        settleFreq: 820,
        q: 0.9,
        pan: 0.35,
        offset: 1.4,
      });
      this._playTone(ctx, this._fxBus, when + 0.2, {
        freq: 72,
        endFreq: 58,
        gain: 0.11,
        attack: 1.4,
        hold: 0.5,
        release: 1.5,
        glide: 2.4,
      });
    });
  }

  /** Two gentle hand-bell strikes, a fifth apart (A5 → E6). */
  bell() {
    this._runFx((ctx, when) => {
      this._playPluck(ctx, this._fxBus, midiToFrequency(N.A5), when, {
        gain: 0.8,
        decay: 1.8,
        partials: BELL_PARTIALS,
        pan: -0.1,
      });
      this._playPluck(ctx, this._fxBus, midiToFrequency(N.E6), when + 0.15, {
        gain: 0.46,
        decay: 1.4,
        partials: BELL_PARTIALS,
        pan: 0.15,
      });
    });
  }

  /** Paper rustle plus a warm F–A–C–F shimmer, as if opening a letter. */
  letter() {
    this._runFx((ctx, when) => {
      this._playNoise(ctx, this._fxBus, when, {
        gain: 0.95,
        attack: 0.05,
        hold: 0.08,
        release: 0.28,
        filter: 'bandpass',
        freq: 2300,
        endFreq: 1500,
        q: 0.7,
        pan: -0.2,
        offset: 0,
      });
      this._playNoise(ctx, this._fxBus, when + 0.17, {
        gain: 0.65,
        attack: 0.06,
        hold: 0.06,
        release: 0.32,
        filter: 'bandpass',
        freq: 1700,
        endFreq: 1200,
        q: 0.7,
        pan: 0.2,
        offset: 0.9,
      });
      const arp = [N.F5, N.A5, N.C6, N.F6];
      const pans = [-0.15, 0.12, -0.08, 0.18];
      arp.forEach((midi, i) => {
        this._playPluck(ctx, this._fxBus, midiToFrequency(midi), when + 0.05 + i * 0.11, {
          gain: 0.3 - i * 0.025,
          decay: 1.5,
          pan: pans[i],
        });
      });
      this._playTone(ctx, this._fxBus, when + 0.04, {
        freq: midiToFrequency(N.F4),
        gain: 0.15,
        attack: 0.22,
        hold: 0.6,
        release: 0.8,
      });
    });
  }

  /** Tiny, soft UI tick: a rounded triangle blip with a whisper of paper. */
  uiClick() {
    this._runFx((ctx, when) => {
      this._playTone(ctx, this._fxBus, when, {
        freq: 760,
        endFreq: 540,
        type: 'triangle',
        gain: 0.2,
        attack: 0.004,
        hold: 0.012,
        release: 0.07,
        glide: 0.08,
      });
      this._playNoise(ctx, this._fxBus, when, {
        gain: 0.4,
        attack: 0.004,
        hold: 0.004,
        release: 0.035,
        filter: 'bandpass',
        freq: 2400,
        q: 1.2,
      });
    });
  }

  // -- internals: context / graph -------------------------------------------

  /** Create the AudioContext and graph on first use; returns null if unavailable. */
  _ensureContext() {
    if (this._disposed) return null;
    if (this._ctx) return this._ctx;
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (typeof AC !== 'function') return null;
    let ctx;
    try {
      ctx = new AC();
    } catch {
      return null;
    }
    try {
      this._buildGraph(ctx);
    } catch {
      try {
        if (typeof ctx.close === 'function') ctx.close();
      } catch {
        // Ignore.
      }
      return null;
    }
    this._ctx = ctx;
    const handleStateChange = () => {
      if (this._ctx !== ctx || this._disposed) return;
      const state = ctx.state;
      if (state === 'running') {
        this._unlocked = true;
        // The browser may resume a context on its own (e.g. after an interruption).
        if (this._musicWanted && !this._muted && !this._musicActive) {
          this._applyMasterGain(false);
          this._beginMusic();
        }
      } else if (state === 'suspended') {
        // Pause scheduling; `_musicWanted` is kept so resume() can pick it up.
        if (this._musicActive) {
          this._cancelScheduler();
          this._fadeOutMusicVoices(0.08);
        }
      } else if (state === 'closed') {
        this._unlocked = false;
        this._cancelScheduler();
      }
    };
    this._stateHandler = handleStateChange;
    if (typeof ctx.addEventListener === 'function') {
      ctx.addEventListener('statechange', handleStateChange);
    } else {
      try {
        ctx.onstatechange = handleStateChange;
      } catch {
        // Optional listener only.
      }
    }
    return ctx;
  }

  /** Build master → buses → generated reverb; everything audible hangs off master. */
  _buildGraph(ctx) {
    const master = ctx.createGain();
    master.gain.value = this._muted ? 0 : MASTER_VOLUME;
    master.connect(ctx.destination);

    const musicBus = ctx.createGain();
    musicBus.gain.value = MUSIC_BUS_GAIN;
    musicBus.connect(master);

    const fxBus = ctx.createGain();
    fxBus.gain.value = FX_BUS_GAIN;
    fxBus.connect(master);

    let reverb = null;
    let reverbWet = null;
    const sampleRate = Number(ctx.sampleRate) > 0 ? ctx.sampleRate : 48000;
    if (typeof ctx.createConvolver === 'function' && typeof ctx.createBuffer === 'function') {
      try {
        const data = createImpulseData({ sampleRate });
        const buffer = ctx.createBuffer(2, data.left.length, sampleRate);
        buffer.getChannelData(0).set(data.left);
        buffer.getChannelData(1).set(data.right);

        reverb = ctx.createConvolver();
        reverb.buffer = buffer;
        try {
          reverb.normalize = true;
        } catch {
          // `normalize` is optional; default behaviour is fine.
        }
        reverbWet = ctx.createGain();
        reverbWet.gain.value = REVERB_WET;
        reverb.connect(reverbWet);
        reverbWet.connect(master);

        const musicSend = ctx.createGain();
        musicSend.gain.value = MUSIC_REVERB_SEND;
        musicBus.connect(musicSend);
        musicSend.connect(reverb);

        const fxSend = ctx.createGain();
        fxSend.gain.value = FX_REVERB_SEND;
        fxBus.connect(fxSend);
        fxSend.connect(reverb);
      } catch {
        // Convolution is a nicety: fall back to a clean dry mix.
        safeDisconnect(reverbWet);
        safeDisconnect(reverb);
        reverb = null;
        reverbWet = null;
      }
    }

    this._master = master;
    this._musicBus = musicBus;
    this._fxBus = fxBus;
    this._reverb = reverb;
    this._reverbWet = reverbWet;
  }

  /** Apply the current mute state to the master gain (short, click-free ramps). */
  _applyMasterGain(immediate = false) {
    const ctx = this._ctx;
    const master = this._master;
    if (!ctx || !master || ctx.state === 'closed') return;
    const target = this._muted ? 0 : MASTER_VOLUME;
    const now = ctx.currentTime;
    try {
      holdParam(master.gain, now);
      master.gain.linearRampToValueAtTime(target, now + (immediate ? 0.025 : 0.04));
    } catch {
      try {
        master.gain.value = target;
      } catch {
        // Last-resort fallback; nothing else to do.
      }
    }
  }

  // -- internals: music scheduler -------------------------------------------

  /** Start the scheduler if allowed; never creates a second timer. */
  _beginMusic() {
    if (this._disposed || this._musicActive || this._muted || !this._musicWanted) return false;
    const ctx = this._ctx;
    if (!ctx || ctx.state !== 'running' || !this._musicBus) return false;
    if (this._musicTimer !== null) {
      clearInterval(this._musicTimer);
      this._musicTimer = null;
    }
    this._musicActive = true;
    this._eventIndex = 0;
    this._loopBaseTime = ctx.currentTime + MUSIC_START_DELAY;
    this._nextNoteTime = this._loopBaseTime;
    this._scheduleTick();
    this._musicTimer = setInterval(() => this._scheduleTick(), SCHEDULER_INTERVAL_MS);
    return true;
  }

  /** Stop the scheduler timer and mark music inactive. */
  _cancelScheduler() {
    this._musicActive = false;
    if (this._musicTimer !== null) {
      clearInterval(this._musicTimer);
      this._musicTimer = null;
    }
  }

  /** Stop music playback: clear the scheduler and fade/clean up sounding voices. */
  _stopMusicInternal() {
    this._cancelScheduler();
    this._fadeOutMusicVoices(MUSIC_FADE_OUT);
  }

  /** Fade every live music voice out over `fade` seconds and clear the set. */
  _fadeOutMusicVoices(fade = MUSIC_FADE_OUT) {
    if (this._musicVoices.size === 0) return;
    const voices = Array.from(this._musicVoices);
    this._musicVoices.clear();
    const ctx = this._ctx;
    if (!ctx || ctx.state === 'closed') {
      for (const voice of voices) {
        try {
          voice.cleanup();
        } catch {
          // Ignore.
        }
      }
      return;
    }
    const now = ctx.currentTime;
    for (const voice of voices) {
      try {
        voice.fadeOut(now, fade);
      } catch {
        try {
          voice.cleanup();
        } catch {
          // Ignore.
        }
      }
    }
  }

  /**
   * Lookahead scheduler: queue every waltz note that starts before
   * `currentTime + SCHEDULE_AHEAD`. Re-anchors after timer throttling so
   * background tabs never produce a burst of late notes.
   */
  _scheduleTick() {
    if (!this._musicActive || this._disposed) return;
    const ctx = this._ctx;
    if (!ctx || ctx.state !== 'running') return;
    const events = WALTZ_EVENTS;
    const beatSeconds = WALTZ_BEAT_SECONDS;
    const now = ctx.currentTime;

    // If the timer was throttled (hidden tab), jump the loop grid to "now"
    // instead of replaying minutes of missed notes.
    if (this._nextNoteTime < now - 0.05) {
      const loops = Math.max(0, Math.floor((now - 0.05 - this._loopBaseTime) / WALTZ_LOOP_SECONDS));
      this._loopBaseTime += loops * WALTZ_LOOP_SECONDS;
      let index = 0;
      while (index < events.length && this._loopBaseTime + events[index].beat * beatSeconds < now - 0.05) {
        index++;
      }
      if (index >= events.length) {
        index = 0;
        this._loopBaseTime += WALTZ_LOOP_SECONDS;
      }
      this._eventIndex = index;
      this._nextNoteTime = this._loopBaseTime + events[index].beat * beatSeconds;
    }

    const horizon = now + SCHEDULE_AHEAD;
    let safety = 0;
    while (this._nextNoteTime < horizon && safety < 64) {
      safety++;
      const event = events[this._eventIndex];
      this._scheduleMusicNote(event, this._nextNoteTime);
      this._eventIndex++;
      if (this._eventIndex >= events.length) {
        this._eventIndex = 0;
        this._loopBaseTime += WALTZ_LOOP_SECONDS;
      }
      this._nextNoteTime = this._loopBaseTime + events[this._eventIndex].beat * beatSeconds;
    }
  }

  /** Schedule one music-box note of the waltz into the music bus. */
  _scheduleMusicNote(event, when) {
    const ctx = this._ctx;
    if (!ctx || !this._musicBus) return;
    if (when < ctx.currentTime - 0.02) return; // Late after throttling: drop it.
    this._playPluck(ctx, this._musicBus, midiToFrequency(event.midi), when, {
      gain: event.velocity * registerGain(event.midi),
      decay: noteDecay(event.midi),
      partials: MUSIC_BOX_PARTIALS,
      pan: event.pan || 0,
      track: this._musicVoices,
    });
  }

  // -- internals: synthesis --------------------------------------------------

  /**
   * Run a one-shot effect builder if audio is available and unmuted. Never
   * creates an AudioContext; if one already exists but is suspended it is
   * resumed first (a one-shot usually comes from a click).
   */
  _runFx(build) {
    if (this._disposed || this._muted) return;
    const ctx = this._ctx;
    if (!ctx || ctx.state === 'closed' || !this._fxBus) return;
    const play = () => {
      try {
        build(ctx, ctx.currentTime + 0.012);
      } catch {
        // A failing effect must never break the page interaction that triggered it.
      }
    };
    if (ctx.state === 'running') {
      this._unlocked = true;
      play();
      return;
    }
    // Existing context is suspended (tab suspend, iOS interruption, ...):
    // try to resume, then play only if the context actually became runnable.
    try {
      Promise.resolve(ctx.resume())
        .then(() => {
          if (this._disposed || this._muted || this._ctx !== ctx || ctx.state !== 'running') {
            return;
          }
          this._unlocked = true;
          play();
        })
        .catch(() => {
          // Autoplay policy still blocking; drop the effect silently.
        });
    } catch {
      // Ignore resume errors.
    }
  }

  /** Lazily build the reusable mono noise buffer for wind/paper/shimmer. */
  _getNoiseBuffer(ctx) {
    const rate = Math.max(8000, Math.floor(Number(ctx.sampleRate) || 48000));
    if (this._noiseBuffer && this._noiseBufferRate === rate) return this._noiseBuffer;
    if (typeof ctx.createBuffer !== 'function') return null;
    try {
      const length = Math.floor(rate * NOISE_SECONDS);
      const buffer = ctx.createBuffer(1, length, rate);
      const data = buffer.getChannelData(0);
      const rand = createSeededRandom(NOISE_SEED);
      for (let i = 0; i < length; i++) data[i] = rand() * 2 - 1;
      this._noiseBuffer = buffer;
      this._noiseBufferRate = rate;
      return buffer;
    } catch {
      return null;
    }
  }

  /**
   * Schedule a decaying partial tone (music-box / bell). All partials share a
   * click-free envelope; the sum of partial amplitudes is ~1 so `gain` is the
   * approximate peak.
   */
  _playPluck(ctx, bus, freq, when, options = {}) {
    if (!bus) return null;
    const {
      gain = 0.4,
      decay = 1.2,
      attack = 0.006,
      partials = MUSIC_BOX_PARTIALS,
      pan = 0,
      track = null,
    } = options;
    const now = ctx.currentTime;
    const startAt = when < now ? now + 0.002 : when;
    const peak = Math.max(0.0002, gain);

    const env = ctx.createGain();
    let panner = null;
    if (pan && typeof ctx.createStereoPanner === 'function') {
      try {
        panner = ctx.createStereoPanner();
        panner.pan.value = clamp(pan, -1, 1);
        env.connect(panner);
        panner.connect(bus);
      } catch {
        panner = null;
        env.connect(bus);
      }
    } else {
      env.connect(bus);
    }

    const stopAt = shapeEnvelope(env.gain, startAt, peak, attack, 0, decay);
    const nodes = [];
    let lastOsc = null;
    for (const [ratio, amp] of partials) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(Math.max(20, freq * ratio), startAt);
      const partialGain = ctx.createGain();
      partialGain.gain.value = amp;
      osc.connect(partialGain);
      partialGain.connect(env);
      osc.start(startAt);
      osc.stop(stopAt + 0.02);
      nodes.push(osc, partialGain);
      lastOsc = osc;
    }

    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      safeDisconnect(env);
      safeDisconnect(panner);
      for (const node of nodes) safeDisconnect(node);
      if (track) track.delete(voice);
    };
    const voice = {
      env,
      panner,
      nodes,
      cleanup,
      /** Fade this voice out early (used by stopMusic/mute/suspend). */
      fadeOut: (at, fade = 0.25) => {
        const t = Math.max(at, ctx.currentTime);
        try {
          holdParam(env.gain, t);
          env.gain.linearRampToValueAtTime(0, t + fade);
        } catch {
          // Even if automation fails, still stop the oscillators below.
        }
        const stopTime = t + fade + 0.04;
        for (const node of nodes) {
          if (typeof node.stop === 'function') {
            try {
              node.stop(stopTime);
            } catch {
              // Already stopped.
            }
          }
        }
      },
    };
    if (lastOsc) lastOsc.onended = cleanup;
    if (track) track.add(voice);
    return voice;
  }

  /**
   * Schedule a sustaining tone with optional pitch glide (pads, thumps,
   * whooshes, UI blips). Envelope: linear attack → hold → exponential release.
   */
  _playTone(ctx, bus, when, options = {}) {
    if (!bus) return null;
    const {
      freq = 440,
      endFreq = null,
      type = 'sine',
      gain = 0.2,
      attack = 0.02,
      hold = 0.1,
      release = 0.3,
      pan = 0,
      partials = null,
      glide = null,
    } = options;
    const now = ctx.currentTime;
    const startAt = when < now ? now + 0.002 : when;
    const peak = Math.max(0.0002, gain);

    const env = ctx.createGain();
    let panner = null;
    if (pan && typeof ctx.createStereoPanner === 'function') {
      try {
        panner = ctx.createStereoPanner();
        panner.pan.value = clamp(pan, -1, 1);
        env.connect(panner);
        panner.connect(bus);
      } catch {
        panner = null;
        env.connect(bus);
      }
    } else {
      env.connect(bus);
    }

    const stopAt = shapeEnvelope(env.gain, startAt, peak, attack, hold, release);
    const specs = partials && partials.length ? partials : [[1, 1]];
    const nodes = [];
    let lastOsc = null;
    for (const [ratio, amp] of specs) {
      const osc = ctx.createOscillator();
      osc.type = partials ? 'sine' : type;
      osc.frequency.setValueAtTime(Math.max(20, freq * ratio), startAt);
      if (endFreq) {
        const glideSeconds = Math.max(0.02, glide ?? stopAt - startAt);
        osc.frequency.exponentialRampToValueAtTime(
          Math.max(20, endFreq * ratio),
          Math.min(stopAt + 0.02, startAt + glideSeconds),
        );
      }
      const partialGain = ctx.createGain();
      partialGain.gain.value = amp;
      osc.connect(partialGain);
      partialGain.connect(env);
      osc.start(startAt);
      osc.stop(stopAt + 0.02);
      nodes.push(osc, partialGain);
      lastOsc = osc;
    }

    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      safeDisconnect(env);
      safeDisconnect(panner);
      for (const node of nodes) safeDisconnect(node);
    };
    if (lastOsc) lastOsc.onended = cleanup;
    return { env, panner, nodes, cleanup };
  }

  /**
   * Schedule a shaped, filtered-noise burst (wind, paper rustle, shimmer).
   * Filter frequency can sweep during the swell and settle back on release.
   */
  _playNoise(ctx, bus, when, options = {}) {
    if (!bus) return null;
    const {
      gain = 0.2,
      attack = 0.02,
      hold = 0.1,
      release = 0.4,
      filter = 'bandpass',
      freq = 1200,
      endFreq = null,
      settleFreq = null,
      q = 0.8,
      pan = 0,
      offset = 0,
      sweep = null,
    } = options;
    const buffer = this._getNoiseBuffer(ctx);
    if (!buffer || typeof ctx.createBufferSource !== 'function') return null;
    // Noise is only ever used through a shaping filter; without one it would be
    // raw white noise, so skip the layer rather than risk a harsh burst.
    if (typeof ctx.createBiquadFilter !== 'function') return null;
    const now = ctx.currentTime;
    const startAt = when < now ? now + 0.002 : when;
    const peak = Math.max(0.0002, gain);

    const env = ctx.createGain();
    let panner = null;
    if (pan && typeof ctx.createStereoPanner === 'function') {
      try {
        panner = ctx.createStereoPanner();
        panner.pan.value = clamp(pan, -1, 1);
        env.connect(panner);
        panner.connect(bus);
      } catch {
        panner = null;
        env.connect(bus);
      }
    } else {
      env.connect(bus);
    }

    const stopAt = shapeEnvelope(env.gain, startAt, peak, attack, hold, release);
    let source = null;
    let filterNode = null;
    try {
      source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      let tail = source;
      filterNode = ctx.createBiquadFilter();
      filterNode.type = filter;
      filterNode.Q.value = q;
      filterNode.frequency.setValueAtTime(Math.max(20, freq), startAt);
      if (endFreq) {
        const sweepAt =
          startAt +
          Math.min(
            stopAt - startAt,
            Math.max(0.05, sweep ?? Math.max(0.003, attack) + Math.max(0, hold)),
          );
        filterNode.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), sweepAt);
        if (settleFreq) {
          filterNode.frequency.exponentialRampToValueAtTime(Math.max(20, settleFreq), stopAt);
        }
      }
      tail.connect(filterNode);
      tail = filterNode;
      tail.connect(env);
    } catch {
      safeDisconnect(filterNode);
      safeDisconnect(source);
      safeDisconnect(env);
      safeDisconnect(panner);
      return null;
    }

    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      safeDisconnect(env);
      safeDisconnect(panner);
      safeDisconnect(filterNode);
      safeDisconnect(source);
    };
    source.onended = cleanup;

    const duration = Number(buffer.duration) > 0 ? buffer.duration : NOISE_SECONDS;
    const safeOffset = ((Number(offset) || 0) % duration + duration) % duration;
    source.start(startAt, safeOffset);
    source.stop(stopAt + 0.03);
    return { env, panner, nodes: [filterNode, source], cleanup };
  }
}

export default Soundscape;
