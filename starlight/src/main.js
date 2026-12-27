import { cities,atlas,photo,hiddenLetters } from './scene/Atlas.js';
import { showNote } from './Prelude.js';
import './styles/app.css';
import { installSameOriginFetchGuard } from './privacy.js';
import { DEFAULTS, parseGiftParams } from './config.js';
import { GiftStore } from './store.js';
import { ChristmasScene, FRAME } from './scene/ChristmasScene.js';
import { ViewController } from './view/ViewController.js';
import { ParticleFX } from './fx/ParticleFX.js';
import { Soundscape } from './audio.js';
import { GiftUI } from './ui/GiftUI.js';
import { EggDirector } from './experience/EggDirector.js';
import { GestureService } from './gesture/GestureService.js';
import { handMetrics, smoothPoint, mapToViewport } from './gesture/handMath.js';

const $ = (id) => document.getElementById(id);
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const nowMs = () => performance.now();
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));
const settle = (value) => {
  if (value && typeof value.catch === 'function') value.catch(() => {});
  return value;
};
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const params = new URLSearchParams(window.location.search);
const embedded=document.querySelector('meta[name=letter]')?.content;
if(embedded) for(const [k,v] of new URLSearchParams(decodeURIComponent(embedded)))params.set(k,v);
if(location.hash.includes('=')) for(const [k,v] of new URLSearchParams(location.hash.slice(1)))params.set(k,v);
const testMode = params.has('test');
const explicitQuality = ['high', 'tablet', 'medium', 'low'].includes(params.get('quality'))
  ? params.get('quality')
  : null;

installSameOriginFetchGuard();
document.documentElement.classList.remove('no-js');
document.documentElement.dataset.palette = 'rose';

function detectQuality() {
  const memory = Number(navigator.deviceMemory || 8);
  const cores = Number(navigator.hardwareConcurrency || 8);
  const ua = navigator.userAgent || '';
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const isIPad = /iPad/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  const isTabletViewport = coarse && Math.min(window.innerWidth, window.innerHeight) >= 680;
  const isPhone = /iPhone|iPod|Android.*Mobile/i.test(ua) || (coarse && !isIPad && !isTabletViewport);
  if (memory <= 2 || cores <= 2) return 'low';
  if (isIPad || isTabletViewport) return 'tablet';
  if (isPhone || memory <= 4) return 'medium';
  return 'high';
}

function showFallback(message) {
  const cover = $('cover');
  if (cover) cover.hidden = true;
  const fallback = $('webgl-fallback');
  if (fallback) {
    const title = fallback.querySelector('h2');
    const text = fallback.querySelector('p:not(.eyebrow):not(.fallback__note)');
    if (message) {
      if (title) title.textContent = '光线暂时走神了';
      if (text) text.textContent = message;
    }
    fallback.hidden = false;
  }
  const app = $('app');
  if (app) app.inert = true;
  const skip = document.querySelector('.skip-link');
  if (skip) skip.setAttribute('href', '#webgl-fallback');
  if (fallback) {
    fallback.setAttribute('tabindex', '-1');
    fallback.focus?.({ preventScroll: true });
  }
}

const data = parseGiftParams(params.toString());
if(!params.get('msg')) data.msg='这棵树亮得晚了一点。\n\n我想把它留在这里。以后哪天想看雪了，随时回来，灯还开着。\n\n圣诞快乐，老朋友。';
const store = new GiftStore(data.to);
const reducedMotion0 = reducedMotionQuery.matches;
let qualityName = explicitQuality || (testMode ? 'high' : detectQuality());
let autoQuality = !explicitQuality && !testMode;
let reducedMotion = reducedMotion0;

const canvas = $('scene');
let scene;
try {
  scene = new ChristmasScene({ canvas, quality: qualityName, reducedMotion });
  scene.resize(window.innerWidth, window.innerHeight);
} catch (error) {
  console.warn('WebGL scene could not start.', error);
  showFallback('这台设备或浏览器暂时打不开 3D 场景。请用最新版的 Chrome、Edge 或 Safari 再试一次。');
  throw error;
}

canvas.style.touchAction = 'none';
canvas.addEventListener('webglcontextlost', (event) => {
  event.preventDefault();
  loopStopped = true;
  try {
    stopGesture({ silent: true });
    settle(audio.suspend());
  } catch {
    // The scene is already gone; still show the recovery card.
  }
  showFallback('这棵树的光暂时走丢了。刷新一下页面，它就会回来。');
});

const view = new ViewController(scene.camera, {
  width: window.innerWidth,
  height: window.innerHeight,
  reducedMotion,
  autoRotate: false,
  onCircle: () => {
    if (entered && !modalOpen) eggDirector?.triggerAction('circle');
  },
});

const fxDpr = () => Math.min(window.devicePixelRatio || 1, qualityName === 'low' ? 1 : 1.6);
const fx = new ParticleFX($('fx'), { reducedMotion });
fx.resize(window.innerWidth, window.innerHeight, fxDpr());

const audio = new Soundscape();
const soundButton = $('sound-btn');
const coverSoundButton = $('cover-sound-btn');
const coverSoundLabel = $('cover-sound-label');
const gestureButton = $('gesture-btn');
const gesturePanel = $('gesture-panel');
const gestureChip = $('gesture-chip');
const cameraLoadingText = $('camera-loading-text');
const gestureCursor = $('gesture-cursor');
const gestureCanvas = $('gesture-canvas');
const gestureVideo = $('gesture-video');
const cameraDialog = $('camera-dialog');
const enterButton = $('enter-btn');
const brandButton = $('brand');
const hintsButton = $('hints-btn');
const resetViewButton = $('reset-view-btn');
const collapseButton = $('gesture-collapse-btn');
const closeGestureButton = $('gesture-close-btn');
const enableCameraButton = $('enable-camera-btn');
const sensitivityButtons = Array.from(document.querySelectorAll('.sensitivity__btn'));

let entered = false;
let entering = false;
let modalOpen = false;
let eggDirector = null;
let currentQuality = qualityName;
let loopStopped = false;

/* ------------------------------------------------------------------ */
/* shared state helpers                                               */
/* ------------------------------------------------------------------ */

function refreshSceneHover() {
  const next = gestureHoverId ?? pointerHoverId ?? null;
  if (next !== hoveredId) {
    hoveredId = next;
    scene.setHover(next);
  }
}

let pointerHoverId = null;
let gestureHoverId = null;
let hoveredId = null;
let keyboardDragging = false;
let keyboardKeys = new Set();
let activePointers = new Map();
let pointerDragging = false;
let gestureDragActive = false;
let pointerPinch = null;

function syncAutoRotate() {
  view.setAutoRotate(
    entered && !modalOpen && !gestureActive && !gestureStarting && !reducedMotion,
  );
}

/* ------------------------------------------------------------------ */
/* sound                                                              */
/* ------------------------------------------------------------------ */

function syncSoundButtons() {
  const on = !audio.muted;
  if (soundButton) {
    soundButton.setAttribute('aria-pressed', String(on));
    soundButton.setAttribute('aria-label', on ? '关闭声音' : '开启声音');
  }
  if (coverSoundButton) {
    coverSoundButton.setAttribute('aria-pressed', String(on));
    coverSoundButton.setAttribute('aria-label', on ? '关闭音乐' : '开启音乐');
  }
  if (coverSoundLabel) coverSoundLabel.textContent = on ? '音乐 · 开' : '音乐 · 关';
}

async function setSoundEnabled(enabled) {
  try {
    if (enabled) {
      await audio.unlock();
      audio.setMuted(false);
      if (entered) await audio.startMusic();
    } else {
      audio.setMuted(true);
    }
  } catch {
    // Sound is a bonus; never let it block the gift.
  }
  syncSoundButtons();
}

soundButton?.addEventListener('click', () => {
  void setSoundEnabled(audio.muted);
});
coverSoundButton?.addEventListener('click', () => {
  void setSoundEnabled(audio.muted);
});

syncSoundButtons();

/* ------------------------------------------------------------------ */
/* UI + director                                                      */
/* ------------------------------------------------------------------ */

const ui = new GiftUI({
  data,
  onReset: () => eggDirector?.reset(),
  onHotspotActivate: (id) => activatePick(id),
  onWishStarActivate: () => {
    if (eggDirector) void eggDirector.trigger('star');
  },
});

eggDirector = new EggDirector({
  scene,
  view,
  ui,
  fx,
  audio,
  store,
  data,
  reducedMotion,
});

ui.initHotspots(scene.getPickableMeta());
ui.syncHotspots(scene.getPickableMeta());

const pickLabels = new Map(scene.getPickableMeta().map((item) => [item.id, item.label]));

