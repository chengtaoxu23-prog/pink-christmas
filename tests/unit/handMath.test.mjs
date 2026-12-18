import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  handMetrics,
  smoothPoint,
  mapToViewport,
  distance,
} from '../../src/gesture/handMath.js';

// ---------------------------------------------------------------------------
// Synthetic 21-point hand builder
//
// Canonical geometry is defined in "handScale units": wrist at (0, 0),
// fingers pointing up (-y), thumb on the -x side, and wrist -> middle MCP
// exactly 1.0 long. `makeLandmarks` rotates, scales, and places that skeleton
// in normalized image coordinates for a given camera aspect ratio, so the same
// physical hand can be rendered at any rotation/aspect for invariance tests.
// ---------------------------------------------------------------------------

const DEG = Math.PI / 180;
const DEFAULT_ASPECT = 4 / 3;
const DEFAULT_HAND_SCALE = 0.16;
const DEFAULT_WRIST = [0.5, 0.62];

const FINGER_ORDER = ['index', 'middle', 'ring', 'pinky'];

const FINGER_LAYOUT = {
  index: { mcp: [-0.3, -0.95], lengths: [0.42, 0.27, 0.23] },
  middle: { mcp: [0.0, -1.0], lengths: [0.46, 0.29, 0.25] },
  ring: { mcp: [0.28, -0.95], lengths: [0.42, 0.27, 0.23] },
  pinky: { mcp: [0.52, -0.82], lengths: [0.34, 0.21, 0.19] },
};

// Thumb chains, ordered CMC -> MCP -> IP -> TIP.
const THUMB = {
  extended: [
    [-0.32, -0.28],
    [-0.62, -0.48],
    [-0.88, -0.7],
    [-1.12, -0.94],
  ],
  tucked: [
    [-0.32, -0.28],
    [-0.48, -0.55],
    [-0.33, -0.8],
    [-0.1, -0.88],
  ],
  // Thumb wrapped over a fist, its tip resting right next to the folded index
  // tip (-0.383, -1.104) so that pinchRatio is well below the pinch threshold.
  onIndexTip: [
    [-0.32, -0.28],
    [-0.48, -0.55],
    [-0.4, -0.82],
    [-0.36, -1.08],
  ],
  // Thumb touching the bent index tip of the pinch pose (see PINCH_FINGERS).
  pinch: [
    [-0.32, -0.28],
    [-0.62, -0.48],
    [-0.86, -0.85],
    [-0.834, -1.399],
  ],
};

/**
 * Build the four points (MCP, PIP, DIP, TIP) of a finger.
 * `base` is the angle of the proximal phalanx measured from "up" (-y), positive
 * toward +x. `bend1`/`bend2` are the signed bends at PIP and DIP; extended
 * fingers use small bends, curled fingers fold back toward the palm.
 */
function buildFingerChain(mcp, lengths, base, bend1, bend2) {
  const angles = [base * DEG, (base + bend1) * DEG, (base + bend1 + bend2) * DEG];
  const points = [[mcp[0], mcp[1]]];
  let x = mcp[0];
  let y = mcp[1];
  for (let i = 0; i < 3; i += 1) {
    x += lengths[i] * Math.sin(angles[i]);
    y -= lengths[i] * Math.cos(angles[i]);
    points.push([x, y]);
  }
  return points;
}

/** Assemble 21 canonical points: wrist, thumb, index, middle, ring, pinky. */
function buildCanonicalHand({ fingers, thumb }) {
  const points = [[0, 0], ...thumb];
  for (const fingerName of FINGER_ORDER) {
    const layout = FINGER_LAYOUT[fingerName];
    const spec = fingers[fingerName];
    points.push(
      ...buildFingerChain(layout.mcp, layout.lengths, spec.base, spec.bend1, spec.bend2),
    );
  }
  assert.equal(points.length, 21, 'synthetic hand must have 21 landmarks');
  return points;
}

/**
 * Convert a canonical pose to raw (unmirrored) normalized image landmarks.
 * Rotation happens in aspect-corrected space so the physical hand shape is
 * preserved; x is then converted back to normalized image coordinates.
 */
