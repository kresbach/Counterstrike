// Verdeckung: Was hinter Häusern liegt, wird nicht gezeichnet.
// Von der Kamera aus läuft je Winkelschritt ein Strahl durch das Kartenraster und merkt sich, ab welcher
// Entfernung welche Steigung verdeckt ist (Wandhöhe je Zelle). Eine Kiste ist verdeckt, wenn über ihre
// gesamte Breite schon davor eine Steigung verdeckt wird, die ihre Oberkante überragt.
// Vorsichtig gerechnet: nur massive, tatsächlich gezeichnete Wände zählen; im Zweifel gilt „sichtbar“.
import { CELL } from './config.js';
import { W, H, cellAt, cellH } from './map.js';

const N = 1024, MAXSTEP = 10, TAU = Math.PI * 2;
const dist = new Float32Array(N * MAXSTEP), slope = new Float32Array(N * MAXSTEP), cnt = new Uint8Array(N);
const SIN = new Float32Array(N), COS = new Float32Array(N);
for (let i = 0; i < N; i++) { SIN[i] = Math.sin((i + 0.5) / N * TAU); COS[i] = Math.cos((i + 0.5) / N * TAU); }
let solid = null;              // Höhe der verdeckenden Wand je Zelle, 0 = keine
let px = 1e9, py = 0, pz = 0, valid = false;
const MARGIN = 0.35;           // so weit darf sich die Kamera bewegen, bevor neu gerechnet wird

// einmal je Karte
export function initOcclusion() {
  solid = new Float32Array(W * H);
  valid = false; px = 1e9;
  for (let z = 1; z < H - 1; z++) for (let x = 1; x < W - 1; x++) {
    if (cellAt(x, z) !== '#') continue;
    let open = false; // nur Wände nahe offener Zellen werden überhaupt gezeichnet (siehe world.js)
    for (let dz = -3; dz <= 3 && !open; dz++) for (let dx = -3; dx <= 3; dx++) {
      const ch = x + dx < 0 || z + dz < 0 || x + dx >= W || z + dz >= H ? '#' : cellAt(x + dx, z + dz);
      if (ch !== '#' && ch !== 'D') { open = true; break; }
    }
    if (open) solid[z * W + x] = cellH(x, z) - 0.05;
  }
}

export function updateOcclusion(p) {
  if (!solid) return false;
  const dx = p.x - px, dy = p.y - py, dz = p.z - pz;
  if (valid && dx * dx + dy * dy + dz * dz < MARGIN * MARGIN * 0.5) return false;
  px = p.x; py = p.y; pz = p.z;
  const cx0 = Math.floor(px / CELL), cz0 = Math.floor(pz / CELL);
  // Kamera außerhalb der Karte oder in einer Wand: nichts verdecken
  valid = cx0 >= 0 && cz0 >= 0 && cx0 < W && cz0 < H && !(solid[cz0 * W + cx0] > py);
  if (!valid) { px = 1e9; return true; }
  for (let i = 0; i < N; i++) {
    const ux = SIN[i], uz = COS[i], b = i * MAXSTEP;
    const ax = Math.abs(ux), az = Math.abs(uz), sx = ux > 0 ? 1 : -1, sz = uz > 0 ? 1 : -1;
    const ddx = ax > 1e-9 ? CELL / ax : 1e9, ddz = az > 1e-9 ? CELL / az : 1e9;
    let cx = cx0, cz = cz0, n = 0, best = -1e9, t = 0;
    let tx = ax > 1e-9 ? (ux > 0 ? (cx + 1) * CELL - px : px - cx * CELL) / ax : 1e9;
    let tz = az > 1e-9 ? (uz > 0 ? (cz + 1) * CELL - pz : pz - cz * CELL) / az : 1e9;
    for (;;) {
      const te = tx < tz ? tx : tz, h = solid[cz * W + cx];
      // sehr kurze Streifschüsse über Ecken nicht werten
      if (h > 0 && te - t > 0.25) {
        const s = h > py ? (h - py) / Math.max(t, 0.05) : (h - py) / te;
        if (s > best + 0.01) {
          best = s;
          if (n < MAXSTEP) { dist[b + n] = te; slope[b + n] = s; n++; } else if (n) { dist[b + n - 1] = te; slope[b + n - 1] = s; }
        }
      }
      t = te;
      if (tx < tz) { tx += ddx; cx += sx; if (cx < 0 || cx >= W) break; } else { tz += ddz; cz += sz; if (cz < 0 || cz >= H) break; }
    }
    cnt[i] = n;
  }
  return true;
}

