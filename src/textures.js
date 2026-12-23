// Prozedurale PBR-Texturen (Farbe + Normal-Map), komplett zur Laufzeit erzeugt.
import * as THREE from 'three';

// ---------------- Rauschen ----------------
function hash2(x, y, s) {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1442695041)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function vnoise(x, y, p, s) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const x0 = ((xi % p) + p) % p, y0 = ((yi % p) + p) % p, x1 = (x0 + 1) % p, y1 = (y0 + 1) % p;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(x0, y0, s), b = hash2(x1, y0, s), c = hash2(x0, y1, s), d = hash2(x1, y1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function fbm(u, v, freq, oct, s, gain = 0.5) {
  let sum = 0, amp = 1, norm = 0, f = freq;
  for (let i = 0; i < oct; i++) { sum += amp * vnoise(u * f, v * f, f, s + i * 31); norm += amp; amp *= gain; f *= 2; }
  return sum / norm;
}
// Kachelbares Voronoi: liefert F1, F2 und Zellen-ID
function voronoi(u, v, n, s, out) {
  const x = u * n, y = v * n;
  const xi = Math.floor(x), yi = Math.floor(y);
  let f1 = 9, f2 = 9, id = 0;
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const cx = xi + dx, cy = yi + dy;
    const wx = ((cx % n) + n) % n, wy = ((cy % n) + n) % n;
    const px = cx + 0.15 + 0.7 * hash2(wx, wy, s), py = cy + 0.15 + 0.7 * hash2(wx, wy, s + 7);
    const d = Math.hypot(px - x, py - y);
    if (d < f1) { f2 = f1; f1 = d; id = wy * n + wx; } else if (d < f2) f2 = d;
  }
  out.f1 = f1; out.f2 = f2; out.id = id;
  return out;
}
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);

