// Detaillierte Waffenmodelle (Profil-Extrusionen, Drehkörper) und Ego-Ansicht mit Händen.
// Konvention: Lauf zeigt nach -Z, oben = +Y, Ursprung ungefähr am Pistolengriff.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { WEAPONS } from './weapons.js';
import * as TX from './textures.js';

// ---------------- Materialien ----------------
let MAT = null;
function woodTexture() {
  const W = 512, H = 128, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const img = g.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const u = x / W, v = y / H;
    const n = TX.fbm(u, v, 3, 4, 401);
    const ring = Math.sin((v * 22 + n * 6 + TX.fbm(u, v, 8, 2, 402) * 1.5) * Math.PI) * 0.5 + 0.5;
    const k = 0.55 + 0.3 * ring + 0.15 * TX.fbm(u, v, 32, 2, 403);
    const i = (y * W + x) * 4;
    img.data[i] = 96 * k + 22; img.data[i + 1] = 58 * k + 14; img.data[i + 2] = 34 * k + 9; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 9); t.anisotropy = 8;
  return t;
}
function grainTexture() {
  // feine Körnung als Rauheits-/Bump-Map für Polymer und Parkerisierung
  const S = 128, c = document.createElement('canvas'); c.width = S; c.height = S;
  const g = c.getContext('2d');
  const img = g.createImageData(S, S);
  for (let i = 0; i < S * S; i++) {
    const v = 150 + Math.random() * 90;
    img.data[i * 4] = v; img.data[i * 4 + 1] = v; img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(30, 30);
  return t;
}
// Gebrauchsspuren: helle Kratzer, abgegriffene Stellen, Schmutzflecken (Grundwert ~0.8, Material-Farbe wird ausgeglichen)
function wearTextures() {
  const S = 512;
  const c = document.createElement('canvas'); c.width = S; c.height = S;
  const g = c.getContext('2d');
  const img = g.createImageData(S, S);
  const r = document.createElement('canvas'); r.width = S; r.height = S;
  const gr = r.getContext('2d');
  const rimg = gr.createImageData(S, S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const n = TX.fbm(u, v, 6, 4, 501), dirt = TX.fbm(u, v, 3, 3, 502);
    let val = 200 + (n - 0.5) * 30;
    let rough = 160 + (n - 0.5) * 60;
    // abgegriffene, glattere Bereiche
    const worn = TX.fbm(u, v, 4, 3, 503);
    if (worn > 0.62) { val += (worn - 0.62) * 140; rough -= (worn - 0.62) * 260; }
    if (dirt > 0.6) { val -= (dirt - 0.6) * 160; rough += (dirt - 0.6) * 200; }
    const i = (y * S + x) * 4;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = Math.max(0, Math.min(255, val)); img.data[i + 3] = 255;
    rimg.data[i] = rimg.data[i + 1] = rimg.data[i + 2] = Math.max(20, Math.min(255, rough)); rimg.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  gr.putImageData(rimg, 0, 0);
  // feine Kratzer
  for (const [ctx, col] of [[g, 'rgba(255,255,255,0.55)'], [gr, 'rgba(40,40,40,0.6)']]) {
    ctx.strokeStyle = col; ctx.lineWidth = 0.7;
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let k = 0; k < 260; k++) {
      const x = rnd() * S, y = rnd() * S, a = rnd() * 6.28, l = 4 + rnd() * 30;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke();
    }
  }
  const map = new THREE.CanvasTexture(c), rmap = new THREE.CanvasTexture(r);
  map.colorSpace = THREE.SRGBColorSpace;
  for (const t of [map, rmap]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(7, 7); t.anisotropy = 8; }
  return { map, rmap };
}
function mats() {
  if (MAT) return MAT;
  const grain = grainTexture();
  const wear = wearTextures();
  // Grundfarbe aufhellen, weil die Gebrauchsspuren-Textur im Mittel ~0.8 beträgt
  const S = (o) => {
    if (o.roughnessMap === grain) { o.map = wear.map; o.roughnessMap = wear.rmap; o.color = new THREE.Color(o.color).multiplyScalar(1.3); o.roughness = Math.min(1, o.roughness / 0.63); }
    return new THREE.MeshStandardMaterial(o);
  };
  MAT = {
    steel: S({ color: 0x3c3f44, metalness: 0.8, roughness: 0.38, roughnessMap: grain }),
    parker: S({ color: 0x45463f, metalness: 0.6, roughness: 0.55, roughnessMap: grain }),
    blued: S({ color: 0x2a2e36, metalness: 0.85, roughness: 0.32, roughnessMap: grain }),
    poly: S({ color: 0x232325, metalness: 0.0, roughness: 0.6, roughnessMap: grain }),
    polyLight: S({ color: 0x2c2d2f, metalness: 0.05, roughness: 0.55, roughnessMap: grain }),
    olive: S({ color: 0x4c5638, metalness: 0.0, roughness: 0.6, roughnessMap: grain }),
    green: S({ color: 0x3a4a34, metalness: 0.05, roughness: 0.5, roughnessMap: grain }),
    tan: S({ color: 0x8b7a58, metalness: 0.0, roughness: 0.62, roughnessMap: grain }),
    wood: S({ map: woodTexture(), metalness: 0.0, roughness: 0.48 }),
    // Pistolen: jede mit eigener Oberfläche
    glockBlack: S({ color: 0x1b1b1d, metalness: 0.25, roughness: 0.62, roughnessMap: grain }),
    uspSteel: S({ color: 0x30343b, metalness: 0.7, roughness: 0.46, roughnessMap: grain }),
    uspPoly: S({ color: 0x26282a, metalness: 0.0, roughness: 0.72, roughnessMap: grain }),
    sigGrey: S({ color: 0x74777a, metalness: 0.7, roughness: 0.48, roughnessMap: grain }),
    sigFrame: S({ color: 0x3a3d40, metalness: 0.5, roughness: 0.55, roughnessMap: grain }),
    fnPoly: S({ color: 0x34383a, metalness: 0.05, roughness: 0.66, roughnessMap: grain }),
    fnFrame: S({ color: 0x5d5846, metalness: 0.0, roughness: 0.74, roughnessMap: grain }),
    nickel: S({ color: 0xa9a59c, metalness: 0.9, roughness: 0.36, roughnessMap: grain }),
    deagleSteel: S({ color: 0xc2c5ca, metalness: 0.92, roughness: 0.34, roughnessMap: grain }),
    dotW: S({ color: 0xf2f2ea, roughness: 0.6, emissive: 0x33332e }),
    dotR: S({ color: 0xd8301c, roughness: 0.6, emissive: 0x401008 }),
    chrome: S({ color: 0x9da0a6, metalness: 1.0, roughness: 0.32, envMapIntensity: 0.45 }),
    alloy: S({ color: 0x8e9196, metalness: 0.9, roughness: 0.35 }),
    blade: S({ color: 0xb0b4b8, metalness: 1.0, roughness: 0.24 }),
    brass: S({ color: 0xc09040, metalness: 1.0, roughness: 0.28 }),
    copper: S({ color: 0xb06a3a, metalness: 1.0, roughness: 0.35 }),
    rubber: S({ color: 0x111112, metalness: 0, roughness: 0.92 }),
    lens: S({ color: 0x0a1820, metalness: 0.9, roughness: 0.04, emissive: 0x05121a }),
    redDot: S({ color: 0xff2020, emissive: 0xff2020, emissiveIntensity: 2 }),
    nadeOlive: S({ color: 0x4a5530, metalness: 0.2, roughness: 0.55 }),
    nadeGrey: S({ color: 0x8e9496, metalness: 0.6, roughness: 0.38 }),
    nadeSmoke: S({ color: 0x4c5560, metalness: 0.3, roughness: 0.5 }),
    nadeBand: S({ color: 0xd8c44a, roughness: 0.6 }),
    nadeBandW: S({ color: 0xdedede, roughness: 0.6 }),
    c4: S({ color: 0xcfc6a4, roughness: 0.85 }),
    c4tape: S({ color: 0x2f3438, roughness: 0.55 }),
    pcb: S({ color: 0x1f5130, roughness: 0.5 }),
    lcd: S({ color: 0x80ff70, emissive: 0x50ff40, emissiveIntensity: 1.2 }),
    wireR: S({ color: 0xb02020, roughness: 0.5 }),
    wireB: S({ color: 0x2040b0, roughness: 0.5 }),
    wireY: S({ color: 0xc0b020, roughness: 0.5 }),
  };
  return MAT;
}

// ---------------- Bauhelfer ----------------
class GunBuilder {
  constructor() { this.root = new THREE.Group(); this.cur = this.root; this.M = mats(); }
  into(g) { this.cur = g || this.root; return this; }
  sub(name) { const g = new THREE.Group(); g.name = name; this.root.add(g); return g; }
  add(geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(geo, typeof mat === 'string' ? this.M[mat] : mat);
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
    m.userData.part = true;
    this.cur.add(m);
    return m;
  }
  // Seitenprofil [u (vorne), y] extrudiert in X-Richtung mit Breite w
  ext(pts, w, mat, x = 0, bevel = 0.0018, holes = null) {
    const s = new THREE.Shape();
    s.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]);
    s.closePath();
    if (holes) for (const h of holes) {
      const p = new THREE.Path(); p.moveTo(h[0][0], h[0][1]);
      for (let i = 1; i < h.length; i++) p.lineTo(h[i][0], h[i][1]);
      p.closePath(); s.holes.push(p);
    }
    const depth = Math.max(0.0005, w - bevel * 2);
    const geo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 4 });
    geo.translate(0, 0, -depth / 2);
    geo.rotateY(Math.PI / 2);
    return this.add(geo, mat, x);
  }
  // Rohr entlang der Laufachse von u0 bis u1
  tube(r, u0, u1, y, mat, x = 0, seg = 16, r1 = r) {
    const geo = new THREE.CylinderGeometry(r1, r, Math.abs(u1 - u0), seg);
    geo.rotateX(-Math.PI / 2);
    return this.add(geo, mat, x, y, -(u0 + u1) / 2);
  }
  // Querschnitt [x, y] entlang der Laufachse von u0 bis u1
  prism(sec, u0, u1, y, mat, bevel = 0.001) {
    const s = new THREE.Shape();
    sec.forEach(([x, v], i) => (i ? s.lineTo(x, v) : s.moveTo(x, v)));
    s.closePath();
    const geo = new THREE.ExtrudeGeometry(s, { depth: u1 - u0 - bevel * 2, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2 });
    geo.translate(0, 0, -(u1 - bevel));
    return this.add(geo, mat, 0, y, 0);
  }
  // Drehkörper entlang der Laufachse, profile: [[u, r], ...]
  lathe(profile, y, mat, x = 0, seg = 20) {
    const pts = profile.map(([u, r]) => new THREE.Vector2(r, u));
    const geo = new THREE.LatheGeometry(pts, seg);
    geo.rotateX(-Math.PI / 2);
    return this.add(geo, mat, x, y, 0);
  }
  box(l, h, w, u, y, mat, x = 0, r = 0.003, rx = 0) {
    const geo = new RoundedBoxGeometry(w, h, l, 2, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, l / 2 - 1e-4));
    return this.add(geo, mat, x, y, -u, rx);
  }
  // Picatinny-Schiene
  rail(u0, u1, y, mat = 'parker', w = 0.021) {
    this.box(u1 - u0, 0.006, w, (u0 + u1) / 2, y + 0.003, mat, 0, 0.001);
    const n = Math.floor((u1 - u0) / 0.01);
    const geos = [];
    for (let i = 0; i < n; i++) {
      const g = new THREE.BoxGeometry(w + 0.003, 0.004, 0.005);
      g.translate(0, y + 0.008, -(u0 + 0.005 + i * 0.01));
      geos.push(g);
    }
    this.add(mergeGeometries(geos), mat);
  }
  // gebogenes Magazin
  curvedMag(u0, len, wTop, wBot, curv, thick, mat, y0 = 0, ribs = true) {
    const N = 10, front = [], back = [];
    let cu = u0, cy = y0;
    const step = len / N;
    for (let i = 0; i <= N; i++) {
      const t = i / N, a = curv * t, w = wTop + (wBot - wTop) * t;
      const nx = Math.cos(a), ny = Math.sin(a);
      front.push([cu + nx * w / 2, cy + ny * w / 2]);
      back.push([cu - nx * w / 2, cy - ny * w / 2]);
      cu += Math.sin(a) * step; cy -= Math.cos(a) * step;
    }
    const pts = front.concat(back.reverse());
    const m = this.ext(pts, thick, mat, 0, 0.002);
    if (ribs) {
      // Verstärkungsrippen
      let ru = u0, ry = y0;
      for (let i = 0; i < N; i++) { const a = curv * (i / N); ru += Math.sin(a) * step; ry -= Math.cos(a) * step; if (i % 3 === 1) this.box(0.008, 0.008, thick + 0.003, ru - Math.cos(a) * wTop * 0.15, ry, mat, 0, 0.002, a); }
    }
    return m;
  }
  scope(u0, u1, y, rBody = 0.0145, rObj = 0.024, rEye = 0.02, mat = 'blued') {
    const L = u1 - u0;
    this.lathe([[u0, 0], [u0, rEye * 0.82], [u0 + 0.005, rEye], [u0 + L * 0.16, rEye], [u0 + L * 0.24, rBody], [u0 + L * 0.68, rBody], [u0 + L * 0.8, rObj], [u1, rObj], [u1, rObj * 0.85], [u1 - 0.004, 0]], y, mat, 0, 24);
    this.box(0.03, 0.02, 0.022, u0 + L * 0.46, y + rBody + 0.006, mat, 0, 0.004); // Höhenturm
    this.tube(0.009, u0 + L * 0.42, u0 + L * 0.5, y, mat, rBody + 0.006, 12); // Seitenturm (kurzes Rohr)
    const l1 = this.add(new THREE.CircleGeometry(rObj * 0.82, 24), 'lens', 0, y, -(u1 + 0.0005)); l1.rotation.y = Math.PI;
    this.add(new THREE.CircleGeometry(rEye * 0.75, 24), 'lens', 0, y, -(u0 - 0.0005));
  }
  ring(u, y, r, mat = 'parker', h = 0.03) {
    this.tube(r + 0.004, u - 0.006, u + 0.006, y, mat, 0, 16);
    this.box(0.012, h, 0.012, u, y - r - h / 2 + 0.004, mat, 0, 0.002);
  }
  sights(uRear, uFront, y, mat = 'parker') {
    this.box(0.012, 0.012, 0.016, uRear, y + 0.006, mat, 0, 0.002);
    this.box(0.004, 0.014, 0.003, uFront, y + 0.007, mat, 0, 0.001);
  }
  done(anchors) {
    Object.assign(this.root.userData, anchors);
    return this.root;
  }
}

const V = (u, y, x = 0) => new THREE.Vector3(x, y, -u);

