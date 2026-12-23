// Organische Körperformen: Distanzfelder (weich verschmolzene Kapseln und Ellipsoide) werden beim Laden
// einmalig in Dreiecksnetze umgewandelt (Surface Nets) und zwischengespeichert. So entstehen zusammenhängende
// Körper, Kleiderfalten und Gesichter ohne externe Modelle. Alle Maße in Metern in der Ruhepose
// (Arme hängen, Blick nach -Z, Füße auf y = 0).
import * as THREE from 'three';

// ---------------- Distanzfunktionen ----------------
const smin = (a, b, k) => { const h = k - Math.abs(a - b); return h > 0 ? Math.min(a, b) - h * h / (4 * k) : Math.min(a, b); };
const smax = (a, b, k) => -smin(-a, -b, k);
const clamp01 = (t) => (t < 0 ? 0 : t > 1 ? 1 : t);
const ss = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const ell = (x, y, z, a, b, c) => {
  const k0 = Math.sqrt((x / a) ** 2 + (y / b) ** 2 + (z / c) ** 2);
  const k1 = Math.sqrt((x / (a * a)) ** 2 + (y / (b * b)) ** 2 + (z / (c * c)) ** 2);
  return k1 < 1e-6 ? -Math.min(a, b, c) : k0 * (k0 - 1) / k1;
};
// Kapsel von A nach B mit veränderlichem Radius
const cone = (x, y, z, ax, ay, az, ra, bx, by, bz, rb) => {
  const dx = bx - ax, dy = by - ay, dz = bz - az;
  const t = clamp01(((x - ax) * dx + (y - ay) * dy + (z - az) * dz) / (dx * dx + dy * dy + dz * dz));
  return Math.hypot(x - ax - dx * t, y - ay - dy * t, z - az - dz * t) - ra - (rb - ra) * t;
};
const box = (x, y, z, a, b, c, r) => {
  const qx = Math.abs(x) - a + r, qy = Math.abs(y) - b + r, qz = Math.abs(z) - c + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r;
};
// Stofffalten: schmale Grate, breite Täler, unregelmäßig verzogen
const crease = (t) => { const s = 0.5 + 0.5 * Math.sin(t); return s * s * 1.5 - 0.55; };