// ---------------- Bildpuffer ----------------
class Img {
  constructor(w, h = w) { this.w = w; this.h = h; this.col = new Float32Array(w * h * 3); this.hgt = new Float32Array(w * h); }
  each(fn) {
    const { w, h } = this;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) fn(x, y, x / w, y / h, y * w + x);
  }
  set(i, r, g, b, hgt) { this.col[i * 3] = r; this.col[i * 3 + 1] = g; this.col[i * 3 + 2] = b; if (hgt !== undefined) this.hgt[i] = hgt; }
  // Linie in Höhe & Farbe "einritzen" (für Risse/Kratzer)
  scratch(x0, y0, steps, depth, dark, s) {
    let x = x0, y = y0, a = hash2(x0 | 0, y0 | 0, s) * Math.PI * 2;
    for (let k = 0; k < steps; k++) {
      a += (hash2(k, s, 3) - 0.5) * 0.9;
      x += Math.cos(a); y += Math.sin(a);
      const ix = ((Math.round(x) % this.w) + this.w) % this.w, iy = ((Math.round(y) % this.h) + this.h) % this.h;
      const i = iy * this.w + ix;
      this.hgt[i] -= depth;
      for (let c = 0; c < 3; c++) this.col[i * 3 + c] *= dark;
    }
  }
  colorCanvas() {
    const c = makeCanvas(this.w, this.h);
    const g = c.getContext('2d');
    const img = g.createImageData(this.w, this.h);
    const d = img.data;
    for (let i = 0, n = this.w * this.h; i < n; i++) {
      d[i * 4] = clamp01(this.col[i * 3]) * 255;
      d[i * 4 + 1] = clamp01(this.col[i * 3 + 1]) * 255;
      d[i * 4 + 2] = clamp01(this.col[i * 3 + 2]) * 255;
      d[i * 4 + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    return c;
  }
  normalCanvas(strength) {
    const { w, h } = this, H = this.hgt;
    const c = makeCanvas(w, h);
    const g = c.getContext('2d');
    const img = g.createImageData(w, h);
    const d = img.data;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const xl = (x - 1 + w) % w, xr = (x + 1) % w, yu = (y - 1 + h) % h, yd = (y + 1) % h;
      const dx = (H[y * w + xr] - H[y * w + xl]) * strength;
      const dy = (H[yd * w + x] - H[yu * w + x]) * strength;
      let nx = -dx, ny = dy, nz = 1;
      const l = Math.hypot(nx, ny, nz);
      const i = (y * w + x) * 4;
      d[i] = (nx / l * 0.5 + 0.5) * 255; d[i + 1] = (ny / l * 0.5 + 0.5) * 255; d[i + 2] = (nz / l * 0.5 + 0.5) * 255; d[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    return c;
  }
  textures(strength, paint) {
    const cc = this.colorCanvas();
    if (paint) paint(cc.getContext('2d'), this.w, this.h);
    // im Hintergrund-Thread: nur die drei Bilder zurückgeben (werden zum Hauptthread geschickt)
    if (IN_WORKER) return { canvases: [cc, this.normalCanvas(strength), this.heightCanvas()] };
    const map = new THREE.CanvasTexture(cc);
    map.colorSpace = THREE.SRGBColorSpace;
    const normalMap = new THREE.CanvasTexture(this.normalCanvas(strength));
    const heightMap = new THREE.CanvasTexture(this.heightCanvas());
    for (const t of [map, normalMap, heightMap]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = ANISO; t.generateMipmaps = true; }
    return { map, normalMap, heightMap };
  }
  // Höhenkarte (normiert 0..1) für Parallax-Occlusion-Mapping
  heightCanvas() {
    const { w, h } = this, H = this.hgt;
    let mn = Infinity, mx = -Infinity;
    for (let i = 0; i < w * h; i++) { if (H[i] < mn) mn = H[i]; if (H[i] > mx) mx = H[i]; }
    const k = mx > mn ? 255 / (mx - mn) : 0;
    const c = makeCanvas(w, h);
    const g = c.getContext('2d');
    const img = g.createImageData(w, h);
    for (let i = 0; i < w * h; i++) { const v = (H[i] - mn) * k; img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255; }
    g.putImageData(img, 0, 0);
    return c;
  }
}
let ANISO = 8;
const IN_WORKER = typeof document === 'undefined';
const makeCanvas = (w, h) => { if (IN_WORKER) return new OffscreenCanvas(w, h); const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export function setAnisotropy(a) { ANISO = a; }

const cache = new Map();
// Texturen, die Hintergrund-Threads schon fertig berechnet haben (Schlüssel -> drei ImageBitmaps)
const prebuilt = new Map();
export let lastKey = null;
function cached(key, fn) {
  if (!cache.has(key)) {
    const pb = prebuilt.get(key);
    if (pb) { prebuilt.delete(key); cache.set(key, fromBitmaps(pb)); } else cache.set(key, fn());
    lastKey = key; // nach dem Erzeugen setzen: innere Aufrufe dürfen den Schlüssel nicht überschreiben
  }
  return cache.get(key);
}
export function addPrebuilt(key, bitmaps) { if (!cache.has(key)) prebuilt.set(key, bitmaps); }
export function hasTexture(key) { return cache.has(key) || prebuilt.has(key); }
function fromBitmaps(b) {
  const mk = (bm, srgb) => {
    const t = new THREE.Texture(bm);
    t.flipY = false; // Bild wurde im Thread schon gespiegelt (wie CanvasTexture mit flipY)
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = ANISO; t.generateMipmaps = true; t.needsUpdate = true;
    return t;
  };
  return { map: mk(b[0], true), normalMap: mk(b[1], false), heightMap: mk(b[2], false) };
}

// Mitschrift, welche Texturen ein Spiel braucht (Name + Argumente), damit sie beim nächsten Mal
// schon im Menü von Hintergrund-Threads vorbereitet werden können
export const usedJobs = new Set();
export const GEN = {};
function rec(name, f) {
  const g = (...args) => { if (!IN_WORKER) usedJobs.add(JSON.stringify([name, args])); return f(...args); };
  GEN[name] = g;
  return g;
}

// ================= Bautexturen =================
export const plaster = rec('plaster', (variant = 0) => cached('plaster' + variant, () => {
  const S = 1024, im = new Img(S);
  // 0–3: Wüstenputz, 4–7: mediterran (gekalkt, Pastell, Terrakotta)
  const tints = [[0.86, 0.73, 0.55], [0.84, 0.76, 0.62], [0.80, 0.66, 0.50], [0.88, 0.80, 0.68],
    [0.92, 0.90, 0.85], [0.91, 0.84, 0.70], [0.86, 0.66, 0.52], [0.93, 0.83, 0.71],
    // 8–11: toskanisch (Ocker, gebranntes Orange, Creme, Siena)
    [0.90, 0.74, 0.46], [0.86, 0.58, 0.38], [0.92, 0.84, 0.64], [0.83, 0.60, 0.48],
    // 12–15: Industrie (Grau, Taubenblau, Beige, Weiß gestrichen)
    [0.62, 0.63, 0.62], [0.55, 0.60, 0.64], [0.70, 0.66, 0.58], [0.80, 0.80, 0.77],
    // 16–19: Bergdorf (gekalkt, Rauputz grau, Ochsenblut, Holzbraun)
    [0.90, 0.90, 0.88], [0.72, 0.72, 0.70], [0.60, 0.30, 0.25], [0.52, 0.40, 0.30],
    // 20–23: Bahnhof (Klinker rot, Sandstein, Industriegrün, Klinker dunkel)
    [0.66, 0.34, 0.26], [0.82, 0.74, 0.60], [0.48, 0.56, 0.48], [0.52, 0.30, 0.24]];
  const base = tints[variant % tints.length];
  const sd = 10 + variant * 100;
  im.each((x, y, u, v, i) => {
    const n1 = fbm(u, v, 4, 5, sd), n2 = fbm(u, v, 48, 3, sd + 1), dirt = fbm(u, v, 6, 4, sd + 2);
    const chip = fbm(u, v, 3, 5, sd + 3, 0.55);
    let k = (0.84 + 0.26 * n1) * (0.94 + 0.12 * n2);
    if (dirt > 0.6) k *= 1 - (dirt - 0.6) * 0.9;
    let r = base[0] * k, g = base[1] * k, b = base[2] * k;
    let h = 0.62 + 0.1 * n2 + 0.08 * n1;
    const T = variant >= 12 ? 0.8 : 0.70; // weniger, kleinere Abplatzungen (Industrie: kaum)
    if (chip > T - 0.015) {
      // abgeplatzter Putz: Mauerwerk darunter
      const bu = u * 8, row = Math.floor(v * 20), bv = v * 20;
      const off = row % 2 ? 0.5 : 0;
      const bx = bu + off, fx = bx - Math.floor(bx), fy = bv - row;
      const mortar = fx < 0.05 || fx > 0.95 || fy < 0.09 || fy > 0.91;
      const bid = hash2(Math.floor(bx) % 8, row % 20, sd + 4);
      const t = smooth(T - 0.015, T + 0.01, chip);
      let br, bg, bb, bh;
      if (mortar) { br = 0.70; bg = 0.65; bb = 0.56; bh = 0.2; }
      else { const q = 0.85 + 0.25 * bid + 0.1 * n2; br = 0.70 * q; bg = 0.50 * q; bb = 0.36 * q; bh = 0.33 + 0.05 * n2; }
      const rim = chip < T + 0.004 ? 0.75 : 1;
      r = mix(r, br * rim, t); g = mix(g, bg * rim, t); b = mix(b, bb * rim, t); h = mix(h, bh, t);
    }
    im.set(i, r, g, b, h);
  });
  for (let k = 0; k < 9; k++) im.scratch(hash2(k, 1, sd) * S, hash2(k, 2, sd) * S, 60 + hash2(k, 3, sd) * 200, 0.12, 0.72, sd + k);
  return im.textures(2.2);
}));

// Schnee: weich gewellt, bläuliche Mulden, Glitzer, ein paar Fußspuren
export const snow = rec('snow', () => cached('snow', () => {
  const S = 1024, im = new Img(S), vo = {};
  im.each((x, y, u, v, i) => {
    const n = fbm(u, v, 4, 5, 900), n2 = fbm(u, v, 40, 3, 901), n3 = fbm(u, v, 10, 3, 902);
    let h = 0.5 + 0.22 * n + 0.06 * n2;
    let k = 0.9 + 0.08 * n + 0.04 * n2;
    let r = 0.93 * k, g = 0.95 * k, b = 1.0 * k;
    // Mulden bläulich, festgetretene Stellen grauer
    const dip = smooth(0.55, 0.35, n);
    r *= 1 - dip * 0.08; g *= 1 - dip * 0.05;
    if (n3 > 0.62) { const t = (n3 - 0.62) * 2; r *= 1 - t * 0.12; g *= 1 - t * 0.11; b *= 1 - t * 0.08; h -= t * 0.08; }
    voronoi(u, v, 14, 903, vo);
    if (vo.f1 < 0.05 && hash2(vo.id, 1, 904) > 0.8) { h -= 0.12 * (1 - vo.f1 / 0.05); r *= 0.93; g *= 0.94; b *= 0.97; }
    if (hash2(x, y, 905) > 0.996) { r = g = b = 1.05; }
    im.set(i, r, g, b, h);
  });
  return im.textures(2.4);
}));

// Klinkermauer: Läuferverband, helle Fugen, Ruß und Ausblühungen
export const brick = rec('brick', (variant = 0) => cached('brick' + variant, () => {
  const S = 1024, im = new Img(S);
  const tones = [[0.62, 0.30, 0.22], [0.48, 0.27, 0.22], [0.70, 0.50, 0.36]][variant % 3];
  const sd = 950 + variant * 13;
  im.each((x, y, u, v, i) => {
    const rows = 32, cols = 8;
    const row = Math.floor(v * rows), off = row % 2 ? 0.5 : 0;
    const bx = u * cols + off, fx = bx - Math.floor(bx), fy = v * rows - row;
    const mortar = fx < 0.035 || fx > 0.965 || fy < 0.08 || fy > 0.92;
    const id = hash2(Math.floor(bx) % cols, row, sd);
    const n = fbm(u, v, 64, 3, sd + 1), soot = fbm(u, v, 3, 4, sd + 2), eff = fbm(u, v, 8, 4, sd + 3);
    let r, g, b, h;
    if (mortar) { const q = 0.68 + 0.08 * n; r = q; g = q * 0.96; b = q * 0.9; h = 0.25; }
    else {
      const q = 0.8 + 0.35 * id + 0.12 * n;
      r = tones[0] * q; g = tones[1] * q; b = tones[2] * q; h = 0.55 + 0.08 * n;
      if (id > 0.92) { r *= 0.6; g *= 0.6; b *= 0.62; } // dunkel gebrannte Steine
    }
    if (soot > 0.6) { const t = (soot - 0.6) * 1.6; r *= 1 - t * 0.5; g *= 1 - t * 0.5; b *= 1 - t * 0.45; }
    if (eff > 0.68) { const t = (eff - 0.68) * 1.8; r = mix(r, 0.85, t * 0.5); g = mix(g, 0.84, t * 0.5); b = mix(b, 0.8, t * 0.5); }
    im.set(i, r, g, b, h);
  });
  return im.textures(2.8);
}));

// Gleisschotter: graue Steine mit rostigen Flecken
export const ballast = rec('ballast', () => cached('ballast', () => {
  const S = 1024, im = new Img(S), vo = {};
  im.each((x, y, u, v, i) => {
    voronoi(u, v, 60, 960, vo);
    const e = vo.f2 - vo.f1, id = hash2(vo.id, 1, 961), rust = fbm(u, v, 5, 4, 962);
    const q = 0.38 + 0.3 * id;
    let r = q, g = q * 0.98, b = q * 0.95;
    if (rust > 0.58) { const t = (rust - 0.58) * 1.5; r = mix(r, 0.42, t); g = mix(g, 0.28, t); b = mix(b, 0.18, t); }
    const h = e < 0.06 ? 0.15 : 0.45 + 0.4 * Math.sqrt(Math.min(1, e * 6));
    if (e < 0.04) { r *= 0.45; g *= 0.45; b *= 0.45; }
    im.set(i, r, g, b, h);
  });
  return im.textures(3.2);
}));

// Tempelquader mit Moos in den Fugen und auf Vorsprüngen
export const templeStone = rec('templeStone', (variant = 0) => cached('temple' + variant, () => {
  const S = 1024, im = new Img(S);
  const tints = [[0.62, 0.60, 0.52], [0.58, 0.57, 0.50], [0.66, 0.62, 0.52], [0.55, 0.56, 0.50]];
  const base = tints[variant % 4];
  const sd = 300 + variant * 17;
  im.each((x, y, u, v, i) => {
    const rows = 6, row = Math.floor(v * rows);
    const cols = 3 + (row % 2), off = (row % 3) * 0.17;
    const bx = (u + off) * cols, col = Math.floor(bx);
    const fx = bx - col, fy = v * rows - row;
    const id = hash2(col % cols, row, sd);
    const e = Math.min(fx * 1.6, (1 - fx) * 1.6, fy, 1 - fy);
    const n = fbm(u, v, 10, 5, sd + 1), n2 = fbm(u, v, 64, 3, sd + 2), m = fbm(u, v, 5, 4, sd + 3);
    const q = 0.82 + 0.22 * id + 0.18 * (n - 0.5) * 2 * 0.5;
    let r = base[0] * q, g = base[1] * q, b = base[2] * q;
    // Kantenabrundung + Verwitterung
    let h = 0.35 + 0.45 * smooth(0, 0.06, e) + 0.12 * n + 0.05 * n2;
    if (e < 0.02) { r *= 0.45; g *= 0.47; b *= 0.42; h = 0.05; }
    // Moos: in den Fugen und unten an jedem Block
    const moss = smooth(0.5, 0.85, m + (1 - smooth(0, 0.1, e)) * 0.3 + (fy > 0.8 ? 0.1 : 0)) * 0.6;
    r = mix(r, 0.34 + 0.06 * n2, moss); g = mix(g, 0.38 + 0.08 * n2, moss); b = mix(b, 0.24, moss);
    h = mix(h, h + 0.08 * n2, moss);
    // Ritzzeichnungen auf einzelnen Blöcken
    if (id > 0.86 && e > 0.08) { const gl = Math.abs(Math.sin((fx * 9 + fy * 3) * 3.1)) < 0.08 || Math.abs(Math.sin(fy * 14)) < 0.06; if (gl) { r *= 0.7; g *= 0.7; b *= 0.68; h -= 0.08; } }
    im.set(i, r, g, b, h);
  });
  return im.textures(2.6);
}));

// Wellblech (Container, Hallen)
export const corrugated = rec('corrugated', (hex) => cached('corr' + hex, () => {
  const S = 512, im = new Img(S);
  const c = new THREE.Color().setHex(hex, THREE.LinearSRGBColorSpace);
  im.each((x, y, u, v, i) => {
    const w = Math.sin(u * Math.PI * 2 * 24);
    const h = 0.5 + 0.35 * w;
    const n = fbm(u, v, 8, 4, 401), rust = fbm(u, v, 14, 4, 402), streak = fbm(u * 0.3, v * 6, 4, 3, 403);
    const k = 0.85 + 0.15 * w * 0.5 + 0.1 * (n - 0.5);
    let r = c.r * k, g = c.g * k, b = c.b * k;
    const rt = smooth(0.7, 0.9, rust + v * 0.12) * 0.7;
    r = mix(r, 0.4, rt); g = mix(g, 0.24, rt); b = mix(b, 0.14, rt);
    const s2 = smooth(0.6, 0.8, streak) * 0.25; r *= 1 - s2; g *= 1 - s2; b *= 1 - s2;
    im.set(i, r, g, b, h);
  });
  return im.textures(2.2);
}));

// Wellen-Normalen für Wasserflächen
export const waterNormal = () => cached('waterN', () => {
  const S = 512, im = new Img(S);
  im.each((x, y, u, v, i) => { im.set(i, 0.5, 0.5, 0.5, 0.5 + 0.35 * fbm(u, v, 8, 4, 700) + 0.15 * fbm(u, v, 24, 2, 701)); });
  const t = im.textures(1.2);
  t.normalMap.wrapS = t.normalMap.wrapT = THREE.RepeatWrapping;
  return t.normalMap;
});

// Asphalt mit Rissen und Flicken
export const asphalt = rec('asphalt', () => cached('asphalt', () => {
  const S = 1024, im = new Img(S);
  const vo = {};
  im.each((x, y, u, v, i) => {
    const n = fbm(u, v, 96, 3, 500), n2 = fbm(u, v, 6, 4, 501), grit = hash2(x, y, 502);
    let k = 0.34 + 0.07 * n + 0.06 * n2 + (grit > 0.985 ? 0.12 : 0);
    let h = 0.5 + 0.2 * n + (grit > 0.985 ? 0.15 : 0);
    voronoi(u, v, 5, 503, vo);
    const crack = vo.f2 - vo.f1 < 0.018 && fbm(u, v, 9, 3, 504) > 0.55;
    if (crack) { k *= 0.72; h = 0.3; }
    if (n2 > 0.66) k *= 0.78; // Flicken
    im.set(i, k * 1.02, k, k * 0.97, h);
  });
  return im.textures(1.6);
}));

// Dschungelboden: Erde, Laub, Moos
export const jungleGround = rec('jungleGround', () => cached('jungle', () => {
  const S = 1024, im = new Img(S);
  im.each((x, y, u, v, i) => {
    const n = fbm(u, v, 6, 5, 600), b = fbm(u, v, 48, 3, 601), leaf = fbm(u, v, 90, 2, 602);
    const moss = smooth(0.4, 0.75, n) * 0.7;
    let r = mix(0.54, 0.42, moss), g = mix(0.46, 0.48, moss), bb = mix(0.33, 0.27, moss);
    const q = 0.88 + 0.2 * b;
    const lf = smooth(0.7, 0.78, leaf) * 0.6;
    r = mix(r, 0.5, lf); g = mix(g, 0.38, lf); bb = mix(bb, 0.2, lf); // Laub
    im.set(i, r * q, g * q, bb * q, 0.4 + 0.3 * b + lf * 0.2);
  });
  return im.textures(2);
}));

export const stone = rec('stone', () => cached('stone', () => {
  const S = 512, im = new Img(S);
  im.each((x, y, u, v, i) => {
    const row = Math.floor(v * 2), off = row % 2 ? 0.125 : 0;
    const bx = (u + off) * 4, col = Math.floor(bx) % 4;
    const fx = bx - Math.floor(bx), fy = v * 2 - row;
    const e = Math.min(fx, 1 - fx, (fy) * 0.5, (1 - fy) * 0.5);
    const id = hash2(col, row, 41);
    const n = fbm(u, v, 16, 4, 42), n2 = fbm(u, v, 64, 2, 43);
    const q = 0.82 + 0.2 * id + 0.12 * n;
    let r = 0.78 * q, g = 0.69 * q, b = 0.56 * q;
    let h = 0.5 + 0.35 * smooth(0, 0.035, e) + 0.08 * n + 0.04 * n2;
    if (e < 0.012) { r *= 0.55; g *= 0.52; b *= 0.5; h = 0.1; }
    im.set(i, r, g, b, h);
  });
  return im.textures(3);
}));

export const sand = rec('sand', () => cached('sand', () => {
  const S = 1024, im = new Img(S), vo = {};
  im.each((x, y, u, v, i) => {
    const n = fbm(u, v, 4, 5, 60), n2 = fbm(u, v, 64, 3, 61), n3 = fbm(u, v, 12, 3, 62);
    const rip = Math.sin((v * 22 + u * 4 + n * 3) * Math.PI * 2) * 0.5 + 0.5;
    let k = 0.86 + 0.2 * n + 0.1 * n2;
    let r = 0.86 * k, g = 0.72 * k, b = 0.52 * k;
    if (n3 > 0.6) { const t = (n3 - 0.6) * 1.5; r *= 1 - t * 0.35; g *= 1 - t * 0.38; b *= 1 - t * 0.4; }
    let h = 0.4 + 0.06 * rip * (1 - n3) + 0.08 * n2;
    voronoi(u, v, 40, 63, vo);
    const pr = 0.12 + 0.12 * hash2(vo.id, 1, 64);
    if (vo.f1 < pr && hash2(vo.id, 2, 64) > 0.55) {
      const t = 1 - vo.f1 / pr, q = 0.55 + 0.35 * hash2(vo.id, 3, 64);
      r = mix(r, q * 0.95, 0.85); g = mix(g, q * 0.9, 0.85); b = mix(b, q * 0.82, 0.85);
      h += 0.35 * Math.sqrt(t);
    }
    im.set(i, r, g, b, h);
  });
  return im.textures(3.5);
}));

export const cobbles = rec('cobbles', () => cached('cobbles', () => {
  const S = 1024, im = new Img(S), vo = {};
  im.each((x, y, u, v, i) => {
    voronoi(u, v, 12, 70, vo);
    const edge = vo.f2 - vo.f1;
    const id = hash2(vo.id, 5, 71);
    const n = fbm(u, v, 24, 4, 72), n2 = fbm(u, v, 96, 2, 73);
    let r, g, b, h;
    if (edge < 0.07) {
      const s = fbm(u, v, 40, 2, 74);
      r = 0.62 + 0.1 * s; g = 0.52 + 0.1 * s; b = 0.38 + 0.08 * s; h = 0.15 + 0.1 * smooth(0.0, 0.07, edge);
    } else {
      const q = 0.78 + 0.28 * id + 0.12 * n;
      const warm = hash2(vo.id, 6, 71);
      r = (0.70 + warm * 0.1) * q; g = (0.64 + warm * 0.05) * q; b = (0.56 - warm * 0.06) * q;
      h = 0.35 + 0.5 * smooth(0.07, 0.3, edge) + 0.08 * n + 0.04 * n2;
      const wear = smooth(0.25, 0.5, edge);
      r *= 0.94 + 0.1 * wear; g *= 0.94 + 0.1 * wear; b *= 0.94 + 0.1 * wear;
    }
    im.set(i, r, g, b, h);
  });
  return im.textures(4);
}));

export const flagstones = rec('flagstones', () => cached('flag', () => {
  const S = 512, im = new Img(S);
  im.each((x, y, u, v, i) => {
    const bx = u * 3, by = v * 3, cx = Math.floor(bx), cy = Math.floor(by);
    const fx = bx - cx, fy = by - cy;
    const e = Math.min(fx, 1 - fx, fy, 1 - fy);
    const id = hash2(cx, cy, 80), n = fbm(u, v, 12, 4, 81), n2 = fbm(u, v, 64, 2, 82);
    const q = 0.8 + 0.22 * id + 0.12 * n;
    let r = 0.80 * q, g = 0.74 * q, b = 0.64 * q;
    let h = 0.5 + 0.3 * smooth(0, 0.04, e) + 0.06 * n + 0.04 * n2;
    if (e < 0.012) { r *= 0.5; g *= 0.48; b *= 0.45; h = 0.1; }
    im.set(i, r, g, b, h);
  });
  for (let k = 0; k < 6; k++) im.scratch(hash2(k, 9, 83) * S, hash2(k, 8, 83) * S, 80, 0.15, 0.75, 84 + k);
  return im.textures(3);
}));

export const concrete = rec('concrete', () => cached('concrete', () => {
  const S = 512, im = new Img(S), vo = {};
  im.each((x, y, u, v, i) => {
    const n = fbm(u, v, 6, 5, 90), n2 = fbm(u, v, 64, 2, 91), st = fbm(u * 0.5 + 0.1, v, 4, 4, 92);
    let k = 0.78 + 0.18 * n + 0.08 * n2;
    if (st > 0.6) k *= 1 - (st - 0.6) * 0.8;
    let h = 0.5 + 0.08 * n2;
    voronoi(u, v, 60, 93, vo);
    if (vo.f1 < 0.08 && hash2(vo.id, 1, 94) > 0.6) { h -= 0.25; k *= 0.8; }
    im.set(i, 0.62 * k, 0.60 * k, 0.56 * k, h);
  });
  return im.textures(2);
}));

export const crateWood = rec('crateWood', (variant = 0) => cached('crate' + variant, () => {
  const S = 512, im = new Img(S);
  const tone = [[0.66, 0.48, 0.29], [0.58, 0.47, 0.33], [0.70, 0.56, 0.36]][variant % 3];
  im.each((x, y, u, v, i) => {
    const border = 0.1;
    const inB = u < border || u > 1 - border || v < border || v > 1 - border;
    // Diagonalstrebe
    const diag = Math.abs((u - v)) < 0.07 && !inB;
    let plank, gu, gv, sd;
    if (inB) { plank = u < border || u > 1 - border ? Math.floor(u * 10) + 20 : Math.floor(v * 10) + 40; gu = u < border || u > 1 - border ? u : v; gv = u < border || u > 1 - border ? v : u; sd = 1; }
    else if (diag) { plank = 99; gu = (u - v); gv = u + v; sd = 2; }
    else { plank = Math.floor(v * 6); gu = v; gv = u; sd = 3; }
    const id = hash2(plank, 1, 100 + variant);
    const grain = fbm(gv * 0.5, gu * 6 + id * 3, 6, 4, 101 + sd) * 0.6 + 0.4 * Math.sin((gu * 60 + fbm(gv, gu, 8, 3, 102) * 6) * Math.PI) * 0.5;
    const q = 0.8 + 0.25 * id + 0.25 * grain;
    let r = tone[0] * q, g = tone[1] * q, b = tone[2] * q;
    let h = 0.55 + 0.1 * grain;
    if (inB || diag) h += 0.25;
    // Fugen zwischen Brettern
    const pv = v * 6 - Math.floor(v * 6);
    if (!inB && !diag && (pv < 0.03 || pv > 0.97)) { r *= 0.4; g *= 0.38; b *= 0.35; h = 0.2; }
    // Ränder des Rahmens
    const be = Math.min(Math.abs(u - border), Math.abs(u - 1 + border), Math.abs(v - border), Math.abs(v - 1 + border));
    if (be < 0.006) { r *= 0.5; g *= 0.48; b *= 0.45; h -= 0.2; }
    // Metallecken
    const cu = Math.min(u, 1 - u), cv = Math.min(v, 1 - v);
    if (cu + cv < 0.13) {
      const m = 0.33 + 0.12 * fbm(u, v, 32, 2, 103);
      r = m; g = m * 0.97; b = m * 0.95; h = 0.95;
      const bolt = Math.hypot(cu - 0.035, cv - 0.035) < 0.012;
      if (bolt) { r = g = b = 0.55; h = 1.1; }
    }
    // Nägel
    if (inB && hash2(Math.floor(u * 40), Math.floor(v * 40), 104) > 0.985) { r = g = b = 0.25; h = 0.95; }
    im.set(i, r, g, b, h);
  });
  return im.textures(3, (g, w, h) => {
    g.save(); g.globalAlpha = 0.55; g.fillStyle = '#2a1c10';
    g.font = `bold ${w * 0.09}px Impact, Arial Black, sans-serif`; g.textAlign = 'center';
    g.fillText(['HANDLE WITH CARE', 'NR. 47-2B', '▲ OBEN ▲'][variant % 3], w / 2, h * 0.38);
    g.restore();
  });
}));

export const doorWood = rec('doorWood', () => cached('doorwood', () => {
  const S = 512, im = new Img(S);
  im.each((x, y, u, v, i) => {
    const plank = Math.floor(u * 7), pu = u * 7 - plank;
    const id = hash2(plank, 3, 110);
    const grain = fbm(u * 7, v * 0.6, 4, 4, 111);
    const wq = 0.75 + 0.3 * id + 0.25 * grain;
    let r = 0.55 * wq, g = 0.38 * wq, b = 0.22 * wq;
    const paint = fbm(u, v, 5, 5, 112);
    let h = 0.5 + 0.08 * grain;
    const chip = paint + 0.12 * (fbm(u, v, 24, 2, 114) - 0.5);
    if (chip < 0.66) { const p = 0.9 + 0.15 * fbm(u, v, 30, 2, 113); r = 0.2 * p; g = 0.38 * p; b = 0.42 * p; h += 0.08; } else { r = r * 0.6 + 0.12; g = g * 0.6 + 0.1; b = b * 0.6 + 0.09; }
    if (pu < 0.04 || pu > 0.96) { r *= 0.35; g *= 0.35; b *= 0.35; h = 0.15; }
    // Querriegel
    if ((v > 0.12 && v < 0.2) || (v > 0.8 && v < 0.88)) { h += 0.2; r *= 0.9; g *= 0.9; b *= 0.9; }
    im.set(i, r, g, b, h);
  });
  return im.textures(3);
}));

export const paintedMetal = rec('paintedMetal', (hex) => cached('metal' + hex, () => {
  const S = 256, im = new Img(S);
  const c = new THREE.Color().setHex(hex, THREE.LinearSRGBColorSpace); // Rohwerte (sRGB-Bytes), keine Umrechnung
  im.each((x, y, u, v, i) => {
    const n = fbm(u, v, 8, 4, 120), rust = fbm(u, v, 6, 5, 121), sc = fbm(u * 0.2, v * 3, 8, 3, 122);
    let r = c.r * (0.9 + 0.15 * n), g = c.g * (0.9 + 0.15 * n), b = c.b * (0.9 + 0.15 * n);
    let h = 0.5 + 0.03 * n;
    if (rust > 0.62) { const t = smooth(0.62, 0.72, rust); r = mix(r, 0.45 + 0.1 * n, t); g = mix(g, 0.25, t); b = mix(b, 0.12, t); h -= 0.08 * t; }
    if (sc > 0.7) { r = mix(r, 0.5, 0.5); g = mix(g, 0.5, 0.5); b = mix(b, 0.5, 0.5); }
    im.set(i, r, g, b, h);
  });
  for (let k = 0; k < 20; k++) im.scratch(hash2(k, 4, 123) * S, hash2(k, 5, 123) * S, 30, 0.1, 1.3, 124 + k);
  return im.textures(2);
}));

export const awning = rec('awning', (c1, c2) => cached('awn' + c1 + c2, () => {
  const S = 256, im = new Img(S);
  const a = new THREE.Color().setStyle(c1, THREE.LinearSRGBColorSpace), b = new THREE.Color().setStyle(c2, THREE.LinearSRGBColorSpace);
  im.each((x, y, u, v, i) => {
    const s = Math.floor(u * 8) % 2 ? a : b;
    const weave = 0.92 + 0.08 * ((x + y) % 2) + 0.08 * fbm(u, v, 32, 2, 130);
    const dirt = 0.85 + 0.15 * fbm(u, v, 4, 4, 131);
    im.set(i, s.r * weave * dirt, s.g * weave * dirt, s.b * weave * dirt, 0.5 + 0.05 * ((x + y) % 2));
  });
  return im.textures(1.5);
}));

export const burlap = rec('burlap', () => cached('burlap', () => {
  const S = 256, im = new Img(S);
  im.each((x, y, u, v, i) => {
    const w = (Math.sin(u * Math.PI * 128) * Math.sin(v * Math.PI * 128));
    const n = fbm(u, v, 8, 4, 140);
    const q = 0.8 + 0.12 * w + 0.2 * n;
    im.set(i, 0.66 * q, 0.58 * q, 0.42 * q, 0.5 + 0.15 * w);
  });
  return im.textures(2.5);
}));

export const bark = rec('bark', () => cached('bark', () => {
  const S = 256, im = new Img(S);
  im.each((x, y, u, v, i) => {
    const ring = Math.abs(Math.sin(v * Math.PI * 16 + fbm(u, v, 8, 2, 150) * 2));
    const n = fbm(u, v, 16, 3, 151);
    const q = 0.6 + 0.3 * ring + 0.2 * n;
    im.set(i, 0.45 * q, 0.36 * q, 0.25 * q, ring * 0.6 + n * 0.2);
  });
  return im.textures(4);
}));

export const palmLeaf = () => cached('palm', () => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 512, 128);
  g.strokeStyle = '#5d6a2e'; g.lineWidth = 5;
  g.beginPath(); g.moveTo(0, 64); g.quadraticCurveTo(256, 58, 512, 64); g.stroke();
  for (let i = 4; i < 500; i += 7) {
    const len = 58 * Math.sin((i / 512) * Math.PI) + 6;
    for (const sgn of [-1, 1]) {
      const hue = 70 + Math.random() * 25, l = 26 + Math.random() * 14;
      g.strokeStyle = `hsl(${hue},45%,${l}%)`; g.lineWidth = 3.2;
      g.beginPath(); g.moveTo(i, 64); g.quadraticCurveTo(i + 8, 64 + sgn * len * 0.5, i + 18, 64 + sgn * len); g.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = ANISO;
  return t;
});

export const grassDry = rec('grassDry', () => cached('grass', () => {
  const S = 512, im = new Img(S);
  im.each((x, y, u, v, i) => {
    // trockene Wiese: weiche Übergänge statt harter Flecken (wirkte wie Tarnmuster)
    const n = fbm(u, v, 6, 5, 160), b = fbm(u, v, 64, 2, 161), blade = fbm(u, v, 160, 2, 162);
    const t = smooth(0.35, 0.7, n);
    const q = 0.86 + 0.18 * b + 0.12 * (blade - 0.5);
    const r = mix(0.58, 0.50, t), g = mix(0.50, 0.52, t), bb = mix(0.32, 0.28, t);
    im.set(i, r * q, g * q, bb * q, 0.45 + 0.25 * b + 0.15 * blade);
  });
  return im.textures(2);
}));

// ================= Stoffe & Ausrüstung =================
function fabricWeave(x, y, u, v, s) { return 0.93 + 0.07 * ((x + y) & 1) + 0.06 * (fbm(u, v, 48, 2, s) - 0.5); }

export const camo = rec('camo', (kind) => cached('camo' + kind, () => {
  const S = 512, im = new Img(S);
  const P = {
    desert: [[0.78, 0.70, 0.54], [0.64, 0.55, 0.40], [0.50, 0.42, 0.31], [0.36, 0.30, 0.24]],
    wood: [[0.43, 0.44, 0.31], [0.32, 0.31, 0.21], [0.22, 0.22, 0.16], [0.10, 0.10, 0.09]],
    urban: [[0.55, 0.56, 0.55], [0.40, 0.41, 0.41], [0.26, 0.27, 0.28], [0.12, 0.12, 0.13]],
  }[kind];
  im.each((x, y, u, v, i) => {
    let c = P[0];
    if (fbm(u, v, 4, 4, 170) > 0.52) c = P[1];
    if (fbm(u, v, 5, 4, 171) > 0.58) c = P[2];
    if (fbm(u, v, 9, 3, 172) > 0.66) c = P[3];
    const w = fabricWeave(x, y, u, v, 173);
    im.set(i, c[0] * w, c[1] * w, c[2] * w, 0.5 + 0.05 * ((x + y) & 1));
  });
  return im.textures(1.2);
}));

export const fabric = rec('fabric', (hex, rough = 1) => cached('fab' + hex, () => {
  const S = 256, im = new Img(S);
  const c = new THREE.Color().setHex(hex, THREE.LinearSRGBColorSpace); // Rohwerte (sRGB-Bytes), keine Umrechnung
  im.each((x, y, u, v, i) => {
    const w = fabricWeave(x, y, u, v, 180) * (0.92 + 0.12 * fbm(u, v, 6, 3, 181));
    // Nähte
    const seam = Math.abs(u - 0.5) < 0.006 ? 0.75 : 1;
    im.set(i, c.r * w * seam, c.g * w * seam, c.b * w * seam, 0.5 + 0.06 * ((x + y) & 1) * rough);
  });
  return im.textures(1.5);
}));

export const knit = rec('knit', (hex) => cached('knit' + hex, () => {
  const S = 256, im = new Img(S);
  const c = new THREE.Color().setHex(hex, THREE.LinearSRGBColorSpace); // Rohwerte (sRGB-Bytes), keine Umrechnung
  im.each((x, y, u, v, i) => {
    const rib = Math.abs(Math.sin(u * Math.PI * 48));
    const st = Math.abs(Math.sin((v * 64 + (Math.floor(u * 48) % 2) * 0.5) * Math.PI));
    const q = 0.75 + 0.25 * rib * (0.7 + 0.3 * st);
    im.set(i, c.r * q + 0.02, c.g * q + 0.02, c.b * q + 0.02, rib * 0.5 + st * 0.2);
  });
  return im.textures(3);
}));

export const shemagh = rec('shemagh', () => cached('shemagh', () => {
  const S = 256, im = new Img(S);
  im.each((x, y, u, v, i) => {
    const gx = Math.floor(u * 32), gy = Math.floor(v * 32);
    const fx = u * 32 - gx, fy = v * 32 - gy;
    const line = fx < 0.25 || fy < 0.25;
    const red = line && ((gx + gy) % 2 === 0 || (fx < 0.25 && fy < 0.25));
    const w = fabricWeave(x, y, u, v, 190);
    const dirt = 0.85 + 0.15 * fbm(u, v, 4, 3, 191);
    if (red) im.set(i, 0.5 * w * dirt, 0.15 * w * dirt, 0.13 * w * dirt, 0.55);
    else im.set(i, 0.8 * w * dirt, 0.76 * w * dirt, 0.67 * w * dirt, 0.5);
  });
  return im.textures(1.5);
}));

export const webbing = rec('webbing', (hex) => cached('web' + hex, () => {
  const S = 256, im = new Img(S);
  const c = new THREE.Color().setHex(hex, THREE.LinearSRGBColorSpace); // Rohwerte (sRGB-Bytes), keine Umrechnung
  im.each((x, y, u, v, i) => {
    const row = v * 8 - Math.floor(v * 8);
    const strap = row > 0.15 && row < 0.6;
    const slot = strap && (Math.floor(u * 6 + 0.5) !== Math.floor(u * 6 + 0.45));
    let q = fabricWeave(x, y, u, v, 200) * (strap ? 1.08 : 0.92);
    if (slot) q *= 0.5;
    im.set(i, c.r * q, c.g * q, c.b * q, strap ? 0.7 : 0.4);
  });
  return im.textures(2.5);
}));

export const leather = rec('leather', (hex) => cached('lea' + hex, () => {
  const S = 256, im = new Img(S);
  const c = new THREE.Color().setHex(hex, THREE.LinearSRGBColorSpace); // Rohwerte (sRGB-Bytes), keine Umrechnung
  im.each((x, y, u, v, i) => {
    const n = fbm(u, v, 24, 4, 210), n2 = fbm(u, v, 4, 3, 211);
    const q = 0.8 + 0.25 * n + 0.15 * n2;
    im.set(i, c.r * q, c.g * q, c.b * q, n);
  });
  return im.textures(2);
}));

export const skin = rec('skin', (hex) => cached('skin' + hex, () => {
  const S = 128, im = new Img(S);
  const c = new THREE.Color().setHex(hex, THREE.LinearSRGBColorSpace); // Rohwerte (sRGB-Bytes), keine Umrechnung
  im.each((x, y, u, v, i) => {
    const n = fbm(u, v, 16, 3, 220);
    const q = 0.93 + 0.12 * n;
    im.set(i, c.r * q, c.g * q * 0.98, c.b * q * 0.97, n * 0.3);
  });
  return im.textures(0.8);
}));

export function patchTexture(text, bg = '#141820', fg = '#e8e8e0') {
  return cached('patch' + text + bg, () => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, 512, 128);
    for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * 0.04})`; g.fillRect(Math.random() * 512, Math.random() * 128, 2, 2); }
    g.fillStyle = fg; g.font = 'bold 92px "Arial Black", Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, 256, 68);
    g.strokeStyle = 'rgba(255,255,255,0.15)'; g.lineWidth = 6; g.strokeRect(5, 5, 502, 118);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = ANISO;
    return t;
  });
}

// ================= Effekte & Sonstiges =================
export function siteDecal(letter) {
  return cached('site' + letter, () => {
    const S = 512, c = document.createElement('canvas'); c.width = S; c.height = S;
    const g = c.getContext('2d');
    g.font = `bold ${S * 0.8}px Impact, "Arial Black", sans-serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(160,32,22,0.85)';
    g.fillText(letter, S / 2, S / 2 + 20);
    // abgenutzte Farbe
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * 0.6})`; const r = Math.random() * 6; g.fillRect(Math.random() * S, Math.random() * S, r, r); }
    g.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 600; i++) { g.fillStyle = 'rgba(160,32,22,0.3)'; g.fillRect(S / 2 + (Math.random() - 0.5) * S * 0.9, S / 2 + (Math.random() - 0.5) * S * 0.9, 2, 2); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = ANISO;
    return t;
  });
}

export function graffiti(text, color) {
  return cached('graf' + text, () => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256;
    const g = c.getContext('2d');
    let fs = 120; do { g.font = `bold ${fs}px Impact, "Arial Black", sans-serif`; fs -= 4; } while (g.measureText(text).width > 480);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 10; g.strokeStyle = 'rgba(20,20,20,0.7)'; g.strokeText(text, 256, 128);
    g.fillStyle = color; g.fillText(text, 256, 128);
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * 0.5})`; g.fillRect(Math.random() * 512, Math.random() * 256, 3, 3); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  });
}

