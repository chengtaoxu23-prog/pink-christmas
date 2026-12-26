import { skyline } from './Cities.js';
import * as T from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';

// Smooth turbulence noise tile for deep galaxy sky, glacial ice reflection, and 3-layer winter snowfall.
const noise = /* glsl */ `
  uniform sampler2D field;
  float n(vec2 p) {
    vec2 f = fract(p);
    return texture2D(field, (floor(p) + f * f * (3.0 - 2.0 * f) + 0.5) / 256.0).r;
  }
  float clouds(vec2 p) {
    float total = 0.0, weight = 0.46;
    for (int i = 0; i < 7; i++) {
      total += weight * n(p);
      p = mat2(1.6, 1.26, -1.26, 1.6) * p + 17.0;
      weight *= 0.54;
    }
    return total;
  }
`;

const heavens = /* glsl */ `
  ${noise}
  uniform float time, city;
  uniform vec2 shift;
  varying vec2 st;
  uniform float theme;
  varying vec2 screen;

  float stars(vec2 uv, float density, float threshold, float size) {
    vec2 g = mat2(0.8, 0.6, -0.6, 0.8) * uv * density;
    g += 0.08 * sin(g.yx * 0.68);
    vec4 r = texture2D(field, (floor(g) + 0.5) / 256.0);
    vec2 p = abs(fract(g) - 0.12 - 0.76 * r.xy);
    float d = dot(p, p) / (size * size);
    float sparkle = exp(-d) + 0.065 * exp(-d * 0.06);
    if (density < 45.0) sparkle += 0.28 * exp(-min(p.x, p.y) * 130.0 - length(p) * 9.0);
    return sparkle * smoothstep(threshold, 1.0, r.z) * (0.78 + 0.22 * sin(time * 1.6 + 43.0 * r.w));
  }

  void main() {
    vec2 v = screen + shift;
    vec2 q = vec2(v.x, v.y + 0.14 * v.x + 0.068 * sin(v.x * 7.0) - 0.025);
    float fog = clouds(q * 4.8 + 7.0);
    float gas = clouds(q * 11.0 + fog * 2.0 + 3.0);
    float dust = clouds(q * 43.0 + gas * 3.0);
    float h = q.y + 0.18 * (fog - 0.52) + 0.025 * (gas - 0.5);
    float band = exp(-abs(h) * 7.4);
    float core = exp(-abs(h + 0.015) * 24.0);
    float detail = max(0.02, gas + 0.56 * (fog - 0.5) + 0.5 * (dust - 0.5) - 0.22);

    vec3 c = vec3(0.008, 0.012, 0.044) + vec3(0.026, 0.036, 0.092) * fog;
    c += vec3(0.085, 0.048, 0.155) * pow(fog, 2.0) * 1.75;
    vec3 nebula = mix(vec3(0.082, 0.22, 0.66), vec3(0.56, 0.14, 0.42), smoothstep(0.28, 0.72, fog + 0.18 * sin(q.x * 8.0)));
    c += nebula * band * (detail * 1.75 + 0.11);
    c += vec3(0.95, 0.62, 0.74) * core * detail * detail * 2.8;
    c *= 1.0 - 0.62 * exp(-abs(h - 0.007) * 84.0) * smoothstep(0.34, 0.63, dust);

    // Subtle polar curtain glow
    float x = v.x + 0.22 * v.y + 0.024 * sin(time * 0.19 + v.x * 13.0);
    float a = v.y + 0.17 + 0.047 * sin(x * 9.0 + time * 0.14) + 0.026 * sin(x * 22.0 + 0.5);
    float curtain = exp(-abs(a) * mix(45.0, 10.0, step(0.0, a)));
    c += mix(vec3(0.03, 0.30, 0.42), vec3(0.26, 0.09, 0.31), fog) * curtain * (0.20 + n(vec2(x * 115.0, time * 0.08)) * 0.42 + n(vec2(x * 28.0, 8.0)) * 0.42);
    c += vec3(0.20, 0.10, 0.18) * exp(-abs(screen.y + 0.23) * 8.0);

    float s =
      stars(v, 357.0, 0.66, 0.18) * (0.16 + band * 1.6) * detail +
      stars(v, 133.0, 0.80, 0.105) * (0.62 + band * 1.1) +
      stars(v, 39.0, 0.82, 0.048) * 2.9;

    c *= 0.22;
    c += vec3(0.55, 0.40, 0.76) * pow(detail, 2.0) * band * 0.58;
    c += vec3(0.52, 0.66, 0.98) * stars(v + shift * 0.2, 620.0, 0.58, 0.25) * band * detail * 2.2;
    c += vec3(0.022, 0.036, 0.11) * exp(-abs(h - 0.075) * 14.0);
    c += mix(vec3(0.64, 0.79, 1.0), vec3(1.0, 0.82, 0.66), dust) * s * 0.58;
    c += vec3(0.032, 0.010, 0.058) * (0.5 + 0.5 * sin(v.x * 9.0 + time * 0.24 + fog * 4.0));

    if (theme > 0.5 && theme < 1.5) c = mix(c * vec3(0.48, 0.74, 0.82), vec3(0.43, 0.25, 0.09), 0.27 * band * gas);
    if (theme > 3.5) c *= vec3(0.44, 0.42, 0.58);
    else if (theme > 2.5) c *= vec3(0.24, 0.18, 0.09);
    else if (theme > 1.5) c = c.bgr * vec3(0.22, 0.67, 1.48);

    float mist = clouds(vec2(v.x * 4.0 + time * 0.014, v.y * 12.0) + gas);
    float bank = exp(-abs(st.y - 0.264 + 0.132 * (mist - 0.5)) * 15.0);
    float coast = city * smoothstep(0.08, 0.23, abs(st.x - 0.5)) * (1.0 - smoothstep(0.04, 0.25, abs(st.y - 0.35)));
    c *= 1.0 - 0.54 * coast;
    c += vec3(0.14, 0.12, 0.24) * bank * mist * (1.0 - 0.82 * coast);
    // Subtle luminous starry horizon glow (matches p5 / p13 depth without harsh line)
    c += vec3(0.13, 0.11, 0.22) * exp(-abs(st.y - 0.258) * 44.0) * (0.35 + mist) * (1.0 - 0.85 * coast);

    // Sweeping Milky Way silver-violet star arc (p2 / p13)
    vec3 arc = vec3(0.56, 0.68, 1.35) * pow(max(0.0, detail), 2.3) * exp(-abs(h) * 38.0) * (0.82 + stars(v, 327.0, 0.50, 0.23) * 4.2);
    vec3 bg = c * vec3(0.085, 0.095, 0.165) + vec3(0.105, 0.098, 0.115) * s;

    if (theme > 2.5 && theme < 3.5) {
      // Classic Green: warm atmospheric snowy plaza night glow near horizon & deep crisp midnight sky above
      bg += vec3(0.26, 0.125, 0.038) * pow(mist, 1.8) * exp(-abs(st.y - 0.35) * 6.5) * (1.0 - 0.35 * coast);
      bg += vec3(0.08, 0.045, 0.018) * exp(-abs(st.y - 0.24) * 14.0);
    } else {
      bg += arc * (theme > 3.5 ? 1.18 : 0.92) + vec3(0.12, 0.072, 0.16) * core * gas;
    }
    gl_FragColor = vec4(bg, 1.0);
  }
`;

