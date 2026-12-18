/**
 * Pure hand-landmark math for the gesture system.
 *
 * Input landmarks are the 21-point MediaPipe hand layout in raw (unmirrored)
 * normalized image coordinates: x in 0..1 left-to-right, y in 0..1
 * top-to-bottom. No MediaPipe imports, no DOM, no dependencies: everything
 * here runs in Node and in the browser and is deterministic.
 *
 * Landmark indices:
 *   0 wrist
 *   1..4  thumb  (CMC, MCP, IP, TIP)
 *   5..8  index  (MCP, PIP, DIP, TIP)
 *   9..12 middle (MCP, PIP, DIP, TIP)
 *   13..16 ring  (MCP, PIP, DIP, TIP)
 *   17..20 pinky (MCP, PIP, DIP, TIP)
 *
 * Normalized coordinates are not isotropic when the image is not square. An
 * "aspect-corrected" coordinate scales x by `aspect` (= width / height), so
 * one unit along x and one unit along y represent the same physical distance.
 * A default aspect of 4/3 matches a 640x480-style webcam feed.
 *
 * All gesture heuristics are based on aspect-corrected distances and joint
 * angles relative to the wrist and palm, which makes them invariant to hand
 * rotation/translation and to the camera's frame aspect ratio.
 */

const RAD2DEG = 180 / Math.PI;
const EPSILON = 1e-9;
const MIN_HAND_SCALE = 1e-3;

// MediaPipe hand landmark indices.
const WRIST = 0;
const THUMB_CMC = 1;
const THUMB_MCP = 2;
const THUMB_IP = 3;
const THUMB_TIP = 4;
const INDEX_MCP = 5;
const INDEX_PIP = 6;
const INDEX_DIP = 7;
const INDEX_TIP = 8;
const MIDDLE_MCP = 9;
const MIDDLE_PIP = 10;
const MIDDLE_DIP = 11;
const MIDDLE_TIP = 12;
const RING_MCP = 13;
const RING_PIP = 14;
const RING_DIP = 15;
const RING_TIP = 16;
const PINKY_MCP = 17;
const PINKY_PIP = 18;
const PINKY_DIP = 19;
const PINKY_TIP = 20;

// Heuristic thresholds, in degrees and handScale-relative units. They are
// deliberately tolerant: relaxed fingers are often slightly curled, while a
// folded finger bends well past these limits.
const FINGER_EXTENDED_MAX_CURL = 80; // total bend across PIP + DIP, in degrees
const FINGER_EXTENDED_MIN_REACH = 1.02; // wrist->tip distance / wrist->PIP distance
const THUMB_EXTENDED_MAX_CURL = 100; // total bend across thumb MCP + IP, in degrees
const THUMB_EXTENDED_MIN_REACH = 1.45; // wrist->thumb tip / wrist->thumb MCP
const THUMB_EXTENDED_MIN_INDEX_GAP = 0.55; // thumb tip -> index MCP, in handScale units
const PINCH_MAX_RATIO = 0.35; // thumb tip -> index tip, in handScale units
const OPEN_PALM_MIN_SPREAD = 0.65; // index tip -> pinky tip, in handScale units

/**
 * Coerce an aspect ratio to a usable positive number.
 * @param {number} aspect
 * @param {number} fallback
 * @returns {number}
 */
function effectiveAspect(aspect, fallback) {
  return typeof aspect === 'number' && Number.isFinite(aspect) && aspect > 0
    ? aspect
    : fallback;
}

/**
 * Aspect-corrected distance between two normalized points.
 * @param {{x:number,y:number}} a
 * @param {{x:number,y:number}} b
 * @param {number} sx Aspect factor already validated.
 * @returns {number}
 */
