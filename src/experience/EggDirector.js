/**
 * EggDirector — the choreography behind the ten hidden moments of the pink
 * Christmas tree.
 *
 * It owns no rendering and no camera input. Everything visual, audible or
 * textual is delegated to injected collaborators so the sequencing rules can
 * be reasoned about (and tested) in one place:
 *
 *   scene  ChristmasScene  — 3D state setters, hero screen points, effects
 *   view   ViewController  — camera shake (optional)
 *   ui     GiftUI          — whispers, toasts, hints, wish & letter dialogs
 *   fx     ParticleFX      — hearts, sparkles, confetti, shooting star, ...
 *   audio  Soundscape      — chimes and one-shot effects
 *   store  GiftStore       — per-recipient persistence
 *   data   {to, from, msg, isPersonalized}
 *
 * Public API
 * ----------
 *   const director = new EggDirector({ scene, view, ui, fx, audio, store, data, reducedMotion });
 *   await director.trigger(id);        // 'star' | 'ball-0'..'ball-6' | 'gift-0'..'gift-2'
 *                                      // | 'heart' | 'globe' | 'light' | 'bell' | 'envelope'
 *   await director.triggerAction(name); // 'snow' | 'hearts' | 'lights' | 'circle' | 'aurora'
 *   director.markFound(eggId);          // low-level progress helper
 *   director.reset();                   // clears progress + visuals, returns fresh progress
 *   director.restore();                 // re-applies persisted state (called in constructor)
 *   director.say(text, { duration });   // route an extra scripted whisper through the queue
 *   director.setReducedMotion(bool);    // keep in sync with the rest of the app
 *   director.dispose();                 // cancel timers and tidy aurora state
 *   director.progress / director.foundCount / director.envelopeUnlocked
 *
 * `trigger` and `triggerAction` share one router, so either can be called with
 * any pickable id or gesture action name. Both resolve to a boolean telling the
 * caller whether the moment actually fired (false on cooldown, busy modal,
 * cancelled wish or locked envelope) and never reject.
 *
 * Timing model
 * ------------
 * Scripted whispers are sequenced by this module: only one line is handed to
 * `ui.showWhisper` at a time, and the next is released after the previous
 * line's duration plus a short breathing gap. That keeps ball lines, the
 * envelope reveal and the finale in a deliberate order, and lets the envelope
 * appear at the exact moment its whisper starts. `ui.showWhisper` should be
 * treated as "display now"; scripted lines belong to this queue.
 *
 * The finale is a once-per-session quiet reward: it never fires while restoring
 * a completed save (no nagging on reload) and never repeats after reset until
 * the ten moments are found again.
 */

import {
  BALL_LINES,
  EGGS,
  GIFT_LINES,
  WHISPERS,
  WISH_REPLIES,
  buildGiftLetter,
  giftLineForSender,
} from '../config.js';

const BALL_COUNT = 7;
const GIFT_COUNT = 3;

/** Matches the order of `PALETTES` exported by the scene (rose → champagne → aurora). */
const PALETTE_IDS = Object.freeze(['rose', 'champagne', 'aurora']);
const PALETTE_LABELS = Object.freeze({ rose: '玫瑰', champagne: '香槟', aurora: '极光' });

const EGG_IDS = new Set(EGGS.map((egg) => egg.id));

/** Minimum gap between two identical triggers (milliseconds). */
const COOLDOWNS = Object.freeze({
  hearts: 1400,
  snow: 2000,
  lights: 1300,
  circle: 1600,
  aurora: 1500,
  bell: 2200,
  envelope: 1200,
  envelopeHint: 1500,
  ballReplay: 1400,
  giftReplay: 1800,
});

/** How long each scripted line stays on screen, and the breath between lines. */
const WHISPER = Object.freeze({
  gap: 560,
  wish: 3600,
  ball: 3200,
  ballReplay: 2800,
  gift: 3400,
  giftFinal: 4400,
  giftReplay: 2800,
  giftFinalReplay: 3600,
  heart: 4200,
  snow: 4200,
  lights: 3600,
  circle: 4800,
  aurora: 4600,
  bell: 3800,
  envelope: 4800,
  finale: 9000,
});

const AURORA_DURATION_MS = 18000;
const FINALE_DELAY_MS = 2600;
/** Once the letter closes, the finale waits only a breath before arriving. */
const FINALE_AFTER_LETTER_MS = 2000;
const MAX_WHISPER_QUEUE = 8;

/* -------------------------------------------------------------------------- */
/* small pure helpers                                                          */
/* -------------------------------------------------------------------------- */

