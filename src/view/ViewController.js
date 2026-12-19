/**
 * ViewController — the spherical orbit camera rig for the pink Christmas tree.
 *
 * The controller owns all orbit state (`theta`, `phi`, `radius`, zoom, inertia,
 * idle auto-rotation, reset tween and shake) and writes `camera.position` /
 * `camera.lookAt` every time the view changes. The scene keeps ownership of the
 * camera's projection (`aspect`, `fov`); this module never touches
 * `camera.aspect` and only sets `camera.fov` once, in the constructor, when the
 * caller explicitly passes `fovDeg`.
 *
 * Coordinate convention
 * ---------------------
 * The camera orbits `TARGET = (0, FRAME.targetY, 0)`:
 *
 *   x = radius * sin(phi) * sin(theta)
 *   y = target.y + radius * cos(phi)
 *   z = radius * sin(phi) * cos(theta)
 *
 * `theta = 0` therefore puts the camera on +Z looking toward the tree and
 * `theta` is unbounded (full 360° yaw, no wrap, no clamp). `phi` is the polar
 * angle from +Y: `phi = PI / 2` is eye level, values below PI/2 lift the camera
 * above the target. `phi` is clamped to `[PHI_MIN, PHI_MAX]`, a gentle tilt
 * range: the default `1.46` sits slightly above the tree's centre of framing.
 *
 * Time conventions
 * ----------------
 * `update(dt, now)` expects `dt` in **seconds** (frame deltas larger than 0.1s
 * are clamped so a background tab cannot teleport the view). `now` is optional
 * and only used to notice skipped frames for the idle timer; it may be either
 * seconds (`performance.now() / 1000`) or a raw rAF timestamp in milliseconds —
 * the controller detects which from the ratio between `now` and `dt`.
 * `beginDrag`, `dragBy` and `endDrag` also accept an optional `now` in seconds
 * (used for deterministic tests); when omitted they read a monotonic clock.
 *
 * Reduced motion
 * --------------
 * `setReducedMotion(true)` disables idle auto-rotation, ignores `shake()`,
 * scales inertia down to a tiny settling drift, and makes `reset()` snap
 * immediately instead of animating. Direct drag / zoom remain fully responsive.
 */

import { FRAME } from '../scene/ChristmasScene.js';

const TAU = Math.PI * 2;

// ---------------------------------------------------------------------------
// Public tuning constants
// ---------------------------------------------------------------------------

/** Minimum polar angle (radians): camera highest above the target. */
export const PHI_MIN = 1.24;
/** Maximum polar angle (radians): slightly below target height. */
export const PHI_MAX = 1.62;
/** Closest user zoom, as a fraction of the fitted base distance. */
export const ZOOM_MIN = 0.58;
/** Furthest user zoom, as a fraction of the fitted base distance. */
export const ZOOM_MAX = 1.4;
/** Number of angular sectors that make up the circle easter egg. */
export const SECTOR_COUNT = 12;
/** Idle auto-rotation speed (rad/s). Slow enough to read as breathing. */
export const AUTO_ROTATE_SPEED = 0.035;
/** Seconds of view-idle required before auto-rotation may resume. */
export const AUTO_ROTATE_IDLE = 2.5;
/** Yaw radians per horizontal drag pixel. */
export const THETA_PER_PIXEL = 0.0052;
/** Pitch radians per vertical drag pixel. */
export const PHI_PER_PIXEL = 0.0034;
/** Framing margin applied to the fitted base distance. */
export const FRAMING_PADDING = 1.12;
/** Default vertical field of view (degrees). */
export const DEFAULT_FOV = 34;
/** Duration of the animated `reset()` (seconds). */
export const RESET_DURATION = 0.9;

// ---------------------------------------------------------------------------
// Internal tuning
// ---------------------------------------------------------------------------

const MIN_ASPECT = 0.1;
const MAX_ASPECT = 10;
const MIN_FOV = 10;
const MAX_FOV = 100;
const SECTOR_ANGLE = TAU / SECTOR_COUNT;

const MAX_DT = 0.1;
const DEFAULT_DT = 1 / 60;

// Zoom: exponential approach, ~63% in 100ms, ~95% in 300ms.
const ZOOM_SMOOTHING = 10;
const ZOOM_SNAP = 0.0005;

