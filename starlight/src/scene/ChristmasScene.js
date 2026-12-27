import {midwinter} from './Midwinter.js';
import {optics} from './Optics.js';
import {fir} from './Fir.js';
import {solstice} from './Solstice.js';
import {yuletide} from './Yuletide.js';
import {charms} from './Charms.js';
import {festival} from './Festival.js';
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { buildPetals } from './Petals.js';
import { buildWinter } from './Winter.js';
import { silk } from './Silk.js';
import { cosmosBurst } from './CosmosBurst.js';
import { skyFireworks } from './SkyFireworks.js';

const TAU = Math.PI * 2;

export const TREE = Object.freeze({
  baseY: 0.62,
  height: 4.7,
  baseRadius: 1.95,
  starY: 5.51,
});

export const FRAME = Object.freeze({
  targetY: 2.83,
  radiusX: 2.7,
  radiusY: 3.44,
});

export const QUALITY_PRESETS = Object.freeze({
  high: { dpr: 2, bloom: true, bloomScale: 1, bloomRadius: 0.54, snow: 1, density: 1 },
  tablet: { dpr: 1.65, bloom: true, bloomScale: 0.8, bloomRadius: 0.50, snow: 0.94, density: 0.92 },
  medium: { dpr: 1.45, bloom: true, bloomScale: 0.5, bloomRadius: 0.42, snow: 0.80, density: 0.80 },
  low: { dpr: 1, bloom: false, bloomScale: 0.5, bloomRadius: 0.36, snow: 0.52, density: 0.52 },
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
  { angle: 0.88, radius: 2.47, w: 0.64, h: 0.54, d: 0.64, color: '#154234', lid: '#1e5745' },
  { angle: 2.26, radius: 2.47, w: 0.58, h: 0.7, d: 0.58, color: '#7b1227', lid: '#961932' },
  { angle: 5.07, radius: 2.55, w: 0.6, h: 0.46, d: 0.6, color: '#f2e4cf', lid: '#faf0e0' },
];

// Curated theme-matched ornament palettes (eliminates plastic neon pink in Classic Green & Star Diamond)
const THEME_ORNAMENTS = Object.freeze([
  // 0: 樱雪 (refined dusty rose + burgundy + champagne gold)
  {
    balls: ['#961c42', '#d4869e', '#7e1a3d', '#543262', '#b33858', '#e5b880', '#d89ab0'],
    ballEmissive: '#6e1636',
    heart: '#a81845',
    heartEmissive: '#6d0c2d',
    globeTree: '#c97896',
    globeEmissive: '#611b35',
    gifts: [
      { body: '#c46688', lid: '#d67c9c', ribbon: '#f0c878' },
      { body: '#6e1a3c', lid: '#88244b', ribbon: '#f2cb84' },
      { body: '#f5e4d7', lid: '#fdf2e9', ribbon: '#a81c45' },
    ],
    fillers: ['#c96d8c', '#e6b87d', '#9e264a', '#eed3d8'],
    lights: ['#ffdcc8', '#f5bdd2', '#fff0d8'],
  },
  // 1: 鎏金 (burnished amber + antique brass + warm champagne)
  {
    balls: ['#d89e48', '#8f4716', '#f0ca82', '#6e2318', '#c68232', '#f4dec0', '#a65c1d'],
    ballEmissive: '#783c0c',
    heart: '#a43018',
    heartEmissive: '#641808',
    globeTree: '#c9974c',
    globeEmissive: '#59360c',
    gifts: [
      { body: '#8c4418', lid: '#a65422', ribbon: '#f5cf84' },
      { body: '#4a1d14', lid: '#63281c', ribbon: '#f0c474' },
      { body: '#f5e7d2', lid: '#fff3e2', ribbon: '#b87628' },
    ],
    fillers: ['#e6b668', '#c27b2e', '#f5dfc0', '#8f3b16'],
    lights: ['#ffe0a8', '#fff0ce', '#ffc98a'],
  },
  // 2: 焰火 (midnight indigo + violet crystal + champagne star)
  {
    balls: ['#2c4a8c', '#6b48a8', '#e2b878', '#22667a', '#8c3b6e', '#c8d6f5', '#4c5eb5'],
    ballEmissive: '#222b66',
    heart: '#7b3578',
    heartEmissive: '#471848',
    globeTree: '#4f88a8',
    globeEmissive: '#1e3c54',
    gifts: [
      { body: '#233c6e', lid: '#2f4e8c', ribbon: '#ebd09a' },
      { body: '#4c2868', lid: '#623685', ribbon: '#f0cc86' },
      { body: '#e5ecf8', lid: '#f2f6ff', ribbon: '#3b589c' },
    ],
    fillers: ['#7b8ee0', '#a486e6', '#e6c286', '#72c8d8'],
    lights: ['#d6e4ff', '#ffe2b4', '#c9bfff'],
  },
  // 3: 经典绿 (luxurious burgundy + champagne gold + antique bronze + ivory — ZERO Barbie pink!)
  {
    balls: ['#8c1124', '#e0b36a', '#680d1d', '#f0e2cc', '#c78d42', '#9e192a', '#e8ca92'],
    ballEmissive: '#4e0c12',
    heart: '#8f0f24',
    heartEmissive: '#520712',
    globeTree: '#1e5b3c',
    globeEmissive: '#0c2c1c',
    gifts: [
      { body: '#154234', lid: '#1f5946', ribbon: '#ecc072' },
      { body: '#7c1226', lid: '#961932', ribbon: '#f0c87c' },
      { body: '#f2e4cf', lid: '#faf0e0', ribbon: '#941628' },
    ],
    fillers: ['#8f111e', '#e2b56c', '#c48a3f', '#6b0a16', '#f2e4d0'],
    lights: ['#ffe0a4', '#fff0ce', '#ffc778'],
  },
  // 4: 星钻 (glacial sapphire + silver frost + soft lavender + champagne frost)
  {
    balls: ['#b8cff8', '#e6eeff', '#c2bbf0', '#ecd5aa', '#99b8f0', '#dfe8ff', '#d0c8f5'],
    ballEmissive: '#283668',
    heart: '#a4bef8',
    heartEmissive: '#344680',
    globeTree: '#c8dcff',
    globeEmissive: '#3a4f86',
    gifts: [
      { body: '#1c2b52', lid: '#273a6b', ribbon: '#dce8ff' },
      { body: '#2e2450', lid: '#3d3068', ribbon: '#eed4a2' },
      { body: '#dde6f8', lid: '#edf3ff', ribbon: '#7c96d6' },
    ],
    fillers: ['#c8dcff', '#e8eeff', '#c9bff2', '#ebd4a6'],
    lights: ['#d8e6ff', '#f2f6ff', '#ffe2b6'],
  },
]);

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
    this.scene.environmentIntensity = 0.62;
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

    this.floorLight = new THREE.PointLight('#ffb472', 1.3, 8, 2);
    this.floorLight.position.set(2.8, 1.0, 3.1);
    this.scene.add(this.floorLight);

    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    // True HDR Selective Bloom: high threshold (0.87) keeps dark emerald needles & sapphire core crisp while haloing bright highlights
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.24, 0.54, 0.87);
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

    this.progress = 0;
    this.scatter = 0;
    this.festival = festival(this);
    this.wind=0;
    this.winter = buildWinter(this);
    this.solstice=solstice(this);this.midwinter=midwinter(this);this.prism=optics(this);this.fir=fir(this);
    this.petals = buildPetals(this);
    this.silk = silk(this);
    this.cosmos = cosmosBurst(this);
    this.fireworks = skyFireworks(this);
    this._createFairyLights();
    this._createFillerBaubles();
    this._createHeroObjects();
    this.charms=charms(this);this.charms(0,0);
    this.yuletide=yuletide(this);
    // Ribbed velvet planter below the flowers, with rolled brass edges.
    const stand = this.stand = new THREE.Group();
    this.world.add(stand);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(.85,.68,.84,96),
      new THREE.MeshStandardMaterial({color:0x332441,roughness:.69}));
    base.position.y=.42;
    stand.add(base);
    for(const y of [.035,.095,.44,.48]){
      const rim=new THREE.Mesh(new THREE.TorusGeometry(.685+y*.202,.016,8,96),this.gilt);
      rim.position.y=y;
      rim.rotation.x=Math.PI/2;
      stand.add(rim);
    }
    const shade = new THREE.Mesh(new THREE.PlaneGeometry(5.7,5.7),
      new THREE.MeshBasicMaterial({map:this.shadowTexture,transparent:true,depthWrite:false}));
    shade.rotation.x=-Math.PI/2;
    shade.position.y=.004;
    stand.add(shade);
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
          size: 0.025 + rng() * 0.035,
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
          gl_PointSize = aSize * uPointScale / max(1.0, -mv.z) * (1.25 + 0.55 * tw) * present;
          vColor = color;
          vTwinkle = tw;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        varying float vTwinkle;
        void main() {
          vec2 uv = abs(gl_PointCoord - .5);
          float d = length(uv)*1.58;
          float a = 1.-smoothstep(.015,.5,d);
          a = pow(a, 1.15) + .31 * pow(vTwinkle, 4.) * exp(-80.*min(uv.x,uv.y)-5.*d);
          gl_FragColor = vec4(vColor * (.65 + vTwinkle * .66), a * 0.95);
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
    const pearlCount = 173;
    const geometry = new THREE.SphereGeometry(1, 22, 16);
    const material = new THREE.MeshPhysicalMaterial({
      roughness: 0.083,
      metalness: 0.50,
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
      const t = .055+.84*(1-Math.sqrt(1-rng()));
      const angle = rng() * TAU;
      const extra = 0.29 + rng() * 0.11;
      const p = surfacePoint(t, angle, extra);
      const radius = .031 + rng()**2 * .057;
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
      const p = surfacePoint(t, angle, 0.33 + rng() * 0.11);
      dummy.position.copy(p.position);
      dummy.scale.setScalar(0.028 + rng() * 0.032);
      dummy.updateMatrix();
      goldMesh.setMatrixAt(i, dummy.matrix);
    }
    goldMesh.instanceMatrix.needsUpdate = true;
    this.goldMesh=goldMesh;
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
    this.gilt = new THREE.MeshStandardMaterial({
      color: '#ffbe5c', metalness: 0.86, roughness: 0.19, envMapIntensity: 2.6,
      emissive: '#8a4108', emissiveIntensity: 0.12, side: THREE.DoubleSide,
    });
    this._createHeroStar();
    BALL_LAYOUT.forEach((layout, i) => this._createHeroBall(i, layout));
    this._createHeroHeart();
    this._createHeroGlobe();
    this._createHeroLightBall();
    GIFT_LAYOUT.forEach((layout, i) => this._createHeroGift(i, layout));
    this._createHeroBell();
    this._createHeroEnvelope();
  }

  // Shared procedural foil mask (built once per UV layout instead of 10 heavy 1024x512 scans).
  // Allows dynamic per-theme ornament recoloring while preserving gleaming gold foil filigree.
  _getFoilMaps(sphere = false) {
    const key = sphere ? '_foilSphere' : '_foilBox';
    if (this[key]) return this[key];
    const w = 512, h = 256;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.6;
    function motif(x, y, r) {
      ctx.beginPath();
      for (let n = 0; n < 8; n++) {
        const a = (n * Math.PI) / 4;
        const d = n % 2 ? r * 0.24 : r;
        ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
      }
      ctx.fill();
    }
    if (sphere) {
      for (const y of [50, 56, 200, 206]) ctx.fillRect(0, y, w, 2.5);
      for (const y of [63, 193]) {
        for (let x = 0; x < w; x += 64) {
          ctx.beginPath();
          ctx.arc(x + 32, y, 32, y < 128 ? 0 : Math.PI, y < 128 ? Math.PI : TAU);
          ctx.stroke();
          motif(x, y < 128 ? 90 : 166, 12.5);
        }
      }
      for (let x = 32; x < w; x += 64) {
        motif(x, 128, 29);
        motif(x - 32, 128, 6);
      }
    } else {
      for (let y = 16; y < h; y += 32) {
        for (let x = (y % 64) + 16; x <= w; x += 64) motif(x, y, 7);
      }
    }
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = w;
    maskCanvas.height = h;
    const m = maskCanvas.getContext('2d');
    const goldCanvas = document.createElement('canvas');
    goldCanvas.width = w;
    goldCanvas.height = h;
    const gctx = goldCanvas.getContext('2d');
    const src = ctx.getImageData(0, 0, w, h);
    const mImg = m.createImageData(w, h);
    const gImg = gctx.createImageData(w, h);
    for (let i = 0; i < src.data.length; i += 4) {
      const f = src.data[i] / 255;
      // R=bump, G=roughness (low on foil, higher on enamel/paper), B=metalness (high on foil)
      mImg.data[i] = Math.round(24 + 220 * f);
      mImg.data[i + 1] = Math.round(255 - 168 * f);
      mImg.data[i + 2] = Math.round((sphere ? 102 : 16) + (255 - (sphere ? 102 : 16)) * f);
      mImg.data[i + 3] = 255;
      // Emissive gold filigree highlights
      gImg.data[i] = Math.round(255 * f);
      gImg.data[i + 1] = Math.round(205 * f);
      gImg.data[i + 2] = Math.round(122 * f);
      gImg.data[i + 3] = 255;
    }
    m.putImageData(mImg, 0, 0);
    gctx.putImageData(gImg, 0, 0);
    const maskTex = new THREE.CanvasTexture(maskCanvas);
    const foilEmissive = new THREE.CanvasTexture(goldCanvas);
    foilEmissive.colorSpace = THREE.SRGBColorSpace;
    this[key] = { maskTex, foilEmissive };
    return this[key];
  }

  _foil(material, base, sphere = false) {
    const { maskTex, foilEmissive } = this._getFoilMaps(sphere);
    material.color.set(base);
    material.metalnessMap = material.roughnessMap = maskTex;
    material.bumpMap = maskTex;
    material.bumpScale = 0.0012;
    material.emissiveMap = foilEmissive;
    material.emissive.set('#f5c97a');
    material.emissiveIntensity = sphere ? 0.36 : 0.24;
    material.metalness = 0.86;
    material.roughness = sphere ? 0.20 : 0.52;
  }

  _thread(group) {
    const { x, z } = group.position;
    const inward = new THREE.Vector3(-x, 0, -z).normalize();
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.18, 0),
      new THREE.Vector3(0, 0.34, 0),
      inward.clone().multiplyScalar(0.24).setY(0.43),
      inward.multiplyScalar(0.75).setY(0.47),
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.005, 6), this.gilt));
  }

  _createHeroStar() {
    const group = new THREE.Group();
    group.position.set(0, TREE.starY, 0);
    const starGroup = new THREE.Group();
    group.add(starGroup);
    const verts = [], colors = [];
    const point = (i, scale, z) => {
      const a = Math.PI / 2 + i * TAU / 10;
      const r = (i % 2 ? 0.154 : 0.365) * scale;
      return [r * Math.cos(a), r * Math.sin(a), z];
    };
    // A chased raised rim surrounds ten alternating repoussé facets.
    const profile = [[1, 0], [0.965, 0.023], [0.89, 0.016], [0.865, 0.029],
      [0.84, 0.026], [0.38, 0.113], [0.36, 0.122], [0, 0.177]];
    for (const face of [1, -1]) {
      for (let i = 0; i < 10; i++) {
        for (let j = 1; j < profile.length; j++) {
          const at = (k, n) => point(k, profile[n][0], face * profile[n][1]);
          const a = at(i, j-1), b = at(i+1, j-1), c = at(i+1, j), d = at(i, j);
          verts.push(...a, ...b, ...c, ...a, ...c, ...d);
          const color = new THREE.Color(j % 2 ? (i % 2 ? '#ffb542' : '#ffdf8d') : '#b2631e');
          for (let k = 0; k < 6; k++) colors.push(...color.toArray());
        }
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.computeVertexNormals();
    const material = this.gilt.clone();
    material.vertexColors = true;
    material.color.set('#ffffff');
    material.emissive.set('#efa949');material.metalness=.45;material.roughness=.125;material.clearcoat=1;
    const starMesh = new THREE.Mesh(geometry, material);
    starGroup.add(starMesh);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.042, 0.3, 12), this.gilt);
    stem.position.y = -0.28;
    group.add(stem);
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.061, 0.008, 8, 36), this.gilt);
    halo.position.z = 0.16;
    const halo2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.057),
      new THREE.MeshStandardMaterial({ color: '#db164d', metalness: 0.47, roughness: 0.11 }));
    halo2.position.z = 0.173;
    starMesh.add(halo, halo2);

    const item = this._addHero('star', group, {
      hitRadius: 0.46,
      glowScale: 1.4,
      glowColor: '#ffc78e',
      glowOpacity: 0.23,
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
      envMapIntensity: 1.8,
    });
    this._foil(material, ['#97133e','#ffb7c3','#a2194a','#543262','#972338','#ffadbe'][index % 6], true);
    material.roughness=.095;material.metalness=.42;material.clearcoat=1;
    this._thread(group);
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
      color: '#ff9abc',transparent:true,opacity:.84,ior:1.5,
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
    this._thread(group);
    const points = [];
    const indices = [];
    // Bulging heart-shaped cabochon, polished on both sides.
    const rings = 24, steps = 64;
    for (let j = 0; j <= rings; j++) {
      const v = Math.PI * j / rings;
      for (let i = 0; i < steps; i++) {
        const a = i * TAU / steps;
        const x = 16 * Math.sin(a) ** 3;
        const y = 13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a)+2;
        points.push(x * Math.sin(v) * 0.014, y * Math.sin(v) * 0.014, Math.cos(v)*0.135);
        if (j) {
          const p = j*steps + i, q = j*steps + (i+1)%steps;
          indices.push(p, q, q-steps, p, q-steps, p-steps);
        }
      }
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    geom.setIndex(indices);
    geom.computeVertexNormals();
    material.side = THREE.DoubleSide;
    material.color.set('#c60b41');
    material.metalness = 0.4;
    const heart = new THREE.Mesh(geom, material);
    orient.add(heart);
    const outline = [];
    for (let i = 0; i < steps; i++)
      outline.push(new THREE.Vector3().fromArray(points, 3*(steps*rings/2+i)));
    orient.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(outline, true), 80, 0.011, 8, true), this.gilt));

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

    this._thread(group);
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
    for (let i = 1; i <= 2; i++) {
      const tier = miniTree.clone();
      tier.scale.setScalar(1 + i*0.25);
      tier.scale.y = 0.6;
      tier.position.y = -0.028 * i;
      group.add(tier);
    }
    const snowCap = new THREE.Mesh(new THREE.SphereGeometry(0.12, 24, 12), new THREE.MeshStandardMaterial({color:'#fff1f3'}));
    snowCap.scale.y = 0.32;
    snowCap.position.y = -0.13;
    group.add(snowCap);
    const tip = new THREE.Mesh(new THREE.OctahedronGeometry(0.026), this.gilt);
    tip.position.y = 0.088;
    group.add(tip);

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
    item.treeMaterial = miniTree.material;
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
      emissiveIntensity: .035,
      envMapIntensity: 1.4,
    });
    this._thread(group);
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.117, 0), material);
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
    shellMaterial.clearcoat = 0.16;
    shellMaterial.sheen = .12;
    shellMaterial.envMapIntensity = .42;
    shellMaterial.roughness = .63;
    const lidMaterial = shellMaterial.clone();
    this._foil(shellMaterial, layout.color);
    lidMaterial.color.set(layout.lid);

    const body = new THREE.Mesh(
      new RoundedBoxGeometry(layout.w, layout.h, layout.d, 3, 0.016),
      shellMaterial,
    );
    // Contact shading under the overhanging lid and at the foot of the box.
    const pos = body.geometry.attributes.position;
    const tones = [];
    for (let i=0; i<pos.count; i++) {
      const height = pos.getY(i)/layout.h + .5;
      const ao = .86 - .34*Math.exp(-height*9) - .55*Math.exp((height-1)*16);
      tones.push(ao,ao,ao);
    }
    body.geometry.setAttribute('color',new THREE.Float32BufferAttribute(tones,3));
    shellMaterial.vertexColors = true;
    group.add(body);

    const lidGroup = new THREE.Group();
    lidGroup.position.y = layout.h / 2 + 0.022;
    const lidMesh = new THREE.Mesh(
      new RoundedBoxGeometry(layout.w + 0.035, 0.085, layout.d + 0.035, 3, 0.012),
      lidMaterial,
    );
    lidGroup.add(lidMesh);
    const satin = this.gilt.clone();
    satin.color.set(['#ffcc75', '#ffc980', '#bf204f'][index]);
    satin.metalness = 0.77;
    satin.side = THREE.DoubleSide;
    satin.roughness = 0.28;
    const { w, d, h } = layout;
    for (const isLid of [false, true]) {
      const margin = isLid ? 0.044 : 0.008;
      const height = isLid ? 0.094 : h;
      const parent = isLid ? lidGroup : group;
      parent.add(
        new THREE.Mesh(new RoundedBoxGeometry(w + margin, height, 0.092, 2, 0.01), satin),
        new THREE.Mesh(new RoundedBoxGeometry(0.092, height + 0.003, d + margin, 2, 0.01), satin)
      );
    }
    const piping = new THREE.Mesh(new RoundedBoxGeometry(w+0.036, 0.009, d+0.036, 2, 0.004), this.gilt);
    piping.position.y = -0.028;
    lidGroup.add(piping);
    const bowGroup = new THREE.Group();
    bowGroup.rotation.y = 0.25;
    lidGroup.add(bowGroup);
    for (const side of [-1, 1]) {
      const ribbon = new THREE.PlaneGeometry(1, 1, 40, 6);
      const pos = ribbon.attributes.position;
      for (let j = 0; j < pos.count; j++) {
        const a = (pos.getX(j) + 0.5) * TAU;
        const t = pos.getY(j), u = 0.5 - 0.5*Math.cos(a);
        pos.setXYZ(j, side*(0.22*u + t*t*0.018), 0.084+0.063*u+0.053*Math.sin(a)+t*t*0.03,
          t*(0.045+0.092*u)+0.024*Math.sin(a));
      }
      ribbon.computeVertexNormals();
      bowGroup.add(new THREE.Mesh(ribbon, satin));
      const tail = new THREE.PlaneGeometry(1, 1, 16, 4);
      const v = tail.attributes.position;
      for (let j = 0; j < v.count; j++) {
        const t = v.getY(j), u = v.getX(j)+0.5;
        const l = u*(0.24+0.09*Math.abs(t));
        v.setXYZ(j, side*(0.57*l+t*0.075), 0.058+0.018*Math.sin(6*u)+0.023*u+t*t*0.026, 0.8*l-t*0.048);
      }
      tail.computeVertexNormals();
      bowGroup.add(new THREE.Mesh(tail, satin));
    }
    const knot = new THREE.Mesh(new RoundedBoxGeometry(0.083, 0.085, 0.103, 3, 0.026), satin);
    knot.position.y = 0.098;
    bowGroup.add(knot);
    group.add(lidGroup);
    // A soft contact shadow anchors each box on the dais.
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(layout.w * 3.35, layout.d * 3.35),
      new THREE.MeshBasicMaterial({
        map: this.shadowTexture,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -h/2 + 0.011;
    shadow.renderOrder = -3;
    const contact = shadow.clone();
    contact.scale.setScalar(.68);
    group.add(contact);
    group.add(shadow);

    const item = this._addHero(`gift-${index}`, group, {
      parent: this.world,
      hitRadius: Math.max(layout.w, layout.h, layout.d) * 0.65,
      glowScale: Math.max(layout.w, layout.h) * 2.15,
      glowColor: index === 1 ? '#ffcf9e' : '#ff8eb7',
      glowOpacity: 0.06,
      label: `礼物盒 ${index + 1}`,
      kind: 'gift',
      bob: false,
    });
    item.lidGroup = lidGroup;
    item.lidBaseY = lidGroup.position.y;
    item.open = 0;
    item.openTarget = 0;
    item.index = index;
    item.shellMaterial = shellMaterial;
    item.lidMaterial = lidMaterial;
    item.ribbonMaterial = satin;
  }

  _createHeroBell() {
    const angle = 4.74;
    const radius = 2.32;
    const group = new THREE.Group();
    group.position.set(Math.cos(angle) * radius, 1.02, Math.sin(angle) * radius);
    const material = this.gilt.clone();
    material.roughness = 0.14;
    material.envMapIntensity = 3.2;
    const profile = [
      [0.178,-0.116], [0.198,-0.12], [0.205,-0.11], [0.205,-0.099],
      [0.18,-0.081], [0.154,-0.04], [0.14,0.01], [0.128,0.119],
      [0.119,0.148], [0.101,0.171], [0.073,0.191], [0.04,0.201], [0,0.205],
    ].map(([x,y]) => new THREE.Vector2(x,y));
    const bell = new THREE.Mesh(new THREE.LatheGeometry(profile, 64), material);
    bell.rotation.z = 0.21;
    group.add(bell);
    for (const [r, y] of [[0.203,-0.109],[0.17,-0.068],[0.151,-0.022],[0.134,0.097]]) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006, 8, 56), this.gilt);
      rim.position.y = y;
      rim.rotation.x = Math.PI/2;
      bell.add(rim);
    }
    const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.053, 24, 16), material);
    clapper.position.y = -0.131;
    bell.add(clapper);
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.011, 8, 24), material);
    loop.position.y = 0.228;
    bell.add(loop);
    this._thread(group);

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

  /* ---------------- display quality ---------------- */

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
    if (this.width > 1) this.resize(this.width, this.height);
  }

  setReducedMotion(value) {
    this.reducedMotion = Boolean(value);
    this.bloomPass.enabled = this.quality.bloom && !this.reducedMotion;
  }

  resize(width, height) {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    const aspect = this.width / this.height;
    this.camera.aspect = aspect;

    // Smooth continuous multi-device framing across Phone Portrait (~0.46), iPad Portrait (~0.70),
    // Square Desktop (~1.15), iPad Landscape (~1.44), and Widescreen Desktop (~1.60+).
    const tTabletP = THREE.MathUtils.smoothstep(aspect, 0.46, 0.72);
    const tDesk = THREE.MathUtils.smoothstep(aspect, 0.72, 1.25);
    const tWide = THREE.MathUtils.smoothstep(aspect, 1.25, 1.68);

    const slender = THREE.MathUtils.lerp(
      THREE.MathUtils.lerp(0.645, 0.875, tTabletP),
      THREE.MathUtils.lerp(0.975, 1.015, tWide),
      tDesk,
    );
    this.world.scale.set(slender * 0.96, 1, slender * 0.96);
    this.treeGroup.scale.y = THREE.MathUtils.lerp(1.11, 1.09, tDesk);

    const fovNarrow = this.height < 720 ? 37.8 : 35.4;
    this.camera.fov = THREE.MathUtils.lerp(
      THREE.MathUtils.lerp(fovNarrow, 34.4, tTabletP),
      THREE.MathUtils.lerp(35.8, 34.6, tWide),
      tDesk,
    );
    this.camera.updateProjectionMatrix();

    this.framing = {
      pull: THREE.MathUtils.lerp(
        THREE.MathUtils.lerp(1.035, 0.945, tTabletP),
        THREE.MathUtils.lerp(1.025, 0.995, tWide),
        tDesk,
      ),
      dropY: THREE.MathUtils.lerp(
        THREE.MathUtils.lerp(2.38, 2.48, tTabletP),
        THREE.MathUtils.lerp(2.50, 2.54, tWide),
        tDesk,
      ),
      lookShift: THREE.MathUtils.lerp(
        THREE.MathUtils.lerp(-0.18, -0.08, tTabletP),
        THREE.MathUtils.lerp(-0.12, -0.10, tWide),
        tDesk,
      ),
      greenDropExtra: THREE.MathUtils.lerp(0.68, 0.86, tDesk),
      greenLookExtra: THREE.MathUtils.lerp(0.30, 0.36, tDesk),
      scatterPull: THREE.MathUtils.lerp(
        THREE.MathUtils.lerp(1.00, 0.96, tTabletP),
        THREE.MathUtils.lerp(1.08, 1.06, tWide),
        tDesk,
      ),
    };

    this.renderer.setSize(this.width, this.height, false);
    this.composer.setSize(this.width, this.height);
    if (this.bloomPass) {
      const bs = this.quality.bloomScale ?? 1;
      this.bloomPass.setSize(
        Math.max(1, Math.round(this.width * bs)),
        Math.max(1, Math.round(this.height * bs)),
      );
      this.bloomPass.radius = this.quality.bloomRadius ?? 0.50;
    }
    const buffer = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    const pointScale = buffer.y / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov) / 2));
    this._pointScale = pointScale;
    if (this.fairyMaterial) this.fairyMaterial.uniforms.uPointScale.value = pointScale;
  }

  setCosmosPhotos(photos, captions = []) {
    this.cosmos?.setPhotos(photos, captions);
  }

  setCosmosCardPhoto(index, src, caption) {
    return this.cosmos?.setCardPhoto(index, src, caption) ?? Promise.resolve(null);
  }

  setCosmosParallax(nx, ny) {
    this.cosmos?.setParallaxTarget(nx, ny);
  }

  setCosmosHover(index) {
    this.cosmos?.setHoverPolaroid(index);
  }

  pickCosmosPolaroid(clientX, clientY, width = window.innerWidth, height = window.innerHeight) {
    if (!this.cosmos || this.scatter < 0.32 || this.cityFocus) return null;
    this.ndc.set((clientX / width) * 2 - 1, -((clientY / height) * 2 - 1));
    this.camera.updateMatrixWorld();
    this.raycaster.setFromCamera(this.ndc, this.camera);
    return this.cosmos.pickPolaroid(this.raycaster);
  }

  pickCosmosObject(clientX, clientY, width = window.innerWidth, height = window.innerHeight) {
    if (!this.cosmos || this.scatter < 0.32 || this.cityFocus) return null;
    this.ndc.set((clientX / width) * 2 - 1, -((clientY / height) * 2 - 1));
    this.camera.updateMatrixWorld();
    this.raycaster.setFromCamera(this.ndc, this.camera);
    return this.cosmos.pickObject(this.raycaster);
  }

  pulseCosmosPolaroid(index, worldPos) {
    this.cosmos?.pulsePolaroid(index);
    if (worldPos) {
      const hex = this.theme === 4 ? '#cce2ff' : '#ffe0a6';
      this.fireworks?.burst(worldPos, hex, 0.44);
    }
  }

  pulseCosmosObject(hit) {
    if (!hit) return;
    this.cosmos?.pulseObject(hit.kind, hit.batchIdx, hit.index);
    if (hit.worldPos) {
      this.fireworks?.burst(hit.worldPos, hit.color || '#ffe2a6', hit.kind === 'gift' ? 0.56 : 0.42);
    }
  }

  burstAtWorld(worldPos, colorHex = '#ffe2a6', scale = 0.42) {
    if (!worldPos) return;
    this.fireworks?.burst(worldPos, colorHex, scale);
  }

  pulseOrnament(id) {
    const item = this.heroItems.get(id);
    if (!item || !item.group.visible) return;
    item.clickPulse = 1;
    item.group.getWorldPosition(this.tmpVec);
    const hex =
      item.kind === 'star'
        ? '#fff2c2'
        : item.kind === 'gift'
          ? '#ffd48a'
          : item.kind === 'heart'
            ? '#ffb2ce'
            : this.theme === 4
              ? '#cce0ff'
              : '#ffe0a4';
    this.fireworks?.burst(this.tmpVec, hex, item.kind === 'star' ? 0.62 : item.kind === 'gift' ? 0.52 : 0.38);
  }

  launchFirework(clientX, clientY, width = window.innerWidth, height = window.innerHeight) {
    if (!this.fireworks) return null;
    const w = Math.max(1, width);
    const h = Math.max(1, height);
    const nx = (clientX / w) * 2 - 1;
    const ny = -((clientY / h) * 2 - 1);
    this.ndc.set(nx, ny);
    this.camera.updateMatrixWorld();
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const camDist = this.camera.position.length();
    const depthFactor = this.scatter > 0.35 ? 0.92 + Math.random() * 0.22 : 0.96 + Math.random() * 0.24;
    const dist = THREE.MathUtils.clamp(camDist * depthFactor, 7.5, 18.5);
    const worldPos = this.raycaster.ray.origin.clone().addScaledVector(this.raycaster.ray.direction, dist);
    worldPos.y = Math.max(1.15, worldPos.y);
    const scale = THREE.MathUtils.clamp(dist / 12.2, 0.82, 1.25);
    this.fireworks.launch(worldPos, { scale });
    return { worldPos, x: clientX, y: clientY, pan: THREE.MathUtils.clamp(nx * 0.72, -0.75, 0.75) };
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
    if(this.scatter>.1)return null;
    this.ndc.set((clientX / width) * 2 - 1, -((clientY / height) * 2 - 1));
    this.camera.updateMatrixWorld();
    this.raycaster.setFromCamera(this.ndc, this.camera);
    let best = null;
    let bestDistance = Infinity;
    for (const item of this.heroItems.values()) {
      if (!item.visible || !item.group.visible || !this._isFacingCamera(item)) continue;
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
    const themeIdx = Math.max(0, Math.min(THEME_ORNAMENTS.length - 1, this.theme ?? 4));
    const themeCfg = THEME_ORNAMENTS[themeIdx];
    item.material.emissive.set(found ? '#ffd282' : '#f5c97a');
    item.material.emissiveIntensity = found ? 0.68 : 0.36;
    item.glow.material.color.set(found ? '#ffd38a' : themeCfg.lights[0]);
    item.baseGlowOpacity = found ? 0.52 : 0.30;
  }

  _applyThemeOrnaments(themeIndex) {
    const idx = Math.max(0, Math.min(THEME_ORNAMENTS.length - 1, Number(themeIndex) || 0));
    const cfg = THEME_ORNAMENTS[idx];
    for (let i = 0; i < BALL_LAYOUT.length; i += 1) {
      const item = this.heroItems.get(`ball-${i}`);
      if (!item) continue;
      item.material.color.set(cfg.balls[i % cfg.balls.length]);
      item.material.sheenColor.set(idx === 3 ? '#ffe8c4' : idx === 4 ? '#dce8ff' : '#ffd8e4');
      if (!item.found) {
        item.glow.material.color.set(cfg.lights[i % cfg.lights.length]);
      }
    }
    const heart = this.heroItems.get('heart');
    if (heart?.material) {
      const solidWine = idx === 3 || idx === 1;
      heart.material.color.set(idx === 3 ? '#74081a' : idx === 1 ? '#8a1e12' : cfg.heart);
      heart.material.emissive.set(idx === 3 ? '#2c0309' : idx === 1 ? '#360a04' : cfg.heartEmissive);
      heart.material.emissiveIntensity = solidWine ? 0.22 : 0.42;
      heart.material.transparent = !solidWine;
      heart.material.opacity = solidWine ? 1.0 : 0.84;
      heart.material.sheen = solidWine ? 0.35 : 0.8;
      heart.material.sheenColor.set(idx === 3 ? '#e4a282' : idx === 1 ? '#f2c896' : idx === 4 ? '#dce8ff' : '#ffd3e2');
      heart.material.needsUpdate = true;
      heart.glow.material.color.set(cfg.lights[0]);
    }
    const globe = this.heroItems.get('globe');
    if (globe?.treeMaterial) {
      globe.treeMaterial.color.set(cfg.globeTree);
      globe.treeMaterial.emissive.set(cfg.globeEmissive);
      globe.glow.material.color.set(cfg.lights[1]);
    }
    for (let i = 0; i < GIFT_LAYOUT.length; i += 1) {
      const gItem = this.heroItems.get(`gift-${i}`);
      const gStyle = cfg.gifts[i % cfg.gifts.length];
      if (!gItem || !gStyle) continue;
      gItem.shellMaterial?.color.set(gStyle.body);
      gItem.lidMaterial?.color.set(gStyle.lid);
      gItem.ribbonMaterial?.color.set(gStyle.ribbon);
      gItem.glow.material.color.set(cfg.lights[0]);
    }
  }

  /** Pre-compile all scene shaders & upload GPU VBOs into a tiny offscreen target while hidden on cover. */
  warmUp() {
    if (this._warmedUp || !this.renderer || !this.scene) return;
    this._warmedUp = true;
    const saved = [];
    this.scene.traverse((obj) => {
      if (!obj.visible) {
        saved.push(obj);
        obj.visible = true;
      }
    });
    let rt = null;
    try {
      this.renderer.compile(this.scene, this.camera);
      // Render one 16x16 offscreen frame to force VBO/texture upload & Metal pipeline cache warm-up
      // (eliminates mid-intro render spikes when Cities landmarks, Yuletide train & Charms first appear).
      rt = new THREE.WebGLRenderTarget(16, 16, { depthBuffer: true, stencilBuffer: false });
      const prevTarget = this.renderer.getRenderTarget();
      this.renderer.setRenderTarget(rt);
      this.renderer.render(this.scene, this.camera);
      this.renderer.setRenderTarget(prevTarget);
    } catch {
      // Safe fallback if a browser blocks eager compile/upload.
    } finally {
      rt?.dispose?.();
      for (const obj of saved) obj.visible = false;
    }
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
    const themeIdx = Math.max(0, Math.min(THEME_ORNAMENTS.length - 1, this.theme ?? 4));
    const themeCfg = THEME_ORNAMENTS[themeIdx];
    this._paletteTintTarget.set(palette.tint);

    if (this.fairyLights) {
      const attr = this.fairyLights.geometry.getAttribute('color');
      for (let i = 0; i < attr.count; i += 1) {
        const color = sRGB(themeCfg.lights[this.fiberPaletteIndices[i] % themeCfg.lights.length]);
        attr.setXYZ(i, color.r, color.g, color.b);
      }
      attr.needsUpdate = true;
    }
    if (this.fillerMesh) {
      for (let i = 0; i < this.fillerOrnaments.length; i += 1) {
        const paletteIndex = this.fillerOrnaments[i].palette;
        const swatch = themeCfg.fillers[paletteIndex % themeCfg.fillers.length];
        this.fillerMesh.setColorAt(i, sRGB(swatch));
      }
      if (this.fillerMesh.instanceColor) this.fillerMesh.instanceColor.needsUpdate = true;
    }
    this._applyThemeOrnaments(themeIdx);
    this.keyLight.color.set(themeIdx === 3 ? '#ffe8ca' : themeIdx === 4 ? '#e6eeff' : palette.key);
    this.fillLight.color.set(themeIdx === 3 ? '#ffaa58' : themeIdx === 4 ? '#7c94ff' : palette.fill);
    this.rimLight.color.set(themeIdx === 3 ? '#ffd898' : themeIdx === 4 ? '#b4c8ff' : palette.rim);
    this.starLight.color.set(themeIdx === 3 ? '#ffd588' : themeIdx === 4 ? '#d8e6ff' : palette.lightCore);
    const lightItem = this.heroItems.get('light');
    if (lightItem) {
      const coreCol = themeIdx === 3 ? '#ffd588' : themeIdx === 4 ? '#d8e6ff' : palette.lightCore;
      lightItem.material.emissive.set(coreCol);
      lightItem.material.color.set(coreCol);
      lightItem.glow.material.color.set(coreCol);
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

    const speed=this.reducedMotion?1:dt/(this.dispersed?1.95:3.7);
    this.scatter=THREE.MathUtils.clamp(this.scatter+(this.dispersed?speed:-speed),0,1);
    const phase=this.dispersed?0:Math.max(this.scatter,1-this.progress);
    this.heart=this.progress<1?0:THREE.MathUtils.smoothstep(phase,.51,.69)*(1-THREE.MathUtils.smoothstep(phase,.77,.97));
    const p = this.progress*(1-this.scatter);
    this.festival(t);
    this._storm += ((t < this._stormUntil ? 1 : 0) - this._storm) * (1 - Math.exp(-dt * 2));
    this.winter(t,p);
    this.solstice(t,p);this.prism(t,p);this.midwinter(t,p);this.fir(p);this.petals(t,p);
    this.stand.visible = false;
    this.stand.scale.setScalar(Math.max(.0001,THREE.MathUtils.smoothstep(p,.26,.54)));
    this.wind+=((this.fly && !this.reducedMotion?1:0)-this.wind)*(1-Math.exp(-dt*3));
    this.orbit=(this.orbit||0)+dt*this.wind*.91;
    this.silk(t,p);
    this.cosmos?.update(t,p);
    this.fireworks?.update(t);
    if(this.parade||this.hadParade)this.charms(t,this.parade?p:0);this.hadParade=this.parade;
    this.yuletide(t,p,dt);
    this.fairyLights.visible = p > .53 && this.theme!==4;
    this.fillerMesh.visible = this.goldMesh.visible = p > .74 && this.theme!==4;

    if (this.fairyMaterial) {
      this.fairyMaterial.uniforms.uTime.value = t;
      this.fairyMaterial.uniforms.uDensity.value = quality.density;
      this.fairyMaterial.uniforms.uPointScale.value = this._pointScale || this.fairyMaterial.uniforms.uPointScale.value;
    }

    // Gentle life in the tree, with a stronger dance when the bell rings.
    const dancing = t < this._danceUntil;
    const amplitude = this.reducedMotion ? 0 : dancing ? 0.034 : 0.006;
    this.treeGroup.rotation.z = Math.sin(t * (dancing ? 4.2 : 0.55)) * amplitude;
    this.treeGroup.rotation.x = Math.sin(t * (dancing ? 3.3 : 0.37) + 0.8) * amplitude * 0.55;
    this.treeGroup.rotation.y = Math.sin(t * 0.24) * (this.reducedMotion ? 0 : 0.008);
    this.treeGroup.position.y = -.565 + Math.abs(Math.sin(t * (dancing ? 3.1 : 0.42))) * (this.reducedMotion ? 0 : dancing ? 0.035 : 0.006);

    const fillPulse = 1 + Math.sin(t * 0.8) * 0.06;
    this.fillLight.intensity = 4.5 * fillPulse;
    this.starLight.intensity = (1.6 + Math.sin(t * 1.6) * 0.45) * (1 + this._crownFlash * 2.4);

    if (this._crownFlash > 0.001) {
      this._crownFlash += (0 - this._crownFlash) * (1 - Math.exp(-dt * 1.35));
    }

    // Ribbon tint follows the palette without changing the gradients.
    this._paletteTint.lerp(this._paletteTintTarget, 1 - Math.exp(-dt * 2.4));

    for (const item of this.heroItems.values()) {
      const active = item.visible;
      if (item.kind !== 'envelope') item.group.visible=active && (item.kind==='star'||this._isFacingCamera(item));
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
        item.baseScale = 1;
      }

      const bob = item.bob && !this.reducedMotion ? Math.sin(t * 0.9 + item.phase) * 0.016 : 0;
      if (item.kind !== 'envelope') {
        item.group.position.x = item.basePosition.x;
        item.group.position.z = item.basePosition.z;
      }
      item.group.position.y = item.basePosition.y + bob + (item.kind === 'envelope' ? Math.sin(t * 0.8 + item.phase) * 0.028 : 0);

      if (item.clickPulse > 0.001) {
        item.clickPulse = this.reducedMotion ? 0 : Math.max(0, item.clickPulse - dt * 1.85);
      }
      const clickPop = item.clickPulse ? Math.sin(item.clickPulse * Math.PI) : 0;
      const hoverScale = 1 + item.hover * 0.11 + clickPop * 0.24;
      item.group.scale.setScalar(Math.max(0.0001, (item.kind==="star"?(this.theme===4?.21:.81):(item.kind==="gift"?.45:this.theme===4?(item.photo?.64:.127):item.photo?.68:.54))*item.baseScale * appear * hoverScale * THREE.MathUtils.smoothstep(p, item.kind === "star" ? .74 : .54 + .05 * item.basePosition.y, item.kind === "star" ? .86 : .78 + .034 * item.basePosition.y)));
      const correction = 1 / this.world.scale.x;
      item.group.scale.x *= correction;
      item.group.scale.z *= correction;
      // Retain a usable tap target even for the miniature crystal ornaments.
      const targetScale = item.kind === 'star' ? 3.8 : item.photo ? 1.3 : item.kind === 'gift' ? 1 : 4.2;
      item.hit.scale.setScalar(this.theme === 4 ? targetScale : 1.12);
      if (item.kind === 'gift') {
        item.group.visible &&= !!this.parade;
        const inset = 1 - .23*(1-this.world.scale.x);
        item.group.position.x *= inset;
        item.group.position.z *= inset;
        item.group.scale.multiplyScalar(inset);
        item.group.position.y = item.basePosition.y * item.group.scale.y;
        item.open += (item.openTarget - item.open) * (1 - Math.exp(-dt * 7));
        item.lidGroup.position.y = item.lidBaseY + item.open * 0.26 + Math.sin(item.open * Math.PI) * 0.07;
        item.lidGroup.rotation.z = -item.open * 0.45;
        item.lidGroup.rotation.x = item.open * 0.12;
        item.group.rotation.y = item.baseRotation.y + item.open * 0.06;
      }

      const pulse = 0.84 + 0.16 * Math.sin(t * 1.55 + item.phase);
      const foundBoost = item.found ? 1.12 : 1;
      item.glow.material.opacity = item.baseGlowOpacity * .28 * pulse * foundBoost * appear * (0.72 + item.hover * 0.52);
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
        item.mesh.material.emissiveIntensity = 1.12 + Math.sin(t * 1.3) * 0.032 + this._crownFlash * 1.5;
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
    const film = this.film || 0;
    const peak = Math.exp(-(((film - 0.761) * 42) ** 2));
    const isDiamond = this.theme === 4;
    const isGreen = this.theme === 3;
    // Calibrated ACES Filmic exposure + tier-adaptive selective HDR Bloom (keeps deep night sky pure black in cosmos scatter!)
    const sc = this.scatter || 0;
    const baseExp = isDiamond ? 0.79 : isGreen ? 0.82 : 0.78;
    const introDip = 0.34 * Math.exp(-(((film - 0.715) * 26) ** 2));
    this.renderer.toneMappingExposure = (baseExp + 0.14 * peak - 0.04 * sc - introDip) * (this.ending ? 0.76 : 1);
    if (this.bloomPass) {
      const mobileScale = this.qualityName === 'medium' ? 0.84 : this.qualityName === 'tablet' ? 0.94 : 1.0;
      const baseBloom = (isDiamond ? 0.26 : isGreen ? 0.21 : 0.23) * mobileScale;
      this.bloomPass.threshold = isDiamond ? 0.86 : 0.88;
      this.bloomPass.strength = baseBloom + (0.12 * peak + 0.03 * sc + this._crownFlash * 0.10) * mobileScale;
    }
    this.composer.render(dt);
  }
}
