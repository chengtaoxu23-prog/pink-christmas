import * as T from 'three';
import {heritage} from './Heritage.js';
import {towers} from './Towers.js';

// Bake component solids together and sample three distinct particle tiers:
//   tier 0 = soft surface volume grains (translucent crystal body)
//   tier 1 = crisp architectural edge / rod / ridge grains (legible structure)
//   tier 2 = luminous accent / lantern / spire / window sparks (bokeh life)
//
// `detail`:
//   'hero' (default) -> full-resolution landmark for active city & unit tests
//   'ring'           -> lightweight crystal silhouette for surrounding 360° city ring
const shapes = new Map();
function primitive(key, make) {
  if (!shapes.has(key)) shapes.set(key, make().toNonIndexed());
  return shapes.get(key);
}
const cube = primitive('box', () => new T.BoxGeometry());
const sphere = primitive('sphere', () => new T.SphereGeometry(1, 14, 10));
const up = new T.Vector3(0, 1, 0);

export function cityModel(id, n, rand, detail = 'hero') {
  const isRing = detail === 'ring';
  const coords = [], hues = [], weights = [];
  const edgePts = [], edgeCols = [], edgeMeta = [];
  const sparkPts = [], sparkCols = [], sparkMeta = [];

  const A = new T.Vector3(), B = new T.Vector3(), C = new T.Vector3(), v = new T.Vector3();
  const q = new T.Quaternion(), mat = new T.Matrix4(), pos = new T.Vector3(), scale = new T.Vector3();
  const paint = new T.Color();
  let area = 0;

  function pushEdge(a, b, color, density = 1, role = 1) {
    paint.set(color);
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const len = Math.hypot(dx, dy, dz);
    if (len < 0.25) return;
    const scaleD = isRing ? 0.24 : 0.44;
    const maxSteps = isRing ? 36 : 84;
    const steps = Math.max(2, Math.min(maxSteps, Math.ceil(len * scaleD * density)));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      edgePts.push(a[0] + dx * t, a[1] + dy * t, a[2] + dz * t);
      edgeCols.push(paint.r, paint.g, paint.b);
      edgeMeta.push(role, rand(), density);
    }
  }

  function pushSpark(x, y, z, color, size = 1.15) {
    paint.set(color);
    sparkPts.push(x, y, z);
    sparkCols.push(paint.r, paint.g, paint.b);
    sparkMeta.push(2, rand(), size);
  }

  function triangle(a, b, c) {
    const weight = v.subVectors(b, a).cross(pos.subVectors(c, a)).length();
    if (weight < 1e-6) return;
    const luminous = Math.max(paint.r, paint.g, paint.b);
    const perim = Math.min(160, a.distanceTo(b) + b.distanceTo(c) + c.distanceTo(a));
    area += weight * (0.78 + 0.88 * luminous * luminous) + perim * 0.52 * luminous;
    weights.push(area);
    coords.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    for (let k = 0; k < 3; k++) hues.push(paint.r, paint.g, paint.b);
  }

  function stamp(geo, x, y, z, w, h, d, color) {
    mat.compose(pos.set(x, y, z), q, scale.set(w, h, d));
    paint.set(color);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i += 3) {
      triangle(
        A.fromBufferAttribute(p, i).applyMatrix4(mat),
        B.fromBufferAttribute(p, i + 1).applyMatrix4(mat),
        C.fromBufferAttribute(p, i + 2).applyMatrix4(mat)
      );
    }
  }

  function cylinder(a, b, m) {
    return primitive([a, b, m].join('/'), () => new T.CylinderGeometry(a, b, 1, m));
  }

  const api = {
    box(x, y, z, w, h, d, col, ry = 0, rx = 0, rz = 0) {
      q.setFromEuler(new T.Euler(rx, ry, rz, 'YXZ'));
      stamp(cube, x, y, z, w, h, d, col);
      if (Math.max(w, h, d) >= 16 && Math.min(w, h, d) >= 2.2) {
        const hw = w * 0.5, hh = h * 0.5, hd = d * 0.5;
        const corners = [
          [-hw, -hh, -hd], [hw, -hh, -hd], [hw, -hh, hd], [-hw, -hh, hd],
          [-hw, hh, -hd], [hw, hh, -hd], [hw, hh, hd], [-hw, hh, hd],
        ].map(([cx, cy, cz]) => {
          A.set(cx, cy, cz).applyQuaternion(q);
          return [x + A.x, y + A.y, z + A.z];
        });
        const pairs = [
          [0, 1], [1, 2], [2, 3], [3, 0],
          [4, 5], [5, 6], [6, 7], [7, 4],
          [0, 4], [1, 5], [2, 6], [3, 7],
        ];
        const edgeCol = Math.max(paint.r, paint.g, paint.b) > 0.45 ? col : '#b7d4ff';
        const dScale = Math.max(0.55, Math.min(1.05, 42 / Math.max(w, h, d)));
        for (const [i, j] of pairs) {
          pushEdge(corners[i], corners[j], i >= 4 ? edgeCol : col, dScale * 0.65, 1);
        }
      }
    },
    ball(x, y, z, rx, ry, rz, col) {
      q.identity();
      stamp(sphere, x, y, z, rx, ry, rz, col);
      if (Math.max(rx, ry, rz) <= 6.5) {
        const luma = Math.max(paint.r, paint.g, paint.b);
        if (luma > 0.6) pushSpark(x, y, z, col, 1.0 + luma * 0.9);
      }
    },
    cyl(x, y, z, a, b, h, col, m = 32, ry = 0) {
      q.setFromAxisAngle(up, ry);
      stamp(cylinder(a, b, m), x, y, z, 1, h, 1, col);
      if (Math.max(a, b) >= 12 && m >= 6) {
        const segs = Math.min(m, isRing ? 14 : 24);
        for (let i = 0; i < segs; i++) {
          const t0 = ry + (i / segs) * Math.PI * 2;
          const t1 = ry + ((i + 1) / segs) * Math.PI * 2;
          pushEdge(
            [x + Math.sin(t0) * a, y + h * 0.5, z + Math.cos(t0) * a],
            [x + Math.sin(t1) * a, y + h * 0.5, z + Math.cos(t1) * a],
            col, 0.72, 1
          );
          if (h >= 12 && i % 2 === 0) {
            pushEdge(
              [x + Math.sin(t0) * b, y - h * 0.5, z + Math.cos(t0) * b],
              [x + Math.sin(t0) * a, y + h * 0.5, z + Math.cos(t0) * a],
              col, 0.45, 1
            );
          }
        }
      }
    },
    rod(a, b, r, col) {
      const dir = A.fromArray(b).sub(B.fromArray(a)), len = dir.length();
      if (!len) return;
      q.setFromUnitVectors(up, dir.normalize());
      stamp(cylinder(1, 1, 6), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, r, len, r, col);
      pushEdge(a, b, col, r >= 1.8 ? 1.0 : 0.78, 1);
    },
    face(points, col) {
      paint.set(col);
      for (let i = 2; i < points.length; i++) {
        triangle(A.fromArray(points[0]), B.fromArray(points[i - 1]), C.fromArray(points[i]));
      }
    },
    line(a, b, col, density = 1.0) {
      pushEdge(a, b, col, density, 1);
    },
    spark(x, y, z, col, size = 1.35) {
      pushSpark(x, y, z, col, size);
    },
  };

  (id === 1 || id === 3 ? heritage : towers)(api, id, n);

  const mesh = new T.BufferGeometry();
  mesh.setAttribute('position', new T.Float32BufferAttribute(coords, 3));
  mesh.setAttribute('albedo', new T.Float32BufferAttribute(hues, 3));
  mesh.computeVertexNormals();
  mesh.computeBoundingBox();

  const bounds = mesh.boundingBox;
  const center = bounds.getCenter(new T.Vector3());
  const size = bounds.getSize(new T.Vector3());
  const ox = -center.x, oy = -bounds.min.y, oz = -center.z;
  mesh.translate(ox, oy, oz);

  // Surface volume grains balanced for crisp jewel color & smooth 60fps ring performance
  const surfCount = isRing
    ? Math.min(8200, Math.max(4800, Math.floor(4800 + area * 0.004)))
    : Math.min(58000, Math.max(31000, Math.floor(31000 + area * 0.024)));
  const maxEdges = isRing ? 7500 : 36000;
  const rawEdgeCount = edgePts.length / 3;
  const edgeStride = rawEdgeCount > maxEdges ? rawEdgeCount / maxEdges : 1;
  const edgeCount = Math.floor(rawEdgeCount / edgeStride);
  const sparkCount = sparkPts.length / 3;

  const totalCount = surfCount + edgeCount + sparkCount;
  const dust = new T.BufferGeometry();
  const xyz = new Float32Array(totalCount * 3);
  const rgb = new Float32Array(totalCount * 3);
  const grain = new Float32Array(totalCount * 3);

  const posArr = mesh.attributes.position.array;
  const normArr = mesh.attributes.normal.array;
  let f = 0;
  for (let i = 0; i < surfCount; i++) {
    const at = (i + rand()) * area / surfCount;
    while (f < weights.length - 1 && weights[f] < at) f++;
    const u = Math.sqrt(rand()), t = rand() * u;
    const j0 = f * 9;
    const w0 = 1 - u, w1 = u - t, w2 = t;
    xyz[i * 3] = w0 * posArr[j0] + w1 * posArr[j0 + 3] + w2 * posArr[j0 + 6] + normArr[j0] * 0.34;
    xyz[i * 3 + 1] = w0 * posArr[j0 + 1] + w1 * posArr[j0 + 4] + w2 * posArr[j0 + 7] + normArr[j0 + 1] * 0.34;
    xyz[i * 3 + 2] = w0 * posArr[j0 + 2] + w1 * posArr[j0 + 5] + w2 * posArr[j0 + 8] + normArr[j0 + 2] * 0.34;
    rgb[i * 3] = hues[j0];
    rgb[i * 3 + 1] = hues[j0 + 1];
    rgb[i * 3 + 2] = hues[j0 + 2];
    grain[i * 3] = 0;
    grain[i * 3 + 1] = rand();
    grain[i * 3 + 2] = 0.78 + 0.55 * rand();
  }

  let cursor = surfCount;
  for (let i = 0; i < edgeCount; i++) {
    const src = Math.floor(i * edgeStride);
    const s3 = src * 3;
    xyz[cursor * 3] = edgePts[s3] + ox;
    xyz[cursor * 3 + 1] = edgePts[s3 + 1] + oy;
    xyz[cursor * 3 + 2] = edgePts[s3 + 2] + oz;
    rgb[cursor * 3] = edgeCols[s3];
    rgb[cursor * 3 + 1] = edgeCols[s3 + 1];
    rgb[cursor * 3 + 2] = edgeCols[s3 + 2];
    grain[cursor * 3] = edgeMeta[s3];
    grain[cursor * 3 + 1] = edgeMeta[s3 + 1];
    grain[cursor * 3 + 2] = 0.92 + 0.4 * edgeMeta[s3 + 2];
    cursor++;
  }

  for (let i = 0; i < sparkCount; i++) {
    const s3 = i * 3;
    xyz[cursor * 3] = sparkPts[s3] + ox;
    xyz[cursor * 3 + 1] = sparkPts[s3 + 1] + oy;
    xyz[cursor * 3 + 2] = sparkPts[s3 + 2] + oz;
    rgb[cursor * 3] = sparkCols[s3];
    rgb[cursor * 3 + 1] = sparkCols[s3 + 1];
    rgb[cursor * 3 + 2] = sparkCols[s3 + 2];
    grain[cursor * 3] = sparkMeta[s3];
    grain[cursor * 3 + 1] = sparkMeta[s3 + 1];
    grain[cursor * 3 + 2] = sparkMeta[s3 + 2];
    cursor++;
  }

  dust.setAttribute('position', new T.BufferAttribute(xyz, 3));
  dust.setAttribute('albedo', new T.BufferAttribute(rgb, 3));
  dust.setAttribute('grain', new T.BufferAttribute(grain, 3));
  return {mesh, dust, size};
}