window.addEventListener('gift:modalchange', (event) => {
  const open = Boolean(event.detail?.open);
  if (modalOpen === open) return;
  modalOpen = open;
  if (modalOpen) {
    if (keyboardDragging) {
      view.endDrag();
      keyboardDragging = false;
    }
    endGestureDrag();
    resetGestureVisuals();
    gestureUnarmed = Boolean(gestureActive || gestureStarting);
    unarmedNeutralSince = 0;
  }
  syncAutoRotate();
});

/* ------------------------------------------------------------------ */
/* cover → scene                                                      */
/* ------------------------------------------------------------------ */

let revealStart = Infinity;
async function enterGift() {
  if (entered || entering) return;
  entering = true;
  // Read button layout BEFORE mutating body/cover classes to avoid forced synchronous layout.
  const spot=enterButton.getBoundingClientRect();
  scene.startPoint.set((spot.left+spot.width/2)*2/innerWidth-1,1-(spot.top+spot.height/2)*2/innerHeight);
  document.body.classList.add('unfolding');
  view.setAutoRotate(false);
  view.reset();
  // Start audio inside the click gesture. The scene transition does not wait for it.
  audio
    .unlock()
    .then(() => {
      if (!audio.muted) return audio.startMusic();
      return null;
    })
    .catch(() => {});
  const opening = ui.enterApp();

  // Anchor revealStart after sync AudioContext wake so opening begins smoothly at f=0 without frame skip.
  revealStart = performance.now();
  await opening;
  entered = true;
  entering = false;
  $('app').dataset.entered = 'true';
  if (!reducedMotion) {
    while (scene.progress < 1 && !loopStopped) await nextFrame();
  }
  document.body.classList.remove('unfolding');
  syncAutoRotate();
  document.body.classList.add('lit');
  setTimeout(() => ui.hideStageNote(), 5500);
  const starPoint = scene.getScreenPoint('star');
  if (starPoint?.visible) {
    fx.stardust({ x: starPoint.x, y: starPoint.y, count: 26, radius: 130 });
  }
}

document.body.classList.add('unfolding');
enterButton?.addEventListener('click', () => {
  void enterGift();
});

hintsButton?.addEventListener('click', (event) => {
  ui.openHints(event.currentTarget);
  ui.hideStageNote();
});

resetViewButton?.addEventListener('click', () => {
  view.reset();
  ui.hideStageNote();
});

$('sound-btn')?.addEventListener('keydown', (event) => event.stopPropagation());

/* ------------------------------------------------------------------ */
/* activation                                                         */
/* ------------------------------------------------------------------ */

function activatePick(id) {
  if (!entered || modalOpen || scene.progress<1 || scene.cityFocus) return;
  ui.hideStageNote();
  pointerHoverId = null;
  gestureHoverId = null;
  refreshSceneHover();
  audio.unlock().catch(() => {});
  post.touch(id);void eggDirector.trigger(id);
}

/* ------------------------------------------------------------------ */
/* pointer / touch / wheel                                            */
/* ------------------------------------------------------------------ */

function hideStageOnInteraction() {
  ui.hideStageNote();
}

function distanceBetween(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function beginPointerPinch() {
  const points = Array.from(activePointers.values());
  pointerPinch = points.length >= 2 ? { distance: Math.max(1, distanceBetween(points[0], points[1])) } : null;
  pointerDragging = false;
  view.endDrag();
}

function cancelKeyboardDrag() {
  if (!keyboardDragging) return;
  view.endDrag();
  keyboardDragging = false;
}

canvas.addEventListener('pointerdown', (event) => {
  if (!entered || modalOpen || scene.progress<1) return;
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  if (!audio.muted) audio.unlock().catch(() => {});
  hideStageOnInteraction();
  scene.cityCursor = null;
  activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  try {
    canvas.setPointerCapture(event.pointerId);
  } catch {
    // Some old browsers don't allow capture; drags still work inside the canvas.
  }

  if (activePointers.size === 1) {
    cancelKeyboardDrag();
    pointerHoverId = null;
    refreshSceneHover();
    pointerDragging = true;
    pointerTap = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      time: nowMs(),
      moved: false,
    };
    view.beginDrag();
    canvas.style.cursor = 'grabbing';
  } else if (activePointers.size === 2) {
    pointerTap = null;
    lastSkyTap = null;
    beginPointerPinch();
  }
});

let pointerTap = null;
let lastSkyTap = null;
let framingBias = 0;
function zoomAt(factor,y){
  if(factor < 1) framingBias = clamp(1 - 2*y/window.innerHeight, -1, 1);
  view.zoomBy(factor);
}

function launchSkyFirework(x, y) {
  if (!entered || modalOpen || scene.progress < 1) return null;
  const launched = scene.launchFirework?.(x, y, window.innerWidth, window.innerHeight);
  if (!launched) return null;
  audio.unlock().then(() => audio.firework?.(launched.pan)).catch(() => {});
  const col = scene.theme === 4 ? '#dceaff' : scene.theme === 3 || scene.theme === 1 ? '#ffe0a4' : '#ffd0e2';
  fx.sparkles?.({ x, y, count: 8, color: col, spread: 24 });
  return launched;
}

canvas.addEventListener('pointermove', (event) => {
  if (!entered || modalOpen) return;
  scene.setCosmosParallax?.((event.clientX / window.innerWidth) * 2 - 1, 1 - (event.clientY / window.innerHeight) * 2);
  if (scene.city && !activePointers.size && event.pointerType !== 'touch')
    scene.cityCursor = [2*event.clientX/innerWidth-1,1-2*event.clientY/innerHeight];
  const previous = activePointers.get(event.pointerId);
  if (previous) {
    const dx = event.clientX - previous.x;
    const dy = event.clientY - previous.y;
    activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointerTap && Math.hypot(event.clientX - pointerTap.x, event.clientY - pointerTap.y) > 7) {
      pointerTap.moved = true;
      lastSkyTap = null;
    }
    if (activePointers.size >= 2) {
      const points = Array.from(activePointers.values());
      if (!pointerPinch) {
        pointerPinch = { distance: Math.max(1, distanceBetween(points[0], points[1])) };
      } else {
        const nextDistance = Math.max(1, distanceBetween(points[0], points[1]));
        zoomAt(pointerPinch.distance / nextDistance, (points[0].y+points[1].y)/2);
        pointerPinch.distance = nextDistance;
      }
    } else if (pointerDragging) {
      view.dragBy(dx*1.55, dy*1.32);
    }
    return;
  }

  // Hover only makes sense for a mouse / pen, not for a finger in mid-air.
  if (event.pointerType === 'touch') return;
  if (scene.scatter > 0.32 && !scene.cityFocus) {
    const card = scene.pickCosmosPolaroid?.(event.clientX, event.clientY, window.innerWidth, window.innerHeight);
    scene.setCosmosHover?.(card ? card.index : -1);
    const cosmosObj = card ? null : scene.pickCosmosObject?.(event.clientX, event.clientY, window.innerWidth, window.innerHeight);
    pointerHoverId = null;
    refreshSceneHover();
    canvas.style.cursor = card || cosmosObj ? 'pointer' : 'grab';
    return;
  }
  scene.setCosmosHover?.(-1);
  const hit = !scene.cityFocus && scene.pickAt(event.clientX, event.clientY, window.innerWidth, window.innerHeight);
  pointerHoverId = hit || null;
  refreshSceneHover();
  canvas.style.cursor = hit ? 'pointer' : 'grab';
});