// ---------------- Pistolen ----------------
// Gemeinsame Bausteine; Schlitten, Rahmen und Griff werden je Modell eigens geformt.
const pistolAnchors = (b, u0, fy, o) => b.done({
  grip: V(u0 + 0.012, fy - 0.045), fore: V(u0 + 0.008, fy - 0.06, -0.012), gripAngle: 0.3, foreKind: 'pistol', type: 'pistol', slide: null, ...o,
});
// Griffrillen beidseitig, slant neigt sie nach vorn
function serrations(b, u, y, h, w, n, mat, gap = 0.0055, slant = 0) {
  for (let i = 0; i < n; i++) b.box(0.0024, h, w + 0.0014, u + i * gap, y, mat, 0, 0.0008, slant);
}
// Kimme und Korn mit weißen Punkten
function dotSights(b, uR, uF, y, mat, wR = 0.018, dot = 'dotW') {
  for (const x of [-1, 1]) {
    b.box(0.01, 0.0085, wR * 0.36, uR, y + 0.004, mat, x * wR * 0.32, 0.0012);
    if (dot) b.box(0.001, 0.0028, 0.0028, uR - 0.0053, y + 0.005, dot, x * wR * 0.32, 0.0004);
  }
  b.box(0.01, 0.004, wR, uR, y + 0.001, mat, 0, 0.001);
  b.box(0.007, 0.0085, 0.0042, uF, y + 0.004, mat, 0, 0.001);
  if (dot) b.box(0.001, 0.0028, 0.0028, uF - 0.0037, y + 0.0055, dot, 0, 0.0004);
}
const muzzleHole = (b, u, y, r = 0.0045) => b.tube(r, u - 0.002, u + 0.0006, y, 'rubber', 0, 14);

// Glock: kantiger schwarzer Klotz, kein Hahn, eckige weiße Kimme, Fingermulden
function glock(b) {
  const u0 = -0.045, L = 0.186, u1 = u0 + L, ys = 0.014, H = 0.03, w = 0.0265, fy = ys - 0.002;
  b.prism([[-w / 2, 0], [w / 2, 0], [w / 2, H - 0.003], [w / 2 - 0.003, H], [-w / 2 + 0.003, H], [-w / 2, H - 0.003]], u0, u1, ys, 'glockBlack', 0.0008);
  serrations(b, u0 + 0.008, ys + H * 0.48, H * 0.8, w, 6, 'glockBlack', 0.0052);
  b.box(0.03, 0.013, w * 0.72, u0 + L * 0.53, ys + H - 0.0055, 'steel', w * 0.155, 0.001); // Patronenlager
  // Kimme als weißer Winkel, Korn mit Punkt
  b.box(0.008, 0.007, 0.017, u0 + 0.01, ys + H + 0.0025, 'glockBlack', 0, 0.001);
  for (const x of [-1, 1]) b.box(0.0008, 0.0055, 0.0014, u0 + 0.0058, ys + H + 0.0033, 'dotW', x * 0.0045, 0.0003);
  b.box(0.0008, 0.0014, 0.0104, u0 + 0.0058, ys + H + 0.0005, 'dotW', 0, 0.0003);
  b.box(0.006, 0.006, 0.004, u1 - 0.012, ys + H + 0.0025, 'glockBlack', 0, 0.001);
  b.box(0.0008, 0.0026, 0.0026, u1 - 0.0153, ys + H + 0.0035, 'dotW', 0, 0.0004);
  b.tube(0.0068, u1 - 0.01, u1 + 0.0015, ys + H * 0.64, 'steel', 0, 14); muzzleHole(b, u1 + 0.0015, ys + H * 0.64);
  b.tube(0.0042, u1 - 0.01, u1 + 0.001, ys + H * 0.22, 'poly', 0, 10); // Federführung
  b.box(0.006, 0.004, 0.003, u0 + 0.022, ys + H * 0.3, 'steel', -w / 2 - 0.001, 0.001); // Feuerwahlhebel
  // Rahmen mit eckigem Abzugsbügel
  b.ext([[u0 + 0.004, fy + 0.002], [u1 - 0.004, fy + 0.002], [u1 - 0.004, fy - 0.011], [u0 + 0.084, fy - 0.012], [u0 + 0.082, fy - 0.034], [u0 + 0.078, fy - 0.037], [u0 + 0.036, fy - 0.034], [u0 + 0.034, fy - 0.01], [u0 + 0.004, fy - 0.008]], w * 0.95, 'poly', 0, 0.0015,
    [[[u0 + 0.042, fy - 0.011], [u0 + 0.077, fy - 0.011], [u0 + 0.075, fy - 0.031], [u0 + 0.043, fy - 0.029]]]);
  b.box(0.004, 0.016, 0.006, u0 + 0.054, fy - 0.018, 'poly', 0, 0.001, -0.3);
  b.ext([[u0 + 0.038, fy - 0.005], [u0 + 0.035, fy - 0.03], [u0 + 0.039, fy - 0.036], [u0 + 0.032, fy - 0.045], [u0 + 0.036, fy - 0.054], [u0 + 0.029, fy - 0.063], [u0 + 0.033, fy - 0.072], [u0 + 0.027, fy - 0.1], [u0 - 0.013, fy - 0.1], [u0 - 0.017, fy - 0.075], [u0 - 0.006, fy - 0.03], [u0 - 0.012, fy + 0.0], [u0 + 0.004, fy + 0.002]], w * 1.1, 'poly', 0, 0.003);
  b.box(0.045, 0.008, w * 1.16, u0 + 0.007, fy - 0.104, 'glockBlack', 0, 0.002);
  return pistolAnchors(b, u0, fy, { muzzle: V(u1 + 0.012, ys + H * 0.64), eject: V(u0 + L * 0.53, ys + H, 0.01) });
}

// USP: hoher, oben abgeschrägter Schlitten, Schiene am Rahmen, großer Hahn, Schalldämpfer
function usp(b, sil) {
  const u0 = -0.047, L = 0.198, u1 = u0 + L, ys = 0.014, H = 0.036, w = 0.029, fy = ys - 0.002;
  b.prism([[-w / 2, 0], [w / 2, 0], [w / 2, H * 0.6], [w / 2 - 0.0065, H], [-w / 2 + 0.0065, H], [-w / 2, H * 0.6]], u0, u1 - 0.03, ys, 'uspSteel', 0.0008);
  // vorn schmaler abgesetzt
  b.prism([[-w / 2 + 0.002, 0], [w / 2 - 0.002, 0], [w / 2 - 0.002, H * 0.55], [w / 2 - 0.0075, H - 0.002], [-w / 2 + 0.0075, H - 0.002], [-w / 2 + 0.002, H * 0.55]], u1 - 0.032, u1, ys, 'uspSteel', 0.0008);
  serrations(b, u0 + 0.009, ys + H * 0.32, H * 0.5, w, 7, 'uspSteel', 0.005);
  b.box(0.032, 0.012, w * 0.6, u0 + L * 0.5, ys + H - 0.0062, 'steel', w * 0.18, 0.001);
  dotSights(b, u0 + 0.012, u1 - 0.038, ys + H, 'parker', 0.019);
  const my = ys + H * 0.58;
  b.tube(0.0076, u1 - 0.004, u1 + 0.011, my, 'steel', 0, 16); muzzleHole(b, u1 + 0.011, my);
  if (!sil) for (let i = 0; i < 4; i++) b.tube(0.0081, u1 + 0.002 + i * 0.0024, u1 + 0.0032 + i * 0.0024, my, 'steel', 0, 14); // Gewinde
  // kantiger Rahmen mit Montageschiene
  b.ext([[u0 + 0.004, fy + 0.002], [u1 - 0.012, fy + 0.002], [u1 - 0.012, fy - 0.014], [u1 - 0.024, fy - 0.014], [u1 - 0.024, fy - 0.0105], [u1 - 0.032, fy - 0.0105], [u1 - 0.032, fy - 0.014], [u0 + 0.092, fy - 0.014], [u0 + 0.09, fy - 0.038], [u0 + 0.085, fy - 0.041], [u0 + 0.04, fy - 0.036], [u0 + 0.036, fy - 0.012], [u0 + 0.004, fy - 0.01]], w * 0.95, 'uspPoly', 0, 0.0015,
    [[[u0 + 0.045, fy - 0.013], [u0 + 0.084, fy - 0.013], [u0 + 0.082, fy - 0.035], [u0 + 0.046, fy - 0.031]]]);
  b.box(0.036, 0.003, w * 0.95 + 0.002, u1 - 0.034, fy - 0.004, 'uspPoly', 0, 0.001);
  b.box(0.005, 0.018, 0.007, u0 + 0.057, fy - 0.02, 'steel', 0, 0.001, -0.3);
  b.ext([[u0 + 0.04, fy - 0.005], [u0 + 0.034, fy - 0.098], [u0 + 0.03, fy - 0.106], [u0 - 0.013, fy - 0.103], [u0 - 0.012, fy - 0.06], [u0 - 0.002, fy - 0.022], [u0 - 0.014, fy - 0.004], [u0 - 0.006, fy + 0.002]], w * 1.1, 'uspPoly', 0, 0.004);
  for (let i = 0; i < 9; i++) b.box(0.0022, 0.05, w * 1.1 + 0.0016, u0 - 0.004 + i * 0.0038, fy - 0.058, 'uspPoly', 0, 0.0006, -0.06); // Längsriffelung
  b.box(0.05, 0.009, w * 1.14, u0 + 0.011, fy - 0.108, 'poly', 0, 0.002);
  b.box(0.018, 0.007, 0.004, u0 + 0.03, fy - 0.003, 'steel', -w / 2 - 0.0015, 0.0015); // Sicherungshebel
  b.box(0.022, 0.005, 0.004, u0 + 0.075, fy - 0.002, 'steel', -w / 2 - 0.0012, 0.0015); // Schlittenfang
  b.box(0.007, 0.02, 0.009, u0 - 0.005, ys + H * 0.42, 'steel', 0, 0.002, 0.55); // Hahn
  b.box(0.01, 0.005, 0.011, u0 - 0.011, ys + H * 0.62, 'steel', 0, 0.0015, 0.3);
  let mu = u1 + 0.011;
  if (sil) {
    b.lathe([[mu - 0.008, 0], [mu - 0.008, 0.0125], [mu - 0.004, 0.0155], [mu + 0.016, 0.0155], [mu + 0.017, 0.0148], [mu + 0.019, 0.0148], [mu + 0.02, 0.0155], [mu + 0.128, 0.0155], [mu + 0.132, 0.0125], [mu + 0.132, 0]], my, 'glockBlack', 0, 24);
    mu += 0.132; muzzleHole(b, mu, my, 0.0055);
  }
  return pistolAnchors(b, u0, fy, { grip: V(u0 + 0.013, fy - 0.047), muzzle: V(mu + 0.01, my), eject: V(u0 + L * 0.5, ys + H, 0.01) });
}

// P228: kurz und rundlich, grauer Schlitten mit Kuppe, geschwungener Bügel, Griffschalen mit Schrauben
function p228(b) {
  const u0 = -0.043, L = 0.166, u1 = u0 + L, ys = 0.014, H = 0.031, w = 0.0275, fy = ys - 0.002;
  const dome = [[-w / 2, 0], [w / 2, 0], [w / 2, H * 0.52]];
  for (let i = 1; i < 10; i++) { const a = i / 10 * Math.PI; dome.push([Math.cos(a) * w / 2, H * 0.52 + Math.sin(a) * H * 0.48]); }
  dome.push([-w / 2, H * 0.52]);
  b.prism(dome, u0, u1, ys, 'sigGrey', 0.0012);
  serrations(b, u0 + 0.008, ys + H * 0.32, H * 0.5, w, 8, 'sigGrey', 0.0042);
  b.box(0.028, 0.011, w * 0.6, u0 + L * 0.52, ys + H * 0.76, 'steel', w * 0.17, 0.002);
  dotSights(b, u0 + 0.01, u1 - 0.013, ys + H - 0.0008, 'glockBlack', 0.016);
  b.tube(0.0072, u1 - 0.008, u1 + 0.003, ys + H * 0.6, 'chrome', 0, 16); muzzleHole(b, u1 + 0.003, ys + H * 0.6);
  // Leichtmetallrahmen, runder Bügel mit Haken
  b.ext([[u0 + 0.002, fy + 0.002], [u1 - 0.006, fy + 0.002], [u1 - 0.009, fy - 0.01], [u0 + 0.09, fy - 0.013], [u0 + 0.087, fy - 0.026], [u0 + 0.089, fy - 0.034], [u0 + 0.08, fy - 0.037], [u0 + 0.066, fy - 0.0385], [u0 + 0.05, fy - 0.037], [u0 + 0.04, fy - 0.031], [u0 + 0.035, fy - 0.012], [u0 + 0.002, fy - 0.01]], w * 0.9, 'sigFrame', 0, 0.0016,
    [[[u0 + 0.043, fy - 0.012], [u0 + 0.083, fy - 0.013], [u0 + 0.08, fy - 0.027], [u0 + 0.072, fy - 0.0325], [u0 + 0.058, fy - 0.033], [u0 + 0.048, fy - 0.028]]]);
  b.box(0.0045, 0.018, 0.006, u0 + 0.06, fy - 0.019, 'chrome', 0, 0.0015, -0.35);
  b.ext([[u0 + 0.037, fy - 0.005], [u0 + 0.031, fy - 0.04], [u0 + 0.03, fy - 0.088], [u0 - 0.011, fy - 0.09], [u0 - 0.014, fy - 0.062], [u0 - 0.004, fy - 0.026], [u0 - 0.013, fy - 0.002], [u0 - 0.004, fy + 0.002]], w * 0.98, 'sigFrame', 0, 0.003);
  // schwarze gerundete Griffschalen + Schrauben
  b.ext([[u0 + 0.027, fy - 0.014], [u0 + 0.025, fy - 0.084], [u0 - 0.008, fy - 0.085], [u0 - 0.01, fy - 0.062], [u0 + 0.001, fy - 0.026], [u0 + 0.004, fy - 0.014]], w * 1.2, 'rubber', 0, 0.005);
  for (const [u, y] of [[0.015, -0.024], [0.004, -0.074]]) b.add(new THREE.CylinderGeometry(0.0028, 0.0028, w * 1.2 + 0.0016, 10).rotateZ(Math.PI / 2), 'chrome', 0, fy + y, -(u0 + u));
  b.box(0.041, 0.006, w * 1.08, u0 + 0.0095, fy - 0.092, 'glockBlack', 0, 0.002);
  b.box(0.01, 0.012, 0.004, u0 + 0.043, fy - 0.002, 'glockBlack', -w / 2 - 0.0008, 0.0015); // Entspannhebel
  b.box(0.018, 0.004, 0.004, u0 + 0.028, fy + 0.0, 'glockBlack', -w / 2 - 0.0008, 0.0012);
  b.add(new THREE.CylinderGeometry(0.0048, 0.0048, 0.007, 14).rotateZ(Math.PI / 2), 'sigGrey', 0, ys + H * 0.55, 0.0015 - u0 + 0.002); // Ringhahn
  b.box(0.006, 0.013, 0.006, u0 - 0.001, ys + H * 0.3, 'sigGrey', 0, 0.0015, 0.4);
  return pistolAnchors(b, u0, fy, { muzzle: V(u1 + 0.013, ys + H * 0.6), eject: V(u0 + L * 0.52, ys + H, 0.01) });
}

