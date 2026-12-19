/**
 * 6. Gesture logic through synthetic hand frames (`__giftTest.feedGesture`).
 *
 * Frames are built from the same canonical 21-point skeletons that the unit
 * tests prove are classified correctly, with explicit increasing `now`
 * timestamps because the app's pose debounce, dwell timer, fist hold and
 * cooldowns run on frame time, not wall-clock time.
 *
 * Notes / limitations (also in BUG_REPORT.md):
 *  - Auto-rotation is disabled with the public view hook so theta changes can
 *    only come from the gesture under test.
 *  - `feedGesture` resets `gestureUnarmed` on every call (main.js), so the
 *    "require a neutral hand after a dialog before accepting input again"
 *    handshake cannot be exercised through the test hook. The modal-pause
 *    behaviour itself (frames ignored while a dialog is open, cursor hidden)
 *    is tested here; the unarmed handshake is a documented testability gap.
 */
import { test, expect } from '@playwright/test';
import {
  openGift,
  disableAutoRotate,
  expectCleanDiagnostics,
  screenshot,
} from './helpers/gift.mjs';
import { POSE, makeGestureFeeder, feedFrames, readGestureState } from './helpers/hand.mjs';

async function openForGesture(page) {
  const session = await openGift(page, { settle: 600 });
  await disableAutoRotate(page);
  await page.waitForTimeout(150);
  return session;
}

async function feed(page, frames) {
  await feedFrames(page, frames);
}

function cursorPos(state) {
  return { x: parseFloat(state.cursor.left), y: parseFloat(state.cursor.top) };
}