// Drag inertia (flick) physics.
const INERTIA_WINDOW = 0.14; // seconds of drag history used for release velocity
const INERTIA_RELEASE = 0.85; // fraction of flick velocity kept on release
const INERTIA_RELEASE_REDUCED = 0.15; // same, under reduced motion
const INERTIA_DAMPING_THETA = 5.2; // 1/s — yaw glides for ~1.2s
const INERTIA_DAMPING_PHI = 7.5; // 1/s — tilt settles a little faster
const INERTIA_MAX_THETA = 5.5; // rad/s
const INERTIA_MAX_PHI = 1.4; // rad/s
const INERTIA_MIN_THETA = 0.04; // rad/s — below this a flick reads as a stop
const INERTIA_MIN_PHI = 0.025; // rad/s
const INERTIA_STOP = 0.003; // rad/s — light's out
const INERTIA_AUTO_BLOCK = 0.02; // auto-rotate waits until inertia is this slow

// Shake: a short, gently decaying camera shiver in world space.
const SHAKE_SPATIAL = 0.14; // world units at amount = 1
const SHAKE_DAMPING = 7.5; // 1/s — ~0.7s to settle
const SHAKE_MIN = 0.002;
const SHAKE_MAX = 2;

// Idle catch-up: when `now` jumps (skipped frames), count up to this much gap.
const IDLE_GAP_MAX = 60;

// ---------------------------------------------------------------------------
// Pure helpers (exported for tests and for callers that want the math)
// ---------------------------------------------------------------------------

