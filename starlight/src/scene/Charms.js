import * as T from 'three';

// Theme-harmonized pierced moons, stars, crystal drops, and hinged enamel butterflies.
// Eliminates stray pastel pink/lavender butterflies on Classic Green!
const CHARM_PALETTES = [
  ['#c96d8c', '#9e264a', '#e8ba74'], // 0: 樱雪
  ['#e5b058', '#a6381c', '#f3dcb8'], // 1: 鎏金
  ['#5678cc', '#9c78dc', '#ebc47c'], // 2: 焰火
  ['#8b1124', '#deb062', '#1a5a3e'], // 3: 经典绿 (velvet burgundy / antique gold / deep pine)
  ['#a8c4f8', '#c8bef2', '#e8f0ff'], // 4: 星钻
];

export function charms(s) {
  const moon = new T.Shape();
  moon.absarc(0, 0, 0.106, 0.86, Math.PI * 2 - 0.86, false);
  moon.quadraticCurveTo(-0.108, 0, 0.069, 0.08);
  const star = new T.Shape();
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    const r = i % 2 ? 0.024 : i % 4 ? 0.068 : 0.112;
    star[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  star.closePath();
  const shapes = [moon, star].map(
    (path) => new T.ExtrudeGeometry(path, { depth: 0.018, bevelSegments: 2, bevelSize: 0.005, bevelThickness: 0.008 }),
  );
  const thread = new T.CylinderGeometry(0.003, 0.003, 0.16, 5);
  const crystal = new T.OctahedronGeometry(0.037);
  const frost = new T.MeshStandardMaterial({
    color: '#e4fcff',
    metalness: 0.55,
    roughness: 0.16,
    envMapIntensity: 2,
    emissive: '#385076',
  });
  const pendants = [];
  const path = new T.Shape();
  path.bezierCurveTo(0.04, 0.13, 0.212, 0.195, 0.18, 0.096);
  path.quadraticCurveTo(0.161, 0.018, 0.099, 0.004);
  path.bezierCurveTo(0.177, -0.105, 0.07, -0.156, 0, 0);
  const wing = new T.ExtrudeGeometry(path, { depth: 0.007, bevelThickness: 0.003, bevelSize: 0.004, bevelSegments: 2 });
  const enamel = CHARM_PALETTES[3].map(
    (color) =>
      new T.MeshPhysicalMaterial({
        color,
        roughness: 0.22,
        metalness: 0.36,
        clearcoat: 1,
        emissive: color,
        emissiveIntensity: 0.10,
      }),
  );
  const edge = new T.BufferGeometry().setFromPoints(path.getPoints(20));
  const trim = new T.LineBasicMaterial({ color: '#e8c47a' });
  const butterflies = [];
  for (let i = 0; i < 30; i++) {
    const h = 0.065 + (0.79 * (i + 0.5)) / 30;
    const a = i * 2.4 + 0.82;
    const r = 1.95 * (1 - h) ** 0.9 + 0.31;
    const group = new T.Group();
    group.position.set(r * Math.cos(a), 0.62 + 4.7 * h, r * Math.sin(a));
    const chain = new T.Mesh(thread, s.gilt);
    chain.position.y = 0.162;
    const jewel = new T.Mesh(shapes[i % 2], s.gilt);
    const gem = new T.Mesh(crystal, frost);
    gem.position.y = -0.144;
    gem.scale.y = 1.6;
    if (i % 3 === 1) {
      const wings = [];
      for (const side of [-1, 1]) {
        const w = new T.Group();
        w.scale.x = side;
        const border = new T.Line(edge, trim);
        border.position.z = 0.012;
        w.add(new T.Mesh(wing, enamel[Math.floor(i / 3) % 3]), border);
        wings.push(w);
        group.add(w);
      }
      gem.position.y = 0;
      gem.scale.set(0.48, 1.7, 0.7);
      group.add(gem);
      butterflies.push({ group, wings, y: group.position.y });
    } else {
      group.add(jewel, chain, gem);
    }
    s.treeGroup.add(group);
    pendants.push(group);
  }

  let appliedTheme = -1;
  return (time, p) => {
    const tIdx = Math.max(0, Math.min(CHARM_PALETTES.length - 1, Number(s.theme) || 0));
    if (tIdx !== appliedTheme) {
      appliedTheme = tIdx;
      const pal = CHARM_PALETTES[tIdx];
      enamel.forEach((mat, idx) => {
        mat.color.set(pal[idx]);
        mat.emissive.set(pal[idx]);
        mat.emissiveIntensity = tIdx === 3 ? 0.08 : 0.12;
      });
      frost.color.set(tIdx === 3 ? '#fff0d6' : '#e4fcff');
      frost.emissive.set(tIdx === 3 ? '#664820' : '#385076');
    }

    const yaw = Math.atan2(s.camera.position.x, s.camera.position.z);
    butterflies.forEach(({ group, wings, y }, i) => {
      const phase = s.reducedMotion ? 0 : time * 3.5 + i * 2.4;
      const angle = 0.48 + 0.44 * Math.sin(phase + 0.75 * Math.sin(phase));
      group.position.y = y + 0.068 * Math.sin(phase * 0.52);
      wings[0].rotation.y = angle;
      wings[1].rotation.y = -angle;
    });
    pendants.forEach((obj, i) => {
      const phase = s.reducedMotion ? 0 : time * 1.6 + i;
      const facing = Math.cos(i * 2.4 + 0.82 + yaw - Math.PI / 2);
      const scaleFactor = i % 3 === 1 ? (tIdx === 3 ? 0.54 : 0.61) : 0.49 + 0.095 * Math.sin(i * 9);
      const size = T.MathUtils.smoothstep(p, 0.64, 0.9) * T.MathUtils.smoothstep(facing, 0.04, 0.35) * scaleFactor;
      obj.visible = size > 0.01;
      obj.scale.set(size / s.world.scale.x, size, size / s.world.scale.x);
      obj.rotation.set(0, yaw + 0.32 * Math.sin(phase), 0.17 * Math.cos(phase));
    });
  };
}
