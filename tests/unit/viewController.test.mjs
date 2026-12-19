import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';

import {
  ViewController,
  computeBaseDistance,
  clamp,
  sectorForTheta,
  PHI_MIN,
  PHI_MAX,
  ZOOM_MIN,
  ZOOM_MAX,
  SECTOR_COUNT,
  AUTO_ROTATE_SPEED,
  AUTO_ROTATE_IDLE,
  THETA_PER_PIXEL,
  PHI_PER_PIXEL,
  FRAMING_PADDING,
  DEFAULT_FOV,
  RESET_DURATION,
} from '../../src/view/ViewController.js';
import { FRAME } from '../../src/scene/ChristmasScene.js';

const TAU = Math.PI * 2;
const TARGET = { x: 0, y: FRAME.targetY, z: 0 };

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeFakeCamera({ fov = 34, aspect = 16 / 9 } = {}) {
  const camera = {
    fov,
    aspect,
    position: {
      x: 0,
      y: 0,
      z: 0,
      set(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
        return this;
      },
    },
    lookAtPoint: null,
    lookAt(x, y, z) {
      camera.lookAtPoint = { x, y, z };
    },
    projectionUpdates: 0,
    updateProjectionMatrix() {
      camera.projectionUpdates += 1;
    },
  };
  return camera;
}

function makeController(options = {}, cameraOptions = {}) {
  const camera = makeFakeCamera(cameraOptions);
  const controller = new ViewController(camera, {
    width: 1280,
    height: 720,
    autoRotate: false,
    ...options,
  });
  return { camera, controller };
}

function tanHalf(fovDeg) {
  return Math.tan((fovDeg * Math.PI) / 360);
}

function expectedBase(aspect, fovDeg = DEFAULT_FOV) {
  const a = clamp(aspect, 0.1, 10);
  const t = tanHalf(fovDeg);
  return Math.max(FRAME.radiusY / t, FRAME.radiusX * Math.min(1, Math.max(.62, a * 1.39)) / (t * a)) * FRAMING_PADDING;
}

function expectedPosition(theta, phi, radius) {
  const sinPhi = Math.sin(phi);
  return {
    x: TARGET.x + radius * sinPhi * Math.sin(theta),
    y: TARGET.y + radius * Math.cos(phi),
    z: TARGET.z + radius * sinPhi * Math.cos(theta),
  };
}

function assertClose(actual, expected, message = '', eps = 1e-9) {
  assert.ok(
    typeof actual === 'number' && Number.isFinite(actual),
    `${message}: expected a finite number, got ${actual}`,
  );
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `${message}: expected ${expected} (±${eps}), got ${actual}`,
  );
}

function assertFiniteCamera(camera, message = 'camera') {
  assert.ok(Number.isFinite(camera.position.x), `${message}: x must be finite`);
  assert.ok(Number.isFinite(camera.position.y), `${message}: y must be finite`);
  assert.ok(Number.isFinite(camera.position.z), `${message}: z must be finite`);
}

function assertCameraMatches(camera, theta, phi, radius, message = '') {
  const expected = expectedPosition(theta, phi, radius);
  assertFiniteCamera(camera, message);
  assertClose(camera.position.x, expected.x, `${message} x`);
  assertClose(camera.position.y, expected.y, `${message} y`);
  assertClose(camera.position.z, expected.z, `${message} z`);
}

function assertLooksAtTarget(camera, message = '') {
  assert.deepEqual(camera.lookAtPoint, TARGET, `${message}: lookAt target`);
}

function tick(controller, frames, dt = 1 / 60) {
  for (let i = 0; i < frames; i += 1) controller.update(dt);
}

function sortedSectors(controller) {
  return [...controller.visitedSectors].sort((a, b) => a - b);
}

function range(from, to) {
  const out = [];
  for (let i = from; i <= to; i += 1) out.push(i);
  return out;
}

// ---------------------------------------------------------------------------
// Pure helpers: clamp, computeBaseDistance, sectorForTheta
// ---------------------------------------------------------------------------

test('clamp constrains values into the given interval', () => {
  assert.equal(clamp(0.5, 0, 1), 0.5);
  assert.equal(clamp(-3, 0, 1), 0);
  assert.equal(clamp(7, 0, 1), 1);
  assert.equal(clamp(2, 2, 2), 2);
  assert.equal(clamp(1.24, PHI_MIN, PHI_MAX), PHI_MIN);
  assert.equal(clamp(9, PHI_MIN, PHI_MAX), PHI_MAX);
  assert.ok(Number.isNaN(clamp(Number.NaN, 0, 1)), 'NaN passes through untouched');
});

test('computeBaseDistance implements the framing formula', () => {
  const t34 = tanHalf(34);
  const vertical = (FRAME.radiusY / t34) * FRAMING_PADDING;
  const horizontal = (FRAME.radiusX * .695 / (t34 * 0.5)) * FRAMING_PADDING;

  // Vertical FOV is the limiting dimension for any aspect >= radiusX / radiusY (~0.78).
  assertClose(computeBaseDistance(16 / 9), vertical, '16:9', 1e-12);
  assertClose(computeBaseDistance(4 / 3), vertical, '4:3', 1e-12);
  assertClose(computeBaseDistance(1), vertical, '1:1', 1e-12);
  assertClose(computeBaseDistance(3), vertical, '3:1', 1e-12);
  assert.ok(vertical > FRAME.radiusY, 'base distance leaves framing margin');

  // Narrow viewports are width-limited and must back the camera off.
  assertClose(computeBaseDistance(0.5), horizontal, '0.5 aspect', 1e-12);
  assert.ok(horizontal > vertical, 'portrait needs a larger distance');
  assertClose(
    computeBaseDistance(390 / 844),
    expectedBase(390 / 844),
    'phone portrait',
    1e-12,
  );

  // FOV directly tilts the distance: wider lens => closer camera.
  const wide = computeBaseDistance(16 / 9, 60);
  assertClose(wide, expectedBase(16 / 9, 60), '60deg fov', 1e-12);
  assert.ok(wide < vertical, 'wider fov needs less distance');
  assertClose(computeBaseDistance(1, 20), expectedBase(1, 20), '20deg fov', 1e-12);
});

test('computeBaseDistance accepts options objects and sanitises bad input', () => {
  assertClose(
    computeBaseDistance({ width: 390, height: 844 }),
    expectedBase(390 / 844),
    '{width,height}',
    1e-12,
  );
  assertClose(
    computeBaseDistance({ aspect: 0.5, fovDeg: 60 }),
    expectedBase(0.5, 60),
    '{aspect,fovDeg}',
    1e-12,
  );
  // width/height win when both are usable; otherwise fall back to `aspect`.
  assertClose(
    computeBaseDistance({ width: 0, height: 100, aspect: 0.5 }),
    expectedBase(0.5),
    'invalid width falls back to aspect',
    1e-12,
  );

  const fallback = expectedBase(1);
  for (const bad of [undefined, null, 0, -2, Number.NaN, Infinity, -Infinity, 'wide']) {
    assertClose(computeBaseDistance(bad), fallback, `invalid aspect ${String(bad)}`, 1e-12);
  }
  // Out-of-range values are clamped to sensible limits, never NaN/Infinity.
  assertClose(computeBaseDistance(0.01), expectedBase(0.1), 'tiny aspect clamps', 1e-12);
  assertClose(computeBaseDistance(100), expectedBase(10), 'huge aspect clamps', 1e-12);
  assertClose(computeBaseDistance(16 / 9, Number.NaN), expectedBase(16 / 9), 'bad fov fallback', 1e-12);
  assertClose(computeBaseDistance(16 / 9, 0), expectedBase(16 / 9, 10), 'zero fov clamps low', 1e-12);
  assertClose(computeBaseDistance(16 / 9, 500), expectedBase(16 / 9, 100), 'huge fov clamps high', 1e-12);
  for (const value of [
    computeBaseDistance(16 / 9),
    computeBaseDistance(390 / 844),
    computeBaseDistance(-1),
    computeBaseDistance({}),
  ]) {
    assert.ok(Number.isFinite(value) && value > 0, `base distance finite & positive, got ${value}`);
  }
});

test('sectorForTheta maps yaw onto 12 sectors and wraps around', () => {
  assert.equal(sectorForTheta(0), 0);
  assert.equal(sectorForTheta(0.16), 0);
  assert.equal(sectorForTheta((Math.PI / 6) * 0.99), 0);
  assert.equal(sectorForTheta(Math.PI / 6), 1);
  assert.equal(sectorForTheta(Math.PI / 2), 3);
  assert.equal(sectorForTheta(Math.PI), 6);
  assert.equal(sectorForTheta(TAU - 1e-9), SECTOR_COUNT - 1);
  assert.equal(sectorForTheta(TAU), 0);
  assert.equal(sectorForTheta(TAU + 0.16), 0);
  assert.equal(sectorForTheta(-1e-9), SECTOR_COUNT - 1);
  assert.equal(sectorForTheta(-Math.PI / 2), 9);
  assert.equal(sectorForTheta(100), Math.floor((((100 % TAU) + TAU) % TAU) / (TAU / SECTOR_COUNT)));
  assert.equal(sectorForTheta(Number.NaN), -1);
  assert.equal(sectorForTheta(Infinity), -1);
});

// ---------------------------------------------------------------------------
// Construction & initial framing
// ---------------------------------------------------------------------------

test('constructor frames the tree at the initial spherical coordinates', () => {
  const camera = makeFakeCamera({ fov: 34, aspect: 16 / 9 });
  const controller = new ViewController(camera, { width: 1280, height: 720 });

  assert.equal(controller.fovDeg, 34);
  assertClose(controller.baseDistance, expectedBase(16 / 9), 'base distance', 1e-12);
  assertClose(controller.radius, controller.baseDistance, 'initial radius is the base distance', 1e-12);
  assertClose(controller.targetRadius, controller.baseDistance, 'target radius', 1e-12);
  assert.equal(controller.zoomFactor, 1);
  assert.equal(controller.theta, 0.16);
  assert.equal(controller.phi, 1.46);
  assert.equal(controller.dragging, false);
  assert.equal(controller.thetaVel, 0);
  assert.equal(controller.phiVel, 0);
  assert.equal(camera.aspect, 16 / 9, 'controller does not touch camera.aspect');
  assert.equal(camera.projectionUpdates, 0, 'no projection update when fov is unchanged');

  // Camera position follows the documented spherical formula, looking at the
  // tree's framing centre.
  assertCameraMatches(camera, 0.16, 1.46, controller.baseDistance, 'initial');
  assertLooksAtTarget(camera, 'initial');

  // The initial view is nearly frontal, slightly to the right, and above the target.
  assert.ok(camera.position.x > 0, 'slightly right of centre');
  assert.ok(camera.position.z > 0, 'in front of the tree (+Z)');
  assert.ok(camera.position.y > TARGET.y, 'above the target');
  assert.ok(camera.position.x / camera.position.z < 0.25, 'nearly frontal');
  assert.ok(camera.position.y - TARGET.y < 2, 'only slightly above the target');
  assertClose(
    Math.hypot(
      camera.position.x - TARGET.x,
      camera.position.y - TARGET.y,
      camera.position.z - TARGET.z,
    ),
    controller.radius,
    'camera sits on the orbit sphere',
    1e-9,
  );
});

