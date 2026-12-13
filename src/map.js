// Eigene Wüstenkarte "Oase": Rasterkarte mit zwei Bombenplätzen (A/B), drei Wegen.
import { CELL, PLAYER_R } from './config.js';

export const W = 60;
export const H = 64;
export const grid = new Array(W * H).fill('#');

function rect(x, z, w, h, ch = '.') {
  for (let zz = z; zz < z + h; zz++)
    for (let xx = x; xx < x + w; xx++)
      if (xx > 0 && zz > 0 && xx < W - 1 && zz < H - 1) grid[zz * W + xx] = ch;
}
function set(x, z, ch) { grid[z * W + x] = ch; }
function setMany(list, ch) { for (const [x, z] of list) set(x, z, ch); }

// --- Räume & Gänge ausschneiden ---
rect(22, 54, 16, 8);   // T-Spawn
rect(38, 56, 10, 4);   // T -> Langer Weg
rect(48, 20, 6, 40);   // Langer Weg
rect(36, 6, 18, 14);   // Bombenplatz A
rect(27, 32, 5, 22);   // Mitte
rect(24, 24, 12, 8);   // Mittelplatz
rect(27, 14, 5, 10);   // CT-Mitte
rect(22, 4, 13, 10);   // CT-Spawn
rect(35, 8, 1, 4);     // CT -> A
rect(12, 6, 10, 4);    // CT -> B
rect(4, 4, 14, 14);    // Bombenplatz B
rect(10, 54, 12, 5);   // Tunneleingang
rect(6, 30, 5, 29);    // Oberer Tunnel
rect(4, 22, 11, 8);    // Tunnelhalle
rect(8, 18, 4, 4);     // B-Eingang
rect(11, 36, 16, 3);   // Unterer Tunnel
rect(18, 14, 9, 3);    // B-Tore
rect(36, 22, 6, 4, 'p'); // Steg (erhöht)
rect(38, 18, 4, 4, 'p'); // Steg-Aufgang

// Holztore am langen Weg
setMany([[48, 40], [49, 40], [50, 40], [53, 40], [48, 41], [49, 41], [50, 41], [53, 41]], 'D');
// Mitteltore
setMany([[27, 19], [28, 19], [31, 19]], 'D');
setMany([[29, 16], [30, 16]], 'C');

// --- Kisten: c = niedrig (springbar), C = hoch ---
setMany([[44, 11], [45, 11], [46, 11], [40, 14], [41, 14], [51, 8], [52, 17], [53, 17]], 'c');
setMany([[45, 10], [46, 10], [52, 8]], 'C');
setMany([[7, 7], [8, 7], [7, 8], [13, 10], [15, 15], [16, 15]], 'c');
setMany([[12, 10], [12, 11], [5, 5], [6, 5]], 'C');
setMany([[52, 27], [53, 27], [53, 28]], 'c');
setMany([[50, 23]], 'C');
setMany([[25, 29], [26, 29], [29, 27], [31, 46]], 'c');
setMany([[34, 30]], 'C');
setMany([[24, 56], [25, 56], [30, 60]], 'c');
setMany([[35, 59], [43, 58]], 'C');
setMany([[23, 6], [24, 6]], 'c');
setMany([[33, 11]], 'C');
setMany([[5, 23], [12, 28], [6, 44]], 'c');
setMany([[13, 28], [10, 34]], 'C');

// Innenhöfe hinter niedrigen Mauern (nicht begehbar, aber einsehbar)
rect(33, 40, 12, 9, 'g'); setMany([[32, 41], [32, 42], [32, 43], [32, 44], [32, 45], [32, 46], [32, 47]], 'w');
rect(13, 41, 13, 11, 'g'); setMany([[26, 43], [26, 44], [26, 45], [26, 46], [26, 47], [26, 48], [26, 49]], 'w');
// Fässer & Sandsäcke
setMany([[47, 59], [53, 59], [4, 29], [17, 4], [53, 6], [36, 6], [34, 4], [21, 58]], 'b');
setMany([[47, 18], [48, 18], [10, 15], [11, 15], [24, 12], [25, 12]], 'S');

export const HEIGHTS = { '#': 6, D: 6, c: 0.9, C: 2.3, p: 0.5, '.': 0, g: 0, w: 2.6, b: 1.15, S: 1.0 };

