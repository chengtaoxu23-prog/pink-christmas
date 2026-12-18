/**
 * Gesture stress harness for the pink Christmas gift.
 *
 * Run from pink-christmas/:
 *   node tests/gesture-sim/run.mjs              # all scenarios
 *   node tests/gesture-sim/run.mjs open,pinch   # selected scenarios
 *
 * Requirements: local preview server at http://127.0.0.1:4173 (scripts/serve.mjs)
 * and the built docs/ bundle. The harness never writes to the app source; the
 * only writes are /tmp/gesture-sim/** evidence + a report summary printed to
 * stdout. See REPORT.md for the latest pass/fail summary and findings.
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  launchBrowser,
  openSession,
  readState,
  readSceneMap,
  feedSynthetic,
  traceFrames,
  screenshot,
  diagnosticIssues,
  SHOT_DIR,
} from './sim.mjs';
import { POSE, makeFeeder, screenToImageTarget, imageToScreen } from './hand.mjs';

const TZ = new Date().toISOString();
fs.mkdirSync(path.join(SHOT_DIR, 'traces'), { recursive: true });

function recorder() {
  const checks = [];
  const findings = [];
  const notes = {};
  return {
    check(name, pass, detail = '') {
      checks.push({ name, pass: Boolean(pass), detail });
    },
    finding(title, detail) {
      findings.push({ title, detail });
    },
    note(key, value) {
      notes[key] = value;
    },
    result(traces = {}) {
      return { checks, findings, notes, traces };
    },
  };
}

const approx = (a, b, eps = 1e-6) => Math.abs(a - b) <= eps;
const fmt = (n, d = 3) => (Number.isFinite(n) ? Number(n).toFixed(d) : String(n));

async function withDiagnostics(rec, session, extra = '') {
  const issues = diagnosticIssues(session.diag);
  rec.check('no JS errors / console errors / failed requests', issues.length === 0, issues.join(' | ') || extra);
  return issues;
}

function traceSummary(traced, fields = ['index', 'now', 'pose', 'chip', 'dwell', 'theta', 'phi', 'zoom', 'dragging', 'hover', 'modal', 'events']) {
  return traced.map((row) => {
    const out = {};
    for (const f of fields) out[f] = row[f];
    return out;
  });
}

/* -------------------------------------------------------------------------- */
/* 1. Open palm: direction, drag lifecycle, inertia, 360 orbit                */
/* -------------------------------------------------------------------------- */

async function scenarioOpenDrag(browser) {
  const rec = recorder();
  const session = await openSession(browser, { name: 'open-drag' });
  const { page } = session;
  const traces = {};
  try {
    const feed = makeFeeder({ start: 10_000 });
    const start = await readState(page);
    rec.note('initial', { theta: start.view.theta, phi: start.view.phi, dragging: start.view.dragging });

    // Hold open palm to pass the 75 ms pose debounce.
    await feedSynthetic(page, feed.sequence(POSE.open, 5, { wrist: [0.38, 0.66] }));
    const settled = await readState(page);
    rec.check('open palm settles into open pose', settled.gesture.pose === 'open', settled.gesture);
    rec.check('open palm chip is ✋ 正在转动', settled.gesture.chip === '✋ 正在转动', settled.gesture.chip);
    rec.check('open palm hides the star cursor', settled.cursor.hidden === true);
    rec.check('open palm holds a drag', settled.view.dragging === true);

    // Raw landmark x increases -> hand appears moving left on the mirrored
    // screen; the tree follows the hand, so theta increases.
    const theta0 = settled.view.theta;
    const phi0 = settled.view.phi;
    const rightTrace = await traceFrames(page, feed.sequence(POSE.open, 12, (i) => ({ wrist: [0.38 + i * 0.018, 0.66] })));
    traces.right = traceSummary(rightTrace);
    const afterRight = rightTrace.at(-1);
    rec.check(
      'hand moving right in raw frame increases theta (mirrored screen-left -> theta+)',
      afterRight.theta - theta0 > 0.35,
      { theta0: fmt(theta0), thetaAfter: fmt(afterRight.theta), delta: fmt(afterRight.theta - theta0) },
    );
    rec.check('horizontal open drag does not tilt phi', Math.abs(afterRight.phi - phi0) < 0.03, { dPhi: fmt(afterRight.phi - phi0) });

    const upTrace = await traceFrames(page, feed.sequence(POSE.open, 8, (i) => ({ wrist: [0.38 + 11 * 0.018, 0.66 - i * 0.01] })));
    traces.up = traceSummary(upTrace);
    const afterUp = upTrace.at(-1);
    rec.check('hand moving up increases phi (camera lowers)', afterUp.phi - afterRight.phi > 0.05, { dPhi: fmt(afterUp.phi - afterRight.phi) });
    rec.check('vertical open drag does not yaw theta', Math.abs(afterUp.theta - afterRight.theta) < 0.03, { dTheta: fmt(afterUp.theta - afterRight.theta) });

    const downTrace = await traceFrames(page, feed.sequence(POSE.open, 10, (i) => ({ wrist: [0.38 + 11 * 0.018, 0.59 + i * 0.012] })));
    const afterDown = downTrace.at(-1);
    rec.check('hand moving down decreases phi (camera rises)', afterDown.phi - afterUp.phi < -0.05, { dPhi: fmt(afterDown.phi - afterUp.phi) });
    await feedSynthetic(page, feed.sequence(POSE.open, 30, (i) => ({ wrist: [0.38 + 11 * 0.018, 0.70 + i * 0.02] })));
    const clamped = await readState(page);
    rec.check('phi clamps at PHI_MIN=1.24 and stays finite', clamped.view.phi >= 1.24 - 1e-9 && clamped.view.phi <= 1.62 + 1e-9 && approx(clamped.view.phi, 1.24, 1e-3), { phi: clamped.view.phi });

    // Sweep left in raw x -> theta decreases.
    const thetaBeforeLeft = clamped.view.theta;
    const leftTrace = await traceFrames(page, feed.sequence(POSE.open, 10, (i) => ({ wrist: [0.38 + 11 * 0.018 - i * 0.02, 0.7 + 29 * 0.02] })));
    const afterLeft = leftTrace.at(-1);
    rec.check('hand moving left in raw frame decreases theta', afterLeft.theta - thetaBeforeLeft < -0.15, { dTheta: fmt(afterLeft.theta - thetaBeforeLeft) });
    rec.check('theta is not clamped to a small range', Math.abs(afterLeft.theta) > 0.2);

    // Release: hand disappears -> none debounce -> drag ends.
    const noneTrace = await traceFrames(page, feed.sequence(null, 10, { label: 'None' }));
    traces.release = traceSummary(noneTrace);
    const released = await readState(page);
    rec.check('no hand -> pose none + idle chip + drag released', released.gesture.pose === 'none' && released.gesture.chip === '把手举到画面里' && released.view.dragging === false && released.cursor.hidden === true, { gesture: released.gesture, dragging: released.view.dragging });
    const thetaAfterRelease = released.view.theta;
    await feedSynthetic(page, feed.sequence(null, 10, { label: 'None' }));
    const afterMoreNone = await readState(page);
    rec.check('no drag while pose has left (none frames do not move the view)', approx(afterMoreNone.view.theta, thetaAfterRelease, 1e-9), { delta: afterMoreNone.view.theta - thetaAfterRelease });
    // Fast-fed frames keep drag samples within the 140 ms inertia window, so
    // the release may coast; wait for the view to settle before asserting idle.
    await page.waitForFunction(
      () => {
        const v = window.__giftTest.view;
        return v.dragging === false && v.thetaVel === 0 && v.phiVel === 0;
      },
      null,
      { timeout: 5000 },
    ).catch(() => {});
    await page.waitForTimeout(250);
    const idle = await readState(page);
    rec.check('view is idle after release (no residual velocity)', idle.view.dragging === false && idle.view.thetaVel === 0 && idle.view.phiVel === 0, { dragging: idle.view.dragging, thetaVel: idle.view.thetaVel, phiVel: idle.view.phiVel });

    // Flick + fast release: move with real wall-clock spacing, then deliver the
    // neutral frames immediately so endDrag lands inside the 140 ms inertia window.
    await feedSynthetic(page, feed.sequence(POSE.open, 5, { wrist: [0.4, 0.66] }));
    const flickFrames = feed.sequence(POSE.open, 8, (i) => ({ wrist: [0.4 + i * 0.018, 0.66] }));
    for (const frame of flickFrames) {
      await page.waitForTimeout(20);
      await page.evaluate((f) => window.__giftTest.feedGesture(f), frame);
    }
    const beforeFlickRelease = await readState(page);
    await feedSynthetic(page, feed.sequence(null, 8, { label: 'None' }));
    const rightAfterRelease = await readState(page);
    await page.waitForTimeout(160);
    const coasting = await readState(page);
    // Inertia decays at 5.2 /s; the ~4.7 rad/s cap falls below INERTIA_STOP
    // (0.003) after ~1.45 s, so give it 1.7 s to reach a full stop.
    await page.waitForTimeout(1700);
    const settledAfterFlick = await readState(page);
    traces.inertia = traceSummary([
      { index: 0, now: 0, ...beforeFlickRelease, pose: beforeFlickRelease.gesture.pose, chip: beforeFlickRelease.gesture.chip, cursorHidden: beforeFlickRelease.cursor.hidden, dwell: '0', hover: beforeFlickRelease.scene.hoverId },
      { index: 1, now: 0, ...coasting, pose: coasting.gesture.pose, chip: coasting.gesture.chip, cursorHidden: coasting.cursor.hidden, dwell: '0', hover: coasting.scene.hoverId },
      { index: 2, now: 0, ...settledAfterFlick, pose: settledAfterFlick.gesture.pose, chip: settledAfterFlick.gesture.chip, cursorHidden: settledAfterFlick.cursor.hidden, dwell: '0', hover: settledAfterFlick.scene.hoverId },
    ]);
    const coastDelta = coasting.view.theta - beforeFlickRelease.view.theta;
    const settledDelta = settledAfterFlick.view.theta - coasting.view.theta;
    rec.note('inertia', {
      before: beforeFlickRelease.view.theta,
      afterRelease: rightAfterRelease.view.theta,
      after160ms: coasting.view.theta,
      after1260ms: settledAfterFlick.view.theta,
      thetaVelAfter: settledAfterFlick.view.thetaVel,
      dragging: settledAfterFlick.view.dragging,
      coastDelta,
      settledDelta,
    });
    rec.check('flick release engages inertia (theta keeps coasting after endDrag)', coastDelta > 0.02, { coastDelta: fmt(coastDelta), before: fmt(beforeFlickRelease.view.theta), after160: fmt(coasting.view.theta) });
    rec.check('inertia settles to rest (vel 0, not dragging, coast bounds the drift)', settledAfterFlick.view.dragging === false && settledAfterFlick.view.thetaVel === 0 && Math.abs(settledDelta) < 0.5, { vel: settledAfterFlick.view.thetaVel, dragging: settledAfterFlick.view.dragging, coastDelta: fmt(coasting.view.theta - rightAfterRelease.view.theta), settledDelta: fmt(settledDelta) });
    await page.waitForTimeout(320);
    const stable = await readState(page);
    rec.check('theta stable for 300+ ms after inertia settle', approx(stable.view.theta, settledAfterFlick.view.theta, 1e-9), { delta: stable.view.theta - settledAfterFlick.view.theta });

    // Partial then full orbit via hand drag.
    await page.evaluate(() => {
      window.__giftTest.view.resetCircleExploration();
      window.__giftTest.view.reset({ immediate: true });
      window.__giftTest.view.setAutoRotate(false);
    });
    await page.waitForTimeout(200);
    await feedSynthetic(page, feed.sequence(POSE.open, 5, { wrist: [0.9, 0.66] }));
    const orbitStart = await readState(page);
    const partial = await traceFrames(page, feed.sequence(POSE.open, 10, (i) => ({ wrist: [0.9 - i * 0.04, 0.66] })));
    const partialState = await readState(page);
    traces.orbitPartial = traceSummary(partial);
    rec.check('partial orbit (about -1.5 rad) does not fire the 360 egg', partialState.view.circleFired === false && partialState.director.found.circle !== true, { theta: partialState.view.theta, progress: partialState.view.circleProgress, fired: partialState.view.circleFired });
    rec.check('partial orbit advances circle progress but not to 1', partialState.view.circleProgress > 0.2 && partialState.view.circleProgress < 1, { progress: partialState.view.circleProgress });

    const rest = await traceFrames(page, feed.sequence(POSE.open, 40, (i) => ({ wrist: [0.5 - i * 0.02875, 0.66] })));
    traces.orbitFull = traceSummary(rest, ['index', 'now', 'theta', 'dragging', 'events']);
    const fullState = await readState(page);
    rec.check('full orbit via hand drag fires the circle egg exactly once', fullState.view.circleFired === true && fullState.director.found.circle === true && fullState.events.filter((e) => e.id === 'circle').length === 1, { theta: fullState.view.theta, progress: fullState.view.circleProgress, fired: fullState.view.circleFired, events: fullState.events });
    rec.check('full orbit theta swept past a full turn', orbitStart.view.theta - fullState.view.theta > 5.5, { from: orbitStart.view.theta, to: fullState.view.theta });
    await feedSynthetic(page, feed.sequence(POSE.open, 12, (i) => ({ wrist: [-0.65 - i * 0.01, 0.66] })));
    const moreOrbit = await readState(page);
    rec.check('circle egg is not re-fired by continued dragging', moreOrbit.events.filter((e) => e.id === 'circle').length === 1);
    await screenshot(page, 'open-after-orbit');

    await withDiagnostics(rec, session);
  } finally {
    await session.close();
  }
  return rec.result(traces);
}