// Five-seveN: langer glatter Kunststoffschlitten, nach vorn abfallend, hohe Verstellkimme, durchgehender Rahmen
function fiveseven(b) {
  const u0 = -0.047, L = 0.21, u1 = u0 + L, ys = 0.014, H = 0.034, w = 0.0265, fy = ys - 0.002;
  b.ext([[u0 + 0.003, ys], [u1 - 0.002, ys], [u1, ys + 0.007], [u1 - 0.004, ys + H * 0.7], [u1 - 0.022, ys + H * 0.88], [u0 + L * 0.5, ys + H * 0.97], [u0 + 0.012, ys + H], [u0, ys + H - 0.008]], w * 0.74, 'fnPoly', 0, 0.003);
  b.ext([[u0 + 0.003, ys], [u1 - 0.002, ys], [u1, ys + 0.007], [u1 - 0.004, ys + H * 0.6], [u1 - 0.022, ys + H * 0.72], [u0 + 0.01, ys + H * 0.8], [u0, ys + H - 0.012]], w, 'fnPoly', 0, 0.0035);
  serrations(b, u0 + 0.012, ys + H * 0.4, H * 0.52, w, 5, 'fnPoly', 0.0068, 0.35);
  serrations(b, u1 - 0.052, ys + H * 0.36, H * 0.42, w, 4, 'fnPoly', 0.0068, 0.35);
  b.box(0.04, 0.012, w * 0.5, u0 + L * 0.47, ys + H * 0.8, 'alloy', w * 0.24, 0.001);
  // große Verstellkimme auf Sockel, hohes Korn
  b.box(0.026, 0.006, 0.017, u0 + 0.02, ys + H + 0.001, 'glockBlack', 0, 0.0015);
  dotSights(b, u0 + 0.014, u1 - 0.026, ys + H + 0.002, 'glockBlack', 0.021);
  b.box(0.012, 0.008, 0.006, u1 - 0.026, ys + H * 0.92, 'glockBlack', 0, 0.001);
  b.tube(0.006, u1 - 0.01, u1 + 0.004, ys + H * 0.5, 'alloy', 0, 14); muzzleHole(b, u1 + 0.004, ys + H * 0.5, 0.0032);
  b.ext([[u0 + 0.002, fy + 0.002], [u1 - 0.008, fy + 0.002], [u1 - 0.014, fy - 0.013], [u0 + 0.112, fy - 0.0145], [u0 + 0.098, fy - 0.02], [u0 + 0.091, fy - 0.038], [u0 + 0.084, fy - 0.0415], [u0 + 0.045, fy - 0.038], [u0 + 0.036, fy - 0.014], [u0 + 0.002, fy - 0.01]], w * 1.02, 'fnFrame', 0, 0.0025,
    [[[u0 + 0.046, fy - 0.013], [u0 + 0.09, fy - 0.014], [u0 + 0.083, fy - 0.035], [u0 + 0.05, fy - 0.033]]]);
  b.box(0.0045, 0.018, 0.007, u0 + 0.061, fy - 0.021, 'fnPoly', 0, 0.0015, -0.2);
  b.ext([[u0 + 0.04, fy - 0.005], [u0 + 0.034, fy - 0.1], [u0 + 0.03, fy - 0.109], [u0 - 0.014, fy - 0.107], [u0 - 0.013, fy - 0.07], [u0 - 0.006, fy - 0.03], [u0 - 0.017, fy - 0.004], [u0 - 0.006, fy + 0.002]], w * 1.12, 'fnFrame', 0, 0.0045);
  for (let r = 0; r < 7; r++) b.box(0.032, 0.0045, w * 1.12 + 0.0018, u0 + 0.0125 - r * 0.0007, fy - 0.03 - r * 0.0095, 'fnPoly', 0, 0.001);
  b.box(0.05, 0.007, w * 1.14, u0 + 0.009, fy - 0.111, 'glockBlack', 0, 0.002);
  b.add(new THREE.CylinderGeometry(0.0045, 0.0045, w * 1.02 + 0.006, 14).rotateZ(Math.PI / 2), 'fnPoly', 0, fy - 0.005, -(u0 + 0.075)); // Sicherungsknopf vor dem Abzug
  b.box(0.0024, 0.0024, w * 1.02 + 0.0066, u0 + 0.075, fy - 0.005, 'dotR', 0, 0.0005);
  return pistolAnchors(b, u0, fy, { grip: V(u0 + 0.013, fy - 0.047), muzzle: V(u1 + 0.014, ys + H * 0.5), eject: V(u0 + L * 0.47, ys + H, 0.01) });
}

// Dual Elites: oben offener Schlitten mit freiliegendem Lauf, vernickelt, Holzgriffschalen
function berettaStyle(b) {
  const u0 = -0.047, L = 0.215, u1 = u0 + L, ys = 0.014, H = 0.031, w = 0.0275, fy = ys - 0.002, my = ys + H * 0.6;
  // hinterer Block, zwei schmale Holme, Brücke vorn
  b.prism([[-w / 2, 0], [w / 2, 0], [w / 2, H * 0.72], [w / 2 - 0.005, H], [-w / 2 + 0.005, H], [-w / 2, H * 0.72]], u0, u0 + 0.075, ys, 'nickel', 0.001);
  for (const x of [-1, 1]) b.ext([[u0 + 0.07, ys], [u1 - 0.01, ys], [u1 - 0.01, ys + H * 0.6], [u1 - 0.03, ys + H * 0.44], [u0 + 0.095, ys + H * 0.44], [u0 + 0.07, ys + H * 0.8]], 0.0052, 'nickel', x * (w / 2 - 0.0026), 0.0008);
  b.prism([[-w / 2, 0], [w / 2, 0], [w / 2, H * 0.62], [w / 2 - 0.006, H * 0.97], [-w / 2 + 0.006, H * 0.97], [-w / 2, H * 0.62]], u1 - 0.024, u1 - 0.008, ys, 'nickel', 0.001);
  b.tube(0.0078, u0 + 0.07, u1 + 0.006, my, 'chrome', 0, 18); muzzleHole(b, u1 + 0.006, my);
  b.box(0.05, 0.008, 0.013, u0 + 0.095, ys + 0.006, 'steel', 0, 0.001); // Verriegelung unter dem Lauf
  serrations(b, u0 + 0.008, ys + H * 0.38, H * 0.6, w, 7, 'nickel', 0.0048);
  dotSights(b, u0 + 0.01, u1 - 0.016, ys + H - 0.0006, 'glockBlack', 0.017, 'dotR');
  for (const x of [-1, 1]) b.box(0.016, 0.005, 0.005, u0 + 0.018, ys + H * 0.6, 'steel', x * (w / 2 + 0.0018), 0.0015, -0.25); // Sicherungsflügel
  b.ext([[u0 + 0.002, fy + 0.002], [u1 - 0.014, fy + 0.002], [u1 - 0.02, fy - 0.009], [u0 + 0.093, fy - 0.0125], [u0 + 0.092, fy - 0.03], [u0 + 0.095, fy - 0.037], [u0 + 0.086, fy - 0.039], [u0 + 0.052, fy - 0.0385], [u0 + 0.041, fy - 0.03], [u0 + 0.036, fy - 0.012], [u0 + 0.002, fy - 0.01]], w * 0.9, 'nickel', 0, 0.0016,
    [[[u0 + 0.044, fy - 0.012], [u0 + 0.086, fy - 0.0125], [u0 + 0.0855, fy - 0.0325], [u0 + 0.055, fy - 0.033], [u0 + 0.047, fy - 0.027]]]);
  b.box(0.0045, 0.018, 0.006, u0 + 0.061, fy - 0.02, 'steel', 0, 0.0015, -0.35);
  b.ext([[u0 + 0.038, fy - 0.005], [u0 + 0.031, fy - 0.045], [u0 + 0.031, fy - 0.102], [u0 - 0.012, fy - 0.104], [u0 - 0.013, fy - 0.075], [u0 - 0.003, fy - 0.028], [u0 - 0.015, fy - 0.003], [u0 - 0.004, fy + 0.002]], w * 0.96, 'nickel', 0, 0.003);
  b.ext([[u0 + 0.027, fy - 0.015], [u0 + 0.026, fy - 0.097], [u0 - 0.008, fy - 0.098], [u0 - 0.009, fy - 0.074], [u0 + 0.002, fy - 0.028], [u0 + 0.005, fy - 0.015]], w * 1.16, 'wood', 0, 0.004);
  for (const [u, y] of [[0.016, -0.025], [0.004, -0.088]]) b.add(new THREE.CylinderGeometry(0.0028, 0.0028, w * 1.16 + 0.0016, 10).rotateZ(Math.PI / 2), 'brass', 0, fy + y, -(u0 + u));
  b.add(new THREE.TorusGeometry(0.0042, 0.0018, 8, 16).rotateY(Math.PI / 2), 'steel', 0, ys + H * 0.66, -(u0 - 0.006)); // Ringhahn
  b.box(0.006, 0.014, 0.006, u0 - 0.002, ys + H * 0.36, 'steel', 0, 0.0015, 0.45);
  return pistolAnchors(b, u0, fy, { muzzle: V(u1 + 0.016, my), eject: V(u0 + L * 0.45, ys + H, 0.01) });
}

// Deagle: wuchtig, silbern, dreieckiger Querschnitt mit Laufschiene, schwarze Gummigriffe
function deagle(b) {
  const u0 = -0.052, L = 0.262, u1 = u0 + L, ys = 0.016, H = 0.046, w = 0.034, fy = ys - 0.002;
  const sec = (k, h) => [[-w / 2 * k, 0], [w / 2 * k, 0], [w / 2 * k, h * 0.42], [0.0075, h], [-0.0075, h], [-w / 2 * k, h * 0.42]];
  // hinterer Verschluss (hoch), davor feststehender Lauf mit Absatz
  b.prism(sec(1, H), u0, u0 + 0.112, ys, 'deagleSteel', 0.0012);
  b.prism(sec(0.97, H - 0.002), u0 + 0.1135, u1, ys, 'deagleSteel', 0.0012);
  b.box(0.0016, H * 0.8, w * 0.7, u0 + 0.1127, ys + H * 0.4, 'rubber', 0, 0.0005); // Fuge
  b.box(L * 0.52, 0.005, 0.0105, u1 - L * 0.27, ys + H + 0.0015, 'deagleSteel', 0, 0.0008);
  for (let i = 0; i < 12; i++) b.box(0.0035, 0.0025, 0.0125, u1 - 0.014 - i * 0.0105, ys + H + 0.0042, 'deagleSteel', 0, 0.0005); // Schienenstege
  serrations(b, u0 + 0.009, ys + H * 0.24, H * 0.42, w, 8, 'deagleSteel', 0.0058);
  b.box(0.044, 0.016, w * 0.42, u0 + 0.078, ys + H * 0.72, 'steel', w * 0.13, 0.002, 0);
  dotSights(b, u0 + 0.014, u1 - 0.012, ys + H + 0.003, 'glockBlack', 0.021);
  const my = ys + H * 0.5;
  b.tube(0.0098, u1 - 0.004, u1 + 0.002, my, 'steel', 0, 18); muzzleHole(b, u1 + 0.002, my, 0.0072);
  b.tube(0.0045, u1 - 0.004, u1 + 0.001, ys + 0.0065, 'steel', 0, 12);
  for (const x of [-1, 1]) b.box(0.02, 0.008, 0.005, u0 + 0.018, ys + H * 0.34, 'steel', x * (w / 2 + 0.0018), 0.002, 0.2); // Sicherung
  b.ext([[u0 + 0.004, fy + 0.002], [u1 - 0.03, fy + 0.002], [u1 - 0.036, fy - 0.013], [u0 + 0.104, fy - 0.0155], [u0 + 0.101, fy - 0.042], [u0 + 0.094, fy - 0.046], [u0 + 0.054, fy - 0.043], [u0 + 0.047, fy - 0.014], [u0 + 0.004, fy - 0.011]], w * 0.9, 'deagleSteel', 0, 0.002,
    [[[u0 + 0.056, fy - 0.0145], [u0 + 0.095, fy - 0.0155], [u0 + 0.0925, fy - 0.0385], [u0 + 0.061, fy - 0.037]]]);
  b.box(0.005, 0.021, 0.008, u0 + 0.071, fy - 0.023, 'steel', 0, 0.0015, -0.3);
  b.ext([[u0 + 0.05, fy - 0.006], [u0 + 0.041, fy - 0.108], [u0 + 0.036, fy - 0.117], [u0 - 0.015, fy - 0.116], [u0 - 0.015, fy - 0.085], [u0 - 0.001, fy - 0.032], [u0 - 0.01, fy - 0.006], [u0, fy + 0.002]], w * 0.98, 'rubber', 0, 0.007);
  for (let i = 0; i < 9; i++) b.box(0.036, 0.0028, w * 0.98 + 0.002, u0 + 0.018 - i * 0.0014, fy - 0.026 - i * 0.0088, 'rubber', 0, 0.001, -0.15);
  b.add(new THREE.CylinderGeometry(0.0055, 0.0055, w * 0.98 + 0.0028, 16).rotateZ(Math.PI / 2), 'deagleSteel', 0, fy - 0.058, -(u0 + 0.015)); // Medaillon
  b.box(0.052, 0.008, w * 1.12, u0 + 0.011, fy - 0.12, 'deagleSteel', 0, 0.002);
  b.box(0.009, 0.022, 0.011, u0 - 0.004, ys + H * 0.34, 'steel', 0, 0.002, 0.5); // Hahn
  return pistolAnchors(b, u0, fy, { grip: V(u0 + 0.017, fy - 0.05), fore: V(u0 + 0.011, fy - 0.066, -0.014), muzzle: V(u1 + 0.014, my), eject: V(u0 + 0.078, ys + H, 0.012), gripAngle: 0.25 });
}

