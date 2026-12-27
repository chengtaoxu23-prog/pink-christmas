import * as T from 'three';

// 3D perspective concentric galaxy halo at the foot of the tree,
// 360-degree circular stardust carpet, and refined plaza warm fairy-light garlands
// + glowing 6-point snowflake lamps for Classic Green (matches p11 & p13).
export function midwinter(s) {
  const u = {
    tick: { value: 0 },
    phase: { value: 0 },
    theme: { value: 0 },
    resolution: { value: 1 },
  };
  const mat = {
    uniforms: u,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
  };

  /* ------------------------------------------------------------------ */
  /* 1. True 3D ground-plane galaxy ring halo (replaces flat billboard) */
  /*    Soft perspective star-floor glow matching p13 without hard rim. */
  /* ------------------------------------------------------------------ */
  const carpet = new T.Mesh(
    new T.PlaneGeometry(18.8, 18.8),
    new T.ShaderMaterial({
      ...mat,
      side: T.DoubleSide,
      vertexShader: `
        varying vec2 p;
        void main() {
          p = position.xy;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 p;
        uniform float theme, tick, phase;
        void main() {
          float r = length(p);
          if (r > 9.3) discard;
          float a = atan(p.y, p.x);
          float isDiamond = step(3.5, theme);
          float isGreen = step(2.5, theme) * (1.0 - isDiamond);

          // Soft concentric stardust pools & spiral ripples hugging tree base (p10 & p13 galaxy floor!)
          float wave1 = 0.09 * sin(a * 3.0 + tick * 0.22) + 0.05 * cos(a * 7.0 - tick * 0.18);
          float innerRing = exp(-pow((r - (2.32 + wave1)) / 0.44, 2.0));
          float softSeam  = exp(-pow((r - (2.30 + wave1)) / 0.12, 2.0)) * 0.30;
          float midRing   = exp(-pow((r - (3.32 - wave1 * 0.8)) / 0.54, 2.0)) * 0.40;
          float outerRing = exp(-pow((r - (4.55 + wave1 * 1.1)) / 0.82, 2.0)) * 0.22;
          float farRipple = exp(-pow((r - (6.15 - wave1 * 1.2)) / 1.15, 2.0)) * 0.11;
          float spiralArm = pow(0.5 + 0.5 * sin(a * 2.0 + r * 2.65 - tick * 0.32), 3.0) * smoothstep(1.8, 3.8, r) * (1.0 - smoothstep(5.4, 8.8, r)) * 0.24;

          float shimmer = 0.80 + 0.20 * sin(a * 9.0 - tick * 0.60) * cos(a * 4.0 + tick * 0.32);
          float pool = exp(-r * r * 0.26) * 0.44 + exp(-r * r * 1.35) * 0.36;

          // Star Diamond: dreamy silver-lavender perspective floor + golden spiral stardust heart (p10/p13)
          vec3 diamondRingCol = vec3(0.42, 0.56, 1.12) * (innerRing * 0.44 + midRing * 0.68 + outerRing + farRipple + spiralArm)
                              + vec3(0.90, 0.88, 1.08) * softSeam
                              + vec3(1.08, 0.78, 0.40) * (pool * 0.38 + innerRing * 0.22 + spiralArm * 0.58);

          // Classic Green / Warm themes: subtle warm golden ground pool letting train & gifts stand out
          vec3 warmRingCol = vec3(0.92, 0.58, 0.22) * (innerRing * 0.28 + midRing * 0.24 + outerRing * 0.45 + pool * 0.40)
                           + vec3(1.12, 0.82, 0.40) * (softSeam * 0.14 + exp(-r * r * 1.7) * 0.28);
          if (isGreen > 0.5) warmRingCol *= 0.56;

          vec3 col = mix(warmRingCol, diamondRingCol, isDiamond) * shimmer;
          float fade = smoothstep(0.40, 0.90, phase) * (1.0 - smoothstep(5.8, 9.2, r));
          gl_FragColor = vec4(col * fade, 1.0);
        }
      `,
    }),
  );
  carpet.rotation.x = -Math.PI / 2;
  carpet.position.y = 0.022;
  carpet.renderOrder = 1;
  carpet.frustumCulled = false;
  s.world.add(carpet);

  /* ------------------------------------------------------------------ */
  /* 2. Tree light fibres, 360° circular ground sparkles, and           */
  /*    refined plaza fairy-light garlands + crystal snowflake lamps    */
  /*    (Classic Green, matches p11 — zero muddy yellow bokeh discs!)   */
  /* ------------------------------------------------------------------ */
  let seed = 25;
  function rnd() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const pts = [];
  const phaseAttr = []; // x = mode, y = size, z = seedA, w = seedB
  function dot(x, y, z, type, r) {
    pts.push(x, y, z);
    phaseAttr.push(type, r, rnd(), rnd());
  }

  // Long curved fibres weaving softly through the canopy
  for (let i = 0; i < 420; i++) {
    const a = rnd() * 6.28318;
    let h0 = rnd() * 0.84;
    let reach = 0.13 + 0.32 * rnd();
    const j = rnd() * 0.22;
    if (i % 4 === 0) {
      h0 = 0.75 + 0.1 * rnd();
      reach = 0.24;
    }
    for (let k = 0; k < 36; k++) {
      const h = h0 + (reach * (k + rnd())) / 36;
      if (h > 1) break;
      const t = (h - h0) / reach;
      const angle = a + t * 0.62 + 0.05 * rnd();
      const r = Math.pow(1 - h, 0.95) * (2.54 - 0.50 * t + j + 0.09 * rnd() - 0.20 * Math.sin(Math.PI * t));
      dot(Math.cos(angle) * r, 0.62 + 4.82 * h, Math.sin(angle) * r, 0, 0.014 + 0.038 * rnd());
    }
  }

  // 360° expansive circular ground stardust field (stretches effortlessly across desktop widescreen & iPad!)
  for (let i = 0; i < 7400; i++) {
    const a = rnd() * 6.28318;
    const r = 0.4 + Math.pow(rnd(), 0.65) * 7.6;
    dot(Math.cos(a) * r, 0.03 + rnd() ** 5 * 0.24, Math.sin(a) * r, 1, 0.017 + 0.132 * rnd() ** 8);
  }

  // Mode 2: Delicate, graceful catenary plaza fairy-light garlands (p11)
  // Crisp warm tungsten pinpoint bulbs along sweeping overhead curves — delicate 5–13px, NOT huge muddy blobs!
  const garlands = [
    // [side, xOuter, xInner, yOuter, yInner, sag, depthLayer, count]
    [-1, 1.16, 0.08, 1.04, 0.76, 0.17, 0.15, 38],
    [-1, 1.18, 0.12, 0.88, 0.62, 0.19, 0.52, 36],
    [-1, 1.12, 0.18, 0.70, 0.46, 0.16, 0.85, 32],
    [1,  1.16, 0.08, 1.02, 0.75, 0.18, 0.18, 38],
    [1,  1.18, 0.12, 0.86, 0.60, 0.18, 0.56, 36],
    [1,  1.12, 0.18, 0.68, 0.44, 0.15, 0.88, 32],
  ];
  for (const [side, x0, x1, y0, y1, sag, depthLayer, n] of garlands) {
    for (let k = 0; k < n; k++) {
      const baseT = (k + 0.35 + 0.30 * rnd()) / n;
      const x = side * (x0 + (x1 - x0) * baseT) + (rnd() - 0.5) * 0.008;
      const droop = Math.sin(baseT * Math.PI) * sag;
      const y = y0 + (y1 - y0) * baseT - droop + (rnd() - 0.5) * 0.008;
      // Crisp tiny fairy bulbs with gentle depth variation
      const bulbSize = (0.015 + 0.014 * (1 - depthLayer) + 0.009 * rnd());
      dot(x, y, depthLayer, 2, bulbSize);
    }
  }

  // Mode 3: 20 crisp glowing 6-point plaza snowflake hanging lanterns framing left & right tree canopies (signature p11 detail!)
  const flakePositions = [
    [-0.94, 0.84, 0.10, 0.095], [-0.82, 0.64, 0.25, 0.082], [-0.66, 0.80, 0.42, 0.068],
    [-0.98, 0.48, 0.32, 0.074], [-0.74, 0.44, 0.58, 0.056], [-0.52, 0.68, 0.72, 0.050],
    [-0.88, 0.24, 0.46, 0.064], [-0.62, 0.94, 0.52, 0.058], [-1.04, 0.70, 0.22, 0.084],
    [-0.44, 0.84, 0.78, 0.044],
    [0.92,  0.86, 0.12, 0.092], [0.78,  0.66, 0.28, 0.078], [0.64,  0.82, 0.45, 0.066],
    [0.96,  0.50, 0.35, 0.072], [0.72,  0.42, 0.60, 0.054], [0.50,  0.66, 0.75, 0.048],
    [0.86,  0.22, 0.48, 0.062], [0.60,  0.92, 0.55, 0.056], [1.03,  0.72, 0.20, 0.086],
    [0.42,  0.82, 0.80, 0.044],
  ];
  for (const [fx, fy, fDepth, fSize] of flakePositions) {
    dot(fx, fy, fDepth, 3, fSize);
  }

  // Mode 4: Subtle peripheral warm distant plaza tree sparkles (delicate & dreamy, ZERO giant muddy discs!)
  for (let i = 0; i < 320; i++) {
    const side = i % 2 ? 1 : -1;
    const x = side * (0.64 + 0.50 * Math.pow(rnd(), 0.72));
    const y = -0.72 + 1.82 * Math.pow(rnd(), 0.78);
    const depth = rnd();
    const isSoftBokeh = rnd() > 0.78;
    const sz = isSoftBokeh ? (0.028 + 0.036 * rnd()) : (0.010 + 0.018 * rnd());
    dot(x, y, depth, 4, sz);
  }

  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pts, 3));
  g.setAttribute('sp', new T.Float32BufferAttribute(phaseAttr, 4));

  const lights = new T.Points(
    g,
    new T.ShaderMaterial({
      ...mat,
      vertexShader: `
        attribute vec4 sp;
        uniform float tick, theme, phase, resolution;
        varying vec3 light;
        varying float modeTag; // 0=crisp sparkle, 1=garland bulb, 2=snowflake lamp, 3=ultra-soft gaussian bokeh
        varying float rot;
        void main() {
          float m = sp.x, sz = sp.y, u = sp.z, b = sp.w;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float wave = 0.5 + 0.5 * sin(tick * (0.55 + b * 0.9) + u * 23.0);
          float pulse = 0.28 + 0.72 * wave * wave;
          modeTag = 0.0;
          rot = u * 6.28318;
          float silver = step(3.5, theme);
          float green = step(2.5, theme) * (1.0 - silver);
          float v = smoothstep(0.24, 0.76, phase);

          if (m < 0.5) {
            v *= smoothstep(0.24 + 0.062 * position.y, 0.44 + 0.07 * position.y, phase);
            light = mix(vec3(0.46, 0.24, 0.08), vec3(0.38, 0.46, 1.08), silver) * (0.16 + 0.40 * silver) * pulse * (1.0 - green);
            mv.x += 0.008 * cos(tick + position.y * 9.0 + b);
          } else if (m < 1.5) {
            float gr = length(position.xz);
            float radialFade = 1.0 - smoothstep(5.4, 7.8, gr);
            vec3 groundTone = mix(vec3(0.46, 0.54, 0.92), vec3(0.94, 0.62, 0.24), b);
            if (green > 0.5) groundTone = mix(vec3(0.92, 0.58, 0.20), vec3(1.0, 0.80, 0.42), b);
            float gGain = green > 0.5 ? 0.52 : 0.88;
            light = groundTone * pulse * radialFade * gGain * (0.66 + 0.44 * exp(-pow((gr - 2.38) / 0.82, 2.0)));
          } else {
            // Classic Green warm Christmas-plaza canopy (p11)
            float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
            vec2 xy = position.xy;
            float depthLayer = position.z;
            float d = 6.0;
            vec3 tungsten = mix(vec3(1.0, 0.62, 0.22), vec3(1.0, 0.88, 0.56), b);
            float twinkle = 0.74 + 0.26 * sin(tick * (1.0 + u * 1.4) + b * 41.0);

            if (m < 2.5) {
              // Sweeping catenary fairy-light garlands
              modeTag = 1.0;
              xy.y += 0.005 * sin(tick * 0.6 + xy.x * 4.0 + u * 7.0);
              mv = vec4(xy * d / vec2(projectionMatrix[0][0], projectionMatrix[1][1]), -d, 1.0);
              float treeClear = smoothstep(0.14, 0.42, abs(xy.x));
              float vis = smoothstep(0.42, 0.88, aspect);
              light = tungsten * green * twinkle * mix(1.05, 0.62, depthLayer) * treeClear * vis;
            } else if (m < 3.5) {
              // Crisp illuminated 6-point snowflake ornaments hanging among perimeter trees (p11)
              modeTag = 2.0;
              xy.x += 0.008 * sin(tick * 0.42 + u * 19.0);
              xy.y += 0.006 * cos(tick * 0.36 + b * 23.0);
              rot = u * 1.047 + sin(tick * 0.28 + b * 11.0) * 0.14;
              mv = vec4(xy * d / vec2(projectionMatrix[0][0], projectionMatrix[1][1]), -d, 1.0);
              float vis = mix(0.28, 1.0, smoothstep(0.48, 0.96, aspect));
              vec3 snowLampCol = mix(vec3(1.05, 0.80, 0.44), vec3(1.12, 0.94, 0.68), b);
              light = snowLampCol * green * (0.78 + 0.22 * twinkle) * mix(1.0, 0.58, depthLayer) * vis;
            } else {
              // Delicate peripheral plaza tree lights & super-soft distant glow
              modeTag = sz > 0.025 ? 3.0 : 1.0;
              xy.x += 0.016 * cos(tick * 0.24 + u * 27.0);
              xy.y += 0.012 * sin(tick * 0.20 + u * 39.0);
              mv = vec4(xy * d / vec2(projectionMatrix[0][0], projectionMatrix[1][1]), -d, 1.0);
              float sideMask = smoothstep(0.56, 0.94, abs(xy.x)) * smoothstep(-0.76, 0.40, xy.y);
              float vis = mix(0.26, 1.0, smoothstep(0.48, 1.0, aspect));
              float dim = modeTag > 2.5 ? 0.24 : 0.68;
              light = tungsten * green * twinkle * dim * sideMask * vis * mix(0.95, 0.45, depthLayer);
            }
          }

          light *= v;
          gl_Position = projectionMatrix * mv;
          float maxPx = modeTag > 1.5 && modeTag < 2.5 ? 64.0 : modeTag > 2.5 ? 34.0 : 42.0;
          gl_PointSize = clamp(sz * resolution / max(1.0, -mv.z), 1.2, maxPx);
        }
      `,
      fragmentShader: `
        varying vec3 light;
        varying float modeTag;
        varying float rot;
        void main() {
          vec2 uv = gl_PointCoord * 2.0 - 1.0;
          float r = length(uv);
          if (r > 1.0) discard;

          if (modeTag > 2.5) {
            // Pure ultra-soft Gaussian bokeh glow (ZERO hard rings or muddy edges!)
            float gGlow = exp(-r * r * 4.8) * (1.0 - smoothstep(0.45, 1.0, r));
            gl_FragColor = vec4(light * gGlow, 1.0);
            return;
          }

          if (modeTag > 1.5) {
            // Crisp sculpted 6-spoke crystal snowflake lantern with tiny side branches (matches p11!)
            float c = cos(rot), sn = sin(rot);
            vec2 p = mat2(c, -sn, sn, c) * uv;
            float a = atan(p.y, p.x);
            // Fold into 60-degree wedge (6-fold symmetry)
            float sector = 1.0471975;
            float fa = abs(mod(a + sector * 0.5, sector) - sector * 0.5);
            vec2 q = vec2(cos(fa), sin(fa)) * r;

            // Main crystal spoke
            float spoke = exp(-abs(q.y) * 28.0) * smoothstep(0.84, 0.08, q.x);
            // Two delicate V-shaped crystal side twigs along each spoke
            float b1 = exp(-abs(q.y - max(0.0, q.x - 0.28) * 0.86) * 32.0) * smoothstep(0.58, 0.28, q.x) * step(0.26, q.x);
            float b2 = exp(-abs(q.y - max(0.0, q.x - 0.50) * 0.86) * 34.0) * smoothstep(0.76, 0.50, q.x) * step(0.48, q.x);
            // Inner hexagonal crystal ring + warm center hub
            float hex = exp(-abs(q.x - 0.22) * 36.0) * smoothstep(0.18, 0.0, q.y);
            float hub = exp(-r * r * 36.0) * 0.95;
            float aura = exp(-r * 3.8) * 0.24;

            float flake = (max(spoke, max(b1, max(b2, hex))) * 1.18 + hub + aura) * (1.0 - smoothstep(0.80, 1.0, r));
            gl_FragColor = vec4(light * flake, 1.0);
            return;
          }

          if (modeTag > 0.5) {
            // Crisp warm tungsten fairy-light bulb: bright pinpoint core + velvety soft halo
            float core = exp(-r * r * 32.0) * 1.35;
            float halo = exp(-r * 4.8) * 0.48 * (1.0 - smoothstep(0.65, 1.0, r));
            gl_FragColor = vec4(light * (core + halo), 1.0);
            return;
          }

          // Standard crisp ground/canopy starlight dot
          float crisp = exp(-r * 5.2) + 0.92 * exp(-r * r * 58.0);
          gl_FragColor = vec4(light * crisp, 1.0);
        }
      `,
    }),
  );
  lights.frustumCulled = false;
  lights.renderOrder = 13;
  s.treeGroup.add(lights);

  return (t, p) => {
    const sc = s.scatter || 0;
    carpet.visible = p > 0.40 && sc < 0.55 && !s.cityFocus;
    lights.visible = p > 0.24 && sc < 0.72;
    u.tick.value = s.reducedMotion ? 0 : t;
    u.theme.value = s.theme || 0;
    u.phase.value = p;
    u.resolution.value = s.height * s.dpr * 0.5 * s.camera.projectionMatrix.elements[5];
  };
}