/* -------------------------------------------------------------------------- */
/* 2. Pinch zoom: direction, clamps, no rotation                              */
/* -------------------------------------------------------------------------- */

async function scenarioPinch(browser) {
  const rec = recorder();
  const session = await openSession(browser, { name: 'pinch' });
  const { page } = session;
  const traces = {};
  try {
    const feed = makeFeeder({ start: 20_000 });
    const start = await readState(page);
    const theta0 = start.view.theta;
    const phi0 = start.view.phi;
    await feedSynthetic(page, feed.sequence(POSE.pinch, 5, { wrist: [0.5, 0.72] }));
    const settled = await readState(page);
    rec.check('pinch derived from landmarks enters pinch pose', settled.gesture.pose === 'pinch', settled.gesture);
    rec.check('pinch chip is 🤏 抬高拉近 · 放低推远', settled.gesture.chip === '🤏 抬高拉近 · 放低推远', settled.gesture.chip);
    rec.check('pinch hides star cursor and holds no drag', settled.cursor.hidden === true && settled.view.dragging === false);

    // Raise the hand: wrist/palm y decreases -> zoom in (factor < 1).
    await feedSynthetic(page, feed.sequence(POSE.pinch, 14, (i) => ({ wrist: [0.5, 0.72 - i * 0.012] })));
    await page.waitForTimeout(700);
    const raised = await readState(page);
    rec.check('raising a pinched hand decreases zoomFactor/radius', raised.view.zoom < 0.78 && raised.view.zoom > 0.5 && raised.view.radius < raised.view.baseDistance * 0.9, { zoom: raised.view.zoom, radius: raised.view.radius, base: raised.view.baseDistance });
    rec.check('raised radius matches zoomFactor * baseDistance', approx(raised.view.radius, raised.view.zoom * raised.view.baseDistance, 0.6), { radius: raised.view.radius, expected: raised.view.zoom * raised.view.baseDistance });
    rec.check('pinch does not rotate theta/phi (raise)', approx(raised.view.theta, theta0, 1e-9) && approx(raised.view.phi, phi0, 1e-9), { dTheta: raised.view.theta - theta0, dPhi: raised.view.phi - phi0 });
    rec.check('pinch never starts a drag', raised.view.dragging === false);
    traces.raise = { theta: raised.view.theta, phi: raised.view.phi, zoom: raised.view.zoom, radius: raised.view.radius };

    // Lower the hand: y increases -> zoom out, clamped at ZOOM_MAX 1.4.
    await feedSynthetic(page, feed.sequence(POSE.pinch, 20, (i) => ({ wrist: [0.5, 0.564 + i * 0.02] })));
    await page.waitForTimeout(900);
    const lowered = await readState(page);
    rec.check('lowering a pinched hand increases zoom and clamps at ZOOM_MAX=1.4', approx(lowered.view.zoom, 1.4, 1e-6) && approx(lowered.view.radius, lowered.view.baseDistance * 1.4, 0.8), { zoom: lowered.view.zoom, radius: lowered.view.radius, expected: lowered.view.baseDistance * 1.4 });
    rec.check('pinch does not rotate theta/phi (lower)', approx(lowered.view.theta, theta0, 1e-9) && approx(lowered.view.phi, phi0, 1e-9));
    traces.lower = { theta: lowered.view.theta, phi: lowered.view.phi, zoom: lowered.view.zoom, radius: lowered.view.radius };

    // Raise far again -> clamp at ZOOM_MIN 0.58.
    await feedSynthetic(page, feed.sequence(POSE.pinch, 30, (i) => ({ wrist: [0.5, 0.964 - i * 0.014] })));
    await page.waitForTimeout(900);
    const minClamped = await readState(page);
    rec.check('zooming in clamps at ZOOM_MIN=0.58', approx(minClamped.view.zoom, 0.58, 1e-6) && approx(minClamped.view.radius, minClamped.view.baseDistance * 0.58, 0.8), { zoom: minClamped.view.zoom, radius: minClamped.view.radius, expected: minClamped.view.baseDistance * 0.58 });
    rec.check('pinch clamp leaves theta/phi untouched', approx(minClamped.view.theta, theta0, 1e-9) && approx(minClamped.view.phi, phi0, 1e-9));
    rec.check('pinch leaves no drag/cursor and keeps pinch chip', minClamped.view.dragging === false && minClamped.cursor.hidden === true && minClamped.gesture.pose === 'pinch' && minClamped.gesture.chip === '🤏 抬高拉近 · 放低推远', { dragging: minClamped.view.dragging, cursorHidden: minClamped.cursor.hidden, gesture: minClamped.gesture });
    await screenshot(page, 'pinch-min-clamp');
    traces.minClamp = { zoom: minClamped.view.zoom, radius: minClamped.view.radius };

    await withDiagnostics(rec, session);
  } finally {
    await session.close();
  }
  return rec.result(traces);
}

