/**
 * Gift maker page logic.
 *
 * Turns the three fields on `maker.html` into a shareable gift URL using the
 * same sanitising and URL-building helpers as the gift page itself. Everything
 * is DOM-safe (`textContent`, never `innerHTML` for user content), makes no
 * network requests, and keeps all state in memory.
 */
import './styles/maker.css';
import {
  DEFAULTS,
  LIMITS,
  makeGiftUrl,
  sanitizeMessage,
  sanitizeName,
} from './config.js';

/** Above this length we gently warn that chat apps may truncate the link. */
const LONG_URL_THRESHOLD = 1800;

/** How long the copy button keeps its "已复制" state. */
const COPY_RESET_MS = 2400;

const byId = (id) => document.getElementById(id);

/** Count user-perceived characters the same way config.js truncates. */
function countChars(value) {
  return Array.from(value).length;
}

/** True when the raw text would be shortened by the sanitiser's limit. */
function exceedsLimit(raw, max, { multiline = false } = {}) {
  if (!raw) return false;
  const trimmed = raw.trim();
  const text = multiline ? trimmed : trimmed.replace(/\s+/g, ' ');
  return Array.from(text).length > max;
}

function init() {
  const form = byId('gift-form');
  if (!form) return;

  /** @type {Record<'to' | 'from' | 'msg', {input: HTMLInputElement | HTMLTextAreaElement, count: HTMLElement, max: number, name: string, multiline: boolean, sanitize: (value: string) => string}>} */
  const fields = {
    to: {
      input: byId('to'),
      count: byId('to-count'),
      max: LIMITS.to,
      name: '送给谁',
      multiline: false,
      sanitize: (value) => sanitizeName(value, LIMITS.to),
    },
    from: {
      input: byId('from'),
      count: byId('from-count'),
      max: LIMITS.from,
      name: '署名',
      multiline: false,
      sanitize: (value) => sanitizeName(value, LIMITS.from),
    },
    msg: {
      input: byId('msg'),
      count: byId('msg-count'),
      max: LIMITS.msg,
      name: '想说的话',
      multiline: true,
      sanitize: (value) => sanitizeMessage(value, LIMITS.msg),
    },
  };

  const preview = document.querySelector('.preview');
  const previewTo = byId('preview-to');
  const previewFrom = byId('preview-from');
  const previewMsg = byId('preview-msg');

  const formError = byId('form-error');
  const generateStatus = byId('generate-status');
  const result = byId('result');
  const urlInput = byId('gift-url');
  const urlLength = byId('url-length');
  const urlWarning = byId('url-warning');
  const copyBtn = byId('copy-link');
  const copyLabel = byId('copy-label');
  const copyStatus = byId('copy-status');
  const openLink = byId('open-preview');

  if (
    !fields.to.input ||
    !fields.from.input ||
    !fields.msg.input ||
    !urlInput ||
    !copyBtn ||
    !result ||
    !result.hidden
  ) {
    // The result block must start hidden; anything else means the page is not
    // the one this script was written for. Bail out quietly.
    return;
  }

  const state = {
    generated: false,
    currentUrl: '',
    copying: false,
    copyTimer: 0,
    stickyFrame: 0,
  };

  const setText = (element, text) => {
    if (element) element.textContent = text;
  };

  /* ---------------------------------------------------------------------
     Field values, counters and live preview
     --------------------------------------------------------------------- */

  function readRaw() {
    return {
      to: fields.to.input.value,
      from: fields.from.input.value,
      msg: fields.msg.input.value,
    };
  }

  function readSafe(raw = readRaw()) {
    return {
      to: fields.to.sanitize(raw.to),
      from: fields.from.sanitize(raw.from),
      msg: fields.msg.sanitize(raw.msg),
    };
  }

  function updateCounter(key) {
    const field = fields[key];
    const value = field.input.value;
    const count = countChars(value);
    const over = count > field.max;
    const nowEl = field.count?.querySelector('[data-counter-now]');
    if (nowEl) nowEl.textContent = String(count);
    if (field.count) field.count.classList.toggle('is-over', over);
    const group = field.input.closest('.field');
    if (group) group.classList.toggle('is-over', over);
  }

  function updateCounters() {
    updateCounter('to');
    updateCounter('from');
    updateCounter('msg');
  }

  function updatePreview() {
    const safe = readSafe();
    setText(previewTo, safe.to || DEFAULTS.to);
    setText(previewFrom, safe.from);
    previewFrom.parentElement.hidden=!safe.from;
    setText(previewMsg, safe.msg || DEFAULTS.msg);
    scheduleStickyCheck();
  }

  /* ---------------------------------------------------------------------
     Result rendering
     --------------------------------------------------------------------- */

  /** Build the shareable URL from the current (sanitised) values. */
  function buildUrl(safe) {
    // `new URL('./', location.href)` keeps the current directory, so the link
    // keeps working when the site lives under a GitHub Pages sub-path.
    const baseUrl = new URL('./', window.location.href).toString();
    const url=new URL(makeGiftUrl(baseUrl,safe));
    const selected=new URLSearchParams(window.location.search);
    for(const key of ['sky','city','wind','frame'])if(selected.has(key))url.searchParams.set(key,selected.get(key));
    return url.toString();
  }

  function resetCopy() {
    if (state.copyTimer) {
      window.clearTimeout(state.copyTimer);
      state.copyTimer = 0;
    }
    copyBtn.classList.remove('is-copied');
    setText(copyLabel, '复制链接');
    setText(copyStatus, '');
    copyStatus?.classList.remove('is-warn');
  }

  /** Paint the generated URL, preview link and URL-length hints. */
  function showResult(url) {
    state.currentUrl = url;
    urlInput.value = url;
    if (openLink) openLink.href = url;

    const length = url.length;
    const tooLong = length > LONG_URL_THRESHOLD;
    const raw = readRaw();
    const overLimit =
      exceedsLimit(raw.to, LIMITS.to) ||
      exceedsLimit(raw.from, LIMITS.from) ||
      exceedsLimit(raw.msg, LIMITS.msg, { multiline: true });
    setText(urlLength, `链接长度 ${length} 字符`);
    urlLength?.classList.toggle('is-over', tooLong);

    const warnings = [];
    if (overLimit) {
      warnings.push('有内容超过了字数上限，链接里只会保留上限以内的文字；点「生成礼物链接」可以自动整理。');
    }
    if (tooLong) {
      warnings.push(
        `这条链接有 ${length} 个字符，偏长了一些。部分聊天软件可能会把它截断——可以把留言精简一点，只留下最想说的那句。`,
      );
    }
    setText(urlWarning, warnings.join(' '));

    if (result.hidden) result.hidden = false;
  }

  function clearError() {
    setText(formError, '');
  }

  function showError(message) {
    setText(formError, message);
    setText(generateStatus, '');
  }

  /* ---------------------------------------------------------------------
     Generate
     --------------------------------------------------------------------- */

  function generate() {
    clearError();

    const raw = readRaw();
    const safe = readSafe(raw);

    let url;
    try {
      url = buildUrl(safe);
    } catch {
      showError(
        '链接生成失败，请刷新页面后再试一次。如果还是不行，换一个浏览器打开这个页面，或直接把礼物页的地址发给对方。',
      );
      return;
    }

    const truncated =
      exceedsLimit(raw.to, LIMITS.to) ||
      exceedsLimit(raw.from, LIMITS.from) ||
      exceedsLimit(raw.msg, LIMITS.msg, { multiline: true });
    const normalized = raw.to !== safe.to || raw.from !== safe.from || raw.msg !== safe.msg;

    // Reflect the sanitised values back so the fields always match the link.
    if (fields.to.input.value !== safe.to) fields.to.input.value = safe.to;
    if (fields.from.input.value !== safe.from) fields.from.input.value = safe.from;
    if (fields.msg.input.value !== safe.msg) fields.msg.input.value = safe.msg;

    updateCounters();
    updatePreview();

    state.generated = true;
    resetCopy();
    showResult(url);

    const notes = [];
    if (truncated) {
      notes.push(
        `已按上限整理：送给谁和署名最多 ${LIMITS.to} 个字，留言最多 ${LIMITS.msg} 个字，超出或多余的部分没有写进链接。`,
      );
    } else if (!safe.to && !safe.from && !safe.msg) {
      notes.push('三项都留空了：链接会使用默认的名字与那句圣诞祝福。');
    } else if (normalized) {
      notes.push('已整理多余的空格或空行，链接里只保留干净的文字。');
    } else {
      notes.push('链接已生成，可以复制发给那个人，或先打开预览确认一下。');
    }
    if (url.length > LONG_URL_THRESHOLD) {
      notes.push('链接偏长，部分聊天软件可能会截断，建议把留言精简一些。');
    }
    setText(generateStatus, notes.join(' '));
  }

  /** Keep the already-visible result in sync while the user keeps editing. */
  function refreshResultLive() {
    if (!state.generated) return;
    let url;
    try {
      url = buildUrl(readSafe());
    } catch {
      return;
    }
    resetCopy();
    showResult(url);
  }

  /* ---------------------------------------------------------------------
     Copy
     --------------------------------------------------------------------- */

  function selectUrl() {
    try {
      urlInput.focus({ preventScroll: true });
      urlInput.select();
      urlInput.setSelectionRange(0, urlInput.value.length);
    } catch {
      // Selection is a convenience; the notice still guides the user.
    }
  }

  /** Legacy clipboard fallback: select the readonly field and copy it. */
  function legacyCopy() {
    try {
      selectUrl();
      return document.execCommand('copy');
    } catch {
      return false;
    }
  }

  function showCopied() {
    if (state.copyTimer) window.clearTimeout(state.copyTimer);
    copyBtn.classList.add('is-copied');
    setText(copyLabel, '已复制');
    copyStatus?.classList.remove('is-warn');
    setText(copyStatus, '链接已复制，可以发给那个人了。');
    state.copyTimer = window.setTimeout(() => {
      state.copyTimer = 0;
      copyBtn.classList.remove('is-copied');
      setText(copyLabel, '复制链接');
    }, COPY_RESET_MS);
  }

  async function copyLink() {
    if (state.copying || !state.currentUrl) return;
    const url = state.currentUrl;
    state.copying = true;

    if (state.copyTimer) {
      window.clearTimeout(state.copyTimer);
      state.copyTimer = 0;
    }
    copyBtn.classList.remove('is-copied');
    setText(copyLabel, '复制链接');
    copyStatus?.classList.remove('is-warn');
    setText(copyStatus, '');

    let copied = false;
    let usedFallback = false;

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(url);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      usedFallback = true;
      copied = legacyCopy();
    }

    state.copying = false;

    // The user edited the fields while the clipboard call was in flight.
    if (state.currentUrl !== url) return;

    if (copied) {
      if (usedFallback) {
        try {
          copyBtn.focus({ preventScroll: true });
        } catch {
          // Focus restoration is optional.
        }
      }
      showCopied();
    } else {
      selectUrl();
      copyStatus?.classList.add('is-warn');
      setText(
        copyStatus,
        '自动复制没有成功，链接已经选中，请按 Ctrl / ⌘ + C 复制。',
      );
    }
  }

  /* ---------------------------------------------------------------------
     Query-string prefill
     --------------------------------------------------------------------- */

  function prefillFromQuery() {
    let params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch {
      return;
    }
    const mapping = [
      ['to', fields.to],
      ['from', fields.from],
      ['msg', fields.msg],
    ];
    for (const [key, field] of mapping) {
      const raw = params.get(key);
      if (!raw) continue;
      const safe = field.sanitize(raw);
      if (safe) field.input.value = safe;
    }
  }

  /* ---------------------------------------------------------------------
     Sticky preview (only when the card actually fits the viewport)
     --------------------------------------------------------------------- */

  const stickyQuery =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(min-width: 1000px) and (min-height: 760px)')
      : null;

  function updateSticky() {
    if (!preview) return;
    const canStick = Boolean(stickyQuery && stickyQuery.matches) && preview.offsetHeight + 56 <= window.innerHeight;
    preview.classList.toggle('is-sticky', canStick);
  }

  function scheduleStickyCheck() {
    if (state.stickyFrame || typeof window.requestAnimationFrame !== 'function') return;
    state.stickyFrame = window.requestAnimationFrame(() => {
      state.stickyFrame = 0;
      updateSticky();
    });
  }

  /** Let the botanical corner fade out when the footer scrolls into view. */
  function watchFooter() {
    const stage = document.querySelector('.stage');
    const foot = document.querySelector('.foot');
    if (!stage || !foot || typeof IntersectionObserver !== 'function') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) stage.classList.toggle('is-quiet', entry.isIntersecting);
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(foot);
  }

  /* ---------------------------------------------------------------------
     Wiring
     --------------------------------------------------------------------- */

  // Keep placeholders, helper maxima and static preview defaults in sync with
  // config.js, even if those defaults are tuned later.
  for (const field of Object.values(fields)) {
    const maxEl = field.count?.querySelector('[data-counter-max]');
    if (maxEl) maxEl.textContent = String(field.max);
  }
  if (fields.to.input instanceof HTMLInputElement) fields.to.input.placeholder = DEFAULTS.to;
  if (fields.from.input instanceof HTMLInputElement) fields.from.input.placeholder = '选填';
  fields.msg.input.placeholder = DEFAULTS.msg;

  prefillFromQuery();
  updateCounters();
  updatePreview();
  watchFooter();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    generate();
  });

  form.addEventListener('input', () => {
    clearError();
    setText(generateStatus, '');
    updateCounters();
    updatePreview();
    refreshResultLive();
  });

  form.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || !(event.metaKey || event.ctrlKey)) return;
    if (event.isComposing || event.keyCode === 229 || event.repeat) return;
    event.preventDefault();
    generate();
  });

  copyBtn.addEventListener('click', () => {
    void copyLink();
  });

  window.addEventListener('resize', scheduleStickyCheck, { passive: true });
  if (stickyQuery && typeof stickyQuery.addEventListener === 'function') {
    stickyQuery.addEventListener('change', scheduleStickyCheck);
  }
  if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
    document.fonts.ready.then(scheduleStickyCheck).catch(() => {});
  }
  scheduleStickyCheck();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