// ---------------- Gewehre ----------------
function akReceiver(b, wood, galil = false) {
  // Gehäuse
  b.ext([[-0.12, 0.0], [0.2, 0.0], [0.2, 0.05], [0.17, 0.062], [-0.08, 0.064], [-0.12, 0.05]], 0.034, 'parker', 0, 0.002);
  b.ext([[-0.11, 0.052], [0.165, 0.058], [0.165, 0.07], [-0.06, 0.074], [-0.11, 0.066]], 0.03, 'parker', 0, 0.003); // Deckel
  b.box(0.12, 0.012, 0.002, 0.04, 0.048, 'steel', 0.0175, 0.001); // Auswurffenster
  b.box(0.09, 0.012, 0.004, 0.0, 0.034, 'steel', 0.0185, 0.002); // Sicherungshebel
  for (let i = 0; i < 4; i++) b.box(0.004, 0.003, 0.0362, -0.09 + i * 0.006, 0.006, 'steel', 0, 0.001);
  // Abzugsbügel
  b.ext([[0.0, 0.002], [0.075, 0.002], [0.075, -0.004], [0.065, -0.03], [0.0, -0.03], [0.0, -0.025], [0.06, -0.025], [0.068, -0.004], [0.0, -0.004]], 0.008, 'steel', 0, 0.001);
  b.box(0.006, 0.02, 0.006, 0.04, -0.012, 'steel', 0, 0.001, -0.25);
  // Pistolengriff
  b.ext([[-0.04, 0.0], [0.0, 0.0], [-0.025, -0.1], [-0.04, -0.105], [-0.065, -0.1]], 0.03, wood ? 'wood' : 'polyLight', 0, 0.004);
  // Kimme / Visier
  b.box(0.05, 0.012, 0.026, 0.2, 0.07, 'parker', 0, 0.002);
  b.box(0.012, 0.012, 0.016, 0.2, 0.082, 'parker', 0, 0.002);
  // Vorderschaft unten + Handschutz oben
  if (galil) {
    b.ext([[0.19, -0.002], [0.42, 0.004], [0.42, 0.05], [0.19, 0.055]], 0.042, 'polyLight', 0, 0.006);
    for (let i = 0; i < 7; i++) b.box(0.012, 0.008, 0.002, 0.23 + i * 0.026, 0.03, 'poly', 0.0215, 0.001);
  } else {
    b.ext([[0.19, -0.005], [0.4, 0.002], [0.41, 0.012], [0.41, 0.042], [0.19, 0.05]], 0.046, wood ? 'wood' : 'polyLight', 0, 0.006);
    b.ext([[0.22, 0.056], [0.38, 0.058], [0.385, 0.072], [0.22, 0.078]], 0.03, wood ? 'wood' : 'polyLight', 0, 0.006);
    for (let i = 0; i < 3; i++) b.box(0.016, 0.01, 0.002, 0.25 + i * 0.05, 0.065, 'parker', 0.0155, 0.002);
  }
  b.tube(0.0085, 0.38, 0.47, 0.068, 'steel', 0, 12); // Gasrohr
  b.box(0.035, 0.035, 0.022, 0.46, 0.058, 'parker', 0, 0.004); // Gasblock
  b.tube(0.0105, 0.19, 0.6, 0.045, 'steel', 0, 16);
  b.box(0.015, 0.03, 0.016, 0.57, 0.062, 'parker', 0, 0.003); // Kornsockel
  b.box(0.004, 0.022, 0.003, 0.57, 0.082, 'parker', 0, 0.001);
  b.lathe([[0.6, 0], [0.6, 0.012], [0.65, 0.012], [0.655, 0.009], [0.655, 0]], 0.045, 'steel', 0, 14); // Mündungsbremse
  b.box(0.015, 0.004, 0.026, 0.63, 0.05, 'steel', 0, 0.001);
  // Spannhebel (beweglich)
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.012, 0.012, 0.022, 0.13, 0.052, 'steel', 0.025, 0.004);
  b.box(0.08, 0.006, 0.004, 0.09, 0.052, 'steel', 0.017, 0.001);
  b.into();
}
function ak(b, galil = false) {
  akReceiver(b, !galil, galil);
  const mag = b.sub('mag'); b.into(mag);
  b.curvedMag(0.125, 0.2, 0.058, 0.05, 0.62, 0.026, galil ? 'poly' : 'copper');
  b.into();
  // Schaft
  if (galil) {
    b.ext([[-0.12, 0.05], [-0.36, 0.045], [-0.38, 0.032], [-0.38, -0.012], [-0.36, -0.02], [-0.34, 0.02], [-0.14, 0.012], [-0.12, 0.0]], 0.012, 'steel', 0, 0.003);
    b.box(0.02, 0.07, 0.034, -0.37, 0.016, 'rubber', 0, 0.006);
    b.box(0.03, 0.04, 0.012, 0.2, 0.09, 'parker', 0, 0.003); // Tragegriff-Ansatz
  } else {
    b.ext([[-0.12, 0.054], [-0.42, 0.03], [-0.425, 0.03], [-0.425, -0.085], [-0.41, -0.09], [-0.12, -0.0], [-0.12, 0.04]], 0.036, 'wood', 0, 0.005);
    b.box(0.006, 0.12, 0.04, -0.43, -0.028, 'steel', 0, 0.002); // Schaftkappe
  }
  return b.done({
    grip: V(-0.03, -0.045), fore: V(0.31, 0.0), muzzle: V(0.66, 0.045), eject: V(0.04, 0.055, 0.02),
    magPos: V(0.17, -0.12), gripAngle: 0.35, foreKind: 'under', type: 'rifle',
  });
}
function arReceiver(b, mat = 'parker') {
  // Unteres Gehäuse
  b.ext([[-0.1, 0.0], [0.11, 0.0], [0.12, -0.01], [0.17, -0.01], [0.17, 0.034], [-0.1, 0.034]], 0.026, mat, 0, 0.002);
  // Magazinschacht
  b.ext([[0.1, 0.0], [0.17, 0.0], [0.17, -0.03], [0.1, -0.03]], 0.03, mat, 0, 0.002);
  // Oberes Gehäuse
  b.ext([[-0.1, 0.034], [0.2, 0.034], [0.2, 0.068], [-0.1, 0.068]], 0.028, mat, 0, 0.002);
  b.rail(-0.08, 0.19, 0.068, mat);
  b.box(0.07, 0.016, 0.002, 0.04, 0.05, 'steel', 0.0145, 0.001); // Auswurffenster
  b.box(0.018, 0.014, 0.012, -0.03, 0.05, 'steel', 0.017, 0.003); // Schließhilfe
  b.box(0.012, 0.01, 0.004, 0.0, 0.026, 'steel', -0.015, 0.002); // Sicherung
  // Abzugsbügel
  b.ext([[0.0, 0.0], [0.08, 0.0], [0.08, -0.006], [0.072, -0.03], [0.0, -0.03], [0.0, -0.025], [0.066, -0.025], [0.074, -0.006], [0.0, -0.006]], 0.008, mat, 0, 0.001);
  b.box(0.006, 0.02, 0.006, 0.04, -0.012, 'steel', 0, 0.001, -0.25);
  // Griff
  b.ext([[-0.035, 0.0], [0.0, 0.0], [-0.022, -0.095], [-0.035, -0.1], [-0.06, -0.095]], 0.03, 'poly', 0, 0.004);
  for (let i = 0; i < 4; i++) b.box(0.006, 0.004, 0.031, -0.004 - i * 0.006, -0.02 - i * 0.02, 'poly', 0, 0.001, -0.25);
  // Spannhebel hinten
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.02, 0.008, 0.03, -0.1, 0.064, mat, 0, 0.002);
  b.into();
}
function m4(b, sil) {
  arReceiver(b);
  // Handschutz mit Schienen
  b.ext([[0.2, 0.012], [0.44, 0.014], [0.44, 0.066], [0.2, 0.068]], 0.04, 'poly', 0, 0.008);
  b.rail(0.2, 0.44, 0.068);
  for (let i = 0; i < 6; i++) b.box(0.022, 0.012, 0.002, 0.23 + i * 0.035, 0.04, 'polyLight', 0.0205, 0.003);
  b.tube(0.0095, 0.44, 0.54, 0.045, 'steel', 0, 16);
  b.box(0.022, 0.05, 0.018, 0.5, 0.062, 'parker', 0, 0.003); // Kornträger
  b.box(0.012, 0.04, 0.004, 0.5, 0.09, 'parker', 0, 0.001);
  b.box(0.03, 0.02, 0.016, -0.065, 0.08, 'parker', 0, 0.003); // Klappvisier
  let mu;
  if (sil) { b.lathe([[0.54, 0], [0.54, 0.016], [0.545, 0.0175], [0.7, 0.0175], [0.705, 0.014], [0.705, 0]], 0.045, 'poly', 0, 20); mu = 0.71; }
  else { b.lathe([[0.54, 0], [0.54, 0.011], [0.585, 0.011], [0.59, 0.008], [0.59, 0]], 0.045, 'steel', 0, 12); for (let i = 0; i < 3; i++) b.box(0.012, 0.003, 0.024, 0.565, 0.045 + (i - 1) * 0.006, 'steel', 0, 0.001); mu = 0.6; }
  const mag = b.sub('mag'); b.into(mag);
  b.curvedMag(0.135, 0.17, 0.062, 0.058, 0.25, 0.022, 'alloy', -0.02);
  b.into();
  // Teleskopschaft
  b.tube(0.014, -0.1, -0.27, 0.042, 'poly', 0, 14);
  b.ext([[-0.2, 0.062], [-0.34, 0.058], [-0.35, 0.05], [-0.35, -0.03], [-0.33, -0.035], [-0.2, 0.012]], 0.036, 'poly', 0, 0.006);
  b.box(0.012, 0.1, 0.038, -0.35, 0.012, 'rubber', 0, 0.004);
  return b.done({ grip: V(-0.03, -0.045), fore: V(0.32, 0.01), muzzle: V(mu, 0.045), eject: V(0.04, 0.05, 0.018), magPos: V(0.18, -0.14), gripAngle: 0.35, foreKind: 'under', type: 'rifle' });
}
function sg552(b) {
  // Schweizer Sturmgewehr, kurz, Schiene mit Optik
  b.ext([[-0.12, -0.002], [0.2, -0.002], [0.2, 0.07], [-0.12, 0.07]], 0.034, 'poly', 0, 0.004);
  b.ext([[0.0, -0.002], [0.08, -0.002], [0.075, -0.03], [0.0, -0.03]], 0.008, 'poly', 0, 0.001, [[[0.006, -0.008], [0.068, -0.008], [0.064, -0.024], [0.006, -0.024]]]);
  b.ext([[-0.035, 0.0], [0.0, 0.0], [-0.022, -0.1], [-0.06, -0.1]], 0.032, 'poly', 0, 0.004);
  b.ext([[0.2, 0.004], [0.36, 0.01], [0.36, 0.06], [0.2, 0.066]], 0.044, 'polyLight', 0, 0.008);
  for (let i = 0; i < 5; i++) b.box(0.016, 0.03, 0.002, 0.22 + i * 0.028, 0.035, 'poly', 0.0225, 0.003);
  b.tube(0.0095, 0.36, 0.48, 0.045, 'steel', 0, 14);
  b.lathe([[0.48, 0], [0.48, 0.012], [0.52, 0.012], [0.525, 0], ], 0.045, 'steel', 0, 12);
  b.rail(-0.08, 0.16, 0.07);
  b.ring(-0.04, 0.105, 0.016); b.ring(0.08, 0.105, 0.016);
  b.scope(-0.09, 0.14, 0.105, 0.016, 0.022, 0.02);
  const mag = b.sub('mag'); b.into(mag);
  b.curvedMag(0.13, 0.17, 0.06, 0.055, 0.3, 0.024, 'tan');
  b.into();
  // Klappschaft
  b.ext([[-0.12, 0.06], [-0.35, 0.05], [-0.36, 0.035], [-0.36, -0.04], [-0.345, -0.045], [-0.3, 0.0], [-0.14, 0.01], [-0.12, 0.0]], 0.032, 'poly', 0, 0.005, [[[-0.17, 0.04], [-0.3, 0.035], [-0.29, 0.012], [-0.17, 0.02]]]);
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.014, 0.012, 0.028, 0.12, 0.05, 'steel', 0.028, 0.004);
  b.into();
  return b.done({ grip: V(-0.03, -0.045), fore: V(0.28, 0.005), muzzle: V(0.53, 0.045), eject: V(0.04, 0.05, 0.02), magPos: V(0.17, -0.12), gripAngle: 0.35, foreKind: 'under', type: 'rifle', scopeY: 0.105 });
}
function g3like(b, sg550) {
  const mat = sg550 ? 'olive' : 'parker';
  b.ext([[-0.14, 0.0], [0.24, 0.0], [0.24, 0.066], [-0.14, 0.066]], 0.034, mat, 0, 0.003);
  for (let i = 0; i < 2; i++) b.box(0.34, 0.004, 0.002, 0.05, 0.02 + i * 0.03, 'steel', 0.0172, 0.001);
  b.ext([[0.0, 0.0], [0.08, 0.0], [0.075, -0.03], [0.0, -0.03]], 0.008, mat, 0, 0.001, [[[0.006, -0.006], [0.068, -0.006], [0.064, -0.024], [0.006, -0.024]]]);
  b.ext([[-0.035, 0.0], [0.0, 0.0], [-0.022, -0.1], [-0.06, -0.1]], 0.032, sg550 ? 'olive' : 'poly', 0, 0.004);
  b.ext([[0.24, 0.004], [0.48, 0.012], [0.48, 0.058], [0.24, 0.066]], 0.048, sg550 ? 'olive' : 'poly', 0, 0.01);
  for (let i = 0; i < 8; i++) b.box(0.01, 0.022, 0.002, 0.26 + i * 0.026, 0.035, 'poly', 0.0245, 0.003);
  b.tube(0.011, 0.48, 0.72, 0.045, 'steel', 0, 16);
  b.lathe([[0.72, 0], [0.72, 0.014], [0.78, 0.014], [0.785, 0]], 0.045, 'steel', 0, 14);
  for (let i = 0; i < 4; i++) b.box(0.03, 0.003, 0.03, 0.75, 0.035 + i * 0.006, 'steel', 0, 0.001);
  // Zweibein (eingeklappt)
  b.box(0.18, 0.008, 0.006, 0.6, 0.025, 'steel', 0.012, 0.002); b.box(0.18, 0.008, 0.006, 0.6, 0.025, 'steel', -0.012, 0.002);
  b.rail(-0.1, 0.18, 0.066);
  b.ring(-0.06, 0.108, 0.017); b.ring(0.1, 0.108, 0.017);
  b.scope(-0.11, 0.18, 0.108, 0.0165, 0.027, 0.021);
  const mag = b.sub('mag'); b.into(mag);
  if (sg550) b.curvedMag(0.15, 0.13, 0.06, 0.056, 0.2, 0.024, 'tan');
  else b.curvedMag(0.15, 0.1, 0.06, 0.058, 0.05, 0.026, 'parker', 0, false);
  b.into();
  // Präzisionsschaft mit Wangenauflage
  b.ext([[-0.14, 0.066], [-0.24, 0.09], [-0.4, 0.088], [-0.43, 0.07], [-0.43, -0.06], [-0.41, -0.07], [-0.36, -0.03], [-0.25, -0.03], [-0.2, 0.0], [-0.14, 0.0]], 0.038, sg550 ? 'olive' : 'poly', 0, 0.006,
    [[[-0.25, -0.018], [-0.34, -0.018], [-0.36, -0.002], [-0.3, 0.02], [-0.25, 0.02]]]);
  b.box(0.012, 0.14, 0.04, -0.435, 0.01, 'rubber', 0, 0.004);
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.016, 0.014, 0.03, 0.2, 0.055, 'steel', -0.03, 0.005);
  b.into();
  return b.done({ grip: V(-0.03, -0.045), fore: V(0.35, 0.005), muzzle: V(0.79, 0.045), eject: V(0.05, 0.05, 0.02), magPos: V(0.19, -0.11), gripAngle: 0.35, foreKind: 'under', type: 'sniper', scopeY: 0.108 });
}
function boltRifle(b, awp) {
  const stockMat = awp ? 'green' : 'poly';
  // Schaft (Chassis) aus einem Stück
  if (awp) {
    b.ext([[0.36, 0.0], [0.36, 0.04], [-0.12, 0.045], [-0.2, 0.08], [-0.44, 0.08], [-0.47, 0.06], [-0.47, -0.08], [-0.44, -0.09], [-0.36, -0.03], [-0.16, -0.03], [-0.1, -0.11], [-0.05, -0.11], [-0.06, -0.03], [-0.0, -0.01], [0.08, -0.015], [0.08, -0.002]], 0.05, stockMat, 0, 0.008,
      [[[-0.2, -0.015], [-0.34, -0.015], [-0.38, 0.02], [-0.36, 0.05], [-0.2, 0.05]], [[-0.04, -0.015], [-0.085, -0.02], [-0.07, -0.085], [-0.055, -0.085]]]);
    b.box(0.014, 0.17, 0.05, -0.475, -0.005, 'rubber', 0, 0.004);
  } else {
    b.ext([[0.4, 0.004], [0.4, 0.035], [-0.1, 0.042], [-0.18, 0.05], [-0.42, 0.045], [-0.43, 0.035], [-0.43, -0.07], [-0.41, -0.075], [-0.12, -0.02], [-0.07, -0.08], [-0.04, -0.085], [-0.04, -0.02], [0.08, -0.01], [0.08, 0.004]], 0.04, stockMat, 0, 0.007);
    b.box(0.012, 0.12, 0.04, -0.435, -0.015, 'rubber', 0, 0.004);
  }
  // Abzugsbügel
  b.ext([[0.0, -0.005], [0.07, -0.005], [0.065, -0.032], [0.005, -0.032]], 0.008, 'steel', 0, 0.001, [[[0.008, -0.009], [0.06, -0.009], [0.057, -0.027], [0.009, -0.027]]]);
  b.box(0.005, 0.02, 0.006, 0.035, -0.015, 'steel', 0, 0.001, -0.25);
  // System
  b.tube(0.016, -0.1, 0.18, 0.05, 'blued', 0, 18);
  const L = awp ? 0.74 : 0.68;
  b.lathe([[0.18, 0], [0.18, 0.013], [0.3, 0.011], [L, 0.0085], [L, 0]], 0.05, 'blued', 0, 16);
  if (awp) { b.lathe([[L, 0], [L, 0.014], [L + 0.06, 0.014], [L + 0.065, 0]], 0.05, 'blued', 0, 16); for (let i = 0; i < 3; i++) b.box(0.008, 0.003, 0.03, L + 0.015 + i * 0.016, 0.05, 'steel', 0, 0.001); }
  b.ring(-0.05, 0.1, 0.019, 'blued', 0.035); b.ring(0.11, 0.1, 0.019, 'blued', 0.035);
  b.scope(-0.12, awp ? 0.24 : 0.2, 0.1, 0.017, awp ? 0.03 : 0.025, 0.022);
  const mag = b.sub('mag'); b.into(mag);
  b.box(0.07, 0.03, 0.03, 0.12, -0.01, 'steel', 0, 0.003);
  b.into();
  // Kammerstängel (beweglich)
  const bolt = b.sub('bolt'); b.into(bolt);
  bolt.position.set(0.016, 0.05, 0.05);
  b.add(new THREE.CylinderGeometry(0.004, 0.004, 0.06, 8), 'steel', 0.03, -0.02, 0, 0, 0, Math.PI / 2 + 0.5);
  b.add(new THREE.SphereGeometry(0.009, 10, 8), 'steel', 0.056, -0.034, 0);
  b.into();
  return b.done({
    grip: V(-0.07, -0.05), fore: V(0.24, -0.005), muzzle: V(L + (awp ? 0.07 : 0.01), 0.05), eject: V(0.06, 0.06, 0.02),
    magPos: V(0.12, -0.1), gripAngle: 0.45, foreKind: 'under', type: 'sniper', scopeY: 0.1, boltAction: true,
  });
}
function famas(b) {
  // Bullpup mit langem Tragegriff
  b.ext([[-0.32, -0.02], [-0.32, 0.06], [0.24, 0.066], [0.3, 0.05], [0.3, 0.0], [0.1, -0.015], [0.08, -0.02]], 0.044, 'polyLight', 0, 0.008);
  b.ext([[-0.24, 0.062], [-0.22, 0.12], [0.18, 0.12], [0.22, 0.066], [0.17, 0.066], [0.15, 0.1], [-0.19, 0.1], [-0.2, 0.064]], 0.018, 'poly', 0, 0.004);
  b.ext([[0.0, -0.012], [0.08, -0.018], [0.075, -0.045], [0.0, -0.045]], 0.008, 'poly', 0, 0.001, [[[0.008, -0.018], [0.068, -0.022], [0.065, -0.04], [0.008, -0.04]]]);
  b.ext([[-0.035, -0.01], [0.0, -0.01], [-0.022, -0.11], [-0.06, -0.11]], 0.032, 'poly', 0, 0.004);
  b.tube(0.01, 0.3, 0.46, 0.035, 'steel', 0, 14);
  b.lathe([[0.46, 0], [0.46, 0.012], [0.5, 0.012], [0.505, 0]], 0.035, 'steel', 0, 12);
  b.box(0.12, 0.006, 0.006, 0.32, 0.03, 'steel', 0.012, 0.002); b.box(0.12, 0.006, 0.006, 0.32, 0.03, 'steel', -0.012, 0.002);
  b.box(0.06, 0.012, 0.06, -0.3, -0.04, 'rubber', 0, 0.004);
  const mag = b.sub('mag'); b.into(mag);
  b.curvedMag(-0.16, 0.12, 0.06, 0.058, 0.1, 0.022, 'alloy', -0.015);
  b.into();
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.03, 0.012, 0.012, 0.13, 0.11, 'steel', 0, 0.003);
  b.into();
  return b.done({ grip: V(-0.03, -0.055), fore: V(0.2, -0.01), muzzle: V(0.51, 0.035), eject: V(-0.15, 0.04, 0.025), magPos: V(-0.12, -0.12), gripAngle: 0.35, foreKind: 'under', type: 'rifle', sightY: 0.125 });
}
function aug(b) {
  // Bullpup mit integrierter Optik, olivfarben
  b.ext([[-0.36, -0.035], [-0.36, 0.05], [-0.1, 0.06], [0.14, 0.06], [0.16, 0.045], [0.16, -0.005], [0.1, -0.012], [0.03, -0.012], [0.02, -0.09], [-0.03, -0.11], [-0.09, -0.11], [-0.07, -0.02], [-0.1, -0.035]], 0.05, 'olive', 0, 0.01,
    [[[0.0, -0.012], [-0.06, -0.012], [-0.075, -0.095], [-0.035, -0.095], [0.005, -0.075]]]);
  b.box(0.012, 0.09, 0.05, -0.365, 0.005, 'rubber', 0, 0.004);
  b.tube(0.011, 0.16, 0.42, 0.03, 'steel', 0, 14);
  b.lathe([[0.42, 0], [0.42, 0.013], [0.47, 0.013], [0.475, 0]], 0.03, 'steel', 0, 12);
  // Vertikalgriff
  b.ext([[0.2, 0.02], [0.24, 0.02], [0.235, -0.07], [0.205, -0.07]], 0.028, 'olive', 0, 0.006);
  b.box(0.05, 0.02, 0.04, 0.22, 0.02, 'olive', 0, 0.006);
  // Optik mit Tragegriff
  b.ext([[-0.14, 0.06], [-0.12, 0.085], [0.06, 0.085], [0.09, 0.06]], 0.028, 'olive', 0, 0.004);
  b.scope(-0.16, 0.1, 0.1, 0.016, 0.022, 0.02, 'olive');
  const mag = b.sub('mag'); b.into(mag);
  b.curvedMag(-0.2, 0.13, 0.058, 0.055, 0.2, 0.024, b.M.lens, -0.02);
  b.into();
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.012, 0.012, 0.01, 0.0, 0.04, 'steel', -0.03, 0.003);
  b.into();
  return b.done({ grip: V(-0.035, -0.05), fore: V(0.22, -0.035), muzzle: V(0.48, 0.03), eject: V(-0.25, 0.03, 0.03), magPos: V(-0.18, -0.13), gripAngle: 0.3, foreKind: 'vertical', type: 'rifle', scopeY: 0.1 });
}
function m249(b) {
  b.ext([[-0.12, -0.02], [0.24, -0.02], [0.24, 0.07], [-0.12, 0.07]], 0.05, 'parker', 0, 0.004);
  b.ext([[-0.11, 0.07], [0.16, 0.07], [0.15, 0.09], [-0.1, 0.092]], 0.048, 'parker', 0, 0.004); // Deckel
  b.rail(-0.08, 0.14, 0.092);
  b.ext([[0.0, -0.02], [0.08, -0.02], [0.075, -0.05], [0.0, -0.05]], 0.01, 'parker', 0, 0.001, [[[0.008, -0.026], [0.068, -0.026], [0.064, -0.044], [0.008, -0.044]]]);
  b.ext([[-0.035, -0.02], [0.0, -0.02], [-0.022, -0.12], [-0.06, -0.12]], 0.034, 'poly', 0, 0.004);
  b.ext([[0.24, -0.005], [0.46, 0.0], [0.46, 0.05], [0.24, 0.055]], 0.06, 'poly', 0, 0.01);
  for (let i = 0; i < 6; i++) b.box(0.016, 0.03, 0.003, 0.27 + i * 0.032, 0.025, 'polyLight', 0.03, 0.004);
  b.tube(0.012, 0.46, 0.78, 0.04, 'steel', 0, 16);
  b.tube(0.008, 0.46, 0.62, 0.018, 'steel', 0, 10);
  b.lathe([[0.78, 0], [0.78, 0.014], [0.83, 0.014], [0.835, 0]], 0.04, 'steel', 0, 14);
  b.box(0.04, 0.05, 0.03, 0.66, 0.07, 'parker', 0, 0.004);
  b.box(0.02, 0.012, 0.012, 0.25, 0.1, 'steel', 0, 0.003);
  // Zweibein
  b.box(0.2, 0.01, 0.008, 0.66, 0.0, 'steel', 0.014, 0.002); b.box(0.2, 0.01, 0.008, 0.66, 0.0, 'steel', -0.014, 0.002);
  // Tragegriff
  b.ext([[0.36, 0.06], [0.37, 0.13], [0.44, 0.13], [0.45, 0.06]], 0.014, 'poly', 0, 0.003, [[[0.38, 0.07], [0.385, 0.115], [0.425, 0.115], [0.43, 0.07]]]);
  // Munitionskasten (Magazin)
  const mag = b.sub('mag'); b.into(mag);
  b.box(0.11, 0.11, 0.09, 0.1, -0.08, 'olive', -0.01, 0.01);
  b.box(0.05, 0.012, 0.01, 0.1, -0.06, 'tan', -0.056, 0.002);
  const belt = [];
  for (let i = 0; i < 6; i++) { const g = new THREE.CylinderGeometry(0.0035, 0.0035, 0.03, 6); g.rotateZ(Math.PI / 2); g.translate(-0.035 + i * 0.002, -0.02 + i * 0.008, -(0.08 + i * 0.008)); belt.push(g); }
  b.add(mergeGeometries(belt), 'brass');
  b.into();
  b.ext([[-0.12, 0.06], [-0.4, 0.04], [-0.41, 0.03], [-0.41, -0.06], [-0.39, -0.07], [-0.12, -0.02]], 0.044, 'poly', 0, 0.006);
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.02, 0.014, 0.03, 0.16, 0.04, 'steel', 0.036, 0.004);
  b.into();
  return b.done({ grip: V(-0.03, -0.065), fore: V(0.34, -0.005), muzzle: V(0.84, 0.04), eject: V(0.05, 0.0, 0.03), magPos: V(0.1, -0.15), gripAngle: 0.35, foreKind: 'under', type: 'mg' });
}

