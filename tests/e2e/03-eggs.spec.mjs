/**
 * 3. The ten easter eggs, progress persistence and reset.
 *
 * The main playthrough drives the real UI: keyboard-focused hotspot buttons
 * (Enter), real typing/submitting in the wish dialog, real clicks on the title
 * for aurora, real keyboard rotation for "看遍每一面", and the letter dialog.
 */
import { test, expect } from '@playwright/test';
import {
  openGift,
  activateHotspotWithKeyboard,
  activateHotspotByRotating,
  waitForEnvelopeRevealed,
  disableAutoRotate,
  readGiftState,
  expectCleanDiagnostics,
  screenshot,
} from './helpers/gift.mjs';

const WISH_TEXT = '愿这个冬天，所有温柔都朝你而来。';
const ALL_EGG_IDS = [
  'wish',
  'balls',
  'gifts',
  'snow',
  'hearts',
  'lights',
  'circle',
  'aurora',
  'bell',
  'letter',
];

async function submitWishViaKeyboard(page, text = WISH_TEXT) {
  await activateHotspotWithKeyboard(page, 'star');
  await expect(page.locator('#wish-dialog')).toBeVisible();
  await expect(page.locator('#wish-input')).toBeFocused();
  await page.locator('#wish-input').fill(text);
  await page.locator('#wish-form button[type="submit"]').click();
  await expect(page.locator('#wish-dialog')).toBeHidden();
  await page.waitForFunction(() => window.__giftTest.director.progress.found.wish === true, null, {
    timeout: 5_000,
  });
}