/** Viewport size in CSS pixels; safe in Node/tests where `innerWidth` is absent. */
function readViewport() {
  const width = Number(globalThis.innerWidth) || 1280;
  const height = Number(globalThis.innerHeight) || 800;
  return { width, height };
}

/**
 * Defensive clone/normalise of a stored progress record. The store already
 * validates, but this keeps the director safe with a minimal mock as well.
 */
function normalizeProgress(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const sourceFound = source.found && typeof source.found === 'object' ? source.found : {};
  const found = {};
  for (const id of EGG_IDS) {
    if (sourceFound[id] === true) found[id] = true;
  }
  return {
    found,
    balls: Array.from({ length: BALL_COUNT }, (_, index) => Array.isArray(source.balls) && source.balls[index] === true),
    gifts: Array.from({ length: GIFT_COUNT }, (_, index) => Array.isArray(source.gifts) && source.gifts[index] === true),
  };
}

/* -------------------------------------------------------------------------- */
/* EggDirector                                                                 */
/* -------------------------------------------------------------------------- */

export class EggDirector {
  /**
   * @param {object} deps
   * @param {object} deps.scene  ChristmasScene instance
   * @param {object} [deps.view] ViewController instance (only `shake` is used)
   * @param {object} deps.ui     GiftUI-compatible UI layer
   * @param {object} deps.fx     ParticleFX instance
   * @param {object} deps.audio  Soundscape instance
   * @param {object} deps.store  GiftStore instance
   * @param {{to?:string,from?:string,msg?:string,isPersonalized?:boolean}} [deps.data]
   * @param {boolean} [deps.reducedMotion=false]
   * @param {(error: unknown) => void} [deps.onError] Optional diagnostics hook.
   */
  constructor({ scene, view, ui, fx, audio, store, data, reducedMotion = false, onError = null } = {}) {
    this.scene = scene || null;
    this.view = view || null;
    this.ui = ui || null;
    this.fx = fx || null;
    this.audio = audio || null;
    this.store = store || null;
    this.data = data && typeof data === 'object' ? data : {};
    this.reducedMotion = Boolean(reducedMotion);
    this.onError = typeof onError === 'function' ? onError : null;

    /** Current palette index (0 rose, 1 champagne, 2 aurora). */
    this.paletteIndex = 0;
    /** Current persisted progress record (`{found, balls, gifts}`). */
    this.progress = normalizeProgress(null);
    /** Last swallowed error, useful when debugging an integration. */
    this.lastError = null;

    this._cooldowns = new Map();
    this._timers = new Set();
    this._whisperQueue = [];
    this._whisperActive = null;
    this._whisperTimer = null;
    this._envelopeUnlocked = false;
    this._envelopeRevealed = false;
    this._revealTimer = null;
    this._auroraActive = false;
    this._auroraTimer = null;
    this._finaleScheduled = false;
    this._finaleShown = false;
    this._wishPending = false;
    this._letterPending = false;
    /** Bumped on reset so in-flight dialogs from before the reset cannot mutate state. */
    this._generation = 0;

    this.restore();
  }

  /* ------------------------------------------------------------------------ */
  /* read-only accessors                                                      */
  /* ------------------------------------------------------------------------ */

  /** Number of eggs found so far. */
  get foundCount() {
    return this._safeCount();
  }

  /** True once all seven balls are lit and the envelope is available. */
  get envelopeUnlocked() {
    return this._envelopeUnlocked;
  }

  /* ------------------------------------------------------------------------ */
  /* public API                                                               */
  /* ------------------------------------------------------------------------ */

  /**
   * Re-apply persisted state to the world. Safe to call in the constructor and
   * again later; never opens the letter or replays the finale on its own.
   *
   * @returns {object} the restored progress record
   */
  restore() {
    this.progress = normalizeProgress(this._safe(() => this.store?.loadProgress?.()));

    for (let index = 0; index < BALL_COUNT; index += 1) {
      if (this.progress.balls[index]) {
        this._safe(() => this.scene?.setBallFound?.(index, true));
      }
    }
    for (let index = 0; index < GIFT_COUNT; index += 1) {
      if (this.progress.gifts[index]) {
        this._safe(() => this.scene?.setGiftOpen?.(index, true));
      }
    }

    const allBalls = this._allBallsFound();
    this._envelopeUnlocked = allBalls;
    this._envelopeRevealed = allBalls;
    this._safe(() => this.scene?.setEnvelopeVisible?.(allBalls));

    const savedWish = this._safe(() => this.store?.loadWish?.());
    if (savedWish) this._safe(() => this.ui?.setWishStar?.(savedWish));

    // Palette is not persisted: every visit starts from the rose default.
    this._applyPalette(0);

    const count = this._safeCount();
    this._syncProgress(count);
    if (count >= EGGS.length) {
      // The recipient has already seen the finale on a previous visit; stay quiet.
      this._finaleShown = true;
    }
    return this.progress;
  }