// ---------------- Maschinenpistolen ----------------
function mp5(b) {
  b.ext([[-0.12, 0.0], [0.18, 0.0], [0.2, 0.018], [0.2, 0.05], [-0.12, 0.058]], 0.034, 'parker', 0, 0.004);
  b.box(0.3, 0.008, 0.002, 0.03, 0.04, 'steel', 0.0172, 0.001);
  b.box(0.12, 0.01, 0.024, 0.0, 0.065, 'parker', 0, 0.003); // Diopter-Schiene
  b.tube(0.012, -0.08, -0.06, 0.07, 'parker', 0, 14);
  b.ext([[0.0, 0.0], [0.07, 0.0], [0.065, -0.025], [0.0, -0.025]], 0.008, 'poly', 0, 0.001, [[[0.006, -0.005], [0.06, -0.005], [0.057, -0.02], [0.006, -0.02]]]);
  b.ext([[-0.04, 0.0], [0.0, 0.0], [-0.025, -0.095], [-0.065, -0.095]], 0.032, 'poly', 0, 0.005);
  // schlanker Handschutz
  b.ext([[0.2, 0.002], [0.36, 0.01], [0.37, 0.022], [0.37, 0.046], [0.2, 0.05]], 0.044, 'poly', 0, 0.012);
  b.tube(0.008, 0.37, 0.41, 0.035, 'steel', 0, 12);
  b.lathe([[0.41, 0], [0.41, 0.011], [0.43, 0.011], [0.43, 0]], 0.035, 'steel', 0, 12);
  b.ring(0.39, 0.06, 0.012, 'parker', 0.02);
  const mag = b.sub('mag'); b.into(mag);
  b.curvedMag(0.11, 0.17, 0.034, 0.032, 0.5, 0.022, 'alloy', 0.0);
  b.into();
  // Schulterstütze
  b.ext([[-0.12, 0.05], [-0.33, 0.045], [-0.34, 0.03], [-0.34, -0.05], [-0.32, -0.055], [-0.28, 0.0], [-0.14, 0.01], [-0.12, 0.0]], 0.034, 'poly', 0, 0.006, [[[-0.16, 0.035], [-0.28, 0.032], [-0.26, 0.018], [-0.16, 0.022]]]);
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.014, 0.016, 0.03, 0.27, 0.06, 'steel', -0.012, 0.004);
  b.into();
  return b.done({ grip: V(-0.035, -0.045), fore: V(0.28, 0.0), muzzle: V(0.44, 0.035), eject: V(0.06, 0.045, 0.02), magPos: V(0.14, -0.12), gripAngle: 0.35, foreKind: 'under', type: 'smg' });
}
function ump(b) {
  b.ext([[-0.12, -0.01], [0.22, -0.01], [0.26, 0.01], [0.26, 0.06], [-0.12, 0.066]], 0.042, 'poly', 0, 0.006);
  b.rail(-0.06, 0.2, 0.066);
  b.ext([[0.0, -0.01], [0.075, -0.01], [0.07, -0.035], [0.0, -0.035]], 0.008, 'poly', 0, 0.001, [[[0.006, -0.014], [0.064, -0.014], [0.061, -0.03], [0.006, -0.03]]]);
  b.ext([[-0.04, -0.01], [0.0, -0.01], [-0.025, -0.1], [-0.065, -0.1]], 0.034, 'poly', 0, 0.005);
  for (let i = 0; i < 4; i++) b.box(0.03, 0.01, 0.002, 0.18 - i * 0.04, 0.03, 'polyLight', 0.0212, 0.003);
  b.tube(0.009, 0.26, 0.31, 0.035, 'steel', 0, 12);
  b.lathe([[0.31, 0], [0.31, 0.012], [0.33, 0.012], [0.33, 0]], 0.035, 'steel', 0, 12);
  const mag = b.sub('mag'); b.into(mag);
  b.ext([[0.1, -0.01], [0.15, -0.01], [0.15, -0.17], [0.105, -0.17]], 0.024, 'poly', 0, 0.003);
  b.into();
  b.ext([[-0.12, 0.05], [-0.32, 0.045], [-0.33, 0.035], [-0.33, -0.04], [-0.31, -0.045], [-0.15, 0.0], [-0.12, 0.0]], 0.03, 'poly', 0, 0.005, [[[-0.16, 0.034], [-0.29, 0.03], [-0.28, 0.008], [-0.17, 0.012]]]);
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.016, 0.014, 0.03, 0.22, 0.05, 'poly', -0.014, 0.004);
  b.into();
  return b.done({ grip: V(-0.035, -0.05), fore: V(0.2, -0.01), muzzle: V(0.34, 0.035), eject: V(0.05, 0.05, 0.02), magPos: V(0.13, -0.13), gripAngle: 0.35, foreKind: 'under', type: 'smg' });
}
function p90(b) {
  // Kompakt-Bullpup mit Daumenloch, Magazin oben
  b.ext([[-0.3, -0.06], [-0.3, 0.05], [-0.25, 0.065], [0.12, 0.065], [0.18, 0.04], [0.2, 0.0], [0.18, -0.02], [0.14, -0.03], [0.08, -0.1], [0.04, -0.105], [0.02, -0.04], [-0.06, -0.04], [-0.1, -0.11], [-0.14, -0.11], [-0.16, -0.06]], 0.056, 'poly', 0, 0.012,
    [[[0.12, -0.03], [0.075, -0.088], [0.05, -0.088], [0.04, -0.035]], [[-0.07, -0.045], [-0.1, -0.095], [-0.13, -0.095], [-0.12, -0.05]]]);
  b.tube(0.009, 0.2, 0.25, 0.02, 'steel', 0, 12);
  b.box(0.07, 0.014, 0.02, 0.05, 0.075, 'poly', 0, 0.004); // Visier
  b.box(0.02, 0.012, 0.018, 0.05, 0.09, b.M.lens, 0, 0.003);
  const mag = b.sub('mag'); b.into(mag);
  b.box(0.3, 0.018, 0.05, -0.05, 0.072, new THREE.MeshStandardMaterial({ color: 0x9aa0a4, transparent: true, opacity: 0.55, roughness: 0.1, metalness: 0.2 }), 0, 0.006);
  b.into();
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.012, 0.01, 0.01, 0.0, 0.03, 'steel', 0.03, 0.003);
  b.into();
  return b.done({ grip: V(-0.11, -0.07), fore: V(0.07, -0.06), muzzle: V(0.26, 0.02), eject: V(-0.2, -0.06, 0.0), magPos: V(-0.05, 0.12), gripAngle: 0.25, foreKind: 'pistol2', type: 'smg' });
}
function mac10(b) {
  b.ext([[-0.08, -0.01], [0.17, -0.01], [0.17, 0.06], [-0.08, 0.06]], 0.046, 'parker', 0, 0.003);
  b.box(0.2, 0.003, 0.002, 0.045, 0.03, 'steel', 0.0232, 0.001);
  b.box(0.05, 0.016, 0.016, 0.04, 0.066, 'steel', 0, 0.003);
  b.tube(0.008, 0.17, 0.22, 0.035, 'steel', 0, 12);
  b.ext([[0.07, -0.01], [0.12, -0.01], [0.12, -0.03], [0.07, -0.035]], 0.006, 'steel', 0, 0.001, [[[0.075, -0.014], [0.115, -0.014], [0.115, -0.026], [0.077, -0.029]]]);
  // Griff = Magazinschacht
  b.ext([[-0.0, -0.01], [0.05, -0.01], [0.04, -0.11], [-0.01, -0.11]], 0.034, 'poly', 0, 0.004);
  const mag = b.sub('mag'); b.into(mag);
  b.ext([[0.003, -0.11], [0.04, -0.11], [0.036, -0.18], [0.0, -0.18]], 0.024, 'steel', 0, 0.002);
  b.into();
  // Riemenschlaufe
  b.ext([[0.15, 0.0], [0.19, -0.04], [0.18, -0.048], [0.14, -0.01]], 0.01, 'steel', 0, 0.001);
  b.box(0.01, 0.02, 0.01, -0.07, 0.07, 'steel', 0, 0.002);
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.012, 0.012, 0.012, 0.08, 0.07, 'steel', 0, 0.003);
  b.into();
  return b.done({ grip: V(0.02, -0.06), fore: V(0.15, -0.045), muzzle: V(0.23, 0.035), eject: V(0.05, 0.05, 0.025), magPos: V(0.02, -0.2), gripAngle: 0.1, foreKind: 'strap', type: 'smg' });
}
function tmp(b) {
  b.ext([[-0.06, -0.01], [0.16, -0.01], [0.18, 0.01], [0.18, 0.055], [-0.06, 0.058]], 0.042, 'poly', 0, 0.006);
  b.box(0.18, 0.01, 0.02, 0.05, 0.064, 'polyLight', 0, 0.003);
  b.ext([[0.0, -0.01], [0.06, -0.01], [0.055, -0.03], [0.0, -0.03]], 0.008, 'poly', 0, 0.001, [[[0.005, -0.014], [0.05, -0.014], [0.048, -0.026], [0.005, -0.026]]]);
  b.ext([[-0.0, -0.01], [0.045, -0.01], [0.035, -0.105], [-0.012, -0.105]], 0.032, 'poly', 0, 0.004);
  const mag = b.sub('mag'); b.into(mag);
  b.ext([[0.002, -0.105], [0.035, -0.105], [0.03, -0.17], [-0.002, -0.17]], 0.024, 'poly', 0, 0.002);
  b.into();
  // vorderer Griff
  b.ext([[0.12, -0.01], [0.155, -0.01], [0.15, -0.08], [0.125, -0.08]], 0.028, 'poly', 0, 0.006);
  // Schalldämpfer
  b.lathe([[0.18, 0], [0.18, 0.016], [0.185, 0.018], [0.33, 0.018], [0.335, 0.012], [0.335, 0]], 0.032, 'poly', 0, 20);
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.01, 0.01, 0.01, 0.0, 0.065, 'steel', 0, 0.003);
  b.into();
  return b.done({ grip: V(0.015, -0.055), fore: V(0.137, -0.05), muzzle: V(0.34, 0.032), eject: V(0.06, 0.05, 0.02), magPos: V(0.02, -0.19), gripAngle: 0.15, foreKind: 'vertical', type: 'smg' });
}

