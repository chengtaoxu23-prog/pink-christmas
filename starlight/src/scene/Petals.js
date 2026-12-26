import {starlight} from './Starlight.js';
import * as T from 'three';

// Continuous density field with multi-ring concentric galaxy intro (p4),
// crystalline layered boughs, prismatic highlights, and responsive swirl interaction.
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
      // Alternate whorls of boughs, aligning with the 10-tier scalloped ice skirts & fir boughs.
      const tier = Math.floor(h * 10);
      const limbs = 24 - tier;
      const limb = Math.floor(rnd() * limbs);
      a = (limb * 6.28318) / limbs + tier * 2.4;
      const tip = (tier + 0.34 + 0.20 * Math.sin(a * 7 + tier)) / 10;
      const reach = Math.pow(rnd(), 0.42);
      const side = rnd() - 0.5;
      const length = Math.pow(Math.max(0.001, 1 - tip), 0.87);
      r = (2.42 + 0.28 * Math.sin(a * 5 + tier)) * length * reach + 0.03;
      h = tip + (0.105 * (1 - reach) - 0.036 * Math.sin(reach * 3.14159) + 0.012 * jitter) * (0.6 + 0.4 * length);
      a += side * (0.44 - 0.30 * reach) + 0.032 * jitter + 0.062 * Math.sin(4 * reach + tier);
      h += Math.abs(side) * 0.044 * (1 - reach) + 0.009 * Math.sin(a * 13.0);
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
        uniform float time, p, scale, theme, heart, orbit, wind;
        uniform vec3 tint, wand;
        varying vec3 light;
        varying float energy;
        void main() {
          vec3 pos = position;
          float h = clamp(pos.y / 5.5, 0.0, 1.0);
          float delay = 0.19 * seed.z + 0.41 * h;
          float flight = 1.0 - smoothstep(0.09 + delay * 0.84, 0.38 + delay * 0.78, p);
          float angle = atan(pos.z, pos.x) - orbit * seed.w + flight * (7.2 + seed.y * 4.4 + time * 0.36);
          float radius = length(pos.xz) + flight * (1.2 + seed.x * 7.5);
          float wave = time * 1.7 - (h - 0.13) * 25.7;
          float lift = wind * seed.w * (0.34 + 0.66 * sin(h * 3.14159));
          radius += lift * (0.36 + 0.16 * sin(wave));
          pos.y += lift * 0.16 * sin(wave + 0.7);
          pos.xz = radius * vec2(cos(angle), sin(angle));
          pos.y = mix(pos.y, 2.8 + (fract(seed.y * 63.0) - 0.5) * 8.5 + sin(time + seed.z * 40.0), flight);

          // Crisp multi-concentric elliptical galaxy rings during intro (matches p4, replaces chunky donut!)
          float gather = flight * (1.0 - smoothstep(0.20, 0.64, p));
          float ringPick = fract(seed.x * 11.3 + seed.y * 5.7);
          float ringR;
          float ringY;
          float ringTint = 0.0;
          if (ringPick < 0.46) {
            // Primary razor-crisp luminous orbital ring
            float spread = (seed.z - 0.5) * 0.16;
            ringR = 2.48 + spread + 0.05 * sin(angle * 3.0 + time * 0.4);
            ringY = 0.24 + (seed.y - 0.5) * 0.09 + 0.04 * sin(angle * 2.0);
            ringTint = 1.0;
          } else if (ringPick < 0.64) {
            // Inner golden-white rim right inside the primary ring
            ringR = 2.24 + (seed.z - 0.5) * 0.08;
            ringY = 0.22 + (seed.y - 0.5) * 0.06;
            ringTint = 2.0;
          } else if (ringPick < 0.84) {
            // Second crisp concentric outer orbital ring
            ringR = 3.55 + (seed.z - 0.5) * 0.22 + 0.08 * cos(angle * 2.0 - time * 0.3);
            ringY = 0.20 + (seed.y - 0.5) * 0.12;
            ringTint = 0.6;
          } else {
            // Wide outer galactic spiral arms & drifting star dust
            ringR = 4.65 + pow(seed.x, 1.3) * 3.8;
            ringY = 0.18 + (seed.z - 0.5) * 0.42 + 0.14 * sin(angle * 3.0 + ringR);
            ringTint = 0.35;
          }
          // Smooth orbital swirl speed: inner rings orbit faster (Keplerian feel)
          float orbA = angle + gather * (time * (0.52 / max(0.8, sqrt(ringR))) + seed.w * 2.0);
          pos.y = mix(pos.y, ringY + p * 0.95, gather * 0.96);
          pos.xz = mix(pos.xz, vec2(cos(orbA), sin(orbA)) * ringR, gather * 0.97);

          pos += 0.011 * sin(time * 1.55 + pos.zxy * 6.0 + seed.xyz * 20.0) * (1.0 - gather * 0.7);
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
          // Responsive pointer/hand swirl displacement + luminous wake
          vec2 delta = gl_Position.xy / gl_Position.w - wand.xy;
          delta.x *= projectionMatrix[1][1] / projectionMatrix[0][0];
          float touch = exp(-dot(delta, delta) * 58.0) * wand.z;
          vec2 swirl = vec2(-delta.y, delta.x) * 0.45 + delta;
          gl_Position.xy += gl_Position.w * (swirl + 0.022 * vec2(sin(seed.x * 23.0), cos(seed.y * 17.0))) * touch * 1.08;

          float tw = 0.5 + 0.5 * sin(time * (1.0 + seed.z * 2.1) + seed.x * 100.0);
          float hot = pow(seed.y, 11.0);
          float size = (0.010 + 0.0125 * seed.x + 0.009 * hot) * (0.9 + 0.18 * tw);
          // Finer, sharper pinpoints when condensed into concentric galaxy rings
          size *= mix(1.0, ringTint > 0.8 ? 0.84 : 0.72, gather);
          gl_PointSize = clamp(size * scale / max(1.0, -mv.z), 1.25, 8.8);

          vec3 rose = mix(vec3(0.11, 0.028, 0.088), vec3(0.92, 0.58, 0.72), seed.z);
          vec3 gold = mix(vec3(0.56, 0.26, 0.06), vec3(1.0, 0.86, 0.54), seed.z);
          float layer = length(position.xz) / max(0.16, 2.2 * (1.0 - h) + 0.16);
          vec3 gala = mix(vec3(0.27, 0.34, 0.92), vec3(0.23, 0.85, 1.0), smoothstep(0.45, 0.96, layer));
          gala = mix(gala, vec3(1.0, 0.38, 0.54), smoothstep(0.77, 0.95, seed.z));
          if (theme > 1.5) gl_PointSize *= 0.72 + 0.58 * layer + 0.40 * hot;
          light = theme < 0.5 ? rose : theme < 1.5 ? gold : gala * gala;
          light = mix(light, vec3(1.0, 0.68, 0.44), hot * 0.56 + seed.w * 0.35) * tint;

          if (theme > 2.5) {
            light = mix(vec3(0.003, 0.052, 0.046), vec3(0.036, 0.48, 0.24), seed.z);
            light = mix(light, vec3(0.72, 0.94, 0.84), smoothstep(0.93, 1.0, seed.z));
            gl_PointSize *= 0.80;
          }
          if (theme > 2.5 && (seed.w > 0.5 || hot > 0.82)) {
            light = mix(vec3(0.92, 0.12, 0.09), vec3(1.0, 0.78, 0.36), seed.z);
          }
          light *= 0.34 + 0.68 * smoothstep(0.50, 1.0, layer) + hot * 2.5;
          light = mix(light, vec3(1.0, 0.66, 0.78), 0.15 * heart);
          energy = (0.12 + 0.46 * tw + hot * 1.75) * (0.55 + 0.55 * seed.w + 0.30 * h);
          energy *= mix(0.64 - 0.34 * h + 0.28 * seed.w, 0.88, flight) * (1.0 - 0.58 * heart);
          if (theme > 1.5) energy *= 0.40 + smoothstep(0.55, 1.0, layer);
          if (theme > 0.5 && theme < 1.5) energy *= 0.74;

          float sweep = exp(-abs(1.0 - h - (p - 0.848) * 9.0) * 11.0);
          vec3 touchGlow = theme > 3.5 ? vec3(0.78, 0.88, 1.35) : vec3(1.45, 0.86, 0.38);
          light += touchGlow * (touch * 1.75 + sweep * 0.95) * (0.25 + seed.z);
          energy += touch * 1.2 + sweep;

          if (theme > 3.5) {
            // Star Diamond canopy: dark icy indigo inner pockets -> brilliant silver-lavender & subtle prismatic tips
            float tipFactor = smoothstep(0.42, 0.98, layer);
            vec3 prism = 0.62 + 0.38 * cos(6.28318 * (fract(seed.x * 5.1 + seed.y * 2.3) + time * 0.04) + vec3(0.0, 2.094, 4.188));
            float hasPrism = step(0.80, fract(seed.z * 9.7 + seed.x * 4.3));
            vec3 diamondBase = mix(vec3(0.14, 0.16, 0.42), vec3(1.16, 1.10, 1.48), seed.z * (0.45 + 0.55 * tipFactor));
            diamondBase = mix(diamondBase, prism * 1.32, hasPrism * (0.42 + 0.38 * tipFactor));
            light = diamondBase * (0.26 + 0.62 * tw + hot * 1.65) + touchGlow * touch * 1.5;
            gl_PointSize *= 0.72 + 0.22 * tipFactor;
          } else if (theme > 2.5) {
            light = mix(vec3(0.008, 0.022, 0.014), vec3(0.068, 0.132, 0.048), seed.z) + hot * hot * vec3(1.55, 0.88, 0.28) + touchGlow * touch;
            gl_PointSize *= 0.60;
          }

          // Galactic ring color signature during intro (p4: bright violet-white main ring + delicate champagne inner edge)
          if (gather > 0.01) {
            vec3 ringCol = ringTint > 1.5
              ? vec3(1.22, 0.92, 0.54)
              : ringTint > 0.8
                ? mix(vec3(0.76, 0.78, 1.38), vec3(1.26, 1.22, 1.42), tw)
                : mix(vec3(0.36, 0.44, 0.92), vec3(0.84, 0.86, 1.18), seed.z);
            light = mix(light, ringCol * (0.55 + 0.85 * tw + hot * 1.3), gather);
            energy = mix(energy, (ringTint > 0.8 ? 0.96 : 0.54) * (0.55 + 0.45 * tw), gather);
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
          float a = exp(-d * 6.4) + 0.14 * exp(-d * 2.2) + 0.30 * exp(-min(q.x, q.y) * 34.0 - d * 4.2);
          gl_FragColor = vec4(
            light * (0.48 + 0.52 * min(1.0, energy)),
            (1.0 - smoothstep(0.32, 0.88, d)) * (0.14 + 0.82 * min(1.0, energy * 2.0)) * min(1.0, a * 2.0)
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
    uniforms.wand.value = s.wand;
    points.visible = p > 0.012;
    points.material.blending = s.theme === 4 ? T.AdditiveBlending : T.NormalBlending;
    mist.visible = p > 0.55 && s.theme !== 4;
    uniforms.heart.value = s.heart || 0;
    uniforms.wind.value = s.wind;
    uniforms.orbit.value = s.orbit || 0;
    uniforms.p.value = p;
    uniforms.time.value = s.reducedMotion ? 0 : time;
    uniforms.theme.value = s.theme || 0;
    uniforms.tint.value.copy(s._paletteTint);
    uniforms.scale.value = (s.height * s.dpr * 0.5) / Math.tan(T.MathUtils.degToRad(s.camera.fov) * 0.5);
    stars(uniforms.time.value, p, uniforms.scale.value);
  };
}
