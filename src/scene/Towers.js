// x,z form the ground plane (y=0). Reflections drop below y=0 without opaque water plates.
// Compatible with current CityModel API (box, ball, cyl, rod, face).
export function towers(b, id, n) {
  const { sin, cos, sqrt, hypot, abs, max, min, PI } = Math;
  const tau = 2 * PI;

  // Palette tuned for additive particle micro-carving over dark depth-occluding cores
  const gold = '#ffc46b', champagne = '#ffe3a3', cream = '#fff5d8', amber = '#e89548';
  const rose = '#ff72bc', magenta = '#ff3898', pink = '#ff9bd4', plum = '#4b1f3b', wine = '#6a2648';
  const ice = '#92e6ff', cyan = '#45c8ff', sky = '#6cb6ff', glass = '#1f446b', deep = '#132742';
  const jade = '#28a87e', emerald = '#3bd69e', tile = '#1b5568', slate = '#2a3d52';
  const stone = '#9c8674', rock = '#6e4f42', sand = '#c9ae8c', marble = '#e8dfcd', brick = '#4f4c58';
  const red = '#e63c46', crimson = '#ff2b3c', bronze = '#6e5c48', patina = '#48766a';
  const leaf = '#1f6a4f', pine = '#164d3e', moss = '#348f63', cobalt = '#3a86ff', ink = '#151c29';

  const circle = (i, count = 8) => (i * tau) / count;
  const pol = (x, y, z, r, a) => [x + r * sin(a), y, z + r * cos(a)];
  const lerp = (a, c, t) => a + (c - a) * t;
  const lerp3 = (u, v, t) => [lerp(u[0], v[0], t), lerp(u[1], v[1], t), lerp(u[2], v[2], t)];
  const valid3 = (v) =>
    v && Number.isFinite(v[0]) && Number.isFinite(v[1]) && Number.isFinite(v[2]);

  // Native CityModel 3-tier particle helpers:
  //   rod   -> thick structural cylinder + auto edge grains (tier 0 + 1)
  //   line  -> crisp zero-triangle luminous edge/wire grains (tier 1)
  //   spark -> bokeh accent starlight flare (tier 2)
  const rod = (u, v, r = 0.9, c = gold) => {
    if (!valid3(u) || !valid3(v)) return;
    const len = hypot(v[0] - u[0], v[1] - u[1], v[2] - u[2]);
    if (len < 1e-4) return;
    b.rod(u, v, max(0.2, r), c);
  };
  const line = (u, v, r = 0.65, c = ice) => {
    if (!valid3(u) || !valid3(v)) return;
    const len = hypot(v[0] - u[0], v[1] - u[1], v[2] - u[2]);
    if (len < 0.25) return;
    const dens = max(0.75, min(2.2, 0.72 + r * 0.95));
    b.line(u, v, c, dens);
  };

  // True tier-2 starlight bokeh spark (with optional micro axial glint rays for hero tips)
  function spark(x, y, z, r = 1.6, c = cream, rays = true) {
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) return;
    b.spark(x, y, z, c, max(1.0, r * 1.15));
    if (rays) {
      const L = r * 2.7;
      b.line([x - L, y, z], [x + L, y, z], c, 1.35);
      b.line([x, y - L, z], [x, y + L, z], c, 1.35);
      b.line([x, y, z - L * 0.6], [x, y, z + L * 0.6], c, 1.05);
    }
  }

  function ring(x, y, z, r, c = gold, t = 0.85, count = 20, phase = 0) {
    if (r <= 0.1) return;
    for (let i = 0; i < count; i++) {
      line(
        pol(x, y, z, r, phase + circle(i, count)),
        pol(x, y, z, r, phase + circle(i + 1, count)),
        t,
        c
      );
    }
  }

  function ellipseRing(x, y, z, rx, rz, c = ice, t = 0.8, count = 24, phase = 0) {
    for (let i = 0; i < count; i++) {
      const a0 = phase + circle(i, count), a1 = phase + circle(i + 1, count);
      line([x + rx * sin(a0), y, z + rz * cos(a0)], [x + rx * sin(a1), y, z + rz * cos(a1)], t, c);
    }
  }

  function lerpHex(c0, c1, t) {
    const k = max(0, min(1, t));
    const a = parseInt(c0.slice(1), 16), d = parseInt(c1.slice(1), 16);
    const r = Math.round(((a >> 16) & 255) + (((d >> 16) & 255) - ((a >> 16) & 255)) * k);
    const g = Math.round(((a >> 8) & 255) + (((d >> 8) & 255) - ((a >> 8) & 255)) * k);
    const bl = Math.round((a & 255) + ((d & 255) - (a & 255)) * k);
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1);
  }

  function curveLine(pts, r = 0.65, c = gold) {
    for (let i = 0; i < pts.length - 1; i++) line(pts[i], pts[i + 1], r, c);
  }

  // Crisp glowing clock dial facing +/-z (or rotated around Y by rotY)
  function clockFace(cx, cy, cz, r, rotY = 0, handCol = ink, rimCol = gold) {
    const s = sin(rotY), c = cos(rotY);
    const toW = (u, v, d = 0) => [cx + u * c + d * s, cy + v, cz - u * s + d * c];
    for (let i = 0; i < 16; i++) {
      const a0 = circle(i, 16), a1 = circle(i + 1, 16);
      b.face([toW(0, 0, 0.2), toW(r * cos(a0), r * sin(a0), 0.2), toW(r * cos(a1), r * sin(a1), 0.2)], cream);
      line(toW(r * cos(a0), r * sin(a0), 0.5), toW(r * cos(a1), r * sin(a1), 0.5), max(0.55, r * 0.065), rimCol);
    }
    for (let i = 0; i < 12; i++) {
      const a = circle(i, 12);
      const inner = i % 3 === 0 ? 0.68 : 0.8;
      line(toW(r * inner * cos(a), r * inner * sin(a), 0.6), toW(r * 0.94 * cos(a), r * 0.94 * sin(a), 0.6), 0.48, ink);
    }
    line(toW(0, 0, 0.9), toW(r * 0.42, -r * 0.18, 0.9), max(0.65, r * 0.085), handCol);
    line(toW(0, 0, 0.9), toW(-r * 0.08, r * 0.72, 0.9), max(0.55, r * 0.07), handCol);
    spark(...toW(0, 0, 1.1), max(0.7, r * 0.09), rimCol, false);
  }

  // Swept polygonal traditional eaves with upturned corners & ridge lines
  function polyEaves(x, y, z, r, h, sides = 8, roofCol = tile, ridgeCol = gold, tipCol = cream, phase = 0, hangLamp = false) {
    const topR = r * 0.36;
    b.cyl(x, y + h - 0.6, z, topR, topR * 1.04, 1.2, roofCol, sides, phase + PI / sides);
    for (let i = 0; i < sides; i++) {
      const a = phase + circle(i - 0.5, sides);
      const d = phase + circle(i + 0.5, sides);
      const m = (a + d) / 2;
      const lift = h * 0.28 + 3.2;
      const A = pol(x, y + lift, z, r * 1.06, a);
      const D = pol(x, y + lift, z, r * 1.06, d);
      const M = pol(x, y, z, r * cos(PI / sides) * 0.96, m);
      const midA = pol(x, y + h * 0.44, z, r * 0.66, a);
      const midD = pol(x, y + h * 0.44, z, r * 0.66, d);
      const u = pol(x, y + h, z, topR, a);
      const v = pol(x, y + h, z, topR, d);
      b.face([A, midA, M], i % 2 ? roofCol : lerpHex(roofCol, ink, 0.28));
      b.face([M, midA, u], i % 2 ? roofCol : lerpHex(roofCol, ink, 0.2));
      b.face([M, u, v], roofCol);
      b.face([M, v, midD], i % 2 ? roofCol : lerpHex(roofCol, ink, 0.2));
      b.face([M, midD, D], i % 2 ? roofCol : lerpHex(roofCol, ink, 0.28));
      line(A, M, 0.72, tipCol);
      line(M, D, 0.72, tipCol);
      line(A, midA, 0.85, ridgeCol);
      line(midA, u, 0.85, ridgeCol);
      line(u, v, 0.65, ridgeCol);
      if (hangLamp) spark(A[0], A[1] - 2.6, A[2], 1.15, gold, false);
    }
  }

  // Dark-core architectural mass with subtle lit window mullions & floor bands
  function cityBlock(x, w, h, z = 0, d = 36, bodyCol = deep, bandCol = ice, edgeCol = sky, step = 13) {
    b.box(x, h / 2, z, w, h, d, bodyCol);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        line([x + sx * w / 2, 0, z + sz * d / 2], [x + sx * w / 2, h, z + sz * d / 2], 0.55, edgeCol);
      }
      for (let y = step; y < h - 3; y += step) {
        const col = (y / step) % 2 ? bandCol : gold;
        line([x - w / 2 + 2, y, z + sx * (d / 2 + 0.5)], [x + w / 2 - 2, y, z + sx * (d / 2 + 0.5)], 0.42, col);
        line([x + sx * (w / 2 + 0.5), y, z - d / 2 + 2], [x + sx * (w / 2 + 0.5), y, z + d / 2 - 2], 0.36, bodyCol === deep ? sky : col);
      }
    }
    line([x - w / 2, h, z + d / 2], [x + w / 2, h, z + d / 2], 0.75, cream);
    line([x - w / 2, h, z - d / 2], [x + w / 2, h, z - d / 2], 0.65, edgeCol);
    line([x - w / 2, h, z - d / 2], [x - w / 2, h, z + d / 2], 0.65, edgeCol);
    line([x + w / 2, h, z - d / 2], [x + w / 2, h, z + d / 2], 0.65, edgeCol);
  }

  // Stylized pine/garden tree cluster
  function tree(x, y, z, r = 9, h = 16, c0 = pine, c1 = moss) {
    b.ball(x, y + h * 0.45, z, r, h * 0.5, r * 0.9, c0);
    b.ball(x + r * 0.25, y + h * 0.65, z + r * 0.15, r * 0.72, h * 0.38, r * 0.68, c1);
  }

  // Subtle horizontal water ripple field (no opaque surface so reflections stay visible)
  function ripples(cx, cz, spanX, spanZ, rows = 8, col = ice) {
    for (let j = 0; j < rows; j++) {
      const z = cz - spanZ * 0.5 + (spanZ * j) / max(1, rows - 1);
      const w = spanX * (0.45 + 0.5 * abs(sin(j * 1.9 + 0.7)));
      const off = sin(j * 2.7) * spanX * 0.12;
      line([cx + off - w * 0.5, 0.2, z], [cx + off + w * 0.5, 0.2, z], 0.28, j % 2 ? col : '#4a8ec2');
    }
  }

  // =========================================================================
  // SHANGHAI (id === 2)
  // =========================================================================
  if (id === 2 && n === 1) {
    // 上海-1: 东方明珠 + 陆家嘴衬托楼群
    const ox = -16, oz = 8;

    // 古典柱廊基座
    b.box(ox, 12, oz, 78, 24, 56, '#70584a');
    b.box(ox, 25, oz, 84, 3.2, 62, marble);
    b.box(ox, 2.5, oz, 92, 5, 68, sand);
    for (const s of [-1, 1]) {
      line([ox - 42, 26.8, oz + s * 31], [ox + 42, 26.8, oz + s * 31], 0.75, champagne);
      line([ox - 42, 21.5, oz + s * 29], [ox + 42, 21.5, oz + s * 29], 0.55, gold);
      for (let i = -4; i <= 4; i++) {
        const px = ox + i * 8.4;
        b.cyl(px, 12, oz + s * 28.5, 1.5, 1.8, 21, marble, 8);
        if (i < 4) {
          // Classical arched colonnade windows
          b.box(px + 4.2, 11, oz + s * 27.6, 4.4, 12, 1.2, amber);
        }
      }
    }

    // 双玻璃穹顶（左右两侧对称半球温室，底部贴合基座 y=0）
    for (const s of [-1, 1]) {
      const dx = ox + s * 46, dz = oz + 4, dr = 22;
      for (let i = 0; i < 14; i++) {
        const a0 = circle(i, 14), a1 = circle(i + 1, 14);
        for (let k = 0; k < 4; k++) {
          const p0 = (k / 4) * PI * 0.5, p1 = ((k + 1) / 4) * PI * 0.5;
          const v00 = [dx + dr * 0.94 * cos(p0) * sin(a0), 2 + dr * 0.92 * sin(p0), dz + dr * 0.94 * cos(p0) * cos(a0)];
          const v10 = [dx + dr * 0.94 * cos(p0) * sin(a1), 2 + dr * 0.92 * sin(p0), dz + dr * 0.94 * cos(p0) * cos(a1)];
          const v01 = [dx + dr * 0.94 * cos(p1) * sin(a0), 2 + dr * 0.92 * sin(p1), dz + dr * 0.94 * cos(p1) * cos(a0)];
          const v11 = [dx + dr * 0.94 * cos(p1) * sin(a1), 2 + dr * 0.92 * sin(p1), dz + dr * 0.94 * cos(p1) * cos(a1)];
          b.face([v00, v10, v01], deep);
          b.face([v01, v10, v11], deep);
        }
      }
      for (let k = 1; k <= 3; k++) {
        const t = k / 3.8;
        ring(dx, 2 + dr * sin(t * PI * 0.5), dz, dr * cos(t * PI * 0.5) + 0.4, k % 2 ? ice : '#5cd6d6', 0.48, 16);
      }
      for (let i = 0; i < 8; i++) {
        const a = circle(i, 8);
        const pts = [];
        for (let k = 0; k <= 4; k++) {
          const ph = (k / 4) * PI * 0.5;
          pts.push([dx + (dr + 0.4) * cos(ph) * sin(a), 2 + (dr + 0.4) * sin(ph), dz + (dr + 0.4) * cos(ph) * cos(a)]);
        }
        curveLine(pts, 0.42, i % 2 ? ice : champagne);
      }
      spark(dx, 2 + dr * 0.98, dz, 1.4, ice, true);
    }

    // 三足斜向桁架支撑巨柱
    for (let i = 0; i < 3; i++) {
      const a = circle(i, 3) + PI * 0.16;
      const foot = pol(ox, 4, oz, 52, a);
      const top = pol(ox, 74, oz, 12, a);
      rod(foot, top, 5.2, '#8d5b77');
      line(pol(ox, 4, oz, 56, a), pol(ox, 74, oz, 15.5, a), 0.85, champagne);
      line(pol(ox, 4, oz, 48, a), pol(ox, 74, oz, 8.5, a), 0.65, ice);
      // Horizontal truss ties to central core
      for (let k = 1; k <= 4; k++) {
        const t = k / 5;
        const pOut = lerp3(foot, top, t);
        const pIn = [ox, pOut[1], oz];
        line(pOut, pIn, 0.55, gold);
        if (k < 4) {
          const pOut2 = lerp3(foot, top, (k + 1) / 5);
          line(pOut, [ox, pOut2[1], oz], 0.42, pink);
        }
      }
      // 3 vertical core shafts rising from base to upper sphere
      rod(pol(ox, 8, oz, 10.5, a), pol(ox, 200, oz, 10.5, a), 4.1, '#7c8ba3');
      line(pol(ox, 8, oz, 14.5, a), pol(ox, 200, oz, 14.5, a), 0.65, cream);
      line(pol(ox, 8, oz, 14.2, a + 0.18), pol(ox, 200, oz, 14.2, a + 0.18), 0.45, ice);
    }

    // 5 颗珠链小球（夹于 3 根主柱间）
    for (let k = 0; k < 5; k++) {
      const sy = 118 + k * 14.5;
      b.cyl(ox, sy, oz, 12.2, 12.2, 6.2, plum, 16);
      ring(ox, sy + 2.8, oz, 13, champagne, 0.55, 18);
      ring(ox, sy - 2.8, oz, 13, rose, 0.55, 18);
      for (let j = 0; j < 3; j++) {
        const p = pol(ox, sy, oz, 13.6, circle(j, 3) + PI * 0.16);
        spark(p[0], p[1], p[2], 1.15, pink, false);
      }
    }

    // 下球体 (y=76, r=31) & 上球体 (y=204, r=24) & 太空舱 (y=252, r=9.5)
    for (const [cy, cr, col, ringsN] of [
      [76, 31, '#7a2553', 7],
      [204, 24, '#8a2860', 6],
      [252, 9.5, '#68244a', 3],
    ]) {
      b.ball(ox, cy, oz, cr, cr * 0.96, cr, col);
      for (let j = -ringsN; j <= ringsN; j++) {
        const t = j / (ringsN + 0.6);
        const rr = cr * sqrt(max(0.01, 1 - t * t)) + 0.6;
        const c = j === 0 ? cream : abs(j) === 1 ? pink : abs(j) % 2 ? rose : magenta;
        ring(ox, cy + cr * 0.96 * t, oz, rr, c, j === 0 ? 0.95 : 0.48, cr > 20 ? 20 : 14);
      }
      if (cr > 15) {
        const meridians = cr > 26 ? 12 : 10;
        for (let i = 0; i < meridians; i++) {
          const a = circle(i, meridians);
          const pts = [];
          for (let k = -3; k <= 3; k++) {
            const ph = (k / 3.4) * (PI / 2);
            pts.push([ox + (cr + 0.45) * cos(ph) * sin(a), cy + (cr * 0.96 + 0.45) * sin(ph), oz + (cr + 0.45) * cos(ph) * cos(a)]);
          }
          curveLine(pts, 0.38, i % 2 ? pink : champagne);
        }
        // Bright equatorial observation window sparks
        for (let i = 0; i < 8; i++) {
          const p = pol(ox, cy, oz, cr + 1.0, circle(i, 8));
          spark(p[0], p[1], p[2], 1.1, cream, false);
        }
      }
    }

    // 颈部过渡 & 红白尖顶天线
    b.cyl(ox, 232, oz, 6.2, 10.5, 22, '#62738c', 12);
    ring(ox, 228, oz, 10, ice, 0.55, 16);
    ring(ox, 240, oz, 7.6, champagne, 0.55, 16);
    const spireSegs = [
      [260, 276, 4.4, 3.2, marble],
      [276, 290, 3.2, 2.4, red],
      [290, 304, 2.4, 1.8, marble],
      [304, 316, 1.8, 1.3, red],
      [316, 326, 1.3, 0.9, marble],
      [326, 336, 0.9, 0.5, red],
    ];
    for (const [y0, y1, r0, r1, col] of spireSegs) {
      b.cyl(ox, (y0 + y1) / 2, oz, r1, r0, y1 - y0, col, 10);
    }
    ring(ox, 276, oz, 5.2, ice, 0.5, 14);
    ring(ox, 298, oz, 3.8, gold, 0.45, 12);
    spark(ox, 337, oz, 2.4, crimson, true);

    // 陆家嘴衬托楼群（右侧/后侧层次分明的高楼剪影与细腻灯带）
    cityBlock(-102, 26, 62, -16, 28, '#17304d', ice, sky, 12);
    cityBlock(-78, 22, 86, -24, 24, '#1b3658', gold, ice, 14);
    b.cyl(-78, 92, -24, 0.8, 4.5, 14, ice, 6);
    cityBlock(48, 30, 74, -22, 30, '#2b2f45', champagne, gold, 11);
    b.cyl(48, 82, -22, 2, 12, 16, slate, 8);
    cityBlock(80, 28, 104, -18, 28, '#19334f', ice, sky, 14);
    cityBlock(108, 32, 128, -26, 32, '#1d3b5a', sky, ice, 16);
    b.cyl(108, 136, -26, 1.5, 5, 18, cream, 6);
    cityBlock(136, 24, 92, -10, 24, '#162c44', gold, champagne, 13);
    // Low riverside waterfront glow line
    line([-120, 1.2, 42], [148, 1.2, 42], 0.65, gold);
    line([-120, 2.8, 42], [148, 2.8, 42], 0.35, ice);
  } else if (id === 2 && n === 2) {
    // 上海-2: 外滩万国建筑群（汇丰银行 + 海关大楼 + 和平饭店 + 滨江步道灯带）
    const bz = -6;

    // 汇丰银行大楼 (左侧 x=-68): 新古典三段式立面 + 柱廊 + 穹顶
    const hx = -68, hw = 104, hh = 78;
    b.box(hx, hh / 2, bz, hw, hh, 54, '#59483b');
    b.box(hx, hh + 2, bz, hw + 5, 4, 58, marble);
    b.box(hx, 3, bz, hw + 8, 6, 62, stone);
    for (const s of [-1, 1]) {
      const fz = bz + s * 27.6;
      // Classical cornice & horizontal bands
      for (const y of [22, 52, 74, 80]) {
        line([hx - hw / 2 - 2, y, fz], [hx + hw / 2 + 2, y, fz], 0.72, y === 80 ? cream : gold);
      }
      // Central grand Corinthian colonnade
      for (let i = -3; i <= 3; i++) {
        b.cyl(hx + i * 7.2, 46, fz + s * 1.4, 1.9, 2.2, 48, marble, 8);
      }
      // Flank rhythmic pilasters & lit arched windows
      for (let i = -6; i <= 6; i++) {
        if (abs(i) <= 2) continue;
        const wx = hx + i * 7.4;
        line([wx, 8, fz], [wx, 74, fz], 0.45, sand);
        for (const wy of [14, 34, 46, 62]) {
          b.box(wx + 3.6 * (i > 0 ? -1 : 1), wy, fz, 3.2, 6.5, 0.9, amber);
        }
      }
      // Central pediment trim
      line([hx - 24, 78, fz + s * 1.5], [hx, 88, fz + s * 1.5], 0.75, cream);
      line([hx + 24, 78, fz + s * 1.5], [hx, 88, fz + s * 1.5], 0.75, cream);
    }
    // HSBC drum & neoclassical dome
    b.box(hx, 92, bz, 42, 22, 38, '#7a6859');
    for (let i = 0; i < 16; i++) {
      const p = pol(hx, 108, bz, 19.5, circle(i, 16));
      b.cyl(p[0], p[1], p[2], 1.1, 1.3, 14, marble, 6);
    }
    b.cyl(hx, 108, bz, 17, 17.5, 14, '#5e5249', 16);
    ring(hx, 115.5, bz, 18.8, cream, 0.75, 24);
    b.ball(hx, 116, bz, 18.5, 20, 18.5, '#786c60');
    for (let k = 1; k <= 4; k++) {
      const ph = (k / 5) * (PI / 2);
      ring(hx, 116 + 20 * sin(ph), bz, 18.6 * cos(ph) + 0.3, k % 2 ? champagne : gold, 0.52, 22);
    }
    for (let i = 0; i < 12; i++) {
      const a = circle(i, 12);
      const pts = [];
      for (let k = 0; k <= 5; k++) {
        const ph = (k / 5) * (PI / 2);
        pts.push([hx + 18.8 * cos(ph) * sin(a), 116 + 20.2 * sin(ph), bz + 18.8 * cos(ph) * cos(a)]);
      }
      curveLine(pts, 0.45, marble);
    }
    b.cyl(hx, 139, bz, 1.6, 3.2, 8, gold, 8);
    spark(hx, 144.5, bz, 1.9, cream, true);

    // 江海关大楼 (中央偏右 x=28): 古典柱廊 + 退台塔楼 + 四面发光钟盘与尖顶
    const cx = 28, cw = 68, ch = 104;
    b.box(cx, ch / 2, bz, cw, ch, 54, '#634f40');
    b.box(cx, ch + 2, bz, cw + 5, 4, 58, marble);
    for (const s of [-1, 1]) {
      const fz = bz + s * 27.6;
      for (let i = -2; i <= 2; i++) {
        b.cyl(cx + i * 9.5, 50, fz + s * 1.4, 2.3, 2.7, 68, marble, 8);
      }
      for (const y of [16, 86, 102]) line([cx - cw / 2, y, fz], [cx + cw / 2, y, fz], 0.72, gold);
      for (let i = -2; i <= 1; i++) {
        for (const wy of [28, 46, 64, 78]) b.box(cx + (i + 0.5) * 9.5, wy, fz, 4, 7.5, 0.9, amber);
      }
    }
    // Corner pavilions
    for (const s of [-1, 1]) {
      b.box(cx + s * 28, 114, bz, 14, 18, 48, stone);
      line([cx + s * 21, 123, bz + 24], [cx + s * 35, 123, bz + 24], 0.6, cream);
    }
    // Stepped clock tower
    b.box(cx, 124, bz, 44, 34, 42, '#7c6652');
    b.box(cx, 158, bz, 30, 36, 30, '#8d735c');
    b.box(cx, 141, bz, 48, 3, 46, gold);
    b.box(cx, 176, bz, 34, 3, 34, champagne);
    // 4 illuminated clock faces on all 4 cardinal directions
    clockFace(cx, 160, bz + 15.6, 10.2, 0, ink, gold);
    clockFace(cx, 160, bz - 15.6, 10.2, PI, ink, gold);
    clockFace(cx + 15.6, 160, bz, 10.2, PI / 2, ink, gold);
    clockFace(cx - 15.6, 160, bz, 10.2, -PI / 2, ink, gold);
    // Spire & pyramid roof
    b.cyl(cx, 185, bz, 11, 20, 16, '#5c524b', 4, PI / 4);
    b.cyl(cx, 209, bz, 1.2, 9.5, 34, gold, 4, PI / 4);
    for (let i = 0; i < 4; i++) {
      const a = circle(i, 4) + PI / 4;
      line(pol(cx, 193, bz, 9.5, a), [cx, 227, bz], 0.62, cream);
    }
    line([cx, 226, bz], [cx, 240, bz], 0.55, gold);
    spark(cx, 241, bz, 2.0, cream, true);

    // 和平饭店 (右侧 x=106): 装饰艺术竖向石柱 + 翠绿金字塔顶
    const px = 106, pw = 62, ph = 114;
    b.box(px, ph / 2, bz, pw, ph, 50, '#4f4a50');
    b.box(px, ph + 1.5, bz, pw + 4, 3, 54, marble);
    for (const s of [-1, 1]) {
      const fz = bz + s * 25.6;
      for (let i = -3; i <= 3; i++) {
        line([px + i * 8.2, 4, fz], [px + i * 8.2, ph, fz], 0.58, sand);
      }
      for (let y = 16; y < ph - 4; y += 16) {
        line([px - pw / 2, y, fz], [px + pw / 2, y, fz], 0.42, gold);
        for (let i = -2; i <= 2; i++) b.box(px + i * 9.5, y - 7, fz, 4, 6, 0.9, amber);
      }
    }
    // Art Deco stepped crown + emerald green copper pyramid roof
    b.box(px, ph + 14, bz, 44, 24, 38, '#5f5656');
    b.box(px, ph + 26, bz, 47, 2.6, 41, gold);
    const py0 = ph + 27, py1 = ph + 62;
    b.cyl(px, (py0 + py1) / 2, bz, 2.2, 26, py1 - py0, patina, 4, PI / 4);
    for (let i = 0; i < 4; i++) {
      const a = circle(i, 4) + PI / 4;
      const b0 = pol(px, py0, bz, 26.2, a), b1 = pol(px, py0, bz, 26.2, a + PI / 2);
      line(b0, b1, 0.85, emerald);
      line(b0, [px, py1, bz], 0.95, jade);
      line(lerp3(b0, b1, 0.5), [px, py1, bz], 0.45, emerald);
    }
    spark(px, py1 + 2, bz, 1.8, emerald, true);

    // 远景衬托天际线（呼应外滩背后隐约现代高楼）
    cityBlock(-112, 24, 146, -54, 18, ink, sky, '#2a4d78', 18);
    cityBlock(58, 22, 162, -58, 18, ink, ice, '#2d5882', 18);
    line([58, 162, -58], [58, 198, -58], 0.45, ice);
    cityBlock(146, 28, 134, -46, 20, ink, sky, '#2a4d78', 16);

    // 滨江步道灯带 + 行道树 + 观景圆台
    line([-154, 6, 36], [156, 6, 36], 1.15, gold);
    line([-154, 2, 39], [156, 2, 39], 0.65, ice);
    for (let x = -140; x <= 140; x += 28) {
      b.cyl(x, 3, 41, 6, 6.5, 6, stone, 10);
      ring(x, 6.4, 41, 6.6, champagne, 0.52, 14);
      spark(x, 12, 36, 1.15, cream, false);
      line([x, 6, 36], [x, 11.4, 36], 0.35, amber);
    }
    // Warm Bund promenade trees
    for (let x = -124; x <= 132; x += 26) {
      if (abs(x - hx) < 38) continue;
      tree(x, 3, 28, 9.5, 16, pine, '#2e7d50');
    }
    ripples(0, 56, 300, 26, 6, sky);
  } else if (id === 2 && n === 3) {
    // 上海-3: 上海中心大厦（120°扭转三叶瓣玻璃幕墙 + 核心筒 + 避难层亮环 + 斜切冠部）+ 金茂大厦
    const tx = 28, tz = 4, segs = 28, sides = 24, H = 316;
    const twistTotal = (2 * PI) / 3; // 严格 120° 扭转

    const prof = (i, j) => {
      const t = j / segs;
      const a = circle(i, sides);
      const baseR = 42 * (1 - 0.34 * t * t - 0.08 * t);
      const lobe = 1 + 0.145 * cos(3 * a);
      const tw = t * twistTotal;
      // Top slanted crown silhouette (one side peaks, opposite sweeps down)
      let y = t * (H - 18);
      if (j === segs) y = H - 14 + 18 * sin(a + 0.45);
      else if (t > 0.88) y += ((t - 0.88) / 0.12) * 18 * sin(a + 0.45);
      return [tx + baseR * lobe * sin(a + tw), y, tz + baseR * lobe * cos(a + tw)];
    };

    // 内核心筒（清晰可见的垂直筒体与竖向冰蓝光筋）
    b.cyl(tx, (H - 36) / 2, tz, 15, 22, H - 36, '#10243d', 14);
    for (let i = 0; i < 6; i++) {
      const a = circle(i, 6);
      line(pol(tx, 0, tz, 22.5, a), pol(tx, H - 34, tz, 15.5, a), 0.48, sky);
    }

    // 外幕墙：120° 扭转三叶瓣面片 + 纵向螺旋棱线 + 避难层高亮光环
    for (let j = 0; j < segs; j++) {
      const refuge = j > 0 && j % 4 === 0;
      const colBand = refuge ? cream : j % 2 ? '#61c4ff' : glass;
      for (let i = 0; i < sides; i++) {
        const A = prof(i, j), B = prof(i + 1, j), C = prof(i, j + 1), D = prof(i + 1, j + 1);
        b.face([A, B, C], '#1a3b61');
        b.face([C, B, D], '#173454');
        // Refuge floor bright glowing rings + crown top rim
        if (refuge || j === segs - 1 || j === 0) {
          line(C, D, j === segs - 1 ? 1.1 : refuge ? 0.78 : 0.65, j === segs - 1 ? ice : colBand);
        } else if (j % 2 === 0 && i % 2 === 0) {
          line(C, D, 0.28, '#2d6ea3');
        }
        // Highlight the 3 twisting curtain-wall seams & rounded lobe crests
        if (i % 4 === 0) {
          const seam = i % 8 === 0;
          line(A, C, seam ? 0.85 : 0.45, seam ? ice : '#4f9be0');
        }
      }
    }
    // Crown peak glow
    const peak = prof(Math.round(sides * 0.2), segs);
    spark(peak[0], peak[1] + 2, peak[2], 2.2, ice, true);

    // 金茂大厦 (左侧 x=-64, z=-18): 严格 8 级阶梯收分宝塔式摩天楼
    const jx = -64, jz = -18;
    let jy = 0;
    for (let s = 0; s < 8; s++) {
      const h = 24 - s * 1.15;
      const w = 44 - s * 3.8;
      // Stepped cruciform core
      b.box(jx, jy + h / 2, jz, w, h, w * 0.88, '#1a3a5c');
      b.box(jx, jy + h / 2, jz, w * 0.66, h, w * 1.06, '#152e4a');
      // Metallic horizontal tier rim & corner fins
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          line([jx + sx * w / 2, jy, jz + sz * w * 0.44], [jx + sx * w / 2, jy + h, jz + sz * w * 0.44], 0.48, champagne);
        }
        line([jx - w / 2, jy + h, jz + sx * w * 0.44], [jx + w / 2, jy + h, jz + sx * w * 0.44], 0.62, ice);
        line([jx + sx * w / 2, jy + h, jz - w * 0.44], [jx + sx * w / 2, jy + h, jz + w * 0.44], 0.62, ice);
      }
      jy += h;
    }
    // Jin Mao stepped pagoda crown & spire
    for (let k = 0; k < 4; k++) {
      const r = 10 - k * 2.1;
      b.cyl(jx, jy + 3.5, jz, r * 0.8, r, 6.5, glass, 8);
      ring(jx, jy + 6.5, jz, r * 0.85, champagne, 0.5, 8);
      jy += 6.5;
    }
    line([jx, jy, jz], [jx, jy + 30, jz], 0.8, cream);
    spark(jx, jy + 31, jz, 1.9, ice, true);

    // 衬托陆家嘴楼群
    cityBlock(-112, 30, 88, -8, 28, '#132840', sky, '#3e78a8', 13);
    cityBlock(-24, 24, 72, -32, 26, '#182f4a', gold, champagne, 12);
    cityBlock(96, 32, 92, -14, 28, '#152b44', ice, sky, 14);
    cityBlock(128, 24, 68, 4, 24, '#1b3552', sky, ice, 12);
    line([-132, 1, 34], [142, 1, 34], 0.6, gold);
  }

  // =========================================================================
  // HANGZHOU (id === 4)
  // =========================================================================
  else if (id === 4 && n === 1) {
    // 杭州-1: 雷峰塔（夕照山林坡 + 汉白玉八角台基 + 五层八角翡翠/青蓝翘角重檐 + 暖金窗灯 + 金色塔刹斜拉索）
    const baseY = 30;

    // 夕照山林坡与环抱树冠
    b.cyl(0, 12, 0, 88, 122, 24, '#143832', 16);
    for (let i = 0; i < 18; i++) {
      const a = circle(i, 18);
      const r = 82 + (i % 3) * 14;
      const tr = 15 + (i % 2) * 5;
      tree(r * sin(a), 6 + (i % 3) * 3, r * cos(a), tr, 20 + (i % 3) * 5, i % 2 ? pine : leaf, moss);
    }
    ring(0, 14, 0, 108, '#2f825b', 0.42, 24);

    // 汉白玉八角台基（双层台基 + 汉白玉石栏杆 + 四向石阶）
    b.cyl(0, baseY - 1, 0, 68, 74, 16, marble, 8, PI / 8);
    b.cyl(0, baseY + 11, 0, 56, 62, 10, '#dfd4be', 8, PI / 8);
    ring(0, baseY + 16.5, 0, 57, cream, 0.85, 8, PI / 8);
    for (let i = 0; i < 8; i++) {
      const a = circle(i, 8) + PI / 8;
      const p0 = pol(0, baseY + 16.5, 0, 58, a);
      line(p0, [p0[0], p0[1] + 5.5, p0[2]], 0.52, cream);
      if (i % 2 === 0) {
        // Access stone staircases
        for (let st = 0; st < 4; st++) {
          b.box(sin(a) * (64 + st * 4.2), baseY + 6 - st * 3.5, cos(a) * (64 + st * 4.2), 18, 2.5, 4.5, marble, a);
        }
      }
    }

    // 五层八角塔身 + 暖金窗灯 + 翡翠/青蓝翘角重檐
    let curY = baseY + 16;
    const tipPts = [];
    for (let j = 0; j < 5; j++) {
      const r = 56 - j * 4.6;
      const wallH = 26 - j * 1.1;
      const eaveR = j === 0 ? r * 1.24 : r * 1.15;
      const eaveH = j === 4 ? 26 : 15;
      // Balcony ring with warm golden rail
      b.cyl(0, curY + 1.5, 0, r * 0.82, r * 0.84, 3, '#54352d', 8, PI / 8);
      ring(0, curY + 3.2, 0, r * 0.85, gold, 0.65, 8, PI / 8);
      // Dark timber octagonal core
      b.cyl(0, curY + wallH / 2 + 2, 0, r * 0.58, r * 0.6, wallH, '#4c2623', 8, PI / 8);
      // 8 warm lit window bays & outer veranda columns
      for (let i = 0; i < 8; i++) {
        const a = circle(i, 8);
        const mid = a + PI / 8;
        b.box(sin(a) * r * 0.6, curY + wallH * 0.52 + 2, cos(a) * r * 0.6, r * 0.25, wallH * 0.55, 1.5, amber, a);
        line(pol(0, curY + 3, 0, r * 0.62, a), pol(0, curY + wallH, 0, r * 0.62, a), 0.45, gold);
        line(pol(0, curY + 3, 0, r * 0.72, mid), pol(0, curY + wallH + 1, 0, r * 0.72, mid), 0.65, '#8c4b39');
      }
      polyEaves(0, curY + wallH, 0, eaveR, eaveH, 8, j % 2 ? tile : '#1b6469', emerald, ice, PI / 8, true);
      if (j === 4) {
        for (let i = 0; i < 8; i++) {
          const a = circle(i, 8) + PI / 8;
          tipPts.push(pol(0, curY + wallH + eaveH * 0.28 + 3.2, 0, eaveR * 1.06, a));
        }
      }
      curY += wallH + (j === 4 ? eaveH : 12.5);
    }

    // 金色塔刹 + 8 条斜拉索
    const spireBase = curY;
    b.cyl(0, spireBase + 6, 0, 5.5, 9.5, 12, gold, 8);
    rod([0, spireBase + 8, 0], [0, spireBase + 62, 0], 1.9, gold);
    for (let k = 0; k < 7; k++) {
      ring(0, spireBase + 16 + k * 5.6, 0, 6.6 - k * 0.72, k % 2 ? cream : gold, 0.6, 14);
    }
    spark(0, spireBase + 64, 0, 2.5, cream, true);
    // 8 golden guy wires from upper finial down to 5th-tier upturned corners
    const anchor = [0, spireBase + 46, 0];
    for (const tp of tipPts) {
      const mid = lerp3(anchor, tp, 0.52);
      mid[1] -= 3.2; // natural catenary sag
      curveLine([anchor, mid, tp], 0.42, champagne);
    }
  } else if (id === 4 && n === 2) {
    // 杭州-2: 钱江新城（15道香槟金环大金球 + 双弧透明新月形杭州大剧院 + 来福士双子塔冰蓝S形双曲线轮廓灯带）
    // 大金球 (杭州国际会议中心, 左侧 x=-82, z=18)
    const gx = -82, gz = 18, gr = 54;
    // Wide circular podium skirt
    b.cyl(gx, 6, gz, gr * 1.18, gr * 1.28, 12, '#6d4e2d', 24);
    ring(gx, 12.4, gz, gr * 1.19, champagne, 0.72, 28);
    // Dark amber sphere core
    b.ball(gx, 12 + gr * 0.88, gz, gr, gr * 0.92, gr, '#6e491c');
    // 严格 15 道香槟金环
    for (let k = 0; k < 15; k++) {
      const u = -0.86 + (k / 14) * 1.72;
      const rr = gr * sqrt(max(0.02, 1 - u * u)) + 0.7;
      const ry = 12 + gr * 0.88 + u * gr * 0.92;
      ring(gx, ry, gz, rr, k % 2 === 0 ? champagne : gold, k === 7 ? 1.15 : 0.75, 22);
    }
    for (let i = 0; i < 10; i++) {
      const a = circle(i, 10);
      const pts = [];
      for (let k = -4; k <= 4; k++) {
        const ph = (k / 4.4) * (PI / 2);
        pts.push([gx + (gr + 0.5) * cos(ph) * sin(a), 12 + gr * 0.88 + (gr * 0.92 + 0.5) * sin(ph), gz + (gr + 0.5) * cos(ph) * cos(a)]);
      }
      curveLine(pts, 0.34, amber);
    }
    spark(gx, 12 + gr * 1.82, gz, 1.9, cream, true);

    // 杭州大剧院 (中前 x=24, z=28): 双弧透明新月形外壳 + 内部发光层叠大厅
    const ox = 24, oz = 28;
    // Reflecting crescent water pool in front
    ring(ox, 0.8, oz + 20, 48, ice, 0.55, 28);
    ripples(ox, oz + 18, 86, 34, 5, cyan);
    // Inner glowing auditorium tiers
    for (let lv = 0; lv < 4; lv++) {
      const r = 34 - lv * 4.5, y = 7 + lv * 8.5;
      b.cyl(ox, y, oz, r, r * 1.06, 4.5, '#1e3c5c', 18);
      ring(ox, y + 2.4, oz, r + 0.6, lv % 2 ? ice : gold, 0.65, 22);
    }
    // Twin tilted sweeping crescent shells arching over the auditorium
    for (const side of [-1, 1]) {
      const ribPts = [];
      const outerPts = [];
      for (let k = 0; k <= 16; k++) {
        const u = k / 16; // 0..1 across crescent
        const ang = (u - 0.5) * PI * 0.92;
        const arch = 44 * cos(ang * 0.96);
        const span = 54 * sin(ang);
        const px = ox + span;
        const py = 4 + arch * (side > 0 ? 1.05 : 0.82);
        const pz = oz + side * (16 + 14 * cos(ang)) - 4;
        ribPts.push([px, py, pz]);
        outerPts.push([px, py + 2.5, pz + side * 6]);
      }
      for (let k = 0; k < ribPts.length - 1; k++) {
        b.face([ribPts[k], ribPts[k + 1], outerPts[k]], '#1c3e5e');
        b.face([outerPts[k], ribPts[k + 1], outerPts[k + 1]], '#14304b');
      }
      curveLine(ribPts, 0.9, ice);
      curveLine(outerPts, 0.72, side > 0 ? cream : sky);
      for (let k = 2; k < ribPts.length - 2; k += 2) {
        line(ribPts[k], outerPts[k], 0.35, cyan);
      }
    }

    // 来福士双子塔 (后排右侧 x=54 & x=116, z=-42): 冰蓝 S 形双曲线轮廓灯带
    for (const [tx, tz, th, flip] of [[54, -42, 232, 1], [116, -42, 240, -1]]) {
      const segs = 22;
      for (let j = 0; j < segs; j++) {
        const t0 = j / segs, t1 = (j + 1) / segs;
        const y0 = t0 * th, y1 = t1 * th;
        const w0 = 18 + 6 * sin((t0 - 0.3) * PI);
        const w1 = 18 + 6 * sin((t1 - 0.3) * PI);
        const sw0 = flip * 4.5 * sin(t0 * tau * 0.65);
        const sw1 = flip * 4.5 * sin(t1 * tau * 0.65);
        b.cyl(tx + sw0, (y0 + y1) / 2, tz, w1 * 0.72, w0 * 0.72, y1 - y0, deep, 12);
        if (j % 3 === 0) line([tx - w0 + sw0, y0, tz + 14], [tx + w0 + sw0, y0, tz + 14], 0.35, '#2d7db5');
        // Signature glowing ice-blue S-curve hyperbolic edge ribbons
        for (const sx of [-1, 1]) {
          const curve0 = sx * (w0 + 2.5 * sin(t0 * PI * 1.4)) + sw0;
          const curve1 = sx * (w1 + 2.5 * sin(t1 * PI * 1.4)) + sw1;
          const zCurve0 = 13.5 + 3.2 * sin(t0 * PI);
          const zCurve1 = 13.5 + 3.2 * sin(t1 * PI);
          line([tx + curve0, y0, tz + zCurve0], [tx + curve1, y1, tz + zCurve1], 1.05, ice);
          line([tx + curve0, y0, tz - zCurve0], [tx + curve1, y1, tz - zCurve1], 0.7, sky);
        }
      }
      ellipseRing(tx + flip * 4.5 * sin(tau * 0.65), th, tz, 20, 14, cyan, 1.0, 20);
      spark(tx, th + 2, tz, 1.9, ice, true);
    }

    // Qianjiang city light trails & flanking silhouette buildings
    cityBlock(-132, 32, 108, -28, 28, '#142d46', ice, sky, 16);
    cityBlock(-18, 28, 128, -56, 26, '#18324c', champagne, sky, 16);
    cityBlock(156, 26, 118, -20, 26, '#142a44', sky, ice, 15);
    curveLine([[-156, 1.5, 62], [-60, 1.5, 58], [40, 1.5, 66], [156, 1.5, 54]], 0.85, gold);
    curveLine([[-156, 2.2, 68], [-40, 2.2, 64], [55, 2.2, 72], [156, 2.2, 60]], 0.55, ice);
  } else if (id === 4 && n === 3) {
    // 杭州-3: 西湖石桥（双层远山淡影 + 优雅单孔石拱桥与踏步石阶栏柱 + 镜面波光倒影 + 乌篷小舟）
    // 双层淡青远山淡影
    for (const [mz, amp, base, col] of [[-78, 36, 36, '#4f8db8'], [-62, 26, 22, '#2d6e7f']]) {
      const pts = [];
      for (let i = -24; i <= 24; i++) {
        const x = i * 7.2;
        const h = base + amp * (0.55 + 0.35 * sin(i * 0.24 + mz) + 0.2 * cos(i * 0.53));
        pts.push([x, h, mz]);
      }
      curveLine(pts, 0.72, col);
      // Light misty secondary contour
      curveLine(pts.map(([x, y, z]) => [x, y * 0.78, z + 3]), 0.36, '#387696');
    }

    // 优雅单孔石拱桥 (x=-156..156, central arch x in [-66, 66])
    const bridgeW = 24;
    const archY = (x) => {
      if (abs(x) >= 66) return 14;
      const u = x / 66;
      return 14 + 34 * (1 - u * u) * (1 - 0.14 * u * u);
    };
    const soffitY = (x) => {
      if (abs(x) >= 58) return 0;
      const u = x / 58;
      return 34 * sqrt(max(0, 1 - u * u));
    };

    const segs = 36;
    for (let i = 0; i < segs; i++) {
      const x0 = -156 + (312 * i) / segs;
      const x1 = -156 + (312 * (i + 1)) / segs;
      const xm = (x0 + x1) / 2;
      const y0 = archY(x0), y1 = archY(x1);
      // Stone deck slab
      b.face([[x0, y0, -bridgeW], [x0, y0, bridgeW], [x1, y1, bridgeW], [x1, y1, -bridgeW]], '#4a5568');
      // Crisp stone steps along the arched center span
      if (abs(xm) < 62 && i % 1 === 0) {
        line([xm, (y0 + y1) / 2 + 0.7, -bridgeW + 2], [xm, (y0 + y1) / 2 + 0.7, bridgeW - 2], 0.52, marble);
      }
      // Side spandrel wall & arched stone ring
      for (const z of [-bridgeW, bridgeW]) {
        const b0 = soffitY(x0), b1 = soffitY(x1);
        if (abs(x0) < 66 && abs(x1) < 66) {
          b.face([[x0, y0, z], [x1, y1, z], [x1, max(0, b1), z], [x0, max(0, b0), z]], '#5d6272');
          if (abs(xm) < 58) {
            line([x0, b0, z], [x1, b1, z], 0.9, cream);
            if (z > 0) line([x0, b0, -bridgeW], [x0, b0, bridgeW], 0.25, slate);
          }
        } else {
          b.face([[x0, y0, z], [x1, y1, z], [x1, 0, z], [x0, 0, z]], '#3d4859');
        }
        // Deck cornice & graceful curved handrail
        line([x0, y0, z], [x1, y1, z], 0.82, cream);
        const railH = abs(xm) < 66 ? 11.5 : 10;
        line([x0, y0 + railH, z], [x1, y1 + railH, z], 0.72, gold);
        // Balusters / stone pillars
        if (i % 2 === 0) {
          line([x0, y0, z], [x0, y0 + railH + 1.5, z], 0.58, marble);
          if (abs(x0) === 0 || i % 6 === 0) b.box(x0, y0 + railH + 1.6, z, 2.8, 3.2, 2.8, marble);
        }
      }
      // Flat causeway piers into the lake
      if (abs(xm) > 68 && i % 4 === 0) {
        b.box(xm, 6, 0, 5.5, 14, bridgeW * 1.9, slate);
      }
    }

    // 镜面波光倒影 (y < 0，无实心水面遮挡，清晰映出单孔圆拱镜像！)
    for (let i = 0; i < segs; i++) {
      const x0 = -148 + (296 * i) / segs;
      const x1 = -148 + (296 * (i + 1)) / segs;
      const wave0 = sin(i * 1.3) * 1.2, wave1 = sin((i + 1) * 1.3) * 1.2;
      const y0 = -archY(x0) * 0.84 + wave0;
      const y1 = -archY(x1) * 0.84 + wave1;
      line([x0, y0, bridgeW + 1], [x1, y1, bridgeW + 1], 0.42, '#5ba9d4');
      line([x0, y0 - 7, bridgeW + 2], [x1, y1 - 7, bridgeW + 2], 0.3, '#3b7da6');
      if (abs(x0) < 58 && abs(x1) < 58) {
        line([x0, -soffitY(x0) * 0.82 + wave0, bridgeW], [x1, -soffitY(x1) * 0.82 + wave1, bridgeW], 0.62, ice);
      }
      if (i % 3 === 0) line([x0, 0, bridgeW + 1], [x0, y0 - 4, bridgeW + 1], 0.25, '#4682b4');
    }
    ripples(0, 12, 320, 96, 12, ice);

    // 乌篷小舟 (右侧前方水面 x=98, z=44)
    const bx = 98, bz = 44;
    const hullPts = [];
    for (let k = -5; k <= 5; k++) {
      const u = k / 5;
      hullPts.push([bx + u * 22, 1.5 + 4.8 * u * u, bz]);
    }
    curveLine(hullPts, 1.0, '#6e472b');
    b.box(bx, 2.2, bz, 30, 3.2, 9.5, '#3b2419');
    // Curved woven black canopy (乌篷)
    for (let s = -4; s <= 4; s++) {
      const u = s / 4;
      const cx = bx + u * 9.5;
      const pts = [];
      for (let k = 0; k <= 8; k++) {
        const a = (k / 8) * PI;
        pts.push([cx, 3.4 + 6.4 * sin(a), bz + 5.2 * cos(a)]);
      }
      curveLine(pts, 0.45, s % 2 === 0 ? slate : '#4e687d');
    }
    // Warm bow lantern spark & water ripple halo
    spark(bx - 19, 7.6, bz, 1.5, gold, true);
    ellipseRing(bx, 0.4, bz, 28, 12, ice, 0.35, 22);
  }

  // =========================================================================
  // ZHENGZHOU (id === 5)
  // =========================================================================
  else if (id === 5 && n === 1) {
    // 郑州-1: 二七纪念塔（严格双六角连体塔 sides=6 + 11层翡翠绿琉璃飞檐 + 双钟楼四面表盘指针 + 立体红色五角星）
    const offX = 24;
    const hexR0 = 33;

    // Monumental podium base
    for (const s of [-1, 1]) {
      b.cyl(s * offX, 8, 0, hexR0 * 1.18, hexR0 * 1.24, 16, stone, 6, PI / 6);
    }
    b.box(0, 8, 0, offX * 2, 16, hexR0 * 1.9, stone);
    b.box(0, 17, 0, offX * 2 + 54, 2.5, hexR0 * 2.1, marble);

    // 严格 11 层双六角连体塔身 + 翡翠绿琉璃飞檐
    let curY = 18;
    for (let lv = 0; lv < 11; lv++) {
      const r = hexR0 - lv * 0.52;
      const h = 19.5;
      for (const s of [-1, 1]) {
        const cx = s * offX;
        b.cyl(cx, curY + h / 2, 0, r * 0.84, r * 0.86, h, marble, 6, PI / 6);
        // Dark timber windows with warm inner light on exposed outer hex faces
        for (let i = 0; i < 6; i++) {
          const a = circle(i, 6) + PI / 6;
          // Skip interior seam face joining the twin towers
          if (s * sin(a) < -0.65) continue;
          const wx = cx + r * 0.75 * sin(a);
          const wz = r * 0.75 * cos(a);
          b.box(wx, curY + h * 0.5, wz, r * 0.36, h * 0.5, 1.5, '#3b2420', a);
          b.box(wx + 0.6 * sin(a), curY + h * 0.5, wz + 0.6 * cos(a), r * 0.24, h * 0.34, 0.8, amber, a);
          line(pol(cx, curY + 1, 0, r * 0.86, a - PI / 6), pol(cx, curY + h, 0, r * 0.86, a - PI / 6), 0.35, sand);
        }
        // Emerald green glazed-tile hexagonal swept eaves (sides=6)
        polyEaves(cx, curY + h - 1.5, 0, r * 1.18, 6.2, 6, jade, emerald, '#a4ffd6', PI / 6, false);
      }
      curY += h;
    }

    // 顶层白玉观景护栏
    for (const s of [-1, 1]) ring(s * offX, curY + 4, 0, 29, cream, 0.7, 6, PI / 6);

    // 双钟楼（左右连体红色/古铜柱廊钟楼 + 四面表盘指针 + 攒尖双绿顶）
    const clockY = curY + 21;
    // Central decorative Chinese lattice link between twin clock towers
    b.box(0, clockY, 0, offX * 2, 24, 18, '#a64d3b');
    for (let j = -1; j <= 1; j++) {
      line([-offX + 12, clockY + j * 6, 9.8], [offX - 12, clockY + j * 6, 9.8], 0.55, gold);
      line([-offX + 12, clockY + j * 6, -9.8], [offX - 12, clockY + j * 6, -9.8], 0.55, gold);
    }
    for (const s of [-1, 1]) {
      const cx = s * offX;
      b.box(cx, clockY, 0, 34, 30, 34, '#b85c48');
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          b.cyl(cx + sx * 16.5, clockY, sz * 16.5, 1.8, 2.0, 31, crimson, 8);
        }
      }
      // Four primary glowing clock dials (front & back on both towers, plus outer sides)
      clockFace(cx, clockY, 17.6, 11.2, 0, red, gold);
      clockFace(cx, clockY, -17.6, 11.2, PI, red, gold);
      clockFace(cx + s * 17.6, clockY, 0, 10.6, s * PI / 2, red, gold);
      // Twin-tier emerald glazed clock tower roofs
      polyEaves(cx, clockY + 14.5, 0, 29, 10, 6, jade, emerald, '#a4ffd6', PI / 6, false);
      polyEaves(cx, clockY + 23.5, 0, 19, 13, 6, '#156046', emerald, champagne, PI / 6, false);
      b.cyl(cx, clockY + 41, 0, 1.2, 2.8, 10, gold, 8);
      spark(cx, clockY + 47, 0, 1.4, gold, false);
    }

    // 中央红金旗杆 & 立体红色五角星 (10-vertex double-pyramid 3D star!)
    rod([0, curY + 18, 0], [0, 309, 0], 1.7, gold);
    // Small red pennant stripe along pole
    b.face([[1.5, 298, 0], [1.5, 280, 0], [6.5, 286, 1.5], [4.5, 296, 1]], crimson);
    const sx = 0, sy = 319, sz = 0, outerR = 14.5, innerR = 6.2, depth = 4.6;
    const fApex = [sx, sy, sz + depth], bApex = [sx, sy, sz - depth];
    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const a = PI / 2 + (i * PI) / 5;
      const rr = i % 2 === 0 ? outerR : innerR;
      starPts.push([sx + rr * cos(a), sy + rr * sin(a), sz]);
    }
    for (let i = 0; i < 10; i++) {
      const p0 = starPts[i], p1 = starPts[(i + 1) % 10];
      b.face([fApex, p0, p1], crimson);
      b.face([bApex, p1, p0], '#c91c2b');
      line(p0, p1, 0.72, gold);
      line(fApex, p0, 0.45, '#ff737d');
    }
    spark(sx, sy, sz + depth + 0.8, 2.3, crimson, true);
  } else if (id === 5 && n === 2) {
    // 郑州-2: 郑东新区（32层抛物线纺锤大玉米密排金环 + 18瓣折扇形大莲花会展中心 + “8”字形如意湖立交光带）
    // 大玉米（绿地中心千玺广场, 左侧 x=-74, z=-6）
    const kx = -74, kz = -6, kh = 264;
    const cornR = (t) => 27 + 16 * sin(t * PI * 0.86) - 6 * t * t;
    for (let lv = 0; lv < 32; lv++) {
      const t0 = lv / 32, t1 = (lv + 1) / 32;
      const r0 = cornR(t0), r1 = cornR(t1);
      const y0 = t0 * kh, y1 = t1 * kh;
      b.cyl(kx, (y0 + y1) / 2, kz, r1, r0, y1 - y0, '#1e354f', 20);
      // Dense alternating champagne-gold rings (32 levels!)
      ring(kx, y1, kz, r1 + 0.65, lv % 2 === 0 ? champagne : gold, lv % 4 === 0 ? 0.92 : 0.56, 20);
    }
    // Vertical parabolic golden structural ribs
    for (let i = 0; i < 10; i++) {
      const a = circle(i, 10);
      const pts = [];
      for (let k = 0; k <= 8; k++) {
        const t = k / 8;
        pts.push(pol(kx, t * kh, kz, cornR(t) + 0.4, a));
      }
      curveLine(pts, 0.4, amber);
    }
    // Glass atrium crown & spire
    b.cyl(kx, kh + 7, kz, 12, cornR(1) * 0.88, 14, glass, 16);
    ring(kx, kh + 14, kz, 12.6, ice, 0.72, 20);
    line([kx, kh + 14, kz], [kx, kh + 34, kz], 0.75, cream);
    spark(kx, kh + 35, kz, 2.0, cream, true);

    // 18 瓣折扇形大莲花会展中心 (右侧 x=76, z=-16)
    const lx = 76, lz = -16, innerR = 24, outerR = 80, petals = 18;
    b.cyl(lx, 12, lz, 72, 74, 24, '#1b3552', 24);
    for (let i = 0; i < petals; i++) {
      const aMid = circle(i, petals);
      const aL = circle(i - 0.5, petals);
      const aR = circle(i + 0.5, petals);
      // Alternating raised ridge tip & lowered valley create crisp pleated lotus fan!
      const tip = pol(lx, 42, lz, outerR, aMid);
      const valL = pol(lx, 26, lz, outerR * 0.84, aL);
      const valR = pol(lx, 26, lz, outerR * 0.84, aR);
      const inM = pol(lx, 52, lz, innerR, aMid);
      const inL = pol(lx, 44, lz, innerR, aL);
      const inR = pol(lx, 44, lz, innerR, aR);
      b.face([inM, inL, valL], '#29496b');
      b.face([inM, valL, tip], '#4f7ea6');
      b.face([inM, tip, valR], '#3c6891');
      b.face([inM, valR, inR], '#233f5e');
      line(inM, tip, 0.75, champagne);
      line(tip, valL, 0.55, ice);
      line(tip, valR, 0.55, ice);
      line(inL, valL, 0.35, sky);
      // 18 crisp petal-tip starlight sparks!
      spark(tip[0], tip[1] + 0.8, tip[2], 1.5, cream, true);
    }
    // Central glass oculus & tilted slender mast
    b.ball(lx, 52, lz, innerR, 8, innerR, '#1f4e73');
    ring(lx, 52, lz, innerR + 0.8, ice, 0.8, 24);
    rod([lx, 52, lz], [lx + 10, 96, lz + 6], 0.9, cream);
    spark(lx + 10, 97, lz + 6, 1.8, ice, true);

    // “8”字形如意湖立交光带 (前中景连接大玉米与大莲花)
    for (const [ox, oz, rad, col] of [[-12, 68, 26, gold], [34, 86, 26, champagne]]) {
      ring(ox, 4.2, oz, rad, col, 0.92, 28);
      ring(ox, 4.2, oz, rad - 4.2, ice, 0.55, 24);
      for (let i = 0; i < 6; i++) {
        const p = pol(ox, 0, oz, rad - 2, circle(i, 6));
        line(p, [p[0], 4, p[2]], 0.55, amber);
      }
    }
    // Flowing arterial expressway light ribbons
    curveLine([[-138, 3.5, 42], [-56, 3.5, 52], [18, 4.6, 76], [94, 3.8, 102], [148, 3.5, 86]], 0.88, gold);
    curveLine([[-138, 3.5, 48], [-52, 3.5, 58], [22, 4.6, 82], [96, 3.8, 108], [148, 3.5, 92]], 0.55, ice);
    ripples(-74, 58, 92, 56, 6, cyan);
  } else if (id === 5 && n === 3) {
    // 郑州-3: 炎黄二帝（前广场石砖日晷 + 两对青铜大鼎 + 山体台基 + 两位始祖浮雕：眉弓/眼窝/鼻梁/垂直长须/冠顶发髻）
    // 前广场石砖网格 + 台阶
    for (let x = -132; x <= 132; x += 22) {
      line([x, 0.4, 48], [x, 0.4, 134], 0.34, sand);
    }
    for (let z = 48; z <= 134; z += 17) {
      line([-132, 0.4, z], [132, 0.4, z], 0.34, sand);
    }
    for (let st = 0; st < 4; st++) {
      b.box(0, st * 2.2 + 1.1, 44 - st * 4, 210, 2.2, 5, marble);
    }

    // 中轴石砖日晷 (x=0, z=98)
    b.cyl(0, 6, 98, 7.5, 9, 12, marble, 10);
    ring(0, 15, 98, 10.5, cream, 0.72, 20);
    clockFace(0, 15, 99.6, 9.8, 0, amber, gold);
    line([0, 15, 100], [0, 24, 109], 0.65, gold);
    spark(0, 24.5, 109.5, 1.3, cream, false);

    // 两对（共 4 尊）青铜大鼎
    function ding(dx, dz, sc = 1) {
      const y0 = 0;
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          b.cyl(dx + sx * 6.5 * sc, y0 + 5 * sc, dz + sz * 5 * sc, 1.5 * sc, 2.1 * sc, 10 * sc, patina, 6);
        }
      }
      b.box(dx, y0 + 14 * sc, dz, 17 * sc, 12 * sc, 13 * sc, bronze);
      b.box(dx, y0 + 19.5 * sc, dz, 19 * sc, 2.2 * sc, 15 * sc, patina);
      for (const sx of [-1, 1]) {
        // Upright bronze handles (双耳)
        b.box(dx + sx * 7.8 * sc, y0 + 23.5 * sc, dz, 2.2 * sc, 6.2 * sc, 4 * sc, gold);
        line([dx - 8.5 * sc, y0 + 14 * sc, dz + sx * 7 * sc], [dx + 8.5 * sc, y0 + 14 * sc, dz + sx * 7 * sc], 0.5, champagne);
      }
    }
    ding(-88, 112, 1.15);
    ding(88, 112, 1.15);
    ding(-60, 68, 0.92);
    ding(60, 68, 0.92);

    // 雄浑红褐山体台基 + 翠绿林坡
    for (let i = 0; i < 7; i++) {
      const y = 8 + i * 10;
      const w = 236 - i * 18;
      const d = 82 - i * 6;
      b.box(0, y, -8, w, 10, d, i % 2 === 0 ? rock : '#8a5d48');
      line([-w / 2, y + 5, -8 + d / 2 + 0.6], [w / 2, y + 5, -8 + d / 2 + 0.6], 0.48, stone);
    }
    for (let i = 0; i < 16; i++) {
      const tx = -112 + i * 15;
      const tz = 18 + (i % 3) * 8 - abs(tx) * 0.14;
      const ty = 12 + (1 - abs(tx) / 130) * 32;
      tree(tx, ty, tz, 9.5 + (i % 2) * 3, 14 + (i % 3) * 4, i % 2 ? pine : leaf, moss);
    }

    // 两位始祖巨型石雕浮雕 (左炎帝 x=-34, 右黄帝 x=+34)
    b.box(0, 106, -24, 152, 72, 34, '#6e5e54'); // Massive granite backdrop ridge
    b.box(-58, 94, -18, 42, 46, 30, '#62534a');
    b.box(58, 98, -18, 42, 54, 30, '#62534a');

    for (const [fx, fy, isHuang] of [[-33, 134, false], [33, 144, true]]) {
      const fz = -4;
      // Sculpted head & wide granite shoulder/cheek mass
      b.ball(fx, fy, fz, 26, 36, 20, stone);
      b.box(fx, fy - 42, fz - 4, 52, 52, 26, '#7a685b');
      // 额头与刚毅眉弓
      b.box(fx, fy + 18, fz + 15, 36, 12, 8, '#ad9682');
      for (const s of [-1, 1]) {
        // Prominent carved brow ridge (眉弓)
        rod([fx + s * 2, fy + 12, fz + 20], [fx + s * 16, fy + 14.5, fz + 18.5], 2.2, marble);
        // Deep-set shadowed eye sockets (眼窝)
        b.ball(fx + s * 10, fy + 7, fz + 18, 5.5, 3.6, 2.5, ink);
        line([fx + s * 5.5, fy + 10.5, fz + 20], [fx + s * 15, fy + 11.5, fz + 19.5], 0.55, champagne);
        // High cheekbones & ears
        b.ball(fx + s * 23, fy - 2, fz + 2, 4.8, 9.5, 6, stone);
        b.ball(fx + s * 11, fy - 5, fz + 17.5, 7, 6.2, 4, '#a68d77');
        // Sweeping moustache wings (八字须)
        curveLine([
          [fx + s * 2, fy - 14, fz + 22],
          [fx + s * 11, fy - 17, fz + 20.5],
          [fx + s * 18, fy - 26, fz + 17],
        ], 1.6, '#d4bfaa');
      }
      // 挺直高鼻梁 (nose bridge)
      b.cyl(fx, fy - 1, fz + 21, 2.8, 5.2, 21, marble, 5);
      line([fx, fy + 11, fz + 22.8], [fx, fy - 10, fz + 24.2], 0.9, cream);

      // 瀑布般垂直长须纹理 (straight down from chin to mountain plinth!)
      for (let j = -4; j <= 4; j++) {
        const bx = fx + j * 4.2;
        const bz = fz + 18.5 - abs(j) * 1.1;
        const topY = fy - 16 - (abs(j) > 2 ? 4 : 0);
        const botY = 72 + (j % 2) * 3;
        rod([bx, topY, bz], [bx, botY, bz - 1.5], 1.35, j % 2 ? stone : '#c4ae98');
        if (j % 2 === 0) line([bx, topY - 1, bz + 0.9], [bx, botY, bz - 0.6], 0.4, champagne);
      }

      // 冠顶发髻（炎帝厚重方冠，黄帝高耸平顶帝冠）
      const crownH = isHuang ? 24 : 16;
      b.cyl(fx, fy + 33 + crownH * 0.4, fz - 2, isHuang ? 15 : 17, 23, crownH, '#685950', 8);
      b.box(fx, fy + 33 + crownH * 0.85, fz - 2, isHuang ? 30 : 32, 4.5, 22, '#917a67');
      line([fx - 15, fy + 33 + crownH * 0.92, fz + 9.5], [fx + 15, fy + 33 + crownH * 0.92, fz + 9.5], 0.72, gold);
      for (let j = -3; j <= 3; j++) {
        line([fx + j * 5.2, fy + 24, fz + 16 - abs(j)], [fx + j * 4.2, fy + 33 + crownH * 0.8, fz + 8 - abs(j)], 0.42, sand);
      }
    }
  }

  // =========================================================================
  // GUANGZHOU (id === 6)
  // =========================================================================
  else if (id === 6 && n === 1) {
    // 广州-1: 广州塔小蛮腰（椭圆双曲面65%收腰 + 双向斜交钢网格 + 冰蓝→玫粉渐变亮环 + 倾斜观景环16球舱 + 红白尖顶）
    const H = 246;
    const twist = 1.92; // ~110° authentic Canton Tower hyperboloid twist
    const scaleWaist = (t) => 0.43 + 0.57 * ((t - 0.65) / 0.65) ** 2;
    const ellip = (t, a) => {
      const s = scaleWaist(t);
      return [42 * s * sin(a), t * H, 32 * s * cos(a)];
    };

    // Subtle dark base plinth & central core shaft so hyperboloid reads with deep 3D volume
    b.cyl(0, 1.5, 0, 44, 46, 3, deep, 20);
    ellipseRing(0, 3.2, 0, 44, 34, '#42d4ff', 0.85, 24);
    b.cyl(0, H * 0.49, 0, 8.5, 13.5, H * 0.98, deep, 12);
    for (let i = 0; i < 6; i++) {
      const a = circle(i, 6);
      line(pol(0, 0, 0, 14, a), pol(0, H - 4, 0, 9, a), 0.3, '#2d5c8a');
    }

    // 24 双向扭转斜交钢网格 (顺时针 + 逆时针)
    const strands = 24, segs = 12;
    for (let i = 0; i < strands; i++) {
      const a0 = circle(i, strands);
      const ptsCW = [], ptsCCW = [];
      for (let k = 0; k <= segs; k++) {
        const t = k / segs;
        ptsCW.push(ellip(t, a0 + twist * t));
        ptsCCW.push(ellip(t, a0 - twist * t));
      }
      for (let k = 0; k < segs; k++) {
        const t = k / segs;
        const cGrad = t < 0.5 ? lerpHex('#4bd4ff', '#9c78ff', t * 2) : lerpHex('#9c78ff', rose, (t - 0.5) * 2);
        line(ptsCW[k], ptsCW[k + 1], i % 3 === 0 ? 0.62 : 0.38, i % 3 === 0 ? cream : cGrad);
        line(ptsCCW[k], ptsCCW[k + 1], i % 3 === 0 ? 0.52 : 0.34, cGrad);
      }
    }

    // 32 层冰蓝 → 玫粉渐变椭圆横向亮环（腰部收紧更密集优雅）
    for (let k = 0; k <= 32; k++) {
      const t = k / 32;
      const s = scaleWaist(t);
      const cGrad = t < 0.45
        ? lerpHex('#42d4ff', '#7884ff', t / 0.45)
        : t < 0.78
          ? lerpHex('#7884ff', '#db5ef2', (t - 0.45) / 0.33)
          : lerpHex('#db5ef2', magenta, (t - 0.78) / 0.22);
      ellipseRing(0, t * H, 0, 42 * s, 32 * s, k % 6 === 0 ? cream : cGrad, k % 6 === 0 ? 0.85 : 0.48, 18);
    }

    // 顶部倾斜观景平台环 + 16 颗摩天轮球舱
    const tilt = 0.24; // ~14° authentic inclined bubble-tram deck
    const rxTop = 42 * scaleWaist(1) + 2.2, rzTop = 32 * scaleWaist(1) + 2.2;
    const deckPt = (a) => {
      const px = rxTop * sin(a), pz = rzTop * cos(a);
      return [px, H + 2 + px * sin(tilt), pz];
    };
    const deckPts = [];
    for (let i = 0; i <= 24; i++) deckPts.push(deckPt(circle(i, 24)));
    curveLine(deckPts, 1.05, cream);
    curveLine(deckPts.map(([x, y, z]) => [x * 0.82, y - 3, z * 0.82]), 0.65, ice);
    for (let i = 0; i < 16; i++) {
      const p = deckPt(circle(i, 16));
      b.ball(p[0], p[1] + 2.4, p[2], 2.1, 1.9, 2.1, i % 2 === 0 ? cream : pink);
      spark(p[0], p[1] + 2.4, p[2], 0.9, ice, false);
    }

    // 红白相间发射天线尖顶 (y=248 -> 342)
    const mastSegs = [
      [246, 266, 7.2, 4.4, glass],
      [266, 280, 4.4, 3.3, marble],
      [280, 294, 3.3, 2.5, red],
      [294, 308, 2.5, 1.9, marble],
      [308, 320, 1.9, 1.4, red],
      [320, 332, 1.4, 0.9, marble],
      [332, 342, 0.9, 0.5, red],
    ];
    for (const [y0, y1, r0, r1, col] of mastSegs) {
      b.cyl(0, (y0 + y1) / 2, 0, r1, r0, y1 - y0, col, 10);
    }
    ring(0, 266, 0, 8.2, ice, 0.55, 16);
    ring(0, 294, 0, 4.8, rose, 0.5, 14);
    spark(0, 344, 0, 2.5, crimson, true);
  } else if (id === 6 && n === 2) {
    // 广州-2: 猎德大桥（贝壳/卵形弧拱单塔与顶部“贝壳之眼”镂空光环 + 18对高密对称斜拉光索 + 桥墩倒影 + 前景玫粉三角梅花瓣）
    // 修长主桥面与桥墩
    b.box(0, 38, 0, 368, 7.5, 36, '#273a54');
    for (const z of [-18.5, 18.5]) {
      line([-184, 42.5, z], [184, 42.5, z], 0.92, champagne);
      line([-184, 34.5, z], [184, 34.5, z], 0.65, ice);
    }
    for (const px of [-148, -118, 118, 148]) {
      b.box(px, 18, 0, 6.5, 36, 26, slate);
      line([px, 0, 13.5], [px, 34, 13.5], 0.45, cream);
      // Pier water reflections
      line([px, -2, 13.5], [px, -26, 13.5], 0.35, '#4c88b8');
    }

    // 贝壳/卵形弧拱单塔 + 顶部“贝壳之眼”镂空光环 (y=0 -> 208)
    const archLeg = (side, t) => {
      // Sweeps wide from base, pinches smoothly near neck, crowns gracefully at top
      const x = side * (9.5 + 17.5 * sin(t * PI * 0.88) - 10 * t * t * t);
      const y = t * 184;
      return [x, y];
    };
    for (const z of [-16, 16]) {
      const leftPts = [], rightPts = [];
      for (let k = 0; k <= 20; k++) {
        const t = k / 20;
        const [lx, ly] = archLeg(-1, t), [rx, ry] = archLeg(1, t);
        leftPts.push([lx, ly, z]);
        rightPts.push([rx, ry, z]);
        // Inner warm golden ribbed soffit bridging front/back shell
        if (z > 0 && k > 2 && k < 17 && k % 2 === 0) {
          line([lx, ly, -16], [lx, ly, 16], 0.62, gold);
          line([rx, ry, -16], [rx, ry, 16], 0.62, gold);
        }
      }
      curveLine(leftPts, 2.2, cream);
      curveLine(rightPts, 2.2, cream);
      // Golden inner highlight outline of the shell legs
      curveLine(leftPts.map(([x, y, pz]) => [x + 3.2, y, pz]), 0.8, gold);
      curveLine(rightPts.map(([x, y, pz]) => [x - 3.2, y, pz]), 0.8, gold);
      // Top “贝壳之眼” hollow oval ring (y=176 -> 212)
      const eyePts = [];
      for (let i = 0; i <= 24; i++) {
        const a = circle(i, 24);
        eyePts.push([8.2 * sin(a), 192 + 19.5 * cos(a), z]);
      }
      curveLine(eyePts, 1.85, champagne);
      curveLine(eyePts.map(([x, y, pz]) => [x * 0.72, 192 + (y - 192) * 0.76, pz]), 0.85, gold);
    }
    // Cross beams connecting twin shell frames
    for (const y of [42, 148, 211]) {
      rod([0, y, -16], [0, y, 16], 2.0, gold);
    }
    spark(0, 213, 0, 2.1, cream, true);

    // 严格 18 对高密对称斜拉光索 (左右各 18 根，双面 z=±16)
    for (const z of [-16, 16]) {
      for (const side of [-1, 1]) {
        for (let j = 0; j < 18; j++) {
          const u = j / 17;
          const anchorY = 122 + u * 58;
          const anchorX = side * (16 - u * 8.5);
          const deckX = side * (28 + u * 142);
          line([anchorX, anchorY, z], [deckX, 42, z], j % 3 === 0 ? 0.58 : 0.36, j % 2 === 0 ? cream : ice);
        }
      }
    }

    // 桥墩与贝壳拱塔倒影 + 珠江波纹 (y < 0)
    for (let k = 0; k <= 12; k++) {
      const t = k / 12;
      const [lx, ly] = archLeg(-1, t), [rx, ry] = archLeg(1, t);
      if (k < 12) {
        const [lx2, ly2] = archLeg(-1, (k + 1) / 12), [rx2, ry2] = archLeg(1, (k + 1) / 12);
        line([lx, -ly * 0.32, 16], [lx2, -ly2 * 0.32, 16], 0.52, '#5a9ed1');
        line([rx, -ry * 0.32, 16], [rx2, -ry2 * 0.32, 16], 0.52, '#5a9ed1');
      }
    }
    ripples(0, 8, 360, 48, 8, ice);

    // 前景玫粉三角梅花瓣簇 (呼应广州参考照片！)
    for (let i = 0; i < 15; i++) {
      const fx = -148 + i * 21 + sin(i * 2.1) * 6;
      const fz = 42 + cos(i * 1.7) * 9;
      const fy = 4 + (i % 3) * 3.5;
      tree(fx, fy - 3, fz, 10 + (i % 2) * 3, 10, pine, leaf);
      // Clusters of vibrant bougainvillea petals
      for (let p = 0; p < 5; p++) {
        const px = fx + sin(i * 3.7 + p * 1.9) * 8.5;
        const py = fy + 4 + (p % 3) * 3.8;
        const pz = fz + cos(i * 2.3 + p * 2.4) * 6.5;
        const c = p % 3 === 0 ? magenta : p % 3 === 1 ? rose : pink;
        spark(px, py, pz, 1.35 + (p % 2) * 0.45, c, false);
      }
    }
  } else if (id === 6 && n === 3) {
    // 广州-3: 陈家祠（青石高台石阶 + 三进连绵瓦垄屋脊 + 多彩灰塑脊饰与鳌鱼陶塑 + 雕花石柱回廊 + 庭院石栏与 4 盆带花盆景）
    // 青石高台与中央宽石阶
    b.box(0, 8, 12, 266, 16, 136, '#484d59');
    b.box(0, 16.5, 12, 270, 2.2, 140, marble);
    for (let st = 0; st < 5; st++) {
      b.box(0, 15 - st * 3, 76 + st * 4.6, 56, 3, 5.2, sand);
      line([-28, 16.6 - st * 3, 78.5 + st * 4.6], [28, 16.6 - st * 3, 78.5 + st * 4.6], 0.48, cream);
    }
    // 两侧雕花石栏板与望柱
    for (const s of [-1, 1]) {
      line([s * 28, 28, 78], [s * 132, 28, 78], 0.9, marble);
      line([s * 28, 19, 78], [s * 132, 19, 78], 0.58, sand);
      for (let x = 28; x <= 130; x += 17) {
        b.box(s * x, 24, 78, 3.6, 14, 3.6, marble);
        spark(s * x, 32, 78, 1.0, gold, false);
        if (x < 120) {
          // Carved stone balustrade panel relief
          b.box(s * (x + 8.5), 23.5, 78, 11, 6.2, 1.6, '#39414f');
          line([s * (x + 4), 23.5, 79.1], [s * (x + 13), 23.5, 79.1], 0.42, gold);
        }
      }
      // Curved stair cheek rails
      line([s * 28, 28, 78], [s * 28, 12, 99], 0.85, cream);
    }

    // 4 盆带花盆景 (2 盆阶前外侧 + 2 盆庭院门柱内侧)
    const pots = [
      [-86, 16, 94, 1.05, rose],
      [86, 16, 94, 1.05, pink],
      [-46, 17, 54, 0.95, magenta],
      [46, 17, 54, 0.95, rose],
    ];
    for (const [px, py, pz, sc, flCol] of pots) {
      b.cyl(px, py + 4 * sc, pz, 5.2 * sc, 3.2 * sc, 8 * sc, slate, 8);
      b.cyl(px, py + 11 * sc, pz, 7.6 * sc, 5.4 * sc, 7 * sc, '#6f7785', 8);
      ring(px, py + 14.6 * sc, pz, 7.8 * sc, cream, 0.55, 14);
      tree(px, py + 15 * sc, pz, 11 * sc, 15 * sc, pine, moss);
      for (let f = 0; f < 5; f++) {
        const a = circle(f, 5);
        spark(px + 7.5 * sc * sin(a), py + (22 + (f % 2) * 4) * sc, pz + 7.5 * sc * cos(a), 1.35, flCol, false);
      }
    }

    // 雕花石柱回廊 (正面 8 根花岗岩雕花立柱 + 镂空金梁 + 朱红匾额)
    b.box(0, 44, -18, 240, 56, 78, '#232833');
    for (let i = -3; i <= 3; i++) {
      const px = i * 36;
      b.cyl(px, 42, 34, 2.8, 3.2, 52, marble, 8);
      b.box(px, 60, 34, 6.2, 10, 6.2, gold); // Carved bracket capital
      if (i < 3) {
        // Horizontal carved golden beam between pillars
        line([px + 2, 62, 34], [px + 34, 62, 34], 0.85, champagne);
        line([px + 2, 56, 34], [px + 34, 56, 34], 0.55, gold);
      }
    }
    // Central grand hall plaque & twin red lanterns
    b.box(0, 56, 20, 30, 12, 2.4, red);
    line([-15, 62, 21.5], [15, 62, 21.5], 0.6, gold);
    line([-15, 50, 21.5], [15, 50, 21.5], 0.6, gold);
    for (const s of [-1, 1]) spark(s * 18, 51, 30, 1.9, red, false);

    // 三进连绵瓦垄屋脊 + 多彩灰塑脊饰与鳌鱼陶塑
    const halls = [
      { z: 12, w: 256, y0: 68, h: 32, d: 34, ridgeDecor: true },
      { z: -26, w: 232, y0: 76, h: 34, d: 32, ridgeDecor: true },
      { z: -64, w: 210, y0: 84, h: 34, d: 30, ridgeDecor: false },
    ];
    const decorCols = [cobalt, red, emerald, gold, rose];
    for (const hall of halls) {
      const { z, w, y0, h, d, ridgeDecor } = hall;
      // Front & rear pitched roof planes
      for (const s of [-1, 1]) {
        b.face([[-w / 2, y0, z + s * d], [w / 2, y0, z + s * d], [w / 2, y0 + h, z], [-w / 2, y0 + h, z]], '#2e3847');
        // Dense vertical ceramic tile furrows (瓦垄)
        for (let x = -w / 2 + 8; x <= w / 2 - 8; x += 8) {
          line([x, y0 + 0.6, z + s * d], [x, y0 + h + 0.5, z], 0.34, '#6d829c');
        }
        line([-w / 2, y0, z + s * d], [w / 2, y0, z + s * d], 0.78, ice);
      }
      // Side stepped Lingnan gable walls (山墙红饰)
      for (const s of [-1, 1]) {
        b.face([[s * w / 2, y0, z + d], [s * w / 2, y0, z - d], [s * w / 2, y0 + h, z]], brick);
        line([s * w / 2, y0, z + d], [s * w / 2, y0 + h + 4, z], 1.1, red);
        line([s * w / 2, y0, z - d], [s * w / 2, y0 + h + 4, z], 1.1, red);
      }
      // Main ridge with colorful Lingnan grey-plaster sculpture band (多彩灰塑脊饰)
      b.box(0, y0 + h + 5.5, z, w * 0.94, 10, 5.6, brick);
      line([-w * 0.48, y0 + h + 11, z], [w * 0.48, y0 + h + 11, z], 0.85, gold);
      if (ridgeDecor) {
        for (let i = -10; i <= 10; i++) {
          const rx = i * (w * 0.043);
          const col = decorCols[abs(i) % decorCols.length];
          b.ball(rx, y0 + h + 6.5, z + 3.2, 3.8, 3.6, 2.2, col);
          if (i % 2 === 0) spark(rx, y0 + h + 12.2 + 2.5 * cos(i * 1.4), z, 1.05, col, false);
        }
        // Pair of upturned ceramic dragon-fish ridge finials (鳌鱼陶塑)
        for (const s of [-1, 1]) {
          const ax = s * w * 0.34;
          curveLine([
            [ax, y0 + h + 10, z],
            [ax + s * 4.5, y0 + h + 21, z],
            [ax + s * 10, y0 + h + 26, z],
          ], 1.9, emerald);
          spark(ax + s * 10.5, y0 + h + 27, z, 1.7, gold, true);
        }
      }
      // Corner floral ceramic sculptures on eaves gables
      for (const s of [-1, 1]) {
        spark(s * w * 0.48, y0 + h + 7, z, 1.5, red, false);
      }
    }
  }
}
