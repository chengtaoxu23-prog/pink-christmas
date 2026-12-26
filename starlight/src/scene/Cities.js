import { district } from './District.js';
import * as T from 'three';
import { atlas } from './Atlas.js';
import { cityModel } from './CityModel.js';

const common = `
uniform float time, flight, age, town, dpr, exposure, focusMode, theme;
uniform vec3 accent;
uniform vec2 cursor;
attribute vec3 albedo;
attribute vec3 grain;
varying vec3 tint;
varying float strength;
varying float vTier;
varying float vSoft;
float hash(vec3 p) {
  return fract(sin(dot(p, vec3(45.5, 88.1, 11.8))) * 1475.37);
}
float sequence(vec3 p) {
  float a = age;
  if (town < 1.5) a -= p.y * 0.006;
  else if (town < 2.5) a -= abs(p.x) * 0.007 + 0.35 * sin(p.y * 0.045);
  else if (town < 3.5) a -= (p.x + 180.0) * 0.004;
  else if (town < 4.5) a -= length(p.xz) * 0.012;
  else if (town < 5.5) a -= step(0.0, p.x) * 0.7 + p.y * 0.003;
  else a -= p.y * 0.004 + sin(p.y * 0.06 + atan(p.x, p.z)) * 0.32;
  return smoothstep(-0.16, 0.32, a) * (1.0 - smoothstep(0.6, 2.6, a));
}`;

