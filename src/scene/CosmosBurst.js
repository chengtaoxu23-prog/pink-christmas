import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const TAU = Math.PI * 2;
const smooth = T.MathUtils.smoothstep;

const DEFAULT_CARDS = [
  {
    title: '星光宇宙 · 01',
    handwriting: 'Merry Christmas',
    caption: '愿漫天星光炸开的时候，每一颗闪亮的星尘都奔向你。',
    kind: 'tree',
    bg: ['#081028', '#172957', '#2f457e'],
    accent: '#9ee7ff',
    warm: '#ffd48a',
  },
  {
    title: '极光冬夜 · 02',
    handwriting: 'Aurora Wish',
    caption: '把一整片冬夜极光折进相纸里，愿你的明年自由又炽热。',
    kind: 'aurora',
    bg: ['#051522', '#0b3844', '#1b5f5c'],
    accent: '#7cf5d6',
    warm: '#ffe09e',
  },
  {
    title: '平安夜来信 · 03',
    handwriting: 'Silent Night',
    caption: '雪落下来的时候，世界很安静，只有灯火和你都很温柔。',
    kind: 'snowhills',
    bg: ['#0d1024', '#1e2447', '#393259'],
    accent: '#dce6ff',
    warm: '#ffcf86',
  },
  {
    title: '金色铃音 · 04',
    handwriting: 'Warm Glow',
    caption: '听见冬夜的铃声响起，就知道所有好事情都在赶来的路上。',
    kind: 'bells',
    bg: ['#1b0d14', '#3b1821', '#692a24'],
    accent: '#ffe3a8',
    warm: '#ff9d5c',
  },
  {
    title: '雪夜列车 · 05',
    handwriting: 'Next Station',
    caption: '穿越风雪与星河的冬夜列车，终点站永远写着你的名字。',
    kind: 'train',
    bg: ['#091224', '#162744', '#2a3c59'],
    accent: '#ffd48a',
    warm: '#9bd8ff',
  },
  {
    title: '迟到的星光 · 06',
    handwriting: 'For You',
    caption: '有些星光在路上多走了一会儿，只为在今晚最亮地遇见你。',
    kind: 'starburst',
    bg: ['#0b0c22', '#201e4a', '#3d2d66'],
    accent: '#e8d8ff',
    warm: '#ffd68c',
  },
];

function drawDefaultPolaroidArt(card, idx) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 620;
  const ctx = c.getContext('2d');

  // Warm ivory Polaroid paper frame with delicate vignette
  const paper = ctx.createLinearGradient(0, 0, 512, 620);
  paper.addColorStop(0, '#fffcf6');
  paper.addColorStop(1, '#f4ead8');
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, 512, 620);

  // Subtle gold hairline around outer edge
  ctx.strokeStyle = 'rgba(218, 182, 124, 0.35)';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 504, 612);

  // Photo window (top square-ish inset)
  const px = 32;
  const py = 34;
  const pw = 448;
  const ph = 448;
  ctx.save();
  ctx.beginPath();
  ctx.rect(px, py, pw, ph);
  ctx.clip();

  const sky = ctx.createLinearGradient(px, py, px, py + ph);
  sky.addColorStop(0, card.bg[0]);
  sky.addColorStop(0.58, card.bg[1]);
  sky.addColorStop(1, card.bg[2]);
  ctx.fillStyle = sky;
  ctx.fillRect(px, py, pw, ph);

  // Deterministic pseudo-random per card
  let seed = 4219 + idx * 911;
  const rnd = () => (((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0)) / 4294967296);

  // Soft ambient aurora/nebula wash
  for (let i = 0; i < 3; i++) {
    const gx = px + (0.18 + 0.64 * rnd()) * pw;
    const gy = py + (0.15 + 0.55 * rnd()) * ph;
    const gr = 120 + 130 * rnd();
    const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
    g.addColorStop(0, i % 2 ? card.accent + '66' : card.warm + '55');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(px, py, pw, ph);
  }

  // Scene-specific iconic winter motif
  if (card.kind === 'aurora') {
    for (let k = 0; k < 4; k++) {
      ctx.beginPath();
      ctx.moveTo(px - 20, py + 140 + k * 28);
      for (let x = 0; x <= pw + 40; x += 24) {
        const y = py + 150 + k * 24 + Math.sin(x * 0.018 + k * 1.4) * 44 - x * 0.14;
        ctx.lineTo(px + x - 20, y);
      }
      ctx.strokeStyle = k % 2 ? 'rgba(110, 255, 222, 0.36)' : 'rgba(255, 226, 152, 0.24)';
      ctx.lineWidth = 26 - k * 4;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    // Snowy mountain silhouettes
    ctx.fillStyle = 'rgba(7, 15, 30, 0.85)';
    ctx.beginPath();
    ctx.moveTo(px, py + ph);
    ctx.lineTo(px + 95, py + ph - 115);
    ctx.lineTo(px + 185, py + ph - 55);
    ctx.lineTo(px + 315, py + ph - 148);
    ctx.lineTo(px + pw, py + ph - 65);
    ctx.lineTo(px + pw, py + ph);
    ctx.closePath();
    ctx.fill();
  } else if (card.kind === 'tree') {
    const cx = px + pw * 0.5;
    // Sparkling spiral Christmas tree
    for (let i = 0; i < 160; i++) {
      const t = i / 160;
      const y = py + 84 + t * 300;
      const spread = 12 + t * 124;
      const x = cx + Math.sin(t * 28) * spread * (0.4 + 0.6 * rnd());
      const r = 1.6 + rnd() * 4.2;
      ctx.fillStyle = i % 3 === 0 ? '#fff6dc' : i % 3 === 1 ? '#b7e3ff' : '#ffd285';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.fill();
    }
    // Spiral gold ribbon
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const t = i / 80;
      const x = cx + Math.sin(t * 15) * (8 + t * 116);
      const y = py + 86 + t * 296;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(255, 228, 165, 0.72)';
    ctx.lineWidth = 3.2;
    ctx.stroke();
    // Top star
    const sg = ctx.createRadialGradient(cx, py + 74, 0, cx, py + 74, 48);
    sg.addColorStop(0, '#ffffff');
    sg.addColorStop(0.3, '#ffe7a6');
    sg.addColorStop(1, 'rgba(255,220,140,0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(cx, py + 74, 48, 0, TAU);
    ctx.fill();
  } else if (card.kind === 'snowhills') {
    ctx.fillStyle = 'rgba(220, 232, 255, 0.16)';
    ctx.beginPath();
    ctx.ellipse(px + 130, py + ph + 20, 260, 125, -0.06, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 236, 200, 0.12)';
    ctx.beginPath();
    ctx.ellipse(px + 340, py + ph + 35, 240, 115, 0.08, 0, TAU);
    ctx.fill();
    // Warm cabin window lights
    ctx.fillStyle = '#ffd784';
    ctx.fillRect(px + 205, py + 322, 14, 18);
    ctx.fillRect(px + 226, py + 322, 14, 18);
    const wg = ctx.createRadialGradient(px + 222, py + 330, 2, px + 222, py + 330, 86);
    wg.addColorStop(0, 'rgba(255, 214, 128, 0.52)');
    wg.addColorStop(1, 'rgba(255, 214, 128, 0)');
    ctx.fillStyle = wg;
    ctx.fillRect(px + 120, py + 230, 210, 200);
  } else if (card.kind === 'bells') {
    for (const [bx, by, rot] of [[px + 186, py + 240, -0.26], [px + 266, py + 252, 0.28]]) {
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(rot);
      const bg = ctx.createLinearGradient(-44, -50, 44, 50);
      bg.addColorStop(0, '#fff2c2');
      bg.addColorStop(0.5, '#e6ae54');
      bg.addColorStop(1, '#8c5114');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(0, -56);
      ctx.bezierCurveTo(38, -50, 42, 14, 56, 48);
      ctx.lineTo(-56, 48);
      ctx.bezierCurveTo(-42, 14, -38, -50, 0, -56);
      ctx.fill();
      ctx.fillStyle = '#ffe59c';
      ctx.beginPath();
      ctx.arc(0, 52, 12, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
  } else if (card.kind === 'train') {
    // Glowing golden skyline reflection & train beam
    const beam = ctx.createRadialGradient(px + 290, py + 326, 4, px + 290, py + 326, 140);
    beam.addColorStop(0, 'rgba(255, 232, 165, 0.85)');
    beam.addColorStop(0.35, 'rgba(255, 198, 108, 0.28)');
    beam.addColorStop(1, 'rgba(255, 180, 90, 0)');
    ctx.fillStyle = beam;
    ctx.fillRect(px, py + 180, pw, 270);
    ctx.fillStyle = 'rgba(12, 20, 38, 0.9)';
    ctx.fillRect(px + 82, py + 308, 210, 56);
    ctx.fillStyle = '#ffe4a2';
    for (let w = 0; w < 5; w++) ctx.fillRect(px + 100 + w * 34, py + 320, 20, 18);
  } else {
    // Radiant crystal starburst
    const cx = px + pw * 0.5;
    const cy = py + ph * 0.48;
    for (let r = 0; r < 12; r++) {
      const a = (r / 12) * TAU;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * 165, cy + Math.sin(a) * 165);
      ctx.strokeStyle = r % 2 ? 'rgba(255, 224, 158, 0.42)' : 'rgba(186, 220, 255, 0.42)';
      ctx.lineWidth = r % 2 ? 4 : 2.5;
      ctx.stroke();
    }
    const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, 90);
    core.addColorStop(0, '#ffffff');
    core.addColorStop(0.35, card.accent + 'aa');
    core.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(cx, cy, 90, 0, TAU);
    ctx.fill();
  }

  // Sparkling diamond stars & bokeh dots inside the photo
  for (let i = 0; i < 65; i++) {
    const sx = px + rnd() * pw;
    const sy = py + rnd() * ph;
    const sr = 0.8 + Math.pow(rnd(), 2.8) * 5.2;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 246, 224, 0.92)' : i % 3 === 1 ? 'rgba(186, 224, 255, 0.85)' : 'rgba(255, 212, 138, 0.85)';
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, TAU);
    ctx.fill();
    if (sr > 3.6) {
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(sx - sr * 3.4, sy);
      ctx.lineTo(sx + sr * 3.4, sy);
      ctx.moveTo(sx, sy - sr * 3.4);
      ctx.lineTo(sx, sy + sr * 3.4);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Inner thin border around photo inset
  ctx.strokeStyle = 'rgba(30, 24, 18, 0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(px, py, pw, ph);

  // Elegant Polaroid bottom margin caption
  ctx.fillStyle = '#4e3c2f';
  ctx.font = 'italic 400 34px "Cormorant Garamond", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(card.handwriting, 256, 548);

  const dataUrl = c.toDataURL('image/jpeg', 0.90);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return { tex, dataUrl };
}

function makeUserPolaroidTexture(img, label) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 620;
  const ctx = c.getContext('2d');

  const paper = ctx.createLinearGradient(0, 0, 512, 620);
  paper.addColorStop(0, '#fffdf8');
  paper.addColorStop(1, '#f4ead8');
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, 512, 620);

  const px = 30;
  const py = 32;
  const pw = 452;
  const ph = 452;

  ctx.save();
  ctx.beginPath();
  ctx.rect(px, py, pw, ph);
  ctx.clip();
  const iw = img.naturalWidth || img.width || 1;
  const ih = img.naturalHeight || img.height || 1;
  const scale = Math.max(pw / iw, ph / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  ctx.drawImage(img, px + (pw - dw) * 0.5, py + (ph - dh) * 0.5, dw, dh);
  ctx.restore();

  ctx.strokeStyle = 'rgba(40, 30, 22, 0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(px, py, pw, ph);

  ctx.fillStyle = '#4a392d';
  ctx.font = '400 26px "Songti SC", "Cormorant Garamond", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const shortLabel = (label || 'Merry Christmas').slice(0, 18);
  ctx.fillText(shortLabel, 256, 550);

  const dataUrl = c.toDataURL('image/jpeg', 0.90);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return { tex, dataUrl };
}