// ---------------- Schrotflinten ----------------
function m3(b) {
  b.ext([[-0.12, -0.005], [0.12, -0.005], [0.12, 0.064], [-0.1, 0.066], [-0.12, 0.05]], 0.034, 'blued', 0, 0.004);
  b.box(0.08, 0.02, 0.002, 0.03, 0.045, 'steel', 0.0172, 0.001);
  b.ext([[0.0, -0.005], [0.075, -0.005], [0.07, -0.03], [0.0, -0.03]], 0.008, 'blued', 0, 0.001, [[[0.006, -0.009], [0.064, -0.009], [0.061, -0.025], [0.006, -0.025]]]);
  b.box(0.006, 0.02, 0.006, 0.035, -0.014, 'steel', 0, 0.001, -0.25);
  // Lauf + Röhrenmagazin
  b.tube(0.012, 0.12, 0.66, 0.045, 'blued', 0, 16);
  b.tube(0.011, 0.12, 0.58, 0.016, 'blued', 0, 14);
  b.box(0.012, 0.012, 0.03, 0.58, 0.03, 'blued', 0, 0.003);
  b.box(0.5, 0.006, 0.008, 0.38, 0.06, 'steel', 0, 0.002); // Laufschiene
  b.box(0.005, 0.008, 0.005, 0.655, 0.064, b.M.redDot, 0, 0.001); // Korn
  // Pumpe
  const pump = b.sub('pump'); b.into(pump);
  b.ext([[0.2, -0.004], [0.4, -0.004], [0.41, 0.004], [0.41, 0.032], [0.2, 0.036]], 0.05, 'poly', 0, 0.01);
  for (let i = 0; i < 9; i++) b.box(0.006, 0.026, 0.052, 0.225 + i * 0.019, 0.015, 'poly', 0, 0.002);
  b.into();
  // Griff + Schaft
  b.ext([[-0.12, 0.05], [-0.42, 0.032], [-0.43, 0.025], [-0.43, -0.09], [-0.41, -0.095], [-0.2, -0.03], [-0.13, -0.11], [-0.075, -0.11], [-0.06, -0.06], [-0.04, -0.005], [-0.12, -0.005]], 0.036, 'poly', 0, 0.005,
    [[[-0.075, -0.02], [-0.13, -0.025], [-0.155, -0.075], [-0.11, -0.085]]]);
  b.box(0.012, 0.13, 0.04, -0.435, -0.03, 'rubber', 0, 0.004);
  return b.done({ grip: V(-0.1, -0.055), fore: V(0.3, -0.006), muzzle: V(0.67, 0.045), eject: V(0.03, 0.05, 0.02), magPos: V(0.05, -0.04), gripAngle: 0.55, foreKind: 'pump', type: 'shotgun', pump: true });
}
function xm1014(b) {
  b.ext([[-0.12, -0.005], [0.14, -0.005], [0.14, 0.066], [-0.12, 0.066]], 0.036, 'parker', 0, 0.004);
  b.rail(-0.1, 0.12, 0.066);
  b.ext([[0.0, -0.005], [0.075, -0.005], [0.07, -0.03], [0.0, -0.03]], 0.008, 'parker', 0, 0.001, [[[0.006, -0.009], [0.064, -0.009], [0.061, -0.025], [0.006, -0.025]]]);
  b.ext([[-0.035, -0.005], [0.0, -0.005], [-0.022, -0.1], [-0.06, -0.1]], 0.032, 'poly', 0, 0.004);
  b.tube(0.012, 0.14, 0.64, 0.048, 'parker', 0, 16);
  b.tube(0.012, 0.14, 0.56, 0.018, 'parker', 0, 14);
  b.ext([[0.16, -0.008], [0.44, -0.008], [0.44, 0.064], [0.16, 0.064]], 0.05, 'poly', 0, 0.01);
  for (let i = 0; i < 5; i++) b.box(0.03, 0.016, 0.003, 0.19 + i * 0.05, 0.03, 'polyLight', 0.0255, 0.004);
  b.box(0.03, 0.02, 0.02, 0.62, 0.07, 'parker', 0, 0.003);
  b.tube(0.014, -0.12, -0.3, 0.035, 'poly', 0, 14);
  b.ext([[-0.2, 0.06], [-0.4, 0.05], [-0.41, 0.04], [-0.41, -0.07], [-0.39, -0.075], [-0.2, 0.0]], 0.036, 'poly', 0, 0.006, [[[-0.23, 0.04], [-0.36, 0.035], [-0.35, 0.0], [-0.23, 0.014]]]);
  b.box(0.012, 0.13, 0.04, -0.415, -0.01, 'rubber', 0, 0.004);
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.02, 0.012, 0.03, 0.08, 0.04, 'steel', 0.022, 0.004);
  b.into();
  return b.done({ grip: V(-0.03, -0.05), fore: V(0.3, -0.008), muzzle: V(0.65, 0.048), eject: V(0.04, 0.05, 0.02), magPos: V(0.05, -0.04), gripAngle: 0.35, foreKind: 'under', type: 'shotgun' });
}

// ---------------- Messer, Granaten, C4 ----------------
function knife(b) {
  b.ext([[0.0, -0.012], [0.16, -0.01], [0.2, 0.004], [0.17, 0.014], [0.12, 0.018], [0.0, 0.016]], 0.005, 'blade', 0, 0.0012);
  b.box(0.12, 0.003, 0.0055, 0.07, 0.016, 'steel', 0, 0.001); // Rücken
  for (let i = 0; i < 6; i++) b.box(0.004, 0.006, 0.0058, 0.05 + i * 0.008, 0.019, 'steel', 0, 0.001); // Sägezähne
  b.box(0.012, 0.05, 0.022, -0.006, 0.0, 'steel', 0, 0.003); // Parierstange
  b.lathe([[-0.012, 0], [-0.012, 0.014], [-0.03, 0.013], [-0.06, 0.0145], [-0.1, 0.014], [-0.115, 0.016], [-0.125, 0.012], [-0.125, 0]], 0, 'rubber', 0, 14);
  for (let i = 0; i < 6; i++) b.tube(0.0152, -0.025 - i * 0.013, -0.029 - i * 0.013, 0, 'rubber', 0, 14);
  b.tube(0.016, -0.125, -0.135, 0, 'steel', 0, 14);
  return b.done({ grip: V(-0.06, 0), fore: V(-0.06, 0), muzzle: V(0.2, 0), eject: V(0, 0), gripAngle: 0, foreKind: 'none', type: 'knife', knifeGrip: true });
}
function grenade(b, kind) {
  if (kind === 'he') {
    b.add(new THREE.SphereGeometry(0.034, 20, 16), 'nadeOlive', 0, 0, 0).scale.set(1, 1.22, 1);
    for (let i = 0; i < 3; i++) b.add(new THREE.TorusGeometry(0.034 - Math.abs(i - 1) * 0.008, 0.0015, 6, 24), 'nadeOlive', 0, (i - 1) * 0.022, 0, Math.PI / 2);
    b.add(new THREE.CylinderGeometry(0.012, 0.014, 0.02, 12), 'steel', 0, 0.045, 0);
  } else {
    const m = kind === 'flash' ? 'nadeGrey' : 'nadeSmoke';
    b.add(new THREE.CylinderGeometry(0.025, 0.025, 0.11, 18), m, 0, 0, 0);
    if (kind === 'flash') for (let i = 0; i < 4; i++) for (let k = 0; k < 6; k++) b.add(new THREE.CylinderGeometry(0.004, 0.004, 0.003, 8), 'poly', Math.cos(k) * 0.0245, -0.03 + i * 0.02, Math.sin(k) * 0.0245, 0, -k, Math.PI / 2);
    b.add(new THREE.CylinderGeometry(0.0255, 0.0255, 0.012, 18), kind === 'flash' ? 'nadeBandW' : 'nadeBand', 0, 0.03, 0);
    b.add(new THREE.CylinderGeometry(0.012, 0.016, 0.02, 12), 'steel', 0, 0.064, 0);
  }
  const top = kind === 'he' ? 0.05 : 0.068;
  // Sicherungsbügel + Splint
  const spoon = b.add(new RoundedBoxGeometry(0.012, 0.075, 0.004, 1, 0.0015), 'steel', 0.0, top - 0.032, -0.03);
  spoon.rotation.x = -0.12;
  const pin = b.sub('pin'); b.into(pin);
  b.add(new THREE.TorusGeometry(0.011, 0.0015, 6, 18), 'steel', 0.022, top, 0, 0, Math.PI / 2, 0);
  b.into();
  return b.done({ grip: V(0, -0.01), fore: V(0, top, 0.03), muzzle: V(0, 0), eject: V(0, 0), gripAngle: 0, foreKind: 'pin', type: 'grenade', nade: true });
}
function c4(b) {
  for (let i = 0; i < 3; i++) b.box(0.2, 0.034, 0.05, 0, 0.0 + i * 0.0, b.M.c4, (i - 1) * 0.052, 0.004);
  for (const u of [-0.06, 0.06]) b.box(0.025, 0.037, 0.16, u, 0.0, 'c4tape', 0, 0.002);
  b.box(0.09, 0.012, 0.07, 0.0, 0.024, 'pcb', 0, 0.002);
  b.box(0.04, 0.004, 0.035, 0.022, 0.031, 'lcd', 0, 0.001);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) b.box(0.008, 0.005, 0.009, -0.014 - r * 0.01, 0.031, 'poly', -0.012 + c * 0.012, 0.0015);
  b.tube(0.002, -0.08, 0.05, 0.026, 'wireR', 0.03, 6);
  b.tube(0.002, -0.08, 0.04, 0.028, 'wireB', 0.034, 6);
  b.tube(0.002, -0.05, 0.06, 0.03, 'wireY', -0.032, 6);
  return b.done({ grip: V(-0.05, -0.02, 0.05), fore: V(-0.05, -0.02, -0.05), muzzle: V(0, 0), eject: V(0, 0), gripAngle: 0, foreKind: 'c4', type: 'c4' });
}

// ---------------- Fabrik ----------------
function bake(group) {
  const byMat = new Map(), remove = [];
  for (const c of group.children) {
    if (!c.isMesh || !c.userData.part || c.material.transparent) continue;
    c.updateMatrix();
    const g = c.geometry.clone().applyMatrix4(c.matrix);
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    const gi = g.index ? g.toNonIndexed() : g;
    if (!byMat.has(c.material)) byMat.set(c.material, []);
    byMat.get(c.material).push(gi);
    remove.push(c);
  }
  for (const r of remove) { group.remove(r); r.geometry.dispose(); }
  for (const [mat, list] of byMat) group.add(new THREE.Mesh(mergeGeometries(list, false), mat));
  for (const c of group.children) if (!c.isMesh) bake(c);
}