test('constructor applies an explicit fovDeg to the camera and the framing math', () => {
  const camera = makeFakeCamera({ fov: 34, aspect: 16 / 9 });
  const controller = new ViewController(camera, { width: 1280, height: 720, fovDeg: 40 });

  assert.equal(controller.fovDeg, 40);
  assert.equal(camera.fov, 40);
  assert.equal(camera.projectionUpdates, 1, 'projection matrix refreshed for the new fov');
  assertClose(controller.baseDistance, expectedBase(16 / 9, 40), 'base fitted with 40deg fov', 1e-12);
  assert.ok(controller.baseDistance < expectedBase(16 / 9, 34), 'wider fov backs off less');
  assertCameraMatches(camera, controller.theta, controller.phi, controller.baseDistance, 'fov 40');
});

test('constructor reads camera.fov when fovDeg is omitted', () => {
  const camera = makeFakeCamera({ fov: 50, aspect: 16 / 9 });
  const controller = new ViewController(camera, { width: 1280, height: 720 });

  assert.equal(controller.fovDeg, 50);
  assert.equal(camera.fov, 50);
  assert.equal(camera.projectionUpdates, 0, 'camera fov was already 50');
  assertClose(controller.baseDistance, expectedBase(16 / 9, 50), 'base fitted with camera fov', 1e-12);

  const noFov = makeFakeCamera({ aspect: 16 / 9 });
  delete noFov.fov;
  const fallback = new ViewController(noFov, { width: 1280, height: 720 });
  assert.equal(fallback.fovDeg, DEFAULT_FOV);
  assertClose(fallback.baseDistance, expectedBase(16 / 9), 'default fov fallback', 1e-12);
});

test('constructor falls back to camera.aspect when width/height are omitted', () => {
  const camera = makeFakeCamera({ aspect: 0.5 });
  const controller = new ViewController(camera, {});
  assert.equal(controller.aspect, 0.5);
  assertClose(controller.baseDistance, expectedBase(0.5), 'base from camera aspect', 1e-12);

  const noAspect = makeFakeCamera();
  delete noAspect.aspect;
  const fallback = new ViewController(noAspect, {});
  assert.equal(fallback.aspect, 1);
  assertClose(fallback.baseDistance, expectedBase(1), 'base fallback aspect 1', 1e-12);
});

test('constructor clamps initial angles and tolerates non-finite options', () => {
  const { controller: steep } = makeController({ initialPhi: 0.2, initialTheta: 2.5 });
  assert.equal(steep.phi, PHI_MIN);
  assert.equal(steep.theta, 2.5);

  const { controller: shallow } = makeController({ initialPhi: 9 });
  assert.equal(shallow.phi, PHI_MAX);

  const { controller: bad } = makeController({ initialPhi: Number.NaN, initialTheta: Infinity });
  assert.equal(bad.phi, 1.46);
  assert.equal(bad.theta, 0.16);

  // Non-function onCircle is replaced by a safe no-op; a missing camera never throws.
  const noop = new ViewController(null, { width: 1280, height: 720, onCircle: 'nope' });
  noop.dragBy(-TAU / THETA_PER_PIXEL, 0);
  assert.equal(noop.visitedSectors.size, SECTOR_COUNT);
  assert.equal(noop.circleFired, true);
  assert.doesNotThrow(() => noop.update(1 / 60));
});

test('constructor does not modify camera.aspect or touch unrelated camera fields', () => {
  const camera = makeFakeCamera({ aspect: 2.5 });
  camera.tag = 'scene-camera';
  const controller = new ViewController(camera, { width: 1280, height: 720, fovDeg: 40 });
  assert.equal(camera.aspect, 2.5);
  assert.equal(camera.tag, 'scene-camera');
  assert.equal(controller.aspect, 1280 / 720);
  assert.equal(camera.projectionUpdates, 1, 'explicit fovDeg refreshes projection once');
});

test('camera may be a minimal object exposing only position.set', () => {
  const position = {
    x: 0,
    y: 0,
    z: 0,
    set(x, y, z) {
      this.x = x;
      this.y = y;
      this.z = z;
      return this;
    },
  };
  const camera = { position, fov: 34 };
  const controller = new ViewController(camera, { width: 1280, height: 720, autoRotate: false });
  assertFiniteCamera(camera);
  controller.dragBy(-100, 20);
  controller.update(1 / 60);
  assertFiniteCamera(camera);
});

// ---------------------------------------------------------------------------
// Direct drag mapping & tilt limits
// ---------------------------------------------------------------------------

test('horizontal drag maps 1:1 to yaw and applies immediately', () => {
  const { camera, controller } = makeController();
  controller.beginDrag();

  controller.dragBy(100, 0);
  assertClose(controller.theta, 0.16 - 100 * THETA_PER_PIXEL, 'theta after +100px', 1e-12);
  assert.equal(controller.phi, 1.46, 'phi untouched by horizontal drag');
  // Camera is written synchronously in dragBy — no frame of latency.
  assertCameraMatches(camera, controller.theta, controller.phi, controller.radius, 'after dragBy');
  assertLooksAtTarget(camera, 'after dragBy');

  controller.dragBy(-50, 0);
  assertClose(controller.theta, 0.16 - 50 * THETA_PER_PIXEL, 'theta after -50px', 1e-12);
  assertCameraMatches(camera, controller.theta, controller.phi, controller.radius, 'after reverse drag');

  controller.endDrag();
  assert.equal(controller.dragging, false);
});

test('vertical drag tilts the camera and clamps phi to the tilt range', () => {
  const { camera, controller } = makeController();
  controller.beginDrag();

  // Dragging down raises the camera (phi decreases) until it hits PHI_MIN.
  controller.dragBy(0, 1000);
  assert.equal(controller.phi, PHI_MIN);
  assert.equal(controller.theta, 0.16);
  assertCameraMatches(camera, controller.theta, controller.phi, controller.radius, 'at PHI_MIN');
  assert.ok(camera.position.y > TARGET.y, 'camera is above the target at PHI_MIN');

  // Dragging up lowers the camera until it hits PHI_MAX (slightly below target height).
  controller.dragBy(0, -2000);
  assert.equal(controller.phi, PHI_MAX);
  assertCameraMatches(camera, controller.theta, controller.phi, controller.radius, 'at PHI_MAX');
  assert.ok(camera.position.y < TARGET.y, 'camera dips just below target height at PHI_MAX');

  // A small drag in the middle of the range is exact.
  const { controller: mid } = makeController();
  mid.beginDrag();
  mid.dragBy(0, 40);
  assertClose(mid.phi, 1.46 - 40 * PHI_PER_PIXEL, 'phi after 40px down', 1e-12);
  mid.dragBy(0, -10);
  assertClose(mid.phi, 1.46 - 30 * PHI_PER_PIXEL, 'phi after net 30px down', 1e-12);
  mid.endDrag();
});

test('yaw is unrestricted: the camera can orbit multiple full turns', () => {
  const { camera, controller } = makeController();
  controller.beginDrag();
  controller.dragBy(100000, 0);
  controller.endDrag();

  assertClose(controller.theta, 0.16 - 100000 * THETA_PER_PIXEL, 'theta unbounded', 1e-9);
  assert.ok(controller.theta < -500, 'theta travelled far past -2PI');
  assert.ok(Number.isFinite(controller.theta));
  assertCameraMatches(camera, controller.theta, controller.phi, controller.radius, 'far yaw');
  assertLooksAtTarget(camera, 'far yaw');
  // Sweeping far enough around the tree visits every sector exactly once.
  assert.equal(controller.visitedSectors.size, SECTOR_COUNT);
});

test('a full turn returns the camera to the same position (theta is periodic)', () => {
  const { camera, controller } = makeController();
  const start = { x: camera.position.x, y: camera.position.y, z: camera.position.z };

  controller.beginDrag();
  controller.dragBy(-TAU / THETA_PER_PIXEL, 0);
  controller.endDrag();

  assertClose(controller.theta, 0.16 + TAU, 'theta advanced one full turn', 1e-9);
  assertCameraMatches(camera, controller.theta, controller.phi, controller.radius, 'one turn later');
  assertClose(camera.position.x, start.x, 'x returns', 1e-9);
  assertClose(camera.position.y, start.y, 'y returns', 1e-9);
  assertClose(camera.position.z, start.z, 'z returns', 1e-9);
});

test('theta = 0 looks from +Z and theta = PI/2 looks from +X', () => {
  const { camera, controller } = makeController();

  controller.dragBy(0.16 / THETA_PER_PIXEL, 0);
  assertClose(controller.theta, 0, 'theta zeroed', 1e-9);
  assertClose(camera.position.x, 0, 'x at theta 0', 1e-9);
  assert.ok(camera.position.z > 0, 'camera on +Z at theta 0');
  assertClose(
    camera.position.z,
    controller.radius * Math.sin(controller.phi),
    'z at theta 0',
    1e-9,
  );
  assertClose(
    camera.position.y,
    TARGET.y + controller.radius * Math.cos(controller.phi),
    'y at theta 0',
    1e-9,
  );

  controller.dragBy(-(Math.PI / 2) / THETA_PER_PIXEL, 0);
  assertClose(controller.theta, Math.PI / 2, 'theta at PI/2', 1e-9);
  assert.ok(camera.position.x > 0, 'camera on +X at theta PI/2');
  assertClose(camera.position.z, 0, 'z at theta PI/2', 1e-9);
  assertClose(
    camera.position.x,
    controller.radius * Math.sin(controller.phi),
    'x at theta PI/2',
    1e-9,
  );
});