function finishPointer(event, cancelled = false) {
  if (!activePointers.has(event.pointerId)) return;
  activePointers.delete(event.pointerId);
  if (activePointers.size === 1) {
    // One finger remains after a pinch: carry on with a one-finger orbit.
    pointerPinch = null;
    pointerTap = null;
    lastSkyTap = null;
    pointerDragging = true;
    view.beginDrag();
    return;
  }
  if (activePointers.size === 0) {
    const tapTime = nowMs();
    const wasTap = Boolean(pointerTap && !pointerTap.moved && !cancelled && tapTime - pointerTap.time < 550);
    const tapX = pointerTap?.x;
    const tapY = pointerTap?.y;
    const tapPointer = pointerTap?.pointerId;
    pointerTap = null;
    pointerPinch = null;
    pointerDragging = false;
    view.endDrag();
    canvas.style.cursor = 'grab';
    if (wasTap && tapPointer === event.pointerId) {
      if (scene.scatter > 0.32 && !scene.cityFocus) {
        const card = scene.pickCosmosPolaroid?.(tapX, tapY, window.innerWidth, window.innerHeight);
        if (card) {
          lastSkyTap = null;
          audio.unlock().catch(() => {});
          post.showCosmosCard?.(card);
          return;
        }
        const cosmosObj = scene.pickCosmosObject?.(tapX, tapY, window.innerWidth, window.innerHeight);
        if (cosmosObj) {
          lastSkyTap = null;
          audio.unlock().catch(() => {});
          post.touchCosmosObject?.(cosmosObj);
          return;
        }
      }
      if (post.pick(tapX, tapY)) {
        lastSkyTap = null;
        return;
      }
      const hit = !scene.cityFocus && scene.pickAt(tapX, tapY, window.innerWidth, window.innerHeight);
      if (hit) {
        lastSkyTap = null;
        activatePick(hit);
        return;
      }
      if (scene.city) {
        const x = (2 * tapX) / innerWidth - 1;
        const y = 1 - (2 * tapY) / innerHeight;
        const landmark = scene.cityAt?.(x, y);
        if (landmark) {
          lastSkyTap = null;
          shine(x, y, landmark);
          return;
        }
      }
      // Empty night-sky double-tap / double-click launches a radiant 3D firework without conflicting with drags or ornaments
      if (
        lastSkyTap &&
        tapTime - lastSkyTap.time < 380 &&
        Math.hypot(tapX - lastSkyTap.x, tapY - lastSkyTap.y) < 46
      ) {
        lastSkyTap = null;
        launchSkyFirework(tapX, tapY);
      } else {
        lastSkyTap = { x: tapX, y: tapY, time: tapTime };
      }
    }
  }
}

canvas.addEventListener('pointerup', (event) => finishPointer(event, false));
canvas.addEventListener('pointercancel', (event) => finishPointer(event, true));
canvas.addEventListener('pointerleave', (event) => {
  scene.cityCursor = null;
  if (event.pointerType === 'touch' || pointerDragging) return;
  pointerHoverId = null;
  refreshSceneHover();
  canvas.style.cursor = 'grab';
});

canvas.addEventListener('wheel', (event) => {
  if (!entered || modalOpen) return;
  event.preventDefault();
  hideStageOnInteraction();
  const factor = Math.exp(clamp(event.deltaY, -180, 180) * 0.0019);
  zoomAt(factor,event.clientY);
}, { passive: false });

/* ------------------------------------------------------------------ */
/* keyboard                                                           */
/* ------------------------------------------------------------------ */

const ARROW_KEYS = new Set(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']);
const INTERACTIVE_FOCUS = 'input, textarea, select, [contenteditable="true"]';

function isTypingTarget(target) {
  return Boolean(target?.closest?.(INTERACTIVE_FOCUS));
}

function updateKeyboardOrbit(dt) {
  if (!entered || modalOpen) {
    if (keyboardDragging) {
      view.endDrag();
      keyboardDragging = false;
    }
    return;
  }
  const x = (keyboardKeys.has('ArrowRight') ? 1 : 0) - (keyboardKeys.has('ArrowLeft') ? 1 : 0);
  const y = (keyboardKeys.has('ArrowDown') ? 1 : 0) - (keyboardKeys.has('ArrowUp') ? 1 : 0);
  if ((x || y) && !keyboardDragging && !pointerDragging && activePointers.size === 0) {
    view.beginDrag();
    keyboardDragging = true;
  }
  if (keyboardDragging) {
    if (!x && !y) {
      view.endDrag();
      keyboardDragging = false;
      return;
    }
    view.dragBy(x * 620 * dt, y * 320 * dt);
  }
}

let secretBuffer = '';
let secretBufferAt = 0;
let brandTaps = [];

window.addEventListener('keydown', (event) => {
  if (!entered || modalOpen || document.querySelector('dialog[open]')) return;
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  if (isTypingTarget(event.target)) return;

  if (ARROW_KEYS.has(event.key)) {
    event.preventDefault();
    if (!event.repeat) keyboardKeys.add(event.key);
    ui.hideStageNote();
    return;
  }
  if (event.key === '+' || event.key === '=') {
    event.preventDefault();
    view.zoomBy(0.9);
    ui.hideStageNote();
    return;
  }
  if (event.key === '-' || event.key === '_') {
    event.preventDefault();
    view.zoomBy(1.1);
    ui.hideStageNote();
    return;
  }
  if (event.key === 'r' || event.key === 'R') {
    if (event.repeat) return;
    view.reset();
    ui.hideStageNote();
    return;
  }

  if (event.repeat) return;
  const key = event.key.toLowerCase();
  if (!/^[a-z]$/.test(key)) {
    secretBuffer = '';
    return;
  }
  const now = nowMs();
  if (now - secretBufferAt > 4000) secretBuffer = '';
  secretBufferAt = now;
  secretBuffer = (secretBuffer + key).slice(-8);
  if (secretBuffer.includes('merry')) {
    secretBuffer = '';
    secretBufferAt = 0;
    ui.hideStageNote();
    void eggDirector.triggerAction('aurora');
  }
});

window.addEventListener('keyup', (event) => {
  if (!ARROW_KEYS.has(event.key)) return;
  keyboardKeys.delete(event.key);
});

window.addEventListener('blur', () => {
  keyboardKeys.clear();
  if (keyboardDragging) {
    view.endDrag();
    keyboardDragging = false;
  }
});

brandButton?.addEventListener('click', () => {
  if (!entered || modalOpen) return;
  const now = nowMs();
  brandTaps = brandTaps.filter((stamp) => now - stamp < 2800);
  brandTaps.push(now);
  if (brandTaps.length >= 5) {
    brandTaps = [];
    ui.hideStageNote();
    void eggDirector.triggerAction('aurora');
  }
});

/* ------------------------------------------------------------------ */
/* gesture mode                                                       */
/* ------------------------------------------------------------------ */

let gesturePanelOpen = false;
let gestureStarting = false;
let gestureActive = false;
let gestureSession = 0;
let gestureSensitivity = store.getSensitivity();
let gestureUnarmed = false;
let unarmedNeutralSince = 0;

let currentGesturePose = 'none';
let candidateGesturePose = 'none';
let candidateGestureSince = 0;
let lastGestureNow = 0;
let palmPrev = null;
let pinchPalmPrevY = null;
let gestureCursorPos = null;
let dwellId = null;
let dwellTime = 0;
let dwellLockedId = null;
let fistStart = 0;
let fistFired = false;
let lastGestureSparkAt = 0;
const lastActivationAt = new Map();
let gestureChipText = '';
let gestureService = null;

const GESTURE_LABEL_MAP = {
  Open_Palm: 'open',
  Pointing_Up: 'point',
  Closed_Fist: 'fist',
  Victory: 'victory',
  ILoveYou: 'ily',
};

function gestureErrorMessage(error) {
  const code = error?.code || 'unknown';
  switch (code) {
    case 'unsupported':
      return '这个浏览器不支持摄像头。换用 Safari 或 Chrome 试试。';
    case 'insecure':
      return '摄像头需要 HTTPS 才能打开。请通过正式链接访问。';
    case 'permission':
      return '摄像头权限被拒绝了。可在浏览器地址栏重新允许，再试一次。';
    case 'notfound':
      return '没有找到可用的摄像头。';
    case 'busy':
      return '摄像头正被别的应用占用。关掉它，再试一次。';
    case 'model':
      return '手势识别模型没能加载。检查网络后再试一次。';
    case 'aborted':
      return '手势已取消。';
    default:
      return '摄像头没有准备好。再试一次吧。';
  }
}

function setGestureChip(text) {
  if (text === gestureChipText) return;
  gestureChipText = text;
  if (gestureChip) gestureChip.textContent = text;
}

function hideGestureCursor() {
  if (gestureCursor && !gestureCursor.hidden) gestureCursor.hidden = true;
}

function showGestureCursorAt(x, y) {
  if (!gestureCursor) return;
  gestureCursor.hidden = false;
  gestureCursor.style.left = `${Math.round(x)}px`;
  gestureCursor.style.top = `${Math.round(y)}px`;
}

function setGestureDwellProgress(progress) {
  if (!gestureCursor) return;
  gestureCursor.style.setProperty('--dwell', clamp(progress, 0, 1).toFixed(3));
}

function endGestureDrag() {
  if (!gestureDragActive) return;
  view.endDrag();
  gestureDragActive = false;
}

function clearPointState() {
  dwellId = null;
  dwellTime = 0;
  dwellLockedId = null;
  gestureCursorPos = null;
  gestureHoverId = null;
  hideGestureCursor();
  setGestureDwellProgress(0);
  refreshSceneHover();
}

function resetGestureVisuals() {
  endGestureDrag();
  currentGesturePose = 'none';
  candidateGesturePose = 'none';
  candidateGestureSince = 0;
  lastGestureNow = 0;
  palmPrev = null;
  pinchPalmPrevY = null;
  fistStart = 0;
  fistFired = false;
  clearPointState();
  setGestureChip('把手举到画面里');
}

function updateGestureChipForPose(pose, hasMetrics) {
  switch (pose) {
    case 'open':
      setGestureChip(scene.dispersed?'✊ 握拳聚回':'✋ 移动旋转 · 停稳散开');
      break;
    case 'pinch':
      setGestureChip('🤏 抬高拉近 · 放低推远');
      break;
    case 'point':
      setGestureChip('☝ 用指尖对准挂饰');
      break;
    case 'fist':
      setGestureChip('✊ 握紧，再等一小会儿');
      break;
    case 'victory':
      setGestureChip('✌️ 保持 1.5 秒重播');
      break;
    case 'ily':
      setGestureChip('🤟 收到你的心意了');
      break;
    default:
      setGestureChip(hasMetrics ? '把手势做清楚一点' : '把手举到画面里');
  }
}

/**
 * Turn the landmarks + built-in label into one of the gestures we care about.
 * Pinch has no built-in MediaPipe label, so it is derived from landmarks. Real
 * pointing is protected from being mistaken for a pinch.
 */
function classifyGesturePose(label, score, metrics) {
  if (!metrics) return 'none';
  const threshold = [0.6, 0.5, 0.4][gestureSensitivity - 1] || 0.5;
  const mapped = score >= threshold ? GESTURE_LABEL_MAP[label] || null : null;

  // A label only wins when the landmarks agree. If MediaPipe sees "Open_Palm"
  // while the hand is clearly a fist, trust the concrete geometry instead of
  // rotating when the person meant to squeeze. Real pointing is also protected
  // from being mistaken for a pinch.
  const labelAgrees =
    mapped === 'open'
      ? metrics.openPalm && !metrics.pinch
      : mapped === 'point'
        ? metrics.pointing
        : mapped === 'fist'
          ? metrics.fist
          : mapped === 'victory'
            ? metrics.victory
            : mapped === 'ily'
              ? metrics.ily
              : false;
  if (mapped && labelAgrees) return mapped;

  if (metrics.pinch) return 'pinch';
  if (metrics.pointing) return 'point';
  if (metrics.victory) return 'victory';
  if (metrics.ily) return 'ily';
  if (metrics.fist) return 'fist';
  if (metrics.openPalm) return 'open';
  return mapped || 'none';
}

function gestureDragActiveOrPointer() {
  return activePointers.size > 0 || keyboardDragging;
}

const buttons = [...document.querySelectorAll('.worlds button')];
const verse=document.querySelector('.verse');
verse.querySelector('strong').textContent='致 '+data.to;
verse.querySelector('p').textContent=data.msg;
verse.querySelector('small').textContent=data.from?'— '+data.from:'';
const city=$('city'), wind=$('wind');
const postcards=document.createElement('button');
postcards.id='postcards';
wind.after(postcards);
const tour=document.createElement('button');
tour.id='tour';
postcards.after(tour);
const sights=document.createElement('nav');
sights.id='sights';
sights.setAttribute('aria-label','选择环看的地标');
document.body.append(sights);
function focusOn(n){
  if(!n)scene.cityYaw=view.theta;
  scene.cityFocus=n;
  scene.world.visible=!n;
  document.body.classList.toggle('touring',!!n);
  tour.textContent=n?'返回树下':'环看地标';
  sights.hidden=!n;
  sights.replaceChildren();
  if(!n)return;
  atlas[scene.city][2].split('|').forEach((label,i)=>{
    const b=document.createElement('button');
    b.textContent=label;b.setAttribute('aria-pressed',String(i+1===n));
    b.onclick=()=>{scene.frame=i+1;night.travel(i+1)};
    sights.append(b)
  });
}
tour.onclick=()=>night.travel(scene.cityFocus?0:scene.frame);
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modalOpen&&scene.cityFocus)focusOn(0)});
const salutations=['',
  '贺兰山把晚霞留在了城头。愿你在银川的每个冬夜，都有人等你回家。',
  '浦江两岸的灯一盏盏亮了。愿你在上海追着梦想跑，也有人陪你慢慢走。',
  '梧桐叶落，秦淮灯暖。愿你在南京认识的那群人，多年后还能约在老地方。',
  '等雷峰塔亮灯，湖面就有了另一片星空。愿你在杭州的日子，有书读，也有闲看晚霞。',
  '二七塔下，列车向四面八方开去。愿你从郑州出发的每一程，都有相逢。',
  '珠江的风吹过广州塔，冬天的花还在开。愿你在广州，四季都能遇见喜欢的事。'];