const ice = /* glsl */ `
  ${noise}
  varying vec4 projected;
  varying vec2 p;
  uniform sampler2D tDiffuse;
  void main() {
    vec2 uv = projected.xy / projected.w;
    float drift = clouds(p * vec2(0.96, 1.7));
    float powder = n(p * 48.0);
    float crystals = n(p * 250.0);
    float frost = smoothstep(0.32, 0.75, drift + 0.12 * (powder - 0.5) + 0.07 * (crystals - 0.5));
    float r = length(p);
    float streak = n(p * vec2(8.0, 100.0)) - 0.5;
    uv += vec2(0.008 * streak, 0.018 * streak + 0.016 * (drift - 0.5));
    vec3 reflection = texture2D(tDiffuse, uv).rgb * 0.5;
    reflection += texture2D(tDiffuse, uv + vec2(0.003, 0.005)).rgb * 0.25;
    reflection += texture2D(tDiffuse, uv - vec2(0.003, 0.005)).rgb * 0.25;
    vec3 snow = mix(vec3(0.048, 0.058, 0.128), vec3(0.32, 0.31, 0.48), frost);
    snow += vec3(0.22, 0.06, 0.09) * exp(-0.21 * r * r);
    snow *= 0.74 + 0.22 * powder + 0.15 * crystals;
    snow += vec3(0.95, 0.80, 0.68) * smoothstep(0.88, 0.995, crystals) * smoothstep(0.57, 0.82, powder);
    vec3 c = snow * (0.45 + 0.5 * smoothstep(1.1, 3.0, r)) + min(reflection, vec3(2.0)) * (0.58 - 0.42 * frost) * mix(1.0, 0.34, smoothstep(2.9, 5.0, r));
    c = mix(c, vec3(0.11, 0.072, 0.178), smoothstep(6.5, 13.0, r));
    c += vec3(0.14, 0.10, 0.21) * smoothstep(2.0, 6.0, r) * smoothstep(0.32, 0.85, drift);
    float ember = exp(-abs(r - 2.48) * 3.6) * (0.14 + pow(crystals, 5.0));
    vec3 farIce = mix(vec3(0.006, 0.011, 0.032), vec3(0.022, 0.020, 0.062), drift) + min(reflection, vec3(1.6)) * 0.40;
    gl_FragColor = vec4(mix(c * 0.028, farIce * 0.24, smoothstep(5.0, 11.0, r)) + vec3(0.46, 0.30, 0.20) * ember, 1.0 - smoothstep(16.0, 23.0, r));
  }
`;

