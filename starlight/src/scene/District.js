import * as T from 'three';

// Polar coordinates keep all six city horizons continuous 360° around the pink tree.
// Layer ids stored in `lamp.w`:
//   0..1.5  Skyline facade / roof crown / spire beacon
//   2.0..2.5 Near-bank eaves & corner lanterns (old-town accents)
//   3.0     Riverfront lamp reflections / bank sparkle
//   4.0     Front mountain ridge & hazy slope (Helan / Purple / West Lake)
//   4.5     Back mountain ridge & dusk haze
//   5.0     Embankment light ribbon / Zhengzhou pulsing golden ring
//   6.0     Water surface shimmer & reflections (Huangpu / Qinhuai / Pearl River)
//   7.0     Cross-river rainbow bridge arch & stay cables
//   8.0     Floating river lanterns / warm Qinhuai lantern clusters
//   9.0     Desert sand ribbons (Yinchuan) / pulsing gold bands (Zhengzhou) / city flow (Shanghai)
//  10.0     West crimson sunset afterglow (Yinchuan) & 12% rose-dusk sky veil
//  11.0     Vertical light trails (Shanghai) & rising Huaxia gold sparks (Zhengzhou)
//  12.0     Spinning falling wutong leaves / fireflies (Nanjing) & bougainvillea petals (Guangzhou)
//  13.0     Double-layer diagonal Jiangnan rain streaks (Hangzhou)
//  14.0     Low water mist & mountain haze (Hangzhou primary, subtle dusk mist everywhere)