function buildGiftGeometry(bodyHex, lidHex, ribbonHex) {
  const parts = [];
  function push(geo, x, y, z, hex, rx = 0, ry = 0, rz = 0) {
    geo.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x, y, z);
    const nonIdx = geo.index ? geo.toNonIndexed() : geo;
    const col = new T.Color(hex);
    const n = nonIdx.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) col.toArray(arr, i * 3);
    nonIdx.setAttribute('color', new T.BufferAttribute(arr, 3));
    parts.push(nonIdx);
  }
  push(new RoundedBoxGeometry(0.96, 0.84, 0.96, 2, 0.045), 0, -0.06, 0, bodyHex);
  push(new RoundedBoxGeometry(1.06, 0.23, 1.06, 2, 0.04), 0, 0.42, 0, lidHex);
  // Crisp satin cross-ribbons
  push(new RoundedBoxGeometry(0.19, 0.88, 1.01, 1, 0.02), 0, -0.06, 0, ribbonHex);
  push(new RoundedBoxGeometry(1.01, 0.88, 0.19, 1, 0.02), 0, -0.06, 0, ribbonHex);
  push(new RoundedBoxGeometry(0.21, 0.26, 1.09, 1, 0.02), 0, 0.42, 0, ribbonHex);
  push(new RoundedBoxGeometry(1.09, 0.26, 0.21, 1, 0.02), 0, 0.42, 0, ribbonHex);
  // Sculpted double-loop bow + center knot
  for (const side of [-1, 1]) {
    const loop = new T.TorusGeometry(0.20, 0.048, 6, 16);
    loop.scale(1.18, 0.68, 1.0);
    push(loop, side * 0.17, 0.64, 0, ribbonHex, 0.12, 0, side * 0.44);
  }
  push(new T.SphereGeometry(0.095, 8, 6), 0, 0.58, 0, ribbonHex);
  return mergeGeometries(parts);
}

function buildBellGeometry() {
  const parts = [];
  function push(geo, x, y, z) {
    geo.translate(x, y, z);
    parts.push(geo.index ? geo.toNonIndexed() : geo);
  }
  const profile = [
    [0.22, -0.18], [0.25, -0.17], [0.23, -0.12], [0.18, -0.04],
    [0.16, 0.06], [0.14, 0.16], [0.09, 0.23], [0.03, 0.26], [0, 0.265],
  ].map(([x, y]) => new T.Vector2(x, y));
  push(new T.LatheGeometry(profile, 22), 0, 0, 0);
  push(new T.SphereGeometry(0.068, 10, 8), 0, -0.19, 0);
  push(new T.TorusGeometry(0.048, 0.015, 6, 14), 0, 0.30, 0);
  return mergeGeometries(parts);
}

