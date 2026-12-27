import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const smooth = T.MathUtils.smoothstep;
const TAU = Math.PI * 2;

export function solstice(s) {
  let seed = 73;
  const rng = () => (((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0)) / 4294967296);

  // Soft distant winter horizon lights (ONLY subtle warm bokeh in Classic Green — zero yellow roofs in Star Diamond!)
  const glints = [];
  const colors = [];
  const glass = [];
  function spark(x, y, z, tone, size) {
    glints.push(x, y, z);
    colors.push(...tone);
    glass.push(size, rng());
  }
  for (let i = 0; i < 900; i++) {
    const a = (i * TAU) / 900 + rng() * 0.02;
    const r = 17.2 + rng() * 5.5;
    const y = 0.14 + Math.pow(rng(), 2.2) * 1.15;
    spark(
      r * Math.sin(a),
      y,
      r * Math.cos(a),
      i % 4 ? [1.55, 0.76, 0.24] : [1.05, 0.84, 0.52],
      0.042 + 0.095 * Math.pow(rng(), 3),
    );
  }

  // Suspended garlands drooping gently between fir boughs (warm tungsten fairy lights)
  const lamps = [];
  const beads = [];
  for (let loop = 0; loop < 10; loop++) {
    const h = 0.048 + loop * 0.093;
    for (let k = 0; k < 225; k++) {
      const a = (k * TAU) / 225 + loop * 1.27;
      const r = (2.14 + 0.10 * Math.sin(6 * a + loop)) * Math.pow(1 - h, 0.88) + 0.028;
      const y = 0.62 + 4.7 * h + 0.12 * Math.cos(5 * a + loop * 0.81) + 0.038 * Math.sin(11 * a + loop);
      const x = r * Math.cos(a);
      const z = r * Math.sin(a);
      if (k % 4 === 0) {
        lamps.push(x, y, z);
        beads.push(rng(), rng());
      }
    }
  }

  function jewels(parent, pos, attr, tones, bank) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('rand', new T.Float32BufferAttribute(attr, 2));
    if (bank) g.setAttribute('tone', new T.Float32BufferAttribute(tones, 3));
    const material = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: {
        level: { value: 1 },
        t: { value: 0 },
        p: { value: 0 },
        scale: { value: 0 },
        theme: { value: 4 },
        wand: { value: new T.Vector3(9, 9, 0) },
      },
      vertexShader: `
        attribute vec2 rand; ${bank ? 'attribute vec3 tone;' : ''}
        uniform float p, t, scale, level, theme;
        uniform vec3 wand;
        varying vec3 col;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          float v = 0.5 + 0.5 * sin(rand.y * 71.0 + t * (0.89 + 0.65 * rand.x));
          float h = position.y / 5.6;
          float nearHand = exp(-32.0 * length(gl_Position.xy / gl_Position.w - wand.xy)) * wand.z;
          float wave = exp(-abs((1.0 - h) - (p - 0.847) * 9.0) * 8.0);
          ${
            bank
              ? 'col = tone * (0.48 + 0.32 * v) * level; gl_PointSize = rand.x * scale / max(1.0, -mv.z);'
              : `
          float isGreen = step(2.5, theme) * step(theme, 3.5);
          float lit = smoothstep(0.48 + 0.21 * h, 0.60 + 0.19 * h, p);
          float gain = mix(1.0, 0.66, isGreen);
          col = mix(vec3(1.85, 0.74, 0.22), vec3(2.05, 1.56, 0.84), rand.x) * (0.28 + 0.68 * v + 1.15 * wave + nearHand * 4.5) * lit * gain;
          gl_PointSize = (0.072 + 0.088 * rand.y + 0.125 * wave + 0.24 * nearHand) * mix(1.0, 0.82, isGreen) * scale / max(1.0, -mv.z);`
          }
        }
      `,
      fragmentShader: `
        varying vec3 col;
        void main() {
          vec2 q = gl_PointCoord - 0.5;
          float r = length(q);
          if (r > 0.5) discard;
          float b = exp(-r * 10.5) * 0.48 + exp(-r * r * 280.0) * 1.68 + 0.09 * exp(-r * 5.2);
          gl_FragColor = vec4(col * b, 1.0 - smoothstep(0.32, 0.5, r));
        }
      `,
    });
    const m = new T.Points(g, material);
    m.renderOrder = 6;
    parent.add(m);
    return m;
  }

  const windows = jewels(s.scene, glints, glass, colors, true);
  const fairy = jewels(s.treeGroup, lamps, beads, null, false);

  const gem = new T.OctahedronGeometry(1, 0);
  const ice = new T.InstancedMesh(
    gem,
    new T.MeshPhysicalMaterial({ color: 0xffe8d6, metalness: 0.52, roughness: 0.11, clearcoat: 1, envMapIntensity: 1.8 }),
    lamps.length / 3,
  );
  const temp = new T.Object3D();
  for (let j = 0; j < lamps.length; j += 3) {
    temp.position.fromArray(lamps, j);
    temp.rotation.set(rng(), rng(), rng());
    temp.scale.set(0.017, 0.036, 0.017);
    temp.updateMatrix();
    ice.setMatrixAt(j / 3, temp.matrix);
  }
  s.treeGroup.add(ice);

  /* ------------------------------------------------------------------ */
  /* Intro comet star + tapered silky stardust wake (custom ShaderMat!) */
  /* Tapered size & opacity along k=0..1 — ZERO uniform white-dot broom */
  /* ------------------------------------------------------------------ */
  const lens = new T.Group();
  s.scene.add(lens);
  const TRAIL_COUNT = 360;
  const trail = new T.BufferGeometry();
  const points = new Float32Array(TRAIL_COUNT * 3);
  const trailMeta = new Float32Array(TRAIL_COUNT * 3); // x = k (0 head -> 1 tail), y = seedA, z = seedB
  for (let i = 0; i < TRAIL_COUNT; i++) {
    trailMeta[i * 3] = i / (TRAIL_COUNT - 1);
    trailMeta[i * 3 + 1] = rng();
    trailMeta[i * 3 + 2] = rng();
  }
  trail.setAttribute('position', new T.BufferAttribute(points, 3));
  trail.setAttribute('aMeta', new T.BufferAttribute(trailMeta, 3));

  const cometUniforms = {
    alpha: { value: 0 },
    scale: { value: 600 },
    time: { value: 0 },
    theme: { value: 4 },
  };
  const comet = new T.Points(
    trail,
    new T.ShaderMaterial({
      uniforms: cometUniforms,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: T.AdditiveBlending,
      vertexShader: `
        attribute vec3 aMeta;
        uniform float alpha, scale, time, theme;
        varying vec3 vCol;
        varying float vAlpha;
        void main() {
          float k = aMeta.x;
          float sA = aMeta.y;
          float sB = aMeta.z;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;

          // Smooth exponential taper from luminous comet head to gossamer vanishing stardust tail
          float decay = pow(1.0 - k, 1.85);
          float twinkle = 0.65 + 0.35 * sin(time * (6.0 + sA * 5.0) + sB * 40.0);
          float isDiamond = step(3.5, theme);
          vec3 headCol = mix(vec3(1.15, 0.96, 0.72), vec3(1.06, 1.08, 1.24), isDiamond);
          vec3 tailCol = mix(vec3(0.95, 0.62, 0.28), vec3(0.54, 0.64, 1.22), isDiamond);
          vCol = mix(headCol, tailCol, smoothstep(0.05, 0.75, k));
          vAlpha = alpha * decay * twinkle * (0.28 + 0.72 * pow(sA, 1.4));

          float ptSz = mix(0.005, 0.030, pow(1.0 - k, 1.4)) * (0.55 + 0.95 * pow(sB, 2.0));
          gl_PointSize = clamp(ptSz * scale / max(0.8, -mv.z), 1.0, 14.0);
        }
      `,
      fragmentShader: `
        varying vec3 vCol;
        varying float vAlpha;
        void main() {
          vec2 q = gl_PointCoord * 2.0 - 1.0;
          float r2 = dot(q, q);
          if (r2 > 1.0) discard;
          float g = exp(-r2 * 7.5) * 1.15 + exp(-r2 * 2.4) * 0.25;
          gl_FragColor = vec4(vCol * g * vAlpha, 1.0 - smoothstep(0.55, 1.0, sqrt(r2)));
        }
      `,
    }),
  );
  comet.frustumCulled = false;
  comet.renderOrder = 14;
  lens.add(comet);

  const star = new T.Mesh(
    new T.OctahedronGeometry(0.032),
    new T.MeshBasicMaterial({ color: new T.Color(3.2, 3.0, 2.8), depthTest: false, transparent: true }),
  );
  star.renderOrder = 15;
  lens.add(star);

  // Crisp, clean 4-point comet star flare (tight exponential falloff — ZERO giant muddy grey disc!)
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 256;
  const ctx = sprite.getContext('2d');
  const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 124);
  for (const [r, color] of [
    [0, 'rgba(255,255,255,1)'],
    [0.05, 'rgba(255,250,242,0.92)'],
    [0.14, 'rgba(218,226,255,0.40)'],
    [0.32, 'rgba(166,184,255,0.08)'],
    [0.58, 'rgba(130,152,255,0.01)'],
    [1, 'rgba(130,152,255,0)'],
  ]) {
    gradient.addColorStop(r, color);
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  ctx.save();
  ctx.translate(128, 128);
  for (let j = 0; j < 4; j++) {
    const rayLen = j % 2 ? 96 : 114;
    const gRay = ctx.createLinearGradient(0, 0, 0, rayLen);
    gRay.addColorStop(0, 'rgba(255,253,248,0.92)');
    gRay.addColorStop(0.24, 'rgba(220,230,255,0.34)');
    gRay.addColorStop(1, 'rgba(180,200,255,0)');
    ctx.fillStyle = gRay;
    ctx.beginPath();
    ctx.moveTo(-2.2, 0);
    ctx.quadraticCurveTo(0, 24, 0, rayLen);
    ctx.quadraticCurveTo(0, 24, 2.2, 0);
    ctx.closePath();
    ctx.fill();
    ctx.rotate(Math.PI / 2);
  }
  ctx.restore();

  const glow = new T.Sprite(
    new T.SpriteMaterial({
      map: new T.CanvasTexture(sprite),
      blending: T.AdditiveBlending,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    }),
  );
  glow.renderOrder = 16;
  glow.scale.setScalar(0.68);
  lens.add(glow);

  /* ------------------------------------------------------------------ */
  /* Detailed climax flying gift parcels (lid overhang + satin ribbon + bow) */
  /* ------------------------------------------------------------------ */
  function buildDetailedParcelGeom(bodyHex, lidHex, ribbonHex) {
    const parts = [];
    function pushGeo(geo, x, y, z, hex, rx = 0, ry = 0, rz = 0) {
      geo.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x, y, z);
      const nonIdx = geo.index ? geo.toNonIndexed() : geo;
      const col = new T.Color(hex);
      const n = nonIdx.attributes.position.count;
      const arr = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) col.toArray(arr, i * 3);
      nonIdx.setAttribute('color', new T.BufferAttribute(arr, 3));
      parts.push(nonIdx);
    }
    pushGeo(new RoundedBoxGeometry(0.96, 0.84, 0.96, 2, 0.04), 0, -0.06, 0, bodyHex);
    pushGeo(new RoundedBoxGeometry(1.04, 0.22, 1.04, 2, 0.035), 0, 0.42, 0, lidHex);
    pushGeo(new RoundedBoxGeometry(0.18, 0.88, 1.0, 1, 0.02), 0, -0.06, 0, ribbonHex);
    pushGeo(new RoundedBoxGeometry(1.0, 0.88, 0.18, 1, 0.02), 0, -0.06, 0, ribbonHex);
    pushGeo(new RoundedBoxGeometry(0.20, 0.25, 1.07, 1, 0.02), 0, 0.42, 0, ribbonHex);
    pushGeo(new RoundedBoxGeometry(1.07, 0.25, 0.20, 1, 0.02), 0, 0.42, 0, ribbonHex);
    for (const side of [-1, 1]) {
      const loop = new T.TorusGeometry(0.18, 0.042, 6, 14);
      loop.scale(1.15, 0.65, 1.0);
      pushGeo(loop, side * 0.16, 0.62, 0, ribbonHex, 0, 0, side * 0.42);
    }
    pushGeo(new T.SphereGeometry(0.085, 8, 6), 0, 0.56, 0, ribbonHex);
    return mergeGeometries(parts);
  }

  const parcelPalettes = [
    [0x7f132c, 0x991937, 0xf2c678],
    [0x143e33, 0x1b5244, 0xf0c77c],
    [0x1d2d52, 0x263b69, 0xdde6ff],
    [0xefe0cc, 0xfbf1e4, 0xa81d34],
  ];
  const parcelGeoms = parcelPalettes.map(([b, l, r]) => buildDetailedParcelGeom(b, l, r));
  const parcelMat = new T.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.28,
    metalness: 0.26,
    clearcoat: 0.55,
    clearcoatRoughness: 0.18,
    envMapIntensity: 1.5,
  });

  const gifts = [];
  for (let i = 0; i < 24; i++) {
    const m = new T.Mesh(parcelGeoms[i % parcelGeoms.length], parcelMat);
    m.userData = { a: i * 2.4, c: rng(), q: rng() };
    gifts.push(m);
    lens.add(m);
  }

  const v = new T.Vector3();
  const origin = new T.Vector2(0, -0.38);
  function path(u, out) {
    const a = u * 8.9;
    const depth = 4.5 - 1.5 * Math.sin(u * 3.14159);
    const r = depth / s.camera.projectionMatrix.elements[5];
    const x = origin.x * (1 - u) + 0.58 * Math.sin(a) * Math.sin(u * Math.PI);
    const y = origin.y * (1 - u) + 0.52 * Math.sin(5.3 * u) * Math.sin(2.72 * u);
    return out.set(x * r * Math.min(1.35, s.camera.aspect), y * r, -depth);
  }

  s.startPoint = origin;
  s.wand = new T.Vector3(5, 5, 0);
  let last = 0;

  return (t, p) => {
    const u = s.reducedMotion ? 0 : t;
    const isGreen = s.theme === 3;
    const brightness = isGreen ? 0.48 * smooth(s.film || 0, 0.35, 0.72) : 0;
    windows.visible = !s.city && !s.cityFocus && brightness > 0.01;
    windows.material.uniforms.level.value = brightness;

    fairy.visible = p > 0.48 && s.theme !== 4;
    ice.visible = p > 0.78 && s.theme !== 4;
    const scaleVal = s.height * s.dpr * 0.5 * s.camera.projectionMatrix.elements[5];
    for (const m of [fairy, windows]) {
      const un = m.material.uniforms;
      un.p.value = p;
      un.t.value = u;
      un.theme.value = s.theme || 0;
      un.wand.value = s.wand;
      un.scale.value = scaleVal;
    }

    s.wand.z *= Math.exp(-2.35 * Math.min(0.05, Math.max(0, t - last)));
    last = t;

    const travel = s.journey || 0;
    const fly = s.film ?? 0;
    const f = travel || fly / 0.294;
    lens.position.copy(s.camera.position);
    lens.quaternion.copy(s.camera.quaternion);
    const active = f > 0 && f < 1 && !s.reducedMotion;
    star.visible = glow.visible = comet.visible = active;
    if (active) {
      path(f, star.position);
      glow.position.copy(star.position);
      const alpha = smooth(f, 0, 0.085) * (1 - smooth(f, 0.80, 1));
      star.rotation.y = t * 4.5;
      star.material.opacity = glow.material.opacity = alpha;
      cometUniforms.alpha.value = alpha * 0.92;
      cometUniforms.scale.value = scaleVal;
      cometUniforms.time.value = u;
      cometUniforms.theme.value = s.theme || 0;
      for (let i = 0; i < TRAIL_COUNT; i++) {
        const k = i / (TRAIL_COUNT - 1);
        path(Math.max(0, f - k * 0.175), v);
        // Tight, elegant stardust stream widening only subtly as it evaporates into mist
        const spread = k * k * 0.042 + k * 0.009;
        v.x += spread * Math.sin(i * 3.7 + t * 5.2);
        v.y += spread * Math.cos(i * 11.3 + t * 6.1);
        v.z += spread * 1.4 * Math.sin(i * 2.1);
        v.toArray(points, i * 3);
      }
      trail.attributes.position.needsUpdate = true;
    }

    for (const m of gifts) {
      const { a, c, q } = m.userData;
      const d = (fly - 0.758 - 0.034 * q) / 0.165;
      m.visible = !s.reducedMotion && d > 0 && d < 1;
      if (!m.visible) continue;
      const z = 8.8 - 7.8 * d;
      const r = 0.56 + 4.15 * d;
      m.position.set(
        r * Math.cos(a) * Math.min(1.44, s.camera.aspect) * (0.78 + c),
        2.55 - 2.75 * d + Math.sin(a) * r * 0.84,
        -z,
      );
      m.rotation.set(a + d * 3.6, c + d * 4.8, d * 3.4);
      m.scale.setScalar((0.062 + c * 0.082) * smooth(d, 0, 0.18) * (1 - smooth(d, 0.74, 1)));
    }
  };
}