test('dragBy tolerates non-finite deltas and no-op drags do not wake the view', () => {
  const { controller } = makeController();
  // A no-op outside a gesture is completely ignored (a resting hand sending 0,0).
  controller.dragBy(0, 0);
  assert.equal(controller.theta, 0.16);
  assert.equal(controller.phi, 1.46);
  assert.equal(controller.visitedSectors.size, 0);

  controller.dragBy(Number.NaN, Number.NaN);
  controller.dragBy(Infinity, -Infinity);
  assert.equal(controller.theta, 0.16);
  assert.equal(controller.phi, 1.46);

  // One bad component is ignored while the valid one still maps.
  controller.dragBy(Number.NaN, 50);
  assertClose(controller.theta, 0.16, 'bad dx treated as 0', 1e-12);
  assertClose(controller.phi, 1.46 - 50 * PHI_PER_PIXEL, 'valid dy applied', 1e-12);
  assertCameraMatches(controller.camera, controller.theta, controller.phi, controller.radius, 'bad dx');
});

test('dragBy works without beginDrag (hand-driven / continuous drags)', () => {
  const { camera, controller } = makeController();
  controller.dragBy(-300, 0);
  assertClose(controller.theta, 0.16 + 300 * THETA_PER_PIXEL, 'soft drag rotates', 1e-12);
  assert.equal(controller.dragging, false, 'dragBy alone does not latch the gesture');
  assert.equal(controller.visitedSectors.size, 4, 'swept sectors 0..3 are counted');
  assertCameraMatches(camera, controller.theta, controller.phi, controller.radius, 'soft drag');

  // Continuous no-begin drags still suppress auto-rotation.
  const auto = new ViewController(makeFakeCamera(), { width: 1280, height: 720 });
  auto.dragBy(-10, 0);
  const thetaAfterDrag = auto.theta;
  tick(auto, 120); // 2s of resting: idle started at the last dragBy
  assert.equal(auto.autoRotating, false, 'auto does not fight a recent soft drag');
  assert.equal(auto.theta, thetaAfterDrag);
  tick(auto, 60); // crosses the 2.5s idle threshold
  assert.equal(auto.autoRotating, true);
  assert.ok(auto.theta > thetaAfterDrag);
});

test('endDrag is safe without a gesture and repeated calls do not add inertia', () => {
  const { controller } = makeController();
  assert.doesNotThrow(() => controller.endDrag());
  controller.beginDrag(0);
  controller.dragBy(-40, 0, 0.02);
  controller.endDrag(0.02);
  assert.ok(controller.thetaVel > 0);
  const v = controller.thetaVel;
  controller.endDrag(0.02);
  assert.equal(controller.thetaVel, 0, 'second endDrag has no samples and clears velocity');
  assert.equal(v > 0, true);
});

// ---------------------------------------------------------------------------
// Release inertia
// ---------------------------------------------------------------------------

test('horizontal inertia continues a flick in the same direction, then decays to rest', () => {
  const { camera, controller } = makeController();
  controller.beginDrag(0);
  controller.dragBy(-40, 0, 0.02);
  controller.dragBy(-40, 0, 0.04);
  controller.dragBy(-40, 0, 0.06);
  const thetaRelease = controller.theta; // 0.16 + 3 * 40 * 0.0052 = 0.784
  assertClose(thetaRelease, 0.16 + 0.624, 'theta at release', 1e-12);

  controller.endDrag(0.06);
  // Raw flick speed is 0.624 / 0.06 = 10.4 rad/s -> clamped to 5.5 -> *0.85 release.
  assertClose(controller.thetaVel, 5.5 * 0.85, 'release velocity', 1e-9);
  assert.equal(controller.phiVel, 0);

  let previous = controller.theta;
  let firstStep = 0;
  for (let frame = 1; frame <= 180; frame += 1) {
    controller.update(1 / 60);
    const step = controller.theta - previous;
    assert.ok(step >= 0, `frame ${frame}: inertia keeps moving in the flick direction`);
    if (frame === 1) firstStep = step;
    previous = controller.theta;
  }

  const extra = controller.theta - thetaRelease;
  // Total coast distance for exponential damping is v0 / k, with a tiny
  // truncation when the stop threshold zeroes the remaining velocity.
  assertClose(extra, (5.5 * 0.85) / 5.2, 'total inertia coast distance', 0.002);
  assert.ok(extra > 0.8, `inertia is felt (${extra} rad)`);
  assert.ok(extra < 1.1, `inertia stays gentle (${extra} rad)`);
  assert.ok(firstStep > 0 && firstStep < 0.1, `first frame is small (${firstStep})`);
  assert.equal(controller.thetaVel, 0, 'inertia comes to rest');
  assert.equal(controller.phiVel, 0);
  assertCameraMatches(camera, controller.theta, controller.phi, controller.radius, 'after inertia');
});

test('vertical inertia tilts further and stops cleanly at the phi bounds', () => {
  // Upward flick after tilting down: plenty of room before PHI_MAX.
  const { controller } = makeController();
  controller.dragBy(0, 100); // soft tilt down to PHI_MIN
  assert.equal(controller.phi, PHI_MIN);
  controller.beginDrag(0);
  controller.dragBy(0, -20, 0.02);
  controller.dragBy(0, -20, 0.04);
  const phiRelease = controller.phi;
  assertClose(phiRelease, PHI_MIN + 0.136, 'phi at release', 1e-12);
  controller.endDrag(0.06);
  assertClose(controller.phiVel, 1.4 * 0.85, 'phi release velocity', 1e-9);
  tick(controller, 120);
  const extra = controller.phi - phiRelease;
  assertClose(extra, (1.4 * 0.85) / 7.5, 'vertical coast distance', 0.002);
  assert.ok(controller.phi < PHI_MAX, 'upper bound not reached in this flick');
  assert.equal(controller.phiVel, 0);

  // Downward flick hits PHI_MIN, clamps and zeroes vertical velocity.
  const { controller: down } = makeController();
  down.dragBy(0, -100); // start near PHI_MAX so there is room to fall
  assert.equal(down.phi, PHI_MAX);
  down.beginDrag(0);
  down.dragBy(0, 20, 0.02);
  down.dragBy(0, 20, 0.04);
  down.dragBy(0, 20, 0.06);
  down.dragBy(0, 20, 0.08);
  assert.ok(down.phi < PHI_MAX && down.phi > PHI_MIN);
  down.endDrag(0.08);
  assert.ok(down.phiVel < 0);
  tick(down, 120);
  assert.equal(down.phi, PHI_MIN, 'phi clamps at the lower tilt limit');
  assert.equal(down.phiVel, 0, 'vertical velocity is zeroed on contact');
  assert.ok(Number.isFinite(down.phi));
  assertCameraMatches(down.camera, down.theta, down.phi, down.radius, 'at lower tilt bound');
});

test('upward inertia hitting PHI_MAX clamps without overshoot or residual velocity', () => {
  const { controller } = makeController();
  controller.beginDrag(0);
  controller.dragBy(0, -20, 0.02);
  const phiRelease = controller.phi;
  controller.endDrag(0.02);
  assert.ok(controller.phiVel > 0, 'upward flick gives positive phi velocity');
  assert.ok(phiRelease > 1.5 && phiRelease < PHI_MAX);
  tick(controller, 60);
  assert.equal(controller.phi, PHI_MAX);
  assert.equal(controller.phiVel, 0);
});

test('a release after the gesture paused produces no inertia', () => {
  // Released 280ms after the last move: the velocity window has gone stale.
  const { controller } = makeController();
  controller.beginDrag(0);
  controller.dragBy(-40, 0, 0.02);
  controller.endDrag(0.3);
  assert.equal(controller.thetaVel, 0);
  assert.equal(controller.phiVel, 0);
  const theta = controller.theta;
  tick(controller, 60);
  assert.equal(controller.theta, theta, 'no drift after a paused release');

  // Held still for 200ms before letting go: only the stationary tail is in the window.
  const { controller: held } = makeController();
  held.beginDrag(0);
  held.dragBy(-40, 0, 0.02);
  held.dragBy(0, 0, 0.22);
  held.dragBy(0, 0, 0.24);
  held.endDrag(0.24);
  assert.equal(held.thetaVel, 0, 'holding still before release removes inertia');
  assert.equal(held.phiVel, 0);

  // Releasing immediately is enough: the last move is fresh.
  const { controller: fresh } = makeController();
  fresh.beginDrag(0);
  fresh.dragBy(-40, 0, 0.02);
  fresh.endDrag(0.03);
  assert.ok(fresh.thetaVel > 0, 'fresh release keeps velocity (release delay decays it)');
});

test('flick velocity is capped so a violent gesture cannot spin the tree', () => {
  const { controller } = makeController();
  controller.beginDrag(0);
  controller.dragBy(-2000, 0, 0.02);
  controller.endDrag(0.02);
  assertClose(controller.thetaVel, 5.5 * 0.85, 'yaw velocity capped', 1e-9);
  const thetaRelease = controller.theta;
  tick(controller, 300);
  const extra = controller.theta - thetaRelease;
  assertClose(extra, (5.5 * 0.85) / 5.2, 'capped coast distance', 0.002);
  assert.ok(extra < 1.1, 'no runaway spin');
});

test('reduced motion shrinks release inertia to a gentle settle', () => {
  const normal = makeController();
  normal.controller.beginDrag(0);
  normal.controller.dragBy(-40, 0, 0.02);
  normal.controller.dragBy(-40, 0, 0.04);
  normal.controller.endDrag(0.04);

  const reduced = makeController({ reducedMotion: true });
  reduced.controller.beginDrag(0);
  reduced.controller.dragBy(-40, 0, 0.02);
  reduced.controller.dragBy(-40, 0, 0.04);
  reduced.controller.endDrag(0.04);

  assertClose(normal.controller.thetaVel, 5.5 * 0.85, 'normal release velocity', 1e-9);
  assertClose(reduced.controller.thetaVel, 5.5 * 0.15, 'reduced release velocity', 1e-9);
  assert.ok(reduced.controller.thetaVel < normal.controller.thetaVel * 0.25);

  tick(normal.controller, 180);
  tick(reduced.controller, 180);
  const normalExtra = normal.controller.theta - (0.16 + 0.416);
  const reducedExtra = reduced.controller.theta - (0.16 + 0.416);
  assert.ok(normalExtra > 0.8);
  assert.ok(reducedExtra > 0 && reducedExtra < 0.2, `reduced coast is tiny (${reducedExtra})`);
});