  /**
   * Fire a pickable hero hotspot or a gesture action. Used by pointer picks,
   * keyboard hotspots and gesture pointing.
   *
   * @param {string} id e.g. 'star', 'ball-3', 'gift-2', 'heart', 'globe',
   *   'light', 'bell', 'envelope', or an action name like 'snow' / 'lights'
   * @returns {Promise<boolean>} whether the moment fired
   */
  async trigger(id) {
    return this._dispatch(id);
  }

  /**
   * Fire a gesture / title action. Accepts the same ids as `trigger`, so the
   * integration can route every input through either entry point.
   *
   * @param {string} name 'snow' | 'hearts' | 'lights' | 'circle' | 'aurora'
   * @returns {Promise<boolean>} whether the moment fired
   */
  async triggerAction(name) {
    return this._dispatch(name);
  }

  /**
   * Mark an egg as found (idempotent): persists progress, refreshes hints and
   * schedules the finale when the tenth egg is discovered for the first time
   * in this session.
   *
   * @param {string} id one of `EGGS` ids
   * @param {{finaleDelay?: number, finaleDuration?: number}} [options]
   * @returns {boolean} true only when the egg was newly marked
   */
  markFound(id, options = {}) {
    if (typeof id !== 'string' || !EGG_IDS.has(id)) return false;
    if (this.progress.found[id] === true) return false;

    this.progress.found[id] = true;
    const count = this._commit();
    if (count >= EGGS.length) {
      this._celebrateFinale({
        delay: Number.isFinite(options?.finaleDelay) ? options.finaleDelay : FINALE_DELAY_MS,
        duration: Number.isFinite(options?.finaleDuration) ? options.finaleDuration : WHISPER.finale,
      });
    }
    return true;
  }

  /**
   * Clear the recipient's progress, wish and all transient state. Returns the
   * fresh (empty) progress record.
   *
   * @returns {object}
   */
  reset() {
    // Stop in-flight timers and invalidate pending dialog continuations first.
    this._generation += 1;
    this._clearWhispers();
    this._clearAurora();
    this._clearAllTimers();

    this._safe(() => this.store?.resetRecipient?.());
    this.progress = normalizeProgress(this._safe(() => this.store?.loadProgress?.()));

    this._safe(() => this.scene?.resetVisuals?.());
    this._safe(() => this.scene?.setEnvelopeVisible?.(false));
    this._safe(() => this.view?.resetCircleExploration?.());

    this._envelopeUnlocked = false;
    this._envelopeRevealed = false;
    this._revealTimer = null;
    this._finaleScheduled = false;
    this._finaleShown = false;
    this._cooldowns.clear();
    this._applyPalette(0);

    this._safe(() => this.ui?.clearWishStar?.());
    this._safe(() => this.ui?.clearWhispers?.());
    this._safe(() => this.ui?.updateProgress?.(this.progress, 0));
    this._safe(() => this.audio?.uiClick?.());
    this._safe(() => this.ui?.toast?.('已经重新开始了。'));

    return this.progress;
  }

  /**
   * Queue an extra scripted whisper (for the shell, e.g. a welcome line) so it
   * shares the director's sequencing instead of colliding with moment lines.
   *
   * @param {string} text
   * @param {{duration?: number, gap?: number, important?: boolean, onShow?: () => void}} [options]
   * @returns {boolean} whether it was accepted into the queue
   */
  say(text, options = {}) {
    return this._say(text, options);
  }

  /** Keep the director's reduced-motion handling in sync with the app. */
  setReducedMotion(value) {
    this.reducedMotion = Boolean(value);
  }

  /** Cancel timers/whisper queue and release aurora styling on teardown. */
  dispose() {
    this._generation += 1;
    this._clearWhispers();
    this._clearAurora();
    this._clearAllTimers();
    this._finaleScheduled = false;
  }

  /* ------------------------------------------------------------------------ */
  /* routing                                                                  */
  /* ------------------------------------------------------------------------ */

