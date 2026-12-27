import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const smooth = T.MathUtils.smoothstep;

export function station(s, canvas, audio, fx, data, letter, photos, params) {
  const clicked = new Set();
  const ray = new T.Raycaster();
  const v = new T.Vector3();
  const vec = new T.Vector3();

  const jewel = document.createElement('dialog');
  jewel.id = 'reminisce';
  jewel.innerHTML =
    '<article><small></small><div class="reminisce-frame"><img alt="一张留在树上的照片"></div><p></p><div class="reminisce-actions"><button type="button" class="reminisce-close">收进星光里</button><label class="reminisce-pick" hidden><span>换上我的照片</span><input type="file" accept="image/*" hidden></label></div></article>';
  document.body.append(jewel);
  const pickLabel = jewel.querySelector('.reminisce-pick');
  const pickInput = pickLabel?.querySelector('input');
  let activeCosmosCard = null;

  const cosmosToast = document.createElement('output');
  cosmosToast.id = 'cosmos-toast';
  cosmosToast.setAttribute('aria-live', 'polite');
  cosmosToast.hidden = true;
  document.body.append(cosmosToast);
  let cosmosToastTimer = 0;
  function flashCosmosWhisper(text) {
    if (!text) return;
    cosmosToast.textContent = text;
    cosmosToast.hidden = false;
    cosmosToast.classList.remove('is-show');
    void cosmosToast.offsetWidth;
    cosmosToast.classList.add('is-show');
    clearTimeout(cosmosToastTimer);
    cosmosToastTimer = setTimeout(() => {
      cosmosToast.classList.remove('is-show');
      cosmosToast.hidden = true;
    }, 2400);
  }

  const giftWhispers = [
    '✦ 拆开一颗星河礼盒 · 愿你岁岁常欢愉',
    '✦ 星尘替你藏好了一份冬日好运',
    '✦ 所有的温柔和惊喜，都在向你奔赴',
    '✦ 愿今晚的漫天星光，照亮你明年的每一步',
    '✦ 礼盒里装着一整片不会融化的初雪',
    '✦ 叮咚 · 一份来自星海深处的圣诞祝福',
  ];
  let giftWhisperIdx = 0;

  const notes = [
    '愿你以后每一次赶路，都有人在终点等你。',
    '这一站，雪落得刚刚好。我们慢一点走吧。',
    '想起你笑起来的样子，冬天就没那么冷了。',
    '愿你忙完这一年，有一整天可以安心地发呆。',
    '把今天的快乐装进口袋，留给明天的你。',
    '愿我们下次见面，还能聊到忘记看时间。',
    '车窗外的灯一盏一盏亮起来了。回家吧。',
  ];

  const texture = new T.TextureLoader();
  const faces = [];

  // Crafted crystal-locket photo medallions with double gilt bezel and subtle convex glass dome
  const glassDomeMat = new T.MeshPhysicalMaterial({
    color: '#ffffff',
    roughness: 0.05,
    metalness: 0.02,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    envMapIntensity: 2.4,
  });
  const backingMat = new T.MeshStandardMaterial({
    color: '#d8ad68',
    metalness: 0.9,
    roughness: 0.22,
    envMapIntensity: 2.0,
  });

  photos.forEach((url, i) => {
    const tex = texture.load(url, (t) => {
      const a = t.image.width / t.image.height;
      t.repeat.set(Math.min(1, 1 / a), Math.min(1, a));
      t.offset.set((1 - t.repeat.x) / 2, (1 - t.repeat.y) / 2);
    });
    tex.colorSpace = T.SRGBColorSpace;
    for (let j = i; j < 7; j += photos.length) {
      const ball = s.heroItems.get('ball-' + j);
      if (!ball) continue;
      ball.photo = true;
      const locket = new T.Group();
      const face = new T.Mesh(new T.CircleGeometry(0.148, 48), new T.MeshBasicMaterial({ map: tex }));
      const outerRim = new T.Mesh(new T.TorusGeometry(0.156, 0.011, 10, 48), s.gilt);
      const innerRim = new T.Mesh(new T.TorusGeometry(0.145, 0.005, 8, 48), backingMat);
      innerRim.position.z = 0.004;
      const dome = new T.Mesh(new T.SphereGeometry(0.148, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.42), glassDomeMat);
      dome.rotation.x = Math.PI / 2;
      dome.scale.set(1, 0.28, 1);
      dome.position.z = 0.003;
      const back = new T.Mesh(new T.CircleGeometry(0.154, 32), backingMat);
      back.rotation.y = Math.PI;
      back.position.z = -0.006;
      locket.add(face, outerRim, innerRim, dome, back);
      ball.group.add(locket);
      faces.push(locket);
    }
  });

  // Final keepsake velvet gift box under the tree
  const gift = new T.Group();
  s.scene.add(gift);
  const velvet = new T.MeshPhysicalMaterial({
    color: 0x7b142c,
    roughness: 0.34,
    clearcoat: 0.22,
    sheen: 1,
    sheenRoughness: 0.35,
    sheenColor: 0xf4a898,
    envMapIntensity: 1.15,
  });
  const lid = new T.Group();
  gift.add(lid);
  function box(parent, w, h, d, y, m) {
    const mesh = new T.Mesh(new RoundedBoxGeometry(w, h, d, 3, 0.014), m);
    mesh.position.y = y;
    parent.add(mesh);
    return mesh;
  }
  box(gift, 0.61, 0.43, 0.56, 0.22, velvet);
  box(gift, 0.097, 0.44, 0.566, 0.22, s.gilt);
  box(gift, 0.615, 0.44, 0.089, 0.22, s.gilt);
  box(lid, 0.655, 0.115, 0.6, 0, velvet);
  box(lid, 0.109, 0.12, 0.606, 0, s.gilt);
  box(lid, 0.663, 0.12, 0.092, 0, s.gilt);
  for (const i of [-1, 1]) {
    const bow = new T.Mesh(new T.TorusGeometry(0.093, 0.019, 8, 28), s.gilt);
    bow.position.set(i * 0.086, 0.115, 0);
    bow.rotation.z = i * 0.42;
    bow.scale.y = 0.53;
    lid.add(bow);
  }
  const inner = new T.PointLight(0xffb866, 0, 2.8);
  inner.position.y = 0.69;
  gift.add(inner);
  const note = new T.Mesh(new T.BoxGeometry(0.45, 0.26, 0.021), new T.MeshBasicMaterial({ color: 0xffdfba }));
  gift.add(note);
  gift.visible = false;

  let opened = false, raise = 0, lift = 0, index = 0, origin, closing = false;
  const show = (i, from, train = false) => {
    if (jewel.open) return;
    activeCosmosCard = null;
    if (pickLabel) pickLabel.hidden = true;
    origin = from;
    closing = false;
    const frame = jewel.querySelector('.reminisce-frame');
    const img = jewel.querySelector('img');
    const src = photos[i % photos.length];
    if (frame) frame.hidden = !src;
    img.hidden = !src;
    if (src) img.src = src;
    jewel.querySelector('small').textContent = train ? '冬夜列车 · 第 ' + (i + 1) + ' 站' : '留在树上的时光';
    jewel.querySelector('p').textContent = (src && params.get('caption' + (i % photos.length))) || notes[i % 7];
    jewel.showModal();
    audio.chime(i % 7);
    if (!s.reducedMotion) {
      jewel.animate([transform(from), { transform: 'none', borderRadius: '20px', opacity: 1 }], {
        duration: 780,
        easing: 'cubic-bezier(.16,.75,.23,1)',
      });
    }
  };
  function transform(o) {
    return {
      transform: 'translate(' + (o.x - innerWidth / 2) + 'px,' + (o.y - innerHeight / 2) + 'px) scale(.08)',
      borderRadius: '50%',
      opacity: 0.25,
    };
  }
  async function tuck() {
    if (closing) return;
    closing = true;
    if (!s.reducedMotion) {
      await jewel.animate([{ transform: 'none', opacity: 1 }, transform(origin)], { duration: 430, easing: 'ease-in' }).finished;
    }
    jewel.close();
    activeCosmosCard = null;
    s.trainPause = false;
  }
  jewel.onclick = (e) => {
    if (e.target === jewel || e.target.closest?.('.reminisce-close')) tuck();
  };
  jewel.oncancel = (e) => {
    e.preventDefault();
    tuck();
  };

  async function compressLocalPhoto(file) {
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const maxEdge = 1080;
      const k = Math.min(1, maxEdge / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round((img.naturalWidth || 1) * k));
      c.height = Math.max(1, Math.round((img.naturalHeight || 1) * k));
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#0e1120';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      return c.toDataURL('image/jpeg', 0.88);
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  if (pickInput) {
    pickInput.onchange = async (e) => {
      const file = e.target.files?.[0];
      pickInput.value = '';
      if (!file || !activeCosmosCard) return;
      try {
        const dataUrl = await compressLocalPhoto(file);
        const updated = await s.setCosmosCardPhoto?.(activeCosmosCard.index, dataUrl, activeCosmosCard.caption);
        if (updated) {
          activeCosmosCard = { ...activeCosmosCard, ...updated };
          const img = jewel.querySelector('img');
          const frame = jewel.querySelector('.reminisce-frame');
          if (frame) frame.hidden = false;
          if (img) {
            img.hidden = false;
            img.src = updated.src;
          }
          jewel.querySelector('small').textContent = updated.title;
          audio.unlock().then(() => audio.sparkle?.()).catch(() => {});
          fx.ripple?.({ x: innerWidth * 0.5, y: innerHeight * 0.44, count: 22, colors: themeTrailPalette() });
          flashCosmosWhisper('✦ 已挂进星河相册（仅本地显示）');
        }
      } catch {
        flashCosmosWhisper('这张图片暂时无法读取，换一张试试吧');
      }
    };
  }

  function themeSparkColor() {
    return s.theme === 4 ? '#d8e6ff' : s.theme === 3 || s.theme === 1 ? '#f5cf8e' : s.theme === 2 ? '#b7e6ff' : '#f2c8d8';
  }

  function themeTrailPalette() {
    if (s.theme === 4) return ['#ffffff', '#dceaff', '#a8ccff', '#c9b8ff', '#ffe4b2'];
    if (s.theme === 3) return ['#fff7e2', '#ffd88a', '#f5b858', '#8cf0d8', '#ffe9bc'];
    if (s.theme === 1) return ['#fff7e2', '#ffd88a', '#f5b858', '#fff0d4', '#e8aa54'];
    if (s.theme === 2) return ['#e6f0ff', '#a8d8ff', '#d0b8ff', '#ffd690', '#ffffff'];
    return ['#fff3ec', '#ffd0e2', '#ff9ec2', '#f5cf8e', '#ffffff'];
  }

  function arrive(x, y) {
    s.trainPause = true;
    audio.bell();
    fx.ripple?.({ x, y, count: 20, colors: themeTrailPalette() });
    fx.stardust({ x, y, count: 22, radius: 105 });
    show(index++, { x, y }, true);
  }

  const hint = document.createElement('button');
  hint.id = 'last-parcel';
  hint.textContent = '拆开最后的礼物';
  document.body.append(hint);

  function unlock() {
    if (opened) return;
    opened = true;
    audio.sparkle();
    hint.classList.add('ready');
  }

  function unwrap() {
    if (!opened || s.ending) return;
    s.ending = true;
    hint.classList.remove('ready');
    audio.letter();
    const p = gift.getWorldPosition(v).project(s.camera);
    const sx = (p.x + 1) * innerWidth / 2;
    const sy = (1 - p.y) * innerHeight / 2;
    s.burstAtWorld?.(gift.getWorldPosition(v), '#ffd98e', 0.62);
    fx.ripple?.({ x: sx, y: sy, count: 26, colors: themeTrailPalette() });
    fx.stardust({ x: sx, y: sy, radius: 185, count: 50 });
    setTimeout(() => {
      if (!document.querySelector('dialog[open]')) letter(true);
      else s.ending = false;
    }, s.reducedMotion ? 0 : 810);
  }
  hint.onclick = unwrap;

  function pick(x, y) {
    if (s.cityFocus || s.progress < 1 || s.scatter > 0.2) return false;
    ray.setFromCamera({ x: (x * 2) / innerWidth - 1, y: 1 - (y * 2) / innerHeight }, s.camera);
    if (gift.visible && ray.intersectObject(gift, true).length) {
      unwrap();
      return true;
    }
    if (!s.parade) return false;
    for (const car of s.carriages) {
      car.children[0].getWorldPosition(vec);
      const distance = s.camera.position.distanceTo(vec);
      vec.project(s.camera);
      if (
        distance < s.camera.position.length() + 0.6 &&
        Math.hypot(x - ((1 + vec.x) * innerWidth) / 2, y - ((1 - vec.y) * innerHeight) / 2) < Math.max(25, innerHeight * 0.057)
      ) {
        arrive(x, y);
        return true;
      }
    }
    return false;
  }

  function touch(id) {
    clicked.add(id);
    if (id === 'star' || clicked.size >= 3) unlock();
    s.pulseOrnament?.(id);
    const pt = s.getScreenPoint(id);
    if (pt?.visible) {
      fx.ripple?.({ x: pt.x, y: pt.y, count: 18, colors: themeTrailPalette() });
      fx.sparkles?.({ x: pt.x, y: pt.y, count: 10, color: themeSparkColor() });
    }
    if (photos.length && id.startsWith('ball-')) {
      show(Number(id.split('-')[1]), pt?.visible ? pt : { x: innerWidth / 2, y: innerHeight / 2 });
    }
  }

  function update(dt) {
    for (const f of faces) {
      f.parent.getWorldQuaternion(f.quaternion).invert().multiply(s.camera.quaternion);
      f.position.set(0, 0, 0.167).applyQuaternion(f.quaternion);
    }
    gift.visible = opened && !s.cityFocus && s.progress === 1 && s.scatter < 0.15;
    hint.hidden = !gift.visible || !!document.querySelector('dialog[open]');
    if (!gift.visible) return;
    raise = s.reducedMotion ? 1 : Math.min(1, raise + dt * 1.24);
    lift = T.MathUtils.lerp(lift, s.ending ? 1 : 0, s.reducedMotion ? 1 : 1 - Math.exp(-8 * dt));
    const a = Math.atan2(s.camera.position.x, s.camera.position.z);
    gift.position.set(
      2.54 * Math.sin(a) * s.world.scale.x,
      0.23 + (s.reducedMotion ? 0 : 0.032 * Math.cos(s.time * 2)),
      2.48 * Math.cos(a) * s.world.scale.z,
    );
    gift.rotation.y = a - 0.21;
    gift.scale.setScalar(0.75 * smooth(raise, 0, 1));
    inner.intensity = 1.25 + lift * 3;
    lid.position.y = 0.465 + 0.56 * lift;
    lid.rotation.z = -0.32 * lift;
    note.position.y = 0.245 + 0.47 * lift;
    note.visible = lift > 0.24;
    hint.style.left = '';
    hint.style.bottom = '';
  }

  // Smooth magical fingertip / cursor stardust trail & tactile 3D particle parting (p6 feel)
  let lastTrailAt = 0;
  let lastTrailPt = null;
  function handleMagicMove(e) {
    if (s.progress < 1 || s.cityFocus) return;
    const x = e.clientX;
    const y = e.clientY;
    const now = e.timeStamp || performance.now();
    if (!lastTrailPt) {
      lastTrailPt = { x, y, t: now };
      s.wand.set((x * 2) / innerWidth - 1, 1 - (y * 2) / innerHeight, 0.72);
      return;
    }
    const dist = Math.hypot(x - lastTrailPt.x, y - lastTrailPt.y);
    if (dist < 2.5) return;
    const dtMs = Math.max(8, now - lastTrailPt.t);
    const speed = Math.min(2.2, dist / dtMs * 14);
    const wandPower = Math.min(1.18, 0.58 + speed * 0.36);
    s.wand.set((x * 2) / innerWidth - 1, 1 - (y * 2) / innerHeight, wandPower);
    if (!s.reducedMotion && now - lastTrailAt >= 18) {
      fx.magicTrail?.({
        fromX: lastTrailPt.x,
        fromY: lastTrailPt.y,
        x,
        y,
        speed,
        colors: themeTrailPalette(),
      });
      lastTrailAt = now;
      lastTrailPt = { x, y, t: now };
    }
  }
  function handleMagicDown(e) {
    if (s.progress < 1 || s.cityFocus) return;
    const x = e.clientX;
    const y = e.clientY;
    lastTrailPt = { x, y, t: e.timeStamp || performance.now() };
    s.wand.set((x * 2) / innerWidth - 1, 1 - (y * 2) / innerHeight, 0.96);
    if (!s.reducedMotion) {
      fx.magicTrail?.({ fromX: x, fromY: y, x, y, speed: 0.75, colors: themeTrailPalette() });
    }
  }
  function clearMagicTrail() {
    lastTrailPt = null;
  }
  canvas.addEventListener('pointermove', handleMagicMove);
  canvas.addEventListener('pointerdown', handleMagicDown);
  canvas.addEventListener('pointerup', clearMagicTrail);
  canvas.addEventListener('pointercancel', clearMagicTrail);
  canvas.addEventListener('pointerleave', clearMagicTrail);

  const showCosmosCard = (card) => {
    if (!card || jewel.open) return;
    activeCosmosCard = card;
    if (pickLabel) pickLabel.hidden = false;
    s.pulseCosmosPolaroid?.(card.index, card.worldPos);
    const from = { x: card.x ?? innerWidth / 2, y: card.y ?? innerHeight * 0.45 };
    origin = from;
    closing = false;
    const frame = jewel.querySelector('.reminisce-frame');
    const img = jewel.querySelector('img');
    if (frame) frame.hidden = !card.src;
    img.hidden = !card.src;
    if (card.src) img.src = card.src;
    jewel.querySelector('small').textContent = card.title || '星河记忆';
    jewel.querySelector('p').textContent = card.caption || notes[(card.index || 0) % 7];
    jewel.showModal();
    audio.chime((card.index || 0) % 7);
    fx.ripple?.({ x: from.x, y: from.y, count: 22, colors: themeTrailPalette() });
    fx.stardust({ x: from.x, y: from.y, count: 22, radius: 120 });
    if (!s.reducedMotion) {
      jewel.animate([transform(from), { transform: 'none', borderRadius: '20px', opacity: 1 }], {
        duration: 740,
        easing: 'cubic-bezier(.16,.75,.23,1)',
      });
    }
  };

  const touchCosmosObject = (hit) => {
    if (!hit) return;
    s.pulseCosmosObject?.(hit);
    const sx = hit.x ?? innerWidth * 0.5;
    const sy = hit.y ?? innerHeight * 0.5;
    fx.ripple?.({
      x: sx,
      y: sy,
      count: hit.kind === 'gift' ? 26 : 18,
      color: hit.color,
      radius: hit.kind === 'gift' ? 22 : 14,
    });
    fx.sparkles?.({ x: sx, y: sy, count: hit.kind === 'gift' ? 14 : 9, color: hit.color || themeSparkColor() });
    if (hit.kind === 'gift') {
      audio.sparkle?.();
      flashCosmosWhisper(giftWhispers[giftWhisperIdx++ % giftWhispers.length]);
    } else if (hit.kind === 'bell') {
      audio.bell?.();
      flashCosmosWhisper('✦ 叮铃 · 星河里的金铃为你响起');
    } else {
      audio.chime?.(((hit.index || 0) + (hit.batchIdx || 0) * 2) % 7);
    }
  };

  return {
    update,
    pick,
    touch,
    arrive: () => arrive(innerWidth / 2, innerHeight * 0.82),
    unlock,
    show,
    showCosmosCard,
    touchCosmosObject,
    themeTrailPalette,
  };
}