test('beginDrag catches an in-flight inertia and setReducedMotion scales it mid-flight', () => {
  const { controller } = makeController();
  controller.beginDrag(0);
  controller.dragBy(-40, 0, 0.02);
  controller.dragBy(-40, 0, 0.04);
  controller.endDrag(0.04);
  tick(controller, 6);
  assert.ok(controller.thetaVel > 0);

  // Grabbing the view stops it exactly where it is.
  const caughtAt = controller.theta;
  controller.beginDrag(0.2);
  assert.equal(controller.thetaVel, 0);
  assert.equal(controller.phiVel, 0);
  tick(controller, 30);
  assert.equal(controller.theta, caughtAt, 'no coasting while held');
  controller.endDrag();

  // Toggling reduced motion during a coast scales the remaining velocity down.
  const { controller: other } = makeController();
  other.beginDrag(0);
  other.dragBy(-40, 0, 0.02);
  other.dragBy(-40, 0, 0.04);
  other.endDrag(0.04);
  const vBefore = other.thetaVel;
  other.setReducedMotion(true);
  assertClose(other.thetaVel, vBefore * 0.15, 'velocity scaled on reduced-motion toggle', 1e-9);
  tick(other, 120);
  assert.equal(other.thetaVel, 0);
});

test('inertia coasting from a user flick counts for the circle easter egg', () => {
  const { controller } = makeController();
  controller.beginDrag(0);
  controller.dragBy(-150, 0, 0.02);
  controller.dragBy(-150, 0, 0.04);
  const atRelease = controller.visitedSectors.size;
  assert.equal(atRelease, 4, 'swept sectors 0..3 while dragging');
  controller.endDrag(0.04);
  assert.ok(controller.thetaVel > 0);

  tick(controller, 120);
  assert.equal(controller.thetaVel, 0);
  assert.ok(
    controller.visitedSectors.size > atRelease,
    'coasting into further sectors counts as user exploration',
  );
});

// ---------------------------------------------------------------------------
// Idle auto-rotation
// ---------------------------------------------------------------------------

test('auto-rotate eases the camera around at idle speed when enabled', () => {
  const { camera, controller } = makeController({ autoRotate: true });
  assert.equal(controller.idleTime, AUTO_ROTATE_IDLE, 'starts idle so the scene breathes on load');

  tick(controller, 60); // 1s
  assert.equal(controller.autoRotating, true);
  assertClose(controller.theta, 0.16 + AUTO_ROTATE_SPEED, 'one second of auto-rotate', 1e-9);
  assert.equal(controller.visitedSectors.size, 0, 'auto-rotation is not user exploration');
  assert.equal(controller.circleFired, false);
  assertCameraMatches(camera, controller.theta, controller.phi, controller.radius, 'auto-rotated');

  tick(controller, 60);
  assertClose(controller.theta, 0.16 + AUTO_ROTATE_SPEED * 2, 'two seconds of auto-rotate', 1e-9);
});

test('auto-rotate waits for a 2.5s idle period after the user lets go', () => {
  const { controller } = makeController({ autoRotate: true });
  controller.beginDrag(0);
  controller.dragBy(0, 0, 0.01);
  controller.endDrag(0.01);
  const thetaRelease = controller.theta;

  // While dragging, and for the next 2.4s, no auto-rotation is applied.
  let firstAutoFrame = -1;
  for (let frame = 1; frame <= 170; frame += 1) {
    controller.update(1 / 60);
    if (controller.autoRotating && firstAutoFrame < 0) firstAutoFrame = frame;
  }
  // idle reaches 2.5s around frame 150 (or 151 due to float accumulation).
  assert.ok(
    firstAutoFrame === 150 || firstAutoFrame === 151,
    `auto-rotate resumed on frame ${firstAutoFrame}, expected ~150 (2.5s)`,
  );
  assert.ok(controller.theta > thetaRelease, 'theta advanced after the idle threshold');
  assert.equal(controller.autoRotating, true);
  assert.ok(
    controller.theta - thetaRelease < AUTO_ROTATE_SPEED * 0.5,
    'only the post-idle frames contributed rotation',
  );
});

test('dragging and zooming pause auto-rotation until the idle period elapses again', () => {
  const { controller } = makeController({ autoRotate: true });
  tick(controller, 60);
  assert.equal(controller.autoRotating, true);

  // Zooming takes control: auto stops immediately and waits another 2.5s.
  controller.zoomBy(0.9);
  const thetaAtZoom = controller.theta;
  tick(controller, 140); // 2.33s
  assert.equal(controller.autoRotating, false);
  assert.equal(controller.theta, thetaAtZoom, 'no auto-rotate during the post-zoom idle window');
  tick(controller, 30); // crosses 2.5s
  assert.equal(controller.autoRotating, true);
  assert.ok(controller.theta > thetaAtZoom, 'auto-rotate resumes after the idle window');

  // Holding a drag freezes auto-rotation entirely.
  controller.beginDrag();
  const thetaHeld = controller.theta;
  tick(controller, 300); // 5s
  assert.equal(controller.autoRotating, false);
  assert.equal(controller.theta, thetaHeld, 'auto-rotate never runs while dragging');
  controller.endDrag();
  tick(controller, 140);
  assert.equal(controller.autoRotating, false, 'idle timer restarts on release');
  tick(controller, 30);
  assert.equal(controller.autoRotating, true);
});

test('setAutoRotate pauses and resumes idle rotation (modal / gesture pause)', () => {
  const { controller } = makeController({ autoRotate: true });
  tick(controller, 30);
  assert.equal(controller.autoRotating, true);

  controller.setAutoRotate(false);
  const thetaPaused = controller.theta;
  tick(controller, 300); // 5s
  assert.equal(controller.autoRotating, false);
  assert.equal(controller.theta, thetaPaused, 'disabled auto-rotation never moves the view');

  controller.setAutoRotate(true);
  assert.equal(controller.autoRotating, false, 'flag only updates on the next frame');
  tick(controller, 1);
  assert.equal(controller.autoRotating, true, 'resumes immediately when already idle');
  assert.ok(controller.theta > thetaPaused);

  controller.setAutoRotate(false);
  tick(controller, 1);
  assert.equal(controller.autoRotating, false);
  assert.equal(controller.thetaVel, 0);
});

test('auto-rotate is silent when constructed disabled and when reduced motion is on', () => {
  const { controller: disabled } = makeController({ autoRotate: false });
  tick(disabled, 300);
  assert.equal(disabled.theta, 0.16);
  assert.equal(disabled.autoRotating, false);

  const { controller: reduced } = makeController({ autoRotate: true, reducedMotion: true });
  tick(reduced, 300);
  assert.equal(reduced.theta, 0.16);
  assert.equal(reduced.autoRotating, false);

  // Turning reduced motion off resumes idle rotation; turning it on stops it.
  reduced.setReducedMotion(false);
  tick(reduced, 1);
  assert.equal(reduced.autoRotating, true);
  assert.ok(reduced.theta > 0.16);

  reduced.setReducedMotion(true);
  tick(reduced, 1);
  assert.equal(reduced.autoRotating, false);
  const thetaAtToggle = reduced.theta;
  tick(reduced, 300);
  assert.equal(reduced.theta, thetaAtToggle);
});

test('a full revolution of auto-rotation never counts as exploration', () => {
  let calls = 0;
  const { controller } = makeController({
    autoRotate: true,
    onCircle: () => {
      calls += 1;
    },
  });
  // 180s * 0.035 rad/s = 6.3 rad > 2PI: a complete turn around the tree.
  for (let i = 0; i < 1800; i += 1) controller.update(0.1);
  assert.ok(controller.theta - 0.16 > TAU, 'auto-rotation completed a full turn');
  assert.equal(controller.visitedSectors.size, 0, 'auto-rotate marks no sectors');
  assert.equal(controller.circleFired, false);
  assert.equal(calls, 0);
});

test('idle timer catches up skipped frames reported in seconds', () => {
  const { controller } = makeController({ autoRotate: true });
  controller.beginDrag();
  controller.dragBy(0, 0);
  controller.endDrag();
  const thetaRelease = controller.theta;

  let lastNow = 100; // seconds
  for (let i = 0; i < 100; i += 1) {
    const now = lastNow + 1 / 60;
    controller.update(now - lastNow, now);
    lastNow = now;
  }
  assertClose(controller.idleTime, 100 / 60, 'idle after 100 frames', 1e-9);
  assert.equal(controller.autoRotating, false);
  assert.equal(controller.theta, thetaRelease);

  // Tab hidden for 3s: no frames ran, then the next frame reports the real gap.
  const now = lastNow + 3;
  controller.update(now - lastNow, now);
  lastNow = now;
  assert.ok(controller.idleTime >= AUTO_ROTATE_IDLE, 'skipped gap counted as idle');
  assert.equal(controller.autoRotating, true);
  assert.ok(controller.theta > thetaRelease);
});

test('idle timer understands rAF millisecond timestamps without firing early', () => {
  const { controller } = makeController({ autoRotate: true });
  controller.beginDrag();
  controller.dragBy(0, 0);
  controller.endDrag();
  const thetaRelease = controller.theta;

  let lastNow = 12000; // rAF timestamp in ms
  for (let i = 0; i < 100; i += 1) {
    const now = lastNow + 1000 / 60;
    controller.update(1 / 60, now);
    lastNow = now;
  }
  assert.equal(controller.autoRotating, false, 'ms timestamps must not trigger early auto-rotate');
  assert.equal(controller.theta, thetaRelease);
  assertClose(controller.idleTime, 100 / 60, 'idle unchanged by ms timestamps', 1e-9);

  // A 3s frame gap (rAF paused) brings the idle timer up to date.
  const now = lastNow + 3000;
  controller.update(3, now);
  lastNow = now;
  assert.ok(controller.idleTime >= AUTO_ROTATE_IDLE);
  assert.equal(controller.autoRotating, true);
  assert.ok(controller.theta > thetaRelease);
});