function distScaled(a, b, sx) {
  const dx = (a.x - b.x) * sx;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

/**
 * Interior angle at joint `b` between segments b->a and b->c, in degrees.
 * Returns 0 for degenerate (zero-length) segments so a collapsed chain is
 * treated as fully folded rather than straight.
 * @param {{x:number,y:number}} a
 * @param {{x:number,y:number}} b
 * @param {{x:number,y:number}} c
 * @param {number} sx Aspect factor already validated.
 * @returns {number} 0..180
 */
function angleAt(a, b, c, sx) {
  const ax = (a.x - b.x) * sx;
  const ay = a.y - b.y;
  const cx = (c.x - b.x) * sx;
  const cy = c.y - b.y;
  const la = Math.hypot(ax, ay);
  const lc = Math.hypot(cx, cy);
  if (la <= EPSILON || lc <= EPSILON) return 0;
  let cos = (ax * cx + ay * cy) / (la * lc);
  if (cos > 1) cos = 1;
  else if (cos < -1) cos = -1;
  return Math.acos(cos) * RAD2DEG;
}

/**
 * Whether one of the four long fingers (index/middle/ring/pinky) is extended.
 *
 * A finger is extended when it is nearly straight across PIP and DIP (small
 * total curl) AND its tip is farther from the wrist than its PIP joint. A
 * folded finger bends strongly and its tip folds back toward (or inside) the
 * PIP radius, so both conditions fail even when the hand is rotated.
 * @param {Array<{x:number,y:number}>} lm
 * @param {number} mcp
 * @param {number} pip
 * @param {number} dip
 * @param {number} tip
 * @param {number} sx
 * @returns {boolean}
 */
function isFingerExtended(lm, mcp, pip, dip, tip, sx) {
  const pipCurl = 180 - angleAt(lm[mcp], lm[pip], lm[dip], sx);
  const dipCurl = 180 - angleAt(lm[pip], lm[dip], lm[tip], sx);
  if (pipCurl + dipCurl > FINGER_EXTENDED_MAX_CURL) return false;

  const pipReach = distScaled(lm[WRIST], lm[pip], sx);
  const tipReach = distScaled(lm[WRIST], lm[tip], sx);
  return tipReach >= pipReach * FINGER_EXTENDED_MIN_REACH;
}

/**
 * Whether the thumb is extended.
 *
 * The thumb's chain (CMC->MCP->IP->TIP) is compared against the wrist and the
 * index MCP. An extended thumb is straight-ish, reaches well beyond its own
 * MCP, and holds its tip away from the index knuckle. A thumb wrapped over the
 * palm is curled, sits close to the index MCP, and/or barely reaches past its
 * own MCP. Requiring both reach and index-knuckle clearance avoids treating a
 * thumb folded across the fingers as extended just because it is long.
 * @param {Array<{x:number,y:number}>} lm
 * @param {number} sx
 * @param {number} handScale
 * @returns {boolean}
 */
function isThumbExtended(lm, sx, handScale) {
  const mcpCurl = 180 - angleAt(lm[THUMB_CMC], lm[THUMB_MCP], lm[THUMB_IP], sx);
  const ipCurl = 180 - angleAt(lm[THUMB_MCP], lm[THUMB_IP], lm[THUMB_TIP], sx);
  if (mcpCurl + ipCurl > THUMB_EXTENDED_MAX_CURL) return false;

  const mcpReach = distScaled(lm[WRIST], lm[THUMB_MCP], sx);
  const tipReach = distScaled(lm[WRIST], lm[THUMB_TIP], sx);
  if (tipReach < mcpReach * THUMB_EXTENDED_MIN_REACH) return false;

  const tipToIndexMcp = distScaled(lm[THUMB_TIP], lm[INDEX_MCP], sx) / handScale;
  return tipToIndexMcp >= THUMB_EXTENDED_MIN_INDEX_GAP;
}

/**
 * Aspect-corrected 2D Euclidean distance between two normalized points.
 * Any `z` component is ignored; MediaPipe's z is relative and noisy, and the
 * gesture heuristics only rely on image-plane geometry.
 *
 * @param {{x:number,y:number}} a
 * @param {{x:number,y:number}} b
 * @param {number} [aspect=1] Image width / height. x is scaled by `aspect`.
 * @returns {number} Distance in aspect-corrected normalized units.
 */
export function distance(a, b, aspect = 1) {
  return distScaled(a, b, effectiveAspect(aspect, 1));
}

/**
 * Analyze a 21-point hand landmark array.
 *
 * Points are aspect-corrected internally for distances/angles, but every
 * returned point (`palm`, `indexTip`, `thumbTip`, `wrist`) is reported in the
 * original normalized image coordinates. The result is deterministic and
 * suitable for running once per video frame.
 *
 * @param {Array<{x:number,y:number,z?:number}>} landmarks 21 MediaPipe hand landmarks.
 * @param {number} [aspect=4/3] Image width / height of the raw camera frame.
 * @returns {{
 *   palm: {x:number, y:number},
 *   indexTip: {x:number, y:number},
 *   thumbTip: {x:number, y:number},
 *   wrist: {x:number, y:number},
 *   handScale: number,
 *   pinchRatio: number,
 *   spread: number,
 *   fingers: {thumb:boolean, index:boolean, middle:boolean, ring:boolean, pinky:boolean},
 *   pinch: boolean,
 *   fist: boolean,
 *   pointing: boolean,
 *   openPalm: boolean,
 *   victory: boolean,
 *   ily: boolean
 * }}
 */
export function handMetrics(landmarks, aspect = 4 / 3) {
  if (!Array.isArray(landmarks) || landmarks.length < 21) {
    throw new TypeError('handMetrics expects an array of 21 hand landmarks');
  }
  for (let i = 0; i < 21; i += 1) {
    const p = landmarks[i];
    if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y)) {
      throw new TypeError(`handMetrics landmark ${i} must have finite x and y`);
    }
  }

  const lm = landmarks;
  const sx = effectiveAspect(aspect, 4 / 3);

  // Wrist -> middle-finger MCP is the stable reference length of the palm.
  const rawScale = distScaled(lm[WRIST], lm[MIDDLE_MCP], sx);
  const handScale = rawScale > MIN_HAND_SCALE ? rawScale : MIN_HAND_SCALE;

  // Palm center: mean of wrist + the four MCP knuckles (original coords).
  const palmX = (lm[WRIST].x + lm[INDEX_MCP].x + lm[MIDDLE_MCP].x + lm[RING_MCP].x + lm[PINKY_MCP].x) / 5;
  const palmY = (lm[WRIST].y + lm[INDEX_MCP].y + lm[MIDDLE_MCP].y + lm[RING_MCP].y + lm[PINKY_MCP].y) / 5;

  const pinchRatio = distScaled(lm[THUMB_TIP], lm[INDEX_TIP], sx) / handScale;
  const spread = distScaled(lm[INDEX_TIP], lm[PINKY_TIP], sx) / handScale;

  const fingers = {
    thumb: isThumbExtended(lm, sx, handScale),
    index: isFingerExtended(lm, INDEX_MCP, INDEX_PIP, INDEX_DIP, INDEX_TIP, sx),
    middle: isFingerExtended(lm, MIDDLE_MCP, MIDDLE_PIP, MIDDLE_DIP, MIDDLE_TIP, sx),
    ring: isFingerExtended(lm, RING_MCP, RING_PIP, RING_DIP, RING_TIP, sx),
    pinky: isFingerExtended(lm, PINKY_MCP, PINKY_PIP, PINKY_DIP, PINKY_TIP, sx),
  };

  const allLongFingersCurled =
    !fingers.index && !fingers.middle && !fingers.ring && !fingers.pinky;

  const fist = allLongFingersCurled;
  // A pinch is a thumb/index touch with a non-fist hand, so a tight fist whose
  // thumb rests next to the folded index tip does not count as a pinch.
  const pinch = !fist && pinchRatio <= PINCH_MAX_RATIO;
  const pointing = fingers.index && !fingers.middle && !fingers.ring && !fingers.pinky;
  const victory = fingers.index && fingers.middle && !fingers.ring && !fingers.pinky;
  const ily = fingers.thumb && fingers.index && fingers.pinky && !fingers.middle && !fingers.ring;
  const openPalm =
    fingers.index &&
    fingers.middle &&
    fingers.ring &&
    fingers.pinky &&
    spread >= OPEN_PALM_MIN_SPREAD &&
    !pinch;

  return {
    palm: { x: palmX, y: palmY },
    indexTip: { x: lm[INDEX_TIP].x, y: lm[INDEX_TIP].y },
    thumbTip: { x: lm[THUMB_TIP].x, y: lm[THUMB_TIP].y },
    wrist: { x: lm[WRIST].x, y: lm[WRIST].y },
    handScale,
    pinchRatio,
    spread,
    fingers,
    pinch,
    fist,
    pointing,
    openPalm,
    victory,
    ily,
  };
}