// ---------------- Netz aus Distanzfeld ----------------
// lo/hi: Quader, h: Zellgröße, uv(cx, cy, cz) -> [Achse x, Achse z, Kacheln um den Umfang, Kachelhöhe]
function meshSDF(f, lo, hi, h, uvAxis, keep = null) {
  const nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1, nz = Math.ceil((hi[2] - lo[2]) / h) + 1;
  const val = new Float32Array(nx * ny * nz).fill(1);
  const I = (i, j, k) => i + nx * (j + ny * k);
  // grobe Blöcke überspringen, die sicher keine Oberfläche enthalten
  const B = 5, rad = B * h * 0.87 * 1.7 + h;
  for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) {
    const c = f(lo[0] + (i + B / 2 - 0.5) * h, lo[1] + (j + B / 2 - 0.5) * h, lo[2] + (k + B / 2 - 0.5) * h);
    const full = Math.abs(c) < rad;
    for (let kk = k; kk < Math.min(nz, k + B); kk++) for (let jj = j; jj < Math.min(ny, j + B); jj++) for (let ii = i; ii < Math.min(nx, i + B); ii++) {
      val[I(ii, jj, kk)] = full ? f(lo[0] + ii * h, lo[1] + jj * h, lo[2] + kk * h) : c;
    }
  }
  const vid = new Int32Array(nx * ny * nz).fill(-1), P = [];
  const e = h * 0.35;
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let n = 0, sx = 0, sy = 0, sz = 0, m = 0;
    for (let c = 0; c < 8; c++) if (val[I(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))] < 0) m |= 1 << c;
    if (m === 0 || m === 255) continue;
    for (let c = 0; c < 8; c++) for (let ax = 1; ax < 8; ax <<= 1) {
      if (c & ax) continue;
      const d = c | ax;
      if (((m >> c) & 1) === ((m >> d) & 1)) continue;
      const a = val[I(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))], b = val[I(i + (d & 1), j + ((d >> 1) & 1), k + (d >> 2))];
      const t = a / (a - b);
      sx += (c & 1) + (ax === 1 ? t : 0); sy += ((c >> 1) & 1) + (ax === 2 ? t : 0); sz += (c >> 2) + (ax === 4 ? t : 0); n++;
    }
    let x = lo[0] + (i + sx / n) * h, y = lo[1] + (j + sy / n) * h, z = lo[2] + (k + sz / n) * h;
    // auf die Oberfläche ziehen
    let gx = 0, gy = 0, gz = 0;
    for (let it = 0; it < 2; it++) {
      gx = f(x + e, y, z) - f(x - e, y, z); gy = f(x, y + e, z) - f(x, y - e, z); gz = f(x, y, z + e) - f(x, y, z - e);
      const l = Math.hypot(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l;
      if (it === 0) { const d = Math.max(-h * 0.6, Math.min(h * 0.6, f(x, y, z))); x -= gx * d; y -= gy * d; z -= gz * d; }
    }
    // Verdeckung aus dem Distanzfeld: Falten und Achseln werden dunkler
    const o1 = f(x + gx * 0.012, y + gy * 0.012, z + gz * 0.012) / 0.012, o2 = f(x + gx * 0.045, y + gy * 0.045, z + gz * 0.045) / 0.045;
    const ao = Math.max(0.35, Math.min(1.06, 0.12 + 0.46 * Math.min(1.05, o1) + 0.46 * Math.min(1.05, o2)));
    vid[I(i, j, k)] = P.length / 7; P.push(x, y, z, gx, gy, gz, ao);
  }
  const tris = [];
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) tris.push(a, c, b, a, d, c); else tris.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = val[I(i, j, k)] < 0;
    if (s !== val[I(i + 1, j, k)] < 0) quad(vid[I(i, j - 1, k - 1)], vid[I(i, j, k - 1)], vid[I(i, j, k)], vid[I(i, j - 1, k)], !s);
    if (s !== val[I(i, j + 1, k)] < 0) quad(vid[I(i - 1, j, k - 1)], vid[I(i - 1, j, k)], vid[I(i, j, k)], vid[I(i, j, k - 1)], !s);
    if (s !== val[I(i, j, k + 1)] < 0) quad(vid[I(i - 1, j - 1, k)], vid[I(i, j - 1, k)], vid[I(i, j, k)], vid[I(i - 1, j, k)], !s);
  }
  // Texturkoordinaten zylindrisch je Körperteil; an der Naht und zwischen Teilen werden Ecken verdoppelt
  const pos = [], nor = [], uv = [], ao = [], idx = [], map = new Map();
  for (let t = 0; t < tris.length; t += 3) {
    let cx = 0, cy = 0, cz = 0;
    for (let q = 0; q < 3; q++) { const o = tris[t + q] * 7; cx += P[o] / 3; cy += P[o + 1] / 3; cz += P[o + 2] / 3; }
    if (keep && !keep(cx, cy, cz)) continue;
    const [ax, az, N, vs] = uvAxis(cx, cy, cz);
    const a = [0, 0, 0];
    for (let q = 0; q < 3; q++) { const o = tris[t + q] * 7; a[q] = 0.5 + Math.atan2(P[o] - ax, az - P[o + 2]) / (2 * Math.PI); }
    const mx = Math.max(a[0], a[1], a[2]);
    for (let q = 0; q < 3; q++) {
      const wrap = mx - a[q] > 0.5, key = tris[t + q] + '|' + ax.toFixed(2) + (wrap ? 'w' : '');
      let id = map.get(key);
      if (id === undefined) {
        const o = tris[t + q] * 7; id = pos.length / 3; map.set(key, id);
        pos.push(P[o], P[o + 1], P[o + 2]); nor.push(P[o + 3], P[o + 4], P[o + 5]); ao.push(P[o + 6]);
        uv.push((a[q] + (wrap ? 1 : 0)) * N, P[o + 1] / vs);
      }
      idx.push(id);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('ao', new THREE.Float32BufferAttribute(ao, 1));
  g.setIndex(idx);
  return g;
}

const cache = new Map();
const once = (k, fn) => { if (!cache.has(k)) cache.set(k, fn()); return cache.get(k); };
// Spiegelung an x = 0 (linker Arm, linke Hand)
export function mirrored(key, g) {
  return once('m:' + key, () => {
    const c = g.clone(), p = c.attributes.position, n = c.attributes.normal, ix = c.index;
    for (let i = 0; i < p.count; i++) { p.setX(i, -p.getX(i)); n.setX(i, -n.getX(i)); }
    for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i); ix.setX(i, ix.getX(i + 1)); ix.setX(i + 1, a); }
    return c;
  });
}