const album=document.createElement('dialog');
album.id='city-album';
album.setAttribute('aria-label','城市来信');
album.innerHTML='<form method="dialog"><button aria-label="关闭">×</button></form><p class="album-kicker"></p><h2></h2><div class="album-stage"><img class="album-bg" aria-hidden="true" alt=""><img class="album-photo" draggable="false" alt=""></div><small></small><section></section><p class="album-note"></p><button class="send-light"></button>';
document.body.append(album);
const say=document.createElement('output');
say.id='city-note';
document.body.append(say);
let noteTimer;
function shine(x,y,n=scene.frame){
  scene.cityWish={id:scene.city,n,x,y,start:scene.time};
  say.textContent='✦ '+atlas[scene.city][2].split('|')[n-1]+' · '+hiddenLetters[scene.city][n-1];
  say.hidden=false;
  clearTimeout(noteTimer);
  noteTimer=setTimeout(()=>say.hidden=true,5200);
}
say.hidden=true;
let wishTimer;
const stage=album.querySelector('.album-stage');
const portraitBg=album.querySelector('.album-bg');
const portrait=album.querySelector('.album-photo');
let press,firstTap=0;
portrait.oncontextmenu=e=>e.preventDefault();
portrait.onpointerdown=e=>{
  portrait.setPointerCapture(e.pointerId);
  press={x:e.clientX,y:e.clientY,t:e.timeStamp};
};
portrait.onpointercancel=()=>{press=null};
portrait.onpointerup=e=>{
  if(!press)return;
  const dx=e.clientX-press.x,dy=e.clientY-press.y;
  const elapsed=e.timeStamp-press.t;
  press=null;
  const tap=Math.hypot(dx,dy)<14;
  const trigger=[false,dy<-34,tap && firstTap && e.timeStamp-firstTap<550,
    tap && elapsed>480,tap,Math.abs(dx)>45,Math.abs(dx)>24 && dy<-24][scene.city];
  firstTap=tap?e.timeStamp:0;
  if(trigger)album.querySelector('.send-light').click();
};
function syncAlbumOrientation(){
  if(!portrait.naturalWidth||!portrait.naturalHeight)return;
  const isPortrait=portrait.naturalHeight>portrait.naturalWidth*1.05;
  stage.classList.toggle('is-portrait',isPortrait);
  stage.classList.toggle('is-landscape',!isPortrait);
}
portrait.onload=syncAlbumOrientation;
function browse(n){
  firstTap=0;
  const id=scene.city;
  const [name,color,names]=atlas[id];
  album.querySelector('.album-kicker').textContent='冬夜来信 · '+name;
  album.querySelector('small').textContent=['','向上滑动，让灯火漫过城楼','双击照片，点亮浦江两岸','按住半秒再松开，让流萤飞过秦淮','轻点照片，漾开一圈涟漪','横划照片，点亮双塔','在照片上斜向上划，放飞流光'][id];
  const titles=names.split('|');
  album.style.setProperty('--city-accent',color);
  album.querySelector('h2').textContent=name+' · '+titles[n-1];
  const src=photo(id,n);
  portraitBg.src=src;
  portrait.src=src;
  portrait.alt=titles[n-1];
  if(portrait.complete)syncAlbumOrientation();
  album.querySelector('section').replaceChildren(...titles.map((title,i)=>{
    const b=document.createElement('button');
    b.textContent='0'+(i+1)+' '+title;
    b.setAttribute('aria-pressed',String(i+1===n));
    b.onclick=()=>browse(i+1);
    return b;
  }));
  album.querySelector('.album-note').textContent=atlas[id][4];
  const action=album.querySelector('.send-light');
  action.textContent=['','点亮城楼','浦江灯潮','放飞流萤','轻叩湖面','双塔灯影','放飞流光'][id];
  action.onclick=()=>{
    const changed=scene.frame!==n;
    scene.cityWish=null;
    scene.frame=n;
    if(scene.cityFocus)focusOn(n);
    syncWorld();
    album.close();
    clearTimeout(wishTimer);
    wishTimer=setTimeout(()=>{if(scene.city===id && scene.frame===n)shine(-.65,-.38)},changed?1750:60);
  };
}
function openAlbum(){
  clearTimeout(wishTimer);
  browse(scene.frame);
  album.showModal();
  window.dispatchEvent(new CustomEvent('gift:modalchange',{detail:{open:true}}));
};
postcards.onclick=()=>night.travel(scene.frame,true);
album.onclose=()=>{window.dispatchEvent(new CustomEvent('gift:modalchange',{detail:{open:false}}));if(scene.cityFocus)night.travel(0)};
scene.frame=[1,2,3].includes(Number(params.get('frame')))?Number(params.get('frame')):1;
const places=atlas.map(a=>a?.[2].replaceAll('|',' · ')||'');
cities.forEach((name,i)=>city.add(new Option(i?name+' · '+places[i]:'无城市',i)));
city.selectedIndex=Math.max(0,cities.indexOf(params.get('city')));
scene.fly=params.get('wind')!=='0';
function syncWorld(){
  if(scene.city!==city.selectedIndex){
    scene.cityWish=null;
    clearTimeout(wishTimer);
    say.hidden=true;
  }
  if(scene.city!==city.selectedIndex)focusOn(0);
  tour.hidden=postcards.hidden=!city.selectedIndex;
  verse.querySelector('p').textContent=!params.get('msg')&&city.selectedIndex?salutations[city.selectedIndex]:data.msg;
  postcards.textContent='城市来信';
  postcards.style.color=atlas[city.selectedIndex]?.[1]||'';
  scene.city=city.selectedIndex;
  tour.textContent=scene.cityFocus?"返回树下":"环看地标";
  $('location-name').textContent=scene.city?cities[scene.city]:'星野';
  city.title=places[scene.city]||'无城市';
  wind.setAttribute('aria-label',scene.fly?'飘带环绕，点击固定':'飘带固定，点击环绕');
  wind.textContent=scene.fly?'环绕':'固定';
  wind.title='飘带 · 点击切换环绕或固定';
  wind.setAttribute('aria-pressed',String(scene.fly));
  const selection=new URLSearchParams({sky:String(scene.theme),wind:scene.fly?'1':'0',snow:String(scene.snowLevel??2),city:cities[scene.city]});
  if(scene.city)selection.set('frame',String(scene.frame));
  document.querySelector('.make-link').href='./maker.html?'+selection;
}
const SNOW_LABELS=['无雪','轻雪','盛雪','暴雪'];
const snowControl=$('snow-control');
const snowMenu=$('snow-menu');
const snowButton=$('snow-btn');
const snowLabel=$('snow-label');
const snowOptions=snowMenu?[...snowMenu.querySelectorAll('button[data-snow-level]')]:[];
function setSnowMenuOpen(open){
  if(!snowMenu||!snowButton)return;
  snowMenu.hidden=!open;
  snowButton.setAttribute('aria-expanded',String(open));
}
function setSnow(level,{updateUrl=true,sync=true}={}){
  const n=Number(level);
  const next=Number.isInteger(n)&&n>=0&&n<=3?n:2;
  scene.snowLevel=next;
  if(snowControl)snowControl.dataset.snow=String(next);
  if(snowLabel)snowLabel.textContent=SNOW_LABELS[next];
  if(snowButton)snowButton.setAttribute('aria-label',`下雪档位：${SNOW_LABELS[next]}，点击展开切换`);
  snowOptions.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.snowLevel)===next)));
  if(updateUrl&&typeof history!=='undefined'&&history.replaceState){
    const url=new URL(window.location.href);
    url.searchParams.set('snow',String(next));
    if(location.protocol!=='file:')history.replaceState(null,'',url);
  }
  if(sync)syncWorld();
}
const rawSnowParam=params.get('snow');
scene.snowLevel=['0','1','2','3'].includes(rawSnowParam)?Number(rawSnowParam):2;
setSnow(scene.snowLevel,{updateUrl:false,sync:false});
snowButton?.addEventListener('click',()=>{
  setSnowMenuOpen(Boolean(snowMenu?.hidden));
});
snowOptions.forEach(b=>{
  b.addEventListener('click',()=>{
    setSnow(Number(b.dataset.snowLevel));
    setSnowMenuOpen(false);
    audio.unlock().then(()=>audio.uiClick()).catch(()=>{});
  });
});
document.addEventListener('pointerdown',e=>{
  if(snowMenu&&!snowMenu.hidden&&snowControl&&!snowControl.contains(e.target)){
    setSnowMenuOpen(false);
  }
});
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&snowMenu&&!snowMenu.hidden){
    setSnowMenuOpen(false);
    snowButton?.focus({preventScroll:true});
  }
});
city.onchange=()=>{scene.frame=1;syncWorld()};
$('sky').onchange=()=>theme($('sky').selectedIndex);
wind.onclick=()=>{scene.fly=!scene.fly;syncWorld()};
function theme(i){
  $('sky').selectedIndex=i;
  scene.theme=i;
  if(!scene._paradeManual)scene.parade=(i===3);
  syncWorld();
  scene.setPalette(i);
  document.body.dataset.theme=i;
  buttons.slice(0,4).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
}
buttons.slice(0,4).forEach((b,i)=>b.onclick=()=>theme(i));
theme(['0','1','2','3','4'].includes(params.get('sky'))?Number(params.get('sky')):4);
function disperse(flag){
  if(flag && scene.progress<1) {
    scene.scatter=1-scene.progress;
    revealStart=-Infinity;
  }
  const changed=Boolean(scene.dispersed)!==Boolean(flag);
  scene.dispersed=flag;
  document.body.classList.toggle('scattered', Boolean(flag));
  buttons[4].textContent=flag?'✧ 聚回':'✧ 散开';
  if(changed && entered && !reducedMotion){
    const col=scene.theme===4?'#d8e6ff':scene.theme===3||scene.theme===1?'#f5cf8e':'#f2c8d8';
    fx.ripple?.({x:innerWidth*0.5,y:innerHeight*0.46,count:26,color:col,radius:24});
    fx.sparkles?.({x:innerWidth*0.5,y:innerHeight*0.46,count:24,color:col});
    fx.stardust({x:innerWidth*0.5,y:innerHeight*0.48,count:36,radius:190});
    if(flag) {
      scene.burstAtWorld?.({x:0,y:3.0,z:0}, col, 0.92);
      audio.sparkle?.();
    }
  }
}
buttons[4].onclick=()=>disperse(!scene.dispersed);
function replay(){
  if(!entered || modalOpen)return;
  disperse(false);
  scene.scatter=0;
  revealStart=performance.now();
  scene.progress=0;
  if(document.body.classList.contains('explore'))toolsBtn.click();
  document.body.classList.add('unfolding');
  framingBias=0;
  view.reset();
  ui.hideStageNote();
  audio.uiClick();
}
buttons[5].onclick=replay;
let stillSince, replayed;
function enterGesturePose(pose, metrics, now) {
  stillSince=now;
  replayed=false;
  switch (pose) {
    case 'open':
      if (!gestureDragActiveOrPointer()) {
        view.beginDrag();
        gestureDragActive = true;
      }
      palmPrev = metrics.palm ? { x: metrics.palm.x, y: metrics.palm.y } : null;
      break;
    case 'pinch':
      pinchPalmPrevY = metrics.palm ? metrics.palm.y : null;
      break;
    case 'point':
      gestureCursorPos = null;
      dwellId = null;
      dwellTime = 0;
      dwellLockedId = null;
      break;
    case 'fist':
      fistStart = now;
      fistFired = false;
      break;
    case 'victory':
      ui.hideStageNote();
      void eggDirector.triggerAction('lights');
      break;
    case 'ily':
      ui.hideStageNote();
      void eggDirector.triggerAction('hearts');
      break;
    default:
      break;
  }
}

