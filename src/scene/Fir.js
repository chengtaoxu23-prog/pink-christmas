import * as T from 'three';

// Sculpted, multi-tiered alpine fir boughs with rich emerald depth, warm nested fairy-light pools,
// and crisp winter frost along outer needle tips (matches p11 / p12 monumentality).
export function fir(s) {
  let seed = 975;
  const rnd = () => (((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0)) / 4294967296);

  const atlas = document.createElement('canvas');
  atlas.width = 512;
  atlas.height = 768;
  const c = atlas.getContext('2d');
  c.lineCap = 'round';
  function pen(x, y, X, Y, w, v) {
    c.strokeStyle = 'rgb(' + v + ',' + v + ',' + v + ')';
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(X, Y);
    c.stroke();
  }
  function twig(x, y, a, L, level) {
    const dx = Math.sin(a), dy = -Math.cos(a);
    pen(x, y, x + L * dx, y + L * dy, level ? 5.2 : 2.8, 78);
    const n = level ? 15 : Math.ceil(L / 4.8);
    for (let j = 0; j < n; j++) {
      for (const side of [-1, 1]) {
        const u = (j + rnd()) / n;
        const ax = x + L * dx * u;
        const ay = y + L * dy * u;
        const b = a + side * (0.50 + 0.58 * rnd() - 0.25 * u);
        if (level) twig(ax, ay, b, L * (0.23 + 0.14 * rnd()) * (1 - 0.74 * u), level - 1);
        else {
          const d = (17 + 38 * rnd()) * (1 - 0.17 * u);
          pen(ax, ay, ax + Math.sin(b) * d, ay - Math.cos(b) * d, 1.9 + 3.1 * rnd(), 62 + Math.floor(144 * rnd() + 44 * u));
        }
      }
    }
  }
  twig(256, 768, 0, 704, 1);
  const tex = new T.CanvasTexture(atlas);
  tex.anisotropy = 4;

  const verts = [];
  const colors = [];
  const uv = [];
  const indices = [];
  const push = (x, y, z, f, b, v) => {
    verts.push(x, y, z);
    colors.push(f);
    uv.push(b, v);
  };

  for (let layer = 0; layer < 20; layer++) {
    const h = layer / 20;
    const count = Math.floor(24 - 14 * h);
    const base = 2.34 * Math.pow(1 - h, 0.90);
    for (let j = 0; j < count; j++) {
      const a = (6.28318 * (j + 0.34 * rnd())) / count + layer * 2.38;
      const reach = base * (0.93 + 0.14 * rnd());
      const tipY = 0.56 + 4.74 * h + (0.18 * rnd() - 0.09);
      for (let k = -3; k <= 3; k++) {
        const off = k / 3;
        const angle = a + off * (0.15 + 0.12 * h);
        const r = reach * (1 - 0.14 * Math.abs(off));
        const len = 0.28 + 0.74 * (1 - h) + 0.22 * rnd();
        const brighten = 0.40 + 0.60 * rnd();
        const start = verts.length / 3;
        for (let n = 0; n < 5; n++) {
          const f = n / 4;
          const rr = r - len * (1 - f) * 0.78;
          const yy = tipY + 0.52 * len * Math.pow(1 - f, 2) + 0.16 * len * Math.pow(f, 4) + Math.abs(off) * 0.13;
          const width = len * (0.28 + 0.13 * rnd());
          for (const side of [-1, 1]) {
            const w = side * width;
            push(
              rr * Math.sin(angle) + w * Math.cos(angle),
              yy + w * off * 0.32,
              rr * Math.cos(angle) - w * Math.sin(angle),
              (0.11 + 0.89 * f) * brighten,
              (side + 1) / 2,
              f,
            );
          }
          if (n) {
            const m = start + n * 2;
            indices.push(m - 2, m - 1, m, m - 1, m + 1, m);
          }
        }
      }
    }
  }

  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(verts, 3));
  g.setAttribute('lum', new T.Float32BufferAttribute(colors, 1));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(indices);

  const u = { leaf: { value: tex }, phase: { value: 0 }, mode: { value: 0 } };
  const boughs = new T.Mesh(
    g,
    new T.ShaderMaterial({
      uniforms: u,
      side: T.DoubleSide,
      vertexShader: `
        attribute float lum;
        varying vec2 st;
        varying float shade;
        varying vec3 xyz;
        uniform float phase;
        void main() {
          st = uv;
          shade = lum;
          xyz = position;
          vec3 x = position;
          x.xz *= smoothstep(0.24 + 0.32 * position.y / 5.5, 0.56 + 0.25 * position.y / 5.5, phase);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(x, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D leaf;
        uniform float mode;
        varying vec2 st;
        varying float shade;
        varying vec3 xyz;
        void main() {
          vec4 t = texture2D(leaf, st);
          if (t.a < 0.25) discard;
          float a = atan(xyz.z, xyz.x);
          float h = clamp((xyz.y - 0.5) / 4.9, 0.0, 1.0);
          // Warm internal fairy-light illumination pooling among deep spruce needles
          float pool = pow(0.5 + 0.5 * sin(13.0 * a + xyz.y * 6.5 + sin(5.0 * a + xyz.y * 11.0)), 5.0);
          float b = t.r * shade;
          // Deep lush Nordmann fir green for Classic Green; muted velvet rose / burnished bronze for Rose & Gold
          vec3 base = mode > 2.5
            ? mix(vec3(0.022, 0.135, 0.068), vec3(0.056, 0.238, 0.108), 0.35 + 0.65 * st.y)
            : mode < 0.5
              ? vec3(0.30, 0.065, 0.105)
              : vec3(0.16, 0.098, 0.036);
          // Subtle inner self-occlusion + bright sunlit-warm needle tips
          float ao = 0.18 + 0.82 * smoothstep(0.08, 0.85, st.y);
          vec3 c = base * (0.06 + b * b * 2.55) * ao;
          // Warm golden fairy-light glow nestled inside the branches
          c += vec3(0.58, 0.30, 0.068) * pool * b * (mode > 2.5 ? 1.28 : 0.88);
          // Delicate winter snow dusting on upper outer tips
          float frost = smoothstep(0.46, 0.88, b) * smoothstep(0.68, 0.99, st.y);
          c += mix(vec3(0.44, 0.42, 0.38), vec3(0.56, 0.60, 0.66), step(2.5, mode)) * frost * (0.78 + 0.35 * h);
          gl_FragColor = vec4(c, 1.0);
        }
      `,
    }),
  );
  s.treeGroup.add(boughs);
  return (p) => {
    boughs.visible = (s.theme === 3 || s.theme === 0 || s.theme === 1) && p > 0.32;
    u.phase.value = p;
    u.mode.value = s.theme;
  };
}
