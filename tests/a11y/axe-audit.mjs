/**
 * Accessibility audit for the pink Christmas gift (task-15).
 *
 * Read-only against the app. Drives the built preview at
 * http://127.0.0.1:4173/?test=1&quality=high and /maker.html, runs
 * @axe-core/playwright in each high-impact state and writes raw results under
 * /tmp/pinkshots/a11y. Screenshots go to the same folder.
 *
 * Usage (from pink-christmas/):
 *   node tests/a11y/axe-audit.mjs
 *   A11Y_BASE_URL=http://127.0.0.1:4181 node tests/a11y/axe-audit.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const BASE_URL = process.env.A11Y_BASE_URL || 'http://127.0.0.1:4173';
const OUT_DIR = '/tmp/pinkshots/a11y';
const SCREEN_DIR = path.join(OUT_DIR, 'screens');
const CHROME_ARGS = [
  '--use-angle=metal',
  '--enable-webgl',
  '--ignore-gpu-blocklist',
  '--autoplay-policy=no-user-gesture-required',
];
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const AXE_RULE_OVERRIDES = {
  // Colour contrast is reviewed manually against the real gradient/glass
  // backgrounds; keep it enabled so violations are captured, but know that
  // axe marks gradient-backed text as "incomplete" rather than a violation.
};
const VIEWPORT = { width: 1280, height: 800 };
const MOBILE_VIEWPORT = { width: 390, height: 844 };

async function waitForGift(page) {
  await page.goto(`${BASE_URL}/?test=1&quality=high`, { waitUntil: 'load' });
  await page.waitForFunction(() => Boolean(window.__giftTest), null, { timeout: 20_000 });
  await page.waitForFunction(() => document.getElementById('cover')?.hidden === false, null, {
    timeout: 5_000,
  });
  await page.waitForTimeout(700);
}

async function enterGift(page) {
  await waitForGift(page);
  await page.locator('#enter-btn').click();
  await page.waitForFunction(() => document.getElementById('app')?.dataset.entered === 'true', null, {
    timeout: 8_000,
  });
  await page.waitForFunction(() => document.getElementById('cover')?.hidden === true, null, {
    timeout: 4_000,
  });
  await page.waitForTimeout(1400);
}

async function activateHotspot(page, id) {
  const hotspot = page.locator(`.hotspot[data-id="${id}"]`);
  await hotspot.waitFor({ state: 'visible', timeout: 8_000 });
  await hotspot.focus();
  await page.keyboard.press('Enter');
}

async function openWishWithContent(page) {
  await enterGift(page);
  await activateHotspot(page, 'star');
  await page.waitForFunction(() => document.getElementById('wish-dialog')?.open === true, null, {
    timeout: 6_000,
  });
  await page.locator('#wish-input').fill('愿这个冬天，所有温柔都朝你而来。');
  await page.waitForTimeout(500);
}

async function openLetter(page) {
  await enterGift(page);
  await page.evaluate(async () => {
    for (let i = 0; i < 7; i += 1) {
      // Ball triggers are sequential in the director; await each to keep the
      // state machine deterministic.
      await window.__giftTest.trigger(`ball-${i}`);
    }
  });
  await page.waitForFunction(() => window.__giftTest.director.envelopeUnlocked === true, null, {
    timeout: 8_000,
  });
  // Do not await this: trigger('envelope') resolves only when the letter dialog
  // closes, and we need the dialog open for the audit.
  await page.evaluate(() => {
    window.__giftTest.trigger('envelope');
  });
  await page.waitForFunction(() => document.getElementById('letter-dialog')?.open === true, null, {
    timeout: 8_000,
  });
  await page.waitForTimeout(500);
}

async function openHints(page) {
  await enterGift(page);
  await page.locator('#hints-btn').click();
  await page.waitForFunction(() => document.getElementById('hints-dialog')?.open === true, null, {
    timeout: 5_000,
  });
  await page.waitForTimeout(500);
}

async function openCamera(page) {
  await enterGift(page);
  await page.locator('#gesture-btn').click();
  await page.waitForFunction(() => document.getElementById('camera-dialog')?.open === true, null, {
    timeout: 5_000,
  });
  await page.waitForTimeout(500);
}

async function showGesturePanel(page) {
  await enterGift(page);
  // The camera hardware/model is not needed to audit the panel's DOM and
  // contrast; open the panel and set the visual state directly, as the task
  // allows. Real camera flow is exercised separately by keyboard-audit.mjs.
  await page.evaluate(() => {
    const panel = document.getElementById('gesture-panel');
    panel.hidden = false;
    panel.classList.remove('is-collapsed');
    panel.dataset.gestureState = 'ready';
    document.getElementById('gesture-btn').setAttribute('aria-expanded', 'true');
    document.getElementById('gesture-chip').textContent = '把手举到画面里';
    document.getElementById('camera-loading-text').textContent = '准备识别手势…';
  });
  await page.waitForTimeout(400);
}

async function showFallback(page) {
  await page.evaluate(() => {
    const canvas = document.getElementById('scene');
    canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true }));
  });
  await page.waitForFunction(
    () => document.getElementById('webgl-fallback')?.hidden === false,
    null,
    { timeout: 5_000 },
  );
  await page.waitForTimeout(400);
}

async function openMaker(page) {
  await page.goto(`${BASE_URL}/maker.html`, { waitUntil: 'load' });
  await page.waitForSelector('#gift-form');
  await page.waitForTimeout(600);
}

async function generateMaker(page) {
  await openMaker(page);
  await page.locator('#to').fill('小满');
  await page.locator('#from').fill('阿树');
  await page.locator('#msg').fill('圣诞快乐。愿这个冬天，所有温柔都朝你而来。');
  await page.locator('#generate').click();
  await page.waitForFunction(() => document.getElementById('result')?.hidden === false, null, {
    timeout: 5_000,
  });
  await page.waitForTimeout(500);
}

async function runAxe(page, name, results, { label = name } = {}) {
  const builder = new AxeBuilder({ page }).withTags(TAGS);
  for (const [rule, value] of Object.entries(AXE_RULE_OVERRIDES)) {
    builder.options({ rules: { ...(builder._options?.rules || {}), [rule]: value } });
  }
  const raw = await builder.analyze();
  const incompleteColor = raw.incomplete.filter((item) => item.id === 'color-contrast');
  const record = {
    name,
    label,
    url: page.url(),
    viewport: page.viewportSize(),
    testEngine: raw.testEngine,
    violations: raw.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
      help: v.help,
      helpUrl: v.helpUrl,
      tags: v.tags,
      nodes: v.nodes.map((n) => ({
        target: n.target,
        html: n.html,
        failureSummary: n.failureSummary,
        impact: n.impact,
      })),
    })),
    incomplete: raw.incomplete
      .filter((item) => ['color-contrast', 'color-contrast-enhanced'].includes(item.id))
      .map((item) => ({
        id: item.id,
        impact: item.impact,
        nodes: item.nodes.map((n) => ({
          target: n.target,
          html: n.html,
          any: n.any?.map((c) => ({ id: c.id, message: c.message, data: c.data })),
          failureSummary: n.failureSummary,
        })),
      })),
    passesCount: raw.passes.length,
    counts: {
      violations: raw.violations.length,
      seriousCritical: raw.violations.filter((v) => ['serious', 'critical'].includes(v.impact))
        .length,
      moderate: raw.violations.filter((v) => v.impact === 'moderate').length,
      minor: raw.violations.filter((v) => v.impact === 'minor').length,
      incompleteColor: incompleteColor.length,
    },
  };
  results.push(record);

  const shot = path.join(SCREEN_DIR, `${name}.png`);
  await page.screenshot({ path: shot, fullPage: false }).catch(() => {});

  console.log(`\n=== ${label} (${page.viewportSize()?.width}x${page.viewportSize()?.height}) ===`);
  console.log(
    `violations=${raw.violations.length} serious/critical=${record.counts.seriousCritical} moderate=${record.counts.moderate} minor=${record.counts.minor} incomplete(color)=${record.counts.incompleteColor}`,
  );
  for (const v of record.violations) {
    console.log(`  [${v.impact}] ${v.id} — ${v.help} (${v.nodes.length} node${v.nodes.length === 1 ? '' : 's'})`);
    for (const n of v.nodes.slice(0, 8)) {
      console.log(`      ${n.target.join(' ')} :: ${n.failureSummary?.replace(/\n/g, ' | ').slice(0, 260)}`);
    }
  }
  if (record.incomplete.length) {
    console.log(`  incomplete color-contrast nodes: ${record.incomplete[0].nodes.length}`);
  }
  return record;
}

async function withPage(context, fn, label) {
  const page = await context.newPage();
  try {
    return await fn(page);
  } catch (error) {
    console.error(`\n!!! state failed: ${label}\n${error?.stack || error}`);
    return { failed: String(error?.message || error), label };
  } finally {
    await page.close().catch(() => {});
  }
}

async function main() {
  await fs.mkdir(SCREEN_DIR, { recursive: true });
  const results = [];
  const failures = [];

  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: CHROME_ARGS });
  try {
    /* ------------------------------ desktop ------------------------------ */
    const desktop = await browser.newContext({ viewport: VIEWPORT, locale: 'zh-CN' });

    const states = [
      ['cover', 'cover (initial)', waitForGift],
      ['entered', 'entered scene', enterGift],
      ['hints-dialog', 'hints dialog', openHints],
      ['wish-dialog-content', 'wish dialog with content', openWishWithContent],
      ['letter-dialog', 'letter dialog', openLetter],
      ['camera-dialog', 'camera dialog', openCamera],
      ['gesture-panel', 'gesture panel (ready)', showGesturePanel],
      ['fallback', 'WebGL error fallback', showFallback],
    ];

    for (const [name, label, setup] of states) {
      const outcome = await withPage(
        desktop,
        async (page) => {
          if (!name.startsWith('maker')) await waitForGift(page);
          await setup(page);
          return runAxe(page, name, results, { label });
        },
        label,
      );
      if (outcome?.failed) failures.push(outcome);
    }

    // Maker page: initial form and generated-result state.
    for (const [name, label, setup] of [
      ['maker', 'maker page (initial)', openMaker],
      ['maker-result', 'maker page (result shown)', generateMaker],
    ]) {
      const outcome = await withPage(
        desktop,
        async (page) => {
          if (!name.startsWith('maker')) await waitForGift(page);
          await setup(page);
          return runAxe(page, name, results, { label });
        },
        label,
      );
      if (outcome?.failed) failures.push(outcome);
    }
    await desktop.close();

    /* ------------------------------- mobile ------------------------------ */
    const mobile = await browser.newContext({
      viewport: MOBILE_VIEWPORT,
      locale: 'zh-CN',
      isMobile: true,
      hasTouch: true,
      deviceScaleFactor: 2,
    });

    const mobileStates = [
      ['mobile-cover', 'mobile cover', waitForGift],
      ['mobile-entered', 'mobile entered scene', enterGift],
      ['mobile-hints-dialog', 'mobile hints dialog', openHints],
      ['mobile-camera-dialog', 'mobile camera dialog', openCamera],
      ['mobile-maker', 'mobile maker page', openMaker],
      ['mobile-maker-result', 'mobile maker page (result shown)', generateMaker],
    ];

    for (const [name, label, setup] of mobileStates) {
      const outcome = await withPage(
        mobile,
        async (page) => {
          if (!name.startsWith('maker')) await waitForGift(page);
          await setup(page);
          return runAxe(page, name, results, { label });
        },
        label,
      );
      if (outcome?.failed) failures.push(outcome);
    }
    await mobile.close();
  } finally {
    await browser.close();
  }

  const outFile = path.join(OUT_DIR, 'axe-results.json');
  await fs.writeFile(
    outFile,
    JSON.stringify({ generatedAt: new Date().toISOString(), baseUrl: BASE_URL, tags: TAGS, results, failures }, null, 2),
  );

  /* ------------------------------ summary ------------------------------- */
  console.log('\n================ SUMMARY ================');
  const byRule = new Map();
  for (const r of results) {
    for (const v of r.violations) {
      const entry = byRule.get(v.id) || {
        id: v.id,
        impact: v.impact,
        help: v.help,
        states: new Set(),
        nodes: [],
      };
      entry.states.add(r.name);
      entry.nodes.push(...v.nodes.map((n) => ({ state: r.name, target: n.target, html: n.html })));
      byRule.set(v.id, entry);
    }
  }
  if (byRule.size === 0) console.log('No axe violations across all audited states.');
  for (const entry of [...byRule.values()].sort((a, b) => a.id.localeCompare(b.id))) {
    console.log(
      `[${entry.impact}] ${entry.id} — ${entry.help} | states: ${[...entry.states].join(', ')} | nodes: ${entry.nodes.length}`,
    );
  }
  const incompleteByRule = new Map();
  for (const r of results) {
    for (const item of r.incomplete) {
      for (const n of item.nodes) {
        const key = item.id;
        const list = incompleteByRule.get(key) || [];
        list.push({ state: r.name, target: n.target, html: n.html, messages: n.any?.map((a) => a.message) });
        incompleteByRule.set(key, list);
      }
    }
  }
  for (const [id, nodes] of incompleteByRule) {
    console.log(`INCOMPLETE ${id}: ${nodes.length} node(s) — see axe-results.json`);
  }
  if (failures.length) {
    console.log(`FAILED STATES: ${failures.map((f) => f.label).join(', ')}`);
  }
  console.log(`\nRaw results: ${outFile}`);
  console.log(`Screenshots: ${SCREEN_DIR}`);
  process.exitCode = failures.length ? 2 : 0;
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