function makeLandmarks(
  pose,
  {
    aspect = DEFAULT_ASPECT,
    rotation = 0,
    handScale = DEFAULT_HAND_SCALE,
    wrist = DEFAULT_WRIST,
  } = {},
) {
  const canonical = buildCanonicalHand(pose);
  const cos = Math.cos(rotation * DEG);
  const sin = Math.sin(rotation * DEG);
  const wristX = wrist[0] * aspect;
  const wristY = wrist[1];
  return canonical.map(([cx, cy]) => {
    const x = cx * handScale;
    const y = cy * handScale;
    return {
      x: (wristX + x * cos - y * sin) / aspect,
      y: wristY + x * sin + y * cos,
      z: 0,
    };
  });
}

// ---------------------------------------------------------------------------
// Poses
// ---------------------------------------------------------------------------

const finger = (base, bend1, bend2) => ({ base, bend1, bend2 });

// Naturally fanned, nearly straight fingers.
const OPEN_FINGERS = {
  index: finger(-8, 10, 8),
  middle: finger(0, 10, 8),
  ring: finger(8, -10, -8),
  pinky: finger(17, -10, -8),
};

// Straight fingers held parallel to each other (a flat "stop" hand).
const TOGETHER_FINGERS = {
  index: finger(-1, 4, 3),
  middle: finger(0, 4, 3),
  ring: finger(1, -4, -3),
  pinky: finger(2, -4, -3),
};

// Relaxed open hand: every finger carries a visible but modest bend (45 deg
// total across PIP + DIP) and should still read as extended.
const RELAXED_OPEN_FINGERS = {
  index: finger(-8, 25, 20),
  middle: finger(0, 25, 20),
  ring: finger(8, -25, -20),
  pinky: finger(17, -25, -20),
};

// Fingers folded into the palm.
const CURLED = {
  index: finger(-4, 145, 115),
  middle: finger(0, 145, 115),
  ring: finger(4, -145, -115),
  pinky: finger(8, -145, -115),
};

const POSE = {
  open: { fingers: OPEN_FINGERS, thumb: THUMB.extended },
  relaxedOpen: { fingers: RELAXED_OPEN_FINGERS, thumb: THUMB.extended },
  flatTogether: { fingers: TOGETHER_FINGERS, thumb: THUMB.tucked },
  fist: { fingers: CURLED, thumb: THUMB.tucked },
  fistThumbOnIndexTip: { fingers: CURLED, thumb: THUMB.onIndexTip },
  pinch: {
    fingers: {
      // Index bent left/down into the thumb; the other three fingers stay up.
      index: finger(-10, -55, -45),
      middle: finger(0, 10, 8),
      ring: finger(8, -10, -8),
      pinky: finger(17, -10, -8),
    },
    thumb: THUMB.pinch,
  },
  pointing: {
    fingers: {
      index: finger(-4, 5, 5),
      middle: finger(0, 145, 115),
      ring: finger(4, -145, -115),
      pinky: finger(8, -145, -115),
    },
    thumb: THUMB.tucked,
  },
  pointingThumbOut: {
    fingers: {
      index: finger(-4, 5, 5),
      middle: finger(0, 145, 115),
      ring: finger(4, -145, -115),
      pinky: finger(8, -145, -115),
    },
    thumb: THUMB.extended,
  },
  victory: {
    fingers: {
      index: finger(-6, 8, 6),
      middle: finger(2, 8, 6),
      ring: finger(4, -145, -115),
      pinky: finger(8, -145, -115),
    },
    thumb: THUMB.tucked,
  },
  ily: {
    fingers: {
      index: finger(-8, 8, 6),
      middle: finger(0, 145, 115),
      ring: finger(4, -145, -115),
      pinky: finger(16, 8, 6),
    },
    thumb: THUMB.extended,
  },
};

const GESTURE_KEYS = ['pinch', 'fist', 'pointing', 'openPalm', 'victory', 'ily'];

/**
 * Every pose with its expected classification. `extra` carries additional
 * pose-specific assertions (ratios, spread, etc.).
 */