/** Clamp `value` into `[min, max]`. Non-finite values are returned untouched. */
export function clamp(value, min, max) {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

/**
 * Fit the camera distance that frames the tree for a given viewport and FOV.
 *
 * `dist = max(radiusY / tan(fov/2), radiusX * widthScale / (tan(fov/2) * aspect)) * 1.12`
 *
 * @param {number|{aspect?: number, width?: number, height?: number, fovDeg?: number}} aspectOrOptions
 *   Either the viewport aspect ratio (`width / height`), or an options object
 *   (`{ aspect }` or `{ width, height }`, plus optional `fovDeg`).
 * @param {number} [fovDeg=DEFAULT_FOV] Vertical field of view in degrees.
 * @returns {number} Positive, finite base distance in world units.
 */
export function computeBaseDistance(aspectOrOptions, fovDeg = DEFAULT_FOV) {
  let aspect;
  let fov = fovDeg;

  if (aspectOrOptions && typeof aspectOrOptions === 'object') {
    const opts = aspectOrOptions;
    if (
      Number.isFinite(opts.width) &&
      opts.width > 0 &&
      Number.isFinite(opts.height) &&
      opts.height > 0
    ) {
      aspect = opts.width / opts.height;
    } else {
      aspect = opts.aspect;
    }
    if (opts.fovDeg !== undefined) fov = opts.fovDeg;
  } else {
    aspect = aspectOrOptions;
  }

  const safeAspect = clamp(Number.isFinite(aspect) && aspect > 0 ? aspect : 1, MIN_ASPECT, MAX_ASPECT);
  const safeFov = clamp(Number.isFinite(fov) ? fov : DEFAULT_FOV, MIN_FOV, MAX_FOV);
  const tanHalfFov = Math.tan((safeFov * Math.PI) / 360);
  const distForHeight = FRAME.radiusY / tanHalfFov;
  const distForWidth = FRAME.radiusX * clamp(safeAspect * 1.39, .62, 1) / (tanHalfFov * safeAspect);
  return Math.max(distForHeight, distForWidth) * FRAMING_PADDING;
}

/**
 * Which of the 12 angular sectors a yaw angle falls into.
 * Sector 0 spans `[0, 30°)`, sector 11 spans `[330°, 360°)`; `theta = 0` is +Z.
 *
 * @param {number} theta Yaw angle in radians (any value; wraps naturally).
 * @returns {number} Sector index in `[0, 11]`, or `-1` for non-finite input.
 */
export function sectorForTheta(theta) {
  if (!Number.isFinite(theta)) return -1;
  const wrapped = ((theta % TAU) + TAU) % TAU;
  const index = Math.floor(wrapped / SECTOR_ANGLE);
  return index >= SECTOR_COUNT ? SECTOR_COUNT - 1 : index;
}

// ---------------------------------------------------------------------------
// Small internal helpers
// ---------------------------------------------------------------------------

/** Wrap an angle delta into `(-PI, PI]` so rotation takes the short way round. */
function shortestAngleDelta(delta) {
  let d = delta % TAU;
  if (d > Math.PI) d -= TAU;
  else if (d < -Math.PI) d += TAU;
  return d;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function isFiniteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

/** Monotonic-ish clock in seconds, falling back to Date when performance is absent. */
function clockSeconds() {
  if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
    return performance.now() / 1000;
  }
  return Date.now() / 1000;
}

// ---------------------------------------------------------------------------
// ViewController
// ---------------------------------------------------------------------------

export class ViewController {
  /**
   * @param {import('three').PerspectiveCamera|{position: {set(x:number,y:number,z:number): unknown}, lookAt(x:number,y:number,z:number): unknown, fov?: number, aspect?: number, updateProjectionMatrix?: () => void}} camera
   *   Camera owned by the scene. Only `position.set` and `lookAt` are required;
   *   a plain fake camera works in Node without a DOM.
   * @param {object} [options]
   * @param {number} [options.width] Viewport width in CSS pixels (falls back to `camera.aspect`, then 1).
   * @param {number} [options.height] Viewport height in CSS pixels (falls back to `camera.aspect`, then 1).
   * @param {boolean} [options.reducedMotion=false] Start with reduced motion enabled.
   * @param {boolean} [options.autoRotate=true] Enable slow idle auto-rotation.
   * @param {() => void} [options.onCircle] Called once per controller lifetime when the user has
   *   swept all 12 yaw sectors while in control of the view.
   * @param {number} [options.initialTheta=0.16] Initial yaw in radians (0 is +Z).
   * @param {number} [options.initialPhi=1.46] Initial polar angle in radians (clamped to the tilt range).
   * @param {number} [options.fovDeg] Vertical FOV in degrees. When passed it is applied to the
   *   camera; when omitted the controller reads `camera.fov` (falling back to 34).
   */
  constructor(camera, options = {}) {
    const opts = options || {};
    const {
      width,
      height,
      reducedMotion = false,
      autoRotate = true,
      onCircle = null,
      initialTheta = 0.16,
      initialPhi = 1.46,
      fovDeg,
    } = opts;

    this.camera = camera || null;
    this.target = { x: 0, y: FRAME.targetY, z: 0 };

    // --- Field of view -----------------------------------------------------
    const cameraFov = isFiniteNumber(this.camera?.fov) ? this.camera.fov : DEFAULT_FOV;
    const explicitFov = fovDeg !== undefined;
    const resolvedFov = clamp(
      explicitFov && isFiniteNumber(fovDeg) ? fovDeg : cameraFov,
      MIN_FOV,
      MAX_FOV,
    );
    this.fovDeg = resolvedFov;
    if (this.camera && explicitFov && this.camera.fov !== resolvedFov) {
      this.camera.fov = resolvedFov;
      if (typeof this.camera.updateProjectionMatrix === 'function') {
        this.camera.updateProjectionMatrix();
      }
    }

    // --- Viewport ----------------------------------------------------------
    let w = isFiniteNumber(width) && width > 0 ? width : 0;
    let h = isFiniteNumber(height) && height > 0 ? height : 0;
    let aspect;
    if (w > 0 && h > 0) {
      aspect = w / h;
    } else if (isFiniteNumber(this.camera?.aspect) && this.camera.aspect > 0) {
      aspect = this.camera.aspect;
      w = aspect;
      h = 1;
    } else {
      aspect = 1;
      w = 1;
      h = 1;
    }
    this.width = w;
    this.height = h;
    this.aspect = clamp(aspect, MIN_ASPECT, MAX_ASPECT);

    // --- Orbit state -------------------------------------------------------
    this.initialTheta = isFiniteNumber(initialTheta) ? initialTheta : 0.16;
    this.initialPhi = clamp(
      isFiniteNumber(initialPhi) ? initialPhi : 1.46,
      PHI_MIN,
      PHI_MAX,
    );
    this.theta = this.initialTheta;
    this.phi = this.initialPhi;

    this.baseDistance = computeBaseDistance(this.aspect, this.fovDeg);
    this.zoomFactor = 1;
    this.radius = this.baseDistance;
    this.targetRadius = this.baseDistance;

    /** Current yaw angular velocity from a release flick (rad/s). */
    this.thetaVel = 0;
    /** Current pitch angular velocity from a release flick (rad/s). */
    this.phiVel = 0;
    /** True between `beginDrag()` and `endDrag()`. */
    this.dragging = false;

    /** Seconds since the user last controlled the view (drag/zoom/reset). */
    this.idleTime = AUTO_ROTATE_IDLE;
    /** True on frames where idle auto-rotation is being applied. */
    this.autoRotating = false;

    this.reducedMotion = Boolean(reducedMotion);
    this.autoRotateEnabled = Boolean(autoRotate);
    this.onCircle = typeof onCircle === 'function' ? onCircle : () => {};

    /** Sectors (0..11) the user has swept through while in control of the view. */
    this.visitedSectors = new Set();

    // --- Internals ---------------------------------------------------------
    this._circleFired = false;
    this._circlePending = false;

    this._resetActive = false;
    this._resetElapsed = 0;
    this._resetDuration = RESET_DURATION;
    this._resetStartTheta = this.theta;
    this._resetTargetTheta = this.theta;
    this._resetStartPhi = this.phi;
    this._resetTargetPhi = this.phi;
    this._resetStartRadius = this.radius;

    this._shakeAmount = 0;
    this._shakeTime = 0;

    this._dragSamples = [];
    this._lastNow = NaN;

    // Place the camera immediately so the first rendered frame is framed.
    this._applyCamera();
  }

  // -------------------------------------------------------------------------
  // Read-only-ish diagnostics (handy for tests and integration)
  // -------------------------------------------------------------------------

  /** True once the 12-sector circle callback has fired (never resets). */
  get circleFired() {
    return this._circleFired;
  }

  /** Fraction (0..1) of the 12 yaw sectors explored under user control. */
  get circleProgress() {
    return this.visitedSectors.size / SECTOR_COUNT;
  }

  // -------------------------------------------------------------------------
  // Viewport
  // -------------------------------------------------------------------------

  /**
   * Recompute the fitted base distance for a new viewport while preserving the
   * current angles and user zoom factor.
   *
   * The camera's `aspect` / projection belong to the scene: this method does
   * not modify them. The current radius is clamped into the new zoom range and
   * then eases toward `zoomFactor * newBaseDistance` with the normal zoom
   * smoothing (so a resize never teleports the camera; the target is set
   * immediately and `update()` converges within a few frames). A radius that
   * falls outside the new allowed range is clamped immediately.
   *
   * @param {number} width Viewport width in CSS pixels.
   * @param {number} height Viewport height in CSS pixels.
   */
  resize(width, height) {
    const hasW = isFiniteNumber(width) && width > 0;
    const hasH = isFiniteNumber(height) && height > 0;
    if (hasW) this.width = width;
    if (hasH) this.height = height;

    let aspect = this.aspect;
    if (hasW && hasH) aspect = this.width / this.height;
    else if (hasW && this.height > 0) aspect = this.width / this.height;
    else if (hasH && this.width > 0) aspect = this.width / this.height;
    this.aspect = clamp(aspect, MIN_ASPECT, MAX_ASPECT);

    this.baseDistance = computeBaseDistance(this.aspect, this.fovDeg);

    this.zoomFactor = clamp(this.zoomFactor, ZOOM_MIN, ZOOM_MAX);
    const minRadius = this.baseDistance * ZOOM_MIN;
    const maxRadius = this.baseDistance * ZOOM_MAX;

    // A reset in flight always aims for the fitted base distance.
    this.targetRadius = this._resetActive
      ? this.baseDistance
      : clamp(this.zoomFactor * this.baseDistance, minRadius, maxRadius);

    if (!isFiniteNumber(this.radius)) this.radius = this.baseDistance;
    this.radius = clamp(this.radius, minRadius, maxRadius);

    this._applyCamera();
  }

  // -------------------------------------------------------------------------
  // Direct manipulation
  // -------------------------------------------------------------------------

  /**
   * Begin a drag gesture (pointerdown, or hand enters control). Stops any
   * in-flight inertia or reset so the view is caught exactly where it is.
   * Safe to call repeatedly; subsequent calls are ignored while dragging.
   *
   * @param {number} [now] Optional timestamp in seconds (defaults to an internal clock).
   */
  beginDrag(now) {
    this._markInteraction();
    if (this.dragging) return;
    this._cancelReset();
    this.dragging = true;
    this.thetaVel = 0;
    this.phiVel = 0;
    this._dragSamples.length = 0;
    // Seed the velocity history at the grab position so even a one-event flick
    // (grab -> move -> release) has a known starting point.
    this._dragSamples.push({ t: this._time(now), theta: this.theta, phi: this.phi });
  }

  /**
   * Apply a direct drag delta in CSS pixels. Positive `dx` drags the tree to the
   * right (theta decreases, camera orbits left); positive `dy` drags downward
   * (phi decreases, camera rises). The mapping is immediate and 1:1:
   * `theta -= dx * 0.0052`, `phi -= dy * 0.0034`, with `phi` clamped.
   *
   * Works for pointer and hand-driven drags. Calling it without `beginDrag()`
   * still rotates and counts for the circle easter egg; pair it with
   * `beginDrag()` / `endDrag()` for inertia and auto-rotate capture.
   *
   * @param {number} dx Horizontal drag delta in CSS pixels.
   * @param {number} dy Vertical drag delta in CSS pixels.
   * @param {number} [now] Optional timestamp in seconds (defaults to an internal clock).
   */
  dragBy(dx, dy, now) {
    const ddx = isFiniteNumber(dx) ? dx : 0;
    const ddy = isFiniteNumber(dy) ? dy : 0;

    // A no-op drag outside of a gesture (e.g. a resting hand sending 0,0 each
    // frame) must not wake the view or postpone auto-rotation.
    if (ddx === 0 && ddy === 0 && !this.dragging && !this._resetActive) return;

    const prevTheta = this.theta;
    this._markInteraction();
    this._cancelReset();
    this.thetaVel = 0;
    this.phiVel = 0;

    this.theta = isFiniteNumber(this.theta) ? this.theta - ddx * THETA_PER_PIXEL : this.initialTheta;
    const nextPhi = isFiniteNumber(this.phi) ? this.phi - ddy * PHI_PER_PIXEL : this.initialPhi;
    this.phi = clamp(nextPhi, PHI_MIN, PHI_MAX);

    this._recordDragSample(this._time(now));
    // Mark every sector the gesture swept through (continuous drags count even
    // when hand tracking samples coarsely and skips across a boundary).
    this._markThetaPath(prevTheta, this.theta);

    this._applyCamera();
    this._flushCircle();
  }

  /**
   * End a drag gesture and hand the release velocity to the inertia integrator.
   * A release after the hand has been still for more than ~140ms produces no
   * inertia. Safe to call when no drag is active.
   *
   * @param {number} [now] Optional timestamp in seconds (defaults to an internal clock).
   */
  endDrag(now) {
    const tEnd = this._time(now);
    this.dragging = false;
    this._markInteraction();
    this.thetaVel = 0;
    this.phiVel = 0;

    const samples = this._dragSamples;
    const lastSample = samples.length ? samples[samples.length - 1] : null;

    if (lastSample && tEnd >= lastSample.t && tEnd - lastSample.t <= INERTIA_WINDOW) {
      // Anchor at the oldest sample still inside the velocity window.
      let anchor = null;
      for (let i = 0; i < samples.length; i += 1) {
        if (tEnd - samples[i].t <= INERTIA_WINDOW) {
          anchor = samples[i];
          break;
        }
      }
      if (anchor) {
        const span = tEnd - anchor.t;
        if (span >= 0.008) {
          // Clamp the measured flick speed first, then apply the release /
          // reduced-motion scale so the cap behaves identically for both modes.
          const scale = this.reducedMotion ? INERTIA_RELEASE_REDUCED : INERTIA_RELEASE;
          let vTheta = clamp((this.theta - anchor.theta) / span, -INERTIA_MAX_THETA, INERTIA_MAX_THETA);
          let vPhi = clamp((this.phi - anchor.phi) / span, -INERTIA_MAX_PHI, INERTIA_MAX_PHI);
          vTheta *= scale;
          vPhi *= scale;

          if (Math.abs(vTheta) < INERTIA_MIN_THETA) vTheta = 0;
          if (Math.abs(vPhi) < INERTIA_MIN_PHI) vPhi = 0;

          // Never let tilt inertia push further past a bound.
          if (this.phi <= PHI_MIN + 1e-4 && vPhi < 0) vPhi = 0;
          if (this.phi >= PHI_MAX - 1e-4 && vPhi > 0) vPhi = 0;

          this.thetaVel = vTheta;
          this.phiVel = vPhi;
        }
      }
    }

    samples.length = 0;
  }

  // -------------------------------------------------------------------------
  // Zoom / auto-rotate / reduced motion / reset / shake
  // -------------------------------------------------------------------------

  /**
   * Multiply the target zoom by `factor` (`< 1` zooms in, `> 1` zooms out) and
   * ease the camera toward the clamped target. The allowed range is
   * `[0.58, 1.4] × baseDistance`; the zoom factor is preserved across resizes.
   * Starting a zoom takes control of the view (cancels a reset, resets idle).
   *
   * @param {number} factor Positive multiplier; ignored if non-finite or <= 0.
   */
  zoomBy(factor) {
    if (!isFiniteNumber(factor) || factor <= 0) return;
    this._markInteraction();
    this._cancelReset();
    this.zoomFactor = clamp(this.zoomFactor * factor, ZOOM_MIN, ZOOM_MAX);
    const minRadius = this.baseDistance * ZOOM_MIN;
    const maxRadius = this.baseDistance * ZOOM_MAX;
    this.targetRadius = clamp(this.zoomFactor * this.baseDistance, minRadius, maxRadius);
  }

  /**
   * Enable/disable slow idle auto-rotation. Disabling takes effect immediately;
   * enabling resumes once the view has been idle long enough (2.5s), never while
   * dragging, resetting, or still coasting from a flick. Used by modals and
   * gesture-mode pause.
   *
   * @param {boolean} enabled
   */
  setAutoRotate(enabled) {
    const next = Boolean(enabled);
    if (this.autoRotateEnabled === next) return;
    this.autoRotateEnabled = next;
    if (!next) this.autoRotating = false;
  }

  /**
   * Clear the circle easter egg's visited sectors and fired flag. Called when
   * the gift's progress is reset so the recipient can earn it again.
   */
  resetCircleExploration() {
    this.visitedSectors.clear();
    this._circleFired = false;
    this._circlePending = false;
  }

  /**
   * Toggle reduced motion. When enabled: auto-rotation is disabled, `shake()`
   * is ignored and existing shake is cleared, inertia is reduced to a tiny
   * settle, and `reset()` snaps immediately. Direct drag and zoom stay responsive.
   *
   * @param {boolean} reduced
   */
  setReducedMotion(reduced) {
    const next = Boolean(reduced);
    if (this.reducedMotion === next) return;
    this.reducedMotion = next;
    if (next) {
      this._shakeAmount = 0;
      this._shakeTime = 0;
      this.thetaVel *= INERTIA_RELEASE_REDUCED;
      this.phiVel *= INERTIA_RELEASE_REDUCED;
      this.autoRotating = false;
    }
  }

  /**
   * Return to the initial view: `initialTheta`, `initialPhi` and base distance
   * (zoom factor 1). By default the camera eases back over ~0.9s along the
   * shortest angular path; `immediate: true` (or reduced motion) snaps.
   * In-flight drag, inertia and shake are cancelled. The circle easter egg's
   * visited sectors and "already fired" flag are intentionally preserved.
   *
   * @param {{immediate?: boolean}} [options]
   */
  reset({ immediate = false } = {}) {
    this.dragging = false;
    this.thetaVel = 0;
    this.phiVel = 0;
    this._dragSamples.length = 0;
    this._cancelReset();
    this._markInteraction();
    this._shakeAmount = 0;
    this._shakeTime = 0;
    this.zoomFactor = 1;
    this.targetRadius = this.baseDistance;

    if (immediate || this.reducedMotion) {
      this.theta = this.initialTheta;
      this.phi = this.initialPhi;
      this.radius = this.baseDistance;
      this._applyCamera();
      return;
    }

    this._resetActive = true;
    this._resetElapsed = 0;
    this._resetDuration = RESET_DURATION;
    this._resetStartTheta = this.theta;
    this._resetStartPhi = this.phi;
    this._resetStartRadius = this.radius;
    // Rotate the short way around; adjacent yaw values (mod 2PI) end in the same place.
    this._resetTargetTheta = this.theta + shortestAngleDelta(this.initialTheta - this.theta);
    this._resetTargetPhi = this.initialPhi;
  }

  /**
   * Trigger a short, gentle camera shake (e.g. a wish landing or a firework).
   * Ignored under reduced motion. Amplitude accumulates and decays over ~0.7s;
   * it is purely visual and never affects orbit state, sectors, or idle timing.
   *
   * @param {number} [amount=0.5] Shake strength (0..2; default 0.5 ≈ 0.07 world units peak).
   */
  shake(amount = 0.5) {
    if (this.reducedMotion) return;
    if (!isFiniteNumber(amount) || amount <= 0) return;
    if (this._shakeAmount <= 0) this._shakeTime = 0;
    this._shakeAmount = clamp(this._shakeAmount + amount, 0, SHAKE_MAX);
  }

  // -------------------------------------------------------------------------
  // Frame update
  // -------------------------------------------------------------------------

  /**
   * Advance all camera dynamics and write the camera transform.
   *
   * @param {number} dt Frame delta in seconds (clamped to 0.1s; non-finite falls back to 1/60).
   * @param {number} [now] Optional timestamp for idle gap detection; seconds or rAF milliseconds.
   */
  update(dt, now) {
    const dtRaw = isFiniteNumber(dt) ? dt : NaN;
    const dtEff =
      dtRaw > 0 ? Math.min(dtRaw, MAX_DT) : Number.isFinite(dtRaw) ? 0 : DEFAULT_DT;

    this._advanceIdle(dtEff, dtRaw, now);

    if (this._resetActive) {
      this._advanceReset(dtEff);
    } else {
      if (!this.dragging) this._advanceInertia(dtEff);
      this._advanceAutoRotate(dtEff);
      this._advanceZoom(dtEff);
    }

    this._advanceShake(dtEff);

    // Defensive clamp / NaN guards so camera position can never go non-finite.
    const minRadius = this.baseDistance * ZOOM_MIN;
    const maxRadius = this.baseDistance * ZOOM_MAX;
    if (!isFiniteNumber(this.radius)) this.radius = this.baseDistance;
    if (!isFiniteNumber(this.targetRadius)) this.targetRadius = this.baseDistance;
    this.radius = clamp(this.radius, minRadius, maxRadius);
    this.targetRadius = clamp(this.targetRadius, minRadius, maxRadius);

    this._applyCamera();
    this._flushCircle();
  }

  // -------------------------------------------------------------------------
  // Internal: idle / inertia / auto / zoom / reset / shake
  // -------------------------------------------------------------------------

  _cancelReset() {
    this._resetActive = false;
    this._resetElapsed = 0;
  }

  _markInteraction() {
    this.idleTime = 0;
    this.autoRotating = false;
    // The next update must not count the time since the previous frame (or
    // since a drag began) as idle; restart gap tracking from there.
    this._lastNow = NaN;
  }

  _advanceIdle(dtEff, dtRaw, now) {
    const nowValid = isFiniteNumber(now);

    if (this.dragging) {
      this.idleTime = 0;
      if (nowValid) this._lastNow = now;
      return;
    }

    this.idleTime += dtEff;

    if (!nowValid) return;
    const prev = this._lastNow;
    this._lastNow = now;
    if (!isFiniteNumber(prev) || !isFiniteNumber(dtRaw) || dtRaw <= 0 || dtEff <= 0) return;

    const gap = now - prev;
    if (gap <= 0) return;

    // `now` may be in seconds (preferred) or milliseconds (rAF timestamp).
    // `dt` is always seconds, so the gap-to-dt ratio reveals the unit: for a
    // normal frame the ratio is ~1 for seconds and ~1000 for milliseconds.
    // A high threshold keeps clamped `dt` (e.g. 0.05s after a long gap, as the
    // main loop does) from being mistaken for a millisecond clock.
    const rawSec = gap / dtRaw > 500 ? gap / 1000 : gap;
    if (rawSec > dtEff * 1.5) {
      // Frames were skipped (hidden tab, paused loop, long task): that gap was
      // time the user was not controlling the view, so count it as idle.
      this.idleTime += Math.min(rawSec - dtEff, IDLE_GAP_MAX);
    }
  }

  _advanceInertia(dtEff) {
    if (this.thetaVel !== 0) {
      const decay = Math.exp(-INERTIA_DAMPING_THETA * dtEff);
      // Exact integral of exponentially decaying velocity: frame-rate independent.
      const dTheta = (this.thetaVel * (1 - decay)) / INERTIA_DAMPING_THETA;
      this.thetaVel *= decay;
      if (Math.abs(this.thetaVel) < INERTIA_STOP) this.thetaVel = 0;
      if (dTheta !== 0 && Number.isFinite(dTheta)) {
        const from = this.theta;
        this.theta += dTheta;
        // Coasting from a user flick is still user control: it counts for the circle.
        this._markThetaPath(from, this.theta);
      }
    }

    if (this.phiVel !== 0) {
      const decay = Math.exp(-INERTIA_DAMPING_PHI * dtEff);
      const dPhi = (this.phiVel * (1 - decay)) / INERTIA_DAMPING_PHI;
      this.phiVel *= decay;
      if (Math.abs(this.phiVel) < INERTIA_STOP) this.phiVel = 0;
      if (dPhi !== 0 && Number.isFinite(dPhi)) {
        const next = clamp(this.phi + dPhi, PHI_MIN, PHI_MAX);
        if (next <= PHI_MIN || next >= PHI_MAX) this.phiVel = 0;
        this.phi = next;
      }
    }
  }

  _advanceAutoRotate(dtEff) {
    const active =
      this.autoRotateEnabled &&
      !this.reducedMotion &&
      !this.dragging &&
      this.idleTime >= AUTO_ROTATE_IDLE &&
      Math.abs(this.thetaVel) < INERTIA_AUTO_BLOCK &&
      Math.abs(this.phiVel) < INERTIA_AUTO_BLOCK;

    this.autoRotating = active;
    if (active && dtEff > 0) {
      // Deliberately untracked: idle rotation must not count as exploration.
      this.theta += AUTO_ROTATE_SPEED * dtEff;
    }
  }

  _advanceZoom(dtEff) {
    const minRadius = this.baseDistance * ZOOM_MIN;
    const maxRadius = this.baseDistance * ZOOM_MAX;
    const target = clamp(this.targetRadius, minRadius, maxRadius);

    if (!isFiniteNumber(this.radius)) {
      this.radius = target;
      return;
    }
    const diff = target - this.radius;
    if (Math.abs(diff) <= ZOOM_SNAP) {
      this.radius = target;
      return;
    }
    if (dtEff <= 0) return;

    // Exponential approach: responsive first frame, no overshoot, frame-rate independent.
    this.radius += diff * (1 - Math.exp(-ZOOM_SMOOTHING * dtEff));
    if (Math.abs(target - this.radius) <= ZOOM_SNAP) this.radius = target;
  }

  _advanceReset(dtEff) {
    this._resetElapsed += dtEff;
    const t = clamp(this._resetElapsed / this._resetDuration, 0, 1);
    const eased = easeInOutCubic(t);

    this.theta = this._resetStartTheta + (this._resetTargetTheta - this._resetStartTheta) * eased;
    this.phi = clamp(
      this._resetStartPhi + (this._resetTargetPhi - this._resetStartPhi) * eased,
      PHI_MIN,
      PHI_MAX,
    );
    // Target the *current* base distance so a resize during the tween still lands framed.
    this.zoomFactor = 1;
    this.targetRadius = this.baseDistance;
    this.radius = this._resetStartRadius + (this.baseDistance - this._resetStartRadius) * eased;

    if (t >= 1) {
      this._resetActive = false;
      this._resetElapsed = 0;
      this.theta = this.initialTheta;
      this.phi = this.initialPhi;
      this.radius = this.baseDistance;
      this.targetRadius = this.baseDistance;
      this.zoomFactor = 1;
      this.thetaVel = 0;
      this.phiVel = 0;
    }
  }

  _advanceShake(dtEff) {
    if (this._shakeAmount <= 0) return;
    this._shakeTime += dtEff;
    this._shakeAmount *= Math.exp(-SHAKE_DAMPING * dtEff);
    if (this._shakeAmount < SHAKE_MIN) {
      this._shakeAmount = 0;
      this._shakeTime = 0;
    }
  }

  // -------------------------------------------------------------------------
  // Internal: drag velocity history
  // -------------------------------------------------------------------------

  _time(now) {
    return isFiniteNumber(now) ? now : clockSeconds();
  }

  _recordDragSample(t) {
    const samples = this._dragSamples;
    // Clock went backwards (e.g. mixed explicit/internal time): restart history.
    if (samples.length && t < samples[samples.length - 1].t) samples.length = 0;
    samples.push({ t, theta: this.theta, phi: this.phi });
    // Keep at most one sample just outside the window as an anchor.
    while (samples.length > 2 && t - samples[1].t > INERTIA_WINDOW) samples.shift();
  }

  // -------------------------------------------------------------------------
  // Internal: circle easter egg (12 sectors under user control)
  // -------------------------------------------------------------------------

  _markThetaPath(fromTheta, toTheta) {
    if (!isFiniteNumber(fromTheta) || !isFiniteNumber(toTheta)) return;
    const delta = toTheta - fromTheta;
    // Walk in half-sector steps so coarse drag/hand samples still visit every
    // sector that was swept over, in either direction.
    const steps = Math.max(1, Math.ceil(Math.abs(delta) / (SECTOR_ANGLE * 0.5)));
    for (let i = 0; i <= steps; i += 1) {
      this._markSector(fromTheta + (delta * i) / steps);
    }
  }

  _markSector(theta) {
    const sector = sectorForTheta(theta);
    if (sector < 0 || this.visitedSectors.has(sector)) return;
    this.visitedSectors.add(sector);
    if (this.visitedSectors.size >= SECTOR_COUNT && !this._circleFired) {
      this._circleFired = true;
      this._circlePending = true;
    }
  }

  _flushCircle() {
    if (!this._circlePending) return;
    this._circlePending = false;
    try {
      this.onCircle();
    } catch (error) {
      if (typeof console !== 'undefined' && typeof console.error === 'function') {
        console.error('[ViewController] onCircle callback threw:', error);
      }
    }
  }

  // -------------------------------------------------------------------------
  // Internal: camera transform
  // -------------------------------------------------------------------------

  _applyCamera() {
    const camera = this.camera;
    if (!camera || !camera.position || typeof camera.position.set !== 'function') return;

    const target = this.target;
    const theta = isFiniteNumber(this.theta) ? this.theta : this.initialTheta;
    const phi = isFiniteNumber(this.phi)
      ? clamp(this.phi, PHI_MIN, PHI_MAX)
      : this.initialPhi;

    let radius = isFiniteNumber(this.radius) ? this.radius : this.baseDistance;
    radius = clamp(radius, this.baseDistance * ZOOM_MIN, this.baseDistance * ZOOM_MAX);

    const sinPhi = Math.sin(phi);
    let x = target.x + radius * sinPhi * Math.sin(theta);
    let y = target.y + radius * Math.cos(phi);
    let z = target.z + radius * sinPhi * Math.cos(theta);

    // Shake: a short, smooth-onset oscillation layered on the camera position.
    // Starts at zero displacement and is purely visual.
    if (this._shakeAmount > 0) {
      const amp = this._shakeAmount * SHAKE_SPATIAL;
      const t = this._shakeTime;
      const sx = (amp * (Math.sin(t * 47) + 0.55 * Math.sin(t * 71))) / 1.55;
      const sy = (amp * 0.78 * (Math.sin(t * 53) + 0.5 * Math.sin(t * 83))) / 1.5;
      x += sx;
      y += sy;
    }

    camera.position.set(x, y, z);
    if (typeof camera.lookAt === 'function') {
      camera.lookAt(target.x, target.y, target.z);
    }
  }
}

export default ViewController;
