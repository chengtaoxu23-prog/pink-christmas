import {
  EGGS,
  LIMITS,
  WISH_REPLIES,
  sanitizeMessage,
} from '../config.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function createElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/** Copy text without assuming the async Clipboard API is available. */
async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy path
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    area.style.pointerEvents = 'none';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

/**
 * The whole DOM layer for the gift: cover, dialogs, hints, whispers,
 * hotspots, wish star and progress rendering. No scene or audio logic lives here.
 */
export class GiftUI {
  constructor({
    data,
    onReset = () => {},
    onHotspotActivate = () => {},
    onWishStarActivate = () => {},
  }) {
    this.data = data;
    this.onReset = onReset;
    this.onHotspotActivate = onHotspotActivate;
    this.onWishStarActivate = onWishStarActivate;

    this.app = $('#app');
    this.cover = $('#cover');
    this.stageNote = $('#stage-note');
    this.whisper = $('#whisper');
    this.whisperText = $('#whisper-text');
    this.toastInner = $('#toast-region');
    this.wishStarLayer = $('#wish-star-layer');
    this.hotspotLayer = $('#hotspots');
    this.hintsDialog = $('#hints-dialog');
    this.wishDialog = $('#wish-dialog');
    this.letterDialog = $('#letter-dialog');
    this.cameraDialog = $('#camera-dialog');
    this.hintList = $('#hint-list');
    this.hintsTotal = $('#hints-total-found');
    this.hintsCount = $('#hints-count');
    this.wishInput = $('#wish-input');
    this.wishForm = $('#wish-form');
    this.wishError = $('#wish-error');
    this.wishCount = $('#wish-count');
    this.wishCopyBtn = $('#wish-copy-btn');
    this.dialogs = $$('dialog');
    this.hotspotButtons = new Map();

    this._dialogCount = 0;
    this._dialogTriggers = new Map();
    this._pendingWishTrigger = null;
    this._wishResolve = null;
    this._letterResolve = null;
    this._wishStar = null;
    this._progress = null;
    this._progressCount = 0;
    this._wishCopyResetTimer = 0;
    this._whisperQueue = [];
    this._whisperActive = false;
    this._whisperTimer = 0;
    this._whisperEpoch = 0;
    this._enterResolve = null;
    this._entered = false;
    this._resetArmed = false;
    this._resetTimer = 0;
    this._reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this._applyPersonalisation();
    this._bindDialogs();
    this._bindWishForm();
    this._bindReset();
    this._setInitialCoverState();
  }

  /* ------------------------------------------------------------------ */
  /* personalisation                                                     */
  /* ------------------------------------------------------------------ */

  _applyPersonalisation() {
    const { to, from, isPersonalized } = this.data;
    const set = (id, value) => {
      const node = document.getElementById(id);
      if (node) node.textContent = value;
    };
    set('cover-to', to);
    set('brand-to', to);
    set('letter-to', to);
    set('letter-from', from);
    $('#letter-from').parentElement.hidden=!from;
    this.wishStarLayer?.setAttribute('aria-label', '我的愿望');
    if (isPersonalized) {
      document.title = `Merry Christmas · 给${to}`;
    }
  }

  _setInitialCoverState() {
    this.app.inert = true;
    this.cover.hidden = false;
    // The first focusable control of the gift should be the gorgeous button,
    // not the tiny sound switch.
    requestAnimationFrame(() => {
      const enter = $('#enter-btn');
      enter?.focus({ preventScroll: true });
    });
  }

  /* ------------------------------------------------------------------ */
  /* entry                                                               */
  /* ------------------------------------------------------------------ */

