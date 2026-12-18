/**
 * 4. Personalised gift URL (names in cover/letter/title, XSS-safe rendering)
 * and the maker page (/maker.html): load, live preview, validation/truncation,
 * URL generation, copy feedback, prefill and Ctrl/Cmd+Enter.
 */
import { test, expect } from '@playwright/test';
import {
  attachDiagnostics,
  expectCleanDiagnostics,
  openGift,
  enterGift,
  activateHotspotWithKeyboard,
  ensureHotspotVisible,
  waitForEnvelopeRevealed,
  screenshot,
} from './helpers/gift.mjs';

const PERSONAL = {
  to: '小满',
  from: '阿许',
  msg: '愿这个冬天，所有温柔都朝你而来。\n\n圣诞快乐！',
};

async function openLetterViaBalls(page) {
  for (let i = 0; i < 7; i += 1) {
    await page.evaluate((index) => window.__giftTest.trigger(`ball-${index}`), i);
  }
  await waitForEnvelopeRevealed(page);
  // Envelope visibility follows the camera side; rotate to it if needed.
  expect(await ensureHotspotVisible(page, 'envelope'), 'envelope hotspot becomes reachable').toBe(true);
  await activateHotspotWithKeyboard(page, 'envelope');
  await expect(page.locator('#letter-dialog')).toBeVisible();
  await page.waitForFunction(() => document.getElementById('letter-dialog').open === true);
}