/* -------------------------------------------------------------------------- */
/* 3. Pointing: hidden objects, dwell, cancel, modal, star activation         */
/* -------------------------------------------------------------------------- */

async function scenarioPointingStar(browser) {
  const rec = recorder();
  const session = await openSession(browser, { name: 'pointing-star' });
  const { page } = session;
  const traces = {};
  try {
    const map = await readSceneMap(page);
    const hidden = map.items.find((i) => i.metaVisible && i.point && i.point.visible === false && i.pickAtCenter === null);
    const star = map.items.find((i) => i.id === 'star');
    rec.check('scene has a visible star and at least one back-side hidden hero', Boolean(hidden) && Boolean(star?.point?.visible), { hidden: hidden?.id, star: star?.point });
    rec.note('sceneMap', { hidden: hidden?.id, panel: map.panel, viewport: map.viewport });

    // --- Hidden / back-side object must not activate or hover.
    const feedHidden = makeFeeder({ start: 30_000 });
    const hiddenTarget = screenToImageTarget(hidden.point, map.viewport);
    await feedSynthetic(page, feedHidden.sequence(POSE.pointing, 40, { indexTipTarget: hiddenTarget }));
    const hiddenState = await readState(page);
    traces.hidden = {
      target: hidden.id,
      screenPoint: hidden.point,
      pickAtCenter: hidden.pickAtCenter,
      hover: hiddenState.scene.hoverId,
      dwell: hiddenState.cursor.dwell,
      pose: hiddenState.gesture.pose,
      cursorHidden: hiddenState.cursor.hidden,
      modal: hiddenState.modal.open,
      events: hiddenState.events,
    };
    rec.check('pointing pose + cursor are active over the back-side target', hiddenState.gesture.pose === 'point' && hiddenState.cursor.hidden === false, hiddenState.gesture);
    rec.check('back-side hidden object is not picked or hovered', hidden.pickAtCenter !== hidden.id && hiddenState.scene.hoverId === null, { pickAtCenter: hidden.pickAtCenter, hover: hiddenState.scene.hoverId });
    rec.check('back-side hidden object never progresses dwell or activates', hiddenState.cursor.dwell === '0.000' && hiddenState.events.length === 0 && hiddenState.modal.open === false && approx(hiddenState.director.foundCount, 0, 0), { dwell: hiddenState.cursor.dwell, events: hiddenState.events, modal: hiddenState.modal });
    rec.check('chip while aiming at nothing is ☝ 用指尖对准挂饰', hiddenState.gesture.chip === '☝ 用指尖对准挂饰', hiddenState.gesture.chip);

    // Release to neutral so the star sequence starts from a clean pose.
    await feedSynthetic(page, feedHidden.sequence(null, 8, { label: 'None' }));
    const neutral = await readState(page);
    rec.check('hand lost hides cursor and clears hover', neutral.cursor.hidden === true && neutral.scene.hoverId === null && neutral.gesture.pose === 'none');

    // --- Cancel dwell by moving away from a visible ball.
    const ball = map.items.find((i) => i.id === 'ball-0');
    const ballTarget = screenToImageTarget(ball.point, map.viewport);
    const cancelFeed = makeFeeder({ start: 31_000 });
    const ballTrace = await traceFrames(page, cancelFeed.sequence(POSE.pointing, 20, { indexTipTarget: ballTarget }));
    traces.ballPartial = traceSummary(ballTrace, ['index', 'now', 'pose', 'chip', 'dwell', 'hover', 'cursor', 'events', 'modal']);
    const ballPartialState = await readState(page);
    const progressBefore = parseFloat(ballPartialState.cursor.dwell);
    rec.check('dwell ring progresses on visible ball-0 below activation threshold', progressBefore > 0.35 && progressBefore < 0.8 && ballPartialState.scene.hoverId === 'ball-0' && ballPartialState.events.length === 0, { dwell: progressBefore, hover: ballPartialState.scene.hoverId, events: ballPartialState.events });
    const emptyTarget = screenToImageTarget({ x: 90, y: 430 }, map.viewport);
    const awayTrace = await traceFrames(page, cancelFeed.sequence(POSE.pointing, 12, { indexTipTarget: emptyTarget }));
    traces.ballCancel = traceSummary(awayTrace, ['index', 'now', 'pose', 'chip', 'dwell', 'hover', 'cursor', 'events', 'modal']);
    const awayState = await readState(page);
    rec.check('moving the fingertip off the ball cancels dwell and clears hover', awayState.cursor.dwell === '0.000' && awayState.scene.hoverId === null && awayState.events.length === 0 && awayState.modal.open === false, { dwell: awayState.cursor.dwell, hover: awayState.scene.hoverId, events: awayState.events });
    rec.check('cursor stays visible while pointing at empty sky', awayState.cursor.hidden === false && awayState.gesture.pose === 'point', awayState.gesture);

    // --- Star: dwell ring climbs, activates once, opens the wish dialog.
    await feedSynthetic(page, cancelFeed.sequence(null, 8, { label: 'None' }));
    const starFeed = makeFeeder({ start: 32_000 });
    const starTarget = screenToImageTarget(star.point, map.viewport);
    const starTrace = await traceFrames(page, starFeed.sequence(POSE.pointing, 60, { indexTipTarget: starTarget }), { stopWhen: (st) => st.modal.open });
    traces.star = traceSummary(starTrace, ['index', 'now', 'pose', 'chip', 'dwell', 'hover', 'cursor', 'modal', 'events', 'theta']);
    const pointRows = starTrace.filter((r) => r.pose === 'point' && !r.cursorHidden);
    const firstCursor = pointRows[0];
    const preModalRows = pointRows.filter((r) => r.modal === false);
    const dwellValues = preModalRows.map((r) => parseFloat(r.dwell)).filter((v) => Number.isFinite(v));
    const activationRow = starTrace.find((r) => r.events.some((e) => e.startsWith('star')));
    const opened = await readState(page);
    rec.check('pointing pose shows the star cursor and chip ☝ 停一下 · 许愿星', firstCursor && firstCursor.chip === '☝ 停一下 · 许愿星' && !firstCursor.cursorHidden, firstCursor ? { chip: firstCursor.chip, cursor: firstCursor.cursor } : 'no cursor frame');
    if (firstCursor) {
      const cursorScreen = { x: parseFloat(firstCursor.cursor.x), y: parseFloat(firstCursor.cursor.y) };
      rec.check('star cursor tracks the mirrored index fingertip', Math.abs(cursorScreen.x - star.point.x) < 16 && Math.abs(cursorScreen.y - star.point.y) < 16, { cursor: cursorScreen, star: star.point });
    }
    rec.check('dwell ring starts low and climbs monotonically before activation', dwellValues.length > 10 && dwellValues[0] < 0.2 && dwellValues.every((v, i) => i === 0 || v >= dwellValues[i - 1] - 1e-6) && Math.max(...dwellValues) >= 0.7, { first: dwellValues[0], max: Math.max(...dwellValues), last: dwellValues.at(-1), samples: dwellValues.length });
    rec.check('dwell activation fires the star once after ~0.8 s', Boolean(activationRow) && opened.events.filter((e) => e.id === 'star').length === 1, { activationRow: activationRow ? { index: activationRow.index, now: activationRow.now, events: activationRow.events } : null, events: opened.events });
    if (firstCursor && activationRow) {
      const elapsed = activationRow.now - firstCursor.now;
      rec.check('dwell threshold timing is about 0.8 s (700–1250 ms)', elapsed >= 700 && elapsed <= 1250, { elapsedMs: elapsed, firstCursorNow: firstCursor.now, activationNow: activationRow.now });
    }
    rec.check('wish dialog opens on activation', opened.modal.open === true && opened.modal.wishOpen === true, opened.modal);
    rec.check('modal open hides cursor, resets pose, clears hover and ends drag', opened.cursor.hidden === true && opened.gesture.pose === 'none' && opened.scene.hoverId === null && opened.view.dragging === false, { cursorHidden: opened.cursor.hidden, pose: opened.gesture.pose, hover: opened.scene.hoverId, dragging: opened.view.dragging });
    rec.check('opening the modal leaves theta untouched', approx(opened.view.theta, 0.16, 0.05), { theta: opened.view.theta });
    rec.note('afterStarOpen', { chip: opened.gesture.chip, events: opened.events, activeElement: opened.modal.activeElement });
    await screenshot(page, 'pointing-star-open');

    // --- Modal pause: frames of every kind must be ignored while open.
    const thetaAtModal = opened.view.theta;
    const modalFeed = makeFeeder({ start: 33_000 });
    await feedSynthetic(page, modalFeed.sequence(POSE.open, 16, (i) => ({ wrist: [0.4 + i * 0.02, 0.66] })));
    await feedSynthetic(page, modalFeed.sequence(POSE.victory, 8, { wrist: [0.5, 0.66] }));
    await feedSynthetic(page, modalFeed.sequence(POSE.fist, 45, { wrist: [0.5, 0.66] }));
    await feedSynthetic(page, modalFeed.sequence(POSE.pointing, 30, { indexTipTarget: starTarget }));
    const during = await readState(page);
    rec.check('frames ignored while modal is open (no drag, no pose, no cursor, no actions)', approx(during.view.theta, thetaAtModal, 1e-9) && during.view.dragging === false && during.gesture.pose === 'none' && during.cursor.hidden === true && during.events.filter((e) => e.id === 'star').length === 1 && during.events.filter((e) => ['lights', 'snow', 'hearts'].includes(e.id)).length === 0, { dTheta: during.view.theta - thetaAtModal, dragging: during.view.dragging, pose: during.gesture.pose, cursorHidden: during.cursor.hidden, events: during.events });
    rec.check('modal remains open and hover stays clear while frames are fed', during.modal.wishOpen === true && during.scene.hoverId === null, { modal: during.modal, hover: during.scene.hoverId });

    // --- Close dialog, then (stock hook) hold pointing at the star again.
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.getElementById('wish-dialog').open);
    await page.waitForTimeout(120);
    const afterClose = await readState(page);
    rec.note('afterCloseStock', { gesture: afterClose.gesture, modal: afterClose.modal, events: afterClose.events, cursorHidden: afterClose.cursor.hidden });
    rec.check('Escape closes the wish dialog and the first star dispatch resolves', afterClose.modal.open === false && afterClose.modal.wishOpen === false && afterClose.events[0]?.id === 'star' && afterClose.events[0]?.result === false, { modal: afterClose.modal, events: afterClose.events });

    // Stock feedGesture clears gestureUnarmed on every call; record the
    // resulting re-open explicitly as a hook-level limitation (see REPORT.md).
    const repointFeed = makeFeeder({ start: 34_000 });
    const repointTrace = await traceFrames(page, repointFeed.sequence(POSE.pointing, 55, { indexTipTarget: starTarget }), { stopWhen: (st) => st.modal.open });
    traces.afterCloseStock = traceSummary(repointTrace, ['index', 'now', 'pose', 'chip', 'dwell', 'hover', 'cursor', 'modal', 'events']);
    const reopened = await readState(page);
    rec.note('stockHookAfterClose', { reopened: reopened.modal.wishOpen, events: reopened.events, chipAfterClose: afterClose.gesture.chip, chipAfterReopen: reopened.gesture.chip });
    rec.finding(
      'Test hook bypasses the post-modal unarmed handshake (not a production bug by itself)',
      `Stock __giftTest.feedGesture forces gestureUnarmed=false on every call, so a held pointing hand after Escape re-opens the wish dialog (events: ${JSON.stringify(reopened.events)}). Production frames go through the same handleGestureFrame, but only the patched-hook probe can verify the unarmed path; see scenario "modal-unarmed".`,
    );

    await withDiagnostics(rec, session);
  } finally {
    await session.close();
  }
  return rec.result(traces);
}