  /** Plays the cover exit. Resolves once the scene is ready to take input. */
  enterApp() {
    if (this._entered) return Promise.resolve();
    this._entered = true;
    return new Promise((resolve) => {
      this._enterResolve = resolve;
      this.app.classList.add('is-entering');
      this.cover.classList.add('is-leaving');
      const total = this._reduceMotion ? 60 : 950;
      window.setTimeout(() => {
        this.cover.hidden = true;
        this.cover.classList.remove('is-leaving');
        this.app.classList.remove('is-entering');
        this.app.classList.add('is-entered');
        this.app.inert = false;
        if (this._enterResolve) {
          this._enterResolve();
          this._enterResolve = null;
        }
        const skip = document.querySelector('.skip-link');
        if (skip) skip.setAttribute('href', '#dock');
        const gestureButton = $('#gesture-btn');
        gestureButton?.focus({ preventScroll: true });
        window.setTimeout(() => {
          if (!this._reduceMotion) this.stageNote?.classList.add('is-hidden');
        }, 9000);
      }, total);
    });
  }

  hideStageNote() {
    this.stageNote?.classList.add('is-hidden');
  }

  setReducedMotion(value) {
    this._reduceMotion = Boolean(value);
  }

  /* ------------------------------------------------------------------ */
  /* navigation events for the gesture system                            */
  /* ------------------------------------------------------------------ */

  _emitModalChange() {
    window.dispatchEvent(new CustomEvent('gift:modalchange', {
      detail: { open: this._dialogCount > 0, count: this._dialogCount },
    }));
  }

  _onDialogOpened() {
    this._dialogCount += 1;
    this._emitModalChange();
  }

  _onDialogClosed(dialog) {
    if (this._dialogCount > 0) this._dialogCount -= 1;
    this._emitModalChange();
    if (dialog === this.wishDialog) {
      this._resolveWish(null);
    }
    if (dialog === this.letterDialog) {
      this._resolveLetter();
    }
    if (dialog === this.hintsDialog) {
      this._resetArmed = false;
      window.clearTimeout(this._resetTimer);
      const resetButton = $('#reset-progress-btn');
      if (resetButton) resetButton.textContent = '重新开始';
    }
    const trigger = this._dialogTriggers.get(dialog);
    this._dialogTriggers.delete(dialog);
    if (this._dialogCount === 0) {
      // WebKit does not focus buttons on click, so native <dialog> focus
      // restoration can land on <body>. Put focus back on the real trigger.
      if (trigger && trigger.isConnected && typeof trigger.focus === 'function') {
        trigger.focus({ preventScroll: true });
      }
      this._pumpWhisper();
    }
  }

  showDialog(dialog, trigger = null) {
    if (!dialog || dialog.open) return;
    const active = document.activeElement;
    const restoreTo =
      trigger && typeof trigger.focus === 'function'
        ? trigger
        : active && active !== document.body && typeof active.focus === 'function'
          ? active
          : null;
    if (restoreTo) this._dialogTriggers.set(dialog, restoreTo);
    else this._dialogTriggers.delete(dialog);
    dialog.showModal();
    this._onDialogOpened();
  }

  closeDialog(dialog) {
    if (!dialog || !dialog.open) return;
    dialog.close();
  }

  openCameraDialog(trigger = null) {
    if (this.cameraDialog.open) return;
    const isWeChat = /MicroMessenger/i.test(navigator.userAgent);
    const inAppNote = $('#camera-inapp');
    if (inAppNote) inAppNote.hidden = !isWeChat;
    this.showDialog(this.cameraDialog, trigger);
  }

  openHints(trigger = null) {
    if (this.hintsDialog.open) return;
    this.showDialog(this.hintsDialog, trigger);
  }

  /* ------------------------------------------------------------------ */
  /* dialog plumbing                                                     */
  /* ------------------------------------------------------------------ */

  _bindDialogs() {
    for (const dialog of this.dialogs) {
      dialog.addEventListener('close', () => this._onDialogClosed(dialog));
      dialog.addEventListener('click', (event) => {
        // Clicking the dimmed backdrop closes; clicking inside the paper does not.
        if (event.target === dialog) dialog.close();
      });
    }

    document.addEventListener('click', (event) => {
      const closer = event.target.closest?.('[data-close-dialog]');
      if (!closer) return;
      const dialog = closer.closest('dialog');
      if (dialog) dialog.close();
    });
  }

  /* ------------------------------------------------------------------ */
  /* wish                                                                */
  /* ------------------------------------------------------------------ */