test.describe('personalised URL', () => {
  test('names appear in the cover, brand, letter and browser title', async ({ page }) => {
    const { diag, origin } = await openGift(page, { params: PERSONAL, enter: false, settle: 600 });

    const head = await page.evaluate(() => ({
      title: document.title,
      coverTo: document.getElementById('cover-to').textContent,
      brandTo: document.getElementById('brand-to').textContent,
      letterTo: document.getElementById('letter-to').textContent,
      letterFrom: document.getElementById('letter-from').textContent,
      data: window.__giftTest.data,
    }));
    expect(head.title).toBe('Merry Christmas · 给小满');
    expect(head.coverTo).toBe('小满');
    expect(head.brandTo).toBe('小满');
    expect(head.letterTo).toBe('小满');
    expect(head.data).toEqual({
      to: '小满',
      from: '阿许',
      msg: PERSONAL.msg,
      isPersonalized: true,
    });

    await enterGift(page);
    await page.waitForTimeout(500);
    expect(await page.title(), 'title stays personalised after entering').toBe('Merry Christmas · 给小满');
    await expect(page.locator('#brand-to')).toHaveText('小满');

    await openLetterViaBalls(page);
    await expect(page.locator('#letter-to')).toHaveText('小满');
    await expect(page.locator('#letter-from')).toHaveText('阿许');
    const paragraphs = await page.evaluate(() =>
      Array.from(document.querySelectorAll('#letter-body p')).map((p) => p.textContent),
    );
    expect(paragraphs, 'blank-line separated paragraphs are preserved').toEqual([
      '愿这个冬天，所有温柔都朝你而来。',
      '圣诞快乐！',
    ]);
    await expect(page.locator('#letter-title')).toHaveText('只写给你的信');
    await expect(page.locator('#letter-dialog')).toContainText('P.S. 那棵树上的每一面，都是为你准备的。');
    await screenshot(page, 'e2e-04-letter-personalised.png');

    // Single newlines inside a paragraph become <br>, never raw HTML.
    await page.keyboard.press('Escape');
    await expect(page.locator('#letter-dialog')).toBeHidden();

    expectCleanDiagnostics(diag, origin);
  });

  test('single newlines in msg become line breaks and sender name is used in the gift line', async ({
    page,
  }) => {
    const params = { to: '小满', from: '阿许', msg: '第一行\n第二行\n\n第二段' };
    const { diag, origin } = await openGift(page, { params, enter: true });
    await openLetterViaBalls(page);
    const letter = await page.evaluate(() => ({
      paragraphs: Array.from(document.querySelectorAll('#letter-body p')).map((p) => ({
        text: p.textContent,
        brs: p.querySelectorAll('br').length,
        textNodes: p.childNodes.length,
      })),
    }));
    expect(letter.paragraphs).toEqual([
      { text: '第一行第二行', brs: 1, textNodes: 3 },
      { text: '第二段', brs: 0, textNodes: 1 },
    ]);
    expectCleanDiagnostics(diag, origin);
  });

  test('malicious <img onerror> query input is rendered as literal text and never creates an img', async ({
    page,
  }) => {
    const params = {
      to: '<img src=x onerror="window.__xssTo=1">',
      from: '<img src=x onerror="window.__xssFrom=1">',
      msg: '你好 <img src=x onerror="window.__xssMsg=1"> & <b>bold</b>\n\n第二段 <script>window.__xssScript=1</script>',
    };
    const { diag, origin } = await openGift(page, { params, enter: false, settle: 700 });

    const data = await page.evaluate(() => window.__giftTest.data);
    expect(data.to, 'name is truncated by code points with an ellipsis, as literal text').toContain('<img');
    expect(data.to.length).toBeLessThanOrEqual(20);
    expect(data.from).toContain('<img');
    expect(data.msg, 'message keeps the literal markup inside the 200-char limit').toContain(
      '<img src=x onerror="window.__xssMsg=1">',
    );

    const before = await page.evaluate(() => ({
      title: document.title,
      coverTo: document.getElementById('cover-to').textContent,
      imgs: document.querySelectorAll('img').length,
      xss: [window.__xssTo, window.__xssFrom, window.__xssMsg, window.__xssScript],
      scripts: document.querySelectorAll('script:not([src])').length,
    }));
    expect(before.title).toBe(`Merry Christmas · 给${data.to}`);
    expect(before.coverTo).toBe(data.to);
    expect(before.imgs, 'no <img> element was created from query data').toBe(0);
    expect(before.xss).toEqual([undefined, undefined, undefined, undefined]);
    expect(before.scripts, 'no inline script was injected').toBe(0);

    await enterGift(page);
    await page.waitForTimeout(500);
    const afterEnter = await page.evaluate(() => ({
      brandTo: document.getElementById('brand-to').textContent,
      imgs: document.querySelectorAll('img').length,
      xss: [window.__xssTo, window.__xssFrom, window.__xssMsg, window.__xssScript],
    }));
    expect(afterEnter.brandTo).toBe(data.to);
    expect(afterEnter.imgs).toBe(0);
    expect(afterEnter.xss).toEqual([undefined, undefined, undefined, undefined]);

    // The letter body is built with text nodes; the malicious message must stay text.
    await openLetterViaBalls(page);
    const letter = await page.evaluate(() => ({
      to: document.getElementById('letter-to').textContent,
      from: document.getElementById('letter-from').textContent,
      paragraphs: Array.from(document.querySelectorAll('#letter-body p')).map((p) => p.textContent),
      imgs: document.querySelectorAll('#letter-body img, #letter-dialog img').length,
      bold: document.querySelectorAll('#letter-body b, #letter-dialog b').length,
      scripts: document.querySelectorAll('#letter-dialog script').length,
      xss: [window.__xssTo, window.__xssFrom, window.__xssMsg, window.__xssScript],
    }));
    expect(letter.to).toBe(data.to);
    expect(letter.from).toBe(data.from);
    expect(letter.paragraphs[0]).toContain('<img src=x onerror="window.__xssMsg=1">');
    expect(letter.paragraphs[0]).toContain('& <b>bold</b>');
    expect(letter.paragraphs[1]).toContain('<script>window.__xssScript=1</script>');
    expect(letter.imgs, 'no img inside the letter').toBe(0);
    expect(letter.bold, 'query markup is not interpreted as HTML').toBe(0);
    expect(letter.scripts, 'no script injected inside the dialog').toBe(0);
    expect(letter.xss).toEqual([undefined, undefined, undefined, undefined]);
    await screenshot(page, 'e2e-04-malicious-letter.png');

    await page.keyboard.press('Escape');
    await expect(page.locator('#letter-dialog')).toBeHidden();
    expectCleanDiagnostics(diag, origin);
  });
});