// ---------------- Rumpf ----------------
function torsoBase(x, y, z) {
  const ax = Math.abs(x);
  let d = ell(x, y - 1.35, z - 0.004, 0.166, 0.2, 0.112);
  d = smin(d, ell(x, y - 1.12, z, 0.142, 0.21, 0.1), 0.07);
  d = smin(d, ell(ax - 0.072, y - 1.405, z + 0.058, 0.085, 0.062, 0.052), 0.035);   // Brust
  d = smin(d, ell(ax - 0.08, y - 1.4, z - 0.062, 0.078, 0.105, 0.046), 0.04);        // Schulterblätter
  d = smin(d, cone(ax, y, z, 0.165, 1.47, 0.002, 0.06, 0.045, 1.535, 0.014, 0.05), 0.045); // Trapezmuskel
  return d;
}
const torsoFolds = (x, y, z, s) => {
  const a = Math.atan2(x, -z);
  const waist = ss(1.0, 1.08, y) * (1 - ss(1.14, 1.3, y));
  const pit = Math.exp(-(((Math.abs(x) - 0.15) / 0.06) ** 2) - (((y - 1.36) / 0.1) ** 2));
  return waist * 0.0075 * crease(y * 118 + 1.9 * Math.sin(a * 2 + s) + 1.2 * Math.sin(a * 5 + y * 20 + s * 2))
    + pit * 0.006 * crease((y + Math.abs(x) * 1.1) * 130 + s)
    + 0.0022 * Math.sin(y * 46 + a * 3 + s) * Math.sin(a * 4 - y * 22);
};
// Jacke (hängt über den Gürtel) bzw. Feldhemd (steckt in der Hose)
export const torso = (jacket) => once('torso' + jacket, () => meshSDF((x, y, z) => {
  const a = Math.atan2(x, -z);
  let d = torsoBase(x, y, z) - 0.01 - torsoFolds(x, y, z, jacket ? 1.7 : 0.4);
  if (jacket) d = smin(d, ell(x, y - 0.975, z - 0.008, 0.186 + 0.005 * Math.sin(a * 6 + 1), 0.19, 0.142 + 0.004 * Math.sin(a * 5)), 0.05);
  d = smin(d, cone(x, y, z, 0, 1.53, 0.012, 0.068, 0, 1.6, 0.0, 0.064), 0.025); // Kragen
  d = smax(d, y - 1.588 - z * 0.25, 0.008);
  return smax(d, (jacket ? 0.925 : 1.05) + 0.006 * Math.sin(a * 3) - y, 0.012);
}, [-0.27, 0.88, -0.2], [0.27, 1.66, 0.2], 0.0185, () => [0, 0, 3, 0.33],
  // unter der Weste verdeckt
  jacket ? null : (x, y) => y < 1.2 || y > 1.49 || Math.abs(x) > 0.135));

// Plattenträger: folgt der Körperform, mit Armausschnitten, Halsausschnitt und Platten vorn/hinten
export const vest = () => once('vest', () => meshSDF((x, y, z) => {
  const ax = Math.abs(x);
  let d = torsoBase(x, y, z) - 0.031;
  d = smin(d, box(x, y - 1.35, z + 0.133, 0.128, 0.15, 0.02, 0.018), 0.018);
  d = smin(d, box(x, y - 1.36, z - 0.125, 0.128, 0.155, 0.02, 0.018), 0.018);
  d = smax(d, 1.165 - y, 0.014);
  // Armlöcher und Halsausschnitt
  d = smax(d, 0.112 - Math.hypot(ax - 0.225, y - 1.475, z * 0.55), 0.016);
  d = smax(d, 0.092 - Math.hypot(x, (y - 1.585) * 0.85, (z + 0.02) * 0.8), 0.016);
  return d;
}, [-0.27, 1.12, -0.22], [0.27, 1.62, 0.22], 0.021, () => [0, 0, 4, 0.24]));

// Brustgeschirr: breites Band und Schulterriemen
export const rig = () => once('rig', () => meshSDF((x, y, z) => {
  const ax = Math.abs(x), t = torsoBase(x, y, z);
  const band = smax(t - 0.024, Math.abs(y - 1.255) - 0.07, 0.01);
  const strap = smax(t - 0.017, Math.max(Math.abs(ax - 0.088 + (y - 1.4) * 0.12) - 0.021, 1.28 - y), 0.008);
  return smin(band, strap, 0.01);
}, [-0.25, 1.15, -0.2], [0.25, 1.64, 0.2], 0.0165, () => [0, 0, 4, 0.24]));