function buildStar8Geometry() {
  const shape = new T.Shape();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU;
    const r = i % 2 === 0 ? (i % 4 === 0 ? 0.34 : 0.22) : 0.095;
    if (i === 0) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  shape.closePath();
  const g = new T.ExtrudeGeometry(shape, {
    depth: 0.07,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  g.center();
  return g;
}

function buildCrystalDropGeometry() {
  const g = new T.OctahedronGeometry(0.22, 0);
  g.scale(0.68, 1.52, 0.68);
  return g;
}

export function cosmosBurst(s) {
  let seed = 20261226;
  const rnd = () => (((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0)) / 4294967296);

  const root = new T.Group();
  root.visible = false;
  s.scene.add(root);

  // Smooth parallax vector driven by pointer/touch movement
  const parallax = new T.Vector2(0, 0);
  const parallaxTarget = new T.Vector2(0, 0);

  /* ------------------------------------------------------------------ */
  /* 1. Sweeping 3D Aurora & Galactic Light Streams (matches p9.jpg!)   */
  /*    Crisp emerald-cyan + warm gold / ice-violet volumetric ribbons  */
  /* ------------------------------------------------------------------ */
  const STREAM_COUNT = 8;
  const STREAM_SEGS = 96;
  const sPos = [];
  const sUv = [];
  const sMeta = []; // x=streamId, y=seedA, z=seedB
  const sIdx = [];

  for (let k = 0; k < STREAM_COUNT; k++) {
    const sA = rnd();
    const sB = rnd();
    const baseV = sPos.length / 3;
    const isCenterSpiral = k >= STREAM_COUNT - 2;
    for (let i = 0; i <= STREAM_SEGS; i++) {
      const u = i / STREAM_SEGS;
      let cx, cy, cz, w;
      if (isCenterSpiral) {
        // Delicate golden/silver tree-memory spiral rising gracefully through center (p9!)
        const turns = 4.8;
        const a = u * turns * TAU + (k % 2) * Math.PI;
        const rad = 2.55 * Math.pow(1 - u, 0.84) + 0.14;
        cx = Math.cos(a) * rad;
        cy = 0.55 + u * 5.05 + 0.10 * Math.sin(u * 14.0);
        cz = Math.sin(a) * rad;
        w = 0.044 * (1 - u * 0.45);
      } else {
        // 6 sculpted sweeping aurora ribbons arcing across the deep dark cosmos (exact p9 emerald-cyan diagonal sweep!)
        const lane = k / (STREAM_COUNT - 2);
        const dir = k % 2 === 0 ? 1 : -1;
        const spanX = -11.5 + u * 23.0;
        const arc = Math.sin(u * Math.PI);
        const diagY = dir > 0 ? (6.6 - u * 5.0) : (1.5 + u * 4.8);
        cx = spanX * 0.72 + Math.sin(u * 4.2 + k * 1.4) * 1.35;
        cy = diagY + (lane - 0.5) * 2.2 + Math.sin(u * 5.4 + sA * TAU) * 0.92;
        cz = -2.2 - 3.6 * lane + Math.cos(u * 3.6 + k * 1.1) * 1.85;
        w = (0.38 + 0.64 * arc) * (0.72 + 0.45 * sA);
      }

      for (let j = 0; j < 2; j++) {
        const side = j === 0 ? -1 : 1;
        sPos.push(cx, cy + side * w * 0.5, cz + side * w * 0.16);
        sUv.push(u, j);
        sMeta.push(isCenterSpiral ? -1.0 : k, sA, sB);
      }
      if (i > 0) {
        const cur = baseV + i * 2;
        const prev = cur - 2;
        sIdx.push(prev, prev + 1, cur, prev + 1, cur + 1, cur);
      }
    }
  }

  const streamGeo = new T.BufferGeometry();
  streamGeo.setAttribute('position', new T.Float32BufferAttribute(sPos, 3));
  streamGeo.setAttribute('uv', new T.Float32BufferAttribute(sUv, 2));
  streamGeo.setAttribute('aMeta', new T.Float32BufferAttribute(sMeta, 3));
  streamGeo.setIndex(sIdx);

  const streamUniforms = {
    uTime: { value: 0 },
    uAmt: { value: 0 },
    uTheme: { value: 4 },
    uParallax: { value: parallax },
  };
  const auroraStreams = new T.Mesh(
    streamGeo,
    new T.ShaderMaterial({
      uniforms: streamUniforms,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      vertexShader: `
        attribute vec3 aMeta;
        uniform float uTime, uAmt;
        uniform vec2 uParallax;
        varying vec2 vUv;
        varying vec3 vMeta;
        varying float vDepthFade;
        void main() {
          vUv = uv;
          vMeta = aMeta;
          vec3 p = position;
          float isSpiral = step(aMeta.x, -0.5);
          // Graceful expansion from tree heart outward during scatter
          float expand = smoothstep(0.0, 0.92, uAmt);
          float twist = (1.0 - expand) * 2.8;
          p.xz = mat2(cos(twist), sin(twist), -sin(twist), cos(twist)) * p.xz;
          p = mix(vec3(0.0, 3.0, 0.0) + p * 0.12, p, expand);

          // Organic living flow wave
          float wave = sin(uv.x * 8.0 - uTime * (0.75 + 0.35 * aMeta.y) + aMeta.z * 12.0);
          p.y += wave * (isSpiral > 0.5 ? 0.04 : 0.28);
          p.x += cos(uv.x * 5.0 + uTime * 0.55 + aMeta.y * 9.0) * (isSpiral > 0.5 ? 0.03 : 0.22);
          p.xy += uParallax * (isSpiral > 0.5 ? 0.25 : 0.65);

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vDepthFade = smoothstep(2.2, 5.8, -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform float uTime, uAmt, uTheme;
        varying vec2 vUv;
        varying vec3 vMeta;
        varying float vDepthFade;
        void main() {
          float u = vUv.x;
          float v = abs(vUv.y * 2.0 - 1.0);
          float isSpiral = step(vMeta.x, -0.5);
          float isDiamond = step(3.5, uTheme);
          float isGreen = step(2.5, uTheme) * (1.0 - isDiamond);

          float ends = smoothstep(0.0, 0.14, u) * (1.0 - smoothstep(0.84, 1.0, u));
          float core = exp(-v * v * (isSpiral > 0.5 ? 18.0 : 9.0));
          float mist = exp(-v * 2.8) * 0.42 * (1.0 - smoothstep(0.62, 1.0, v));

          float flow = 0.62 + 0.38 * sin(u * 26.0 - uTime * 1.9 + vMeta.y * 18.0)
                     * (0.7 + 0.3 * cos(u * 48.0 + uTime * 2.4 + vMeta.z * 9.0));
          float sparkles = pow(0.5 + 0.5 * sin(u * 120.0 - uTime * 3.8 + v * 12.0 + vMeta.x * 5.0), 8.0);

          // Saturated jewel-toned aurora ribbons against deep dark cosmos (p9 signature emerald-teal & ice-cyan glow!)
          vec3 greenAurora = mix(vec3(0.02, 0.88, 0.68), vec3(0.18, 1.18, 0.90), core);
          greenAurora = mix(greenAurora, vec3(1.15, 0.84, 0.34), step(0.74, vMeta.y) * 0.42 + sparkles * 0.55);

          vec3 diamondAurora = mix(vec3(0.06, 0.74, 1.18), vec3(0.32, 0.96, 1.24), core);
          diamondAurora = mix(diamondAurora, vec3(0.16, 1.05, 0.88), 0.48 * (0.5 + 0.5 * sin(u * 5.0 + uTime * 0.4 + vMeta.x)));
          diamondAurora = mix(diamondAurora, vec3(0.86, 0.64, 1.24), step(0.68, vMeta.y) * 0.36 + sparkles * 0.42);

          vec3 warmRoseAurora = mix(vec3(0.06, 0.86, 0.74), vec3(0.98, 0.62, 0.76), core);

          vec3 col = isDiamond > 0.5 ? diamondAurora : isGreen > 0.5 ? greenAurora : warmRoseAurora;
          if (isSpiral > 0.5) {
            col = mix(vec3(1.16, 0.86, 0.42), vec3(0.74, 0.92, 1.24), isDiamond * 0.45);
          }

          float strength = isSpiral > 0.5 ? 0.50 : 0.38;
          float intensity = (core * 0.88 + mist * 0.75) * ends * flow * strength * vDepthFade * smoothstep(0.05, 0.65, uAmt);
          intensity += sparkles * core * ends * 0.28 * uAmt * vDepthFade;
          if (intensity < 0.002) discard;
          gl_FragColor = vec4(col * intensity, clamp(intensity, 0.0, 1.0));
        }
      `,
    }),
  );
  auroraStreams.frustumCulled = false;
  auroraStreams.renderOrder = 6;
  root.add(auroraStreams);

  /* ------------------------------------------------------------------ */
  /* 2. Central Cosmic Energy Core & Top Star Remnant (p1 / p9 anchor)  */
  /* ------------------------------------------------------------------ */
  const coreUniforms = {
    uTime: { value: 0 },
    uAmt: { value: 0 },
    uTheme: { value: 4 },
  };
  const energyCore = new T.Mesh(
    new T.PlaneGeometry(1, 1),
    new T.ShaderMaterial({
      uniforms: coreUniforms,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: T.AdditiveBlending,
      vertexShader: `
        varying vec2 q;
        uniform float uAmt;
        void main() {
          q = uv * 2.0 - 1.0;
          vec4 mv = modelViewMatrix * vec4(0.0, 3.25, -0.35, 1.0);
          float sz = mix(1.0, 3.45, smoothstep(0.0, 0.85, uAmt));
          mv.xy += q * sz;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying vec2 q;
        uniform float uTime, uAmt, uTheme;
        void main() {
          float r = length(q);
          if (r > 1.0) discard;
          float isDiamond = step(3.5, uTheme);
          float pulse = 0.90 + 0.10 * sin(uTime * 2.2);
          // Restrained luminous cosmic anchor (~24% lower exposure so central Polaroids & gifts stay crisp & 3D)
          vec2 lowQ = q - vec2(0.0, -0.34);
          float rLow = length(lowQ);
          float lowHearth = exp(-rLow * rLow * 12.5) * 0.19 + exp(-rLow * 6.0) * 0.085;

          vec2 topQ = q - vec2(0.0, 0.44);
          float rTop = length(topQ);
          float topStar = exp(-rTop * rTop * 460.0) * 1.42
                        + exp(-abs(topQ.y) * 124.0 - rTop * 7.0) * 0.68
                        + exp(-abs(topQ.x) * 124.0 - rTop * 7.0) * 0.68
                        + exp(-abs(topQ.x - topQ.y) * 128.0 - rTop * 9.5) * 0.28
                        + exp(-abs(topQ.x + topQ.y) * 128.0 - rTop * 9.5) * 0.28
                        + exp(-rTop * 21.0) * 0.17;

          vec3 cWarm = vec3(1.12, 0.82, 0.40);
          vec3 cCool = mix(vec3(0.14, 0.88, 0.78), vec3(0.48, 0.68, 1.22), isDiamond);
          vec3 col = cWarm * (lowHearth * 0.90 + topStar * 0.80)
                   + cCool * (lowHearth * 0.28 + topStar * 0.28);

          float fade = smoothstep(0.12, 0.78, uAmt) * (1.0 - smoothstep(0.72, 1.0, r));
          gl_FragColor = vec4(col * fade * pulse * 0.56, 1.0);
        }
      `,
    }),
  );
  energyCore.frustumCulled = false;
  energyCore.renderOrder = 5;
  root.add(energyCore);

  /* ------------------------------------------------------------------ */
  /* 3. 72 Detailed 3D Floating Gift Boxes (4 styles, InstancedMesh!)   */
  /*    Burgundy-Gold, Emerald-Gold, Warm-Ivory-Crimson, Sapphire-Silver*/
  /* ------------------------------------------------------------------ */
  const GIFT_STYLES = [
    [0x9e1632, 0xb81d3d, 0xf2c878, '绯红丝绒礼盒', '#ff9db8'],
    [0x155942, 0x1d7255, 0xf2c878, '松绿鎏金礼盒', '#86f2cf'],
    [0xe4d5be, 0xeee2ce, 0xb21c36, '象牙缎带礼盒', '#ffe4b4'],
    [0x1f366e, 0x2c4a91, 0xd8e6ff, '星蓝银丝礼盒', '#a8ccff'],
  ];
  const GIFT_PER_STYLE = 18; // 72 luxury 3D gift boxes floating in 3D space!
  const giftMat = new T.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.26,
    metalness: 0.20,
    clearcoat: 0.68,
    clearcoatRoughness: 0.18,
    emissive: new T.Color('#180f0a'),
    emissiveIntensity: 0.18,
    envMapIntensity: 1.48,
  });

  const cosmosPickBounds = new T.Sphere(new T.Vector3(0, 3.6, 0), 18);

  const giftBatches = GIFT_STYLES.map(([b, l, r, label, burstHex], styleIdx) => {
    const mesh = new T.InstancedMesh(buildGiftGeometry(b, l, r), giftMat, GIFT_PER_STYLE);
    mesh.frustumCulled = false;
    mesh.renderOrder = 9;
    mesh.boundingSphere = cosmosPickBounds.clone();
    mesh.userData = { cosmosKind: 'gift', batchIdx: styleIdx, label, burstHex };
    root.add(mesh);

    const items = [];
    for (let i = 0; i < GIFT_PER_STYLE; i++) {
      // Spherical + galactic spiral shell framing the entire viewport with true near/mid/far depth
      const angle = ((i + styleIdx * 0.25) / GIFT_PER_STYLE) * TAU * 2.3 + rnd() * 0.8;
      const layer = i % 3;
      const rad = layer === 0 ? 2.1 + rnd() * 2.4 : layer === 1 ? 4.2 + rnd() * 2.8 : 6.4 + rnd() * 2.8;
      const y = 0.25 + Math.pow(rnd(), 0.86) * 6.8;
      // Avoid parking right on the camera lens or blocking exact center
      const originY = 0.75 + rnd() * 4.4;
      const originR = 0.18 + (1 - (originY - 0.6) / 5.0) * 1.4;
      const originA = angle - 2.2 - rnd() * 1.8;
      items.push({
        origin: new T.Vector3(Math.cos(originA) * originR, originY, Math.sin(originA) * originR),
        target: new T.Vector3(Math.cos(angle) * rad, y, Math.sin(angle) * rad),
        worldPos: new T.Vector3(),
        scale: (0.19 + Math.pow(rnd(), 1.5) * 0.24) * (layer === 2 ? 1.15 : 1.0),
        rot: new T.Vector3(rnd() * TAU, rnd() * TAU, rnd() * TAU),
        spin: new T.Vector3((rnd() - 0.5) * 0.9, (rnd() - 0.5) * 1.1, (rnd() - 0.5) * 0.8),
        phase: rnd() * TAU,
        delay: rnd() * 0.22,
        depthWeight: layer === 0 ? 0.75 : layer === 1 ? 0.50 : 0.30,
        pulse: 0,
      });
    }
    return { mesh, items, label, burstHex };
  });

  /* ------------------------------------------------------------------ */
  /* 4. 84 Luxury 3D Metallic Bells, 8-Point Stars, Crystals & Baubles  */
  /* ------------------------------------------------------------------ */
  const charmSpecs = [
    {
      kind: 'bell',
      label: '星河金铃',
      burstHex: '#ffe29c',
      count: 20,
      geom: buildBellGeometry(),
      mat: new T.MeshPhysicalMaterial({
        color: '#f7c976',
        metalness: 0.92,
        roughness: 0.16,
        clearcoat: 0.8,
        emissive: '#6e4512',
        emissiveIntensity: 0.34,
        envMapIntensity: 2.6,
      }),
      scaleBase: [0.34, 0.22],
    },
    {
      kind: 'star',
      label: '八芒星钻',
      burstHex: '#eef4ff',
      count: 22,
      geom: buildStar8Geometry(),
      mat: new T.MeshPhysicalMaterial({
        color: '#ffdf9a',
        metalness: 0.88,
        roughness: 0.14,
        clearcoat: 1.0,
        emissive: '#946624',
        emissiveIntensity: 0.52,
        envMapIntensity: 2.8,
      }),
      scaleBase: [0.42, 0.34],
    },
    {
      kind: 'crystal',
      label: '极光冰晶',
      burstHex: '#96f0e4',
      count: 22,
      geom: buildCrystalDropGeometry(),
      mat: new T.MeshPhysicalMaterial({
        color: '#c8ecff',
        metalness: 0.35,
        roughness: 0.08,
        clearcoat: 1.0,
        iridescence: 0.85,
        emissive: '#3e78a8',
        emissiveIntensity: 0.48,
        envMapIntensity: 3.0,
      }),
      scaleBase: [0.38, 0.32],
    },
    {
      kind: 'bauble',
      label: '圣诞星球',
      burstHex: '#ffd4a0',
      count: 20,
      geom: new T.SphereGeometry(0.16, 16, 12),
      mat: new T.MeshPhysicalMaterial({
        color: '#f2cb84',
        metalness: 0.84,
        roughness: 0.12,
        clearcoat: 1.0,
        emissive: '#593312',
        emissiveIntensity: 0.30,
        envMapIntensity: 2.4,
      }),
      scaleBase: [0.55, 0.45],
    },
  ];

  const charmBatches = charmSpecs.map((spec, sIdx) => {
    const mesh = new T.InstancedMesh(spec.geom, spec.mat, spec.count);
    mesh.frustumCulled = false;
    mesh.renderOrder = 9;
    mesh.boundingSphere = cosmosPickBounds.clone();
    mesh.userData = { cosmosKind: spec.kind, batchIdx: sIdx, label: spec.label, burstHex: spec.burstHex };
    root.add(mesh);
    const items = [];
    for (let i = 0; i < spec.count; i++) {
      const a = (i / spec.count) * TAU * 1.9 + sIdx * 1.3 + rnd() * 0.7;
      const rad = 1.9 + Math.pow(rnd(), 0.72) * 7.2;
      const y = 0.45 + rnd() * 6.8;
      const originY = 0.8 + rnd() * 4.5;
      const originR = 0.15 + (1 - (originY - 0.6) / 5.0) * 1.35;
      const originA = a - 2.6 - rnd() * 1.6;
      items.push({
        origin: new T.Vector3(Math.cos(originA) * originR, originY, Math.sin(originA) * originR),
        target: new T.Vector3(Math.cos(a) * rad, y, Math.sin(a) * rad),
        worldPos: new T.Vector3(),
        scale: spec.scaleBase[0] + rnd() * spec.scaleBase[1],
        rot: new T.Vector3(rnd() * TAU, rnd() * TAU, rnd() * TAU),
        spin: new T.Vector3((rnd() - 0.5) * 1.2, (rnd() - 0.5) * 1.4, (rnd() - 0.5) * 1.0),
        phase: rnd() * TAU,
        delay: rnd() * 0.24,
        depthWeight: 0.45 + 0.45 * rnd(),
        pulse: 0,
      });
    }
    return { mesh, items, mat: spec.mat, kind: spec.kind, label: spec.label, burstHex: spec.burstHex };
  });

  const interactiveMeshes = [...giftBatches.map((b) => b.mesh), ...charmBatches.map((b) => b.mesh)];

  /* ------------------------------------------------------------------ */
  /* 5. 16 Luminous 3D Floating Polaroid Photo / Greeting Cards (p1/p9) */
  /*    Warm paper border + luminous halo + interactive hover & click!  */
  /* ------------------------------------------------------------------ */
  const defaultArt = DEFAULT_CARDS.map((card, i) => ({
    ...card,
    ...drawDefaultPolaroidArt(card, i),
  }));

  const POLAROID_COUNT = 16;
  const polaroidCardGeom = new RoundedBoxGeometry(0.64, 0.775, 0.022, 2, 0.008);
  const polaroidFaceGeom = new T.PlaneGeometry(0.625, 0.758);
  const polaroidBackMat = new T.MeshStandardMaterial({
    color: '#f2e6d4',
    roughness: 0.62,
    metalness: 0.06,
    emissive: '#4d3a24',
    emissiveIntensity: 0.26,
  });

  const polaroids = [];
  const polaroidHits = [];

  // Curated 3D gallery layout: beautifully framed around the exploded galaxy at varied depths & angles
  const polaroidRing = [
    [-2.65, 4.95, 2.25], [2.55, 5.10, 2.15], [-3.85, 3.15, 1.65], [3.75, 3.28, 1.55],
    [-1.78, 1.92, 3.05], [1.92, 2.02, 2.95], [0.08, 4.45, 2.55], [-0.42, 1.28, 3.45],
    [-4.80, 4.70, -0.75], [4.75, 4.65, -0.85], [-4.55, 1.55, -0.15], [4.45, 1.65, -0.25],
    [-2.40, 3.65, -2.50], [2.55, 3.72, -2.45], [-1.35, 5.75, -1.10], [1.55, 5.65, -1.15],
  ];

  for (let i = 0; i < POLAROID_COUNT; i++) {
    const art = defaultArt[i % defaultArt.length];
    const group = new T.Group();

    const frameMesh = new T.Mesh(polaroidCardGeom, polaroidBackMat);
    group.add(frameMesh);

    const faceMat = new T.MeshBasicMaterial({
      map: art.tex,
      color: new T.Color(0.91, 0.89, 0.87),
    });
    const front = new T.Mesh(polaroidFaceGeom, faceMat);
    front.position.z = 0.0125;
    group.add(front);

    const back = new T.Mesh(polaroidFaceGeom, faceMat);
    back.rotation.y = Math.PI;
    back.position.z = -0.0125;
    group.add(back);

    // Warm radiant luminous halo behind each floating Polaroid card (signature p9 glow, restrained so center never washes out!)
    const haloMat = new T.SpriteMaterial({
      map: s.glowTexture,
      color: '#ffe0a8',
      transparent: true,
      opacity: 0.28,
      blending: T.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
    });
    const halo = new T.Sprite(haloMat);
    halo.scale.set(1.42, 1.58, 1);
    halo.position.z = -0.025;
    group.add(halo);

    // Generous invisible touch hit-target for effortless mobile/iPad/desktop clicking
    const hit = new T.Mesh(
      new T.PlaneGeometry(0.84, 0.98),
      new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false, side: T.DoubleSide }),
    );
    hit.userData.polaroidIndex = i;
    group.add(hit);
    polaroidHits.push(hit);

    const [tx, ty, tz] = polaroidRing[i];
    const oA = (i / POLAROID_COUNT) * TAU;
    const oY = 1.2 + (i % 5) * 0.72;
    const oR = 0.45 + (1 - oY / 5.4) * 1.1;

    root.add(group);
    polaroids.push({
      index: i,
      group,
      front,
      back,
      faceMat,
      halo,
      haloMat,
      hit,
      origin: new T.Vector3(Math.cos(oA) * oR, oY, Math.sin(oA) * oR),
      target: new T.Vector3(tx, ty, tz),
      tilt: new T.Vector3((rnd() - 0.5) * 0.34, (rnd() - 0.5) * 0.46, (rnd() - 0.5) * 0.32),
      phase: rnd() * TAU,
      delay: (i % 6) * 0.036,
      baseScale: 0.80 + (i < 8 ? 0.14 : 0.06) + rnd() * 0.12,
      hover: 0,
      pulse: 0,
      meta: {
        title: art.title,
        caption: art.caption,
        src: art.dataUrl,
        isUser: false,
      },
    });
  }

  let hoveredPolaroid = -1;

  function setPhotos(userPhotos = [], captions = []) {
    if (!Array.isArray(userPhotos) || !userPhotos.length) return;
    userPhotos.forEach((src, photoIdx) => {
      const img = new Image();
      img.onload = () => {
        const cap = captions[photoIdx] || '';
        const { tex } = makeUserPolaroidTexture(img, cap || `时光碎片 · 0${photoIdx + 1}`);
        for (let j = photoIdx; j < POLAROID_COUNT; j += userPhotos.length) {
          const card = polaroids[j];
          card.faceMat.map = tex;
          card.faceMat.needsUpdate = true;
          card.meta = {
            title: `星河记忆 · 0${photoIdx + 1}`,
            caption: cap || DEFAULT_CARDS[j % DEFAULT_CARDS.length].caption,
            src,
            isUser: true,
          };
        }
      };
      img.src = src;
    });
  }

  function setCardPhoto(index, src, caption) {
    return new Promise((resolve) => {
      const card = polaroids[index];
      if (!card || !src) {
        resolve(null);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const nextCaption = typeof caption === 'string' && caption.trim()
          ? caption.trim()
          : card.meta.caption || DEFAULT_CARDS[index % DEFAULT_CARDS.length].caption;
        const label = nextCaption.slice(0, 14) || `星河珍藏 · ${String(index + 1).padStart(2, '0')}`;
        const { tex, dataUrl } = makeUserPolaroidTexture(img, label);
        card.faceMat.map = tex;
        card.faceMat.needsUpdate = true;
        card.pulse = 1;
        card.meta = {
          title: `我的星河相片 · ${String(index + 1).padStart(2, '0')}`,
          caption: nextCaption,
          src: dataUrl,
          rawSrc: src,
          isUser: true,
        };
        resolve({ ...card.meta, index });
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function pulsePolaroid(index) {
    const card = polaroids[index];
    if (card) card.pulse = 1;
  }

  /* ------------------------------------------------------------------ */
  /* 6. 3,800 Cosmic 4-Point Diamond Stars + 140 Foreground Bokeh Orbs  */
  /*    Matches p1 + p8 + p9 immersive near-to-far 3D depth space!      */
  /* ------------------------------------------------------------------ */
  const starPos = [];
  const starAttr = []; // x=kind (0=3D cosmos star, 1=foreground giant bokeh/star), y=size, z=seedA, w=seedB

  // 3,660 deep-to-near 3D space stars & diamond flares
  for (let i = 0; i < 3660; i++) {
    const a = rnd() * TAU;
    const rad = 0.8 + Math.pow(rnd(), 0.62) * 11.8;
    const y = -0.8 + Math.pow(rnd(), 0.84) * 9.8;
    starPos.push(Math.cos(a) * rad, y, Math.sin(a) * rad);
    const isDiamond = i % 5 === 0;
    starAttr.push(isDiamond ? 0.5 : 0.0, isDiamond ? 0.14 + Math.pow(rnd(), 2.4) * 0.42 : 0.032 + Math.pow(rnd(), 3.2) * 0.12, rnd(), rnd());
  }

  // 140 near-lens foreground defocused bokeh circles & radiant diamond flares (p8 & p1!)
  for (let i = 0; i < 140; i++) {
    const x = (rnd() * 2 - 1) * 1.28;
    const y = (rnd() * 2 - 1) * 1.18;
    const zDepth = rnd(); // 0..1 near-to-mid screen depth
    starPos.push(x, y, zDepth);
    const isForegroundStar = i % 3 === 0;
    starAttr.push(isForegroundStar ? 2.0 : 1.0, isForegroundStar ? 0.07 + Math.pow(rnd(), 1.8) * 0.15 : 0.09 + Math.pow(rnd(), 1.6) * 0.24, rnd(), rnd());
  }

  const starGeo = new T.BufferGeometry();
  starGeo.setAttribute('position', new T.Float32BufferAttribute(starPos, 3));
  starGeo.setAttribute('aParam', new T.Float32BufferAttribute(starAttr, 4));

  const starUniforms = {
    uTime: { value: 0 },
    uAmt: { value: 0 },
    uTheme: { value: 4 },
    uScale: { value: 800 },
    uDpr: { value: 1 },
    uParallax: { value: parallax },
    uWand: { value: new T.Vector3(5, 5, 0) },
  };
  const cosmosStars = new T.Points(
    starGeo,
    new T.ShaderMaterial({
      uniforms: starUniforms,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `
        attribute vec4 aParam;
        uniform float uTime, uAmt, uTheme, uScale, uDpr;
        uniform vec2 uParallax;
        uniform vec3 uWand;
        varying vec3 vCol;
        varying float vKind; // 0=spark, 1=diamond star, 2=soft foreground bokeh
        varying float vSpin;
        void main() {
          float k = aParam.x, sz = aParam.y, u = aParam.z, v = aParam.w;
          float isDiamond = step(3.5, uTheme);
          float isGreen = step(2.5, uTheme) * (1.0 - isDiamond);
          float expand = smoothstep(0.0, 0.94, uAmt);
          float twinkle = 0.52 + 0.48 * pow(0.5 + 0.5 * sin(uTime * (1.5 + u * 3.1) + v * 63.0), 3.0);
          vSpin = (u - 0.5) * 0.45 + sin(uTime * 0.45 + v * 10.0) * 0.14;

          vec4 mv;
          float pxSize;
          float alpha = smoothstep(0.04, 0.55, uAmt);

          if (k < 0.8) {
            // World-space 3D cosmic dust & 4-point diamond stars
            vKind = k > 0.25 ? 1.0 : 0.0;
            vec3 target = position;
            float orbit = uTime * (0.04 + 0.05 * u) + (1.0 - expand) * (2.6 + 1.4 * v);
            target.xz = mat2(cos(orbit), sin(orbit), -sin(orbit), cos(orbit)) * target.xz;
            vec3 p = mix(vec3(0.0, 3.0, 0.0) + target * 0.08, target, expand);
            p.y += 0.16 * sin(uTime * (0.7 + 0.6 * v) + u * 31.0);
            p.xy += uParallax * (0.35 + 0.45 * v);
            mv = modelViewMatrix * vec4(p, 1.0);

            vec3 warmGold = mix(vec3(1.18, 0.88, 0.46), vec3(1.10, 1.06, 0.94), u);
            vec3 cyanAura = vec3(0.42, 1.06, 0.94);
            vec3 iceStar  = mix(vec3(0.76, 0.88, 1.32), vec3(1.12, 0.94, 0.66), step(0.58, u));
            vec3 base = isDiamond > 0.5
              ? mix(iceStar, cyanAura, step(0.84, v) * 0.55)
              : isGreen > 0.5
                ? mix(warmGold, cyanAura, step(0.74, v) * 0.62)
                : mix(warmGold, vec3(1.10, 0.74, 0.92), step(0.66, v) * 0.5);

            float power = (vKind > 0.5 ? 1.12 : 0.72) * (0.30 + 0.76 * twinkle) * alpha;
            vCol = base * power;
            pxSize = clamp(sz * uScale / max(0.8, -mv.z), 1.2, vKind > 0.5 ? 64.0 * uDpr : 18.0 * uDpr);
          } else {
            // Screen-anchored foreground lens bokeh orbs & dramatic foreground diamond stars (p8 & p1!)
            vKind = k > 1.5 ? 1.0 : 2.0;
            float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
            float depth = mix(1.45, 4.1, position.z);
            vec2 scr = position.xy;
            scr.x += 0.07 * sin(uTime * (0.32 + 0.25 * u) + v * 20.0) + uParallax.x * (0.16 / depth);
            scr.y += 0.07 * cos(uTime * (0.28 + 0.22 * v) + u * 24.0) + uParallax.y * (0.14 / depth);
            scr *= mix(0.28, 1.0, expand);
            mv = vec4(scr * depth / vec2(projectionMatrix[0][0], projectionMatrix[1][1]), -depth, 1.0);

            vec3 warmOrb = mix(vec3(1.14, 0.84, 0.40), vec3(1.04, 0.98, 0.88), u);
            vec3 coolOrb = mix(vec3(0.56, 0.82, 1.26), vec3(0.22, 1.02, 0.88), step(0.58, u));
            vec3 col = isDiamond > 0.5 ? mix(coolOrb, warmOrb, step(0.66, v)) : mix(warmOrb, coolOrb, step(0.70, v));

            // Keep bokeh airy & transparent near center so Polaroids & gifts pop crisply against dark space
            float edgeBoost = 0.26 + 0.74 * smoothstep(0.28, 0.88, length(scr));
            float gain = vKind > 1.5 ? (0.13 + 0.11 * u) * edgeBoost : (0.92 + 0.55 * twinkle) * (0.45 + 0.55 * edgeBoost);
            vCol = col * gain * alpha;
            pxSize = clamp(sz * uScale / depth, 4.0 * uDpr, vKind > 1.5 ? 48.0 * uDpr : 46.0 * uDpr);
          }

          gl_Position = projectionMatrix * mv;
          // Responsive magical fingertip swirl wave & shimmering wake
          vec2 d = gl_Position.xy / gl_Position.w - uWand.xy;
          d.x *= projectionMatrix[1][1] / projectionMatrix[0][0];
          float touch = exp(-dot(d, d) * 24.0) * uWand.z;
          vec2 swirl = vec2(-d.y, d.x) * 0.62 + d * 0.92;
          gl_Position.xy += swirl * gl_Position.w * touch * 0.68;
          vCol *= 1.0 + touch * 1.95;
          gl_PointSize = pxSize * (1.0 + touch * 0.32);
        }
      `,
      fragmentShader: `
        varying vec3 vCol;
        varying float vKind;
        varying float vSpin;
        void main() {
          vec2 q = gl_PointCoord * 2.0 - 1.0;
          float r = length(q);
          if (r > 1.0) discard;

          if (vKind > 1.5) {
            // Dreamy translucent lens bokeh disc with silky optical edge
            float disc = (1.0 - smoothstep(0.58, 1.0, r)) * (0.55 + 0.45 * smoothstep(0.15, 0.72, r));
            float soft = exp(-r * r * 3.4) * 0.62 + disc * 0.42;
            gl_FragColor = vec4(vCol * soft, 1.0);
            return;
          }

          if (vKind > 0.5) {
            // Crisp radiant 4-point diamond star with subtle diagonal micro-rays (p8!)
            float c = cos(vSpin), sn = sin(vSpin);
            vec2 p = abs(mat2(c, sn, -sn, c) * q);
            float cross4 = exp(-min(p.x, p.y) * 34.0 - r * 3.0) * 1.95;
            float diag4  = exp(-abs(p.x - p.y) * 48.0 - r * 5.4) * 0.36;
            float core   = exp(-r * r * 56.0) * 2.2 + exp(-r * 6.8) * 0.38;
            float alpha  = 1.0 - smoothstep(0.78, 1.0, r);
            gl_FragColor = vec4(vCol * (cross4 + diag4 + core) * alpha, 1.0);
            return;
          }

          // Fine crisp stardust spark
          float spark = exp(-r * r * 14.0) * 1.35 + exp(-r * 4.8) * 0.25;
          gl_FragColor = vec4(vCol * spark * (1.0 - smoothstep(0.75, 1.0, r)), 1.0);
        }
      `,
    }),
  );
  cosmosStars.frustumCulled = false;
  cosmosStars.renderOrder = 11;
  root.add(cosmosStars);

  /* ------------------------------------------------------------------ */
  /* Reusable scratch objects & interactive raycasting API              */
  /* ------------------------------------------------------------------ */
  const dummy = new T.Object3D();
  const tmpPos = new T.Vector3();
  const tmpPos2 = new T.Vector3();

  function pickPolaroid(raycaster) {
    if (!root.visible || (s.scatter || 0) < 0.32) return null;
    const hits = raycaster.intersectObjects(polaroidHits, false);
    if (!hits.length) return null;
    const idx = hits[0].object.userData.polaroidIndex;
    const card = polaroids[idx];
    if (!card) return null;
    card.group.getWorldPosition(tmpPos2);
    const worldPos = tmpPos2.clone();
    tmpPos2.project(s.camera);
    return {
      index: idx,
      title: card.meta.title,
      caption: card.meta.caption,
      src: card.meta.src,
      isUser: card.meta.isUser,
      worldPos,
      x: (tmpPos2.x * 0.5 + 0.5) * s.width,
      y: (-tmpPos2.y * 0.5 + 0.5) * s.height,
    };
  }

  function pickObject(raycaster) {
    if (!root.visible || (s.scatter || 0) < 0.32) return null;
    const hits = raycaster.intersectObjects(interactiveMeshes, false);
    if (!hits.length) return null;
    const first = hits[0];
    const instanceId = first.instanceId;
    if (!Number.isInteger(instanceId)) return null;
    const { cosmosKind, batchIdx, label, burstHex } = first.object.userData || {};
    const batch = cosmosKind === 'gift' ? giftBatches[batchIdx] : charmBatches[batchIdx];
    const item = batch?.items?.[instanceId];
    if (!item) return null;
    const worldPos = item.worldPos.clone();
    tmpPos2.copy(worldPos).project(s.camera);
    return {
      kind: cosmosKind,
      batchIdx,
      index: instanceId,
      label: label || '星河挂饰',
      color: burstHex || '#ffe0a8',
      worldPos,
      x: (tmpPos2.x * 0.5 + 0.5) * s.width,
      y: (-tmpPos2.y * 0.5 + 0.5) * s.height,
    };
  }

  function pulseObject(kind, batchIdx, instanceId) {
    const batch = kind === 'gift' ? giftBatches[batchIdx] : charmBatches[batchIdx];
    const item = batch?.items?.[instanceId];
    if (item) item.pulse = 1;
  }

  function setHoverPolaroid(idx) {
    hoveredPolaroid = Number.isInteger(idx) ? idx : -1;
  }

  function setParallaxTarget(nx, ny) {
    parallaxTarget.set(
      T.MathUtils.clamp(nx, -1, 1),
      T.MathUtils.clamp(ny, -1, 1),
    );
  }

  let lastTime = 0;

  function update(t, p) {
    const dt = Math.min(0.05, Math.max(0.001, t - lastTime));
    lastTime = t;
    const u = s.reducedMotion ? 0 : t;
    const sc = s.scatter || 0;
    const film = s.film ?? 1;
    // Also bloom smoothly during the intro climax burst (f in 0.745..0.955)!
    const climaxPulse =
      !s.reducedMotion && film > 0.742 && film < 0.965 && sc < 0.05
        ? smooth(film, 0.745, 0.815) * (1 - smooth(film, 0.875, 0.960)) * 0.72
        : 0;
    const amt = Math.max(sc, climaxPulse);

    root.visible = amt > 0.01 && !s.cityFocus;
    if (!root.visible) return;

    // Smooth parallax damping
    parallax.lerp(parallaxTarget, s.reducedMotion ? 1 : 1 - Math.exp(-dt * 4.5));

    const theme = s.theme || 0;
    const isDiamond = theme === 4;
    const isGreen = theme === 3;
    const aspect = s.camera.aspect || 1;
    // Gently adapt horizontal breadth on portrait mobile vs desktop/iPad widescreen
    const spreadX = T.MathUtils.clamp(aspect * 0.92, 0.58, 1.18);

    // Update aurora streams
    streamUniforms.uTime.value = u;
    streamUniforms.uAmt.value = amt;
    streamUniforms.uTheme.value = theme;

    // Update energy core (scatter-only so intro climax never washes out the crystal tree center!)
    energyCore.visible = sc > 0.08;
    coreUniforms.uTime.value = u;
    coreUniforms.uAmt.value = sc;
    coreUniforms.uTheme.value = theme;

    // Update cosmic stars & foreground bokeh
    starUniforms.uTime.value = u;
    starUniforms.uAmt.value = amt;
    starUniforms.uTheme.value = theme;
    starUniforms.uScale.value = (s.height * s.dpr * 0.5) / Math.tan(T.MathUtils.degToRad(s.camera.fov) * 0.5);
    starUniforms.uDpr.value = s.dpr || 1;
    starUniforms.uWand.value.copy(s.wand);

    // Subtle theme tinting on metallic ornaments
    charmBatches[0].mat.color.set(isDiamond ? '#dce8ff' : '#f7cb78');
    charmBatches[0].mat.emissive.set(isDiamond ? '#304478' : '#734712');
    charmBatches[1].mat.color.set(isDiamond ? '#eef4ff' : '#ffe19e');
    charmBatches[1].mat.emissive.set(isDiamond ? '#4c66b0' : '#966622');
    charmBatches[2].mat.color.set(isGreen ? '#88f0da' : '#c8ecff');
    charmBatches[2].mat.emissive.set(isGreen ? '#1b6d62' : '#3a72a8');
    charmBatches[3].mat.color.set(isDiamond ? '#c8dcff' : isGreen ? '#d82038' : '#f2ca82');
    charmBatches[3].mat.emissive.set(isDiamond ? '#304078' : isGreen ? '#5e0a16' : '#5c3410');

    // 3D Gift boxes: smooth spiral burst, gentle cosmic orbit & spring click pulse
    for (const batch of giftBatches) {
      batch.items.forEach((it, idx) => {
        if (it.pulse > 0.001) {
          it.pulse = s.reducedMotion ? 0 : Math.max(0, it.pulse - dt * 1.35);
        }
        const pop = Math.sin(it.pulse * Math.PI);
        const local = smooth(amt, it.delay * 0.55, Math.min(1, 0.58 + it.delay));
        const ease = 1 - Math.pow(1 - local, 2.4);
        const spiralTwist = (1 - ease) * 3.1 + u * 0.055;
        tmpPos.lerpVectors(it.origin, it.target, ease);
        tmpPos.x *= spreadX;
        const cosA = Math.cos(spiralTwist);
        const sinA = Math.sin(spiralTwist);
        const rx = tmpPos.x * cosA - tmpPos.z * sinA;
        const rz = tmpPos.x * sinA + tmpPos.z * cosA;
        dummy.position.set(
          rx + parallax.x * it.depthWeight * 0.55,
          tmpPos.y + Math.sin(u * 0.72 + it.phase) * 0.16 * ease + parallax.y * it.depthWeight * 0.42 + pop * 0.24,
          rz,
        );
        it.worldPos.copy(dummy.position);
        dummy.rotation.set(
          it.rot.x + u * it.spin.x + (1 - ease) * 2.2 + pop * 0.55,
          it.rot.y + u * it.spin.y + (1 - ease) * 3.0 + (1 - it.pulse) * (it.pulse > 0 ? TAU : 0),
          it.rot.z + u * it.spin.z,
        );
        const scFactor = it.scale * smooth(local, 0.0, 0.25) * (0.94 + 0.06 * Math.sin(u * 1.4 + it.phase)) * (1 + pop * 0.44);
        dummy.scale.setScalar(Math.max(0.0001, scFactor));
        dummy.updateMatrix();
        batch.mesh.setMatrixAt(idx, dummy.matrix);
      });
      batch.mesh.instanceMatrix.needsUpdate = true;
    }

    // 3D Bells, 8-point stars, crystal drops, metallic baubles
    for (const batch of charmBatches) {
      batch.items.forEach((it, idx) => {
        if (it.pulse > 0.001) {
          it.pulse = s.reducedMotion ? 0 : Math.max(0, it.pulse - dt * 1.42);
        }
        const pop = Math.sin(it.pulse * Math.PI);
        const local = smooth(amt, it.delay * 0.5, Math.min(1, 0.56 + it.delay));
        const ease = 1 - Math.pow(1 - local, 2.2);
        const spiralTwist = (1 - ease) * 3.6 - u * 0.065;
        tmpPos.lerpVectors(it.origin, it.target, ease);
        tmpPos.x *= spreadX;
        const cosA = Math.cos(spiralTwist);
        const sinA = Math.sin(spiralTwist);
        const rx = tmpPos.x * cosA - tmpPos.z * sinA;
        const rz = tmpPos.x * sinA + tmpPos.z * cosA;
        dummy.position.set(
          rx + parallax.x * it.depthWeight * 0.62,
          tmpPos.y + Math.cos(u * 0.85 + it.phase) * 0.18 * ease + parallax.y * it.depthWeight * 0.45 + pop * 0.22,
          rz,
        );
        it.worldPos.copy(dummy.position);
        dummy.rotation.set(
          it.rot.x + u * it.spin.x + pop * 0.45,
          it.rot.y + u * it.spin.y + (1 - ease) * 3.5 + (it.pulse > 0 ? (1 - it.pulse) * TAU : 0),
          it.rot.z + u * it.spin.z + Math.sin(it.pulse * Math.PI * 3) * 0.24,
        );
        const scFactor = it.scale * smooth(local, 0.0, 0.22) * (1 + pop * 0.52);
        dummy.scale.setScalar(Math.max(0.0001, scFactor));
        dummy.updateMatrix();
        batch.mesh.setMatrixAt(idx, dummy.matrix);
      });
      batch.mesh.instanceMatrix.needsUpdate = true;
    }

    // 16 Luminous Polaroid photo / greeting cards — full 3D gallery in scatter mode (clean perimeter ring during intro climax)
    const camYaw = Math.atan2(s.camera.position.x, s.camera.position.z);
    polaroids.forEach((card, i) => {
      if (card.pulse > 0.001) {
        card.pulse = s.reducedMotion ? 0 : Math.max(0, card.pulse - dt * 1.45);
      }
      const pop = Math.sin(card.pulse * Math.PI);
      const local = smooth(sc > 0.05 ? sc : climaxPulse * 0.72, card.delay, Math.min(1, 0.64 + card.delay));
      const ease = 1 - Math.pow(1 - local, 2.3);
      // During intro climax (when the tree still stands at center), only show outer-ring Polaroids so the tree stays crystal clear!
      const climaxSkip = sc < 0.05 && (i === 4 || i === 5 || i === 6 || i === 7);
      card.group.visible = local > 0.02 && !climaxSkip;
      if (!card.group.visible) return;

      const hoverTarget = hoveredPolaroid === i && sc > 0.35 ? 1 : 0;
      card.hover += (hoverTarget - card.hover) * (s.reducedMotion ? 1 : 1 - Math.exp(-dt * 9.0));

      const swirl = (1 - ease) * 2.5 + u * 0.032;
      tmpPos.lerpVectors(card.origin, card.target, ease);
      // Compress X gracefully on portrait mobile so all cards stay richly visible inside the frame
      tmpPos.x *= T.MathUtils.clamp(aspect * 0.88, 0.50, 1.15);
      const cosA = Math.cos(swirl);
      const sinA = Math.sin(swirl);
      const rx = tmpPos.x * cosA - tmpPos.z * sinA;
      const rz = tmpPos.x * sinA + tmpPos.z * cosA;

      const depthW = i < 8 ? 0.62 : 0.34;
      card.group.position.set(
        rx + parallax.x * depthW * 0.50,
        tmpPos.y + Math.sin(u * 0.68 + card.phase) * 0.14 * ease + parallax.y * depthW * 0.38 + pop * 0.18,
        rz,
      );

      // Face the camera smoothly with tasteful floating slant so the Polaroid art is always legible & gorgeous
      card.group.rotation.set(
        card.tilt.x * 0.45 + Math.sin(u * 0.55 + card.phase) * 0.06,
        camYaw + card.tilt.y * 0.55 + Math.sin(u * 0.42 + card.phase) * 0.12 + (1 - ease) * 2.4,
        card.tilt.z * 0.58 + Math.cos(u * 0.50 + card.phase) * 0.05,
      );

      const scaleBoost = 1 + card.hover * 0.18 + pop * 0.24;
      const scVal = card.baseScale * smooth(local, 0.0, 0.30) * scaleBoost * (aspect < 0.72 ? 0.82 : 1.0);
      card.group.scale.setScalar(Math.max(0.0001, scVal));

      card.haloMat.color.set(isDiamond ? '#a6ccff' : '#ffd285');
      card.haloMat.opacity = (0.11 + 0.045 * Math.sin(u * 1.8 + card.phase) + card.hover * 0.30 + pop * 0.38) * smooth(local, 0.1, 0.5);
    });
  }

  return {
    update,
    setPhotos,
    setCardPhoto,
    pulsePolaroid,
    pickPolaroid,
    pickObject,
    pulseObject,
    setHoverPolaroid,
    setParallaxTarget,
  };
}
