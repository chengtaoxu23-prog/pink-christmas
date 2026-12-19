/**
 * Shared helpers for the pink Christmas Playwright specs.
 *
 * Nothing here weakens assertions: diagnostics are collected verbatim and the
 * only allowlist is an explicit, documented list passed by the caller for
 * third-party MediaPipe console noise (see the fake-camera spec).
 */
import fs from 'node:fs';
import path from 'node:path';
import { expect } from '@playwright/test';

export const SHOT_DIR = '/tmp/pinkshots';
export const DEFAULT_VIEW = Object.freeze({ theta: 0.16, phi: 1.46, zoom: 1 });

export function ensureShotDir() {
  fs.mkdirSync(SHOT_DIR, { recursive: true });
}

/** Take an evidence screenshot outside the repo (never committed). */
export async function screenshot(page, name) {
  ensureShotDir();
  const file = path.join(SHOT_DIR, name);
  await page.screenshot({ path: file });
  return file;
}

/**
 * Collect console errors/warnings, page errors, failed requests, HTTP >= 400
 * responses, unexpected browser dialogs and every request URL for a page.
 * Attach BEFORE the first navigation so load-time diagnostics are captured.
 */
export function attachDiagnostics(page, { allowedConsoleErrors = [] } = {}) {
  const allow = allowedConsoleErrors.map((pattern) =>
    pattern instanceof RegExp ? pattern : new RegExp(pattern),
  );
  const diag = {
    consoleErrors: [],
    consoleWarnings: [],
    consoleMessages: [],
    pageErrors: [],
    failedRequests: [],
    badResponses: [],
    requests: [],
    dialogs: [],
  };

  page.on('console', (msg) => {
    const text = msg.text();
    diag.consoleMessages.push({ type: msg.type(), text });
    if (msg.type() === 'error') {
      if (!allow.some((re) => re.test(text))) diag.consoleErrors.push(text);
    } else if (msg.type() === 'warning') {
      diag.consoleWarnings.push(text);
    }
  });
  page.on('pageerror', (err) => diag.pageErrors.push(String(err?.stack || err)));
  page.on('request', (req) => diag.requests.push(req.url()));
  page.on('requestfailed', (req) => {
    diag.failedRequests.push({ url: req.url(), error: req.failure()?.errorText });
  });
  page.on('response', (res) => {
    if (res.status() >= 400) diag.badResponses.push({ url: res.url(), status: res.status() });
  });
  page.on('dialog', async (dialog) => {
    diag.dialogs.push({ type: dialog.type(), message: dialog.message() });
    await dialog.dismiss().catch(() => {});
  });
  return diag;
}

function isLocalUrl(url) {
  return /^(data|blob|about):/.test(url);
}

/** Assert the page produced no errors, 404s or cross-origin requests. */
export function expectCleanDiagnostics(diag, origin) {
  expect(diag.pageErrors, 'uncaught page errors').toEqual([]);
  expect(diag.consoleErrors, 'console errors').toEqual([]);
  expect(diag.failedRequests, 'failed network requests').toEqual([]);
  expect(diag.badResponses, 'HTTP >= 400 responses').toEqual([]);
  expect(diag.dialogs, 'unexpected native browser dialogs').toEqual([]);
  if (origin) {
    const foreign = diag.requests.filter((url) => {
      if (isLocalUrl(url)) return false;
      try {
        return new URL(url).origin !== origin;
      } catch {
        return true;
      }
    });
    expect(foreign, 'requests outside the preview origin').toEqual([]);
  }
}

/** Build a gift-page URL relative to the configured baseURL. */
export function giftUrl(params = {}, { testMode = true, quality = 'high' } = {}) {
  const query = new URLSearchParams();
  if (testMode) query.set('test', '1');
  if (quality) query.set('quality', quality);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null) query.set(key, String(value));
  }
  return `/?${query.toString()}`;
}

/** Navigate to the gift page and wait until the test hook (or scene) is ready. */
export async function gotoGift(page, { params = {}, testMode = true, quality = 'high' } = {}) {
  await page.goto(giftUrl(params, { testMode, quality }), { waitUntil: 'load' });
  if (testMode) {
    await page.waitForFunction(() => Boolean(window.__giftTest), null, { timeout: 15_000 });
  }
}

/** Click the cover CTA and wait until the scene has fully taken over input. */
export async function enterGift(page) {
  if (await page.locator('#enter-btn').isVisible()) await page.locator('#enter-btn').click();
  if (await page.evaluate(()=>window.__giftTest?.data.isPersonalized)) {
    await page.locator('.first-note button').click();
  }
  await page.waitForFunction(()=>!document.body.classList.contains('unfolding'), null, {timeout:18000});
  await page.waitForFunction(() => document.getElementById('app')?.dataset.entered === 'true', null, {
    timeout: 6_000,
  });
  await page.waitForFunction(() => document.getElementById('cover')?.hidden === true, null, {
    timeout: 3_000,
  });
}

