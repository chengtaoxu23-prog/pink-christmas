import * as T from 'three';

// 3D perspective concentric galaxy halo at the foot of the tree,
// 360-degree circular stardust carpet, and soft natural plaza canopy fairy lights (Classic Green).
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
  /* 1. True 3D ground-plane galaxy ring halo (replaces flat billboard line) */
  /*    Renders natural perspective ellipses at any camera pitch/yaw.   */
  /* ------------------------------------------------------------------ */
  const carpet = new T.Mesh(
    new T.PlaneGeometry(13.5, 13.5),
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
          if (r > 6.7) discard;
          float a = atan(p.y, p.x);
          float isDiamond = step(3.5, theme);
          float isGreen = step(2.5, theme) * (1.0 - isDiamond);

          // Concentric orbital galaxy rings following the tree foot with natural perspective curvature
          float wave1 = 0.08 * sin(a * 3.0 + tick * 0.22) + 0.04 * cos(a * 7.0 - tick * 0.18);
          float innerRing = exp(-pow((r - (2.28 + wave1)) / 0.24, 2.0));
          float crispSeam = exp(-pow((r - (2.26 + wave1)) / 0.055, 2.0));
          float midRing   = exp(-pow((r - (3.18 - wave1 * 0.8)) / 0.34, 2.0)) * 0.44;
          float outerRing = exp(-pow((r - (4.22 + wave1 * 1.1)) / 0.56, 2.0)) * 0.18;

          // Subtle luminous orbital streaks along the rings
          float shimmer = 0.78 + 0.22 * sin(a * 9.0 - tick * 0.65) * cos(a * 4.0 + tick * 0.35);
          float pool = exp(-r * r * 0.26) * 0.52 + exp(-r * r * 1.25) * 0.42;

          // Star Diamond: crisp glacial silver-lavender perspective ring + warm champagne core light pool (matches p13)
          vec3 diamondRingCol = vec3(0.46, 0.58, 1.12) * (innerRing * 0.52 + midRing * 0.72 + outerRing)
                              + vec3(0.92, 0.88, 1.08) * crispSeam * 0.55
                              + vec3(1.08, 0.78, 0.40) * (pool * 0.38 + innerRing * 0.24);

          // Classic Green / Warm themes: soft warm golden ground pool without harsh horizontal flare
          vec3 warmRingCol = vec3(0.92, 0.58, 0.22) * (innerRing * 0.34 + midRing * 0.24 + pool * 0.48)
                           + vec3(1.12, 0.82, 0.40) * (crispSeam * 0.20 + exp(-r * r * 1.6) * 0.34);
          if (isGreen > 0.5) warmRingCol *= 0.72;

          vec3 col = mix(warmRingCol, diamondRingCol, isDiamond) * shimmer;
          float fade = smoothstep(0.40, 0.90, phase) * (1.0 - smoothstep(4.6, 6.6, r));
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
  /*    natural depth-layered warm bokeh canopy lights (Classic Green)  */
  /* ------------------------------------------------------------------ */
  let seed = 25;
  function rnd() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const pts = [];
  const phaseAttr = [];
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
      const r = Math.pow(1 - h, 0.95) * (2.64 - 0.52 * t + j + 0.10 * rnd() - 0.22 * Math.sin(Math.PI * t));
      dot(Math.cos(angle) * r, 0.62 + 4.84 * h, Math.sin(angle) * r, 0, 0.015 + 0.042 * rnd());
    }
  }

  // 360° circular ground stardust field (fixes old rectangular strip that showed hard edges when orbiting)
  for (let i = 0; i < 6800; i++) {
    const a = rnd() * 6.28318;
    const r = 0.4 + Math.pow(rnd(), 0.62) * 5.6;
    dot(Math.cos(a) * r, 0.03 + rnd() ** 5 * 0.24, Math.sin(a) * r, 1, 0.018 + 0.145 * rnd() ** 8);
  }

  // Classic Green plaza fairy-light sea (matches p11):
  // Organic multi-depth catenary garlands with irregular spacing, varied bokeh depth & glowing snowflakes.
  const garlands = [
    // [side, yStart, yEnd, droop, depthLayer (0=near bokeh, 1=far crisp), count]
    [-1, 1.06, 0.72, 0.24, 0.15, 22],
    [-1, 0.92, 0.58, 0.21, 0.55, 28],
    [-1, 0.78, 0.46, 0.18, 0.85, 32],
    [1,  1.04, 0.70, 0.25, 0.20, 22],
    [1,  0.89, 0.56, 0.20, 0.60, 28],
    [1,  0.75, 0.44, 0.17, 0.90, 32],
  ];
  for (const [side, y0, y1, droop, depthLayer, n] of garlands) {
    for (let k = 0; k < n; k++) {
      // Natural non-uniform bulb cluster spacing instead of robotic uniform dots
      const baseT = (k + 0.2 + 0.62 * rnd()) / n;
      const x = side * (1.14 - 0.92 * baseT) + (rnd() - 0.5) * 0.032;
      const sag = Math.sin(baseT * Math.PI) * droop * (0.85 + 0.3 * rnd());
      const y = y0 + (y1 - y0) * baseT - sag + (rnd() - 0.5) * 0.028;
      // Near strands get larger, dreamy defocused bokeh orbs; far strands are delicate pinpoint warmth
      const bulbSize = (1 - depthLayer) * 0.095 + 0.036 + rnd() * 0.045;
      dot(x, y, depthLayer, 2, bulbSize);
    }
  }

  // Peripheral warm festive bokeh canopy & golden plaza lights framing left/right sides (matches p11)
  for (let i = 0; i < 420; i++) {
    const side = i % 2 ? 1 : -1;
    const x = side * (0.58 + 0.54 * Math.pow(rnd(), 0.75));
    const y = -0.78 + 1.86 * Math.pow(rnd(), 0.82);
    const depth = rnd();
    const isBokeh = rnd() > 0.42;
    const sz = isBokeh ? 0.055 + 0.20 * Math.pow(rnd(), 2.2) : 0.024 + 0.048 * rnd();
    dot(x, y, depth, 3, sz);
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
        varying float soft;
        varying float flake;
        void main() {
          float m = sp.x, sz = sp.y, u = sp.z, b = sp.w;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float wave = 0.5 + 0.5 * sin(tick * (0.55 + b * 0.9) + u * 23.0);
          float pulse = 0.28 + 0.72 * wave * wave;
          soft = 0.0;
          flake = 0.0;
          float silver = step(3.5, theme);
          float green = step(2.5, theme) * (1.0 - silver);
          float v = smoothstep(0.24, 0.76, phase);

          if (m < 0.5) {
            v *= smoothstep(0.24 + 0.062 * position.y, 0.44 + 0.07 * position.y, phase);
            light = mix(vec3(0.48, 0.24, 0.08), vec3(0.44, 0.52, 1.15), silver) * (0.18 + 0.48 * silver) * pulse * (1.0 - green);
            mv.x += 0.008 * cos(tick + position.y * 9.0 + b);
          } else if (m < 1.5) {
            float gr = length(position.xz);
            float radialFade = 1.0 - smoothstep(3.8, 5.9, gr);
            vec3 groundTone = mix(vec3(0.50, 0.56, 0.92), vec3(0.96, 0.64, 0.26), b);
            if (green > 0.5) groundTone = mix(vec3(0.95, 0.62, 0.22), vec3(1.0, 0.84, 0.48), b);
            light = groundTone * pulse * radialFade * (0.72 + 0.48 * exp(-pow((gr - 2.35) / 0.7, 2.0)));
          } else {
            // Classic Green warm plaza canopy fairy lights & defocused peripheral tree bokeh
            float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
            vec2 xy = position.xy;
            float depthLayer = position.z;
            if (m < 2.5) {
              // Overhead catenary fairy-light sea — natural soft bokeh variation, no dotted pixel grid
              xy.y += 0.012 * sin(tick * 0.65 + xy.x * 5.0 + u * 11.0);
              soft = mix(0.88, 0.28, depthLayer);
              flake = step(0.91, u) * (1.0 - depthLayer * 0.5);
            } else {
              // Peripheral warm plaza tree bokeh & golden sparkles
              xy.x += 0.038 * cos(tick * 0.26 + u * 27.0);
              xy.y += 0.022 * sin(tick * 0.21 + u * 39.0);
              soft = mix(0.95, 0.35, depthLayer);
              flake = step(0.93, u);
            }
            float d = 6.0;
            mv = vec4(xy * d / vec2(projectionMatrix[0][0], projectionMatrix[1][1]), -d, 1.0);

            // Warm varied tungsten color temperatures (amber gold -> honey -> warm ivory)
            vec3 tungsten = mix(vec3(1.0, 0.54, 0.16), vec3(1.0, 0.84, 0.46), b);
            float twinkle = 0.68 + 0.32 * sin(tick * (1.1 + u * 1.4) + b * 41.0);
            float edgeFrame = smoothstep(0.16, 0.72, abs(xy.x));
            float topMask = smoothstep(0.18, 0.76, xy.y);
            if (m < 2.5) {
              light = tungsten * green * twinkle * mix(0.55, 1.15, 1.0 - depthLayer * 0.45) * edgeFrame * (0.45 + 0.55 * topMask) * smoothstep(0.45, 0.95, aspect);
            } else {
              float sideMask = smoothstep(0.52, 0.94, abs(xy.x)) * smoothstep(-0.88, 0.45, xy.y);
              light = tungsten * green * twinkle * mix(0.16, 0.36, 1.0 - soft * 0.5) * sideMask * mix(0.32, 1.0, smoothstep(0.5, 1.05, aspect));
            }
          }

          light *= v;
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(sz * resolution / max(1.0, -mv.z), 1.2, 185.0);
        }
      `,
      fragmentShader: `
        varying vec3 light;
        varying float soft;
        varying float flake;
        void main() {
          vec2 uv = gl_PointCoord * 2.0 - 1.0;
          float r = length(uv);
          if (r > 1.0) discard;

          // Crisp sparkle vs dreamy optical aperture bokeh disc
          float crisp = exp(-r * 5.2) + 0.92 * exp(-r * r * 58.0);
          float bokeh = (0.34 + 0.24 * exp(-pow((r - 0.68) * 5.5, 2.0))) * (1.0 - smoothstep(0.55, 1.0, r))
                      + 0.30 * exp(-r * r * 3.8);
          float k = mix(crisp, bokeh, soft);

          // Delicate 6-point glowing plaza snowflake ornament accent on select lights (matches p11)
          if (flake > 0.5) {
            float a = atan(uv.y, uv.x);
            float star6 = pow(abs(cos(3.0 * a)), 16.0) * exp(-r * 2.8);
            k = max(k, star6 * 1.15 + exp(-r * r * 18.0) * 0.85);
          }
          gl_FragColor = vec4(light * k, 1.0);
        }
      `,
    }),
  );
  lights.frustumCulled = false;
  lights.renderOrder = 13;
  s.treeGroup.add(lights);

  return (t, p) => {
    carpet.visible = p > 0.40 && !s.cityFocus;
    lights.visible = p > 0.24;
    u.tick.value = s.reducedMotion ? 0 : t;
    u.theme.value = s.theme || 0;
    u.phase.value = p;
    u.resolution.value = s.height * s.dpr * 0.5 * s.camera.projectionMatrix.elements[5];
  };
}
