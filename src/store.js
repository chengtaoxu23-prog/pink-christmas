import { EGGS, recipientKey, sanitizeMessage, LIMITS } from './config.js';

const PROGRESS_PREFIX = 'pinkmas.progress.v1.';
const WISH_PREFIX = 'pinkmas.wish.v1.';
const SENSITIVITY_KEY = 'pinkmas.gesture.sensitivity.v1';
const EGG_IDS = new Set(EGGS.map((egg) => egg.id));

function emptyProgress() {
  return {
    found: {},
    balls: Array(7).fill(false),
    gifts: [false, false, false],
  };
}

function normalizeProgress(raw) {
  const progress = emptyProgress();
  if (!raw || typeof raw !== 'object') return progress;

  if (raw.found && typeof raw.found === 'object') {
    for (const id of Object.keys(raw.found)) {
      if (EGG_IDS.has(id) && raw.found[id] === true) progress.found[id] = true;
    }
  }
  if (Array.isArray(raw.balls)) {
    progress.balls = progress.balls.map((_, index) => raw.balls[index] === true);
  }
  if (Array.isArray(raw.gifts)) {
    progress.gifts = progress.gifts.map((_, index) => raw.gifts[index] === true);
  }
  return progress;
}

function safeRead(key) {
  try {
    return globalThis.localStorage?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

function safeWrite(key, value) {
  try {
    globalThis.localStorage?.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function safeRemove(key) {
  try {
    globalThis.localStorage?.removeItem(key);
  } catch {
    // Storage is a nice-to-have; everything still works in memory.
  }
}

/** Owns per-recipient progress, wishes and a couple of global preferences. */
export class GiftStore {
  constructor(to) {
    this.recipient = recipientKey(to);
    this.progressKey = PROGRESS_PREFIX + this.recipient;
    this.wishKey = WISH_PREFIX + this.recipient;
    /** @type {ReturnType<typeof emptyProgress>} */
    this.memoryProgress = this.readProgress();
  }

  readProgress() {
    const stored = safeRead(this.progressKey);
    if (!stored) return emptyProgress();
    try {
      return normalizeProgress(JSON.parse(stored));
    } catch {
      return emptyProgress();
    }
  }

  loadProgress() {
    this.memoryProgress = this.readProgress();
    return this.cloneProgress();
  }

  saveProgress(progress) {
    this.memoryProgress = normalizeProgress(progress);
    safeWrite(this.progressKey, JSON.stringify(this.memoryProgress));
  }

  cloneProgress() {
    return normalizeProgress(JSON.parse(JSON.stringify(this.memoryProgress)));
  }

  countFound(progress = this.memoryProgress) {
    let count = 0;
    for (const egg of EGGS) if (progress.found[egg.id]) count += 1;
    return count;
  }

  loadWish() {
    const value = safeRead(this.wishKey);
    return value ? sanitizeMessage(value, LIMITS.msg) : '';
  }

  saveWish(text) {
    const safe = sanitizeMessage(text, LIMITS.msg);
    if (safe) safeWrite(this.wishKey, safe);
    else safeRemove(this.wishKey);
    return safe;
  }

  resetRecipient() {
    this.memoryProgress = emptyProgress();
    safeRemove(this.progressKey);
    safeRemove(this.wishKey);
    return this.cloneProgress();
  }

  getSensitivity() {
    const parsed = Number(safeRead(SENSITIVITY_KEY));
    return parsed === 1 || parsed === 2 || parsed === 3 ? parsed : 2;
  }

  setSensitivity(level) {
    const value = level === 1 || level === 2 || level === 3 ? level : 2;
    safeWrite(SENSITIVITY_KEY, String(value));
    return value;
  }
}

export { emptyProgress };
