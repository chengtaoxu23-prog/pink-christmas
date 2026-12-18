/**
 * Browser/session helpers for the gesture stress harness.
 *
 * Design notes
 * ------------
 * - Uses the system Chrome through Playwright (`channel: 'chrome'`), matching
 *   the project's E2E setup; no browser download.
 * - Every scenario gets a fresh page so gesture state, cooldowns and progress
 *   cannot leak between scenarios.
 * - `patchMode` is a runtime-only route patch of the built test hook
 *   (`docs/assets/app.js` served from disk, never modified). It exists because
 *   two required behaviours cannot be observed through the stock hook:
 *     * `unarmed`: stock `feedGesture` clears `gestureUnarmed` on every call,
 *       so the post-dialog "wait for a neutral pose" handshake is bypassed.
 *       This patch removes ONLY those two resets from the test hook; all
 *       production code (handleGestureFrame + modal listener) is untouched.
 *     * `raw`: stock `feedGesture` forces the panel open + gesture active, so
 *       the closed-panel guard in handleGestureFrame cannot be exercised.
 *       This patch makes the hook deliver the frame only.
 *   The stock build is used for every other scenario; patched probes are
 *   reported separately and explicitly labelled.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

export const BASE_URL = process.env.GESTURE_SIM_URL || 'http://127.0.0.1:4173';
export const TEST_PATH = '/?test=1&quality=high';
export const SHOT_DIR = '/tmp/gesture-sim';

export const CHROME_ARGS = [
  '--use-angle=metal',
  '--enable-webgl',
  '--ignore-gpu-blocklist',
  '--autoplay-policy=no-user-gesture-required',
  '--mute-audio',
];

export function ensureShotDir() {
  fs.mkdirSync(SHOT_DIR, { recursive: true });
}

export async function launchBrowser() {
  return chromium.launch({ channel: 'chrome', headless: true, args: CHROME_ARGS });
}

function sha256(text) {
  return crypto.createHash('sha256').update(text).digest('hex').slice(0, 16);
}

/**
 * Apply a minimal, test-hook-only patch to the served app bundle.
 * Returns `{ body, applied, diff }`; never writes to disk.
 */
export function applyHookPatch(source, mode) {
  if (mode === 'none') return { body: source, applied: true, diff: 'unmodified build' };

  if (mode === 'unarmed') {
    // feedGesture forces panelOpen/active/starting true and unarmed false:
    //   feedGesture:n=>{ps=!0,pi=!0,Wi=!1,vn=!1,sn=0,Mt&&(Mt.hidden=!1),A0(n)}
    // Drop only `vn=!1,sn=0,` (gestureUnarmed=false, unarmedNeutralSince=0).
    const re = /(feedGesture:\w+=>\{\w+=!0,\w+=!0,\w+=!1),\w+=!1,\w+=0,/;
    if (!re.test(source)) {
      return { body: source, applied: false, diff: 'hook pattern not found for unarmed patch' };
    }
    return {
      body: source.replace(re, '$1,'),
      applied: true,
      diff: 'removed gestureUnarmed=false / unarmedNeutralSince=0 from feedGesture hook',
    };
  }

  if (mode === 'raw') {
    // Replace the hook body with only the frame-forwarding call, leaving the
    // panel closed and gestureActive false so the production guard runs.
    const re = /feedGesture:(\w+)=>\{[^}]*?(\w+\(\1\))\}/;
    const match = source.match(re);
    if (!match) {
      return { body: source, applied: false, diff: 'hook pattern not found for raw patch' };
    }
    return {
      body: source.replace(re, `feedGesture:${match[1]}=>{${match[2]}}`),
      applied: true,
      diff: 'feedGesture forwards the frame only (no panel-open / active / unarmed forcing)',
    };
  }

  return { body: source, applied: false, diff: `unknown patch mode ${mode}` };
}

function attachDiagnostics(page) {
  const diag = {
    pageErrors: [],
    consoleErrors: [],
    consoleWarnings: [],
    failedRequests: [],
    badResponses: [],
  };
  page.on('pageerror', (err) => diag.pageErrors.push(String(err?.stack || err)));
  page.on('console', (msg) => {
    if (msg.type() === 'error') diag.consoleErrors.push(msg.text());
    else if (msg.type() === 'warning') diag.consoleWarnings.push(msg.text());
  });
  page.on('requestfailed', (req) => {
    diag.failedRequests.push({ url: req.url(), error: req.failure()?.errorText });
  });
  page.on('response', (res) => {
    if (res.status() >= 400) diag.badResponses.push({ url: res.url(), status: res.status() });
  });
  return diag;
}

/**
 * Open a fresh page, enter the gift, stop auto-rotation, instrument the
 * director (calls to `_dispatch` are logged in `window.__sim.events`).
 */