/* -------------------------------------------------------------------------- */
/* 4. Pointing: visible ball + gift activation, duplicates, UI blocking       */
/* -------------------------------------------------------------------------- */

async function scenarioPointingVisible(browser) {
  const rec = recorder();
  const session = await openSession(browser, { name: 'pointing-visible' });
  const { page } = session;
  const traces = {};
  try {
    // The stock feedGesture hook brings the panel on-screen; mirror that here
    // so the scene map measures the real panel rect (hidden elements report 0).
    await page.evaluate(() => {
      const panel = document.getElementById('gesture-panel');
      if (panel) panel.hidden = false;
    });
    await page.waitForTimeout(80);
    const map = await readSceneMap(page);
    const ball = map.items.find((i) => i.id === 'ball-0');
    const gift = map.items.find((i) => i.id === 'gift-1');
    rec.check('visible ball-0 and gift-1 are on-screen and not covered by UI', ball?.point?.visible && !ball.blockedByUi && gift?.point?.visible && !gift.blockedByUi, { ball: ball?.point, gift: gift?.point, panel: map.panel });
    let feed = makeFeeder({ start: 40_000 });

    // --- Ball activation: dwell ~0.8 s, one trigger, hover follows.
    const ballTarget = screenToImageTarget(ball.point, map.viewport);
    const ballTrace = await traceFrames(page, feed.sequence(POSE.pointing, 45, { indexTipTarget: ballTarget }), { stopWhen: (st, i) => st.events.some((e) => e.id === 'ball-0') });
    traces.ball = traceSummary(ballTrace, ['index', 'now', 'pose', 'chip', 'dwell', 'hover', 'cursor', 'events', 'found', 'modal']);
    const ballState = await readState(page);
    const ballActRow = ballTrace.find((r) => r.events.some((e) => e.startsWith('ball-0')));
    rec.check('pointing dwell activates ball-0 once', ballActRow && ballState.events.filter((e) => e.id === 'ball-0').length === 1 && ballState.events[0].result === true, { activation: ballActRow ? { index: ballActRow.index, now: ballActRow.now, events: ballActRow.events } : null, events: ballState.events });
    rec.check('ball-0 hover is lit while pointing at it', ballTrace.some((r) => r.hover === 'ball-0'), { hovers: [...new Set(ballTrace.map((r) => r.hover))] });
    rec.check('ball-0 progress stored once', ballState.director.balls[0] === true);
    // Keep holding: locked hit must not fire a second dwell activation.
    const holdFrames = feed.sequence(POSE.pointing, 50, { indexTipTarget: ballTarget });
    await feedSynthetic(page, holdFrames);
    const held = await readState(page);
    rec.check('holding the finger on an activated ball does not re-trigger it', held.events.filter((e) => e.id === 'ball-0').length === 1 && held.gesture.chip === '☝ 已经碰到它了', { events: held.events, chip: held.gesture.chip });

    // Move away: hover clears and dwell resets.
    const emptyTarget = screenToImageTarget({ x: 90, y: 430 }, map.viewport);
    await feedSynthetic(page, feed.sequence(POSE.pointing, 12, { indexTipTarget: emptyTarget }));
    const away = await readState(page);
    rec.check('moving off an activated ball clears hover and dwell', away.scene.hoverId === null && away.cursor.dwell === '0.000' && away.gesture.chip === '☝ 用指尖对准挂饰', { hover: away.scene.hoverId, dwell: away.cursor.dwell, chip: away.gesture.chip });

    // --- Gift activation: requires a fresh dwell; re-pointing at gift-1 works.
    const giftTarget = screenToImageTarget(gift.point, map.viewport);
    const giftTrace = await traceFrames(page, feed.sequence(POSE.pointing, 45, { indexTipTarget: giftTarget }), { stopWhen: (st) => st.events.some((e) => e.id === 'gift-1') });
    traces.gift = traceSummary(giftTrace, ['index', 'now', 'pose', 'chip', 'dwell', 'hover', 'cursor', 'events', 'modal']);
    const giftState = await readState(page);
    const giftActRow = giftTrace.find((r) => r.events.some((e) => e.startsWith('gift-1')));
    rec.check('pointing dwell activates gift-1 once', Boolean(giftActRow) && giftState.events.filter((e) => e.id === 'gift-1').length === 1 && giftState.events.find((e) => e.id === 'gift-1').result === true, { activation: giftActRow ? { index: giftActRow.index, now: giftActRow.now } : null, events: giftState.events });
    rec.check('gift-1 progress stored once', giftState.director.gifts[1] === true, giftState.director.gifts);
    rec.check('hover follows the gift while dwelling', giftTrace.some((r) => r.hover === 'gift-1'), { hovers: [...new Set(giftTrace.map((r) => r.hover))] });

    // --- Cursor over UI (gesture panel): blocked, no hover, no dwell.
    await feedSynthetic(page, feed.sequence(null, 8, { label: 'None' }));
    const panelCenter = {
      x: map.panel.x + map.panel.width / 2,
      y: map.panel.y + map.panel.height / 2,
    };
    const panelTarget = screenToImageTarget(panelCenter, map.viewport);
    await feedSynthetic(page, feed.sequence(POSE.pointing, 35, { indexTipTarget: panelTarget }));
    const overUi = await readState(page);
    const elementAtCursor = await page.evaluate(() => {
      const c = document.getElementById('gesture-cursor');
      const r = c.getBoundingClientRect();
      const el = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      return { id: el?.id || null, blockedBy: el?.closest?.('.gesture-panel') ? 'gesture-panel' : el?.tagName || null };
    });
    traces.overUi = { elementAtCursor, cursor: overUi.cursor, hover: overUi.scene.hoverId, dwell: overUi.cursor.dwell, chip: overUi.gesture.chip, events: overUi.events, pose: overUi.gesture.pose };
    rec.check('cursor over the gesture panel is still shown but blocks picking (no hover, no dwell, no activation)', overUi.cursor.hidden === false && overUi.scene.hoverId === null && overUi.cursor.dwell === '0.000' && overUi.events.filter((e) => e.id === 'ball-0' || e.id === 'gift-1').length === 2 && elementAtCursor.blockedBy === 'gesture-panel', { elementAtCursor, hover: overUi.scene.hoverId, dwell: overUi.cursor.dwell, events: overUi.events });
    rec.check('chip over UI is ☝ 用指尖对准挂饰 (no false target label)', overUi.gesture.chip === '☝ 用指尖对准挂饰', overUi.gesture.chip);
    await screenshot(page, 'pointing-over-panel');

    // Hand leaves: cursor hides, hover clears, no stale pointer.
    await feedSynthetic(page, feed.sequence(null, 10, { label: 'None' }));
    const gone = await readState(page);
    rec.check('after the hand leaves, cursor is hidden and no hover is stale', gone.cursor.hidden === true && gone.scene.hoverId === null && gone.gesture.pose === 'none' && gone.view.dragging === false, { cursorHidden: gone.cursor.hidden, hover: gone.scene.hoverId, pose: gone.gesture.pose });

    await withDiagnostics(rec, session);
  } finally {
    await session.close();
  }
  return rec.result(traces);
}