export function district(rand) {
  const xyz = [];
  const data = []; // lamp: x=energy, y=seed/rand, z=toneOrAngle, w=kind
  const extra = []; // meta: x=paramA (height/progress/trail/layer), y=paramB (phase/tilt/radius01), z=paramC (sizeBoost/speed), w=paramD (dir/shapeSeed)

  const push = (x, y, z, energy, seed, toneOrAngle, kind, a = 0, b = 0, c = 0, d = 0) => {
    xyz.push(x, y, z);
    data.push(energy, seed, toneOrAngle, kind);
    extra.push(a, b, c, d);
  };

  // 1. Three concentric city skyline rings (~22,000 - 24,000 particles).
  // Kept outside r=13.2 so the central pink tree and landmark ring breathe cleanly.
  const rings = [
    [0, 35.6, 184, 3.85, -6.45],
    [1, 22.4, 128, 2.55, -4.35],
    [2, 13.5, 92, 1.32, -1.82],
  ];

  for (const [row, radius, count, hScale, base] of rings) {
    const step = (2 * Math.PI) / count;
    for (let j = 0; j < count; j++) {
      const a = j * step + (rand() - 0.5) * step * 0.14;
      const r = radius + rand() * (row === 0 ? 2.4 : row === 1 ? 1.8 : 1.0);
      const w = r * step * (0.62 + 0.34 * rand());
      // Cinematic skyline clusters: taller peaks facing -z (a ~ PI) while continuous 360°.
      const cluster = 0.5 + 0.5 * Math.sin(a * 3.0 + 0.8) * Math.cos(a * 7.0 - 0.5);
      const h = hScale * (0.52 + rand() ** 1.9 * 1.65 + 0.42 * cluster + 0.24 * Math.sin(a * 11.0 + row));
      const cols = 4 + Math.floor(rand() * (row === 0 ? 4 : 5));
      const floors = Math.max(4, Math.min(row === 0 ? 13 : row === 1 ? 10 : 7, Math.ceil(h / (w * 0.19))));
      const tone = rand();
      const kindRoll = rand();
      const sideEdge = Math.ceil(cols * 0.7);
      const sa = Math.sin(a);
      const ca = Math.cos(a);

      const addBld = (u, y, depth, energy, type, h01) => {
        const lx = u * w;
        const lz = r + depth;
        const wx = sa * lz + ca * lx;
        const wz = ca * lz - sa * lx;
        push(wx, base + y, wz, energy, rand(), tone, type, h01, a, row * 0.5, kindRoll);
      };

      for (let k = 0; k <= floors; k++) {
        const h01 = k / floors;
        const y = h01 * h;
        for (let i = 0; i < cols; i++) {
          const isSide = i > cols * 0.7;
          const isEdge = i === 0 || i === cols - 1 || i === sideEdge;
          const isTop = k === floors;
          if (!isEdge && !isTop && rand() > (row === 2 ? 0.5 : 0.44)) continue;
          const e = (isEdge ? 0.88 : isTop ? 1.18 : 0.42 + 0.62 * rand()) * (isSide ? 0.54 : 1.0);
          addBld(i / cols - 0.5, y, isSide ? (i / cols - 0.7) * w * 0.85 : 0, e, h01 * 0.96, h01);
        }
      }

      // Roof crown trim line
      const crownCount = row === 0 ? 7 : 5;
      for (let m = 0; m < crownCount; m++) {
        addBld(m / (crownCount - 1) - 0.5, h, 0.02, 0.95, 1.0, 1.0);
      }

      // Vertical spire antenna + aviation beacon on select towers
      if (kindRoll > 0.72) {
        const spireN = row === 0 ? 8 : 6;
        for (let k = 1; k <= spireN; k++) {
          const t = k / spireN;
          addBld(0.03, h + t * (row === 0 ? 0.78 : 0.48), 0, k === spireN ? 1.75 : 0.48, 1.12, 1.0 + t * 0.25);
        }
      }

      // Old-town upturned eaves & riverside lanterns on near ring
      if (row === 2) {
        for (let i = -8; i <= 8; i++) {
          const u = i / 14;
          const eaveCurve = h * 0.54 + w * (0.3 * Math.exp(-Math.abs(u) * 5.2) + 0.09 * (2 * u) ** 6);
          addBld(u, eaveCurve, -0.08, 1.05, 2.05, 0.54);
          if (i % 2 === 0) addBld(u, h * 0.47, -0.06, 0.62, 2.15, 0.47);
          if (rand() < 0.65) addBld(u, rand() * 0.14, -0.32, 0.46 + rand() * 0.45, 3.0, 0.05);
          if (i === -6 || i === 0 || i === 6) addBld(u, h * 0.4, -0.14, 1.55, 2.25, 0.4);
        }
      }
    }
  }

  // 2. Dual-layer panoramic mountains (~7,600 particles).
  // Front ridge (4.0) & distant misty ridge (4.5), with ridge highlights + fading slopes.
  const mtnSteps = 1900;
  for (let i = 0; i < mtnSteps; i++) {
    const angle = (i * 2 * Math.PI) / mtnSteps;
    const sa = Math.sin(angle);
    const ca = Math.cos(angle);
    // West Helan accent sits to screen-left behind the tree (~1.22*PI)
    const west = Math.exp(-Math.pow((angle - Math.PI * 1.24) / 0.72, 2.0));
    const ridgeA =
      1.18 * Math.sin(angle * 7.0 + 0.4) +
      0.56 * Math.cos(angle * 19.0 - 0.8) +
      0.28 * Math.sin(angle * 43.0 + 1.1) +
      0.85 * west * (0.4 + 0.6 * Math.abs(Math.sin(angle * 13.0)));
    const ridgeB =
      1.65 * Math.sin(angle * 5.0 - 0.9) +
      0.78 * Math.cos(angle * 14.0 + 0.6) +
      0.34 * Math.sin(angle * 31.0 - 0.3) +
      1.15 * west;

    // Front layer: ridge line + soft lower slope
    const rF = 31.8 + rand() * 1.2;
    const yF = 0.75 + ridgeA;
    push(sa * rF, yF, ca * rF, 0.78, rand(), angle, 4.0, 1.0, west, 0.0, 0.0);
    const sf = rand();
    const yFs = yF - 0.25 - sf * 2.1;
    push(sa * (rF - 0.4 * sf), yFs, ca * (rF - 0.4 * sf), 0.38 * (1.0 - sf * 0.72), rand(), angle, 4.0, 1.0 - sf, west, 0.4, 0.0);

    // Back layer: loftier distant silhouette + atmospheric base mist
    const rB = 41.2 + rand() * 1.8;
    const yB = 2.05 + ridgeB;
    push(sa * rB, yB, ca * rB, 0.64, rand(), angle, 4.5, 1.0, west, 0.2, 0.0);
    const sb = rand();
    const yBs = yB - 0.3 - sb * 2.9;
    push(sa * (rB - 0.5 * sb), yBs, ca * (rB - 0.5 * sb), 0.28 * (1.0 - sb * 0.75), rand(), angle, 4.5, 1.0 - sb, west, 0.7, 0.0);
  }

  // 3. Waterfront promenade, river reflections, rainbow bridges & floating lanterns (~6,800 particles).
  // 3a. Embankment light ribbon / Zhengzhou golden ring
  for (let i = 0; i < 2000; i++) {
    const angle = (i * 2 * Math.PI) / 2000;
    const sa = Math.sin(angle);
    const ca = Math.cos(angle);
    const r = 14.3 + 0.35 * Math.sin(angle * 3.0);
    const y = -1.62 + 0.2 * Math.sin(angle * 6.0);
    push(sa * r, y, ca * r, 0.62, rand(), angle, 5.0, i / 2000, rand(), 0.0, 0.0);
  }

  // 3b. River / lake shimmer reflections (Huangpu / Qinhuai / Pearl River / West Lake)
  for (let i = 0; i < 2400; i++) {
    const angle = rand() * Math.PI * 2;
    const band = Math.pow(rand(), 0.8);
    const r = 12.1 + band * 5.2;
    const y = -1.78 + (rand() - 0.5) * 0.14;
    push(Math.sin(angle) * r, y, Math.cos(angle) * r, 0.32 + rand() * 0.42, rand(), angle, 6.0, band, rand(), 0.45 + rand() * 0.75, 0.0);
  }

  // 3c. Cross-river rainbow bridge arches & stay cables
  const bridgeSteps = 1200;
  for (let i = 0; i < bridgeSteps; i++) {
    const angle = (i * 2 * Math.PI) / bridgeSteps;
    const t = angle * 12.0;
    const span = Math.abs(((t / (2 * Math.PI)) % 1) - 0.5) * 2.0;
    const archY = -1.76 + 1.48 * Math.pow(span, 1.7);
    const r = 16.05;
    push(Math.sin(angle) * r, archY, Math.cos(angle) * r, 0.78, rand(), angle, 7.0, span, 0.0, 0.0, 0.0);
    if (i % 3 === 0) {
      const cableT = rand();
      const cy = -1.76 + (archY + 1.76) * cableT;
      push(Math.sin(angle) * r, cy, Math.cos(angle) * r, 0.38, rand(), angle, 7.0, span, cableT, 0.0, 0.0);
    }
  }

  // 3d. Floating lanterns / Qinhuai warm lantern clusters
  for (let i = 0; i < 800; i++) {
    const angle = (i * 2 * Math.PI) / 800 + (rand() - 0.5) * 0.03;
    const r = 12.4 + rand() * 1.4;
    const y = -1.52 + 0.16 * Math.sin(angle * 16.0) + rand() * 0.22;
    push(Math.sin(angle) * r, y, Math.cos(angle) * r, 1.05 + rand() * 0.45, rand(), angle, 8.0, rand(), rand() * Math.PI * 2, 0.0, 0.0);
  }

  // 4. Desert golden sand ribbons (Yinchuan) / pulsing gold bands (Zhengzhou) / city flow (Shanghai) (2,640 particles).
  const ribbonCount = 12;
  const ribbonPts = 220;
  for (let k = 0; k < ribbonCount; k++) {
    const baseR = 14.5 + k * 2.35;
    const baseY = -1.35 + (k % 4) * 0.92 + rand() * 0.25;
    const ribbonPhase = rand() * Math.PI * 2;
    const dir = k % 2 === 0 ? 1.0 : -1.0;
    for (let i = 0; i < ribbonPts; i++) {
      const u = i / ribbonPts;
      const angle = u * Math.PI * 2;
      const r = baseR + 0.6 * Math.sin(angle * 4.0 + ribbonPhase);
      const y = baseY + 0.38 * Math.cos(angle * 3.0 - ribbonPhase);
      push(Math.sin(angle) * r, y, Math.cos(angle) * r, 0.46 + 0.22 * Math.sin(u * Math.PI * 6.0), rand(), angle, 9.0, k / ribbonCount, ribbonPhase, 0.5 + rand() * 0.8, dir);
    }
  }

  // 5. West crimson sunset afterglow (Yinchuan) & subtle rose-dusk sky veil (1,800 particles).
  for (let i = 0; i < 1800; i++) {
    const isWestCluster = i < 1150;
    const angle = isWestCluster
      ? Math.PI * 1.24 + (rand() - 0.5) * 1.55
      : rand() * Math.PI * 2;
    const r = 37.5 + rand() * 8.5;
    const h01 = Math.pow(rand(), 1.35);
    const y = -0.3 + h01 * 7.8;
    const energy = isWestCluster ? 0.24 + rand() * 0.2 : 0.14 + rand() * 0.11;
    push(Math.sin(angle) * r, y, Math.cos(angle) * r, energy, rand(), angle, 10.0, h01, isWestCluster ? 1.0 : 0.0, 0.6 + rand() * 0.85, rand());
  }

  // 6. Vertical light trails (Shanghai: 48 * 28 = 1,344) & rising Huaxia gold sparks (Zhengzhou: 1,100).
  const trailCount = 48;
  const trailSegs = 28;
  for (let t = 0; t < trailCount; t++) {
    const angle = (t / trailCount) * Math.PI * 2 + (rand() - 0.5) * 0.08;
    const r = 21.0 + rand() * 14.5;
    const baseY = -3.6 + rand() * 2.2;
    const speed = 0.55 + rand() * 0.65;
    const phase = rand();
    const tone = rand();
    const trailH = 3.2 + rand() * 3.8;
    for (let s = 0; s < trailSegs; s++) {
      const seg01 = s / (trailSegs - 1); // 0=tail, 1=head
      push(
        Math.sin(angle) * r,
        baseY,
        Math.cos(angle) * r,
        0.25 + 0.95 * seg01 * seg01,
        phase,
        tone,
        11.0,
        seg01,
        trailH,
        speed,
        0.0 // 0 = vertical light trail
      );
    }
  }
  for (let i = 0; i < 1100; i++) {
    const angle = rand() * Math.PI * 2;
    const r = 13.8 + rand() * 24.5;
    const baseY = -2.2 + rand() * 0.8;
    const riseH = 7.0 + rand() * 5.8;
    const speed = 0.25 + rand() * 0.42;
    push(
      Math.sin(angle) * r,
      baseY,
      Math.cos(angle) * r,
      0.55 + rand() * 0.72,
      rand(),
      angle,
      11.0,
      rand(),
      riseH,
      speed,
      1.0 // 1 = rising Huaxia gold spark
    );
  }

  // 7. Falling wutong leaves / dusk fireflies (Nanjing), bougainvillea petals (Guangzhou), desert dust / bokeh (2,600 particles).
  for (let i = 0; i < 2600; i++) {
    const angle = rand() * Math.PI * 2;
    const r = 12.6 + rand() * 19.5;
    const y = -1.2 + rand() * 10.6;
    const isFirefly = i >= 1950 ? 1.0 : 0.0;
    push(
      Math.sin(angle) * r,
      y,
      Math.cos(angle) * r,
      isFirefly ? 0.88 + rand() * 0.55 : 0.58 + rand() * 0.48,
      rand(),
      angle,
      12.0,
      rand(), // vertical fall offset
      rand() * Math.PI * 2, // spin phase
      0.55 + rand() * 0.85, // size / speed seed
      isFirefly
    );
  }

  // 8. Double-layer diagonal Jiangnan rain streaks (Hangzhou: 2,200 particles).
  for (let i = 0; i < 2200; i++) {
    const layer = i < 1100 ? 0.0 : 1.0; // 0 = near crisp layer, 1 = far soft misty layer
    const angle = rand() * Math.PI * 2;
    const r = layer === 0.0 ? 12.4 + rand() * 10.5 : 23.0 + rand() * 15.5;
    const y = -1.4 + rand() * 12.0;
    push(
      Math.sin(angle) * r,
      y,
      Math.cos(angle) * r,
      layer === 0.0 ? 0.3 + rand() * 0.22 : 0.18 + rand() * 0.14,
      rand(),
      angle,
      13.0,
      layer,
      0.7 + rand() * 0.65, // fall speed multiplier
      layer === 0.0 ? 1.0 : 0.82, // streak scale
      rand() * Math.PI * 2
    );
  }

  // 9. Low water mist & mountain haze (1,800 particles).
  for (let i = 0; i < 1800; i++) {
    const angle = rand() * Math.PI * 2;
    const band = rand();
    const r = 12.6 + band * 24.0;
    const y = -1.6 + Math.pow(rand(), 1.45) * (2.6 + band * 2.2);
    push(
      Math.sin(angle) * r,
      y,
      Math.cos(angle) * r,
      0.11 + rand() * 0.09,
      rand(),
      angle,
      14.0,
      band,
      rand() * Math.PI * 2,
      0.6 + rand() * 1.15,
      rand()
    );
  }

  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
  geo.setAttribute('lamp', new T.Float32BufferAttribute(data, 4));
  geo.setAttribute('meta', new T.Float32BufferAttribute(extra, 4));
  geo.computeBoundingSphere();

  const uniforms = {
    clock: { value: 0 },
    flight: { value: 0 },
    pixel: { value: 1 },
    city: { value: 0 },
    theme: { value: 4 },
    accent: { value: new T.Color() },
  };

  const mat = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
      uniform float clock, flight, pixel, city, theme;
      uniform vec3 accent;
      attribute vec4 lamp;
      attribute vec4 meta;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vShape;
      varying float vSpin;

      float wCity(float id) {
        return 1.0 - step(0.5, abs(city - id));
      }

      void main() {
        float w1 = wCity(1.0); // 银川 Yinchuan
        float w2 = wCity(2.0); // 上海 Shanghai
        float w3 = wCity(3.0); // 南京 Nanjing
        float w4 = wCity(4.0); // 杭州 Hangzhou
        float w5 = wCity(5.0); // 郑州 Zhengzhou
        float w6 = wCity(6.0); // 广州 Guangzhou

        float oldTown = w1 + w3 + w4;
        float modern = w2 + w5 + w6;

        vec3 p = position;
        float radius = length(p.xz);
        float kind = lamp.w;
        float seed = lamp.y;
        float tone = lamp.z;
        float energy = lamp.x;

        vShape = 0.0;
        vSpin = 0.0;
        vAlpha = 1.0;

        // Subtle rose-dusk tone so all 6 cities harmonize with the central pink Christmas tree (~12%).
        vec3 roseDusk = vec3(1.0, 0.54, 0.74);

        // City silhouette sculpting (skyline layers kind < 4.0)
        float isSky = step(kind, 3.9);
        float isEave = step(1.9, kind) * step(kind, 2.5);
        float nearBank = 1.0 - smoothstep(14.6, 17.2, radius);
        float farMask = step(17.5, radius);
        float trim = oldTown * nearBank * step(0.48, kind) * step(kind, 1.5);

        if (isSky > 0.5) {
          p.y -= w1 * 0.72 * step(25.0, radius);
          p.y += w2 * tone * tone * 1.95 * farMask;
          p.y -= w4 * 0.62 * farMask;
          p.y += w5 * (0.46 * sin(tone * 9.0) + 0.35 * step(25.0, radius));
          p.y += w6 * tone * 1.65 * farMask;
        }

        // Default base city palette
        vec3 col = mix(vec3(0.32, 0.58, 0.96), vec3(1.0, 0.62, 0.28), step(0.5, tone));
        float power = 0.52;
        float spark = pow(max(0.0001, 0.5 + 0.5 * cos(clock * 1.65 + seed * 64.0)), 10.0);
        float ptSize = 1.85 + 0.32 * nearBank + step(1.45, energy) * 1.8 + spark * 0.65;

        if (isSky > 0.5) {
          float h01 = clamp(meta.x, 0.0, 1.0);
          vec3 c1 = mix(vec3(0.68, 0.42, 0.34), vec3(1.0, 0.68, 0.28), step(0.38, tone));
          vec3 c2 = mix(vec3(0.42, 0.78, 1.0), mix(vec3(1.0, 0.84, 0.58), vec3(1.0, 0.58, 0.76), smoothstep(0.45, 0.95, h01)), step(0.36, tone));
          vec3 c3 = mix(vec3(0.36, 0.52, 0.72), vec3(1.0, 0.66, 0.28), step(0.34, tone));
          vec3 c4 = mix(vec3(0.36, 0.78, 0.72), vec3(0.86, 0.94, 0.94), step(0.48, tone));
          vec3 c5 = mix(vec3(0.76, 0.46, 0.16), vec3(1.0, 0.72, 0.26), step(0.32, tone));
          vec3 c6 = mix(vec3(0.20, 0.78, 1.0), vec3(1.0, 0.40, 0.66), smoothstep(0.22, 0.86, h01 + (tone - 0.5) * 0.35));
          col = c1 * w1 + c2 * w2 + c3 * w3 + c4 * w4 + c5 * w5 + c6 * w6;
          if (isEave > 0.5) {
            col = mix(vec3(1.0, 0.58, 0.22), accent, 0.24);
          }
          // Modern cities shine slightly brighter on far towers; old towns stay soft & poetic
          power = (0.48 + 0.30 * spark) * mix(1.0, 0.66, nearBank) * mix(1.0, 0.72, step(30.0, radius));
          power *= mix(1.0, 0.82, w4);
          power *= mix(1.0, 1.12, modern * step(0.9, kind));
          // Vertical spire beacon twinkle
          float beacon = step(1.08, kind) * step(1.4, energy);
          power += beacon * (0.28 + 0.62 * pow(max(0.0001, 0.5 + 0.5 * sin(clock * 2.4 + seed * 40.0)), 6.0));
          // Hide old-town eaves in modern cities
          power *= (1.0 - trim) * (1.0 - isEave * (1.0 - oldTown));
          vAlpha = mix(0.78, 0.92, step(0.9, kind));
        } else if (kind > 3.9 && kind < 4.7) {
          // 2. Dual-layer mountain silhouettes (4.0 front, 4.5 back)
          float isBack = step(4.25, kind);
          float slopeFade = meta.x;
          float west = meta.y;
          float mShow = w1 * 1.18 + w3 * 1.05 + w4 * 1.12 + w2 * 0.16 + w5 * 0.28 + w6 * 0.22;
          vec3 ycCol = mix(vec3(0.42, 0.33, 0.54), vec3(0.92, 0.48, 0.34), west * smoothstep(0.6, 1.0, slopeFade));
          vec3 njCol = mix(vec3(0.24, 0.40, 0.56), vec3(0.56, 0.44, 0.84), isBack * 0.65 + 0.18 * slopeFade);
          vec3 hzCol = mix(vec3(0.32, 0.72, 0.66), vec3(0.84, 0.94, 0.96), isBack * 0.58 + 0.35 * slopeFade);
          vec3 otherCol = mix(accent, vec3(0.46, 0.44, 0.68), 0.55);
          col = ycCol * w1 + njCol * w3 + hzCol * w4 + otherCol * (w2 + w5 + w6);
          power = mShow * (isBack > 0.5 ? 0.52 : 0.68) * (0.45 + 0.55 * slopeFade);
          vAlpha = mix(0.09, 0.58, slopeFade);
          vShape = slopeFade < 0.78 ? 4.0 : 0.0;
          ptSize = slopeFade < 0.78 ? 7.5 + 3.5 * isBack : 2.15 + 0.8 * isBack;
        } else if (kind > 4.9 && kind < 5.5) {
          // 3a. Waterfront promenade & Zhengzhou pulsing golden band
          float wave = 0.5 + 0.5 * cos(tone * 3.0 - clock * 0.85);
          float train = smoothstep(0.94, 1.0, cos(tone * 6.0 - clock * 1.4));
          vec3 c1 = vec3(1.0, 0.70, 0.30);
          vec3 c2 = mix(vec3(0.46, 0.80, 1.0), vec3(1.0, 0.72, 0.80), wave);
          vec3 c3 = vec3(1.0, 0.68, 0.24);
          vec3 c4 = vec3(0.48, 0.88, 0.82);
          vec3 c5 = mix(vec3(0.90, 0.60, 0.18), vec3(1.0, 0.84, 0.38), train * 0.75 + wave * 0.25);
          vec3 c6 = mix(vec3(0.22, 0.80, 1.0), vec3(1.0, 0.42, 0.68), 0.5 + 0.5 * sin(tone * 4.0 + clock * 0.6));
          col = c1 * w1 + c2 * w2 + c3 * w3 + c4 * w4 + c5 * w5 + c6 * w6;
          power = mix(0.48, 0.78 + 0.95 * train, w5) * (0.75 + 0.25 * wave);
          vAlpha = 0.72;
          ptSize = 2.0 + 1.4 * train * w5;
        } else if (kind > 5.9 && kind < 6.5) {
          // 3b. River / lake shimmer reflections
          float ripple = 0.5 + 0.5 * sin(clock * 2.1 + tone * 34.0 + meta.x * 16.0);
          float glint = pow(max(0.0001, ripple), 5.0);
          p.y += 0.05 * sin(clock * 1.3 + tone * 22.0 + meta.y * 6.0);
          vec3 c1 = mix(vec3(0.92, 0.56, 0.22), vec3(1.0, 0.78, 0.42), glint);
          vec3 c2 = mix(vec3(0.32, 0.68, 1.0), vec3(1.0, 0.74, 0.76), step(0.48, seed));
          vec3 c3 = mix(vec3(1.0, 0.64, 0.22), vec3(1.0, 0.82, 0.46), glint);
          vec3 c4 = mix(vec3(0.38, 0.80, 0.76), vec3(0.84, 0.94, 0.96), glint);
          vec3 c5 = mix(vec3(0.82, 0.54, 0.18), vec3(1.0, 0.78, 0.34), glint);
          vec3 c6 = mix(vec3(0.20, 0.78, 1.0), vec3(1.0, 0.40, 0.68), 0.5 + 0.5 * sin(tone * 7.0 + clock * 0.8));
          col = c1 * w1 + c2 * w2 + c3 * w3 + c4 * w4 + c5 * w5 + c6 * w6;
          power = (0.32 + 0.55 * glint) * (w2 * 1.15 + w3 * 1.15 + w6 * 1.05 + w4 * 0.75 + w1 * 0.7 + w5 * 0.65);
          vAlpha = 0.28 + 0.38 * glint;
          vShape = 1.0; // horizontally stretched ripple
          ptSize = (3.8 + 4.8 * meta.z) * (0.75 + 0.45 * glint);
        } else if (kind > 6.9 && kind < 7.5) {
          // 3c. Cross-river rainbow bridges
          float rainbow = 0.5 + 0.5 * sin(tone * 8.0 - clock * 1.25);
          float showB = w6 * 1.32 + w2 * 0.92 + w4 * 0.42 + w3 * 0.38 + w5 * 0.24 + w1 * 0.1;
          vec3 gzBridge = mix(vec3(0.18, 0.82, 1.0), vec3(1.0, 0.36, 0.68), rainbow);
          vec3 shBridge = mix(vec3(1.0, 0.82, 0.58), vec3(0.54, 0.84, 1.0), rainbow);
          vec3 oldBridge = mix(vec3(0.84, 0.92, 0.94), vec3(1.0, 0.76, 0.42), w3);
          col = gzBridge * w6 + shBridge * w2 + oldBridge * (w1 + w3 + w4 + w5);
          power = showB * (meta.y > 0.01 ? 0.46 : 0.95);
          vAlpha = meta.y > 0.01 ? 0.44 : 0.88;
          ptSize = meta.y > 0.01 ? 1.7 : 2.35;
        } else if (kind > 7.9 && kind < 8.5) {
          // 3d. Floating river lanterns & Qinhuai warm lantern clusters
          p.y += 0.11 * sin(clock * 1.2 + meta.y + tone * 14.0);
          p.x += 0.08 * cos(clock * 0.7 + tone * 11.0);
          float pulse = 0.72 + 0.28 * sin(clock * 1.9 + seed * 35.0);
          float lShow = w3 * 1.32 + w4 * 0.78 + w1 * 0.58 + w2 * 0.22 + w6 * 0.35 + w5 * 0.25;
          col = mix(vec3(1.0, 0.64, 0.18), vec3(1.0, 0.82, 0.42), seed) * (w1 + w3 + w5)
              + mix(vec3(0.42, 0.92, 0.82), vec3(0.92, 0.96, 0.94), seed) * w4
              + mix(vec3(1.0, 0.56, 0.76), vec3(0.48, 0.82, 1.0), seed) * (w2 + w6);
          power = lShow * pulse * 0.95;
          vAlpha = 0.85;
          ptSize = 3.2 + 1.8 * meta.x;
        } else if (kind > 8.9 && kind < 9.5) {
          // 4. Desert golden sand ribbons (Yinchuan) / pulsing gold bands (Zhengzhou) / city flow (Shanghai)
          float dir = meta.w;
          float driftA = tone + clock * (w1 * 0.16 + w5 * 0.10 + w2 * 0.18) * dir;
          float rRib = radius + 0.95 * sin(driftA * 3.0 + meta.y) * (w1 + 0.35);
          float yRib = p.y + 0.48 * cos(driftA * 4.0 - meta.y) + w1 * 0.45;
          p.x = sin(driftA) * rRib;
          p.z = cos(driftA) * rRib;
          p.y = yRib;
          float sweep = 0.45 + 0.55 * sin(driftA * 5.0 - clock * 1.35 * dir + meta.x * 6.28);
          float rShow = w1 * 1.08 + w5 * 0.96 + w2 * 0.45 + w6 * 0.28 + w3 * 0.18 + w4 * 0.12;
          col = mix(vec3(1.0, 0.68, 0.24), vec3(1.0, 0.84, 0.44), sweep) * w1
              + mix(vec3(0.86, 0.54, 0.16), vec3(1.0, 0.78, 0.32), sweep) * w5
              + mix(vec3(0.42, 0.80, 1.0), vec3(1.0, 0.68, 0.78), sweep) * w2
              + mix(vec3(0.26, 0.80, 1.0), vec3(1.0, 0.44, 0.70), sweep) * (w6 + w3 + w4);
          power = rShow * (0.28 + 0.58 * sweep);
          vAlpha = 0.22 + 0.36 * sweep;
          vShape = 1.0;
          ptSize = (3.0 + 3.4 * meta.z) * (0.7 + 0.4 * sweep);
        } else if (kind > 9.9 && kind < 10.5) {
          // 5. West crimson sunset afterglow (Yinchuan) & soft rose-dusk sky veil
          float h01 = meta.x;
          float isWest = meta.y;
          float breath = 0.88 + 0.12 * sin(clock * 0.45 + meta.w * 6.28);
          vec3 sunset = mix(vec3(1.0, 0.32, 0.20), vec3(1.0, 0.72, 0.36), 1.0 - smoothstep(0.0, 0.82, h01));
          sunset = mix(sunset, vec3(0.84, 0.34, 0.56), smoothstep(0.55, 1.0, h01) * 0.7);
          vec3 veil = mix(accent, roseDusk, 0.48);
          col = mix(veil, sunset, w1 * (0.45 + 0.55 * isWest));
          float sShow = w1 * mix(0.22, 1.15, isWest) + (1.0 - w1) * mix(0.18, 0.10, isWest);
          power = sShow * breath * (1.0 - h01 * 0.42);
          vAlpha = (w1 > 0.5 ? 0.085 + 0.065 * isWest : 0.036) * (1.0 - h01 * 0.35);
          vShape = 4.0;
          ptSize = 20.0 + 14.0 * meta.z;
        } else if (kind > 10.9 && kind < 11.5) {
          // 6. Vertical light trails (Shanghai) & rising Huaxia gold sparks (Zhengzhou)
          float isSpark = meta.w;
          if (isSpark < 0.5) {
            // Vertical light trail: 28 segments chasing upward
            float seg01 = meta.x;
            float trailH = meta.y;
            float speed = meta.z;
            float cycle = fract(clock * speed * 0.36 + seed);
            float headY = -3.8 + cycle * 11.6;
            float y = headY - (1.0 - seg01) * trailH;
            p.y = y;
            float envFade = smoothstep(-3.8, -1.6, y) * (1.0 - smoothstep(5.4, 7.8, y));
            vec3 shTrail = mix(vec3(0.42, 0.82, 1.0), mix(vec3(1.0, 0.82, 0.56), vec3(1.0, 0.56, 0.76), tone), seg01);
            vec3 gzTrail = mix(vec3(0.22, 0.82, 1.0), vec3(1.0, 0.40, 0.68), seg01);
            col = shTrail * w2 + gzTrail * w6 + vec3(1.0, 0.76, 0.36) * (w1 + w3 + w4 + w5);
            float tShow = w2 * 1.15 + w6 * 0.34;
            power = tShow * envFade * (0.28 + 0.95 * seg01 * seg01);
            vAlpha = (0.16 + 0.62 * seg01 * seg01) * envFade;
            ptSize = 1.6 + 2.4 * seg01 * seg01;
          } else {
            // Rising Huaxia golden sparks
            float speed = meta.z;
            float riseH = meta.y;
            float prog = fract(clock * speed * 0.14 + meta.x);
            float angleS = tone + clock * 0.08 * (seed - 0.5) + sin(prog * 6.28 + seed * 10.0) * 0.06;
            p.x = sin(angleS) * radius;
            p.z = cos(angleS) * radius;
            p.y = -2.2 + prog * riseH;
            float fadeY = smoothstep(0.0, 0.16, prog) * (1.0 - smoothstep(0.68, 1.0, prog));
            float tw = 0.62 + 0.38 * sin(clock * 3.0 + seed * 50.0);
            col = mix(vec3(1.0, 0.68, 0.20), vec3(1.0, 0.88, 0.50), prog * 0.7 + seed * 0.3) * (w5 + w1)
                + mix(vec3(1.0, 0.76, 0.34), vec3(0.84, 0.68, 1.0), seed) * (w2 + w3 + w4 + w6);
            float spShow = w5 * 1.25 + w1 * 0.24 + w3 * 0.14;
            power = spShow * fadeY * tw;
            vAlpha = 0.8 * fadeY;
            ptSize = 2.0 + 2.2 * (1.0 - prog * 0.45) * (0.5 + 0.5 * tw);
          }
        } else if (kind > 11.9 && kind < 12.5) {
          // 7. Spinning falling wutong leaves & dusk fireflies (Nanjing) / bougainvillea petals (Guangzhou)
          float isFirefly = meta.w;
          if (isFirefly < 0.5) {
            float fall = fract(meta.x + clock * (0.048 + 0.04 * meta.z));
            float sway = sin(clock * (1.2 + meta.z * 0.6) + meta.y);
            float driftA = tone + clock * 0.06 * (w6 * 1.4 + w1 * 1.8 + 0.6) + sway * 0.045;
            float rr = radius + sway * 0.75;
            p.x = sin(driftA) * rr;
            p.z = cos(driftA) * rr;
            p.y = 8.4 - fall * 10.2;
            float fadeY = smoothstep(0.0, 0.12, fall) * (1.0 - smoothstep(0.82, 1.0, fall));
            vSpin = meta.y + clock * (1.9 + meta.z * 1.6) * (seed > 0.5 ? 1.0 : -1.0);
            vec3 leafCol = mix(vec3(1.0, 0.72, 0.20), vec3(1.0, 0.48, 0.14), seed);
            vec3 petalCol = mix(vec3(1.0, 0.34, 0.64), vec3(1.0, 0.56, 0.78), seed);
            vec3 sandCol = vec3(1.0, 0.74, 0.36);
            vec3 bokehCol = mix(vec3(1.0, 0.80, 0.54), vec3(1.0, 0.64, 0.82), seed);
            col = leafCol * w3 + petalCol * w6 + sandCol * (w1 + w5) + bokehCol * w2 + vec3(0.76, 0.92, 0.88) * w4;
            float showP = w3 * 1.18 + w6 * 1.24 + w1 * 0.28 + w2 * 0.24 + w5 * 0.22;
            power = showP * fadeY;
            vAlpha = 0.74 * fadeY;
            vShape = (w3 + w6 > 0.5) ? 3.0 : (w2 > 0.5 ? 4.0 : 0.0);
            ptSize = (w3 + w6 > 0.5) ? (4.6 + 3.4 * meta.z) : (w2 > 0.5 ? 6.2 + 4.0 * meta.z : 2.1 + 1.5 * meta.z);
          } else {
            // Dusk purple fireflies hovering along the Qinhuai riverbanks
            float angF = tone + 0.08 * sin(clock * 0.45 + meta.y);
            p.x = sin(angF) * (12.6 + (radius - 12.6) * 0.45);
            p.z = cos(angF) * (12.6 + (radius - 12.6) * 0.45);
            p.y = -1.25 + fract(meta.x) * 3.8 + 0.45 * sin(clock * 0.9 + meta.y * 2.0);
            float blink = pow(max(0.0001, 0.5 + 0.5 * sin(clock * (1.8 + meta.z * 1.4) + meta.y * 3.0)), 4.0);
            col = mix(vec3(0.76, 0.54, 1.0), vec3(1.0, 0.78, 0.42), step(0.72, seed)) * w3
                + vec3(1.0, 0.78, 0.34) * w5
                + vec3(1.0, 0.48, 0.74) * (w6 + w2)
                + vec3(0.56, 0.92, 0.84) * w4
                + vec3(1.0, 0.74, 0.38) * w1;
            float fShow = w3 * 1.25 + w5 * 0.16 + w6 * 0.18;
            power = fShow * (0.2 + 0.95 * blink);
            vAlpha = 0.82 * blink;
            ptSize = 2.8 + 2.6 * blink;
          }
        } else if (kind > 12.9 && kind < 13.5) {
          // 8. Double-layer diagonal Jiangnan rain streaks (Hangzhou only)
          float layer = meta.x;
          float speed = meta.y;
          float fall = fract(clock * (0.58 - layer * 0.18) * speed + seed);
          float tilt = 0.21 + layer * 0.04; // ~12°-14° gentle diagonal breeze
          p.y = 9.2 - fall * 11.4;
          float shift = (fall - 0.5) * 2.6 * tilt;
          float angR = tone + shift / max(10.0, radius);
          p.x = sin(angR) * radius;
          p.z = cos(angR) * radius;
          float fadeR = smoothstep(0.0, 0.1, fall) * (1.0 - smoothstep(0.84, 1.0, fall));
          col = mix(vec3(0.72, 0.90, 0.94), vec3(0.88, 0.96, 0.98), 1.0 - layer * 0.5);
          power = w4 * (layer < 0.5 ? 0.52 : 0.34) * fadeR;
          vAlpha = (layer < 0.5 ? 0.34 : 0.22) * fadeR;
          vShape = 2.0; // rotated elongated rain streak
          vSpin = tilt;
          ptSize = (layer < 0.5 ? 11.0 : 8.5) * meta.z;
        } else if (kind > 13.9) {
          // 9. Low water mist & mountain haze
          float band = meta.x;
          float driftA = tone + clock * (0.018 + 0.012 * (1.0 - band));
          p.x = sin(driftA) * radius;
          p.z = cos(driftA) * radius;
          p.y += 0.22 * sin(clock * 0.38 + meta.y);
          vec3 m1 = vec3(0.92, 0.60, 0.34);
          vec3 m2 = mix(vec3(0.46, 0.72, 1.0), roseDusk, 0.45);
          vec3 m3 = mix(vec3(0.62, 0.46, 0.86), vec3(0.88, 0.62, 0.44), 1.0 - band);
          vec3 m4 = mix(vec3(0.56, 0.84, 0.82), vec3(0.86, 0.94, 0.96), 0.52);
          vec3 m5 = vec3(0.86, 0.58, 0.26);
          vec3 m6 = mix(vec3(0.28, 0.74, 0.96), vec3(1.0, 0.46, 0.70), 0.48);
          col = m1 * w1 + m2 * w2 + m3 * w3 + m4 * w4 + m5 * w5 + m6 * w6;
          float mShow = w4 * 1.15 + w3 * 0.55 + w1 * 0.42 + w2 * 0.32 + w5 * 0.32 + w6 * 0.36;
          power = mShow * (0.72 + 0.28 * sin(clock * 0.4 + meta.w * 6.28));
          vAlpha = w4 > 0.5 ? 0.062 : 0.028;
          vShape = 4.0;
          ptSize = 20.0 + 13.0 * meta.z;
        }

        // Harmonize distant skyline softly with the active winter theme (warm amber mist for Classic Green, glacial silver-indigo for Star Diamond)
        float isGreenT = step(2.5, theme) * step(theme, 3.5);
        float isDiamondT = step(3.5, theme);
        vec3 themeMist = isGreenT > 0.5
          ? vec3(0.95, 0.68, 0.34)
          : isDiamondT > 0.5
            ? vec3(0.58, 0.68, 1.05)
            : roseDusk;
        col = mix(col, accent, 0.10);
        col = mix(col, themeMist, isGreenT > 0.5 ? 0.34 : 0.18);

        // Scatter flight transition synchronized with Cities.js
        float f = smoothstep(0.18 * seed, 1.0, flight);
        float fa = seed * 64.0 + f * 4.0;
        p += vec3(cos(fa) * 5.2, seed * 8.6, sin(fa) * 5.2) * f;

        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;

        float fade = smoothstep(10.5, 17.5, -mv.z) * (1.0 - smoothstep(64.0, 78.0, -mv.z));
        if (cameraPosition.y < 0.0) {
          power *= 0.12;
        }

        // Restrained distant skyline brightness so the snow-draped tree remains hero
        float themeCalm = mix(0.76, 0.62, isGreenT);
        float finalMul = energy * power * fade * (1.0 - f) * themeCalm;
        vColor = clamp(col * finalMul, 0.0, 1.45);
        vAlpha = clamp(vAlpha * fade * (1.0 - f) * 0.84, 0.0, 1.0);
        gl_PointSize = clamp(pixel * ptSize * 1.08, 0.85, 36.0);
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vAlpha;
      varying float vShape;
      varying float vSpin;

      void main() {
        vec2 d = gl_PointCoord * 2.0 - 1.0;
        float a = 0.0;

        if (vShape < 0.5) {
          // Crisp soft-halo circle (city lights, sparks, beacons, fireflies)
          a = exp(-3.4 * dot(d, d));
        } else if (vShape < 1.5) {
          // Horizontally stretched ripple / ribbon
          vec2 q = vec2(d.x * 0.92, d.y * 3.1);
          a = exp(-2.8 * dot(q, q));
        } else if (vShape < 2.5) {
          // Diagonal Jiangnan rain streak
          float cs = cos(vSpin);
          float sn = sin(vSpin);
          vec2 q = vec2(d.x * cs - d.y * sn, d.x * sn + d.y * cs);
          vec2 s = vec2(q.x * 7.8, q.y * 1.02);
          float core = exp(-2.6 * dot(s, s));
          float tipFade = 1.0 - smoothstep(0.6, 1.0, abs(q.y));
          a = core * tipFade;
        } else if (vShape < 3.5) {
          // Spinning wutong leaf / bougainvillea petal silhouette
          float cs = cos(vSpin);
          float sn = sin(vSpin);
          vec2 q = vec2(d.x * cs - d.y * sn, d.x * sn + d.y * cs);
          float pinch = clamp(1.0 + 0.32 * q.y, 0.55, 1.45);
          vec2 s = vec2(q.x * 1.65 * pinch, q.y * 1.08);
          float r2 = dot(s, s);
          a = exp(-3.6 * r2) * (1.0 - smoothstep(0.62, 0.98, sqrt(max(0.0001, r2))));
        } else {
          // Ultra-soft wide mist / sunset cloud puff (zero hard edge)
          float r2 = dot(d, d);
          a = exp(-2.5 * r2) * (1.0 - smoothstep(0.35, 1.0, sqrt(max(0.0001, r2))));
        }

        float alpha = a * vAlpha;
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(vColor, alpha);
      }
    `,
  });

  const points = new T.Points(geo, mat);
  points.renderOrder = -8;
  points.frustumCulled = false;
  return points;
}