test.describe('gesture logic (synthetic frames)', () => {
  test('open palm moving across frames rotates theta and ends the drag when the hand drops', async ({
    page,
  }) => {
    const { diag, origin } = await openForGesture(page);
    const feeder = makeGestureFeeder({ start: 10_000 });
    const start = await readGestureState(page);

    // Settle into the open-palm pose (75 ms debounce at standard sensitivity).
    await feed(page, feeder.sequence(POSE.open, 4, { wrist: [0.45, 0.66] }));
    const settled = await readGestureState(page);
    expect(settled.state.pose, 'open palm pose is recognised').toBe('open');
    expect(settled.state.chip).toBe('✋ 移动旋转 · 停稳散开');
    expect(settled.cursor.hidden, 'open palm uses drag, never the star cursor').toBe(true);
    expect(await page.evaluate(() => window.__giftTest.view.dragging), 'open palm holds a drag').toBe(true);

    // Move the hand right across the camera frame; the view mirrors it.
    await feed(
      page,
      feeder.sequence(POSE.open, 12, (index) => ({ wrist: [0.45 + index * 0.015, 0.66] })),
    );
    const moved = await readGestureState(page);
    expect(moved.state.pose).toBe('open');
    const delta = moved.theta - start.theta;
    expect(delta, 'open-palm movement rotates the tree').toBeGreaterThan(0.3);
    expect(delta, 'rotation is bounded per frame').toBeLessThan(1.4);

    // Drop the hand: after the 170 ms neutral debounce the drag is released.
    await feed(page, feeder.sequence(null, 8, { label: 'None' }));
    const ended = await readGestureState(page);
    expect(ended.state.pose, 'no hand -> neutral pose').toBe('none');
    expect(ended.state.chip).toBe('把手举到画面里');
    expect(await page.evaluate(() => window.__giftTest.view.dragging), 'drag released on neutral').toBe(false);
    expect(ended.cursor.hidden).toBe(true);

    expectCleanDiagnostics(diag, origin);
  });

  test('pinch pose moving up pulls the tree closer (radius/zoom decrease)', async ({ page }) => {
    const { diag, origin } = await openForGesture(page);
    const feeder = makeGestureFeeder({ start: 20_000 });
    const start = await readGestureState(page);
    expect(start.zoom).toBe(1);
    const baseDistance = await page.evaluate(() => window.__giftTest.view.baseDistance);

    // Settle into pinch (MediaPipe has no pinch label; derived from landmarks).
    await feed(page, feeder.sequence(POSE.pinch, 4, { wrist: [0.5, 0.72] }));
    // Raise the hand: wrist y decreases.
    await feed(
      page,
      feeder.sequence(POSE.pinch, 14, (index) => ({ wrist: [0.5, 0.72 - index * 0.012] })),
    );
    await page.waitForTimeout(700);
    const raised = await readGestureState(page);
    expect(raised.state.pose, 'pinch pose is recognised from landmarks').toBe('pinch');
    expect(raised.state.chip).toBe('🤏 抬高拉近 · 放低推远');
    expect(raised.cursor.hidden, 'pinch never shows the star cursor').toBe(true);
    expect(raised.zoom, 'raising a pinched hand zooms in').toBeLessThan(0.78);
    expect(raised.zoom).toBeGreaterThan(0.5);
    expect(raised.radius, 'camera radius is closer than the base framing').toBeLessThan(
      baseDistance * 0.9,
    );
    expect(raised.radius).toBeCloseTo(raised.zoom * baseDistance, 0);

    expectCleanDiagnostics(diag, origin);
  });

  test('pinch pose moving down pushes the tree away and clamps at ZOOM_MAX', async ({ page }) => {
    const { diag, origin } = await openForGesture(page);
    const feeder = makeGestureFeeder({ start: 30_000 });
    const start = await readGestureState(page);
    expect(start.zoom).toBe(1);

    await feed(page, feeder.sequence(POSE.pinch, 4, { wrist: [0.5, 0.52] }));
    // Lower the hand in two stages: first a measurable push-out, then the clamp.
    await feed(
      page,
      feeder.sequence(POSE.pinch, 8, (index) => ({ wrist: [0.5, 0.52 + index * 0.012] })),
    );
    await page.waitForTimeout(650);
    const lowered = await readGestureState(page);
    expect(lowered.state.pose).toBe('pinch');
    expect(lowered.zoom, 'lowering a pinched hand zooms out').toBeGreaterThan(1.12);
    expect(lowered.zoom).toBeLessThan(1.36);
    const baseDistance = await page.evaluate(() => window.__giftTest.view.baseDistance);
    expect(lowered.radius).toBeCloseTo(lowered.zoom * baseDistance, 0);

    await feed(
      page,
      feeder.sequence(POSE.pinch, 12, (index) => ({ wrist: [0.5, 0.61 + index * 0.012] })),
    );
    await page.waitForTimeout(700);
    const clamped = await readGestureState(page);
    expect(clamped.zoom, 'zoom-out clamps at 1.4 * baseDistance').toBeCloseTo(1.4, 5);
    expect(clamped.radius).toBeCloseTo(baseDistance * 1.4, 1);

    expectCleanDiagnostics(diag, origin);
  });

  test('pointing dwell on the wish star opens the wish dialog after ~0.8 s', async ({ page }) => {
    const { diag, origin } = await openForGesture(page);
    const star = await page.evaluate(() => window.__giftTest.scene.getScreenPoint('star'));
    expect(star.visible, 'star is on screen').toBe(true);
    const viewport = await page.evaluate(() => ({ width: innerWidth, height: innerHeight }));
    const indexTipTarget = { x: 1 - star.x / viewport.width, y: star.y / viewport.height };

    const feeder = makeGestureFeeder({ start: 40_000 });
    const frames = feeder.sequence(POSE.pointing, 45, { indexTipTarget });
    let firstCursor = null;
    let openedAt = null;
    let openState = null;

    for (const frame of frames) {
      await page.evaluate((f) => window.__giftTest.feedGesture(f), frame);
      const state = await readGestureState(page);
      if (state.state.pose === 'point' && !firstCursor) firstCursor = { at: frame.now, state };
      if (state.modal) {
        openedAt = frame.now;
        openState = state;
        break;
      }
    }

    expect(firstCursor, 'point pose with a visible cursor was reached').not.toBeNull();
    expect(firstCursor.state.cursor.hidden, 'star cursor is visible while pointing').toBe(false);
    const pos = cursorPos(firstCursor.state);
    expect(Math.abs(pos.x - star.x), 'cursor x follows the mirrored index fingertip').toBeLessThan(14);
    expect(Math.abs(pos.y - star.y), 'cursor y follows the index fingertip').toBeLessThan(14);
    expect(firstCursor.state.state.chip).toBe('☝ 停一下 · 许愿星');
    expect(firstCursor.state.modal, 'dialog is not open yet at dwell start').toBe(false);
    expect(parseFloat(firstCursor.state.cursor.dwell)).toBeLessThan(0.2);
    await screenshot(page, 'e2e-06-pointing.png');

    expect(openedAt, 'pointing dwell opens the wish dialog').not.toBeNull();
    const elapsedMs = openedAt - firstCursor.at;
    expect(elapsedMs, 'dwell threshold is about 0.8 s at standard sensitivity').toBeGreaterThan(700);
    expect(elapsedMs, 'dwell does not fire far later than 0.8 s').toBeLessThan(1_250);

    expect(openState.modal).toBe(true);
    await expect(page.locator('#wish-dialog')).toBeVisible();
    await page.waitForFunction(() => document.getElementById('wish-dialog').open === true);
    await expect(page.locator('#wish-input')).toBeFocused();
    // Opening the modal resets gesture visuals and pauses the view.
    expect(openState.cursor.hidden, 'cursor hides while the modal is open').toBe(true);
    expect(openState.state.pose, 'pose resets when the modal opens').toBe('none');
    expect((await readGestureState(page)).theta).toBe(openState.theta);

    await page.keyboard.press('Escape');
    await expect(page.locator('#wish-dialog')).toBeHidden();
    expect(await page.evaluate(() => window.__giftTest.director.foundCount)).toBe(0);

    expectCleanDiagnostics(diag, origin);
  });

  test('gesture control pauses behind a modal and the star cursor tracks/reset correctly', async ({
    page,
  }) => {
    const { diag, origin } = await openForGesture(page);
    const feeder = makeGestureFeeder({ start: 50_000 });

    // Open the wish dialog while gesture mode is "active", then feed open-palm
    // frames: they must be ignored by the modal pause.
    await page.evaluate(() => {
      void window.__giftTest.trigger('star');
    });
    await page.waitForFunction(() => document.getElementById('wish-dialog').open === true);
    const thetaBeforeModal = await page.evaluate(() => window.__giftTest.view.theta);
    await feed(
      page,
      feeder.sequence(POSE.open, 16, (index) => ({ wrist: [0.4 + index * 0.02, 0.66] })),
    );
    await page.waitForTimeout(200);
    const duringModal = await readGestureState(page);
    expect(duringModal.modal).toBe(true);
    expect(duringModal.theta, 'gesture frames are ignored while a dialog is open').toBeCloseTo(
      thetaBeforeModal,
      6,
    );
    expect(duringModal.cursor.hidden).toBe(true);
    expect(duringModal.state.pose, 'no gesture pose is entered behind a modal').toBe('none');
    // The pointer drag from open palm must not start behind the modal either.
    expect(await page.evaluate(() => window.__giftTest.view.dragging)).toBe(false);

    // Close the dialog; gesture input resumes. (Unarmed handshake: see file header.)
    await page.keyboard.press('Escape');
    await expect(page.locator('#wish-dialog')).toBeHidden();
    await page.waitForTimeout(150);
    const thetaAfterClose = await page.evaluate(() => window.__giftTest.view.theta);
    await feed(
      page,
      feeder.sequence(POSE.open, 16, (index) => ({ wrist: [0.4 + index * 0.02, 0.66] })),
    );
    await page.waitForTimeout(150);
    const resumed = await readGestureState(page);
    expect(resumed.state.pose, 'gesture input resumes after the dialog closes').toBe('open');
    expect(resumed.theta, 'open-palm drag works again after the modal').toBeGreaterThan(
      thetaAfterClose + 0.2,
    );

    // Now point at empty sky: cursor is visible but no hotspot is targeted.
    const emptyTarget = { x: 1 - 90 / 1280, y: 430 / 800 };
    const empty = await page.evaluate(
      (target) => {
        const p = { x: (1 - target.x) * innerWidth, y: target.y * innerHeight };
        return {
          pick: window.__giftTest.scene.pickAt(p.x, p.y, innerWidth, innerHeight),
          element: document.elementFromPoint(p.x, p.y)?.id || document.elementFromPoint(p.x, p.y)?.tagName,
        };
      },
      emptyTarget,
    );
    expect(empty.pick, 'empty sky is not a pickable hotspot').toBeNull();
    expect(empty.element, 'empty sky points at the WebGL canvas').toBe('scene');

    await feed(page, feeder.sequence(POSE.pointing, 12, { indexTipTarget: emptyTarget }));
    const pointingEmpty = await readGestureState(page);
    expect(pointingEmpty.state.pose).toBe('point');
    expect(pointingEmpty.cursor.hidden).toBe(false);
    expect(pointingEmpty.state.chip).toBe('☝ 用指尖对准挂饰');
    expect(pointingEmpty.cursor.dwell).toBe('0.000');
    expect(pointingEmpty.modal).toBe(false);
    const emptyPos = cursorPos(pointingEmpty);
    expect(Math.abs(emptyPos.x - 90), 'cursor maps the index fingertip through the mirror').toBeLessThan(25);
    expect(Math.abs(emptyPos.y - 430)).toBeLessThan(25);

    // Holding a steady point must not rotate the view.
    await feed(page, feeder.sequence(POSE.pointing, 10, { indexTipTarget: emptyTarget }));
    const pointingHeld = await readGestureState(page);
    expect(pointingHeld.theta, 'pointing does not rotate the view').toBeCloseTo(pointingEmpty.theta, 6);
    expect(pointingHeld.state.pose).toBe('point');

    // Hand lost: cursor hides and the pose returns to neutral after the debounce.
    await feed(page, feeder.sequence(null, 8, { label: 'None' }));
    const lost = await readGestureState(page);
    expect(lost.cursor.hidden, 'cursor hides when no hand is visible').toBe(true);
    expect(lost.state.pose).toBe('none');
    expect(lost.state.chip).toBe('把手举到画面里');
    expect(await page.evaluate(() => window.__giftTest.isModalOpen())).toBe(false);
    expect(await page.evaluate(() => window.__giftTest.director.foundCount)).toBe(0);

    expectCleanDiagnostics(diag, origin);
  });

  test('a fist held longer than ~1.2 s triggers snow; a shorter fist does not', async ({ page }) => {
    const { diag, origin } = await openForGesture(page);
    const feeder = makeGestureFeeder({ start: 60_000 });

    // Short fist (~0.6 s total): pose enters at ~110 ms, held ~0.45 s < 1.2 s.
    await feed(page, feeder.sequence(POSE.fist, 18, { wrist: [0.5, 0.66] }));
    const early = await readGestureState(page);
    expect(early.state.pose, 'fist pose recognised').toBe('fist');
    expect(early.state.chip).toBe('✊ 握紧，再等一小会儿');
    expect(early.progress.found.snow, 'short fist does not trigger snow').toBeUndefined();

    // Continue holding: the hold timer started when the pose was entered.
    await feed(page, feeder.sequence(POSE.fist, 26, { wrist: [0.5, 0.66] }));
    await page.waitForTimeout(200);
    const held = await readGestureState(page);
    expect(held.state.pose).toBe('fist');
    expect(held.progress.found.snow, 'fist held > 1.2 s triggers snow').toBe(true);
    expect(held.found).toBe(1);
    expect(await page.evaluate(() => window.__giftTest.director.progress.found)).toEqual({ snow: true });
    await screenshot(page, 'e2e-06-fist-snow.png');

    expectCleanDiagnostics(diag, origin);
  });

  test('victory sign triggers lights and cycles the palette; ILoveYou triggers hearts', async ({
    page,
  }) => {
    test.setTimeout(75_000);
    const { diag, origin } = await openForGesture(page);
    const feeder = makeGestureFeeder({ start: 70_000 });

    // --- Victory -> lights (rose -> champagne).
    expect(await page.evaluate(() => document.documentElement.dataset.palette)).toBe('rose');
    await feed(page, feeder.sequence(POSE.victory, 8, { wrist: [0.5, 0.66] }));
    await page.waitForFunction(() => window.__giftTest.director.progress.found.lights === true, null, {
      timeout: 3_000,
    });
    const victory = await readGestureState(page);
    expect(victory.state.pose).toBe('victory');
    expect(victory.state.chip).toBe('✌️ 保持 1.5 秒重播');
    expect(victory.progress.found.lights).toBe(true);
    expect(await page.evaluate(() => document.documentElement.dataset.palette)).toBe('champagne');
    expect(await page.evaluate(() => window.__giftTest.director.paletteIndex)).toBe(1);

    // Neutral, wait out the 1.3 s lights cooldown, then victory again -> aurora.
    await feed(page, feeder.sequence(null, 8, { label: 'None' }));
    await page.waitForTimeout(1500);
    await feed(page, feeder.sequence(POSE.victory, 8, { wrist: [0.5, 0.66] }));
    await page.waitForFunction(
      () => window.__giftTest.director.paletteIndex === 2,
      null,
      { timeout: 3_000 },
    );
    expect(await page.evaluate(() => document.documentElement.dataset.palette)).toBe('aurora');
    expect(await page.evaluate(() => window.__giftTest.director.foundCount), 'lights counts once').toBe(1);

    // --- ILoveYou -> hearts.
    await feed(page, feeder.sequence(null, 8, { label: 'None' }));
    await feed(page, feeder.sequence(POSE.ily, 8, { wrist: [0.5, 0.66] }));
    await page.waitForFunction(() => window.__giftTest.director.progress.found.hearts === true, null, {
      timeout: 3_000,
    });
    const ily = await readGestureState(page);
    expect(ily.state.pose).toBe('ily');
    expect(ily.state.chip).toBe('🤟 收到你的心意了');
    expect(ily.progress.found.hearts).toBe(true);
    expect(ily.progress.found.lights).toBe(true);
    expect(ily.found).toBe(2);

    expectCleanDiagnostics(diag, origin);
  });
});

test('still palm scatters, fist gathers and held victory replays',async({page})=>{
  await openForGesture(page);
  const feeder=makeGestureFeeder({start:90000});
  for(const pose of [POSE.open,POSE.fist,POSE.victory]){
    await feed(page,feeder.sequence(pose,62,{wrist:[.5,.66]}));
    if(pose===POSE.open){
      await page.waitForFunction(()=>__giftTest.scene.scatter===1);
      await page.waitForTimeout(500);
      expect(await page.evaluate(()=>__giftTest.scene.scatter)).toBe(1);
    }else if(pose===POSE.fist){
      await page.waitForFunction(()=>__giftTest.scene.scatter===0);
    }else expect(await page.evaluate(()=>__giftTest.scene.progress)).toBeLessThan(.5);
  }
});
