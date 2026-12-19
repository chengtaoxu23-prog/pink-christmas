// 银川 (id=1) 与南京 (id=3) 电影级 1:1 粒子微雕地标
// 所有地标主立面朝向 +Z，底面位于 y=0 附近。
// 直接使用 CityModel 的三层粒子 API（实体 face/box/cyl/ball/rod + b.line 锐利轮廓线 + b.spark 星芒灯火），不做 convertLinearToSRGB。
export function heritage(b, id, n) {
  const { sin, cos, PI, abs, max, min, sqrt, hypot } = Math;
  const TAU = PI * 2;
  const sides = [-1, 1];

  // 确定性伪随机生成器，确保微雕纹理稳定复现
  let seed = (id * 97 + n * 31 + 13) * 16807 % 2147483647;
  const rnd = () => {
    seed = seed * 16807 % 2147483647;
    return seed / 2147483647;
  };
  const lerp = (a, c, t) => a + (c - a) * t;

  // 高亮锐利轮廓线与星芒灯火（原生优先，兼容回退）
  const line = (a, c, col, density = 0.9) => {
    if (hypot(c[0] - a[0], c[1] - a[1], c[2] - a[2]) < 0.25) return;
    if (b.line) b.line(a, c, col, density);
    else b.rod(a, c, 0.72 * density, col);
  };
  const spark = (x, y, z, col, size = 1.6) => {
    if (b.spark) b.spark(x, y, z, col, size);
    else b.ball(x, y, z, size * 0.55, size * 0.55, size * 0.55, col);
  };

  const polyline = (pts, col, density = 0.95, closed = false) => {
    const count = closed ? pts.length : pts.length - 1;
    for (let i = 0; i < count; i++) line(pts[i], pts[(i + 1) % pts.length], col, density);
  };

  const ring = (x, y, z, rad, col, density = 0.85, seg = 16, ry = 0) => {
    const pts = [];
    for (let i = 0; i < seg; i++) {
      const a = ry + TAU * i / seg;
      pts.push([x + rad * cos(a), y, z + rad * sin(a)]);
    }
    polyline(pts, col, density, true);
  };

  // 发光红金灯笼（饱满灯体 + 金属上下箍 + 炽亮灯芯星芒）
  const lantern = (x, y, z, r = 2.6, col = '#ff4d24', core = '#fff0b3', cord = 0) => {
    if (cord > 0) line([x, y + r * 0.9, z], [x, y + r * 0.9 + cord, z], '#cf9642', 0.55);
    b.cyl(x, y, z, r * 0.74, r * 0.9, r * 1.12, col, 8);
    b.cyl(x, y + r * 0.58, z, r * 0.4, r * 0.74, r * 0.34, col, 8);
    b.cyl(x, y - r * 0.58, z, r * 0.74, r * 0.4, r * 0.34, col, 8);
    b.cyl(x, y + r * 0.78, z, r * 0.38, r * 0.38, r * 0.16, '#ffd259', 6);
    b.cyl(x, y - r * 0.78, z, r * 0.38, r * 0.38, r * 0.16, '#ffd259', 6);
    spark(x, y, z, core, 1.5 + r * 0.28);
    if (r >= 2.2) line([x, y - r * 0.82, z], [x, y - r * 2.0, z], '#ffa242', 0.55);
  };

  // 贴地向上投射的暖琥珀洗墙光扇（双层渐变 + 炽亮灯座星芒）
  const uplight = (x, y, z, nx, nz, w = 8.5, h = 46, col1 = '#ffda78', col2 = '#e06c20') => {
    const tx = -nz, tz = nx;
    const ox = x + nx * 1.0, oz = z + nz * 1.0;
    b.box(ox + nx * 0.5, y + 1.1, oz + nz * 0.5,
      abs(tx) * w * 0.62 + abs(nx) * 2.0, 1.8, abs(tz) * w * 0.62 + abs(nz) * 2.0, '#fff4cc');
    b.face([
      [ox - tx * w * 0.36, y + 1.5, oz - tz * w * 0.36],
      [ox + tx * w * 0.36, y + 1.5, oz + tz * w * 0.36],
      [ox + tx * w * 0.88, y + h * 0.56, oz + tz * w * 0.88],
      [ox - tx * w * 0.88, y + h * 0.56, oz - tz * w * 0.88],
    ], col1);
    b.face([
      [ox - tx * w * 0.88, y + h * 0.56, oz - tz * w * 0.88],
      [ox + tx * w * 0.88, y + h * 0.56, oz + tz * w * 0.88],
      [ox + tx * w * 1.48, y + h, oz + tz * w * 1.48],
      [ox - tx * w * 1.48, y + h, oz - tz * w * 1.48],
    ], col2);
    spark(ox + nx * 0.8, y + 2.2, oz + nz * 0.8, '#fff8d9', 2.0);
  };

  // 重檐飞角歇山 / 庑殿曲面琉璃屋顶
  function hipRoof(x, y, z, w, d, h, opt = {}) {
    const {
      colA = '#993628',
      colB = '#6e2424',
      endCol = '#521d20',
      edge = '#ff6b2e',
      ridge = '#ffcf5c',
      kick = 0.38,
      uSeg = 8,
      vSeg = 4,
      cornerLamp = false,
      ridgeFinial = true,
      gableSpan = 0.52,
    } = opt;

    const pt = (u, v, k, end) => {
      const sag = (1 - v) ** 1.85;
      const lift = kick * (v ** 2.6) * (abs(u) ** 3.6);
      const yy = y + h * (sag + lift);
      const halfW = w * (gableSpan + (1 - gableSpan) * v);
      if (!end) return [x + k * u * halfW, yy, z + k * d * v];
      return [x + k * halfW, yy, z - k * u * d * v];
    };

    for (const k of sides) {
      for (const end of [false, true]) {
        const countU = end ? max(4, uSeg - 2) : uSeg;
        for (let i = 0; i < countU; i++) {
          const u0 = -1 + 2 * i / countU;
          const u1 = -1 + 2 * (i + 1) / countU;
          for (let j = 0; j < vSeg; j++) {
            const v0 = j / vSeg;
            const v1 = (j + 1) / vSeg;
            const a = pt(u0, v0, k, end);
            const c = pt(u1, v0, k, end);
            const m = pt(u1, v1, k, end);
            const l = pt(u0, v1, k, end);
            const fc = end ? (j % 2 ? endCol : colB) : (i % 2 ? colA : colB);
            if (!end || j > 0) b.face([a, l, c], fc);
            b.face([c, l, m], fc);
            if (!end && i % 2 === 0 && j >= 1) line(a, l, ridge, 0.42);
          }
          line(pt(u0, 1, k, end), pt(u1, 1, k, end), edge, 1.05);
        }
        const rPts0 = [], rPts1 = [];
        for (let j = 0; j <= vSeg; j++) {
          rPts0.push(pt(-1, j / vSeg, k, end));
          rPts1.push(pt(1, j / vSeg, k, end));
        }
        polyline(rPts0, edge, 1.25);
        polyline(rPts1, edge, 1.25);
        if (cornerLamp) {
          const tip = pt(1, 1, k, end);
          spark(tip[0], tip[1] + 0.6, tip[2], '#fff0b8', 1.8);
        }
      }
    }

    b.box(x, y - 1.4, z, w * 1.56, 3.0, d * 1.56, endCol);
    b.box(x, y - 3.2, z, w * 1.46, 1.3, d * 1.46, ridge);

    const rw = w * gableSpan * 1.02;
    line([x - rw, y + h, z], [x + rw, y + h, z], ridge, 1.45);
    if (ridgeFinial) {
      for (const k of sides) {
        line([x + k * rw * 0.96, y + h, z], [x + k * (rw + 3.4), y + h + h * 0.28 + 2.6, z], ridge, 1.25);
        spark(x + k * (rw + 3.4), y + h + h * 0.28 + 2.8, z, '#fff5cc', 1.7);
      }
    }
  }

  // 穿孔圆拱券（门洞暗影 + 拱额实体 + 锐利金券边）
  function portalArch(x, y, z, rad, straightH, halfDepth, wallCol, soffitCol, trimCol, seg = 16) {
    for (let j = 0; j < seg; j++) {
      const a0 = PI * j / seg, a1 = PI * (j + 1) / seg;
      const x0 = x + rad * cos(a0), x1 = x + rad * cos(a1);
      const y0 = y + straightH + rad * sin(a0), y1 = y + straightH + rad * sin(a1);
      b.face([[x0, y0, z - halfDepth], [x1, y1, z - halfDepth], [x1, y1, z + halfDepth], [x0, y0, z + halfDepth]], soffitCol);
      for (const k of sides) {
        const zz = z + k * halfDepth;
        const topY = y + straightH + rad + 1.5;
        const pts = [[x0, y0, zz], [x0, topY, zz], [x1, topY, zz], [x1, y1, zz]];
        b.face(k > 0 ? pts : pts.reverse(), wallCol);
        line([x0, y0, zz + k * 0.4], [x1, y1, zz + k * 0.4], trimCol, 1.15);
      }
    }
    for (const k of sides) {
      b.face([
        [x + k * rad, y, z - halfDepth],
        [x + k * rad, y + straightH, z - halfDepth],
        [x + k * rad, y + straightH, z + halfDepth],
        [x + k * rad, y, z + halfDepth],
      ], soffitCol);
      for (const m of sides) {
        line([x + k * rad, y, z + m * (halfDepth + 0.4)], [x + k * rad, y + straightH, z + m * (halfDepth + 0.4)], trimCol, 1.05);
      }
    }
  }

  // 镂空双扇铁艺栅门
  function ironGate(x, y, z, rad, straightH, col = '#4a3022', rim = '#edb04c') {
    const step = max(2.2, rad / 5.2);
    for (let dx = -rad + step * 0.6; dx < rad - step * 0.2; dx += step) {
      const topY = y + straightH + sqrt(max(0, rad * rad - dx * dx)) - 0.5;
      line([x + dx, y, z], [x + dx, topY, z], abs(dx) < step * 0.7 ? rim : col, abs(dx) < step * 0.7 ? 0.95 : 0.62);
    }
    for (const ry of [0.22, 0.52, 0.82, 1.0]) {
      const yy = y + straightH * ry;
      line([x - rad + 0.6, yy, z], [x + rad - 0.6, yy, z], ry > 0.75 ? rim : col, 0.78);
    }
    for (let i = 0; i < 10; i++) {
      const a0 = PI * i / 10, a1 = PI * (i + 1) / 10;
      line(
        [x + rad * 0.58 * cos(a0), y + straightH + rad * 0.58 * sin(a0), z],
        [x + rad * 0.58 * cos(a1), y + straightH + rad * 0.58 * sin(a1), z],
        rim, 0.68
      );
      if (i > 0 && i % 2 === 0) {
        line([x, y + straightH, z], [x + rad * cos(a0), y + straightH + rad * sin(a0), z], rim, 0.55);
      }
    }
  }

  // 针叶雪松 / 翠柏
  function cedar(x, y, z, h, spread = 0.28, cols = ['#124d34', '#1d6b44', '#2e8c56', '#42a666'], tiers = 4) {
    b.cyl(x, y + h * 0.12, z, 1.0, 1.8, h * 0.24, '#593728', 5);
    for (let j = 0; j < tiers; j++) {
      const t = j / tiers;
      const rBot = h * spread * (1.0 - t * 0.58);
      const rTop = j === tiers - 1 ? 0.35 : rBot * 0.32;
      const th = h * (0.34 - t * 0.04);
      const cy = y + h * (0.28 + t * 0.185);
      b.cyl(x, cy, z, rTop, rBot, th, cols[min(j, cols.length - 1)], 7, j * 0.42);
    }
  }

  // 西北白杨防风林（纤细挺拔纺锤形）
  function poplar(x, y, z, h, colA = '#2e592b', colB = '#52823e') {
    b.cyl(x, y + h * 0.22, z, 0.55, 0.9, h * 0.44, '#9c9282', 5);
    for (let j = 0; j < 4; j++) {
      const t = j / 3;
      const r = h * (0.088 + 0.032 * sin(t * PI)) * (1 - t * 0.36);
      b.ball(x + (rnd() - 0.5) * 0.9, y + h * (0.36 + t * 0.19), z + (rnd() - 0.5) * 0.9,
        r, h * 0.16, r, j % 2 ? colA : colB);
    }
  }

  // 秋红枫树 / 阔叶树团簇
  function maple(x, y, z, r, cols = ['#8f1e2c', '#c43138', '#e6503e']) {
    b.cyl(x, y + r * 0.45, z, 1.0, 1.7, r * 0.95, '#59372b', 5);
    b.ball(x, y + r * 1.15, z, r * 1.02, r * 0.72, r * 0.95, cols[0]);
    b.ball(x - r * 0.46, y + r * 0.98, z + r * 0.26, r * 0.66, r * 0.52, r * 0.6, cols[1]);
    b.ball(x + r * 0.48, y + r * 1.04, z - r * 0.18, r * 0.62, r * 0.54, r * 0.62, cols[2]);
    b.ball(x + r * 0.08, y + r * 1.48, z + r * 0.12, r * 0.52, r * 0.4, r * 0.48, cols[1]);
  }

  // =========================================================================
  // 银川-1：玉皇阁
  // 对称三门拱券（中大拱+左右小拱）+ 镂空栅门 + 金匾 + 四角重檐飞角 + 三层中央主阁 + 密集暖琥珀贴地投光灯与垛口挂灯
  // =========================================================================
  if (id === 1 && n === 1) {
    const wallWarm = '#c9893b', wallMid = '#b0732e', wallDark = '#4a291c';
    const trimGold = '#ffcf5c', neonRed = '#ff6b2e', woodRed = '#9e2920';
    const beamGreen = '#2d998c', beamBlue = '#3369cc', plasterGold = '#ffe285';

    // 城台地面环岛暖线
    b.box(0, 1.0, 0, 328, 2, 168, '#2b1e16');
    for (const k of sides) {
      line([-166, 2.2, k * 85], [166, 2.2, k * 85], '#e08d30', 0.9);
      line([k * 166, 2.2, -85], [k * 166, 2.2, 85], '#e08d30', 0.9);
    }

    const W = 286, D = 114, H = 98;
    b.box(0, H - 14, 0, W, 28, D, wallWarm);
    const archR = 29, archH = 42;
    portalArch(0, 0, 0, archR, archH, D / 2, wallWarm, wallDark, trimGold, 18);

    for (const k of sides) {
      const pierW = (W - archR * 2) / 2;
      const cx = k * (archR + pierW / 2);
      b.box(cx, (archH + archR) / 2, 0, pierW, archH + archR, D, wallMid);
      b.box(cx, 22, 0, pierW + 5, 44, D + 5, wallWarm);

      // 左右小拱门（中大拱 + 左右小拱对称布置，前后双立面）
      for (const m of sides) {
        const sx = k * 76;
        const sz = m * (D / 2 + 2.6);
        b.box(sx, 10, sz, 22, 20, 3.2, '#301a14');
        b.face([
          [sx - 11, 20, sz + m * 1.6], [sx - 11, 31, sz + m * 1.6],
          [sx + 11, 31, sz + m * 1.6], [sx + 11, 20, sz + m * 1.6],
        ], wallWarm);
        for (let j = 0; j < 12; j++) {
          const a0 = PI * j / 12, a1 = PI * (j + 1) / 12;
          const p0 = [sx + 11 * cos(a0), 20 + 11 * sin(a0), sz + m * 1.75];
          const p1 = [sx + 11 * cos(a1), 20 + 11 * sin(a1), sz + m * 1.75];
          b.face([[sx, 20, sz + m * 1.75], p0, p1], '#301a14');
          line(p0, p1, trimGold, 1.0);
        }
        ironGate(sx, 1, sz + m * 1.9, 10.2, 19.5, '#4d3020', '#edaf4c');
        // 小拱门金匾
        b.box(sx, 38, sz + m * 1.9, 18, 8.5, 1.8, '#87291e');
        polyline([
          [sx - 9.4, 33.6, sz + m * 2.9], [sx + 9.4, 33.6, sz + m * 2.9],
          [sx + 9.4, 42.4, sz + m * 2.9], [sx - 9.4, 42.4, sz + m * 2.9],
        ], plasterGold, 0.9, true);
        for (const gx of [-5, 0, 5]) spark(sx + gx, 38, sz + m * 3.1, '#fff2c2', 1.3);
      }

      // 城台侧面（±X）对称拱券与金匾
      const sideX = k * (W / 2 + 2.6);
      b.box(sideX, 24, 0, 3.0, 48, 42, '#301b14');
      for (let j = 0; j < 14; j++) {
        const a0 = PI * j / 14, a1 = PI * (j + 1) / 14;
        const p0 = [sideX + k * 1.6, 36 + 21 * sin(a0), 21 * cos(a0)];
        const p1 = [sideX + k * 1.6, 36 + 21 * sin(a1), 21 * cos(a1)];
        b.face([[sideX + k * 1.6, 36, 0], p0, p1], '#301b14');
        line(p0, p1, trimGold, 1.05);
      }
      b.box(sideX + k * 1.6, 67, 0, 2.2, 12, 22, '#87291e');
      polyline([
        [sideX + k * 2.8, 61, -11], [sideX + k * 2.8, 61, 11],
        [sideX + k * 2.8, 73, 11], [sideX + k * 2.8, 73, -11],
      ], plasterGold, 0.85, true);
      for (const z of [-46, -24, 24, 46]) {
        uplight(sideX, 1, z, k, 0, 8.5, 44, '#ffda78', '#e06c20');
      }
      for (let i = -5; i <= 5; i++) {
        b.box(k * (W / 2 - 1), H + 8, i * 10.5, 4.5, 11, 6.2, '#db9e56');
      }
    }

    // 中央大拱门镂空铁艺栅门 + 主金匾 + 密集暖琥珀贴地投光灯 + 垛口挂灯
    for (const m of sides) {
      const zFace = m * (D / 2 + 0.6);
      ironGate(0, 1, zFace - m * 3.5, archR - 1.2, archH, '#42281a', '#f2b852');
      const py = 82;
      b.box(0, py, zFace + m * 2.4, 26, 14, 2.2, '#962c1e');
      polyline([
        [-13.5, py - 7.5, zFace + m * 3.7], [13.5, py - 7.5, zFace + m * 3.7],
        [13.5, py + 7.5, zFace + m * 3.7], [-13.5, py + 7.5, zFace + m * 3.7],
      ], plasterGold, 1.1, true);
      for (const gx of [-7, 0, 7]) {
        line([gx, py - 3.5, zFace + m * 3.9], [gx, py + 3.5, zFace + m * 3.9], '#fff5cc', 0.9);
        spark(gx, py, zFace + m * 4.0, '#fff7d4', 1.5);
      }

      // 密集贴地投光灯
      for (const lx of [-130, -108, -94, -56, -38, 38, 56, 94, 108, 130]) {
        uplight(lx, 1, m * (D / 2 + 2.4), 0, m, 9.5, 48, '#ffe082', '#eb7426');
      }

      line([-W / 2 - 2, H - 1, m * (D / 2 + 2.2)], [W / 2 + 2, H - 1, m * (D / 2 + 2.2)], trimGold, 1.25);
      line([-W / 2 - 2, H + 3, m * (D / 2 + 2.2)], [W / 2 + 2, H + 3, m * (D / 2 + 2.2)], '#f29330', 1.0);
      for (let i = -9; i <= 9; i++) {
        const bx = i * 14.5;
        b.box(bx, H + 8.5, m * (D / 2 - 0.5), 8.2, 11.5, 4.4, '#db9f58');
        line([bx - 4.3, H + 14.4, m * (D / 2 + 1.8)], [bx + 4.3, H + 14.4, m * (D / 2 + 1.8)], trimGold, 0.85);
      }
      for (const lx of [-124, -92, -58, -28, 0, 28, 58, 92, 124]) {
        lantern(lx, H - 6.5, m * (D / 2 + 4.8), 3.0, '#ff4d24', '#fff2bd', 4.5);
      }
    }
    b.box(0, H + 1.5, 0, W + 4, 3.2, D + 4, '#804c2b');

    // 四角重檐飞角角楼
    function cornerPavilion(cx, cz) {
      const py = H + 3, pw = 54, pd = 44, ph = 38;
      b.box(cx, py + 2.5, cz, pw + 6, 5, pd + 6, '#cc8e47');
      b.box(cx, py + 5 + ph / 2, cz, pw, ph, pd, '#b33b27');
      for (const m of sides) {
        for (let j = -1; j <= 1; j++) {
          const wx = cx + j * 14;
          b.box(wx, py + 22, cz + m * (pd / 2 + 0.6), 9.2, 18, 1.4, '#ffa836');
          b.box(wx, py + 22, cz + m * (pd / 2 + 1.4), 5.6, 13, 0.8, '#fff0ad');
          line([wx, py + 14, cz + m * (pd / 2 + 1.8)], [wx, py + 30, cz + m * (pd / 2 + 1.8)], '#6e2316', 0.65);
          line([wx - 4.5, py + 22, cz + m * (pd / 2 + 1.8)], [wx + 4.5, py + 22, cz + m * (pd / 2 + 1.8)], '#6e2316', 0.65);
        }
        for (const s of sides) {
          b.cyl(cx + s * (pw / 2 + 0.5), py + 5 + ph / 2, cz + m * (pd / 2 + 0.5), 1.7, 2.0, ph, woodRed, 6);
        }
      }
      for (const s of sides) {
        for (const wz of [-10, 10]) {
          b.box(cx + s * (pw / 2 + 0.6), py + 22, cz + wz, 1.4, 18, 9.2, '#ffa836');
          b.box(cx + s * (pw / 2 + 1.4), py + 22, cz + wz, 0.8, 13, 5.6, '#fff0ad');
        }
      }
      b.box(cx, py + 5 + ph + 1.5, cz, pw + 4, 3.2, pd + 4, beamGreen);
      b.box(cx, py + 5 + ph + 4.5, cz, pw + 8, 2.6, pd + 8, beamBlue);
      hipRoof(cx, py + 5 + ph + 6.5, cz, 39, 32, 16, {
        colA: '#9e3828', colB: '#6e2424', endCol: '#521d20',
        edge: neonRed, ridge: trimGold, kick: 0.48, uSeg: 6, vSeg: 3, cornerLamp: true,
      });
    }
    for (const k of sides) for (const m of sides) cornerPavilion(k * 107, m * 31);

    // 前哨抱厦小轩
    b.box(0, H + 19, 34, 66, 26, 24, '#ad3524');
    for (const gx of [-22, -7, 7, 22]) b.cyl(gx, H + 19, 46.5, 1.6, 1.9, 26, '#e0422b', 6);
    hipRoof(0, H + 34, 34, 46, 21, 16, {
      colA: '#a83624', colB: '#732422', endCol: '#521d20',
      edge: neonRed, ridge: trimGold, kick: 0.5, uSeg: 6, vSeg: 3, cornerLamp: true,
    });

    // 中央三层主阁
    const tiers = [
      { y: H + 3, w: 126, d: 80, h: 48, rh: 24 },
      { y: H + 76, w: 94, d: 60, h: 38, rh: 22 },
      { y: H + 137, w: 66, d: 44, h: 32, rh: 28 },
    ];
    tiers.forEach((t, idx) => {
      b.box(0, t.y + 2.5, 0, t.w + 8, 5, t.d + 8, '#cf944a');
      b.box(0, t.y + 5 + t.h / 2, 0, t.w, t.h, t.d, woodRed);
      for (const m of sides) {
        const cols = 5 - idx;
        for (let j = -cols + 2; j <= cols - 2; j++) {
          const wx = j * (t.w / (cols * 1.1));
          b.box(wx, t.y + 5 + t.h * 0.5, m * (t.d / 2 + 0.6), t.w * 0.13, t.h * 0.62, 1.5, '#ff9d33');
          b.box(wx, t.y + 5 + t.h * 0.5, m * (t.d / 2 + 1.5), t.w * 0.08, t.h * 0.45, 0.9, '#fff0ad');
        }
        for (let j = -cols + 1; j <= cols - 1; j++) {
          b.cyl(j * (t.w / (cols * 0.92)), t.y + 5 + t.h / 2, m * (t.d / 2 + 2.2), 1.8, 2.1, t.h, '#eb462d', 6);
        }
        if (idx < 2) {
          for (const lx of [-t.w * 0.36, t.w * 0.36]) {
            lantern(lx, t.y + t.h + 1, m * (t.d / 2 + 6.5), 2.3, '#ff4d24', '#fff2bd', 3.0);
          }
        }
      }
      b.box(0, t.y + 5 + t.h + 1.4, 0, t.w + 6, 3.0, t.d + 6, beamGreen);
      b.box(0, t.y + 5 + t.h + 4.2, 0, t.w + 10, 2.6, t.d + 10, beamBlue);
      line([-t.w * 0.52, t.y + 5 + t.h + 5.8, t.d * 0.52 + 2], [t.w * 0.52, t.y + 5 + t.h + 5.8, t.d * 0.52 + 2], trimGold, 1.0);
      hipRoof(0, t.y + 5 + t.h + 6.8, 0, t.w * 0.72, t.d * 0.72, t.rh, {
        colA: '#a63826', colB: '#6e2424', endCol: '#4f1b1f',
        edge: neonRed, ridge: trimGold, kick: 0.44 + idx * 0.06,
        uSeg: 8 - idx, vSeg: 4, cornerLamp: true, gableSpan: idx === 2 ? 0.34 : 0.52,
      });
    });

    const topY = H + 137 + 5 + 32 + 6.8 + 28;
    for (const m of sides) spark(0, topY - 12, m * 16, '#fff6cf', 2.4);
    b.cyl(0, topY + 12, 0, 0.4, 2.6, 24, trimGold, 8);
    spark(0, topY + 25, 0, '#fff9e0', 2.5);
  }

  // =========================================================================
  // 银川-2：览山公园
  // 左侧熔金落日渐变光球 + 24 级宏阔通天石阶与护栏 + 山顶双翼弧形断开罗马柱廊 + 阅海湖熔金波光倒影
  // =========================================================================
  else if (id === 1 && n === 2) {
    // 1. 左侧熔金落日渐变光球与晚霞云带
    const sx = -126, sy = 128, sz = -78;
    b.ball(sx, sy, sz, 18, 18, 18, '#fff7d1');
    b.ball(sx, sy, sz, 27, 27, 25, '#ffcc55');
    b.ball(sx, sy, sz, 40, 36, 28, '#ff8230');
    b.ball(sx, sy, sz, 56, 44, 24, '#b84c5c');
    spark(sx, sy, sz + 18, '#fffbe0', 2.6);
    for (let i = 0; i < 6; i++) {
      const yy = 94 + i * 11;
      const w = 135 - i * 10;
      const col = ['#ff9e4a', '#f0763f', '#bd635d', '#78588a', '#4760a8', '#354f94'][i];
      line([sx - 35, yy, sz - 6], [sx + w, yy + i * 2.5, sz - 10], col, 0.9);
    }
    for (let i = 0; i < 4; i++) {
      line([15, 118 + i * 10, -86], [168, 114 + i * 11, -86], i % 2 ? '#344c8c' : '#4360ab', 0.72);
    }

    // 2. 阅海湖与熔金波光倒影
    const lakeY = 66;
    b.box(-20, lakeY - 2, -60, 326, 3.0, 56, '#244666');
    for (let i = 0; i < 18; i++) {
      const t = i / 17;
      const rz = -38 - t * 44;
      const rw = 46 + sin(t * PI) * 58 + rnd() * 24;
      const rx = -112 + t * 24 + (rnd() - 0.5) * 18;
      const col = i < 6 ? '#ffe080' : i < 12 ? '#ff9e42' : '#e37362';
      line([rx - rw / 2, lakeY + 0.5, rz], [rx + rw / 2, lakeY + 0.5, rz], col, 1.0);
      if (i % 2 === 0) spark(rx + (rnd() - 0.5) * 28, lakeY + 1.0, rz, '#fff0b3', 1.6);
    }
    for (let i = 0; i < 8; i++) {
      const rz = -42 - i * 5.2;
      line([-25, lakeY + 0.4, rz], [115, lakeY + 0.4, rz], i % 2 ? '#457196' : '#8596b0', 0.65);
    }

    // 3. 24 级宏阔通天石阶与斜向护栏
    const steps = 24;
    const zStart = 92, zEnd = -16, yTop = 76;
    const stepD = (zStart - zEnd) / steps;
    const stepH = yTop / steps;
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const y = (i + 1) * stepH;
      const z = zStart - (i + 0.5) * stepD;
      const w = lerp(96, 78, t);
      const isLanding = (i === 5 || i === 11 || i === 17);
      b.box(0, y - stepH / 2, z, w, stepH, stepD + 0.8, isLanding ? '#b89f85' : (i % 2 ? '#947e6a' : '#7d6a5a'));
      line([-w / 2, y + 0.25, z + stepD / 2], [w / 2, y + 0.25, z + stepD / 2],
        isLanding ? '#ffda8e' : '#e0c39d', isLanding ? 1.05 : 0.62);
    }
    for (const k of sides) {
      const bot = [k * 49, 2.5, zStart + 1];
      const top = [k * 40, yTop + 4.5, zEnd];
      line(bot, top, '#e0c094', 1.15);
      line([bot[0], bot[1] + 5.5, bot[2]], [top[0], top[1] + 5.5, top[2]], '#fae0b4', 0.95);
      for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const px = lerp(bot[0], top[0], t);
        const py = lerp(bot[1], top[1], t);
        const pz = lerp(bot[2], top[2], t);
        b.box(px, py + 2.8, pz, 2.6, 6.2, 2.6, '#d9b88c');
        if (i % 2 === 0) spark(px, py + 7.2, pz, '#ffe08a', 1.8);
      }
    }
    b.box(0, 1.0, zStart + 24, 156, 2, 48, '#38302c');
    ring(0, 2.3, zStart + 24, 19, '#f0b869', 0.8, 18);
    spark(64, 16, zStart + 14, '#ff8d47', 1.7);
    spark(-62, 10, zStart + 22, '#ffcf66', 1.5);

    // 4. 山顶双翼弧形断开罗马柱廊（柱础 / 柱身 / 科林斯柱头 / 圆拱券）
    const plazaY = yTop;
    b.box(0, plazaY - 2, -26, 134, 4, 34, '#a68c70');

    function romanBay(x, z, yaw, w = 12.6, h = 29, isEndPier = false) {
      const tx = cos(yaw), tz = -sin(yaw);
      const nx = sin(yaw), nz = cos(yaw);
      const stone = '#e0b063', dark = '#6e492c', hi = '#fff0bd';
      b.box(x, plazaY + 1.5, z, w + 1.2, 3, 7.6, '#b88a4a', yaw);
      if (isEndPier) {
        b.box(x, plazaY + h * 0.54, z, w + 1.5, h * 0.92, 8.2, stone, yaw);
        b.box(x, plazaY + h * 0.34, z + nz * 4.2, w * 0.45, h * 0.48, 1.4, '#361f18', yaw);
        spark(x + nx * 4.8, plazaY + h * 0.32, z + nz * 4.8, '#ff6a3d', 1.8);
      } else {
        for (const s of sides) {
          const px = x + s * tx * (w * 0.44);
          const pz = z + s * tz * (w * 0.44);
          b.box(px, plazaY + 4.0, pz, 3.6, 2.2, 4.6, hi, yaw);
          b.cyl(px, plazaY + 13.5, pz, 1.32, 1.52, 17, stone, 8);
          line([px + nx * 1.45, plazaY + 5, pz + nz * 1.45], [px + nx * 1.45, plazaY + 22, pz + nz * 1.45], hi, 0.72);
          b.cyl(px, plazaY + 22.8, pz, 2.35, 1.42, 2.4, '#f5d287', 8);
          b.box(px, plazaY + 24.4, pz, 4.0, 1.2, 4.4, hi, yaw);
        }
        const rad = w * 0.34, ay = plazaY + 22.0;
        for (let j = 0; j < 10; j++) {
          const a0 = PI * j / 10, a1 = PI * (j + 1) / 10;
          const p0f = [x + tx * rad * cos(a0) + nx * 2.4, ay + rad * sin(a0), z + tz * rad * cos(a0) + nz * 2.4];
          const p1f = [x + tx * rad * cos(a1) + nx * 2.4, ay + rad * sin(a1), z + tz * rad * cos(a1) + nz * 2.4];
          const p0b = [p0f[0] - nx * 4.8, p0f[1], p0f[2] - nz * 4.8];
          const p1b = [p1f[0] - nx * 4.8, p1f[1], p1f[2] - nz * 4.8];
          b.face([p0f, p1f, p1b, p0b], dark);
          const topY = plazaY + h * 0.86 + 2;
          b.face([p0f, [p0f[0], topY, p0f[2]], [p1f[0], topY, p1f[2]], p1f], stone);
          b.face([p1b, [p1b[0], topY, p1b[2]], [p0b[0], topY, p0b[2]], p0b], stone);
          line(p0f, p1f, hi, 0.9);
        }
      }
      b.box(x, plazaY + h * 0.94, z, w + 1.2, 4.8, 7.2, stone, yaw);
      line(
        [x - tx * w * 0.56 + nx * 3.8, plazaY + h + 1.2, z - tz * w * 0.56 + nz * 3.8],
        [x + tx * w * 0.56 + nx * 3.8, plazaY + h + 1.2, z + tz * w * 0.56 + nz * 3.8],
        hi, 1.15
      );
      spark(x + nx * 3.9, plazaY + 4.0, z + nz * 3.9, '#ffdf85', 1.45);
    }

    const arcR = 235, arcCz = -26 + arcR;
    for (const angDeg of [-14.5, -11.4, -8.3]) {
      const a = angDeg * PI / 180;
      romanBay(arcR * sin(a), arcCz - arcR * cos(a), -a, 12.6, 29, angDeg === -14.5);
    }
    for (const angDeg of [-1.2, 1.9, 5.0, 8.1, 11.2, 14.3]) {
      const a = angDeg * PI / 180;
      romanBay(arcR * sin(a), arcCz - arcR * cos(a), -a, 12.6, 29, false);
    }

    // 5. 两侧苍翠山坡林海
    for (const k of sides) {
      for (let j = 0; j < 7; j++) {
        const z = 88 - j * 20;
        const t = j / 6;
        const baseX = k * lerp(82, 74, t);
        const h = lerp(24, k > 0 ? 86 : 74, t);
        b.ball(baseX + k * 28, h * 0.35, z, 54, h * 0.58, 34, j % 2 ? '#184f34' : '#246b42');
        b.ball(baseX + k * 66, h * 0.28, z - 8, 48, h * 0.48, 32, '#133d29');
        for (let m = 0; m < 4; m++) {
          const tx = baseX + k * (4 + m * 22 + (rnd() - 0.5) * 10);
          const tz = z + (rnd() - 0.5) * 14;
          const th = 22 + rnd() * 20;
          if (k > 0 && j >= 4 && m >= 1) poplar(tx, h * 0.65, tz, th * 1.45, '#1b4728', '#367038');
          else cedar(tx, h * 0.45, tz, th, 0.32, ['#14472d', '#22633b', '#38824e'], 3);
        }
      }
    }
    line([-148, 62, -26], [-62, 82, -24], '#d9a457', 0.85);
  }

  // =========================================================================
  // 银川-3：西夏王陵
  // 三层叠嶂贺兰山剪影（暮紫+暖玫瑰金脊线）+ 15 层圆钝锥形夯土陵台风蚀纹理 + 残垣断壁 + 白杨防风林
  // =========================================================================
  else if (id === 1) {
    // 1. 三层叠嶂贺兰山剪影
    function mountainRidge(z, pts, fillBot, fillTop, ridgeCol) {
      for (let i = 0; i < pts.length - 1; i++) {
        const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
        const midY = (y0 + y1) * 0.38;
        b.face([[x0, 0, z], [x1, 0, z], [x1, midY, z], [x0, midY, z]], fillBot);
        b.face([[x0, midY, z], [x1, midY, z], [x1, y1, z - 2], [x0, y0, z - 2]], fillTop);
        line([x0, y0, z - 1.6], [x1, y1, z - 1.6], ridgeCol, 1.25);
        if (i % 2 === 0 && i < pts.length - 2) {
          line([x0, y0, z - 1.2], [lerp(x0, x1, 0.7), midY * 0.85, z + 0.5], ridgeCol, 0.52);
        }
      }
    }
    mountainRidge(-74, [
      [-178, 72], [-152, 118], [-126, 108], [-98, 134], [-68, 112], [-42, 126],
      [-12, 92], [18, 114], [48, 136], [78, 118], [108, 104], [142, 116], [178, 86],
    ], '#3d2d52', '#5f4575', '#ffb399');
    mountainRidge(-56, [
      [-178, 56], [-144, 86], [-110, 96], [-78, 80], [-48, 92],
      [-8, 66], [30, 88], [62, 96], [96, 76], [134, 84], [178, 62],
    ], '#4f3542', '#7d505c', '#ffbe8a');
    mountainRidge(-38, [
      [-178, 42], [-136, 62], [-96, 54], [-58, 68], [-22, 46],
      [22, 50], [66, 68], [108, 58], [148, 66], [178, 46],
    ], '#5c3f2b', '#875f3c', '#e8ab68');

    // 2. 15 层圆钝锥形夯土陵台（饱满圆弧收分 + 风蚀凹缝 + 雨蚀冲沟块体）
    const levels = 15, totalH = 114, lh = totalH / levels;
    for (let j = 0; j < levels; j++) {
      const t0 = j / levels, t1 = (j + 1) / levels;
      const rBot = 62 * (1 - 0.72 * (t0 ** 1.38));
      const rTop = 62 * (1 - 0.72 * (t1 ** 1.38));
      const cy = 6 + (j + 0.5) * lh;
      b.cyl(0, cy, 0, rTop, rBot, lh + 0.5, ['#d69345', '#e8a855', '#b87433', '#f0b866'][j % 4], 14, j * 0.14);
      ring(0, cy + lh * 0.45, 0, (rTop + rBot) * 0.5 - 0.1, j % 2 ? '#ffd078' : '#7a4420', 0.78, 14, j * 0.14);
      const count = max(6, Math.floor(16 - j * 0.6));
      for (let i = 0; i < count; i++) {
        const a = TAU * i / count + j * 0.42 + (rnd() - 0.5) * 0.18;
        const rr = lerp(rBot, rTop, 0.5) - 0.6;
        const bx = rr * cos(a), bz = rr * sin(a);
        const lit = bx * -0.5 + bz * 0.85 > 0;
        b.box(bx, cy + (rnd() - 0.5) * 1.4, bz, 3.2 + rnd() * 3.8, lh * (0.75 + rnd() * 0.35), 2.8, lit ? '#f2bf6d' : '#8f5228', -a);
      }
    }
    b.ball(0, 6 + totalH - 1.5, 0, 17.5, 5.2, 17.5, '#f0b965');
    ring(0, 6 + totalH - 0.8, 0, 16.5, '#ffda8f', 0.9, 14);

    // 3. 低台基、踏步台阶与护栏
    b.box(0, 4.0, 22, 146, 8, 92, '#a36634');
    b.box(0, 8.2, 22, 148, 1.2, 94, '#de9e52');
    for (let i = 0; i < 6; i++) {
      b.box(0, 0.7 + i * 1.2, 74 - i * 2.2, 34, 1.2, 2.6, '#d9b98c');
      line([-17, 1.3 + i * 1.2, 75.3 - i * 2.2], [17, 1.3 + i * 1.2, 75.3 - i * 2.2], '#f5ddb3', 0.72);
    }
    for (const k of sides) {
      line([k * 20, 11.5, 68], [k * 74, 11.5, 68], '#d9a666', 0.72);
      line([k * 74, 11.5, 68], [k * 74, 11.5, 32], '#d9a666', 0.72);
    }

    // 4. 两侧苍凉残垣断壁
    const ruins = [
      { x: -112, z: 14, w: 72, d: 18, h: 28 },
      { x: -156, z: 24, w: 30, d: 22, h: 22 },
      { x: -64, z: 6, w: 28, d: 16, h: 19 },
      { x: 64, z: 6, w: 28, d: 16, h: 21 },
      { x: 132, z: 18, w: 62, d: 26, h: 36 },
      { x: 92, z: 24, w: 28, d: 18, h: 18 },
    ];
    for (const rn of ruins) {
      const segs = 5, sw = rn.w / segs;
      for (let i = 0; i < segs; i++) {
        const hh = rn.h * (0.62 + 0.48 * sin(i * 1.7 + rn.x * 0.1) ** 2);
        const rx = rn.x - rn.w / 2 + (i + 0.5) * sw;
        b.box(rx, hh / 2, rn.z, sw + 0.6, hh, rn.d, i % 2 ? '#cf8d40' : '#b07032');
        for (let y = 7; y < hh; y += 7.5) {
          line([rx - sw / 2, y, rn.z + rn.d / 2 + 0.3], [rx + sw / 2, y, rn.z + rn.d / 2 + 0.3], '#f2bc6b', 0.58);
        }
        line([rx - sw / 2, hh + 0.3, rn.z + rn.d / 2], [rx + sw / 2, hh + 0.3, rn.z + rn.d / 2], '#ffd080', 0.78);
      }
    }

    // 5. 白杨防风林
    for (const k of sides) {
      for (let i = 0; i < 8; i++) {
        poplar(k * (54 + i * 16 + (rnd() - 0.5) * 4), 0, -12 - rnd() * 14, 26 + rnd() * 20, '#2e592b', '#52823e');
      }
    }

    // 6. 前景参道与浮尘金星
    b.box(0, 0.5, 92, 56, 1, 46, '#4f4033');
    for (const k of sides) {
      line([k * 28, 1.3, 114], [k * 22, 1.3, 72], '#c99f6b', 0.78);
      for (let i = 0; i < 4; i++) b.ball(k * (46 + i * 24), 2.5, 86 + (rnd() - 0.5) * 18, 9, 4.5, 6, '#4c632e');
    }
    for (let i = 0; i < 14; i++) {
      spark((rnd() - 0.5) * 260, 14 + rnd() * 110, -24 + rnd() * 60, i % 2 ? '#ffe099' : '#ffc094', 1.3);
    }
  }

  // =========================================================================
  // 南京-1：中山陵
  // 21 级宏阔长阶（中轴分隔石栏+花坛宝瓶）+ 苍翠雪松与秋红枫树 + 汉白玉壁柱 + 蓝底金字竖额 + 三座圆拱门与钴蓝琉璃瓦重檐祭堂 + 紫金山柔黛山影
  // =========================================================================
  else if (n === 1) {
    const marble = '#f0ebde', marbleMid = '#d6cfbe';
    const cobalt = '#145ad1', cobaltHi = '#2478f0', cobaltIce = '#a8e0ff', navyDeep = '#0e3d94';
    const gold = '#ffdf70';

    // 1. 紫金山柔黛山影
    const mtnPts = [
      [-180, 74], [-145, 118], [-102, 146], [-56, 178], [-8, 198],
      [42, 224], [88, 212], [134, 174], [180, 126],
    ];
    for (let i = 0; i < mtnPts.length - 1; i++) {
      const [x0, y0] = mtnPts[i], [x1, y1] = mtnPts[i + 1];
      b.face([[x0, 0, -96], [x1, 0, -96], [x1, y1, -104], [x0, y0, -104]], '#3a5482');
      b.face([[x0, y0 * 0.72, -94], [x1, y1 * 0.72, -94], [x1, y1, -102], [x0, y0, -102]], '#5473a3');
      line([x0, y0, -101], [x1, y1, -101], '#9bbbe6', 1.15);
    }

    // 2. 21 级宏阔长阶（中轴分隔石栏 + 花坛宝瓶）
    const steps = 21, zStart = 118, zEnd = -8, yPlat = 105;
    const sD = (zStart - zEnd) / steps, sH = yPlat / steps;
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const y = (i + 1) * sH;
      const z = zStart - (i + 0.5) * sD;
      const w = lerp(224, 152, t);
      const isPlat = (i === 5 || i === 12 || i === 20);
      b.box(0, y - sH / 2, z, w, sH, sD + 1.0, isPlat ? marble : (i % 2 ? '#d6cfbe' : '#bfb7a6'));
      line([-w / 2, y + 0.25, z + sD / 2], [w / 2, y + 0.25, z + sD / 2],
        isPlat ? '#fff9eb' : '#f0e8d5', isPlat ? 1.05 : 0.62);
    }
    for (const k of sides) {
      for (let i = 10; i < steps; i++) {
        const t = i / (steps - 1);
        const y = (i + 1) * sH, z = zStart - (i + 0.5) * sD;
        const ix = k * lerp(34, 29, t);
        b.box(ix, y + 1.6, z, 3.8, 3.6, sD + 0.6, '#27703b');
        b.ball(ix, y + 4.0, z, 3.0, 2.2, 3.0, i % 2 ? '#328a49' : '#45a659');
        line([ix + k * 2.5, y + 3.0, z + sD / 2], [ix + k * 2.5, y + 3.0, z - sD / 2], marble, 0.8);
      }
      const b0 = [k * 112, 5, zStart], b1 = [k * 76, yPlat + 5, zEnd];
      line(b0, b1, marble, 1.2);
      line([b0[0], b0[1] + 5.5, b0[2]], [b1[0], b1[1] + 5.5, b1[2]], '#fffaf0', 1.0);
      for (const [fx, fy, fz, sc] of [
        [k * 96, 8, zStart - 6, 1.25], [k * 78, 28, zStart - 30, 1.05],
        [k * 62, 50, zStart - 54, 0.92], [k * 44, 72, zStart - 78, 0.8],
      ]) {
        b.cyl(fx, fy + 2.5 * sc, fz, 2.2 * sc, 3.2 * sc, 5 * sc, marbleMid, 8);
        b.ball(fx, fy + 6.5 * sc, fz, 5.2 * sc, 3.2 * sc, 5.2 * sc, marble);
        b.ball(fx, fy + 9.2 * sc, fz, 4.2 * sc, 2.0 * sc, 4.2 * sc, '#ffd447');
        spark(fx, fy + 10.6 * sc, fz, '#fff3bf', 1.4);
      }
    }

    // 3. 苍翠雪松与秋红枫树
    for (const k of sides) {
      for (let j = 0; j < 6; j++) {
        const z = 104 - j * 22, t = j / 5;
        const y = lerp(4, 88, t), bx = k * lerp(128, 92, t);
        b.ball(bx, y + 6, z, 28, 13, 18, j % 2 ? '#1a5e39' : '#2b7d48');
        cedar(bx + k * 24, y, z - 6, 56 + rnd() * 24, 0.29, ['#124d34', '#1d6b44', '#2e8c56', '#42a666'], 4);
      }
      maple(k * 96, 84, -8, 19, ['#991f2e', '#cc333a', '#eb5442']);
      maple(k * 124, 62, 16, 22, ['#8f1c2b', '#c42e36', '#e64c3c']);
      maple(k * 144, 34, 48, 18, ['#801a28', '#b32b34', '#d94538']);
    }

    // 4. 汉白玉祭堂（耳房 + 壁柱 + 三座圆拱门 + 蓝底金字竖额 + 钴蓝琉璃瓦重檐）
    const hy = yPlat, hz = -36;
    b.box(0, hy + 4, hz + 8, 152, 8, 72, marble);
    for (const k of sides) {
      b.box(k * 56, hy + 38, hz + 10, 32, 62, 54, marble);
      b.box(k * 56, hy + 70, hz + 10, 35, 4.5, 58, '#fffaf0');
      for (const px of [-9, 0, 9]) line([k * 56 + px, hy + 10, hz + 37.5], [k * 56 + px, hy + 68, hz + 37.5], '#bab2a2', 0.72);
      b.cyl(k * 80, hy + 20, hz + 20, 4, 4.5, 22, marbleMid, 8);
      b.ball(k * 80, hy + 35, hz + 20, 4.8, 4.2, 4.8, '#465466');
    }
    b.box(0, hy + 38, hz + 4, 86, 62, 46, '#ded8c8');
    for (const px of [-36, -13, 13, 36]) {
      b.box(px, hy + 36, hz + 28.5, 6.2, 54, 4.2, marble);
      b.box(px, hy + 62, hz + 29, 7.6, 3.2, 5.0, '#fffaf0');
    }
    for (const a of [{ x: 0, r: 9.8, h: 17 }, { x: -24.5, r: 6.4, h: 12 }, { x: 24.5, r: 6.4, h: 12 }]) {
      const zf = hz + 27.6;
      b.box(a.x, hy + 8 + a.h / 2, zf, a.r * 2, a.h, 2.8, navyDeep);
      for (let j = 0; j < 12; j++) {
        const a0 = PI * j / 12, a1 = PI * (j + 1) / 12;
        const p0 = [a.x + a.r * cos(a0), hy + 8 + a.h + a.r * sin(a0), zf + 1.5];
        const p1 = [a.x + a.r * cos(a1), hy + 8 + a.h + a.r * sin(a1), zf + 1.5];
        b.face([[a.x, hy + 8 + a.h, zf + 1.5], p0, p1], navyDeep);
        line(p0, p1, '#fff5de', 0.95);
      }
      for (let gx = -a.r + 3; gx < a.r - 1; gx += 3.2) {
        line([a.x + gx, hy + 8, zf + 1.6], [a.x + gx, hy + 8 + a.h + a.r * 0.65, zf + 1.6], '#5082c4', 0.62);
      }
      spark(a.x, hy + 16, zf + 2.0, '#ffefbf', 1.4);
    }
    b.box(0, hy + 68, hz + 6, 94, 8, 52, marble);
    for (const ey of [hy + 55, hy + 64, hy + 72]) line([-46, ey, hz + 31], [46, ey, hz + 31], '#fff7e6', 0.9);
    const ez = hz + 32.8;
    b.box(0, hy + 68, ez, 11.5, 19.5, 2.2, '#0f4ec2');
    polyline([
      [-6.2, hy + 58, ez + 1.4], [6.2, hy + 58, ez + 1.4],
      [6.2, hy + 78, ez + 1.4], [-6.2, hy + 78, ez + 1.4],
    ], gold, 1.05, true);
    for (const gy of [hy + 74, hy + 70, hy + 66, hy + 62]) {
      line([-2.8, gy, ez + 1.6], [2.8, gy, ez + 1.6], '#fff5cc', 0.85);
      spark(0, gy, ez + 1.7, '#ffe899', 1.25);
    }
    hipRoof(0, hy + 75, hz + 4, 62, 34, 16, {
      colA: cobaltHi, colB: cobalt, endCol: navyDeep,
      edge: cobaltIce, ridge: '#c2e8ff', kick: 0.34, uSeg: 8, vSeg: 4, ridgeFinial: false,
    });
    b.box(0, hy + 92, hz + 4, 82, 11, 46, '#143b8c');
    for (let i = -5; i <= 5; i++) line([i * 7.2, hy + 87, hz + 28], [i * 7.2, hy + 97, hz + 28], '#ffcf66', 0.65);
    hipRoof(0, hy + 98, hz + 4, 54, 30, 34, {
      colA: '#2e88ff', colB: '#1357cf', endCol: navyDeep,
      edge: '#a8e0ff', ridge: '#d4f2ff', kick: 0.36, uSeg: 9, vSeg: 4, ridgeFinial: true,
    });
    for (const k of sides) spark(k * 31, hy + 141, hz + 4, '#e6f8ff', 2.1);
  }

  // =========================================================================
  // 南京-2：夫子庙秦淮河
  // 左侧四柱三间牌坊 + 八角攒尖顶魁星阁与粉墙黛瓦马头墙 + 5 艘暖金顶彩绘画舫游船（灯笼+碎金倒影）
  // =========================================================================
  else if (n === 2) {
    const whiteWall = '#f0eadc', darkTile = '#2d384a', roofEdge = '#a8c0db';
    const woodDark = '#6b2f24', gold = '#ffd066', lanternRed = '#ff4d24';

    // 1. 秦淮河碧水与青石驳岸
    b.box(0, 1.0, 48, 366, 2.0, 96, '#18424a');
    b.box(0, 6.0, 2, 366, 10, 24, '#9e978e');
    b.box(0, 11.4, 13, 366, 1.2, 2.4, '#c7bfb2');
    for (let x = -170; x <= 170; x += 18) line([x, 12, 13], [x, 17, 13], '#d6cebe', 0.78);
    line([-180, 16.5, 13], [180, 16.5, 13], '#f0e8d8', 0.92);
    for (let x = -160; x <= 150; x += 26) lantern(x, 22, 13, 2.2, lanternRed, '#fff0b3', 2.0);

    // 2. 左侧四柱三间三楼式牌坊
    const px = -124, pz = -10;
    const cols = [-36, -14, 14, 36];
    for (let i = 0; i < 4; i++) {
      const cx = px + cols[i], h = (i === 1 || i === 2) ? 62 : 48;
      b.box(cx, 13.5, pz, 5.2, 5.5, 8.2, '#b8b0a2');
      b.cyl(cx, 11 + h / 2, pz, 1.7, 2.1, h, woodDark, 8);
      line([cx, 12, pz + 2.2], [cx, 11 + h, pz + 2.2], '#d98855', 0.75);
    }
    for (const ey of [34, 46, 56]) line([px - 38, ey, pz], [px + 38, ey, pz], '#a63f2e', 1.25);
    b.box(px, 51.5, pz + 1.5, 22, 11, 2.4, '#176ce0');
    polyline([
      [px - 11.4, 45.8, pz + 3.0], [px + 11.4, 45.8, pz + 3.0],
      [px + 11.4, 57.2, pz + 3.0], [px - 11.4, 57.2, pz + 3.0],
    ], gold, 1.0, true);
    for (const gx of [-6, 0, 6]) spark(px + gx, 51.5, pz + 3.2, '#fff2c2', 1.35);
    hipRoof(px, 73, pz, 23, 10, 14, {
      colA: '#3d4d66', colB: darkTile, endCol: '#1e2736',
      edge: roofEdge, ridge: gold, kick: 0.56, uSeg: 5, vSeg: 3, cornerLamp: true,
    });
    for (const k of sides) {
      hipRoof(px + k * 27, 56, pz, 14, 9, 10, {
        colA: '#3d4d66', colB: darkTile, endCol: '#1e2736',
        edge: roofEdge, ridge: gold, kick: 0.55, uSeg: 4, vSeg: 2, cornerLamp: true,
      });
      lantern(px + k * 25, 42, pz + 4.5, 2.2, lanternRed, '#fff0b3', 2.0);
    }

    // 3. 中央八角攒尖顶魁星阁
    const kx = 26, kz = -22;
    function octRoof(x, y, z, rBot, rTop, h, hasFinial = false) {
      for (let i = 0; i < 8; i++) {
        const a0 = TAU * (i - 0.5) / 8 + PI / 8;
        const a1 = TAU * (i + 0.5) / 8 + PI / 8;
        const am = (a0 + a1) / 2;
        const p0 = [x + rBot * cos(a0), y + 4.5, z + rBot * sin(a0)];
        const p1 = [x + rBot * cos(a1), y + 4.5, z + rBot * sin(a1)];
        const pm = [x + rBot * cos(PI / 8) * cos(am), y, z + rBot * cos(PI / 8) * sin(am)];
        const q0 = [x + rTop * cos(a0), y + h, z + rTop * sin(a0)];
        const q1 = [x + rTop * cos(a1), y + h, z + rTop * sin(a1)];
        const col = i % 2 ? '#3d4d66' : darkTile;
        b.face([p0, pm, q0], col);
        b.face([pm, q1, q0], col);
        b.face([pm, p1, q1], col);
        const mid = [lerp(p0[0], q0[0], 0.52), lerp(p0[1], q0[1], 0.36), lerp(p0[2], q0[2], 0.52)];
        polyline([p0, mid, q0], gold, 1.0);
        line(p0, pm, roofEdge, 0.78);
        line(pm, p1, roofEdge, 0.78);
        spark(p0[0], p0[1] + 0.6, p0[2], '#ffe59c', 1.3);
      }
      if (hasFinial) {
        b.cyl(x, y + h + 8, z, 0.5, 2.2, 16, gold, 8);
        spark(x, y + h + 16.5, z, '#fff6d1', 2.2);
      }
    }
    const kTiers = [
      { y: 12, r: 26, h: 24, rr: 36, rh: 12, topR: 19 },
      { y: 40, r: 20, h: 20, rr: 30, rh: 12, topR: 14 },
      { y: 64, r: 14, h: 17, rr: 25, rh: 36, topR: 1.2 },
    ];
    kTiers.forEach((t, idx) => {
      b.cyl(kx, t.y + t.h / 2, kz, t.r, t.r, t.h, '#7a3426', 8, PI / 8);
      for (let i = 0; i < 8; i++) {
        const a = TAU * i / 8;
        b.box(kx + (t.r + 0.6) * cos(a), t.y + t.h * 0.52, kz + (t.r + 0.6) * sin(a),
          t.r * 0.42, t.h * 0.56, 1.2, '#ffb845', -a + PI / 2);
      }
      ring(kx, t.y + 3, kz, t.r + 2.2, '#f0b85c', 0.9, 8, PI / 8);
      octRoof(kx, t.y + t.h, kz, t.rr, t.topR, t.rh, idx === 2);
    });
    b.box(kx, 51, kz + 20.5, 11, 5.2, 1.4, '#174ec2');
    line([kx - 4, 51, kz + 21.5], [kx + 4, 51, kz + 21.5], gold, 0.85);

    // 4. 粉墙黛瓦马头墙建筑群 + 临河水榭长廊
    b.box(38, 19, -2, 178, 16, 16, '#6e3228');
    hipRoof(38, 28, -2, 108, 11, 10, {
      colA: '#3a485e', colB: darkTile, endCol: '#1e2736',
      edge: roofEdge, ridge: '#e3c088', kick: 0.25, uSeg: 8, vSeg: 2, ridgeFinial: false,
    });
    function whiteHouse(x, z, w, h, d, stepWall = true) {
      b.box(x, 11 + h / 2, z, w, h, d, whiteWall);
      hipRoof(x, 11 + h, z, w * 0.62, d * 0.62, 14, {
        colA: '#3a485e', colB: darkTile, endCol: '#212b3b',
        edge: roofEdge, ridge: '#d0dce8', kick: 0.2, uSeg: 4, vSeg: 2, ridgeFinial: false,
      });
      for (const mx of [-w * 0.24, w * 0.24]) b.box(x + mx, 11 + h * 0.56, z + d / 2 + 0.6, 5.5, 7.5, 1.0, '#4a3128');
      if (stepWall) {
        for (const k of sides) {
          for (let s = 0; s < 3; s++) {
            const sh = h + 5 + s * 6, sz = z + (s - 1) * d * 0.3;
            b.box(x + k * (w / 2 + 1.2), 11 + sh / 2, sz, 2.8, sh, d * 0.32, '#fffaf0');
            b.box(x + k * (w / 2 + 1.2), 11 + sh + 1.0, sz, 4.2, 2.0, d * 0.36, darkTile);
          }
        }
      }
    }
    whiteHouse(-26, -34, 46, 36, 32, true);
    whiteHouse(76, -32, 52, 42, 34, true);
    whiteHouse(126, -24, 38, 30, 26, true);
    whiteHouse(166, -12, 26, 26, 24, false);

    for (const [tx, tz, tr] of [[-74, -6, 17], [-60, -18, 19], [-4, -10, 12], [116, -6, 15], [146, -18, 18]]) {
      maple(tx, 10, tz, tr, ['#154d2d', '#22703c', '#36914c']);
    }
    for (const [bx, bw, bh] of [[-62, 28, 72], [-28, 22, 66], [8, 18, 62], [62, 24, 68], [108, 28, 60]]) {
      b.box(bx, bh / 2, -68, bw, bh, 18, '#3f5673');
      for (let y = 26; y < bh - 4; y += 8) line([bx - bw * 0.42, y, -58.5], [bx + bw * 0.42, y, -58.5], '#7fa2c4', 0.52);
    }

    // 5. 5 艘暖金顶彩绘画舫游船（灯笼 + 碎金倒影）
    function boat(x, z, yaw = 0, len = 42, wid = 13) {
      const tx = cos(yaw), tz = -sin(yaw);
      const nx = sin(yaw), nz = cos(yaw);
      b.box(x, 3.8, z, len, 4.2, wid, '#752a20', yaw);
      for (const s of sides) {
        b.box(x + s * tx * (len * 0.52), 5.6, z + s * tz * (len * 0.52), 7.5, 4.0, wid * 0.72, '#8c3227', yaw, 0, s * 0.22);
        spark(x + s * tx * (len * 0.34) + nx * (wid * 0.56), 5.2, z + s * tz * (len * 0.34) + nz * (wid * 0.56), '#ff6e36', 1.4);
      }
      b.box(x, 8.8, z, len * 0.68, 6.8, wid * 0.86, '#d94826', yaw);
      b.box(x, 8.8, z, len * 0.6, 4.5, wid * 0.9, '#ffe073', yaw);
      for (let j = -2; j <= 2; j++) {
        const lx = x + j * tx * (len * 0.14), lz = z + j * tz * (len * 0.14);
        line([lx + nx * wid * 0.46, 5.8, lz + nz * wid * 0.46],
          [lx + nx * wid * 0.46, 12.2, lz + nz * wid * 0.46], '#73241a', 0.68);
      }
      b.box(x, 12.8, z, len * 0.78, 1.8, wid * 1.04, '#ffc82e', yaw);
      b.box(x, 14.0, z, len * 0.72, 1.2, wid * 0.72, '#ffe066', yaw);
      line([x - tx * len * 0.36, 14.8, z - tz * len * 0.36], [x + tx * len * 0.36, 14.8, z + tz * len * 0.36], '#fff5bd', 1.05);
      for (const s of sides) lantern(x + s * tx * (len * 0.42), 10.6, z + s * tz * (len * 0.42), 1.9, lanternRed, '#fff2bd', 1.2);
      for (let i = 0; i < 6; i++) {
        const rz = z + wid * 0.75 + i * 4.2;
        const rw = len * (0.72 - i * 0.08) + (rnd() - 0.5) * 6;
        line([x - rw / 2, 2.0, rz], [x + rw / 2, 2.0, rz], i < 3 ? '#ffd466' : '#ff8c38', 0.9 - i * 0.08);
      }
    }
    boat(-118, 42, 0.14, 42, 13);
    boat(-58, 36, 0.08, 44, 13);
    boat(12, 54, -0.1, 46, 14);
    boat(26, 26, 0.02, 42, 12.5);
    boat(92, 34, -0.06, 42, 13);

    for (let i = 0; i < 16; i++) {
      const rx = -158 + rnd() * 316, rz = 24 + rnd() * 64;
      line([rx - 12, 2.05, rz], [rx + 12, 2.05, rz], i % 3 === 0 ? '#ffda78' : '#589ba3', 0.65);
    }
  }

  // =========================================================================
  // 南京-3：紫峰大厦
  // 5 段错落阶梯式冷蓝月白玻璃幕墙 + 闪电尖塔 + 右下角翡翠绿鼓楼环岛 + 周边天际线
  // =========================================================================
  else {
    const deepGlass = '#1b4f8c', glass = '#286db8', glassHi = '#55a8e8', moonWhite = '#e3f5ff';
    const ice = '#a6deff', spireCol = '#f0faff';

    b.box(0, 1.0, 0, 326, 2.0, 224, '#142238');

    function curtainBlock(x, z, y0, y1, w, d, opts = {}) {
      const h = y1 - y0, cy = (y0 + y1) / 2;
      const { step = 10, body = glass, edge = ice, hasMullion = true, whiteSide = false } = opts;
      b.box(x, cy, z, w, h, d, body);
      if (whiteSide) b.box(x + w * 0.46, cy, z - d * 0.06, w * 0.14, h, d * 0.88, '#b8dcf2');
      for (let y = y0 + step; y < y1; y += step) {
        const isBelt = ((y - y0) / step) % 3 === 0;
        b.box(x, y, z, w + 0.8, isBelt ? 1.8 : 1.0, d + 0.8, isBelt ? moonWhite : glassHi);
      }
      for (const k of sides) {
        for (const m of sides) {
          line([x + k * w / 2, y0, z + m * d / 2], [x + k * w / 2, y1, z + m * d / 2], edge, 1.2);
        }
      }
      if (hasMullion && w >= 24) {
        for (const m of sides) {
          for (let dx = -w / 2 + 8; dx < w / 2 - 2; dx += 9) {
            line([x + dx, y0, z + m * (d / 2 + 0.45)], [x + dx, y1, z + m * (d / 2 + 0.45)], '#70c4ff', 0.55);
          }
        }
      }
      polyline([
        [x - w / 2, y1 + 0.4, z - d / 2], [x + w / 2, y1 + 0.4, z - d / 2],
        [x + w / 2, y1 + 0.4, z + d / 2], [x - w / 2, y1 + 0.4, z + d / 2],
      ], moonWhite, 1.15, true);
    }

    const tx = -8, tz = -12;
    b.box(tx - 16, 16, tz + 14, 68, 32, 46, '#36587d');
    b.box(tx + 24, 24, tz + 18, 34, 48, 38, '#286299');
    line([tx - 50, 32.4, tz + 37], [tx + 18, 32.4, tz + 37], ice, 0.95);

    // 5 段错落阶梯式玻璃幕墙
    curtainBlock(tx, tz, 2, 124, 54, 50, { step: 9, body: deepGlass, edge: ice, whiteSide: true });
    curtainBlock(tx - 1, tz + 1, 124, 156, 48, 46, { step: 8, body: glass, edge: moonWhite });
    for (const k of sides) {
      spark(tx + k * 24, 126, tz + 23, '#e8f9ff', 1.7);
      spark(tx + k * 24, 157, tz + 23, '#ffffff', 1.85);
    }
    curtainBlock(tx - 9, tz, 156, 236, 30, 38, { step: 9, body: glass, edge: ice });
    curtainBlock(tx + 12, tz - 2, 156, 222, 22, 34, { step: 9, body: '#3b82c7', edge: moonWhite, whiteSide: true });
    curtainBlock(tx - 3, tz - 2, 236, 268, 22, 24, { step: 8, body: '#479ee0', edge: moonWhite, hasMullion: false });
    b.cyl(tx - 2, 281, tz - 2, 8.2, 9.2, 26, '#84ccf5', 14);
    for (let y = 272; y <= 292; y += 5) ring(tx - 2, y, tz - 2, 9.2 - (y - 272) * 0.04, moonWhite, 0.9, 14);
    spark(tx - 2, 294, tz - 2, '#f5fcff', 2.0);

    // 闪电尖塔（实体细轴 + 高亮锐利线 + 水平环盘 + 绯红航空星芒）
    b.cyl(tx - 2, 315, tz - 2, 0.35, 1.4, 42, spireCol, 8);
    line([tx - 2, 294, tz - 2], [tx - 2, 336, tz - 2], spireCol, 1.35);
    for (let y = 300; y <= 328; y += 4.5) ring(tx - 2, y, tz - 2, 2.4 - (y - 300) * 0.05, ice, 0.65, 8);
    spark(tx - 2, 336.5, tz - 2, '#ff5982', 2.5);

    // 右下角翡翠绿鼓楼环岛
    const gx = 72, gz = 16;
    ring(gx, 2.8, gz, 39, '#6a96bd', 1.2, 28);
    ring(gx, 2.8, gz, 26, '#a2f5cf', 1.0, 24);
    b.cyl(gx, 3.6, gz, 25, 26, 2.6, '#1eb874', 24);
    b.cyl(gx, 5.0, gz, 15, 18, 1.8, '#38de8d', 20);
    ring(gx, 6.2, gz, 10, '#ffdf59', 1.15, 16);
    spark(gx, 7.2, gz, '#ccffe8', 1.9);
    for (let i = 0; i < 16; i++) {
      const a = TAU * i / 16;
      spark(gx + 32.5 * cos(a), 3.6, gz + 32.5 * sin(a), i % 2 ? '#fff0ad' : '#ff7059', 1.25);
    }
    for (const [rx, rz] of [
      [gx + 46, gz - 26], [gx + 52, gz + 8], [gx + 40, gz + 38],
      [gx - 6, gz + 48], [gx + 68, gz + 26], [gx + 22, gz - 46],
    ]) {
      maple(rx, 1, rz, 10 + rnd() * 5, ['#155c3c', '#218252', '#33ad6c']);
    }

    // 周边城市天际线
    const neighbors = [
      { x: -64, z: -26, w: 28, d: 26, h: 122, col: '#6e85a3', line: '#c7e0f7' },
      { x: -102, z: 8, w: 32, d: 24, h: 74, col: '#4a5e7d', line: '#a6bed9' },
      { x: -124, z: 46, w: 26, d: 26, h: 52, col: '#3d4f6b', line: '#8ea8c7' },
      { x: -72, z: 54, w: 30, d: 22, h: 46, col: '#4e5873', line: '#aeb8d4' },
      { x: 46, z: -38, w: 26, d: 26, h: 136, col: '#22659e', line: '#8fd6ff' },
      { x: 86, z: -30, w: 24, d: 22, h: 102, col: '#5b718f', line: '#c2daf0' },
      { x: 124, z: -12, w: 26, d: 24, h: 86, col: '#2d6ea3', line: '#99d4f7' },
      { x: 136, z: 32, w: 28, d: 26, h: 64, col: '#3e5a78', line: '#9bc4de' },
      { x: 8, z: 58, w: 28, d: 24, h: 68, col: '#546b8c', line: '#b8d3eb' },
      { x: 46, z: 68, w: 34, d: 20, h: 36, col: '#2d4e70', line: '#7dbbd6' },
    ];
    for (const nb of neighbors) {
      b.box(nb.x, nb.h / 2, nb.z, nb.w, nb.h, nb.d, nb.col);
      for (let y = 12; y < nb.h; y += 11) {
        line([nb.x - nb.w / 2, y, nb.z + nb.d / 2 + 0.4], [nb.x + nb.w / 2, y, nb.z + nb.d / 2 + 0.4], nb.line, 0.65);
      }
      line([nb.x - nb.w / 2, nb.h, nb.z + nb.d / 2], [nb.x + nb.w / 2, nb.h, nb.z + nb.d / 2], moonWhite, 0.85);
      if (nb.h > 90) spark(nb.x, nb.h + 2, nb.z, '#e8f7ff', 1.4);
    }

    for (let i = 0; i < 8; i++) {
      maple(-132 + rnd() * 58, 1, -68 + rnd() * 54, 11 + rnd() * 6, ['#124f36', '#1c7048', '#2c965c']);
    }
  }
}