const cacheW = new Map();
function build(id, silenced) {
  const def = WEAPONS[id];
  const b = new GunBuilder();
  switch (def.model || def.type) {
    case 'knife': return knife(b);
    case 'grenade': return grenade(b, id);
    case 'c4': return c4(b);
    case 'pistol':
      if (id === 'usp') return usp(b, silenced);
      if (id === 'p228') return p228(b);
      if (id === 'fiveseven') return fiveseven(b);
      return glock(b);
    case 'deagle': return deagle(b);
    case 'elite': {
      const g = new THREE.Group();
      const a = berettaStyle(new GunBuilder());
      const c = berettaStyle(new GunBuilder());
      a.position.x = 0.09; c.position.x = -0.09;
      g.add(a, c);
      g.userData = { ...a.userData, grip: a.userData.grip.clone().add(a.position), fore: c.userData.grip.clone().add(c.position), muzzle: a.userData.muzzle.clone().add(a.position), muzzle2: c.userData.muzzle.clone().add(c.position), eject: a.userData.eject.clone().add(a.position), foreKind: 'dual', dual: c };
      return g;
    }
    case 'shotgun': return m3(b);
    case 'autoshotgun': return xm1014(b);
    case 'mac10': return mac10(b);
    case 'tmp': return tmp(b);
    case 'mp5': return mp5(b);
    case 'ump': return ump(b);
    case 'p90': return p90(b);
    case 'galil': return ak(b, true);
    case 'ak': return ak(b, false);
    case 'famas': return famas(b);
    case 'm4': return m4(b, silenced);
    case 'sg552': return sg552(b);
    case 'aug': return aug(b);
    case 'scout': return boltRifle(b, false);
    case 'awp': return boltRifle(b, true);
    case 'g3': return g3like(b, false);
    case 'sg550': return g3like(b, true);
    case 'm249': return m249(b);
    default: return glock(b);
  }
}

// opts.world: zusammengeführte Kopie für Spielfiguren (wenige Draw-Calls, gecacht)
export function buildGun(id, opts = {}) {
  if (typeof opts === 'boolean') opts = { silenced: opts };
  const silenced = !!opts.silenced;
  if (opts.world) {
    const k = id + (silenced ? 's' : '');
    if (!cacheW.has(k)) { const g = build(id, silenced); bake(g); cacheW.set(k, g); }
    const src = cacheW.get(k);
    const c = src.clone(true);
    c.userData = { ...src.userData };
    return c;
  }
  return build(id, silenced);
}

// ---------------- Ego-Ansicht ----------------
const ARMS = {
  T: { sleeve: () => TX.fabric(0xb8a888), glove: 0x8a7050, cuff: 0x9a8a68, tint: null },
  CT: { sleeve: () => TX.fabric(0x1f2a3a), glove: 0x2a2c30, cuff: 0x20262e, tint: [1.55, 1.5, 1.4] },
};
function gloveMat(hex) { const t = TX.leather(hex); return new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, normalScale: new THREE.Vector2(0.35, 0.35), roughness: 0.62, color: 0xffffff }); }

// Faust um eine Griffachse (lokal +Y = Griffachse, Handrücken zeigt nach +X, Finger um die Vorderseite -Z)
function makeFist(mat, mirror = 1, r = 0.017) {
  const g = new THREE.Group();
  const rb = (w, h, d, rad) => new RoundedBoxGeometry(w, h, d, 2, rad);
  const add = (geo, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x * mirror, y, z); m.rotation.set(rx, ry * mirror, rz * mirror); m.userData.part = true; g.add(m); return m; };
  // Handrücken / Handteller
  add(rb(0.03, 0.086, 0.07, 0.012), r + 0.012, 0.0, 0.012, 0, 0.35, 0);
  // Fingerglieder (4) um die Vorderseite
  for (let i = 0; i < 4; i++) {
    const y = 0.03 - i * 0.021;
    add(rb(0.024, 0.019, 0.03, 0.008), r * 0.55, y, -r - 0.006, 0, -0.5, 0);
    add(rb(0.026, 0.018, 0.022, 0.008), -r * 0.45, y - 0.002, -r * 0.9, 0, 0.6, 0);
    add(rb(0.02, 0.017, 0.016, 0.007), -r - 0.004, y - 0.003, -0.002, 0, 1.3, 0);
  }
  // Daumen über die Oberseite zur linken Seite
  add(rb(0.02, 0.022, 0.05, 0.009), -r * 0.3, 0.05, 0.012, -0.4, -0.6, 0);
  add(rb(0.018, 0.02, 0.03, 0.008), -r - 0.004, 0.04, -0.012, -0.2, -0.2, 0);
  bake(g);
  // Handgelenk/Stulpe
  g.scale.setScalar(0.9);
  g.userData.wrist = new THREE.Vector3((r + 0.022) * mirror, 0.07, 0.06);
  return g;
}

// Stoffärmel: Unterarm mit schräg laufenden Falten, die sich zum Bündchen hin stauchen
let sleeveCache = null;
function sleeveGeo(len) {
  if (sleeveCache) return sleeveCache;
  const g = new THREE.CylinderGeometry(1, 1, 1, 22, 34, true);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    // 0 = Ellbogen, 1 = Handgelenk; dahinter runde Kappe
    const t = (0.5 - p.getY(i)) * 1.14 - 0.14;
    const a = Math.atan2(p.getZ(i), p.getX(i));
    const env = Math.min(1, (1 - t) * 14);
    const fold = Math.sin(t * 34 + Math.sin(a) * 1.7 + Math.sin(a * 2 + t * 9) * 0.8);
    const bunch = 0.35 + 0.65 * t * t;
    let r = 0.049 - 0.011 * t + 0.004 * Math.sin(Math.PI * Math.max(0, t));
    const cap = t < 0 ? Math.sqrt(Math.max(0, 1 - (t / 0.14) ** 2)) : 1;
    r += env * bunch * (Math.pow(fold * 0.5 + 0.5, 1.6) * 0.0062 - 0.002) + env * Math.sin(a * 3 + t * 6) * 0.0012;
    r *= cap;
    p.setXYZ(i, Math.cos(a) * r, -t * len, Math.sin(a) * r);
    uv.setXY(i, uv.getX(i) * 2, t * 2.4);
  }
  g.computeVertexNormals();
  // Naht: Normalen der ersten und letzten Spalte angleichen
  const n = g.attributes.normal, v = new THREE.Vector3(), w = new THREE.Vector3();
  for (let row = 0; row <= 34; row++) {
    const i0 = row * 23, i1 = i0 + 22;
    v.fromBufferAttribute(n, i0).add(w.fromBufferAttribute(n, i1)).normalize();
    n.setXYZ(i0, v.x, v.y, v.z); n.setXYZ(i1, v.x, v.y, v.z);
  }
  return (sleeveCache = g);
}

function armChain(mat, cuffMat, upperLen, lowerLen) {
  const sh = new THREE.Group();
  const upper = new THREE.Group(); sh.add(upper);
  // Oberarm bleibt unsichtbar (liegt außerhalb des Bildes bzw. zu nah an der Kamera)
  const lower = new THREE.Group(); lower.position.y = -upperLen; upper.add(lower);
  const lm = new THREE.Mesh(sleeveGeo(lowerLen), mat); lower.add(lm);
  // Bündchen mit Klettriegel
  const prof = [[0.034, -0.02], [0.0385, -0.018], [0.04, -0.012], [0.04, 0.012], [0.0385, 0.018], [0.034, 0.02]].map(([x, y]) => new THREE.Vector2(x, y));
  const cuff = new THREE.Mesh(new THREE.LatheGeometry(prof, 24), cuffMat); cuff.position.y = -lowerLen + 0.02; lower.add(cuff);
  const strap = new THREE.Mesh(new RoundedBoxGeometry(0.03, 0.02, 0.008, 2, 0.003), cuffMat); strap.position.set(0, -lowerLen + 0.02, 0.041); lower.add(strap);
  return { sh, upper, lower, upperLen, lowerLen };
}

function ikArm(arm, target, pole) {
  // in Elternraum von arm.sh
  const start = arm.sh.position;
  const a = arm.upperLen, b = arm.lowerLen;
  const dir = new THREE.Vector3().copy(target).sub(start);
  let d = dir.length();
  d = Math.max(0.05, Math.min(a + b - 0.001, d));
  dir.normalize();
  const cosA = (a * a + d * d - b * b) / (2 * a * d);
  const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
  const bend = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
  const elbow = start.clone().addScaledVector(dir, a * cosA).addScaledVector(bend, a * sinA);
  const upDir = elbow.clone().sub(start).normalize();
  const end = start.clone().addScaledVector(dir, d);
  const loDir = end.sub(elbow).normalize();
  const DOWN = new THREE.Vector3(0, -1, 0);
  const qU = new THREE.Quaternion().setFromUnitVectors(DOWN, upDir);
  arm.upper.quaternion.copy(qU);
  const qL = new THREE.Quaternion().setFromUnitVectors(DOWN, loDir);
  arm.lower.quaternion.copy(qU.clone().invert().multiply(qL));
}