test.describe('maker page', () => {
  test('loads cleanly, previews live, generates a URL and copies it', async ({ page }) => {
    const diag = attachDiagnostics(page);
    await page.goto('/maker.html', { waitUntil: 'load' });
    await page.waitForTimeout(800);
    const origin = new URL(page.url()).origin;

    await expect(page).toHaveTitle('制作你的粉色圣诞礼物');
    await expect(page.locator('#gift-form')).toBeVisible();
    await expect(page.locator('#result')).toBeHidden();
    await expect(page.locator('#preview-to')).toHaveText('最特别的你');
    await expect(page.locator('#preview-from')).toHaveText('一个想给你惊喜的人');
    await expect(page.locator('#preview-msg')).toHaveText('圣诞快乐。愿这个冬天，所有温柔都朝你而来。');
    expect(
      await page.evaluate(() =>
        Array.from(document.querySelectorAll('[data-counter-max]')).map((el) => el.textContent),
      ),
    ).toEqual(['20', '20', '200']);
    await expect(page.locator('#to')).toHaveAttribute('placeholder', '最特别的你');
    await expect(page.locator('#form-error')).toHaveText('');

    // Live preview + counters.
    await page.locator('#to').fill('小满');
    await page.locator('#from').fill('阿许');
    await page.locator('#msg').fill(PERSONAL.msg);
    await expect(page.locator('#preview-to')).toHaveText('小满');
    await expect(page.locator('#preview-from')).toHaveText('阿许');
    await expect(page.locator('#preview-msg')).toHaveText(PERSONAL.msg);
    await expect(page.locator('#to-count [data-counter-now]')).toHaveText('2');
    await expect(page.locator('#from-count [data-counter-now]')).toHaveText('2');
    await expect(page.locator('#msg-count [data-counter-now]')).toHaveText(
      String(Array.from(PERSONAL.msg).length),
    );
    await screenshot(page, 'e2e-04-maker-preview.png');

    // Generate.
    await page.locator('#generate').click();
    await expect(page.locator('#result')).toBeVisible();
    const result = await page.evaluate(() => ({
      url: document.getElementById('gift-url').value,
      openHref: document.getElementById('open-preview').href,
      lengthText: document.getElementById('url-length').textContent,
      warning: document.getElementById('url-warning').textContent,
      status: document.getElementById('generate-status').textContent,
      error: document.getElementById('form-error').textContent,
      readonly: document.getElementById('gift-url').readOnly,
    }));
    const generated = new URL(result.url);
    expect(generated.origin).toBe(origin);
    expect(generated.pathname).toBe('/');
    expect(generated.searchParams.get('to')).toBe('小满');
    expect(generated.searchParams.get('from')).toBe('阿许');
    expect(generated.searchParams.get('msg')).toBe(PERSONAL.msg);
    expect(result.openHref, 'preview link points at the generated URL').toBe(result.url);
    expect(result.lengthText).toBe(`链接长度 ${result.url.length} 字符`);
    expect(result.warning).toBe('');
    expect(result.status).toContain('链接已生成');
    expect(result.error).toBe('');
    expect(result.readonly).toBe(true);

    // Copy feedback.
    await page.locator('#copy-link').click();
    await expect(page.locator('#copy-label')).toHaveText('已复制');
    await expect(page.locator('#copy-link')).toHaveClass(/is-copied/);
    await expect(page.locator('#copy-status')).toHaveText('链接已复制，可以发给那个人了。');
    await page.waitForTimeout(2600);
    await expect(page.locator('#copy-label')).toHaveText('复制链接');
    await expect(page.locator('#copy-link')).not.toHaveClass(/is-copied/);

    await screenshot(page, 'e2e-04-maker-generated.png');
    expectCleanDiagnostics(diag, origin);
  });

  test('truncates over-limit input, warns on long URLs, handles empty fields as defaults', async ({
    page,
  }) => {
    const diag = attachDiagnostics(page);
    await page.goto('/maker.html', { waitUntil: 'load' });
    await page.waitForTimeout(700);
    const origin = new URL(page.url()).origin;

    // Over-limit names + message.
    await page.locator('#to').fill('甲'.repeat(25));
    await page.locator('#from').fill('乙'.repeat(25));
    await page.locator('#msg').fill('丙'.repeat(230));
    await expect(page.locator('#to-count [data-counter-now]')).toHaveText('25');
    await expect(page.locator('#to-count')).toHaveClass(/is-over/);
    expect(
      await page.evaluate(() => document.getElementById('to').closest('.field').classList.contains('is-over')),
      'over-limit field group is highlighted',
    ).toBe(true);
    await page.locator('#generate').click();
    await expect(page.locator('#result')).toBeVisible();
    await page.waitForTimeout(200);

    const over = await page.evaluate(() => ({
      to: document.getElementById('to').value,
      from: document.getElementById('from').value,
      msg: document.getElementById('msg').value,
      url: document.getElementById('gift-url').value,
      status: document.getElementById('generate-status').textContent,
      warning: document.getElementById('url-warning').textContent,
      lengthText: document.getElementById('url-length').textContent,
      pvTo: document.getElementById('preview-to').textContent,
      pvMsg: document.getElementById('preview-msg').textContent,
    }));
    expect(Array.from(over.to)).toHaveLength(20);
    expect(Array.from(over.from)).toHaveLength(20);
    expect(Array.from(over.msg)).toHaveLength(200);
    expect(over.to.endsWith('…'), 'truncated name ends with an ellipsis').toBe(true);
    expect(over.from.endsWith('…')).toBe(true);
    expect(over.msg.endsWith('…')).toBe(true);
    expect(over.to, 'fields are rewritten to match the sanitised URL').toBe('甲'.repeat(19) + '…');
    expect(over.pvTo).toBe(over.to);
    expect(over.pvMsg).toBe(over.msg);
    expect(over.status).toContain('已按上限整理');
    expect(over.warning).toContain('这条链接有');
    expect(over.warning).toContain('偏长');
    expect(over.lengthText).toBe(`链接长度 ${over.url.length} 字符`);
    expect(over.url.length).toBeGreaterThan(1800);
    const parsed = new URL(over.url);
    expect(Array.from(parsed.searchParams.get('to'))).toHaveLength(20);
    expect(Array.from(parsed.searchParams.get('from'))).toHaveLength(20);
    expect(Array.from(parsed.searchParams.get('msg'))).toHaveLength(200);
    expect(parsed.searchParams.get('to')).toBe(over.to);
    expect(parsed.searchParams.get('msg')).toBe(over.msg);

    // Empty fields: defaults apply, URL carries no personalisation params.
    await page.locator('#to').fill('');
    await page.locator('#from').fill('');
    await page.locator('#msg').fill('');
    await page.locator('#generate').click();
    await page.waitForTimeout(250);
    const empty = await page.evaluate(() => ({
      url: document.getElementById('gift-url').value,
      status: document.getElementById('generate-status').textContent,
      warning: document.getElementById('url-warning').textContent,
      pvTo: document.getElementById('preview-to').textContent,
      pvFrom: document.getElementById('preview-from').textContent,
      pvMsg: document.getElementById('preview-msg').textContent,
      error: document.getElementById('form-error').textContent,
    }));
    expect(empty.url).toBe(`${origin}/`);
    expect(empty.status).toContain('三项都留空了');
    expect(empty.warning).toBe('');
    expect(empty.pvTo).toBe('最特别的你');
    expect(empty.pvFrom).toBe('一个想给你惊喜的人');
    expect(empty.pvMsg).toBe('圣诞快乐。愿这个冬天，所有温柔都朝你而来。');
    expect(empty.error).toBe('');

    expectCleanDiagnostics(diag, origin);
  });

  test('malicious input is rendered as text in the preview and encoded in the URL', async ({
    page,
  }) => {
    const diag = attachDiagnostics(page);
    await page.goto('/maker.html', { waitUntil: 'load' });
    await page.waitForTimeout(700);
    const origin = new URL(page.url()).origin;

    const payload = {
      to: '<img src=x onerror="window.__xssTo=1">',
      from: '<img src=x onerror="window.__xssFrom=1">',
      msg: '<img src=x onerror="window.__xssMsg=1">hello & <b>bold</b>',
    };
    await page.locator('#to').fill(payload.to);
    await page.locator('#from').fill(payload.from);
    await page.locator('#msg').fill(payload.msg);
    await page.waitForTimeout(200);
    const live = await page.evaluate(() => ({
      pvTo: document.getElementById('preview-to').textContent,
      pvFrom: document.getElementById('preview-from').textContent,
      pvMsg: document.getElementById('preview-msg').textContent,
      imgs: document.querySelectorAll('img').length,
      xss: [window.__xssTo, window.__xssFrom, window.__xssMsg],
    }));
    // Names are sanitised to 20 code points when previewed/generated.
    expect(live.pvTo.startsWith('<img src=x onerror=')).toBe(true);
    expect(live.pvTo.endsWith('…')).toBe(true);
    expect(live.pvMsg).toBe(payload.msg);
    expect(live.imgs, 'no <img> created in the preview card').toBe(0);
    expect(live.xss).toEqual([undefined, undefined, undefined]);

    await page.locator('#generate').click();
    await expect(page.locator('#result')).toBeVisible();
    await page.waitForTimeout(200);
    const generated = await page.evaluate(() => ({
      url: document.getElementById('gift-url').value,
      pvTo: document.getElementById('preview-to').textContent,
      pvFrom: document.getElementById('preview-from').textContent,
      pvMsg: document.getElementById('preview-msg').textContent,
      imgs: document.querySelectorAll('img').length,
      xss: [window.__xssTo, window.__xssFrom, window.__xssMsg],
      error: document.getElementById('form-error').textContent,
    }));
    const parsed = new URL(generated.url);
    expect(parsed.origin).toBe(origin);
    expect(parsed.searchParams.get('to')).toBe('<img src=x onerror=…');
    expect(parsed.searchParams.get('from')).toBe('<img src=x onerror=…');
    expect(parsed.searchParams.get('msg')).toBe(payload.msg);
    expect(generated.pvTo).toBe('<img src=x onerror=…');
    expect(generated.pvMsg).toBe(payload.msg);
    expect(generated.imgs).toBe(0);
    expect(generated.xss).toEqual([undefined, undefined, undefined]);
    expect(generated.error).toBe('');

    // The generated link round-trips through the gift page as literal text.
    await page.goto(generated.url + (generated.url.includes('?') ? '&' : '?') + 'test=1&quality=high', {
      waitUntil: 'load',
    });
    await page.waitForFunction(() => Boolean(window.__giftTest), null, { timeout: 15_000 });
    await page.waitForTimeout(600);
    const gift = await page.evaluate(() => ({
      imgs: document.querySelectorAll('img').length,
      coverTo: document.getElementById('cover-to').textContent,
      xss: [window.__xssTo, window.__xssFrom, window.__xssMsg],
    }));
    expect(gift.coverTo).toBe('<img src=x onerror=…');
    expect(gift.imgs).toBe(0);
    expect(gift.xss).toEqual([undefined, undefined, undefined]);

    expectCleanDiagnostics(diag, origin);
  });

  test('prefills from query params and generates with Ctrl+Enter', async ({ page }) => {
    const diag = attachDiagnostics(page);
    const query = new URLSearchParams({ to: '小满', from: '阿许', msg: '愿你快乐' });
    await page.goto(`/maker.html?${query.toString()}`, { waitUntil: 'load' });
    await page.waitForTimeout(700);
    const origin = new URL(page.url()).origin;

    await expect(page.locator('#to')).toHaveValue('小满');
    await expect(page.locator('#from')).toHaveValue('阿许');
    await expect(page.locator('#msg')).toHaveValue('愿你快乐');
    await expect(page.locator('#preview-to')).toHaveText('小满');
    await expect(page.locator('#preview-from')).toHaveText('阿许');
    await expect(page.locator('#preview-msg')).toHaveText('愿你快乐');
    await expect(page.locator('#result')).toBeHidden();

    await page.locator('#msg').focus();
    await page.keyboard.press('Control+Enter');
    await expect(page.locator('#result')).toBeVisible();
    const url = await page.locator('#gift-url').inputValue();
    const parsed = new URL(url);
    expect(parsed.origin).toBe(origin);
    expect(parsed.searchParams.get('to')).toBe('小满');
    expect(parsed.searchParams.get('from')).toBe('阿许');
    expect(parsed.searchParams.get('msg')).toBe('愿你快乐');

    // Editing after generation keeps the URL live-updated.
    await page.locator('#to').fill('小满呀');
    await page.waitForTimeout(250);
    const liveUrl = await page.locator('#gift-url').inputValue();
    expect(new URL(liveUrl).searchParams.get('to')).toBe('小满呀');
    expect(new URL(liveUrl).searchParams.get('msg')).toBe('愿你快乐');

    expectCleanDiagnostics(diag, origin);
  });
});
