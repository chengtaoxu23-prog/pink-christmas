/**
 * ParticleFX — screen-space 2D canvas particle overlay for the pink Christmas site.
 *
 * A small, dependency-free effects layer meant to sit fixed above the WebGL
 * scene and beneath the page UI. Everything is painted procedurally with
 * Canvas 2D (no images, no emoji, no libraries) into a transparent canvas
 * whose backing store is scaled to the device pixel ratio while every
 * coordinate is expressed in CSS pixels.
 *
 * Integration sketch:
 *
 *   const fx = new ParticleFX(canvas);
 *   fx.resize(window.innerWidth, window.innerHeight, renderer.getPixelRatio());
 *   // on window resize: fx.resize(innerWidth, innerHeight, dpr)
 *   // every frame:      fx.update(dt); fx.render();   // dt in seconds
 *   // on events:        fx.firework({ x, y });
 *   //                   fx.hearts({ x, y, count: 18 });
 *   //                   fx.confetti({ x, y, count: 36 });
 *   //                   fx.sparkles({ x, y, color: 'gold' });
 *   //                   fx.shootingStar({ fromX, fromY, toX, toY });
 *   //                   fx.stardust({ x, y });          // e.g. around an ornament
 *   //                   fx.firework({ x, y, heart: true }); // heart-shaped burst
 *   // on prefers-reduced-motion change: fx.setReducedMotion(matches)
 *
 * Behaviour notes:
 * - Coordinates are CSS pixels relative to the viewport (origin top-left).
 * - `update(dt)` expects seconds. As a safety net, deltas > 0.5 are treated as
 *   milliseconds (divided by 1000) and every step is clamped to 0.1 s, so tab
 *   switches never teleport particles. `dt <= 0` is ignored.
 * - Particles are capped at 700. When the cap is reached, the oldest slot is
 *   recycled so new bursts still show up; arrays never grow without bound.
 * - Reduced motion lowers emission counts to ~35 %, softens velocities and
 *   shrinks/dims the firework flash so nothing strobes or startles.
 * - `resize()` keeps active particles and simply rebuilds the backing store and
 *   transform. Once the last particle fades, `render()` wipes the canvas once
 *   and then skips all work while idle.
 * - The canvas is transparent and only particles are painted. The constructor
 *   sets the fixed-overlay basics (position/pointer-events) on the element;
 *   z-index and stacking are left to CSS so the overlay can sit under the UI.
 * - The constructor auto-detects `prefers-reduced-motion`; an explicit
 *   `setReducedMotion()` call always wins afterwards.
 */

const TAU = Math.PI * 2;

/** The only colours the overlay paints with. */
export const PALETTE = Object.freeze({
  rose: '#ff8db9',
  blush: '#ffc2d7',
  pale: '#ffe4ee',
  gold: '#f3c98d',
  ivory: '#fff3e8',
});

/** Hard ceiling on live particles (bounded memory and per-frame cost). */
export const PARTICLE_CAP = 700;

/** Longest simulation step accepted per `update()` call (seconds). */
const MAX_STEP = 0.1;

const HEART = 1;
const STAR = 2;
const SPARK = 3;
const PETAL = 4;
const RIBBON = 5;
const FLASH = 6;
const STREAK = 7;

/* -------------------------------------------------------------------------- */
/* Palette-weighted colour pools                                               */
/* -------------------------------------------------------------------------- */

const HEART_COLORS = Object.freeze([
  PALETTE.rose,
  PALETTE.blush,
  PALETTE.pale,
  PALETTE.rose,
  PALETTE.blush,
]);

const SPARKLE_COLORS = Object.freeze([
  PALETTE.gold,
  PALETTE.gold,
  PALETTE.ivory,
  PALETTE.blush,
  PALETTE.rose,
  PALETTE.gold,
  PALETTE.ivory,
  PALETTE.rose,
]);

const PETAL_COLORS = Object.freeze([
  PALETTE.rose,
  PALETTE.blush,
  PALETTE.pale,
  PALETTE.blush,
  PALETTE.gold,
  PALETTE.rose,
  PALETTE.ivory,
  PALETTE.pale,
]);

const RIBBON_COLORS = Object.freeze([
  PALETTE.gold,
  PALETTE.ivory,
  PALETTE.rose,
  PALETTE.blush,
  PALETTE.gold,
  PALETTE.pale,
  PALETTE.rose,
  PALETTE.ivory,
]);

const TRAIL_COLORS = Object.freeze([
  PALETTE.ivory,
  PALETTE.gold,
  PALETTE.ivory,
  PALETTE.blush,
  PALETTE.gold,
  PALETTE.pale,
]);

const DUST_COLORS = Object.freeze([
  PALETTE.gold,
  PALETTE.ivory,
  PALETTE.blush,
  PALETTE.pale,
  PALETTE.rose,
  PALETTE.gold,
  PALETTE.ivory,
]);

const GOLD_BURST_COLORS = Object.freeze([
  PALETTE.gold,
  PALETTE.gold,
  PALETTE.gold,
  PALETTE.ivory,
  PALETTE.gold,
  PALETTE.ivory,
  PALETTE.blush,
  PALETTE.pale,
  PALETTE.gold,
  PALETTE.rose,
]);

const ROSE_BURST_COLORS = Object.freeze([
  PALETTE.rose,
  PALETTE.rose,
  PALETTE.blush,
  PALETTE.pale,
  PALETTE.rose,
  PALETTE.blush,
  PALETTE.ivory,
  PALETTE.gold,
  PALETTE.rose,
]);

const HEART_BURST_COLORS = Object.freeze([
  PALETTE.rose,
  PALETTE.rose,
  PALETTE.blush,
  PALETTE.pale,
  PALETTE.ivory,
  PALETTE.rose,
  PALETTE.blush,
  PALETTE.gold,
  PALETTE.gold,
]);

/** Friendly aliases for the `color` option of `sparkles()`. */
const COLOR_ALIASES = Object.freeze({
  gold: PALETTE.gold,
  champagne: PALETTE.gold,
  pink: PALETTE.rose,
  rose: PALETTE.rose,
  blush: PALETTE.blush,
  pale: PALETTE.pale,
  ivory: PALETTE.ivory,
  cream: PALETTE.ivory,
  white: PALETTE.ivory,
});

/* -------------------------------------------------------------------------- */
/* Small math / env helpers (allocation-free)                                  */
/* -------------------------------------------------------------------------- */

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function pick(list) {
  return list[(Math.random() * list.length) | 0];
}

function smoothstep(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t * t * (3 - 2 * t);
}

/** Slide 0..1 through a linear fade-in / fade-out envelope. */
function fadeAlpha(age, life, fadeIn, fadeOut) {
  if (age <= 0 || age >= life) return 0;
  let a = 1;
  if (fadeIn > 0 && age < fadeIn) {
    a = smoothstep(age / fadeIn);
  }
  if (fadeOut > 0) {
    const remaining = life - age;
    if (remaining < fadeOut) a *= smoothstep(remaining / fadeOut);
  }
  return a;
}

