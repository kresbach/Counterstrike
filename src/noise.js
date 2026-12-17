// Vorberechnetes, kachelbares Rauschen als Textur: ersetzt die teure Rauschberechnung pro Pixel
// (vorher ~30 Hash-Auswertungen je Bildpunkt) durch ein bis zwei Texturzugriffe.
// R: Wertrauschen mit Gitterpunkten auf ganzen Texeln (rn(p) ≈ R((p + 0.5) / 256))
// G: vierstufiges fBm, Grundgitter 32 Zellen über die Kachel (rf(p) ≈ G(p / 32))
// Mipmaps glätten feine Muster in der Ferne automatisch (kein Flimmern, weniger Rechenlast).
import * as THREE from 'three';

const N = 256;
let tex = null;

function hash(x, y, seed) {
  let h = (x * 374761393 + y * 668265263 + seed * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

export function noiseTexture() {
  if (tex) return tex;
  const data = new Uint8Array(N * N * 4);
  // kachelbares Wertrauschen mit Periode per (in Gitterzellen), Gitter `cells` über die Kachel
  const vnoise = (u, v, cells, seed) => {
    const x = u * cells, y = v * cells;
    const xi = Math.floor(x), yi = Math.floor(y);
    let fx = x - xi, fy = y - yi;
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const w = (i) => ((i % cells) + cells) % cells;
    const a = hash(w(xi), w(yi), seed), b = hash(w(xi + 1), w(yi), seed);
    const c = hash(w(xi), w(yi + 1), seed), d = hash(w(xi + 1), w(yi + 1), seed);
    return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy;
  };
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const o = (y * N + x) * 4;
      data[o] = Math.round(hash(x, y, 7) * 255);
      const u = x / N, v = y / N;
      const f = vnoise(u, v, 32, 1) * 0.5 + vnoise(u, v, 64, 2) * 0.25 + vnoise(u, v, 128, 3) * 0.125 + vnoise(u, v, 256, 4) * 0.0625;
      data[o + 1] = Math.round(f * 255);
      data[o + 2] = Math.round(hash(x, y, 11) * 255);
      data[o + 3] = 255;
    }
  }
  tex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// GLSL-Fassung (WebGL-Pfad): gleiche Funktionsnamen wie vorher
export const NOISE_GLSL = `
uniform sampler2D noiseTex;
float rn(vec2 p){ return texture2D(noiseTex, (p + 0.5) / 256.0).r; }
float rf(vec2 p){ return texture2D(noiseTex, p / 32.0).g; }
`;
