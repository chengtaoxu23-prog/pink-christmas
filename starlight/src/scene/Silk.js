import * as T from 'three';

// Single-draw-call gossamer stardust ribbons sweeping smoothly from the galaxy ring into the tree.
// Compact orbital radius stays gracefully framed around the canopy (never slashes across the foreground lens like wires!).
export function silk(s) {
  const STRANDS = 28;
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
      varying float vDepthFade;

      vec3 ribbonPoint(float t, float idx, float sA, float sB) {
        float tc = clamp(t, 0.0, 1.0);
        // Tightly embraces the galaxy ring (r=3.5..4.8) then spirals smoothly up the cone silhouette
        float orbitPhase = idx * 0.92 + sA * 6.28318;
        float a = orbitPhase - (12.2 + 3.4 * sB) * tc + 0.16 * sin(tc * 8.5 + sA * 18.0);
        float rOuter = 3.55 + 1.35 * sA;
        float rInner = (2.28 * pow(1.0 - tc, 0.88) + 0.12) * (0.88 + 0.24 * sB);
        float r = mix(rOuter, rInner, smoothstep(0.0, 0.78, tc));
        float yRing = 0.30 + 0.24 * sin(a * 2.0 + sB * 6.28) + (sA - 0.5) * 0.26;
        float yTree = 0.54 + 4.84 * pow(tc, 1.02) + 0.24 * sin(a * 1.5 + idx) * (1.0 - tc);
        float y = mix(yRing, yTree, smoothstep(0.10, 0.84, tc));
        return vec3(r * cos(a), y, r * sin(a));
      }

      void main() {
        vUv = uv;
        vMeta = aMeta;
        float idx = aMeta.x;
        float sA = aMeta.y;
        float sB = aMeta.z;

        float trailLen = 0.22 + 0.12 * sB;
        float headT = clamp(p * 1.10 - sA * 0.08, 0.0, 1.05);
        float t = headT - trailLen * (1.0 - uv.x);
        float tNext = t + 0.008;
        vHead = smoothstep(-0.02, 0.09, t) * (1.0 - smoothstep(0.90, 1.03, t));

        vec3 pt = ribbonPoint(t, idx, sA, sB);
        vec3 ptNext = ribbonPoint(tNext, idx, sA, sB);

        vec4 mv = modelViewMatrix * vec4(pt, 1.0);
        vec4 mvNext = modelViewMatrix * vec4(ptNext, 1.0);
        // Gently fade any vertex that gets close to the camera lens so no harsh near-plane wire cuts across
        vDepthFade = smoothstep(3.2, 6.2, -mv.z);

        vec2 dir = normalize((mvNext.xy - mv.xy) + vec2(1e-5, 0.0));
        vec2 perp = vec2(-dir.y, dir.x);

        // Soft feathered silk-ribbon width with delicate needle tips at both tail & head
        float taper = sin(uv.x * 3.14159265);
        float tipShape = pow(max(0.0, taper), 0.80) * (0.26 + 0.74 * uv.x);
        float width = (0.028 + 0.044 * pow(sB, 1.5)) * tipShape;

        mv.xy += perp * (uv.y - 0.5) * 2.0 * width;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      varying vec3 vMeta;
      varying float vHead;
      varying float vDepthFade;
      uniform float p, fade, time, theme;

      void main() {
        float u = vUv.x;
        float v = abs(vUv.y * 2.0 - 1.0);
        // Silky gossamer light veil across width (soft luminous core + misty feather edge, zero hard wire look)
        float core = exp(-v * v * 11.0);
        float halo = exp(-v * 3.2) * 0.48 * (1.0 - smoothstep(0.65, 1.0, v));

        float along = pow(u, 1.55) * (1.0 - smoothstep(0.74, 1.0, u)) * smoothstep(0.0, 0.16, u);
        float bead = 0.66 + 0.62 * pow(0.5 + 0.5 * sin(u * 34.0 - time * 5.6 + vMeta.x * 5.7), 5.0);
        float leadSpark = exp(-pow((u - 0.84) * 9.0, 2.0)) * 0.85;

        float isDiamond = step(3.5, theme);
        float isGreen = step(2.5, theme) * (1.0 - isDiamond);
        float isFire = step(1.5, theme) * (1.0 - step(2.5, theme));

        vec3 colDiamond = mix(vec3(0.52, 0.64, 1.18), vec3(0.96, 0.92, 1.10), core);
        colDiamond = mix(colDiamond, vec3(1.0, 0.82, 0.54), step(0.70, vMeta.y) * 0.46);
        vec3 colWarm = mix(vec3(0.95, 0.64, 0.30), vec3(1.05, 0.94, 0.74), core);
        vec3 colRose = mix(vec3(0.94, 0.56, 0.72), vec3(1.05, 0.90, 0.82), core);
        vec3 colFire = mix(vec3(0.52, 0.78, 1.08), vec3(1.05, 0.82, 0.58), core);

        vec3 col = colRose;
        if (isDiamond > 0.5) col = colDiamond;
        else if (isGreen > 0.5 || (theme > 0.5 && theme < 1.5)) col = colWarm;
        else if (isFire > 0.5) col = colFire;

        float env = smoothstep(0.10, 0.24, p) * (1.0 - smoothstep(0.68, 0.90, p));
        float intensity = (core * 0.88 + halo) * (along * bead + leadSpark * core * 0.58) * env * vHead * vDepthFade * fade;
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
    mesh.visible = p > 0.08 && p < 0.92;
    if (mesh.visible) {
      uniforms.p.value = p;
      uniforms.time.value = s.reducedMotion ? 0 : t;
      uniforms.theme.value = s.theme || 0;
      uniforms.fade.value = 0.74 * Math.pow(1 - (s.heart || 0), 3);
    }
  };
}