function exitGesturePose(pose) {
  if (pose === 'open') endGestureDrag();
  if (pose === 'point') clearPointState();
}

function gestureDwellRequired() {
  return [0.95, 0.8, 0.65][gestureSensitivity - 1] || 0.8;
}

function gestureFistRequired() {
  return [1450, 1200, 1000][gestureSensitivity - 1] || 1200;
}

function updatePointerDwell(metrics, now, frameDt) {
  if (!metrics) {
    clearPointState();
    return;
  }
  const rect = { width: window.innerWidth, height: window.innerHeight };
  const mapped = mapToViewport(metrics.indexTip, rect, { mirror: true });
  gestureCursorPos = smoothPoint(gestureCursorPos, mapped, 0.45);
  const x = gestureCursorPos.x;
  const y = gestureCursorPos.y;
  const inView = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;
  if (!inView) {
    clearPointState();
    return;
  }
  showGestureCursorAt(x, y);
  // Drive 3D wand light from fingertip so the user visibly conjures/part-swirls particles (matches p6/p7)
  if (!reducedMotion && scene.progress >= 1 && !scene.cityFocus) {
    scene.wand.set((x * 2) / rect.width - 1, 1 - (y * 2) / rect.height, 1);
    if (now - lastGestureSparkAt > 95) {
      const col = scene.theme === 4 ? '#d8e6ff' : scene.theme === 3 || scene.theme === 1 ? '#f5cf8e' : '#f2c8d8';
      fx.sparkles?.({ x, y, count: 2, color: col });
      lastGestureSparkAt = now;
    }
  }

  const targetEl = document.elementFromPoint(x, y);
  const blocked = Boolean(
    targetEl?.closest?.(
      'button, a, input, textarea, select, label, nav, aside, header, dialog, .hud, .dock, .gesture-panel, .whisper, .toast, .wish-star, .sensitivity',
    ),
  );
  const hit = !scene.cityFocus && !blocked && targetEl ? scene.pickAt(x, y, rect.width, rect.height) : null;

  if (gestureHoverId !== (hit || null)) {
    gestureHoverId = hit || null;
    refreshSceneHover();
  }

  if (!hit) {
    dwellId = null;
    dwellTime = 0;
    dwellLockedId = null;
    setGestureDwellProgress(0);
    updateGestureChipForPose('point', true);
    return;
  }

  if (hit !== dwellId) {
    dwellId = hit;
    dwellTime = 0;
    dwellLockedId = null;
  }

  const required = gestureDwellRequired();
  const cooldownDone = now - (lastActivationAt.get(hit) || 0) > 700;
  const locked = dwellLockedId === hit;
  let progress = 0;

  if (!locked && cooldownDone) {
    dwellTime += frameDt;
    progress = dwellTime / required;
    if (dwellTime >= required) {
      lastActivationAt.set(hit, now);
      dwellLockedId = hit;
      dwellTime = 0;
      progress = 0;
      ui.hideStageNote();
      audio.unlock().catch(() => {});
      activatePick(hit);
    }
  }

  setGestureDwellProgress(progress);
  if (locked) {
    setGestureChip('☝ 已经碰到它了');
  } else {
    const label = (pickLabels.get(hit) || '').split('，')[0];
    setGestureChip(label ? `☝ 停一下 · ${label}` : '☝ 停一下，就碰它');
  }
}

