/**
 * Synthetic MediaPipe-style 21-point hands for gesture E2E specs.
 *
 * The canonical geometry matches `tests/unit/handMath.test.mjs` (wrist at
 * (0, 0), fingers up (-y), thumb on -x, wrist -> middle MCP = 1.0 handScale
 * units) so the same poses that the unit tests prove are classified correctly
 * are fed to the real page's `__giftTest.feedGesture` hook.
 *
 * Options supported by `makeLandmarks`:
 *  - aspect       camera aspect (default 4/3; normalized x is aspect-corrected)
 *  - rotation     hand rotation in degrees
 *  - handScale    hand size in normalized units (default 0.16)
 *  - wrist        normalized wrist position [x, y] (default [0.5, 0.66])
 *  - indexTipTarget {x, y} normalized image coords to translate the whole hand
 *                  to (used to aim a pointing finger at a 3D hotspot)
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
  return points;
}

const finger = (base, bend1, bend2) => ({ base, bend1, bend2 });

const CURLED = {
  index: finger(-4, 145, 115),
  middle: finger(0, 145, 115),
  ring: finger(4, -145, -115),
  pinky: finger(8, -145, -115),
};

export const POSE = Object.freeze({
  open: {
    fingers: {
      index: finger(-8, 10, 8),
      middle: finger(0, 10, 8),
      ring: finger(8, -10, -8),
      pinky: finger(17, -10, -8),
    },
    thumb: THUMB.extended,
  },
  fist: { fingers: CURLED, thumb: THUMB.tucked },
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
});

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

/** MediaPipe label expected for each synthetic pose. */
export const LABELS = Object.freeze({
  open: 'Open_Palm',
  fist: 'Closed_Fist',
  pointing: 'Pointing_Up',
  victory: 'Victory',
  ily: 'ILoveYou',
  pinch: 'None', // MediaPipe has no pinch label; main.js derives it from landmarks.
  none: 'None',
});

/**
 * Build a strictly increasing `now` timeline and frames for `feedGesture`.
 * `now` is explicit because the app's pose debounce, dwell timer, fist hold and
 * cooldowns all run on the frame timestamps rather than on wall-clock time.
 */
export function makeGestureFeeder({ start = 10_000, step = 33 } = {}) {
  let now = start;

  function frame(pose, { label, score = 0.95, aspect = DEFAULT_ASPECT, ...handOptions } = {}) {
    now += step;
    const resolvedLabel = label ?? (pose ? LABELS[Object.keys(POSE).find((key) => POSE[key] === pose)] : 'None') ?? 'None';
    return {
      label: pose ? resolvedLabel : label ?? 'None',
      score: pose ? score : 0,
      landmarks: pose ? makeLandmarks(pose, { aspect, ...handOptions }) : null,
      aspect,
      now,
    };
  }

  /** A run of identical frames; `options` may be an object or `(index) => object`. */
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

/** Deliver frames synchronously, in order, through the test hook. */
export async function feedFrames(page, frames) {
  await page.evaluate((list) => {
    for (const frame of list) window.__giftTest.feedGesture(frame);
  }, frames);
}

/** Read the gesture-related observable state (pose, chip, cursor, dialogs). */
export function readGestureState(page) {
  return page.evaluate(() => {
    const cursor = document.getElementById('gesture-cursor');
    return {
      state: window.__giftTest.getGestureState(),
      modal: window.__giftTest.isModalOpen(),
      cursor: {
        hidden: cursor.hidden,
        left: cursor.style.left,
        top: cursor.style.top,
        dwell: cursor.style.getPropertyValue('--dwell'),
      },
      chipText: document.getElementById('gesture-chip')?.textContent ?? '',
      panelHidden: document.getElementById('gesture-panel')?.hidden ?? true,
      theta: window.__giftTest.view.theta,
      zoom: window.__giftTest.view.zoomFactor,
      radius: window.__giftTest.view.radius,
      found: window.__giftTest.director.foundCount,
      progress: JSON.parse(JSON.stringify(window.__giftTest.director.progress)),
    };
  });
}