// ---------------- Hose ----------------
export const pants = (bloused) => once('pants' + bloused, () => meshSDF((x, y, z) => {
  const s = x < 0 ? -1 : 1, ax = Math.abs(x);
  let d = cone(ax, y, z, 0.092, 0.92, 0.0, 0.09, 0.095, 0.49, -0.004, 0.062);
  d = smin(d, cone(ax, y, z, 0.095, 0.49, -0.004, 0.06, 0.095, 0.1, 0.004, 0.048), 0.03);
  d = smin(d, ell(ax - 0.1, y - 0.74, z + 0.018, 0.074, 0.18, 0.074), 0.04);   // Oberschenkel
  d = smin(d, ell(ax - 0.095, y - 0.355, z - 0.024, 0.052, 0.12, 0.046), 0.03); // Wade
  d = smin(d, ell(ax - 0.068, y - 0.925, z - 0.05, 0.085, 0.09, 0.075), 0.04);  // Gesäß
  const hip = ell(x, y - 1.01, z, 0.158, 0.115, 0.108);
  d = smin(d, hip, 0.05);
  // zweites Bein weich verbinden (Schritt)
  d = smin(d, cone(-ax, y, z, 0.092, 0.92, 0.0, 0.09, 0.095, 0.6, -0.004, 0.066), 0.03 * ss(0.72, 0.86, y) + 0.001);
  const a = Math.atan2(ax - 0.095, -z), knee = Math.exp(-(((y - 0.49) / 0.075) ** 2)), low = 1 - ss(0.14, 0.34, y), up = ss(0.72, 0.86, y) * (1 - ss(0.92, 1.0, y));
  let fold = knee * (0.4 + 0.6 * ss(-0.02, 0.03, z)) * 0.0085 * crease(y * 150 + 1.4 * Math.sin(a * 2 + s));
  fold += low * 0.0095 * crease(y * 128 + 1.6 * Math.sin(a + s * 1.3) + Math.sin(a * 3 + s));
  fold += up * 0.0075 * crease((y + ax * 0.9 * (z < 0 ? 1 : 0.6)) * 115 + s * 0.8);
  fold += 0.003 * Math.sin(y * 34 + a * 2 + s * 2) * Math.sin(a * 3 - y * 17 + s);
  d -= 0.008 + fold;
  // Beintasche mit Klappe
  d = smin(d, box(ax - 0.172, y - 0.7, z - 0.004, 0.015, 0.078, 0.062, 0.012), 0.012);
  d = smin(d, box(ax - 0.177, y - 0.765, z - 0.004, 0.016, 0.017, 0.066, 0.007), 0.004);
  if (bloused) { d = smin(d, ell(ax - 0.095, y - 0.2, z - 0.003, 0.073, 0.05, 0.075), 0.03); d = smax(d, 0.165 - y, 0.012); } else d = smax(d, 0.075 - y + (z < 0 ? -z * 0.35 : 0), 0.01);
  return smax(d, y - 1.085, 0.01);
}, [-0.25, 0.03, -0.18], [0.25, 1.12, 0.19], 0.0185, (x) => [x < 0 ? -0.095 : 0.095, 0, 2, 0.3], (x, y) => y < (bloused ? 1.075 : 0.99)));

// ---------------- Arme (rechts, x > 0) ----------------
const armBase = (x, y, z) => {
  let d = cone(x, y, z, 0.193, 1.462, 0, 0.066, 0.2, 1.17, 0.004, 0.044);
  d = smin(d, cone(x, y, z, 0.2, 1.17, 0.004, 0.044, 0.2, 0.9, 0, 0.031), 0.02);
  d = smin(d, ell(x - 0.2, y - 1.335, z + 0.012, 0.05, 0.09, 0.054), 0.025);
  return smin(d, ell(x - 0.202, y - 1.1, z - 0.002, 0.046, 0.085, 0.048), 0.025);
};
export const sleeve = (rolled) => once('sleeve' + rolled, () => meshSDF((x, y, z) => {
  const a = Math.atan2(x - 0.2, -z), elbow = Math.exp(-(((y - 1.18) / 0.06) ** 2)), low = 1 - ss(0.93, 1.05, y), arm = ss(1.22, 1.32, y) * (1 - ss(1.38, 1.48, y));
  let d = armBase(x, y, z) - 0.008 - 0.0022 * Math.sin(y * 52 + a * 2) * Math.sin(a * 3 + y * 25);
  d -= elbow * 0.008 * crease(y * 175 + 1.5 * Math.sin(a * 2)) + arm * 0.0045 * crease((y + 0.35 * z) * 130 + Math.sin(a * 2));
  if (rolled) {
    d = smin(d, smax(armBase(x, y, z) - 0.017 - 0.002 * Math.sin(y * 260), Math.abs(y - 1.135) - 0.026, 0.008), 0.006);
    return smax(d, 1.11 - y, 0.006);
  }
  d -= low * 0.007 * crease(y * 190 + Math.sin(a * 2 + 1));
  return smax(d, 0.925 - y, 0.008);
}, [0.09, 0.88, -0.11], [0.31, 1.57, 0.11], 0.017, () => [0.2, 0, 1, 0.3]));
// Armbinde um den Oberarm, leicht gerafft
export const armband = () => once('armband', () => meshSDF((x, y, z) => {
  const a = Math.atan2(x - 0.2, -z);
  return smax(armBase(x, y, z) - 0.0195 - 0.0016 * Math.sin(y * 210 + 2 * Math.sin(a * 2)), Math.abs(y - 1.315 - 0.004 * Math.sin(a)) - 0.036, 0.006);
}, [0.09, 1.25, -0.11], [0.31, 1.38, 0.11], 0.0125, () => [0.2, 0, 1, 0.3], (x, y, z) => Math.hypot(x - 0.2, z) > 0.035));
export const forearm = () => once('forearm', () => meshSDF((x, y, z) => smax(smax(armBase(x, y, z), 0.89 - y, 0.004), y - 1.15, 0.004),
  [0.12, 0.86, -0.08], [0.28, 1.18, 0.08], 0.0125, () => [0.2, 0, 1, 0.25]));