test.describe('ten easter eggs', () => {
  test('wish star: keyboard hotspot opens dialog, blank submit shows error, submit saves wish + focus returns', async ({
    page,
  }) => {
    const { diag, origin } = await openGift(page);
    const beforeAuto = await readGiftState(page);

    await activateHotspotWithKeyboard(page, 'star');
    await expect(page.locator('#wish-dialog')).toBeVisible();
    await page.waitForFunction(() => document.getElementById('wish-dialog').open === true);
    await expect(page.locator('#wish-input')).toBeFocused();
    expect(await page.evaluate(() => window.__giftTest.isModalOpen())).toBe(true);
    expect((await readGiftState(page)).view.auto, 'auto-rotation pauses behind the dialog').toBe(false);
    expect(beforeAuto.view.auto).toBe(true);
    await expect(page.locator('#wish-form')).toHaveAttribute('novalidate', '');
    await expect(page.locator('#wish-input')).toHaveAttribute('maxlength', '200');

    // Blank submission: inline error, dialog stays open, focus returns to input.
    await page.locator('#wish-form button[type="submit"]').click();
    await expect(page.locator('#wish-error')).toHaveText('写一句小小的愿望吧。');
    await expect(page.locator('#wish-dialog')).toBeVisible();
    await expect(page.locator('#wish-input')).toBeFocused();
    expect(await page.evaluate(() => window.__giftTest.director.foundCount)).toBe(0);

    // Whitespace-only is also rejected by the sanitiser.
    await page.locator('#wish-input').fill('   \n  ');
    await page.locator('#wish-form button[type="submit"]').click();
    await expect(page.locator('#wish-error')).toHaveText('写一句小小的愿望吧。');
    expect(await page.evaluate(() => window.__giftTest.director.foundCount)).toBe(0);

    // Real typing + live counter + submit.
    await page.locator('#wish-input').fill('');
    await page.locator('#wish-input').pressSequentially(WISH_TEXT);
    await expect(page.locator('#wish-count')).toHaveText(String(Array.from(WISH_TEXT).length));
    await expect(page.locator('#wish-copy-btn')).toBeVisible(); // typing reveals the copy button
    await page.locator('#wish-form button[type="submit"]').click();
    await expect(page.locator('#wish-dialog')).toBeHidden();
    await page.waitForFunction(() => window.__giftTest.director.progress.found.wish === true, null, {
      timeout: 5_000,
    });
    // The dialog's native close event lands one task later; wait for it so
    // modal-gated state (auto-rotation, gesture pause) can settle.
    await page.waitForFunction(() => window.__giftTest.isModalOpen() === false, null, { timeout: 2_000 });

    const after = await readGiftState(page);
    expect(after.found).toBe(1);
    expect(after.progress.found).toEqual({ wish: true });
    expect(after.modal).toBe(false);
    expect(after.view.auto, 'auto-rotation resumes after the dialog closes').toBe(true);
    expect(after.hintsCount).toBe('1 / 10');

    // Wish star button appears and carries the saved wish.
    const wishStar = page.locator('.wish-star');
    await expect(wishStar).toBeVisible();
    await expect(wishStar).toHaveAttribute('aria-label', `查看我的愿望：${WISH_TEXT}`);
    await expect(wishStar).toHaveAttribute('title', WISH_TEXT);

    // Persisted per recipient: wish + progress.
    const storage = await page.evaluate(() => ({ ...localStorage }));
    const wishKey = Object.keys(storage).find((key) => key.startsWith('pinkmas.wish.v1.'));
    const progressKey = Object.keys(storage).find((key) => key.startsWith('pinkmas.progress.v1.'));
    expect(wishKey, 'wish is stored under the per-recipient key').toBeTruthy();
    expect(progressKey, 'progress is stored under the per-recipient key').toBeTruthy();
    expect(storage[wishKey]).toBe(WISH_TEXT);
    expect(JSON.parse(storage[progressKey]).found).toEqual({ wish: true });

    // Focus returns to the activating hotspot.
    await expect(page.locator('.hotspot[data-id="star"]')).toBeFocused();

    expectCleanDiagnostics(diag, origin);
  });

  test('all ten eggs via real UI interactions reach 10 / 10', async ({ page }) => {
    test.setTimeout(90_000);
    const { diag, origin } = await openGift(page);
    // Deterministic camera: back-side ornaments are only reachable after
    // rotating the tree, and we want that rotation to come from our input.
    await disableAutoRotate(page);
    await page.waitForTimeout(150);

    // --- 1. 许愿星 via keyboard hotspot + real typing/submitting.
    await submitWishViaKeyboard(page);
    expect((await readGiftState(page)).hintsCount).toBe('1 / 10');

    // --- 2. 七枚许愿球 via keyboard-focused hotspots. Balls 3-6 sit on the
    // back of the tree, so rotate with real ArrowRight presses until each
    // hotspot is facing the camera (the app intentionally hides them from the front).
    for (let i = 0; i < 7; i += 1) {
      await activateHotspotByRotating(page, `ball-${i}`);
      await page.waitForFunction(
        (index) => window.__giftTest.director.progress.balls[index] === true,
        i,
        { timeout: 3_000 },
      );
    }
    const ballsState = await readGiftState(page);
    expect(ballsState.progress.balls).toEqual([true, true, true, true, true, true, true]);
    expect(ballsState.progress.found.balls).toBe(true);
    expect(ballsState.found, 'wish + balls').toBe(2);
    expect(await page.evaluate(() => window.__giftTest.director.envelopeUnlocked)).toBe(true);
    // The envelope is hidden until its reveal whisper line starts (~3.8s after the 7th ball).
    await waitForEnvelopeRevealed(page);
    const envelopeLabel = await page.locator('.hotspot[data-id="envelope"]').getAttribute('aria-label');
    expect(envelopeLabel).toBe('树下的一封信');

    // --- 3. 三只礼物盒.
    for (let i = 0; i < 3; i += 1) {
      await activateHotspotByRotating(page, `gift-${i}`);
      await page.waitForFunction(
        (index) => window.__giftTest.director.progress.gifts[index] === true,
        i,
        { timeout: 3_000 },
      );
    }
    let state = await readGiftState(page);
    expect(state.progress.gifts).toEqual([true, true, true]);
    expect(state.progress.found.gifts).toBe(true);
    expect(state.progress.found.wish).toBe(true);
    expect(state.progress.found.balls).toBe(true);
    // Rotating to the back for the back-side gifts may already have swept all
    // 12 sectors, which legitimately earns 看遍每一面; count whatever the
    // director recorded and assert the flags below instead of a rigid total.
    expect(state.found).toBeGreaterThanOrEqual(3);
    expect(state.found).toBe(Object.values(state.progress.found).filter(Boolean).length);

    // --- 4. 一场雪 / 心形烟花 / 换一种光 / 树后的铃铛 via hotspots.
    for (const [id, egg] of [
      ['globe', 'snow'],
      ['heart', 'hearts'],
      ['light', 'lights'],
      ['bell', 'bell'],
    ]) {
      await activateHotspotByRotating(page, id);
      await page.waitForFunction(
        (eggId) => window.__giftTest.director.progress.found[eggId] === true,
        egg,
        { timeout: 3_000 },
      );
    }
    state = await readGiftState(page);
    for (const egg of ['snow', 'hearts', 'lights', 'bell']) {
      expect(state.progress.found[egg], `${egg} should be marked found`).toBe(true);
    }
    expect(state.palette, 'light egg cycles the palette from rose to champagne').toBe('champagne');
    for (const egg of ['wish', 'balls', 'gifts', 'snow', 'hearts', 'lights', 'bell']) {
      expect(state.progress.found[egg], `${egg} should be found`).toBe(true);
    }
    expect(state.found).toBeGreaterThanOrEqual(7);
    expect(state.found).toBe(Object.values(state.progress.found).filter(Boolean).length);

    // --- 5. 极光: tap the title five times ("试试轻轻点它五次").
    for (let i = 0; i < 5; i += 1) {
      await page.locator('#brand').click();
      await page.waitForTimeout(60);
    }
    await page.waitForFunction(() => window.__giftTest.director.progress.found.aurora === true, null, {
      timeout: 3_000,
    });
    await expect(page.locator('#aurora')).toHaveClass(/is-active/);
    const afterAurora = await readGiftState(page);
    expect(afterAurora.progress.found.aurora, 'aurora should be marked found').toBe(true);
    expect(afterAurora.found).toBeGreaterThanOrEqual(8);

    // --- 6. 看遍每一面: hold ArrowRight to sweep all 12 yaw sectors for real.
    await page.evaluate(() => document.body.focus());
    await page.keyboard.down('ArrowRight');
    await page.waitForTimeout(2300);
    await page.keyboard.up('ArrowRight');
    await page.waitForFunction(() => window.__giftTest.director.progress.found.circle === true, null, {
      timeout: 4_000,
    });
    expect(await page.evaluate(() => window.__giftTest.view.circleFired)).toBe(true);
    expect(await page.evaluate(() => window.__giftTest.view.visitedSectors.size)).toBe(12);
    expect((await readGiftState(page)).found).toBe(9);
    expect(await page.evaluate(() => window.__giftTest.director.progress.found.letter)).toBeUndefined();

    // --- 7. 只写给你的信: rotate back to the front, activate the envelope
    // hotspot, read and close the letter.
    await waitForEnvelopeRevealed(page);
    await activateHotspotByRotating(page, 'envelope');
    await expect(page.locator('#letter-dialog')).toBeVisible();
    await page.waitForFunction(() => document.getElementById('letter-dialog').open === true);
    expect(await page.evaluate(() => window.__giftTest.isModalOpen())).toBe(true);
    expect((await readGiftState(page)).view.auto, 'auto-rotation pauses behind the letter').toBe(false);
    await expect(page.locator('#letter-to')).toHaveText('最特别的你');
    await expect(page.locator('#letter-from')).toHaveText('一个想给你惊喜的人');
    await expect(page.locator('#letter-body')).toContainText(
      '圣诞快乐。愿这个冬天，所有温柔都朝你而来。',
    );
    await screenshot(page, 'e2e-03-letter.png');

    await page.locator('#letter-dialog .button--primary').click();
    await expect(page.locator('#letter-dialog')).toBeHidden();
    await page.waitForFunction(() => window.__giftTest.director.progress.found.letter === true, null, {
      timeout: 4_000,
    });
    await page.waitForFunction(() => window.__giftTest.isModalOpen() === false, null, {
      timeout: 3_000,
    });

    // --- 10 / 10: progress, hint list and counters all agree.
    state = await readGiftState(page);
    expect(state.found).toBe(10);
    expect(state.progress.found).toEqual(
      Object.fromEntries(ALL_EGG_IDS.map((id) => [id, true])),
    );
    expect(state.hintsCount).toBe('10 / 10');
    expect(state.hintsTotal).toBe('10');
    expect(state.modal).toBe(false);
    expect(state.view.auto, 'auto-rotation resumes after the letter').toBe(true);

    // Focus returns to the envelope hotspot when the letter closes.
    expect(
      await page.evaluate(() => ({
        tag: document.activeElement?.tagName,
        id: document.activeElement?.dataset?.id,
      })),
    ).toEqual({ tag: 'BUTTON', id: 'envelope' });

    // Full progress is persisted.
    const stored = await page.evaluate(() => {
      const key = Object.keys(localStorage).find((k) => k.startsWith('pinkmas.progress.v1.'));
      return key ? JSON.parse(localStorage.getItem(key)) : null;
    });
    expect(stored.found).toEqual(Object.fromEntries(ALL_EGG_IDS.map((id) => [id, true])));
    expect(stored.balls).toEqual([true, true, true, true, true, true, true]);
    expect(stored.gifts).toEqual([true, true, true]);

    // Hints dialog: ten rows, all found, no "x / 7" extras left.
    await page.locator('#hints-btn').click();
    await expect(page.locator('#hints-dialog')).toBeVisible();
    const hints = await page.evaluate(() => ({
      rows: Array.from(document.querySelectorAll('#hint-list .hint')).map((li) => ({
        egg: li.dataset.egg,
        found: li.classList.contains('is-found'),
        state: li.querySelector('.hint__state')?.textContent ?? '',
        extra: li.querySelector('.hint__extra')?.textContent ?? null,
        hasSr: Boolean(li.querySelector('.sr-only')),
      })),
      total: document.getElementById('hints-total-found').textContent,
      count: document.getElementById('hints-count').textContent,
    }));
    expect(hints.rows).toHaveLength(10);
    expect(hints.rows.map((row) => row.egg)).toEqual(ALL_EGG_IDS);
    for (const row of hints.rows) {
      expect(row.found, `hint row ${row.egg} should be marked found`).toBe(true);
      expect(row.state).toBe('✓');
      expect(row.extra, `hint row ${row.egg} should no longer show a partial count`).toBeNull();
      expect(row.hasSr, 'found rows expose screen-reader text').toBe(true);
    }
    expect(hints.total).toBe('10');
    expect(hints.count).toBe('10 / 10');

    await page.keyboard.press('Escape');
    await expect(page.locator('#hints-dialog')).toBeHidden();
    await screenshot(page, 'e2e-03-all-ten.png');

    expectCleanDiagnostics(diag, origin);
  });

  test('progress persists across reload; two-step reset clears progress, wish and scene state', async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const { diag, origin } = await openGift(page);
    await disableAutoRotate(page);
    await page.waitForTimeout(150);

    // Build a mixed, partly completed state: wish + all 7 balls + 2 gifts + snow.
    await submitWishViaKeyboard(page);
    for (let i = 0; i < 7; i += 1) {
      await page.evaluate((index) => window.__giftTest.trigger(`ball-${index}`), i);
    }
    await page.evaluate(() => window.__giftTest.trigger('gift-0'));
    await page.evaluate(() => window.__giftTest.trigger('gift-1'));
    await page.evaluate(() => window.__giftTest.triggerAction('snow'));
    await waitForEnvelopeRevealed(page);
    await page.waitForFunction(
      () => document.querySelector('.hotspot[data-id="envelope"]')?.hidden === false,
      null,
      { timeout: 4_000 },
    );
    await page.waitForFunction(() => window.__giftTest.director.foundCount === 3, null, { timeout: 3_000 });

    const beforeReload = await readGiftState(page);
    expect(beforeReload.found).toBe(3);
    expect(beforeReload.progress.balls.every(Boolean)).toBe(true);
    expect(beforeReload.progress.gifts).toEqual([true, true, false]);
    expect(beforeReload.progress.found).toEqual({ wish: true, balls: true, snow: true });
    expect(
      Object.keys(beforeReload.storage).some((key) => key.startsWith('pinkmas.progress.v1.')),
    ).toBe(true);

    // --- Reload: progress, wish star and envelope are restored silently.
    await page.reload({ waitUntil: 'load' });
    await page.waitForFunction(() => Boolean(window.__giftTest), null, { timeout: 15_000 });
    await page.waitForTimeout(700);
    const restored = await readGiftState(page);
    expect(restored.found, 'found count restored').toBe(3);
    expect(restored.progress.balls).toEqual([true, true, true, true, true, true, true]);
    expect(restored.progress.gifts).toEqual([true, true, false]);
    expect(restored.progress.found).toEqual({ wish: true, balls: true, snow: true });
    expect(restored.hintsCount).toBe('3 / 10');
    expect(restored.hintsTotal).toBe('3');
    expect(restored.palette, 'palette is not persisted (always starts rose)').toBe('rose');
    await expect(page.locator('#cover')).toBeVisible();
    const coverWishStar = await page.evaluate(() => ({
      exists: Boolean(document.querySelector('.wish-star')),
      label: document.querySelector('.wish-star')?.getAttribute('aria-label') ?? null,
    }));
    expect(coverWishStar.exists, 'wish star is restored from storage').toBe(true);
    expect(coverWishStar.label).toBe(`查看我的愿望：${WISH_TEXT}`);

    const restoredHints = await page.evaluate(() =>
      Array.from(document.querySelectorAll('#hint-list .hint')).map((li) => ({
        egg: li.dataset.egg,
        found: li.classList.contains('is-found'),
        extra: li.querySelector('.hint__extra')?.textContent ?? null,
      })),
    );
    expect(restoredHints.filter((row) => row.found).map((row) => row.egg)).toEqual([
      'wish',
      'balls',
      'snow',
    ]);
    expect(restoredHints.find((row) => row.egg === 'gifts').extra, 'partial gifts count shown').toBe(
      '2 / 3',
    );

    // --- Enter: envelope (all balls) and wish star are live; no letter auto-opens.
    await page.locator('#enter-btn').click();
    await page.waitForFunction(() => document.getElementById('app')?.dataset.entered === 'true', null, {
      timeout: 6_000,
    });
    await page.waitForTimeout(800);
    await expect(page.locator('.wish-star')).toBeVisible();
    await expect(page.locator('.hotspot[data-id="envelope"]')).toBeVisible();
    await expect(page.locator('#letter-dialog')).toBeHidden();
    expect(await page.evaluate(() => document.getElementById('letter-dialog').open)).toBe(false);

    // --- Two-step reset in the hints dialog.
    await page.locator('#hints-btn').click();
    await expect(page.locator('#hints-dialog')).toBeVisible();
    const resetBtn = page.locator('#reset-progress-btn');
    await expect(resetBtn).toHaveText('重新开始');

    // First click only arms the confirmation.
    await resetBtn.click();
    await expect(resetBtn).toHaveText('再点一次确认');
    expect(await page.evaluate(() => window.__giftTest.director.foundCount), 'first click does not reset').toBe(3);
    expect(await page.evaluate(() => localStorage.getItem(Object.keys(localStorage).find((k) => k.startsWith('pinkmas.progress.v1.'))))).not.toBeNull();

    // Confirmation expires after ~3s without a second click.
    await page.waitForTimeout(3200);
    await expect(resetBtn).toHaveText('重新开始');
    expect(await page.evaluate(() => window.__giftTest.director.foundCount), 'expired confirmation does not reset').toBe(3);

    // Two clicks in a row reset everything.
    await resetBtn.click();
    await expect(resetBtn).toHaveText('再点一次确认');
    await resetBtn.click();
    await page.waitForFunction(() => window.__giftTest.director.foundCount === 0, null, { timeout: 4_000 });
    await page.waitForTimeout(300);

    const cleared = await readGiftState(page);
    expect(cleared.found).toBe(0);
    expect(cleared.progress).toEqual({
      found: {},
      balls: [false, false, false, false, false, false, false],
      gifts: [false, false, false],
    });
    expect(cleared.hintsCount).toBe('0 / 10');
    expect(cleared.hintsTotal).toBe('0');
    expect(cleared.palette, 'reset returns the palette to rose').toBe('rose');
    const storageAfterReset = Object.keys(cleared.storage);
    expect(storageAfterReset.filter((key) => key.includes('progress') || key.includes('.wish.'))).toEqual([]);
    expect(await page.evaluate(() => document.querySelectorAll('.wish-star').length), 'wish star removed').toBe(0);
    expect(await page.evaluate(() => document.querySelectorAll('#hint-list .hint.is-found').length)).toBe(0);
    // Envelope hotspot is hidden again once the 7 balls are reset.
    await page.waitForFunction(
      () => document.querySelector('.hotspot[data-id="envelope"]')?.hidden === true,
      null,
      { timeout: 4_000 },
    );
    await expect(page.locator('#toast-region')).toContainText('已经重新开始了。');
    await screenshot(page, 'e2e-03-reset.png');

    await page.keyboard.press('Escape');
    await expect(page.locator('#hints-dialog')).toBeHidden();

    // --- Reload after reset: nothing comes back.
    await page.reload({ waitUntil: 'load' });
    await page.waitForFunction(() => Boolean(window.__giftTest), null, { timeout: 15_000 });
    await page.waitForTimeout(600);
    const afterReload = await readGiftState(page);
    expect(afterReload.found).toBe(0);
    expect(afterReload.hintsCount).toBe('0 / 10');
    expect(await page.evaluate(() => document.querySelectorAll('.wish-star').length)).toBe(0);
    expect(Object.keys(afterReload.storage).filter((key) => key.includes('progress') || key.includes('.wish.'))).toEqual([]);

    expectCleanDiagnostics(diag, origin);
  });
});