// Sichtbare Gebäudehöhen: Blöcke unterschiedlich hoch (wirkt wie einzelne Häuser)
function hsh(x, z) { let h = (Math.imul(x, 374761393) + Math.imul(z, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
export const cellHeight = new Float32Array(W * H);
for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
  const ch = grid[z * W + x];
  let hgt = HEIGHTS[ch];
  if (ch === '#') hgt = 6 + [0, 1.5, 3, 1.5, 4.5, 0][Math.floor(hsh(Math.floor((x + 1) / 4), Math.floor((z + 2) / 5)) * 6)];
  if (ch === 'D') hgt = 6;
  cellHeight[z * W + x] = hgt;
}
// Überdachte Tunnelabschnitte
export const ROOF_H = 3.4;
export const roof = new Uint8Array(W * H);
function roofRect(x, z, w, h) { for (let zz = z; zz < z + h; zz++) for (let xx = x; xx < x + w; xx++) roof[zz * W + xx] = 1; }
roofRect(6, 32, 5, 9); roofRect(6, 43, 5, 10); roofRect(12, 36, 14, 3);
export function roofAt(cx, cz) { return cx >= 0 && cz >= 0 && cx < W && cz < H && roof[cz * W + cx] === 1; }

export function cellAt(cx, cz) {
  if (cx < 0 || cz < 0 || cx >= W || cz >= H) return '#';
  return grid[cz * W + cx];
}
export function cellH(cx, cz) {
  if (cx < 0 || cz < 0 || cx >= W || cz >= H) return 100;
  return cellHeight[cz * W + cx];
}
export function heightAtWorld(x, z) { return cellH(Math.floor(x / CELL), Math.floor(z / CELL)); }
export const cellCenter = (cx, cz) => ({ x: (cx + 0.5) * CELL, z: (cz + 0.5) * CELL });

// Bombenplätze (Zellen-Bereiche, inklusive)
const zone = (x0, z0, x1, z1, plant) => ({
  x0: x0 * CELL, z0: z0 * CELL, x1: (x1 + 1) * CELL, z1: (z1 + 1) * CELL,
  center: { x: ((x0 + x1 + 1) / 2) * CELL, z: ((z0 + z1 + 1) / 2) * CELL },
  plant: cellCenter(plant[0], plant[1]),
});
export const SITES = {
  A: zone(40, 8, 50, 16, [43, 13]),
  B: zone(5, 5, 14, 14, [9, 10]),
};
export function siteAt(x, z) {
  for (const k of ['A', 'B']) {
    const s = SITES[k];
    if (x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1) return k;
  }
  return null;
}

export const BUYZONES = {
  T: { x0: 22 * CELL, z0: 53 * CELL, x1: 38 * CELL, z1: 62 * CELL },
  CT: { x0: 21 * CELL, z0: 3 * CELL, x1: 35 * CELL, z1: 14 * CELL },
};
export function inBuyZone(team, x, z) {
  const b = BUYZONES[team];
  return x >= b.x0 && x <= b.x1 && z >= b.z0 && z <= b.z1;
}

function freeCells(x0, z0, x1, z1) {
  const out = [];
  for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) if (cellAt(x, z) === '.') out.push(cellCenter(x, z));
  return out;
}
export const SPAWNS = {
  T: freeCells(23, 55, 36, 60).filter((_, i) => i % 3 === 0),
  CT: freeCells(23, 5, 33, 12).filter((_, i) => i % 3 === 0),
};

const P = (x, z) => cellCenter(x, z);
// Routen der Terroristen zu den Bombenplätzen
export const T_ROUTES = {
  A: [
    [P(42, 57), P(51, 50), P(51, 38), P(51, 26)], // Langer Weg
    [P(29, 45), P(29, 34), P(31, 27), P(38, 23), P(39, 19)], // Mitte -> Steg
  ],
  B: [
    [P(18, 56), P(8, 50), P(8, 36), P(9, 26), P(9, 20)], // Tunnel
    [P(29, 45), P(29, 38), P(18, 37), P(8, 33), P(9, 26), P(9, 20)], // Mitte -> unterer Tunnel
  ],
};
// Haltepositionen [Position, Blickziel]
export const CT_HOLDS = {
  A: [[P(42, 9), P(51, 21)], [P(38, 16), P(39, 22)], [P(49, 13), P(51, 24)], [P(44, 17), P(39, 23)]],
  B: [[P(8, 11), P(9, 19)], [P(14, 8), P(9, 19)], [P(5, 15), P(9, 20)], [P(16, 12), P(22, 15)]],
  MID: [[P(29, 14), P(29, 25)], [P(25, 15), P(29, 24)]],
};
export const T_HOLDS = {
  A: [[P(42, 8), P(35, 10)], [P(47, 15), P(40, 20)], [P(50, 11), P(51, 25)], [P(38, 12), P(35, 9)]],
  B: [[P(6, 7), P(13, 7)], [P(14, 14), P(19, 15)], [P(9, 13), P(12, 7)], [P(16, 9), P(21, 8)]],
};

// ---------------- Raycast durch das Raster (3D-DDA) ----------------
export function isPenetrable(ch) { return ch === 'c' || ch === 'C' || ch === 'D'; }

export function raycastWorld(ox, oy, oz, dx, dy, dz, maxDist) {
  let cx = Math.floor(ox / CELL), cz = Math.floor(oz / CELL);
  const stepX = dx > 0 ? 1 : -1, stepZ = dz > 0 ? 1 : -1;
  const adx = Math.abs(dx), adz = Math.abs(dz);
  const tDeltaX = adx > 1e-9 ? CELL / adx : Infinity;
  const tDeltaZ = adz > 1e-9 ? CELL / adz : Infinity;
  let tMaxX = adx > 1e-9 ? ((dx > 0 ? (cx + 1) * CELL - ox : ox - cx * CELL) / adx) : Infinity;
  let tMaxZ = adz > 1e-9 ? ((dz > 0 ? (cz + 1) * CELL - oz : oz - cz * CELL) / adz) : Infinity;
  let t = 0, axis = -1;
  for (let guard = 0; guard < 400; guard++) {
    const tExit = Math.min(tMaxX, tMaxZ, maxDist);
    const h = cellH(cx, cz);
    const y0 = oy + dy * t, y1 = oy + dy * tExit;
    if (h > 0) {
      if (y0 < h) {
        const n = axis === 0 ? [-stepX, 0, 0] : axis === 1 ? [0, 0, -stepZ] : [0, 1, 0];
        return hitResult(ox, oy, oz, dx, dy, dz, t, n, cx, cz);
      }
      if (y1 < h && dy < 0) {
        const th = (h - oy) / dy;
        return hitResult(ox, oy, oz, dx, dy, dz, th, [0, 1, 0], cx, cz);
      }
    }
    if (roof[cz * W + cx] === 1 && cx >= 0 && cz >= 0 && cx < W && cz < H) {
      const r = ROOF_H;
      if (dy > 0 && y0 < r && y1 >= r) return hitResult(ox, oy, oz, dx, dy, dz, (r - oy) / dy, [0, -1, 0], cx, cz, false, 'roof');
      if (dy < 0 && y0 > r + 0.4 && y1 <= r + 0.4) return hitResult(ox, oy, oz, dx, dy, dz, (r + 0.4 - oy) / dy, [0, 1, 0], cx, cz, false, 'roof');
    }
    if (dy < 0 && y1 < 0) {
      const tf = -oy / dy;
      if (tf >= t - 1e-6) return hitResult(ox, oy, oz, dx, dy, dz, tf, [0, 1, 0], cx, cz, true);
    }
    if (tExit >= maxDist) return null;
    if (tMaxX < tMaxZ) { t = tMaxX; tMaxX += tDeltaX; cx += stepX; axis = 0; }
    else { t = tMaxZ; tMaxZ += tDeltaZ; cz += stepZ; axis = 1; }
  }
  return null;
}
function hitResult(ox, oy, oz, dx, dy, dz, t, n, cx, cz, floor = false, kind = null) {
  const ch = kind === 'roof' ? 'r' : floor ? '.' : cellAt(cx, cz);
  const outside = cx <= 0 || cz <= 0 || cx >= W - 1 || cz >= H - 1;
  return {
    dist: t, x: ox + dx * t, y: oy + dy * t, z: oz + dz * t, nx: n[0], ny: n[1], nz: n[2],
    cell: ch, pen: !floor && isPenetrable(ch), sky: outside && oy + dy * t > 6,
  };
}

export function lineOfSight(a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
  const d = Math.hypot(dx, dy, dz);
  if (d < 1e-4) return true;
  return !raycastWorld(a.x, a.y, a.z, dx / d, dy / d, dz / d, d);
}

export function pointInSolid(x, y, z) {
  if (y < 0) return true;
  const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
  if (roofAt(cx, cz) && y >= ROOF_H && y <= ROOF_H + 0.4) return true;
  return cellH(cx, cz) > y;
}

// ---------------- Wegfindung (A* auf Raster) ----------------
export function walkable(cx, cz) { return cellH(cx, cz) <= 0.55 && cellAt(cx, cz) !== 'g'; }

export function findPath(sx, sz, gx, gz) {
  let scx = Math.floor(sx / CELL), scz = Math.floor(sz / CELL);
  let gcx = Math.floor(gx / CELL), gcz = Math.floor(gz / CELL);
  if (!walkable(scx, scz)) [scx, scz] = nearestWalkable(scx, scz);
  if (!walkable(gcx, gcz)) [gcx, gcz] = nearestWalkable(gcx, gcz);
  const N = W * H;
  const g = new Float32Array(N).fill(Infinity);
  const came = new Int32Array(N).fill(-1);
  const closed = new Uint8Array(N);
  const heap = [];
  const push = (i, f) => {
    heap.push([f, i]); let k = heap.length - 1;
    while (k > 0) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; }
  };
  const pop = () => {
    const top = heap[0]; const last = heap.pop();
    if (heap.length) {
      heap[0] = last; let k = 0;
      for (;;) {
        const l = 2 * k + 1, r = l + 1; let m = k;
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
        if (m === k) break; [heap[m], heap[k]] = [heap[k], heap[m]]; k = m;
      }
    }
    return top[1];
  };
  const hfun = (x, z) => { const ax = Math.abs(x - gcx), az = Math.abs(z - gcz); return Math.max(ax, az) + 0.414 * Math.min(ax, az); };
  const s = scz * W + scx, goal = gcz * W + gcx;
  g[s] = 0; push(s, hfun(scx, scz));
  const dirs = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]];
  let found = false;
  while (heap.length) {
    const i = pop();
    if (closed[i]) continue;
    closed[i] = 1;
    if (i === goal) { found = true; break; }
    const x = i % W, z = (i / W) | 0;
    for (const [ddx, ddz, c] of dirs) {
      const nx = x + ddx, nz = z + ddz;
      if (!walkable(nx, nz)) continue;
      if (ddx && ddz && (!walkable(x + ddx, z) || !walkable(x, z + ddz))) continue;
      // Wände meiden: Zellen neben Hindernissen etwas teurer
      const ni = nz * W + nx;
      const ng = g[i] + c + wallPenalty(nx, nz);
      if (ng < g[ni]) { g[ni] = ng; came[ni] = i; push(ni, ng + hfun(nx, nz)); }
    }
  }
  if (!found) return null;
  const cells = [];
  for (let i = goal; i !== -1; i = came[i]) cells.push(i);
  cells.reverse();
  const pts = cells.map((i) => cellCenter(i % W, (i / W) | 0));
  if (pts.length) pts[pts.length - 1] = { x: gx, z: gz };
  return smoothPath({ x: sx, z: sz }, pts);
}
function wallPenalty(x, z) {
  let p = 0;
  for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) if (!walkable(x + dx, z + dz)) p += 0.15;
  return p;
}
function nearestWalkable(cx, cz) {
  for (let r = 1; r < 6; r++)
    for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++)
      if (walkable(cx + dx, cz + dz)) return [cx + dx, cz + dz];
  return [cx, cz];
}
export function walkLineClear(a, b, r = PLAYER_R + 0.05) {
  const dx = b.x - a.x, dz = b.z - a.z;
  const d = Math.hypot(dx, dz);
  if (d < 0.01) return true;
  const nx = -dz / d, nz = dx / d;
  const steps = Math.ceil(d / 0.4);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = a.x + dx * t, z = a.z + dz * t;
    for (const o of [-r, 0, r]) {
      if (!walkable(Math.floor((x + nx * o) / CELL), Math.floor((z + nz * o) / CELL))) return false;
    }
  }
  return true;
}
function smoothPath(start, pts) {
  const out = [];
  let cur = start, i = 0;
  while (i < pts.length) {
    let j = pts.length - 1;
    while (j > i && !walkLineClear(cur, pts[j])) j--;
    out.push(pts[j]);
    cur = pts[j];
    i = j + 1;
  }
  return out;
}
