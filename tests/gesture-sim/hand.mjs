/**
 * Synthetic 21-point MediaPipe-style hands + timed frame feeder for the
 * gesture stress harness (tests/gesture-sim).
 *
 * Adapted from tests/unit/handMath.test.mjs and tests/e2e/helpers/hand.mjs so
 * the same canonical geometry that the unit tests prove classifiable is fed
 * to the real page through `window.__giftTest.feedGesture`.
 *
 * Canonical space: wrist at (0, 0), fingers up (-y), thumb on -x, wrist ->
 * middle MCP = 1.0 handScale units. `makeLandmarks` rotates, scales and places
 * it in raw (unmirrored) normalized image coordinates.
 *
 * Two timing modes:
 *  - `clock: 'synthetic'` (default): every frame carries an explicit `now`
 *    (milliseconds, advancing by `step`). The app's pose debounce, dwell,
 *    fist-hold and gesture cooldowns run on these frame timestamps, so long
 *    holds can be simulated instantly.
 *  - `clock: 'realtime'`: frames omit `now`, so the app falls back to
 *    `performance.now()` exactly like production frames from GestureService.
 *    Feed with real wall-clock delays (see sim.mjs `feedRealtime`) whenever
 *    wall-clock physics matter (drag inertia, director cooldowns).
 */
const DEG = Math.PI / 180;
export const DEFAULT_ASPECT = 4 / 3;
export const DEFAULT_HAND_SCALE = 0.16;
export const DEFAULT_WRIST = [0.5, 0.66];

const FINGER_ORDER = ['index', 'middle', 'ring', 'pinky'];
const FINGER_LAYOUT = {
  index: { mcp: [-0.3, -0.95], lengths: [0.42, 0.27, 0.23] },
  middle: { mcp: [0.0, -1.0], lengths: [0.46, 0.29, 0.25] },
  ring: { mcp: [0.28, -0.95], lengths: [0.42, 0.27, 0.23] },
  pinky: { mcp: [0.52, -0.82], lengths: [0.34, 0.21, 0.19] },
};

// Thumb chains ordered CMC -> MCP -> IP -> TIP.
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
  onIndexTip: [
    [-0.32, -0.28],
    [-0.48, -0.55],
    [-0.4, -0.82],
    [-0.36, -1.08],
  ],
  pinch: [
    [-0.32, -0.28],
    [-0.62, -0.48],
    [-0.86, -0.85],
    [-0.834, -1.399],
  ],
};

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

function buildCanonicalHand({ fingers, thumb }) {
  const points = [[0, 0], ...thumb];
  for (const fingerName of FINGER_ORDER) {
    const layout = FINGER_LAYOUT[fingerName];
    const spec = fingers[fingerName];
    points.push(...buildFingerChain(layout.mcp, layout.lengths, spec.base, spec.bend1, spec.bend2));
  }
  if (points.length !== 21) throw new Error(`expected 21 landmarks, got ${points.length}`);
  return points;
}

const finger = (base, bend1, bend2) => ({ base, bend1, bend2 });

const CURLED = {
  index: finger(-4, 145, 115),
  middle: finger(0, 145, 115),
  ring: finger(4, -145, -115),
  pinky: finger(8, -145, -115),
};

const OPEN_FINGERS = {
  index: finger(-8, 10, 8),
  middle: finger(0, 10, 8),
  ring: finger(8, -10, -8),
  pinky: finger(17, -10, -8),
};

