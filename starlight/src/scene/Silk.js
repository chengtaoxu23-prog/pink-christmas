import * as T from 'three';

// Single-draw-call gossamer stardust ribbons sweeping smoothly from galaxy orbit into the tree.
// Replaces the 22 separate opaque-looking tape meshes with fine, tapered starlight filaments.
export function silk(s) {
  const STRANDS = 30;
  const SEGMENTS = 140;
  const vertsPerStrand = (SEGMENTS + 1) * 2;
  const positions = new Float32Array(STRANDS * vertsPerStrand * 3);
  const uvs = new Float32Array(STRANDS * vertsPerStrand * 2);
  const meta = new Float32Array(STRANDS * vertsPerStrand * 3); // x = strandId, y = seedA, z = seedB
  const indices = [];

  let seed = 4207;
  const rnd = () => (((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0)) / 4294967296);

  let vOffset = 0;
  for (let k = 0; k < STRANDS; k++) {
    const sA = rnd();
    const sB = rnd();
    const baseVertex = vOffset;
    for (let i = 0; i <= SEGMENTS; i++) {
      const u = i / SEGMENTS;
      for (let j = 0; j < 2; j++) {
        positions[vOffset * 3] = 0;
        positions[vOffset * 3 + 1] = 0;
        positions[vOffset * 3 + 2] = 0;
        uvs[vOffset * 2] = u;
        uvs[vOffset * 2 + 1] = j;
        meta[vOffset * 3] = k;
        meta[vOffset * 3 + 1] = sA;
        meta[vOffset * 3 + 2] = sB;
        vOffset++;
      }
      if (i > 0) {
        const cur = baseVertex + i * 2;
        const prev = cur - 2;
        indices.push(prev, prev + 1, cur, prev + 1, cur + 1, cur);
      }
    }
  }

  const geom = new T.BufferGeometry();
  geom.setAttribute('position', new T.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new T.BufferAttribute(uvs, 2));
  geom.setAttribute('aMeta', new T.BufferAttribute(meta, 3));
  geom.setIndex(indices);

  const uniforms = {
    p: { value: 0 },
    fade: { value: 1 },
    time: { value: 0 },
    theme: { value: 4 },
  };

  const mat = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    side: T.DoubleSide,
    vertexShader: `
      attribute vec3 aMeta;
      uniform float p, time;
      varying vec2 vUv;
      varying vec3 vMeta;
      varying float vHead;

      vec3 ribbonPoint(float t, float idx, float sA, float sB) {
        float tc = clamp(t, 0.0, 1.0);
        // Smooth inward spiral from wide concentric galaxy ring into the rising tree silhouette
        float orbitPhase = idx * 0.84 + sA * 6.28318;
        float a = orbitPhase - (10.5 + 3.2 * sB) * tc + 0.14 * sin(tc * 9.0 + sA * 18.0);
        float rOuter = 6.2 + 2.6 * sA;
        float rInner = (2.35 * pow(1.0 - tc, 0.86) + 0.14) * (0.85 + 0.3 * sB);
        float r = mix(rOuter, rInner, smoothstep(0.0, 0.82, tc));
        // Subtle wave undulation; stays low near the ring early, then lifts gracefully around the tree
        float yRing = 0.45 + 0.45 * sin(a * 2.0 + sB * 6.28) + (sA - 0.5) * 0.55;
        float yTree = 0.55 + 4.85 * pow(tc, 1.05) + 0.32 * sin(a * 1.4 + idx) * (1.0 - tc);
        float y = mix(yRing, yTree, smoothstep(0.14, 0.86, tc));
        return vec3(r * cos(a), y, r * sin(a));
      }

      void main() {
        vUv = uv;
        vMeta = aMeta;
        float idx = aMeta.x;
        float sA = aMeta.y;
        float sB = aMeta.z;

        // Each delicate stream covers a long graceful arc with feathered needle tips at both ends
        float trailLen = 0.24 + 0.14 * sB;
        float headT = clamp(p * 1.12 - sA * 0.08, 0.0, 1.06);
        float t = headT - trailLen * (1.0 - uv.x);
        float tNext = t + 0.008;
        vHead = smoothstep(-0.02, 0.08, t) * (1.0 - smoothstep(0.92, 1.04, t));

        vec3 pt = ribbonPoint(t, idx, sA, sB);
        vec3 ptNext = ribbonPoint(tNext, idx, sA, sB);

        vec4 mv = modelViewMatrix * vec4(pt, 1.0);
        vec4 mvNext = modelViewMatrix * vec4(ptNext, 1.0);
        // Compute screen-aligned perpendicular normal so the filament never collapses edge-on
        vec2 dir = normalize((mvNext.xy - mv.xy) + vec2(1e-5, 0.0));
        vec2 perp = vec2(-dir.y, dir.x);

        // Needle-fine profile: tapers to 0 at both tail (u=0) and leading head (u=1)
        float taper = sin(uv.x * 3.14159265);
        float tipShape = pow(max(0.0, taper), 0.72) * (0.28 + 0.72 * uv.x);
        float width = (0.015 + 0.028 * pow(sB, 1.8)) * tipShape;

        mv.xy += perp * (uv.y - 0.5) * 2.0 * width;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      varying vec3 vMeta;
      varying float vHead;
      uniform float p, fade, time, theme;

      void main() {
        float u = vUv.x;
        float v = abs(vUv.y * 2.0 - 1.0);
        // Ultra-soft feathered core + gossamer halo across width
        float core = exp(-v * v * 14.0);
        float halo = exp(-v * 3.8) * 0.42;

        // Long silky fade at tail, soft luminous needle tip at head (zero abrupt cutoff)
        float along = pow(u, 1.65) * (1.0 - smoothstep(0.76, 1.0, u)) * smoothstep(0.0, 0.14, u);
        // Travelling stardust beads along the filament
        float bead = 0.68 + 0.65 * pow(0.5 + 0.5 * sin(u * 38.0 - time * 6.0 + vMeta.x * 5.7), 6.0);
        float leadSpark = exp(-pow((u - 0.84) * 9.5, 2.0)) * 0.95;

        float isDiamond = step(3.5, theme);
        float isGreen = step(2.5, theme) * (1.0 - isDiamond);
        float isFire = step(1.5, theme) * (1.0 - step(2.5, theme));

        // Refined theme-matched starlight silk colors (no overexposed orange tape!)
        vec3 colDiamond = mix(vec3(0.56, 0.68, 1.18), vec3(0.98, 0.92, 1.08), core);
        colDiamond = mix(colDiamond, vec3(1.0, 0.84, 0.58), step(0.72, vMeta.y) * 0.48);
        vec3 colWarm = mix(vec3(0.95, 0.64, 0.30), vec3(1.05, 0.94, 0.74), core);
        vec3 colRose = mix(vec3(0.94, 0.56, 0.72), vec3(1.05, 0.90, 0.82), core);
        vec3 colFire = mix(vec3(0.52, 0.78, 1.08), vec3(1.05, 0.82, 0.58), core);

        vec3 col = colRose;
        if (isDiamond > 0.5) col = colDiamond;
        else if (isGreen > 0.5 || (theme > 0.5 && theme < 1.5)) col = colWarm;
        else if (isFire > 0.5) col = colFire;

        float env = smoothstep(0.015, 0.18, p) * (1.0 - smoothstep(0.72, 0.96, p));
        float intensity = (core * 1.15 + halo) * (along * bead + leadSpark * core * 0.65) * env * vHead * fade;
        if (intensity < 0.002) discard;
        gl_FragColor = vec4(col * intensity, clamp(intensity, 0.0, 1.0));
      }
    `,
  });

  const mesh = new T.Mesh(geom, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 11;
  s.scene.add(mesh);

  return (t, p) => {
    mesh.visible = p > 0.005 && p < 0.98;
    if (mesh.visible) {
      uniforms.p.value = p;
      uniforms.time.value = s.reducedMotion ? 0 : t;
      uniforms.theme.value = s.theme || 0;
      uniforms.fade.value = 0.78 * Math.pow(1 - (s.heart || 0), 3);
    }
  };
}
