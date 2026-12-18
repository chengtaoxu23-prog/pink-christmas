import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const TAU = Math.PI * 2;

export const TREE = Object.freeze({
  baseY: 0.62,
  height: 4.7,
  baseRadius: 1.95,
  starY: 5.64,
});

export const FRAME = Object.freeze({
  targetY: 2.72,
  radiusX: 2.7,
  radiusY: 3.62,
});

export const QUALITY_PRESETS = Object.freeze({
  high: { dpr: 1.75, bloom: true, snow: 1, density: 1 },
  medium: { dpr: 1.35, bloom: true, snow: 0.74, density: 0.78 },
  low: { dpr: 1, bloom: false, snow: 0.5, density: 0.5 },
});

export const PALETTES = Object.freeze([
  {
    id: 'rose',
    name: '玫瑰',
    lights: ['#ffd8c4', '#ffb4d0', '#fff0d6'],
    ornaments: ['#ff90b8', '#ffb0cd', '#ffd3e1', '#e9b576'],
    key: '#ffe2d0',
    fill: '#ff598f',
    rim: '#ff9bbd',
    tint: '#ffffff',
    lightCore: '#ffd7a2',
  },
  {
    id: 'champagne',
    name: '香槟',
    lights: ['#ffe0ad', '#fff0cf', '#ffd0b0'],
    ornaments: ['#ffe2c4', '#f3c084', '#fff0da', '#e4aa6a'],
    key: '#ffe6c5',
    fill: '#ffb06f',
    rim: '#ffd5a6',
    tint: '#fff0e0',
    lightCore: '#ffc77d',
  },
  {
    id: 'aurora',
    name: '极光',
    lights: ['#ffd2e8', '#bdf1ef', '#d8c9ff'],
    ornaments: ['#ffb7dc', '#a9e6e0', '#d8c7ff', '#ffe2bf'],
    key: '#ffe5ed',
    fill: '#a78bff',
    rim: '#7ee7df',
    tint: '#f2eaff',
    lightCore: '#bfe9ff',
  },
]);

const BALL_LAYOUT = [
  { t: 0.48, angle: 0.25 },
  { t: 0.79, angle: 1.24 },
  { t: 0.22, angle: 2.26 },
  { t: 0.7, angle: 3.12 },
  { t: 0.44, angle: 4.02 },
  { t: 0.73, angle: 5.14 },
  { t: 0.36, angle: 6.0 },
];

const GIFT_LAYOUT = [
  { angle: 0.78, radius: 2.62, w: 0.64, h: 0.54, d: 0.64, color: '#ff88b2', lid: '#ff9fc2' },
  { angle: 2.36, radius: 2.62, w: 0.58, h: 0.7, d: 0.58, color: '#7e214a', lid: '#9c2f5c' },
  { angle: 5.07, radius: 2.55, w: 0.6, h: 0.46, d: 0.6, color: '#ffe3d7', lid: '#fff0e7' },
];

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function coneRadius(t) {
  return TREE.baseRadius * Math.pow(Math.max(0, 1 - t), 0.9) + 0.025;
}

function coneNormal(t, angle, radiusScale = 1) {
  const tt = Math.min(t, 0.985);
  const r = coneRadius(tt) * radiusScale;
  const r2 = coneRadius(Math.min(0.995, tt + 0.002)) * radiusScale;
  const drdt = (r2 - r) / 0.002;
  const drdy = drdt / TREE.height;
  return new THREE.Vector3(Math.cos(angle), -drdy * 0.8, Math.sin(angle)).normalize();
}

function surfacePoint(t, angle, extra = 0, radiusScale = 1) {
  const r = coneRadius(t) * radiusScale;
  const normal = coneNormal(t, angle, radiusScale);
  const position = new THREE.Vector3(
    Math.cos(angle) * r,
    TREE.baseY + t * TREE.height,
    Math.sin(angle) * r,
  );
  position.addScaledVector(normal, extra);
  return { position, normal, angle, t };
}

function sRGB(hex) {
  return new THREE.Color(hex);
}

function makeRadialTexture(size = 128, stops = []) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [offset, color] of stops) gradient.addColorStop(offset, color);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function makeShadowTexture() {
  return makeRadialTexture(256, [
    [0, 'rgba(0,0,0,0.88)'],
    [0.35, 'rgba(0,0,0,0.55)'],
    [0.68, 'rgba(0,0,0,0.16)'],
    [1, 'rgba(0,0,0,0)'],
  ]);
}