// Four snow presets: 0=无雪, 1=轻雪, 2=盛雪, 3=暴雪
// Carefully tuned 3-layer cinematography: fine distant snow + crisp mid flakes + sparse dreamy foreground lens bokeh.
const SNOW_PRESETS = [
  { density: 0,    speed: 0.70, size: 0.78, alpha: 0,    wind: 0,    near: 0      },
  { density: 0.36, speed: 0.72, size: 0.78, alpha: 0.78, wind: 0.12, near: 0.0010 },
  { density: 0.96, speed: 1.00, size: 0.96, alpha: 0.95, wind: 0.28, near: 0.0018 },
  { density: 1.85, speed: 1.65, size: 1.16, alpha: 1.08, wind: 1.25, near: 0.0046 },
];

function resolveSnowLevel(value) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 && n <= 3 ? n : 2;
}

function snowfall(uniforms) {
  const geometry = new T.BufferGeometry();
  const count = 7800;
  const samples = new Float32Array(3 * count);
  let s = 20261225;
  const rnd = () => (((s = (Math.imul(s, 1664525) + 1013904223) >>> 0)) / 4294967296);
  for (let i = 0; i < samples.length; i++) samples[i] = rnd();
  geometry.setAttribute('position', new T.BufferAttribute(samples, 3));

  const snow = new T.Points(
    geometry,
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: /* glsl */ `
        uniform vec3 wand;
        uniform float snowTime, snowSize, snowAlpha, snowWindShift, snowNear, storm, scale, density, pixelRatio, theme;
        uniform vec2 shift;
        varying float phase, alpha, blur, layer;
        void main() {
          float seed = fract(position.x * 531.7);
          float speed = fract(position.z * 341.7);
          float isGreen = step(2.5, theme) * step(theme, 3.5);
          phase = seed * 6.28318 + snowTime * (speed - 0.46) * 2.1;

          // World-space far & mid snow layers (Layer 0 = far fine snow, Layer 1 = mid soft flakes)
          vec3 world = (position - 0.5) * vec3(32.0, 12.5, 32.0);
          world.y = mod(world.y - snowTime * (0.28 + speed * 0.56), 12.5) - 0.3;
          world.x = mod(world.x + 16.0 + snowWindShift * (1.35 + 0.85 * speed), 32.0) - 16.0;
          world.x += 1.05 * sin(snowTime * 0.48 + 0.22 * world.z) + 0.34 * cos(phase) + 0.26 * sin(world.y * 2.0 + seed * 5.0);
          world.z += 0.36 * cos(snowTime * 0.68 + world.x);
          vec4 mv = viewMatrix * vec4(world, 1.0);
          float z = -mv.z;

          float isMid = step(0.68, seed);
          layer = isMid;
          blur = 1.0 - smoothstep(1.2, 4.4, z);
          float effDensity = density * (1.0 + 0.22 * isGreen) + 0.45 * storm;

          // Keep world-space flakes delicate & realistic (never huge grey bubbles!)
          alpha = (0.34 + 0.50 * speed) * smoothstep(1.6, 4.0, z) * (1.0 - 0.72 * blur) * smoothstep(-0.15, 0.35, world.y);
          alpha *= 1.0 - smoothstep(20.0, 32.0, z);
          alpha *= 1.0 - smoothstep(effDensity, effDensity + 0.06, fract(speed * 98.0));
          alpha *= snowAlpha;

          float diameter = mix(0.011 + 0.017 * speed, 0.028 + 0.028 * speed, isMid) * snowSize * (1.0 + 0.10 * isGreen);
          gl_PointSize = clamp(scale * (diameter + blur * 0.045 * snowSize) / max(0.5, z), 1.2, 16.5 * pixelRatio);

          // Layer 2: Sparse, ultra-soft foreground lens-defocused bokeh snowflakes (matches p12!)
          // Only ~12-35 subtle out-of-focus flakes across the whole screen — frames the tree without obscuring it.
          float nearQuota = snowNear * (1.0 + 0.55 * isGreen + 0.75 * storm);
          if (position.z < nearQuota) {
            layer = 2.0;
            float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
            float depth = 1.85 + 3.8 * pow(speed, 1.15);
            vec2 drift = vec2(
              0.10 * sin(snowTime * 0.58 + position.y * 5.2) + 0.035 * cos(phase) + snowWindShift * (0.32 + 0.16 * speed),
              -snowTime * (0.14 + 0.14 * speed)
            );
            drift.x += 0.11 * sin(0.30 * snowTime + seed * 4.5);
            vec2 scr = mod((position.xy - 0.5) * 2.4 + drift + shift * 16.0 / depth + 1.2, 2.4) - 1.2;
            mv = vec4(scr * depth / vec2(projectionMatrix[0][0], projectionMatrix[1][1]), -depth, 1.0);
            blur = 0.72 + 0.28 * (1.0 - smoothstep(1.85, 4.2, depth));
            float countMask = density <= 0.001 ? 0.0 : clamp(effDensity * min(1.35, aspect + 0.2), 0.16, 0.96);
            // Very gentle translucent opacity so foreground bokeh whispers softly past the lens
            alpha = (0.16 + 0.18 * seed) * (1.0 - 0.35 * blur) * (1.0 - smoothstep(countMask, countMask + 0.05, fract(speed * 98.0)));
            // Keep the center tree silhouette clean; let bokeh drift mostly around perimeter & upper sky
            alpha *= (0.32 + 0.68 * smoothstep(0.24, 0.72, abs(scr.x))) * snowAlpha;
            float bokehDiameter = mix(0.055, 0.135, 1.0 - smoothstep(1.85, 4.6, depth)) * snowSize * (1.0 + 0.18 * isGreen);
            gl_PointSize = clamp(scale * bokehDiameter / depth, 5.0 * pixelRatio, 30.0 * pixelRatio);
          }

          gl_Position = projectionMatrix * mv;
          vec2 diff = gl_Position.xy / gl_Position.w - wand.xy;
          gl_Position.xy += diff * gl_Position.w * 1.85 * exp(-dot(diff, diff) * 30.0) * wand.z;
        }
      `,
      fragmentShader: /* glsl */ `
        varying float phase, alpha, blur, layer;
        uniform float gold, theme;
        void main() {
          vec2 p = gl_PointCoord * 2.0 - 1.0;
          float c = cos(phase), sn = sin(phase);
          vec2 q = mat2(c, sn, -sn, c) * p;
          float r = length(p);
          if (r > 1.0) discard;

          float isGreen = step(2.5, theme) * step(theme, 3.5);
          // Crisp airy distant & mid flakes
          float softDisc = exp(-5.4 * r * r);
          float organicFlake = exp(-4.4 * dot(q * vec2(1.0, 1.15 + 0.22 * sin(phase)), q * vec2(1.0, 1.15 + 0.22 * sin(phase))))
                             * (0.86 + 0.14 * cos(atan(q.y, q.x) * 6.0));
          // Ultra-soft Gaussian bokeh puff (zero hard grey bubble outline!)
          float bokeh = exp(-3.4 * r * r) * (1.0 - smoothstep(0.52, 1.0, r));

          float shape = layer > 1.5
            ? bokeh
            : mix(softDisc, mix(organicFlake, bokeh, blur * 0.55), layer);

          // Subtle atmospheric tint: crisp ice-white for Star Diamond, warm backlit snow for Classic Green
          vec3 iceWhite = vec3(0.95, 1.02, 1.18);
          vec3 warmSnow = vec3(1.04, 0.96, 0.86);
          vec3 goldSnow = vec3(1.55, 0.95, 0.38);
          vec3 color = mix(mix(iceWhite, warmSnow, isGreen * 0.65), goldSnow, gold);
          gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0) * shape);
        }
      `,
    }),
  );
  snow.frustumCulled = false;
  snow.renderOrder = 8;
  return snow;
}