  _openWishDialog(initial = '', trigger = null) {
    this.wishInput.value = initial;
    this.wishError.textContent = '';
    this.wishCopyBtn.hidden = !initial;
    this.wishCopyBtn.textContent = '复制愿望';
    this._syncWishCount();
    this.showDialog(this.wishDialog, trigger);
    requestAnimationFrame(() => {
      this.wishInput.focus({ preventScroll: true });
      this.wishInput.setSelectionRange(this.wishInput.value.length, this.wishInput.value.length);
    });
  }

  /** Opens the wish dialog and resolves to the cleaned wish, or null. */
  requestWish(initialWish = '') {
    if (this.wishDialog.open) return Promise.resolve(null);
    if (this._wishResolve) this._wishResolve(null);
    const active = document.activeElement;
    const trigger =
      this._pendingWishTrigger ||
      (active && active !== document.body && typeof active.focus === 'function' ? active : null);
    this._pendingWishTrigger = null;
    return new Promise((resolve) => {
      this._wishResolve = resolve;
      this._openWishDialog(initialWish, trigger);
    });
  }

  _resolveWish(value) {
    if (!this._wishResolve) return;
    const resolve = this._wishResolve;
    this._wishResolve = null;
    resolve(value);
  }

  _bindWishForm() {
    const input = this.wishInput;
    input.addEventListener('input', () => {
      this._syncWishCount();
      this.wishError.textContent = '';
      this.wishCopyBtn.hidden = !input.value.trim();
    });

    this.wishForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const value = sanitizeMessage(input.value, LIMITS.msg);
      if (!value) {
        this.wishError.textContent = '写一句小小的愿望吧。';
        input.focus();
        return;
      }
      this._resolveWish(value);
      this.closeDialog(this.wishDialog);
    });

    this.wishCopyBtn.addEventListener('click', async () => {
      const value = sanitizeMessage(input.value, LIMITS.msg);
      if (!value) return;
      const ok = await copyText(value);
      if (ok) {
        this.wishCopyBtn.textContent = '已复制';
        window.clearTimeout(this._wishCopyResetTimer);
        this._wishCopyResetTimer = window.setTimeout(() => {
          this.wishCopyBtn.textContent = '复制愿望';
        }, 1600);
        this.toast(WISH_REPLIES.copied);
      } else {
        this.toast('没能自动复制，长按文字手动复制吧。');
      }
    });
  }

  _syncWishCount() {
    this.wishCount.textContent = String(Array.from(this.wishInput.value).length);
  }

  /* ------------------------------------------------------------------ */
  /* wish star                                                           */
  /* ------------------------------------------------------------------ */

  setWishStar(wish) {
    if (!wish) {
      this.clearWishStar();
      return;
    }
    if (!this._wishStar) {
      const button = createElement('button', 'wish-star');
      button.type = 'button';
      button.innerHTML = `
        <svg class="wish-star__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.4c.5 5.3 3.7 8.5 9.1 9.1-5.4.6-8.6 3.8-9.1 9.1-.5-5.3-3.7-8.5-9.1-9.1 5.4-.6 8.6-3.8 9.1-9.1Z" />
        </svg>
        <span class="wish-star__label">我的愿望</span>`;
      button.addEventListener('click', () => {
        this._pendingWishTrigger = button;
        this.onWishStarActivate();
      });
      const narrow = window.matchMedia('(max-width: 700px)').matches;
      button.style.left = narrow ? '78%' : '83%';
      button.style.top = narrow ? '31%' : '30%';
      this.wishStarLayer.appendChild(button);
      this._wishStar = button;
    }
    this._wishStar.setAttribute('aria-label', `查看我的愿望：${wish}`);
    this._wishStar.title = wish;
    this._wishStar.hidden = false;
  }

  clearWishStar() {
    if (this._wishStar) {
      this._wishStar.remove();
      this._wishStar = null;
    }
  }

  /* ------------------------------------------------------------------ */
  /* letter                                                              */
  /* ------------------------------------------------------------------ */

  openLetter(letterData) {
    const to = $('#letter-to');
    const from = $('#letter-from');
    const body = $('#letter-body');
    if (to) to.textContent = letterData.to;
    if (from) from.textContent = letterData.from;
    body.replaceChildren();
    for (const paragraph of letterData.paragraphs) {
      const p = createElement('p');
      const lines = paragraph.split('\n');
      lines.forEach((line, index) => {
        if (index) p.appendChild(document.createElement('br'));
        p.appendChild(document.createTextNode(line));
      });
      body.appendChild(p);
    }
    if (this.letterDialog.open) return Promise.resolve();
    return new Promise((resolve) => {
      this._letterResolve = resolve;
      this.showDialog(this.letterDialog);
    });
  }

  _resolveLetter() {
    if (!this._letterResolve) return;
    const resolve = this._letterResolve;
    this._letterResolve = null;
    resolve();
  }

  /* ------------------------------------------------------------------ */
  /* hints / progress                                                    */
  /* ------------------------------------------------------------------ */

  updateProgress(progress, count) {
    this._progress = progress;
    this._progressCount = count;
    if (this.hintsCount) this.hintsCount.textContent = `${count} / ${EGGS.length}`;
    if (this.hintsTotal) this.hintsTotal.textContent = String(count);
    this._renderHints();
    this._refreshHotspotLabels();
  }

  _renderHints() {
    if (!this.hintList) return;
    const progress = this._progress || { found: {}, balls: [], gifts: [] };
    this.hintList.replaceChildren();
    EGGS.forEach((egg, index) => {
      const found = Boolean(progress.found[egg.id]);
      const li = createElement('li', `hint${found ? ' is-found' : ''}`);
      li.dataset.egg = egg.id;
      const no = createElement('span', 'hint__no', String(index + 1).padStart(2, '0'));
      const main = createElement('div', 'hint__main');
      const name = createElement('span', 'hint__name', found ? egg.title : '？？？');
      const riddle = createElement('span', 'hint__riddle', egg.hint);
      main.append(name, riddle);

      let extra = '';
      if (egg.id === 'balls') extra = `${progress.balls.filter(Boolean).length} / 7`;
      if (egg.id === 'gifts') extra = `${progress.gifts.filter(Boolean).length} / 3`;
      if (extra && !found) main.appendChild(createElement('span', 'hint__extra', extra));

      const state = createElement('span', 'hint__state');
      state.setAttribute('aria-hidden', 'true');
      state.textContent = found ? '✓' : '';
      li.append(no, main, state);
      if (found) {
        const sr = createElement('span', 'sr-only', '已发现');
        li.appendChild(sr);
      } else {
        const sr = createElement('span', 'sr-only', '尚未发现的小秘密');
        li.appendChild(sr);
      }
      this.hintList.appendChild(li);
    });
  }

  _bindReset() {
    const button = $('#reset-progress-btn');
    if (!button) return;
    button.addEventListener('click', () => {
      if (!this._resetArmed) {
        this._resetArmed = true;
        button.textContent = '再点一次确认';
        window.clearTimeout(this._resetTimer);
        this._resetTimer = window.setTimeout(() => {
          this._resetArmed = false;
          button.textContent = '重新开始';
        }, 3000);
        return;
      }
      this._resetArmed = false;
      window.clearTimeout(this._resetTimer);
      button.textContent = '重新开始';
      this.onReset();
    });
  }

  /* ------------------------------------------------------------------ */
  /* whispers and toasts                                                 */
  /* ------------------------------------------------------------------ */

  showWhisper(text, { duration = 4600 } = {}) {
    if (!text) return;
    this._whisperQueue.push({ text, duration });
    this._pumpWhisper();
  }

  _pumpWhisper() {
    if (this._whisperActive || this._dialogCount > 0) return;
    const next = this._whisperQueue.shift();
    if (!next) return;
    this._whisperActive = true;
    const epoch = this._whisperEpoch;
    this.whisperText.textContent = next.text;
    this.whisper.hidden = false;
    // Force a frame so the CSS transition can run from the hidden state.
    void this.whisper.offsetWidth;
    this.whisper.classList.add('is-visible');
    window.clearTimeout(this._whisperTimer);
    this._whisperTimer = window.setTimeout(() => {
      if (epoch !== this._whisperEpoch) return;
      this.whisper.classList.remove('is-visible');
      window.setTimeout(() => {
        if (epoch !== this._whisperEpoch) return;
        if (!this.whisper.classList.contains('is-visible')) {
          this.whisper.hidden = true;
        }
        if (this._whisperQueue.length && this._dialogCount === 0) {
          this._whisperActive = false;
          this._pumpWhisper();
        } else {
          this._whisperActive = false;
        }
      }, this._reduceMotion ? 20 : 420);
    }, next.duration);
  }

  /** Clear both the active line and everything waiting to be shown. */
  clearWhispers() {
    this._whisperQueue = [];
    this._whisperEpoch += 1;
    this._whisperActive = false;
    window.clearTimeout(this._whisperTimer);
    this.whisper.classList.remove('is-visible');
    this.whisper.hidden = true;
  }

  toast(text, { duration = 2600 } = {}) {
    if (!text) return;
    const toast = createElement('div', 'toast', text);
    this.toastInner.appendChild(toast);
    while (this.toastInner.children.length > 3) {
      this.toastInner.firstElementChild?.remove();
    }
    window.setTimeout(() => toast.remove(), duration);
  }

  /* ------------------------------------------------------------------ */
  /* keyboard hotspots                                                   */
  /* ------------------------------------------------------------------ */

  initHotspots(meta) {
    if (!this.hotspotLayer) return;
    this.hotspotLayer.replaceChildren();
    this.hotspotButtons.clear();
    for (const item of meta) {
      const button = createElement('button', 'hotspot');
      button.type = 'button';
      button.dataset.id = item.id;
      button.textContent = '';
      button.hidden = !item.visible;
      button.setAttribute('aria-label', this._labelFor(item.id, item.label));
      button.dataset.label = this._labelFor(item.id, item.label);
      button.addEventListener('click', () => {
        this.onHotspotActivate(item.id);
      });
      this.hotspotButtons.set(item.id, button);
      this.hotspotLayer.appendChild(button);
    }
    this._refreshHotspotLabels();
  }

  syncHotspots(meta) {
    for (const item of meta) {
      const button = this.hotspotButtons.get(item.id);
      if (!button) continue;
      if (!item.visible) {
        button.hidden = true;
      }
      button.setAttribute('aria-label', this._labelFor(item.id, item.label));
      button.dataset.label = this._labelFor(item.id, item.label);
    }
  }

  _labelFor(id, fallback) {
    const progress = this._progress;
    if (id.startsWith('ball-')) {
      const index = Number(id.slice(5));
      const done = Boolean(progress?.balls?.[index]);
      return `许愿球 ${index + 1}${done ? '，已点亮' : ''}`;
    }
    if (id.startsWith('gift-')) {
      const index = Number(id.slice(5));
      const done = Boolean(progress?.gifts?.[index]);
      return `礼物盒 ${index + 1}${done ? '，已打开' : ''}`;
    }
    return fallback || id;
  }

  _refreshHotspotLabels() {
    for (const [id, button] of this.hotspotButtons) {
      const label = this._labelFor(id, button.dataset.label?.replace(/，已.*$/, ''));
      button.setAttribute('aria-label', label);
      button.dataset.label = label;
    }
  }

  /** Keep the accessible hotspot buttons glued to their 3D objects. */
  updateHotspotPositions(scene) {
    for (const [id, button] of this.hotspotButtons) {
      const point = scene.getScreenPoint(id);
      const visible = Boolean(point && point.visible && point.z > -1 && point.z < 1);
      if (!visible) {
        if (!button.hidden) button.hidden = true;
        continue;
      }
      if (button.hidden) button.hidden = false;
      const x = Math.round(point.x);
      const y = Math.round(point.y);
      button.style.left = `${x}px`;
      button.style.top = `${y}px`;
    }
  }
}

export { copyText };
