import { cities } from './scene/Atlas.js';
import * as T from 'three';

export function nightfall({
  scene: s,
  view,
  post,
  audio,
  params,
  photos,
  toolsBtn,
  city,
  theme,
  wind,
  setSnow,
  setSoundEnabled,
  focusOn,
  openAlbum,
  shine,
  replay,
  disperse,
  data,
}) {
  const $ = (id) => document.getElementById(id);
  const wrap = document.createElement('div');
  wrap.innerHTML = `<div id="super"><span></span><i></i></div><div id="whiteout"></div>
 <button id="homeward">返回树下</button>
 <button id="skip">跳过片头</button>
 <div id="cosmos-bar" aria-live="polite"><span id="cosmos-hint">轻触相片与礼盒 · 双击夜空放烟花</span><button id="gather-btn" type="button">✦ 聚成圣诞树</button></div>
 <dialog id="lantern" aria-label="冬夜漫游"><header><div><small class="lantern-kicker">WINTER NIGHT</small><b>冬夜漫游</b></div><button aria-label="关闭" id="fold">×</button></header>
 <section><h3>树与星空</h3><div id="palette"></div></section>
 <section><h3>窗外的城市</h3><div id="places"></div><div id="walk"><button id="fly">飞越地标</button><button id="card">城市来信</button></div></section>
 <section><h3>雪量</h3><div id="flakes"></div></section>
 <section class="lantern-size"><div class="lantern-size__head"><h3>树的大小</h3><span id="lantern-size-val">100%</span></div><input id="lantern-size" type="range" min="75" max="118" step="1" value="100" aria-label="树的大小"></section>
 <section><h3>树下</h3><div id="play"></div></section>
 <footer><button id="carol"></button><button id="again">重播</button><button id="pen">写贺卡</button></footer></dialog>`;
  document.body.append(wrap);

  const menu = $('lantern');
  const tag = $('super');
  const title = tag.firstChild;
  const sub = tag.lastChild;
  const sizeInput = $('lantern-size');
  const sizeVal = $('lantern-size-val');

  const pieces = [
    ['palette', ['樱雪', '鎏金', '焰火', '经典绿', '星钻'], theme, () => s.theme],
    [
      'places',
      cities,
      (i) => {
        city.selectedIndex = i;
        city.onchange();
      },
      () => s.city,
    ],
    ['flakes', ['无雪', '轻雪', '盛雪', '暴雪'], (i) => setSnow(i), () => s.snowLevel],
  ];

  const nav = $('night-nav');
  let cosmosBtn = $('night-cosmos');
  if (nav && !cosmosBtn) {
    cosmosBtn = document.createElement('button');
    cosmosBtn.id = 'night-cosmos';
    cosmosBtn.type = 'button';
    cosmosBtn.textContent = '✦ 星河';
    cosmosBtn.setAttribute('aria-pressed', 'false');
    cosmosBtn.setAttribute('aria-label', '展开星河爆炸宇宙');
    if (toolsBtn && toolsBtn.parentNode === nav) nav.insertBefore(cosmosBtn, toolsBtn);
    else nav.append(cosmosBtn);
  }

  function syncCosmosNav() {
    if (!cosmosBtn) return;
    const on = Boolean(s.dispersed);
    cosmosBtn.textContent = on ? '✦ 成树' : '✦ 星河';
    cosmosBtn.setAttribute('aria-pressed', String(on));
    cosmosBtn.setAttribute('aria-label', on ? '聚成圣诞树' : '展开星河爆炸宇宙');
  }

  function sync() {
    for (const [id, , , read] of pieces) {
      Array.from($(id).children).forEach((b, j) => b.setAttribute('aria-pressed', j === read()));
    }
    $('parade').textContent = s.parade ? '收起礼物' : '展开礼物';
    $('walk').hidden = !s.city;
    $('carol').textContent = audio.muted ? '播放平安夜' : '暂停音乐';
    $('burst-btn').textContent = s.dispersed ? '聚成树' : '散作星尘';
    $('silk-btn').textContent = s.fly ? '固定飘带' : '环绕飘带';
    syncCosmosNav();
    if (sizeInput && sizeVal) {
      const pct = Math.round(s.giftSize || 100);
      sizeInput.value = String(pct);
      sizeVal.textContent = pct + '%';
    }
  }

  for (const [id, items, choose] of pieces) {
    items.forEach((name, i) => {
      const b = document.createElement('button');
      b.textContent = name;
      b.onclick = () => {
        choose(i);
        sync();
        if (innerWidth < 750 && id !== 'places') menu.close();
      };
      $(id).append(b);
    });
  }

  function play(label, action, id) {
    const b = document.createElement('button');
    b.textContent = label;
    if (id) b.id = id;
    b.onclick = () => {
      menu.close();
      action();
    };
    $('play').append(b);
  }

  play('冬夜列车', () => {
    s._paradeManual = true;
    s.parade = true;
    post.arrive();
  });
  play(
    '礼物与列车',
    () => {
      s._paradeManual = true;
      s.parade = !s.parade;
    },
    'parade',
  );
  play(
    '许个愿',
    () => {
      post.unlock();
      document.querySelector('.hotspot[data-id="star"]')?.click();
      s.triggerCrownFlash();
    },
    'wish-night',
  );
  play('散作星尘', () => disperse(!s.dispersed), 'burst-btn');
  play('环绕飘带', () => wind.click(), 'silk-btn');
  play('回到正面', () => view.reset());
  if (location.protocol !== 'file:') play('隔空手势', () => $('gesture-btn').click());
  if (photos.length) {
    let i = 0;
    play('照片球', () => post.show(i++ % photos.length, { x: innerWidth * 0.5, y: innerHeight * 0.45 }));
  }

  const admin = params.get('sealed') !== '1';
  $('pen').hidden = !admin;
  $('pen').onclick = () => {
    menu.close();
    document.querySelector('.make-link').click();
  };
  $('again').onclick = () => {
    menu.close();
    replay();
  };
  $('fold').onclick = () => menu.close();
  $('carol').onclick = async () => {
    await setSoundEnabled(audio.muted);
    sync();
  };
  if (params.get('music') === '0') setSoundEnabled(false);

  toolsBtn.onclick = () => {
    sync();
    menu.showModal();
  };
  menu.onclick = (e) => {
    if (e.target === menu) menu.close();
  };

  function setSize(percent) {
    const k = T.MathUtils.clamp(Number(percent) || 100, 75, 118);
    s.giftSize = k;
    if (sizeInput) sizeInput.value = String(Math.round(k));
    if (sizeVal) sizeVal.textContent = Math.round(k) + '%';
  }
  if (sizeInput) {
    sizeInput.oninput = () => setSize(sizeInput.value);
  }
  setSize(params.get('size'));

  let wakeAt = 0, cardAt = 0, trip = null, prior = -1, skipped = false, lastDispersed = null;
  const wake = () => {
    wakeAt = performance.now();
    nav?.classList.remove('sleeping');
  };
  for (const ev of ['focusin', 'keydown', 'pointermove', 'pointerdown', 'touchstart']) {
    window.addEventListener(ev, wake, { passive: true });
  }
  $('skip').onclick = () => {
    skipped = true;
  };
  $('gather-btn').onclick = () => {
    disperse(false);
    sync();
    wake();
    audio.unlock().then(() => audio.uiClick?.()).catch(() => {});
  };
  if (cosmosBtn) {
    cosmosBtn.onclick = () => {
      const next = !s.dispersed;
      audio.unlock().catch(() => {});
      disperse(next);
      sync();
      wake();
      if (!next) audio.uiClick?.();
    };
  }

  function travel(n, card = false) {
    if (!s.city || trip) return;
    menu.close();
    cardAt = 0;
    trip = { start: performance.now(), n, switched: false, card };
    if (s.reducedMotion) trip.start -= 3000;
  }
  $('fly').onclick = () => travel(s.frame);
  $('card').onclick = () => travel(s.frame, true);
  $('homeward').onclick = () => travel(0);

  const aim = new T.Vector3();
  const subtitle = (a, b, alpha) => {
    if (title.textContent !== a) title.textContent = a;
    if (sub.textContent !== b) sub.textContent = b;
    tag.style.opacity = alpha;
  };
  const step = T.MathUtils.smoothstep;

  function frame(f, now, dt) {
    const camera = s.camera;
    if (f > 0 && f < 1) {
      wakeAt = now;
      if (f < 0.3) subtitle('有一颗星星，在路上多走了一会儿。', '', step(f, 0.025, 0.085) * (1 - step(f, 0.214, 0.288)));
      else if (f < 0.63) subtitle('所以，这棵圣诞树也迟到了。', '', step(f, 0.31, 0.36) * (1 - step(f, 0.47, 0.54)));
      else subtitle('我想把这个冬天\n最漂亮的夜晚，送给你。', '', step(f, 0.84, 0.914));
      if (prior < 0.75 && f >= 0.75) audio.sparkle();
    } else if (f === 1) {
      if (prior < 1) {
        wakeAt = now;
        cardAt = s.reducedMotion ? 0 : now + 3000;
        skipped = false;
      }
      const alpha = cardAt ? 1 - step(now, cardAt - 800, cardAt) : 0;
      subtitle('我想把这个冬天\n最漂亮的夜晚，送给你。', '', alpha);
      if (now - wakeAt > 4200 && !nav?.querySelector(':focus-visible')) nav?.classList.add('sleeping');
    }
    const dispNow = Boolean(s.dispersed);
    if (dispNow !== lastDispersed) {
      lastDispersed = dispNow;
      syncCosmosNav();
    }
    $('skip').hidden = !(f > 0.015 && f < 0.95);
    if (
      f === 1 &&
      now - cardAt < 5200 &&
      cardAt &&
      now > cardAt &&
      !trip &&
      !s.cityFocus &&
      !s.dispersed &&
      !document.querySelector('dialog[open]') &&
      !document.querySelector('#last-parcel.ready')
    ) {
      const q = (now - cardAt) / 1000;
      subtitle(
        photos.length ? '轻触彩球看照片 · 双击夜空放烟花' : '轻触挂饰或星河 · 双击夜空放烟花',
        '',
        step(q, 0.38, 1.5) * (1 - step(q, 3.8, 5.1)),
      );
    }
    prior = f;
    if (f === 1 && !s.cityFocus && s.giftSize !== 100) {
      aim.set(0, view.target.y - 0.2, 0);
      camera.position.sub(aim).multiplyScalar(100 / s.giftSize).add(aim);
    }
    if (trip) {
      const u = Math.min(1, (now - trip.start) / 2600);
      const fade = Math.sin(Math.PI * u);
      s.journey = u;
      if (u >= 0.5 && !trip.switched) {
        focusOn(trip.n);
        trip.switched = true;
      }
      const turn = (u < 0.5 ? u : u - 1) * 1.9;
      camera.position.applyAxisAngle(new T.Vector3(0, 1, 0), turn * fade);
      camera.position.multiplyScalar(1 - 0.59 * fade * fade);
      camera.position.y += fade * 3.4;
      camera.lookAt(0, 2.7 - 0.86 * fade, 0);
      $('whiteout').style.opacity = step(fade, 0.69, 0.997);
      if (u === 1) {
        const { n, card } = trip;
        trip = null;
        s.journey = 0;
        if (n && card) openAlbum();
        else if (n) shine(0, 0, n);
        wake();
      }
    }
  }
  return {
    frame,
    travel,
    setSize,
    get skipped() {
      return skipped;
    },
    sync,
  };
}
