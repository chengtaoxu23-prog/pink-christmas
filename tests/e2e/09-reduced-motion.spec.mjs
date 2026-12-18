/**
 * 9. Reduced-motion smoke test: the app still works (enter, drag, zoom, reset,
 * dialogs, hotspots) while idle auto-rotation, camera shake and UI animations
 * are disabled. Also verifies the runtime `prefers-reduced-motion` listener.
 */
import { test, expect } from '@playwright/test';
import {
  attachDiagnostics,
  openGift,
  enterGift,
  readGiftState,
  waitForViewReset,
  activateHotspotWithKeyboard,
  expectCleanDiagnostics,
  DEFAULT_VIEW,
} from './helpers/gift.mjs';

test.use({ reducedMotion: 'reduce' });

test.describe('reduced motion', () => {
  test('app works with reduced motion: auto-rotation off, drag/zoom/reset and dialogs still respond', async ({
    page,
  }) => {
    const diag = attachDiagnostics(page);
    await page.goto('/?test=1&quality=high', { waitUntil: 'load' });
    await page.waitForFunction(() => Boolean(window.__giftTest), null, { timeout: 15_000 });
    await page.waitForTimeout(500);
    const origin = new URL(page.url()).origin;

    const pre = await page.evaluate(() => ({
      media: matchMedia('(prefers-reduced-motion: reduce)').matches,
      reduced: window.__giftTest.view.reducedMotion,
      sceneReduced: window.__giftTest.scene.reducedMotion,
      fxReduced: window.__giftTest.fx.reducedMotion,
      auto: window.__giftTest.view.autoRotateEnabled,
      theta: window.__giftTest.view.theta,
    }));
    expect(pre.media, 'Playwright context should emulate reduce').toBe(true);
    expect(pre.reduced, 'view controller receives reduced motion').toBe(true);
    expect(pre.sceneReduced, 'scene receives reduced motion').toBe(true);
    expect(pre.fxReduced, 'particle FX receives reduced motion').toBe(true);
    expect(pre.auto, 'auto-rotation is off before entering').toBe(false);

    // Enter is faster under reduced motion (60ms instead of the 950ms cover exit).
    const started = Date.now();
    await enterGift(page);
    const enterMs = Date.now() - started;
    expect(enterMs, 'reduced-motion cover exit is close to instant').toBeLessThan(800);

    const state = await readGiftState(page);
    expect(state.entered).toBe(true);
    expect(state.view.auto, 'auto-rotation stays disabled after entering').toBe(false);
    expect(state.view.autoRotating).toBe(false);

    // Idle for 1.6 s: theta must not drift at all.
    const a1 = await page.evaluate(() => ({ theta: window.__giftTest.view.theta, autoRotating: window.__giftTest.view.autoRotating }));
    await page.waitForTimeout(1600);
    const a2 = await page.evaluate(() => ({ theta: window.__giftTest.view.theta, autoRotating: window.__giftTest.view.autoRotating }));
    expect(a2.autoRotating).toBe(false);
    expect(Math.abs(a2.theta - a1.theta), 'no idle auto-rotation under reduced motion').toBeLessThan(1e-6);

    // The scene is still rendering.
    expect(await page.evaluate(() => window.__giftTest.scene.renderer.info.render.frame)).toBeGreaterThan(0);

    // Drag still rotates the view.
    await page.mouse.move(640, 300);
    await page.mouse.down();
    await page.mouse.move(840, 300, { steps: 10 });
    await page.mouse.up();
    await page.waitForTimeout(150);
    const dragged = await page.evaluate(() => ({ theta: window.__giftTest.view.theta, phi: window.__giftTest.view.phi }));
    expect(dragged.theta, 'direct drag remains responsive').toBeLessThan(a2.theta - 0.85);

    // Wheel zoom still works.
    await page.mouse.move(640, 400);
    await page.mouse.wheel(0, -300);
    await page.waitForTimeout(600);
    const zoomed = await page.evaluate(() => ({
      zoom: window.__giftTest.view.zoomFactor,
      theta: window.__giftTest.view.theta,
      phi: window.__giftTest.view.phi,
    }));
    expect(zoomed.zoom, 'wheel zoom still works').toBeLessThan(0.9);

    // Reset snaps immediately (no 0.9 s tween).
    await page.keyboard.press('r');
    await page.waitForFunction(
      () => {
        const v = window.__giftTest.view;
        return (
          Math.abs(v.theta - v.initialTheta) < 1e-6 &&
          Math.abs(v.phi - v.initialPhi) < 1e-6 &&
          Math.abs(v.zoomFactor - 1) < 1e-6
        );
      },
      null,
      { timeout: 1_500 },
    );
    await waitForViewReset(page, 1_500);
    const reset = await page.evaluate(() => {
      const v = window.__giftTest.view;
      return { theta: v.theta, phi: v.phi, zoom: v.zoomFactor, radius: v.radius, base: v.baseDistance };
    });
    expect(reset.theta).toBeCloseTo(DEFAULT_VIEW.theta, 3);
    expect(reset.phi).toBeCloseTo(DEFAULT_VIEW.phi, 3);
    expect(reset.zoom).toBe(1);
    expect(reset.radius).toBeCloseTo(reset.base, 2);

    // Dialogs still open/close; entrance animations are disabled.
    await page.locator('#hints-btn').click();
    await expect(page.locator('#hints-dialog')).toBeVisible();
    const anim = await page.evaluate(
      () => getComputedStyle(document.querySelector('#hints-dialog .dialog__paper')).animationName,
    );
    expect(anim, 'dialog paper animation is disabled under reduced motion').toBe('none');
    await page.keyboard.press('Escape');
    await expect(page.locator('#hints-dialog')).toBeHidden();

    // Hotspot activation works and snow does not shake the camera.
    await activateHotspotWithKeyboard(page, 'globe');
    await page.waitForFunction(() => window.__giftTest.director.progress.found.snow === true, null, {
      timeout: 3_000,
    });
    expect(
      await page.evaluate(() => window.__giftTest.view._shakeAmount ?? 0),
      'camera shake is ignored under reduced motion',
    ).toBe(0);

    expectCleanDiagnostics(diag, origin);
  });

  test('changing prefers-reduced-motion at runtime toggles auto-rotation', async ({ page }) => {
    const { diag, origin } = await openGift(page, { settle: 500 });
    const before = await page.evaluate(() => ({
      reduced: window.__giftTest.view.reducedMotion,
      auto: window.__giftTest.view.autoRotateEnabled,
      theta: window.__giftTest.view.theta,
    }));
    expect(before.reduced).toBe(true);
    expect(before.auto).toBe(false);

    // User turns reduced motion off: the media-query listener re-enables auto-rotate.
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.waitForFunction(() => window.__giftTest.view.reducedMotion === false, null, { timeout: 3_000 });
    await page.waitForTimeout(300);
    const enabled = await page.evaluate(() => ({
      reduced: window.__giftTest.view.reducedMotion,
      auto: window.__giftTest.view.autoRotateEnabled,
      theta: window.__giftTest.view.theta,
    }));
    expect(enabled.auto, 'auto-rotation re-enabled when reduce is turned off').toBe(true);
    await page.waitForTimeout(900);
    const rotating = await page.evaluate(() => ({
      theta: window.__giftTest.view.theta,
      autoRotating: window.__giftTest.view.autoRotating,
    }));
    expect(rotating.autoRotating).toBe(true);
    expect(rotating.theta).toBeGreaterThan(enabled.theta + 0.01);

    // And turning it back on stops auto-rotation again.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForFunction(() => window.__giftTest.view.reducedMotion === true, null, { timeout: 3_000 });
    await page.waitForTimeout(300);
    const stopped = await page.evaluate(() => ({
      auto: window.__giftTest.view.autoRotateEnabled,
      autoRotating: window.__giftTest.view.autoRotating,
      theta: window.__giftTest.view.theta,
    }));
    expect(stopped.auto).toBe(false);
    expect(stopped.autoRotating).toBe(false);
    await page.waitForTimeout(900);
    const still = await page.evaluate(() => window.__giftTest.view.theta);
    expect(Math.abs(still - stopped.theta), 'auto-rotation stops immediately').toBeLessThan(1e-6);

    expectCleanDiagnostics(diag, origin);
  });
});