const POSE_CASES = [
  {
    name: 'open palm',
    pose: POSE.open,
    expectedFingers: { thumb: true, index: true, middle: true, ring: true, pinky: true },
    expectedGestures: {
      pinch: false,
      fist: false,
      pointing: false,
      openPalm: true,
      victory: false,
      ily: false,
    },
    extra(metrics) {
      assertClose(metrics.handScale, DEFAULT_HAND_SCALE, 'open palm handScale');
      assert.ok(metrics.pinchRatio > 0.9, `open palm pinchRatio should be large, got ${metrics.pinchRatio}`);
      assert.ok(metrics.spread > 0.9, `open palm spread should be large, got ${metrics.spread}`);
    },
  },
  {
    name: 'relaxed open palm with slightly curled fingers',
    pose: POSE.relaxedOpen,
    expectedFingers: { thumb: true, index: true, middle: true, ring: true, pinky: true },
    expectedGestures: {
      pinch: false,
      fist: false,
      pointing: false,
      openPalm: true,
      victory: false,
      ily: false,
    },
    extra(metrics) {
      assert.ok(metrics.spread > 0.65, `relaxed palm spread should clear the open threshold, got ${metrics.spread}`);
    },
  },
  {
    name: 'flat open palm with fingers together',
    pose: POSE.flatTogether,
    expectedFingers: { thumb: false, index: true, middle: true, ring: true, pinky: true },
    expectedGestures: {
      pinch: false,
      fist: false,
      pointing: false,
      openPalm: true,
      victory: false,
      ily: false,
    },
    extra(metrics) {
      assert.ok(metrics.spread > 0.75, `fingers-together flat hand spread should be ~0.8+, got ${metrics.spread}`);
    },
  },
  {
    name: 'closed fist',
    pose: POSE.fist,
    expectedFingers: { thumb: false, index: false, middle: false, ring: false, pinky: false },
    expectedGestures: {
      pinch: false,
      fist: true,
      pointing: false,
      openPalm: false,
      victory: false,
      ily: false,
    },
    extra(metrics) {
      assert.ok(metrics.spread > 0.5, `fist spread sanity check, got ${metrics.spread}`);
    },
  },
  {
    name: 'closed fist with thumb resting on the curled index tip',
    pose: POSE.fistThumbOnIndexTip,
    expectedFingers: { thumb: false, index: false, middle: false, ring: false, pinky: false },
    expectedGestures: {
      pinch: false,
      fist: true,
      pointing: false,
      openPalm: false,
      victory: false,
      ily: false,
    },
    extra(metrics) {
      // The tips are close enough for a naive pinch, but a fist must win.
      assert.ok(metrics.pinchRatio < 0.35, `fist thumb/index ratio should be under the pinch threshold, got ${metrics.pinchRatio}`);
    },
  },
  {
    name: 'pinch with other fingers extended',
    pose: POSE.pinch,
    expectedFingers: { thumb: true, index: false, middle: true, ring: true, pinky: true },
    expectedGestures: {
      pinch: true,
      fist: false,
      pointing: false,
      openPalm: false,
      victory: false,
      ily: false,
    },
    extra(metrics) {
      assert.ok(metrics.pinchRatio < 0.1, `pinching tips should be very close, got ratio ${metrics.pinchRatio}`);
    },
  },
  {
    name: 'pointing index finger',
    pose: POSE.pointing,
    expectedFingers: { thumb: false, index: true, middle: false, ring: false, pinky: false },
    expectedGestures: {
      pinch: false,
      fist: false,
      pointing: true,
      openPalm: false,
      victory: false,
      ily: false,
    },
  },
  {
    name: 'pointing index finger with the thumb extended (thumb not required)',
    pose: POSE.pointingThumbOut,
    expectedFingers: { thumb: true, index: true, middle: false, ring: false, pinky: false },
    expectedGestures: {
      pinch: false,
      fist: false,
      pointing: true,
      openPalm: false,
      victory: false,
      ily: false,
    },
  },
  {
    name: 'victory sign',
    pose: POSE.victory,
    expectedFingers: { thumb: false, index: true, middle: true, ring: false, pinky: false },
    expectedGestures: {
      pinch: false,
      fist: false,
      pointing: false,
      openPalm: false,
      victory: true,
      ily: false,
    },
  },
  {
    name: 'ILY sign',
    pose: POSE.ily,
    expectedFingers: { thumb: true, index: true, middle: false, ring: false, pinky: true },
    expectedGestures: {
      pinch: false,
      fist: false,
      pointing: false,
      openPalm: false,
      victory: false,
      ily: true,
    },
  },
];

