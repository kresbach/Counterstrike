// Hintergrund-Thread: berechnet prozedurale Texturen und schickt sie als ImageBitmaps zurück.
// Fertige Texturen werden komprimiert im Browser (IndexedDB) abgelegt; beim nächsten Start
// werden sie nur noch geladen statt neu berechnet.
import { GEN, lastKey } from './textures.js';

/* global __TEX_VERSION__ */
const DB = 'sandsturm-tex-' + (typeof __TEX_VERSION__ === 'string' ? __TEX_VERSION__ : 'dev');
// Bilder werden im Thread selbst gespiegelt (wie CanvasTexture mit flipY) und so auch gespeichert
const OPT_STORED = { imageOrientation: 'from-image', premultiplyAlpha: 'none', colorSpaceConversion: 'none' };

let dbp = null;
function db() {
  if (!dbp) {
    dbp = new Promise((res) => {
      try {
        const r = indexedDB.open(DB, 1);
        r.onupgradeneeded = () => r.result.createObjectStore('tex');
        r.onsuccess = () => res(r.result);
        r.onerror = () => res(null);
        r.onblocked = () => res(null);
      } catch { res(null); }
    });
  }
  return dbp;
}
async function get(k) {
  const d = await db();
  if (!d) return null;
  return new Promise((res) => {
    try { const q = d.transaction('tex').objectStore('tex').get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); } catch { res(null); }
  });
}
async function put(k, v) {
  const d = await db();
  if (!d) return;
  try { d.transaction('tex', 'readwrite').objectStore('tex').put(v, k); } catch { /* Speicher voll o. ä. */ }
}

// Farbbild etwas komprimiert, Normalen- und Höhenkarte fast verlustfrei (WebP; ohne WebP-Encoder: PNG)
async function encode(c, i) {
  const q = i === 0 ? 0.92 : 0.98;
  try { return await c.convertToBlob({ type: 'image/webp', quality: q }); } catch { return c.convertToBlob({ type: 'image/png' }); }
}

// Während das Spiel lädt, wird nicht komprimiert (spart Rechenzeit); danach wird nachgeholt
let paused = false;
const backlog = [];
async function store(jobKey, key, canvases) {
  const blobs = await Promise.all(canvases.map(encode));
  await put(jobKey, { key, blobs });
}
async function drain() {
  while (!paused && backlog.length) { const b = backlog.shift(); await store(b.jobKey, b.key, b.canvases); }
}

self.onmessage = async (e) => {
  if ('pause' in e.data) { paused = e.data.pause; if (!paused) drain(); return; }
  const { job, jobKey } = e.data;
  try {
    // 1) schon gespeichert?
    const st = await get(jobKey);
    if (st && st.blobs) {
      try {
        const bitmaps = await Promise.all(st.blobs.map((b) => createImageBitmap(b, OPT_STORED)));
        self.postMessage({ key: st.key, bitmaps, cached: true }, bitmaps);
        return;
      } catch { /* kaputter Eintrag: neu berechnen */ }
    }
    // 2) berechnen
    const [name, args] = job;
    const r = GEN[name](...args);
    const key = lastKey;
    if (!r || !r.canvases) { self.postMessage({ key, none: true }); return; }
    const flipped = r.canvases.map((c) => {
      // gespiegelte Kopie (so liegt das Bild auch im Speicher schon richtig herum)
      const o = new OffscreenCanvas(c.width, c.height), g = o.getContext('2d');
      g.translate(0, c.height); g.scale(1, -1); g.drawImage(c, 0, 0);
      return o;
    });
    const bitmaps = await Promise.all(flipped.map((c) => createImageBitmap(c, OPT_STORED)));
    self.postMessage({ key, bitmaps }, bitmaps);
    // 3) im Hintergrund komprimieren und speichern
    if (paused) backlog.push({ jobKey, key, canvases: flipped });
    else await store(jobKey, key, flipped);
  } catch (err) {
    self.postMessage({ error: String((err && err.message) || err) });
  }
};