// Hand in Handgelenk-Koordinaten (rechts): Finger um eine Stange entlang Z gelegt
export const GRIP_C = new THREE.Vector3(-0.031, -0.068, 0);
export const hand = () => once('hand', () => meshSDF((x, y, z) => {
  let d = box(x, y + 0.045, z, 0.0155, 0.044, 0.038 - 0.006 * ss(-0.03, 0.0, y), 0.013);
  let f = 1;
  for (let i = 0; i < 4; i++) {
    const fz = -0.031 + i * 0.0205, k = i === 3 ? 0.86 : i === 1 ? 1.05 : 1;
    let q = cone(x, y, z, 0.001, -0.08, fz, 0.0118, -0.026 * k, -0.105 * k, fz, 0.0108);
    q = smin(q, cone(x, y, z, -0.026 * k, -0.105 * k, fz, 0.0108, -0.054, -0.094, fz, 0.0098), 0.004);
    q = smin(q, cone(x, y, z, -0.054, -0.094, fz, 0.0098, -0.059, -0.071, fz, 0.009), 0.004);
    f = smin(f, q, 0.0025);
  }
  d = smin(d, f, 0.008);
  let t = cone(x, y, z, -0.004, -0.02, -0.03, 0.0145, -0.028, -0.044, -0.051, 0.0125);
  t = smin(t, cone(x, y, z, -0.028, -0.044, -0.051, 0.0125, -0.054, -0.06, -0.049, 0.0105), 0.005);
  d = smin(d, t, 0.012);
  d = smin(d, box(x - 0.014, y + 0.079, z, 0.007, 0.011, 0.038, 0.006), 0.006); // Knöchelschutz
  // Stulpe über dem Ärmelende
  d = smin(d, cone(x, y, z, 0, 0.0, 0, 0.034, 0, 0.055, 0, 0.041), 0.012);
  d = smin(d, smax(Math.abs(y - 0.012) - 0.008, Math.hypot(x, z) - 0.0395, 0.003), 0.003);
  return smax(d, y - 0.055, 0.005);
}, [-0.09, -0.135, -0.085], [0.06, 0.08, 0.075], 0.0082, () => [0, 0, 1, 0.2]));

// ---------------- Stiefel (Knöchel-Koordinaten, Sohle bei y = -0.085) ----------------
const bootBase = (x, y, z) => {
  let d = cone(x, y, z, 0, 0.12, 0.006, 0.055, 0, -0.01, 0.006, 0.049);
  d = smin(d, cone(x, y, z, 0, -0.04, 0.03, 0.043, 0, -0.045, -0.05, 0.043), 0.03);
  d = smin(d, ell(x + 0.002, y + 0.058, z + 0.118, 0.046, 0.034, 0.062), 0.03);
  return smin(d, cone(x, y, z, 0, 0.0, -0.02, 0.036, 0, -0.045, -0.09, 0.033), 0.03);
};
export const boot = () => once('boot', () => meshSDF((x, y, z) => {
  let d = bootBase(x, y, z) - 0.0025 * crease(y * 190 + z * 60) * ss(-0.05, 0.0, y) * (1 - ss(0.04, 0.09, y));
  d = smin(d, smax(bootBase(x, y, z) - 0.006, Math.abs(y - 0.105) - 0.012, 0.005), 0.004);
  return smax(smax(d, y - 0.12, 0.006), -0.07 - y, 0.003);
}, [-0.08, -0.1, -0.21], [0.08, 0.15, 0.1], 0.0105, () => [0, 0, 1, 0.25]));
export const sole = () => once('sole', () => meshSDF((x, y, z) => smax(bootBase(x, Math.max(y, -0.052), z) - 0.006 + 0.002 * (Math.sin(z * 260) > 0.6 && y < -0.076 ? 1 : 0), Math.max(y + 0.062, -0.086 - y + 0.012 * ss(-0.03, 0.0, z) * (1 - ss(0.0, 0.03, z))), 0.004),
  [-0.08, -0.11, -0.21], [0.08, -0.03, 0.1], 0.0105, () => [0, 0, 1, 0.25]));