  async _dispatch(rawId) {
    if (typeof rawId !== 'string') return false;
    const id = rawId.trim();
    if (!id) return false;

    // Every entry point comes from a user intention; safe to (re)try unlocking audio.
    this._unlockAudio();

    try {
      const ballMatch = /^ball-([0-6])$/.exec(id);
      if (ballMatch) return this._handleBall(Number(ballMatch[1]));

      const giftMatch = /^gift-([0-2])$/.exec(id);
      if (giftMatch) return this._handleGift(Number(giftMatch[1]));

      switch (id) {
        case 'star':
          return await this._handleStar();
        case 'heart':
        case 'hearts':
          return this._handleHearts();
        case 'globe':
        case 'snow':
          return this._handleSnow();
        case 'light':
        case 'lights':
          return this._handleLight();
        case 'circle':
          return this._handleCircle();
        case 'aurora':
          return this._handleAurora();
        case 'bell':
          return this._handleBell();
        case 'envelope':
          return await this._handleEnvelope();
        default:
          return false;
      }
    } catch (error) {
      // Public entry points must never reject: a single failed effect should
      // not bubble up as an unhandled rejection in the render/gesture loop.
      this._noteError(error);
      return false;
    }
  }

  /* ------------------------------------------------------------------------ */
  /* the ten moments                                                          */
  /* ------------------------------------------------------------------------ */

  /** 许愿星 — open the wish dialog, then send the wish off as a shooting star. */
  async _handleStar() {
    if (this._wishPending) return false;
    if (typeof this.ui?.requestWish !== 'function') return false;

    this._wishPending = true;
    const generation = this._generation;
    let submitted = null;
    try {
      const initial = this._safe(() => this.store?.loadWish?.()) || '';
      submitted = await this.ui.requestWish(initial);
    } catch (error) {
      this._noteError(error);
      if (generation === this._generation) {
        this._safe(() => this.ui?.toast?.('星星刚刚走神了，再试一次好吗？'));
      }
      return false;
    } finally {
      this._wishPending = false;
    }

    // A reset while the dialog was open invalidates this wish.
    if (generation !== this._generation) return false;
    // Cancelled (null) or empty submission: leave everything exactly as it was.
    if (typeof submitted !== 'string' || !submitted.trim()) return false;

    const saved = this._safe(() => this.store?.saveWish?.(submitted));
    if (!saved) return false;

    this._safe(() => this.ui?.setWishStar?.(saved));
    this.markFound('wish');
    this._safe(() => this.audio?.wish?.());

    const { width, height } = readViewport();
    const narrow = width <= 700;
    // GiftUI anchors the wish star on the upper-right side (~83%/30% on
    // desktop, ~78%/31% on narrow screens); aim the shooting star towards it
    // and let the stardust bloom where the wish star now lives.
    const wishStar = {
      x: width * (narrow ? 0.78 : 0.83) + 16,
      y: height * (narrow ? 0.31 : 0.3) + 16,
    };
    const from = { x: width * 0.1, y: height * 0.14 };
    const to = {
      x: width * (narrow ? 0.64 : 0.72),
      y: height * (narrow ? 0.27 : 0.26),
    };
    this._safe(() => this.fx?.shootingStar?.({ fromX: from.x, fromY: from.y, toX: to.x, toY: to.y }));
    this._safe(() => this.fx?.stardust?.({ x: wishStar.x, y: wishStar.y, count: 18 }));
    this._say(WISH_REPLIES.short, { duration: WHISPER.wish });
    return true;
  }

  /** 七枚许愿球 — each ball holds one line; the seventh unlocks the letter. */
  _handleBall(index) {
    if (!Number.isInteger(index) || index < 0 || index >= BALL_COUNT) return false;
    const ballId = `ball-${index}`;
    const replayKey = `ballReplay-${index}`;

    if (this.progress.balls[index] === true) {
      // Already lit: a soft click, a glint and the warm line again, never noise.
      if (!this._allow(replayKey, COOLDOWNS.ballReplay)) return false;
      this._safe(() => this.audio?.uiClick?.());
      const point = this._screenPoint(ballId, null);
      if (point) {
        this._safe(() => this.fx?.sparkles?.({ x: point.x, y: point.y, count: 8, color: 'gold' }));
      }
      this._say(BALL_LINES[index], { duration: WHISPER.ballReplay });
      return true;
    }

    this.progress.balls[index] = true;
    // Guard against a pointer + gesture double hit landing in the same frame.
    this._cooldowns.set(replayKey, this._now());
    this._safe(() => this.scene?.setBallFound?.(index, true));
    this._safe(() => this.audio?.chime?.(index));

    // Queue the ball's line first so the envelope reveal (and any finale) can
    // only follow it.
    this._say(BALL_LINES[index], { duration: WHISPER.ball });

    const allBalls = this._allBallsFound();
    if (allBalls) {
      const revealNow = !this._envelopeUnlocked;
      this._envelopeUnlocked = true;
      const newlyMarked = this.markFound('balls');
      if (!newlyMarked) this._commit();

      if (revealNow) {
        // The envelope appears exactly when its line begins: after the last
        // ball's line has been read and faded. The fallback timer guarantees
        // it still appears promptly when earlier whispers have queued up.
        this._say(WHISPERS.envelope, {
          duration: WHISPER.envelope,
          onShow: () => this._revealEnvelope(),
          important: true,
        });
        this._revealTimer = this._setTimer(
          () => {
            this._revealTimer = null;
            this._revealEnvelope();
          },
          WHISPER.ball + WHISPER.gap,
        );
      }
    } else {
      this._commit();
    }
    return true;
  }

