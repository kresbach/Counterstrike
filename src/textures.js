// Prozedurale Texturen (Canvas), damit das Spiel ohne externe Assets läuft.
import * as THREE from 'three';

function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

function grain(ctx, w, h, amt, r) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (r() - 0.5) * amt;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}
function toTex(c, rep = true) {
  const t = new THREE.CanvasTexture(c);
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function sandTexture() {
  const S = 512, c = cv(S, S), g = c.getContext('2d'), r = rnd(7);
  g.fillStyle = '#cfb183'; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 70; i++) {
    const x = r() * S, y = r() * S, rad = 20 + r() * 80;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    const dark = r() < 0.5;
    gr.addColorStop(0, dark ? 'rgba(120,90,55,0.16)' : 'rgba(240,220,180,0.16)');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr;
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { g.save(); g.translate(ox, oy); g.fillRect(x - rad, y - rad, rad * 2, rad * 2); g.restore(); }
  }
  for (let i = 0; i < 2500; i++) {
    g.fillStyle = r() < 0.5 ? 'rgba(90,65,40,0.35)' : 'rgba(250,235,200,0.35)';
    g.fillRect(r() * S, r() * S, 1 + r() * 2, 1 + r() * 2);
  }
  grain(g, S, S, 22, r);
  return toTex(c);
}

export function wallTexture() {
  const S = 512, c = cv(S, S), g = c.getContext('2d'), r = rnd(11);
  g.fillStyle = '#d8bd8e'; g.fillRect(0, 0, S, S);
  const rows = 8, bh = S / rows;
  for (let row = 0; row < rows; row++) {
    const off = (row % 2) * 64;
    for (let x = -off; x < S; x += 128) {
      const t = (r() - 0.5) * 30;
      g.fillStyle = `rgb(${214 + t},${186 + t},${138 + t * 0.8})`;
      g.fillRect(x + 2, row * bh + 2, 124, bh - 4);
      // abgeplatzte Stellen
      if (r() < 0.3) { g.fillStyle = 'rgba(150,115,75,0.35)'; g.fillRect(x + r() * 90, row * bh + r() * 40, 10 + r() * 30, 6 + r() * 14); }
    }
  }
  g.fillStyle = 'rgba(120,95,60,0.55)';
  for (let row = 0; row <= rows; row++) g.fillRect(0, row * bh - 2, S, 3);
  for (let row = 0; row < rows; row++) {
    const off = (row % 2) * 64;
    for (let x = -off; x <= S; x += 128) g.fillRect(x - 1, row * bh, 3, bh);
  }
  // Putz-Flecken
  for (let i = 0; i < 25; i++) {
    const x = r() * S, y = r() * S, rad = 30 + r() * 90;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, 'rgba(235,215,175,0.5)'); gr.addColorStop(1, 'rgba(235,215,175,0)');
    g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  grain(g, S, S, 26, r);
  return toTex(c);
}

export function woodTexture() {
  const S = 256, c = cv(S, S), g = c.getContext('2d'), r = rnd(5);
  g.fillStyle = '#5a3c22'; g.fillRect(0, 0, S, S);
  const pw = S / 6;
  for (let i = 0; i < 6; i++) {
    const t = (r() - 0.5) * 24;
    g.fillStyle = `rgb(${96 + t},${66 + t},${38 + t})`;
    g.fillRect(i * pw + 2, 0, pw - 4, S);
    g.strokeStyle = 'rgba(40,25,10,0.35)';
    for (let k = 0; k < 6; k++) {
      g.beginPath();
      const x0 = i * pw + 4 + r() * (pw - 8);
      g.moveTo(x0, 0);
      g.bezierCurveTo(x0 + 4, S * 0.3, x0 - 4, S * 0.6, x0 + 2, S);
      g.stroke();
    }
  }
  // Querlatten & Nägel
  g.fillStyle = '#4a311b'; g.fillRect(0, S * 0.15, S, 18); g.fillRect(0, S * 0.78, S, 18);
  g.fillStyle = '#222';
  for (let i = 0; i < 6; i++) { g.fillRect(i * pw + pw / 2 - 2, S * 0.15 + 7, 4, 4); g.fillRect(i * pw + pw / 2 - 2, S * 0.78 + 7, 4, 4); }
  grain(g, S, S, 20, r);
  return toTex(c);
}

export function crateTexture() {
  const S = 256, c = cv(S, S), g = c.getContext('2d'), r = rnd(3);
  g.fillStyle = '#9c7444'; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 8; i++) {
    const t = (r() - 0.5) * 26;
    g.fillStyle = `rgb(${160 + t},${120 + t},${72 + t})`;
    g.fillRect(0, i * 32 + 1, S, 30);
  }
  g.strokeStyle = '#6b4a26'; g.lineWidth = 22;
  g.strokeRect(11, 11, S - 22, S - 22);
  g.lineWidth = 18;
  g.beginPath(); g.moveTo(20, 20); g.lineTo(S - 20, S - 20); g.stroke();
  g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 2; g.strokeRect(22, 22, S - 44, S - 44);
  grain(g, S, S, 24, r);
  return toTex(c);
}

export function tileTexture() {
  const S = 256, c = cv(S, S), g = c.getContext('2d'), r = rnd(9);
  g.fillStyle = '#8f8470'; g.fillRect(0, 0, S, S);
  const n = 4, ts = S / n;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const t = (r() - 0.5) * 30;
    g.fillStyle = `rgb(${190 + t},${172 + t},${140 + t})`;
    g.fillRect(x * ts + 2, y * ts + 2, ts - 4, ts - 4);
  }
  grain(g, S, S, 22, r);
  return toTex(c);
}

export function siteDecal(letter) {
  const S = 256, c = cv(S, S), g = c.getContext('2d');
  g.clearRect(0, 0, S, S);
  g.font = 'bold 200px Impact, Arial Black, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = 'rgba(150,30,20,0.75)';
  g.fillText(letter, S / 2, S / 2 + 10);
  // Sprühnebel
  const r = rnd(letter.charCodeAt(0));
  for (let i = 0; i < 400; i++) { g.fillStyle = 'rgba(150,30,20,0.25)'; g.fillRect(S / 2 + (r() - 0.5) * 220, S / 2 + (r() - 0.5) * 220, 2, 2); }
  return toTex(c, false);
}

export function softSprite() {
  const S = 64, c = cv(S, S), g = c.getContext('2d');
  const gr = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,0.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function smokeSprite() {
  const S = 128, c = cv(S, S), g = c.getContext('2d'), r = rnd(21);
  for (let i = 0; i < 30; i++) {
    const x = S / 2 + (r() - 0.5) * 50, y = S / 2 + (r() - 0.5) * 50, rad = 20 + r() * 30;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, 'rgba(255,255,255,0.25)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, S, S);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function decalTexture() {
  const S = 32, c = cv(S, S), g = c.getContext('2d');
  const gr = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  gr.addColorStop(0, 'rgba(10,8,6,1)'); gr.addColorStop(0.35, 'rgba(30,25,20,0.85)'); gr.addColorStop(1, 'rgba(30,25,20,0)');
  g.fillStyle = gr; g.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function scorchTexture() {
  const S = 128, c = cv(S, S), g = c.getContext('2d');
  const gr = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  gr.addColorStop(0, 'rgba(15,10,5,0.9)'); gr.addColorStop(0.6, 'rgba(25,18,10,0.5)'); gr.addColorStop(1, 'rgba(25,18,10,0)');
  g.fillStyle = gr; g.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