function updateGestureOpen(metrics, now) {
  if (!metrics) return;
  if (!gestureDragActive && !gestureDragActiveOrPointer()) {
    view.beginDrag();
    gestureDragActive = true;
    palmPrev = metrics.palm ? { x: metrics.palm.x, y: metrics.palm.y } : null;
    if (palmPrev) return;
  }
  if (!palmPrev || !metrics.palm) {
    palmPrev = metrics.palm ? { x: metrics.palm.x, y: metrics.palm.y } : palmPrev;
    return;
  }
  const dxNorm = -(metrics.palm.x - palmPrev.x);
  const dyNorm = metrics.palm.y - palmPrev.y;
  if(Math.hypot(dxNorm,dyNorm)>.012)stillSince=now;
  if(now-stillSince>1050)disperse(true);
  palmPrev.x = metrics.palm.x;
  palmPrev.y = metrics.palm.y;
  const sensitivityFactor = 0.85 + gestureSensitivity * 0.075;
  const dx = clamp(dxNorm * 820 * sensitivityFactor, -140, 140);
  const dy = clamp(dyNorm * 600 * sensitivityFactor, -120, 120);
  if (dx || dy) {
    view.dragBy(dx, dy);
    ui.hideStageNote();
  }
  if (!reducedMotion && scene.progress >= 1 && !scene.cityFocus && metrics.palm) {
    const px = (1 - metrics.palm.x) * window.innerWidth;
    const py = metrics.palm.y * window.innerHeight;
    scene.wand.set((px * 2) / window.innerWidth - 1, 1 - (py * 2) / window.innerHeight, 0.88);
  }
}

function updateGesturePinch(metrics) {
  if (!metrics || !metrics.palm) return;
  if (pinchPalmPrevY === null) {
    pinchPalmPrevY = metrics.palm.y;
    return;
  }
  const dyNorm = metrics.palm.y - pinchPalmPrevY;
  pinchPalmPrevY = metrics.palm.y;
  if (Math.abs(dyNorm) < 0.0015) return;
  const sensitivityFactor = 0.85 + gestureSensitivity * 0.075;
  // Raising the hand (smaller y) should pull the tree closer.
  const factor = clamp(Math.exp(dyNorm * 2.8 * sensitivityFactor), 0.86, 1.16);
  view.zoomBy(factor);
  ui.hideStageNote();
}

function updateGestureFist(now) {
  if (!fistStart) return;
  setGestureChip('✊ 握紧，再等一小会儿');
  if (!fistFired && now - fistStart >= gestureFistRequired()) {
    fistFired = true;
    disperse(false);
    ui.hideStageNote();
    void eggDirector.triggerAction('snow');
  }
}

function handleGestureFrame(rawFrame) {
  if (!rawFrame || !gesturePanelOpen || !gestureActive) return;
  if (modalOpen) return;

  const now = Number.isFinite(rawFrame.now) ? rawFrame.now : nowMs();
  let metrics = null;
  if (Array.isArray(rawFrame.landmarks) && rawFrame.landmarks.length >= 21) {
    try {
      metrics = handMetrics(rawFrame.landmarks, Number.isFinite(rawFrame.aspect) ? rawFrame.aspect : 4 / 3);
    } catch {
      metrics = null;
    }
  }

  const rawPose = metrics
    ? classifyGesturePose(rawFrame.label || 'None', Number(rawFrame.score) || 0, metrics)
    : 'none';

  // After a dialog, require the hand to become neutral before accepting input again.
  if (gestureUnarmed) {
    hideGestureCursor();
    if (rawPose === 'none') {
      if (!unarmedNeutralSince) unarmedNeutralSince = now;
      if (now - unarmedNeutralSince >= 220) {
        gestureUnarmed = false;
        unarmedNeutralSince = 0;
        resetGestureVisuals();
      }
    } else {
      unarmedNeutralSince = 0;
    }
    return;
  }

  const frameDt = lastGestureNow ? clamp((now - lastGestureNow) / 1000, 0, 0.1) : 0;
  lastGestureNow = now;

  const sensitivityFactor = [1.25, 1, 0.78][gestureSensitivity - 1] || 1;
  const needed = rawPose === 'none'
    ? 170 * sensitivityFactor
    : rawPose === 'open' || rawPose === 'pinch' || rawPose === 'point'
      ? 75 * sensitivityFactor
      : 110 * sensitivityFactor;

  if (rawPose === currentGesturePose) {
    candidateGesturePose = currentGesturePose;
    candidateGestureSince = now;
  } else if (rawPose === candidateGesturePose) {
    if (now - candidateGestureSince >= needed) {
      const previousPose = currentGesturePose;
      if (previousPose !== 'none') exitGesturePose(previousPose);
      currentGesturePose = rawPose;
      candidateGesturePose = rawPose;
      candidateGestureSince = now;
      if (rawPose !== 'none') enterGesturePose(rawPose, metrics, now);
      else updateGestureChipForPose('none', Boolean(metrics));
    }
  } else {
    candidateGesturePose = rawPose;
    candidateGestureSince = now;
  }

  const pose = currentGesturePose;
  if (pose === 'open') {
    updateGestureOpen(metrics, now);
    updateGestureChipForPose('open', true);
  } else if (pose === 'pinch') {
    updateGesturePinch(metrics);
    updateGestureChipForPose('pinch', true);
  } else if (pose === 'point') {
    updatePointerDwell(metrics, now, frameDt);
  } else if (pose === 'fist') {
    if (metrics) updateGestureFist(now);
    else updateGestureChipForPose('fist', false);
  } else if (pose === 'victory' || pose === 'ily') {
    if(pose==='victory' && now-stillSince>1450 && !replayed){replayed=true;replay();}
    updateGestureChipForPose(pose, Boolean(metrics));
  }
}

function openGesturePanel() {
  if (!gesturePanel) return;
  gesturePanel.hidden = false;
  gesturePanel.classList.remove('is-collapsed');
  if (collapseButton) {
    collapseButton.setAttribute('aria-expanded', 'true');
    collapseButton.setAttribute('aria-label', '收起手势面板');
  }
  gestureButton?.setAttribute('aria-expanded', 'true');
  gesturePanelOpen = true;
}

function hideGesturePanel() {
  if (!gesturePanel) return;
  gesturePanel.hidden = true;
  gesturePanelOpen = false;
  gestureButton?.setAttribute('aria-expanded', 'false');
}

