import * as T from 'three';

// Camera-facing optical diffraction, layered crystalline ice-lace canopy,
// prismatic dispersion sparks, velvet holiday ribbon, and organic crystal star crown.
export function optics(s) {
  let seed = 9312;
  const rand = () => (((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0)) / 4294967296);

  const un = {
    time: { value: 0 },
    p: { value: 0 },
    size: { value: 1 },
    theme: { value: 0 },
    turn: { value: 0 },
    tap: { value: new T.Vector3() },
    flash: { value: 0 },
  };
  const additive = {
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    uniforms: un,
  };

  /* ------------------------------------------------------------------ */
  /* 1. Layered crystalline bough skirts for Star Diamond (theme === 4) */
  /*    Builds a real multi-tiered scalloped translucent ice-silk veil  */
  /*    with shadow pockets underneath and bright frosted edges above.  */
  /* ------------------------------------------------------------------ */
  const skirtPos = [];
  const skirtUv = [];
  const skirtMeta = []; // x = tier01, y = scallopEdge, z = lobePhase
  const skirtIdx = [];
  const tiers = 10;
  const segA = 76;
  const segV = 6;
  for (let tier = 0; tier < tiers; tier++) {
    const t01 = tier / (tiers - 1); // 0 bottom .. 1 top
    const topH = 0.14 + t01 * 0.84;
    const drop = (0.145 - 0.068 * t01) * (1.0 + 0.08 * Math.sin(tier * 2.3));
    const botH = Math.max(0.015, topH - drop);
    const lobes = Math.round(9 - t01 * 4);
    const phase = tier * 1.92;
    const baseVertex = skirtPos.length / 3;

    for (let iv = 0; iv <= segV; iv++) {
      const v = iv / segV; // 0 = inner top, 1 = outer hanging hem
      const h = topH + (botH - topH) * Math.pow(v, 0.88);
      const coneTopR = 2.15 * Math.pow(Math.max(0.001, 1 - topH), 0.88) * 0.52 + 0.03;
      const coneBotR = (2.68 - 0.15 * t01) * Math.pow(Math.max(0.001, 1 - botH), 0.90) + 0.09;
      for (let ia = 0; ia <= segA; ia++) {
        const u = ia / segA;
        const a = u * Math.PI * 2;
        const scallop =
          1.0 +
          (0.14 + 0.05 * (1 - t01)) * Math.cos(lobes * a + phase) +
          0.055 * Math.sin((lobes * 2 - 1) * a - phase * 1.4);
        const flare = Math.pow(v, 0.78);
        const r = (coneTopR + (coneBotR - coneTopR) * flare) * (1.0 + (scallop - 1.0) * v);
        // Gentle bough drape: slight arch near middle, delicate curl at the outer tip
        const drapeY =
          0.54 +
          4.86 * h +
          0.11 * Math.sin(v * Math.PI) * (1 - t01 * 0.6) +
          0.065 * v * Math.cos(lobes * a + phase) * (1 - t01 * 0.5);
        skirtPos.push(Math.sin(a) * r, drapeY, Math.cos(a) * r);
        skirtUv.push(u, v);
        skirtMeta.push(t01, Math.max(0, (scallop - 0.86) / 0.34), Math.sin(lobes * a + phase) * 0.5 + 0.5);
      }
    }
    const stride = segA + 1;
    for (let iv = 0; iv < segV; iv++) {
      for (let ia = 0; ia < segA; ia++) {
        const a0 = baseVertex + iv * stride + ia;
        const a1 = a0 + 1;
        const b0 = a0 + stride;
        const b1 = b0 + 1;
        skirtIdx.push(a0, b0, a1, a1, b0, b1);
      }
    }
  }
  const skirtGeo = new T.BufferGeometry();
  skirtGeo.setAttribute('position', new T.Float32BufferAttribute(skirtPos, 3));
  skirtGeo.setAttribute('uv', new T.Float32BufferAttribute(skirtUv, 2));
  skirtGeo.setAttribute('meta', new T.Float32BufferAttribute(skirtMeta, 3));
  skirtGeo.setIndex(skirtIdx);
  skirtGeo.computeVertexNormals();

  // Deep midnight-indigo crystalline shadow lining gives each skirt tier dramatic depth contrast.
  const skirtShadow = new T.Mesh(
    skirtGeo,
    new T.ShaderMaterial({
      uniforms: un,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.NormalBlending,
      vertexShader: `
        attribute vec3 meta;
        uniform float p, turn;
        varying vec2 vUv;
        varying vec3 vMeta;
        varying float vFacing;
        void main() {
          vUv = uv;
          vMeta = meta;
          vec3 x = position;
          float a = turn * 0.14;
          x.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * x.xz;
          float grow = smoothstep(0.28 + meta.x * 0.34, 0.56 + meta.x * 0.28, p);
          x.xz *= mix(0.25, 0.965, grow);
          vec3 n = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(x, 1.0);
          vFacing = abs(dot(n, normalize(-mv.xyz)));
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform float p;
        varying vec2 vUv;
        varying vec3 vMeta;
        varying float vFacing;
        void main() {
          float grow = smoothstep(0.32 + vMeta.x * 0.32, 0.62 + vMeta.x * 0.26, p);
          float body = smoothstep(0.02, 0.22, vUv.y) * (1.0 - smoothstep(0.74, 1.0, vUv.y));
          // Deep indigo-violet velvet shadow pockets under each crystalline shelf (p2 / p13 depth contrast)
          vec3 shade = mix(vec3(0.010, 0.012, 0.036), vec3(0.028, 0.022, 0.068), vUv.y);
          float alpha = body * grow * mix(0.66, 0.34, vFacing) * (0.76 + 0.24 * (1.0 - vMeta.x));
          gl_FragColor = vec4(shade, alpha);
        }
      `,
    }),
  );
  skirtShadow.renderOrder = 2;
  skirtShadow.frustumCulled = false;
  s.treeGroup.add(skirtShadow);

  // Luminous translucent crystal-lace veil with Fresnel frost rims and subtle prismatic iridescence.
  const skirtVeil = new T.Mesh(
    skirtGeo,
    new T.ShaderMaterial({
      ...additive,
      side: T.DoubleSide,
      forceSinglePass: true,
      vertexShader: `
        attribute vec3 meta;
        uniform float p, turn, time;
        uniform vec3 tap;
        varying vec2 vUv;
        varying vec3 vMeta;
        varying float vFresnel;
        varying float vDepth;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vMeta = meta;
          vec3 x = position;
          float a = turn * 0.14;
          x.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * x.xz;
          float grow = smoothstep(0.28 + meta.x * 0.34, 0.56 + meta.x * 0.28, p);
          x.xz *= mix(0.22, 1.0, grow);
          vWorldPos = x;
          vec3 n = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(x, 1.0);
          vec3 viewDir = normalize(-mv.xyz);
          vFresnel = pow(1.0 - abs(dot(n, viewDir)), 2.1);
          vDepth = smoothstep(-0.6, 0.85, (modelViewMatrix * vec4(x, 0.0)).z);
          gl_Position = projectionMatrix * mv;
          vec2 d = gl_Position.xy / gl_Position.w - tap.xy;
          float hand = exp(-dot(d, d) * 34.0) * tap.z;
          gl_Position.xy += d * gl_Position.w * hand * 0.32;
        }
      `,
      fragmentShader: `
        uniform float time, p;
        varying vec2 vUv;
        varying vec3 vMeta;
        varying float vFresnel;
        varying float vDepth;
        varying vec3 vWorldPos;
        void main() {
          float grow = smoothstep(0.30 + vMeta.x * 0.34, 0.58 + vMeta.x * 0.26, p);
          float u = vUv.x;
          float v = vUv.y;
          // Radial crystalline silk pleats + scalloped hem highlight
          float ribs = 0.5 + 0.5 * sin(u * 188.5 + v * 14.0 + vMeta.x * 9.0);
          float fineThreads = pow(0.5 + 0.5 * sin(u * 420.0 - v * 28.0 + time * 0.22), 6.0);
          float hemGlow = exp(-abs(v - 0.90) * 18.0) * (0.65 + 0.65 * vMeta.y);
          float upperSheen = smoothstep(0.10, 0.82, v) * (1.0 - smoothstep(0.92, 1.0, v));
          float shimmer = 0.84 + 0.16 * sin(time * 1.15 + u * 31.4 + vMeta.x * 13.0);

          // Base glacial silver-violet palette with delicate prismatic dispersion along scalloped frost lace
          vec3 ice = mix(vec3(0.26, 0.34, 0.80), vec3(0.84, 0.85, 1.06), 0.28 + 0.72 * v);
          vec3 prism = 0.54 + 0.46 * cos(6.2831 * (u * 2.6 + vMeta.x * 0.92 + time * 0.04) + vec3(0.0, 2.08, 4.18));
          vec3 col = mix(ice, prism * 1.12 + vec3(0.10), 0.30 * vFresnel + 0.42 * hemGlow * vMeta.y);

          // Feathered crystalline silk hem so lower corners feel lacy & gossamer rather than sharp geometric triangles
          float intensity =
            (upperSheen * (0.062 + 0.155 * vFresnel) * (0.64 + 0.36 * ribs) +
             hemGlow * (0.22 + 0.32 * vFresnel) +
             fineThreads * upperSheen * 0.16) *
            shimmer *
            mix(0.20, 1.0, vDepth) *
            grow;
          float seamFade = smoothstep(0.0, 0.22, v) * (1.0 - smoothstep(0.86, 1.0, v));
          gl_FragColor = vec4(col * intensity * seamFade, 1.0);
        }
      `,
    }),
  );
  skirtVeil.renderOrder = 5;
  skirtVeil.frustumCulled = false;
  s.treeGroup.add(skirtVeil);

  /* ------------------------------------------------------------------ */
  /* 2. Crystalline facet dust + ground diamond carpet + spiral embers  */
  /* ------------------------------------------------------------------ */
  const geo = new T.BufferGeometry();
  const pos = [];
  const attr = []; // x = kind, y = radius, z = uSeed, w = vSeed
  function light(x, y, z, k, r) {
    pos.push(x, y, z);
    attr.push(k, r, rand(), rand());
  }

  // Facets hugging the 10 scalloped bough tiers, with concentrated diamond glints at branch tips.
  for (let i = 0; i < 9600; i++) {
    const h = 1 - Math.sqrt(rand());
    const a = rand() * 6.28318;
    const shelf = Math.min(tiers - 1, Math.floor(h * tiers));
    const t01 = shelf / (tiers - 1);
    const lobes = Math.round(9 - t01 * 4);
    const phase = shelf * 1.92;
    const scallop =
      1.0 +
      (0.14 + 0.05 * (1 - t01)) * Math.cos(lobes * a + phase) +
      0.055 * Math.sin((lobes * 2 - 1) * a - phase * 1.4);
    // Concentrate extra sparkles near the bright outer rim of each skirt
    const rimBias = i % 3 === 0 ? 0.78 + 0.24 * rand() : Math.pow(rand(), 0.48);
    const topH = 0.14 + t01 * 0.84;
    const drop = (0.145 - 0.068 * t01) * (1.0 + 0.08 * Math.sin(shelf * 2.3));
    const botH = Math.max(0.015, topH - drop);
    const edgeH = topH + (botH - topH) * Math.pow(rimBias, 0.88);
    const rMax = (2.68 - 0.15 * t01) * Math.pow(Math.max(0.001, 1 - botH), 0.90) + 0.08;
    const r = rMax * (0.26 + 0.76 * rimBias) * (1.0 + (scallop - 1.0) * rimBias);
    const y =
      0.54 +
      4.86 * edgeH +
      0.09 * Math.sin(rimBias * Math.PI) * (1 - t01 * 0.6) +
      0.06 * rimBias * Math.cos(lobes * a + phase) * (1 - t01 * 0.5) +
      (rand() - 0.5) * 0.08;
    if (y < 5.42) {
      const isStar = i % 11 === 0 || (rimBias > 0.88 && i % 5 === 0);
      light(Math.sin(a) * r, y, Math.cos(a) * r, isStar ? 1 : 0, 0.024 + 0.095 * rand() ** 4);
    }
  }

  // Ground diamond stardust carpet with concentric orbital concentration (matches p13 floor).
  for (let i = 0; i < 14600; i++) {
    const a = rand() * 6.28318;
    let r;
    if (i < 4200) {
      // Inner luminous ring right around tree foot
      r = 2.05 + (rand() + rand() - 1.0) * 0.58 + 0.35 * rand();
    } else if (i < 7400) {
      // Mid orbital echo ring
      r = 3.25 + (rand() + rand() - 1.0) * 0.72;
    } else {
      // Broad stardust floor fading smoothly outward
      r = 0.25 + Math.pow(rand(), 0.58) * 6.2;
    }
    light(r * Math.cos(a), 0.02 + rand() ** 7 * 0.20, Math.sin(a) * r, 2, 0.022 + 0.145 * rand() ** 8);
  }

  // Spiral starlight filaments weaving around the canopy.
  for (let i = 0; i < 15200; i++) {
    const h = 1 - Math.sqrt(1 - rand());
    const strand = i % 2;
    const a = 20.6 * h + (strand ? 4.32 : 1.18) + (rand() - 0.5) * 0.09;
    const j = rand() + rand() + rand() - 1.5;
    const r = (2.74 + 0.28 * j) * Math.pow(1 - h, 0.90) + 0.055;
    light(Math.sin(a) * r, 0.52 + 4.88 * h + 0.28 * j * (1 - h * 0.78), Math.cos(a) * r, 3, 0.021 + 0.105 * rand() ** 7);
  }

  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('prism', new T.Float32BufferAttribute(attr, 4));

  const dust = new T.Points(
    geo,
    new T.ShaderMaterial({
      ...additive,
      vertexShader: `
        attribute vec4 prism;
        uniform float time, p, size, theme, turn;
        uniform vec3 tap;
        varying vec3 tint;
        varying vec2 ray;
        void main() {
          float k = prism.x, u = prism.z, v = prism.w;
          vec3 x = position;
          float h = clamp(x.y / 5.5, 0.0, 1.0);
          float gold = step(0.5, theme) * step(theme, 1.5) + step(2.5, theme) * step(theme, 3.5);
          float silver = step(3.5, theme);
          float green = step(2.5, theme) * step(theme, 3.5);
          float phase = 6.28318 * u + time * (0.68 + 1.25 * v);
          float flick = pow(0.5 + 0.5 * sin(phase), 8.0);
          float lit = smoothstep(0.28 + h * 0.36, 0.54 + h * 0.29, p);
          float r = prism.y;
          float power = 0.20 + 1.18 * flick;
          ray = vec2(0.0, u);

          // Prismatic diamond spectral dispersion for Star Diamond theme (subtle, luxurious jewel fire like p2 / p3 / p13)
          vec3 spectral = 0.58 + 0.42 * cos(6.28318 * (fract(u * 3.7 + v * 1.9) + time * 0.045) + vec3(0.0, 2.15, 4.25));
          spectral *= vec3(1.08, 0.84, 1.18);
          float hasFire = silver * step(0.66, fract(u * 13.7 + v * 7.3));

          vec3 baseIce = mix(vec3(0.56, 0.68, 1.08), vec3(1.0, 0.74, 0.38), step(0.62, v));
          vec3 pale = mix(baseIce, spectral * 1.32, hasFire * (0.65 + 0.35 * flick));

          if (k == 0.0) {
            power *= 0.52 + 0.58 * v;
            if (v > 0.92) r *= 1.85;
            if (green > 0.5) {
              // Warm golden fairy sparkle nestled among classic green fir boughs
              pale = mix(vec3(1.0, 0.64, 0.24), vec3(1.0, 0.88, 0.58), v);
              power *= 0.82;
            }
          } else if (k == 1.0) {
            r = 0.24 + 0.82 * pow(v, 2.0);
            power = (0.08 + 1.58 * flick) * (0.48 + 0.56 * v);
            ray.x = 1.0;
            if (silver > 0.5) {
              pale = mix(mix(vec3(0.78, 0.84, 1.1), vec3(1.0, 0.82, 0.52), step(0.55, u)), spectral * 1.25, hasFire * 0.7);
            } else if (green > 0.5) {
              pale = mix(vec3(1.0, 0.74, 0.32), vec3(1.0, 0.94, 0.72), u);
              power *= 0.76;
            }
          } else if (k == 2.0) {
            lit = smoothstep(0.30, 0.72, p);
            float gr = length(x.xz);
            float ringBoost =
              1.62 * exp(-pow((gr - 2.38) / 0.48, 2.0)) +
              0.72 * exp(-pow((gr - 3.35) / 0.52, 2.0));
            power *= (0.14 + ringBoost) * (0.34 + 0.88 * u);
            // Warm champagne & silver-blue ground carpet like p13
            pale = mix(vec3(0.68, 0.76, 1.08), vec3(1.0, 0.72, 0.34), step(0.34, v));
            if (silver > 0.5 && hasFire > 0.5) pale = mix(pale, spectral, 0.35);
            if (v > 0.962) {
              r *= 2.85;
              ray.x = 1.0;
            }
          } else {
            float a = turn + 0.08 * sin(phase) * 0.35;
            x.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * x.xz;
            power *= (0.20 + 0.98 * silver) * (1.0 - green * 0.82);
            pale = mix(vec3(1.0, 0.56, 0.44), mix(vec3(0.58, 0.64, 1.08), spectral * 1.15, hasFire * 0.45), silver);
            if (v > 0.988) {
              r *= 4.4;
              ray.x = 1.0;
            }
          }

          vec4 mv = modelViewMatrix * vec4(x, 1.0);
          gl_Position = projectionMatrix * mv;
          // Interactive pointer/hand swirl + luminous ripple
          vec2 d = gl_Position.xy / gl_Position.w - tap.xy;
          float hand = exp(-dot(d, d) * 34.0) * tap.z;
          vec2 swirl = vec2(-d.y, d.x) * 0.42 + d;
          gl_Position.xy += swirl * gl_Position.w * hand * 0.85;

          float deep = smoothstep(-1.0, 1.0, (modelViewMatrix * vec4(x, 0.0)).z);
          power *= k == 2.0 ? 1.0 : mix(0.16, 1.0, deep);
          vec3 finalCol = mix(pale, vec3(1.0, 0.58 + 0.32 * u, 0.22 + 0.36 * u), gold * (1.0 - green * 0.35) * 0.85);
          finalCol += mix(vec3(0.75, 0.88, 1.25), vec3(1.15, 0.82, 0.42), 1.0 - silver) * hand * 1.9;
          tint = finalCol * lit * power * (1.0 + hand * 2.2);
          gl_PointSize = clamp(r * size / max(1.0, -mv.z), 1.35, 340.0);
        }
      `,
      fragmentShader: `
        varying vec3 tint;
        varying vec2 ray;
        void main() {
          vec2 q = gl_PointCoord * 2.0 - 1.0;
          float l = length(q);
          if (l > 1.0) discard;
          float c = exp(-l * l * 16.0) + 0.14 * exp(-4.2 * l);
          if (ray.x > 0.5) {
            float a = ray.y * 0.62 - 0.31;
            vec2 v = abs(mat2(cos(a), sin(a), -sin(a), cos(a)) * q);
            float beam = exp(-min(v.x, v.y) * 118.0 - l * 4.2) + 0.42 * exp(-abs(v.x - v.y) * 116.0 - l * 6.2);
            c = exp(-l * l * 620.0) * 4.6 + beam * 2.0 + 0.85 * exp(-l * 11.5) + 0.08 * exp(-l * 4.0);
          }
          gl_FragColor = vec4(tint * c, 1.0 - smoothstep(0.8, 1.0, l));
        }
      `,
    }),
  );
  dust.renderOrder = 10;
  s.treeGroup.add(dust);

  /* ------------------------------------------------------------------ */
  /* 3. Luminous spiral organza/crystal ribbon (for non-green themes)   */
  /* ------------------------------------------------------------------ */
  const vertices = [];
  const uv = [];
  const indices = [];
  for (let i = 0; i <= 700; i++) {
    const t = i / 700;
    const a = t * 21.4 + 1.21;
    const r = 2.74 * Math.pow(1 - t, 0.90) + 0.055;
    for (let j = 0; j <= 10; j++) {
      const q = j / 5 - 1;
      const R = r + q * (0.20 - 0.16 * t);
      vertices.push(Math.sin(a) * R, 0.50 + 4.90 * t + q * (0.48 - 0.32 * t), Math.cos(a) * R);
      uv.push(t, q);
      const l = i * 11 + j;
      if (i && j) indices.push(l - 12, l - 11, l, l - 12, l, l - 1);
    }
  }
  const bg = new T.BufferGeometry();
  bg.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  bg.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  bg.setIndex(indices);

  const silk = new T.Mesh(
    bg,
    new T.ShaderMaterial({
      ...additive,
      side: T.DoubleSide,
      forceSinglePass: true,
      vertexShader: `
        varying vec2 f;
        varying float light;
        uniform float turn, time;
        uniform vec3 tap;
        void main() {
          f = uv;
          float a = turn;
          vec3 x = position;
          x.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * x.xz;
          float z = (modelViewMatrix * vec4(x, 0.0)).z;
          light = mix(0.10, 1.0, smoothstep(-0.22, 0.48, z));
          gl_Position = projectionMatrix * modelViewMatrix * vec4(x, 1.0);
          vec2 d = gl_Position.xy / gl_Position.w - tap.xy;
          gl_Position.xy += d * gl_Position.w * tap.z * exp(-dot(d, d) * 36.0) * 0.7;
        }
      `,
      fragmentShader: `
        varying vec2 f;
        varying float light;
        uniform float time, p, theme;
        void main() {
          float u = f.x, x = f.y, t = time * 0.45;
          float edge = smoothstep(0.0, 0.055, u) * (1.0 - smoothstep(0.91, 1.0, u));
          float v = x + 0.08 * sin(24.0 * u + t) + 0.04 * sin(u * 53.0 - t * 2.0);
          float pulse = pow(0.5 + 0.5 * sin(42.0 * u - t * 3.2), 6.0);
          float thread = 0.0;
          for (int i = 0; i < 6; i++) {
            float k = float(i);
            float d = v + 0.22 * sin(k * 6.7 + u * (30.0 + k) + t) + 0.065 * sin(u * 78.0 + k + t);
            thread += exp(-abs(d) * 86.0);
          }
          float fade = light * edge * smoothstep(0.27 + 0.41 * u, 0.44 + 0.39 * u, p);
          vec3 prism = 0.62 + 0.38 * cos(6.28318 * (u * 1.4 - t * 0.08) + vec3(0.0, 2.0, 4.1));
          vec3 base = theme > 3.5
            ? mix(vec3(0.32, 0.40, 1.15), prism * 0.85, 0.26)
            : theme > 0.5
              ? vec3(0.90, 0.54, 0.20)
              : vec3(0.92, 0.36, 0.44);
          vec3 hot = theme > 3.5 ? vec3(0.92, 0.90, 1.06) : vec3(1.0, 0.72, 0.38);
          // More ethereal & gossamer in Star Diamond so the layered ice skirts shine through
          float weight = theme > 3.5 ? 0.62 : 0.92;
          vec3 c = base * (0.34 * exp(-abs(v) * 3.6) + 0.14 * thread) + hot * (0.16 * thread + 0.95 * exp(-abs(v) * 44.0));
          gl_FragColor = vec4(c * fade * weight * (0.76 + 1.12 * pulse), 1.0 - smoothstep(0.68, 1.0, abs(x)));
        }
      `,
    }),
  );
  silk.renderOrder = 9;
  s.treeGroup.add(silk);

  /* ------------------------------------------------------------------ */
  /* 4. Thick plush velvet red ribbon with woven gold piping (Classic Green) */
  /*    Solid depth-tested NormalBlending fabric — zero thin plastic look!   */
  /* ------------------------------------------------------------------ */
  const vPos = [];
  const vUv = [];
  const vIdx = [];
  const ribbonSteps = 560;
  const ribbonCross = 12;
  for (let i = 0; i <= ribbonSteps; i++) {
    const t = i / ribbonSteps;
    const a = t * 18.2 + 0.85; // ~2.9 majestic sweeping wraps like p12
    const waveR = 0.045 * Math.sin(a * 5.0 + t * 8.0);
    const rCenter = (2.46 + waveR) * Math.pow(1 - t, 0.88) + 0.11;
    const yCenter = 0.68 + 4.58 * t + 0.07 * Math.sin(a * 3.0);
    // Substantial velvet width tapering elegantly toward the crown
    const halfW = (0.185 - 0.105 * Math.pow(t, 0.85)) * Math.sin(Math.min(1, t * 14) * Math.PI * 0.5) * Math.sin(Math.min(1, (1 - t) * 14) * Math.PI * 0.5);
    for (let j = 0; j <= ribbonCross; j++) {
      const q = (j / ribbonCross) * 2 - 1; // -1 .. +1 across width
      // Slight fabric cup/pleat normal profile so light catches the velvet curl
      const cup = (1.0 - q * q) * 0.038 * (1 - t * 0.5);
      const R = rCenter + cup + q * halfW * 0.24;
      const Y = yCenter + q * halfW * 0.96 + 0.015 * Math.sin(t * 95.0 + q * 2.5);
      vPos.push(Math.sin(a) * R, Y, Math.cos(a) * R);
      vUv.push(t, q);
      const idx = i * (ribbonCross + 1) + j;
      if (i && j) {
        const prev = idx - (ribbonCross + 1);
        vIdx.push(prev - 1, prev, idx, prev - 1, idx, idx - 1);
      }
    }
  }
  const velvetGeo = new T.BufferGeometry();
  velvetGeo.setAttribute('position', new T.Float32BufferAttribute(vPos, 3));
  velvetGeo.setAttribute('uv', new T.Float32BufferAttribute(vUv, 2));
  velvetGeo.setIndex(vIdx);
  velvetGeo.computeVertexNormals();

  const velvetRibbon = new T.Mesh(
    velvetGeo,
    new T.ShaderMaterial({
      uniforms: un,
      transparent: true,
      depthWrite: true,
      depthTest: true,
      side: T.DoubleSide,
      vertexShader: `
        uniform float turn, p;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vUv = uv;
          vec3 x = position;
          float a = turn * 0.28;
          x.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * x.xz;
          float reveal = smoothstep(0.32 + uv.x * 0.36, 0.50 + uv.x * 0.34, p);
          x.xz *= mix(0.35, 1.0, reveal);
          vec3 n = normal;
          n.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * n.xz;
          vNormal = normalize(normalMatrix * n);
          vec4 mv = modelViewMatrix * vec4(x, 1.0);
          vViewPos = -mv.xyz;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform float time, p;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          float u = vUv.x;
          float q = vUv.y;
          float reveal = smoothstep(0.34 + u * 0.36, 0.52 + u * 0.34, p);
          float ends = smoothstep(0.0, 0.035, u) * (1.0 - smoothstep(0.95, 1.0, u));
          float alpha = reveal * ends * (1.0 - smoothstep(0.92, 1.0, abs(q)));
          if (alpha < 0.02) discard;

          vec3 N = normalize(gl_FrontFacing ? vNormal : -vNormal);
          vec3 V = normalize(vViewPos);
          vec3 L1 = normalize(vec3(0.45, 0.72, 0.68));
          vec3 L2 = normalize(vec3(-0.6, 0.35, 0.55));

          float ndv = clamp(dot(N, V), 0.0, 1.0);
          float diff1 = max(dot(N, L1), 0.0);
          float diff2 = max(dot(N, L2), 0.0);
          // Velvet grazing sheen + warm cloth folds
          float sheen = pow(1.0 - ndv, 2.4);
          float fold = 0.5 + 0.5 * sin(u * 130.0 + q * 4.5);
          float weave = 0.92 + 0.08 * sin(u * 900.0) * sin(q * 95.0);

          // Rich deep holiday burgundy-crimson velvet base (never pale pink!)
          vec3 deepVelvet = vec3(0.14, 0.006, 0.012);
          vec3 brightCrimson = vec3(0.50, 0.020, 0.032);
          vec3 warmSheen = vec3(0.78, 0.11, 0.10);
          vec3 col = mix(deepVelvet, brightCrimson, 0.24 + 0.60 * diff1 + 0.22 * diff2);
          col += warmSheen * sheen * (0.34 + 0.28 * diff1);
          col *= (0.84 + 0.16 * fold) * weave;

          // Subtle warm fairy-light pools reflected on the red velvet
          float glowPool = pow(0.5 + 0.5 * sin(u * 48.0 - time * 0.45 + q * 2.0), 5.0);
          col += vec3(0.65, 0.32, 0.08) * glowPool * 0.22;

          // Woven champagne-gold piping along both edges
          float goldEdge = smoothstep(0.76, 0.86, abs(q)) * (1.0 - smoothstep(0.90, 0.96, abs(q)));
          float goldSpec = pow(max(dot(reflect(-L1, N), V), 0.0), 16.0);
          vec3 goldCol = vec3(0.86, 0.62, 0.26) * (0.55 + 0.75 * diff1) + vec3(1.15, 0.92, 0.55) * (goldSpec * 0.9 + sheen * 0.35);
          col = mix(col, goldCol, goldEdge * 0.92);

          gl_FragColor = vec4(col, alpha * 0.96);
        }
      `,
    }),
  );
  velvetRibbon.renderOrder = 7;
  velvetRibbon.frustumCulled = false;
  s.treeGroup.add(velvetRibbon);

  /* ------------------------------------------------------------------ */
  /* 5. Organic crystal-orb star crown (matches p2 / p13, zero mechanical 16-spikes) */
  /* ------------------------------------------------------------------ */
  const crown = new T.Mesh(
    new T.PlaneGeometry(1, 1),
    new T.ShaderMaterial({
      ...additive,
      depthTest: false,
      vertexShader: `
        varying vec2 q;
        void main() {
          q = uv * 2.0 - 1.0;
          vec4 v = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          v.xy += q * 1.48;
          gl_Position = projectionMatrix * v;
        }
      `,
      fragmentShader: `
        varying vec2 q;
        uniform float time, p, theme, flash;

        float raySpike(float a, float center, float sharp, float len, float r) {
          float da = atan(sin(a - center), cos(a - center));
          return exp(-abs(da) * sharp - r * len);
        }

        void main() {
          float r = length(q);
          if (r > 1.0) discard;
          float a = atan(q.y, q.x);
          float t = time * 0.06;
          float isDiamond = step(3.5, theme);

          // Organic, varied-length diffraction rays (never symmetrical mechanical spokes)
          float rays = 0.0;
          // Primary gently canted warm-white cross
          rays += 1.05 * raySpike(a,  0.08 + t * 0.15, 19.0, 2.9, r);
          rays += 1.05 * raySpike(a,  3.22 + t * 0.15, 19.0, 2.9, r);
          rays += 0.92 * raySpike(a,  1.65 + t * 0.15, 22.0, 3.2, r);
          rays += 0.88 * raySpike(a, -1.49 + t * 0.15, 22.0, 3.4, r);
          // Asymmetric golden-violet diagonal fan rays (varied angles & falloffs)
          rays += 0.62 * raySpike(a,  0.54 - t * 0.12, 26.0, 3.7, r);
          rays += 0.56 * raySpike(a,  2.58 - t * 0.12, 28.0, 3.9, r);
          rays += 0.52 * raySpike(a, -0.58 - t * 0.12, 29.0, 4.1, r);
          rays += 0.58 * raySpike(a, -2.52 - t * 0.12, 26.0, 3.8, r);
          rays += 0.34 * raySpike(a,  1.12 + t * 0.08, 34.0, 4.5, r);
          rays += 0.32 * raySpike(a, -2.02 + t * 0.08, 34.0, 4.6, r);
          rays += 0.28 * raySpike(a,  2.08 - t * 0.08, 38.0, 4.8, r);
          // Subtle fine organic halo shimmer fan
          float fan = (0.45 + 0.55 * pow(0.5 + 0.5 * sin(a * 7.0 + 1.1 + t) * cos(a * 5.0 - 0.8 - t * 0.7), 3.0)) * exp(-r * 4.8);

          // Soft anamorphic horizontal lens gleam
          float streak = exp(-abs(q.y) * 92.0 - r * 2.5) * 0.42;

          // Crystal orb shell (p2 / p13): luminous glass sphere with chromatic Fresnel rim & inner nebula gleam
          float orbR = 0.168;
          float rimR = exp(-abs(r - (orbR + 0.005)) * 125.0);
          float rimG = exp(-abs(r - orbR) * 140.0);
          float rimB = exp(-abs(r - (orbR - 0.006)) * 120.0);
          float rimMod = 0.78 + 0.22 * sin(a * 3.0 - 0.9 + time * 0.45);
          vec3 glassRim = vec3(rimR * 0.94, rimG * 0.98, rimB * 1.42) * rimMod;

          // Interior crystal sphere refraction: clear translucent dome with starry swirl & offset crescent reflection
          float inOrb = 1.0 - smoothstep(orbR - 0.014, orbR + 0.005, r);
          float swirl = 0.5 + 0.5 * sin(a * 5.0 + r * 26.0 - time * 0.55);
          float upperHighlight = exp(-length(q - vec2(-0.048, 0.082)) * 30.0) * 0.95;
          vec3 orbInterior = (vec3(0.24, 0.34, 0.92) * (0.18 + 0.34 * swirl) + vec3(0.88, 0.92, 1.18) * upperHighlight) * inOrb;

          // Concentrated radiant core at lower-center of orb so the glass crown ring stands out vividly above it (p2 / p13)
          float rCore = length(q - vec2(0.0, -0.052 * isDiamond));
          float core = exp(-rCore * rCore * 420.0) * 2.3 + exp(-rCore * 18.0) * 0.72;
          float softHalo = exp(-r * 5.8) * 0.28;

          vec3 diamondCol =
            vec3(1.0, 0.86, 0.68) * (core * 0.88 + rays * 0.82 + streak * 0.72) +
            vec3(0.62, 0.72, 1.24) * (softHalo + fan * 0.52 + rays * 0.36 + streak * 0.48) +
            glassRim * 2.35 +
            orbInterior * 0.86;

          // Warm restrained halo for Classic Green / Gold / Rose around the sculpted 3D star
          vec3 warmCol =
            vec3(1.0, 0.78, 0.44) * (exp(-r * r * 180.0) * 1.15 + exp(-r * 8.5) * 0.44 + rays * 0.46 + streak * 0.55);

          vec3 col = mix(warmCol, diamondCol, isDiamond);
          float reveal = smoothstep(0.76, 0.86, p);
          float edgeFade = 1.0 - smoothstep(0.66, 1.0, r);
          gl_FragColor = vec4(col * (1.0 + flash * 1.25), reveal * edgeFade);
        }
      `,
    }),
  );
  crown.position.y = 5.53;
  crown.renderOrder = 18;
  crown.frustumCulled = false;
  s.treeGroup.add(crown);

  return (t, p) => {
    un.time.value = s.reducedMotion ? 0 : t;
    un.theme.value = s.theme || 0;
    un.p.value = p;
    un.size.value = s.height * s.dpr * 0.5 * s.camera.projectionMatrix.elements[5];
    un.turn.value = 1.06 - (s.orbit || 0) * 0.108;
    un.tap.value = s.wand;
    un.flash.value = s._crownFlash;

    const isDiamond = s.theme === 4;
    const isGreen = s.theme === 3;
    skirtShadow.visible = isDiamond && p > 0.28;
    skirtVeil.visible = isDiamond && p > 0.28;
    dust.visible = p > 0.28;
    silk.visible = !isGreen && p > 0.28;
    velvetRibbon.visible = isGreen && p > 0.32;
    crown.visible = p > 0.76;
  };
}