/**
 * Attach diagnostics, navigate to the gift page and (optionally) enter it.
 * Returns the diagnostics collector and the preview origin for assertions.
 */
export async function openGift(page, { params = {}, enter = true, quality = 'high', settle = 500 } = {}) {
  const diag = attachDiagnostics(page);
  await gotoGift(page, { params, quality });
  const origin = new URL(page.url()).origin;
  if (enter) {
    await enterGift(page);
    if (settle) await page.waitForTimeout(settle);
  }
  return { diag, origin };
}

/** Disable idle auto-rotation so drag/zoom/keyboard assertions are deterministic. */
export async function disableAutoRotate(page) {
  await page.evaluate(() => window.__giftTest.view.setAutoRotate(false));
}

/** Wait until the camera rig has returned to its initial framing. */
export async function waitForViewReset(page, timeout = 5_000) {
  await page.waitForFunction(
    () => {
      const v = window.__giftTest.view;
      return (
        !v._resetActive &&
        Math.abs(v.theta - v.initialTheta) < 0.01 &&
        Math.abs(v.phi - v.initialPhi) < 0.01 &&
        Math.abs(v.zoomFactor - 1) < 0.005 &&
        Math.abs(v.radius - v.baseDistance) < 0.08
      );
    },
    null,
    { timeout },
  );
}

/** A snapshot of the app's observable state through the test hook + DOM. */
export function readGiftState(page) {
  return page.evaluate(() => {
    const t = window.__giftTest;
    return {
      entered: document.getElementById('app')?.dataset.entered === 'true',
      modal: t.isModalOpen(),
      found: t.director.foundCount,
      progress: JSON.parse(JSON.stringify(t.director.progress)),
      view: {
        theta: t.view.theta,
        phi: t.view.phi,
        radius: t.view.radius,
        base: t.view.baseDistance,
        zoom: t.view.zoomFactor,
        auto: t.view.autoRotateEnabled,
        autoRotating: t.view.autoRotating,
        dragging: t.view.dragging,
      },
      hintsCount: document.getElementById('hints-count')?.textContent ?? null,
      hintsTotal: document.getElementById('hints-total-found')?.textContent ?? null,
      palette: document.documentElement.dataset.palette,
      storage: Object.fromEntries(
        Object.keys(localStorage).map((key) => [key, localStorage.getItem(key)]),
      ),
    };
  });
}

/** Focus a hotspot button (keyboard path) and activate it with Enter. */
export async function activateHotspotWithKeyboard(page, id) {
  const hotspot = page.locator(`.hotspot[data-id="${id}"]`);
  await expect(hotspot, `hotspot ${id} should be visible and keyboard focusable`).toBeVisible();
  await hotspot.focus();
  await expect(hotspot).toBeFocused();
  await page.keyboard.press('Enter');
}

/**
 * Back-side ornaments are intentionally not pickable/hotspot-visible from the
 * front (scene._isFacingCamera). Rotate the tree with real ArrowRight presses
 * until the requested hotspot becomes visible; returns whether it succeeded.
 */
export async function ensureHotspotVisible(page, id, { maxSteps = 28 } = {}) {
  const hotspot = page.locator(`.hotspot[data-id="${id}"]`);
  for (let step = 0; step < maxSteps; step += 1) {
    if (!(await hotspot.isHidden())) return true;
    await page.keyboard.down('ArrowRight');
    await page.waitForTimeout(110);
    await page.keyboard.up('ArrowRight');
    await page.waitForTimeout(120);
  }
  return !(await hotspot.isHidden());
}

/** Rotate the tree until the hotspot is reachable, then activate it with Enter. */
export async function activateHotspotByRotating(page, id) {
  const visible = await ensureHotspotVisible(page, id);
  expect(visible, `hotspot ${id} should become reachable after rotating the tree`).toBe(true);
  await activateHotspotWithKeyboard(page, id);
}

/** Wait until the envelope object is revealed (all 7 balls found, reveal timer done). */
export async function waitForEnvelopeRevealed(page, timeout = 9_000) {
  await page.waitForFunction(
    () =>
      window.__giftTest.scene
        .getPickableMeta()
        .some((item) => item.id === 'envelope' && item.visible === true),
    null,
    { timeout },
  );
}

/** Read the visible + focusable hotspot ids and their labels. */
export function hotspotSnapshot(page) {
  return page.evaluate(() =>
    Array.from(document.querySelectorAll('.hotspot')).map((button) => ({
      id: button.dataset.id,
      hidden: button.hidden,
      label: button.getAttribute('aria-label'),
      left: button.style.left,
      top: button.style.top,
    })),
  );
}

/** Wait for the deterministic part of a click/drag scroll animation to settle. */
export async function settle(page, ms = 150) {
  await page.waitForTimeout(ms);
}