// ---------------------------------------------------------------------------
// Assertion helpers
// ---------------------------------------------------------------------------

const CLOSE_EPS = 1e-9;

function assertClose(actual, expected, message = '') {
  assert.ok(
    typeof actual === 'number' && Number.isFinite(actual),
    `${message}: expected a finite number, got ${actual}`,
  );
  assert.ok(
    Math.abs(actual - expected) <= CLOSE_EPS,
    `${message}: expected ${expected}, got ${actual}`,
  );
}

function assertPointClose(actual, expected, message = '') {
  assert.ok(actual && typeof actual === 'object', `${message}: expected a point object, got ${actual}`);
  assertClose(actual.x, expected.x, `${message} x`);
  assertClose(actual.y, expected.y, `${message} y`);
  if (Object.hasOwn(expected, 'z')) {
    assertClose(actual.z, expected.z, `${message} z`);
  }
}

// ---------------------------------------------------------------------------
// distance
// ---------------------------------------------------------------------------

test('distance measures aspect-corrected normalized distance', () => {
  const a = { x: 0.1, y: 0.2 };
  const b = { x: 0.4, y: 0.6 };
  const dx = b.x - a.x;
  const dy = b.y - a.y;

  assertClose(distance(a, b), Math.hypot(dx, dy), 'default aspect is 1');
  assertClose(distance(a, b, 2), Math.hypot(2 * dx, dy), 'aspect scales x');
  assertClose(distance(a, b, DEFAULT_ASPECT), Math.hypot(DEFAULT_ASPECT * dx, dy), '4/3 aspect');
  assertClose(distance(a, b, 1.5), distance(b, a, 1.5), 'symmetric');
  assert.equal(distance(a, a), 0, 'zero for identical points');
});

// ---------------------------------------------------------------------------
// smoothPoint
// ---------------------------------------------------------------------------

test('smoothPoint handles null inputs without throwing', () => {
  assert.equal(smoothPoint(null, null, 0.5), null, 'both null -> null');

  const next = { x: 0.2, y: 0.8 };
  const fromNull = smoothPoint(null, next, 0.5);
  assertPointClose(fromNull, next, 'null previous adopts next');
  assert.notEqual(fromNull, next, 'null previous returns a fresh point');

  const prev = { x: 0.2, y: 0.8 };
  const held = smoothPoint(prev, null, 0.5);
  assertPointClose(held, prev, 'null next holds previous');
  assert.notEqual(held, prev, 'null next returns a fresh point');
});

test('smoothPoint blends previous and next by alpha', () => {
  const prev = { x: 0.2, y: 0.4 };
  const next = { x: 0.6, y: 0.8 };

  assertPointClose(smoothPoint(prev, next, 0.5), { x: 0.4, y: 0.6 }, 'half blend');
  assertPointClose(smoothPoint(prev, next, 0.25), { x: 0.3, y: 0.5 }, 'quarter blend');
  assertPointClose(smoothPoint(prev, next, 0), prev, 'alpha 0 keeps previous');
  assertPointClose(smoothPoint(prev, next, 1), next, 'alpha 1 snaps to next');

  // Inputs are never mutated, and the result is a fresh object.
  const result = smoothPoint(prev, next, 0.5);
  assert.notEqual(result, prev);
  assert.notEqual(result, next);
  assertPointClose(prev, { x: 0.2, y: 0.4 }, 'previous not mutated');
  assertPointClose(next, { x: 0.6, y: 0.8 }, 'next not mutated');
});

test('smoothPoint clamps alpha to 0..1 and preserves optional z', () => {
  const prev = { x: 0.2, y: 0.4, z: 0.1 };
  const next = { x: 0.6, y: 0.8, z: 0.5 };

  assertPointClose(smoothPoint(prev, next, 2), next, 'alpha above 1 clamps to next');
  assertPointClose(smoothPoint(prev, next, -1), prev, 'alpha below 0 clamps to previous');
  assertPointClose(smoothPoint(prev, next, 0.5), { x: 0.4, y: 0.6, z: 0.3 }, 'z is smoothed too');
  assertPointClose(smoothPoint(null, next, 0.5), { x: 0.6, y: 0.8, z: 0.5 }, 'z kept from next');
  assertPointClose(smoothPoint(prev, null, 0.5), { x: 0.2, y: 0.4, z: 0.1 }, 'z kept from previous');
});