/**
 * Copy the coordinate fields of a point, preserving an optional finite z.
 * @param {{x:number,y:number,z?:number}} p
 * @returns {{x:number,y:number,z?:number}}
 */
function copyPoint(p) {
  const out = { x: p.x, y: p.y };
  if (Number.isFinite(p.z)) out.z = p.z;
  return out;
}

/**
 * Exponential smoothing for a tracked 2D point (optionally with z).
 *
 * - `previous == null` and `next == null` -> `null`.
 * - `previous == null` -> a copy of `next` (no history yet).
 * - `next == null` -> a copy of `previous` (hold the last known position).
 * - Otherwise -> `previous + (next - previous) * alpha` per coordinate.
 *
 * `alpha` is clamped to 0..1 (0 = keep previous, 1 = snap to next). Inputs are
 * never mutated. A finite `z` on either point is smoothed/preserved too.
 *
 * @param {{x:number,y:number,z?:number}|null} previous
 * @param {{x:number,y:number,z?:number}|null} next
 * @param {number} alpha Smoothing factor in 0..1.
 * @returns {{x:number,y:number,z?:number}|null}
 */
export function smoothPoint(previous, next, alpha) {
  if (next == null) return previous == null ? null : copyPoint(previous);
  if (previous == null) return copyPoint(next);

  const a = Number.isFinite(alpha) ? Math.min(1, Math.max(0, alpha)) : 0.5;
  const out = {
    x: previous.x + (next.x - previous.x) * a,
    y: previous.y + (next.y - previous.y) * a,
  };
  const prevZ = previous.z;
  const nextZ = next.z;
  if (Number.isFinite(prevZ) || Number.isFinite(nextZ)) {
    const pz = Number.isFinite(prevZ) ? prevZ : 0;
    const nz = Number.isFinite(nextZ) ? nextZ : 0;
    out.z = pz + (nz - pz) * a;
  }
  return out;
}

/**
 * Convert a normalized hand point to viewport pixels for a mirrored selfie
 * view. With `mirror` enabled (the default), x is flipped:
 * `x' = (1 - x) * width`; y is never flipped: `y' = y * height`. Coordinates
 * outside 0..1 are accepted (useful for off-screen or extrapolated points) and
 * are not clamped.
 *
 * @param {{x:number,y:number}} point Normalized image point.
 * @param {{width:number,height:number}} viewport Target viewport size in pixels.
 * @param {{mirror?:boolean}} [options]
 * @returns {{x:number,y:number}} Viewport pixel coordinates.
 */
export function mapToViewport(point, viewport, { mirror = true } = {}) {
  const width = viewport.width;
  const height = viewport.height;
  return {
    x: mirror ? (1 - point.x) * width : point.x * width,
    y: point.y * height,
  };
}
