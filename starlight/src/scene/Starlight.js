import * as T from 'three';

// Concentric galaxy-ring sparkles, central vertical light spire + anamorphic flare (p4),
// living scatter galaxy ring, tree glints, and lush 2,600-star climax eruption (p8).
export function starlight(s, branches, random) {
  const xyz = [];
  const attrs = []; // x = kind (0=floor/ring, 1=tree, 2=climax diamond, 3=climax soft bokeh, 4=crown flash)
  function add(x, y, z, type, size) {
    xyz.push(x, y, z);
    attrs.push(type, size, random(), random());
  }

  // 0: Concentric ground ring / stardust carpet (tightly forms p4 elliptical orbits during intro & scatter)
  for (let i = 0; i < 9500; i++) {
    const a = random() * 6.28318;
    const r = 1.95 + Math.pow(random(), 1.52) * 5.7;
    add(r * Math.cos(a), 0.035 + Math.pow(random(), 5) * 0.24, r * Math.sin(a), 0, 0.019 + 0.135 * Math.pow(random(), 7));
  }

  // 1: Tree diamond glints
  for (let i = 0; i < 1200; i++) {
    const j = 3 * Math.floor((random() * branches.length) / 3);
    add(branches[j] * 1.04, branches[j + 1], branches[j + 2] * 1.04, 1, 0.038 + 0.36 * Math.pow(random(), 6));
  }

  // 2: Climax 4-point diamond star eruption — 2,600 crisp radiant stars enveloping the viewer (exact p8 vibe!)
  for (let i = 0; i < 2600; i++) {
    const a = random() * 6.28318;
    // Uniform-to-edge distribution so stars fill the entire dark space around the tree like p8
    const rad = 0.08 + Math.pow(random(), 0.62) * 1.15;
    const zSpread = random();
    add(Math.cos(a) * rad, Math.sin(a) * rad, zSpread, 2, 0.018 + 0.118 * Math.pow(random(), 3.6));
  }

  // 3: Climax airy foreground Gaussian bokeh gleams — pure warm/icy translucent puffs (ZERO grey dirty circles!)
  for (let i = 0; i < 95; i++) {
    const a = random() * 6.28318;
    const rad = 0.32 + Math.pow(random(), 0.65) * 1.08;
    add(Math.cos(a) * rad, Math.sin(a) * rad, random(), 3, 0.065 + 0.155 * Math.pow(random(), 2.4));
  }

  // 4: Subtle crown ignition flash helper (keeps crystal orb geometry crisp during climax!)
  add(0, 5.53, 0, 4, 1.45);

  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute('param', new T.Float32BufferAttribute(attrs, 4));

  const uniforms = {
    clock: { value: 0 },
    phase: { value: 0 },
    scatter: { value: 0 },
    density: { value: 1 },
    theme: { value: 4 },
  };

  const m = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
      attribute vec4 param;
      uniform float clock, phase, scatter, density, theme;
      varying vec3 hue;
      varying float mode; // 0=star glint, 1=climax diamond, 2=foreground soft bokeh, 3=crown flash
      varying float spin;
      void main() {
        float k = param.x, u = param.z, v = param.w;
        vec3 pos = position;
        float pulse = pow(0.5 + 0.5 * sin(clock * (1.35 + u * 2.2) + v * 81.0), 5.0);
        float power = 0.085 + 1.85 * pulse;
        float size = param.y;
        mode = 0.0;
        spin = u * 0.78 - 0.39;
        float isDiamond = step(3.5, theme);
        float isGreen = step(2.5, theme) * (1.0 - isDiamond);
        float flash = exp(-pow(abs(phase - 0.858) * 36.0, 2.0));
        vec4 mv;

        if (k < 0.5) {
          // Concentric razor-crisp galaxy ring -> circular ground diamond carpet (stays alive in scatter mode!)
          float r = length(pos.xz);
          float ring = 1.0 - smoothstep(0.20, 0.52, phase);
          // In scatter mode, smoothly spread the floor sparkle ring outward into an expansive cosmic star carpet
          float scSpread = smoothstep(0.05, 0.88, scatter);
          float introRing = ring * (1.0 - scSpread);
          float a = atan(pos.z, pos.x) + clock * (0.032 + 0.18 * introRing + 0.04 * scSpread);
          float targetR = u < 0.52 ? (2.46 + (v - 0.5) * 0.09)
                        : u < 0.76 ? (3.52 + (v - 0.5) * 0.15)
                        : (4.65 + v * 2.6);
          float finalR = mix(r, targetR, introRing) * (1.0 + 0.38 * scSpread);
          pos.xz = vec2(cos(a), sin(a)) * finalR;
          pos.y = mix(pos.y, 0.21 + (v - 0.5) * 0.055 + 0.035 * sin(2.0 * a + clock), introRing) + scSpread * 0.45 * v * v;
          float activeFloor = max(smoothstep(0.02, 0.20, phase), smoothstep(0.02, 0.25, scatter));
          float greenCalm = mix(1.0, 0.58, isGreen * (1.0 - introRing));
          // Keep scattered cosmic floor carpet airy and clear beneath floating Polaroids & gifts (zero milky buildup)
          float scatterFloorCalm = mix(1.0, 0.72, scSpread);
          power *= 1.42 * activeFloor * greenCalm * scatterFloorCalm * (1.0 + introRing * 2.2 + scSpread * 0.34 + flash * 0.8);
          mv = modelViewMatrix * vec4(pos, 1.0);
          vec3 colA = mix(vec3(1.0, 0.68, 0.30), vec3(0.64, 0.76, 1.16), step(0.54, u));
          vec3 colRing = mix(vec3(0.74, 0.78, 1.36), vec3(1.18, 0.90, 0.50), step(0.76, u));
          hue = mix(colA, colRing, max(introRing, scSpread * 0.45)) * power;
        } else if (k < 1.5) {
          float greenCalm = mix(1.0, 0.42, isGreen);
          power *= (1.0 - smoothstep(4.86, 5.31, pos.y)) * smoothstep(0.48 + pos.y * 0.055, 0.66 + pos.y * 0.05, phase) * (1.0 + flash * 2.0) * greenCalm;
          mv = modelViewMatrix * vec4(pos, 1.0);
          hue = mix(vec3(1.0, 0.68, 0.30), vec3(0.72, 0.82, 1.18), step(0.55 - 0.25 * isDiamond, u)) * power;
        } else if (k < 2.5) {
          // Climax 4-point diamond star eruption — 2,600 crisp luminous stars enveloping the whole frame (p8)
          mode = 1.0;
          float f = clamp((phase - 0.748 - u * 0.056) * 5.6, 0.0, 1.0);
          float burstGate = 1.0 - smoothstep(0.948, 0.990, phase);
          float ease = 1.0 - pow(1.0 - f, 2.35);
          float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
          // Stay nicely spread across full frustum (including foreground edges!)
          float depth = mix(8.2, 1.65 + v * 3.9, ease);
          vec2 spread = pos.xy * mix(0.20, 2.55 + 1.85 * v, ease);
          spread.x *= min(1.48, max(0.82, aspect));
          float driftY = 1.25 * (1.0 - ease) - 0.46 * ease * ease + 0.09 * sin(clock * 2.6 + u * 29.0);
          mv = vec4(spread.x, spread.y + driftY, -depth, 1.0);
          float env = smoothstep(0.0, 0.14, f) * (1.0 - smoothstep(0.62, 0.99, f)) * burstGate;
          float twinkle = 0.58 + 0.58 * pow(0.5 + 0.5 * sin(clock * (4.2 + v * 4.5) + u * 54.0), 3.0);
          power = 2.05 * env * twinkle * (0.45 + 0.55 * v);
          // Slight crisp star alignment like p8 (+ gentle shimmer drift)
          spin = (u - 0.5) * 0.28 + sin(clock * 0.6 + v * 12.0) * 0.14;
          vec3 colD = mix(vec3(0.96, 0.98, 1.25), vec3(1.16, 0.96, 0.66), step(0.42, u));
          if (isDiamond < 0.5) colD = mix(vec3(1.14, 0.90, 0.52), vec3(1.08, 1.04, 0.96), step(0.44, u));
          hue = colD * power;
          size *= 0.58 + 0.72 * ease;
        } else if (k < 3.5) {
          // Climax airy foreground Gaussian bokeh gleams — pure crystalline light, zero grey dirty outline!
          mode = 2.0;
          float f = clamp((phase - 0.758 - u * 0.048) * 5.8, 0.0, 1.0);
          float burstGate = 1.0 - smoothstep(0.942, 0.985, phase);
          float ease = 1.0 - pow(1.0 - f, 2.1);
          float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
          float depth = mix(6.8, 1.55 + v * 2.6, ease);
          vec2 spread = pos.xy * mix(0.38, 2.75 + 1.45 * v, ease);
          spread.x *= min(1.48, max(0.82, aspect));
          float driftY = 0.75 * (1.0 - ease) - 0.42 * ease + 0.12 * cos(clock * 1.4 + u * 18.0);
          mv = vec4(spread.x, spread.y + driftY, -depth, 1.0);
          float env = smoothstep(0.0, 0.18, f) * (1.0 - smoothstep(0.56, 0.98, f)) * burstGate;
          power = 0.26 * env * (0.55 + 0.45 * v);
          vec3 bokehCol = isDiamond > 0.5
            ? mix(vec3(0.82, 0.92, 1.26), vec3(1.10, 0.96, 0.78), step(0.46, u))
            : mix(vec3(1.10, 0.86, 0.48), vec3(1.08, 1.00, 0.90), step(0.42, u));
          hue = bokehCol * power;
          size *= 0.72 + 0.92 * ease;
        } else {
          // Restrained crown ignition core (never blows out into a giant solid white disc over the crystal orb or cosmos!)
          mode = 3.0;
          power = (0.10 + pulse * 0.05 + 1.45 * flash) * smoothstep(0.79, 0.858, phase) * (1.0 - smoothstep(0.04, 0.32, scatter));
          size *= 0.65 + flash * 0.40;
          mv = modelViewMatrix * vec4(pos, 1.0);
          hue = mix(vec3(1.0, 0.78, 0.42), vec3(0.94, 0.94, 1.18), isDiamond * 0.5) * power;
        }

        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(size * density / max(0.8, -mv.z) * (0.72 + 0.28 * min(1.0, power)), 1.0, 340.0);
      }
    `,
    fragmentShader: `
      varying vec3 hue;
      varying float mode;
      varying float spin;
      void main() {
        vec2 raw = gl_PointCoord * 2.0 - 1.0;
        float r = length(raw);
        if (r > 1.0) discard;

        if (mode > 2.5) {
          float h = exp(-r * r * 18.0) * 1.15 + exp(-r * 6.0) * 0.26;
          gl_FragColor = vec4(hue * h, 1.0 - smoothstep(0.60, 1.0, r));
          return;
        }

        if (mode > 1.5) {
          // Pure dreamy Gaussian bokeh glow (ZERO hard aperture ring so it never looks like dirty lens spots!)
          float puff = exp(-r * r * 4.2) * (1.0 - smoothstep(0.50, 1.0, r));
          gl_FragColor = vec4(hue * puff, 1.0);
          return;
        }

        if (mode > 0.5) {
          // Razor-crisp radiant 4-point diamond star (p8)
          float c = cos(spin), sn = sin(spin);
          vec2 p = abs(mat2(c, sn, -sn, c) * raw);
          float crossStar = exp(-min(p.x, p.y) * 32.0 - r * 3.0) * 1.85;
          float diagSpark = exp(-abs(p.x - p.y) * 44.0 - r * 5.2) * 0.32;
          float core = exp(-r * r * 48.0) * 2.4 + exp(-r * 7.2) * 0.36;
          float sharp = (crossStar + diagSpark + core) * (1.0 - smoothstep(0.76, 1.0, r));
          gl_FragColor = vec4(hue * sharp, 1.0);
          return;
        }

        // Standard crisp stardust sparkle
        vec2 p = abs(raw);
        float beams = exp(-min(p.x, p.y) * 106.0 - r * 4.4) + 0.36 * exp(-abs(p.x - p.y) * 86.0 - r * 6.4);
        float h = exp(-r * 7.6) * 0.48 + exp(-r * r * 320.0) * 2.5 + beams * 1.5;
        gl_FragColor = vec4(hue * h, 1.0 - smoothstep(0.72, 1.0, r));
      }
    `,
  });

  const lights = new T.Points(g, m);
  lights.frustumCulled = false;
  lights.renderOrder = 12;
  s.treeGroup.add(lights);

  /* ------------------------------------------------------------------ */
  /* Intro & scatter galaxy-ring central vertical light spire (p4)      */
  /* Sculpted flared crystal-spire base tapering to a razor needle tip  */
  /* ------------------------------------------------------------------ */
  const spireUniforms = {
    clock: { value: 0 },
    phase: { value: 0 },
    scatter: { value: 0 },
    theme: { value: 4 },
  };
  const spire = new T.Mesh(
    new T.PlaneGeometry(1, 1),
    new T.ShaderMaterial({
      uniforms: spireUniforms,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: T.AdditiveBlending,
      vertexShader: `
        varying vec2 q;
        uniform float phase, scatter;
        void main() {
          q = uv * 2.0 - 1.0;
          float ringPhase = mix(phase, 0.18, smoothstep(0.4, 0.95, scatter));
          vec4 mv = modelViewMatrix * vec4(0.0, 0.34 + ringPhase * 0.95, 0.0, 1.0);
          float stretchY = mix(3.1, 4.4, smoothstep(0.18, 0.50, ringPhase));
          mv.xy += q * vec2(4.6, stretchY);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying vec2 q;
        uniform float clock, phase, scatter, theme;
        void main() {
          float introAppear = smoothstep(0.012, 0.14, phase) * (1.0 - smoothstep(0.36, 0.58, phase)) * (1.0 - smoothstep(0.08, 0.42, scatter));
          float appear = introAppear;
          if (appear < 0.002) discard;

          vec2 p = vec2(q.x, q.y + 0.30);
          float r = length(p);

          // Graceful flared crystal spire rising from the central star burst (exact p4 silhouette!)
          float yUp = max(0.0, p.y);
          float halfWidth = 0.006 + 0.082 * pow(max(0.0, 1.0 - yUp * 1.18), 3.1);
          float needleMask = step(-0.03, p.y) * (1.0 - smoothstep(0.68, 0.94, p.y));
          float needleCore = exp(-pow(p.x / max(0.004, halfWidth * 0.42), 2.0)) * exp(-yUp * 1.55) * needleMask;
          float needleVeil = exp(-abs(p.x) / max(0.012, halfWidth * 1.75)) * exp(-yUp * 2.25) * needleMask * 0.44;
          float downSpike = step(p.y, 0.0) * exp(-abs(p.x) * 48.0 - abs(p.y) * 7.0) * 0.36;

          // Cinematic horizontal anamorphic lens streak cutting cleanly across the ring center (p4)
          float anamorphic = exp(-abs(p.y) * 98.0 - abs(p.x) * 2.5) * 1.38
                           + exp(-abs(p.y) * 30.0 - abs(p.x) * 3.8) * 0.32;

          // Radiant warm-gold & silver center star core
          float core = exp(-r * r * 240.0) * 3.0 + exp(-r * 14.5) * 0.96 + exp(-r * 5.2) * 0.24;
          float pulse = 0.90 + 0.10 * sin(clock * 2.4);

          float isDiamond = step(3.5, theme);
          vec3 violetIce = mix(vec3(0.66, 0.72, 1.28), vec3(0.50, 0.58, 1.34), isDiamond);
          vec3 warmGold  = vec3(1.18, 0.88, 0.52);

          vec3 col =
            warmGold * (core * 0.86 + needleCore * 0.52) +
            violetIce * (anamorphic * 0.96 + needleCore * 0.92 + needleVeil * 0.82 + downSpike + core * 0.36);

          float edge = (1.0 - smoothstep(0.78, 1.0, abs(q.x))) * (1.0 - smoothstep(0.82, 1.0, abs(q.y)));
          gl_FragColor = vec4(col * appear * pulse * edge, 1.0);
        }
      `,
    }),
  );
  spire.frustumCulled = false;
  spire.renderOrder = 14;
  s.scene.add(spire);

  return (t, p, scale) => {
    const sc = s.scatter || 0;
    uniforms.clock.value = t;
    uniforms.phase.value = p;
    uniforms.scatter.value = sc;
    uniforms.density.value = scale;
    uniforms.theme.value = s.theme || 0;
    lights.visible = p > 0.01 || sc > 0.01;

    spireUniforms.clock.value = t;
    spireUniforms.phase.value = p;
    spireUniforms.scatter.value = sc;
    spireUniforms.theme.value = s.theme || 0;
    spire.visible = p > 0.012 && p < 0.62 && sc < 0.35 && !s.reducedMotion && !s.cityFocus;
  };
}