export function buildWinter(s) {
  const bytes = new Uint8Array(256 * 256 * 4);
  let seed = 1214;
  for (let i = 0; i < bytes.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    bytes[i] = seed >>> 24;
  }
  const field = new T.DataTexture(bytes, 256, 256);
  field.wrapS = field.wrapT = T.RepeatWrapping;
  field.minFilter = field.magFilter = T.LinearFilter;
  field.needsUpdate = true;

  const horizon = skyline(s);
  const initialPreset = SNOW_PRESETS[resolveSnowLevel(s.snowLevel)];
  const u = {
    wand: { value: new T.Vector3() },
    city: { value: 0 },
    pixelRatio: { value: 1 },
    theme: { value: 0 },
    field: { value: field },
    shift: { value: new T.Vector2() },
    time: { value: 0 },
    scale: { value: 1 },
    gold: { value: 0 },
    storm: { value: 0 },
    density: { value: 0.45 * initialPreset.density },
    snowTime: { value: 0 },
    snowSize: { value: initialPreset.size },
    snowAlpha: { value: initialPreset.alpha },
    snowWindShift: { value: 0 },
    snowNear: { value: initialPreset.near },
  };

  const sky = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms: u,
      depthWrite: false,
      depthTest: false,
      vertexShader: `
        varying vec2 screen;
        varying vec2 st;
        void main() {
          st = uv;
          screen = position.xy / vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
          gl_Position = vec4(position.xy, 0.999, 1.0);
        }
      `,
      fragmentShader: heavens,
    }),
  );
  sky.frustumCulled = false;
  sky.renderOrder = -1000;

  const lake = new Reflector(new T.PlaneGeometry(120, 120), {
    textureWidth: 512,
    textureHeight: 384,
    multisample: 0,
    shader: {
      uniforms: { ...Reflector.ReflectorShader.uniforms, field: { value: null } },
      vertexShader: `
        uniform mat4 textureMatrix;
        varying vec4 projected;
        varying vec2 p;
        void main() {
          p = position.xy;
          projected = textureMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: ice,
    },
  });
  lake.material.uniforms.field.value = field;
  lake.material.transparent = true;
  lake.material.depthWrite = false;
  lake.renderOrder = -10;
  lake.rotation.x = -Math.PI / 2;
  const reflect = lake.onBeforeRender;
  let last = -1;
  lake.onBeforeRender = function (...args) {
    const now = performance.now();
    if (last >= 0 && now - last < (s.qualityName === 'low' ? 110 : 54)) return;
    last = now;
    reflect.apply(this, args);
  };

  const clouds = new T.Mesh(
    sky.geometry,
    new T.ShaderMaterial({
      transparent: true,
      uniforms: u,
      depthWrite: false,
      vertexShader: sky.material.vertexShader,
      fragmentShader: `
        ${noise}
        varying vec2 st;
        uniform float time, city;
        void main() {
          float height = 0.264 - st.y;
          if (height < -0.052 || height > 0.23) discard;
          float fog = clouds(st * vec2(6.0, 24.0) + vec2(time * 0.036, 0.0));
          float edge = height + 0.052 * (fog - 0.51);
          float mist = exp(-abs(edge) * 45.0) * (0.16 + 0.50 * fog);
          gl_FragColor = vec4(vec3(0.025, 0.032, 0.072), mist * (1.0 - 0.84 * city));
        }
      `,
    }),
  );
  clouds.frustumCulled = false;
  clouds.renderOrder = -9;

  const snow = snowfall(u);
  s.scene.add(sky, lake, clouds, snow);

  let previous = 0;
  let curDensity = initialPreset.density;
  let curSpeed = initialPreset.speed;
  let curSize = initialPreset.size;
  let curAlpha = initialPreset.alpha;
  let curWind = initialPreset.wind;
  let curNear = initialPreset.near;
  let initialized = false;
  snow.visible = initialPreset.density > 0.001;

  return (time, p) => {
    const dt = time - previous;
    const motionScale = (s.reducedMotion ? 0.09 : 1) * (1 + 2.4 * s._storm);
    u.time.value += dt * motionScale;
    previous = time;
    const level = resolveSnowLevel(s.snowLevel);
    const target = SNOW_PRESETS[level];
    const blend = !initialized || s.reducedMotion ? 1 : 1 - Math.exp(-Math.max(0, dt) * 6.5);
    initialized = true;
    curDensity += (target.density - curDensity) * blend;
    curSpeed += (target.speed - curSpeed) * blend;
    curSize += (target.size - curSize) * blend;
    curAlpha += (target.alpha - curAlpha) * blend;
    curWind += (target.wind - curWind) * blend;
    curNear += (target.near - curNear) * blend;
    if (level === 0 && curDensity < 0.005) {
      curDensity = 0;
      curAlpha = 0;
      curNear = 0;
    }
    const snowDt = dt * motionScale * curSpeed;
    u.snowTime.value += snowDt;
    u.snowWindShift.value += snowDt * curWind;
    u.snowSize.value = curSize;
    u.snowAlpha.value = curAlpha;
    u.snowNear.value = curNear;
    u.wand.value = s.wand;
    horizon.update(s.city || 0, time);
    u.theme.value = s.theme || 0;
    u.city.value += ((s.city ? 1 : 0) - u.city.value) * 0.1;
    u.pixelRatio.value = s.dpr;
    u.storm.value = s._storm;
    u.gold.value += ((s._goldSnow || s.theme === 1 ? 1 : 0) - u.gold.value) * 0.08;
    const baseDensity = 0.56 * s.quality.snow + 0.16 * (1 - p);
    u.density.value = baseDensity * curDensity;
    snow.visible = u.density.value > 0.001 && u.snowAlpha.value > 0.001;
    u.scale.value = (s.height * s.dpr * 0.5) / Math.tan(T.MathUtils.degToRad(s.camera.fov) * 0.5);
    const { x, y } = s.camera.position;
    u.shift.value.set(-x * 0.009, (y - 4.0) * -0.008);
  };
}