function stopGesture({ silent = false } = {}) {
  if (!gesturePanelOpen && !gestureStarting && !gestureActive) return;
  gestureSession += 1;
  gestureStarting = false;
  gestureActive = false;
  resetGestureVisuals();
  gestureUnarmed = false;
  unarmedNeutralSince = 0;
  clearPointState();
  setGestureChip('把手举到画面里');
  disableGestureService();
  const focusWasInPanel = Boolean(gesturePanel && gesturePanel.contains(document.activeElement));
  hideGesturePanel();
  if (focusWasInPanel) gestureButton?.focus({ preventScroll: true });
  syncAutoRotate();
  if (!silent) ui.hideStageNote();
}

function disableGestureService() {
  if (!gestureService) return;
  try {
    const result = gestureService.disable();
    if (result && typeof result.catch === 'function') result.catch(() => {});
  } catch {
    // The camera may already be closed by the browser.
  }
}

async function startGesture() {
  if (gestureStarting || gestureActive) return;
  if (!gestureService) {
    gestureService = new GestureService({ video: gestureVideo, overlay: gestureCanvas });
  }
  ui.closeDialog(cameraDialog);
  openGesturePanel();
  gestureSession += 1;
  const token = gestureSession;
  gestureStarting = true;
  gestureActive = false;
  gestureUnarmed = false;
  unarmedNeutralSince = 0;
  resetGestureVisuals();
  setGestureChip('把手举到画面里');
  if (gesturePanel) gesturePanel.dataset.gestureState = 'loading';
  if (cameraLoadingText) cameraLoadingText.textContent = '正在准备识别手势…';
  syncAutoRotate();
  ui.hideStageNote();

  try {
    await gestureService.enable({
      onProgress: (progress) => {
        if (token !== gestureSession) return;
        if (gesturePanel) gesturePanel.dataset.gestureState = 'loading';
        if (!cameraLoadingText) return;
        if (progress.phase === 'model') {
          const pct = Number.isFinite(progress.progress) ? Math.round(progress.progress * 100) : null;
          cameraLoadingText.textContent = pct === null ? '正在准备识别手势…' : `正在准备识别手势 ${pct}%`;
        } else if (progress.phase === 'camera') {
          cameraLoadingText.textContent = '正在打开摄像头…';
        }
      },
      onFrame: (frame) => {
        if (token !== gestureSession) return;
        handleGestureFrame(frame);
      },
      onStatus: (status) => {
        if (token !== gestureSession) return;
        if (status.type === 'ready') {
          gestureStarting = false;
          gestureActive = true;
          if (gesturePanel) gesturePanel.dataset.gestureState = 'ready';
          setGestureChip('把手举到画面里');
          syncAutoRotate();
        } else if (status.type === 'tracking') {
          if (!gestureActive) return;
          if (gesturePanel) gesturePanel.dataset.gestureState = 'tracking';
          if (currentGesturePose === 'none' && !gestureUnarmed) {
            setGestureChip('看到你了，张开手掌或指一指');
          }
        } else if (status.type === 'lost') {
          if (!gestureActive) return;
          if (gesturePanel) gesturePanel.dataset.gestureState = 'ready';
          resetGestureVisuals();
          if (gestureUnarmed) {
            if (!modalOpen) {
              gestureUnarmed = false;
              unarmedNeutralSince = 0;
            }
          }
          setGestureChip('挥挥手，让我看到你');
        } else if (status.type === 'error' && !modalOpen) {
          gestureStarting = false;
          gestureActive = false;
          gestureUnarmed = false;
          unarmedNeutralSince = 0;
          resetGestureVisuals();
          if (gesturePanel) gesturePanel.dataset.gestureState = 'error';
          if (cameraLoadingText) cameraLoadingText.textContent = gestureErrorMessage({ code: status.code });
          setGestureChip('摄像头没有准备好 · 再点一次隔空手势');
          disableGestureService();
          syncAutoRotate();
        }
      },
    });
    if (token !== gestureSession) return;
    gestureStarting = false;
    gestureActive = true;
    if (gesturePanel) gesturePanel.dataset.gestureState = 'ready';
    syncAutoRotate();
  } catch (error) {
    if (token !== gestureSession) return;
    gestureStarting = false;
    gestureActive = false;
    if (gesturePanel) gesturePanel.dataset.gestureState = 'error';
    const message = gestureErrorMessage(error);
    if (cameraLoadingText) cameraLoadingText.textContent = message;
    setGestureChip('摄像头没有打开');
    disableGestureService();
    syncAutoRotate();
  }
}

function toggleGestureCollapsed() {
  if (!gesturePanel || !gesturePanelOpen) return;
  const collapsed = gesturePanel.classList.toggle('is-collapsed');
  if (collapseButton) {
    collapseButton.setAttribute('aria-expanded', String(!collapsed));
    collapseButton.setAttribute('aria-label', collapsed ? '展开手势面板' : '收起手势面板');
  }
}

gestureButton?.addEventListener('click', (event) => {
  if (!entered) return;
  if (gesturePanelOpen) {
    const failed = !gestureActive && !gestureStarting && gesturePanel?.dataset.gestureState === 'error';
    if (failed) {
      void startGesture();
    } else {
      toggleGestureCollapsed();
    }
  } else {
    ui.openCameraDialog(event.currentTarget);
  }
});

enableCameraButton?.addEventListener('click', () => {
  if (!entered) return;
  void startGesture();
});

closeGestureButton?.addEventListener('click', () => {
  stopGesture();
});

collapseButton?.addEventListener('click', () => {
  toggleGestureCollapsed();
});

sensitivityButtons.forEach((button) => {
  const level = Number(button.dataset.level) || 2;
  button.setAttribute('aria-pressed', String(level === gestureSensitivity));
  button.addEventListener('click', () => {
    gestureSensitivity = store.setSensitivity(level);
    sensitivityButtons.forEach((other) => {
      other.setAttribute('aria-pressed', String(Number(other.dataset.level) === gestureSensitivity));
    });
    audio.unlock().then(() => audio.uiClick()).catch(() => {});
  });
});

/* ------------------------------------------------------------------ */
/* visibility / lifecycle                                             */
/* ------------------------------------------------------------------ */

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopGesture({ silent: true });
    settle(audio.suspend());
    if (keyboardDragging) {
      view.endDrag();
      keyboardDragging = false;
    }
  } else {
    lastFrame = nowMs();
    perfWindowStart = 0;
    perfWindowFrames = 0;
    perfWindowTime = 0;
    settle(audio.resume());
    syncAutoRotate();
  }
});

window.addEventListener('pagehide', () => {
  stopGesture({ silent: true });
  disableGestureService();
});

/* ------------------------------------------------------------------ */
/* sizing & visual quality                                            */
/* ------------------------------------------------------------------ */

function updateFxDpr() {
  fx.resize(window.innerWidth, window.innerHeight, fxDpr());
}

function handleResize() {
  const width = Math.max(1, window.innerWidth);
  const height = Math.max(1, window.innerHeight);
  scene.resize(width, height);
  view.resize(width, height);
  fx.resize(width, height, fxDpr());
}

window.addEventListener('resize', handleResize);
window.addEventListener('orientationchange', () => {
  window.setTimeout(handleResize, 120);
});

function setQuality(name) {
  if (!['high', 'tablet', 'medium', 'low'].includes(name) || name === qualityName) return;
  qualityName = name;
  scene.setQuality(name);
  updateFxDpr();
  handleResize();
}

function setReducedMotion(value) {
  reducedMotion = Boolean(value);
  scene.setReducedMotion(reducedMotion);
  view.setReducedMotion(reducedMotion);
  fx.setReducedMotion(reducedMotion);
  ui.setReducedMotion(reducedMotion);
  eggDirector?.setReducedMotion?.(reducedMotion);
  syncAutoRotate();
}

if (reducedMotionQuery.addEventListener) {
  reducedMotionQuery.addEventListener('change', (event) => {
    setReducedMotion(event.matches);
  });
}

/* ------------------------------------------------------------------ */
/* render loop + adaptive quality                                     */
/* ------------------------------------------------------------------ */

let lastFrame = nowMs();
const startedAt = lastFrame;
let perfWindowStart = 0;
let perfWindowFrames = 0;
let perfWindowTime = 0;
let lastQualityChange = 0;

function monitorPerformance(now, rawDt) {
  if (!entered || !autoQuality || loopStopped) return;
  if (!lastQualityChange) lastQualityChange = now;
  if (now - lastQualityChange < 4500) return;
  if (!perfWindowStart) {
    perfWindowStart = now;
    perfWindowFrames = 0;
    perfWindowTime = 0;
  }
  perfWindowFrames += 1;
  perfWindowTime += rawDt;
  if (now - perfWindowStart < 2400) return;
  const average = perfWindowTime / Math.max(1, perfWindowFrames);
  const tiers = ['high', 'tablet', 'medium', 'low'];
  const index = tiers.indexOf(qualityName);
  const limit = index <= 1 ? 0.028 : 0.038;
  if (index >= 0 && index < tiers.length - 1 && average > limit) {
    setQuality(tiers[index + 1]);
    lastQualityChange = now;
    perfWindowStart = now;
    perfWindowFrames = 0;
    perfWindowTime = 0;
  } else {
    perfWindowStart = now;
    perfWindowFrames = 0;
    perfWindowTime = 0;
  }
}