// Ist die Kiste (Weltkoordinaten) vollständig verdeckt?
export function boxHidden(x0, z0, x1, z1, top) {
  if (!valid) return false;
  x0 -= MARGIN; z0 -= MARGIN; x1 += MARGIN; z1 += MARGIN; top += MARGIN;
  const nx = px < x0 ? x0 - px : px > x1 ? px - x1 : 0, nz = pz < z0 ? z0 - pz : pz > z1 ? pz - z1 : 0;
  const dn = Math.hypot(nx, nz);
  if (dn < 1) return false;
  const df = Math.hypot(Math.max(Math.abs(x0 - px), Math.abs(x1 - px)), Math.max(Math.abs(z0 - pz), Math.abs(z1 - pz)));
  const need = (top > py ? (top - py) / dn : (top - py) / df) + 0.01;
  // Winkelbereich der vier Ecken um die Mitte
  const mid = Math.atan2((x0 + x1) / 2 - px, (z0 + z1) / 2 - pz);
  let lo = 0, hi = 0;
  for (let k = 0; k < 4; k++) {
    let a = Math.atan2((k & 1 ? x1 : x0) - px, (k & 2 ? z1 : z0) - pz) - mid;
    if (a > Math.PI) a -= TAU; else if (a < -Math.PI) a += TAU;
    if (a < lo) lo = a; if (a > hi) hi = a;
  }
  const i0 = Math.floor((mid + lo) / TAU * N) - 1, i1 = Math.ceil((mid + hi) / TAU * N) + 1;
  for (let i = i0; i <= i1; i++) {
    const q = ((i % N) + N) % N, b = q * MAXSTEP;
    let ok = false;
    for (let k = 0; k < cnt[q]; k++) { if (dist[b + k] > dn) break; if (slope[b + k] >= need) { ok = true; break; } }
    if (!ok) return false;
  }
  return true;
}

// ---------- Große zusammengefasste Netze ----------
// Dreiecke nach Kacheln sortieren; gezeichnet wird nur der Abschnitt von der ersten bis zur letzten
// sichtbaren Kachel (kein zusätzlicher Zeichenaufruf).
const TILE = 24;
export function tileMesh(mesh) {
  const g = mesh.geometry, ix = g.index && g.index.array, p = g.attributes.position.array;
  if (!ix || ix.length < 4500) return null;
  const cells = new Map();
  for (let t = 0; t < ix.length; t += 3) {
    const a = ix[t] * 3, b = ix[t + 1] * 3, c = ix[t + 2] * 3;
    const tx = Math.floor((p[a] + p[b] + p[c]) / 3 / TILE), tz = Math.floor((p[a + 2] + p[b + 2] + p[c + 2]) / 3 / TILE), k = tz * 1000 + tx;
    let e = cells.get(k);
    if (!e) cells.set(k, e = { k, tx, tz, tri: [], x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9, z0: 1e9, z1: -1e9 });
    e.tri.push(t);
    for (const q of [a, b, c]) {
      if (p[q] < e.x0) e.x0 = p[q]; if (p[q] > e.x1) e.x1 = p[q];
      if (p[q + 1] < e.y0) e.y0 = p[q + 1]; if (p[q + 1] > e.y1) e.y1 = p[q + 1];
      if (p[q + 2] < e.z0) e.z0 = p[q + 2]; if (p[q + 2] > e.z1) e.z1 = p[q + 2];
    }
  }
  if (cells.size < 3) return null;
  const list = [...cells.values()].sort((a, b) => a.tz - b.tz || (a.tz & 1 ? b.tx - a.tx : a.tx - b.tx)); // Schlangenlinie
  const out = ix.slice(); let o = 0;
  for (const e of list) { e.start = o; for (const t of e.tri) { out[o++] = ix[t]; out[o++] = ix[t + 1]; out[o++] = ix[t + 2]; } e.end = o; delete e.tri; }
  g.index.array.set(out); g.index.needsUpdate = true;
  return { mesh, tiles: list, total: ix.length };
}