  /** 三只礼物盒 — each opens with confetti and a line; the third carries the sender's name. */
  _handleGift(index) {
    if (!Number.isInteger(index) || index < 0 || index >= GIFT_COUNT) return false;
    const giftId = `gift-${index}`;
    const replayKey = `giftReplay-${index}`;
    const isFinalGift = index === GIFT_COUNT - 1;

    // The lid opens either way; progress and rewards only happen once.
    this._safe(() => this.scene?.setGiftOpen?.(index, true));

    const { width, height } = readViewport();
    const point = this._screenPoint(giftId, { x: width * 0.5, y: height * 0.68 });

    if (this.progress.gifts[index] === true) {
      if (!this._allow(replayKey, COOLDOWNS.giftReplay)) return false;
      this._safe(() => this.audio?.uiClick?.());
      if (point) {
        this._safe(() => this.fx?.sparkles?.({ x: point.x, y: point.y, count: 10, color: 'ivory' }));
      }
      this._say(this._giftLine(index), {
        duration: isFinalGift ? WHISPER.giftFinalReplay : WHISPER.giftReplay,
      });
      return true;
    }

    this.progress.gifts[index] = true;
    this._cooldowns.set(replayKey, this._now());

    const allGifts = this.progress.gifts.every(Boolean);
    this._say(this._giftLine(index), {
      duration: isFinalGift ? WHISPER.giftFinal : WHISPER.gift,
    });
    this._safe(() => this.audio?.sparkle?.());
    if (point) {
      this._safe(() =>
        this.fx?.confetti?.({ x: point.x, y: point.y, count: allGifts ? 32 : 24 }),
      );
    }

    if (allGifts) {
      const newlyMarked = this.markFound('gifts');
      if (!newlyMarked) this._commit();
    } else {
      this._commit();
    }
    return true;
  }

  /** 心形烟花 — hearts rise from the ornament; the first time, a heart firework blooms too. */
  _handleHearts() {
    if (!this._allow('hearts', COOLDOWNS.hearts)) return false;

    const newlyFound = this.markFound('hearts');
    const { width, height } = readViewport();
    const point = this._screenPoint('heart', { x: width * 0.5, y: height * 0.52 });

    this._safe(() => this.audio?.heart?.());
    this._safe(() => this.fx?.hearts?.({ x: point.x, y: point.y, count: 14, spread: 92 }));
    if (newlyFound) {
      // The secret's title is 心形烟花: honour it once with a small heart-shaped burst.
      this._safe(() =>
        this.fx?.firework?.({ x: point.x, y: Math.max(72, point.y - 34), count: 40, heart: true }),
      );
    }
    this._say(WHISPERS.hearts, { duration: WHISPER.heart });
    return true;
  }

  /** 一场雪 — the snow globe (or a held fist) shakes the storm out. */
  _handleSnow() {
    if (!this._allow('snow', COOLDOWNS.snow)) return false;

    this.markFound('snow');
    this._safe(() => this.scene?.triggerSnowstorm?.());
    if (!this.reducedMotion) this._safe(() => this.view?.shake?.(0.55));
    this._safe(() => this.audio?.storm?.());
    this._say(WHISPERS.snow, { duration: WHISPER.snow });
    return true;
  }

  /** 换一种光 — cycle rose → champagne → aurora; the first change gets the whisper. */
  _handleLight() {
    if (!this._allow('lights', COOLDOWNS.lights)) return false;

    this._applyPalette(this.paletteIndex + 1);
    const newlyFound = this.markFound('lights');

    if (newlyFound) {
      this._safe(() => this.audio?.sparkle?.());
      this._say(WHISPERS.lights, { duration: WHISPER.lights });
    } else {
      this._safe(() => this.audio?.uiClick?.());
      // Don't stack a toast on top of a line that is still being read.
      if (!this._whisperActive) {
        const label = PALETTE_LABELS[PALETTE_IDS[this.paletteIndex]] || PALETTE_IDS[this.paletteIndex];
        this._safe(() => this.ui?.toast?.(`灯光换成了「${label}」。`));
      }
    }
    return true;
  }