/* -------------------------------------------------------------------------- */
/* 5. Fist hold: snow timing, once per hold, cooldown & re-hold               */
/* -------------------------------------------------------------------------- */

async function scenarioFist(browser) {
  const rec = recorder();
  const session = await openSession(browser, { name: 'fist' });
  const { page } = session;
  const traces = {};
  try {
    const feed = makeFeeder({ start: 60_000 });
    const wrist = [0.5, 0.66];
    // Short fist ~0.6 s: must not fire.
    await feedSynthetic(page, feed.sequence(POSE.fist, 18, { wrist }));
    const shortState = await readState(page);
    rec.check('short fist is recognised but does not trigger snow', shortState.gesture.pose === 'fist' && shortState.gesture.chip === '✊ 握紧，再等一小会儿' && shortState.events.length === 0, { pose: shortState.gesture.pose, chip: shortState.gesture.chip, events: shortState.events });
    // Continue to 40 frames total (~1.2 s from pose entry at frame 5): still below threshold.
    await feedSynthetic(page, feed.sequence(POSE.fist, 22, { wrist }));
    const almost = await readState(page);
    rec.check('fist just below ~1.2 s has not fired snow yet', almost.events.length === 0, { events: almost.events, frames: 40, elapsedFromPoseMs: 33 * (40 - 5) });
    // Two more frames cross the threshold (fist pose entered at frame index 4, +1200 ms -> index 41).
    await feedSynthetic(page, feed.sequence(POSE.fist, 2, { wrist }));
    await page.waitForTimeout(100);
    const fired = await readState(page);
    rec.check('fist held >1.2 s triggers snow once', fired.events.filter((e) => e.id === 'snow').length === 1 && fired.events[0].result === true && fired.director.found.snow === true, { events: fired.events, found: fired.director.found });
    rec.note('fistFirstFire', { events: fired.events, chip: fired.gesture.chip });
    // Holding the same fist longer must not re-fire.
    await feedSynthetic(page, feed.sequence(POSE.fist, 80, { wrist }));
    await page.waitForTimeout(200);
    const held = await readState(page);
    rec.check('holding the same fist does not re-trigger snow', held.events.filter((e) => e.id === 'snow').length === 1 && held.director.foundCount === 1, { events: held.events, foundCount: held.director.foundCount });
    rec.check('fist keeps its chip while held', held.gesture.chip === '✊ 握紧，再等一小会儿', held.gesture.chip);

    // Release and immediately re-hold: the 2 s snow wall-clock cooldown suppresses it.
    await feedSynthetic(page, feed.sequence(null, 8, { label: 'None' }));
    const released = await readState(page);
    rec.check('releasing the fist returns to neutral', released.gesture.pose === 'none' && released.gesture.chip === '把手举到画面里', released.gesture);
    const beforeRehold = await readState(page);
    await feedSynthetic(page, feed.sequence(POSE.fist, 45, { wrist }));
    await page.waitForTimeout(120);
    const rehold = await readState(page);
    const rapidSnow = rehold.events.filter((e) => e.id === 'snow');
    rec.note('rapidRehold', { events: rehold.events, wallSinceFirst: rehold.wallNow - fired.wallNow, found: rehold.director.found });
    rec.check('rapid re-hold within the 2 s snow cooldown is suppressed by the director', rapidSnow.length === 2 && rapidSnow[1].result === false && rehold.director.foundCount === 1, { snowEvents: rapidSnow, foundCount: rehold.director.foundCount });

    // After the wall-clock cooldown, release + re-hold fires snow again.
    await page.waitForTimeout(2100);
    await feedSynthetic(page, feed.sequence(null, 8, { label: 'None' }));
    await feedSynthetic(page, feed.sequence(POSE.fist, 45, { wrist }));
    await page.waitForTimeout(150);
    const reholdAfter = await readState(page);
    const snowAfter = reholdAfter.events.filter((e) => e.id === 'snow');
    rec.check('re-hold after the cooldown fires snow again (replay, no duplicate progress)', snowAfter.length === 3 && snowAfter[2].result === true && reholdAfter.director.found.snow === true && reholdAfter.director.foundCount === 1, { snowEvents: snowAfter, foundCount: reholdAfter.director.foundCount });

    await withDiagnostics(rec, session);
  } finally {
    await session.close();
  }
  return rec.result(traces);
}

/* -------------------------------------------------------------------------- */
/* 6. Sensitivity levels: fist hold threshold + dwell threshold                */
/* -------------------------------------------------------------------------- */

async function scenarioSensitivity(browser) {
  const rec = recorder();
  const session = await openSession(browser, { name: 'sensitivity' });
  const { page } = session;
  const traces = {};
  try {
    const feed = makeFeeder({ start: 70_000 });
    const wrist = [0.5, 0.66];
    await page.evaluate(() => window.__giftTest.setGestureSensitivity(3));
    // Level 3 ("灵敏"): fist debounce 110*0.78=85.8 ms -> pose at index 3;
    // hold threshold 1000 ms -> fires at index 34 (33*(34-3)=1023 ms).
    await feedSynthetic(page, feed.sequence(POSE.fist, 35, { wrist }));
    await page.waitForTimeout(100);
    const level3 = await readState(page);
    rec.check('sensitivity 3 triggers snow at the ~1.0 s threshold', level3.events.filter((e) => e.id === 'snow').length === 1 && level3.events[0].result === true, { events: level3.events, frames: 35, timing: 'pose@index3, trigger@index34 = 1023ms' });
    rec.check('fist pose still recognised at sensitivity 3', level3.gesture.pose === 'fist', level3.gesture);
    const snowBeforeLevel1 = level3.events.filter((e) => e.id === 'snow').length;

    // Wait out the 2 s snow cooldown and the 170 ms neutral debounce, then test level 1.
    await page.waitForTimeout(2200);
    await feedSynthetic(page, feed.sequence(null, 8, { label: 'None' }));
    await page.evaluate(() => window.__giftTest.setGestureSensitivity(1));
    const feed2 = makeFeeder({ start: 80_000 });
    // Level 1 ("稳一点"): debounce 137.5 ms -> pose at index 5; hold 1450 ms ->
    // fires at index 49 (33*(49-5)=1452 ms). 49 frames stay just under.
    await feedSynthetic(page, feed2.sequence(POSE.fist, 49, { wrist }));
    const level1Short = await readState(page);
    const level1ShortSnow = level1Short.events.filter((e) => e.id === 'snow').length;
    rec.check('sensitivity 1 does not trigger snow at ~1.42 s', level1ShortSnow === snowBeforeLevel1, { snowEventsBefore: snowBeforeLevel1, snowEventsNow: level1ShortSnow, frames: 49, elapsedFromPoseMs: 33 * (48 - 5) });
    await feedSynthetic(page, feed2.sequence(POSE.fist, 2, { wrist }));
    await page.waitForTimeout(120);
    const level1 = await readState(page);
    const level1Snow = level1.events.filter((e) => e.id === 'snow');
    rec.check('sensitivity 1 triggers snow once past the ~1.45 s threshold', level1Snow.length === snowBeforeLevel1 + 1 && level1Snow.at(-1).result === true, { events: level1.events, frames: 51, timing: 'pose@index5, trigger@index49 = 1452ms' });
    rec.note('sensitivity', { level3Events: level3.events, level1ShortEvents: level1Short.events, level1Events: level1.events });

    await withDiagnostics(rec, session);
  } finally {
    await session.close();
  }
  return rec.result(traces);
}

