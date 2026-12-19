/**
 * 1. Load, diagnostics, cover and enter flow.
 *
 * These specs deliberately assert *zero* console errors / page errors / 404s /
 * cross-origin requests. The only thing allowed to 404 would be a missing
 * optional static asset; nothing is allowlisted here.
 */
import fs from 'node:fs';
import { test, expect } from '@playwright/test';
import {
  attachDiagnostics,
  expectCleanDiagnostics,
  gotoGift,
  enterGift,
  openGift,
  readGiftState,
  screenshot,
} from './helpers/gift.mjs';

test.describe('load + diagnostics', () => {
  test('test-mode page loads cleanly: no console/page errors, no 404s, same-origin only', async ({
    page,
  }) => {
    const diag = attachDiagnostics(page);
    await gotoGift(page, {});
    await page.waitForTimeout(1200);
    const origin = new URL(page.url()).origin;

    const info = await page.evaluate(() => {
      const canvas = document.getElementById('scene');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      const rect = canvas.getBoundingClientRect();
      return {
        hook: typeof window.__giftTest === 'object' && window.__giftTest !== null,
        title: document.title,
        noJs: document.documentElement.classList.contains('no-js'),
        palette: document.documentElement.dataset.palette,
        canvas: {
          width: canvas.width,
          height: canvas.height,
          cssWidth: rect.width,
          cssHeight: rect.height,
          webgl: Boolean(gl),
        },
        fallbackHidden: document.getElementById('webgl-fallback').hidden,
        coverHidden: document.getElementById('cover').hidden,
        coverTo: document.getElementById('cover-to').textContent,
        appInert: document.getElementById('app').inert,
        quality: window.__giftTest.getQuality(),
        hotspotCount: document.querySelectorAll('.hotspot').length,
        fontLoaded: [...document.fonts].filter((face) => face.status === 'loaded').length,
      };
    });

    expect(info.hook, 'window.__giftTest should be exposed with ?test=1').toBe(true);
    expect(info.title).toBe('Merry Christmas · 一棵只为你亮的树');
    expect(info.noJs, 'no-js class removed by JS').toBe(false);
    expect(info.palette).toBe('rose');
    expect(info.canvas.webgl, 'WebGL context should be available').toBe(true);
    expect(info.canvas.width).toBeGreaterThan(0);
    expect(info.canvas.height).toBeGreaterThan(0);
    expect(info.canvas.cssWidth).toBeGreaterThan(0);
    expect(info.canvas.cssHeight).toBeGreaterThan(0);
    expect(info.fallbackHidden, 'WebGL fallback must stay hidden').toBe(true);
    expect(info.coverHidden, 'cover starts visible').toBe(false);
    expect(info.coverTo).toBe('最特别的你');
    expect(info.appInert, 'scene is inert until the cover is dismissed').toBe(true);
    expect(info.quality).toBe('high');
    expect(info.hotspotCount).toBe(16); // star + 7 balls + 3 gifts + heart, globe, light, bell, envelope
    expect(info.fontLoaded, 'vendored display font should load').toBeGreaterThan(0);

    // Network: every request same-origin, no failures, no 404s, favicon present.
    expectCleanDiagnostics(diag, origin);
    const urls = diag.requests;
    expect(urls.some((u) => /\/assets\/app\.js$/.test(u)), 'app bundle requested').toBe(true);
    expect(urls.some((u) => /\/assets\/app\.css$/.test(u)), 'app stylesheet requested').toBe(true);
    expect(urls.some((u) => /\/favicon\.svg$/.test(u)), 'favicon requested').toBe(true);
    expect(urls.some((u) => /\.woff2$/.test(u)), 'a vendored font was requested').toBe(true);

    await screenshot(page, 'e2e-01-cover.png');
  });

  test('production page (no ?test) does not expose test hooks but loads and enters cleanly', async ({
    page,
  }) => {
    const diag = attachDiagnostics(page);
    await page.goto('/', { waitUntil: 'load' });
    await page.waitForTimeout(1600);
    const origin = new URL(page.url()).origin;

    const before = await page.evaluate(() => ({
      hookType: typeof window.__giftTest,
      coverHidden: document.getElementById('cover').hidden,
      fallbackHidden: document.getElementById('webgl-fallback').hidden,
      appInert: document.getElementById('app').inert,
      canvasWidth: document.getElementById('scene').width,
    }));
    expect(before.hookType, 'no test hook without ?test').toBe('undefined');
    expect(before.coverHidden).toBe(false);
    expect(before.fallbackHidden).toBe(true);
    expect(before.appInert).toBe(true);
    expect(before.canvasWidth).toBeGreaterThan(0);

    await page.click('#enter-btn');
    await page.waitForFunction(() => document.getElementById('app')?.dataset.entered === 'true', null, {
      timeout: 6_000,
    });
    await page.waitForTimeout(500);
    await expect(page.locator('#whisper')).toBeVisible({timeout:12000});
    const after = await page.evaluate(() => ({
      coverHidden: document.getElementById('cover').hidden,
      appInert: document.getElementById('app').inert,
      whisper: document.getElementById('whisper').hidden ? null : document.getElementById('whisper-text').textContent,
      gestureBtnExpanded: document.getElementById('gesture-btn').getAttribute('aria-expanded'),
    }));
    expect(after.coverHidden).toBe(true);
    expect(after.appInert).toBe(false);
    expect(after.whisper).toContain('树为你亮了');
    expect(after.gestureBtnExpanded).toBe('false');

    expectCleanDiagnostics(diag, origin);
  });

  test('cover: defaults shown, enter button focused, Enter on the keyboard enters the gift', async ({
    page,
  }) => {
    const diag = attachDiagnostics(page);
    await gotoGift(page, {});
    await page.waitForTimeout(500);
    const origin = new URL(page.url()).origin;

    await expect(page.locator('#cover')).toBeVisible();
    await expect(page.locator('#cover-title')).toContainText('Merry');
    await expect(page.locator('#cover-title')).toContainText('Christmas');
    await expect(page.locator('#cover-to')).toHaveText('最特别的你');
    await expect(page.locator('#enter-btn')).toHaveText('拆开礼物');
    await expect(page.locator('#enter-btn')).toBeFocused();
    expect(await page.evaluate(() => document.getElementById('app').inert)).toBe(true);

    await page.keyboard.press('Enter');
    await page.waitForFunction(() => document.getElementById('app')?.dataset.entered === 'true', null, {
      timeout: 6_000,
    });
    await page.waitForFunction(() => document.getElementById('cover').hidden === true, null, {
      timeout: 3_000,
    });
    await page.waitForTimeout(400);

    await expect(page.locator('#cover')).toBeHidden();
    expect(await page.evaluate(() => document.getElementById('app').inert)).toBe(false);
    expect(await page.evaluate(() => document.activeElement?.id)).toBe('gesture-btn');
    await expect(page.locator('#dock')).toBeVisible();
    await expect(page.locator('#scene')).toBeVisible();
    await expect(page.locator('#hud')).toBeVisible();
    await expect(page.locator('#whisper')).toBeVisible({timeout:12000});
    await expect(page.locator('#whisper-text')).toContainText('树为你亮了');

    const state = await readGiftState(page);
    expect(state.entered).toBe(true);
    expect(state.found).toBe(0);
    expect(state.hintsCount).toBe('0 / 10');
    expect(state.view.auto, 'auto-rotation starts after entering').toBe(true);
    expect(state.palette).toBe('rose');

    // The tree is actually drawn: the renderer is running and has uploaded
    // geometry/programs/textures (readPixels is unreliable without
    // preserveDrawingBuffer, so we use renderer stats + the evidence screenshot).
    const render = await page.evaluate(() => {
      const t = window.__giftTest;
      const canvas = document.getElementById('scene');
      return {
        frame: t.scene.renderer.info.render.frame,
        calls: t.scene.renderer.info.render.calls,
        programs: t.scene.renderer.info.programs?.length ?? 0,
        textures: t.scene.renderer.info.memory.textures,
        geometries: t.scene.renderer.info.memory.geometries,
        sceneChildren: t.scene.scene.children.length,
        composerPasses: t.scene.composer?.passes?.length ?? 0,
        dataUrlLength: canvas.toDataURL('image/png').length,
      };
    });
    expect(render.frame, 'render loop has drawn frames').toBeGreaterThan(0);
    expect(render.calls, 'render passes are issued').toBeGreaterThan(0);
    expect(render.programs, 'shader programs compiled').toBeGreaterThan(0);
    expect(render.geometries, 'scene geometry uploaded').toBeGreaterThan(0);
    expect(render.sceneChildren, 'scene graph is populated').toBeGreaterThan(0);
    expect(render.composerPasses, 'post-processing composer is active').toBeGreaterThan(0);
    expect(render.dataUrlLength, 'rendered canvas should not be an empty image').toBeGreaterThan(5_000);

    const shot = await screenshot(page, 'e2e-01-entered.png');
    expect(fs.statSync(shot).size, 'evidence screenshot should show a rendered scene, not a blank page').toBeGreaterThan(80_000);
    expectCleanDiagnostics(diag, origin);
  });

  test('sound toggle syncs both buttons and persists the preference across reload', async ({
    page,
  }) => {
    const diag = attachDiagnostics(page);
    await gotoGift(page, {});
    await page.waitForTimeout(500);
    const origin = new URL(page.url()).origin;

    await expect(page.locator('#cover-sound-btn')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#cover-sound-label')).toHaveText('音乐 · 开');
    expect(await page.evaluate(() => window.__giftTest.audio.muted)).toBe(false);

    // Mute from the cover.
    await page.locator('#cover-sound-btn').click();
    await page.waitForTimeout(300);
    await expect(page.locator('#cover-sound-btn')).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('#cover-sound-label')).toHaveText('音乐 · 关');
    expect(await page.evaluate(() => window.__giftTest.audio.muted)).toBe(true);
    expect(await page.evaluate(() => localStorage.getItem('pinkmas.sound.v1'))).toBe('off');

    // Preference survives a reload.
    await page.reload({ waitUntil: 'load' });
    await page.waitForFunction(() => Boolean(window.__giftTest), null, { timeout: 15_000 });
    await page.waitForTimeout(500);
    await expect(page.locator('#cover-sound-btn')).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('#cover-sound-label')).toHaveText('音乐 · 关');
    expect(await page.evaluate(() => window.__giftTest.audio.muted)).toBe(true);

    // Re-enable, enter, then mute via the HUD button.
    await page.locator('#cover-sound-btn').click();
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => localStorage.getItem('pinkmas.sound.v1'))).toBe('on');
    await enterGift(page);
    await page.waitForTimeout(200);
    await expect(page.locator('#sound-btn')).toHaveAttribute('aria-pressed', 'true');
    await page.locator('#sound-btn').click();
    await page.waitForTimeout(300);
    await expect(page.locator('#sound-btn')).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('#sound-btn')).toHaveAttribute('aria-label', '开启声音');
    expect(await page.evaluate(() => window.__giftTest.audio.muted)).toBe(true);
    expect(await page.evaluate(() => localStorage.getItem('pinkmas.sound.v1'))).toBe('off');

    expectCleanDiagnostics(diag, origin);
  });
});