test('idle catch-up works when the app clamps dt during a skipped-frame gap', () => {
  // The main loop clamps dt to <= 0.05s while `now` reports the real gap, so
  // the gap-to-dt ratio can be large even though `now` is in seconds.
  const seconds = makeController({ autoRotate: true });
  seconds.controller.beginDrag();
  seconds.controller.dragBy(0, 0);
  seconds.controller.endDrag();
  const thetaSeconds = seconds.controller.theta;
  let nowSec = 40;
  for (let i = 0; i < 60; i += 1) {
    const next = nowSec + 1 / 60;
    seconds.controller.update(next - nowSec, next);
    nowSec = next;
  }
  assert.equal(seconds.controller.autoRotating, false);
  nowSec += 8; // tab hidden for 8s
  seconds.controller.update(0.05, nowSec); // clamped dt
  assert.equal(seconds.controller.autoRotating, true, 'seconds clock still caught up');
  assert.ok(seconds.controller.theta > thetaSeconds);

  const ms = makeController({ autoRotate: true });
  ms.controller.beginDrag();
  ms.controller.dragBy(0, 0);
  ms.controller.endDrag();
  const thetaMs = ms.controller.theta;
  let nowMs = 20000;
  for (let i = 0; i < 60; i += 1) {
    const next = nowMs + 1000 / 60;
    ms.controller.update(1 / 60, next);
    nowMs = next;
  }
  assert.equal(ms.controller.autoRotating, false);
  nowMs += 8000; // rAF timestamp jumps 8s
  ms.controller.update(0.05, nowMs); // clamped dt
  assert.equal(ms.controller.autoRotating, true, 'millisecond rAF clock still caught up');
  assert.ok(ms.controller.theta > thetaMs);
});

test('idle accumulation only uses dt when now is omitted', () => {
  const { controller } = makeController({ autoRotate: true });
  controller.beginDrag();
  controller.dragBy(0, 0);
  controller.endDrag();
  const thetaRelease = controller.theta;
  for (let i = 0; i < 140; i += 1) controller.update(1 / 60);
  assert.equal(controller.autoRotating, false);
  assert.equal(controller.theta, thetaRelease);
  for (let i = 0; i < 30; i += 1) controller.update(1 / 60);
  assert.equal(controller.autoRotating, true);
  assert.ok(controller.theta > thetaRelease);
});

// ---------------------------------------------------------------------------
// Zoom
// ---------------------------------------------------------------------------

test('zoomBy eases the radius toward the clamped target without overshoot', () => {
  const { camera, controller } = makeController();
  const base = controller.baseDistance;

  controller.zoomBy(0.8);
  assert.equal(controller.zoomFactor, 0.8);
  assertClose(controller.targetRadius, base * 0.8, 'zoom target', 1e-12);
  assertClose(controller.radius, base, 'zoom is smoothed, not snapped', 1e-12);

  // First frame moves a responsive-but-not-instant fraction of the way.
  controller.update(1 / 60);
  const moved = base - controller.radius;
  const distance = base - controller.targetRadius;
  assert.ok(moved > distance * 0.05, `first frame moves noticeably (${moved})`);
  assert.ok(moved < distance * 0.35, `first frame does not snap (${moved})`);
  assert.ok(controller.radius > controller.targetRadius, 'no overshoot');
  assertCameraMatches(camera, controller.theta, controller.phi, controller.radius, 'mid zoom');

  // Monotonic convergence; once settled the radius equals the target exactly.
  let previous = controller.radius;
  for (let i = 0; i < 90; i += 1) {
    controller.update(1 / 60);
    assert.ok(controller.radius <= previous + 1e-12, 'radius decreases monotonically');
    assert.ok(controller.radius >= controller.targetRadius - 1e-12, 'never overshoots target');
    previous = controller.radius;
  }
  assert.equal(controller.radius, controller.targetRadius);
  assertClose(controller.radius, base * 0.8, 'settled radius', 1e-12);
  assertCameraMatches(camera, controller.theta, controller.phi, controller.radius, 'zoomed in');

  // Zooming back out returns to the base distance.
  controller.zoomBy(1.25);
  assertClose(controller.targetRadius, base, 'back to base', 1e-12);
  tick(controller, 90);
  assert.equal(controller.radius, controller.targetRadius);
  assertClose(controller.radius, base, 'settled back at base', 1e-12);
});

test('zoom is clamped to [0.58, 1.4] x baseDistance', () => {
  const { controller } = makeController();
  const base = controller.baseDistance;

  controller.zoomBy(0.1);
  assert.equal(controller.zoomFactor, ZOOM_MIN);
  assertClose(controller.targetRadius, base * ZOOM_MIN, 'min zoom target', 1e-12);
  controller.zoomBy(0.5);
  assert.equal(controller.zoomFactor, ZOOM_MIN, 'cannot zoom in past the minimum');
  tick(controller, 90);
  assertClose(controller.radius, base * ZOOM_MIN, 'min zoom radius', 1e-12);

  controller.zoomBy(10);
  assert.equal(controller.zoomFactor, ZOOM_MAX);
  assertClose(controller.targetRadius, base * ZOOM_MAX, 'max zoom target', 1e-12);
  controller.zoomBy(10);
  assert.equal(controller.zoomFactor, ZOOM_MAX, 'cannot zoom out past the maximum');
  tick(controller, 90);
  assertClose(controller.radius, base * ZOOM_MAX, 'max zoom radius', 1e-12);
});

test('zoomBy ignores invalid factors and does not disturb angles or exploration', () => {
  const { controller } = makeController();
  controller.beginDrag(0);
  controller.dragBy(-100, 0, 0.02);
  controller.endDrag(0.02);
  tick(controller, 120);
  const theta = controller.theta;
  const phi = controller.phi;
  const sectors = sortedSectors(controller);
  const target = controller.targetRadius;

  for (const bad of [0, -1, Number.NaN, Infinity, -Infinity, '0.5']) {
    controller.zoomBy(bad);
    assert.equal(controller.targetRadius, target, `invalid factor ${String(bad)} ignored`);
  }
  assert.equal(controller.zoomFactor, 1);
  assert.equal(controller.theta, theta);
  assert.equal(controller.phi, phi);
  assert.deepEqual(sortedSectors(controller), sectors);
  assert.equal(controller.circleFired, false);
});

test('zoomBy cancels an in-flight reset and keeps the current angles', () => {
  const { controller } = makeController();
  // Drag to the far side without releasing any speed.
  controller.beginDrag(0);
  controller.dragBy(-(2.7 - 0.16) / THETA_PER_PIXEL, 0, 0);
  controller.endDrag(0);
  assertClose(controller.theta, 2.7, 'moved to theta 2.7', 1e-9);

  controller.reset();
  tick(controller, 10); // reset tween is part-way back
  const thetaMid = controller.theta;
  assert.ok(thetaMid < 2.7 && thetaMid > 0.16, 'reset is in flight');

  controller.zoomBy(0.9);
  tick(controller, 120);
  assertClose(controller.theta, thetaMid, 'reset stopped; user took control', 1e-12);
  assertClose(controller.radius, controller.baseDistance * 0.9, 'zoom target applied', 1e-12);
  assert.equal(controller.autoRotating, false);
});

test('zoom smoothing is consistent across frame rates', () => {
  const { controller: at60 } = makeController();
  const { controller: at30 } = makeController();
  at60.zoomBy(0.7);
  at30.zoomBy(0.7);
  for (let i = 0; i < 18; i += 1) at60.update(1 / 60); // 0.3s
  for (let i = 0; i < 9; i += 1) at30.update(1 / 30); // 0.3s
  assertClose(at60.radius, at30.radius, 'radius after 0.3s at 60 vs 30 fps', 0.002);
});

// ---------------------------------------------------------------------------
// Reset
// ---------------------------------------------------------------------------

test('reset eases back to the initial view along the shortest path', () => {
  const { camera, controller } = makeController();
  const initialPos = { x: camera.position.x, y: camera.position.y, z: camera.position.z };

  // Drag to theta 3.28 (dx = -600) and tilt down to phi 1.256 (dy = 60), no inertia.
  controller.beginDrag(0);
  controller.dragBy(-600, 60, 0);
  controller.endDrag(0);
  assertClose(controller.theta, 3.28, 'theta moved', 1e-9);
  assertClose(controller.phi, 1.256, 'phi moved', 1e-9);
  const sectorsBefore = sortedSectors(controller);
  assert.deepEqual(sectorsBefore, range(0, 6), 'drag swept sectors 0..6');

  controller.zoomBy(1.2);
  tick(controller, 90);
  const radiusZoomed = controller.radius;
  assertClose(radiusZoomed, controller.baseDistance * 1.2, 'zoomed out first', 1e-12);

  controller.reset();
  // First frame: a smooth start, not a teleport.
  controller.update(1 / 60);
  assert.ok(controller.theta < 3.28, 'reset starts moving');
  assert.ok(3.28 - controller.theta < 0.05, 'no first-frame jump');
  assert.equal(controller.autoRotating, false, 'auto-rotate stays off during reset');
  assert.deepEqual(sortedSectors(controller), sectorsBefore, 'reset path marks no sectors');

  // By 0.45s the cubic ease is exactly halfway (t = 0.5).
  for (let i = 0; i < 26; i += 1) controller.update(1 / 60);
  const expectedTheta = 3.28 + (0.16 - 3.28) * 0.5;
  const expectedPhi = 1.256 + (1.46 - 1.256) * 0.5;
  const expectedRadius = radiusZoomed + (controller.baseDistance - radiusZoomed) * 0.5;
  assertClose(controller.theta, expectedTheta, 'theta halfway', 1e-6);
  assertClose(controller.phi, expectedPhi, 'phi halfway', 1e-6);
  assertClose(controller.radius, expectedRadius, 'radius halfway', 1e-6);
  assertCameraMatches(camera, controller.theta, controller.phi, controller.radius, 'reset halfway');

  // After RESET_DURATION the view is exactly home.
  tick(controller, 40);
  assert.equal(controller.theta, 0.16);
  assert.equal(controller.phi, 1.46);
  assert.equal(controller.radius, controller.baseDistance);
  assert.equal(controller.targetRadius, controller.baseDistance);
  assert.equal(controller.zoomFactor, 1);
  assert.equal(controller.thetaVel, 0);
  assert.equal(controller.phiVel, 0);
  assert.equal(controller.autoRotating, false);
  assertCameraMatches(camera, 0.16, 1.46, controller.baseDistance, 'reset complete');
  assertLooksAtTarget(camera, 'reset complete');
  assertClose(camera.position.x, initialPos.x, 'camera back at initial x', 1e-9);
  assertClose(camera.position.z, initialPos.z, 'camera back at initial z', 1e-9);
  assert.deepEqual(sortedSectors(controller), sectorsBefore, 'visited sectors preserved');
  assert.equal(controller.circleFired, false);
});