/* -------------------------------------------------------------------------- */
/* 7. Victory / ILoveYou: once per stable pose + wall-clock cooldowns          */
/* -------------------------------------------------------------------------- */

async function scenarioVictoryIly(browser) {
  const rec = recorder();
  const session = await openSession(browser, { name: 'victory-ily' });
  const { page } = session;
  const traces = {};
  try {
    const feed = makeFeeder({ start: 90_000 });
    const wrist = [0.5, 0.66];
    const count = (state, id) => state.events.filter((e) => e.id === id).length;

    // --- Victory -> lights (rose -> champagne), once for a stable hold.
    await feedSynthetic(page, feed.sequence(POSE.victory, 8, { wrist }));
    const v1 = await readState(page);
    rec.check('victory triggers lights once and cycles palette rose -> champagne', v1.gesture.pose === 'victory' && v1.gesture.chip === '✌️ 换一种光' && count(v1, 'lights') === 1 && v1.events[0].result === true && v1.palette === 'champagne' && v1.director.paletteIndex === 1 && v1.director.found.lights === true, { gesture: v1.gesture, events: v1.events, palette: v1.palette, index: v1.director.paletteIndex });
    await feedSynthetic(page, feed.sequence(POSE.victory, 80, { wrist }));
    await page.waitForTimeout(150);
    const vHeld = await readState(page);
    rec.check('holding victory does not re-trigger lights or re-count progress', count(vHeld, 'lights') === 1 && vHeld.palette === 'champagne' && vHeld.director.foundCount === 1, { events: vHeld.events, palette: vHeld.palette, foundCount: vHeld.director.foundCount });

    // Immediate re-entry within the 1.3 s lights cooldown is suppressed.
    await feedSynthetic(page, feed.sequence(null, 8, { label: 'None' }));
    await page.waitForTimeout(260);
    await feedSynthetic(page, feed.sequence(POSE.victory, 8, { wrist }));
    const vCooldown = await readState(page);
    const vEvents = vCooldown.events.filter((e) => e.id === 'lights');
    rec.check('victory re-entry inside the 1.3 s cooldown is suppressed by the director', vEvents.length === 2 && vEvents[1].result === false && vCooldown.palette === 'champagne', { lightsEvents: vEvents, palette: vCooldown.palette });

    // After cooldown, victory cycles the palette again without re-counting.
    await feedSynthetic(page, feed.sequence(null, 8, { label: 'None' }));
    await page.waitForTimeout(1300);
    await feedSynthetic(page, feed.sequence(POSE.victory, 8, { wrist }));
    const v2 = await readState(page);
    const vEvents2 = v2.events.filter((e) => e.id === 'lights');
    rec.check('victory after the cooldown cycles palette to aurora, progress still counts once', vEvents2.length === 3 && vEvents2[2].result === true && v2.palette === 'aurora' && v2.director.paletteIndex === 2 && v2.director.found.lights === true && v2.director.foundCount === 1, { lightsEvents: vEvents2, palette: v2.palette, paletteIndex: v2.director.paletteIndex, foundCount: v2.director.foundCount });

    // --- ILoveYou -> hearts, once for a stable hold.
    await feedSynthetic(page, feed.sequence(null, 8, { label: 'None' }));
    await feedSynthetic(page, feed.sequence(POSE.ily, 8, { wrist }));
    await page.waitForFunction(() => window.__giftTest.director.progress.found.hearts === true, null, { timeout: 3000 });
    const i1 = await readState(page);
    rec.check('ILoveYou triggers hearts once and marks hearts found', i1.gesture.pose === 'ily' && i1.gesture.chip === '🤟 收到你的心意了' && count(i1, 'hearts') === 1 && i1.events.find((e) => e.id === 'hearts').result === true && i1.director.found.hearts === true && i1.director.foundCount === 2, { gesture: i1.gesture, events: i1.events, found: i1.director.found, foundCount: i1.director.foundCount });
    await feedSynthetic(page, feed.sequence(POSE.ily, 80, { wrist }));
    await page.waitForTimeout(150);
    const iHeld = await readState(page);
    rec.check('holding ILoveYou does not re-trigger hearts or re-count progress', count(iHeld, 'hearts') === 1 && iHeld.director.foundCount === 2, { events: iHeld.events, foundCount: iHeld.director.foundCount });

    // Immediate re-entry inside the 1.4 s hearts cooldown is suppressed.
    await feedSynthetic(page, feed.sequence(null, 8, { label: 'None' }));
    await page.waitForTimeout(180);
    await feedSynthetic(page, feed.sequence(POSE.ily, 8, { wrist }));
    const iCooldown = await readState(page);
    const iEvents = iCooldown.events.filter((e) => e.id === 'hearts');
    rec.check('ILoveYou re-entry inside the 1.4 s cooldown is suppressed', iEvents.length === 2 && iEvents[1].result === false && iCooldown.director.foundCount === 2, { heartsEvents: iEvents, foundCount: iCooldown.director.foundCount });

    // After cooldown, hearts can replay without extra progress.
    await page.waitForTimeout(1600);
    await feedSynthetic(page, feed.sequence(null, 8, { label: 'None' }));
    await feedSynthetic(page, feed.sequence(POSE.ily, 8, { wrist }));
    await page.waitForTimeout(120);
    const i2 = await readState(page);
    const iEvents2 = i2.events.filter((e) => e.id === 'hearts');
    rec.check('ILoveYou after the cooldown replays hearts without duplicate progress', iEvents2.length === 3 && iEvents2[2].result === true && i2.director.found.hearts === true && i2.director.foundCount === 2, { heartsEvents: iEvents2, foundCount: i2.director.foundCount });

    // Cross-check: no wrong gesture actions were dispatched.
    const ids = new Set([...vHeld.events, ...iHeld.events].map((e) => e.id));
    rec.check('neither victory nor ILoveYou dispatched the other gesture action', count(iHeld, 'lights') === 3 && count(vHeld, 'hearts') === 0 && !ids.has('snow') && !ids.has('circle'), { allIds: [...ids] });
    traces.sequence = { victory: v2.events, ily: i2.events };

    await withDiagnostics(rec, session);
  } finally {
    await session.close();
  }
  return rec.result(traces);
}

/* -------------------------------------------------------------------------- */
/* 8. Modal + unarmed handshake (instrumented test-hook probe)                 */
/* -------------------------------------------------------------------------- */

