import {district} from './District.js';
import * as T from 'three';
import {atlas} from './Atlas.js';
import {cityModel} from './CityModel.js';

const common = `
uniform float time, flight, age, town, dpr, exposure;
uniform vec3 accent;
uniform vec2 cursor;
attribute vec3 albedo;
attribute vec3 grain;
varying vec3 tint;
varying float strength;
varying float vTier;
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
    // Balanced depth occlusion keeps landmarks crisp and dimensional without feeling heavy.
    strength = 0.78 * (1.0 - smoothstep(0.02, 0.54, flight));
    vTier = 0.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

const lights = `
  void main() {
    vec3 p = position;
    float tier = grain.x;
    float seed = grain.y;
    float sizeHint = grain.z;
    vTier = tier;

    float twinkle = pow(0.5 + 0.5 * sin(time * (tier > 1.5 ? 2.8 : 2.1) + seed * 83.0), tier > 1.5 ? 6.0 : 10.0);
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
    float gain = clamp(12.2 / max(0.01, -mv.z), 0.56, 1.72);

    // Tiered particle sizing (golden sweet spot: vibrant jewel colors + razor-sharp contours)
    float baseSize = tier > 1.5
      ? (2.55 + 1.55 * sizeHint + twinkle * 2.4)
      : tier > 0.5
      ? (1.72 + 0.68 * sizeHint + hot * 2.0)
      : (1.08 + 0.66 * seed + hot * 2.3);
    gl_PointSize = dpr * gain * (baseSize + fly * 1.3);

    float accentMix = tier > 1.5 ? 0.12 : tier > 0.5 ? 0.16 : 0.18;
    float baseBright = tier > 1.5 ? 1.88 : tier > 0.5 ? 1.78 : 0.98;
    tint = mix(albedo, accent, accentMix) * (baseBright + 0.95 * twinkle + 0.42 * hover);

    if (cameraPosition.y < 0.0) {
      gl_PointSize *= 0.54;
      tint *= 0.22;
    }

    if (town == 3.0 && p.y < 155.0 && abs(p.x) < 69.0) {
      tint *= 0.8 + 0.52 * pow(0.5 + 0.5 * cos(p.y * 1.047), 4.0);
    }

    tint += mix(vec3(1.0, 0.72, 0.34), accent, seed) * (0.38 * pulse + hot * 0.72 + fly * 0.38);

    if (town == 6.0) tint += pulse * (0.42 + 0.42 * cos(vec3(0.0, 2.0, 4.0) + p.y * 0.054 + age * 3.0));
    if (town == 5.0) tint *= 1.0 + 0.52 * pulse * sin(age * 9.0 + step(0.0, p.x) * 3.14);
    if (town == 3.0) tint += vec3(0.5, 0.62, 0.18) * fly;

    float tierAlpha = tier > 1.5 ? 1.0 : tier > 0.5 ? 0.92 : (0.21 + 0.28 * seed);
    strength = exposure * (1.0 - smoothstep(0.48, 1.0, r)) * tierAlpha * mix(1.0, 0.34, r);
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
      `uniform float town; varying vec3 tint; varying float strength; varying float vTier; void main() {` +
      (points
        ? `vec2 p = gl_PointCoord * 2.0 - 1.0;
           float r2 = dot(p, p);
           if (r2 > 1.0) discard;
           float core = exp(- (vTier > 0.5 ? (vTier > 1.5 ? 2.4 : 4.2) : 3.8) * r2);
           if (vTier > 1.5) {
             float star = exp(-6.5 * abs(p.x)) * exp(-2.0 * abs(p.y)) + exp(-6.5 * abs(p.y)) * exp(-2.0 * abs(p.x));
             core = clamp(core + star * 0.42, 0.0, 1.0);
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
  for (let fn = 1; fn <= 3; fn++) ALL_LANDMARKS.push({id: cid, n: fn});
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

    // 1. Primary city's 3 hero landmarks (full micro-sculpt detail)
    const heroOrder = [frame, (frame % 3) + 1, ((frame + 1) % 3) + 1];
    if (id === 1 && frame === 1) heroOrder.splice(1, 2, 3, 2);

    const ordered = [];
    for (const [idx, n] of heroOrder.entries()) {
      ordered.push({cid: id, n, isHero: true, heroIdx: idx});
    }
    // 2. Remaining 15 unique landmarks from the other 5 cities — ZERO duplicates!
    // Interleaved cleanly around the 360° circle to embrace the entire tree.
    for (const item of ALL_LANDMARKS) {
      if (item.id === id) continue;
      ordered.push({cid: item.id, n: item.n, isHero: false, heroIdx: -1});
    }

    // Assign every landmark a unique evenly-spaced angle around the tree (back-heavy so
    // the camera's front opening stays clean while the entire skyline wraps 360° seamlessly).
    // Hero angles sit prominently left-back, dead-center-back-left/right, and right-back
    // so there is NEVER an empty gap behind the tree or between landmarks!
    const ringSlots = [];
    const total = ordered.length; // 18
    for (let k = 0; k < total; k++) {
      // Shift slightly so no building blocks the camera at theta = 0 (front +Z)
      const angle = Math.PI + ((k - (total - 1) / 2) / total) * (Math.PI * 1.92);
      ringSlots.push(angle);
    }

    // Pick 3 prime hero slots visible directly beside and behind the tree at landing:
    // Left-front-ish (~ -1.05 rad from back), Right-front-ish (~ +1.05 rad from back),
    // and Center-back (~ 0 rad from back) so the gap right behind the tree is filled!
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
      const {mesh, dust, size} = cityModel(item.cid, item.n, rand, item.isHero ? 'hero' : 'ring');
      const itemAccent = item.isHero
        ? accent
        : new T.Color(atlas[item.cid][1]).lerp(accent, 0.42);
      const uniforms = {
        accent: {value: itemAccent},
        time: {value: 0},
        age: {value: 100},
        town: {value: item.cid},
        exposure: {value: 1},
        dpr: {value: 1},
        cursor: {value: new T.Vector2(5, 5)},
        flight: {value: 1},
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
        root.traverse(o => {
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
    ray.setFromCamera({x, y}, s.camera);
    const hit = ray.intersectObjects(
      active.parts.filter(b => b.group.visible && b.isHero).map(b => b.solid),
      false
    )[0];
    return hit && active.parts.find(b => b.solid === hit.object)?.n;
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
    if (active) env.accent.value.copy(active.parts[0].uniforms.accent.value);
    env.flight.value = Math.max(drift, (active?.level || 0) * 0.78);

    const focus = id && s.cityFocus;
    const aspect = s.camera.aspect;
    const portrait = aspect < 1.2;
    const theta = Math.atan2(s.camera.position.x, s.camera.position.z) - (s.cityYaw || 0);
    const yaw = Math.sin(theta), zCam = Math.cos(theta);

    const cityExposure = [0, 1.32, 1.28, 1.38, 1.34, 1.32, 1.3][id] || 1.3;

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

      const ringR = portrait ? Math.max(6.4, aspect * 8.2) : 7.8;
      const heroR = portrait ? Math.max(5.1, aspect * 6.4) : 6.15;

      for (const [i, b] of bank.parts.entries()) {
        const {group, size, uniforms: u, isHero, angle} = b;
        const radius = isHero ? heroR : ringR + (b.slotIdx % 2) * 1.15;
        const px = portrait && isHero && b.heroIdx!==2 ? (b.heroIdx===0?-1:1)*Math.min(4.6,aspect*3.88) : Math.sin(angle)*radius;
        const pz = Math.cos(angle) * radius;

        const targetH = isHero ? (b.heroIdx === 0 ? 4.22 : 3.65) : 2.15 + (b.slotIdx % 3) * 0.34;
        const targetW = isHero ? (b.heroIdx === 0 ? 3.55 : 3.45) : 2.65;
        const mobileScale = portrait ? Math.min(1.05, aspect * 1.85) : 1.0;
        const scale = .82*Math.min(targetH / size.y, targetW / size.x) * mobileScale;

        group.scale.setScalar(scale);
        group.position.set(px, 0.015, pz);
        // Face inward toward the Christmas tree so every facade looks majestic from any orbit angle
        group.rotation.y = Math.atan2(-px, -pz);

        const front = px * yaw + pz * zCam;
        const fade = T.MathUtils.smoothstep(front, 5.2, 7.6);

        const isFocusedTarget = focus && isHero && b.n === focus && !leaving;
        group.visible = drift < 1 && (focus ? isFocusedTarget : fade < 1.0);

        if (isFocusedTarget) {
          group.position.set(0, 0.015, 0);
          group.rotation.y = 0;
          group.scale.setScalar(
            Math.min(5.35 / size.y, 5.95 * Math.min(1, aspect * 1.12) / Math.max(size.x, size.z))
          );
        }

        u.flight.value = Math.max(drift, focus ? 0 : Math.max(fade, bank.level));
        u.age.value =
          s.cityWish?.id === bank.id && !s.reducedMotion
            ? time - s.cityWish.start - (s.cityWish.n === b.n && isHero ? 0 : 0.25 + 0.06 * i)
            : 100;
        u.time.value = s.reducedMotion ? 0 : time;

        const baseExp = isHero ? cityExposure : cityExposure * 0.72;
        u.exposure.value = (focus ? 1.14 : portrait ? 0.185 : 0.38) * baseExp;
        u.dpr.value = Math.min(2, s.dpr) * (focus ? 1.38 : isHero ? 1.02 : 0.86);
        u.cursor.value.fromArray((!s.reducedMotion && s.cityCursor) || [5, 5]);
      }
    }
  }
  return {update};
}
