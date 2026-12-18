/**
 * Shared copy, limits and link personalisation helpers.
 * This module is deliberately DOM-free so it can be unit tested in Node.
 */

export const LIMITS = Object.freeze({
  to: 20,
  from: 20,
  msg: 200,
});

export const DEFAULTS = Object.freeze({
  to: '最特别的你',
  from: '一个想给你惊喜的人',
  msg: '圣诞快乐。愿这个冬天，所有温柔都朝你而来。',
});

/** Ten discoverable secrets. The hint is a riddle, never a spoiler. */
export const EGGS = Object.freeze([
  { id: 'wish', title: '许愿星', hint: '最高处的那颗星，接得住愿望。' },
  { id: 'balls', title: '七颗许愿球', hint: '有七颗许愿球比别的更亮，各藏着一句话；它们不一定都在正面。' },
  { id: 'gifts', title: '三只礼物盒', hint: '树下的三只盒子，有一只藏在背面；都等着被拆开。' },
  { id: 'snow', title: '一场雪', hint: '握紧拳头，停一小会儿；或者点一点那颗会下雪的球。' },
  { id: 'hearts', title: '心形烟花', hint: '有些三个字，用手指也能说：拇指、食指和小指伸开。' },
  { id: 'lights', title: '换一种光', hint: '比一个“耶”，灯会换一种心情。' },
  { id: 'circle', title: '看遍每一面', hint: '别只站在正面，把树慢慢转一整圈。' },
  { id: 'aurora', title: '极光', hint: '左上角的「Merry Christmas」里藏着一点光，连点它五下试试。' },
  { id: 'bell', title: '树后的铃铛', hint: '绕到树后，低处有一枚会唱歌的铃铛。' },
  { id: 'letter', title: '只写给你的信', hint: '七颗许愿球都亮了之后，树下会出现一封信。' },
]);

export const BALL_LINES = Object.freeze([
  '你来了，这棵树才算真的亮起来。',
  '不用一直很勇敢，偶尔被照顾也很好。',
  '愿你想见的人，都刚好有空。',
  '愿你的冬天，有热饮，有好事，有回应。',
  '慢一点也没关系，你的节奏就是对的。',
  '愿那些没说出口的愿望，都有人听懂。',
  '还有一句，等你走到树下。',
]);

export const GIFT_LINES = Object.freeze([
  '一颗不会化的糖，甜到明年。',
  '一张随时可用的“今天先不勉强自己”券。',
  '一份只属于你的圣诞署名——',
]);

export const WHISPERS = Object.freeze({
  snow: '整个十二月，都在为你下雪。',
  hearts: '有些话不用说出来，光是想一想，就会发光。',
  lights: '换一种光，换一种心情。',
  circle: '你把它的每一面都看过了。它也想把每一面都给你。',
  aurora: '北极光路过今晚，顺便替你许了个愿。',
  bell: '叮——是冬天在偷偷唱歌。',
  envelope: '树下出现了一封只写给你的信。',
  finale: '十个小秘密，都被你找到了。其实最大的秘密是：有人很认真地为你准备了这一切。',
});

export const WISH_REPLIES = Object.freeze({
  short: '愿望已经交给今晚的星星了。',
  copied: '愿望已复制。要不要发出去，由你决定。',
});

const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

function clean(value, { multiline = false } = {}) {
  if (typeof value !== 'string') return '';
  let text = value.normalize('NFC');
  if (!multiline) text = text.replace(/\s+/g, ' ');
  text = text.replace(/\r\n?/g, '\n').replace(CONTROL_CHARS, '');
  if (multiline) text = text.replace(/\n{3,}/g, '\n\n');
  return text.trim();
}

/** Trim by code points so emoji are never cut in half. */
function limitText(value, max) {
  const chars = Array.from(value);
  if (chars.length <= max) return value;
  return chars.slice(0, Math.max(0, max - 1)).join('') + '…';
}

export function sanitizeName(value, max = LIMITS.to) {
  const text = clean(value).replace(/\s+/g, ' ');
  return limitText(text, max);
}

export function sanitizeMessage(value, max = LIMITS.msg) {
  const text = clean(value, { multiline: true });
  return limitText(text, max);
}

/**
 * Parse and sanitise gift personalisation from a URL query string.
 * Unknown / malformed values fall back to the warm defaults.
 */
export function parseGiftParams(search) {
  let params;
  try {
    params = new URLSearchParams(typeof search === 'string' ? search : '');
  } catch {
    params = new URLSearchParams();
  }
  const rawTo = params.get('to') || '';
  const rawFrom = params.get('from') || '';
  const rawMsg = params.get('msg') || '';
  const to = sanitizeName(rawTo, LIMITS.to) || DEFAULTS.to;
  const from = sanitizeName(rawFrom, LIMITS.from) || DEFAULTS.from;
  const msg = sanitizeMessage(rawMsg, LIMITS.msg) || DEFAULTS.msg;
  return {
    to,
    from,
    msg,
    isPersonalized: Boolean(rawTo.trim() || rawFrom.trim() || rawMsg.trim()),
  };
}

/**
 * Build a shareable gift URL. Always preserves the current directory so the
 * site can live at a GitHub Pages sub-path.
 */
export function makeGiftUrl(baseUrl, { to, from, msg } = {}) {
  const url = new URL(baseUrl);
  const safeTo = sanitizeName(to || '', LIMITS.to);
  const safeFrom = sanitizeName(from || '', LIMITS.from);
  const safeMsg = sanitizeMessage(msg || '', LIMITS.msg);

  const entries = [
    ['to', safeTo],
    ['from', safeFrom],
    ['msg', safeMsg],
  ];
  for (const [key, value] of entries) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  return url.toString();
}

/** Stable, non-reversible key used to scope progress to one recipient. */
export function recipientKey(to) {
  const name = (sanitizeName(to || '', LIMITS.to) || DEFAULTS.to).toLowerCase();
  let hash = 2166136261;
  for (const char of name) {
    hash ^= char.codePointAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return 'r' + (hash >>> 0).toString(36);
}

export function buildGiftLetter({ to, from, msg }) {
  const body = msg || DEFAULTS.msg;
  const paragraphs = body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  return {
    to: to || DEFAULTS.to,
    from: from || DEFAULTS.from,
    paragraphs: paragraphs.length ? paragraphs : [DEFAULTS.msg],
  };
}

export function giftLineForSender(from) {
  return `这份礼物，来自${from || DEFAULTS.from}。`;
}