export async function openSession(browser, { patchMode = 'none', viewport = { width: 1280, height: 800 }, settle = 700, name = '' } = {}) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const diag = attachDiagnostics(page);
  let patch = { applied: true, diff: 'unmodified build' };

  if (patchMode !== 'none') {
    await page.route(/\/assets\/app\.js(\?.*)?$/, async (route) => {
      const response = await route.fetch();
      const original = await response.text();
      const result = applyHookPatch(original, patchMode);
      patch = {
        applied: result.applied,
        diff: result.diff,
        originalHash: sha256(original),
        patchedHash: sha256(result.body),
      };
      await route.fulfill({
        response,
        body: result.body,
        headers: { ...response.headers(), 'content-type': 'application/javascript; charset=utf-8' },
      });
    });
  }

  await page.goto(`${BASE_URL}${TEST_PATH}`, { waitUntil: 'load' });
  await page.waitForFunction(() => Boolean(window.__giftTest), null, { timeout: 15_000 });
  await page.locator('#enter-btn').click();
  await page.waitForFunction(() => document.getElementById('app')?.dataset.entered === 'true', null, { timeout: 6_000 });
  await page.waitForFunction(() => document.getElementById('cover')?.hidden === true, null, { timeout: 3_000 });
  if (settle) await page.waitForTimeout(settle);
  await page.evaluate(() => {
    window.__giftTest.view.setAutoRotate(false);
  });
  await page.waitForTimeout(120);
  await instrumentDirector(page);

  return {
    page,
    context,
    diag,
    patch,
    name,
    async close() {
      await context.close().catch(() => {});
    },
  };
}

/** Wrap director._dispatch so every gesture/action trigger attempt is logged. */
export async function instrumentDirector(page) {
  await page.evaluate(() => {
    const t = window.__giftTest;
    window.__sim = { events: [] };
    const d = t.director;
    const original = d._dispatch.bind(d);
    d._dispatch = (id) => {
      const entry = {
        id,
        at: Math.round(performance.now() * 10) / 10,
        result: null,
        done: false,
      };
      window.__sim.events.push(entry);
      const pending = original(id);
      if (pending && typeof pending.then === 'function') {
        pending.then((result) => {
          entry.result = result;
          entry.done = true;
        }).catch(() => {
          entry.done = true;
        });
      } else {
        entry.result = pending;
        entry.done = true;
      }
      return pending;
    };
  });
}

export async function readState(page) {
  return page.evaluate(() => {
    const t = window.__giftTest;
    const cursor = document.getElementById('gesture-cursor');
    const panel = document.getElementById('gesture-panel');
    const wishDialog = document.getElementById('wish-dialog');
    const cursorStyle = cursor ? getComputedStyle(cursor) : null;
    const cursorRect = cursor && !cursor.hidden ? cursor.getBoundingClientRect() : null;
    const gesture = t.getGestureState();
    return {
      wallNow: Math.round(performance.now() * 10) / 10,
      gesture: {
        panelOpen: gesture.panelOpen,
        active: gesture.active,
        pose: gesture.pose,
        chip: gesture.chip,
        cursorHidden: gesture.cursorHidden,
        dwell: gesture.dwell,
      },
      panel: {
        hidden: panel?.hidden ?? true,
        datasetState: panel?.dataset.gestureState ?? null,
        rect: panel
          ? (() => {
              const r = panel.getBoundingClientRect();
              return { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) };
            })()
          : null,
      },
      cursor: {
        hidden: cursor?.hidden ?? true,
        left: cursor?.style.left ?? '',
        top: cursor?.style.top ?? '',
        dwell: cursor?.style.getPropertyValue('--dwell') || '',
        pointerEvents: cursorStyle?.pointerEvents ?? null,
        rect: cursorRect
          ? {
              x: Math.round(cursorRect.x),
              y: Math.round(cursorRect.y),
              width: Math.round(cursorRect.width),
              height: Math.round(cursorRect.height),
            }
          : null,
      },
      view: {
        theta: t.view.theta,
        phi: t.view.phi,
        zoom: t.view.zoomFactor,
        radius: t.view.radius,
        baseDistance: t.view.baseDistance,
        dragging: t.view.dragging,
        thetaVel: t.view.thetaVel,
        phiVel: t.view.phiVel,
        autoRotateEnabled: t.view.autoRotateEnabled,
        circleFired: t.view.circleFired,
        circleProgress: t.view.circleProgress,
      },
      scene: {
        hoverId: t.scene.hoverId ?? null,
      },
      modal: {
        open: t.isModalOpen(),
        wishOpen: wishDialog?.open ?? false,
        activeElement: document.activeElement?.id || document.activeElement?.tagName || null,
      },
      director: {
        foundCount: t.director.foundCount,
        paletteIndex: t.director.paletteIndex,
        found: { ...t.director.progress.found },
        balls: [...t.director.progress.balls],
        gifts: [...t.director.progress.gifts],
      },
      palette: document.documentElement.dataset.palette || null,
      events: window.__sim ? window.__sim.events.map((e) => ({ id: e.id, result: e.result, done: e.done })) : [],
      errorCount: window.__sim ? window.__sim.errorCount || 0 : 0,
    };
  });
}

