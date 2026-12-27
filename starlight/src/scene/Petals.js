import {starlight} from './Starlight.js';
import * as T from 'three';

// Continuous density field with razor-crisp concentric galaxy rings (p4),
// spiral vortex condensation (zero flat-top cylinder wall), living scatter state,
// crystalline layered Star Diamond canopy, and responsive swirl interaction.
export function buildPetals(s) {
  let seed = 1225;
  const rnd = () => (((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0)) / 4294967296);
  const g = new T.BufferGeometry();
  const xyz = [];
  const seeds = [];

  const count = s.qualityName === 'low' ? 40000 : 68500;
  for (let i = 0; i < count; i++) {
    const ribbon = i < count * 0.09;
    let h = 1 - Math.sqrt(1 - rnd());
    let a = rnd() * 6.28318;
    const jitter = rnd() + rnd() + rnd() - 1.5;
    let r = 1.95 * Math.pow(1 - h, 0.9) + 0.025;
    if (ribbon) {
      a = 21.4 * h + 0.1 + jitter * 0.08;
      h = 0.025 + 0.93 * h + 0.016 * Math.sin(2 * a + 0.6) + 0.008 * Math.sin(a * 4) + 0.066 * jitter;
      r = 1.98 * Math.pow(Math.max(0, 1 - h), 0.9) + 0.43 - 0.31 * h + 0.054 * Math.sin(a * 4) + 0.12 * (rnd() - 0.5);
    } else {
      // 12 staggered bough tiers aligning seamlessly with organic ice-lace skirts & fir canopy
      const tier = Math.floor(h * 12);
      const limbs = 24 - Math.floor(tier * 0.9);
      const limb = Math.floor(rnd() * limbs);
      a = (limb * 6.28318) / limbs + tier * 2.18;
      const tip = (tier + 0.36 + 0.18 * Math.sin(a * 7 + tier)) / 12;
      const reach = Math.pow(rnd(), 0.44);
      const side = rnd() - 0.5;
      const length = Math.pow(Math.max(0.001, 1 - tip), 0.88);
      r = (2.36 + 0.24 * Math.sin(a * 5 + tier)) * length * reach + 0.03;
      h = tip + (0.095 * (1 - reach) - 0.032 * Math.sin(reach * 3.14159) + 0.012 * jitter) * (0.6 + 0.4 * length);
      a += side * (0.42 - 0.28 * reach) + 0.030 * jitter + 0.056 * Math.sin(4 * reach + tier);
      h += Math.abs(side) * 0.040 * (1 - reach) + 0.008 * Math.sin(a * 13.0);
    }
    xyz.push(r * Math.cos(a), 0.62 + 4.72 * h, r * Math.sin(a));
    seeds.push(rnd(), rnd(), rnd(), +ribbon);
  }
  g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute('seed', new T.Float32BufferAttribute(seeds, 4));

  const uniforms = {
    wand: { value: new T.Vector3() },
    heart: { value: 0 },
    wind: { value: 0 },
    orbit: { value: 0 },
    time: { value: 0 },
    p: { value: 0 },
    scatter: { value: 0 },
    scale: { value: 1 },
    theme: { value: 0 },
    tint: { value: new T.Color() },
  };

  // Deep coloured mist absorbs light from the far side. No opaque cone.
  const mistGeo = new T.BufferGeometry();
  mistGeo.setAttribute(
    'position',
    new T.Float32BufferAttribute(xyz.slice(Math.floor(count * 0.2) * 3, Math.floor(count * 0.28) * 3), 3),
  );
  const mist = new T.Points(
    mistGeo,
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `uniform float scale; void main() {
        vec4 mv = modelViewMatrix * vec4(position * vec3(0.93, 1.0, 0.93), 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = 0.42 * scale / max(1.0, -mv.z);
      }`,
      fragmentShader: `uniform float theme, p; void main() {
        vec2 q = gl_PointCoord - 0.5;
        vec3 c = theme < 0.5 ? vec3(0.045, 0.009, 0.035) : theme < 1.5 ? vec3(0.018, 0.014, 0.044) : vec3(0.009, 0.019, 0.075);
        if (theme > 2.5) c = vec3(0.003, 0.022, 0.020);
        gl_FragColor = vec4(c, exp(-dot(q, q) * 18.0) * 0.15 * smoothstep(0.55, 0.96, p));
      }`,
    }),
  );
  mist.renderOrder = -1;
  s.treeGroup.add(mist);

  const points = new T.Points(
    g,
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: T.NormalBlending,
      vertexShader: `
        attribute vec4 seed;
        uniform float time, p, scatter, scale, theme, heart, orbit, wind;
        uniform vec3 tint, wand;
        varying vec3 light;
        varying float energy;
        void main() {
          vec3 treePos = position;
          float h = clamp((treePos.y - 0.55) / 4.85, 0.0, 1.0);
          float baseAngle = atan(treePos.z, treePos.x);
          float treeR = length(treePos.xz);

          // Gentle ribbon swirl on the assembled tree
          float wave = time * 1.7 - (h - 0.13) * 25.7;
          float lift = wind * seed.w * (0.34 + 0.66 * sin(h * 3.14159));
          float finalTreeR = treeR + lift * (0.36 + 0.16 * sin(wave));
          float finalTreeA = baseAngle - orbit * seed.w;
          vec3 settledPos = vec3(
            finalTreeR * cos(finalTreeA),
            treePos.y + lift * 0.16 * sin(wave + 0.7),
            finalTreeR * sin(finalTreeA)
          );

          // Razor-crisp multi-concentric elliptical galaxy rings (exact p4 choreography & scatter state!)
          float ringPick = fract(seed.x * 13.7 + seed.y * 7.3);
          float ringR;
          float ringY;
          float ringTint = 0.0;
          if (ringPick < 0.44) {
            // Primary tight luminous violet-white orbital ring (p4)
            float gSpread = (seed.z + seed.y - 1.0) * 0.075;
            ringR = 2.46 + gSpread + 0.035 * sin(baseAngle * 3.0 + time * 0.35);
            ringY = 0.22 + (seed.y - 0.5) * 0.055 + 0.025 * sin(baseAngle * 2.0);
            ringTint = 1.0;
          } else if (ringPick < 0.58) {
            // Fine golden inner rim kissing the main ring (p4)
            ringR = 2.24 + (seed.z - 0.5) * 0.042;
            ringY = 0.21 + (seed.y - 0.5) * 0.04;
            ringTint = 2.0;
          } else if (ringPick < 0.78) {
            // Crisp second outer concentric track
            ringR = 3.52 + (seed.z + seed.x - 1.0) * 0.12 + 0.06 * cos(baseAngle * 2.0 - time * 0.28);
            ringY = 0.19 + (seed.y - 0.5) * 0.085;
            ringTint = 0.65;
          } else {
            // Sweeping galactic outer spiral arms & faint cosmos dust
            float arm = floor(seed.y * 3.0) * 2.09439;
            ringR = 4.35 + pow(seed.x, 1.35) * 4.2;
            ringY = 0.18 + (seed.z - 0.5) * 0.34 + 0.12 * sin(baseAngle * 2.0 + ringR * 0.9 + arm);
            ringTint = 0.32;
          }
          // Keplerian orbital motion: inner track rotates brisker than outer galaxy arms
          float orbSpeed = 0.58 / max(0.75, sqrt(ringR));
          float ringAngle = baseAngle + time * orbSpeed + seed.w * 2.2;

          // Organic staggered spiral-vortex ascent from galaxy ring into tree (ZERO flat-top cylinder wall!)
          // Lower boughs lift first while upper boughs spiral gracefully up a tapering funnel
          float tStart = 0.14 + 0.28 * pow(h, 0.85) + 0.16 * seed.z;
          float tEnd   = tStart + 0.34 + 0.10 * seed.y;
          float uRise  = smoothstep(tStart, tEnd, p);
          float uEase  = uRise * uRise * (3.0 - 2.0 * uRise);
          float inRing = 1.0 - uEase;

          // Vortex spiral twist during transition
          float vortexArc = sin(uRise * 3.14159265);
          float transAngle = mix(ringAngle, finalTreeA, uEase) + vortexArc * (3.4 + 2.4 * seed.y);
          // Graceful tapered funnel radius during rise (never compresses into a straight vertical cylinder!)
          float funnelR = mix(ringR, finalTreeR, pow(uEase, 0.78)) + vortexArc * (0.45 + 0.85 * seed.x) * (1.0 - 0.55 * h);
          float transY = mix(ringY, settledPos.y, pow(uEase, 1.18)) + vortexArc * (0.35 * (seed.z - 0.5));

          vec3 pos = vec3(cos(transAngle) * funnelR, transY, sin(transAngle) * funnelR);
          // Subtle living drift on tree & ring
          pos += 0.010 * sin(time * 1.55 + pos.zxy * 6.0 + seed.xyz * 20.0) * (0.35 + 0.65 * uEase);

          // When scattered (scatter -> 1), burst from the tree into a deep, crisp 3D cosmic galaxy
          // with wide radial separation so the center stays crystal-clear & dark enough for gifts/Polaroids to pop (p1/p9!).
          float scatterAmt = smoothstep(0.02, 0.92, scatter);
          float scA = baseAngle + time * (0.042 + 0.055 * seed.y) + (1.0 - scatterAmt) * 2.2 + seed.w * 2.4;
          float scArm = floor(seed.x * 3.0) * 2.09439;
          float scShellR = 2.65 + pow(seed.y, 0.66) * 11.4;
          float scSpiral = scA + scShellR * 0.22 + scArm;
          float scY = -0.8 + pow(seed.z, 0.88) * 9.6 + 0.52 * sin(scSpiral * 1.4 + time * 0.32);
          float isFloorGal = step(0.80, fract(seed.x * 17.3 + seed.z * 9.1));
          vec3 scPos = mix(
            vec3(cos(scSpiral) * scShellR, scY, sin(scSpiral) * scShellR),
            vec3(cos(ringAngle) * (2.2 + pow(seed.x, 0.74) * 8.6), 0.14 + 0.55 * seed.z * seed.z, sin(ringAngle) * (2.2 + pow(seed.x, 0.74) * 8.6)),
            isFloorGal
          );
          pos = mix(pos, scPos, scatterAmt);

          vec4 mv = modelViewMatrix * vec4(pos, 1.0);

          // Heart morph for Easter egg scatter
          float a = seed.x * 6.28318;
          float b = seed.z * 6.28318;
          float r = 0.11 * (0.65 + 0.36 * sqrt(seed.y)) + 0.016 * cos(b);
          vec2 love = vec2(16.0 * pow(abs(sin(a)), 3.0) * sign(sin(a)), 13.0 * cos(a) - 5.0 * cos(2.0 * a) - 2.0 * cos(3.0 * a) - cos(4.0 * a));
          float fit = min(1.0, 1.36 * projectionMatrix[1][1] / projectionMatrix[0][0]);
          vec3 target = vec3(love * r * fit + vec2(0.09 * sin(b), 0.25), -11.0 + 0.4 * sin(b));
          mv.xyz = mix(mv.xyz, target, heart * (0.96 + 0.04 * seed.z));

          gl_Position = projectionMatrix * mv;
          // Responsive pointer/hand magic stardust swirl displacement + luminous wake (p6 tactile feel)
          vec2 delta = gl_Position.xy / gl_Position.w - wand.xy;
          delta.x *= projectionMatrix[1][1] / projectionMatrix[0][0];
          float touch = exp(-dot(delta, delta) * 44.0) * wand.z;
          vec2 swirl = vec2(-delta.y, delta.x) * 0.62 + delta * 0.92;
          gl_Position.xy += gl_Position.w * (swirl + 0.026 * vec2(sin(seed.x * 23.0 + time * 2.0), cos(seed.y * 17.0 - time * 1.8))) * touch * 1.18;

          float tw = 0.5 + 0.5 * sin(time * (1.0 + seed.z * 2.1) + seed.x * 100.0);
          float hot = pow(seed.y, 11.0);
          float size = (0.0095 + 0.0115 * seed.x + 0.0085 * hot) * (0.9 + 0.18 * tw);
          // Ultra-crisp fine pinpoints in concentric galaxy rings (p4)
          size *= mix(1.0, ringTint > 0.8 ? 0.72 : 0.62, inRing);
          gl_PointSize = clamp(size * scale / max(1.0, -mv.z), 1.15, 8.2);

          vec3 rose = mix(vec3(0.11, 0.028, 0.088), vec3(0.92, 0.58, 0.72), seed.z);
          vec3 gold = mix(vec3(0.56, 0.26, 0.06), vec3(1.0, 0.86, 0.54), seed.z);
          float layer = length(position.xz) / max(0.16, 2.2 * (1.0 - h) + 0.16);
          vec3 gala = mix(vec3(0.24, 0.30, 0.88), vec3(0.20, 0.78, 0.98), smoothstep(0.45, 0.96, layer));
          gala = mix(gala, vec3(0.96, 0.36, 0.54), smoothstep(0.77, 0.95, seed.z));
          if (theme > 1.5) gl_PointSize *= 0.68 + 0.52 * layer + 0.36 * hot;
          light = theme < 0.5 ? rose : theme < 1.5 ? gold : gala * gala;
          light = mix(light, vec3(1.0, 0.68, 0.44), hot * 0.54 + seed.w * 0.32) * tint;

          if (theme > 2.5) {
            light = mix(vec3(0.003, 0.052, 0.046), vec3(0.036, 0.48, 0.24), seed.z);
            light = mix(light, vec3(0.72, 0.94, 0.84), smoothstep(0.93, 1.0, seed.z));
            gl_PointSize *= 0.78;
          }
          if (theme > 2.5 && (seed.w > 0.5 || hot > 0.82)) {
            light = mix(vec3(0.92, 0.12, 0.09), vec3(1.0, 0.78, 0.36), seed.z);
          }
          light *= 0.34 + 0.68 * smoothstep(0.50, 1.0, layer) + hot * 2.4;
          light = mix(light, vec3(1.0, 0.66, 0.78), 0.15 * heart);
          energy = (0.12 + 0.46 * tw + hot * 1.75) * (0.55 + 0.55 * seed.w + 0.30 * h);
          energy *= mix(0.62 - 0.32 * h + 0.26 * seed.w, 0.86, inRing) * (1.0 - 0.58 * heart);
          if (theme > 1.5) energy *= 0.36 + smoothstep(0.55, 1.0, layer);
          if (theme > 0.5 && theme < 1.5) energy *= 0.72;

          float sweep = exp(-abs(1.0 - h - (p - 0.848) * 9.0) * 11.0);
          vec3 touchGlow = theme > 3.5 ? vec3(0.78, 0.88, 1.35) : vec3(1.45, 0.86, 0.38);
          light += touchGlow * (touch * 1.75 + sweep * 0.95) * (0.25 + seed.z);
          energy += touch * 1.2 + sweep;

          if (theme > 3.5) {
            // Star Diamond canopy: deep sapphire-violet inner valleys -> luminous frost silver & jewel prismatic fire (p2/p3/p13)
            float tipFactor = smoothstep(0.46, 0.98, layer);
            vec3 prism = 0.58 + 0.42 * cos(6.28318 * (fract(seed.x * 5.7 + seed.y * 2.9) + time * 0.038) + vec3(0.0, 2.05, 4.15));
            prism = pow(max(prism, vec3(0.05)), vec3(1.18)) * vec3(1.16, 0.90, 1.28);
            float hasPrism = step(0.72, fract(seed.z * 9.7 + seed.x * 4.3));
            vec3 diamondBase = mix(vec3(0.10, 0.12, 0.36), vec3(0.96, 0.92, 1.32), seed.z * (0.34 + 0.66 * tipFactor));
            diamondBase = mix(diamondBase, prism * 1.36, hasPrism * (0.48 + 0.42 * tipFactor));
            // Restrain lower-belly additive build-up so desktop & portrait mobile keep crisp dark-to-bright layering
            float bellyControl = mix(0.68, 1.04, h);
            light = diamondBase * (0.22 + 0.54 * tw + hot * 1.55) * bellyControl + touchGlow * touch * 1.5;
            gl_PointSize *= 0.66 + 0.24 * tipFactor;
          } else if (theme > 2.5) {
            light = mix(vec3(0.008, 0.022, 0.014), vec3(0.068, 0.132, 0.048), seed.z) + hot * hot * vec3(1.45, 0.84, 0.26) + touchGlow * touch;
            gl_PointSize *= 0.58;
          }

          // Galactic ring color signature during intro (p4) & rich cosmic universe colors during scatter (p1/p9)
          float introRing = inRing * (1.0 - scatterAmt);
          if (introRing > 0.01) {
            vec3 ringCol = ringTint > 1.5
              ? vec3(1.24, 0.90, 0.48)
              : ringTint > 0.8
                ? mix(vec3(0.70, 0.74, 1.38), vec3(1.22, 1.18, 1.40), tw)
                : mix(vec3(0.32, 0.40, 0.88), vec3(0.78, 0.82, 1.16), seed.z);
            float ringBoost = ringTint > 0.8 ? 0.92 : 0.48;
            light = mix(light, ringCol * (0.48 + 0.78 * tw + hot * 1.25), introRing);
            energy = mix(energy, ringBoost * (0.50 + 0.50 * tw), introRing);
          }
          if (scatterAmt > 0.01) {
            // Crisp jewel pinpoints in deep midnight space — restrained additive gain keeps sky rich black (ZERO milky haze!)
            vec3 scWarm = mix(vec3(0.92, 0.60, 0.22), vec3(1.06, 0.92, 0.70), seed.z);
            vec3 scAurora = mix(vec3(0.08, 0.86, 0.74), vec3(0.42, 0.68, 1.18), seed.y);
            vec3 scDiamond = mix(vec3(0.36, 0.50, 1.10), vec3(1.04, 0.82, 0.48), step(0.68, seed.z));
            vec3 scCol = theme > 3.5
              ? mix(scDiamond, scAurora, step(0.74, seed.x) * 0.58)
              : theme > 2.5
                ? mix(scWarm, scAurora, step(0.64, seed.x) * 0.74)
                : mix(scWarm, mix(scAurora, vec3(0.96, 0.52, 0.74), 0.5), step(0.64, seed.x) * 0.58);
            // Thin out non-hot dust particles gently so only crisp jewel stars shine on narrow mobile/iPad screens
            float crispKeep = step(0.42, fract(seed.x * 23.1 + seed.y * 11.7)) + hot * 1.5;
            float scGain = (0.14 + 0.34 * tw + hot * 1.35) * min(1.0, crispKeep);
            light = mix(light, scCol * scGain, scatterAmt);
            energy = mix(energy, (0.16 + 0.28 * tw + hot * 0.75) * min(1.0, crispKeep), scatterAmt);
            gl_PointSize = mix(gl_PointSize, clamp(gl_PointSize * (0.76 + 0.55 * hot), 1.05, 7.2), scatterAmt);
          }

          energy *= mix(0.33, 1.0, smoothstep(0.3, 2.0, -mv.z));
        }
      `,
      fragmentShader: `
        varying vec3 light;
        varying float energy;
        void main() {
          vec2 q = abs(gl_PointCoord - 0.5) * 2.0;
          float d = dot(q, q);
          float a = exp(-d * 6.8) + 0.12 * exp(-d * 2.4) + 0.28 * exp(-min(q.x, q.y) * 36.0 - d * 4.4);
          gl_FragColor = vec4(
            light * (0.46 + 0.52 * min(1.0, energy)),
            (1.0 - smoothstep(0.30, 0.86, d)) * (0.14 + 0.82 * min(1.0, energy * 2.0)) * min(1.0, a * 2.0)
          );
        }
      `,
    }),
  );
  points.frustumCulled = false;
  points.renderOrder = 3;
  s.treeGroup.add(points);

  const stars = starlight(s, xyz, rnd);
  return (time, p) => {
    const sc = s.scatter || 0;
    uniforms.wand.value = s.wand;
    // Stay visible in scatter mode so "散作星尘" displays a living cosmic ring instead of a blank void!
    points.visible = p > 0.012 || sc > 0.01;
    points.material.blending = s.theme === 4 || sc > 0.35 ? T.AdditiveBlending : T.NormalBlending;
    mist.visible = p > 0.55 && s.theme !== 4;
    uniforms.heart.value = s.heart || 0;
    uniforms.wind.value = s.wind;
    uniforms.orbit.value = s.orbit || 0;
    uniforms.p.value = p;
    uniforms.scatter.value = sc;
    uniforms.time.value = s.reducedMotion ? 0 : time;
    uniforms.theme.value = s.theme || 0;
    uniforms.tint.value.copy(s._paletteTint);
    uniforms.scale.value = (s.height * s.dpr * 0.5) / Math.tan(T.MathUtils.degToRad(s.camera.fov) * 0.5);
    stars(uniforms.time.value, p, uniforms.scale.value);
  };
}