// ---------------------------------------------------------------------------
// mapToViewport
// ---------------------------------------------------------------------------

test('mapToViewport mirrors x by default and leaves y unchanged', () => {
  const viewport = { width: 1280, height: 720 };

  // Default mirror: x' = (1 - x) * width.
  assert.deepEqual(mapToViewport({ x: 0.25, y: 0.5 }, viewport), { x: 960, y: 360 });
  // Explicit mirror option is equivalent to the default.
  assert.deepEqual(
    mapToViewport({ x: 0.25, y: 0.5 }, viewport, { mirror: true }),
    { x: 960, y: 360 },
  );
  // Non-mirrored: x' = x * width, y unchanged.
  assert.deepEqual(
    mapToViewport({ x: 0.25, y: 0.5 }, viewport, { mirror: false }),
    { x: 320, y: 360 },
  );
  // y is never mirrored: a point near the top stays near the top.
  assert.deepEqual(mapToViewport({ x: 0, y: 0 }, viewport), { x: 1280, y: 0 });
  assert.deepEqual(mapToViewport({ x: 1, y: 1 }, viewport), { x: 0, y: 720 });
});

test('mapToViewport extrapolates points outside 0..1 without clamping', () => {
  const viewport = { width: 1000, height: 500 };
  const offscreen = { x: 1.2, y: -0.25 };

  assertPointClose(mapToViewport(offscreen, viewport), { x: -200, y: -125 }, 'mirrored off-screen point');
  assertPointClose(
    mapToViewport(offscreen, viewport, { mirror: false }),
    { x: 1200, y: -125 },
    'non-mirrored off-screen point',
  );
  assertPointClose(
    mapToViewport({ x: -0.1, y: 1.1 }, viewport),
    { x: 1100, y: 550 },
    'negative x / y beyond 1 extrapolate',
  );

  // Input point is not mutated; a new object is returned.
  const point = { x: 0.25, y: 0.5 };
  const mapped = mapToViewport(point, viewport);
  assert.deepEqual(point, { x: 0.25, y: 0.5 });
  assert.notEqual(mapped, point);
});

// ---------------------------------------------------------------------------
// handMetrics: pose classification
// ---------------------------------------------------------------------------

for (const testCase of POSE_CASES) {
  test(`handMetrics classifies ${testCase.name}`, () => {
    const metrics = handMetrics(makeLandmarks(testCase.pose));

    assert.deepEqual(
      metrics.fingers,
      testCase.expectedFingers,
      `${testCase.name}: finger extension flags`,
    );
    for (const key of GESTURE_KEYS) {
      assert.equal(
        metrics[key],
        testCase.expectedGestures[key],
        `${testCase.name}: ${key}`,
      );
    }
    testCase.extra?.(metrics);
  });
}

test('handMetrics returns finite numbers and booleans for every pose', () => {
  const expectedKeys = [
    'palm',
    'indexTip',
    'thumbTip',
    'wrist',
    'handScale',
    'pinchRatio',
    'spread',
    'fingers',
    'pinch',
    'fist',
    'pointing',
    'openPalm',
    'victory',
    'ily',
  ];
  for (const testCase of POSE_CASES) {
    const metrics = handMetrics(makeLandmarks(testCase.pose));
    for (const key of expectedKeys) {
      assert.ok(key in metrics, `${testCase.name}: missing result field ${key}`);
    }
    assert.deepEqual(
      Object.keys(metrics.fingers),
      ['thumb', 'index', 'middle', 'ring', 'pinky'],
      `${testCase.name}: fingers shape`,
    );
    for (const key of ['handScale', 'pinchRatio', 'spread']) {
      assert.ok(
        Number.isFinite(metrics[key]),
        `${testCase.name}: ${key} must be finite, got ${metrics[key]}`,
      );
    }
    assert.ok(metrics.handScale > 0, `${testCase.name}: handScale must be positive`);
    for (const key of GESTURE_KEYS) {
      assert.equal(typeof metrics[key], 'boolean', `${testCase.name}: ${key} must be boolean`);
    }
  }
});