  /** 看遍每一面 — a full slow turn earns a crown flash and a firework over the star. */
  _handleCircle() {
    if (!this._allow('circle', COOLDOWNS.circle)) return false;

    this.markFound('circle');
    const { width, height } = readViewport();
    const star = this._screenPoint('star', { x: width * 0.5, y: height * 0.18 });

    this._safe(() => this.scene?.triggerCrownFlash?.());
    this._safe(() => this.audio?.sparkle?.());
    if (star) {
      this._safe(() => this.fx?.firework?.({ x: star.x, y: star.y, count: 36 }));
      this._safe(() => this.fx?.sparkles?.({ x: star.x, y: star.y, count: 16, color: 'gold' }));
    }
    this._say(WHISPERS.circle, { duration: WHISPER.circle });
    return true;
  }

  /** 极光 — the title's hidden light: aurora ribbons and gold snow for 18 seconds. */
  _handleAurora() {
    if (!this._allow('aurora', COOLDOWNS.aurora)) return false;

    const wasActive = this._auroraActive;
    this.markFound('aurora');
    this._activateAurora();

    const { width, height } = readViewport();
    const star = this._screenPoint('star', { x: width * 0.5, y: height * 0.18 });
    if (star) this._safe(() => this.fx?.stardust?.({ x: star.x, y: star.y, count: 26 }));

    if (wasActive) {
      // Re-triggering while the aurora is already out simply extends it.
      this._safe(() => this.audio?.sparkle?.());
    } else {
      this._safe(() => this.audio?.wish?.());
      this._say(WHISPERS.aurora, { duration: WHISPER.aurora });
    }
    return true;
  }

  /** 树后的铃铛 — the tree dances and the bell sings. */
  _handleBell() {
    if (!this._allow('bell', COOLDOWNS.bell)) return false;

    this.markFound('bell');
    const { width, height } = readViewport();
    const star = this._screenPoint('star', { x: width * 0.5, y: height * 0.18 });
    const point = this._screenPoint('bell', null) || star || { x: width * 0.5, y: height * 0.55 };

    this._safe(() => this.scene?.triggerDance?.(7));
    this._safe(() => this.audio?.bell?.());
    this._safe(() => this.fx?.stardust?.({ x: point.x, y: point.y, count: 20 }));
    this._say(WHISPERS.bell, { duration: WHISPER.bell });
    return true;
  }

  /**
   * 只写给你的信 — only after the seven balls. `ui.openLetter` resolves when
   * the letter dialog closes (or immediately if it is already open), so the
   * letter counts as found once it has been read; the paper sound plays as the
   * letter opens. The finale then lands over the tree, not behind the dialog.
   */
  async _handleEnvelope() {
    if (!this._envelopeUnlocked || !this._allBallsFound()) {
      if (this._allow('envelopeHint', COOLDOWNS.envelopeHint)) {
        this._safe(() => this.ui?.toast?.('先让七颗许愿球都亮起来吧。'));
      }
      return false;
    }
    if (this._letterPending) return false;
    if (!this._allow('envelope', COOLDOWNS.envelope)) return false;
    if (typeof this.ui?.openLetter !== 'function') return false;

    const generation = this._generation;
    const letter = buildGiftLetter({
      to: this.data?.to,
      from: this.data?.from,
      msg: this.data?.msg,
    });

    this._letterPending = true;
    this._safe(() => this.audio?.letter?.());
    try {
      await this.ui.openLetter(letter);
    } catch (error) {
      this._noteError(error);
      if (generation === this._generation) {
        this._safe(() => this.ui?.toast?.('信暂时打不开，再试一次好吗？'));
      }
      return false;
    } finally {
      this._letterPending = false;
    }

    // Reset while reading: drop the late continuation.
    if (generation !== this._generation) return false;

    this.markFound('letter', {
      finaleDelay: FINALE_AFTER_LETTER_MS,
      finaleDuration: WHISPER.finale,
    });

    const { width, height } = readViewport();
    const point = this._screenPoint('envelope', { x: width * 0.5, y: height * 0.66 });
    if (point) this._safe(() => this.fx?.stardust?.({ x: point.x, y: point.y, count: 16 }));
    return true;
  }

  /* ------------------------------------------------------------------------ */
  /* world helpers                                                            */
  /* ------------------------------------------------------------------------ */

  /** The gift line for `index`; the last gift folds in the sender's dedication. */
  _giftLine(index) {
    const base = GIFT_LINES[index] || '';
    if (index !== GIFT_COUNT - 1) return base;
    const sender = giftLineForSender(this.data?.from);
    return base ? `${base}${sender}` : sender;
  }

