/**
 * 2. Scene rendering and view controls: drag, wheel, two-finger pinch, reset,
 * keyboard arrows / +/- / R, and idle auto-rotation.
 *
 * Auto-rotation is disabled with the public `view.setAutoRotate(false)` hook
 * for deterministic drag/zoom/keyboard assertions; the first test verifies
 * auto-rotation itself.
 */
import { test, expect } from '@playwright/test';
import {
  openGift,
  disableAutoRotate,
  waitForViewReset,
  readGiftState,
  expectCleanDiagnostics,
  DEFAULT_VIEW,
} from './helpers/gift.mjs';

async function view(page) {
  return page.evaluate(() => {
    const v = window.__giftTest.view;
    return {
      theta: v.theta,
      phi: v.phi,
      radius: v.radius,
      base: v.baseDistance,
      zoom: v.zoomFactor,
      auto: v.autoRotateEnabled,
      autoRotating: v.autoRotating,
      dragging: v.dragging,
    };
  });
}

test.describe('scene view controls', () => {
  test('scene renders after entering and idle auto-rotation starts', async ({ page }) => {
    const { diag, origin } = await openGift(page, { settle: 600 });

    const before = await view(page);
    expect(before.auto, 'auto-rotate should be enabled after entering').toBe(true);
    // Entering starts a short reveal (intro close-up 0.84 -> full framing), and
    // idle auto-rotation only starts once the view has been idle for 2.5 s.
    await page.waitForFunction(() => window.__giftTest.view.autoRotating === true, null, {
      timeout: 6_000,
    });
    const rotatingFrom = await view(page);
    await page.waitForTimeout(1000);
    const after = await view(page);
    expect(after.autoRotating, 'idle auto-rotation should be running').toBe(true);
    const delta = after.theta - rotatingFrom.theta;
    expect(delta, 'idle auto-rotation advances theta (~0.035 rad/s)').toBeGreaterThan(0.015);
    expect(delta, 'idle auto-rotation stays slow').toBeLessThan(0.12);

    const canvas = await page.evaluate(() => {
      const c = document.getElementById('scene');
      const r = c.getBoundingClientRect();
      const fx = document.getElementById('fx');
      const fr = fx.getBoundingClientRect();
      return {
        visible: r.width > 0 && r.height > 0,
        coversViewport: Math.abs(r.width - innerWidth) <= 2 && Math.abs(r.height - innerHeight) <= 2,
        fxCoversViewport: Math.abs(fr.width - innerWidth) <= 2 && Math.abs(fr.height - innerHeight) <= 2,
      };
    });
    expect(canvas.visible).toBe(true);
    expect(canvas.coversViewport, 'WebGL canvas fills the viewport').toBe(true);
    expect(canvas.fxCoversViewport, 'particle FX canvas fills the viewport').toBe(true);

    expectCleanDiagnostics(diag, origin);
  });

  test('mouse drag rotates theta and vertical drag tilts phi within its clamp', async ({ page }) => {
    const { diag, origin } = await openGift(page);
    await disableAutoRotate(page);
    await page.waitForTimeout(150);

    const start = await view(page);
    await page.mouse.move(640, 300);
    await page.mouse.down();
    await page.mouse.move(840, 300, { steps: 12 });
    await page.mouse.up();
    await page.waitForTimeout(250);
    const rotated = await view(page);

    // Dragging 200px right maps to theta -= 200 * 1.55 * 0.0052 = -1.612 rad (plus inertia).
    expect(rotated.theta, 'horizontal drag rotates theta').toBeLessThan(start.theta - 0.85);
    expect(Math.abs(rotated.phi - start.phi), 'horizontal drag leaves phi alone').toBeLessThan(0.02);
    expect(rotated.dragging, 'drag ended on pointerup').toBe(false);

    // Vertical drag down: phi -= dy * 0.0034, clamped at PHI_MIN = 1.24.
    const beforeDown = await view(page);
    await page.mouse.move(640, 300);
    await page.mouse.down();
    await page.mouse.move(640, 650, { steps: 12 });
    await page.mouse.up();
    await page.waitForTimeout(250);
    const down = await view(page);
    expect(down.phi, 'dragging down lowers phi to the PHI_MIN clamp').toBeCloseTo(1.24, 2);
    expect(down.phi).toBeLessThanOrEqual(1.62 + 1e-6);
    expect(Number.isFinite(beforeDown.theta)).toBe(true);

    // Vertical drag up: phi clamped at PHI_MAX = 1.62.
    await page.mouse.move(640, 500);
    await page.mouse.down();
    await page.mouse.move(640, 100, { steps: 12 });
    await page.mouse.up();
    await page.waitForTimeout(250);
    const up = await view(page);
    expect(up.phi, 'dragging up raises phi to the PHI_MAX clamp').toBeCloseTo(1.62, 2);
    expect(up.theta, 'vertical drag keeps theta stable').toBeCloseTo(down.theta, 2);

    expectCleanDiagnostics(diag, origin);
  });

  test('wheel zooms in/out smoothly and clamps to [0.58, 1.4]', async ({ page }) => {
    const { diag, origin } = await openGift(page);
    await disableAutoRotate(page);
    await page.waitForTimeout(150);

    const start = await view(page);
    expect(start.zoom).toBe(1);

    await page.mouse.move(640, 400);
    await page.mouse.wheel(0, -300);
    await page.waitForTimeout(650);
    const zoomedIn = await view(page);
    // exp(-180 * 0.0019) ≈ 0.7103
    expect(zoomedIn.zoom, 'wheel up zooms in').toBeLessThan(0.9);
    expect(zoomedIn.zoom).toBeGreaterThan(0.7);
    expect(zoomedIn.radius, 'radius eases toward zoomFactor * baseDistance').toBeCloseTo(
      zoomedIn.zoom * zoomedIn.base,
      0,
    );

    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(650);
    const zoomedOut = await view(page);
    expect(zoomedOut.zoom, 'wheel down zooms back out').toBeGreaterThan(zoomedIn.zoom + 0.1);
    expect(zoomedOut.radius).toBeCloseTo(zoomedOut.zoom * zoomedOut.base, 0);

    // Push to the near clamp.
    for (let i = 0; i < 4; i += 1) await page.mouse.wheel(0, -5000);
    await page.waitForFunction(() => Math.abs(window.__giftTest.view.radius - window.__giftTest.view.baseDistance * 0.58) < 0.05, null, { timeout: 4_000 });
    const near = await view(page);
    expect(near.zoom, 'zoom-in clamp is 0.58').toBeCloseTo(0.58, 5);
    expect(near.radius).toBeCloseTo(near.base * 0.58, 1);

    // Push to the far clamp.
    for (let i = 0; i < 8; i += 1) await page.mouse.wheel(0, 5000);
    await page.waitForFunction(() => Math.abs(window.__giftTest.view.radius - window.__giftTest.view.baseDistance * 1.4) < 0.05, null, { timeout: 4_000 });
    const far = await view(page);
    expect(far.zoom, 'zoom-out clamp is 1.4').toBeCloseTo(1.4, 5);
    expect(far.radius).toBeCloseTo(far.base * 1.4, 1);

    expectCleanDiagnostics(diag, origin);
  });

  test('two-finger touch pinch zooms without rotating', async ({ page }) => {
    const { diag, origin } = await openGift(page);
    await disableAutoRotate(page);
    await page.waitForTimeout(150);
    const start = await view(page);

    // Two synthetic touch pointers moving apart (100px -> 180px): the app's
    // canvas pointer handlers treat the distance ratio as a zoom factor.
    await page.evaluate(() => {
      const canvas = document.getElementById('scene');
      const make = (type, id, x, y) =>
        new PointerEvent(type, {
          pointerId: id,
          pointerType: 'touch',
          isPrimary: id === 51,
          clientX: x,
          clientY: y,
          bubbles: true,
          cancelable: true,
          button: 0,
          buttons: type === 'pointerup' || type === 'pointercancel' ? 0 : 1,
        });
      const fire = (event) => canvas.dispatchEvent(event);
      fire(make('pointerdown', 51, 560, 400));
      fire(make('pointerdown', 52, 660, 400));
      let left = 560;
      let right = 660;
      for (let i = 0; i < 8; i += 1) {
        left -= 5;
        right += 5;
        fire(make('pointermove', 51, left, 400));
        fire(make('pointermove', 52, right, 400));
      }
      fire(make('pointerup', 51, left, 400));
      fire(make('pointerup', 52, right, 400));
    });
    await page.waitForTimeout(700);
    const pinched = await view(page);
    // 100px -> 180px spread: zoom = 100/180 = 0.555..., clamped to 0.58.
    expect(pinched.zoom, 'pinching fingers apart zooms in').toBeCloseTo(0.58, 5);
    expect(pinched.radius).toBeCloseTo(pinched.base * 0.58, 1);
    expect(pinched.theta, 'pinch gesture must not rotate the camera').toBeCloseTo(start.theta, 5);
    expect(pinched.phi).toBeCloseTo(start.phi, 5);

    // And pinching together zooms back out (180px -> 100px).
    await page.evaluate(() => {
      const canvas = document.getElementById('scene');
      const make = (type, id, x, y) =>
        new PointerEvent(type, {
          pointerId: id,
          pointerType: 'touch',
          isPrimary: id === 61,
          clientX: x,
          clientY: y,
          bubbles: true,
          cancelable: true,
          button: 0,
          buttons: type === 'pointerup' || type === 'pointercancel' ? 0 : 1,
        });
      const fire = (event) => canvas.dispatchEvent(event);
      fire(make('pointerdown', 61, 480, 400));
      fire(make('pointerdown', 62, 680, 400));
      let left = 480;
      let right = 680;
      for (let i = 0; i < 10; i += 1) {
        left += 8;
        right -= 8;
        fire(make('pointermove', 61, left, 400));
        fire(make('pointermove', 62, right, 400));
      }
      fire(make('pointerup', 61, left, 400));
      fire(make('pointerup', 62, right, 400));
    });
    await page.waitForTimeout(700);
    const spread = await view(page);
    expect(spread.zoom, 'pinching fingers together zooms out').toBeGreaterThan(pinched.zoom + 0.15);
    expect(spread.radius).toBeCloseTo(spread.zoom * spread.base, 0);

    expectCleanDiagnostics(diag, origin);
  });

  test('keyboard: arrows orbit, + and - zoom, R resets', async ({ page }) => {
    const { diag, origin } = await openGift(page);
    await disableAutoRotate(page);
    await page.waitForTimeout(150);

    const start = await view(page);
    await page.keyboard.down('ArrowRight');
    await page.waitForTimeout(400);
    await page.keyboard.up('ArrowRight');
    await page.waitForTimeout(120);
    const right = await view(page);
    expect(right.theta, 'ArrowRight rotates the tree').toBeLessThan(start.theta - 0.6);

    await page.keyboard.down('ArrowDown');
    await page.waitForTimeout(160);
    await page.keyboard.up('ArrowDown');
    await page.waitForTimeout(120);
    const down = await view(page);
    expect(down.phi, 'ArrowDown lowers the camera toward the PHI_MIN clamp').toBeLessThan(
      right.phi - 0.06,
    );
    expect(down.phi).toBeGreaterThanOrEqual(1.24 - 1e-6);

    await page.keyboard.down('ArrowUp');
    await page.waitForTimeout(120);
    await page.keyboard.up('ArrowUp');
    await page.waitForTimeout(120);
    const up = await view(page);
    expect(up.phi, 'ArrowUp raises the camera').toBeGreaterThan(down.phi + 0.04);

    // '+' zooms in (factor 0.9), '-' zooms out (factor 1.1).
    await page.keyboard.press('+');
    await page.waitForTimeout(600);
    const plus = await view(page);
    expect(plus.zoom, '+ zooms in by 0.9').toBeCloseTo(0.9, 2);
    await page.keyboard.press('-');
    await page.waitForTimeout(600);
    const minus = await view(page);
    expect(minus.zoom, '- zooms out by 1.1 (0.99 total)').toBeCloseTo(0.99, 2);

    // R returns to the initial framing (theta, phi, base distance, zoom 1).
    await page.keyboard.press('r');
    await waitForViewReset(page);
    const reset = await view(page);
    expect(reset.theta).toBeCloseTo(DEFAULT_VIEW.theta, 2);
    expect(reset.phi).toBeCloseTo(DEFAULT_VIEW.phi, 2);
    expect(reset.zoom).toBeCloseTo(1, 5);
    expect(reset.radius).toBeCloseTo(reset.base, 1);

    // Uppercase R works too.
    await page.mouse.move(640, 300);
    await page.mouse.down();
    await page.mouse.move(500, 300, { steps: 6 });
    await page.mouse.up();
    await page.waitForTimeout(200);
    const moved = await view(page);
    expect(Math.abs(moved.theta - DEFAULT_VIEW.theta)).toBeGreaterThan(0.3);
    await page.keyboard.press('R');
    await waitForViewReset(page);
    const resetUpper = await view(page);
    expect(resetUpper.theta).toBeCloseTo(DEFAULT_VIEW.theta, 2);

    expectCleanDiagnostics(diag, origin);
  });

  test('reset-view button returns to the initial framing after drag + wheel', async ({ page }) => {
    const { diag, origin } = await openGift(page);
    // Auto-rotation stays enabled here so we can also verify it resumes after
    // the interaction/idle window following a reset.

    await page.mouse.move(640, 300);
    await page.mouse.down();
    await page.mouse.move(900, 420, { steps: 10 });
    await page.mouse.up();
    await page.mouse.wheel(0, -400);
    await page.waitForTimeout(500);

    const moved = await view(page);
    expect(Math.abs(moved.theta - DEFAULT_VIEW.theta)).toBeGreaterThan(0.5);
    expect(moved.zoom).toBeLessThan(0.9);

    await page.locator('#reset-view-btn').click();
    await waitForViewReset(page);
    const reset = await view(page);
    expect(reset.theta).toBeCloseTo(DEFAULT_VIEW.theta, 2);
    expect(reset.phi).toBeCloseTo(DEFAULT_VIEW.phi, 2);
    expect(reset.zoom).toBeCloseTo(1, 5);
    expect(reset.radius).toBeCloseTo(reset.base, 1);

    // Auto-rotation is re-enabled after the interaction settles (idle 2.5s).
    await page.waitForTimeout(3000);
    const afterIdle = await readGiftState(page);
    expect(afterIdle.view.auto, 'auto-rotate stays enabled after reset').toBe(true);
    const idleTheta = afterIdle.view.theta;
    await page.waitForTimeout(800);
    const later = await view(page);
    expect(later.autoRotating).toBe(true);
    expect(later.theta).toBeGreaterThan(idleTheta + 0.01);

    expectCleanDiagnostics(diag, origin);
  });
});