test('reset takes the short way around when the user is past a half turn', () => {
  const { camera, controller } = makeController();
  // theta = 0.16 + 4.0; the nearest equivalent of 0.16 is 0.16 + 2PI (+2.28 rad away).
  controller.beginDrag(0);
  controller.dragBy(-4.0 / THETA_PER_PIXEL, 0, 0);
  controller.endDrag(0);
  assertClose(controller.theta, 4.16, 'start theta', 1e-9);

  const initialPos = expectedPosition(0.16, 1.46, controller.baseDistance);
  controller.reset();

  // Track theta while the tween is in flight (it completes on frame 54 at 60fps).
  let previous = controller.theta;
  let travel = 0;
  let peakTheta = controller.theta;
  for (let i = 0; i < 53; i += 1) {
    controller.update(1 / 60);
    assert.ok(controller.theta >= previous - 1e-12, 'reset rotates monotonically in the short direction');
    travel += controller.theta - previous;
    previous = controller.theta;
    peakTheta = Math.max(peakTheta, controller.theta);
  }
  // Short way: 4.16 -> 6.443 (+2.28 rad), not 4.16 -> 0.16 (-4 rad).
  assert.ok(travel > 2.2 && travel < 2.4, `reset took the short path (${travel} rad)`);
  assert.ok(peakTheta > 6.4, 'approached the equivalent initial view from above');
  const posBeforeWrap = { x: camera.position.x, y: camera.position.y, z: camera.position.z };

  controller.update(1 / 60); // tween completes; theta is canonicalised to initialTheta
  assert.equal(controller.theta, 0.16, 'ends exactly at initialTheta');
  assertCameraMatches(camera, 0.16, 1.46, controller.baseDistance, 'reset shortest path');
  // The 2PI normalisation is invisible: camera moved only the last tween increment.
  const wrapJump = Math.hypot(
    camera.position.x - posBeforeWrap.x,
    camera.position.y - posBeforeWrap.y,
    camera.position.z - posBeforeWrap.z,
  );
  assert.ok(wrapJump < 0.01, `no visible jump when theta canonicalises (${wrapJump})`);
  assertClose(camera.position.x, initialPos.x, 'camera back at initial x', 1e-9);
  assertClose(camera.position.y, initialPos.y, 'camera back at initial y', 1e-9);
  assertClose(camera.position.z, initialPos.z, 'camera back at initial z', 1e-9);
});

test('reset({ immediate: true }) snaps home at once and clears shake', () => {
  const { camera, controller } = makeController();
  const initialPos = { x: camera.position.x, y: camera.position.y, z: camera.position.z };

  controller.beginDrag(0);
  controller.dragBy(-600, 60, 0);
  controller.endDrag(0);
  controller.zoomBy(1.2);
  controller.shake(1);
  controller.update(1 / 60);
  assert.ok(Math.hypot(camera.position.x - initialPos.x, camera.position.y - initialPos.y, camera.position.z - initialPos.z) > 1);

  controller.reset({ immediate: true });
  assert.equal(controller.theta, 0.16);
  assert.equal(controller.phi, 1.46);
  assert.equal(controller.radius, controller.baseDistance);
  assert.equal(controller.targetRadius, controller.baseDistance);
  assert.equal(controller.zoomFactor, 1);
  assert.equal(controller.dragging, false);
  assert.equal(controller.thetaVel, 0);
  assert.equal(controller.phiVel, 0);
  // No update() needed: camera is written synchronously, unshaken.
  assertCameraMatches(camera, 0.16, 1.46, controller.baseDistance, 'immediate reset');
  assertClose(camera.position.x, initialPos.x, 'x home', 1e-9);
  assertClose(camera.position.y, initialPos.y, 'y home', 1e-9);
  assertClose(camera.position.z, initialPos.z, 'z home', 1e-9);
  // The collected sectors are not reset.
  assert.deepEqual(sortedSectors(controller), range(0, 6));
});

test('reset snaps immediately under reduced motion', () => {
  const { camera, controller } = makeController({ reducedMotion: true });
  controller.dragBy(-600, 60);
  assertClose(controller.theta, 3.28, 'moved', 1e-9);
  controller.reset();
  assert.equal(controller.theta, 0.16, 'snapped back without animating');
  assert.equal(controller.phi, 1.46);
  assert.equal(controller.radius, controller.baseDistance);
  assertCameraMatches(camera, 0.16, 1.46, controller.baseDistance, 'reduced-motion reset');
});

test('reset stops inertia, cancels shake and waits a fresh idle period before auto-rotate', () => {
  const { camera, controller } = makeController({ autoRotate: true });
  controller.beginDrag(0);
  controller.dragBy(-40, 0, 0.02);
  controller.dragBy(-40, 0, 0.04);
  controller.endDrag(0.04);
  tick(controller, 5);
  assert.ok(controller.thetaVel > 0, 'inertia in flight');
  controller.shake(1);

  controller.reset();
  assert.equal(controller.thetaVel, 0, 'reset cancels inertia');
  assert.equal(controller.phiVel, 0);
  assert.equal(controller.dragging, false);

  // Shake is cleared: the very first reset frame is unshaken.
  controller.update(1 / 60);
  assertCameraMatches(camera, controller.theta, controller.phi, controller.radius, 'reset frame 1');
  assertLooksAtTarget(camera, 'reset frame 1');
  assert.equal(controller.autoRotating, false);

  // Reset finishes at 0.9s; auto-rotate must wait until 2.5s after reset started.
  tick(controller, 54); // 55 frames total = 0.917s -> reset completed
  assert.equal(controller.theta, 0.16, 'home');
  assert.equal(controller.autoRotating, false);
  let firstAutoAfterReset = -1;
  for (let frame = 56; frame <= 180; frame += 1) {
    controller.update(1 / 60);
    if (controller.autoRotating && firstAutoAfterReset < 0) firstAutoAfterReset = frame;
  }
  assert.ok(
    firstAutoAfterReset >= 149 && firstAutoAfterReset <= 152,
    `auto-rotate resumed at frame ${firstAutoAfterReset} after reset, expected ~150`,
  );
  assert.ok(controller.theta >= 0.16, 'theta moved forward from home');
});

test('reset keeps circle progress and the one-shot callback', () => {
  let calls = 0;
  const { controller } = makeController({
    onCircle: () => {
      calls += 1;
    },
  });

  // Sweep sectors 0..5, then reset: progress must survive.
  controller.beginDrag(0);
  controller.dragBy(-500, 0, 0);
  controller.endDrag(0);
  assert.deepEqual(sortedSectors(controller), range(0, 5));
  controller.reset();
  tick(controller, 60);
  assert.equal(controller.theta, 0.16);
  assert.deepEqual(sortedSectors(controller), range(0, 5), 'reset does not clear visited sectors');
  assert.equal(controller.circleFired, false);
  assert.equal(calls, 0);

  // Sweeping a full turn from home now visits the remaining sectors and fires once.
  controller.beginDrag(0);
  controller.dragBy(-TAU / THETA_PER_PIXEL, 0, 0);
  controller.endDrag(0);
  assert.equal(controller.visitedSectors.size, SECTOR_COUNT);
  assert.equal(controller.circleFired, true);
  assert.equal(controller.circleProgress, 1);
  assert.equal(calls, 1);

  // Reset again and do another full turn: the callback stays one-shot.
  controller.reset();
  tick(controller, 60);
  assert.equal(controller.circleFired, true, 'fired flag survives reset');
  controller.beginDrag(0);
  controller.dragBy(-TAU / THETA_PER_PIXEL, 0, 0);
  controller.endDrag(0);
  assert.equal(calls, 1, 'onCircle fires once per controller lifetime');
});

test('reset tween path does not count as exploration', () => {
  let calls = 0;
  const { controller } = makeController({
    autoRotate: true,
    onCircle: () => {
      calls += 1;
    },
  });

  // Let idle auto-rotation carry the camera into sector 8 (theta ~4.36).
  for (let i = 0; i < 1200; i += 1) controller.update(0.1);
  assert.equal(sectorForTheta(controller.theta), 8);
  assert.equal(controller.visitedSectors.size, 0, 'auto-rotate added nothing');

  // The user merely grabs the view without turning it: only sector 8 is visited.
  controller.beginDrag();
  controller.dragBy(0, 0);
  controller.endDrag();
  assert.deepEqual(sortedSectors(controller), [8]);

  // Reset sweeps theta from sector 8 down through 7..0, but must not mark them.
  controller.reset();
  tick(controller, 65);
  assert.equal(controller.theta, 0.16);
  assert.equal(controller.visitedSectors.size, 1, 'reset swept through sectors without counting them');
  assert.deepEqual(sortedSectors(controller), [8]);
  assert.equal(calls, 0);
});

// ---------------------------------------------------------------------------
// Shake
// ---------------------------------------------------------------------------

test('shake nudges the camera gently, then decays back to the exact orbit pose', () => {
  const { camera, controller } = makeController();
  const basePos = { x: camera.position.x, y: camera.position.y, z: camera.position.z };
  const baseTheta = controller.theta;
  const basePhi = controller.phi;
  const baseRadius = controller.radius;

  controller.shake(0.5);
  controller.update(1 / 60);
  const firstOffset = Math.hypot(
    camera.position.x - basePos.x,
    camera.position.y - basePos.y,
    camera.position.z - basePos.z,
  );
  assert.ok(firstOffset > 0.005, `shake is visible on the first frame (${firstOffset})`);
  assert.ok(firstOffset < 0.15, `shake starts gently (${firstOffset})`);
  assertLooksAtTarget(camera, 'shake');
  // Orbit state and exploration are untouched by shake.
  assert.equal(controller.theta, baseTheta);
  assert.equal(controller.phi, basePhi);
  assert.equal(controller.radius, baseRadius);
  assert.equal(controller.visitedSectors.size, 0);
  assert.equal(controller.autoRotating, false);

  // Offsets decay; after ~1s the camera is exactly back on the sphere.
  controller.shake(0.5);
  let earlyMax = 0;
  let lateMax = 0;
  for (let frame = 1; frame <= 90; frame += 1) {
    controller.update(1 / 60);
    const offset = Math.hypot(
      camera.position.x - basePos.x,
      camera.position.y - basePos.y,
      camera.position.z - basePos.z,
    );
    if (frame <= 10) earlyMax = Math.max(earlyMax, offset);
    if (frame >= 60) lateMax = Math.max(lateMax, offset);
  }
  assert.ok(earlyMax > 0.02, `early shake is felt (${earlyMax})`);
  assert.ok(lateMax < 0.005, `shake has decayed after 1s (${lateMax})`);
  tick(controller, 60);
  assertCameraMatches(camera, baseTheta, basePhi, baseRadius, 'after shake settles');
  assertLooksAtTarget(camera, 'after shake settles');
});

