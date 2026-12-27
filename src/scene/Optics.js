import * as T from 'three';

// Camera-facing optical diffraction, organic layered crystalline ice-lace canopy,
// prismatic dispersion fire, tailored velvet red ribbon, and clear crystal star orb.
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
  /* 1. Organic layered ice-lace bough skirts for Star Diamond (theme=4)*/
  /*    Uses grazing-angle edge feathering + organic lace alpha mask so */
  /*    tiers read as soft luminous crystalline boughs (p2/p3/p13),     */
  /*    NEVER hard geometric plastic umbrella triangles.                */
  /* ------------------------------------------------------------------ */
  const skirtPos = [];
  const skirtUv = [];
  const skirtMeta = []; // x = tier01, y = scallopEdge, z = lobePhase
  const skirtIdx = [];
  const tiers = 12;
  const segA = 88;
  const segV = 8;
  for (let tier = 0; tier < tiers; tier++) {
    const t01 = tier / (tiers - 1);
    const topH = 0.13 + t01 * 0.84;
    const drop = (0.125 - 0.056 * t01) * (1.0 + 0.06 * Math.sin(tier * 2.1));
    const botH = Math.max(0.012, topH - drop);
    const lobes = Math.round(11 - t01 * 5);
    const phase = tier * 2.18;
    const baseVertex = skirtPos.length / 3;

    for (let iv = 0; iv <= segV; iv++) {
      const v = iv / segV;
      const h = topH + (botH - topH) * Math.pow(v, 0.85);
      // Tucked organically inside the sparkling outer dust boundary so no hard triangle pokes out
      const coneTopR = 1.88 * Math.pow(Math.max(0.001, 1 - topH), 0.90) * 0.56 + 0.025;
      const coneBotR = (2.26 - 0.12 * t01) * Math.pow(Math.max(0.001, 1 - botH), 0.90) + 0.06;
      for (let ia = 0; ia <= segA; ia++) {
        const u = ia / segA;
        const a = u * Math.PI * 2;
        const scallop =
          1.0 +
          (0.11 + 0.04 * (1 - t01)) * Math.cos(lobes * a + phase) +
          0.048 * Math.sin((lobes * 2 - 1) * a - phase * 1.3) +
          0.024 * Math.cos((lobes * 3 + 1) * a + phase * 0.7);
        // Gentle curved bell flare (tucks smoothly downward at the hem)
        const flare = Math.sin(v * Math.PI * 0.52);
        const r = (coneTopR + (coneBotR - coneTopR) * flare) * (1.0 + (scallop - 1.0) * Math.pow(v, 0.9));
        const drapeY =
          0.54 +
          4.84 * h +
          0.085 * Math.sin(v * Math.PI) * (1 - t01 * 0.55) +
          0.045 * v * Math.cos(lobes * a + phase) * (1 - t01 * 0.45);
        skirtPos.push(Math.sin(a) * r, drapeY, Math.cos(a) * r);
        skirtUv.push(u, v);
        skirtMeta.push(t01, Math.max(0, (scallop - 0.88) / 0.28), Math.sin(lobes * a + phase) * 0.5 + 0.5);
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

  /* ------------------------------------------------------------------ */
  /* 1b. Deep midnight velvet Core Occluder for Star Diamond (theme=4)  */
  /*     Blocks muddy back-side additive bleed-through inside inner     */
  /*     ~62% core so front crystal lace & rainbow prism facets pop     */
  /*     with high-contrast luxury jewelry depth (p2 / p3 / p13!).      */
  /* ------------------------------------------------------------------ */
  const corePos = [];
  const coreUv = [];
  const coreIdx = [];
  const coreRings = 28;
  const coreSegs = 48;
  for (let iy = 0; iy <= coreRings; iy++) {
    const v = iy / coreRings;
    const y = 0.68 + v * 4.38;
    const baseR = 1.46 * Math.pow(Math.max(0.001, 1 - v * 0.96), 0.92) + 0.025;
    for (let ia = 0; ia <= coreSegs; ia++) {
      const u = ia / coreSegs;
      const a = u * Math.PI * 2;
      const flute = 1.0 + 0.06 * Math.sin(v * 34.0 + a * 5.0) + 0.04 * Math.cos(a * 9.0 - v * 14.0);
      const r = baseR * flute;
      corePos.push(Math.sin(a) * r, y, Math.cos(a) * r);
      coreUv.push(u, v);
      if (iy > 0 && ia > 0) {
        const stride = coreSegs + 1;
        const cur = iy * stride + ia;
        const prev = cur - stride;
        coreIdx.push(prev - 1, cur - 1, prev, prev, cur - 1, cur);
      }
    }
  }
  const coreGeo = new T.BufferGeometry();
  coreGeo.setAttribute('position', new T.Float32BufferAttribute(corePos, 3));
  coreGeo.setAttribute('uv', new T.Float32BufferAttribute(coreUv, 2));
  coreGeo.setIndex(coreIdx);
  coreGeo.computeVertexNormals();

  const coreOccluder = new T.Mesh(
    coreGeo,
    new T.ShaderMaterial({
      uniforms: un,
      transparent: true,
      depthWrite: true,
      depthTest: true,
      side: T.FrontSide,
      vertexShader: `
        uniform float p, turn;
        varying vec2 vUv;
        varying float vFacing;
        void main() {
          vUv = uv;
          vec3 x = position;
          float a = turn * 0.12;
          x.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * x.xz;
          float grow = smoothstep(0.40 + uv.y * 0.24, 0.72 + uv.y * 0.18, p);
          x.xz *= mix(0.08, 1.0, grow);
          vec3 n = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(x, 1.0);
          vFacing = max(0.0, dot(n, normalize(-mv.xyz)));
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform float p;
        varying vec2 vUv;
        varying float vFacing;
        void main() {
          float grow = smoothstep(0.42 + vUv.y * 0.24, 0.74 + vUv.y * 0.18, p);
          // Discard outer grazing rim so depth buffer only occludes the inner core (never shows a sharp cone edge!)
          if (vFacing < 0.18 || grow < 0.12) discard;
          float softCore = smoothstep(0.18, 0.64, vFacing);
          float topFade = 1.0 - smoothstep(0.84, 0.99, vUv.y);
          float botFade = smoothstep(0.0, 0.08, vUv.y);
          vec3 deepSapphireBlack = mix(vec3(0.008, 0.011, 0.032), vec3(0.018, 0.016, 0.052), vUv.y * 0.7);
          float alpha = softCore * topFade * botFade * grow * 0.92;
          gl_FragColor = vec4(deepSapphireBlack, alpha);
        }
      `,
    }),
  );
  coreOccluder.renderOrder = 1;
  coreOccluder.frustumCulled = false;
  s.treeGroup.add(coreOccluder);

  // Deep midnight-indigo crystalline shadow lining creates rich dark valleys between glowing boughs (p2/p13)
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
          float a = turn * 0.12;
          x.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * x.xz;
          float grow = smoothstep(0.32 + meta.x * 0.30, 0.62 + meta.x * 0.26, p);
          x.xz *= mix(0.28, 0.94, grow);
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
          float grow = smoothstep(0.34 + vMeta.x * 0.30, 0.64 + vMeta.x * 0.24, p);
          // Feather silhouette grazing angles so shadow never leaves a hard cone outline
          float edgeSoft = smoothstep(0.06, 0.42, vFacing);
          float body = smoothstep(0.04, 0.26, vUv.y) * (1.0 - smoothstep(0.68, 0.98, vUv.y));
          vec3 shade = mix(vec3(0.008, 0.010, 0.032), vec3(0.022, 0.018, 0.058), vUv.y);
          float alpha = body * edgeSoft * grow * (0.64 + 0.22 * (1.0 - vMeta.x));
          gl_FragColor = vec4(shade, alpha);
        }
      `,
    }),
  );
  skirtShadow.renderOrder = 2;
  skirtShadow.frustumCulled = false;
  s.treeGroup.add(skirtShadow);

  // Soft feathery crystal-lace veil: fades cleanly at grazing edges & uses fibrous organic lace alpha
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
        varying float vFacing;
        varying float vDepth;
        void main() {
          vUv = uv;
          vMeta = meta;
          vec3 x = position;
          float a = turn * 0.12;
          x.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * x.xz;
          float grow = smoothstep(0.32 + meta.x * 0.30, 0.62 + meta.x * 0.26, p);
          x.xz *= mix(0.24, 1.0, grow);
          vec3 n = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(x, 1.0);
          vec3 viewDir = normalize(-mv.xyz);
          vFacing = abs(dot(n, viewDir));
          vDepth = smoothstep(-0.55, 0.85, (modelViewMatrix * vec4(x, 0.0)).z);
          gl_Position = projectionMatrix * mv;
          vec2 d = gl_Position.xy / gl_Position.w - tap.xy;
          float hand = exp(-dot(d, d) * 34.0) * tap.z;
          gl_Position.xy += d * gl_Position.w * hand * 0.30;
        }
      `,
      fragmentShader: `
        uniform float time, p;
        varying vec2 vUv;
        varying vec3 vMeta;
        varying float vFacing;
        varying float vDepth;
        void main() {
          float grow = smoothstep(0.34 + vMeta.x * 0.30, 0.64 + vMeta.x * 0.24, p);
          float u = vUv.x;
          float v = vUv.y;

          // Multi-frequency wispy crystalline lace (breaks up any smooth geometric surface)
          float wispA = 0.5 + 0.5 * sin(u * 157.0 + v * 11.0 + vMeta.x * 8.0);
          float wispB = 0.5 + 0.5 * sin(u * 340.0 - v * 23.0 + time * 0.18 + vMeta.x * 15.0);
          float wispC = 0.5 + 0.5 * cos(u * 71.0 + v * 5.0 - vMeta.x * 4.0);
          float lace = (0.45 + 0.55 * wispA) * (0.42 + 0.58 * wispB) * (0.65 + 0.35 * wispC);

          // Organic irregular fringed hem instead of a straight cone edge
          float fringeEdge = 0.78 + 0.16 * wispA * wispC;
          float hemBand = exp(-pow((v - (fringeEdge - 0.06)) / 0.14, 2.0)) * (0.55 + 0.65 * vMeta.y);
          float bodyVeil = smoothstep(0.12, 0.62, v) * (1.0 - smoothstep(fringeEdge - 0.04, fringeEdge + 0.12, v));

          // CRITICAL: Soften silhouette grazing angle to ZERO so geometric cone edges never appear as sharp triangles!
          float silSoft = smoothstep(0.08, 0.46, vFacing);
          // Subtle inner luminous sheen peaks at mid-angles, not hard edges
          float midSheen = smoothstep(0.10, 0.50, vFacing) * (1.28 - 0.48 * vFacing);

          float shimmer = 0.85 + 0.15 * sin(time * 1.1 + u * 29.0 + vMeta.x * 11.0);
          vec3 ice = mix(vec3(0.24, 0.32, 0.78), vec3(0.76, 0.78, 1.04), 0.24 + 0.76 * v);
          vec3 prism = 0.55 + 0.45 * cos(6.2831 * (u * 3.1 + vMeta.x * 0.86 + time * 0.035) + vec3(0.0, 2.08, 4.18));
          vec3 col = mix(ice, prism * 1.15, 0.26 + 0.40 * hemBand * vMeta.y);

          float intensity =
            (bodyVeil * 0.088 * lace * midSheen +
             hemBand * 0.225 * (0.55 + 0.45 * lace) * silSoft) *
            shimmer *
            mix(0.14, 1.06, vDepth) *
            grow;
          // Crisp faceted upper crown & balanced lower belly against the midnight core occluder
          intensity *= mix(0.76, 1.12, vMeta.x);
          gl_FragColor = vec4(col * intensity, 1.0);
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

  // Facets hugging the 12 scalloped bough tiers, with crisp diamond fire at branch tips (matches p2/p3/p13)
  for (let i = 0; i < 10400; i++) {
    const h = 1 - Math.sqrt(rand());
    const a = rand() * 6.28318;
    const shelf = Math.min(tiers - 1, Math.floor(h * tiers));
    const t01 = shelf / (tiers - 1);
    const lobes = Math.round(11 - t01 * 5);
    const phase = shelf * 2.18;
    const scallop =
      1.0 +
      (0.12 + 0.05 * (1 - t01)) * Math.cos(lobes * a + phase) +
      0.05 * Math.sin((lobes * 2 - 1) * a - phase * 1.3);
    const rimBias = i % 3 === 0 ? 0.78 + 0.24 * rand() : Math.pow(rand(), 0.46);
    const topH = 0.13 + t01 * 0.84;
    const drop = (0.125 - 0.056 * t01) * (1.0 + 0.06 * Math.sin(shelf * 2.1));
    const botH = Math.max(0.012, topH - drop);
    const edgeH = topH + (botH - topH) * Math.pow(rimBias, 0.86);
    const rMax = (2.42 - 0.12 * t01) * Math.pow(Math.max(0.001, 1 - botH), 0.90) + 0.07;
    const r = rMax * (0.28 + 0.74 * rimBias) * (1.0 + (scallop - 1.0) * rimBias);
    const y =
      0.54 +
      4.84 * edgeH +
      0.075 * Math.sin(rimBias * Math.PI) * (1 - t01 * 0.55) +
      0.045 * rimBias * Math.cos(lobes * a + phase) * (1 - t01 * 0.45) +
      (rand() - 0.5) * 0.085;
    if (y < 5.42) {
      const isStar = i % 13 === 0 || (rimBias > 0.90 && i % 6 === 0);
      light(Math.sin(a) * r, y, Math.cos(a) * r, isStar ? 1 : 0, 0.022 + 0.088 * rand() ** 4);
    }
  }

  // Ground diamond stardust carpet with soft concentric orbital flow (matches p13 floor)
  for (let i = 0; i < 14600; i++) {
    const a = rand() * 6.28318;
    let r;
    if (i < 4200) {
      r = 2.08 + (rand() + rand() - 1.0) * 0.65 + 0.35 * rand();
    } else if (i < 7400) {
      r = 3.28 + (rand() + rand() - 1.0) * 0.78;
    } else {
      r = 0.25 + Math.pow(rand(), 0.58) * 6.2;
    }
    light(r * Math.cos(a), 0.02 + rand() ** 7 * 0.20, Math.sin(a) * r, 2, 0.021 + 0.135 * rand() ** 8);
  }

  // Spiral starlight filaments weaving around the canopy
  for (let i = 0; i < 14800; i++) {
    const h = 1 - Math.sqrt(1 - rand());
    const strand = i % 2;
    const a = 20.6 * h + (strand ? 4.32 : 1.18) + (rand() - 0.5) * 0.09;
    const j = rand() + rand() + rand() - 1.5;
    const r = (2.56 + 0.26 * j) * Math.pow(1 - h, 0.90) + 0.05;
    light(Math.sin(a) * r, 0.52 + 4.86 * h + 0.26 * j * (1 - h * 0.78), Math.cos(a) * r, 3, 0.020 + 0.096 * rand() ** 7);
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
          float power = 0.18 + 1.08 * flick;
          ray = vec2(0.0, u);

          // Jewel-like prismatic dispersion (cyan / ice-blue / magenta / champagne fire like p2 & p3)
          vec3 spectral = 0.56 + 0.44 * cos(6.28318 * (fract(u * 4.3 + v * 2.1) + time * 0.04) + vec3(0.0, 2.05, 4.15));
          spectral = pow(max(spectral, vec3(0.05)), vec3(1.18)) * vec3(1.16, 0.92, 1.28);
          float hasFire = silver * step(0.56, fract(u * 13.7 + v * 7.3));

          vec3 baseIce = mix(vec3(0.46, 0.58, 1.05), vec3(1.0, 0.76, 0.40), step(0.66, v));
          vec3 pale = mix(baseIce, spectral * 1.38, hasFire * (0.72 + 0.28 * flick));

          if (k == 0.0) {
            power *= (0.44 + 0.52 * v) * mix(0.76, 1.04, h);
            if (v > 0.93) r *= 1.75;
            if (green > 0.5) {
              // Subtle warm golden micro-glints nestled in deep green fir needles
              pale = mix(vec3(1.0, 0.62, 0.20), vec3(1.0, 0.86, 0.52), v);
              power *= 0.46;
            }
          } else if (k == 1.0) {
            r = 0.22 + 0.74 * pow(v, 2.2);
            power = (0.06 + 1.42 * flick) * (0.44 + 0.54 * v);
            ray.x = 1.0;
            if (silver > 0.5) {
              pale = mix(mix(vec3(0.72, 0.82, 1.12), vec3(1.02, 0.80, 0.46), step(0.58, u)), spectral * 1.32, hasFire * 0.78);
            } else if (green > 0.5) {
              // Tame harsh white star spikes on Classic Green so deep emerald fir & burgundy baubles shine cleanly
              pale = mix(vec3(1.0, 0.72, 0.28), vec3(1.0, 0.88, 0.56), u);
              r *= 0.62;
              power *= 0.34;
            }
          } else if (k == 2.0) {
            lit = smoothstep(0.30, 0.72, p);
            float gr = length(x.xz);
            float ringBoost =
              1.48 * exp(-pow((gr - 2.38) / 0.52, 2.0)) +
              0.68 * exp(-pow((gr - 3.35) / 0.56, 2.0));
            power *= (0.12 + ringBoost) * (0.30 + 0.84 * u) * (green > 0.5 ? 0.64 : 0.88);
            pale = mix(vec3(0.62, 0.72, 1.08), vec3(1.0, 0.70, 0.32), step(0.36, v));
            if (silver > 0.5 && hasFire > 0.5) pale = mix(pale, spectral, 0.42);
            if (v > 0.965) {
              r *= 2.55;
              ray.x = 1.0;
            }
          } else {
            float a = turn + 0.08 * sin(phase) * 0.35;
            x.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * x.xz;
            power *= (0.16 + 0.78 * silver) * (1.0 - green * 0.90) * mix(0.76, 1.06, h);
            pale = mix(vec3(1.0, 0.56, 0.44), mix(vec3(0.50, 0.58, 1.06), spectral * 1.24, hasFire * 0.52), silver);
            if (v > 0.990) {
              r *= 3.8;
              ray.x = 1.0;
            }
          }

          vec4 mv = modelViewMatrix * vec4(x, 1.0);
          gl_Position = projectionMatrix * mv;
          vec2 d = gl_Position.xy / gl_Position.w - tap.xy;
          float hand = exp(-dot(d, d) * 34.0) * tap.z;
          vec2 swirl = vec2(-d.y, d.x) * 0.42 + d;
          gl_Position.xy += swirl * gl_Position.w * hand * 0.85;

          float deep = smoothstep(-1.0, 1.0, (modelViewMatrix * vec4(x, 0.0)).z);
          power *= k == 2.0 ? 1.0 : mix(0.14, 1.0, deep);
          vec3 finalCol = mix(pale, vec3(1.0, 0.58 + 0.32 * u, 0.22 + 0.36 * u), gold * (1.0 - green * 0.35) * 0.85);
          finalCol += mix(vec3(0.75, 0.88, 1.25), vec3(1.15, 0.82, 0.42), 1.0 - silver) * hand * 1.9;
          tint = finalCol * lit * power * (1.0 + hand * 2.2);
          gl_PointSize = clamp(r * size / max(1.0, -mv.z), 1.35, 310.0);
        }
      `,
      fragmentShader: `
        varying vec3 tint;
        varying vec2 ray;
        void main() {
          vec2 q = gl_PointCoord * 2.0 - 1.0;
          float l = length(q);
          if (l > 1.0) discard;
          float c = exp(-l * l * 16.0) + 0.12 * exp(-4.5 * l);
          if (ray.x > 0.5) {
            float a = ray.y * 0.62 - 0.31;
            vec2 v = abs(mat2(cos(a), sin(a), -sin(a), cos(a)) * q);
            float beam = exp(-min(v.x, v.y) * 124.0 - l * 4.4) + 0.40 * exp(-abs(v.x - v.y) * 120.0 - l * 6.5);
            c = exp(-l * l * 650.0) * 4.2 + beam * 1.85 + 0.72 * exp(-l * 12.0) + 0.06 * exp(-l * 4.2);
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
    const r = 2.58 * Math.pow(1 - t, 0.90) + 0.05;
    for (let j = 0; j <= 10; j++) {
      const q = j / 5 - 1;
      const R = r + q * (0.18 - 0.14 * t);
      vertices.push(Math.sin(a) * R, 0.52 + 4.86 * t + q * (0.44 - 0.28 * t), Math.cos(a) * R);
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
          light = mix(0.08, 1.0, smoothstep(-0.22, 0.48, z));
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
          float edge = smoothstep(0.0, 0.06, u) * (1.0 - smoothstep(0.91, 1.0, u));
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
            ? mix(vec3(0.28, 0.38, 1.15), prism * 0.90, 0.34)
            : theme > 0.5
              ? vec3(0.90, 0.54, 0.20)
              : vec3(0.92, 0.36, 0.44);
          vec3 hot = theme > 3.5 ? vec3(0.88, 0.88, 1.06) : vec3(1.0, 0.72, 0.38);
          float weight = theme > 3.5 ? 0.50 : 0.86;
          vec3 c = base * (0.30 * exp(-abs(v) * 3.8) + 0.14 * thread) + hot * (0.14 * thread + 0.88 * exp(-abs(v) * 48.0));
          gl_FragColor = vec4(c * fade * weight * (0.76 + 1.08 * pulse), 1.0 - smoothstep(0.68, 1.0, abs(x)));
        }
      `,
    }),
  );
  silk.renderOrder = 9;
  s.treeGroup.add(silk);

  /* ------------------------------------------------------------------ */
  /* 4. Tailored burgundy velvet holiday ribbon (Classic Green, p12)    */
  /*    Fits snugly along fir boughs, tucked cleanly above gifts/train  */
  /*    and beneath crown star — zero clipping, rich pleated velvet.    */
  /* ------------------------------------------------------------------ */
  const vPos = [];
  const vUv = [];
  const vIdx = [];
  const ribbonSteps = 520;
  const ribbonCross = 14;
  for (let i = 0; i <= ribbonSteps; i++) {
    const t = i / ribbonSteps;
    // Graceful 2.6-turn festive drape starting cleanly at lower boughs (y=0.98) and tucking beneath crown (y=4.88)
    const a = t * 16.4 + 1.18;
    const hNorm = 0.075 + t * 0.825;
    const waveR = 0.036 * Math.sin(a * 4.0 + t * 6.0);
    // Hugs the fir canopy tightly so it never pokes into the ground gift parcels or train rails!
    const rCenter = (2.14 + waveR) * Math.pow(1 - hNorm, 0.89) + 0.085;
    const yCenter = 0.60 + 4.72 * hNorm + 0.055 * Math.sin(a * 3.0 + 0.6);
    const endTaper = Math.sin(Math.min(1, t * 9.0) * Math.PI * 0.5) * Math.sin(Math.min(1, (1 - t) * 9.0) * Math.PI * 0.5);
    const halfW = (0.118 - 0.068 * Math.pow(t, 0.85)) * endTaper;
    for (let j = 0; j <= ribbonCross; j++) {
      const q = (j / ribbonCross) * 2 - 1;
      // Soft ruffled fabric contour + slight natural tilt following cone slope
      const cup = (1.0 - q * q) * 0.028 * (1 - t * 0.45) + 0.008 * Math.sin(t * 78.0 + q * 3.1);
      const R = rCenter + cup - q * halfW * 0.28;
      const Y = yCenter + q * halfW * 0.94 + 0.012 * Math.sin(t * 92.0 + q * 2.2);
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
        uniform float p;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vUv = uv;
          vec3 x = position;
          // Fixed physically to the fir boughs (no sliding drift that slices through hanging ornaments!)
          float reveal = smoothstep(0.34 + uv.x * 0.34, 0.52 + uv.x * 0.32, p);
          x.xz *= mix(0.42, 1.0, reveal);
          vNormal = normalize(normalMatrix * normal);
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
          float reveal = smoothstep(0.36 + u * 0.34, 0.54 + u * 0.32, p);
          float ends = smoothstep(0.0, 0.055, u) * (1.0 - smoothstep(0.93, 1.0, u));
          float alpha = reveal * ends * (1.0 - smoothstep(0.90, 1.0, abs(q)));
          if (alpha < 0.02) discard;

          vec3 N = normalize(gl_FrontFacing ? vNormal : -vNormal);
          vec3 V = normalize(vViewPos);
          // Subtle diagonal satin-velvet crease perturbation
          float crease = sin(u * 165.0 + q * 5.2) * 0.14 + sin(u * 62.0 - q * 2.6) * 0.10;
          N = normalize(N + vec3(crease * 0.18, crease * 0.24, 0.0));

          vec3 L1 = normalize(vec3(0.42, 0.74, 0.66));
          vec3 L2 = normalize(vec3(-0.58, 0.30, 0.52));
          float ndv = clamp(dot(N, V), 0.0, 1.0);
          float diff1 = max(dot(N, L1), 0.0);
          float diff2 = max(dot(N, L2), 0.0);

          // True plush velvet shading: deep dark wine interior + soft crimson grazing rim
          float velvetSheen = pow(1.0 - ndv, 2.8);
          float fold = 0.76 + 0.24 * (0.5 + 0.5 * sin(u * 140.0 + q * 4.2));
          float weave = 0.93 + 0.07 * sin(u * 960.0) * sin(q * 110.0);
          // Soft ambient occlusion where ribbon dips slightly into pine boughs
          float boughShade = 0.72 + 0.28 * sin(u * 38.0 + 1.1);

          vec3 deepWine = vec3(0.085, 0.004, 0.009);
          vec3 richBurgundy = vec3(0.38, 0.014, 0.026);
          vec3 velvetRim = vec3(0.68, 0.065, 0.072);
          vec3 col = mix(deepWine, richBurgundy, 0.20 + 0.62 * diff1 + 0.20 * diff2);
          col += velvetRim * velvetSheen * (0.36 + 0.30 * diff1);
          col *= fold * weave * boughShade;

          // Warm dappled reflections from nearby tree fairy lights
          float warmDapple = pow(0.5 + 0.5 * sin(u * 56.0 - time * 0.38 + q * 2.4), 6.0);
          col += vec3(0.55, 0.26, 0.06) * warmDapple * 0.20;

          // Delicate hair-fine antique gold selvage stitching along outer edges (refined, never loud)
          float goldEdge = smoothstep(0.82, 0.89, abs(q)) * (1.0 - smoothstep(0.92, 0.97, abs(q)));
          float goldSpec = pow(max(dot(reflect(-L1, N), V), 0.0), 18.0);
          vec3 goldCol = vec3(0.76, 0.54, 0.22) * (0.48 + 0.70 * diff1) + vec3(1.08, 0.86, 0.48) * (goldSpec * 0.72 + velvetSheen * 0.24);
          col = mix(col, goldCol, goldEdge * 0.84);

          gl_FragColor = vec4(col, alpha * 0.96);
        }
      `,
    }),
  );
  velvetRibbon.renderOrder = 7;
  velvetRibbon.frustumCulled = false;
  s.treeGroup.add(velvetRibbon);

  /* ------------------------------------------------------------------ */
  /* 5. Clear crystal-orb star crown (matches p2 / p13)                 */
  /*    Translucent sapphire-violet glass orb with delicate silky       */
  /*    feathered sun-burst filaments (no thick mechanical spokes or    */
  /*    harsh chromatic double-ring).                                   */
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
          v.xy += q * 1.56;
          gl_Position = projectionMatrix * v;
        }
      `,
      fragmentShader: `
        varying vec2 q;
        uniform float time, p, theme, flash;

        float rayWing(float a, float center, float sharp, float decay, float r) {
          float da = atan(sin(a - center), cos(a - center));
          return exp(-abs(da) * sharp - r * decay);
        }

        void main() {
          float r = length(q);
          if (r > 1.0) discard;
          float a = atan(q.y, q.x);
          float t = time * 0.035;
          float isDiamond = step(3.5, theme);

          // Center of radiant starlight sits at the lower base of the crystal orb (exact p2 / p13 look)
          vec2 pCore = q - vec2(0.0, -0.052 * isDiamond);
          float rCore = length(pCore);
          float aCore = atan(pCore.y, pCore.x);

          // Sweeping, airy asymmetric starlight rays like p2 & p13 (graceful wide side-spread, NEVER a fuzzy dandelion ball!)
          float wingRays = 0.0;
          // Graceful sweeping upper-left / upper-right & lower diagonal rays (matches p2/p13 fan wings)
          wingRays += 0.92 * rayWing(aCore,  0.14 + t * 0.12, 16.0, 2.35, rCore);
          wingRays += 0.92 * rayWing(aCore,  3.00 - t * 0.12, 16.0, 2.35, rCore);
          wingRays += 0.64 * rayWing(aCore,  0.48 + t * 0.08, 22.0, 3.05, rCore);
          wingRays += 0.64 * rayWing(aCore,  2.66 - t * 0.08, 22.0, 3.05, rCore);
          wingRays += 0.56 * rayWing(aCore, -0.32 - t * 0.10, 24.0, 3.45, rCore);
          wingRays += 0.56 * rayWing(aCore, -2.82 + t * 0.10, 24.0, 3.45, rCore);
          wingRays += 0.48 * rayWing(aCore,  1.57 + t * 0.06, 20.0, 3.55, rCore);
          wingRays += 0.34 * rayWing(aCore,  1.05 - t * 0.05, 28.0, 4.10, rCore);
          wingRays += 0.34 * rayWing(aCore,  2.09 + t * 0.05, 28.0, 4.10, rCore);
          // Whisper-soft micro-filaments close to the orb only (fades quickly with rCore)
          float microSilk =
            (pow(0.5 + 0.5 * cos(aCore * 13.0 + 0.4 + t * 0.3), 7.0) * 0.48 +
             pow(0.5 + 0.5 * cos(aCore * 21.0 - 1.1 - t * 0.2), 11.0) * 0.34) *
            exp(-rCore * 5.4) * smoothstep(0.03, 0.14, rCore);

          // Delicate horizontal lens glint + soft outer halo
          float anamorphic = exp(-abs(pCore.y) * 72.0 - rCore * 2.4) * 0.48;
          float softAura = exp(-rCore * 4.8) * 0.26 + exp(-rCore * 11.0) * 0.50;

          // Crystal orb glass shell: razor-clean translucent silver-lavender rim
          float orbR = 0.162;
          float rimDist = abs(r - orbR);
          float rimMain = exp(-rimDist * 165.0);
          float rimSoft = exp(-rimDist * 44.0) * 0.34;
          float rimSpec = 0.74 + 0.26 * sin(a * 2.0 - 0.8 + time * 0.35);
          vec3 glassRim = mix(vec3(0.64, 0.74, 1.24), vec3(1.06, 1.02, 1.18), rimMain) * (rimMain * 1.48 + rimSoft) * rimSpec;

          // Clear translucent interior dome: upper sapphire-violet refraction + delicate crescent specular
          float inOrb = 1.0 - smoothstep(orbR - 0.012, orbR + 0.004, r);
          float neb = 0.5 + 0.5 * sin(a * 4.0 + r * 22.0 - time * 0.45) * cos(a * 3.0 - r * 14.0);
          float crescent = exp(-length(q - vec2(-0.045, 0.078)) * 34.0) * 0.85
                         + exp(-length(q - vec2(0.056, 0.052)) * 42.0) * 0.48;
          vec3 orbInterior = (vec3(0.18, 0.26, 0.72) * (0.14 + 0.32 * neb) + vec3(0.92, 0.94, 1.16) * crescent) * inOrb;

          // Concentrated hot star-point at orb base so upper 60% of orb stays crystal-clear & visible
          float core = exp(-rCore * rCore * 520.0) * 2.25 + exp(-rCore * 21.0) * 0.64;

          vec3 diamondCol =
            vec3(1.0, 0.88, 0.72) * (core * 0.90 + wingRays * 0.68 + microSilk * 0.56 + anamorphic * 0.78) +
            vec3(0.62, 0.72, 1.24) * (softAura + wingRays * 0.34 + microSilk * 0.36 + anamorphic * 0.35) +
            glassRim +
            orbInterior * 0.92;

          // Warm, restrained golden starlight halo for Classic Green / Gold / Rose (NO fuzzy dandelion circle!)
          float warmCross =
            exp(-abs(q.y) * 62.0 - r * 3.0) * 0.68 +
            exp(-abs(q.x) * 66.0 - r * 3.2) * 0.58 +
            exp(-abs(q.x - q.y) * 58.0 - r * 4.8) * 0.26 +
            exp(-abs(q.x + q.y) * 58.0 - r * 4.8) * 0.26;
          vec3 warmCol =
            vec3(1.0, 0.78, 0.42) * (exp(-r * r * 170.0) * 1.15 + exp(-r * 7.2) * 0.38 + warmCross * 0.78);

          vec3 col = mix(warmCol, diamondCol, isDiamond);
          float reveal = smoothstep(0.76, 0.86, p);
          float edgeFade = 1.0 - smoothstep(0.68, 1.0, r);
          gl_FragColor = vec4(col * (1.0 + flash * 1.15), reveal * edgeFade);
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
    const scatterClear = (s.scatter || 0) < 0.28;
    coreOccluder.visible = isDiamond && p > 0.44 && scatterClear;
    skirtShadow.visible = isDiamond && p > 0.30;
    skirtVeil.visible = isDiamond && p > 0.30;
    dust.visible = p > 0.28;
    silk.visible = !isGreen && p > 0.28;
    velvetRibbon.visible = isGreen && p > 0.34;
    crown.visible = p > 0.76;
  };
}