// ---------------------------------------------------------------------------
// handMetrics: coordinates and derived ratios
// ---------------------------------------------------------------------------

const PALM_LANDMARK_INDICES = [0, 5, 9, 13, 17];

test('handMetrics reports points in original normalized image coordinates', () => {
  for (const aspect of [1, DEFAULT_ASPECT, 16 / 9, 3 / 4]) {
    for (const rotation of [0, 45, 90]) {
      const landmarks = makeLandmarks(POSE.open, { aspect, rotation });
      const metrics = handMetrics(landmarks, aspect);

      // wrist / indexTip / thumbTip are copied straight from the landmark array.
      assert.deepEqual(metrics.wrist, { x: landmarks[0].x, y: landmarks[0].y });
      assert.deepEqual(metrics.indexTip, { x: landmarks[8].x, y: landmarks[8].y });
      assert.deepEqual(metrics.thumbTip, { x: landmarks[4].x, y: landmarks[4].y });

      // palm is the mean of wrist + the four MCPs, in raw normalized coords.
      const palmX =
        PALM_LANDMARK_INDICES.reduce((sum, index) => sum + landmarks[index].x, 0) /
        PALM_LANDMARK_INDICES.length;
      const palmY =
        PALM_LANDMARK_INDICES.reduce((sum, index) => sum + landmarks[index].y, 0) /
        PALM_LANDMARK_INDICES.length;
      assertPointClose(metrics.palm, { x: palmX, y: palmY }, `palm @ aspect ${aspect}, rot ${rotation}`);

      // The aspect-corrected wrist -> middle-MCP distance is the canonical 0.16.
      assertClose(metrics.handScale, DEFAULT_HAND_SCALE, `handScale @ aspect ${aspect}, rot ${rotation}`);
    }
  }
});

test('handScale, pinchRatio, and spread follow their documented formulas', () => {
  for (const testCase of POSE_CASES) {
    for (const aspect of [1, DEFAULT_ASPECT, 16 / 9, 3 / 4]) {
      const landmarks = makeLandmarks(testCase.pose, { aspect });
      const metrics = handMetrics(landmarks, aspect);

      const scale = distance(landmarks[0], landmarks[9], aspect);
      assertClose(metrics.handScale, scale, `${testCase.name}: handScale @ aspect ${aspect}`);
      assertClose(
        metrics.pinchRatio,
        distance(landmarks[4], landmarks[8], aspect) / scale,
        `${testCase.name}: pinchRatio @ aspect ${aspect}`,
      );
      assertClose(
        metrics.spread,
        distance(landmarks[8], landmarks[20], aspect) / scale,
        `${testCase.name}: spread @ aspect ${aspect}`,
      );
    }
  }
});

// ---------------------------------------------------------------------------
// handMetrics: rotation and aspect-ratio tolerance
// ---------------------------------------------------------------------------

test('gesture classification is invariant to hand rotation', () => {
  for (const testCase of POSE_CASES) {
    const base = handMetrics(makeLandmarks(testCase.pose), DEFAULT_ASPECT);
    for (const rotation of [30, 90, 180, -45, 135]) {
      const metrics = handMetrics(makeLandmarks(testCase.pose, { rotation }), DEFAULT_ASPECT);

      assert.deepEqual(metrics.fingers, base.fingers, `${testCase.name}: fingers @ ${rotation}deg`);
      for (const key of GESTURE_KEYS) {
        assert.equal(metrics[key], base[key], `${testCase.name}: ${key} @ ${rotation}deg`);
      }
      assertClose(metrics.handScale, base.handScale, `${testCase.name}: handScale @ ${rotation}deg`);
      assertClose(metrics.pinchRatio, base.pinchRatio, `${testCase.name}: pinchRatio @ ${rotation}deg`);
      assertClose(metrics.spread, base.spread, `${testCase.name}: spread @ ${rotation}deg`);
    }
  }
});