export class ViewModel {
  constructor() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(54, 1, 0.01, 10);
    this.scene.add(this.camera);
    this.hemi = new THREE.HemisphereLight(0xfff2dc, 0x6a5a48, 1.1);
    this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xfff0d8, 2.2); this.sun.position.set(0.6, 1.4, 0.4); this.scene.add(this.sun);
    this.fill = new THREE.DirectionalLight(0xb8c8ff, 0.5); this.fill.position.set(-1, 0.3, -0.5); this.scene.add(this.fill);
    this.flashLight = new THREE.PointLight(0xffb060, 0, 1.2, 2); this.scene.add(this.flashLight);
    this.rig = new THREE.Group(); this.scene.add(this.rig);
    this.key = null; this.gun = null;
    this.bob = 0; this.kick = 0; this.swayX = 0; this.swayY = 0; this.knifeAnim = 0; this.knifeSide = 1; this.cycleAnim = 0; this.cycleDur = 0.5;
    this.landDip = 0; this.prevGround = true; this.prevVy = 0; this.tilt = 0;
    this.flashUntil = 0;
    // Mündungsfeuer: Stern frontal + zwei gekreuzte Seitenflammen
    const fm = new THREE.SpriteMaterial({ map: TX.muzzleSprite(), color: 0xffe0a0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    this.flash = new THREE.Sprite(fm); this.flash.scale.set(0.13, 0.13, 1);
    const sm = new THREE.MeshBasicMaterial({ map: TX.muzzleSideSprite(), color: 0xffd090, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    this.flashSide = new THREE.Group();
    for (let i = 0; i < 2; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.055), sm); p.rotation.set(0, Math.PI / 2, i * Math.PI / 2); p.position.z = -0.1; p.rotation.order = 'ZYX'; this.flashSide.add(p); }
    this.flashGroup = new THREE.Group(); this.flashGroup.add(this.flash, this.flashSide); this.flashGroup.visible = false;
    // Hülsen
    this.brass = [];
    const bg = new THREE.CylinderGeometry(0.0045, 0.0045, 0.022, 8);
    this.brassGeo = bg;
    this.shellGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.06, 10);
    this.brassMat = mats().brass;
    this.shellMat = new THREE.MeshStandardMaterial({ color: 0xa01818, roughness: 0.5 });
  }
  setEnvironment(env) { this.scene.environment = env; this.scene.environmentIntensity = 0.7; }
  setFlashTexture() {}
  setWeapon(ent) {
    const id = ent.curId();
    const gun = ent.curGun();
    const sil = !!(gun && gun.silenced);
    const key = id + ':' + ent.team + ':' + (sil ? 1 : 0);
    if (key === this.key) return;
    this.key = key;
    this.rig.clear();
    // Zwischenspeicher: Waffe + Arme nur einmal bauen (vermeidet Ruckler beim Waffenwechsel)
    this.vmCache = this.vmCache || new Map();
    const hit = this.vmCache.get(key);
    if (hit) {
      Object.assign(this, hit);
      if (this.mag && this.magHome) this.mag.position.copy(this.magHome);
      if (this.boltObj) { this.boltObj.position.copy(this.boltHome); this.boltObj.rotation.copy(this.boltRot); }
      if (this.leftHand && this.leftHome) this.leftHand.position.copy(this.leftHome);
      this.flashGroup.position.copy(this.ud.muzzle);
      this.model.add(this.flashGroup);
      this.flashGroup.scale.setScalar(hit.flashScale);
      this.rig.add(this.gun);
      this.cycleAnim = 0; this.kick = 0;
      this.drawStart = performance.now();
      return;
    }
    const def = WEAPONS[id];
    const model = buildGun(id, { silenced: sil });
    bake(model); // Einzelteile je Material zusammenfassen: wenige statt Dutzende Zeichenaufrufe (bewegliche Gruppen bleiben getrennt)
    const ud = model.userData;
    this.ud = ud; this.def = def; this.model = model;
    const look = ARMS[ent.team];
    const st = look.sleeve();
    const sleeve = new THREE.MeshStandardMaterial({ map: st.map, normalMap: st.normalMap, roughness: 0.95, side: THREE.DoubleSide });
    if (Array.isArray(look.tint)) sleeve.color.setRGB(...look.tint);
    const glove = gloveMat(look.glove);
    const cuffMat = new THREE.MeshStandardMaterial({ color: look.cuff, roughness: 0.9 });
    const g = new THREE.Group();
    g.add(model);
    this.mag = model.getObjectByName('mag');
    this.magHome = this.mag ? this.mag.position.clone() : null;
    this.boltObj = model.getObjectByName('bolt');
    this.boltHome = this.boltObj ? this.boltObj.position.clone() : null;
    this.boltRot = this.boltObj ? this.boltObj.rotation.clone() : null;
    this.pump = model.getObjectByName('pump');
    this.pin = model.getObjectByName('pin');
    // Hände
    const rightHand = makeFist(glove, 1, def.type === 'knife' ? 0.015 : 0.017);
    rightHand.position.copy(ud.grip);
    if (ud.knifeGrip) rightHand.rotation.set(-Math.PI / 2, 0, -0.2);
    else if (ud.nade) rightHand.rotation.set(0, 0, 0);
    else if (ud.type === 'c4') rightHand.rotation.set(0, 0, Math.PI / 2);
    else rightHand.rotation.set(ud.gripAngle || 0.3, 0, 0);
    model.add(rightHand);
    let leftHand = null;
    const fk = ud.foreKind;
    if (fk && fk !== 'none' && fk !== 'pin') {
      leftHand = makeFist(glove, -1, 0.02);
      leftHand.position.copy(ud.fore);
      if (fk === 'under' || fk === 'pump') leftHand.rotation.set(-Math.PI / 2, 0, -Math.PI / 2 - 0.25);
      else if (fk === 'vertical') leftHand.rotation.set(0.1, 0, 0);
      else if (fk === 'pistol') { leftHand.rotation.set(0.35, 0, 0.0); }
      else if (fk === 'dual') leftHand.rotation.set(ud.gripAngle || 0.3, 0, 0);
      else if (fk === 'pistol2') leftHand.rotation.set(0.2, 0, 0);
      else if (fk === 'strap') leftHand.rotation.set(-Math.PI / 2, 0, -Math.PI / 2 - 0.25);
      else if (fk === 'c4') leftHand.rotation.set(0, 0, -Math.PI / 2);
      (fk === 'pump' && this.pump ? this.pump : model).add(leftHand);
      this.leftHome = leftHand.position.clone();
      this.leftParent = leftHand.parent;
    }
    if (fk === 'pin') {
      // linke Hand am Splint
      leftHand = makeFist(glove, -1, 0.006);
      leftHand.position.copy(ud.fore).add(new THREE.Vector3(-0.03, 0.0, 0));
      leftHand.rotation.set(0, 0, 0.6);
      model.add(leftHand);
      this.leftHome = leftHand.position.clone();
      this.leftParent = model;
    }
    this.rightHand = rightHand; this.leftHand = leftHand;
    // Arme
    this.armR = armChain(sleeve, cuffMat, 0.36, 0.34);
    this.armL = leftHand ? armChain(sleeve, cuffMat, 0.36, 0.34) : null;
    g.add(this.armR.sh); if (this.armL) g.add(this.armL.sh);
    g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; o.frustumCulled = false; } });
    // Mündungsfeuer
    this.flashGroup.position.copy(ud.muzzle);
    model.add(this.flashGroup);
    const big = def.type === 'rifle' || def.type === 'mg' || def.type === 'sniper' || def.type === 'shotgun';
    this.flashGroup.scale.setScalar(sil ? 0.35 : big ? 1.25 : 0.8);
    // Grundposition je Waffentyp
    const T = def.type;
    this.base = T === 'pistol' ? new THREE.Vector3(0.105, -0.125, -0.38)
      : T === 'knife' ? new THREE.Vector3(0.15, -0.15, -0.33)
      : T === 'grenade' ? new THREE.Vector3(0.14, -0.14, -0.34)
      : T === 'c4' ? new THREE.Vector3(0.0, -0.2, -0.4)
      : id === 'p90' ? new THREE.Vector3(0.14, -0.1, -0.36)
      : id === 'mac10' || id === 'tmp' ? new THREE.Vector3(0.13, -0.12, -0.34)
      : T === 'sniper' ? new THREE.Vector3(0.15, -0.165, -0.3)
      : new THREE.Vector3(0.15, -0.155, -0.3);
    if (id === 'elite') this.base.set(0.0, -0.125, -0.38);
    this.baseRot = T === 'knife' ? new THREE.Euler(0.15, 0.25, 0.1) : T === 'grenade' ? new THREE.Euler(0.2, 0.2, 0) : new THREE.Euler(0, 0.035, 0);
    // Schulterpunkte relativ zur Kamera
    this.shR = T === 'grenade' || T === 'knife' ? new THREE.Vector3(0.3, -0.85, -0.2) : new THREE.Vector3(0.26, -0.55, 0.05);
    this.shL = new THREE.Vector3(-0.12, -0.58, -0.1);
    if (T === 'pistol' && id !== 'elite') this.shL.set(-0.05, -0.58, 0.0);
    if (id === 'elite') { this.shR.set(0.22, -0.56, 0.0); this.shL.set(-0.22, -0.56, 0.0); }
    this.armR.sh.position.copy(this.shR);
    if (this.armL) this.armL.sh.position.copy(this.shL);
    this.gun = g;
    this.rig.add(g);
    this.cycleAnim = 0; this.kick = 0;
    this.drawStart = performance.now();
    this.vmCache.set(key, {
      ud, def, model, gun: g, mag: this.mag, magHome: this.magHome, boltObj: this.boltObj, boltHome: this.boltHome, boltRot: this.boltRot,
      pump: this.pump, pin: this.pin, rightHand, leftHand, leftHome: this.leftHome, leftParent: this.leftParent,
      armR: this.armR, armL: this.armL, base: this.base, baseRot: this.baseRot, shR: this.shR, shL: this.shL,
      flashScale: this.flashGroup.scale.x,
    });
  }
  fire() {
    this.kick = 1;
    this.flashUntil = performance.now() + 42;
    this.flash.material.rotation = Math.random() * 6;
    this.flashSide.rotation.z = Math.random() * 3;
    const d = this.def;
    if (d && (d.bolt || (this.ud && this.ud.pump))) { this.cycleAnim = 1; this.cycleDur = Math.max(0.4, (d.cycle || 1) * 0.8); }
    if (d && d.type !== 'knife' && d.type !== 'grenade' && !(this.ud && (this.ud.pump || this.ud.boltAction))) this.ejectBrass(false);
  }
  ejectBrass(shell) {
    if (!this.model || this.brass.length > 24) return;
    const m = new THREE.Mesh(shell ? this.shellGeo : this.brassGeo, shell ? this.shellMat : this.brassMat);
    m.frustumCulled = false;
    this.model.updateMatrixWorld(true);
    m.position.copy(this.model.localToWorld(this.ud.eject.clone()));
    this.scene.add(m);
    this.brass.push({ m, v: new THREE.Vector3(0.9 + Math.random() * 0.5, 0.9 + Math.random() * 0.4, 0.2 + Math.random() * 0.3), w: new THREE.Vector3(Math.random() * 20, Math.random() * 20, Math.random() * 20), t: 0 });
  }
  knife(side = 1) { this.knifeAnim = 1; this.knifeSide = side; }
  update(dt, ent, now, mdx, mdy) {
    if (!this.gun) return;
    const def = ent.curDef();
    const sp = Math.hypot(ent.vel.x, ent.vel.z);
    const onG = ent.onGround ? 1 : 0;
    // Landung
    if (onG && !this.prevGround) this.landDip = Math.min(1, Math.abs(this.prevVy) / 8);
    this.prevGround = !!onG; this.prevVy = ent.vel.y;
    this.landDip = Math.max(0, this.landDip - dt * 4);
    this.bob += dt * sp * 1.55 * onG;
    const bf = Math.min(1, sp / 6) * onG;
    const k = Math.min(1, dt * 9);
    this.swayX += (Math.max(-0.05, Math.min(0.05, -mdx * 0.0005)) - this.swayX) * k;
    this.swayY += (Math.max(-0.05, Math.min(0.05, mdy * 0.0005)) - this.swayY) * k;
    // Seitliches Neigen beim Strafen
    const cy = Math.cos(ent.yaw), sy = Math.sin(ent.yaw);
    const side = ent.vel.x * cy - ent.vel.z * sy;
    this.tilt += ((-side / 6) * 0.06 - this.tilt) * k;
    this.kick = Math.max(0, this.kick - dt * 11);
    this.knifeAnim = Math.max(0, this.knifeAnim - dt * 3.2);
    this.cycleAnim = Math.max(0, this.cycleAnim - dt / this.cycleDur);
    let lower = 0, rotX = 0, rotY = 0, rotZ = 0, back = 0, shift = 0;
    // Waffe ansehen: anheben, zur Seite drehen, auf die andere Seite wenden, zurück
    if (ent.inspectAt) {
      const knife = this.ud.type === 'knife' || def.type === 'knife';
      const T = knife ? 2.4 : 3.4;
      const t = (now - ent.inspectAt) / T;
      if (t >= 1 || t < 0) ent.inspectAt = 0;
      else {
        const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
        const w = Math.min(ease(t / 0.16), ease((1 - t) / 0.16));
        const flip = ease((t - 0.42) / 0.22);
        const wob = Math.sin(t * 9) * 0.015 * w;
        if (knife) {
          // Klinge drehen, dann einmal um die Längsachse wirbeln
          const spin = ease((t - 0.35) / 0.3) * Math.PI * 2;
          rotY += w * 0.7; rotZ += w * (-0.6 + flip * 0.2); rotX += w * 0.25 + wob;
          rotZ += spin; lower -= w * 0.04; shift -= w * 0.07; back -= w * 0.04;
        } else {
          rotY += w * (0.7 - flip * 1.15); rotZ += w * (-0.5 + flip * 0.9); rotX += w * 0.14 + wob;
          lower -= w * 0.02; shift -= w * 0.05; back -= w * 0.02;
        }
      }
    }
    // Ziehen
    if (now < ent.switchEnd) {
      const t = Math.min(1, (ent.switchEnd - now) / (def.draw || 0.6));
      const e = t * t;
      lower += e * 0.22; rotX -= e * 0.9; rotZ += e * 0.3;
    }
    // Nachladen
    let magOff = 0, leftToMag = 0;
    if (now < ent.reloadEnd && !def.shellReload) {
      const t = 1 - (ent.reloadEnd - now) / def.reload;
      const tilt = Math.sin(Math.min(1, t * 1.15) * Math.PI);
      rotZ += tilt * 0.45; rotX += tilt * 0.12; lower += tilt * 0.035;
      // Magazin raus (0.15-0.4), weg (0.4-0.55), neues rein (0.55-0.8)
      if (t < 0.15) { leftToMag = t / 0.15; magOff = 0; }
      else if (t < 0.4) { leftToMag = 1; magOff = ((t - 0.15) / 0.25) * 0.25; }
      else if (t < 0.6) { leftToMag = 1; magOff = 0.25; }
      else if (t < 0.82) { leftToMag = 1; magOff = 0.25 * (1 - (t - 0.6) / 0.22); }
      else { leftToMag = 1 - (t - 0.82) / 0.18; magOff = 0; if (this.boltObj && t > 0.86 && t < 0.97) this.boltObj.position.z = this.boltHome.z + Math.sin(((t - 0.86) / 0.11) * Math.PI) * 0.05; }
      if (this.ud.type === 'pistol' && !this.ud.dual) { leftToMag = Math.min(1, leftToMag * 1.4); }
    } else if (this.boltObj && !this.ud.boltAction) this.boltObj.position.copy(this.boltHome);
    if (now < ent.reloadEnd && def.shellReload) {
      // Patronen einzeln einführen
      const ph = (now * 2.2) % 1;
      rotZ += 0.25; rotX += 0.1; lower += 0.02;
      leftToMag = -1; // Sonderfall: Ladeklappe
      magOff = ph;
      if (ph < 0.05 && !this._shellPhase) { this._shellPhase = true; }
      if (ph > 0.5) this._shellPhase = false;
    }
    if (this.mag && this.magHome) {
      this.mag.position.copy(this.magHome);
      if (leftToMag >= 0) { this.mag.position.y -= magOff; this.mag.position.z += magOff * 0.25; this.mag.visible = !(magOff > 0.24 && magOff <= 0.25 && leftToMag === 1); }
    }
    // linke Hand zur Waffe oder zum Magazin
    if (this.leftHand && this.leftHome) {
      const lh = this.leftHand;
      lh.position.copy(this.leftHome);
      if (leftToMag > 0 && this.ud.magPos) {
        const tgt = this.ud.magPos.clone();
        if (this.leftParent !== this.model) this.leftParent.worldToLocal(this.model.localToWorld(tgt));
        tgt.y -= magOff; tgt.z += magOff * 0.25;
        tgt.x -= 0.01;
        lh.position.lerp(tgt, leftToMag);
      } else if (leftToMag < 0) {
        const port = new THREE.Vector3(0, -0.06, -0.06);
        const k2 = Math.sin(magOff * Math.PI);
        lh.position.lerp(port.add(new THREE.Vector3(0, -0.04 * (1 - k2), 0.05 * (1 - k2))), 0.85);
      }
    }
    // Repetieren (Pumpe / Kammerstängel)
    if (this.cycleAnim > 0) {
      const t = 1 - this.cycleAnim;
      const s = Math.sin(Math.min(1, t / 0.9) * Math.PI);
      if (this.pump) { this.pump.position.z = s * 0.08; if (t > 0.45 && !this._ejected) { this._ejected = true; this.ejectBrass(true); } }
      if (this.boltObj && this.ud.boltAction) {
        const up = Math.min(1, t / 0.25), backK = t < 0.25 ? 0 : Math.sin(Math.min(1, (t - 0.25) / 0.6) * Math.PI);
        this.boltObj.rotation.z = this.boltRot.z - (t < 0.85 ? up : Math.max(0, 1 - (t - 0.85) / 0.15)) * 1.2;
        this.boltObj.position.z = this.boltHome.z + backK * 0.08;
        if (t > 0.5 && !this._ejected) { this._ejected = true; this.ejectBrass(false); }
        rotZ += s * 0.15; rotX += s * 0.06;
      }
      rotX += s * 0.05;
    } else {
      this._ejected = false;
      if (this.pump) this.pump.position.z = 0;
      if (this.boltObj && this.ud.boltAction) { this.boltObj.rotation.copy(this.boltRot); this.boltObj.position.copy(this.boltHome); }
    }
    // Granatwurf
    if (this.ud.nade) {
      if (ent.throwAt && now < ent.throwAt + 0.35) {
        const t = Math.max(0, Math.min(1, (now - ent.throwAt + 0.3) / 0.55));
        rotX += t < 0.5 ? -t * 1.0 : -0.5 + (t - 0.5) * 4.0;
        back += t < 0.5 ? t * 0.18 : 0.09 - (t - 0.5) * 0.6;
        lower += t > 0.6 ? (t - 0.6) * 0.4 : 0;
        if (this.pin) this.pin.visible = false;
      } else if (this.pin) this.pin.visible = true;
    }
    // Schuss-Rückstoß
    const kk = this.kick * this.kick;
    const heavy = def.type === 'sniper' || def.type === 'shotgun' || ent.curId() === 'deagle' ? 1.8 : def.type === 'pistol' ? 1.2 : 1;
    back += kk * 0.03 * heavy;
    rotX += kk * 0.06 * heavy;
    const b = this.base;
    const by = Math.sin(this.bob * 2) * 0.006 * bf;
    const bx = Math.sin(this.bob) * 0.01 * bf;
    const g = this.gun;
    g.position.set(
      b.x + bx + this.swayX + shift,
      b.y - lower + by + this.swayY - ent.crouchAmt * 0.008 - this.landDip * 0.03,
      b.z + back,
    );
    g.rotation.set(this.baseRot.x + rotX + this.swayY * 1.5, this.baseRot.y + rotY + this.swayX * 1.5, this.baseRot.z + rotZ + this.tilt + bx * 2);
    if (this.knifeAnim > 0) {
      const t = 1 - this.knifeAnim;
      const s = Math.sin(Math.min(1, t * 1.6) * Math.PI);
      const sd = this.knifeSide;
      g.rotation.x += -s * 0.5;
      g.rotation.y += s * 1.1 * sd;
      g.rotation.z += -s * 0.8 * sd;
      g.position.x -= s * 0.14 * sd;
      g.position.z -= s * 0.08;
    }
    // Arme per IK an die Handgelenke
    g.updateMatrixWorld(true);
    const wR = this.rightHand.localToWorld(this.rightHand.userData.wrist.clone());
    g.worldToLocal(wR);
    this.armR.sh.position.copy(g.worldToLocal(this.rig.localToWorld(this.shR.clone())));
    ikArm(this.armR, wR, new THREE.Vector3(1, -0.6, 0.3));
    if (this.armL) {
      const wL = this.leftHand.localToWorld(this.leftHand.userData.wrist.clone());
      g.worldToLocal(wL);
      this.armL.sh.position.copy(g.worldToLocal(this.rig.localToWorld(this.shL.clone())));
      ikArm(this.armL, wL, new THREE.Vector3(-1, -0.8, 0.2));
    }
    // Mündungsfeuer
    const fl = performance.now() < this.flashUntil;
    this.flashGroup.visible = fl;
    this.flashLight.intensity = fl ? 6 : 0;
    if (fl) this.model.localToWorld(this.flashLight.position.copy(this.ud.muzzle));
    // Hülsen
    for (let i = this.brass.length - 1; i >= 0; i--) {
      const s = this.brass[i];
      s.t += dt;
      s.v.y -= 6 * dt;
      s.m.position.addScaledVector(s.v, dt);
      s.m.rotation.x += s.w.x * dt; s.m.rotation.y += s.w.y * dt; s.m.rotation.z += s.w.z * dt;
      if (s.t > 0.7) { this.scene.remove(s.m); this.brass.splice(i, 1); }
    }
  }
}
