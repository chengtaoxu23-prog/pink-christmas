import * as T from 'three';

// Concentric galaxy-ring sparkles, central vertical light needle + anamorphic flare (p4),
// tree glints, and climax 4-point diamond star + foreground bokeh burst enveloping the viewer (p8).
export function starlight(s, branches, random) {
  const xyz = [];
  const attrs = []; // x = kind (0=floor/ring, 1=tree, 2=climax diamond, 3=climax bokeh, 4=crown flash)
  function add(x, y, z, type, size) {
    xyz.push(x, y, z);
    attrs.push(type, size, random(), random());
  }

  // 0: Concentric ground ring / stardust carpet (tightly forms p4 elliptical orbits during intro)
  for (let i = 0; i < 9500; i++) {
    const a = random() * 6.28318;
    const r = 1.95 + Math.pow(random(), 1.52) * 5.7;
    add(r * Math.cos(a), 0.035 + Math.pow(random(), 5) * 0.24, r * Math.sin(a), 0, 0.020 + 0.145 * Math.pow(random(), 7));
  }

  // 1: Tree diamond glints
  for (let i = 0; i < 1200; i++) {
    const j = 3 * Math.floor((random() * branches.length) / 3);
    add(branches[j] * 1.04, branches[j + 1], branches[j + 2] * 1.04, 1, 0.042 + 0.42 * Math.pow(random(), 6));
  }

  // 2: Climax 4-point diamond star eruption — 1,900 crisp delicate diamond sparkles enveloping the frame (p8)
  for (let i = 0; i < 1900; i++) {
    const a = random() * 6.28318;
    const rad = Math.pow(random(), 0.54);
    const zSpread = random();
    add(Math.cos(a) * rad, Math.sin(a) * rad, zSpread, 2, 0.024 + 0.135 * Math.pow(random(), 3.2));
  }

  // 3: Climax foreground defocused bokeh orbs — 115 airy translucent discs sweeping past the lens (p8)
  for (let i = 0; i < 115; i++) {
    const a = random() * 6.28318;
    const rad = 0.26 + Math.pow(random(), 0.60) * 1.18;
    add(Math.cos(a) * rad, Math.sin(a) * rad, random(), 3, 0.09 + 0.22 * Math.pow(random(), 2.2));
  }

  // 4: Subtle crown ignition flash helper (lets Optics.js crystal orb stay the clean focal star)
  add(0, 5.53, 0, 4, 2.2);

  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute('param', new T.Float32BufferAttribute(attrs, 4));

  const uniforms = {
    clock: { value: 0 },
    phase: { value: 0 },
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
      uniform float clock, phase, density, theme;
      varying vec3 hue;
      varying float mode; // 0=star glint, 1=climax diamond, 2=foreground bokeh, 3=crown core
      varying float spin;
      void main() {
        float k = param.x, u = param.z, v = param.w;
        vec3 pos = position;
        float pulse = pow(0.5 + 0.5 * sin(clock * (1.35 + u * 2.2) + v * 81.0), 5.0);
        float power = 0.085 + 1.95 * pulse;
        float size = param.y;
        mode = 0.0;
        spin = u * 0.78 - 0.39;
        float isDiamond = step(3.5, theme);
        float flash = exp(-pow(abs(phase - 0.858) * 34.0, 2.0));
        vec4 mv;

        if (k < 0.5) {
          // Concentric razor-crisp galaxy ring -> circular ground diamond carpet
          float r = length(pos.xz);
          float a = atan(pos.z, pos.x) + clock * (0.032 + 0.16 * (1.0 - smoothstep(0.22, 0.54, phase)));
          float ring = 1.0 - smoothstep(0.24, 0.54, phase);
          float targetR = u < 0.52 ? (2.48 + (v - 0.5) * 0.14)
                        : u < 0.76 ? (3.55 + (v - 0.5) * 0.22)
                        : (4.7 + v * 2.6);
          pos.xz = vec2(cos(a), sin(a)) * mix(r, targetR, ring);
          pos.y = mix(pos.y, 0.22 + (v - 0.5) * 0.08 + 0.05 * sin(2.0 * a + clock), ring);
          power *= 1.55 * smoothstep(0.02, 0.20, phase) * (1.0 + ring * 2.4 + flash * 0.9);
          mv = modelViewMatrix * vec4(pos, 1.0);
          vec3 colA = mix(vec3(1.0, 0.68, 0.30), vec3(0.68, 0.80, 1.18), step(0.54, u));
          vec3 colRing = mix(vec3(0.76, 0.80, 1.38), vec3(1.16, 0.90, 0.54), step(0.74, u));
          hue = mix(colA, colRing, ring) * power;
        } else if (k < 1.5) {
          power *= (1.0 - smoothstep(4.86, 5.31, pos.y)) * smoothstep(0.48 + pos.y * 0.055, 0.66 + pos.y * 0.05, phase) * (1.0 + flash * 2.4);
          mv = modelViewMatrix * vec4(pos, 1.0);
          hue = mix(vec3(1.0, 0.66, 0.28), vec3(0.74, 0.84, 1.18), step(0.55 - 0.25 * isDiamond, u)) * power;
        } else if (k < 2.5) {
          // Climax 4-point diamond star eruption enveloping the viewer — cleanly vanishes before phase = 1.0!
          mode = 1.0;
          float f = clamp((phase - 0.752 - u * 0.052) * 6.4, 0.0, 1.0);
          float burstGate = 1.0 - smoothstep(0.945, 0.988, phase);
          float ease = 1.0 - pow(1.0 - f, 2.2);
          float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
          float depth = mix(8.6, 1.35 + v * 3.8, ease);
          vec2 spread = pos.xy * mix(0.24, 3.8 + 2.6 * v, ease);
          spread.x *= min(1.55, max(0.85, aspect));
          float driftY = 1.32 * (1.0 - ease) - 0.68 * ease * ease + 0.12 * sin(clock * 2.4 + u * 25.0);
          mv = vec4(spread.x, spread.y + driftY, -depth, 1.0);
          float env = smoothstep(0.0, 0.16, f) * (1.0 - smoothstep(0.56, 0.98, f)) * burstGate;
          float twinkle = 0.55 + 0.55 * pow(0.5 + 0.5 * sin(clock * (3.6 + v * 4.0) + u * 50.0), 3.0);
          power = 1.68 * env * twinkle;
          spin = clock * (0.45 + 0.8 * v) * (u > 0.5 ? 1.0 : -1.0) + u * 6.283;
          vec3 colD = mix(vec3(0.84, 0.92, 1.24), vec3(1.10, 0.88, 0.56), step(0.45, u));
          if (isDiamond < 0.5) colD = mix(vec3(1.08, 0.84, 0.44), vec3(1.04, 0.98, 0.88), step(0.48, u));
          hue = colD * power;
          size *= 0.62 + 0.75 * ease;
        } else if (k < 3.5) {
          // Climax foreground defocused lens bokeh orbs — airy, subtle & 100% faded out before phase = 1.0!
          mode = 2.0;
          float f = clamp((phase - 0.762 - u * 0.048) * 6.2, 0.0, 1.0);
          float burstGate = 1.0 - smoothstep(0.942, 0.985, phase);
          float ease = 1.0 - pow(1.0 - f, 2.0);
          float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
          float depth = mix(6.8, 1.25 + v * 2.4, ease);
          vec2 spread = pos.xy * mix(0.42, 3.6 + 1.8 * v, ease);
          spread.x *= min(1.55, max(0.85, aspect));
          float driftY = 0.85 * (1.0 - ease) - 0.52 * ease + 0.16 * cos(clock * 1.4 + u * 18.0);
          mv = vec4(spread.x, spread.y + driftY, -depth, 1.0);
          float env = smoothstep(0.0, 0.20, f) * (1.0 - smoothstep(0.58, 0.98, f)) * burstGate;
          power = 0.24 * env * (0.55 + 0.45 * v);
          vec3 bokehCol = isDiamond > 0.5
            ? mix(vec3(0.76, 0.86, 1.18), vec3(1.04, 0.90, 0.70), step(0.48, u))
            : mix(vec3(1.02, 0.78, 0.44), vec3(1.02, 0.95, 0.86), step(0.42, u));
          hue = bokehCol * power;
          size *= 0.78 + 1.05 * ease;
        } else {
          // Restrained crown ignition core (supports Optics.js crystal orb without adding rigid cross)
          mode = 3.0;
          power = (0.14 + pulse * 0.06 + 2.4 * flash) * smoothstep(0.79, 0.858, phase);
          size *= 0.75 + flash * 0.58;
          mv = modelViewMatrix * vec4(pos, 1.0);
          hue = mix(vec3(1.0, 0.76, 0.40), vec3(0.92, 0.92, 1.18), isDiamond * 0.5) * power;
        }

        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(size * density / max(0.8, -mv.z) * (0.72 + 0.28 * min(1.0, power)), 1.0, 420.0);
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
          // Soft crown flash bloom only
          float h = exp(-r * r * 14.0) * 1.4 + exp(-r * 5.0) * 0.35;
          gl_FragColor = vec4(hue * h, 1.0 - smoothstep(0.65, 1.0, r));
          return;
        }

        if (mode > 1.5) {
          // Dreamy foreground defocused bokeh disc with delicate optical aperture edge
          float disc = (0.42 + 0.26 * exp(-pow((r - 0.72) * 5.2, 2.0))) * (1.0 - smoothstep(0.66, 1.0, r))
                     + 0.22 * exp(-r * r * 3.6);
          gl_FragColor = vec4(hue * disc, 1.0);
          return;
        }

        if (mode > 0.5) {
          // Crisp 4-point diamond star (p8)
          float c = cos(spin), sn = sin(spin);
          vec2 p = abs(mat2(c, sn, -sn, c) * raw);
          float diamond = exp(-min(p.x, p.y) * 26.0 - r * 3.1) * 1.55;
          float core = exp(-r * r * 38.0) * 2.2 + exp(-r * 6.5) * 0.42;
          float sharp = (diamond + core) * (1.0 - smoothstep(0.75, 1.0, r));
          gl_FragColor = vec4(hue * sharp, 1.0);
          return;
        }

        // Standard crisp stardust sparkle
        vec2 p = abs(raw);
        float beams = exp(-min(p.x, p.y) * 102.0 - r * 4.2) + 0.38 * exp(-abs(p.x - p.y) * 82.0 - r * 6.2);
        float h = exp(-r * 7.2) * 0.52 + exp(-r * r * 300.0) * 2.6 + beams * 1.6;
        gl_FragColor = vec4(hue * h, 1.0 - smoothstep(0.72, 1.0, r));
      }
    `,
  });

  const lights = new T.Points(g, m);
  lights.frustumCulled = false;
  lights.renderOrder = 12;
  s.treeGroup.add(lights);

  /* ------------------------------------------------------------------ */
  /* Intro galaxy-ring central vertical light needle + anamorphic flare */
  /* Matches reference p4: luminous core, horizontal violet-white flare */
  /* and razor-tapered vertical starlight spire rising from ring center */
  /* ------------------------------------------------------------------ */
  const spireUniforms = {
    clock: { value: 0 },
    phase: { value: 0 },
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
        uniform float phase;
        void main() {
          q = uv * 2.0 - 1.0;
          // Anchor at galaxy ring center (0, 0.35, 0) and billboarding smoothly toward camera
          vec4 mv = modelViewMatrix * vec4(0.0, 0.36 + phase * 1.15, 0.0, 1.0);
          float stretchY = mix(3.4, 5.2, smoothstep(0.18, 0.56, phase));
          mv.xy += q * vec2(4.6, stretchY);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying vec2 q;
        uniform float clock, phase, theme;
        void main() {
          // Visible during the intro galaxy-ring & condensation prelude, then seamlessly melts into tree trunk
          float appear = smoothstep(0.012, 0.14, phase) * (1.0 - smoothstep(0.42, 0.68, phase));
          if (appear < 0.002) discard;

          // Center the orb slightly below midpoint so the vertical needle towers cleanly upward (p4)
          vec2 p = vec2(q.x, q.y + 0.28);
          float r = length(p);

          // Razor-tapered upward vertical light needle (wide flared base -> needle tip)
          float yUp = max(0.0, p.y);
          float halfWidth = 0.008 + 0.065 * pow(max(0.0, 1.0 - yUp * 1.12), 2.8);
          float needleMask = step(-0.04, p.y) * (1.0 - smoothstep(0.72, 0.96, p.y));
          float needleCore = exp(-pow(p.x / max(0.004, halfWidth * 0.45), 2.0)) * exp(-yUp * 1.45) * needleMask;
          float needleVeil = exp(-abs(p.x) / max(0.012, halfWidth * 1.85)) * exp(-yUp * 2.15) * needleMask * 0.45;
          // Delicate downward ice reflection spike
          float downSpike = step(p.y, 0.0) * exp(-abs(p.x) * 48.0 - abs(p.y) * 6.5) * 0.42;

          // Cinematic horizontal anamorphic lens streak cutting cleanly across the ring center (p4)
          float anamorphic = exp(-abs(p.y) * 95.0 - abs(p.x) * 2.6) * 1.35
                           + exp(-abs(p.y) * 28.0 - abs(p.x) * 3.8) * 0.35;

          // Blazing center starlight core
          float core = exp(-r * r * 210.0) * 3.2 + exp(-r * 13.0) * 1.05 + exp(-r * 4.8) * 0.28;
          float pulse = 0.90 + 0.10 * sin(clock * 2.6);

          float isDiamond = step(3.5, theme);
          vec3 violetIce = mix(vec3(0.68, 0.72, 1.28), vec3(0.52, 0.60, 1.32), isDiamond);
          vec3 warmGold  = vec3(1.18, 0.90, 0.56);

          vec3 col =
            warmGold * (core * 0.85 + needleCore * 0.55) +
            violetIce * (anamorphic * 0.95 + needleCore * 0.92 + needleVeil * 0.85 + downSpike + core * 0.38);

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
    uniforms.clock.value = t;
    uniforms.phase.value = p;
    uniforms.density.value = scale;
    uniforms.theme.value = s.theme || 0;
    lights.visible = p > 0.01;

    spireUniforms.clock.value = t;
    spireUniforms.phase.value = p;
    spireUniforms.theme.value = s.theme || 0;
    spire.visible = p > 0.012 && p < 0.70 && !s.reducedMotion && !s.cityFocus;
  };
}