test('gesture classification is invariant to camera aspect ratio and rotation together', () => {
  const aspects = [1, 16 / 9, 3 / 4];
  const rotations = [0, 55, -120];

  for (const testCase of POSE_CASES) {
    const base = handMetrics(makeLandmarks(testCase.pose), DEFAULT_ASPECT);
    for (const aspect of aspects) {
      for (const rotation of rotations) {
        const landmarks = makeLandmarks(testCase.pose, { aspect, rotation });
        const metrics = handMetrics(landmarks, aspect);
        const label = `${testCase.name} @ aspect ${aspect}, rotation ${rotation}deg`;

        assert.deepEqual(metrics.fingers, base.fingers, `${label}: fingers`);
        for (const key of GESTURE_KEYS) {
          assert.equal(metrics[key], base[key], `${label}: ${key}`);
        }
        assertClose(metrics.handScale, base.handScale, `${label}: handScale`);
        assertClose(metrics.pinchRatio, base.pinchRatio, `${label}: pinchRatio`);
        assertClose(metrics.spread, base.spread, `${label}: spread`);
      }
    }
  }
});

test('default aspect 4/3 matches an explicit aspect for a 4/3 camera', () => {
  for (const testCase of POSE_CASES) {
    const landmarks = makeLandmarks(testCase.pose, { aspect: DEFAULT_ASPECT });
    const implicit = handMetrics(landmarks);
    const explicit = handMetrics(landmarks, DEFAULT_ASPECT);

    assert.deepEqual(implicit.fingers, explicit.fingers, `${testCase.name}: fingers`);
    for (const key of GESTURE_KEYS) {
      assert.equal(implicit[key], explicit[key], `${testCase.name}: ${key}`);
    }
    assertClose(implicit.handScale, explicit.handScale, `${testCase.name}: handScale`);
    assertClose(implicit.pinchRatio, explicit.pinchRatio, `${testCase.name}: pinchRatio`);
    assertClose(implicit.spread, explicit.spread, `${testCase.name}: spread`);
  }
});

// ---------------------------------------------------------------------------
// handMetrics: degenerate and malformed input
// ---------------------------------------------------------------------------

test('handMetrics clamps near-zero handScale and stays finite', () => {
  // All 21 landmarks collapsed onto one point: no division by zero / NaN.
  const collapsed = Array.from({ length: 21 }, () => ({ x: 0.5, y: 0.5, z: 0 }));
  const metrics = handMetrics(collapsed);

  assert.ok(metrics.handScale > 0, 'handScale is clamped away from zero');
  assert.ok(metrics.handScale < 0.01, `clamped handScale should be small, got ${metrics.handScale}`);
  assert.ok(Number.isFinite(metrics.pinchRatio), 'pinchRatio is finite');
  assert.ok(Number.isFinite(metrics.spread), 'spread is finite');
  assert.deepEqual(metrics.palm, { x: 0.5, y: 0.5 });
  assert.equal(metrics.fist, true, 'a collapsed hand reads as a fist');
  assert.equal(metrics.pinch, false, 'a collapsed fist is not a pinch');

  // Tiny (but nonzero) palm: still clamped and finite.
  const tiny = collapsed.map((point, index) =>
    index === 9 ? { x: 0.50000001, y: 0.5, z: 0 } : point,
  );
  const tinyMetrics = handMetrics(tiny);
  assert.ok(tinyMetrics.handScale >= 1e-3 - 1e-12, 'tiny handScale is clamped to the minimum');
  assert.ok(Number.isFinite(tinyMetrics.pinchRatio), 'tiny pinchRatio is finite');
});

test('handMetrics rejects malformed landmark arrays', () => {
  const valid = makeLandmarks(POSE.open);

  assert.throws(() => handMetrics(), TypeError, 'missing landmarks');
  assert.throws(() => handMetrics(null), TypeError, 'null landmarks');
  assert.throws(() => handMetrics({ length: 21 }), TypeError, 'non-array landmarks');
  assert.throws(() => handMetrics(valid.slice(0, 20)), TypeError, 'too few landmarks');

  const withNaN = valid.map((point, index) =>
    index === 3 ? { ...point, x: Number.NaN } : point,
  );
  assert.throws(() => handMetrics(withNaN), TypeError, 'non-finite coordinate');
});