// fallende Schneeflocken als kachelbare Textur (für Zylinder um die Kamera)
export function snowLayer(seed = 1) {
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d');
  for (let i = 0; i < 260; i++) {
    const x = hash2(i, 1, seed) * S, y = hash2(i, 2, seed) * S, r = 0.8 + hash2(i, 3, seed) * 2.2;
    const a = 0.45 + hash2(i, 4, seed) * 0.5;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) { g.save(); g.translate(dx, dy); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.restore(); }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function softSprite() {
  return cached('soft', () => {
    const S = 64, c = document.createElement('canvas'); c.width = S; c.height = S;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, S, S);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  });
}

export function smokeSprite() {
  return cached('smoke', () => {
    const S = 256, im = new Img(S);
    const c = document.createElement('canvas'); c.width = S; c.height = S;
    const g = c.getContext('2d');
    const img = g.createImageData(S, S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S;
      const d = Math.hypot(u - 0.5, v - 0.5) * 2;
      const n = fbm(u, v, 4, 5, 230);
      const a = clamp01((1 - d) * 1.6 - 0.2) * clamp01(n * 1.8 - 0.35);
      const l = 200 + 55 * fbm(u, v, 8, 3, 231);
      const i = (y * S + x) * 4;
      img.data[i] = l; img.data[i + 1] = l; img.data[i + 2] = l; img.data[i + 3] = a * 255;
    }
    g.putImageData(img, 0, 0);
    void im;
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  });
}

