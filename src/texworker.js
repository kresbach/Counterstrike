// Hintergrund-Thread: berechnet prozedurale Texturen und schickt sie als ImageBitmaps zurück.
import { GEN, lastKey } from './textures.js';

const OPT = { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' };
self.onmessage = async (e) => {
  const { job } = e.data;
  const [name, args] = job;
  try {
    const r = GEN[name](...args);
    const key = lastKey;
    if (!r || !r.canvases) { self.postMessage({ key, none: true }); return; }
    const bitmaps = await Promise.all(r.canvases.map((c) => createImageBitmap(c, OPT)));
    self.postMessage({ key, bitmaps }, bitmaps);
  } catch (err) {
    self.postMessage({ error: String(err && err.message || err) });
  }
};