test('shake ignores reduced motion and invalid amounts and is bounded', () => {
  // Ignored when constructed with reduced motion.
  const reduced = makeController({ reducedMotion: true });
  const basePos = { ...reduced.camera.position };
  reduced.controller.shake(1);
  tick(reduced.controller, 10);
  assertClose(reduced.camera.position.x, basePos.x, 'reduced motion x unchanged', 1e-12);
  assertClose(reduced.camera.position.y, basePos.y, 'reduced motion y unchanged', 1e-12);
  assertClose(reduced.camera.position.z, basePos.z, 'reduced motion z unchanged', 1e-12);

  // Toggling reduced motion on clears an active shake.
  const toggled = makeController();
  const toggledBase = { ...toggled.camera.position };
  toggled.controller.shake(1);
  toggled.controller.update(1 / 60);
  const offset = Math.hypot(
    toggled.camera.position.x - toggledBase.x,
    toggled.camera.position.y - toggledBase.y,
    toggled.camera.position.z - toggledBase.z,
  );
  assert.ok(offset > 0, 'shake active before toggle');
  toggled.controller.setReducedMotion(true);
  toggled.controller.update(1 / 60);
  assertCameraMatches(toggled.camera, toggled.controller.theta, toggled.controller.phi, toggled.controller.radius, 'shake cleared on toggle');

  // Invalid amounts are ignored.
  const invalid = makeController();
  const invalidBase = { ...invalid.camera.position };
  for (const bad of [0, -1, Number.NaN, Infinity, -Infinity]) invalid.controller.shake(bad);
  tick(invalid.controller, 10);
  assertClose(invalid.camera.position.x, invalidBase.x, 'invalid shake x', 1e-12);
  assertClose(invalid.camera.position.y, invalidBase.y, 'invalid shake y', 1e-12);

  // Default amount is 0.5 and accumulation is capped so the camera stays near the orbit.
  const a = makeController();
  const b = makeController();
  a.controller.shake();
  b.controller.shake(0.5);
  a.controller.update(1 / 60);
  b.controller.update(1 / 60);
  assertClose(a.camera.position.x, b.camera.position.x, 'default amount equals 0.5', 1e-12);
  assertClose(a.camera.position.y, b.camera.position.y, 'default amount equals 0.5 (y)', 1e-12);

  const heavy = makeController();
  const heavyBase = { ...heavy.camera.position };
  heavy.controller.shake(10);
  let maxOffset = 0;
  for (let frame = 0; frame < 20; frame += 1) {
    heavy.controller.update(1 / 60);
    maxOffset = Math.max(
      maxOffset,
      Math.hypot(
        heavy.camera.position.x - heavyBase.x,
        heavy.camera.position.y - heavyBase.y,
        heavy.camera.position.z - heavyBase.z,
      ),
    );
  }
  assert.ok(maxOffset < 0.5, `shake stays bounded even when stacked (${maxOffset})`);
  tick(heavy.controller, 120);
  assertCameraMatches(heavy.camera, heavy.controller.theta, heavy.controller.phi, heavy.controller.radius, 'heavy shake settles');
});

test('shake does not postpone idle auto-rotation', () => {
  const { controller } = makeController({ autoRotate: true });
  const thetaBefore = controller.theta;
  controller.shake(0.5);
  controller.update(1 / 60);
  assert.equal(controller.autoRotating, true, 'auto-rotate continues alongside a decorative shake');
  assert.ok(controller.theta > thetaBefore);
  tick(controller, 90);
  assert.equal(controller.autoRotating, true);
});

// ---------------------------------------------------------------------------
// Circle easter egg (12 yaw sectors under user control)
// ---------------------------------------------------------------------------

test('sweeping all 12 sectors triggers onCircle exactly once', () => {
  let calls = 0;
  const { controller } = makeController({
    onCircle: () => {
      calls += 1;
    },
  });

  assert.equal(controller.visitedSectors.size, 0);
  assert.equal(controller.circleProgress, 0);
  assert.equal(controller.circleFired, false);

  controller.beginDrag(0);
  controller.dragBy(-TAU / THETA_PER_PIXEL, 0, 0);
  controller.endDrag(0);
  assert.equal(controller.visitedSectors.size, SECTOR_COUNT);
  assert.equal(controller.circleProgress, 1);
  assert.equal(controller.circleFired, true);
  assert.equal(calls, 1);

  // More dragging never re-fires.
  controller.dragBy(-300, 0);
  controller.dragBy(300, 0);
  assert.equal(calls, 1, 'callback is one-shot');
  assert.equal(controller.visitedSectors.size, SECTOR_COUNT);
});

test('coarse drags mark every crossed sector instead of skipping boundaries', () => {
  // Forward: 500px => +2.6 rad, from 0.16 to 2.76, crosses sectors 0..5.
  const { controller: forward } = makeController();
  forward.dragBy(-500, 0);
  assertClose(forward.theta, 2.76, 'forward sweep theta', 1e-9);
  assert.deepEqual(sortedSectors(forward), range(0, 5), 'forward sweep marks sectors 0..5');

  // Backward: 400px => -2.08 rad, from 0.16 to -1.92 (sector 8), crossing 0, 11, 10, 9, 8.
  const { controller: backward } = makeController();
  backward.dragBy(400, 0);
  assertClose(backward.theta, -1.92, 'backward sweep theta', 1e-9);
  assert.deepEqual(sortedSectors(backward), [0, 8, 9, 10, 11], 'backward sweep marks crossing sectors');
});

test('a partial sweep does not fire until the remaining sectors are visited', () => {
  let calls = 0;
  const { controller } = makeController({
    onCircle: () => {
      calls += 1;
    },
  });

  // Reach theta ~2.76: sectors 0..5.
  controller.dragBy(-500, 0);
  assert.deepEqual(sortedSectors(controller), range(0, 5));
  assert.equal(calls, 0);

  // Continue in the same direction through sectors 6..11; the 12th sector fires.
  let firedAt = -1;
  for (let i = 0; i < 6; i += 1) {
    const before = sortedSectors(controller);
    controller.dragBy(-(Math.PI / 6) / THETA_PER_PIXEL - 1, 0);
    if (firedAt < 0 && controller.circleFired) firedAt = i + 1;
    assert.ok(sortedSectors(controller).length >= before.length);
  }
  assert.equal(controller.visitedSectors.size, SECTOR_COUNT);
  assert.equal(calls, 1);
  assert.ok(firedAt > 0 && firedAt <= 6, `fired on sector sweep ${firedAt}`);
});

test('a throwing onCircle callback is contained and does not break the controller', () => {
  const originalError = console.error;
  const logged = [];
  console.error = (...args) => {
    logged.push(args);
  };
  try {
    const { controller } = makeController({
      onCircle: () => {
        throw new Error('callback exploded');
      },
    });
    assert.doesNotThrow(() => controller.dragBy(-TAU / THETA_PER_PIXEL, 0));
    assert.equal(controller.circleFired, true);
    assert.equal(controller.visitedSectors.size, SECTOR_COUNT);
    assert.equal(logged.length, 1);
    assert.doesNotThrow(() => controller.dragBy(-200, 0));
    assert.doesNotThrow(() => controller.update(1 / 60));
    assert.equal(logged.length, 1, 'callback is not invoked again');
  } finally {
    console.error = originalError;
  }
});

// ---------------------------------------------------------------------------
// Resize
// ---------------------------------------------------------------------------

test('resize refits the base distance while preserving zoom factor and angles', () => {
  const { camera, controller } = makeController();
  const landscapeBase = controller.baseDistance;

  controller.zoomBy(1.25);
  tick(controller, 90);
  assertClose(controller.radius, landscapeBase * 1.25, 'zoomed before resize', 1e-12);
  controller.beginDrag(0);
  controller.dragBy(-200, 40, 0);
  controller.endDrag(0);
  const theta = controller.theta;
  const phi = controller.phi;
  const zoomedRadius = controller.radius;
  assertClose(controller.theta, 0.16 + 200 * THETA_PER_PIXEL, 'theta before resize', 1e-9);
  assertClose(controller.phi, 1.46 - 40 * PHI_PER_PIXEL, 'phi before resize', 1e-9);

  controller.resize(390, 844);
  const portraitBase = expectedBase(390 / 844);
  assertClose(controller.baseDistance, portraitBase, 'base refitted for portrait', 1e-9);
  assertClose(controller.aspect, 390 / 844, 'aspect updated', 1e-12);
  assert.equal(controller.width, 390);
  assert.equal(controller.height, 844);
  assert.equal(controller.zoomFactor, 1.25, 'zoom factor preserved');
  assertClose(controller.targetRadius, portraitBase * 1.25, 'new target = zoom x new base', 1e-9);
  assertClose(controller.theta, theta, 'theta preserved', 1e-12);
  assertClose(controller.phi, phi, 'phi preserved', 1e-12);
  assert.equal(camera.aspect, 16 / 9, 'resize never fights the scene for camera.aspect');
  // The current radius eases to the new target instead of teleporting.
  assert.equal(controller.radius, zoomedRadius, 'radius did not jump on resize');
  assertFiniteCamera(camera, 'right after resize');

  tick(controller, 90);
  assert.equal(controller.radius, controller.targetRadius, 'radius settled on the new framed distance');
  assertClose(controller.radius, portraitBase * 1.25, 'portrait framed at 1.25x zoom', 1e-9);
  assertCameraMatches(camera, theta, phi, controller.radius, 'after resize settles');
  assertLooksAtTarget(camera, 'after resize settles');
  assert.equal(controller.theta, theta, 'theta unchanged after settling');

  // Back to landscape: the target follows the base again.
  controller.resize(1280, 720);
  assertClose(controller.baseDistance, landscapeBase, 'base back to landscape', 1e-9);
  assertClose(controller.targetRadius, landscapeBase * 1.25, 'target back to landscape base x zoom', 1e-9);
  assert.equal(controller.zoomFactor, 1.25);
  assert.ok(controller.radius <= landscapeBase * ZOOM_MAX + 1e-9, 'radius clamped into the new zoom range');
  tick(controller, 90);
  assertClose(controller.radius, landscapeBase * 1.25, 'back to zoomed landscape framing', 1e-9);
  assertCameraMatches(camera, theta, phi, controller.radius, 'back to landscape');
});

