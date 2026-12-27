import * as T from 'three';

const TAU = Math.PI * 2;
const SLOTS = 8;
const RAYS = 72;
const TRAIL_SEGS = 4; // Head + 3 trailing embers per ray for silky curved willow trails
const CORE_SPARKS = 28;
const PER_SLOT = RAYS * TRAIL_SEGS + CORE_SPARKS; // 316 particles per burst
const TOTAL = SLOTS * PER_SLOT; // 2528 vertices in 1 single draw call

// Curated luxury jewel palettes: [outerA, outerB, innerCore]
const FIREWORK_PALETTES = [
  ['#ffd98e', '#a8d8ff', '#fff7e6'], // Champagne Gold & Glacial Star Diamond
  ['#88f5dc', '#ffd88a', '#e8fffb'], // Aurora Emerald & Warm Gold
  ['#c9b8ff', '#92d4ff', '#ffe2b8'], // Starlight Violet & Ice Sapphire
  ['#ffb4cf', '#ffd990', '#fff4ea'], // Rose Champagne & Ivory Pearl
  ['#ffe39e', '#ff8c78', '#fff4d4'], // Festive Amber & Velvet Crimson
];

export function skyFireworks(s) {
  let seed = 20261227;
  const rnd = () => (((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0)) / 4294967296);

  const originArr = new Float32Array(TOTAL * 3);
  const velArr = new Float32Array(TOTAL * 3);
  const colArr = new Float32Array(TOTAL * 3);
  const metaArr = new Float32Array(TOTAL * 4); // x=startTime, y=duration, z=lag/trailT, w=flags+seed
  const extraArr = new Float32Array(TOTAL * 4); // x=size, y=gravity, z=drag, w=mode(0=firework, 1=ornamentRipple, 2=coreStar)

  // Initialize all slots as inactive (startTime = -999)
  for (let i = 0; i < TOTAL; i++) {
    metaArr[i * 4] = -999;
    metaArr[i * 4 + 1] = 1;
  }

  const geo = new T.BufferGeometry();
  const aOrigin = new T.BufferAttribute(originArr, 3);
  const aVel = new T.BufferAttribute(velArr, 3);
  const aColor = new T.BufferAttribute(colArr, 3);
  const aMeta = new T.BufferAttribute(metaArr, 4);
  const aExtra = new T.BufferAttribute(extraArr, 4);

  geo.setAttribute('position', aOrigin);
  geo.setAttribute('aVel', aVel);
  geo.setAttribute('aColor', aColor);
  geo.setAttribute('aMeta', aMeta);
  geo.setAttribute('aExtra', aExtra);

  const uniforms = {
    uTime: { value: 0 },
    uScale: { value: 800 },
    uDpr: { value: 1 },
    uReduced: { value: 0 },
  };

  const mat = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec3 aVel;
      attribute vec3 aColor;
      attribute vec4 aMeta;  // x=start, y=life, z=lag, w=seed
      attribute vec4 aExtra; // x=size, y=gravity, z=drag, w=mode
      uniform float uTime, uScale, uDpr, uReduced;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vKind;
      varying float vSpin;

      void main() {
        float age = uTime - aMeta.x - aMeta.z;
        float life = aMeta.y;
        if (age <= 0.0 || age >= life) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          vAlpha = 0.0;
          vColor = vec3(0.0);
          vKind = 0.0;
          vSpin = 0.0;
          return;
        }

        float t = clamp(age / life, 0.0, 1.0);
        float drag = max(0.05, aExtra.z);
        float grav = aExtra.y;
        float mode = aExtra.w;
        float sd = aMeta.w;

        // Analytic air-drag integral + graceful gravity droop
        float motionScale = mix(1.0, 0.55, uReduced);
        float dispFactor = (1.0 - exp(-drag * age)) / drag;
        vec3 pos = position + aVel * (dispFactor * motionScale);
        pos.y -= 0.5 * grav * age * age * motionScale;

        // Subtle organic shimmer drift on trailing embers
        pos.x += sin(age * 4.5 + sd * 31.0) * 0.035 * t * t;
        pos.z += cos(age * 4.1 + sd * 27.0) * 0.035 * t * t;

        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mv;

        // Envelope: crisp ignition -> luminous bloom -> glittering ember fadeout
        float fadeIn = smoothstep(0.0, 0.06, t);
        float fadeOut = 1.0 - smoothstep(0.46, 1.0, t);
        float trailFade = exp(-aMeta.z * 9.5);
        float glitter = mode > 1.5
          ? 1.0
          : mix(1.0, 0.42 + 0.58 * pow(0.5 + 0.5 * sin(age * (12.0 + sd * 14.0) + sd * 62.0), 2.0), smoothstep(0.26, 0.72, t));

        // Hot incandescent white-gold ignition shifting into jewel hue, then warm gold embers
        vec3 hotWhite = vec3(1.25, 1.20, 1.12);
        vec3 warmEmber = vec3(1.18, 0.84, 0.44);
        vec3 col = mix(hotWhite, aColor, smoothstep(0.0, 0.22, t));
        col = mix(col, warmEmber, smoothstep(0.68, 1.0, t) * 0.42);

        float gain = mode > 1.5 ? 1.55 : mode > 0.5 ? 1.22 : 1.48;
        vColor = col * gain;
        vAlpha = fadeIn * fadeOut * trailFade * glitter * mix(1.0, 0.72, uReduced);

        // Head particles render as radiant 4-point stars; trailing points render as soft embers
        vKind = mode > 1.5 ? 2.0 : (aMeta.z < 0.005 ? 1.0 : 0.0);
        vSpin = sd * 1.57 + age * (sd - 0.5) * 1.6;

        float shrink = mode > 1.5 ? (0.45 + 0.85 * sin(min(1.0, t * 2.4) * 3.14159)) : (1.0 - 0.45 * t);
        float sz = aExtra.x * shrink;
        float maxPx = mode > 1.5 ? 58.0 * uDpr : vKind > 0.5 ? 36.0 * uDpr : 16.0 * uDpr;
        gl_PointSize = clamp(sz * uScale / max(0.8, -mv.z), 1.3, maxPx);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;
      varying float vKind;
      varying float vSpin;

      void main() {
        if (vAlpha <= 0.004) discard;
        vec2 raw = gl_PointCoord * 2.0 - 1.0;
        float r = length(raw);
        if (r > 1.0) discard;

        if (vKind > 1.5) {
          // Soft central ignition star burst (clean diamond cross + velvety aura, zero harsh disc)
          vec2 p = abs(raw);
          float cross4 = exp(-min(p.x, p.y) * 26.0 - r * 3.2) * 1.35;
          float core = exp(-r * r * 14.0) * 1.15 + exp(-r * 4.2) * 0.24;
          float edge = 1.0 - smoothstep(0.72, 1.0, r);
          gl_FragColor = vec4(vColor * (cross4 + core) * vAlpha * edge, 1.0);
          return;
        }

        if (vKind > 0.5) {
          // Radiant 4-point diamond firework star head
          float c = cos(vSpin), sn = sin(vSpin);
          vec2 p = abs(mat2(c, sn, -sn, c) * raw);
          float rays = exp(-min(p.x, p.y) * 28.0 - r * 3.4) * 1.45;
          float core = exp(-r * r * 28.0) * 1.95 + exp(-r * 6.0) * 0.32;
          float edge = 1.0 - smoothstep(0.76, 1.0, r);
          gl_FragColor = vec4(vColor * (rays + core) * vAlpha * edge, 1.0);
          return;
        }

        // Silky willow trailing ember dot
        float ember = exp(-r * r * 11.0) * 1.25 + exp(-r * 4.4) * 0.25;
        gl_FragColor = vec4(vColor * ember * vAlpha * (1.0 - smoothstep(0.72, 1.0, r)), 1.0);
      }
    `,
  });

  const points = new T.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 13;
  s.scene.add(points);

  let nextSlot = 0;
  let paletteCursor = 0;
  let activeUntil = -1;
  const cA = new T.Color();
  const cB = new T.Color();
  const cCore = new T.Color();
  const tmpCol = new T.Color();

  function pickPalette() {
    const theme = s.theme ?? 4;
    // Bias initial palette to harmonize beautifully with active theme, then cycle rich jewel tones
    const order =
      theme === 4
        ? [0, 2, 1, 3, 4]
        : theme === 3
          ? [1, 4, 0, 2, 3]
          : theme === 1
            ? [0, 4, 1, 3, 2]
            : [3, 0, 2, 1, 4];
    const idx = order[paletteCursor++ % order.length];
    return FIREWORK_PALETTES[idx];
  }

  /**
   * Launch a radiant 3D multi-layered chrysanthemum firework with curved willow trails.
   */
  function launch(worldPos, { scale = 1.0 } = {}) {
    const slot = nextSlot;
    nextSlot = (nextSlot + 1) % SLOTS;
    const base = slot * PER_SLOT;
    const now = s.time || 0;
    const [hexA, hexB, hexCore] = pickPalette();
    cA.set(hexA);
    cB.set(hexB);
    cCore.set(hexCore);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const speedBase = (3.4 + rnd() * 0.9) * scale;
    const lifeBase = 2.25 + rnd() * 0.45;
    const dragBase = 1.48;
    const gravBase = 1.38;

    let ptr = base;
    for (let r = 0; r < RAYS; r++) {
      // Fibonacci sphere with subtle organic jitter for lush 3D spherical bloom
      const y = 1 - ((r + 0.5) / RAYS) * 2;
      const radAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * r + (rnd() - 0.5) * 0.18;
      const jitterY = y + (rnd() - 0.5) * 0.08;
      const dx = Math.cos(theta) * radAtY;
      const dy = jitterY;
      const dz = Math.sin(theta) * radAtY;
      const inv = 1 / Math.max(0.001, Math.hypot(dx, dy, dz));

      // Dual-shell velocity: outer luminous crown + rich mid-ring
      const isOuter = r % 3 !== 0;
      const spd = speedBase * (isOuter ? 0.86 + rnd() * 0.30 : 0.48 + rnd() * 0.22);
      const vx = dx * inv * spd;
      const vy = dy * inv * spd + 0.42 * scale; // Gentle upward loft before gravity curve
      const vz = dz * inv * spd;

      tmpCol.copy(isOuter ? (r % 2 === 0 ? cA : cB) : cCore);
      if (rnd() > 0.72) tmpCol.lerp(cCore, 0.45);
      const rayLife = lifeBase * (isOuter ? 0.88 + rnd() * 0.24 : 0.72 + rnd() * 0.20);
      const raySeed = rnd();

      for (let seg = 0; seg < TRAIL_SEGS; seg++) {
        const i3 = ptr * 3;
        const i4 = ptr * 4;
        originArr[i3] = worldPos.x;
        originArr[i3 + 1] = worldPos.y;
        originArr[i3 + 2] = worldPos.z;

        velArr[i3] = vx;
        velArr[i3 + 1] = vy;
        velArr[i3 + 2] = vz;

        colArr[i3] = tmpCol.r;
        colArr[i3 + 1] = tmpCol.g;
        colArr[i3 + 2] = tmpCol.b;

        metaArr[i4] = now;
        metaArr[i4 + 1] = rayLife;
        metaArr[i4 + 2] = seg * 0.044; // Silky curved willow trail lag
        metaArr[i4 + 3] = raySeed;

        const ptSize = seg === 0 ? (isOuter ? 0.26 : 0.20) * scale : (0.12 - seg * 0.022) * scale;
        extraArr[i4] = Math.max(0.04, ptSize);
        extraArr[i4 + 1] = gravBase;
        extraArr[i4 + 2] = dragBase;
        extraArr[i4 + 3] = 0;
        ptr++;
      }
    }

    // Inner core shimmering dust + 2 luminous center ignition stars
    for (let c = 0; c < CORE_SPARKS; c++) {
      const i3 = ptr * 3;
      const i4 = ptr * 4;
      const isFlashCore = c < 2;
      const a = rnd() * TAU;
      const elev = (rnd() - 0.5) * Math.PI;
      const spd = isFlashCore ? 0.05 : (0.65 + rnd() * 1.45) * scale;

      originArr[i3] = worldPos.x;
      originArr[i3 + 1] = worldPos.y;
      originArr[i3 + 2] = worldPos.z;

      velArr[i3] = Math.cos(a) * Math.cos(elev) * spd;
      velArr[i3 + 1] = Math.sin(elev) * spd;
      velArr[i3 + 2] = Math.sin(a) * Math.cos(elev) * spd;

      tmpCol.copy(isFlashCore ? cCore : c % 2 === 0 ? cA : cB);
      colArr[i3] = tmpCol.r;
      colArr[i3 + 1] = tmpCol.g;
      colArr[i3 + 2] = tmpCol.b;

      metaArr[i4] = now;
      metaArr[i4 + 1] = isFlashCore ? 0.62 : 1.35 + rnd() * 0.55;
      metaArr[i4 + 2] = 0;
      metaArr[i4 + 3] = rnd();

      extraArr[i4] = isFlashCore ? (c === 0 ? 1.15 : 0.72) * scale : (0.14 + rnd() * 0.12) * scale;
      extraArr[i4 + 1] = isFlashCore ? 0.05 : 0.65;
      extraArr[i4 + 2] = 2.1;
      extraArr[i4 + 3] = isFlashCore ? 2 : 0;
      ptr++;
    }

    aOrigin.needsUpdate = true;
    aVel.needsUpdate = true;
    aColor.needsUpdate = true;
    aMeta.needsUpdate = true;
    aExtra.needsUpdate = true;
    activeUntil = Math.max(activeUntil, now + lifeBase + 0.5);
  }

  /**
   * Delicate 3D stardust micro-burst & ripple ring at a clicked gift, ornament or Polaroid.
   */
  function burst(worldPos, hexColor = '#ffe2a6', scale = 0.42) {
    const slot = nextSlot;
    nextSlot = (nextSlot + 1) % SLOTS;
    const base = slot * PER_SLOT;
    const now = s.time || 0;
    cA.set(hexColor);
    cB.set(s.theme === 4 ? '#c4dcff' : '#fff0cc');
    cCore.set('#ffffff');

    const lifeBase = 1.18;
    let ptr = base;
    for (let i = 0; i < PER_SLOT; i++) {
      const i3 = ptr * 3;
      const i4 = ptr * 4;
      const isRing = i < 96;
      const isCore = i >= PER_SLOT - 2;
      let vx = 0, vy = 0, vz = 0, lag = 0, size = 0.12 * scale, mode = 1;

      if (isCore) {
        vx = vy = vz = 0;
        size = 0.72 * scale;
        mode = 2;
      } else if (isRing) {
        // Expanding glowing stardust shock-ripple perpendicular to camera look direction
        const ang = (i / 96) * TAU + (rnd() - 0.5) * 0.08;
        const spd = (2.15 + rnd() * 0.45) * scale;
        vx = Math.cos(ang) * spd;
        vy = Math.sin(ang) * spd;
        vz = (rnd() - 0.5) * 0.45 * scale;
        size = (0.14 + rnd() * 0.09) * scale;
      } else {
        const a = rnd() * TAU;
        const el = (rnd() - 0.5) * Math.PI;
        const spd = (0.85 + rnd() * 1.95) * scale;
        vx = Math.cos(a) * Math.cos(el) * spd;
        vy = Math.sin(el) * spd + 0.25 * scale;
        vz = Math.sin(a) * Math.cos(el) * spd;
        lag = (i % 3) * 0.025;
        size = (0.10 + rnd() * 0.14) * scale;
      }

      originArr[i3] = worldPos.x;
      originArr[i3 + 1] = worldPos.y;
      originArr[i3 + 2] = worldPos.z;

      velArr[i3] = vx;
      velArr[i3 + 1] = vy;
      velArr[i3 + 2] = vz;

      tmpCol.copy(isCore ? cCore : i % 3 === 0 ? cB : cA);
      colArr[i3] = tmpCol.r;
      colArr[i3 + 1] = tmpCol.g;
      colArr[i3 + 2] = tmpCol.b;

      metaArr[i4] = now;
      metaArr[i4 + 1] = isCore ? 0.42 : lifeBase * (0.76 + rnd() * 0.32);
      metaArr[i4 + 2] = lag;
      metaArr[i4 + 3] = rnd();

      extraArr[i4] = size;
      extraArr[i4 + 1] = isRing ? 0.28 : 0.78;
      extraArr[i4 + 2] = 2.45;
      extraArr[i4 + 3] = mode;
      ptr++;
    }

    aOrigin.needsUpdate = true;
    aVel.needsUpdate = true;
    aColor.needsUpdate = true;
    aMeta.needsUpdate = true;
    aExtra.needsUpdate = true;
    activeUntil = Math.max(activeUntil, now + lifeBase + 0.4);
  }

  function update(t) {
    points.visible = t < activeUntil;
    if (!points.visible) return;
    uniforms.uTime.value = t;
    uniforms.uScale.value = (s.height * s.dpr * 0.5) / Math.tan(T.MathUtils.degToRad(s.camera.fov) * 0.5);
    uniforms.uDpr.value = s.dpr || 1;
    uniforms.uReduced.value = s.reducedMotion ? 1 : 0;
  }

  return { launch, burst, update };
}