function num(value, fallback) {
  if (value === undefined || value === null) return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

/** Normalise a count argument: `undefined`/garbage -> fallback, `<= 0` -> 0. */
function countOf(value, fallback, max) {
  if (value === undefined || value === null || value === '') return fallback;
  const n = Math.floor(Number(value));
  if (!Number.isFinite(n)) return fallback;
  if (n <= 0) return 0;
  return Math.min(max, n);
}

function resolveColor(value, fallback) {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (!trimmed) return fallback;
  return COLOR_ALIASES[trimmed.toLowerCase()] || trimmed;
}

function viewportWidth() {
  return typeof window !== 'undefined' && Number.isFinite(window.innerWidth) ? window.innerWidth : 0;
}

function viewportHeight() {
  return typeof window !== 'undefined' && Number.isFinite(window.innerHeight) ? window.innerHeight : 0;
}

function currentDpr() {
  if (typeof window !== 'undefined' && Number.isFinite(window.devicePixelRatio) && window.devicePixelRatio > 0) {
    return window.devicePixelRatio;
  }
  return 1;
}

function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

/* -------------------------------------------------------------------------- */
/* Procedural shape paths (unit-sized, drawn around the origin)               */
/* -------------------------------------------------------------------------- */

function traceHeart(ctx) {
  ctx.beginPath();
  ctx.moveTo(0, 0.62);
  ctx.bezierCurveTo(-1.05, -0.05, -0.74, -1.12, 0, -0.5);
  ctx.bezierCurveTo(0.74, -1.12, 1.05, -0.05, 0, 0.62);
  ctx.closePath();
}

function traceStar4(ctx) {
  // Four-point sparkle with concave, quadratic sides.
  ctx.beginPath();
  ctx.moveTo(0, -1);
  ctx.quadraticCurveTo(0.16, -0.16, 1, 0);
  ctx.quadraticCurveTo(0.16, 0.16, 0, 1);
  ctx.quadraticCurveTo(-0.16, 0.16, -1, 0);
  ctx.quadraticCurveTo(-0.16, -0.16, 0, -1);
  ctx.closePath();
}

function tracePetal(ctx) {
  ctx.beginPath();
  ctx.moveTo(0, -1);
  ctx.bezierCurveTo(0.76, -0.62, 0.88, 0.34, 0, 0.94);
  ctx.bezierCurveTo(-0.88, 0.34, -0.76, -0.62, 0, -1);
  ctx.closePath();
}

function traceRibbon(ctx) {
  // Gentle S-curved ribbon, unit half-width 1 and half-height ~0.5.
  ctx.beginPath();
  ctx.moveTo(-1, -0.42);
  ctx.quadraticCurveTo(0, -0.62, 1, -0.42);
  ctx.lineTo(1, 0.42);
  ctx.quadraticCurveTo(0, 0.62, -1, 0.42);
  ctx.closePath();
}

/**
 * Lazily build (and cache) a unit-radius radial glow for a colour. The
 * gradient lives in the 0..1 local coordinate space and is scaled by the
 * current transform when painted, so one cached gradient per colour gives
 * smooth glows for every particle without per-frame allocations or shadowBlur.
 * Interpolating towards transparent black is safe because glows are only
 * painted with the additive `lighter` composite operation.
 */
function getGlow(ctx, cache, color) {
  let g = cache.get(color);
  if (!g) {
    if (cache.size >= 32) cache.clear(); // keep the cache bounded for custom colours
    g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, color);
    g.addColorStop(0.3, color);
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    cache.set(color, g);
  }
  return g;
}

/** Paint a soft additive glow disc centred on (x, y). */
function paintGlow(ctx, cache, x, y, radius, color, alpha) {
  if (radius <= 0.05 || alpha <= 0.004) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(radius, radius);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = getGlow(ctx, cache, color);
  ctx.beginPath();
  ctx.arc(0, 0, 1, 0, TAU);
  ctx.fill();
  ctx.restore();
}

/* -------------------------------------------------------------------------- */
/* Particle record                                                             */
/* -------------------------------------------------------------------------- */

function createParticle() {
  return {
    alive: false,
    type: SPARK,
    variant: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    gravity: 0,
    drag: 0,
    rot: 0,
    vr: 0,
    flip: 0,
    flipRate: 0,
    wobbleAmp: 0,
    wobbleFreq: 0,
    wobblePhase: 0,
    size: 1,
    age: 0,
    life: 1,
    fadeIn: 0.12,
    fadeOut: 0.5,
    delay: 0,
    color: PALETTE.ivory,
    alpha: 1,
    additive: true,
    twinkleFreq: 0,
    twinklePhase: 0,
    streak: 0,
    // Shooting-star arc (quadratic Bézier) and tail timing.
    x0: 0,
    y0: 0,
    cx: 0,
    cy: 0,
    x1: 0,
    y1: 0,
    duration: 1,
    tail: 0.2,
  };
}

function resetParticle(p) {
  p.alive = true;
  p.type = SPARK;
  p.variant = 0;
  p.x = 0;
  p.y = 0;
  p.vx = 0;
  p.vy = 0;
  p.gravity = 0;
  p.drag = 0;
  p.rot = 0;
  p.vr = 0;
  p.flip = 0;
  p.flipRate = 0;
  p.wobbleAmp = 0;
  p.wobbleFreq = 0;
  p.wobblePhase = 0;
  p.size = 1;
  p.age = 0;
  p.life = 1;
  p.fadeIn = 0.12;
  p.fadeOut = 0.5;
  p.delay = 0;
  p.color = PALETTE.ivory;
  p.alpha = 1;
  p.additive = true;
  p.twinkleFreq = 0;
  p.twinklePhase = 0;
  p.streak = 0;
  p.x0 = 0;
  p.y0 = 0;
  p.cx = 0;
  p.cy = 0;
  p.x1 = 0;
  p.y1 = 0;
  p.duration = 1;
  p.tail = 0.2;
  return p;
}

/* -------------------------------------------------------------------------- */
/* Painters — all coordinates inside these helpers are CSS pixels              */
/* -------------------------------------------------------------------------- */

/**
 * Paint a four-point glint: a soft additive glow, the star body and a hot
 * ivory core. Used for sparkles, firework stars, stardust and the star head.
 */
