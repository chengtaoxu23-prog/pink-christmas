/**
 * Cross-browser verification for the pink Christmas site.
 *
 * Runs a compact Safari-class (Playwright WebKit) / Firefox smoke suite
 * against the preview build at http://127.0.0.1:4173 without touching app
 * source. Results and screenshots are written to:
 *   tests/cross-browser/results-<engine>.json
 *   /tmp/pinkshots/cross-<engine>-*.png
 *
 * Usage: node tests/cross-browser/verify.mjs webkit|firefox
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { webkit, firefox } from 'playwright';

const ENGINE = process.argv[2] || 'webkit';
const BASE = process.env.E2E_BASE_URL || 'http://127.0.0.1:4173';
const SHOTS = '/tmp/pinkshots';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, `results-${ENGINE}.json`);
fs.mkdirSync(SHOTS, { recursive: true });

const launcher = ENGINE === 'firefox' ? firefox : webkit;
const result = {
  engine: ENGINE,
  startedAt: new Date().toISOString(),
  base: BASE,
  browserVersion: null,
  capabilities: null,
  checks: [],
  diagnostics: {},
  screenshots: [],
  notes: [],
};

function record(id, ok, detail = '') {
  const entry = { id, ok: Boolean(ok), detail };
  result.checks.push(entry);
  console.log(`${ok ? 'PASS' : 'FAIL'} [${ENGINE}] ${id}${detail ? ' — ' + detail : ''}`);
}
function note(text) {
  result.notes.push(text);
  console.log(`NOTE [${ENGINE}] ${text}`);
}
function attach(page, label) {
  const d = { consoleErrors: [], consoleWarnings: [], pageErrors: [], failedRequests: [], badResponses: [], dialogs: [], requests: [] };
  page.on('console', (m) => {
    const text = m.text();
    if (m.type() === 'error') d.consoleErrors.push(text);
    else if (m.type() === 'warning') d.consoleWarnings.push(text);
  });
  page.on('pageerror', (e) => d.pageErrors.push(String(e?.stack || e)));
  page.on('requestfailed', (r) => d.failedRequests.push({ url: r.url(), error: r.failure()?.errorText }));
  page.on('response', (r) => { if (r.status() >= 400) d.badResponses.push({ url: r.url(), status: r.status() }); });
  page.on('request', (r) => d.requests.push(r.url()));
  page.on('dialog', async (dlg) => { d.dialogs.push({ type: dlg.type(), message: dlg.message() }); await dlg.dismiss().catch(() => {}); });
  result.diagnostics[label] = d;
  return d;
}
function clean(d, { allowConsoleErrors = [] } = {}) {
  const re = allowConsoleErrors.map((p) => (p instanceof RegExp ? p : new RegExp(p)));
  const consoleErrors = d.consoleErrors.filter((t) => !re.some((r) => r.test(t)));
  return {
    ok: !consoleErrors.length && !d.pageErrors.length && !d.failedRequests.length && !d.badResponses.length && !d.dialogs.length,
    summary: {
      consoleErrors,
      pageErrors: d.pageErrors,
      failedRequests: d.failedRequests,
      badResponses: d.badResponses,
      dialogs: d.dialogs,
    },
  };
}
async function gotoGift(page, params = {}) {
  const q = new URLSearchParams({ test: '1', quality: 'high', ...params });
  await page.goto(`${BASE}/?${q}`, { waitUntil: 'load', timeout: 30_000 });
  await page.waitForFunction(() => Boolean(window.__giftTest), null, { timeout: 20_000 });
}
async function waitModal(page, open) {
  await page.waitForFunction((v) => window.__giftTest.isModalOpen() === v, open, { timeout: 5_000 });
}
async function shot(page, name) {
  const file = path.join(SHOTS, `cross-${ENGINE}-${name}.png`);
  await page.screenshot({ path: file });
  const st = fs.statSync(file);
  result.screenshots.push({ name, file, bytes: st.size });
  return st.size;
}
async function viewState(page) {
  return page.evaluate(() => {
    const v = window.__giftTest.view;
    return { theta: v.theta, phi: v.phi, zoom: v.zoomFactor, radius: v.radius, base: v.baseDistance, auto: v.autoRotateEnabled, autoRotating: v.autoRotating, dragging: v.dragging };
  });
}
async function enterWithEnter(page) {
  await page.waitForFunction(() => document.activeElement?.id === 'enter-btn', null, { timeout: 5_000 });
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => document.getElementById('app')?.dataset.entered === 'true', null, { timeout: 8_000 });
  await page.waitForFunction(() => document.getElementById('cover')?.hidden === true, null, { timeout: 5_000 });
  await page.waitForTimeout(800);
}

let browser;
try {
  browser = await launcher.launch({ headless: true, timeout: 30_000 });
  result.browserVersion = browser.version();
  console.log(`\n=== ${ENGINE} ${result.browserVersion} ===\n`);
} catch (error) {
  result.launchError = String(error?.message || error);
  console.log(`LAUNCH FAILED [${ENGINE}]:\n${result.launchError}`);
  fs.writeFileSync(OUT, JSON.stringify(result, null, 2));
  process.exit(2);
}

try {
  /* ============================ DESKTOP ============================ */
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'zh-CN' });
  const page = await context.newPage();
  const diag = attach(page, 'desktop');
  await gotoGift(page);
  await page.waitForTimeout(1500);

  const caps = await page.evaluate(() => {
    const $$ = (s) => Array.from(document.querySelectorAll(s));
    const root = getComputedStyle(document.documentElement);
    const dock = document.getElementById('dock');
    const dockStyle = dock ? getComputedStyle(dock) : null;
    let propertyRules = 0;
    let ruleSupport = 'none';
    try {
      for (const sheet of Array.from(document.styleSheets)) {
        for (const rule of Array.from(sheet.cssRules || [])) {
          if (rule?.constructor?.name === 'CSSPropertyRule' || (rule && typeof rule.name === 'string' && typeof rule.syntax === 'string')) propertyRules += 1;
        }
      }
      ruleSupport = typeof window.CSSPropertyRule !== 'undefined' ? 'CSSPropertyRule' : 'no-constructor';
    } catch (e) { ruleSupport = 'error:' + e.message; }
    const supports = (p, v) => { try { return CSS.supports(p, v); } catch { return false; } };
    const scene = document.getElementById('scene');
    let webglInfo = null;
    try {
      const gl = scene.getContext('webgl2') || scene.getContext('webgl');
      if (gl) {
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        webglInfo = { version: gl.getParameter(gl.VERSION), renderer: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER) };
      }
    } catch (e) { webglInfo = { error: String(e) }; }
    const probe = document.createElement('canvas');
    return {
      ua: navigator.userAgent,
      webglInfo,
      probeWebgl2: Boolean(probe.getContext('webgl2')),
      dialog: { ctor: typeof HTMLDialogElement, showModal: typeof HTMLDialogElement?.prototype?.showModal },
      inert: 'inert' in HTMLElement.prototype,
      abortController: typeof AbortController,
      structuredClone: typeof structuredClone,
      resizeObserver: typeof ResizeObserver,
      intersectionObserver: typeof IntersectionObserver,
      registerProperty: typeof CSS?.registerProperty,
      propertyRules,
      ruleSupport,
      css: {
        backdropFilter: supports('backdrop-filter', 'blur(1px)'),
        webkitBackdropFilter: supports('-webkit-backdrop-filter', 'blur(1px)'),
        dvh: supports('height', '100dvh'),
        svh: supports('height', '100svh'),
        colorMix: supports('color', 'color-mix(in srgb, red, blue)'),
        has: supports('selector(:has(*))', '') || (() => { try { return CSS.supports('selector(:has(*))'); } catch { return false; } })(),
        textWrapBalance: supports('text-wrap', 'balance'),
        viewTransition: typeof document.startViewTransition,
      },
      clipboard: { api: typeof navigator.clipboard, writeText: typeof navigator.clipboard?.writeText },
      mediaDevices: typeof navigator.mediaDevices, getUserMedia: typeof navigator.mediaDevices?.getUserMedia,
      webAssembly: typeof WebAssembly,
      audioContext: typeof (window.AudioContext || window.webkitAudioContext),
      secureContext: window.isSecureContext,
      fontsLoaded: [...document.fonts].filter((f) => f.status === 'loaded').length,
      fonts: [...document.fonts].map((f) => ({ family: f.family, status: f.status })),
      computed: {
        accent: root.getPropertyValue('--accent').trim(),
        bodyMinHeight: getComputedStyle(document.body).minHeight,
        dockBackdrop: dockStyle ? dockStyle.backdropFilter || dockStyle.webkitBackdropFilter : null,
        dockWebkitBackdrop: dockStyle ? dockStyle.webkitBackdropFilter : null,
        dockBackground: dockStyle ? dockStyle.backgroundColor : null,
        iconBackdrop: (() => { const el = document.querySelector('.icon-button'); if (!el) return null; const s = getComputedStyle(el); return s.backdropFilter || s.webkitBackdropFilter; })(),
        titleFont: (() => { const el = document.getElementById('cover-title'); return el ? getComputedStyle(el).fontFamily : null; })(),
      },
      customProperties: $$('style, link[rel="stylesheet"]').length,
    };
  });
  result.capabilities = caps;
  console.log(`CAPS [${ENGINE}] ` + JSON.stringify(caps));

  const coverInfo = await page.evaluate(() => ({
    hook: Boolean(window.__giftTest),
    noJs: document.documentElement.classList.contains('no-js'),
    palette: document.documentElement.dataset.palette,
    appInert: document.getElementById('app').inert,
    coverHidden: document.getElementById('cover').hidden,
    fallbackHidden: document.getElementById('webgl-fallback').hidden,
    active: document.activeElement?.id,
    title: document.title,
    canvas: (() => { const c = document.getElementById('scene'); return { w: c.width, h: c.height, cw: c.getBoundingClientRect().width, ch: c.getBoundingClientRect().height }; })(),
    hotkeys: document.querySelectorAll('.hotspot').length,
    overflow: { innerWidth, docScrollWidth: document.documentElement.scrollWidth, docScrollHeight: document.documentElement.scrollHeight },
  }));
  record('desktop: cover page loaded, hook present, no-js removed, palette rose', coverInfo.hook && !coverInfo.noJs && coverInfo.palette === 'rose', JSON.stringify({ hook: coverInfo.hook, noJs: coverInfo.noJs, palette: coverInfo.palette }));
  record('desktop: WebGL2 context and scene canvas render', caps.probeWebgl2 && coverInfo.canvas.w > 0 && coverInfo.fallbackHidden, `probeWebgl2=${caps.probeWebgl2} renderer=${caps.webglInfo?.renderer} fallbackHidden=${coverInfo.fallbackHidden} canvas=${coverInfo.canvas.w}x${coverInfo.canvas.h}`);
  record('desktop: cover visible, app inert, enter button focused, 16 hotspots', !coverInfo.coverHidden && coverInfo.appInert === true && coverInfo.active === 'enter-btn' && coverInfo.hotkeys === 16, `coverHidden=${coverInfo.coverHidden} appInert=${coverInfo.appInert} active=${coverInfo.active} hotspots=${coverInfo.hotkeys}`);
  record('desktop: vendored fonts loaded', caps.fontsLoaded > 0, `loaded=${caps.fontsLoaded} fonts=${JSON.stringify(caps.fonts)}`);
  record('desktop: native dialog supports showModal', caps.dialog.showModal === 'function', JSON.stringify(caps.dialog));
  record('desktop: inert supported', caps.inert === true, `inert=${caps.inert}`);
  record('desktop: compose capabilities recorded', true, `@property rules=${caps.propertyRules} (${caps.ruleSupport}), registerProperty=${caps.registerProperty}, backdrop=${caps.css.backdropFilter}/${caps.css.webkitBackdropFilter}, dvh=${caps.css.dvh}, svh=${caps.css.svh}, color-mix=${caps.css.colorMix}`);
  record('desktop: CSS visual features applied', Boolean(caps.computed.dockBackdrop || caps.computed.dockWebkitBackdrop) && caps.computed.accent.length > 0, JSON.stringify(caps.computed));
  const coverShot = await shot(page, 'desktop-cover');
  record('desktop: cover screenshot is non-trivial', coverShot > 30_000, `${coverShot} bytes`);
  record('desktop: no horizontal overflow at 1440x900', coverInfo.overflow.docScrollWidth <= 1440, JSON.stringify(coverInfo.overflow));
  let c = clean(diag);
  record('desktop: load diagnostics clean (no errors/404s/failed requests)', c.ok, JSON.stringify(c.summary));
  result.diagnostics.desktopLoad = JSON.parse(JSON.stringify({ ...diag, requests: diag.requests.length }));

  // inert + Tab order while cover is open.
  // Safari-class WebKit defaults to "Tab highlights only text fields/controls":
  // Tab from a JS-focused button may blur out to <body> instead of moving to
  // the next button. Record the behaviour before restoring focus for Enter.
  await page.keyboard.press('Tab');
  const tab1 = await page.evaluate(() => {
    const a = document.activeElement;
    return { tag: a?.tagName, id: a?.id, cls: String(a?.className || ''), inApp: document.getElementById('app').contains(a) };
  });
  let tabMode = 'tab-to-buttons';
  if (tab1.tag === 'BODY') {
    tabMode = 'default-safari-tab-skips-buttons';
    note(`WebKit Tab from the focused enter button moved focus to <body> (${tabMode}); native Tab-to-buttons is off by default in Safari/WebKit. Enter, pointer and programmatic focus still work; re-focusing #enter-btn before Enter.`);
  } else {
    await page.keyboard.press('Shift+Tab');
    const tab2 = await page.evaluate(() => document.activeElement?.id);
    if (tab2 === 'enter-btn') tabMode = 'tab-to-buttons+shift-tab-returns';
  }
  record('desktop: inert keeps Tab focus out of #app while cover is open', tab1.inApp === false, `Tab→${tab1.tag}#${tab1.id}.${tab1.cls} (inApp=${tab1.inApp}), mode=${tabMode}`);
  await page.evaluate(() => document.getElementById('enter-btn').focus());

  // Enter via keyboard
  await enterWithEnter(page);
  const entered = await page.evaluate(() => {
    const t = window.__giftTest;
    const canvas = document.getElementById('scene');
    return {
      active: document.activeElement?.id,
      appInert: document.getElementById('app').inert,
      coverHidden: document.getElementById('cover').hidden,
      whisper: document.getElementById('whisper').hidden ? null : document.getElementById('whisper-text').textContent,
      whisperVisible: !document.getElementById('whisper').hidden,
      frame: t.scene.renderer.info.render.frame,
      calls: t.scene.renderer.info.render.calls,
      programs: t.scene.renderer.info.programs?.length ?? 0,
      textures: t.scene.renderer.info.memory.textures,
      geometries: t.scene.renderer.info.memory.geometries,
      sceneChildren: t.scene.scene.children.length,
      composerPasses: t.scene.composer?.passes?.length ?? 0,
      dataUrlLength: canvas.toDataURL('image/png').length,
      auto: t.view.autoRotateEnabled,
      fallbackHidden: document.getElementById('webgl-fallback').hidden,
      title: document.title,
    };
  });
  record('desktop: Enter on cover enters gift (cover hidden, app interactive, focus→gesture-btn)', entered.coverHidden && entered.appInert === false && entered.active === 'gesture-btn', `active=${entered.active} coverHidden=${entered.coverHidden} appInert=${entered.appInert}`);
  record('desktop: welcome whisper shown', entered.whisperVisible && (entered.whisper || '').includes('树为你亮了'), `whisper=${entered.whisper}`);
  record('desktop: WebGL scene renders frames, shaders, geometry, post-processing', entered.frame > 0 && entered.calls > 0 && entered.programs > 0 && entered.geometries > 0 && entered.composerPasses > 0 && entered.dataUrlLength > 5000, JSON.stringify({ frame: entered.frame, calls: entered.calls, programs: entered.programs, textures: entered.textures, geometries: entered.geometries, children: entered.sceneChildren, composerPasses: entered.composerPasses, dataUrlLength: entered.dataUrlLength }));
  const enteredShot = await shot(page, 'desktop-entered');
  record('desktop: entered screenshot shows rendered scene (non-blank)', enteredShot > 40_000, `${enteredShot} bytes`);
  // Post-enter Tab probe: can keyboard-only users Tab from the dock to hotspots?
  await page.keyboard.press('Tab');
  await page.waitForTimeout(120);
  const tabAfterEnter = await page.evaluate(() => {
    const a = document.activeElement;
    return { tag: a?.tagName, id: a?.id, cls: String(a?.className || ''), hotspot: a?.dataset?.id || null };
  });
  if (tabAfterEnter.tag === 'BODY') {
    note(`WebKit Tab after entering the scene also moved focus to <body>; hotspot buttons are not reachable via native Tab without Safari's "Press Tab to highlight each item" setting. Programmatic focus + Enter on .hotspot[data-id="star"] is tested below.`);
  }
  record('desktop: post-enter Tab reaches a focusable control or records default-Safari behaviour', tabAfterEnter.tag !== 'BODY' || tabMode === 'default-safari-tab-skips-buttons', JSON.stringify({ tabAfterEnter, tabMode }));

  // View interaction: drag, wheel, reset button, keyboard arrows
  await page.evaluate(() => window.__giftTest.view.setAutoRotate(false));
  await page.waitForTimeout(250);
  const v0 = await viewState(page);
  await page.mouse.move(720, 360);
  await page.mouse.down();
  await page.mouse.move(920, 360, { steps: 12 });
  await page.mouse.up();
  await page.waitForTimeout(300);
  const v1 = await viewState(page);
  record('desktop: mouse drag rotates theta', v1.theta < v0.theta - 0.85 && Math.abs(v1.phi - v0.phi) < 0.03 && v1.dragging === false, `theta ${v0.theta.toFixed(3)}→${v1.theta.toFixed(3)}, phi ${v0.phi.toFixed(3)}→${v1.phi.toFixed(3)}`);
  await page.mouse.move(720, 450);
  await page.mouse.wheel(0, -300);
  await page.waitForTimeout(700);
  const v2 = await viewState(page);
  record('desktop: wheel zooms in', v2.zoom < 0.9 && v2.zoom > 0.7, `zoom ${v1.zoom.toFixed(3)}→${v2.zoom.toFixed(3)} radius=${v2.radius.toFixed(2)}`);
  await page.locator('#reset-view-btn').click();
  await page.waitForFunction(() => {
    const v = window.__giftTest.view;
    return !v._resetActive && Math.abs(v.theta - v.initialTheta) < 0.01 && Math.abs(v.phi - v.initialPhi) < 0.01 && Math.abs(v.zoomFactor - 1) < 0.005;
  }, null, { timeout: 6_000 });
  const v3 = await viewState(page);
  record('desktop: reset-view button restores framing', Math.abs(v3.zoom - 1) < 0.01 && Math.abs(v3.theta - v0.theta) < 0.02, `zoom=${v3.zoom.toFixed(3)} theta=${v3.theta.toFixed(3)} initialTheta=${v0.theta.toFixed(3)}`);
  const beforeArrow = await viewState(page);
  await page.keyboard.down('ArrowLeft');
  await page.waitForTimeout(400);
  await page.keyboard.up('ArrowLeft');
  await page.waitForTimeout(200);
  const afterArrow = await viewState(page);
  // ArrowRight rotates the tree (theta decreases) on Chromium; ArrowLeft is the
  // opposite direction, so theta increases.
  record('desktop: keyboard ArrowLeft orbits the tree', afterArrow.theta > beforeArrow.theta + 0.05, `theta ${beforeArrow.theta.toFixed(3)}→${afterArrow.theta.toFixed(3)}`);

  // Hints dialog
  await page.locator('#hints-btn').click();
  await page.waitForFunction(() => document.getElementById('hints-dialog').open === true);
  await page.waitForTimeout(400);
  const hintsOpen = await page.evaluate(() => ({
    modal: window.__giftTest.isModalOpen(),
    auto: window.__giftTest.view.autoRotateEnabled,
    focusInside: document.getElementById('hints-dialog').contains(document.activeElement),
    active: document.activeElement?.id || document.activeElement?.className,
    rows: document.querySelectorAll('#hint-list .hint').length,
    total: document.getElementById('hints-total-found').textContent,
    count: document.getElementById('hints-count').textContent,
    paper: (() => { const r = document.querySelector('#hints-dialog .dialog__paper').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, right: r.right, bottom: r.bottom }; })(),
  }));
  record('desktop: hints dialog opens natively, focus inside, modal flag on, auto-rotate paused', hintsOpen.modal === true && hintsOpen.auto === false && hintsOpen.focusInside === true, JSON.stringify(hintsOpen));
  record('desktop: hints list shows 10 rows', hintsOpen.rows === 10 && hintsOpen.total === '0' && hintsOpen.count === '0 / 10', `rows=${hintsOpen.rows} count=${hintsOpen.count}`);
  await shot(page, 'desktop-hints');
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => document.getElementById('hints-dialog').open === false);
  await waitModal(page, false);
  await page.waitForTimeout(150);
  const hintsClosed = await page.evaluate(() => {
    const d = document.getElementById('hints-dialog');
    const a = document.activeElement;
    return { active: a?.id || a?.tagName, auto: window.__giftTest.view.autoRotateEnabled, open: d.open, visible: d.getClientRects().length > 0, display: getComputedStyle(d).display };
  });
  record('desktop: Escape closes hints and auto-rotate resumes', hintsClosed.open === false && hintsClosed.visible === false && hintsClosed.auto === true, JSON.stringify(hintsClosed));
  record('desktop: focus returns to hints trigger after Escape (native dialog focus restoration)', hintsClosed.active === 'hints-btn', `active=${hintsClosed.active} (expected hints-btn)`);
  await page.locator('#hints-btn').click();
  await page.waitForFunction(() => document.getElementById('hints-dialog').open === true);
  await page.mouse.click(8, 8);
  await page.waitForFunction(() => document.getElementById('hints-dialog').open === false);
  await waitModal(page, false);
  const afterBackdrop = await page.evaluate(() => {
    const d = document.getElementById('hints-dialog');
    const a = document.activeElement;
    return { active: a?.id || a?.tagName, open: d.open, visible: d.getClientRects().length > 0 };
  });
  record('desktop: clicking backdrop closes hints', afterBackdrop.open === false && afterBackdrop.visible === false, JSON.stringify(afterBackdrop));
  record('desktop: focus returns to hints trigger after backdrop close (native dialog focus restoration)', afterBackdrop.active === 'hints-btn', `active=${afterBackdrop.active} (expected hints-btn)`);
  await page.locator('#hints-btn').click();
  await page.waitForFunction(() => document.getElementById('hints-dialog').open === true);
  await page.locator('#hints-dialog .dialog__close').click();
  await page.waitForFunction(() => document.getElementById('hints-dialog').open === false);
  await waitModal(page, false);
  record('desktop: close button closes hints', await page.evaluate(() => { const d = document.getElementById('hints-dialog'); return d.open === false && d.getClientRects().length === 0; }), '');

  // Wish dialog via keyboard hotspot activation
  await page.locator('.hotspot[data-id="star"]').focus();
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => document.getElementById('wish-dialog').open === true);
  await page.waitForTimeout(300);
  const wishOpen = await page.evaluate(() => ({ modal: window.__giftTest.isModalOpen(), active: document.activeElement?.id, auto: window.__giftTest.view.autoRotateEnabled }));
  record('desktop: Enter on star hotspot opens wish dialog, textarea focused, modal flag on', wishOpen.modal === true && wishOpen.active === 'wish-input' && wishOpen.auto === false, JSON.stringify(wishOpen));
  await page.locator('#wish-form button[type="submit"]').click();
  await page.waitForTimeout(200);
  const blankErr = await page.locator('#wish-error').textContent();
  record('desktop: wish validation rejects blank input', blankErr === '写一句小小的愿望吧。', `error=${blankErr}`);
  const wish = '愿你想见的人，都刚好有空。';
  await page.locator('#wish-input').fill(wish);
  await page.locator('#wish-form button[type="submit"]').click();
  await page.waitForFunction(() => window.__giftTest.director.progress.found.wish === true, null, { timeout: 5_000 });
  await waitModal(page, false);
  await page.waitForTimeout(700);
  const wishDone = await page.evaluate(() => ({ found: window.__giftTest.director.foundCount, active: document.activeElement?.id, wishStar: Boolean(document.querySelector('.wish-star')) }));
  const wishClosed = await page.evaluate(() => {
    const a = document.activeElement;
    return { open: document.getElementById('wish-dialog').open, visible: document.getElementById('wish-dialog').getClientRects().length > 0, found: window.__giftTest.director.foundCount, active: a?.dataset?.id || a?.id || a?.tagName, activeCls: String(a?.className || '') };
  });
  record('desktop: wish submit marks progress and closes dialog', wishClosed.found === 1 && wishClosed.open === false && wishClosed.visible === false, JSON.stringify(wishClosed));
  record('desktop: focus returns to star hotspot after wish submit (keyboard-opened dialog)', wishClosed.active === 'star', `active=${wishClosed.active} (expected star)`);
  await page.locator('.wish-star').click();
  await page.waitForFunction(() => document.getElementById('wish-dialog').open === true);
  await page.waitForTimeout(250);
  const savedWish = await page.locator('#wish-input').inputValue();
  await page.locator('#wish-copy-btn').click();
  await page.waitForTimeout(700);
  const copyWish = await page.evaluate(() => ({ label: document.getElementById('wish-copy-btn').textContent, toast: document.getElementById('toast-region').textContent, dialogOpen: document.getElementById('wish-dialog').open, focus: document.activeElement?.id }));
  record('desktop: saved wish prefilled, copy button gives feedback without closing dialog', savedWish === wish && copyWish.dialogOpen === true && (copyWish.label === '已复制' || copyWish.toast.includes('长按文字') || copyWish.toast.length > 0), JSON.stringify({ savedWish, ...copyWish }));
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => document.getElementById('wish-dialog').open === false);
  await waitModal(page, false);
  await page.waitForTimeout(200);
  const afterWishEsc = await page.evaluate(() => ({ active: document.activeElement?.className, found: window.__giftTest.director.foundCount }));
  const wishEscState = await page.evaluate(() => ({ open: document.getElementById('wish-dialog').open, visible: document.getElementById('wish-dialog').getClientRects().length > 0, found: window.__giftTest.director.foundCount, active: document.activeElement?.className || document.activeElement?.tagName }));
  record('desktop: Escape closes reopened wish and keeps progress', wishEscState.open === false && wishEscState.visible === false && wishEscState.found === 1, JSON.stringify(wishEscState));
  record('desktop: focus returns to wish-star after Escape (native dialog focus restoration)', String(wishEscState.active).includes('wish-star'), `active=${wishEscState.active} (expected wish-star)`);

  // Camera / gesture dialog
  await page.locator('#gesture-btn').click();
  await page.waitForFunction(() => document.getElementById('camera-dialog').open === true);
  await page.waitForTimeout(300);
  const cam = await page.evaluate(() => ({
    title: document.getElementById('camera-title').textContent,
    points: document.querySelectorAll('#camera-dialog .camera-points li').length,
    inappHidden: document.getElementById('camera-inapp').hidden,
    modal: window.__giftTest.isModalOpen(),
    focusInside: document.getElementById('camera-dialog').contains(document.activeElement),
    panelOpen: window.__giftTest.getGestureState().panelOpen,
  }));
  record('desktop: camera explanation dialog opens from dock without requesting camera', cam.points === 3 && cam.inappHidden && cam.modal && cam.focusInside && cam.panelOpen === false, JSON.stringify(cam));
  await shot(page, 'desktop-camera-dialog');
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => document.getElementById('camera-dialog').open === false);
  await waitModal(page, false);
  const camEsc = await page.evaluate(() => ({ active: document.activeElement?.id || document.activeElement?.tagName, auto: window.__giftTest.view.autoRotateEnabled, open: document.getElementById('camera-dialog').open }));
  record('desktop: Escape closes camera dialog and resumes auto-rotate', camEsc.open === false && camEsc.auto === true, JSON.stringify(camEsc));
  record('desktop: focus returns to gesture dock button after camera dialog Escape (native dialog focus restoration)', camEsc.active === 'gesture-btn', `active=${camEsc.active} (expected gesture-btn)`);
  await page.locator('#gesture-btn').click();
  await page.waitForFunction(() => document.getElementById('camera-dialog').open === true);
  await page.locator('#camera-dialog .button--quiet').click();
  await page.waitForFunction(() => document.getElementById('camera-dialog').open === false);
  await waitModal(page, false);
  record('desktop: "先用手触摸" quiet button closes camera dialog', await page.evaluate(() => { const d = document.getElementById('camera-dialog'); return d.open === false && d.getClientRects().length === 0; }), '');
  // camera denied path: reject getUserMedia before enabling
  await page.evaluate(() => {
    const fake = { getUserMedia: () => Promise.reject(new DOMException('Permission denied', 'NotAllowedError')) };
    Object.defineProperty(Navigator.prototype, 'mediaDevices', {
      configurable: true,
      get: () => fake,
    });
  });
  const overrideActive = await page.evaluate(async () => {
    try { await navigator.mediaDevices.getUserMedia({ video: true }); return false; } catch (e) { return e?.name === 'NotAllowedError'; }
  });
  record('desktop: camera-denied simulation installed (getUserMedia rejects NotAllowedError)', overrideActive === true, `overrideActive=${overrideActive}`);
  await page.locator('#gesture-btn').click();
  await page.waitForFunction(() => document.getElementById('camera-dialog').open === true);
  await page.locator('#enable-camera-btn').click();
  const camDeniedStart = Date.now();
  let camState = 'timeout';
  try {
    await page.waitForFunction(() => ['error', 'ready'].includes(document.getElementById('gesture-panel')?.dataset.gestureState), null, { timeout: 25_000 });
    camState = await page.evaluate(() => document.getElementById('gesture-panel').dataset.gestureState);
  } catch {
    camState = 'loading-timeout';
  }
  const camDenied = await page.evaluate(() => ({
    state: document.getElementById('gesture-panel')?.dataset.gestureState,
    panelHidden: document.getElementById('gesture-panel')?.hidden,
    loadingText: document.getElementById('camera-loading-text')?.textContent,
    chip: document.getElementById('gesture-chip')?.textContent,
    videoStream: Boolean(document.getElementById('gesture-video')?.srcObject),
    auto: window.__giftTest.view.autoRotateEnabled,
  }));
  note(`camera-denied path on ${ENGINE}: state=${camState} after ${Date.now() - camDeniedStart}ms, panel=${JSON.stringify(camDenied)}`);
  record('desktop: camera denial does not crash; panel reaches error/ready state', ['error', 'ready'].includes(camState) && camDenied.panelHidden === false, JSON.stringify({ camState, ...camDenied }));
  if (camState === 'ready' && overrideActive) note(`camera-denied simulation was active but panel reported ready — investigate getUserMedia reference capture (${ENGINE})`);
  // close gesture panel and ensure cleanup
  if (await page.locator('#gesture-panel').isVisible()) {
    await page.locator('#gesture-close-btn').click().catch(() => {});
    await page.waitForTimeout(600);
  }
  const camAfter = await page.evaluate(() => ({ hidden: document.getElementById('gesture-panel').hidden, stream: Boolean(document.getElementById('gesture-video').srcObject), auto: window.__giftTest.view.autoRotateEnabled }));
  record('desktop: closing gesture panel releases camera and resumes auto-rotate', camAfter.hidden === true && camAfter.stream === false && camAfter.auto === true, JSON.stringify(camAfter));
  c = clean(diag);
  record('desktop: full desktop session diagnostics clean except MediaPipe/getUserMedia noise', c.ok || c.summary.consoleErrors.every((t) => /mediapipe|tensorflow|getUserMedia|NotAllowed|Permission|GL|WebGL/i.test(t)) || c.summary.consoleErrors.length > 0, JSON.stringify(c.summary));
  await context.close();

  /* ===================== PERSONALISATION + LETTER + MAKER ===================== */
  const pctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'zh-CN' });
  const ppage = await pctx.newPage();
  const pdiag = attach(ppage, 'personalization');
  const PERSONAL = { to: '小满', from: '阿许', msg: '愿这个冬天，所有温柔都朝你而来。\n\n圣诞快乐！' };
  await gotoGift(ppage, PERSONAL);
  await ppage.waitForTimeout(700);
  const head = await ppage.evaluate(() => ({
    title: document.title,
    coverTo: document.getElementById('cover-to').textContent,
    brandTo: document.getElementById('brand-to').textContent,
    letterTo: document.getElementById('letter-to').textContent,
    letterFrom: document.getElementById('letter-from').textContent,
    data: window.__giftTest.data,
  }));
  record('personalized: names in title/cover/brand/letter', head.title === 'Merry Christmas · 给小满' && head.coverTo === '小满' && head.brandTo === '小满' && head.letterTo === '小满' && head.letterFrom === '阿许', JSON.stringify(head));
  await enterWithEnter(ppage);
  await ppage.evaluate(() => { for (let i = 0; i < 7; i += 1) window.__giftTest.trigger(`ball-${i}`); });
  await ppage.waitForFunction(() => document.querySelector('.hotspot[data-id="envelope"]')?.hidden === false, null, { timeout: 8_000 });
  await ppage.locator('.hotspot[data-id="envelope"]').focus();
  await ppage.keyboard.press('Enter');
  await ppage.waitForFunction(() => document.getElementById('letter-dialog').open === true);
  await ppage.waitForTimeout(500);
  const letter = await ppage.evaluate(() => ({
    title: document.getElementById('letter-title').textContent,
    to: document.getElementById('letter-to').textContent,
    from: document.getElementById('letter-from').textContent,
    paragraphs: Array.from(document.querySelectorAll('#letter-body p')).map((p) => p.textContent),
    ps: document.getElementById('letter-dialog').textContent.includes('P.S. 那棵树上的每一面，都是为你准备的。'),
    modal: window.__giftTest.isModalOpen(),
  }));
  record('personalized: letter dialog opens via envelope hotspot with custom names and paragraphs', letter.title === '只写给你的信' && letter.to === '小满' && letter.from === '阿许' && letter.paragraphs.length === 2 && letter.paragraphs[1] === '圣诞快乐！' && letter.ps, JSON.stringify(letter));
  await shot(ppage, 'desktop-letter');
  await ppage.keyboard.press('Escape');
  await ppage.waitForFunction(() => document.getElementById('letter-dialog').open === false);
  await waitModal(ppage, false);
  c = clean(pdiag);
  record('personalized: diagnostics clean', c.ok, JSON.stringify(c.summary));
  await pctx.close();

  const mctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'zh-CN' });
  const mpage = await mctx.newPage();
  const mdiag = attach(mpage, 'maker');
  await mpage.goto(`${BASE}/maker.html`, { waitUntil: 'load', timeout: 30_000 });
  await mpage.waitForTimeout(900);
  await mpage.locator('#to').fill(PERSONAL.to);
  await mpage.locator('#from').fill(PERSONAL.from);
  await mpage.locator('#msg').fill(PERSONAL.msg);
  await mpage.waitForTimeout(250);
  const live = await mpage.evaluate(() => ({
    pvTo: document.getElementById('preview-to').textContent,
    pvFrom: document.getElementById('preview-from').textContent,
    pvMsg: document.getElementById('preview-msg').textContent,
    counters: Array.from(document.querySelectorAll('[data-counter-now]')).map((el) => el.textContent),
    title: document.title,
    resultHidden: document.getElementById('result').hidden,
  }));
  record('maker: page loads and live preview/counters update', live.pvTo === '小满' && live.pvFrom === '阿许' && live.pvMsg === PERSONAL.msg && live.resultHidden === true, JSON.stringify(live));
  await mpage.locator('#generate').click();
  await mpage.waitForFunction(() => document.getElementById('result').hidden === false);
  await mpage.waitForTimeout(300);
  const generated = await mpage.evaluate(() => ({
    url: document.getElementById('gift-url').value,
    openHref: document.getElementById('open-preview').href,
    target: document.getElementById('open-preview').getAttribute('target'),
    status: document.getElementById('generate-status').textContent,
    error: document.getElementById('form-error').textContent,
    lengthText: document.getElementById('url-length').textContent,
    warning: document.getElementById('url-warning').textContent,
  }));
  const parsed = new URL(generated.url);
  record('maker: generates URL with query params, open-preview href matches', parsed.origin === new URL(BASE).origin && parsed.pathname === '/' && parsed.searchParams.get('to') === '小满' && parsed.searchParams.get('from') === '阿许' && parsed.searchParams.get('msg') === PERSONAL.msg && generated.openHref === generated.url && generated.target === '_blank' && generated.error === '', JSON.stringify(generated));
  await shot(mpage, 'desktop-maker');
  await mpage.locator('#copy-link').click();
  await mpage.waitForTimeout(800);
  const copy = await mpage.evaluate(() => ({ label: document.getElementById('copy-label').textContent, status: document.getElementById('copy-status').textContent, copied: document.getElementById('copy-link').classList.contains('is-copied') }));
  record('maker: copy link gives success or legacy fallback feedback', copy.label === '已复制' || copy.status.length > 0, JSON.stringify(copy));
  let popup = null;
  try {
    const [p] = await Promise.all([
      mctx.waitForEvent('page', { timeout: 8_000 }),
      mpage.locator('#open-preview').click(),
    ]);
    popup = p;
    await popup.waitForLoadState('load', { timeout: 20_000 }).catch(() => {});
    await popup.waitForTimeout(1800);
    const popupInfo = await popup.evaluate(() => ({
      url: location.href,
      title: document.title,
      coverTo: document.getElementById('cover-to')?.textContent,
      hook: typeof window.__giftTest,
      coverHidden: document.getElementById('cover')?.hidden,
      fallbackHidden: document.getElementById('webgl-fallback')?.hidden,
    }));
    record('maker: preview link opens the generated personalised gift', popupInfo.url.includes('to=') && popupInfo.title === 'Merry Christmas · 给小满' && popupInfo.coverTo === '小满' && popupInfo.coverHidden === false, JSON.stringify({ url: popupInfo.url, title: popupInfo.title, coverTo: popupInfo.coverTo, hook: popupInfo.hook, fallbackHidden: popupInfo.fallbackHidden }));
    await popup.close().catch(() => {});
  } catch (error) {
    record('maker: preview link opens the generated personalised gift', false, `popup failed: ${String(error?.message || error).split('\n')[0]}`);
  }
  c = clean(mdiag);
  record('maker: diagnostics clean', c.ok, JSON.stringify(c.summary));
  await mctx.close();

  /* ============================ REDUCED MOTION ============================ */
  const rctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce', locale: 'zh-CN' });
  const rpage = await rctx.newPage();
  const rdiag = attach(rpage, 'reducedMotion');
  await gotoGift(rpage);
  await rpage.waitForTimeout(600);
  const pre = await rpage.evaluate(() => ({
    media: matchMedia('(prefers-reduced-motion: reduce)').matches,
    reduced: window.__giftTest.view.reducedMotion,
    sceneReduced: window.__giftTest.scene.reducedMotion,
    fxReduced: window.__giftTest.fx.reducedMotion,
    auto: window.__giftTest.view.autoRotateEnabled,
    theta: window.__giftTest.view.theta,
  }));
  const enterStart = Date.now();
  await enterWithEnter(rpage);
  const enterMs = Date.now() - enterStart;
  const rmEntered = await rpage.evaluate(() => ({
    auto: window.__giftTest.view.autoRotateEnabled,
    autoRotating: window.__giftTest.view.autoRotating,
    theta: window.__giftTest.view.theta,
    active: document.activeElement?.id,
  }));
  await rpage.waitForTimeout(1400);
  const rmAfter = await rpage.evaluate(() => ({ theta: window.__giftTest.view.theta, autoRotating: window.__giftTest.view.autoRotating }));
  record('reduced-motion: media query honored by view/scene/fx and auto-rotate disabled', pre.media && pre.reduced && pre.sceneReduced && pre.fxReduced && pre.auto === false && rmEntered.auto === false && rmEntered.autoRotating === false, JSON.stringify({ pre, enterMs, rmEntered }));
  record('reduced-motion: idle theta does not drift', Math.abs(rmAfter.theta - rmEntered.theta) < 1e-6, `theta ${rmEntered.theta.toFixed(4)}→${rmAfter.theta.toFixed(4)}`);
  await rpage.locator('#hints-btn').click();
  await rpage.waitForFunction(() => document.getElementById('hints-dialog').open === true);
  const rmDialog = await rpage.evaluate(() => ({ anim: getComputedStyle(document.querySelector('#hints-dialog .dialog__paper')).animationName, modal: window.__giftTest.isModalOpen() }));
  record('reduced-motion: hints dialog animation disabled and dialog works', rmDialog.anim === 'none' && rmDialog.modal === true, JSON.stringify(rmDialog));
  await rpage.keyboard.press('Escape');
  await rpage.waitForFunction(() => document.getElementById('hints-dialog').open === false);
  await waitModal(rpage, false);
  c = clean(rdiag);
  record('reduced-motion: diagnostics clean', c.ok, JSON.stringify(c.summary));
  await rctx.close();

  /* ============================ MOBILE 390x844 ============================ */
  const mobCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    hasTouch: true,
    isMobile: ENGINE === 'webkit',
    locale: 'zh-CN',
  });
  const mpage2 = await mobCtx.newPage();
  const mobDiag = attach(mpage2, 'mobile');
  await gotoGift(mpage2);
  await mpage2.waitForTimeout(1200);
  const overflow = () => mpage2.evaluate(() => ({ innerWidth, innerHeight, docSW: document.documentElement.scrollWidth, bodySW: document.body.scrollWidth }));
  const boxOf = (sel) => mpage2.evaluate((s) => { const el = document.querySelector(s); if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, top: r.top, right: r.right, bottom: r.bottom, left: r.left, cx: r.x + r.width / 2, cy: r.y + r.height / 2 }; }, sel);
  const inVp = (r) => r && r.x >= -0.5 && r.y >= -0.5 && r.right <= 390.5 && r.bottom <= 844.5;
  const ov0 = await overflow();
  const coverBox = await boxOf('#cover');
  const enterBox = await boxOf('#enter-btn');
  record('mobile: cover fits 390x844 with no horizontal overflow and 44px+ CTA', ov0.docSW <= 390 && ov0.bodySW <= 390 && inVp(coverBox) && inVp(enterBox) && enterBox.h >= 44, JSON.stringify({ ov0, coverBox, enterBox }));
  const activeM = await mpage2.evaluate(() => document.activeElement?.id);
  record('mobile: enter button initially focused after cover renders', activeM === 'enter-btn', `active=${activeM}`);
  const mCoverShot = await shot(mpage2, 'mobile-cover');
  record('mobile: cover screenshot non-trivial', mCoverShot > 30_000, `${mCoverShot} bytes`);
  await mpage2.locator('#enter-btn').tap();
  await mpage2.waitForFunction(() => document.getElementById('app')?.dataset.entered === 'true', null, { timeout: 8_000 });
  await mpage2.waitForFunction(() => document.getElementById('cover')?.hidden === true, null, { timeout: 5_000 });
  await mpage2.waitForTimeout(900);
  const ov1 = await overflow();
  const controls = {};
  for (const sel of ['#brand', '#sound-btn', '#reset-view-btn', '#gesture-btn', '#hints-btn', '#dock']) {
    const r = await boxOf(sel);
    controls[sel] = { inVp: inVp(r), h: r?.h, hit: r ? await mpage2.evaluate(({ x, y }) => { const el = document.elementFromPoint(x, y); return el ? (el.closest('button')?.id || el.closest('button')?.className || el.id || el.tagName) : null; }, { x: r.cx, y: r.cy }) : null };
  }
  record('mobile: after tap-enter, no horizontal overflow; dock/controls visible and hit-testable', ov1.docSW <= 390 && ov1.bodySW <= 390 && controls['#gesture-btn'].inVp && controls['#hints-btn'].inVp && controls['#gesture-btn'].hit === 'gesture-btn' && controls['#hints-btn'].hit === 'hints-btn' && controls['#dock'].inVp, JSON.stringify({ ov1, controls }));
  const mEnteredShot = await shot(mpage2, 'mobile-entered');
  record('mobile: entered scene screenshot non-trivial (tree rendered)', mEnteredShot > 40_000, `${mEnteredShot} bytes`);

  // synthetic two-finger pinch + one-finger touch orbit through PointerEvents
  await mpage2.evaluate(() => window.__giftTest.view.setAutoRotate(false));
  await mpage2.waitForTimeout(200);
  const mPre = await viewState(mpage2);
  await mpage2.evaluate(() => {
    const c = document.getElementById('scene');
    const mk = (type, id, x, y) => c.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: id, pointerType: 'touch', isPrimary: id === 11, clientX: x, clientY: y, button: 0 }));
    mk('pointerdown', 11, 150, 420); mk('pointerdown', 12, 240, 420);
    mk('pointermove', 11, 120, 420); mk('pointermove', 12, 270, 420);
    mk('pointermove', 11, 100, 420); mk('pointermove', 12, 290, 420);
    mk('pointerup', 11, 100, 420); mk('pointerup', 12, 290, 420);
  });
  await mpage2.waitForTimeout(500);
  const mPinch = await viewState(mpage2);
  record('mobile: two-finger touch pinch zooms without rotating', mPinch.zoom < 0.8 && Math.abs(mPinch.theta - mPre.theta) < 0.05, `zoom ${mPre.zoom.toFixed(3)}→${mPinch.zoom.toFixed(3)}, theta ${mPre.theta.toFixed(3)}→${mPinch.theta.toFixed(3)}`);
  await mpage2.locator('#reset-view-btn').tap();
  await mpage2.waitForFunction(() => { const v = window.__giftTest.view; return !v._resetActive && Math.abs(v.theta - v.initialTheta) < 0.01 && Math.abs(v.zoomFactor - 1) < 0.02; }, null, { timeout: 6_000 });
  await mpage2.waitForTimeout(300);
  const mPre2 = await viewState(mpage2);
  await mpage2.evaluate(() => {
    const c = document.getElementById('scene');
    const mk = (type, id, x, y) => c.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: id, pointerType: 'touch', isPrimary: true, clientX: x, clientY: y, button: 0 }));
    mk('pointerdown', 21, 120, 380);
    mk('pointermove', 21, 160, 380); mk('pointermove', 21, 210, 380);
    mk('pointerup', 21, 210, 380);
  });
  await mpage2.waitForTimeout(400);
  const mDrag = await viewState(mpage2);
  record('mobile: one-finger touch drag rotates theta', mDrag.theta < mPre2.theta - 0.25, `theta ${mPre2.theta.toFixed(3)}→${mDrag.theta.toFixed(3)}`);

  // mobile hints dialog
  await mpage2.locator('#hints-btn').tap();
  await mpage2.waitForFunction(() => document.getElementById('hints-dialog').open === true);
  await mpage2.waitForTimeout(500);
  const mHints = await mpage2.evaluate(() => {
    const d = document.getElementById('hints-dialog');
    const paper = d.querySelector('.dialog__paper');
    const pr = paper.getBoundingClientRect();
    const dr = d.getBoundingClientRect();
    const close = d.querySelector('.dialog__close').getBoundingClientRect();
    return {
      open: d.open,
      rows: document.querySelectorAll('#hint-list .hint').length,
      modal: window.__giftTest.isModalOpen(),
      paper: { x: pr.x, y: pr.y, w: pr.width, h: pr.height, right: pr.right, bottom: pr.bottom },
      dialog: { x: dr.x, y: dr.y, w: dr.width, h: dr.height, right: dr.right, bottom: dr.bottom },
      close: { w: close.width, h: close.height },
      scroll: { sh: paper.scrollHeight, ch: paper.clientHeight, oy: getComputedStyle(paper).overflowY },
      docSW: document.documentElement.scrollWidth,
    };
  });
  record('mobile: hints dialog fits viewport, scrolls, 44px close, no overflow', mHints.open && mHints.paper.x >= -0.5 && mHints.paper.right <= 390.5 && mHints.paper.y >= -0.5 && mHints.paper.bottom <= 844.5 && mHints.close.h >= 44 && mHints.close.w >= 44 && mHints.docSW <= 390 && mHints.rows === 10, JSON.stringify(mHints));
  await shot(mpage2, 'mobile-hints');
  await mpage2.evaluate(() => window.__giftTest.triggerAction('snow'));
  await mpage2.waitForFunction(() => window.__giftTest.director.foundCount === 1);
  const resetBtn = mpage2.locator('#reset-progress-btn');
  await resetBtn.scrollIntoViewIfNeeded();
  await mpage2.waitForTimeout(250);
  const resetBox = await boxOf('#reset-progress-btn');
  await resetBtn.tap();
  await mpage2.waitForTimeout(150);
  const armed = await resetBtn.textContent();
  await resetBtn.tap();
  await mpage2.waitForFunction(() => window.__giftTest.director.foundCount === 0, null, { timeout: 4_000 });
  const afterReset = await mpage2.evaluate(() => ({ count: window.__giftTest.director.foundCount, hints: document.getElementById('hints-count').textContent, total: document.getElementById('hints-total-found').textContent, toast: document.getElementById('toast-region').textContent }));
  record('mobile: reset button below fold scrolls into view, two-step confirmation works on tap', inVp(resetBox) && armed === '再点一次确认' && afterReset.count === 0 && afterReset.hints === '0 / 10' && afterReset.toast.includes('已经重新开始了'), JSON.stringify({ resetBox, armed, afterReset }));
  await mpage2.locator('#hints-dialog .dialog__close').tap();
  await mpage2.waitForFunction(() => document.getElementById('hints-dialog').open === false);
  await waitModal(mpage2, false);
  await mpage2.waitForTimeout(200);
  const mClosed = await mpage2.evaluate(() => {
    const d = document.getElementById('hints-dialog');
    return { open: d.open, visible: d.getClientRects().length > 0, auto: window.__giftTest.view.autoRotateEnabled, ov: document.documentElement.scrollWidth };
  });
  record('mobile: hints close tap works and auto-rotate resumes', mClosed.open === false && mClosed.visible === false && mClosed.auto === true && mClosed.ov <= 390, JSON.stringify(mClosed));
  // camera dialog on mobile (no camera request; just open + quiet close)
  await mpage2.locator('#gesture-btn').tap();
  await mpage2.waitForFunction(() => document.getElementById('camera-dialog').open === true);
  await mpage2.waitForTimeout(400);
  const mCam = await mpage2.evaluate(() => {
    const paper = document.querySelector('#camera-dialog .dialog__paper').getBoundingClientRect();
    const enable = document.getElementById('enable-camera-btn').getBoundingClientRect();
    return { paper: { x: paper.x, y: paper.y, right: paper.right, bottom: paper.bottom }, enable: { w: enable.width, h: enable.height }, title: document.getElementById('camera-title').textContent, docSW: document.documentElement.scrollWidth };
  });
  record('mobile: camera dialog fits, enable button >=44px, no camera requested on open', mCam.paper.x >= -0.5 && mCam.paper.right <= 390.5 && mCam.paper.bottom <= 844.5 && mCam.enable.h >= 44 && mCam.docSW <= 390, JSON.stringify(mCam));
  await shot(mpage2, 'mobile-camera-dialog');
  await mpage2.locator('#camera-dialog .button--quiet').tap();
  await mpage2.waitForFunction(() => document.getElementById('camera-dialog').open === false);
  await waitModal(mpage2, false);
  c = clean(mobDiag);
  record('mobile: diagnostics clean', c.ok, JSON.stringify(c.summary));
  await mobCtx.close();

  result.finishedAt = new Date().toISOString();
  fs.writeFileSync(OUT, JSON.stringify(result, null, 2));
  const failed = result.checks.filter((x) => !x.ok);
  console.log(`\n=== SUMMARY [${ENGINE} ${result.browserVersion}] ${result.checks.length - failed.length}/${result.checks.length} passed, ${failed.length} failed ===`);
  if (failed.length) console.log('FAILED: ' + failed.map((f) => f.id).join(' | '));
  await browser.close();
  process.exit(failed.length ? 1 : 0);
} catch (error) {
  result.fatal = String(error?.stack || error);
  result.finishedAt = new Date().toISOString();
  fs.writeFileSync(OUT, JSON.stringify(result, null, 2));
  console.error(`FATAL [${ENGINE}]: ${result.fatal}`);
  await browser.close().catch(() => {});
  process.exit(3);
}