export const POSE = Object.freeze({
  open: { fingers: OPEN_FINGERS, thumb: THUMB.extended },
  relaxedOpen: {
    fingers: {
      index: finger(-8, 25, 20),
      middle: finger(0, 25, 20),
      ring: finger(8, -25, -20),
      pinky: finger(17, -25, -20),
    },
    thumb: THUMB.extended,
  },
  flatTogether: {
    fingers: {
      index: finger(-1, 4, 3),
      middle: finger(0, 4, 3),
      ring: finger(1, -4, -3),
      pinky: finger(2, -4, -3),
    },
    thumb: THUMB.tucked,
  },
  fist: { fingers: CURLED, thumb: THUMB.tucked },
  fistThumbOnIndexTip: { fingers: CURLED, thumb: THUMB.onIndexTip },
  pinch: {
    fingers: {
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
  // Deliberately matches no gesture heuristic: index + ring extended, middle +
  // pinky curled, thumb tucked. Used as a "neutral hand" (pose === 'none').
  neutral: {
    fingers: {
      index: finger(-4, 5, 5),
      middle: finger(0, 145, 115),
      ring: finger(4, 5, 5),
      pinky: finger(8, -145, -115),
    },
    thumb: THUMB.tucked,
  },
});

/** MediaPipe label expected for each synthetic pose. */
export const LABELS = Object.freeze({
  open: 'Open_Palm',
  relaxedOpen: 'Open_Palm',
  flatTogether: 'Open_Palm',
  fist: 'Closed_Fist',
  fistThumbOnIndexTip: 'Closed_Fist',
  pinch: 'None', // MediaPipe has no pinch label; the app derives it from landmarks.
  pointing: 'Pointing_Up',
  victory: 'Victory',
  ily: 'ILoveYou',
  neutral: 'None',
});

export function poseKey(pose) {
  for (const [key, value] of Object.entries(POSE)) {
    if (value === pose) return key;
  }
  return null;
}

/**
 * Convert a canonical pose to raw (unmirrored) normalized image landmarks.
 * `indexTipTarget` (normalized image coords) translates the whole hand so
 * landmark 8 lands exactly there — used to aim a pointing finger at a screen
 * hotspot after inverting the selfie mirror.
 */
export function makeLandmarks(
  pose,
  {
    aspect = DEFAULT_ASPECT,
    rotation = 0,
    handScale = DEFAULT_HAND_SCALE,
    wrist = DEFAULT_WRIST,
    indexTipTarget = null,
  } = {},
) {
  const canonical = buildCanonicalHand(pose);
  const cos = Math.cos(rotation * DEG);
  const sin = Math.sin(rotation * DEG);
  const wristX = wrist[0] * aspect;
  const wristY = wrist[1];
  let points = canonical.map(([cx, cy]) => {
    const x = cx * handScale;
    const y = cy * handScale;
    return { x: (wristX + x * cos - y * sin) / aspect, y: wristY + x * sin + y * cos, z: 0 };
  });
  if (indexTipTarget) {
    const dx = indexTipTarget.x - points[8].x;
    const dy = indexTipTarget.y - points[8].y;
    points = points.map((point) => ({ x: point.x + dx, y: point.y + dy, z: 0 }));
  }
  return points;
}

/** Screen pixels -> raw normalized image point, inverting the selfie mirror. */
export function screenToImageTarget(screen, viewport) {
  return { x: 1 - screen.x / viewport.width, y: screen.y / viewport.height };
}

/** Raw normalized image point -> screen pixels under the selfie mirror. */
export function imageToScreen(point, viewport) {
  return { x: (1 - point.x) * viewport.width, y: point.y * viewport.height };
}

/**
 * Build a strictly increasing frame timeline. `now` is explicit in synthetic
 * mode (the app's debounce/dwell/hold/cooldown run on frame time) and omitted
 * in realtime mode (the app uses performance.now() like production).
 */
export function makeFeeder({ start = 10_000, step = 33, clock = 'synthetic' } = {}) {
  let now = start;

  function frame(pose, options = {}) {
    const {
      label,
      score,
      aspect = DEFAULT_ASPECT,
      now: explicitNow,
      ...handOptions
    } = options;
    const isNone = pose == null;
    if (clock === 'synthetic') now += step;
    const frameNow = explicitNow !== undefined
      ? explicitNow
      : clock === 'synthetic'
        ? now
        : undefined;
    const key = isNone ? null : poseKey(pose);
    const resolvedLabel = label ?? (key ? LABELS[key] : 'None');
    const resolvedScore = score ?? (isNone ? 0 : 0.95);
    const out = {
      label: isNone ? label ?? 'None' : resolvedLabel,
      score: isNone ? resolvedScore : resolvedScore,
      landmarks: isNone ? null : makeLandmarks(pose, { aspect, ...handOptions }),
      aspect,
    };
    if (frameNow !== undefined) out.now = frameNow;
    return out;
  }

  /** Run of frames; options may be an object or `(index) => object`. */
  function sequence(pose, count, options = {}) {
    const frames = [];
    for (let i = 0; i < count; i += 1) {
      frames.push(frame(pose, typeof options === 'function' ? options(i) : options));
    }
    return frames;
  }

  return {
    get now() {
      return now;
    },
    frame,
    sequence,
  };
}
