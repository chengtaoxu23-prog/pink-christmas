/**
 * 7. Fake-camera smoke test.
 *
 * Launches its own Chrome with Chromium's fake media device and camera
 * permission granted, walks the real gesture onboarding dialog, waits for the
 * self-hosted MediaPipe model + WASM to initialise, and verifies the panel
 * reaches `ready`, the video is live, no camera is leaked on close, and no
 * application errors occur.
 *
 * Console-error policy: MediaPipe's TFLite runtime prints one informational
 * line via console.error on CPU fallback:
 *   "INFO: Created TensorFlow Lite XNNPACK delegate for CPU."
 * That single third-party line is explicitly allowlisted (and reported in
 * BUG_REPORT.md as low-severity console noise). Everything else is a failure.
 */
import { test, expect, chromium } from '@playwright/test';
import { CHROME_ARGS, FAKE_CAMERA_ARGS } from '../../playwright.config.mjs';
import {
  attachDiagnostics,
  expectCleanDiagnostics,
  screenshot,
} from './helpers/gift.mjs';

const MEDIAPIPE_INFO_ERROR = /INFO: Created TensorFlow Lite XNNPACK delegate for CPU\./;

test.describe('fake camera gesture smoke', () => {
  test('camera + model initialise to ready, no crash, camera released on close', async ({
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
        viewport: { width: 1280, height: 800 },
        permissions: ['camera'],
      });
      const page = await context.newPage();
      const diag = attachDiagnostics(page, {
        allowedConsoleErrors: [MEDIAPIPE_INFO_ERROR],
      });

      await page.goto(new URL('/?test=1&quality=high', baseURL).toString(), {
        waitUntil: 'load',
      });
      await page.waitForFunction(() => Boolean(window.__giftTest), null, { timeout: 15_000 });
      await page.locator('#enter-btn').click();
      await page.waitForFunction(() => document.getElementById('app')?.dataset.entered === 'true', null, {
        timeout: 6_000,
      });
      await page.waitForTimeout(300);

      // Walk the real gesture onboarding flow.
      await page.locator('#gesture-btn').click();
      await expect(page.locator('#camera-dialog')).toBeVisible();
      await expect(page.locator('#camera-dialog')).toContainText('把手伸给这棵树');
      await page.locator('#enable-camera-btn').click();

      // The panel opens immediately in loading state; model + camera start.
      await expect(page.locator('#gesture-panel')).toBeVisible();
      await page.waitForFunction(
        () => document.getElementById('gesture-panel')?.dataset.gestureState === 'loading',
        null,
        { timeout: 5_000 },
      );
      expect(await page.evaluate(() => window.__giftTest.view.autoRotateEnabled), 'auto-rotation pauses while gesture mode starts').toBe(false);

      // Wait for the local ~8 MB model + WASM runtime to initialise.
      await page.waitForFunction(
        () => ['ready', 'error'].includes(document.getElementById('gesture-panel')?.dataset.gestureState),
        null,
        { timeout: 100_000 },
      );
      // Wait for the loading overlay's 0.4 s fade to finish instead of relying
      // on a fixed delay; parallel workers can stretch that transition.
      await page.waitForFunction(
        () => getComputedStyle(document.getElementById('camera-loading')).visibility === 'hidden',
        null,
        { timeout: 4_000 },
      );

      const state = await page.evaluate(() => {
        const panel = document.getElementById('gesture-panel');
        const video = document.getElementById('gesture-video');
        const loading = document.getElementById('camera-loading');
        const loadingStyle = getComputedStyle(loading);
        return {
          gestureState: panel.dataset.gestureState,
          panelHidden: panel.hidden,
          chip: document.getElementById('gesture-chip').textContent,
          loadingText: document.getElementById('camera-loading-text').textContent,
          loadingVisibility: loadingStyle.visibility,
          loadingOpacity: loadingStyle.opacity,
          video: {
            width: video.videoWidth,
            height: video.videoHeight,
            readyState: video.readyState,
            paused: video.paused,
            hasStream: Boolean(video.srcObject),
          },
          autoRotate: window.__giftTest.view.autoRotateEnabled,
          gesture: window.__giftTest.getGestureState(),
          gestureBtnExpanded: document.getElementById('gesture-btn').getAttribute('aria-expanded'),
          cameraDialogOpen: document.getElementById('camera-dialog').open,
          panelRect: (() => {
            const r = panel.getBoundingClientRect();
            return { x: r.x, y: r.y, width: r.width, height: r.height };
          })(),
        };
      });

      expect(
        state.gestureState,
        `gesture panel should become ready (loadingText="${state.loadingText}", consoleErrors=${JSON.stringify(diag.consoleErrors)})`,
      ).toBe('ready');
      expect(state.panelHidden).toBe(false);
      expect(state.cameraDialogOpen, 'camera dialog closes when enabling').toBe(false);
      // Fake camera stream is live and decoded.
      expect(state.video.hasStream, 'camera stream attached to <video>').toBe(true);
      expect(state.video.paused, 'video plays').toBe(false);
      expect(state.video.width).toBeGreaterThan(0);
      expect(state.video.height).toBeGreaterThan(0);
      expect(state.video.readyState).toBeGreaterThanOrEqual(2);
      // Loading overlay is hidden once ready.
      expect(state.loadingVisibility).toBe('hidden');
      expect(state.loadingOpacity).toBe('0');
      // Gesture mode owns the session and pauses auto-rotation.
      expect(state.autoRotate).toBe(false);
      expect(state.gestureBtnExpanded).toBe('true');
      expect(state.gesture.panelOpen).toBe(true);
      expect(state.gesture.active).toBe(true);
      expect(state.gesture.pose).toBe('none');
      expect(state.gesture.cursorHidden).toBe(true);
      // Panel fits in the desktop viewport.
      expect(state.panelRect.x).toBeGreaterThanOrEqual(0);
      expect(state.panelRect.y).toBeGreaterThanOrEqual(0);
      expect(state.panelRect.x + state.panelRect.width).toBeLessThanOrEqual(1280);
      expect(state.panelRect.y + state.panelRect.height).toBeLessThanOrEqual(800);

      // A fake camera has no hand: tracking/lost chatter is fine, a crash is not.
      await page.waitForTimeout(2000);
      const running = await page.evaluate(() => {
        const video = document.getElementById('gesture-video');
        return {
          gestureState: document.getElementById('gesture-panel').dataset.gestureState,
          chip: document.getElementById('gesture-chip').textContent,
          stillPlaying: !video.paused && Boolean(video.srcObject),
          ready: window.__giftTest.getGestureState().active,
        };
      });
      expect(running.gestureState).toBe('ready');
      expect(running.stillPlaying, 'video keeps playing while the panel is open').toBe(true);
      expect(running.ready).toBe(true);
      expect(['把手举到画面里', '挥挥手，让我看到你', '看到你了，张开手掌或指一指']).toContain(
        running.chip,
      );
      await screenshot(page, 'e2e-07-fake-camera-ready.png');

      // Self-hosted assets only; the runtime + model were fetched locally.
      const requestUrls = diag.requests;
      expect(requestUrls.some((u) => /\/assets\/gesture\/vision_bundle\.mjs$/.test(u))).toBe(true);
      expect(requestUrls.some((u) => /\/assets\/gesture\/gesture_recognizer\.task$/.test(u))).toBe(true);
      expect(requestUrls.some((u) => /\/assets\/gesture\/wasm\/vision_wasm_[^/]+\.wasm$/.test(u))).toBe(true);

      // Close: camera is released, panel disappears, auto-rotation resumes.
      await page.locator('#gesture-close-btn').click();
      await expect(page.locator('#gesture-panel')).toBeHidden();
      await page.waitForTimeout(500);
      const closed = await page.evaluate(() => {
        const video = document.getElementById('gesture-video');
        return {
          panelHidden: document.getElementById('gesture-panel').hidden,
          hasStream: Boolean(video.srcObject),
          paused: video.paused,
          autoRotate: window.__giftTest.view.autoRotateEnabled,
          gesture: window.__giftTest.getGestureState(),
          expanded: document.getElementById('gesture-btn').getAttribute('aria-expanded'),
          chip: document.getElementById('gesture-chip').textContent,
        };
      });
      expect(closed.panelHidden).toBe(true);
      expect(closed.hasStream, 'camera stream released on close').toBe(false);
      expect(closed.paused).toBe(true);
      expect(closed.autoRotate, 'auto-rotation resumes after gesture mode').toBe(true);
      expect(closed.gesture.panelOpen).toBe(false);
      expect(closed.gesture.active).toBe(false);
      expect(closed.expanded).toBe('false');
      expect(closed.chip).toBe('把手举到画面里');

      // No app errors, no 404s, same-origin requests only. The MediaPipe
      // XNNPACK info line is the only allowlisted console error.
      const xnnpackLines = diag.consoleMessages.filter(
        (msg) => msg.type === 'error' && MEDIAPIPE_INFO_ERROR.test(msg.text),
      );
      expect(xnnpackLines.length, 'MediaPipe emits its known XNNPACK INFO line').toBeLessThanOrEqual(1);
      expectCleanDiagnostics(diag, new URL(baseURL).origin);
    } finally {
      await browser.close();
    }
  });
});