// ---------------- Kopf (Kopfgelenk-Koordinaten: Kinn ~0.02, Augen 0.115, Scheitel 0.225) ----------------
export const EYE = new THREE.Vector3(0.0315, 0.115, -0.0712);
function headBase(x, y, z, soft = 0) {
  const ax = Math.abs(x);
  let d = ell(x, y - 0.138, z - 0.014, 0.0755, 0.09, 0.096);
  d = smin(d, ell(x, y - 0.082, z + 0.022, 0.06, 0.078, 0.07), 0.03);
  d = smin(d, cone(ax, y, z, 0.05, 0.068, 0.008, 0.0165, 0.02, 0.026, -0.062, 0.0165), 0.024); // Kiefer
  d = smin(d, ell(x, y - 0.024, z + 0.074, 0.02, 0.015, 0.016), 0.016);                    // Kinn
  d = smin(d, ell(ax - 0.046, y - 0.092, z + 0.06, 0.02, 0.013, 0.018), 0.02);             // Wangenknochen
  d = smin(d, cone(ax, y, z, 0.012, 0.1325, -0.087, 0.0075, 0.047, 0.135, -0.066, 0.008), 0.014); // Brauenwulst
  d = smin(d, ell(x, y - 0.054, z + 0.07, 0.032, 0.026, 0.024), 0.018);
  if (!soft) d = smax(d, -ell(ax - 0.0325, y - 0.115, z + 0.094, 0.0185, 0.0105, 0.0155), 0.012);  // Augenhöhlen
  const nk = soft ? 0.016 : 0.008;
  let n = cone(x, y, z, 0, 0.124, -0.0865, 0.0065, 0, 0.086, -0.1075, 0.0088);
  n = smin(n, ell(ax - 0.0105, y - 0.0815, z + 0.097, 0.0078, 0.0066, 0.0095), 0.006);
  d = smin(d, n, nk);
  if (!soft) {
    d = smin(d, ell(x, y - 0.0575, z + 0.089, 0.0205, 0.0048, 0.0085), 0.007);
    d = smin(d, ell(x, y - 0.047, z + 0.087, 0.018, 0.0056, 0.009), 0.006);
    d = smax(d, -cone(ax, y, z, 0, 0.0523, -0.102, 0.0022, 0.022, 0.0515, -0.09, 0.0016), 0.004);
    let ear = ell(ax - 0.0775 - (z - 0.012) * 0.25, y - 0.106 - (z - 0.012) * 0.2, z - 0.014, 0.0075, 0.031, 0.0185);
    ear = smax(ear, -ell(ax - 0.0875, y - 0.11, z - 0.012, 0.007, 0.019, 0.01), 0.005);
    d = smin(d, ear, 0.006);
  }
  const neck = cone(x, y, z, 0, 0.06, 0.022, 0.05, 0, -0.09, 0.012, 0.057);
  return smin(d, neck, 0.028);
}
const headUV = () => [0, 0, 1, 0.3];
export const face = (cover) => once('face' + cover, () => meshSDF((x, y, z) => headBase(x, y, z), [-0.11, -0.1, -0.135], [0.11, 0.25, 0.135], 0.0068, headUV,
  // unter Tuch oder Sturmhaube bleibt nur die Augenpartie übrig, sonst wird der verdeckte Schädel weggelassen
  cover ? (x, y, z) => z < -0.02 && y > 0.075 && y < 0.155 : (x, y) => y < 0.19));