  /**
   * Reveal the envelope with a burst of warm sparkles. Idempotent: called as
   * the envelope's line starts, with a timer fallback if the queue is busy.
   */
  _revealEnvelope() {
    if (this._envelopeRevealed) return;
    this._envelopeRevealed = true;
    if (this._revealTimer != null) {
      this._clearTimer(this._revealTimer);
      this._revealTimer = null;
    }
    this._safe(() => this.scene?.setEnvelopeVisible?.(true));
    this._safe(() => this.audio?.sparkle?.());
    const { width, height } = readViewport();
    const point = this._screenPoint('envelope', { x: width * 0.5, y: height * 0.66 });
    if (point) {
      this._safe(() => this.fx?.sparkles?.({ x: point.x, y: point.y, count: 22, color: 'champagne' }));
    }
  }

  _allBallsFound() {
    return this.progress.balls.length === BALL_COUNT && this.progress.balls.every(Boolean);
  }

  /** Apply a palette index to the scene and the document accent (`data-palette`). */
  _applyPalette(index) {
    const length = PALETTE_IDS.length;
    const numeric = Number.isFinite(index) ? Math.trunc(index) : 0;
    const next = ((numeric % length) + length) % length;
    this.paletteIndex = next;
    const id = PALETTE_IDS[next];

    this._safe(() => this.scene?.setPalette?.(next));
    try {
      const root = globalThis.document?.documentElement;
      if (root?.dataset) root.dataset.palette = id;
    } catch (error) {
      this._noteError(error);
    }
    return id;
  }

  _activateAurora() {
    this._auroraActive = true;
    this._setAuroraClass(true);
    this._safe(() => this.scene?.setGoldSnow?.(true));

    if (this._auroraTimer != null) this._clearTimer(this._auroraTimer);
    this._auroraTimer = this._setTimer(() => {
      this._auroraTimer = null;
      this._deactivateAurora();
    }, AURORA_DURATION_MS);
  }

  _deactivateAurora() {
    this._auroraActive = false;
    this._setAuroraClass(false);
    this._safe(() => this.scene?.setGoldSnow?.(false));
  }

  _clearAurora() {
    if (this._auroraTimer != null) {
      this._clearTimer(this._auroraTimer);
      this._auroraTimer = null;
    }
    this._deactivateAurora();
  }

  _setAuroraClass(active) {
    try {
      const aurora = globalThis.document?.getElementById?.('aurora');
      if (!aurora?.classList) return;
      if (active) aurora.classList.add('is-active');
      else aurora.classList.remove('is-active');
    } catch (error) {
      this._noteError(error);
    }
  }

  /* ------------------------------------------------------------------------ */
  /* progress + finale                                                        */
  /* ------------------------------------------------------------------------ */

  /** Persist `progress` on the store. */
  _persist() {
    this._safe(() => this.store?.saveProgress?.(this.progress));
  }

  /** Refresh hints / counters from `progress`. */
  _syncProgress(count) {
    const total = typeof count === 'number' ? count : this._safeCount();
    this._safe(() => this.ui?.updateProgress?.(this.progress, total));
  }

  /** Save + refresh UI; returns the current found count. */
  _commit() {
    this._persist();
    const count = this._safeCount();
    this._syncProgress(count);
    return count;
  }

  _safeCount() {
    try {
      return Number(this.store?.countFound?.(this.progress)) || 0;
    } catch (error) {
      this._noteError(error);
      return 0;
    }
  }

  /**
   * A quiet reward for finding all ten: a sparkle, a little stardust by the
   * star and the finale line once. Scheduled rather than immediate so it lands
   * after the current line/letter instead of speaking over it.
   */
  _celebrateFinale({ delay = FINALE_DELAY_MS, duration = WHISPER.finale } = {}) {
    if (this._finaleShown || this._finaleScheduled) return;
    this._finaleScheduled = true;

    const wait = Number.isFinite(delay) ? Math.max(0, delay) : FINALE_DELAY_MS;
    this._setTimer(() => {
      this._finaleScheduled = false;
      if (this._finaleShown) return;
      this._finaleShown = true;

      this._safe(() => this.audio?.sparkle?.());
      const { width, height } = readViewport();
      const star = this._screenPoint('star', { x: width * 0.5, y: height * 0.18 });
      if (star) this._safe(() => this.fx?.stardust?.({ x: star.x, y: star.y, count: 24 }));
      this._say(WHISPERS.finale, {
        duration: Number.isFinite(duration) ? duration : WHISPER.finale,
        gap: 400,
        important: true,
      });
    }, wait);
  }