function paintGlint(ctx, glow, x, y, radius, rot, color, alpha) {
  if (radius <= 0.05 || alpha <= 0.004) return;
  paintGlow(ctx, glow, x, y, radius * 2.55, color, alpha * 0.19);
  paintGlow(ctx, glow, x, y, radius * 1.38, color, alpha * 0.1);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(radius, radius);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  traceStar4(ctx);
  ctx.fill();
  ctx.globalAlpha = alpha * 0.9;
  ctx.fillStyle = PALETTE.ivory;
  ctx.beginPath();
  ctx.arc(0, 0, 0.24, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function paintHeart(ctx, p, a, t) {
  const pop = smoothstep(Math.min(1, p.age / 0.26));
  const scale = p.size * (0.5 + 0.5 * pop) * (0.92 + 0.14 * t);
  const tilt = p.rot + Math.sin(p.age * p.wobbleFreq * 0.72 + p.wobblePhase) * 0.17;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(tilt);
  ctx.scale(scale, scale);
  ctx.globalAlpha = a * 0.97;
  ctx.fillStyle = p.color;
  traceHeart(ctx);
  ctx.fill();
  // Soft gloss on the upper-left lobe.
  ctx.globalAlpha = a * 0.55;
  ctx.fillStyle = PALETTE.ivory;
  ctx.beginPath();
  ctx.ellipse(-0.4, -0.44, 0.2, 0.1, -0.62, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function paintConfetti(ctx, p, a, t) {
  const pop = smoothstep(Math.min(1, p.age / 0.18));
  const flip = Math.abs(Math.cos(p.flip));
  const sx = 0.24 + 0.76 * flip;
  const scale = p.size * (0.55 + 0.45 * pop) * (1 - 0.1 * t * t);
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.scale(scale * sx, scale);
  ctx.globalAlpha = a;
  ctx.fillStyle = p.color;
  if (p.type === RIBBON) {
    traceRibbon(ctx);
    ctx.fill();
    // Champagne sheen along the ribbon.
    ctx.globalAlpha = a * 0.42;
    ctx.strokeStyle = PALETTE.ivory;
    ctx.lineWidth = 0.16;
    ctx.beginPath();
    ctx.moveTo(-0.86, -0.07);
    ctx.quadraticCurveTo(0, 0.1, 0.86, -0.07);
    ctx.stroke();
  } else {
    tracePetal(ctx);
    ctx.fill();
    // Soft highlight so the petal reads as translucent silk.
    ctx.globalAlpha = a * 0.34;
    ctx.fillStyle = PALETTE.ivory;
    ctx.beginPath();
    ctx.ellipse(-0.2, -0.34, 0.22, 0.1, -0.72, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

function paintStar(ctx, glow, p, a, t) {
  let tw = 1;
  const twinkles = p.twinkleFreq > 0;
  if (twinkles) tw = 0.5 + 0.5 * Math.sin(p.age * p.twinkleFreq + p.twinklePhase);
  const alpha = a * (twinkles ? 0.4 + 0.6 * tw : 1) * (0.74 + 0.26 * (1 - t));
  const radius = p.size * (twinkles ? 0.58 + 0.52 * tw : 0.86 + 0.14 * (1 - t));
  paintGlint(ctx, glow, p.x, p.y, radius, p.rot, p.color, alpha);
}

function paintSpark(ctx, glow, p, a, t) {
  const twinkles = p.twinkleFreq > 0;
  const tw = twinkles ? 0.5 + 0.5 * Math.sin(p.age * p.twinkleFreq + p.twinklePhase) : 1;
  const alpha = a * (twinkles ? 0.36 + 0.64 * tw : 1);
  const r = p.size * (twinkles ? 0.6 + 0.52 * tw : 0.72 + 0.28 * (1 - t));
  if (r < 0.15 || alpha <= 0.004) return;

  paintGlow(ctx, glow, p.x, p.y, r * 3.5, p.color, alpha * 0.29);
  paintGlow(ctx, glow, p.x, p.y, r * 1.75, p.color, alpha * 0.14);

  if (p.streak > 0) {
    // Motion trail along the current (already drag-damped) velocity.
    const tailX = p.x - p.vx * p.streak;
    const tailY = p.y - p.vy * p.streak;
    ctx.strokeStyle = p.color;
    ctx.globalAlpha = alpha * 0.72;
    ctx.lineWidth = Math.max(0.7, r * 1.05);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(tailX, tailY);
    ctx.stroke();
    ctx.strokeStyle = PALETTE.ivory;
    ctx.globalAlpha = alpha * 0.5;
    ctx.lineWidth = Math.max(0.45, r * 0.42);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(tailX, tailY);
    ctx.stroke();
  }

  ctx.globalAlpha = alpha;
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.arc(p.x, p.y, r, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = alpha * 0.9;
  ctx.fillStyle = PALETTE.ivory;
  ctx.beginPath();
  ctx.arc(p.x, p.y, r * 0.46, 0, TAU);
  ctx.fill();
}

function paintFlash(ctx, glow, p) {
  const t = Math.min(1, p.age / p.life);
  if (t < 0) return;
  const attack = Math.min(1, p.age / 0.055);
  const decay = Math.pow(1 - t, 2.2);
  const env = attack * decay * (p.alpha > 0 ? p.alpha : 1);
  if (env <= 0.004) return;

  const grow = 1 - Math.pow(1 - Math.min(1, t * 1.35), 3);
  const radius = p.size * (0.3 + 0.7 * grow);
  const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
  if (p.variant === 0) {
    // Champagne flash: ivory heart, gold body, blush rim.
    g.addColorStop(0, 'rgba(255, 243, 232, 0.68)');
    g.addColorStop(0.18, 'rgba(255, 238, 224, 0.36)');
    g.addColorStop(0.42, 'rgba(243, 201, 141, 0.2)');
    g.addColorStop(0.68, 'rgba(255, 194, 215, 0.08)');
    g.addColorStop(0.86, 'rgba(255, 141, 185, 0.03)');
    g.addColorStop(1, 'rgba(255, 141, 185, 0)');
  } else {
    // Rose flash: ivory heart, blush body, rose rim.
    g.addColorStop(0, 'rgba(255, 243, 232, 0.7)');
    g.addColorStop(0.18, 'rgba(255, 230, 240, 0.36)');
    g.addColorStop(0.42, 'rgba(255, 141, 185, 0.19)');
    g.addColorStop(0.68, 'rgba(255, 194, 215, 0.08)');
    g.addColorStop(0.86, 'rgba(255, 141, 185, 0.03)');
    g.addColorStop(1, 'rgba(255, 141, 185, 0)');
  }
  ctx.globalAlpha = env;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(p.x, p.y, radius, 0, TAU);
  ctx.fill();

  // A four-point glint marks the centre of the burst.
  const glint = p.size * 0.19 * (0.6 + 0.4 * env);
  paintGlint(ctx, glow, p.x, p.y, glint, p.age * 1.6, PALETTE.ivory, env * 0.9);
}

function paintStreak(ctx, glow, p) {
  const dur = p.duration > 0 ? p.duration : 1;
  const tail = p.tail > 0 ? p.tail : 0.2;
  const age = p.age;
  if (age < 0) return;

  const fadeIn = p.fadeIn > 0 ? Math.min(1, age / p.fadeIn) : 1;
  let endFade = 1;
  if (age > dur) endFade = 1 - smoothstep(Math.min(1, (age - dur) / tail));
  const base = fadeIn * endFade;
  if (base <= 0.004) return;

  const headT = Math.min(1, age / dur);
  const tailT = Math.max(0, (age - tail) / dur);
  if (headT - tailT < 0.002) return;

  const x0 = p.x0;
  const y0 = p.y0;
  const cx = p.cx;
  const cy = p.cy;
  const x1 = p.x1;
  const y1 = p.y1;
  const sf = p.size > 0 ? p.size : 1;

  // --- Comet tail: a tapered chain of bezier segments, fading toward the tail.
  const segs = 8;
  let prevX = 0;
  let prevY = 0;
  for (let j = 1; j <= segs; j++) {
    const f = j / segs;
    const tt = tailT + (headT - tailT) * f;
    const u = 1 - tt;
    const px = u * u * x0 + 2 * u * tt * cx + tt * tt * x1;
    const py = u * u * y0 + 2 * u * tt * cy + tt * tt * y1;
    if (j === 1) {
      const ut = 1 - tailT;
      prevX = ut * ut * x0 + 2 * ut * tailT * cx + tailT * tailT * x1;
      prevY = ut * ut * y0 + 2 * ut * tailT * cy + tailT * tailT * y1;
    }
    const weight = Math.pow(f, 1.7);
    // Soft champagne glow under the core.
    ctx.strokeStyle = PALETTE.gold;
    ctx.globalAlpha = base * weight * 0.3;
    ctx.lineWidth = (1 + 4.4 * f) * sf;
    ctx.beginPath();
    ctx.moveTo(prevX, prevY);
    ctx.lineTo(px, py);
    ctx.stroke();
    // Bright core: blush at the tail, warming to ivory at the head.
    ctx.strokeStyle = f < 0.42 ? PALETTE.blush : f < 0.74 ? PALETTE.pale : PALETTE.ivory;
    ctx.globalAlpha = base * weight;
    ctx.lineWidth = (0.7 + 1.8 * f) * sf;
    ctx.beginPath();
    ctx.moveTo(prevX, prevY);
    ctx.lineTo(px, py);
    ctx.stroke();
    prevX = px;
    prevY = py;
  }

  // --- Head: soft golden halo plus an ivory four-point star.
  const uh = 1 - headT;
  const hx = uh * uh * x0 + 2 * uh * headT * cx + headT * headT * x1;
  const hy = uh * uh * y0 + 2 * uh * headT * cy + headT * headT * y1;
  const pulse = 0.88 + 0.12 * Math.sin(age * 22);
  paintGlow(ctx, glow, hx, hy, 23 * sf * pulse, PALETTE.gold, base * 0.28);
  paintGlint(ctx, glow, hx, hy, 8.8 * sf * pulse, age * 1.4, PALETTE.ivory, base);
}

/* -------------------------------------------------------------------------- */
/* ParticleFX                                                                  */
/* -------------------------------------------------------------------------- */

export class ParticleFX {
  /**
   * @param {HTMLCanvasElement} canvas Canvas to paint into. Its 2D context is
   *   created lazily by this constructor; the canvas is treated as a fixed,
   *   transparent overlay (position fixed, pointer-events none).
   * @param {{ reducedMotion?: boolean }} [options] Override the initial
   *   `prefers-reduced-motion` detection if desired.
   */
  constructor(canvas, options = {}) {
    if (!canvas || typeof canvas.getContext !== 'function') {
      throw new TypeError('ParticleFX needs a canvas element.');
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('ParticleFX could not acquire a 2D canvas context.');
    }

    /** @type {HTMLCanvasElement} */
    this.canvas = canvas;
    /** @type {CanvasRenderingContext2D} */
    this.ctx = ctx;
    /** Live particles. Treat as read-only; use `activeCount` for inspection. */
    this.particles = [];
    /** @type {boolean} */
    this.reducedMotion = options.reducedMotion !== undefined
      ? Boolean(options.reducedMotion)
      : prefersReducedMotion();
    /** Viewport size in CSS pixels. */
    this.width = 0;
    this.height = 0;
    /** Requested device pixel ratio (the transform uses the exact backing ratio). */
    this.dpr = 1;

    this._pool = [];
    this._cursor = 0;
    this._dirty = false;
    this._tone = 0;
    this._bw = 0;
    this._bh = 0;
    this._sx = 1;
    this._sy = 1;
    this._glowCache = new Map();

    // Own the overlay basics so a bare <canvas> behaves; leave stacking (z-index)
    // and any existing inline positioning to CSS / the integrator.
    if (canvas.style) {
      if (!canvas.style.position) canvas.style.position = 'fixed';
      if (!canvas.style.top) canvas.style.top = '0';
      if (!canvas.style.left) canvas.style.left = '0';
      if (!canvas.style.display) canvas.style.display = 'block';
      canvas.style.pointerEvents = 'none';
    }
    if (
      typeof canvas.setAttribute === 'function' &&
      !(typeof canvas.hasAttribute === 'function' && canvas.hasAttribute('aria-hidden'))
    ) {
      canvas.setAttribute('aria-hidden', 'true');
    }

    const w = viewportWidth() || canvas.clientWidth || 1;
    const h = viewportHeight() || canvas.clientHeight || 1;
    this.resize(w, h, currentDpr());
  }

  /** Number of particles currently alive (read-only convenience for tests/UI). */
  get activeCount() {
    return this.particles.length;
  }

  /**
   * Resize the overlay to a viewport in CSS pixels.
   *
   * Active particles are preserved: nothing is cleared from the simulation,
   * only the backing store / transform is rebuilt, so drawing continues on the
   * next `render()`. Call this from a window resize handler (or a ResizeObserver).
   *
   * @param {number} [width] Viewport width in CSS pixels.
   * @param {number} [height] Viewport height in CSS pixels.
   * @param {number} [dpr] Device pixel ratio; defaults to `window.devicePixelRatio || 1` (clamped to 0.5–4).
   */
  resize(width, height, dpr = currentDpr()) {
    const wRaw = Number(width);
    const hRaw = Number(height);
    const w = Math.max(1, Math.round(Number.isFinite(wRaw) && wRaw > 0 ? wRaw : viewportWidth() || this.width || 1));
    const h = Math.max(1, Math.round(Number.isFinite(hRaw) && hRaw > 0 ? hRaw : viewportHeight() || this.height || 1));
    const dRaw = Number(dpr);
    const d = Math.max(0.5, Math.min(4, Number.isFinite(dRaw) && dRaw > 0 ? dRaw : currentDpr()));

    const canvas = this.canvas;
    const bw = Math.max(1, Math.round(w * d));
    const bh = Math.max(1, Math.round(h * d));
    const sizeChanged =
      this._bw !== bw || this._bh !== bh || canvas.width !== bw || canvas.height !== bh;

    this.width = w;
    this.height = h;
    this.dpr = d;
    this._bw = bw;
    this._bh = bh;
    this._sx = bw / w;
    this._sy = bh / h;

    if (canvas.style) {
      const cssW = `${w}px`;
      const cssH = `${h}px`;
      if (canvas.style.width !== cssW) canvas.style.width = cssW;
      if (canvas.style.height !== cssH) canvas.style.height = cssH;
    }
    if (sizeChanged) {
      // Assigning width/height re-creates the backing store and wipes it.
      canvas.width = bw;
      canvas.height = bh;
      this._dirty = false;
    }

    // Setting canvas.width/height resets context state, and even on a no-op
    // resize the transform is re-applied defensively.
    const ctx = this.ctx;
    ctx.setTransform(this._sx, 0, 0, this._sy, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  /**
   * Toggle reduced-motion behaviour for future emissions. Existing particles
   * play out naturally; counts drop to ~35 %, velocities soften and the
   * firework flash becomes small and dim (no large flashes).
   * @param {boolean} enabled
   */
  setReducedMotion(enabled) {
    this.reducedMotion = Boolean(enabled);
  }

  /**
   * Remove every active particle, recycle its slot and wipe the canvas.
   * Safe to call at any time (e.g. on scene change).
   */
  clear() {
    const arr = this.particles;
    const pool = this._pool;
    for (let i = 0; i < arr.length; i++) {
      const p = arr[i];
      p.alive = false;
      if (pool.length < PARTICLE_CAP) pool.push(p);
    }
    arr.length = 0;
    this._cursor = 0;
    this._wipe();
    this._dirty = false;
  }

  /**
   * Advance the simulation.
   * @param {number} dt Elapsed time in seconds (deltas > 0.5 are treated as
   *   milliseconds as a safety net; all steps are clamped to 0.1 s).
   */
  update(dt) {
    const raw = Number(dt);
    if (!Number.isFinite(raw) || raw <= 0) return;
    let step = raw > 0.5 ? raw / 1000 : raw;
    if (step > MAX_STEP) step = MAX_STEP;

    const arr = this.particles;
    if (arr.length === 0) return;

    for (let i = 0; i < arr.length; i++) {
      const p = arr[i];
      p.age += step;
      if (p.age < 0) continue; // waiting out its stagger delay
      if (p.type === STREAK) {
        // Shooting-star motion is a pure function of age; no physics state.
        if (p.age >= p.life) p.alive = false;
        continue;
      }
      if (p.age >= p.life) {
        p.alive = false;
        continue;
      }

      if (p.drag > 0) {
        const damp = Math.exp(-p.drag * step);
        p.vx *= damp;
        p.vy *= damp;
      }
      if (p.gravity !== 0) p.vy += p.gravity * step;

      let vx = p.vx;
      if (p.wobbleAmp !== 0) {
        // Horizontal sway layered on top of the velocity (hearts + confetti).
        vx += Math.sin(p.age * p.wobbleFreq + p.wobblePhase) * p.wobbleAmp;
      }
      p.x += vx * step;
      p.y += p.vy * step;
      if (p.vr !== 0) p.rot += p.vr * step;
      if (p.flipRate !== 0) p.flip += p.flipRate * step;
    }

    // Compact dead particles in place and return their objects to the pool.
    let write = 0;
    for (let i = 0; i < arr.length; i++) {
      const p = arr[i];
      if (p.alive) {
        if (write !== i) arr[write] = p;
        write++;
      } else if (this._pool.length < PARTICLE_CAP) {
        this._pool.push(p);
      }
    }
    arr.length = write;
  }

  /**
   * Paint the current particles onto the canvas.
   *
   * Does nothing at all while there are no particles and the overlay is already
   * blank. The canvas is wiped before each painted frame and once more after
   * the final particle has faded, so no trails accumulate on the overlay.
   */
  render() {
    const particles = this.particles;
    const ctx = this.ctx;

    if (particles.length === 0) {
      if (this._dirty) {
        this._wipe();
        this._dirty = false;
      }
      return;
    }

    this._wipe();
    const w = this.width;
    const h = this.height;
    const margin = 110;
    const glow = this._glowCache;
    let drew = false;

    // Pass 1 — soft, non-additive shapes so luminous glints can sit above them.
    ctx.globalCompositeOperation = 'source-over';
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (p.additive || p.age < 0) continue;
      if (p.x < -margin || p.x > w + margin || p.y < -margin || p.y > h + margin) continue;
      const a = fadeAlpha(p.age, p.life, p.fadeIn, p.fadeOut);
      if (a <= 0.004) continue;
      const t = p.age / p.life;
      if (p.type === HEART) paintHeart(ctx, p, a, t);
      else paintConfetti(ctx, p, a, t);
      drew = true;
    }

    // Pass 2 — additive glints, sparks, flashes and the streak.
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!p.additive || p.age < 0) continue;
      if (p.type === STREAK) {
        if (p.age < p.life) {
          paintStreak(ctx, glow, p);
          drew = true;
        }
        continue;
      }
      if (p.type === FLASH) {
        if (p.age < p.life) {
          paintFlash(ctx, glow, p);
          drew = true;
        }
        continue;
      }
      if (p.x < -margin || p.x > w + margin || p.y < -margin || p.y > h + margin) continue;
      const a = fadeAlpha(p.age, p.life, p.fadeIn, p.fadeOut);
      if (a <= 0.004) continue;
      const t = p.age / p.life;
      if (p.type === STAR) paintStar(ctx, glow, p, a, t);
      else paintSpark(ctx, glow, p, a, t);
      drew = true;
    }

    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    this._dirty = drew;
  }

  /* ---------------------------------------------------------------------- */
  /* Emitters — all coordinates are CSS pixels relative to the viewport.     */
  /* ---------------------------------------------------------------------- */

  /**
   * Emit hearts that rise and drift from a point (e.g. an ILY gesture, a
   * heart ornament or a tap on the letter).
   *
   * @param {object} [options]
   * @param {number} [options.x] Origin X in CSS px (default: horizontal centre).
   * @param {number} [options.y] Origin Y in CSS px (default: lower centre).
   * @param {number} [options.count=14] Base particle count (1–60; scaled to ~35 % under reduced motion).
   * @param {number} [options.spread=86] Approximate horizontal radius of the spawn cloud in CSS px.
   * @returns {number} Number of particles emitted.
   */
  hearts({ x, y, count, spread } = {}) {
    const n = countOf(count, 14, 60);
    if (n <= 0) return 0;
    const emitted = this._scaledCount(n);
    const cx = num(x, this.width * 0.5);
    const cy = num(y, this.height * 0.56);
    const radius = Math.max(0, num(spread, 86));
    const motion = this.reducedMotion ? 0.82 : 1;

    for (let i = 0; i < emitted; i++) {
      const p = this._fresh();
      p.type = HEART;
      p.additive = false;

      const ang = Math.random() * TAU;
      const rad = Math.sqrt(Math.random());
      p.x = cx + Math.cos(ang) * rad * radius * 0.62;
      p.y = cy + Math.sin(ang) * rad * radius * 0.34 + 8;

      p.vx = rand(-22, 22) + (p.x - cx) * 0.16;
      p.vy = -rand(54, 122) * motion;
      p.gravity = -9; // gentle buoyancy keeps them climbing
      p.drag = 0.7;

      p.rot = rand(-0.26, 0.26);
      p.vr = rand(-0.25, 0.25);
      p.wobbleAmp = rand(10, 34) * motion;
      p.wobbleFreq = rand(1.1, 2.2);
      p.wobblePhase = Math.random() * TAU;

      p.size = rand(6.6, 13.2);
      p.life = rand(1.9, 3.0);
      p.fadeIn = 0.22;
      p.fadeOut = 0.86;
      p.delay = Math.random() * 0.12;
      p.age = -p.delay;
      p.color = pick(HEART_COLORS);
    }
    return emitted;
  }

  /**
   * Emit golden / pink glints that pop around a point and twinkle out.
   *
   * @param {object} [options]
   * @param {number} [options.x] Centre X in CSS px (default: viewport centre).
   * @param {number} [options.y] Centre Y in CSS px (default: viewport centre).
   * @param {number} [options.count=12] Base particle count (1–48; scaled under reduced motion).
   * @param {string} [options.color] Any CSS colour, or a palette alias:
   *   `'gold'`, `'champagne'`, `'pink'`, `'rose'`, `'blush'`, `'pale'`, `'ivory'`.
   *   Omit for a mixed gold/ivory/blush/rose shimmer.
   * @param {number} [options.spread=34] Spawn radius in CSS px (optional extra).
   * @returns {number} Number of particles emitted.
   */
  sparkles({ x, y, count, color, spread } = {}) {
    const n = countOf(count, 12, 48);
    if (n <= 0) return 0;
    const emitted = this._scaledCount(n);
    const cx = num(x, this.width * 0.5);
    const cy = num(y, this.height * 0.5);
    const radius = Math.max(0, num(spread, 34));
    const fixedColor = resolveColor(color, null);
    const motion = this.reducedMotion ? 0.82 : 1;

    for (let i = 0; i < emitted; i++) {
      const p = this._fresh();
      p.additive = true;

      const ang = Math.random() * TAU;
      // Start slightly away from the centre so a burst reads as a constellation
      // rather than one over-bright knot of overlapping additive glints.
      const rad = (0.18 + 0.82 * Math.sqrt(Math.random())) * radius;
      p.x = cx + Math.cos(ang) * rad;
      p.y = cy + Math.sin(ang) * rad * 0.82;

      const spd = rand(16, 80) * motion;
      p.vx = Math.cos(ang) * spd + rand(-8, 8);
      p.vy = Math.sin(ang) * spd - rand(4, 20) * motion;
      p.gravity = -8;
      p.drag = 2.4;
      p.rot = Math.random() * TAU;
      p.vr = rand(-0.9, 0.9);
      p.color = fixedColor || pick(SPARKLE_COLORS);
      p.life = rand(1.3, 2.3);
      p.fadeIn = 0.09;
      p.fadeOut = 0.6;
      p.delay = Math.random() * 0.24;
      p.age = -p.delay;

      if (i % 4 === 3) {
        // Every fourth glint is a tiny mote for texture.
        p.type = SPARK;
        p.size = rand(1.1, 2.4);
        p.twinkleFreq = rand(7, 14);
        p.twinklePhase = Math.random() * TAU;
      } else {
        p.type = STAR;
        p.size = rand(3.6, 9.2);
        p.twinkleFreq = rand(6, 13);
        p.twinklePhase = Math.random() * TAU;
      }
    }
    return emitted;
  }

  /**
   * Emit soft petals and champagne ribbons that burst gently and flutter down
   * with drag, gravity, rotation and a 3D-style flip.
   *
   * @param {object} [options]
   * @param {number} [options.x] Origin X in CSS px (default: horizontal centre).
   * @param {number} [options.y] Origin Y in CSS px (default: upper third).
   * @param {number} [options.count=30] Base particle count (1–90; scaled under reduced motion).
   * @returns {number} Number of particles emitted.
   */
  confetti({ x, y, count } = {}) {
    const n = countOf(count, 30, 90);
    if (n <= 0) return 0;
    const emitted = this._scaledCount(n);
    const cx = num(x, this.width * 0.5);
    const cy = num(y, this.height * 0.28);
    const motion = this.reducedMotion ? 0.82 : 1;

    for (let i = 0; i < emitted; i++) {
      const p = this._fresh();
      const isRibbon = Math.random() < 0.42;
      p.type = isRibbon ? RIBBON : PETAL;
      p.variant = isRibbon ? 1 : 0;
      p.additive = false;

      p.x = cx + rand(-56, 56);
      p.y = cy + rand(-20, 12);
      p.vx = rand(-150, 150) * motion;
      p.vy = -rand(85, 225) * motion;
      p.gravity = rand(104, 162); // slow, feathery fall
      p.drag = rand(0.86, 1.24);

      p.rot = Math.random() * TAU;
      p.vr = rand(-1.7, 1.7);
      p.flip = Math.random() * TAU;
      p.flipRate = rand(2.8, 6.2);
      p.wobbleAmp = rand(26, 74) * motion;
      p.wobbleFreq = rand(2.2, 4.8);
      p.wobblePhase = Math.random() * TAU;

      p.size = isRibbon ? rand(6.4, 10.8) : rand(4.8, 8.8);
      p.life = rand(2.4, 3.25);
      p.fadeIn = 0.12;
      p.fadeOut = 0.8;
      p.delay = Math.random() * 0.14;
      p.age = -p.delay;
      p.color = isRibbon ? pick(RIBBON_COLORS) : pick(PETAL_COLORS);
    }
    return emitted;
  }

  /**
   * Launch a single shooting star along a graceful upward-bowed arc, with a
   * tapered glowing streak and a trail of fading glitter that appears in step
   * with the head. The arc is derived from the endpoints; the destination gets
   * a small lingering sparkle.
   *
   * @param {object} [options]
   * @param {number} [options.fromX] Start X in CSS px (default: upper right).
   * @param {number} [options.fromY] Start Y in CSS px (default: upper right).
   * @param {number} [options.toX] End X in CSS px (default: centre-right).
   * @param {number} [options.toY] End Y in CSS px (default: centre-right).
   * @param {number} [options.duration] Flight time in seconds (clamped to
   *   0.65–2.0 s; default scales with arc length; optional extra).
   * @returns {number} Number of particles emitted (streak + trail + landing).
   */
  shootingStar({ fromX, fromY, toX, toY, duration } = {}) {
    const w = this.width || viewportWidth() || 1;
    const h = this.height || viewportHeight() || 1;
    let x0 = num(fromX, w * 0.84);
    let y0 = num(fromY, h * 0.12);
    let x1 = num(toX, w * 0.44);
    let y1 = num(toY, h * 0.44);

    let dx = x1 - x0;
    let dy = y1 - y0;
    let chord = Math.hypot(dx, dy);
    if (chord < 24) {
      // Degenerate endpoints: fall back to a small, graceful default arc.
      x1 = x0 + 120;
      y1 = y0 + 78;
      dx = x1 - x0;
      dy = y1 - y0;
      chord = Math.hypot(dx, dy);
    }

    // Control point bows to the "up" side of the chord (screen Y is down).
    let nx = -dy / chord;
    let ny = dx / chord;
    if (ny > 0) {
      nx = -nx;
      ny = -ny;
    }
    const arc = Math.min(chord * 0.25, 150) * (this.reducedMotion ? 0.78 : 1);
    const cx = (x0 + x1) * 0.5 + nx * arc;
    const cy = (y0 + y1) * 0.5 + ny * arc;

    const durRaw = duration === undefined ? chord / 560 : Number(duration);
    let dur = Number.isFinite(durRaw) ? durRaw : chord / 560;
    dur = Math.max(0.65, Math.min(2.0, dur));
    if (this.reducedMotion) dur *= 1.18;
    if (dur > 2.2) dur = 2.2;
    const tail = Math.min(0.46, dur * 0.36);

    let emitted = 0;

    // The streak itself (head + tail are painted from `age` alone).
    const star = this._fresh();
    star.type = STREAK;
    star.additive = true;
    star.x0 = x0;
    star.y0 = y0;
    star.cx = cx;
    star.cy = cy;
    star.x1 = x1;
    star.y1 = y1;
    star.x = x1;
    star.y = y1;
    star.duration = dur;
    star.tail = tail;
    star.life = dur + tail + 0.08;
    star.fadeIn = 0.1;
    star.fadeOut = tail + 0.08;
    star.size = this.reducedMotion ? 0.82 : 1;
    star.color = PALETTE.ivory;
    emitted++;

    // Glitter that appears along the path exactly as the head passes it.
    const rawTrail = Math.max(10, Math.min(36, Math.round(chord / 26)));
    const trailCount = this._scaledCount(rawTrail);
    for (let i = 0; i < trailCount; i++) {
      const t = (i + 0.5) / trailCount;
      const u = 1 - t;
      const px = u * u * x0 + 2 * u * t * cx + t * t * x1;
      const py = u * u * y0 + 2 * u * t * cy + t * t * y1;
      const p = this._fresh();
      const dot = Math.random() < 0.28;
      p.type = dot ? SPARK : STAR;
      p.additive = true;
      p.x = px + rand(-7, 7);
      p.y = py + rand(-7, 7);
      p.vx = rand(-11, 11);
      p.vy = rand(-9, 15);
      p.gravity = 9;
      p.drag = 1.5;
      p.rot = Math.random() * TAU;
      p.vr = rand(-0.9, 0.9);
      p.twinkleFreq = rand(7, 14);
      p.twinklePhase = Math.random() * TAU;
      p.size = dot ? rand(1.0, 2.1) : rand(2.6, 6.6);
      p.life = rand(0.6, 1.15);
      p.fadeIn = 0.06;
      p.fadeOut = 0.62;
      p.delay = t * dur * 0.94 + rand(0, 0.04);
      p.age = -p.delay;
      p.color = pick(TRAIL_COLORS);
      emitted++;
    }

    // A few lingering sparkles where the star lands.
    const landing = this.reducedMotion ? 2 : 4;
    for (let i = 0; i < landing; i++) {
      const p = this._fresh();
      p.type = STAR;
      p.additive = true;
      p.x = x1 + rand(-12, 12);
      p.y = y1 + rand(-12, 12);
      p.vx = rand(-14, 14);
      p.vy = rand(-16, 8);
      p.gravity = 14;
      p.drag = 1.8;
      p.rot = Math.random() * TAU;
      p.vr = rand(-0.9, 0.9);
      p.twinkleFreq = rand(6, 12);
      p.twinklePhase = Math.random() * TAU;
      p.size = rand(2.8, 6.4);
      p.life = rand(0.6, 1.1);
      p.fadeIn = 0.06;
      p.fadeOut = 0.6;
      p.delay = dur + rand(0, 0.06);
      p.age = -p.delay;
      p.color = Math.random() < 0.5 ? PALETTE.ivory : PALETTE.gold;
      emitted++;
    }

    return emitted;
  }

  /**
   * Burst a firework: a radial spray of glints and streak-sparks with slight
   * gravity, plus a soft central flash. Tone alternates champagne/rose on each
   * call for variety.
   *
   * @param {object} [options]
   * @param {number} [options.x] Centre X in CSS px (default: horizontal centre).
   * @param {number} [options.y] Centre Y in CSS px (default: upper-middle).
   * @param {number} [options.count=44] Base spark count (1–96; scaled under reduced motion).
   * @param {boolean} [options.heart=false] Optional extra: arrange the sparks
   *   along a heart silhouette (used for the 心形烟花 secret / ILY gesture).
   * @param {string} [options.shape] Alias for `heart`: pass `'heart'`.
   * @returns {number} Number of particles emitted (including the flash).
   */
  firework({ x, y, count, heart, shape } = {}) {
    const n = countOf(count, 44, 96);
    if (n <= 0) return 0;
    const emitted = this._scaledCount(n);
    const cx = num(x, this.width * 0.5);
    const cy = num(y, this.height * 0.42);
    const isHeart = heart === true || shape === 'heart';
    const reduced = this.reducedMotion;
    const motion = reduced ? 0.82 : 1;

    let tone;
    if (isHeart) {
      tone = 1; // always rose for heart bursts
    } else {
      tone = this._tone;
      this._tone = 1 - this._tone;
    }

    // Central flash first, so it is never the slot sacrificed at the cap.
    const flash = this._fresh();
    flash.type = FLASH;
    flash.additive = true;
    flash.variant = tone;
    flash.x = cx;
    flash.y = cy;
    flash.size = (isHeart ? 104 : 124) * (reduced ? 0.52 : 1);
    flash.life = reduced ? 0.4 : 0.52;
    flash.fadeIn = 0;
    flash.fadeOut = 0;
    flash.alpha = reduced ? 0.62 : 1;

    let spawned = 1;
    for (let i = 0; i < emitted; i++) {
      const p = this._fresh();
      p.additive = true;
      p.x = cx;
      p.y = cy;

      let isStar;
      if (isHeart) {
        isStar = Math.random() < 0.62;
      } else {
        isStar = (i & 1) === 0 || Math.random() < 0.22;
      }

      if (isHeart) {
        // Classic heart curve, projected onto screen space. Speed scales with
        // each point's distance from the centre so the burst traces an outline.
        const ang = ((i + rand(0, 1)) / emitted) * TAU;
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);
        const hx = 16 * sinA * sinA * sinA;
        const hy = 13 * cosA - 5 * Math.cos(2 * ang) - 2 * Math.cos(3 * ang) - Math.cos(4 * ang);
        const nx2 = hx / 16;
        const ny2 = hy / 17;
        const len = Math.hypot(nx2, ny2) || 1;
        const spd = 282 * len * motion * rand(0.9, 1.08);
        p.vx = (nx2 / len) * spd;
        p.vy = (-ny2 / len) * spd;
        p.gravity = 26; // slight gravity keeps it airy rather than drooping
        p.drag = 1.85;
        p.color = pick(HEART_BURST_COLORS);
        p.size = isStar ? rand(3.4, 7.6) : rand(1.3, 2.4);
        p.life = rand(1.35, 2.25);
        p.fadeIn = 0.06;
        p.fadeOut = 0.74;
      } else {
        // Stratified angles with jitter give even coverage without looking rigid.
        const ang = ((i + rand(0, 1)) / emitted) * TAU;
        const spd = 300 * motion * Math.pow(rand(0.42, 1), 0.72);
        p.vx = Math.cos(ang) * spd;
        p.vy = Math.sin(ang) * spd;
        p.gravity = 58;
        p.drag = 1.75;
        p.color = tone === 0 ? pick(GOLD_BURST_COLORS) : pick(ROSE_BURST_COLORS);
        p.size = isStar ? rand(3.8, 8.8) : rand(1.3, 2.6);
        p.life = rand(1.35, 2.25);
        p.fadeIn = 0.05;
        p.fadeOut = 0.72;
      }

      if (isStar) {
        p.type = STAR;
        p.rot = Math.random() * TAU;
        p.vr = rand(-0.9, 0.9);
        p.twinkleFreq = rand(5, 11);
        p.twinklePhase = Math.random() * TAU;
      } else {
        p.type = SPARK;
        p.streak = rand(0.032, 0.064);
        p.twinkleFreq = 0;
      }
      p.delay = rand(0, 0.06);
      p.age = -p.delay;
      spawned++;
    }
    return spawned;
  }

  /**
   * Emit a quiet aura of tiny twinkles around a point (e.g. a wish ball, the
   * tree-top star or a tap target). Twinkles are staggered so the aura shimmers
   * instead of appearing all at once.
   *
   * @param {object} [options]
   * @param {number} [options.x] Centre X in CSS px (default: viewport centre).
   * @param {number} [options.y] Centre Y in CSS px (default: viewport centre).
   * @param {number} [options.count=18] Base particle count (1–80; scaled under reduced motion).
   * @param {number} [options.radius] Aura radius in CSS px (optional extra;
   *   default ~12 % of the smaller viewport dimension, 42–112 px).
   * @returns {number} Number of particles emitted.
   */
  stardust({ x, y, count, radius } = {}) {
    const n = countOf(count, 18, 80);
    if (n <= 0) return 0;
    const emitted = this._scaledCount(n);
    const cx = num(x, this.width * 0.5);
    const cy = num(y, this.height * 0.5);
    const minDim = Math.min(this.width || 1, this.height || 1);
    const defaultRadius = Math.max(42, Math.min(112, minDim * 0.12));
    const rMax = Math.max(8, num(radius, defaultRadius));
    const motion = this.reducedMotion ? 0.82 : 1;
    const maxDelay = this.reducedMotion ? 0.34 : 0.46;

    for (let i = 0; i < emitted; i++) {
      const p = this._fresh();
      const dot = i % 3 === 2;
      p.type = dot ? SPARK : STAR;
      p.additive = true;

      const ang = Math.random() * TAU;
      const rad = Math.sqrt(Math.random()) * rMax;
      p.x = cx + Math.cos(ang) * rad;
      p.y = cy + Math.sin(ang) * rad * 0.74;

      p.vx = Math.cos(ang) * rand(2, 13) * motion + rand(-4, 4);
      p.vy = Math.sin(ang) * rand(2, 9) * motion - rand(4, 16) * motion;
      p.gravity = -4;
      p.drag = 0.9;
      p.rot = Math.random() * TAU;
      p.vr = rand(-0.7, 0.7);
      p.twinkleFreq = rand(4.5, 11);
      p.twinklePhase = Math.random() * TAU;

      p.size = dot ? rand(0.9, 2.1) : rand(2.2, 5.8);
      p.life = rand(1.45, 2.55);
      p.fadeIn = 0.26;
      p.fadeOut = 0.82;
      p.delay = Math.random() * maxDelay;
      p.age = -p.delay;
      p.color = pick(DUST_COLORS);
    }
    return emitted;
  }

  /**
   * Emit a gossamer fingertip / cursor magic stardust ribbon along a pointer stroke.
   * Interpolates smoothly between (fromX, fromY) and (x, y) with zero visual clutter.
   */
  magicTrail({ fromX, fromY, x, y, colors, speed = 1 } = {}) {
    const x1 = num(x, this.width * 0.5);
    const y1 = num(y, this.height * 0.5);
    const x0 = num(fromX, x1);
    const y0 = num(fromY, y1);
    const dx = x1 - x0;
    const dy = y1 - y0;
    const dist = Math.hypot(dx, dy);
    const pool = Array.isArray(colors) && colors.length ? colors : TRAIL_COLORS;
    const reduced = this.reducedMotion;
    const maxSteps = reduced ? 2 : 7;
    const rawCount = dist < 4 ? 1 : Math.min(maxSteps, Math.max(1, Math.round(dist / 13)));
    const spd = Math.min(2.2, Math.max(0.4, num(speed, 1)));
    const invDist = dist > 0.5 ? 1 / dist : 0;
    const dirX = dx * invDist;
    const dirY = dy * invDist;
    const perpX = -dirY;
    const perpY = dirX;

    let spawned = 0;
    for (let i = 0; i < rawCount; i++) {
      const f = rawCount === 1 ? 1 : (i + Math.random() * 0.65) / rawCount;
      const p = this._fresh();
      const isStar = !reduced && (i % 3 === 0 && Math.random() < 0.62);
      p.type = isStar ? STAR : SPARK;
      p.additive = true;

      const lateral = rand(-6.5, 6.5);
      p.x = x0 + dx * f + perpX * lateral;
      p.y = y0 + dy * f + perpY * lateral;

      const driftAlong = rand(6, 26) * spd;
      const swirlSide = rand(-22, 22);
      p.vx = dirX * driftAlong + perpX * swirlSide + rand(-8, 8);
      p.vy = dirY * driftAlong + perpY * swirlSide - rand(4, 18);
      p.gravity = isStar ? -6 : rand(6, 22);
      p.drag = isStar ? 2.6 : 2.1;

      p.rot = Math.random() * TAU;
      p.vr = rand(-1.4, 1.4);
      p.twinkleFreq = rand(7.5, 16.0);
      p.twinklePhase = Math.random() * TAU;
      p.size = isStar ? rand(2.3, 5.2) : rand(0.85, 2.05);
      p.streak = isStar ? 0 : rand(0.018, 0.042);
      p.life = isStar ? rand(0.68, 1.24) : rand(0.48, 0.96);
      p.fadeIn = 0.04;
      p.fadeOut = p.life * 0.68;
      p.delay = 0;
      p.age = 0;
      p.color = pick(pool);
      spawned++;
    }
    return spawned;
  }

  /**
   * Delicate radial stardust ripple ring when tapping ornaments, gifts or Polaroids.
   */
  ripple({ x, y, count = 18, color, colors, radius = 16 } = {}) {
    const n = countOf(count, 18, 44);
    if (n <= 0) return 0;
    const emitted = this._scaledCount(n);
    const cx = num(x, this.width * 0.5);
    const cy = num(y, this.height * 0.5);
    const r0 = Math.max(4, num(radius, 16));
    const fixedColor = resolveColor(color, null);
    const pool = Array.isArray(colors) && colors.length ? colors : SPARKLE_COLORS;
    const motion = this.reducedMotion ? 0.65 : 1;

    for (let i = 0; i < emitted; i++) {
      const p = this._fresh();
      const ang = ((i + rand(0, 0.5)) / emitted) * TAU;
      const isStar = i % 2 === 0;
      p.type = isStar ? STAR : SPARK;
      p.additive = true;
      p.x = cx + Math.cos(ang) * r0;
      p.y = cy + Math.sin(ang) * r0;

      const spd = rand(58, 138) * motion;
      p.vx = Math.cos(ang) * spd;
      p.vy = Math.sin(ang) * spd - rand(4, 16) * motion;
      p.gravity = 18;
      p.drag = 2.8;
      p.rot = ang;
      p.vr = rand(-1.2, 1.2);
      p.twinkleFreq = rand(7, 14);
      p.twinklePhase = Math.random() * TAU;
      p.size = isStar ? rand(2.8, 6.4) : rand(1.1, 2.3);
      p.streak = isStar ? 0 : rand(0.02, 0.045);
      p.life = rand(0.75, 1.35);
      p.fadeIn = 0.04;
      p.fadeOut = 0.62;
      p.delay = rand(0, 0.04);
      p.age = -p.delay;
      p.color = fixedColor || pick(pool);
    }
    return emitted;
  }

  /* ---------------------------------------------------------------------- */
  /* Internals                                                               */
  /* ---------------------------------------------------------------------- */

  /** Wipe the backing store and restore the CSS-pixel transform. */
  _wipe() {
    const ctx = this.ctx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.setTransform(this._sx, 0, 0, this._sy, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }

  /**
   * Borrow a particle slot. Below the cap a pooled/new object is appended;
   * at the cap a slot is recycled ring-buffer style in O(1) with no growth.
   */
  _acquire() {
    const arr = this.particles;
    if (arr.length < PARTICLE_CAP) {
      const p = this._pool.length > 0 ? this._pool.pop() : createParticle();
      arr.push(p);
      return p;
    }
    const index = this._cursor % arr.length;
    this._cursor = (this._cursor + 1) % arr.length;
    return arr[index];
  }

  /** Acquire a clean particle and mark the overlay dirty. */
  _fresh() {
    const p = resetParticle(this._acquire());
    this._dirty = true;
    return p;
  }

  /** Apply reduced-motion scaling (~35 %) to a base particle count. */
  _scaledCount(n) {
    if (n <= 0) return 0;
    return this.reducedMotion ? Math.max(1, Math.round(n * 0.35)) : n;
  }
}

export default ParticleFX;
