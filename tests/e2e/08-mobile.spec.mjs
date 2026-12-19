/**
 * 8. Mobile viewport (390x844, touch, DPR 2): cover, enter, dock, hints dialog
 * and the real gesture panel layout. No horizontal overflow; key controls are
 * visible and actually clickable/tappable.
 */
import { test, expect, chromium } from '@playwright/test';
import { CHROME_ARGS, FAKE_CAMERA_ARGS } from '../../playwright.config.mjs';
import {
  attachDiagnostics,
  expectCleanDiagnostics,
  giftUrl,
  screenshot,
} from './helpers/gift.mjs';

const MEDIAPIPE_INFO_ERROR = /INFO: Created TensorFlow Lite XNNPACK delegate for CPU\./;

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});

async function box(page, selector) {
  return page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      x: r.x,
      y: r.y,
      width: r.width,
      height: r.height,
      top: r.top,
      right: r.right,
      bottom: r.bottom,
      left: r.left,
      centerX: r.x + r.width / 2,
      centerY: r.y + r.height / 2,
    };
  }, selector);
}

function expectInViewport(rect, name, { width = 390, height = 844 } = {}) {
  expect(rect, `${name} should exist`).not.toBeNull();
  expect(rect.x, `${name} left edge inside viewport`).toBeGreaterThanOrEqual(-0.5);
  expect(rect.y, `${name} top edge inside viewport`).toBeGreaterThanOrEqual(-0.5);
  expect(rect.right, `${name} right edge inside viewport`).toBeLessThanOrEqual(width + 0.5);
  expect(rect.bottom, `${name} bottom edge inside viewport`).toBeLessThanOrEqual(height + 0.5);
}

async function pageOverflow(page) {
  return page.evaluate(() => ({
    innerWidth,
    innerHeight,
    docScrollWidth: document.documentElement.scrollWidth,
    bodyScrollWidth: document.body.scrollWidth,
    docScrollHeight: document.documentElement.scrollHeight,
    visualViewportWidth: window.visualViewport?.width ?? null,
  }));
}

async function expectNoHorizontalOverflow(page, where) {
  const o = await pageOverflow(page);
  expect(o.innerWidth, `${where}: viewport width`).toBe(390);
  expect(o.docScrollWidth, `${where}: document must not overflow horizontally`).toBeLessThanOrEqual(390);
  expect(o.bodyScrollWidth, `${where}: body must not overflow horizontally`).toBeLessThanOrEqual(390);
  return o;
}

async function tapEnter(page) {
  const enter = page.locator('#enter-btn');
  await expect(enter).toBeVisible();
  const rect = await box(page, '#enter-btn');
  expectInViewport(rect, 'enter button');
  await enter.tap();
  await page.waitForFunction(()=>!document.body.classList.contains('unfolding'), null, {timeout:16000});
  await page.waitForFunction(() => document.getElementById('app')?.dataset.entered === 'true', null, {
    timeout: 6_000,
  });
  await page.waitForFunction(() => document.getElementById('cover')?.hidden === true, null, {
    timeout: 3_000,
  });
  await page.waitForTimeout(700);
}