  /* ------------------------------------------------------------------------ */
  /* whisper queue                                                            */
  /* ------------------------------------------------------------------------ */

  /**
   * Queue a scripted line. Only one line is shown at a time; the next is
   * released after the current line's duration plus a small gap, so the UI's
   * fade-out finishes before the next line arrives. Duplicate lines already
   * showing/queued are ignored, keeping rapid repeats calm.
   */
  _say(text, { duration = WHISPER.ball, gap = WHISPER.gap, onShow = null, important = false } = {}) {
    const message = typeof text === 'string' ? text.trim() : '';
    if (!message) return false;
    if (this._isWhisperPending(message)) return false;

    const item = {
      text: message,
      duration: Math.max(1200, Number.isFinite(duration) ? duration : WHISPER.ball),
      gap: Math.max(0, Number.isFinite(gap) ? gap : WHISPER.gap),
      onShow: typeof onShow === 'function' ? onShow : null,
      important: Boolean(important),
    };

    if (!this._whisperActive) {
      this._startWhisper(item);
      return true;
    }

    if (this._whisperQueue.length >= MAX_WHISPER_QUEUE) {
      const dropAt = this._whisperQueue.findIndex((queued) => !queued.important);
      if (dropAt >= 0) this._whisperQueue.splice(dropAt, 1);
      else if (!item.important) return false;
    }
    this._whisperQueue.push(item);
    return true;
  }

  _isWhisperPending(text) {
    if (this._whisperActive?.text === text) return true;
    return this._whisperQueue.some((item) => item.text === text);
  }

  _startWhisper(item) {
    this._whisperActive = item;
    if (item.onShow) this._safe(item.onShow);
    this._safe(() => this.ui?.showWhisper?.(item.text, { duration: item.duration }));

    this._whisperTimer = this._setTimer(() => {
      this._whisperTimer = null;
      const next = this._whisperQueue.shift();
      if (next) this._startWhisper(next);
      else this._whisperActive = null;
    }, item.duration + item.gap);
  }

  _clearWhispers() {
    if (this._whisperTimer != null) {
      this._clearTimer(this._whisperTimer);
      this._whisperTimer = null;
    }
    this._whisperQueue = [];
    this._whisperActive = null;
  }

  /* ------------------------------------------------------------------------ */
  /* primitives                                                               */
  /* ------------------------------------------------------------------------ */

  /** Screen point for a hero object, clamped to the viewport; falls back if hidden/offscreen. */
  _screenPoint(id, fallback = null, margin = 80) {
    let point = null;
    try {
      point = this.scene?.getScreenPoint?.(id) ?? null;
    } catch (error) {
      this._noteError(error);
    }
    if (point && Number.isFinite(point.x) && Number.isFinite(point.y) && point.visible !== false) {
      const { width, height } = readViewport();
      if (point.x >= -margin && point.x <= width + margin && point.y >= -margin && point.y <= height + margin) {
        return { x: point.x, y: point.y };
      }
    }
    return fallback ? { ...fallback } : null;
  }

  /** Per-action cooldown: true when the action may fire (and records the timestamp). */
  _allow(key, ms) {
    const now = this._now();
    const last = this._cooldowns.get(key);
    if (typeof last === 'number' && now - last < ms) return false;
    this._cooldowns.set(key, now);
    return true;
  }

  _now() {
    const perf = globalThis.performance;
    return perf && typeof perf.now === 'function' ? perf.now() : Date.now();
  }

  _unlockAudio() {
    try {
      const pending = this.audio?.unlock?.();
      if (pending && typeof pending.catch === 'function') {
        pending.catch((error) => this._noteError(error));
      }
    } catch (error) {
      this._noteError(error);
    }
  }

  _setTimer(fn, ms) {
    const handle = setTimeout(() => {
      this._timers.delete(handle);
      try {
        fn();
      } catch (error) {
        this._noteError(error);
      }
    }, Math.max(0, ms));
    this._timers.add(handle);
    return handle;
  }

  _clearTimer(handle) {
    if (handle == null) return;
    clearTimeout(handle);
    this._timers.delete(handle);
  }

  _clearAllTimers() {
    for (const handle of this._timers) clearTimeout(handle);
    this._timers.clear();
  }

  /** Run a presentational call, swallowing errors so a broken effect never breaks the show. */
  _safe(fn) {
    try {
      return fn();
    } catch (error) {
      this._noteError(error);
      return undefined;
    }
  }

  _noteError(error) {
    if (!error) return;
    this.lastError = error;
    if (this.onError) {
      try {
        this.onError(error);
      } catch {
        // Diagnostics hooks must never take the moment down with them.
      }
    }
  }
}