const eyeSlot = (x, y, z) => box(x, y - 0.1155 + x * x * 1.2, z + 0.1, 0.058, 0.0185, 0.05, 0.017);
export const balaclava = (hat) => once('bala' + hat, () => meshSDF((x, y, z) => {
  const a = Math.atan2(x, -z);
  let d = headBase(x, y, z, 1) - 0.0065 - 0.0022 * crease(y * 210 + Math.sin(a * 3)) * (1 - ss(0.0, 0.05, y)) - 0.0012 * crease(y * 150 + a * 5) * ss(0.02, 0.06, z);
  d = smax(d, -eyeSlot(x, y, z), 0.005);
  return smax(d, -0.085 - y, 0.004);
}, [-0.12, -0.1, -0.14], [0.12, 0.25, 0.14], 0.0082, () => [0, 0, 3, 0.16], hat ? (x, y) => y < 0.175 : null));
// Tuch: mehrere Lagen schräg um den Kopf, dicker Schal um den Hals
export const wrap = () => once('wrap', () => meshSDF((x, y, z) => {
  const a = Math.atan2(x, -z);
  const lay = ss(0.02, 0.07, Math.hypot(x, z - 0.014)) * 0.007 * crease((y + 0.03 * Math.sin(a + 0.6)) * 105 + 0.9 * Math.sin(a * 2)) + 0.0025 * Math.sin(y * 190 + a * 4);
  let d = headBase(x, y, z, 1) - 0.0155 - lay;
  d = smax(d, -eyeSlot(x, y, z), 0.008);
  const r = Math.hypot(x * 0.96, z - 0.004);
  const scarf = Math.hypot(r - 0.071 - 0.006 * Math.sin(a * 2 + 1), (y + 0.028 + 0.012 * Math.cos(a)) * 0.72) - 0.03 - 0.007 * crease(a * 3 + y * 120 + 1.5 * Math.sin(a * 2));
  d = smin(d, scarf, 0.012);
  // Tuchende auf der Brust und im Nacken
  d = smin(d, ell(x - 0.02 - (y + 0.08) * 0.2, y + 0.085, z + 0.098 - (y + 0.08) * 0.25, 0.055, 0.07, 0.02 + 0.004 * Math.sin(x * 160)), 0.02);
  return smin(d, ell(x, y - 0.02, z - 0.085, 0.07, 0.09, 0.026 + 0.005 * Math.sin(x * 130)), 0.025);
}, [-0.135, -0.18, -0.17], [0.135, 0.28, 0.16], 0.0102, () => [0, 0, 3, 0.2]));
export const beard = () => once('beard', () => meshSDF((x, y, z) => {
  const ax = Math.abs(x), n = 0.0022 * Math.sin(x * 310 + y * 120) * Math.sin(y * 260 + z * 210);
  // Wuchsgrenze: Koteletten, Wangen, Kinn; Lippen frei
  const line = Math.max(y - 0.064 - 1.1 * Math.max(0, ax - 0.034), -0.012 - y, z - 0.018 + (y - 0.06) * 0.3);
  const lips = -ell(x, y - 0.052, z + 0.095, 0.0235, 0.0085, 0.03);
  const stache = Math.max(Math.abs(y - 0.0665 + ax * 0.25) - 0.0055, ax - 0.032, z + 0.06);
  const b = headBase(x, y, z) - 0.0065 - 0.007 * ss(-0.02, -0.07, z) * (1 - ss(0.02, 0.05, y)) - n;
  return Math.min(smax(smax(b, line, 0.006), lips, 0.005), smax(headBase(x, y, z) - 0.005 - n, stache, 0.004));
}, [-0.11, -0.03, -0.14], [0.11, 0.15, 0.05], 0.0084, headUV));
const hairLine = (x, y, z) => { const ax = Math.abs(x); return Math.max(0.158 - y - 0.95 * Math.max(0, z + 0.075) - 0.35 * Math.max(0, z + 0.02), 0.035 - y, z < 0.03 ? 0.098 - y - (z + 0.02) * 0.4 : -1, ell(ax - 0.08, y - 0.106, z - 0.012, 0.03, 0.034, 0.022) * -1); };
export const hair = (hat) => once('hair' + hat, () => meshSDF((x, y, z) => {
  const n = 0.0016 * Math.sin(x * 330 + z * 130) * Math.sin(z * 280 + y * 190);
  return smax(headBase(x, y, z, 1) - 0.0065 - 0.004 * ss(0.17, 0.22, y) - n, hairLine(x, y, z), 0.006);
}, [-0.11, 0.0, -0.12], [0.11, 0.26, 0.14], 0.0085, headUV, hat ? (x, y) => y < 0.175 : null));
export const beanie = () => once('beanie', () => meshSDF((x, y, z) => {
  const a = Math.atan2(x, -z), rim = 0.143 - z * 0.42;
  let d = headBase(x, y, z, 1) - 0.009 - 0.011 * ss(0.17, 0.23, y) - 0.0025 * crease(y * 140 + Math.sin(a * 3) * 1.2);
  d = smax(d, rim - y, 0.006);
  return smin(d, smax(headBase(x, y, z, 1) - 0.0145, Math.abs(y - rim - 0.017) - 0.018, 0.007), 0.004); // Umschlag
}, [-0.12, 0.06, -0.135], [0.12, 0.28, 0.15], 0.009, () => [0, 0, 3, 0.16]));
export const cap = () => once('cap', () => meshSDF((x, y, z) => {
  let d = smax(headBase(x, y, z, 1) - 0.0085 - 0.008 * ss(0.16, 0.22, y), 0.148 - z * 0.3 - y, 0.005);
  // Schirm: gewölbtes Blatt
  const by = 0.153 - 3.2 * x * x + (z + 0.09) * 0.22;
  const brim = smax(Math.abs(y - by) - 0.0055, Math.hypot(x / 0.072, (z + 0.085) / 0.082) * 0.072 - 0.072, 0.005);
  if (z > -0.05) return d;
  d = smin(d, brim, 0.004);
  return smin(d, ell(x, y - 0.237, z - 0.012, 0.008, 0.005, 0.008), 0.003);
}, [-0.12, 0.08, -0.185], [0.12, 0.27, 0.145], 0.0084, () => [0, 0, 2, 0.2]));
// Gefechtshelm: hoher Ohrausschnitt, tiefer Nacken, umlaufende Kante
export const helmet = () => once('helmet', () => meshSDF((x, y, z) => {
  const ax = Math.abs(x);
  const o = ell(x, y - 0.142, z - 0.012, 0.1, 0.108, 0.125);
  const edge = 0.148 - 0.05 * ss(0.03, 0.1, z) + 0.004 * ss(-0.07, -0.1, z) + 0.012 * ss(0.04, 0.09, ax) * (1 - ss(0.04, 0.08, z));
  let d = smax(o, edge - y, 0.005);
  d = smin(d, smax(Math.abs(o + 0.002) - 0.008, Math.abs(y - edge - 0.005) - 0.0085, 0.005), 0.003);
  return d;
}, [-0.125, 0.07, -0.14], [0.125, 0.27, 0.16], 0.0105, () => [0, 0, 2, 0.2]));