/** Compact projection of readState for per-frame traces. */
export function compact(state) {
  return {
    pose: state.gesture.pose,
    chip: state.gesture.chip,
    cursorHidden: state.cursor.hidden,
    cursor: { x: state.cursor.left, y: state.cursor.top },
    dwell: state.cursor.dwell,
    theta: round(state.view.theta),
    phi: round(state.view.phi),
    zoom: round(state.view.zoom),
    radius: round(state.view.radius),
    dragging: state.view.dragging,
    hover: state.scene.hoverId,
    modal: state.modal.open,
    wishOpen: state.modal.wishOpen,
    events: state.events.map((e) => `${e.id}${e.result === false ? ':false' : e.result === true ? ':true' : ''}`),
    found: state.director.foundCount,
    palette: state.palette,
  };
}

function round(n, digits = 4) {
  if (!Number.isFinite(n)) return n;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

/** Read the hero screen map + gesture panel rect. */
export async function readSceneMap(page) {
  return page.evaluate(() => {
    const t = window.__giftTest;
    const viewport = { width: innerWidth, height: innerHeight };
    const panelEl = document.getElementById('gesture-panel');
    const panelRect = panelEl ? panelEl.getBoundingClientRect() : null;
    const blockedSelector =
      'button, a, input, textarea, select, label, nav, aside, header, dialog, .hud, .dock, .gesture-panel, .whisper, .toast, .wish-star, .sensitivity';
    const items = t.scene.getPickableMeta().map((meta) => {
      const point = t.scene.getScreenPoint(meta.id);
      let el = null;
      let blocked = false;
      let pick = null;
      let elementPicker = null;
      if (point) {
        const x = Math.max(0, Math.min(viewport.width - 1, point.x));
        const y = Math.max(0, Math.min(viewport.height - 1, point.y));
        el = document.elementFromPoint(x, y);
        blocked = Boolean(el?.closest?.(blockedSelector));
        pick = t.scene.pickAt(x, y, viewport.width, viewport.height);
        elementPicker = el ? el.id || el.className || el.tagName : null;
      }
      return {
        id: meta.id,
        kind: meta.kind,
        label: meta.label,
        metaVisible: meta.visible,
        point,
        elementUnderCenter: elementPicker,
        blockedByUi: blocked,
        pickAtCenter: pick,
      };
    });
    return {
      viewport,
      panel: panelRect
        ? {
            x: Math.round(panelRect.x),
            y: Math.round(panelRect.y),
            width: Math.round(panelRect.width),
            height: Math.round(panelRect.height),
          }
        : null,
      items,
    };
  });
}

/** Feed frames in one synchronous call (synthetic timestamps only). */
export async function feedSynthetic(page, frames) {
  await page.evaluate((list) => {
    for (const frame of list) window.__giftTest.feedGesture(frame);
  }, frames);
}

export async function feedOne(page, frame) {
  await page.evaluate((f) => window.__giftTest.feedGesture(f), frame);
}

/**
 * Feed frames one by one, reading state after each. With `realtime: true`,
 * frames are delivered with real `interval` ms spacing and their timestamps
 * are omitted so the app uses performance.now() (production timing).
 * `stopWhen(state, index, frame)` stops early and returns what was traced.
 */
export async function traceFrames(page, frames, { realtime = false, interval = 33, stopWhen = null } = {}) {
  const traced = [];
  const t0 = Date.now();
  for (let i = 0; i < frames.length; i += 1) {
    const frame = frames[i];
    if (realtime) {
      const target = t0 + i * interval;
      const wait = target - Date.now();
      if (wait > 0) await page.waitForTimeout(wait);
    }
    await page.evaluate((f) => window.__giftTest.feedGesture(f), frame);
    const state = await readState(page);
    const entry = {
      index: i,
      now: frame.now ?? Math.round(state.wallNow - (traced[0]?.wallNow ?? state.wallNow)),
      wall: Math.round(Date.now() - t0),
      ...compact(state),
    };
    traced.push(entry);
    if (stopWhen && stopWhen(state, i, frame)) break;
  }
  return traced;
}

export async function screenshot(page, name) {
  ensureShotDir();
  const file = path.join(SHOT_DIR, `${name}.png`);
  await page.screenshot({ path: file });
  return file;
}

/** Build the diagnostic verdict for a session. */
export function diagnosticIssues(diag) {
  const issues = [];
  for (const e of diag.pageErrors) issues.push(`pageerror: ${e}`);
  for (const e of diag.consoleErrors) issues.push(`console.error: ${e}`);
  for (const e of diag.failedRequests) issues.push(`requestfailed: ${e.url} (${e.error})`);
  for (const e of diag.badResponses) issues.push(`http ${e.status}: ${e.url}`);
  return issues;
}