const surface = `
  void main() {
    // Softer occlusion in background skyline so landmarks blend gently into winter night haze
    strength = mix(0.42, 0.78, focusMode) * (1.0 - smoothstep(0.02, 0.54, flight));
    vTier = 0.0;
    vSoft = 1.0 - focusMode;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

const lights = `
  void main() {
    vec3 p = position;
    float tier = grain.x;
    float seed = grain.y;
    float sizeHint = grain.z;
    vTier = tier;
    vSoft = 1.0 - focusMode;

    float twinkle = pow(0.5 + 0.5 * sin(time * (tier > 1.5 ? 2.6 : 1.9) + seed * 83.0), tier > 1.5 ? 6.0 : 10.0);
    float pulse = sequence(p);

    // Smooth radial dispersion on city switch / tree collapse
    float r = smoothstep(0.22 * seed, 0.84 + 0.16 * seed, flight);
    float a = seed * 62.0 + r * 3.7;
    p += r * vec3(315.0 * cos(a), 350.0 * seed + 135.0 * sin(2.0 * a), 275.0 * sin(a));

    // Celebratory floating sparks triggered by interactive city wish wave
    float fly = step(0.962, seed) * pulse;
    p += vec3(44.0 * sin(time + seed * 700.0), 90.0 + 92.0 * cos(seed * 430.0), 62.0 * cos(a)) * fly;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vec4 clip = projectionMatrix * mv;
    float hover = 1.0 - smoothstep(0.01, 0.19, length(clip.xy / clip.w - cursor));
    clip.xy += 0.016 * hover * vec2(cos(a), sin(a)) * clip.w;
    gl_Position = clip;

    float hot = step(0.972, seed) * twinkle;
    float gain = clamp(12.2 / max(0.01, -mv.z), 0.52, 1.65);

    // Slightly softer defocused bokeh when in background ring; razor-crisp when inspecting in focus mode
    float baseSize = tier > 1.5
      ? (2.45 + 1.45 * sizeHint + twinkle * 2.1)
      : tier > 0.5
      ? (1.65 + 0.65 * sizeHint + hot * 1.8)
      : (1.04 + 0.62 * seed + hot * 2.1);
    float bokehInflate = mix(1.24, 1.0, focusMode);
    gl_PointSize = dpr * gain * (baseSize * bokehInflate + fly * 1.3);

    // Harmonize distant city lights with the realistic winter scene (tame harsh neon green / sticker contrast)
    float isGreen = step(2.5, theme) * step(theme, 3.5);
    float isDiamond = step(3.5, theme);
    vec3 warmNight = vec3(1.0, 0.72, 0.36);
    vec3 starNight = vec3(0.68, 0.78, 1.12);
    vec3 envBlend = isGreen > 0.5 ? warmNight : isDiamond > 0.5 ? starNight : mix(warmNight, accent, 0.45);

    // Desaturate overly neon architectural tones slightly when behind the tree so they feel distant & atmospheric
    float luma = dot(albedo, vec3(0.299, 0.587, 0.114));
    vec3 naturalAlbedo = mix(vec3(luma), albedo, mix(0.62, 1.0, focusMode));
    // Tame bright green eaves on landmarks in snowy Classic Green night so they glow warm amber-jade instead of laser green
    if (focusMode < 0.5 && isGreen > 0.5) {
      naturalAlbedo = mix(naturalAlbedo, warmNight * (0.55 + 0.55 * luma), 0.48);
    }

    float accentMix = tier > 1.5 ? 0.12 : tier > 0.5 ? 0.16 : 0.18;
    float baseBright = tier > 1.5 ? 1.65 : tier > 0.5 ? 1.52 : 0.88;
    vec3 blended = mix(naturalAlbedo, accent, accentMix * mix(0.45, 1.0, focusMode));
    blended = mix(blended, envBlend * (0.58 + 0.52 * luma), (1.0 - focusMode) * 0.32);

    tint = blended * (baseBright + 0.78 * twinkle + 0.42 * hover);

    if (cameraPosition.y < 0.0) {
      gl_PointSize *= 0.54;
      tint *= 0.20;
    }

    if (town == 3.0 && p.y < 155.0 && abs(p.x) < 69.0) {
      tint *= 0.8 + 0.52 * pow(0.5 + 0.5 * cos(p.y * 1.047), 4.0);
    }

    tint += mix(vec3(1.0, 0.74, 0.36), accent, seed) * (0.36 * pulse + hot * 0.62 + fly * 0.38);

    if (town == 6.0) tint += pulse * (0.42 + 0.42 * cos(vec3(0.0, 2.0, 4.0) + p.y * 0.054 + age * 3.0));
    if (town == 5.0) tint *= 1.0 + 0.52 * pulse * sin(age * 9.0 + step(0.0, p.x) * 3.14);
    if (town == 3.0) tint += vec3(0.5, 0.62, 0.18) * fly;

    // Atmospheric winter depth fog softens landmarks behind the falling snow
    float depthHaze = mix(smoothstep(24.0, 7.2, -mv.z) * 0.72 + 0.28, 1.0, focusMode);
    float tierAlpha = tier > 1.5 ? 0.92 : tier > 0.5 ? 0.82 : (0.18 + 0.24 * seed);
    strength = exposure * depthHaze * (1.0 - smoothstep(0.48, 1.0, r)) * tierAlpha * mix(1.0, 0.34, r);
  }`;

function material(uniforms, points) {
  return new T.ShaderMaterial({
    uniforms,
    colorWrite: points,
    side: T.DoubleSide,
    transparent: points,
    depthWrite: !points,
    polygonOffset: !points,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
    blending: points ? T.AdditiveBlending : T.NormalBlending,
    vertexShader: common + (points ? lights : surface),
    fragmentShader:
      `uniform float town; varying vec3 tint; varying float strength; varying float vTier; varying float vSoft; void main() {` +
      (points
        ? `vec2 p = gl_PointCoord * 2.0 - 1.0;
           float r2 = dot(p, p);
           if (r2 > 1.0) discard;
           // Softer optical depth-of-field bokeh falloff when in background skyline
           float falloff = mix(vTier > 0.5 ? (vTier > 1.5 ? 2.5 : 4.2) : 3.8, 2.25, vSoft * 0.68);
           float core = exp(-falloff * r2) * (1.0 - smoothstep(0.58, 1.0, sqrt(r2)));
           if (vTier > 1.5) {
             float star = exp(-6.5 * abs(p.x)) * exp(-2.0 * abs(p.y)) + exp(-6.5 * abs(p.y)) * exp(-2.0 * abs(p.x));
             core = clamp(core + star * mix(0.42, 0.18, vSoft), 0.0, 1.0);
           }
           gl_FragColor = vec4(tint, core * strength);`
        : `if (strength < fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.005837))))) discard;
           gl_FragColor = vec4(0.0);`) +
      `}`,
  });
}

// All 18 unique representative landmarks across all 6 cities (zero duplicates).
const ALL_LANDMARKS = [];
for (let cid = 1; cid <= 6; cid++) {
  for (let fn = 1; fn <= 3; fn++) ALL_LANDMARKS.push({ id: cid, n: fn });
}

export function skyline(s) {
  let state = 937, last = 0, active = null, old = null;
  function rand() {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  }
  const distant = district(rand);
  distant.renderOrder = -8;
  s.scene.add(distant);

  function build(id, frame) {
    const key = id * 10 + frame;
    state = key * 311;
    const accent = new T.Color(atlas[id][1]);
    const parts = [];
    const root = new T.Group();
    s.scene.add(root);

    const heroOrder = [frame, (frame % 3) + 1, ((frame + 1) % 3) + 1];
    if (id === 1 && frame === 1) heroOrder.splice(1, 2, 3, 2);

    const ordered = [];
    for (const [idx, n] of heroOrder.entries()) {
      ordered.push({ cid: id, n, isHero: true, heroIdx: idx });
    }
    for (const item of ALL_LANDMARKS) {
      if (item.id === id) continue;
      ordered.push({ cid: item.id, n: item.n, isHero: false, heroIdx: -1 });
    }

    const ringSlots = [];
    const total = ordered.length; // 18
    for (let k = 0; k < total; k++) {
      const angle = Math.PI + ((k - (total - 1) / 2) / total) * (Math.PI * 1.92);
      ringSlots.push(angle);
    }

    const heroSlotIdx = [11, 6, 9];
    const usedSlots = new Set(heroSlotIdx);
    const companionSlots = [];
    for (let k = 0; k < total; k++) {
      if (!usedSlots.has(k)) companionSlots.push(k);
    }

    let compPtr = 0;
    for (const item of ordered) {
      const slotIdx = item.isHero ? heroSlotIdx[item.heroIdx] : companionSlots[compPtr++];
      const angle = ringSlots[slotIdx];
      const { mesh, dust, size } = cityModel(item.cid, item.n, rand, item.isHero ? 'hero' : 'ring');
      const itemAccent = item.isHero
        ? accent
        : new T.Color(atlas[item.cid][1]).lerp(accent, 0.42);
      const uniforms = {
        accent: { value: itemAccent },
        time: { value: 0 },
        age: { value: 100 },
        town: { value: item.cid },
        exposure: { value: 1 },
        dpr: { value: 1 },
        cursor: { value: new T.Vector2(5, 5) },
        flight: { value: 1 },
        focusMode: { value: 0 },
        theme: { value: 4 },
      };
      const solid = new T.Mesh(mesh, material(uniforms, false));
      const points = new T.Points(dust, material(uniforms, true));
      points.name = item.isHero ? 'City lights' : 'Ring city lights';
      points.renderOrder = item.isHero ? -7 : -8;
      const group = new T.Group();
      group.add(solid, points);
      group.name = atlas[item.cid][2].split('|')[item.n - 1];
      root.add(group);
      parts.push({
        cid: item.cid,
        n: item.n,
        isHero: item.isHero,
        heroIdx: item.heroIdx,
        angle,
        slotIdx,
        group,
        size,
        uniforms,
        solid,
      });
    }

    return {
      key, id, root, parts, level: 1,
      dispose() {
        s.scene.remove(root);
        root.traverse((o) => {
          if (o.geometry) {
            o.geometry.dispose();
            o.material.dispose();
          }
        });
      },
    };
  }

  const ray = new T.Raycaster();
  s.cityAt = (x, y) => {
    if (!active) return null;
    ray.setFromCamera({ x, y }, s.camera);
    const hit = ray.intersectObjects(
      active.parts.filter((b) => b.group.visible && b.isHero).map((b) => b.solid),
      false,
    )[0];
    return hit && active.parts.find((b) => b.solid === hit.object)?.n;
  };

  function update(id, time) {
    const dt = Math.max(0, time - last);
    last = time;
    const frame = s.frame || 1, key = id * 10 + frame;
    if ((active?.key || 0) !== (id ? key : 0)) {
      old?.dispose();
      old = active;
      active = id ? build(id, frame) : null;
    }
    const drift = Math.max(s.scatter || 0, 1 - (s.progress ?? 1));
    distant.visible = !!id && drift < 1;
    const env = distant.material.uniforms;
    env.clock.value = s.reducedMotion ? 0 : time;
    env.pixel.value = Math.min(2, s.dpr) * Math.min(1.18, s.height / 800);
    env.city.value = id;
    if (env.theme) env.theme.value = s.theme || 0;
    if (active) env.accent.value.copy(active.parts[0].uniforms.accent.value);
    env.flight.value = Math.max(drift, (active?.level || 0) * 0.78);

    const focus = id && s.cityFocus;
    const aspect = s.camera.aspect;
    const portrait = aspect < 1.2;
    const theta = Math.atan2(s.camera.position.x, s.camera.position.z) - (s.cityYaw || 0);
    const yaw = Math.sin(theta), zCam = Math.cos(theta);

    const cityExposure = [0, 1.18, 1.14, 1.22, 1.20, 1.16, 1.15][id] || 1.16;

    for (const bank of [old, active]) {
      if (!bank) continue;
      const leaving = bank === old;
      bank.root.rotation.y = focus ? 0 : s.cityYaw || 0;
      bank.level = s.reducedMotion
        ? Number(leaving)
        : T.MathUtils.clamp(bank.level + dt * (leaving ? 1.18 : -0.78), 0, 1);
      if (leaving && bank.level === 1) {
        bank.dispose();
        old = null;
        continue;
      }

      // Gently push landmarks slightly further back in background mode so they embrace the tree with soft depth
      const ringR = portrait ? Math.max(7.2, aspect * 8.9) : 8.8;
      const heroR = portrait ? Math.max(6.0, aspect * 7.2) : 7.35;

      for (const [i, b] of bank.parts.entries()) {
        const { group, size, uniforms: u, isHero, angle } = b;
        const radius = isHero ? heroR : ringR + (b.slotIdx % 2) * 1.25;
        const px =
          portrait && isHero && b.heroIdx !== 2
            ? (b.heroIdx === 0 ? -1 : 1) * Math.min(5.0, aspect * 4.2)
            : Math.sin(angle) * radius;
        const pz = Math.cos(angle) * radius;

        const targetH = isHero ? (b.heroIdx === 0 ? 4.05 : 3.55) : 2.1 + (b.slotIdx % 3) * 0.32;
        const targetW = isHero ? (b.heroIdx === 0 ? 3.45 : 3.35) : 2.6;
        const mobileScale = portrait ? Math.min(1.02, aspect * 1.8) : 1.0;
        const scale = 0.80 * Math.min(targetH / size.y, targetW / size.x) * mobileScale;

        group.scale.setScalar(scale);
        group.position.set(px, 0.015, pz);
        group.rotation.y = Math.atan2(-px, -pz);

        const front = px * yaw + pz * zCam;
        const fade = T.MathUtils.smoothstep(front, 5.4, 7.9);

        const isFocusedTarget = focus && isHero && b.n === focus && !leaving;
        group.visible = drift < 1 && (focus ? isFocusedTarget : fade < 1.0);

        if (isFocusedTarget) {
          group.position.set(0, 0.015, 0);
          group.rotation.y = 0;
          group.scale.setScalar(
            Math.min(5.35 / size.y, (5.95 * Math.min(1, aspect * 1.12)) / Math.max(size.x, size.z)),
          );
        }

        u.flight.value = Math.max(drift, focus ? 0 : Math.max(fade, bank.level));
        u.age.value =
          s.cityWish?.id === bank.id && !s.reducedMotion
            ? time - s.cityWish.start - (s.cityWish.n === b.n && isHero ? 0 : 0.25 + 0.06 * i)
            : 100;
        u.time.value = s.reducedMotion ? 0 : time;
        u.focusMode.value = isFocusedTarget ? 1 : 0;
        u.theme.value = s.theme || 0;

        // Restrained dreamy exposure when behind the tree; full radiant exposure when inspecting a landmark
        const baseExp = isHero ? cityExposure : cityExposure * 0.65;
        u.exposure.value = (focus ? 1.24 : portrait ? 0.145 : 0.245) * baseExp;
        u.dpr.value = Math.min(2, s.dpr) * (focus ? 1.38 : isHero ? 0.96 : 0.84);
        u.cursor.value.fromArray((!s.reducedMotion && s.cityCursor) || [5, 5]);
      }
    }
  }
  return { update };
}