// Schutzbrille: gewölbter Rahmen mit Scheibe, Band läuft um den Kopf
const gog = (x, y, z) => { const r = ell(x, y - 0.115, z - 0.0, 0.092, 0.125, 0.112); return [r, box(x, y - 0.1155, z + 0.09, 0.0735, 0.0285, 0.07, 0.02)]; };
export const goggleFrame = () => once('gogF', () => meshSDF((x, y, z) => {
  const [r, b] = gog(x, y, z);
  const rim = smax(smax(Math.abs(r) - 0.009, b - 0.004, 0.004), -(b + 0.0085), 0.003);
  const band = Math.max(Math.abs(ell(x, y - 0.125, z - 0.01, 0.094, 0.12, 0.115)) - 0.0022, Math.abs(y - 0.12) - 0.011, -0.045 - z);
  return Math.min(rim, band);
}, [-0.115, 0.07, -0.135], [0.115, 0.16, 0.14], 0.0068, headUV));
export const goggleLens = () => once('gogL', () => meshSDF((x, y, z) => { const [r, b] = gog(x, y, z); return smax(r + 0.002, b + 0.003, 0.004); },
  [-0.1, 0.07, -0.13], [0.1, 0.16, 0.0], 0.0068, headUV));

// Sportbrille: zwei gewölbte Gläser mit Steg
export const glasses = () => once('glas', () => meshSDF((x, y, z) => {
  const ax = Math.abs(x), r = ell(x, y - 0.114, z, 0.088, 0.125, 0.105);
  const g = smin(box(ax - 0.033, y - 0.1135 + (ax - 0.033) * 0.12, z + 0.08, 0.0275, 0.0165, 0.06, 0.013), box(x, y - 0.121, z + 0.08, 0.02, 0.0045, 0.06, 0.004), 0.006);
  return Math.max(smax(r, g, 0.003), z + 0.045);
}, [-0.09, 0.08, -0.125], [0.09, 0.15, -0.03], 0.0062, headUV));

// ---------------- Gewichte: weiche Übergänge an den Gelenken ----------------
// b: { pelvis, spine, chest, head, thigh: {±1}, shin, upper, lower }
export const weights = {
  torso: (b) => (x, y) => {
    const s = ss(1.02, 1.14, y), c = ss(1.17, 1.33, y);
    return [[b.pelvis, 1 - s], [b.spine, s * (1 - c)], [b.chest, s * c]];
  },
  pants: (b) => (x, y) => {
    const r = ss(-0.03, 0.03, x), t = 1 - ss(0.85, 0.99, y), k = 1 - ss(0.44, 0.54, y);
    if (y < 0.7) return x > 0 ? [[b.thigh[1], 1 - k], [b.shin[1], k]] : [[b.thigh[-1], 1 - k], [b.shin[-1], k]];
    return [[b.pelvis, 1 - t], [b.thigh[1], t * r], [b.thigh[-1], t * (1 - r)]];
  },
  arm: (b, side) => (x, y) => {
    const c = 0.45 * ss(1.45, 1.53, y), l = 1 - ss(1.12, 1.22, y);
    return [[b.chest, c], [b.upper[side], (1 - c) * (1 - l)], [b.lower[side], (1 - c) * l]];
  },
  head: (b) => (x, y) => { const h = ss(-0.07, 0.03, y - 1.6); return [[b.chest, 1 - h], [b.head, h]]; },
};