async function scenarioModalUnarmed(browser) {
  const rec = recorder();
  const session = await openSession(browser, { name: 'modal-unarmed', patchMode: 'unarmed' });
  const { page } = session;
  const traces = {};
  try {
    rec.check('instrumented hook patch applied (only unarmed reset removed)', session.patch.applied === true, session.patch);
    rec.note('patch', session.patch);
    const map = await readSceneMap(page);
    const star = map.items.find((i) => i.id === 'star');
    const starTarget = screenToImageTarget(star.point, map.viewport);
    const feed = makeFeeder({ start: 100_000 });

    // Point at the star until the wish dialog opens.
    const openTrace = await traceFrames(page, feed.sequence(POSE.pointing, 60, { indexTipTarget: starTarget }), { stopWhen: (st) => st.modal.open });
    traces.open = traceSummary(openTrace, ['index', 'now', 'pose', 'chip', 'dwell', 'cursor', 'modal', 'events']);
    const opened = await readState(page);
    rec.check('unarmed probe: pointing opens the wish dialog and arms unarmed', opened.modal.wishOpen === true && opened.events.filter((e) => e.id === 'star').length === 1 && opened.cursor.hidden === true, { modal: opened.modal, events: opened.events, cursorHidden: opened.cursor.hidden });
    const thetaAtOpen = opened.view.theta;

    // While modal is open, every kind of frame is ignored.
    await feedSynthetic(page, feed.sequence(POSE.open, 16, (i) => ({ wrist: [0.4 + i * 0.02, 0.66] })));
    await feedSynthetic(page, feed.sequence(POSE.victory, 8, { wrist: [0.5, 0.66] }));
    await feedSynthetic(page, feed.sequence(POSE.fist, 45, { wrist: [0.5, 0.66] }));
    await feedSynthetic(page, feed.sequence(POSE.pointing, 30, { indexTipTarget: starTarget }));
    const during = await readState(page);
    rec.check('while modal open: no drag, no pose, cursor hidden, hover clear, no extra actions', approx(during.view.theta, thetaAtOpen, 1e-9) && during.view.dragging === false && during.gesture.pose === 'none' && during.cursor.hidden === true && during.scene.hoverId === null && during.events.length === 1 && during.modal.wishOpen === true, { dTheta: during.view.theta - thetaAtOpen, dragging: during.view.dragging, pose: during.gesture.pose, cursorHidden: during.cursor.hidden, hover: during.scene.hoverId, events: during.events });

    // Close the dialog.
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.getElementById('wish-dialog').open);
    await page.waitForTimeout(100);
    const afterClose = await readState(page);
    rec.note('afterClose', { gesture: afterClose.gesture, modal: afterClose.modal, events: afterClose.events, cursorHidden: afterClose.cursor.hidden, theta: afterClose.view.theta });
    rec.check('Escape closes the dialog; unarmed keeps cursor hidden and pose none', afterClose.modal.open === false && afterClose.cursor.hidden === true && afterClose.gesture.pose === 'none', { modal: afterClose.modal, cursorHidden: afterClose.cursor.hidden, pose: afterClose.gesture.pose });
    rec.check('gesture chip resets to an idle prompt after the wish dialog closes', afterClose.gesture.chip === '把手举到画面里', { chip: afterClose.gesture.chip });

    // Held pointing hand right after close: must NOT re-open the dialog.
    const heldTrace = await traceFrames(page, feed.sequence(POSE.pointing, 55, { indexTipTarget: starTarget }));
    traces.afterCloseHeldPointing = traceSummary(heldTrace, ['index', 'now', 'pose', 'chip', 'dwell', 'cursor', 'modal', 'events', 'theta']);
    const heldAfter = await readState(page);
    rec.check('held pointing after close stays unarmed: cursor hidden, pose none, dialog does not re-open', heldTrace.every((r) => r.cursorHidden === true && r.pose === 'none' && r.modal === false) && heldAfter.events.filter((e) => e.id === 'star').length === 1 && approx(heldAfter.view.theta, thetaAtOpen, 1e-9), { events: heldAfter.events, modal: heldAfter.modal, thetaDelta: heldAfter.view.theta - thetaAtOpen });

    // Open palm right after close must not drag either.
    const openArm = await traceFrames(page, feed.sequence(POSE.open, 16, (i) => ({ wrist: [0.4 + i * 0.02, 0.66] })));
    traces.afterCloseOpen = traceSummary(openArm, ['index', 'now', 'pose', 'chip', 'cursor', 'dragging', 'theta', 'events']);
    const openAfter = await readState(page);
    rec.check('held open palm after close stays unarmed: no drag, no theta change', openArm.every((r) => r.dragging === false) && approx(openAfter.view.theta, thetaAtOpen, 1e-9), { dragging: openArm.map((r) => r.dragging), thetaDelta: openAfter.view.theta - thetaAtOpen });

    // Short neutral (<220 ms) does not unarm.
    const neutralFeed = makeFeeder({ start: 101_000 });
    await feedSynthetic(page, neutralFeed.sequence(POSE.neutral, 5, { wrist: [0.5, 0.66] }));
    await feedSynthetic(page, neutralFeed.sequence(POSE.pointing, 25, { indexTipTarget: starTarget }));
    const stillUnarmed = await readState(page);
    rec.check('~165 ms of neutral hand is not enough to re-arm; pointing is still ignored', stillUnarmed.events.filter((e) => e.id === 'star').length === 1 && stillUnarmed.cursor.hidden === true && stillUnarmed.gesture.pose === 'none' && stillUnarmed.modal.open === false, { events: stillUnarmed.events, cursorHidden: stillUnarmed.cursor.hidden, pose: stillUnarmed.gesture.pose, modal: stillUnarmed.modal });

    // Neutral hand for >=220 ms re-arms input.
    await feedSynthetic(page, neutralFeed.sequence(POSE.neutral, 8, { wrist: [0.5, 0.66] }));
    const unarmedAt = await readState(page);
    rec.check('a neutral hand held ~264 ms clears unarmed', unarmedAt.cursor.hidden === true && unarmedAt.gesture.pose === 'none' && unarmedAt.events.filter((e) => e.id === 'star').length === 1, { events: unarmedAt.events, pose: unarmedAt.gesture.pose });
    rec.check('gesture chip is idle again after the neutral hand clears unarmed', unarmedAt.gesture.chip === '把手举到画面里', { chip: unarmedAt.gesture.chip });
    if (afterClose.gesture.chip !== '把手举到画面里' || unarmedAt.gesture.chip !== '把手举到画面里') {
      rec.finding(
        'Stale gesture chip after the wish dialog opens/closes',
        `Pointing at the star opens the wish dialog; updatePointerDwell keeps running after trigger() and then sets the chip to "☝ 停一下 · 许愿星". resetGestureVisuals() on gift:modalchange does not reset the chip, and the unarmed branch never calls updateGestureChipForPose, so after Escape the chip stays "${afterClose.gesture.chip}" while the hand is absent/open/neutral and input is unarmed (observed through the ~264 ms neutral re-arm too: "${unarmedAt.gesture.chip}"). Repro: point at star (dwell 0.8 s) -> dialog opens with chip "☝ 停一下 · 许愿星"; Escape; feed 55 pointing frames then 16 open-palm frames then 8 neutral hand frames (unarmed): chip never becomes "把手举到画面里".`,
      );
    }
    await feedSynthetic(page, neutralFeed.sequence(null, 4, { label: 'None' }));
    const readyFeed = makeFeeder({ start: 102_000 });
    const rearmTrace = await traceFrames(page, readyFeed.sequence(POSE.pointing, 60, { indexTipTarget: starTarget }), { stopWhen: (st) => st.modal.open });
    traces.rearm = traceSummary(rearmTrace, ['index', 'now', 'pose', 'chip', 'dwell', 'cursor', 'modal', 'events']);
    const rearmed = await readState(page);
    const rearmPoint = rearmTrace.find((r) => r.pose === 'point' && !r.cursorHidden);
    rec.check('once neutral, pointing works again: cursor appears, dwell runs, star re-activates', Boolean(rearmPoint) && rearmed.modal.wishOpen === true && rearmed.events.filter((e) => e.id === 'star').length === 2, { firstCursorFrame: rearmPoint?.index ?? null, modal: rearmed.modal, events: rearmed.events });
    traces.chipAfterClose = afterClose.gesture.chip;
    rec.note('chipAfterClose', afterClose.gesture.chip);

    await withDiagnostics(rec, session);
  } finally {
    await session.close();
  }
  return rec.result(traces);
}

/* -------------------------------------------------------------------------- */
/* 9. Service-independent lifecycle: frames while panel closed are ignored    */
/* -------------------------------------------------------------------------- */

async function scenarioLifecycle(browser) {
  const rec = recorder();
  const session = await openSession(browser, { name: 'lifecycle', patchMode: 'raw' });
  const { page } = session;
  const traces = {};
  try {
    rec.check('instrumented raw-hook patch applied (frame forwarded only)', session.patch.applied === true, session.patch);
    rec.note('patch', session.patch);
    const map = await readSceneMap(page);
    const star = map.items.find((i) => i.id === 'star');
    const starTarget = screenToImageTarget(star.point, map.viewport);
    const before = await readState(page);
    rec.note('before', { gesture: before.gesture, panel: before.panel, theta: before.view.theta });
    rec.check('before any gesture session the panel is closed and inactive', before.panel.hidden === true && before.gesture.panelOpen === false && before.gesture.active === false, { panel: before.panel, gesture: before.gesture });

    const feed = makeFeeder({ start: 110_000 });
    await feedSynthetic(page, feed.sequence(POSE.open, 20, (i) => ({ wrist: [0.4 + i * 0.02, 0.66] })));
    await feedSynthetic(page, feed.sequence(POSE.pointing, 45, { indexTipTarget: starTarget }));
    await feedSynthetic(page, feed.sequence(POSE.fist, 45, { wrist: [0.5, 0.66] }));
    await feedSynthetic(page, feed.sequence(POSE.victory, 8, { wrist: [0.5, 0.66] }));
    await feedSynthetic(page, feed.sequence(POSE.ily, 8, { wrist: [0.5, 0.66] }));
    const after = await readState(page);
    const mapAfter = await readSceneMap(page);
    traces.after = { gesture: after.gesture, panel: after.panel, theta: after.view.theta, hover: after.scene.hoverId, cursor: after.cursor, events: after.events, modal: after.modal, view: after.view };
    rec.check('frames fed while the gesture panel is closed are ignored by handleGestureFrame', approx(after.view.theta, before.view.theta, 1e-9) && after.view.dragging === false && after.gesture.pose === 'none' && after.cursor.hidden === true && after.events.length === 0 && after.modal.open === false && after.scene.hoverId === null, { dTheta: after.view.theta - before.view.theta, dragging: after.view.dragging, pose: after.gesture.pose, cursorHidden: after.cursor.hidden, events: after.events, modal: after.modal, hover: after.scene.hoverId });
    rec.check('panel stays closed; no hotspot hover or modal opens', after.panel.hidden === true && after.gesture.panelOpen === false && mapAfter.items.every((i) => i.id !== 'star' || after.scene.hoverId !== 'star'), { panel: after.panel, gesture: after.gesture, hover: after.scene.hoverId });

    await withDiagnostics(rec, session);
  } finally {
    await session.close();
  }
  return rec.result(traces);
}