let greenTilt = scene.theme === 3 ? 1 : 0;

function frame(now) {
  if (loopStopped) return;
  requestAnimationFrame(frame);
  const rawDt = Math.max(0, (now - lastFrame) / 1000);
  lastFrame = now;
  const dt = clamp(rawDt, 0.001, 0.05);
  const elapsed = (now - startedAt) / 1000;

  updateKeyboardOrbit(dt);
  const focus = FRAME.targetY + framingBias * Math.max(0, 1 - view.zoomFactor) * 5.1;
  view.target.y += (focus - view.target.y) * (reducedMotion ? 1 : 1-Math.exp(-dt*7));
  const priorYaw=view.theta;
  view.update(dt, now / 1000);
  if(view.autoRotating && !scene.cityFocus)scene.cityYaw=(scene.cityYaw||0)+view.theta-priorYaw;
  if(night.skipped)revealStart=-Infinity;
  const f=scene.film=reducedMotion?(entered||entering?1:0):clamp((now-revealStart)/12000,0,1);
  const p=scene.progress=f<.125?0:f<.375?(f-.125)*.82:f<.75?.205+(f-.375)*1.72:.85+(f-.75)*.6;
  const fr = scene.framing || { pull: 1.02, dropY: 2.48, lookShift: -0.14, greenDropExtra: 0.72, greenLookExtra: 0.32, scatterPull: 1.06 };
  greenTilt += ((scene.theme === 3 ? 1 : 0) - greenTilt) * (reducedMotion ? 1 : 1 - Math.exp(-dt * 4.5));
  const scCam = scene.scatter || 0;
  const scEase = scCam * scCam * (3 - 2 * scCam);
  const heroAngle=clamp((f-.43)/.52,0,1),landing=heroAngle*heroAngle*(3-2*heroAngle);
  if(!scene.cityFocus&&f===1){
    // Smooth multi-device framing + heroic upward gaze on Classic Green (p11/p12) + spacious cosmos view when scattered (p1/p9)
    const dropY = (fr.dropY + fr.greenDropExtra * greenTilt) * (1 - 0.34 * scEase);
    const pull = (fr.pull + 0.024 * greenTilt) * (1 + (fr.scatterPull - 1) * scEase);
    scene.camera.position.y=Math.max(.38,scene.camera.position.y-dropY);
    scene.camera.position.x*=pull;
    scene.camera.position.z*=pull;
  }
  if(!scene.cityFocus){
    const lookY = view.target.y + fr.lookShift + fr.greenLookExtra * greenTilt * (1 - scEase) + 0.32 * scEase;
    scene.camera.lookAt(0, lookY, 0);
  }
  if(f===1 && entered && document.body.classList.contains('lit'))document.body.classList.remove('unfolding');
  if(f<1){
    const ease=(x,a,b)=>{const v=clamp((x-a)/(b-a),0,1);return v*v*(3-2*v)};
    const arc=1-ease(f,.16,.94),swoop=ease(f,.24,.45)*(1-ease(f,.49,.83));
    const camera=scene.camera;
    const distance=view.baseDistance*(1+.26*arc-.28*swoop-.075*Math.sin(f*3.14159));
    const yaw=view.theta-1.33*arc;
    const phi=view.phi-.24*arc+.54*swoop;
    camera.position.set(Math.sin(yaw)*distance*Math.sin(phi),FRAME.targetY+distance*Math.cos(phi),Math.cos(yaw)*distance*Math.sin(phi));
    camera.position.y=Math.max(.46,camera.position.y);
    const dropY = fr.dropY + fr.greenDropExtra * greenTilt;
    const pull = fr.pull + 0.024 * greenTilt;
    camera.position.y=Math.max(.38,camera.position.y-dropY*landing);
    camera.position.x*=1+(pull-1)*landing;camera.position.z*=1+(pull-1)*landing;
    camera.lookAt(0,FRAME.targetY+fr.lookShift+fr.greenLookExtra*greenTilt*landing-1.36*Math.sin(Math.PI*ease(f,.08,.54))+.68*swoop,0);
  }
  night.frame(f,now,dt);
  post.update(dt);
  scene.render(dt, elapsed);
  fx.update(dt);
  fx.render();
  ui.updateHotspotPositions(scene);
  monitorPerformance(now, rawDt);
}

requestAnimationFrame((now) => {
  lastFrame = now;
  frame(now);
});

/* ------------------------------------------------------------------ */
/* test hook (only with ?test=1)                                      */
/* ------------------------------------------------------------------ */

if (testMode) {
  window.__giftTest = {
    data,
    scene,
    view,
    fx,
    audio,
    store,
    ui,
    director: eggDirector,
    enter: enterGift,
    activatePick,
    disperse,
    launchFirework: launchSkyFirework,
    trigger: (id) => eggDirector.trigger(id),
    triggerAction: (name) => eggDirector.triggerAction(name),
    feedGesture: (frameData) => {
      // Camera-free path for tests; production frames come from GestureService.
      gesturePanelOpen = true;
      gestureActive = true;
      gestureStarting = false;
      gestureUnarmed = false;
      unarmedNeutralSince = 0;
      if (gesturePanel) gesturePanel.hidden = false;
      handleGestureFrame(frameData);
    },
    feedGestureStatus: (status) => {
      if (status.type === 'lost') {
        resetGestureVisuals();
        setGestureChip('挥挥手，让我看到你');
      }
    },
    setGestureSensitivity: (level) => {
      gestureSensitivity = store.setSensitivity(level);
    },
    getGestureState: () => ({
      panelOpen: gesturePanelOpen,
      active: gestureActive,
      pose: currentGesturePose,
      chip: gestureChipText,
      cursorHidden: gestureCursor?.hidden ?? true,
      dwell: gestureCursor?.style.getPropertyValue('--dwell') || '0',
    }),
    isModalOpen: () => modalOpen,
    getQuality: () => qualityName,
    enterState: () => ({ entered, entering }),
  };
}

/* ------------------------------------------------------------------ */
/* small late bindings                                                */
/* ------------------------------------------------------------------ */

void (async () => {
  // Wait a tick so any deferred dialog initialization can settle.
  await nextFrame();
  syncSoundButtons();
  // Warm up shaders & audio impulse cache quietly while the cover is on screen so opening is stutter-free 60fps.
  setTimeout(() => {
    if (!entered && !entering) {
      scene.warmUp?.();
      audio.prewarmImpulse?.();
    }
  }, 160);
})();

// If a page-level error makes the scene loop impossible, at least leave a clue.
window.addEventListener('error', (event) => {
  if (event.error && /webgl/i.test(String(event.error.message || ''))) {
    showFallback('这棵树的画面暂时没能亮起来。换用最新版浏览器再试一次。');
  }
});

const toolsBtn=$('night-tools'),readBtn=$('night-read'),paper=$('night-letter');
import {composer} from './compose.js';
import {station} from './Station.js';
import {nightfall} from './Nightfall.js';
const photos=$('keepsake').content.split('|').filter(x=>x.startsWith('data:image/jpeg;base64,')).slice(0,7);
if(photos.length){
 const snapshot=new Image();snapshot.src=photos[0];snapshot.alt='随信照片';paper.querySelector('p').before(snapshot);
}
function letter(final=false){
 paper.querySelector('h2').textContent='致 '+data.to;
 paper.querySelector('p').textContent=final?(params.get('last')||'我把最后一盏灯留给了你。\n\n希望明年的这个时候，我们还能坐在一起，说说这一年里发生的小事。') :verse.querySelector('p').textContent;
 paper.querySelector('small').textContent=data.from?'— '+data.from:'';
 paper.classList.toggle('finale',final);
 paper.showModal();audio.letter();
}
paper.onclose=()=>scene.ending=false;
readBtn.onclick=()=>letter();
paper.onclick=e=>{if(e.target===paper)paper.close()};
const post=station(scene,canvas,audio,fx,data,letter,photos,params);
scene.setCosmosPhotos?.(photos, photos.map((_, i) => params.get('caption' + i) || ''));
const night=nightfall({scene,params,photos,post,view,audio,toolsBtn,city,theme,wind,setSnow,setSoundEnabled,focusOn,openAlbum,shine,replay,disperse,data});
composer({params,data,photos,night,scene,selection:()=>new URLSearchParams(document.querySelector('.make-link').search)});