function createRibbonGeometry({
  turns,
  direction = 1,
  phase,
  fromT,
  toT,
  width,
  colors,
  samples = 190,
  across = 4,
  bulge = 0.022,
  radiusScale = 1.016,
}) {
  const rows = samples + 1;
  const cols = across;
  const positions = new Float32Array(rows * cols * 3);
  const colorAttr = new Float32Array(rows * cols * 3);
  const indices = [];
  const c0 = sRGB(colors[0]);
  const c1 = sRGB(colors[1]);
  const c2 = sRGB(colors[2]);
  const tempColor = new THREE.Color();
  const eps = 0.002;
  const dthetaDt = (direction * turns * TAU) / (toT - fromT);

  for (let i = 0; i < rows; i += 1) {
    const u = i / samples;
    const t = fromT + (toT - fromT) * u;
    const theta = phase + direction * turns * TAU * u;
    const r = coneRadius(t) * radiusScale;
    const y = TREE.baseY + t * TREE.height;
    const px = Math.cos(theta) * r;
    const pz = Math.sin(theta) * r;

    const t2 = Math.min(0.99, t + eps);
    const theta2 = theta + dthetaDt * eps;
    const r2 = coneRadius(t2) * radiusScale;
    const y2 = TREE.baseY + t2 * TREE.height;
    const tangent = new THREE.Vector3(
      Math.cos(theta2) * r2 - px,
      y2 - y,
      Math.sin(theta2) * r2 - pz,
    ).normalize();
    const normal = coneNormal(t, theta, radiusScale);
    const widthDir = new THREE.Vector3().crossVectors(normal, tangent).normalize();

    const widthHere = width * (0.56 + 0.44 * (1 - u));
    const blend = u;
    if (blend < 0.5) tempColor.copy(c0).lerp(c1, blend * 2);
    else tempColor.copy(c1).lerp(c2, (blend - 0.5) * 2);

    for (let j = 0; j < cols; j += 1) {
      const s = j / (cols - 1) - 0.5;
      const edge = 1 - Math.pow(Math.abs(s) * 2, 2);
      const offset = widthDir.clone().multiplyScalar(s * widthHere);
      offset.addScaledVector(normal, bulge * edge);
      const vx = px + offset.x;
      const vy = y + offset.y;
      const vz = pz + offset.z;
      const index = (i * cols + j) * 3;
      positions[index] = vx;
      positions[index + 1] = vy;
      positions[index + 2] = vz;
      const shade = 0.8 + 0.16 * edge;
      colorAttr[index] = tempColor.r * shade;
      colorAttr[index + 1] = tempColor.g * shade;
      colorAttr[index + 2] = tempColor.b * shade;
    }
  }

  for (let i = 0; i < samples; i += 1) {
    for (let j = 0; j < cols - 1; j += 1) {
      const a = i * cols + j;
      const b = a + 1;
      const c = a + cols;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colorAttr, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function createBladeGeometry({ length, width, bend, colorRoot, colorTip, segments = 7 }) {
  const rows = segments + 1;
  const cols = 3;
  const positions = [];
  const colors = [];
  const indices = [];
  const root = sRGB(colorRoot);
  const tip = sRGB(colorTip);

  for (let i = 0; i < rows; i += 1) {
    const s = i / segments;
    const z = s * length;
    const y = -bend * s * s;
    const profile = Math.pow(Math.sin(Math.PI * Math.min(1, s)), 0.62) * width * 0.5;
    for (let j = 0; j < cols; j += 1) {
      const lateral = (j - 1) * profile;
      const centerLift = (1 - Math.abs(j - 1)) * Math.sin(Math.PI * s) * 0.012;
      positions.push(lateral, y + centerLift, z);
      const color = root.clone().lerp(tip, Math.pow(s, 0.8));
      colors.push(color.r, color.g, color.b);
    }
  }
  for (let i = 0; i < segments; i += 1) {
    for (let j = 0; j < cols - 1; j += 1) {
      const a = i * cols + j;
      const b = a + 1;
      const c = a + cols;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function createSprigGeometry() {
  const main = createBladeGeometry({
    length: 0.58,
    width: 0.058,
    bend: 0.24,
    colorRoot: '#962650',
    colorTip: '#ffc0d9',
  });
  const left = createBladeGeometry({
    length: 0.46,
    width: 0.045,
    bend: 0.17,
    colorRoot: '#a22d59',
    colorTip: '#ffb5d0',
  });
  left.rotateY(-0.42);
  left.translate(-0.01, 0.01, 0.02);
  const right = createBladeGeometry({
    length: 0.47,
    width: 0.048,
    bend: 0.19,
    colorRoot: '#a73060',
    colorTip: '#ffbad3',
  });
  right.rotateY(0.42);
  right.translate(0.01, 0.015, 0.015);
  const merged = mergeGeometries([main, left, right], false);
  merged.computeVertexNormals();
  return merged;
}

function createPetalGeometry({ length = 0.62, width = 0.52, bend = 0.24, segments = 12, cols = 5 } = {}) {
  const rows = segments + 1;
  const positions = [];
  const colors = [];
  const indices = [];
  const root = sRGB('#7d1b41');
  const mid = sRGB('#eb5e92');
  const tip = sRGB('#ffd1e2');
  const temp = new THREE.Color();
  for (let i = 0; i < rows; i += 1) {
    const s = i / segments;
    const z = s * length;
    const half = Math.max(0.006, width * 0.5 * Math.pow(Math.sin(Math.PI * s), 0.58));
    const y = -bend * s * s;
    if (s < 0.5) temp.copy(root).lerp(mid, s * 2);
    else temp.copy(mid).lerp(tip, (s - 0.5) * 2);
    for (let j = 0; j < cols; j += 1) {
      const across = cols === 1 ? 0 : (j / (cols - 1)) * 2 - 1;
      const cup = -(1 - across * across) * Math.sin(Math.PI * s) * 0.05;
      positions.push(across * half, y + cup, z);
      const shade = 0.84 + 0.16 * Math.pow(Math.max(0, 1 - across * across), 0.5);
      colors.push(temp.r * shade, temp.g * shade, temp.b * shade);
    }
  }
  for (let i = 0; i < segments; i += 1) {
    for (let j = 0; j < cols - 1; j += 1) {
      const a = i * cols + j;
      const b = a + 1;
      const c = a + cols;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function createStarShape(outer = 0.38, inner = 0.165) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = (i / 10) * TAU - Math.PI / 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

function createHeartGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.5);
  shape.bezierCurveTo(0, 0.86, -0.36, 1.02, -0.62, 0.66);
  shape.bezierCurveTo(-0.84, 0.34, -0.38, 0.02, 0, -0.46);
  shape.bezierCurveTo(0.38, 0.02, 0.84, 0.34, 0.62, 0.66);
  shape.bezierCurveTo(0.36, 1.02, 0, 0.86, 0, 0.5);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelSegments: 4,
    bevelSize: 0.035,
    bevelThickness: 0.035,
    curveSegments: 12,
  });
  geometry.center();
  return geometry;
}

function createBellGeometry() {
  const profile = [
    [0.016, 0.24],
    [0.06, 0.235],
    [0.082, 0.17],
    [0.12, 0.085],
    [0.185, 0.02],
    [0.225, -0.02],
    [0.245, -0.044],
    [0.22, -0.062],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  return new THREE.LatheGeometry(profile, 40);
}

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */

export class ChristmasScene {
  constructor({ canvas, quality = 'high', reducedMotion = false }) {
    this.canvas = canvas;
    this.qualityName = quality;
    this.quality = QUALITY_PRESETS[quality] || QUALITY_PRESETS.high;
    this.reducedMotion = reducedMotion;
    this.width = 1;
    this.height = 1;
    this.time = 0;
    this.hoverId = null;
    this.paletteIndex = 0;
    this.heroItems = new Map();
    this.hitList = [];
    this.gen = mulberry32(12252026);
    this.tmpVec = new THREE.Vector3();
    this._starWorld = new THREE.Vector3();
    this._facingWorld = new THREE.Vector3();
    this.raycaster = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();
    this._paletteTint = new THREE.Color('#ffffff');
    this._paletteTintTarget = new THREE.Color('#ffffff');
    this._stormUntil = -1;
    this._storm = 0;
    this._danceUntil = -1;
    this._crownFlash = 0;
    this._envelopeVisible = false;
    this._envelopeScale = 0;
    this._qualityDirty = false;

    this.glowTexture = makeRadialTexture(128, [
      [0, 'rgba(255,255,255,1)'],
      [0.16, 'rgba(255,255,255,0.82)'],
      [0.45, 'rgba(255,255,255,0.24)'],
      [1, 'rgba(255,255,255,0)'],
    ]);
    this.shadowTexture = makeShadowTexture();

    this._initRenderer();
    this._initScene();
    this._build();
    this.setQuality(this.qualityName);
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
    });
    this.renderer.setClearColor(0x190a16, 1);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.84;
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#190a16');
    this.scene.fog = new THREE.FogExp2('#1b0918', 0.025);
    this.camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
    this.camera.position.set(0, 3.65, 11.8);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envScene = new RoomEnvironment();
    this.envMap = pmrem.fromScene(envScene, 0.04).texture;
    this.scene.environment = this.envMap;
    this.scene.environmentIntensity = 0.3;
    envScene.dispose?.();
    pmrem.dispose();

    this.hemi = new THREE.HemisphereLight('#ffd0df', '#260b1c', 0.3);
    this.scene.add(this.hemi);

    this.keyLight = new THREE.DirectionalLight('#ffe4d5', 1.0);
    this.keyLight.position.set(4.2, 7.2, 7.5);
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight('#ff8cb6', 0.62);
    this.rimLight.position.set(-4.4, 3.6, -5.4);
    this.scene.add(this.rimLight);

    this.fillLight = new THREE.PointLight('#ff4f91', 8, 9, 2);
    this.fillLight.position.set(-0.4, 2.65, 0.6);
    this.scene.add(this.fillLight);

    this.starLight = new THREE.PointLight('#ffc586', 3.2, 4.2, 2);
    this.starLight.position.set(0, TREE.starY - 0.1, 0);
    this.scene.add(this.starLight);

    this.floorLight = new THREE.PointLight('#ff86b3', 5, 8, 2);
    this.floorLight.position.set(2.8, 1.0, 3.1);
    this.scene.add(this.floorLight);

    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.22, 0.6, 0.94);
    this.outputPass = new OutputPass();
    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(this.outputPass);
  }

  _build() {
    this.world = new THREE.Group();
    this.scene.add(this.world);
    this.treeGroup = new THREE.Group();
    this.world.add(this.treeGroup);

    this._createBase();
    this._createTreeBody();
    this._createHeroObjects();
    this._createSnow();
  }

  /* ---------------- base / floor ---------------- */

  _createBase() {
    const daisMat = new THREE.MeshPhysicalMaterial({
      color: '#2b0e22',
      roughness: 0.22,
      metalness: 0.64,
      clearcoat: 0.7,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.15,
    });
    const dais = new THREE.Mesh(new THREE.CircleGeometry(4.35, 96), daisMat);
    dais.rotation.x = -Math.PI / 2;
    dais.position.y = 0;
    this.world.add(dais);

    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(4.36, 0.017, 8, 128),
      new THREE.MeshStandardMaterial({
        color: '#edc07c',
        metalness: 1,
        roughness: 0.22,
        envMapIntensity: 1.5,
      }),
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.008;
    this.world.add(rim);

    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(6.8, 6.8),
      new THREE.MeshBasicMaterial({
        map: this.shadowTexture,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.006;
    shadow.renderOrder = 1;
    this.world.add(shadow);

    const lightPool = new THREE.Mesh(
      new THREE.PlaneGeometry(8.6, 8.6),
      new THREE.MeshBasicMaterial({
        map: this.glowTexture,
        color: '#ff5a96',
        transparent: true,
        opacity: 0.09,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    lightPool.rotation.x = -Math.PI / 2;
    lightPool.position.y = 0.008;
    lightPool.renderOrder = 2;
    this.world.add(lightPool);

    this._createFloorSnow();
  }

  _createFloorSnow() {
    const count = 150;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      const angle = this.gen() * TAU;
      const radius = 1.15 + Math.pow(this.gen(), 0.55) * 2.85;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = 0.014;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
      const color = sRGB(this.gen() > 0.68 ? '#ffd3e2' : '#fff0dd');
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
      sizes[i] = 0.015 + this.gen() * 0.026;
      phases[i] = this.gen();
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPointScale: { value: 1000 },
      },
      vertexShader: /* glsl */ `
        attribute float aSize;
        attribute float aPhase;
        varying vec3 vColor;
        varying float vTwinkle;
        uniform float uTime;
        uniform float uPointScale;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          vTwinkle = 0.55 + 0.45 * sin(uTime * 1.1 + aPhase * 6.2831);
          gl_PointSize = aSize * uPointScale / max(1.0, -mv.z) * (0.75 + 0.4 * vTwinkle);
          vColor = color;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        varying float vTwinkle;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float alpha = smoothstep(0.5, 0.02, d);
          gl_FragColor = vec4(vColor * (1.2 + vTwinkle * 0.6), alpha * 0.85);
        }
      `,
      transparent: true,
      depthWrite: false,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geometry, material);
    points.renderOrder = 3;
    this.world.add(points);
    this.floorSnow = { points, material };
  }

  /* ---------------- tree body ---------------- */

  _createInnerVolume() {
    // A deep rose core keeps the tree from reading as an empty wireframe when
    // the camera peeks through the ribbon layers. It never forms the silhouette.
    const samples = 44;
    const around = 40;
    const positions = [];
    const colors = [];
    const indices = [];
    const c0 = sRGB('#230613');
    const c1 = sRGB('#58122f');
    const c2 = sRGB('#8a2449');
    const temp = new THREE.Color();
    for (let i = 0; i <= samples; i += 1) {
      const u = i / samples;
      const t = 0.004 + u * 0.98;
      const r = Math.max(0.01, coneRadius(t) * 0.74);
      const y = TREE.baseY + t * TREE.height;
      if (u < 0.5) temp.copy(c0).lerp(c1, u * 2);
      else temp.copy(c1).lerp(c2, (u - 0.5) * 2);
      for (let j = 0; j <= around; j += 1) {
        const angle = (j / around) * TAU;
        positions.push(Math.cos(angle) * r, y, Math.sin(angle) * r);
        colors.push(temp.r, temp.g, temp.b);
      }
    }
    for (let i = 0; i < samples; i += 1) {
      for (let j = 0; j < around; j += 1) {
        const a = i * (around + 1) + j;
        const b = a + 1;
        const c = a + (around + 1);
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const material = new THREE.MeshBasicMaterial({
      vertexColors: true,
      side: THREE.DoubleSide,
      toneMapped: true,
    });
    this.coreMesh = new THREE.Mesh(geometry, material);
    this.coreMesh.frustumCulled = false;
    this.treeGroup.add(this.coreMesh);

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.27, 0.98, 28, 1, false),
      new THREE.MeshPhysicalMaterial({
        color: '#4a122b',
        roughness: 0.5,
        metalness: 0.15,
        clearcoat: 0.35,
        clearcoatRoughness: 0.4,
        envMapIntensity: 0.7,
      }),
    );
    trunk.position.y = 0.46;
    this.treeGroup.add(trunk);
  }

  _createTreeBody() {
    const ribbonMaterial = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.4,
      metalness: 0.1,
      clearcoat: 0.6,
      clearcoatRoughness: 0.3,
      sheen: 0.8,
      sheenRoughness: 0.45,
      sheenColor: sRGB('#ffd0e0'),
      envMapIntensity: 0.8,
      side: THREE.DoubleSide,
    });
    this.ribbonMaterial = ribbonMaterial;
    this._createInnerVolume();

    const ribbonConfigs = [
      { turns: 2.75, direction: 1, phase: 0.35, fromT: 0.01, toT: 0.965, width: 0.3, colors: ['#9e1e4d', '#f06194', '#ffb4d0'] },
      { turns: 3.35, direction: -1, phase: 2.1, fromT: 0.04, toT: 0.94, width: 0.22, colors: ['#bd356c', '#ff99bd', '#ffd8e5'] },
      { turns: 2.15, direction: -1, phase: 5.4, fromT: 0.0, toT: 0.72, width: 0.32, colors: ['#861943', '#d6467b', '#ff9abd'] },
      { turns: 4.4, direction: 1, phase: 4.3, fromT: 0.32, toT: 0.965, width: 0.14, colors: ['#e95b8d', '#ffadc9', '#ffe9f1'] },
    ];
    for (const config of ribbonConfigs) {
      const geometry = createRibbonGeometry({
        ...config,
        colors: config.colors,
        radiusScale: 1.145,
      });
      const mesh = new THREE.Mesh(geometry, ribbonMaterial);
      mesh.frustumCulled = false;
      this.treeGroup.add(mesh);
    }

    // Soft sheer veils add depth without turning the tree into a solid cone.
    const veilMaterial = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.1,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.NormalBlending,
      toneMapped: false,
    });
    const veils = [
      { turns: 1.55, direction: 1, phase: 2.9, fromT: 0.06, toT: 0.92, width: 0.74, colors: ['#ffb2cc', '#ffe2eb', '#fff4f7'] },
    ];
    for (const config of veils) {
      const geometry = createRibbonGeometry({
        ...config,
        samples: 140,
        across: 4,
        bulge: 0.015,
        radiusScale: 1.19,
      });
      const mesh = new THREE.Mesh(geometry, veilMaterial);
      mesh.renderOrder = 2;
      mesh.frustumCulled = false;
      this.treeGroup.add(mesh);
    }

    this._createNeedles();
    this._createFairyLights();
    this._createFillerBaubles();

    // A soft volume light inside the branches.
    const coreGlowMat = new THREE.SpriteMaterial({
      map: this.glowTexture,
      color: '#ff5d98',
      transparent: true,
      opacity: 0.078,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
    });
    this.coreGlowA = new THREE.Sprite(coreGlowMat);
    this.coreGlowA.position.set(0.2, 2.0, 0.2);
    this.coreGlowA.scale.set(4.4, 3.8, 1);
    this.treeGroup.add(this.coreGlowA);
    const coreGlowMat2 = coreGlowMat.clone();
    coreGlowMat2.opacity = 0.05;
    coreGlowMat2.color.set('#ffd2a0');
    this.coreGlowB = new THREE.Sprite(coreGlowMat2);
    this.coreGlowB.position.set(-0.4, 3.9, -0.1);
    this.coreGlowB.scale.set(3.0, 2.7, 1);
    this.treeGroup.add(this.coreGlowB);
  }

  _createNeedles() {
    const rng = this.gen;
    const placements = [];
    const tiers = 17;
    for (let tier = 0; tier < tiers; tier += 1) {
      const ft = tier / (tiers - 1);
      const t = 0.032 + ft * 0.895;
      const count = Math.round(21 - ft * 7);
      for (let i = 0; i < count; i += 1) {
        placements.push({
          t: Math.min(0.955, t + (rng() - 0.5) * 0.012),
          angle: (i / count) * TAU + tier * 0.43 + (rng() - 0.5) * 0.2,
          scale: (0.98 - ft * 0.4) * (0.9 + rng() * 0.24),
          roll: (rng() - 0.5) * 0.5,
          lift: 0.12 - ft * 0.05 + (rng() - 0.5) * 0.12,
          radiusFactor: 0.86 + rng() * 0.07,
          color: ['#ffe0ec', '#ffcfe2', '#ffd8e8', '#ffc4dc'][Math.floor(rng() * 4)],
          yJitter: (rng() - 0.5) * 0.08,
        });
      }
    }

    const geometry = createPetalGeometry();
    const material = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.5,
      metalness: 0.04,
      clearcoat: 0.38,
      clearcoatRoughness: 0.36,
      sheen: 0.85,
      sheenRoughness: 0.4,
      sheenColor: sRGB('#ffb3cf'),
      side: THREE.DoubleSide,
      envMapIntensity: 0.72,
    });
    const mesh = new THREE.InstancedMesh(geometry, material, placements.length);
    mesh.frustumCulled = false;
    const dummy = new THREE.Object3D();
    const zAxis = new THREE.Vector3(0, 0, 1);
    const dir = new THREE.Vector3();
    const qAlign = new THREE.Quaternion();
    const qRoll = new THREE.Quaternion();

    placements.forEach((p, index) => {
      const r = coneRadius(p.t) * p.radiusFactor;
      const y = TREE.baseY + p.t * TREE.height + p.yJitter;
      dummy.position.set(Math.cos(p.angle) * r, y, Math.sin(p.angle) * r);
      dir.set(Math.cos(p.angle), p.lift - p.t * 0.14, Math.sin(p.angle)).normalize();
      qAlign.setFromUnitVectors(zAxis, dir);
      qRoll.setFromAxisAngle(zAxis, p.roll);
      dummy.quaternion.copy(qAlign).multiply(qRoll);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
      mesh.setColorAt(index, sRGB(p.color));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    this.treeGroup.add(mesh);
    this.needles = mesh;
  }

  _createFairyLights() {
    const rng = this.gen;
    const spiralConfigs = [
      { phase: 0.4, turns: 2.6, count: 88, direction: 1 },
      { phase: 2.8, turns: 3.2, count: 86, direction: -1 },
      { phase: 5.0, turns: 2.2, count: 72, direction: 1 },
    ];
    const data = [];
    for (const spiral of spiralConfigs) {
      for (let i = 0; i < spiral.count; i += 1) {
        const u = i / (spiral.count - 1);
        const t = 0.055 + u * 0.885;
        const angle = spiral.phase + spiral.direction * spiral.turns * TAU * u + (rng() - 0.5) * 0.16;
        const p = surfacePoint(t, angle, 0.16 + rng() * 0.1, 1.1);
        data.push({
          position: p.position,
          size: 0.055 + rng() * 0.085,
          phase: rng(),
          seed: rng(),
          palette: Math.floor(rng() * 3),
        });
      }
    }
    const positions = new Float32Array(data.length * 3);
    const colors = new Float32Array(data.length * 3);
    const sizes = new Float32Array(data.length);
    const phases = new Float32Array(data.length);
    const seeds = new Float32Array(data.length);
    this.fiberPaletteIndices = new Uint8Array(data.length);
    const base = PALETTES[0].lights;
    data.forEach((light, i) => {
      positions[i * 3] = light.position.x;
      positions[i * 3 + 1] = light.position.y;
      positions[i * 3 + 2] = light.position.z;
      const color = sRGB(base[light.palette]);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
      sizes[i] = light.size;
      phases[i] = light.phase;
      seeds[i] = light.seed;
      this.fiberPaletteIndices[i] = light.palette;
    });
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPointScale: { value: 1000 },
        uDensity: { value: 1 },
      },
      vertexShader: /* glsl */ `
        attribute float aSize;
        attribute float aPhase;
        attribute float aSeed;
        uniform float uTime;
        uniform float uPointScale;
        uniform float uDensity;
        varying vec3 vColor;
        varying float vTwinkle;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          float present = step(aSeed, uDensity);
          float tw = 0.62 + 0.38 * sin(uTime * 1.45 + aPhase * 6.2831);
          gl_PointSize = aSize * uPointScale / max(1.0, -mv.z) * (0.8 + 0.33 * tw) * present;
          vColor = color;
          vTwinkle = tw;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        varying float vTwinkle;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.015, d);
          a = pow(a, 1.55);
          gl_FragColor = vec4(vColor * (1.35 + vTwinkle * 0.75), a * 0.95);
        }
      `,
      transparent: true,
      depthWrite: false,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;
    points.renderOrder = 4;
    this.treeGroup.add(points);
    this.fairyLights = points;
    this.fairyMaterial = material;
  }

  _createFillerBaubles() {
    const rng = this.gen;
    const colors = PALETTES[0].ornaments;
    const pearlCount = 34;
    const geometry = new THREE.SphereGeometry(1, 22, 16);
    const material = new THREE.MeshPhysicalMaterial({
      roughness: 0.16,
      metalness: 0.18,
      clearcoat: 0.85,
      clearcoatRoughness: 0.1,
      sheen: 0.6,
      sheenRoughness: 0.3,
      sheenColor: sRGB('#ffe1ec'),
      envMapIntensity: 1.0,
    });
    const mesh = new THREE.InstancedMesh(geometry, material, pearlCount);
    mesh.frustumCulled = false;
    const dummy = new THREE.Object3D();
    this.fillerOrnaments = [];
    for (let i = 0; i < pearlCount; i += 1) {
      const t = 0.1 + rng() * 0.8;
      const angle = rng() * TAU;
      const extra = 0.4 + rng() * 0.16;
      const p = surfacePoint(t, angle, extra);
      const radius = 0.05 + rng() * 0.06;
      dummy.position.copy(p.position);
      dummy.scale.setScalar(radius);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, sRGB(colors[Math.floor(rng() * colors.length)]));
      this.fillerOrnaments.push({ palette: Math.floor(rng() * colors.length), color: colors[0] });
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    this.treeGroup.add(mesh);
    this.fillerMesh = mesh;

    const goldCount = 26;
    const goldGeometry = new THREE.SphereGeometry(1, 18, 12);
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: '#edc07d',
      metalness: 1,
      roughness: 0.2,
      envMapIntensity: 1.6,
    });
    const goldMesh = new THREE.InstancedMesh(goldGeometry, goldMaterial, goldCount);
    goldMesh.frustumCulled = false;
    for (let i = 0; i < goldCount; i += 1) {
      const t = 0.11 + rng() * 0.8;
      const angle = rng() * TAU;
      const p = surfacePoint(t, angle, 0.43 + rng() * 0.12);
      dummy.position.copy(p.position);
      dummy.scale.setScalar(0.028 + rng() * 0.032);
      dummy.updateMatrix();
      goldMesh.setMatrixAt(i, dummy.matrix);
    }
    goldMesh.instanceMatrix.needsUpdate = true;
    this.treeGroup.add(goldMesh);
  }

  /* ---------------- hero objects ---------------- */

  _addHero(id, group, {
    parent = this.treeGroup,
    hitRadius = 0.3,
    glowScale = 0.9,
    glowColor = '#ff7fae',
    glowOpacity = 0.4,
    label = '',
    kind = 'ornament',
    bob = true,
    visible = true,
    baseScale = 1,
  } = {}) {
    parent.add(group);
    const hit = new THREE.Mesh(
      new THREE.SphereGeometry(hitRadius, 14, 10),
      new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false,
        colorWrite: false,
      }),
    );
    group.add(hit);

    const glowMaterial = new THREE.SpriteMaterial({
      map: this.glowTexture,
      color: glowColor,
      transparent: true,
      opacity: glowOpacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
    });
    const glow = new THREE.Sprite(glowMaterial);
    glow.scale.setScalar(glowScale);
    glow.renderOrder = 2;
    group.add(glow);

    group.visible = visible;
    const item = {
      id,
      group,
      hit,
      glow,
      label,
      kind,
      bob,
      visible,
      baseScale,
      baseGlowOpacity: glowOpacity,
      baseGlowColor: new THREE.Color(glowColor),
      hover: 0,
      phase: this.gen() * TAU,
      basePosition: group.position.clone(),
      baseRotation: group.rotation.clone(),
      appear: visible ? 1 : 0,
      found: false,
    };
    this.heroItems.set(id, item);
    this.hitList.push(hit);
    hit.userData.hotspotId = id;
    return item;
  }

  _createHeroObjects() {
    this._createHeroStar();
    BALL_LAYOUT.forEach((layout, i) => this._createHeroBall(i, layout));
    this._createHeroHeart();
    this._createHeroGlobe();
    this._createHeroLightBall();
    GIFT_LAYOUT.forEach((layout, i) => this._createHeroGift(i, layout));
    this._createHeroBell();
    this._createHeroEnvelope();
  }

  _createHeroStar() {
    const group = new THREE.Group();
    group.position.set(0, TREE.starY, 0);
    const geometry = new THREE.ExtrudeGeometry(createStarShape(), {
      depth: 0.21,
      bevelEnabled: true,
      bevelSegments: 4,
      bevelSize: 0.036,
      bevelThickness: 0.036,
      curveSegments: 4,
    });
    geometry.center();
    const material = new THREE.MeshPhysicalMaterial({
      color: '#ffb0c9',
      roughness: 0.14,
      metalness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      emissive: sRGB('#ff3f78'),
      emissiveIntensity: 0.42,
      iridescence: 0.5,
      iridescenceIOR: 1.3,
      envMapIntensity: 1.25,
    });
    const starGroup = new THREE.Group();
    const goldStar = new THREE.Mesh(
      geometry,
      new THREE.MeshStandardMaterial({
        color: '#f3c98a',
        metalness: 1,
        roughness: 0.2,
        envMapIntensity: 1.5,
      }),
    );
    goldStar.scale.setScalar(1.07);
    goldStar.position.z = -0.06;
    const starMesh = new THREE.Mesh(geometry, material);
    starGroup.add(goldStar, starMesh);
    group.add(starGroup);

    const haloMaterial = new THREE.MeshBasicMaterial({
      color: '#ffe2b5',
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.53, 0.0065, 8, 96), haloMaterial);
    halo.rotation.set(Math.PI / 2 - 0.28, 0.15, 0.2);
    group.add(halo);
    const halo2 = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.0035, 8, 96), haloMaterial.clone());
    halo2.material.opacity = 0.14;
    halo2.rotation.set(Math.PI / 2 + 0.2, -0.2, 0.5);
    group.add(halo2);

    const item = this._addHero('star', group, {
      hitRadius: 0.46,
      glowScale: 2.15,
      glowColor: '#ffc78e',
      glowOpacity: 0.34,
      label: '许愿星',
      kind: 'star',
      bob: false,
      baseScale: 1,
    });
    item.mesh = starMesh;
    item.starGroup = starGroup;
    item.material = material;
    item.halo = halo;
    item.halo2 = halo2;
  }

  _createHeroBall(index, { t, angle }) {
    const group = new THREE.Group();
    const p = surfacePoint(t, angle, 0.52);
    group.position.copy(p.position);

    const geometry = new THREE.SphereGeometry(0.17, 32, 24);
    const material = new THREE.MeshPhysicalMaterial({
      color: '#ffe0e9',
      roughness: 0.11,
      metalness: 0.05,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      sheen: 1,
      sheenRoughness: 0.28,
      sheenColor: sRGB('#ffd5e3'),
      emissive: sRGB('#ff4a87'),
      emissiveIntensity: 0.22,
      iridescence: 0.45,
      envMapIntensity: 1.45,
    });
    const ball = new THREE.Mesh(geometry, material);
    group.add(ball);

    const capMaterial = new THREE.MeshStandardMaterial({
      color: '#e8b76e',
      metalness: 1,
      roughness: 0.22,
      envMapIntensity: 1.5,
    });
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.052, 0.055, 18), capMaterial);
    cap.position.y = 0.197;
    group.add(cap);
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.008, 8, 22), capMaterial);
    loop.position.y = 0.238;
    group.add(loop);

    const item = this._addHero(`ball-${index}`, group, {
      hitRadius: 0.27,
      glowScale: 0.96,
      glowColor: '#ff88b7',
      glowOpacity: 0.3,
      label: `许愿球 ${index + 1}`,
      kind: 'ball',
      bob: true,
    });
    item.mesh = ball;
    item.material = material;
    item.index = index;
  }

  _createHeroHeart() {
    const group = new THREE.Group();
    const p = surfacePoint(0.3, 0.9, 0.56);
    group.position.copy(p.position);
    const orient = new THREE.Group();
    orient.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), p.normal);
    group.add(orient);

    const material = new THREE.MeshPhysicalMaterial({
      color: '#ff6f9f',
      roughness: 0.12,
      metalness: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      emissive: sRGB('#a50f43'),
      emissiveIntensity: 0.45,
      sheen: 0.8,
      sheenColor: sRGB('#ffd3e2'),
      envMapIntensity: 1.6,
    });
    const heart = new THREE.Mesh(createHeartGeometry(), material);
    heart.scale.setScalar(0.26);
    orient.add(heart);

    const goldMaterial = new THREE.MeshStandardMaterial({
      color: '#edc07a',
      metalness: 1,
      roughness: 0.22,
      envMapIntensity: 1.5,
    });
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.008, 8, 22), goldMaterial);
    loop.position.y = 0.235;
    orient.add(loop);

    const item = this._addHero('heart', group, {
      hitRadius: 0.27,
      glowScale: 0.95,
      glowColor: '#ff5f98',
      glowOpacity: 0.28,
      label: '心形挂饰',
      kind: 'heart',
      bob: true,
    });
    item.mesh = heart;
    item.material = material;
  }

  _createHeroGlobe() {
    const group = new THREE.Group();
    const p = surfacePoint(0.52, 2.6, 0.56);
    group.position.copy(p.position);

    const glass = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 32, 24),
      new THREE.MeshPhysicalMaterial({
        color: '#fff0f5',
        roughness: 0.04,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
        envMapIntensity: 2.2,
      }),
    );
    group.add(glass);

    const baseMaterial = new THREE.MeshStandardMaterial({
      color: '#e8b772',
      metalness: 1,
      roughness: 0.25,
      envMapIntensity: 1.4,
    });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.17, 0.085, 28), baseMaterial);
    base.position.y = -0.175;
    group.add(base);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.012, 10, 32), baseMaterial);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = -0.132;
    group.add(rim);

    const miniTree = new THREE.Mesh(
      new THREE.ConeGeometry(0.055, 0.18, 12),
      new THREE.MeshPhysicalMaterial({
        color: '#ff9fc0',
        roughness: 0.35,
        metalness: 0.05,
        clearcoat: 0.8,
        emissive: sRGB('#8f234c'),
        emissiveIntensity: 0.35,
      }),
    );
    miniTree.position.y = -0.01;
    group.add(miniTree);

    const snowGeo = new THREE.BufferGeometry();
    const snowPos = [];
    for (let i = 0; i < 26; i += 1) {
      const theta = this.gen() * TAU;
      const phi = Math.acos(2 * this.gen() - 1);
      const radius = 0.05 + this.gen() * 0.1;
      snowPos.push(
        Math.sin(phi) * Math.cos(theta) * radius,
        Math.cos(phi) * radius * 0.9 + 0.02,
        Math.sin(phi) * Math.sin(theta) * radius,
      );
    }
    snowGeo.setAttribute('position', new THREE.Float32BufferAttribute(snowPos, 3));
    const snowMat = new THREE.PointsMaterial({
      color: '#fff6f8',
      size: 0.018,
      map: this.glowTexture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.9,
    });
    const snowPoints = new THREE.Points(snowGeo, snowMat);
    group.add(snowPoints);

    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.032, 16, 12), baseMaterial);
    cap.position.y = 0.19;
    group.add(cap);
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.008, 8, 22), baseMaterial);
    loop.position.y = 0.23;
    group.add(loop);

    const item = this._addHero('globe', group, {
      hitRadius: 0.3,
      glowScale: 1.0,
      glowColor: '#ff9dc2',
      glowOpacity: 0.25,
      label: '雪景球挂饰',
      kind: 'globe',
      bob: true,
    });
    item.mesh = glass;
    item.snow = snowPoints;
  }

  _createHeroLightBall() {
    const group = new THREE.Group();
    const p = surfacePoint(0.8, 1.95, 0.54);
    group.position.copy(p.position);
    const material = new THREE.MeshStandardMaterial({
      color: '#ffe5c8',
      roughness: 0.18,
      metalness: 0.1,
      emissive: sRGB('#ffc177'),
      emissiveIntensity: 1.15,
      envMapIntensity: 1.4,
    });
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.145, 2), material);
    group.add(core);
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: '#edc07a',
      metalness: 1,
      roughness: 0.2,
      envMapIntensity: 1.4,
    });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.009, 8, 44), ringMaterial);
    ringA.rotation.set(1.2, 0.2, 0.4);
    group.add(ringA);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.006, 8, 44), ringMaterial);
    ringB.rotation.set(0.3, 1.1, 0.1);
    group.add(ringB);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.05, 16), ringMaterial);
    cap.position.y = 0.16;
    group.add(cap);

    const item = this._addHero('light', group, {
      hitRadius: 0.3,
      glowScale: 1.15,
      glowColor: '#ffd39c',
      glowOpacity: 0.38,
      label: '灯球挂饰',
      kind: 'light',
      bob: true,
    });
    item.mesh = core;
    item.material = material;
    item.ringA = ringA;
    item.ringB = ringB;
  }

  _createHeroGift(index, layout) {
    const group = new THREE.Group();
    const x = Math.cos(layout.angle) * layout.radius;
    const z = Math.sin(layout.angle) * layout.radius;
    group.position.set(x, layout.h / 2, z);
    group.rotation.y = Math.PI / 2 - layout.angle + (index - 1) * 0.24;

    const shellMaterial = new THREE.MeshPhysicalMaterial({
      color: layout.color,
      roughness: 0.33,
      metalness: 0.1,
      clearcoat: 0.85,
      clearcoatRoughness: 0.18,
      sheen: 0.7,
      sheenRoughness: 0.35,
      sheenColor: sRGB('#ffe3ec'),
      envMapIntensity: 1.15,
    });
    const lidMaterial = shellMaterial.clone();
    lidMaterial.color.set(layout.lid);

    const body = new THREE.Mesh(
      new RoundedBoxGeometry(layout.w, layout.h, layout.d, 4, 0.055),
      shellMaterial,
    );
    group.add(body);

    const lidGroup = new THREE.Group();
    lidGroup.position.y = layout.h / 2 + 0.022;
    const lidMesh = new THREE.Mesh(
      new RoundedBoxGeometry(layout.w + 0.035, 0.085, layout.d + 0.035, 4, 0.035),
      lidMaterial,
    );
    lidGroup.add(lidMesh);
    const lidRibbonA = new THREE.Mesh(
      new THREE.BoxGeometry(layout.w + 0.06, 0.09, 0.062),
      new THREE.MeshStandardMaterial({ color: '#f0c27c', metalness: 1, roughness: 0.24 }),
    );
    const lidRibbonB = new THREE.Mesh(
      new THREE.BoxGeometry(0.062, 0.09, layout.d + 0.06),
      new THREE.MeshStandardMaterial({ color: '#f0c27c', metalness: 1, roughness: 0.24 }),
    );
    lidGroup.add(lidRibbonA, lidRibbonB);
    const bowMaterial = new THREE.MeshStandardMaterial({
      color: '#f0c27c',
      metalness: 1,
      roughness: 0.23,
      envMapIntensity: 1.5,
    });
    for (const side of [-1, 1]) {
      const bow = new THREE.Mesh(new THREE.SphereGeometry(0.07, 18, 14), bowMaterial);
      bow.scale.set(1.05, 0.5, 0.38);
      bow.position.set(side * 0.065, 0.075, 0);
      bow.rotation.z = side * 0.55;
      lidGroup.add(bow);
    }
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.038, 16, 12), bowMaterial);
    knot.position.set(0, 0.075, 0);
    lidGroup.add(knot);
    group.add(lidGroup);

    const ribbonA = new THREE.Mesh(
      new THREE.BoxGeometry(layout.w + 0.02, layout.h + 0.01, 0.06),
      new THREE.MeshStandardMaterial({ color: '#ecc07b', metalness: 1, roughness: 0.24 }),
    );
    const ribbonB = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, layout.h + 0.01, layout.d + 0.02),
      new THREE.MeshStandardMaterial({ color: '#ecc07b', metalness: 1, roughness: 0.24 }),
    );
    group.add(ribbonA, ribbonB);

    // A soft contact shadow anchors each box on the dais.
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(layout.w * 2.1, layout.d * 2.1),
      new THREE.MeshBasicMaterial({
        map: this.shadowTexture,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(x, 0.011, z);
    this.world.add(shadow);

    const item = this._addHero(`gift-${index}`, group, {
      parent: this.world,
      hitRadius: Math.max(layout.w, layout.h, layout.d) * 0.65,
      glowScale: Math.max(layout.w, layout.h) * 2.15,
      glowColor: index === 1 ? '#ffcf9e' : '#ff8eb7',
      glowOpacity: 0.22,
      label: `礼物盒 ${index + 1}`,
      kind: 'gift',
      bob: false,
    });
    item.lidGroup = lidGroup;
    item.lidBaseY = lidGroup.position.y;
    item.open = 0;
    item.openTarget = 0;
    item.index = index;
  }

  _createHeroBell() {
    const angle = 4.74;
    const radius = 2.32;
    const group = new THREE.Group();
    group.position.set(Math.cos(angle) * radius, 1.02, Math.sin(angle) * radius);
    const material = new THREE.MeshStandardMaterial({
      color: '#edbd72',
      metalness: 1,
      roughness: 0.22,
      envMapIntensity: 1.65,
      side: THREE.DoubleSide,
    });
    const bell = new THREE.Mesh(createBellGeometry(), material);
    bell.rotation.z = 0.14;
    group.add(bell);
    const clapper = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 16, 12),
      new THREE.MeshStandardMaterial({ color: '#c98b43', metalness: 1, roughness: 0.3 }),
    );
    clapper.position.y = -0.04;
    group.add(clapper);
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.01, 8, 24), material);
    loop.position.y = 0.26;
    group.add(loop);
    const cord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.006, 0.006, 0.45, 6),
      new THREE.MeshStandardMaterial({ color: '#eac388', metalness: 0.8, roughness: 0.3 }),
    );
    cord.position.y = 0.49;
    group.add(cord);

    const item = this._addHero('bell', group, {
      parent: this.world,
      hitRadius: 0.32,
      glowScale: 1.2,
      glowColor: '#ffd098',
      glowOpacity: 0.28,
      label: '树后的铃铛',
      kind: 'bell',
      bob: false,
    });
    item.mesh = bell;
    item.material = material;
  }

  _createHeroEnvelope() {
    const angle = 1.74;
    const radius = 2.68;
    const group = new THREE.Group();
    group.position.set(Math.cos(angle) * radius, 0.86, Math.sin(angle) * radius);
    group.rotation.y = Math.PI / 2 - angle;

    const paper = new THREE.MeshPhysicalMaterial({
      color: '#fff2e6',
      roughness: 0.72,
      metalness: 0,
      clearcoat: 0.15,
      clearcoatRoughness: 0.6,
      sheen: 0.5,
      sheenColor: sRGB('#ffe2da'),
    });
    const body = new THREE.Mesh(new RoundedBoxGeometry(0.58, 0.38, 0.045, 4, 0.022), paper);
    group.add(body);

    const flapShape = new THREE.Shape();
    flapShape.moveTo(-0.29, 0.19);
    flapShape.lineTo(0.29, 0.19);
    flapShape.lineTo(0, -0.035);
    flapShape.closePath();
    const flap = new THREE.Mesh(
      new THREE.ShapeGeometry(flapShape, 12),
      new THREE.MeshPhysicalMaterial({
        color: '#ffd8dd',
        roughness: 0.7,
        metalness: 0,
        clearcoat: 0.15,
        sheen: 0.5,
        side: THREE.DoubleSide,
      }),
    );
    flap.position.z = 0.027;
    group.add(flap);

    const waxMaterial = new THREE.MeshStandardMaterial({
      color: '#a92e51',
      metalness: 0.35,
      roughness: 0.32,
      emissive: sRGB('#6b0f2b'),
      emissiveIntensity: 0.35,
    });
    const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.075, 0.022, 28), waxMaterial);
    wax.rotation.x = Math.PI / 2;
    wax.position.set(0, -0.075, 0.048);
    group.add(wax);
    const sealStar = new THREE.Mesh(
      new THREE.ExtrudeGeometry(createStarShape(0.038, 0.017), {
        depth: 0.01,
        bevelEnabled: false,
        curveSegments: 4,
      }),
      new THREE.MeshStandardMaterial({ color: '#f1cb89', metalness: 1, roughness: 0.25 }),
    );
    sealStar.position.set(0, -0.075, 0.062);
    group.add(sealStar);

    const item = this._addHero('envelope', group, {
      parent: this.world,
      hitRadius: 0.42,
      glowScale: 1.5,
      glowColor: '#ffe2be',
      glowOpacity: 0.3,
      label: '树下的一封信',
      kind: 'envelope',
      bob: true,
      visible: false,
    });
    item.baseScale = 0;
    item.mesh = body;
  }

  /* ---------------- snow ---------------- */

  _createSnow() {
    const count = 900;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const speeds = new Float32Array(count);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const opacities = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (this.gen() - 0.5) * 15;
      positions[i * 3 + 1] = this.gen() * 9.5;
      positions[i * 3 + 2] = (this.gen() - 0.5) * 12;
      seeds[i] = this.gen();
      speeds[i] = 0.35 + this.gen() * 0.55;
      sizes[i] = 0.022 + this.gen() * 0.052;
      phases[i] = this.gen();
      opacities[i] = 0.35 + this.gen() * 0.65;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    geometry.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('aOpacity', new THREE.BufferAttribute(opacities, 1));
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPointScale: { value: 1000 },
        uDensity: { value: 1 },
        uStorm: { value: 0 },
        uGold: { value: 0 },
      },
      vertexShader: /* glsl */ `
        attribute float aSeed;
        attribute float aSpeed;
        attribute float aSize;
        attribute float aPhase;
        attribute float aOpacity;
        uniform float uTime;
        uniform float uPointScale;
        uniform float uDensity;
        uniform float uStorm;
        uniform float uGold;
        varying float vAlpha;
        varying float vGold;
        void main() {
          vec3 p = position;
          float speed = aSpeed * (1.0 + uStorm * 1.8);
          float fall = mod(p.y - uTime * speed, 9.5);
          float drift = sin(uTime * (0.25 + aPhase * 0.4) + aPhase * 6.2831) * (0.35 + aSize * 5.0);
          p.x += drift + uStorm * sin(uTime * 0.7 + position.z) * 0.55;
          p.z += cos(uTime * 0.2 + aPhase * 6.2831) * 0.3;
          p.y = fall - 0.35;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float present = step(aSeed, uDensity);
          gl_PointSize = aSize * (1.0 + uStorm * 0.35) * present * uPointScale / max(1.2, -mv.z);
          vAlpha = aOpacity * present * (0.38 + uStorm * 0.45);
          vGold = uGold;
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vAlpha;
        varying float vGold;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.03, d);
          a = pow(a, 1.4);
          vec3 cool = vec3(1.0, 0.88, 0.93);
          vec3 gold = vec3(1.0, 0.80, 0.52);
          gl_FragColor = vec4(mix(cool, gold, vGold), a * vAlpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;
    points.renderOrder = 5;
    this.world.add(points);
    this.snowMaterial = material;
    this.snowPoints = points;
  }

  /* ---------------- public API ---------------- */

  setQuality(name) {
    const preset = QUALITY_PRESETS[name] || QUALITY_PRESETS.high;
    this.qualityName = QUALITY_PRESETS[name] ? name : 'high';
    this.quality = preset;
    const dpr = Math.min(window.devicePixelRatio || 1, preset.dpr);
    this.dpr = dpr;
    if (this.renderer) {
      this.renderer.setPixelRatio(dpr);
      this.composer.setPixelRatio(dpr);
    }
    if (this.bloomPass) this.bloomPass.enabled = preset.bloom && !this.reducedMotion;
    if (this.fairyMaterial) this.fairyMaterial.uniforms.uDensity.value = preset.density;
    if (this.snowMaterial) this.snowMaterial.uniforms.uDensity.value = preset.snow * (this.reducedMotion ? 0.6 : 1);
    if (this.width > 1) this.resize(this.width, this.height);
  }

  setReducedMotion(value) {
    this.reducedMotion = Boolean(value);
    this.bloomPass.enabled = this.quality.bloom && !this.reducedMotion;
    if (this.snowMaterial) {
      this.snowMaterial.uniforms.uDensity.value = this.quality.snow * (this.reducedMotion ? 0.6 : 1);
    }
  }

  resize(width, height) {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(this.width, this.height, false);
    this.composer.setSize(this.width, this.height);
    const buffer = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    const pointScale = buffer.y / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov) / 2));
    if (this.fairyMaterial) this.fairyMaterial.uniforms.uPointScale.value = pointScale;
    if (this.snowMaterial) this.snowMaterial.uniforms.uPointScale.value = pointScale;
    if (this.floorSnow) this.floorSnow.material.uniforms.uPointScale.value = pointScale;
  }

  setHover(id) {
    if (this.hoverId === id) return;
    this.hoverId = id;
  }

  /** True when an object sits on the camera-facing side of the tree. */
  _isFacingCamera(item) {
    if (item.kind === 'star') return true;
    item.group.getWorldPosition(this._facingWorld);
    const ax = this._facingWorld.x;
    const az = this._facingWorld.z;
    const bx = this.camera.position.x - ax;
    const bz = this.camera.position.z - az;
    const length = Math.hypot(ax, az) * Math.hypot(bx, bz);
    if (length < 1e-6) return true;
    // Anything behind the tree (negative dot) cannot be touched from this side;
    // the limb (near zero) is left available. The star topper always shows.
    return (ax * bx + az * bz) / length > -0.03;
  }

  pickAt(clientX, clientY, width = window.innerWidth, height = window.innerHeight) {
    this.ndc.set((clientX / width) * 2 - 1, -((clientY / height) * 2 - 1));
    this.camera.updateMatrixWorld();
    this.raycaster.setFromCamera(this.ndc, this.camera);
    let best = null;
    let bestDistance = Infinity;
    for (const item of this.heroItems.values()) {
      if (!item.visible || !this._isFacingCamera(item)) continue;
      item.group.updateWorldMatrix(true, false);
      const intersections = this.raycaster.intersectObject(item.hit, false);
      if (intersections.length && intersections[0].distance < bestDistance) {
        bestDistance = intersections[0].distance;
        best = item.id;
      }
    }
    return best;
  }

  /** Screen-space position of a hero object's centre, for DOM hints and particle FX. */
  getScreenPoint(id) {
    const item = this.heroItems.get(id);
    if (!item || !item.visible) return null;
    item.group.getWorldPosition(this.tmpVec);
    const world = this.tmpVec;
    world.project(this.camera);
    const x = (world.x * 0.5 + 0.5) * this.width;
    const y = (-world.y * 0.5 + 0.5) * this.height;
    const onScreen = x > -20 && x < this.width + 20 && y > -20 && y < this.height + 20;
    return {
      x,
      y,
      z: world.z,
      visible: world.z > -1 && world.z < 1 && onScreen && this._isFacingCamera(item),
    };
  }

  getPickableMeta() {
    return Array.from(this.heroItems.values()).map((item) => ({
      id: item.id,
      label: item.label,
      kind: item.kind,
      visible: item.visible,
    }));
  }

  setVisible(id, visible) {
    const item = this.heroItems.get(id);
    if (!item) return;
    item.visible = Boolean(visible);
    item.group.visible = item.visible;
    if (item.kind === 'envelope') {
      this._envelopeVisible = item.visible;
      if (!visible) {
        item.baseScale = 0;
        item.appear = 0;
      }
    }
  }

  setBallFound(index, found) {
    const item = this.heroItems.get(`ball-${index}`);
    if (!item) return;
    item.found = Boolean(found);
    item.material.emissive.set(found ? '#ffb85e' : '#ff4a87');
    item.material.emissiveIntensity = found ? 0.65 : 0.22;
    item.glow.material.color.set(found ? '#ffcb88' : '#ff88b7');
    item.baseGlowOpacity = found ? 0.5 : 0.34;
  }

  setGiftOpen(index, open) {
    const item = this.heroItems.get(`gift-${index}`);
    if (!item) return;
    item.openTarget = open ? 1 : 0;
  }

  setEnvelopeVisible(visible) {
    this.setVisible('envelope', visible);
    if (visible) {
      const item = this.heroItems.get('envelope');
      item.baseScale = 1;
      item.appear = 0;
    }
  }

  resetVisuals() {
    for (let i = 0; i < 7; i += 1) this.setBallFound(i, false);
    for (let i = 0; i < 3; i += 1) this.setGiftOpen(i, false);
    this.setEnvelopeVisible(false);
    this.setPalette(0);
    this._stormUntil = -1;
    this._storm = 0;
    this._danceUntil = -1;
    this._crownFlash = 0;
  }

  setPalette(index) {
    const wrapped = ((index % PALETTES.length) + PALETTES.length) % PALETTES.length;
    this.paletteIndex = wrapped;
    const palette = PALETTES[wrapped];
    this._paletteTintTarget.set(palette.tint);

    if (this.fairyLights) {
      const attr = this.fairyLights.geometry.getAttribute('color');
      for (let i = 0; i < attr.count; i += 1) {
        const color = sRGB(palette.lights[this.fiberPaletteIndices[i]]);
        attr.setXYZ(i, color.r, color.g, color.b);
      }
      attr.needsUpdate = true;
    }
    if (this.fillerMesh) {
      for (let i = 0; i < this.fillerOrnaments.length; i += 1) {
        const paletteIndex = this.fillerOrnaments[i].palette;
        this.fillerMesh.setColorAt(i, sRGB(palette.ornaments[paletteIndex % palette.ornaments.length]));
      }
      if (this.fillerMesh.instanceColor) this.fillerMesh.instanceColor.needsUpdate = true;
    }
    this.keyLight.color.set(palette.key);
    this.fillLight.color.set(palette.fill);
    this.rimLight.color.set(palette.rim);
    this.starLight.color.set(palette.lightCore);
    this.coreGlowA.material.color.set(palette.fill);
    this.coreGlowB.material.color.set(palette.lightCore);
    const lightItem = this.heroItems.get('light');
    if (lightItem) {
      lightItem.material.emissive.set(palette.lightCore);
      lightItem.material.color.set(palette.lightCore);
      lightItem.glow.material.color.set(palette.lightCore);
    }
  }

  triggerSnowstorm() {
    this._stormUntil = this.time + 3.8;
  }

  triggerDance(duration = 6) {
    this._danceUntil = this.time + duration;
  }

  triggerCrownFlash() {
    this._crownFlash = 1;
  }

  setGoldSnow(enabled) {
    this._goldSnow = Boolean(enabled);
  }

  get pickableIds() {
    return Array.from(this.heroItems.keys());
  }

  /* ---------------- render loop ---------------- */

  update(dt, time) {
    this.time = time;
    const t = this.time;
    const quality = this.quality;

    if (this.snowMaterial) {
      this.snowMaterial.uniforms.uTime.value = t;
      if (t > this._stormUntil) this._stormUntil = -1;
      const stormTarget = this._stormUntil > 0 ? 1 : 0;
      this._storm += (stormTarget - this._storm) * (1 - Math.exp(-dt * (stormTarget ? 3.2 : 1.4)));
      this.snowMaterial.uniforms.uStorm.value = this._storm;
      this.snowMaterial.uniforms.uDensity.value =
        Math.max(quality.snow, this._storm > 0.05 ? 1 : 0) * (this.reducedMotion ? 0.7 : 1);
      this.snowMaterial.uniforms.uGold.value +=
        ((this._goldSnow ? 1 : 0) - this.snowMaterial.uniforms.uGold.value) * (1 - Math.exp(-dt * 2));
    }

    if (this.fairyMaterial) {
      this.fairyMaterial.uniforms.uTime.value = t;
      this.fairyMaterial.uniforms.uDensity.value = quality.density;
      this.fairyMaterial.uniforms.uPointScale.value = this._pointScale || this.fairyMaterial.uniforms.uPointScale.value;
    }
    if (this.floorSnow) this.floorSnow.material.uniforms.uTime.value = t;

    // Gentle life in the tree, with a stronger dance when the bell rings.
    const dancing = t < this._danceUntil;
    const amplitude = this.reducedMotion ? 0 : dancing ? 0.034 : 0.006;
    this.treeGroup.rotation.z = Math.sin(t * (dancing ? 4.2 : 0.55)) * amplitude;
    this.treeGroup.rotation.x = Math.sin(t * (dancing ? 3.3 : 0.37) + 0.8) * amplitude * 0.55;
    this.treeGroup.rotation.y = Math.sin(t * 0.24) * (this.reducedMotion ? 0 : 0.008);
    this.treeGroup.position.y = Math.abs(Math.sin(t * (dancing ? 3.1 : 0.42))) * (this.reducedMotion ? 0 : dancing ? 0.035 : 0.006);

    const fillPulse = 1 + Math.sin(t * 0.8) * 0.06;
    this.fillLight.intensity = 8 * fillPulse;
    this.starLight.intensity = (3.2 + Math.sin(t * 1.6) * 0.45) * (1 + this._crownFlash * 2.4);
    this.coreGlowA.material.opacity = 0.078 + Math.sin(t * 0.6) * 0.012;
    this.coreGlowB.material.opacity = 0.05 + Math.sin(t * 0.5 + 1.3) * 0.008;

    if (this._crownFlash > 0.001) {
      this._crownFlash += (0 - this._crownFlash) * (1 - Math.exp(-dt * 1.35));
    }

    // Ribbon tint follows the palette without changing the gradients.
    this._paletteTint.lerp(this._paletteTintTarget, 1 - Math.exp(-dt * 2.4));
    this.ribbonMaterial.color.copy(this._paletteTint);

    for (const item of this.heroItems.values()) {
      const active = item.visible;
      const targetHover = active && this.hoverId === item.id ? 1 : 0;
      item.hover += (targetHover - item.hover) * (1 - Math.exp(-dt * 10));

      let appearTarget = active ? 1 : 0;
      if (item.kind === 'envelope') appearTarget = active ? 1 : 0;
      item.appear += (appearTarget - item.appear) * (1 - Math.exp(-dt * 5.5));
      const appear = item.kind === 'envelope' ? item.appear : 1;

      if (item.kind === 'envelope') {
        item.baseScale = Math.max(0.0001, item.appear);
        item.group.visible = active && item.appear > 0.01;
      } else {
        item.baseScale = item.kind === 'gift' ? 1 : 1;
      }

      const bob = item.bob && !this.reducedMotion ? Math.sin(t * 0.9 + item.phase) * 0.016 : 0;
      if (item.kind !== 'envelope') {
        item.group.position.x = item.basePosition.x;
        item.group.position.z = item.basePosition.z;
      }
      item.group.position.y = item.basePosition.y + bob + (item.kind === 'envelope' ? Math.sin(t * 0.8 + item.phase) * 0.028 : 0);

      const hoverScale = 1 + item.hover * 0.11;
      item.group.scale.setScalar(Math.max(0.0001, item.baseScale * appear * hoverScale));
      if (item.kind === 'gift') {
        item.open += (item.openTarget - item.open) * (1 - Math.exp(-dt * 7));
        item.lidGroup.position.y = item.lidBaseY + item.open * 0.26 + Math.sin(item.open * Math.PI) * 0.07;
        item.lidGroup.rotation.z = -item.open * 0.45;
        item.lidGroup.rotation.x = item.open * 0.12;
        item.group.rotation.y = item.baseRotation.y + item.open * 0.06;
      }

      const pulse = 0.84 + 0.16 * Math.sin(t * 1.55 + item.phase);
      const foundBoost = item.found ? 1.12 : 1;
      item.glow.material.opacity = item.baseGlowOpacity * pulse * foundBoost * appear * (0.72 + item.hover * 0.52);
      if (item.kind === 'star') {
        // Turn the star toward the viewer while keeping it physically attached
        // to the tree, so its silhouette stays a star at every orbit angle.
        item.starGroup.getWorldPosition(this._starWorld);
        const cameraAngle = Math.atan2(
          this.camera.position.x - this._starWorld.x,
          this.camera.position.z - this._starWorld.z,
        );
        item.starGroup.rotation.y = cameraAngle - this.treeGroup.rotation.y + Math.sin(t * 0.5) * 0.08;
        item.mesh.rotation.z = Math.sin(t * 0.55) * 0.025;
        item.halo.rotation.z = t * 0.16;
        item.halo2.rotation.z = -t * 0.11 + 0.4;
        item.mesh.material.emissiveIntensity = 0.42 + Math.sin(t * 1.3) * 0.07 + this._crownFlash * 1.5;
      }
      if (item.kind === 'light') {
        item.mesh.rotation.y = t * 0.35;
        item.ringA.rotation.z = t * 0.4;
        item.ringB.rotation.x = t * 0.32;
      }
      if (item.kind === 'globe' && item.snow) item.snow.rotation.y = t * 0.12;
    }

    if (this.fairyLights) this.fairyLights.rotation.y = Math.sin(t * 0.15) * 0.004;
  }

  render(dt, time) {
    this.update(dt, time);
    this.composer.render(dt);
  }
}
