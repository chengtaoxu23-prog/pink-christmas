/**
 * 5. Dialog behaviour: Escape, backdrop and close button; focus return;
 * auto-rotation pause; wish validation and saved-wish copy button; two-step
 * reset confirmation; hints list structure.
 */
import { test, expect } from '@playwright/test';
import {
  openGift,
  activateHotspotWithKeyboard,
  readGiftState,
  expectCleanDiagnostics,
  screenshot,
} from './helpers/gift.mjs';

async function focusIsInside(page, dialogSelector) {
  return page.evaluate(
    (sel) => document.querySelector(sel).contains(document.activeElement),
    dialogSelector,
  );
}

/** The DOM `close` event (which syncs modal state + auto-rotation) is async. */
async function waitForModalSync(page, open) {
  await page.waitForFunction((expected) => window.__giftTest.isModalOpen() === expected, open, {
    timeout: 3_000,
  });
}

test.describe('dialogs', () => {
  test('hints dialog: ten rows with partial counts, Escape closes, backdrop closes, focus returns', async ({
    page,
  }) => {
    const { diag, origin } = await openGift(page);
    const hintsBtn = page.locator('#hints-btn');

    await hintsBtn.click();
    await expect(page.locator('#hints-dialog')).toBeVisible();
    await page.waitForFunction(() => document.getElementById('hints-dialog').open === true);
    expect(await page.evaluate(() => window.__giftTest.isModalOpen())).toBe(true);
    expect(await focusIsInside(page, '#hints-dialog'), 'initial focus lands inside the dialog').toBe(true);
    expect((await readGiftState(page)).view.auto, 'auto-rotation pauses while hints are open').toBe(false);

    const hints = await page.evaluate(() => ({
      title: document.getElementById('hints-title').textContent,
      lede: document.querySelector('#hints-dialog .dialog__lede').textContent,
      rows: Array.from(document.querySelectorAll('#hint-list .hint')).map((li) => ({
        egg: li.dataset.egg,
        found: li.classList.contains('is-found'),
        state: li.querySelector('.hint__state')?.textContent ?? '',
        extra: li.querySelector('.hint__extra')?.textContent ?? null,
        name: li.querySelector('.hint__name')?.textContent ?? '',
        riddle: li.querySelector('.hint__riddle')?.textContent ?? '',
        no: li.querySelector('.hint__no')?.textContent ?? '',
      })),
      total: document.getElementById('hints-total-found').textContent,
      count: document.getElementById('hints-count').textContent,
      reset: document.getElementById('reset-progress-btn').textContent,
    }));
    expect(hints.title).toBe('十个小秘密');
    expect(hints.lede).toContain('不必一次找齐');
    expect(hints.rows).toHaveLength(10);
    expect(hints.rows.map((row) => row.egg)).toEqual([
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
    ]);
    expect(hints.rows.map((row) => row.no)).toEqual([
      '01',
      '02',
      '03',
      '04',
      '05',
      '06',
      '07',
      '08',
      '09',
      '10',
    ]);
    for (const row of hints.rows) {
      expect(row.found, `${row.egg} starts undiscovered`).toBe(false);
      expect(row.state).toBe('');
      expect(row.name.length, 'hint rows have a title').toBeGreaterThan(0);
      expect(row.riddle.length, 'hint rows have a riddle').toBeGreaterThan(0);
    }
    expect(hints.rows.find((row) => row.egg === 'balls').extra).toBe('0 / 7');
    expect(hints.rows.find((row) => row.egg === 'gifts').extra).toBe('0 / 3');
    expect(hints.rows.find((row) => row.egg === 'wish').extra).toBeNull();
    expect(hints.total).toBe('0');
    expect(hints.count).toBe('0 / 10');
    expect(hints.reset).toBe('重新开始');
    await screenshot(page, 'e2e-05-hints.png');

    // Escape closes and returns focus to the trigger; auto-rotation resumes.
    await page.keyboard.press('Escape');
    await expect(page.locator('#hints-dialog')).toBeHidden();
    await expect(hintsBtn).toBeFocused();
    await waitForModalSync(page, false);
    expect((await readGiftState(page)).view.auto).toBe(true);

    // Clicking inside the paper must NOT close the dialog.
    await hintsBtn.click();
    await expect(page.locator('#hints-dialog')).toBeVisible();
    await page.locator('#hints-title').click();
    await expect(page.locator('#hints-dialog')).toBeVisible();
    // Clicking the dimmed backdrop closes it and returns focus.
    await page.mouse.click(8, 8);
    await expect(page.locator('#hints-dialog')).toBeHidden();
    await expect(hintsBtn).toBeFocused();
    await waitForModalSync(page, false);

    // The explicit close button also closes and returns focus.
    await hintsBtn.click();
    await expect(page.locator('#hints-dialog')).toBeVisible();
    await page.locator('#hints-dialog .dialog__close').click();
    await expect(page.locator('#hints-dialog')).toBeHidden();
    await expect(hintsBtn).toBeFocused();

    expectCleanDiagnostics(diag, origin);
  });

  test('wish dialog: Escape/backdrop cancel without progress, validation, saved-wish copy button, focus return', async ({
    page,
  }) => {
    const { diag, origin } = await openGift(page);
    const star = page.locator('.hotspot[data-id="star"]');

    // --- Escape cancels.
    await activateHotspotWithKeyboard(page, 'star');
    await expect(page.locator('#wish-dialog')).toBeVisible();
    await page.waitForFunction(() => document.getElementById('wish-dialog').open === true);
    await expect(page.locator('#wish-input')).toBeFocused();
    await page.locator('#wish-title').click();
    await expect(page.locator('#wish-dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#wish-dialog')).toBeHidden();
    await expect(star).toBeFocused();
    await waitForModalSync(page, false);
    let state = await readGiftState(page);
    expect(state.found, 'Escape cancels the wish without marking progress').toBe(0);
    expect(state.view.auto).toBe(true);

    // --- Backdrop click cancels.
    await activateHotspotWithKeyboard(page, 'star');
    await expect(page.locator('#wish-dialog')).toBeVisible();
    await page.mouse.click(8, 8);
    await expect(page.locator('#wish-dialog')).toBeHidden();
    await expect(star).toBeFocused();
    await waitForModalSync(page, false);
    state = await readGiftState(page);
    expect(state.found, 'backdrop cancel does not mark progress').toBe(0);
    expect(await page.evaluate(() => Object.keys(localStorage).filter((k) => k.includes('.wish.')))).toEqual([]);

    // --- Blank validation, then a real submission.
    await activateHotspotWithKeyboard(page, 'star');
    await expect(page.locator('#wish-dialog')).toBeVisible();
    await expect(page.locator('#wish-error')).toHaveText('');
    await expect(page.locator('#wish-copy-btn')).toBeHidden();
    await page.locator('#wish-form button[type="submit"]').click();
    await expect(page.locator('#wish-error')).toHaveText('写一句小小的愿望吧。');
    await expect(page.locator('#wish-dialog')).toBeVisible();
    await expect(page.locator('#wish-input')).toBeFocused();

    const wish = '愿你想见的人，都刚好有空。';
    await page.locator('#wish-input').fill(wish);
    await expect(page.locator('#wish-count')).toHaveText(String(Array.from(wish).length));
    await expect(page.locator('#wish-copy-btn')).toBeVisible();
    await page.locator('#wish-form button[type="submit"]').click();
    await expect(page.locator('#wish-dialog')).toBeHidden();
    await page.waitForFunction(() => window.__giftTest.director.progress.found.wish === true, null, {
      timeout: 5_000,
    });
    await expect(star).toBeFocused();
    await waitForModalSync(page, false);
    state = await readGiftState(page);
    expect(state.found).toBe(1);
    expect(state.view.auto).toBe(true);

    // --- Copy button appears when the dialog is reopened with the saved wish.
    const wishStar = page.locator('.wish-star');
    await expect(wishStar).toBeVisible();
    await wishStar.click();
    await expect(page.locator('#wish-dialog')).toBeVisible();
    await expect(page.locator('#wish-input')).toHaveValue(wish);
    await expect(page.locator('#wish-copy-btn')).toBeVisible();
    await expect(page.locator('#wish-copy-btn')).toHaveText('复制愿望');
    await expect(page.locator('#wish-count')).toHaveText(String(Array.from(wish).length));
    // Clicking the copy button copies the sanitised wish and gives feedback.
    await page.locator('#wish-copy-btn').click();
    await expect(page.locator('#wish-copy-btn')).toHaveText('已复制');
    await expect(page.locator('#toast-region')).toContainText('愿望已复制。要不要发出去，由你决定。');
    // Copying must not submit or close the dialog.
    await expect(page.locator('#wish-dialog')).toBeVisible();
    expect(await page.evaluate(() => window.__giftTest.director.foundCount)).toBe(1);

    // --- Editing the saved wish updates storage and the wish-star label.
    const updated = '愿你今晚睡个好觉。';
    await page.locator('#wish-input').fill(updated);
    await page.locator('#wish-form button[type="submit"]').click();
    await expect(page.locator('#wish-dialog')).toBeHidden();
    await expect(wishStar).toHaveAttribute('aria-label', `查看我的愿望：${updated}`);
    const storedWish = await page.evaluate(() => {
      const key = Object.keys(localStorage).find((k) => k.startsWith('pinkmas.wish.v1.'));
      return localStorage.getItem(key);
    });
    expect(storedWish).toBe(updated);
    state = await readGiftState(page);
    expect(state.found, 'editing the wish does not double-count it').toBe(1);
    expect(state.progress.found).toEqual({ wish: true });

    // Escape from the reopened wish star returns focus to the wish-star button.
    await wishStar.click();
    await expect(page.locator('#wish-dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#wish-dialog')).toBeHidden();
    await expect(wishStar).toBeFocused();
    await waitForModalSync(page, false);
    expect((await readGiftState(page)).found).toBe(1);
    expect((await readGiftState(page)).view.auto).toBe(true);

    expectCleanDiagnostics(diag, origin);
  });

  test('camera dialog: opens from the dock, closes via Escape/backdrop/quiet button, focus returns', async ({
    page,
  }) => {
    const { diag, origin } = await openGift(page);
    const gestureBtn = page.locator('#gesture-btn');

    await gestureBtn.click();
    await expect(page.locator('#camera-dialog')).toBeVisible();
    await page.waitForFunction(() => document.getElementById('camera-dialog').open === true);
    expect(await focusIsInside(page, '#camera-dialog')).toBe(true);
    expect(await page.evaluate(() => window.__giftTest.isModalOpen())).toBe(true);
    expect((await readGiftState(page)).view.auto, 'auto-rotation pauses behind the camera dialog').toBe(false);
    await expect(page.locator('#camera-title')).toHaveText('把手伸给这棵树');
    await expect(page.locator('#camera-dialog .camera-points li')).toHaveCount(3);
    await expect(page.locator('#enable-camera-btn')).toHaveText('打开摄像头');
    await expect(page.locator('#camera-inapp')).toBeHidden(); // only shown inside WeChat
    await expect(page.locator('#camera-dialog .camera-privacy')).toContainText('不会偷偷打开摄像头');
    await screenshot(page, 'e2e-05-camera-dialog.png');

    // Escape.
    await page.keyboard.press('Escape');
    await expect(page.locator('#camera-dialog')).toBeHidden();
    await expect(gestureBtn).toBeFocused();
    await waitForModalSync(page, false);
    expect((await readGiftState(page)).view.auto).toBe(true);

    // Backdrop.
    await gestureBtn.click();
    await expect(page.locator('#camera-dialog')).toBeVisible();
    await page.mouse.click(8, 8);
    await expect(page.locator('#camera-dialog')).toBeHidden();
    await expect(gestureBtn).toBeFocused();
    await waitForModalSync(page, false);

    // "先用手触摸" quiet button.
    await gestureBtn.click();
    await expect(page.locator('#camera-dialog')).toBeVisible();
    await page.locator('#camera-dialog .button--quiet').click();
    await expect(page.locator('#camera-dialog')).toBeHidden();
    await expect(gestureBtn).toBeFocused();
    await waitForModalSync(page, false);

    // Close (X) button.
    await gestureBtn.click();
    await expect(page.locator('#camera-dialog')).toBeVisible();
    await page.locator('#camera-dialog .dialog__close').click();
    await expect(page.locator('#camera-dialog')).toBeHidden();
    await expect(gestureBtn).toBeFocused();
    await waitForModalSync(page, false);

    // No camera was requested just by opening/closing the explanation dialog.
    expect(await page.evaluate(() => window.__giftTest.getGestureState().panelOpen)).toBe(false);
    await expect(page.locator('#gesture-panel')).toBeHidden();
    expectCleanDiagnostics(diag, origin);
  });

  test('reset button is a two-step confirmation: arm, auto-disarm after ~3s, then reset clears progress', async ({
    page,
  }) => {
    const { diag, origin } = await openGift(page);
    await page.evaluate(() => window.__giftTest.triggerAction('snow'));
    await page.evaluate(() => window.__giftTest.trigger('ball-0'));
    await page.waitForFunction(() => window.__giftTest.director.foundCount === 1);
    await page.locator('#hints-btn').click();
    await expect(page.locator('#hints-dialog')).toBeVisible();
    const resetBtn = page.locator('#reset-progress-btn');

    await resetBtn.click();
    await expect(resetBtn).toHaveText('再点一次确认');
    expect(await page.evaluate(() => window.__giftTest.director.foundCount), 'arming does not reset').toBe(1);
    await expect(page.locator('#hints-count')).toHaveText('1 / 10');

    // Auto-disarm after ~3s; nothing was cleared.
    await page.waitForTimeout(3200);
    await expect(resetBtn).toHaveText('重新开始');
    expect(await page.evaluate(() => window.__giftTest.director.foundCount)).toBe(1);
    expect(await page.locator('#hint-list .hint.is-found').count()).toBe(1);

    // Two clicks reset and clear persisted state.
    await resetBtn.click();
    await expect(resetBtn).toHaveText('再点一次确认');
    await resetBtn.click();
    await page.waitForFunction(() => window.__giftTest.director.foundCount === 0, null, { timeout: 4_000 });
    await expect(resetBtn).toHaveText('重新开始');
    await expect(page.locator('#hints-count')).toHaveText('0 / 10');
    await expect(page.locator('#hints-total-found')).toHaveText('0');
    expect(await page.locator('#hint-list .hint.is-found').count()).toBe(0);
    await expect(page.locator('#toast-region')).toContainText('已经重新开始了。');
    const keys = await page.evaluate(() => Object.keys(localStorage));
    expect(keys.filter((key) => key.includes('progress') || key.includes('.wish.'))).toEqual([]);

    await page.keyboard.press('Escape');
    await expect(page.locator('#hints-dialog')).toBeHidden();
    expectCleanDiagnostics(diag, origin);
  });
});