export function flameSprite() {
  return cached('flame', () => {
    const S = 128, c = document.createElement('canvas'); c.width = S; c.height = S;
    const g = c.getContext('2d');
    const img = g.createImageData(S, S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S;
      const d = Math.hypot(u - 0.5, v - 0.5) * 2;
      const n = fbm(u, v, 5, 4, 240);
      const a = clamp01((1 - d) * 1.4) * clamp01(n * 2 - 0.3);
      const i = (y * S + x) * 4;
      img.data[i] = 255; img.data[i + 1] = 150 + 105 * (1 - d); img.data[i + 2] = 60 + 120 * clamp01(1 - d * 1.5); img.data[i + 3] = a * 255;
    }
    g.putImageData(img, 0, 0);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  });
}

export function muzzleSprite() {
  return cached('muzzle', () => {
    const S = 128, c = document.createElement('canvas'); c.width = S; c.height = S;
    const g = c.getContext('2d');
    g.translate(S / 2, S / 2);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, S / 2);
    gr.addColorStop(0, 'rgba(255,250,220,1)'); gr.addColorStop(0.25, 'rgba(255,200,90,0.9)'); gr.addColorStop(1, 'rgba(255,120,20,0)');
    g.fillStyle = gr;
    for (let k = 0; k < 7; k++) {
      g.rotate((Math.PI * 2) / 7);
      g.beginPath(); g.moveTo(0, -6); g.lineTo(S * (0.3 + Math.random() * 0.2), 0); g.lineTo(0, 6); g.fill();
    }
    g.beginPath(); g.arc(0, 0, S * 0.2, 0, Math.PI * 2); g.fill();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  });
}