test('resize clamps the radius into the new zoom range', () => {
  const { controller } = makeController();
  // Portrait + max zoom out: radius ~28.4 world units.
  controller.resize(390, 844);
  const portraitBase = controller.baseDistance;
  controller.zoomBy(10); // clamp to 1.4
  tick(controller, 120);
  assertClose(controller.radius, portraitBase * ZOOM_MAX, 'portrait max zoom', 1e-9);

  // Resizing back to landscape forces the radius down to the new maximum at once.
  controller.resize(1280, 720);
  const landscapeBase = controller.baseDistance;
  const newMax = landscapeBase * ZOOM_MAX;
  assert.equal(controller.zoomFactor, ZOOM_MAX);
  assert.ok(controller.radius <= newMax + 1e-9, 'radius clamped to the new maximum');
  assertClose(controller.radius, newMax, 'radius clamped exactly to the new max', 1e-9);
  assertClose(controller.targetRadius, newMax, 'target clamped to the new max', 1e-9);
  tick(controller, 60);
  assertClose(controller.radius, newMax, 'stays at the clamped maximum', 1e-9);
  assertCameraMatches(controller.camera, controller.theta, controller.phi, controller.radius, 'max clamp');

  // Min zoom in landscape (6.97) is below portrait's minimum (11.77): clamped up.
  const { controller: minZoom } = makeController();
  minZoom.zoomBy(0.1); // clamp to 0.58
  tick(minZoom, 120);
  assertClose(minZoom.radius, minZoom.baseDistance * ZOOM_MIN, 'landscape min zoom', 1e-9);
  minZoom.resize(390, 844);
  const newMin = minZoom.baseDistance * ZOOM_MIN;
  assert.ok(minZoom.radius >= newMin - 1e-9, 'radius clamped up to the new minimum');
  assertClose(minZoom.radius, newMin, 'radius clamped exactly to the new min', 1e-9);
  assertClose(minZoom.targetRadius, newMin, 'target clamped to the new min', 1e-9);
});

test('resize ignores invalid dimensions and never produces non-finite state', () => {
  const { camera, controller } = makeController();
  const base = controller.baseDistance;
  const aspect = controller.aspect;

  controller.resize(0, 0);
  assert.equal(controller.width, 1280);
  assert.equal(controller.height, 720);
  assert.equal(controller.aspect, aspect);
  assertClose(controller.baseDistance, base, 'zero resize keeps framing', 1e-12);

  controller.resize(Number.NaN, 600);
  assert.equal(controller.width, 1280);
  assert.equal(controller.height, 600);
  assertClose(controller.aspect, 1280 / 600, 'valid height applied', 1e-12);
  assertFiniteCamera(camera, 'partial invalid resize');

  controller.resize(-10, -20);
  assert.equal(controller.width, 1280);
  assert.equal(controller.height, 600);
  assertFiniteCamera(camera, 'negative resize');

  controller.resize(1, 100000); // clamped aspect limits keep the distance huge but finite
  assert.ok(Number.isFinite(controller.baseDistance) && controller.baseDistance > 0);
  assertFiniteCamera(camera, 'extreme aspect resize');
  tick(controller, 10);
  assertFiniteCamera(camera, 'extreme aspect after update');
});

test('resize during a reset still lands framed at the new base distance', () => {
  const { camera, controller } = makeController();
  controller.beginDrag(0);
  controller.dragBy(-600, 60, 0);
  controller.endDrag(0);

  controller.reset();
  tick(controller, 10);
  const thetaMid = controller.theta;
  assert.ok(thetaMid > 0.16 && thetaMid < 3.28, 'reset mid-flight');

  controller.resize(390, 844);
  const portraitBase = controller.baseDistance;
  tick(controller, 70); // finish the 0.9s tween (0.167s + 1.167s > 0.9s)
  assert.equal(controller.theta, 0.16);
  assert.equal(controller.phi, 1.46);
  assert.equal(controller.radius, portraitBase, 'reset lands at the new base distance');
  assert.equal(controller.targetRadius, portraitBase);
  assert.equal(controller.zoomFactor, 1);
  assertCameraMatches(camera, 0.16, 1.46, portraitBase, 'reset + resize');
  assertLooksAtTarget(camera, 'reset + resize');
});

test('resize does not disturb idle timing or auto-rotation', () => {
  const { controller } = makeController({ autoRotate: true });
  controller.beginDrag();
  controller.dragBy(0, 0);
  controller.endDrag();
  tick(controller, 60);
  const idleBefore = controller.idleTime;
  const thetaBefore = controller.theta;

  controller.resize(390, 844);
  assert.equal(controller.idleTime, idleBefore, 'resize does not count as interaction');
  assert.equal(controller.theta, thetaBefore, 'resize does not change angles');

  tick(controller, 100); // total idle passes 2.5s with margin
  assert.equal(controller.autoRotating, true, 'auto-rotation still resumes on schedule');
  assert.ok(controller.theta > thetaBefore);
});

// ---------------------------------------------------------------------------
// update() resilience & timing
// ---------------------------------------------------------------------------

test('update tolerates missing, zero, negative and non-finite dt/now', () => {
  const { camera, controller } = makeController({ autoRotate: false });
  assert.doesNotThrow(() => controller.update());
  assertFiniteCamera(camera, 'update()');
  for (const args of [
    [Number.NaN, Number.NaN],
    [-5, Number.NaN],
    [Infinity, Infinity],
    [0, undefined],
    [1 / 60, 'later'],
  ]) {
    assert.doesNotThrow(() => controller.update(...args));
    assertFiniteCamera(camera, `update(${args.join(',')})`);
  }
  assert.ok(Number.isFinite(controller.theta));
  assert.ok(Number.isFinite(controller.phi));
  assert.ok(Number.isFinite(controller.radius));
});

test('dt is clamped to 0.1s so a background tab cannot teleport the view', () => {
  const { controller } = makeController({ autoRotate: true });
  controller.update(10);
  assertClose(
    controller.theta,
    0.16 + AUTO_ROTATE_SPEED * 0.1,
    'only 0.1s of motion applied for a 10s dt',
    1e-12,
  );
  const theta = controller.theta;
  controller.update(0);
  assert.equal(controller.theta, theta, 'dt 0 is a no-op');
  controller.update(-3);
  assert.equal(controller.theta, theta, 'negative dt is a no-op');
  controller.update(Number.NaN);
  assertClose(
    controller.theta,
    theta + AUTO_ROTATE_SPEED * (1 / 60),
    'non-finite dt falls back to one 60fps frame',
    1e-12,
  );
});

test('auto-rotate never fights an in-flight flick', () => {
  const { controller } = makeController({ autoRotate: true });
  controller.beginDrag(0);
  controller.dragBy(-40, 0, 0.02);
  controller.dragBy(-40, 0, 0.04);
  controller.endDrag(0.04);
  // Let idle pass 2.5s while a long coast is still finishing: auto waits for
  // the coast to become negligible, then takes over.
  for (let i = 0; i < 200; i += 1) {
    controller.update(1 / 60);
    if (Math.abs(controller.thetaVel) > 0.02) {
      assert.equal(controller.autoRotating, false, 'auto-rotate blocked while inertia is significant');
    }
  }
  assert.equal(controller.thetaVel, 0);
  assert.equal(controller.autoRotating, true, 'auto-rotate takes over once the flick settles');
});

// ---------------------------------------------------------------------------
// Real THREE.PerspectiveCamera integration
// ---------------------------------------------------------------------------

test('drives a real THREE.PerspectiveCamera and looks at the target', () => {
  const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 80);
  camera.position.set(0, 3.65, 11.8); // the scene's placeholder pose
  const controller = new ViewController(camera, { width: 1280, height: 720, autoRotate: false });

  camera.updateMatrixWorld();
  assertCameraMatches(camera, 0.16, 1.46, controller.baseDistance, 'three initial');
  assert.ok(Number.isFinite(camera.fov) && camera.fov === 34);

  // Camera forward direction points exactly at the framing target.
  const direction = camera.getWorldDirection(new THREE.Vector3());
  const toTarget = new THREE.Vector3(TARGET.x, TARGET.y, TARGET.z)
    .sub(camera.position)
    .normalize();
  assertClose(direction.x, toTarget.x, 'look direction x', 1e-9);
  assertClose(direction.y, toTarget.y, 'look direction y', 1e-9);
  assertClose(direction.z, toTarget.z, 'look direction z', 1e-9);

  // Full 360-degree orbit returns to the identical pose.
  const start = camera.position.clone();
  controller.beginDrag(0);
  controller.dragBy(-TAU / THETA_PER_PIXEL, 0, 0);
  controller.endDrag(0);
  camera.updateMatrixWorld();
  assert.ok(camera.position.distanceTo(start) < 1e-9, 'full turn returns to the start pose');

  // Unrestricted yaw keeps the camera on the orbit sphere at all times.
  controller.dragBy(-10000, 0);
  camera.updateMatrixWorld();
  const radius = camera.position.distanceTo(new THREE.Vector3(TARGET.x, TARGET.y, TARGET.z));
  assertClose(radius, controller.radius, 'camera stays on the orbit sphere', 1e-9);
});

test('explicit fovDeg updates a real camera projection matrix', () => {
  const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 80);
  const controller = new ViewController(camera, { width: 1280, height: 720, fovDeg: 40, autoRotate: false });
  assert.equal(camera.fov, 40);
  assert.equal(controller.fovDeg, 40);
  // Perspective projection m[5] = 1 / tan(fov / 2).
  const expected = 1 / Math.tan((40 * Math.PI) / 360);
  assertClose(camera.projectionMatrix.elements[5], expected, 'projection refreshed for fov 40', 1e-6);
  assertClose(controller.baseDistance, expectedBase(16 / 9, 40), 'framing uses 40deg', 1e-12);
});