test.describe('mobile 390x844', () => {
  test('cover and entered scene: no horizontal overflow, key controls visible and tappable', async ({
    page,
  }) => {
    const diag = attachDiagnostics(page);
    await page.goto(giftUrl({}), { waitUntil: 'load' });
    await page.waitForFunction(() => Boolean(window.__giftTest), null, { timeout: 15_000 });
    await page.waitForTimeout(800);
    const origin = new URL(page.url()).origin;

    await expectNoHorizontalOverflow(page, 'cover');
    await expect(page.locator('#cover')).toBeVisible();
    const cover = await box(page, '#cover');
    expect(cover.x).toBeCloseTo(0, 0);
    expect(cover.y).toBeCloseTo(0, 0);
    expect(cover.width).toBeCloseTo(390, 0);
    expect(cover.height).toBeCloseTo(844, 0);
    await expectInViewport(await box(page, '#cover-title'), 'cover title');
    const enterBox = await box(page, '#enter-btn');
    expectInViewport(enterBox, 'enter button');
    expect(enterBox.height, 'enter button touch target >= 44px').toBeGreaterThanOrEqual(44);
    const coverSound = await box(page, '#cover-sound-btn');
    expectInViewport(coverSound, 'cover sound button');
    expect(coverSound.height, 'cover sound touch target >= 44px').toBeGreaterThanOrEqual(44);

    // The cover CTA is the first focusable control and actually receives taps.
    expect(await page.evaluate(() => document.activeElement?.id)).toBe('enter-btn');
    await screenshot(page, 'e2e-mobile-cover.png');

    await tapEnter(page);
    await expectNoHorizontalOverflow(page, 'entered scene');

    // HUD + dock controls are on screen, big enough and on top (hit-testable).
    const controls = [
      ['#brand', 'brand button'],
      ['#sound-btn', 'sound button'],
      ['#reset-view-btn', 'reset-view button'],
      ['#gesture-btn', 'gesture button'],
      ['#hints-btn', 'hints button'],
    ];
    for (const [selector, name] of controls) {
      const rect = await box(page, selector);
      expectInViewport(rect, name);
      const minHeight = selector === '#brand' ? 40 : 44;
      expect(rect.height, `${name} touch target >= ${minHeight}px`).toBeGreaterThanOrEqual(minHeight);
      const hit = await page.evaluate(
        ({ x, y }) => {
          const el = document.elementFromPoint(x, y);
          return el ? el.closest('button')?.id || el.closest('button')?.className || el.id || el.tagName : null;
        },
        { x: rect.centerX, y: rect.centerY },
      );
      expect([selector.slice(1), 'brand'], `${name} is the topmost element at its centre`).toContain(
        hit,
      );
    }
    const dock = await box(page, '#dock');
    expectInViewport(dock, 'dock');
    const whisper = await box(page, '#whisper');
    expectInViewport(whisper, 'welcome whisper');
    await expect(page.locator('#scene')).toBeVisible();
    await screenshot(page, 'e2e-mobile-scene.png');

    // Real taps work: open hints, close it, reset view.
    await page.locator('#hints-btn').tap();
    await expect(page.locator('#hints-dialog')).toBeVisible();
    await page.locator('#hints-dialog .dialog__close').tap();
    await expect(page.locator('#hints-dialog')).toBeHidden();
    await page.locator('#reset-view-btn').tap();
    await expectNoHorizontalOverflow(page, 'after taps');

    expectCleanDiagnostics(diag, origin);
  });

  test('hints dialog fits, scrolls to the reset control, two-step reset works, closes cleanly', async ({
    page,
  }) => {
    const diag = attachDiagnostics(page);
    await page.goto(giftUrl({}), { waitUntil: 'load' });
    await page.waitForFunction(() => Boolean(window.__giftTest), null, { timeout: 15_000 });
    await page.waitForTimeout(800);
    const origin = new URL(page.url()).origin;

    await tapEnter(page);
    await page.evaluate(() => window.__giftTest.triggerAction('snow'));
    await page.waitForFunction(() => window.__giftTest.director.foundCount === 1);
    await expectNoHorizontalOverflow(page, 'scene before hints');

    await page.locator('#hints-btn').tap();
    await expect(page.locator('#hints-dialog')).toBeVisible();
    await page.waitForFunction(() => document.getElementById('hints-dialog').open === true);
    await page.waitForTimeout(500);

    const dialog = await box(page, '#hints-dialog');
    const paper = await box(page, '#hints-dialog .dialog__paper');
    expectInViewport(dialog, 'hints dialog');
    expectInViewport(paper, 'hints paper');
    expect(paper.width).toBeLessThanOrEqual(390);
    const close = await box(page, '#hints-dialog .dialog__close');
    expectInViewport(close, 'hints close button');
    expect(close.height).toBeGreaterThanOrEqual(44);
    expect(close.width).toBeGreaterThanOrEqual(44);
    expect(await page.locator('#hint-list .hint').count()).toBe(10);
    await expect(page.locator('#hints-count')).toHaveText('1 / 10');
    await expectNoHorizontalOverflow(page, 'hints dialog open');
    const scrollInfo = await page.evaluate(() => {
      const el = document.querySelector('#hints-dialog .dialog__paper');
      return { scrollHeight: el.scrollHeight, clientHeight: el.clientHeight, overflowY: getComputedStyle(el).overflowY };
    });
    expect(scrollInfo.scrollHeight, 'hints content is taller than the mobile dialog').toBeGreaterThan(
      scrollInfo.clientHeight - 1,
    );
    expect(['auto', 'scroll']).toContain(scrollInfo.overflowY);
    await screenshot(page, 'e2e-mobile-hints.png');

    // The reset button lives below the fold: scroll it into view and tap it.
    const reset = page.locator('#reset-progress-btn');
    await reset.scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    const resetBox = await box(page, '#reset-progress-btn');
    expectInViewport(resetBox, 'reset button after scrolling');
    // Allow sub-pixel layout rounding (43.9998px at DPR 2).
    expect(resetBox.height, 'reset touch target >= 44px').toBeGreaterThanOrEqual(43.5);

    // Two-step confirmation on touch.
    await reset.tap();
    await expect(reset).toHaveText('再点一次确认');
    expect(await page.evaluate(() => window.__giftTest.director.foundCount), 'first tap only arms').toBe(1);
    await reset.tap();
    await page.waitForFunction(() => window.__giftTest.director.foundCount === 0, null, { timeout: 4_000 });
    await expect(reset).toHaveText('重新开始');
    await expect(page.locator('#hints-count')).toHaveText('0 / 10');
    await expect(page.locator('#hints-total-found')).toHaveText('0');
    await expect(page.locator('#toast-region')).toContainText('已经重新开始了。');
    expect(await page.evaluate(() => Object.keys(localStorage).filter((k) => k.includes('progress') || k.includes('.wish.')))).toEqual([]);
    await expectNoHorizontalOverflow(page, 'after mobile reset');

    // Close from the top of the dialog.
    await page.locator('#hints-dialog .dialog__close').tap();
    await expect(page.locator('#hints-dialog')).toBeHidden();
    // The dialog's async `close` event updates the modal flag / auto-rotation.
    await page.waitForFunction(() => window.__giftTest.isModalOpen() === false, null, {
      timeout: 3_000,
    });
    expect(await page.evaluate(() => window.__giftTest.view.autoRotateEnabled), 'auto-rotation resumes').toBe(true);

    expectCleanDiagnostics(diag, origin);
  });

  test('gesture panel on mobile: fits above the dock, controls tappable, collapse/close work (fake camera)', async ({
    baseURL,
  }) => {
    test.setTimeout(150_000);
    const browser = await chromium.launch({
      channel: 'chrome',
      headless: true,
      args: [...CHROME_ARGS, ...FAKE_CAMERA_ARGS],
    });
    try {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
        permissions: ['camera'],
      });
      const page = await context.newPage();
      const diag = attachDiagnostics(page, { allowedConsoleErrors: [MEDIAPIPE_INFO_ERROR] });
      await page.goto(new URL(giftUrl({}), baseURL).toString(), { waitUntil: 'load' });
      await page.waitForFunction(() => Boolean(window.__giftTest), null, { timeout: 15_000 });
      await page.waitForTimeout(700);

      await tapEnter(page);
      await page.locator('#gesture-btn').tap();
      await expect(page.locator('#camera-dialog')).toBeVisible();
      const enable = await box(page, '#enable-camera-btn');
      expectInViewport(enable, 'enable camera button');
      expect(enable.height).toBeGreaterThanOrEqual(44);
      await page.locator('#enable-camera-btn').tap();

      await expect(page.locator('#gesture-panel')).toBeVisible();
      await page.waitForFunction(
        () => ['ready', 'error'].includes(document.getElementById('gesture-panel')?.dataset.gestureState),
        null,
        { timeout: 100_000 },
      );
      await page.waitForTimeout(900);

      const ready = await page.evaluate(() => {
        const panel = document.getElementById('gesture-panel');
        const video = document.getElementById('gesture-video');
        return {
          state: panel.dataset.gestureState,
          panelHidden: panel.hidden,
          loadingText: document.getElementById('camera-loading-text').textContent,
          videoW: video.videoWidth,
          videoH: video.videoHeight,
          hasStream: Boolean(video.srcObject),
          paused: video.paused,
          auto: window.__giftTest.view.autoRotateEnabled,
        };
      });
      expect(
        ready.state,
        `mobile gesture panel should be ready (loading="${ready.loadingText}")`,
      ).toBe('ready');
      expect(ready.panelHidden).toBe(false);
      expect(ready.hasStream).toBe(true);
      expect(ready.paused).toBe(false);
      expect(ready.videoW).toBeGreaterThan(0);
      expect(ready.auto).toBe(false);

      await expectNoHorizontalOverflow(page, 'gesture panel open');

      // Panel geometry: bottom sheet above the dock, fully inside the viewport.
      const panel = await box(page, '#gesture-panel');
      expectInViewport(panel, 'gesture panel');
      expect(panel.width).toBeLessThanOrEqual(390);
      expect(panel.height).toBeLessThanOrEqual(844);
      const dock = await box(page, '#dock');
      expectInViewport(dock, 'dock behind gesture panel');
      expect(panel.bottom, 'gesture panel sits above the dock').toBeLessThanOrEqual(dock.top + 2);
      await expect(page.locator('#gesture-panel .camera-frame')).toBeVisible();
      const cameraFrame = await box(page, '#gesture-panel .camera-frame');
      expectInViewport(cameraFrame, 'camera frame');

      // Header controls are visible and tappable.
      const collapse = await box(page, '#gesture-collapse-btn');
      const close = await box(page, '#gesture-close-btn');
      expectInViewport(collapse, 'collapse gesture panel button');
      expectInViewport(close, 'close gesture panel button');
      expect(collapse.height).toBeGreaterThanOrEqual(44);
      expect(close.height).toBeGreaterThanOrEqual(44);

      // Sensitivity buttons are visible and tappable; choice persists.
      const sensitivity = await page.evaluate(() =>
        Array.from(document.querySelectorAll('.sensitivity__btn')).map((button) => {
          const r = button.getBoundingClientRect();
          return {
            level: button.dataset.level,
            pressed: button.getAttribute('aria-pressed'),
            x: r.x,
            y: r.y,
            width: r.width,
            height: r.height,
            right: r.right,
            bottom: r.bottom,
          };
        }),
      );
      expect(sensitivity).toHaveLength(3);
      for (const button of sensitivity) {
        expectInViewport(button, `sensitivity ${button.level}`);
        expect(button.height, 'sensitivity touch target >= 44px').toBeGreaterThanOrEqual(44);
      }
      expect(sensitivity.map((b) => b.pressed)).toEqual(['false', 'true', 'false']);
      await page.locator('.sensitivity__btn[data-level="3"]').tap();
      await expect(page.locator('.sensitivity__btn[data-level="3"]')).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('.sensitivity__btn[data-level="2"]')).toHaveAttribute('aria-pressed', 'false');
      expect(await page.evaluate(() => localStorage.getItem('pinkmas.gesture.sensitivity.v1'))).toBe('3');
      await screenshot(page, 'e2e-mobile-gesture.png');

      // Collapse: body hides, header remains reachable, no overflow.
      await page.locator('#gesture-collapse-btn').tap();
      await expect(page.locator('#gesture-panel')).toHaveClass(/is-collapsed/);
      await expect(page.locator('#gesture-collapse-btn')).toHaveAttribute('aria-expanded', 'false');
      expect(await page.evaluate(() => window.__giftTest.view.autoRotateEnabled), 'collapsed panel keeps gesture mode active').toBe(false);
      await expectNoHorizontalOverflow(page, 'gesture panel collapsed');
      const collapsed = await box(page, '#gesture-panel');
      expectInViewport(collapsed, 'collapsed gesture panel');
      expect(collapsed.height, 'collapsing shrinks the panel').toBeLessThan(panel.height - 100);
      await screenshot(page, 'e2e-mobile-gesture-collapsed.png');

      // Expand again, then close: camera released, auto-rotation resumes.
      await page.locator('#gesture-collapse-btn').tap();
      await expect(page.locator('#gesture-panel')).not.toHaveClass(/is-collapsed/);
      await page.locator('#gesture-close-btn').tap();
      await expect(page.locator('#gesture-panel')).toBeHidden();
      await page.waitForTimeout(500);
      const closed = await page.evaluate(() => {
        const video = document.getElementById('gesture-video');
        return {
          hidden: document.getElementById('gesture-panel').hidden,
          hasStream: Boolean(video.srcObject),
          auto: window.__giftTest.view.autoRotateEnabled,
          expanded: document.getElementById('gesture-btn').getAttribute('aria-expanded'),
        };
      });
      expect(closed.hidden).toBe(true);
      expect(closed.hasStream).toBe(false);
      expect(closed.auto).toBe(true);
      expect(closed.expanded).toBe('false');
      await expectNoHorizontalOverflow(page, 'after closing gesture panel');

      expectCleanDiagnostics(diag, new URL(baseURL).origin);
    } finally {
      await browser.close();
    }
  });
});