export function muzzleSideSprite() {
  return cached('muzzleSide', () => {
    const W = 256, Hh = 64, c = document.createElement('canvas'); c.width = W; c.height = Hh;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(20, Hh / 2, 0, 20, Hh / 2, W * 0.9);
    gr.addColorStop(0, 'rgba(255,250,220,1)'); gr.addColorStop(0.3, 'rgba(255,190,80,0.8)'); gr.addColorStop(1, 'rgba(255,120,20,0)');
    g.fillStyle = gr;
    g.beginPath(); g.moveTo(0, Hh / 2 - 10); g.quadraticCurveTo(W * 0.5, Hh / 2 - 26, W, Hh / 2); g.quadraticCurveTo(W * 0.5, Hh / 2 + 26, 0, Hh / 2 + 10); g.fill();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  });
}

export function bulletHole() {
  return cached('hole', () => {
    const S = 64, c = document.createElement('canvas'); c.width = S; c.height = S;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    gr.addColorStop(0, 'rgba(5,4,3,1)'); gr.addColorStop(0.18, 'rgba(15,12,9,0.95)'); gr.addColorStop(0.3, 'rgba(60,48,35,0.6)'); gr.addColorStop(1, 'rgba(60,48,35,0)');
    g.fillStyle = gr; g.fillRect(0, 0, S, S);
    g.strokeStyle = 'rgba(20,15,10,0.6)'; g.lineWidth = 1;
    for (let k = 0; k < 6; k++) { const a = Math.random() * 6.28; g.beginPath(); g.moveTo(S / 2, S / 2); g.lineTo(S / 2 + Math.cos(a) * S * 0.35, S / 2 + Math.sin(a) * S * 0.35); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  });
}

export function bloodSplat() {
  return cached('blood', () => {
    const S = 128, c = document.createElement('canvas'); c.width = S; c.height = S;
    const g = c.getContext('2d');
    for (let k = 0; k < 26; k++) {
      const r = Math.random() * 18 + 3, d = Math.random() * 40;
      const a = Math.random() * 6.28;
      g.fillStyle = `rgba(${90 + Math.random() * 40},8,8,${0.6 + Math.random() * 0.4})`;
      g.beginPath(); g.arc(S / 2 + Math.cos(a) * d, S / 2 + Math.sin(a) * d, r * (1 - d / 60), 0, 6.28); g.fill();
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  });
}

export function scorchTexture() {
  return cached('scorch', () => {
    const S = 256, c = document.createElement('canvas'); c.width = S; c.height = S;
    const g = c.getContext('2d');
    const img = g.createImageData(S, S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S, d = Math.hypot(u - 0.5, v - 0.5) * 2;
      const n = fbm(u, v, 6, 4, 250);
      const a = clamp01((1 - d) * 1.5 - 0.1) * (0.6 + 0.4 * n);
      const i = (y * S + x) * 4;
      img.data[i] = 15; img.data[i + 1] = 12; img.data[i + 2] = 8; img.data[i + 3] = a * 235;
    }
    g.putImageData(img, 0, 0);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  });
}

// Alle schweren Texturen vorab erzeugen (mit Fortschritt)
export async function preload(onProgress) {
  // die großen Bautexturen kommen aus den Hintergrund-Threads (texpool.js) oder entstehen beim Bauen der Karte
  const jobs = [smokeSprite, flameSprite, scorchTexture];
  for (let i = 0; i < jobs.length; i++) {
    jobs[i]();
    onProgress && onProgress((i + 1) / jobs.length);
    await new Promise((r) => setTimeout(r, 0));
  }
}