/* -------------------------------------------------------------------------- */
/* 10. Label/landmark disagreement probe (wrong-gesture robustness)           */
/* -------------------------------------------------------------------------- */

async function scenarioLabelConflict(browser) {
  const rec = recorder();
  const session = await openSession(browser, { name: 'label-conflict' });
  const { page } = session;
  const traces = {};
  try {
    let feed = makeFeeder({ start: 120_000 });
    const wrist = [0.5, 0.66];
    // (a) Pointing landmarks, but MediaPipe's built-in label says Open_Palm.
    const a = await traceFrames(page, feed.sequence(POSE.pointing, 12, (i) => ({ wrist: [0.4 + i * 0.02, 0.66], label: 'Open_Palm', score: 0.95 })));
    traces.pointingAsOpen = traceSummary(a, ['index', 'now', 'pose', 'chip', 'theta', 'dragging', 'events']);
    const aState = await readState(page);
    rec.finding(
      'High-confidence Open_Palm label overrides pointing landmarks',
      `12 frames of pointing landmarks (index straight, middle/ring/pinky curled) with label Open_Palm score 0.95: pose=${a.at(-1).pose}, chip="${a.at(-1).chip}", dragging=${a.at(-1).dragging}, theta ${fmt(a[0].theta)} -> ${fmt(a.at(-1).theta)}. A pointing hand mislabeled Open_Palm rotates the view (theta changes by ${fmt(a.at(-1).theta - a[0].theta)}) instead of entering point/dwell. Exact repro frames (synthetic now): ${JSON.stringify(a.map((r) => ({ now: r.now, pose: r.pose, theta: r.theta })))}`,
    );
    rec.check('DIAGNOSTIC: pointing landmarks + Open_Palm label classified as open (label wins over landmarks)', a.at(-1).pose === 'open' && a.at(-1).theta - a[0].theta > 0.2, { pose: a.at(-1).pose, dTheta: a.at(-1).theta - a[0].theta });

    // (b) Open-palm landmarks, but label says Victory.
    await feedSynthetic(page, feed.sequence(null, 8, { label: 'None' }));
    feed = makeFeeder({ start: 121_000 });
    await feedSynthetic(page, feed.sequence(POSE.open, 8, { wrist, label: 'Victory', score: 0.95 }));
    await page.waitForTimeout(100);
    const bState = await readState(page);
    rec.finding(
      'High-confidence Victory label overrides open-palm landmarks and fires lights',
      `8 frames of open-palm landmarks with label Victory score 0.92: pose=${bState.gesture.pose}, chip="${bState.gesture.chip}", palette=${bState.palette}, events=${JSON.stringify(bState.events)}.`,
    );
    rec.check('DIAGNOSTIC: open-palm landmarks + Victory label trigger lights', bState.events.some((e) => e.id === 'lights') === true && bState.gesture.pose === 'victory', { gesture: bState.gesture, events: bState.events, palette: bState.palette });

    // (c) Pointing landmarks, but label says Closed_Fist -> snow after 1.2 s.
    await feedSynthetic(page, feed.sequence(null, 8, { label: 'None' }));
    feed = makeFeeder({ start: 122_000 });
    const c = await traceFrames(page, feed.sequence(POSE.pointing, 45, { wrist, label: 'Closed_Fist', score: 0.95 }), { stopWhen: (st) => st.events.some((e) => e.id === 'snow') });
    traces.pointingAsFist = traceSummary(c, ['index', 'now', 'pose', 'chip', 'events', 'found']);
    const cState = await readState(page);
    rec.finding(
      'High-confidence Closed_Fist label overrides pointing landmarks and fires snow',
      `Pointing landmarks (index straight, other fingers curled) with label Closed_Fist score 0.95: pose=${cState.gesture.pose}, events=${JSON.stringify(cState.events)}, first snow at frame index ${c.find((r) => r.events.some((e) => e.startsWith('snow')))?.index ?? 'n/a'} (synthetic now ${c.find((r) => r.events.some((e) => e.startsWith('snow')))?.now ?? 'n/a'}).`,
    );
    rec.check('DIAGNOSTIC: pointing landmarks + Closed_Fist label fire snow after ~1.2 s', cState.events.some((e) => e.id === 'snow') === true && cState.gesture.pose === 'fist', { gesture: cState.gesture, events: cState.events });

    await withDiagnostics(rec, session);
  } finally {
    await session.close();
  }
  return rec.result(traces);
}

/* -------------------------------------------------------------------------- */
/* Runner                                                                      */
/* -------------------------------------------------------------------------- */

const SCENARIOS = {
  'open-drag': scenarioOpenDrag,
  pinch: scenarioPinch,
  'pointing-star': scenarioPointingStar,
  'pointing-visible': scenarioPointingVisible,
  fist: scenarioFist,
  sensitivity: scenarioSensitivity,
  'victory-ily': scenarioVictoryIly,
  'modal-unarmed': scenarioModalUnarmed,
  lifecycle: scenarioLifecycle,
  'label-conflict': scenarioLabelConflict,
};

const only = process.argv[2] ? new Set(process.argv[2].split(',')) : null;
const browser = await launchBrowser();
const results = {};
let failed = 0;
let passed = 0;
const findings = [];

try {
  for (const [name, fn] of Object.entries(SCENARIOS)) {
    if (only && !only.has(name)) continue;
    const started = Date.now();
    process.stdout.write(`\n=== ${name} ... `);
    try {
      const result = await fn(browser);
      result.durationMs = Date.now() - started;
      results[name] = result;
      const fails = result.checks.filter((c) => !c.pass);
      passed += result.checks.length - fails.length;
      failed += fails.length;
      process.stdout.write(`${fails.length ? `FAIL (${fails.length})` : 'PASS'} [${result.durationMs}ms]\n`);
      for (const c of result.checks) {
        if (!c.pass) console.log(`  FAIL: ${c.name} :: ${JSON.stringify(c.detail)}`);
      }
      for (const f of result.findings) {
        findings.push({ scenario: name, ...f });
        console.log(`  FINDING: ${f.title}`);
      }
      for (const [tname, trace] of Object.entries(result.traces || {})) {
        fs.writeFileSync(path.join(SHOT_DIR, 'traces', `${name}-${tname}.json`), JSON.stringify(trace, null, 1));
      }
    } catch (error) {
      failed += 1;
      results[name] = { error: String(error?.stack || error), durationMs: Date.now() - started };
      process.stdout.write(`ERROR\n${error?.stack || error}\n`);
    }
  }
} finally {
  await browser.close();
}

fs.writeFileSync(path.join(SHOT_DIR, 'results.json'), JSON.stringify({ at: TZ, url: process.env.GESTURE_SIM_URL || 'http://127.0.0.1:4173', passed, failed, findings, results }, null, 1));

console.log(`\n================ SUMMARY ================`);
console.log(`checks: ${passed} passed, ${failed} failed; findings: ${findings.length}`);
for (const [name, r] of Object.entries(results)) {
  if (r.error) {
    console.log(`- ${name}: ERROR`);
    continue;
  }
  const fails = r.checks.filter((c) => !c.pass);
  console.log(`- ${name}: ${fails.length ? `FAIL (${fails.length}/${r.checks.length})` : `PASS (${r.checks.length})`}`);
}
if (findings.length) {
  console.log('\nFINDINGS:');
  for (const f of findings) console.log(`- [${f.scenario}] ${f.title}`);
}
console.log(`\nfull results: ${path.join(SHOT_DIR, 'results.json')}`);
process.exitCode = failed > 0 ? 1 : 0;
