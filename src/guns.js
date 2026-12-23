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
    const k = 0.62 + 0.15 * ring + 0.12 * TX.fbm(u, v, 32, 2, 403) + 0.14 * (TX.fbm(u * 0.25, v, 48, 2, 404) - 0.5);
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
  for (const [ctx, col] of [[g, 'rgba(255,255,255,0.3)'], [gr, 'rgba(40,40,40,0.6)']]) {
    ctx.strokeStyle = col; ctx.lineWidth = 0.7;
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let k = 0; k < 170; k++) {
      const x = rnd() * S, y = rnd() * S, a = (rnd() - 0.5) * 1.1, l = 6 + rnd() * rnd() * 90;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke();
    }
  }
  const map = new THREE.CanvasTexture(c), rmap = new THREE.CanvasTexture(r);
  map.colorSpace = THREE.SRGBColorSpace;
  for (const t of [map, rmap]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(7, 7); t.anisotropy = 8; }
  return { map, rmap };
}
// Rautenmuster für Griffflächen
let stipple = null;
function stippleTexture() {
  if (stipple) return stipple;
  const S = 64, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'), img = g.createImageData(S, S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const a = Math.abs((((x + y) / 16) % 1) - 0.5) * 2, d = Math.abs((((x - y + S) / 16) % 1) - 0.5) * 2, v = 255 * Math.min(1, Math.min(a, d) * 2.2);
    const i = (y * S + x) * 4; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  stipple = new THREE.CanvasTexture(c); stipple.wrapS = stipple.wrapT = THREE.RepeatWrapping; stipple.repeat.set(90, 90); stipple.anisotropy = 8;
  return stipple;
}
// Gravuren und Aufdrucke (erfundene Hersteller) in einem gemeinsamen Bild: ein Material, ein Zeichenaufruf
const MARKS = {
  brand: 'SANDSTURM ARMS', brand2: 'BERGDORF WAFFENWERK', brand3: 'ZITADELLE PRECISION', cal556: 'KAL. 5,56 × 45 mm', cal762: 'KAL. 7,62 × 39 mm', cal762n: 'KAL. 7,62 × 51 mm', cal9: 'KAL. 9 × 19 mm', cal45: '.45 AUTO', cal57: '5,7 × 28 mm', mag338: '.338 MAGNUM', cal50: '.50 AE', cal357: '.357 SIG', gauge: 'KAL. 12/76 MAGNUM',
  serA: 'Nr. 44 71 08', serB: 'Nr. B 20 963', serC: 'Nr. 7 315 K', serD: 'Nr. 118 402', serE: 'Nr. Z 05 77', fire2: 'S  •  F', fire3: 'S  •  1  •  30', fire4: '0  •  1  •  3  •  30', sil: 'SCHALLDÄMPFER SD-9', knife: 'ROSTFREI  440C',
  warn: 'ACHTUNG|VOR GEBRAUCH PRÜFEN', box200: '200 SCHUSS|5,56 mm GEGURTET', nHe: 'SPLITTER|TYP S-12', nFl: 'BLEND|KNALL', nSm: 'RAUCH|GRAU', lcd: '00:45',
};
let atlas = null;
function markAtlas() {
  if (atlas) return atlas;
  const keys = Object.keys(MARKS), W = 1024, R = 64, c = document.createElement('canvas'); c.width = W; c.height = 1024;
  const g = c.getContext('2d'), uv = {}; g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'center';
  keys.forEach((k, i) => {
    const x = (i % 2) * 512, y = Math.floor(i / 2) * R, lines = MARKS[k].split('|');
    // jeder Text füllt sein Feld; das Seitenverhältnis bestimmt die Fläche auf der Waffe
    lines.forEach((t, n) => {
      const h = R / lines.length; g.save(); g.font = `bold ${Math.floor(h * 0.86)}px Arial, sans-serif`;
      const w = g.measureText(t).width; g.translate(x + 256, y + h * (n + 0.54)); g.scale(Math.min(496 / w, 3), 1); g.fillText(t, 0, 0); g.restore();
    });
    uv[k] = [x / W, 1 - (y + R) / 1024, 512 / W, R / 1024];
  });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return (atlas = { tex, uv });
}
// Ego-Ansicht: gleiche Materialien, zusätzlich Eckfarben für blank geriebene Kanten
let MATHD = null;
const LIFT = { ano: 1.7, akSteel: 1.5, steel: 1.4, blued: 1.9, poly: 1.3, parker: 1.2, glockBlack: 1.4 }; // Dunkles aufhellen, damit Kanten und Fugen im Schatten lesbar bleiben
function matsHD() {
  if (MATHD) return MATHD;
  MATHD = {};
  for (const [k, m] of Object.entries(mats())) { const c = m.clone(); c.vertexColors = true; if (LIFT[k]) c.color.multiplyScalar(LIFT[k]); c.userData.edge = k.startsWith('mark') || m.emissiveIntensity > 1 ? 1 : m.metalness > 0.4 ? 1.9 : 1.35; MATHD[k] = c; }
  return MATHD;
}
// Figuren und liegende Waffen: ähnliche dunkle Materialien zusammenlegen, spart Zeichenaufrufe
let MATW = null;
function matsWorld() {
  if (MATW) return MATW;
  const M = mats();
  return (MATW = { ...M, dark: M.poly, rubber: M.poly, woodDark: M.poly, grip: M.poly, greenDark: M.poly, strap: M.poly, smokePoly: M.magGrey, steel: M.ano, akSteel: M.ano, parker: M.ano, blued: M.ano, chrome: M.alloy });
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
    // Oberflächen der überarbeiteten Langwaffen und Kleinteile
    ano: S({ color: 0x2b2d31, metalness: 0.45, roughness: 0.52, roughnessMap: grain }),
    akSteel: S({ color: 0x33363b, metalness: 0.7, roughness: 0.46, roughnessMap: grain }),
    sgGrey: S({ color: 0x474b50, metalness: 0.45, roughness: 0.55, roughnessMap: grain }),
    magGrey: S({ color: 0x55585c, metalness: 0.5, roughness: 0.52, roughnessMap: grain }),
    smokePoly: S({ color: 0x4a453c, metalness: 0.1, roughness: 0.22 }),
    bakelite: S({ color: 0x5c2817, metalness: 0.0, roughness: 0.42, roughnessMap: grain }),
    greenDark: S({ color: 0x27331f, metalness: 0.0, roughness: 0.6, roughnessMap: grain }),
    grip: S({ color: 0x1d1d1f, metalness: 0.0, roughness: 0.85, bumpMap: stippleTexture(), bumpScale: 1.6 }),
    dark: S({ color: 0x060607, metalness: 0.0, roughness: 0.9 }),
    woodDark: S({ color: 0x2a140a, roughness: 0.7 }),
    edge: S({ color: 0xe2e6ea, metalness: 1.0, roughness: 0.16 }),
    strap: S({ color: 0x33352c, roughness: 0.9, bumpMap: stippleTexture(), bumpScale: 1.2 }),
    shellRed: S({ color: 0xa81c14, roughness: 0.42 }),
    c4paper: S({ color: 0xa39a78, roughness: 0.75 }),
    mark: S({ map: markAtlas().tex, color: 0x9a9c9e, alphaTest: 0.35, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -1 }),
    markW: S({ map: markAtlas().tex, color: 0xe8e4d4, alphaTest: 0.35, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -1 }),
    markD: S({ map: markAtlas().tex, color: 0x0a1408, alphaTest: 0.35, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -1 }),
  };
  return MAT;
}

// ---------------- Bauhelfer ----------------
class GunBuilder {
  // hd: Ego-Ansicht mit allen Kleinteilen; ohne hd die schlanke Fassung für Figuren und liegende Waffen
  constructor(hd = false) { this.root = new THREE.Group(); this.cur = this.root; this.hd = hd; this.M = hd ? matsHD() : matsWorld(); }
  into(g) { this.cur = g || this.root; return this; }
  sub(name) { const g = new THREE.Group(); g.name = name; this.root.add(g); return g; }
  add(geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(geo, typeof mat === 'string' ? this.M[mat] : mat);
    if (this.hd) finish(geo, m.material);
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
    m.userData.part = true;
    this.cur.add(m);
    return m;
  }
  // Seitenprofil [u (vorne), y] extrudiert in X-Richtung mit Breite w
  ext(pts, w, mat, x = 0, bevel = 0.0018, holes = null) {
    const s = new THREE.Shape();
    outline(s, pts);
    if (holes) for (const h of holes) {
      const p = new THREE.Path(); outline(p, h); s.holes.push(p);
    }
    const depth = Math.max(0.0005, w - bevel * 2);
    const geo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: this.hd ? 3 : 1, curveSegments: this.hd ? 5 : 2 });
    geo.userData.edge = 'x';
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
    const geo = new THREE.ExtrudeGeometry(s, { depth: u1 - u0 - bevel * 2, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: this.hd ? 2 : 1 });
    geo.userData.edge = 'z';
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
    const geo = new RoundedBoxGeometry(w, h, l, this.hd && Math.max(w, h, l) > 0.03 ? 2 : 1, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, l / 2 - 1e-4));
    geo.userData.edge = 'box';
    return this.add(geo, mat, x, y, -u, rx);
  }
  // flaches Plättchen (Schlitze, Fugen, Riffelung); rz dreht um die Laufachse
  slab(l, h, w, u, y, mat, x = 0, r = 0, rz = 0) {
    const geo = r > 0 ? new RoundedBoxGeometry(w, h, l, 1, Math.min(r, w / 2 - 1e-5, h / 2 - 1e-5, l / 2 - 1e-5)) : new THREE.BoxGeometry(w, h, l);
    return this.add(geo, mat, x, y, -u, 0, 0, rz);
  }
  // durchgehender Stift bzw. Schlitzschraube, w = Gesamtbreite
  pin(u, y, w, r = 0.0026, mat = 'chrome') {
    if (!this.hd) return;
    this.add(new THREE.CylinderGeometry(r, r, w, 12).rotateZ(Math.PI / 2), mat, 0, y, -u);
    this.add(new THREE.CylinderGeometry(r * 0.45, r * 0.45, w + 0.0003, 8).rotateZ(Math.PI / 2), 'dark', 0, y, -u);
  }
  screw(u, y, w, r = 0.0032) {
    if (!this.hd) return;
    this.add(new THREE.CylinderGeometry(r * 1.25, r * 1.25, w - 0.0006, 14).rotateZ(Math.PI / 2), 'dark', 0, y, -u);
    this.add(new THREE.CylinderGeometry(r, r, w, 14).rotateZ(Math.PI / 2), 'steel', 0, y, -u);
    this.slab(r * 1.8, r * 0.36, w + 0.0003, u, y, 'dark').rotation.x = 0.6 + u * 40;
  }
  disc(u, y, x, r, t, mat) { return this.add(new THREE.CylinderGeometry(r, r, t, 18).rotateZ(Math.PI / 2), mat, x, y, -u); }
  // Rändelknopf an der Seite (side -1/1) oder auf der Laufachse (axis 'z')
  knob(u, y, r, x, mat, side = 1, axis = 'x') {
    const g = new THREE.CylinderGeometry(r, r, 0.006, 24, 1), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const q = Math.hypot(p.getX(i), p.getZ(i)); if (q > r * 0.5) { const a = Math.round(Math.atan2(p.getX(i), p.getZ(i)) / (Math.PI / 12)), k = a % 2 ? 0.9 : 1; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } }
    const ng = g.toNonIndexed(); ng.computeVertexNormals();
    if (axis === 'z') { ng.rotateX(Math.PI / 2); return this.add(ng, mat, 0, y, -u); }
    ng.rotateZ(Math.PI / 2); return this.add(ng, mat, x * side, y, -u);
  }
  ringLoop(u, y, x, mat) { if (!this.hd) return; this.box(0.009, 0.014, 0.0055, u, y + 0.006, mat, x, 0.0018); this.add(new THREE.TorusGeometry(0.0068, 0.0014, 8, 20).rotateY(Math.PI / 2), mat, x, y - 0.004, -u, 0.3, 0, 0); }
  // Gravur auf der Seitenfläche x (Vorzeichen = Seite)
  mark(key, u, y, w, h, x, mat = 'mark') {
    if (!this.hd) return null;
    const g = new THREE.PlaneGeometry(w, h), a = markAtlas().uv[key], t = g.attributes.uv;
    for (let i = 0; i < t.count; i++) t.setXY(i, a[0] + t.getX(i) * a[2], a[1] + t.getY(i) * a[3]);
    g.userData.keepUv = true;
    return this.add(g, mat, x + Math.sign(x) * 0.0004, y, -u, 0, Math.sign(x) * Math.PI / 2, 0);
  }
  // kurze seitliche Schiene
  rail2(u0, u1, y, mat, x) { const n = Math.floor((u1 - u0) / 0.01); this.box(u1 - u0, 0.012, 0.005, (u0 + u1) / 2, y, mat, x, 0.001); for (let i = 0; i < n; i++) this.slab(0.005, 0.014, 0.004, u0 + 0.005 + i * 0.01, y, mat, x + Math.sign(x) * 0.003); }
  // Picatinny-Schiene
  rail(u0, u1, y, mat = 'parker', w = 0.021) {
    this.box(u1 - u0, 0.006, w, (u0 + u1) / 2, y + 0.003, mat, 0, 0.001);
    const n = Math.floor((u1 - u0) / 0.01);
    const geos = [];
    for (let i = 0; i < n; i++) {
      const g = this.hd ? new RoundedBoxGeometry(w + 0.003, 0.0044, 0.0054, 1, 0.0009) : new THREE.BoxGeometry(w + 0.003, 0.004, 0.005);
      g.translate(0, y + 0.008, -(u0 + 0.005 + i * 0.01));
      geos.push(g);
    }
    const all = mergeGeometries(geos); all.userData.edge = 'box';
    this.add(all, mat);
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
    if (ribs && this.hd) {
      // Sicken entlang der Krümmung, Querrippen, Bodenplatte
      const strip = (o, hw, a, z, th) => {
        const f = [], k = []; let su = u0, sy = y0;
        for (let i = 0; i <= N; i++) { const t = i / N, an = curv * t, w = wTop + (wBot - wTop) * t; if (t >= a && t <= z) { const c = o * w, nx = Math.cos(an), ny = Math.sin(an); f.push([su + nx * (c + hw), sy + ny * (c + hw)]); k.push([su + nx * (c - hw), sy + ny * (c - hw)]); } su += Math.sin(an) * step; sy -= Math.cos(an) * step; }
        this.ext(f.concat(k.reverse()), th, mat, 0, 0.0007);
      };
      strip(-0.2, wTop * 0.055, 0.2, 0.92, thick + 0.0018); strip(0.12, wTop * 0.055, 0.2, 0.92, thick + 0.0018); strip(0.36, wTop * 0.05, 0.2, 0.92, thick + 0.0018);
      const an = curv; this.box(wBot + 0.006, 0.008, thick + 0.0045, cu, cy + 0.001, mat, 0, 0.002, an);
      this.box(wBot * 0.5, 0.003, thick * 0.5, cu + Math.sin(an) * 0.005, cy - 0.0035, mat, 0, 0.001, an);
    }
    return m;
  }
  scope(u0, u1, y, rBody = 0.0145, rObj = 0.024, rEye = 0.02, mat = 'blued') {
    const L = u1 - u0;
    this.lathe([[u0, 0], [u0, rEye * 0.82], [u0 + 0.005, rEye], [u0 + L * 0.16, rEye], [u0 + L * 0.24, rBody], [u0 + L * 0.68, rBody], [u0 + L * 0.8, rObj], [u1, rObj], [u1, rObj * 0.85], [u1 - 0.004, 0]], y, mat, 0, 24);
    const tu = u0 + L * 0.46;
    this.box(0.032, rBody * 2 + 0.004, rBody * 2 + 0.004, tu, y, mat, 0, 0.005); // Mittelblock
    this.add(new THREE.CylinderGeometry(0.0098, 0.0108, 0.014, 20), mat, 0, y + rBody + 0.007, -tu);
    for (const s of [-1, 1]) this.disc(tu, y, s * (rBody + 0.007), 0.0094, 0.013, mat);
    if (this.hd) {
      for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; this.add(new THREE.BoxGeometry(0.0014, 0.008, 0.0014), mat, Math.sin(a) * 0.0102, y + rBody + 0.0095, -tu + Math.cos(a) * 0.0102, 0, a, 0); for (const s of [-1, 1]) this.add(new THREE.BoxGeometry(0.008, 0.0014, 0.0014), mat, s * (rBody + 0.009), y + Math.sin(a) * 0.0094, -tu + Math.cos(a) * 0.0094, a, 0, 0); }
      for (let i = 0; i < 12; i++) this.add(new THREE.BoxGeometry(0.0007, 0.0007, 0.003), 'dotW', Math.sin(i / 12 * 6.283) * 0.007, y + rBody + 0.0142, -tu + Math.cos(i / 12 * 6.283) * 0.007, 0, i / 12 * 6.283, 0);
      // Vergrößerungsring mit Rändelung, Wulst am Okular und Objektiv
      for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; this.slab(L * 0.05, 0.0016, 0.0016, u0 + L * 0.13, y + Math.cos(a) * rEye, mat, Math.sin(a) * rEye, 0, -a); }
      this.tube(rEye + 0.0012, u0 + 0.001, u0 + 0.009, y, 'rubber', 0, 28); this.tube(rObj + 0.001, u1 - 0.008, u1 - 0.001, y, mat, 0, 28); this.tube(rBody + 0.0014, u0 + L * 0.25, u0 + L * 0.27, y, mat, 0, 24); this.tube(rBody + 0.0014, u0 + L * 0.65, u0 + L * 0.67, y, mat, 0, 24);
      this.tube(rBody + 0.0004, u0 + L * 0.6, u0 + L * 0.605, y, 'brass', 0, 24);
    }
    const l1 = this.add(new THREE.CircleGeometry(rObj * 0.82, 24), 'lens', 0, y, -(u1 + 0.0005)); l1.rotation.y = Math.PI;
    this.add(new THREE.CircleGeometry(rEye * 0.75, 24), 'lens', 0, y, -(u0 - 0.0005));
  }
  ring(u, y, r, mat = 'parker', h = 0.03) {
    this.tube(r + 0.004, u - 0.006, u + 0.006, y, mat, 0, 16);
    this.box(0.014, h, 0.013, u, y - r - h / 2 + 0.004, mat, 0, 0.002);
    if (this.hd) { for (const s of [-1, 1]) { this.box(0.012, 0.008, 0.007, u, y, mat, s * (r + 0.005), 0.0015); this.add(new THREE.CylinderGeometry(0.0022, 0.0022, 0.0094, 10), 'chrome', s * (r + 0.0055), y, -u); } this.box(0.018, 0.011, 0.026, u, y - r - h + 0.012, mat, 0, 0.002); this.knob(u, y - r - h + 0.012, 0.0052, 0.0155, 'steel', -1); }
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

// Umriss mit abgerundeten Ecken: dritter Wert eines Punktes = Rundungsradius
function outline(path, pts) {
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const [x, y, r] = pts[i], a = pts[(i + n - 1) % n], b = pts[(i + 1) % n];
    if (!r) { if (i) path.lineTo(x, y); else path.moveTo(x, y); continue; }
    const la = Math.hypot(a[0] - x, a[1] - y), lb = Math.hypot(b[0] - x, b[1] - y), ka = Math.min(r, la * 0.48) / la, kb = Math.min(r, lb * 0.48) / lb;
    const x0 = x + (a[0] - x) * ka, y0 = y + (a[1] - y) * ka;
    if (i) path.lineTo(x0, y0); else path.moveTo(x0, y0);
    path.quadraticCurveTo(x, y, x + (b[0] - x) * kb, y + (b[1] - y) * kb);
  }
  path.closePath();
}
// Ego-Ansicht: gleichmäßige Texturdichte (UV in Metern) und blank geriebene Kanten als Eckfarbe
function finish(geo, mat) {
  const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv, e = geo.userData.edge, k = (mat.userData.edge || 1) - 1, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    let w = 0;
    if (e && k) {
      const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i)), m = e === 'x' ? ax : e === 'z' ? az : Math.max(ax, ay, az);
      if (e === 'box' ? m < 0.93 : m > 0.2 && m < 0.96) w = 0.55 + 0.45 * Math.sin(p.getZ(i) * 210 + p.getY(i) * 160); // ungleichmäßig abgerieben
      if (e === 'box') uv.setXY(i, ay >= ax && ay >= az ? p.getX(i) : az >= ax ? p.getX(i) : p.getZ(i), ay >= ax && ay >= az ? p.getZ(i) : p.getY(i));
    } else if (e === 'box' && !geo.userData.keepUv) uv.setXY(i, p.getZ(i) + p.getX(i), p.getY(i));
    col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = 1 + k * w;
  }
  if (!e && uv && !geo.userData.keepUv) for (let i = 0; i < p.count; i++) uv.setXY(i, uv.getX(i) * 0.12, uv.getY(i) * 0.12);
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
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
// Kleinteile, die alle Pistolen haben: Beschriftung links/rechts, Stifte, Auszieher, Magazinknopf, Griffstruktur
function pistolDetails(b, o) {
  if (!b.hd) return;
  const { u0, L, ys, H, w, fy, g, gw } = o, hw = w / 2;
  b.mark(o.brand, u0 + L * (o.mu || 0.58), ys + H * (o.my || 0.42), L * 0.34, H * 0.17, -hw, o.mat); b.mark(o.cal, u0 + L * (o.mu || 0.58), ys + H * ((o.my || 0.42) - 0.24), L * 0.2, H * 0.14, -hw, o.mat); b.mark(o.cal, u0 + L * 0.66, ys + H * 0.24, L * 0.2, H * 0.15, hw, o.mat);
  b.mark(o.ser, u0 + 0.1, fy - 0.0055, 0.024, 0.0036, -(o.fw || w * 0.47), o.mat);
  b.slab(L * 0.9, 0.0008, w * 0.98, u0 + L * 0.48, ys - 0.0004, 'dark'); // Fuge Schlitten/Rahmen
  b.box(0.02, 0.0028, 0.0016, u0 + L * 0.5 - 0.03, ys + H * 0.52, 'steel', hw, 0.0006); // Auszieher
  b.pin(u0 + 0.026, fy - 0.006, o.fw * 2 + 0.0008 || w * 0.96, 0.0019); b.pin(u0 + 0.056, fy - 0.0055, o.fw * 2 + 0.0008 || w * 0.96, 0.0019); b.pin(u0 + 0.002, fy - 0.014, gw * 0.96, 0.0017);
  b.disc(u0 + 0.0365, fy - 0.0175, -gw * 0.48, 0.0042, 0.003, 'steel'); b.disc(u0 + 0.0365, fy - 0.0175, -gw * 0.48 - 0.0016, 0.0026, 0.0006, 'dark'); // Magazinknopf
  if (g) b.ext(g.map(([u, y, r]) => [u0 + u, fy + y, r]), gw + 0.0014, 'grip', 0, 0.0007);
  b.slab(0.034, 0.0012, gw * 0.6, u0 + 0.009, fy - (o.gl || 0.108), 'dark', 0, 0.0005);
}
const PGRIP = [[0.027, -0.028, 0.006], [0.024, -0.09, 0.005], [-0.007, -0.091, 0.005], [-0.007, -0.062, 0.02], [0.002, -0.028, 0.008]];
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
  trigger(b, u0 + 0.055, fy - 0.011, 'poly');
  b.ext([[u0 + 0.038, fy - 0.005], [u0 + 0.035, fy - 0.03], [u0 + 0.039, fy - 0.036], [u0 + 0.032, fy - 0.045], [u0 + 0.036, fy - 0.054], [u0 + 0.029, fy - 0.063], [u0 + 0.033, fy - 0.072], [u0 + 0.027, fy - 0.1], [u0 - 0.013, fy - 0.1], [u0 - 0.017, fy - 0.075], [u0 - 0.006, fy - 0.03], [u0 - 0.012, fy + 0.0], [u0 + 0.004, fy + 0.002]], w * 1.1, 'poly', 0, 0.003);
  b.box(0.045, 0.008, w * 1.16, u0 + 0.007, fy - 0.104, 'glockBlack', 0, 0.002);
  pistolDetails(b, { u0, L, ys, H, w, fy, gw: w * 1.1, g: PGRIP, brand: 'brand3', cal: 'cal9', ser: 'serA', fw: w * 0.476, my: 0.46 });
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
  trigger(b, u0 + 0.058, fy - 0.012);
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
  pistolDetails(b, { u0, L, ys, H, w, fy, gw: w * 1.1, brand: 'brand2', cal: 'cal45', ser: 'serB', fw: w * 0.476, mu: 0.52, my: 0.4 });
  if (b.hd && sil) { for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; b.slab(0.018, 0.0014, 0.0014, u1 + 0.018, my + Math.cos(a) * 0.0155, 'glockBlack', Math.sin(a) * 0.0155, 0, -a); } b.mark('sil', u1 + 0.075, my + 0.004, 0.05, 0.005, -0.0154); }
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
  trigger(b, u0 + 0.06, fy - 0.011, 'chrome');
  b.ext([[u0 + 0.037, fy - 0.005], [u0 + 0.031, fy - 0.04], [u0 + 0.03, fy - 0.088], [u0 - 0.011, fy - 0.09], [u0 - 0.014, fy - 0.062], [u0 - 0.004, fy - 0.026], [u0 - 0.013, fy - 0.002], [u0 - 0.004, fy + 0.002]], w * 0.98, 'sigFrame', 0, 0.003);
  // schwarze gerundete Griffschalen + Schrauben
  b.ext([[u0 + 0.027, fy - 0.014], [u0 + 0.025, fy - 0.084], [u0 - 0.008, fy - 0.085], [u0 - 0.01, fy - 0.062], [u0 + 0.001, fy - 0.026], [u0 + 0.004, fy - 0.014]], w * 1.2, 'rubber', 0, 0.005);
  for (const [u, y] of [[0.015, -0.024], [0.004, -0.074]]) b.add(new THREE.CylinderGeometry(0.0028, 0.0028, w * 1.2 + 0.0016, 10).rotateZ(Math.PI / 2), 'chrome', 0, fy + y, -(u0 + u));
  b.box(0.041, 0.006, w * 1.08, u0 + 0.0095, fy - 0.092, 'glockBlack', 0, 0.002);
  b.box(0.01, 0.012, 0.004, u0 + 0.043, fy - 0.002, 'glockBlack', -w / 2 - 0.0008, 0.0015); // Entspannhebel
  b.box(0.018, 0.004, 0.004, u0 + 0.028, fy + 0.0, 'glockBlack', -w / 2 - 0.0008, 0.0012);
  b.add(new THREE.CylinderGeometry(0.0048, 0.0048, 0.007, 14).rotateZ(Math.PI / 2), 'sigGrey', 0, ys + H * 0.55, 0.0015 - u0 + 0.002); // Ringhahn
  b.box(0.006, 0.013, 0.006, u0 - 0.001, ys + H * 0.3, 'sigGrey', 0, 0.0015, 0.4);
  pistolDetails(b, { u0, L, ys, H, w, fy, gw: w * 1.2, g: [[0.024, -0.03, 0.005], [0.022, -0.068, 0.004], [-0.006, -0.068, 0.004], [-0.001, -0.032, 0.008]], brand: 'brand', cal: 'cal357', ser: 'serC', fw: w * 0.45, my: 0.42, gl: 0.0955, mat: 'markD' });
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
  trigger(b, u0 + 0.062, fy - 0.013, 'fnPoly');
  b.ext([[u0 + 0.04, fy - 0.005], [u0 + 0.034, fy - 0.1], [u0 + 0.03, fy - 0.109], [u0 - 0.014, fy - 0.107], [u0 - 0.013, fy - 0.07], [u0 - 0.006, fy - 0.03], [u0 - 0.017, fy - 0.004], [u0 - 0.006, fy + 0.002]], w * 1.12, 'fnFrame', 0, 0.0045);
  for (let r = 0; r < 7; r++) b.box(0.032, 0.0045, w * 1.12 + 0.0018, u0 + 0.0125 - r * 0.0007, fy - 0.03 - r * 0.0095, 'fnPoly', 0, 0.001);
  b.box(0.05, 0.007, w * 1.14, u0 + 0.009, fy - 0.111, 'glockBlack', 0, 0.002);
  b.add(new THREE.CylinderGeometry(0.0045, 0.0045, w * 1.02 + 0.006, 14).rotateZ(Math.PI / 2), 'fnPoly', 0, fy - 0.005, -(u0 + 0.075)); // Sicherungsknopf vor dem Abzug
  b.box(0.0024, 0.0024, w * 1.02 + 0.0066, u0 + 0.075, fy - 0.005, 'dotR', 0, 0.0005);
  pistolDetails(b, { u0, L, ys, H, w, fy, gw: w * 1.12, brand: 'brand3', cal: 'cal57', ser: 'serD', fw: w * 0.51, mu: 0.48, my: 0.5, gl: 0.115 });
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
  trigger(b, u0 + 0.062, fy - 0.012);
  b.ext([[u0 + 0.038, fy - 0.005], [u0 + 0.031, fy - 0.045], [u0 + 0.031, fy - 0.102], [u0 - 0.012, fy - 0.104], [u0 - 0.013, fy - 0.075], [u0 - 0.003, fy - 0.028], [u0 - 0.015, fy - 0.003], [u0 - 0.004, fy + 0.002]], w * 0.96, 'nickel', 0, 0.003);
  b.ext([[u0 + 0.027, fy - 0.015], [u0 + 0.026, fy - 0.097], [u0 - 0.008, fy - 0.098], [u0 - 0.009, fy - 0.074], [u0 + 0.002, fy - 0.028], [u0 + 0.005, fy - 0.015]], w * 1.16, 'wood', 0, 0.004);
  for (const [u, y] of [[0.016, -0.025], [0.004, -0.088]]) b.add(new THREE.CylinderGeometry(0.0028, 0.0028, w * 1.16 + 0.0016, 10).rotateZ(Math.PI / 2), 'brass', 0, fy + y, -(u0 + u));
  b.add(new THREE.TorusGeometry(0.0042, 0.0018, 8, 16).rotateY(Math.PI / 2), 'steel', 0, ys + H * 0.66, -(u0 - 0.006)); // Ringhahn
  b.box(0.006, 0.014, 0.006, u0 - 0.002, ys + H * 0.36, 'steel', 0, 0.0015, 0.45);
  pistolDetails(b, { u0, L, ys, H, w, fy, gw: w * 1.16, brand: 'brand2', cal: 'cal9', ser: 'serE', fw: w * 0.45, mu: 0.6, my: 0.27, mat: 'markD' });
  if (b.hd) for (const s of SIDES) b.disc(u0 + 0.012, fy - 0.056, s * w * 0.582, 0.0062, 0.0012, 'brass');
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
  trigger(b, u0 + 0.072, fy - 0.016, 'chrome');
  b.ext([[u0 + 0.05, fy - 0.006], [u0 + 0.041, fy - 0.108], [u0 + 0.036, fy - 0.117], [u0 - 0.015, fy - 0.116], [u0 - 0.015, fy - 0.085], [u0 - 0.001, fy - 0.032], [u0 - 0.01, fy - 0.006], [u0, fy + 0.002]], w * 0.98, 'rubber', 0, 0.007);
  for (let i = 0; i < 9; i++) b.box(0.036, 0.0028, w * 0.98 + 0.002, u0 + 0.018 - i * 0.0014, fy - 0.026 - i * 0.0088, 'rubber', 0, 0.001, -0.15);
  b.add(new THREE.CylinderGeometry(0.0055, 0.0055, w * 0.98 + 0.0028, 16).rotateZ(Math.PI / 2), 'deagleSteel', 0, fy - 0.058, -(u0 + 0.015)); // Medaillon
  b.box(0.052, 0.008, w * 1.12, u0 + 0.011, fy - 0.12, 'deagleSteel', 0, 0.002);
  b.box(0.009, 0.022, 0.011, u0 - 0.004, ys + H * 0.34, 'steel', 0, 0.002, 0.5); // Hahn
  pistolDetails(b, { u0, L, ys, H, w, fy, gw: w * 0.98, brand: 'brand', cal: 'cal50', ser: 'serB', fw: w * 0.45, mu: 0.72, my: 0.32, gl: 0.124, mat: 'markD' });
  return pistolAnchors(b, u0, fy, { grip: V(u0 + 0.017, fy - 0.05), fore: V(u0 + 0.011, fy - 0.066, -0.014), muzzle: V(u1 + 0.014, my), eject: V(u0 + 0.078, ys + H, 0.012), gripAngle: 0.25 });
}

// ---------------- Detailbausteine (nur Ego-Ansicht, siehe GunBuilder.hd) ----------------
const oval = (rx, ry, n = 20, cy = 0) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
const SIDES = [-1, 1];
// Abzug mit geschwungenem Züngel, Bügel als geschlossener Rahmen
function trigger(b, u, y, mat = 'steel') {
  b.ext([[u + 0.005, y + 0.006], [u + 0.001, y - 0.005, 0.004], [u + 0.003, y - 0.014, 0.004], [u + 0.009, y - 0.02], [u + 0.005, y - 0.021], [u - 0.002, y - 0.014, 0.004], [u - 0.004, y - 0.003], [u - 0.003, y + 0.006]], 0.0065, mat, 0, 0.0012);
}
function guard(b, u0, u1, y, h, mat, w = 0.009) {
  b.ext([[u0, y + 0.003], [u1, y + 0.003], [u1 - 0.002, y - h * 0.5, 0.01], [u1 - 0.012, y - h, 0.008], [u0, y - h, 0.003]], w, mat, 0, 0.0012,
    [[[u0 + 0.004, y - 0.002], [u1 - 0.005, y - 0.002], [u1 - 0.007, y - h * 0.5, 0.008], [u1 - 0.014, y - h + 0.0035, 0.006], [u0 + 0.004, y - h + 0.0035, 0.002]]]);
}
// ergonomischer Pistolengriff mit Fingermulden, aufgerauten Flächen, Bodenplatte und Schraube
function pgrip(b, u, y, mat = 'poly', w = 0.031, k = 1) {
  const P = (a) => a.map(([x, v, r]) => [u + x * k, y + v * k, r]);
  b.ext(P([[0.002, 0.004], [-0.004, -0.014, 0.006], [-0.002, -0.03, 0.006], [-0.011, -0.046, 0.006], [-0.011, -0.058, 0.006], [-0.021, -0.094, 0.006], [-0.028, -0.103, 0.004], [-0.062, -0.1, 0.006], [-0.058, -0.08, 0.02], [-0.043, -0.036, 0.02], [-0.036, -0.014, 0.01], [-0.044, 0.004]]), w, mat, 0, 0.0045);
  if (!b.hd) return;
  if (mat !== 'wood') b.ext(P([[-0.012, -0.018, 0.004], [-0.018, -0.05, 0.01], [-0.028, -0.088, 0.004], [-0.052, -0.088, 0.004], [-0.046, -0.055, 0.02], [-0.034, -0.018, 0.006]]), w + 0.0016, 'grip', 0, 0.0008);
  b.ext(P([[-0.022, -0.0985], [-0.024, -0.106, 0.002], [-0.062, -0.1035, 0.002], [-0.063, -0.097]]), w + 0.002, 'poly', 0, 0.0012);
  b.screw(u - 0.03 * k, y - 0.008 * k, w + 0.001, 0.0032);
}
// Mündungsfeuerdämpfer mit Schlitzen rundum
function flashHider(b, u0, u1, y, r, slots = 6, mat = 'steel') {
  const L = u1 - u0;
  b.lathe([[u0, 0], [u0, r * 0.92], [u0 + 0.004, r], [u0 + L * 0.2, r], [u0 + L * 0.22, r * 0.9], [u0 + L * 0.27, r * 0.9], [u0 + L * 0.29, r], [u1 - 0.002, r], [u1, r * 0.86], [u1, r * 0.55], [u1 - 0.006, r * 0.5], [u1 - 0.006, 0]], y, mat, 0, 20);
  if (b.hd) for (let i = 0; i < slots; i++) { const a = (i + 0.5) / slots * Math.PI * 2; b.slab(L * 0.5, 0.0012, r * 0.42, u0 + L * 0.6, y + Math.cos(a) * r, 'dark', Math.sin(a) * r, 0, -a); }
}
// verdecktes Korn (Ohren) und Lochkimme
function frontPost(b, u, y, h, mat = 'ano', w = 0.017) {
  b.ext([[u - 0.012, y], [u + 0.012, y], [u + 0.006, y + h * 0.55, 0.004], [u - 0.006, y + h * 0.55, 0.004]], w * 0.8, mat, 0, 0.0012);
  for (const s of SIDES) b.ext([[u - 0.006, y + h * 0.45], [u + 0.006, y + h * 0.45], [u + 0.004, y + h, 0.003], [u - 0.004, y + h, 0.003]], 0.0024, mat, s * w * 0.42, 0.0006);
  b.tube(0.0012, u - 0.0012, u + 0.0012, y + h * 0.7, mat, 0, 8);
  b.box(0.0022, h * 0.42, 0.0022, u, y + h * 0.7, 'steel', 0, 0.0005);
}
function aperture(b, u, y, h = 0.024, mat = 'ano') {
  b.box(0.024, 0.008, 0.02, u, y + 0.003, mat, 0, 0.0015);
  b.add(new THREE.TorusGeometry(0.0058, 0.0019, 8, 20), mat, 0, y + h * 0.62, -u);
  for (const s of SIDES) b.ext([[u - 0.009, y], [u + 0.009, y], [u + 0.005, y + h, 0.004], [u - 0.005, y + h, 0.004]], 0.0022, mat, s * 0.0092, 0.0006);
  if (b.hd) { b.knob(u, y + h * 0.4, 0.0052, 0.0125, 'steel', 1); b.pin(u - 0.006, y + 0.003, 0.0215, 0.0016); }
}
// Feuerwahlhebel mit Drehachse und Beschriftung, liegt auf der angegebenen Seite
function selector(b, u, y, x, ang = 0.35, txt = 'fire3') {
  if (!b.hd) return b.box(0.018, 0.005, 0.003, u, y, 'steel', x, 0.001, ang);
  const s = Math.sign(x);
  b.disc(u, y, x, 0.0058, 0.003, 'steel'); b.disc(u, y, x + s * 0.0016, 0.0026, 0.0014, 'dark');
  b.box(0.019, 0.0052, 0.0032, u + Math.cos(ang) * 0.009, y + Math.sin(ang) * 0.009, 'steel', x + s * 0.0012, 0.0013, ang);
  b.mark(txt, u + 0.004, y + 0.0125, 0.026, 0.0046, x - s * 0.0009);
}
// Auswurffenster rechts mit sichtbarem Verschluss
function port(b, u, y, l, h, x) {
  b.slab(l, h, 0.0012, u, y, 'dark', x, 0.001);
  b.box(l * 0.62, h * 0.72, 0.0024, u - l * 0.14, y, 'chrome', x, 0.0008);
  if (!b.hd) return;
  b.box(l * 0.12, h * 0.36, 0.0032, u + l * 0.12, y + h * 0.12, 'steel', x, 0.0006);
  for (const v of SIDES) b.box(l + 0.004, 0.0014, 0.003, u, y + v * (h / 2 + 0.0006), 'steel', x, 0.0005);
}
const slots = (b, u0, n, step, y, l, h, x, mat = 'dark') => { if (b.hd) for (let i = 0; i < n; i++) for (const s of SIDES) b.slab(l, h, 0.0012, u0 + i * step, y, mat, s * x, Math.min(l, h) * 0.45); };
const pins = (b, w, list, r = 0.0026) => list.forEach(([u, y, k]) => (k ? b.screw(u, y, w, r * 1.3) : b.pin(u, y, w, r)));
// Schaftkappe mit Rillen
function buttpad(b, u, y, h, w) {
  b.box(0.014, h, w, u, y, 'rubber', 0, 0.005);
  if (b.hd) for (let i = 0; i < 9; i++) b.slab(0.0148, 0.0022, w * 0.86, u - 0.0006, y - h * 0.4 + i * h * 0.1, 'dark', 0, 0.0006);
}

// ---------------- Gewehre ----------------
function ak(b, galil = false) {
  const furn = galil ? 'polyLight' : 'wood', st = galil ? 'ano' : 'akSteel';
  // Gehäuse: gestanztes Blech mit Nietreihen und Magazinschacht-Prägung
  b.ext([[-0.122, 0.002, 0.004], [0.2, 0.0, 0.003], [0.2, 0.054], [-0.122, 0.054]], 0.033, st, 0, 0.0018);
  b.ext([[0.168, 0.004], [0.2, 0.004], [0.2, 0.06, 0.004], [0.168, 0.06]], 0.036, st, 0, 0.0018); // vorderer Block
  // gewölbter Deckel mit Querrippen
  const dome = (w, h) => [[-w, 0], [w, 0], [w, h * 0.45], [w * 0.82, h * 0.78], [w * 0.4, h], [-w * 0.4, h], [-w * 0.82, h * 0.78], [-w, h * 0.45]];
  b.prism(dome(0.0158, 0.024), -0.118, 0.166, 0.052, st, 0.0014);
  if (b.hd) {
    for (let i = 0; i < 6; i++) b.prism(dome(0.0168, 0.0252), -0.092 + i * 0.03, -0.083 + i * 0.03, 0.052, st, 0.0012);
    b.box(0.014, 0.009, 0.009, -0.122, 0.064, 'steel', 0, 0.002); // Deckelverriegelung
    pins(b, 0.0345, [[-0.108, 0.014], [-0.108, 0.036], [-0.092, 0.025], [0.022, 0.014], [0.056, 0.014], [0.15, 0.012]]);
    pins(b, 0.0375, [[0.176, 0.016], [0.19, 0.016], [0.176, 0.044], [0.19, 0.044]]);
    for (const s of SIDES) b.ext([[0.1, 0.008, 0.006], [0.148, 0.008, 0.006], [0.148, 0.03, 0.006], [0.1, 0.03, 0.006]], 0.0018, st, s * 0.0168, 0.0008);
    // Montageschiene links
    b.box(0.078, 0.015, 0.0045, -0.03, 0.034, 'steel', -0.0182, 0.0014); b.box(0.074, 0.0026, 0.006, -0.03, 0.0395, 'steel', -0.0186, 0.0008);
    for (const u of [-0.056, -0.004]) b.disc(u, 0.031, -0.0208, 0.0028, 0.0012, 'chrome');
    b.mark(galil ? 'cal556' : 'cal762', 0.072, 0.045, 0.052, 0.0058, -0.0168); b.mark('serA', 0.178, 0.031, 0.028, 0.005, -0.0183);
    b.mark('brand', 0.055, 0.044, 0.06, 0.0055, 0.0168);
  }
  port(b, 0.07, 0.05, 0.09, 0.011, 0.0166);
  // langer Sicherungshebel rechts, Drehpunkt hinten
  b.ext([[-0.06, 0.03, 0.005], [-0.06, 0.042, 0.005], [0.03, 0.046, 0.002], [0.052, 0.036, 0.003], [0.03, 0.034, 0.002]], 0.0026, 'steel', 0.0184, 0.0006);
  guard(b, 0.0, 0.078, 0.0, 0.03, 'steel'); trigger(b, 0.036, -0.004);
  b.box(0.016, 0.02, 0.012, 0.087, -0.008, 'steel', 0, 0.003, 0.2); // Magazinhebel
  pgrip(b, 0.002, 0.0, furn, 0.03);
  // Visier: Schiebekimme mit Skala
  b.box(0.054, 0.016, 0.026, 0.205, 0.066, st, 0, 0.003);
  b.box(0.062, 0.0035, 0.013, 0.197, 0.0765, 'steel', 0, 0.001, 0.07);
  b.box(0.008, 0.007, 0.017, 0.198, 0.0775, 'steel', 0, 0.0012, 0.07); b.box(0.004, 0.0075, 0.014, 0.168, 0.0775, 'steel', 0, 0.0008);
  if (b.hd) { b.slab(0.0045, 0.0028, 0.003, 0.168, 0.0805, 'dark'); for (let i = 0; i < 6; i++) b.slab(0.0008, 0.0006, 0.009, 0.178 + i * 0.0065, 0.0777 + i * 0.00046, 'dotW'); }
  // Handschutz
  if (galil) {
    b.prism(oval(0.023, 0.028, 20, 0.0), 0.2, 0.425, 0.032, 'polyLight', 0.003);
    slots(b, 0.235, 7, 0.026, 0.047, 0.016, 0.005, 0.0195);
    if (b.hd) for (let i = 0; i < 12; i++) b.prism(oval(0.0238, 0.0288), 0.222 + i * 0.016, 0.226 + i * 0.016, 0.0315, 'polyLight', 0.0008);
  } else {
    b.ext([[0.2, -0.004, 0.004], [0.25, -0.012, 0.03], [0.32, -0.01, 0.03], [0.405, 0.004, 0.006], [0.405, 0.044], [0.2, 0.05]], 0.044, 'wood', 0, 0.009);
    b.prism(dome(0.0165, 0.026), 0.232, 0.385, 0.053, 'wood', 0.003);
    b.box(0.01, 0.05, 0.047, 0.405, 0.022, 'steel', 0, 0.004); b.box(0.008, 0.05, 0.046, 0.204, 0.022, 'steel', 0, 0.004);
    b.tube(0.0125, 0.222, 0.234, 0.066, 'steel', 0, 14); b.tube(0.0125, 0.383, 0.397, 0.066, 'steel', 0, 14);
    slots(b, 0.262, 3, 0.042, 0.065, 0.02, 0.0045, 0.0166); slots(b, 0.262, 3, 0.05, 0.03, 0.03, 0.005, 0.0222, 'woodDark');
  }
  // Gasrohr, Gasblock, Lauf, Putzstock
  b.tube(0.0088, 0.38, 0.466, 0.066, 'steel', 0, 16);
  b.ext([[0.436, 0.032, 0.003], [0.474, 0.032, 0.003], [0.474, 0.058], [0.462, 0.078, 0.005], [0.436, 0.078, 0.004]], 0.02, st, 0, 0.002);
  b.lathe([[0.19, 0], [0.19, 0.012], [0.42, 0.0112], [0.43, 0.0098], [0.606, 0.0092], [0.606, 0]], 0.045, 'steel', 0, 18);
  if (b.hd) { b.tube(0.0026, 0.4, 0.6, 0.0305, 'chrome', 0, 8); b.tube(0.0036, 0.598, 0.606, 0.0305, 'chrome', 0, 8); for (let i = 0; i < 4; i++) b.tube(0.0098, 0.404 + i * 0.007, 0.407 + i * 0.007, 0.066, 'steel', 0, 14); }
  b.box(0.02, 0.026, 0.017, 0.57, 0.052, st, 0, 0.003); frontPost(b, 0.57, 0.064, 0.034, st);
  if (galil) flashHider(b, 0.604, 0.655, 0.045, 0.0118);
  else { b.lathe([[0.602, 0], [0.602, 0.0118], [0.64, 0.0118], [0.644, 0.0105], [0.655, 0.0105], [0.655, 0.006], [0.65, 0]], 0.045, 'steel', 0, 18); b.box(0.018, 0.006, 0.019, 0.645, 0.036, 'steel', 0, 0.002, -0.3); }
  muzzleHole(b, 0.6555, 0.045, 0.0055);
  b.ringLoop(0.405, -0.008, 0, 'steel');
  // Spannhebel (beweglich)
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.012, 0.01, 0.02, 0.13, 0.052, 'steel', 0.025, 0.003);
  b.add(new THREE.SphereGeometry(0.0072, 12, 10), 'steel', 0.036, 0.0535, -0.131);
  b.box(0.08, 0.006, 0.004, 0.09, 0.052, 'chrome', 0.0165, 0.001);
  const mag = b.sub('mag'); b.into(mag);
  b.curvedMag(0.125, 0.2, 0.058, 0.05, 0.62, 0.025, galil ? 'ano' : 'bakelite');
  b.into();
  if (galil) {
    // Klappschaft aus zwei Rohren
    for (const [y0, y1] of [[0.045, 0.045], [0.014, 0.004]]) { const m = b.tube(0.0062, -0.13, -0.365, 0, 'steel', 0, 12); m.position.y = (y0 + y1) / 2; m.rotation.x = -(y1 - y0) / 0.235; }
    b.box(0.03, 0.058, 0.026, -0.132, 0.03, 'ano', 0, 0.004); b.box(0.02, 0.05, 0.012, -0.25, 0.028, 'ano', 0, 0.003);
    b.ext([[-0.362, 0.058, 0.006], [-0.38, 0.056, 0.006], [-0.384, -0.034, 0.008], [-0.37, -0.04, 0.006], [-0.36, -0.02, 0.01]], 0.03, 'ano', 0, 0.004); buttpad(b, -0.386, 0.01, 0.09, 0.03);
    if (b.hd) { b.pin(-0.138, 0.03, 0.029, 0.005); b.screw(-0.372, 0.04, 0.031, 0.003); }
    b.ext([[0.196, 0.078], [0.214, 0.078], [0.206, 0.108, 0.006], [0.12, 0.112, 0.006], [0.12, 0.103, 0.004], [0.194, 0.1, 0.006]], 0.013, 'polyLight', 0, 0.003); // Tragegriff
  } else {
    b.ext([[-0.12, 0.052], [-0.2, 0.05, 0.04], [-0.42, 0.036, 0.006], [-0.428, -0.084, 0.006], [-0.4, -0.084, 0.01], [-0.21, -0.02, 0.05], [-0.12, 0.002]], 0.037, 'wood', 0, 0.008);
    b.box(0.007, 0.124, 0.039, -0.431, -0.024, 'steel', 0, 0.003);
    b.ringLoop(-0.35, -0.066, 0, 'steel');
    if (b.hd) { for (const y of [0.018, -0.066]) b.add(new THREE.CylinderGeometry(0.004, 0.004, 0.0012, 12).rotateX(Math.PI / 2), 'chrome', 0, y, 0.4352); b.slab(0.03, 0.02, 0.0008, -0.434, -0.026, 'dark'); b.box(0.026, 0.044, 0.0385, -0.118, 0.027, 'steel', 0, 0.002); pins(b, 0.0395, [[-0.118, 0.016, 1], [-0.118, 0.038, 1]]); }
  }
  return b.done({
    grip: V(-0.03, -0.045), fore: V(0.31, 0.0), muzzle: V(0.66, 0.045), eject: V(0.04, 0.055, 0.02),
    magPos: V(0.17, -0.12), gripAngle: 0.35, foreKind: 'under', type: 'rifle',
  });
}
function m4(b, sil) {
  const A = 'ano';
  // unteres Gehäuse mit Magazinschacht, oberes Gehäuse mit Hülsenabweiser
  b.ext([[-0.1, 0.004, 0.004], [0.088, 0.0, 0.003], [0.092, -0.03, 0.003], [0.172, -0.026, 0.004], [0.172, 0.036], [-0.1, 0.036]], 0.0255, A, 0, 0.0022);
  b.ext([[0.09, 0.012], [0.172, 0.012], [0.175, -0.032, 0.003], [0.088, -0.036, 0.003]], 0.0305, A, 0, 0.0025);
  b.prism([[-0.0138, 0], [0.0138, 0], [0.0148, 0.012], [0.0138, 0.028], [0.0098, 0.035], [-0.0098, 0.035], [-0.0138, 0.028], [-0.0148, 0.012]], -0.1, 0.2, 0.034, A, 0.0016);
  b.rail(-0.085, 0.195, 0.068, A);
  port(b, 0.055, 0.051, 0.066, 0.016, 0.0144);
  b.ext([[-0.002, 0.042, 0.004], [0.014, 0.042, 0.004], [0.014, 0.06, 0.004], [0.004, 0.06, 0.006]], 0.01, A, 0.0165, 0.002); // Hülsenabweiser
  b.tube(0.0062, -0.045, -0.012, 0.05, A, 0.018, 14); // Schließhilfe
  if (b.hd) {
    b.box(0.066, 0.0028, 0.0035, 0.055, 0.0395, 'steel', 0.0152, 0.001); // Staubdeckel
    for (let i = 0; i < 6; i++) b.slab(0.0012, 0.0128, 0.0128, -0.047 + i * 0.0018, 0.05, 'steel', 0.018, 0.004);
    pins(b, 0.0272, [[0.16, 0.024], [-0.078, 0.022], [0.028, 0.013], [0.058, 0.013]], 0.0034);
    // Verschlussfang und Magazinknopf
    b.ext([[0.079, 0.012, 0.003], [0.088, 0.012, 0.003], [0.087, 0.032, 0.002], [0.097, 0.036, 0.003], [0.097, 0.044, 0.003], [0.079, 0.04, 0.003]], 0.004, 'steel', -0.0145, 0.001);
    for (let i = 0; i < 4; i++) b.slab(0.008, 0.0009, 0.0046, 0.09, 0.0365 + i * 0.0018, 'dark', -0.0146);
    b.disc(0.082, 0.015, 0.0145, 0.0048, 0.004, 'steel');
    b.mark('brand', 0.131, 0.0055, 0.056, 0.0056, -0.0155); b.mark('cal556', 0.131, -0.0035, 0.044, 0.0048, -0.0155); b.mark('serB', 0.131, -0.0125, 0.034, 0.0046, -0.0155);
    b.mark('cal556', 0.131, 0.0, 0.05, 0.0055, 0.0155);
    for (let i = 0; i < 8; i++) for (const s of SIDES) b.slab(0.0014, 0.03, 0.0012, 0.099 + i * 0.0092, -0.016, 'dark', s * 0.0153); // Riffelung am Schacht
  }
  selector(b, -0.012, 0.022, -0.0146);
  guard(b, 0.0, 0.086, 0.0, 0.03, A); trigger(b, 0.042, -0.003); pgrip(b, 0.004, 0.0, 'poly', 0.029);
  const bolt = b.sub('bolt'); b.into(bolt);
  b.ext([[-0.112, 0.06, 0.002], [-0.094, 0.06], [-0.094, 0.068], [-0.112, 0.068, 0.002]], 0.014, A, 0, 0.0014);
  for (const s of SIDES) b.box(0.011, 0.007, 0.017, -0.106, 0.064, A, s * 0.0125, 0.002, 0);
  if (b.hd) for (const s of SIDES) for (let i = 0; i < 4; i++) b.slab(0.0008, 0.0076, 0.0015, -0.112, 0.064, 'dark', s * (0.009 + i * 0.003));
  b.into();
  // ovaler Handschutz mit Rippen und Hitzeschild, Deltaring
  b.lathe([[0.198, 0.013], [0.198, 0.026], [0.206, 0.026], [0.216, 0.0225], [0.216, 0]], 0.043, A, 0, 24);
  b.prism(oval(0.0225, 0.0255, 24), 0.214, 0.436, 0.042, 'poly', 0.0025);
  if (b.hd) {
    for (let i = 0; i < 13; i++) b.prism(oval(0.0236, 0.0266, 24), 0.222 + i * 0.0162, 0.2305 + i * 0.0162, 0.042, 'poly', 0.0014);
    for (let i = 0; i < 6; i++) b.slab(0.009, 0.0012, 0.005, 0.2346 + i * 0.0324, 0.0676, 'dark', 0, 0.002);
    b.slab(0.222, 0.0016, 0.0465, 0.325, 0.042, 'dark');
  }
  b.tube(0.0245, 0.434, 0.441, 0.042, A, 0, 22);
  b.lathe([[0.43, 0], [0.43, 0.0095], [0.505, 0.0095], [0.506, 0.0085], [0.52, 0.0085], [0.521, 0.0095], [0.546, 0.0095], [0.546, 0]], 0.045, 'steel', 0, 18);
  // dreieckiger Kornträger
  b.ext([[0.462, 0.034, 0.003], [0.512, 0.034, 0.003], [0.512, 0.054], [0.496, 0.1, 0.004], [0.482, 0.1, 0.004]], 0.013, A, 0, 0.002, [[[0.48, 0.059, 0.003], [0.502, 0.059, 0.003], [0.491, 0.082, 0.003]]]);
  frontPost(b, 0.489, 0.092, 0.024, A, 0.015);
  b.tube(0.0028, 0.436, 0.468, 0.061, 'chrome', 0, 8); b.ringLoop(0.487, 0.03, 0, 'steel');
  aperture(b, -0.066, 0.078, 0.03, A);
  let mu;
  if (sil) {
    b.lathe([[0.54, 0], [0.54, 0.0155], [0.545, 0.0178], [0.575, 0.0178], [0.577, 0.0168], [0.583, 0.0168], [0.585, 0.0178], [0.69, 0.0178], [0.692, 0.0168], [0.697, 0.0168], [0.699, 0.0178], [0.704, 0.015], [0.704, 0.007], [0.7, 0]], 0.045, A, 0, 28); mu = 0.71;
    if (b.hd) { for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283; b.slab(0.024, 0.0016, 0.0016, 0.559, 0.045 + Math.cos(a) * 0.0178, A, Math.sin(a) * 0.0178, 0, -a); } b.mark('sil', 0.635, 0.05, 0.05, 0.0052, -0.0177); }
    muzzleHole(b, 0.7045, 0.045, 0.006);
  } else { flashHider(b, 0.54, 0.592, 0.045, 0.0112); muzzleHole(b, 0.5925, 0.045, 0.0052); mu = 0.6; }
  const mag = b.sub('mag'); b.into(mag);
  b.curvedMag(0.133, 0.17, 0.062, 0.058, 0.25, 0.0225, 'magGrey', -0.02);
  b.into();
  // Schubschaft auf Pufferrohr
  b.tube(0.0142, -0.1, -0.275, 0.044, A, 0, 20); b.tube(0.0172, -0.1, -0.11, 0.044, A, 0, 20);
  b.ext([[-0.198, 0.062, 0.004], [-0.336, 0.064, 0.006], [-0.346, 0.058, 0.004], [-0.346, -0.05, 0.006], [-0.326, -0.052, 0.006], [-0.306, -0.018, 0.015], [-0.23, 0.02, 0.012], [-0.198, 0.024, 0.004]], 0.032, 'poly', 0, 0.006, b.hd ? [[[-0.312, 0.022, 0.004], [-0.33, 0.022, 0.004], [-0.33, -0.026, 0.004], [-0.318, -0.01, 0.006]]] : null);
  buttpad(b, -0.35, 0.007, 0.108, 0.034);
  if (b.hd) {
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; b.slab(0.007, 0.0022, 0.003, -0.107, 0.044 + Math.cos(a) * 0.0172, 'dark', Math.sin(a) * 0.0172, 0, -a); }
    b.box(0.09, 0.006, 0.01, -0.15, 0.028, A, 0, 0.0015); for (let i = 0; i < 4; i++) b.slab(0.005, 0.001, 0.005, -0.125 - i * 0.016, 0.0246, 'dark');
    b.box(0.028, 0.007, 0.012, -0.235, 0.012, 'poly', 0, 0.002, 0.25); slots(b, -0.232, 3, -0.028, 0.045, 0.018, 0.006, 0.0157); b.pin(-0.215, 0.034, 0.034, 0.0034); b.ringLoop(-0.128, 0.024, -0.012, 'steel');
  }
  return b.done({ grip: V(-0.03, -0.045), fore: V(0.32, 0.01), muzzle: V(mu, 0.045), eject: V(0.04, 0.05, 0.018), magPos: V(0.18, -0.14), gripAngle: 0.35, foreKind: 'under', type: 'rifle' });
}
function sg552(b) {
  const G = 'sgGrey';
  b.ext([[-0.122, 0.0, 0.004], [0.2, -0.002, 0.004], [0.2, 0.034], [-0.122, 0.036]], 0.031, G, 0, 0.0028);
  b.prism([[-0.0165, 0], [0.0165, 0], [0.0165, 0.024], [0.011, 0.034], [-0.011, 0.034], [-0.0165, 0.024]], -0.122, 0.205, 0.035, G, 0.0018);
  if (b.hd) {
    for (const s of SIDES) { b.box(0.2, 0.0035, 0.0018, 0.04, 0.0385, G, s * 0.0168, 0.0008); b.ext([[0.09, 0.004, 0.005], [0.16, 0.004, 0.005], [0.16, 0.028, 0.005], [0.09, 0.028, 0.005]], 0.002, G, s * 0.0155, 0.0008); }
    pins(b, 0.0325, [[-0.108, 0.02], [0.186, 0.018], [0.02, 0.012], [0.056, 0.012]], 0.0034);
    b.mark('brand2', 0.03, 0.05, 0.062, 0.0056, -0.0167); b.mark('cal556', 0.12, 0.05, 0.046, 0.0052, -0.0167); b.mark('serC', 0.125, 0.016, 0.034, 0.005, -0.0168);
    b.box(0.022, 0.006, 0.004, 0.07, 0.032, 'steel', -0.0172, 0.0014);
  }
  port(b, 0.05, 0.05, 0.07, 0.014, 0.0165); selector(b, -0.014, 0.018, -0.0172, 0.5, 'fire4');
  guard(b, 0.0, 0.084, -0.002, 0.03, G); trigger(b, 0.04, -0.004); pgrip(b, 0.002, 0.0, 'poly', 0.031);
  b.ext([[0.2, 0.002, 0.004], [0.27, -0.004, 0.02], [0.362, 0.006, 0.008], [0.362, 0.056, 0.008], [0.2, 0.066, 0.004]], 0.043, 'poly', 0, 0.01);
  slots(b, 0.228, 5, 0.026, 0.046, 0.017, 0.007, 0.0216); slots(b, 0.228, 5, 0.026, 0.028, 0.017, 0.007, 0.0216);
  if (b.hd) { for (let i = 0; i < 9; i++) b.box(0.006, 0.006, 0.036, 0.222 + i * 0.0145, 0.0015, 'poly', 0, 0.002); b.screw(0.35, 0.02, 0.0435, 0.0035); }
  b.box(0.02, 0.026, 0.02, 0.366, 0.056, G, 0, 0.003); b.tube(0.0065, 0.36, 0.385, 0.062, 'steel', 0, 12);
  b.lathe([[0.36, 0], [0.36, 0.0098], [0.43, 0.0092], [0.484, 0.0092], [0.484, 0]], 0.045, 'steel', 0, 18);
  frontPost(b, 0.375, 0.066, 0.026, G); flashHider(b, 0.48, 0.525, 0.045, 0.0118); muzzleHole(b, 0.5255, 0.045, 0.0052);
  b.rail(-0.09, 0.17, 0.07, G); b.ring(-0.045, 0.105, 0.016); b.ring(0.075, 0.105, 0.016);
  b.scope(-0.09, 0.14, 0.105, 0.0155, 0.022, 0.02);
  const mag = b.sub('mag'); b.into(mag);
  b.curvedMag(0.13, 0.17, 0.06, 0.055, 0.3, 0.024, 'smokePoly');
  b.into();
  b.box(0.022, 0.052, 0.026, -0.13, 0.03, 'steel', 0, 0.004);
  b.ext([[-0.138, 0.058, 0.006], [-0.35, 0.054, 0.008], [-0.36, 0.036, 0.004], [-0.36, -0.042, 0.006], [-0.342, -0.046, 0.006], [-0.31, -0.012, 0.02], [-0.16, 0.004, 0.012], [-0.138, 0.012, 0.004]], 0.03, 'poly', 0, 0.006, [[[-0.175, 0.04, 0.006], [-0.315, 0.036, 0.008], [-0.312, 0.012, 0.008], [-0.175, 0.02, 0.006]]]);
  buttpad(b, -0.364, 0.004, 0.096, 0.031);
  if (b.hd) { b.pin(-0.132, 0.03, 0.029, 0.0045); b.knob(-0.132, 0.044, 0.0045, 0.0145, 'steel', -1); b.ringLoop(-0.33, -0.036, 0, 'steel'); }
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.013, 0.01, 0.022, 0.12, 0.05, 'steel', 0.027, 0.003); b.box(0.016, 0.014, 0.009, 0.12, 0.05, 'poly', 0.037, 0.004);
  b.into();
  return b.done({ grip: V(-0.03, -0.045), fore: V(0.28, 0.005), muzzle: V(0.53, 0.045), eject: V(0.04, 0.05, 0.02), magPos: V(0.17, -0.12), gripAngle: 0.35, foreKind: 'under', type: 'rifle', scopeY: 0.105 });
}
function g3like(b, sg550) {
  const mat = sg550 ? 'sgGrey' : 'ano', furn = sg550 ? 'olive' : 'poly';
  b.ext([[-0.142, 0.002, 0.006], [0.24, 0.0, 0.004], [0.24, 0.034], [-0.142, 0.034]], 0.03, sg550 ? mat : furn, 0, 0.0035);
  b.prism(sg550 ? [[-0.0165, 0], [0.0165, 0], [0.0165, 0.024], [0.011, 0.034], [-0.011, 0.034], [-0.0165, 0.024]] : [[-0.0165, 0], [0.0165, 0], [0.0182, 0.01], [0.0165, 0.022], [0.012, 0.031], [0.004, 0.035], [-0.004, 0.035], [-0.012, 0.031], [-0.0165, 0.022], [-0.0182, 0.01]], -0.142, 0.245, 0.032, mat, 0.0018);
  if (b.hd) {
    for (const s of SIDES) { b.box(0.33, 0.004, 0.002, 0.05, 0.0365, mat, s * 0.0176, 0.001); b.ext([[0.112, 0.004, 0.006], [0.19, 0.004, 0.006], [0.19, 0.03, 0.006], [0.112, 0.03, 0.006]], 0.0022, mat, s * 0.0152, 0.0008); }
    pins(b, 0.0318, [[-0.128, 0.018], [-0.112, 0.018], [0.098, 0.012], [0.022, 0.014], [0.055, 0.014], [0.224, 0.016]], 0.0032);
    b.mark(sg550 ? 'brand2' : 'brand', 0.02, 0.0505, 0.066, 0.006, -0.0172); b.mark(sg550 ? 'cal556' : 'cal762n', 0.135, 0.05, 0.05, 0.0055, -0.0172); b.mark('serD', 0.15, 0.017, 0.036, 0.005, -0.0166);
    b.box(0.018, 0.012, 0.006, 0.1, 0.0, 'steel', 0, 0.002, 0.2);
  }
  port(b, 0.07, 0.05, 0.075, 0.014, 0.0172); selector(b, -0.016, 0.018, -0.0162, 0.45, 'fire2');
  guard(b, 0.0, 0.086, 0.0, 0.031, sg550 ? mat : furn); trigger(b, 0.042, -0.003); pgrip(b, 0.002, 0.0, furn, 0.031);
  // Vorderschaft
  b.ext([[0.24, 0.0, 0.004], [0.32, -0.006, 0.03], [0.484, 0.01, 0.008], [0.484, 0.056, 0.008], [0.24, 0.066, 0.004]], 0.046, furn, 0, 0.011);
  slots(b, 0.268, 7, 0.028, 0.046, 0.018, 0.0065, 0.0231); slots(b, 0.268, 7, 0.028, 0.026, 0.018, 0.0065, 0.0231);
  if (b.hd) { for (let i = 0; i < 12; i++) b.box(0.006, 0.006, 0.034, 0.268 + i * 0.0165, 0.001 + (i > 5 ? (i - 5) * 0.0011 : 0), furn, 0, 0.002); b.screw(0.474, 0.022, 0.0465, 0.0035); b.tube(0.0215, 0.482, 0.49, 0.035, mat, 0, 20); }
  b.lathe([[0.48, 0], [0.48, 0.0118], [0.56, 0.0112], [0.561, 0.0102], [0.724, 0.0098], [0.724, 0]], 0.045, 'steel', 0, 20);
  if (!sg550) b.tube(0.0085, 0.24, 0.52, 0.064, 'steel', 0, 14);
  flashHider(b, 0.72, 0.785, 0.045, 0.0138, 7); muzzleHole(b, 0.7855, 0.045, 0.0058);
  // eingeklapptes Zweibein mit Gelenk, Federn und Füßen
  b.box(0.022, 0.018, 0.034, 0.508, 0.028, 'steel', 0, 0.004);
  for (const s of SIDES) { b.tube(0.0042, 0.51, 0.69, 0.021, 'steel', s * 0.0135, 10); b.box(0.016, 0.009, 0.011, 0.694, 0.02, 'rubber', s * 0.0135, 0.003); if (b.hd) { b.tube(0.0054, 0.55, 0.6, 0.021, 'ano', s * 0.0135, 12); for (let i = 0; i < 4; i++) b.tube(0.0049, 0.62 + i * 0.012, 0.623 + i * 0.012, 0.021, 'dark', s * 0.0135, 10); } }
  b.rail(-0.1, 0.18, 0.066, mat);
  b.ring(-0.055, 0.108, 0.017); b.ring(0.105, 0.108, 0.017);
  b.scope(-0.11, 0.18, 0.108, 0.0165, 0.027, 0.021);
  const mag = b.sub('mag'); b.into(mag);
  if (sg550) b.curvedMag(0.15, 0.13, 0.06, 0.056, 0.2, 0.024, 'smokePoly');
  else b.curvedMag(0.15, 0.1, 0.06, 0.058, 0.05, 0.026, 'ano', 0);
  b.into();
  // Präzisionsschaft mit verstellbarer Wangenauflage und Kappe
  b.ext([[-0.142, 0.064, 0.006], [-0.25, 0.066, 0.02], [-0.4, 0.066, 0.006], [-0.42, 0.06, 0.004], [-0.42, -0.066, 0.006], [-0.4, -0.07, 0.008], [-0.35, -0.03, 0.02], [-0.24, -0.026, 0.02], [-0.19, 0.0, 0.02], [-0.142, 0.002, 0.004]], 0.037, furn, 0, 0.008,
    [[[-0.25, -0.012, 0.006], [-0.335, -0.014, 0.008], [-0.35, 0.006, 0.008], [-0.3, 0.026, 0.01], [-0.25, 0.024, 0.008]]]);
  b.ext([[-0.245, 0.072, 0.006], [-0.26, 0.094, 0.01], [-0.375, 0.094, 0.01], [-0.385, 0.072, 0.006]], 0.034, 'poly', 0, 0.006);
  if (b.hd) { for (const u of [-0.275, -0.355]) b.tube(0.003, u - 0.003, u + 0.003, 0.07, 'chrome', 0, 8); b.knob(-0.315, 0.05, 0.007, 0.0195, 'steel', -1); pins(b, 0.0385, [[-0.16, 0.02, 1], [-0.395, 0.03, 1]]); for (const y of [0.035, -0.04]) b.box(0.014, 0.008, 0.008, -0.425, y, 'chrome', 0, 0.001); b.ringLoop(-0.38, -0.066, 0, 'steel'); }
  buttpad(b, -0.436, 0.0, 0.142, 0.037);
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.012, 0.012, 0.022, 0.2, 0.055, 'steel', -0.026, 0.003); b.tube(0.0062, 0.186, 0.214, 0.055, 'ano', -0.037, 12);
  b.into();
  return b.done({ grip: V(-0.03, -0.045), fore: V(0.35, 0.005), muzzle: V(0.79, 0.045), eject: V(0.05, 0.05, 0.02), magPos: V(0.19, -0.11), gripAngle: 0.35, foreKind: 'under', type: 'sniper', scopeY: 0.108 });
}
function boltRifle(b, awp) {
  const S = awp ? 'green' : 'poly';
  if (awp) {
    b.ext([[0.36, 0.002, 0.008], [0.36, 0.04, 0.004], [-0.115, 0.044, 0.01], [-0.19, 0.068, 0.03], [-0.44, 0.074, 0.01], [-0.466, 0.064, 0.008], [-0.468, -0.078, 0.008], [-0.44, -0.088, 0.01], [-0.35, -0.032, 0.03], [-0.16, -0.028, 0.02], [-0.108, -0.106, 0.01], [-0.056, -0.108, 0.01], [-0.052, -0.05, 0.02], [-0.04, -0.014, 0.012], [0.08, -0.014, 0.004], [0.1, -0.004, 0.01]], 0.048, S, 0, 0.01,
      [[[-0.205, -0.012, 0.01], [-0.33, -0.014, 0.014], [-0.375, 0.018, 0.012], [-0.355, 0.046, 0.01], [-0.205, 0.044, 0.01]]]);
    b.ext([[-0.22, 0.074, 0.006], [-0.24, 0.09, 0.012], [-0.4, 0.09, 0.012], [-0.415, 0.074, 0.006]], 0.042, 'poly', 0, 0.008); // Wangenauflage
    buttpad(b, -0.478, -0.006, 0.164, 0.047); b.box(0.008, 0.156, 0.046, -0.469, -0.006, 'poly', 0, 0.002);
    if (b.hd) {
      pins(b, 0.0492, [[0.33, 0.022, 1], [0.24, 0.022, 1], [0.13, 0.022, 1], [0.02, 0.024, 1], [-0.09, 0.022, 1], [-0.165, 0.026, 1], [-0.41, 0.04, 1], [-0.42, -0.045, 1]], 0.0036);
      for (const s of SIDES) b.ext([[-0.066, -0.028, 0.01], [-0.066, -0.094, 0.006], [-0.1, -0.094, 0.006], [-0.128, -0.05, 0.01], [-0.126, -0.03, 0.01]], 0.0016, 'grip', s * 0.0238, 0.0008); // Griffflächen
      for (const s of SIDES) b.ext([[0.345, 0.008, 0.004], [0.345, 0.018, 0.004], [0.1, 0.012, 0.004], [0.11, 0.002, 0.004]], 0.0014, 'greenDark', s * 0.0238, 0.0006);
      b.mark('brand3', 0.075, 0.034, 0.08, 0.0072, -0.0243, 'markW'); b.mark('mag338', -0.045, 0.0345, 0.054, 0.006, -0.0243, 'markW'); b.mark('warn', -0.4, -0.02, 0.05, 0.014, -0.0243, 'markW');
      b.ringLoop(0.34, -0.004, 0, 'steel'); b.ringLoop(-0.42, -0.086, 0, 'steel');
    }
  } else {
    b.ext([[0.4, 0.008, 0.01], [0.4, 0.034, 0.004], [-0.1, 0.04, 0.01], [-0.18, 0.05, 0.03], [-0.42, 0.046, 0.006], [-0.428, -0.068, 0.006], [-0.405, -0.072, 0.01], [-0.15, -0.026, 0.05], [-0.105, -0.08, 0.012], [-0.062, -0.082, 0.012], [-0.052, -0.04, 0.02], [-0.036, -0.012, 0.01], [0.08, -0.01, 0.01], [0.24, -0.002, 0.04]], 0.04, S, 0, 0.01);
    buttpad(b, -0.436, -0.012, 0.118, 0.039); b.box(0.004, 0.116, 0.04, -0.428, -0.012, 'magGrey', 0, 0.001);
    if (b.hd) {
      for (const s of SIDES) { b.ext([[-0.062, -0.03, 0.01], [-0.07, -0.072, 0.006], [-0.1, -0.07, 0.006], [-0.118, -0.03, 0.012]], 0.0016, 'grip', s * 0.0198, 0.0008); b.ext([[0.32, 0.008, 0.006], [0.32, 0.026, 0.006], [0.14, 0.022, 0.006], [0.14, 0.0, 0.006]], 0.0016, 'grip', s * 0.0198, 0.0008); }
      b.mark('brand3', 0.05, 0.03, 0.07, 0.0064, -0.0204, 'markW'); b.ringLoop(0.37, 0.004, 0, 'steel'); b.ringLoop(-0.38, -0.066, 0, 'steel');
      for (const s of SIDES) b.tube(0.0036, 0.3, 0.4, 0.012, 'steel', s * 0.011, 10); // eingeklapptes Zweibein
      b.box(0.02, 0.012, 0.03, 0.4, 0.012, 'steel', 0, 0.003);
    }
  }
  guard(b, 0.0, 0.072, -0.008, 0.025, 'steel', 0.011); trigger(b, 0.034, -0.01, 'chrome');
  // System mit Ladefenster, Hülsenbrücke und Schlagbolzenmutter
  const M = 'blued';
  b.prism([[-0.0155, -0.012], [0.0155, -0.012], [0.0165, 0], [0.012, 0.0125], [0.005, 0.0165], [-0.005, 0.0165], [-0.012, 0.0125], [-0.0165, 0]], -0.1, 0.185, 0.05, M, 0.0016);
  port(b, 0.055, 0.055, 0.075, 0.013, 0.0152);
  b.lathe([[-0.128, 0], [-0.128, 0.006], [-0.124, 0.0095], [-0.1, 0.0125], [-0.1, 0]], 0.05, 'steel', 0, 18);
  const L = awp ? 0.74 : 0.68;
  b.lathe([[0.18, 0], [0.18, 0.0155], [0.215, 0.0152], [0.25, 0.0122], [0.45, 0.0105], [L, 0.0092], [L, 0]], 0.05, M, 0, 22);
  if (b.hd) {
    b.box(0.014, 0.009, 0.0045, -0.088, 0.058, 'steel', -0.0155, 0.0015); b.disc(-0.082, 0.058, -0.0182, 0.0016, 0.001, 'dotR'); // Sicherung
    b.mark('serE', 0.1, 0.0515, 0.04, 0.005, -0.0166); b.mark(awp ? 'mag338' : 'cal762n', 0.155, 0.0515, 0.042, 0.005, -0.0166);
    if (awp) for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + 0.52; b.slab(0.3, 0.0012, 0.0036, 0.44, 0.05 + Math.cos(a) * 0.0106, 'dark', Math.sin(a) * 0.0106, 0, -a); } // Kannelierung
    b.box(0.09, 0.006, 0.018, 0.03, 0.068, M, 0, 0.0015); pins(b, 0.0335, [[0.17, 0.045]], 0.0024);
  }
  if (awp) {
    b.lathe([[L - 0.004, 0], [L - 0.004, 0.0135], [L, 0.015], [L + 0.016, 0.015], [L + 0.018, 0.012], [L + 0.023, 0.012], [L + 0.025, 0.015], [L + 0.038, 0.015], [L + 0.04, 0.012], [L + 0.045, 0.012], [L + 0.047, 0.015], [L + 0.062, 0.015], [L + 0.065, 0.013], [L + 0.065, 0]], 0.05, M, 0, 22);
    for (const u of [0.0205, 0.0425]) b.slab(0.005, 0.02, 0.0262, L + u, 0.05, 'dark'); muzzleHole(b, L + 0.0655, 0.05, 0.007);
  } else { b.lathe([[L - 0.016, 0], [L - 0.016, 0.0108], [L, 0.0108], [L + 0.002, 0.009], [L + 0.002, 0]], 0.05, M, 0, 18); muzzleHole(b, L + 0.0025, 0.05); }
  b.ring(-0.05, 0.1, 0.0175, M, 0.035); b.ring(0.11, 0.1, 0.0175, M, 0.035);
  b.scope(-0.12, awp ? 0.24 : 0.2, 0.1, 0.017, awp ? 0.03 : 0.025, 0.022);
  const mag = b.sub('mag'); b.into(mag);
  b.ext([[0.086, 0.004], [0.156, 0.004], [0.154, -0.036, 0.004], [0.088, -0.032, 0.004]], 0.03, 'steel', 0, 0.003);
  if (b.hd) { for (const s of SIDES) b.box(0.05, 0.0028, 0.0016, 0.121, -0.02, 'steel', s * 0.0152, 0.0008); b.box(0.078, 0.005, 0.034, 0.121, -0.035, 'poly', 0, 0.002, -0.06); }
  b.into();
  const bolt = b.sub('bolt'); b.into(bolt);
  bolt.position.set(0.016, 0.05, 0.05);
  b.add(new THREE.CylinderGeometry(0.0036, 0.0046, 0.06, 12), 'chrome', 0.03, -0.02, 0, 0, 0, Math.PI / 2 + 0.5);
  b.add(new THREE.SphereGeometry(0.0105, 16, 12), awp ? 'poly' : 'steel', 0.058, -0.035, 0);
  if (b.hd) b.add(new THREE.CylinderGeometry(0.0066, 0.0066, 0.004, 14), 'steel', 0.048, -0.0295, 0, 0, 0, Math.PI / 2 + 0.5);
  b.into();
  return b.done({
    grip: V(-0.07, -0.05), fore: V(0.24, -0.005), muzzle: V(L + (awp ? 0.07 : 0.01), 0.05), eject: V(0.06, 0.06, 0.02),
    magPos: V(0.12, -0.1), gripAngle: 0.45, foreKind: 'under', type: 'sniper', scopeY: 0.1, boltAction: true,
  });
}
function famas(b) {
  // Bullpup: Kunststoffschale hinten, Mittelstück, langer Tragegriff mit Zielkanal
  b.ext([[-0.32, -0.03, 0.01], [-0.324, 0.05, 0.012], [-0.29, 0.064, 0.01], [-0.02, 0.062, 0.01], [-0.02, -0.012], [-0.2, -0.026, 0.02]], 0.044, 'polyLight', 0, 0.009);
  b.ext([[-0.03, -0.012, 0.004], [-0.03, 0.06], [0.24, 0.064, 0.006], [0.3, 0.05, 0.008], [0.3, 0.008, 0.008], [0.23, -0.008, 0.02], [0.09, -0.016, 0.01]], 0.04, 'poly', 0, 0.008);
  b.ext([[-0.245, 0.06], [-0.225, 0.104, 0.012], [-0.2, 0.122, 0.01], [0.17, 0.122, 0.01], [0.195, 0.104, 0.012], [0.225, 0.062], [0.178, 0.062], [0.152, 0.098, 0.01], [-0.186, 0.098, 0.01], [-0.205, 0.062]], 0.02, 'poly', 0, 0.005);
  for (const s of SIDES) b.box(0.3, 0.008, 0.004, -0.015, 0.126, 'poly', s * 0.008, 0.0015);
  frontPost(b, 0.165, 0.112, 0.022, 'ano', 0.014); b.add(new THREE.TorusGeometry(0.005, 0.0016, 8, 18), 'steel', 0, 0.127, 0.19);
  if (b.hd) {
    slots(b, -0.13, 6, 0.045, 0.112, 0.024, 0.005, 0.0101); slots(b, 0.12, 5, 0.026, 0.042, 0.014, 0.014, 0.0201);
    for (let i = 0; i < 9; i++) for (const s of SIDES) b.box(0.0035, 0.03, 0.0018, -0.3 + i * 0.0095, 0.012, 'polyLight', s * 0.022, 0.001);
    pins(b, 0.0452, [[-0.275, 0.045, 1], [-0.045, 0.02, 1], [-0.235, 0.0]], 0.0034); pins(b, 0.0412, [[0.09, 0.004], [0.215, 0.012, 1], [0.0, 0.03]], 0.0034);
    b.mark('brand2', -0.11, 0.046, 0.07, 0.0065, -0.0222); b.mark('cal556', 0.045, 0.047, 0.05, 0.006, -0.0202); b.mark('serB', -0.11, 0.036, 0.04, 0.005, -0.0222);
    b.ext([[-0.03, -0.0125], [-0.028, 0.0585], [-0.024, 0.0585], [-0.026, -0.0125]], 0.0452, 'dark', 0, 0.0004);
    b.ringLoop(-0.24, 0.074, -0.01, 'steel');
  }
  port(b, -0.15, 0.035, 0.06, 0.018, 0.0222); selector(b, 0.09, -0.003, -0.0215, 2.6, 'fire3');
  guard(b, 0.0, 0.088, -0.012, 0.034, 'poly'); trigger(b, 0.044, -0.018); pgrip(b, 0.002, -0.01, 'poly', 0.031);
  b.lathe([[0.29, 0], [0.29, 0.013], [0.3, 0.0098], [0.462, 0.0092], [0.462, 0]], 0.035, 'steel', 0, 18);
  if (b.hd) for (let i = 0; i < 5; i++) b.tube(0.0108, 0.4 + i * 0.008, 0.403 + i * 0.008, 0.035, 'steel', 0, 16);
  flashHider(b, 0.46, 0.505, 0.035, 0.0118); muzzleHole(b, 0.5055, 0.035, 0.0052);
  for (const s of SIDES) { b.tube(0.0034, 0.15, 0.39, 0.068, 'steel', s * 0.0165, 10); b.box(0.014, 0.01, 0.009, 0.393, 0.068, 'rubber', s * 0.0165, 0.003); } // Zweibein am Griff
  b.box(0.05, 0.016, 0.046, -0.298, -0.034, 'rubber', 0, 0.006); buttpad(b, -0.327, 0.012, 0.088, 0.042);
  const mag = b.sub('mag'); b.into(mag);
  b.curvedMag(-0.16, 0.12, 0.06, 0.058, 0.1, 0.022, 'magGrey', -0.015);
  b.into();
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.026, 0.014, 0.01, 0.13, 0.09, 'steel', 0, 0.003); if (b.hd) for (let i = 0; i < 4; i++) b.slab(0.0014, 0.0145, 0.0106, 0.122 + i * 0.005, 0.09, 'dark');
  b.into();
  return b.done({ grip: V(-0.03, -0.055), fore: V(0.2, -0.01), muzzle: V(0.51, 0.035), eject: V(-0.15, 0.04, 0.025), magPos: V(-0.12, -0.12), gripAngle: 0.35, foreKind: 'under', type: 'rifle', sightY: 0.125 });
}
function aug(b) {
  b.ext([[-0.352, -0.03, 0.012], [-0.356, 0.044, 0.012], [-0.32, 0.056, 0.015], [-0.1, 0.056, 0.02], [0.13, 0.054, 0.012], [0.162, 0.04, 0.01], [0.162, 0.002, 0.01], [0.12, -0.012, 0.008], [0.06, -0.09, 0.02], [0.0, -0.104, 0.02], [-0.088, -0.108, 0.012], [-0.072, -0.03, 0.015], [-0.13, -0.034, 0.01]], 0.046, 'olive', 0, 0.011,
    [[[0.088, -0.014, 0.008], [0.042, -0.08, 0.014], [-0.006, -0.09, 0.012], [-0.026, -0.082, 0.01], [-0.012, -0.016, 0.01]]]);
  buttpad(b, -0.36, 0.006, 0.086, 0.045);
  b.prism([[-0.013, 0], [0.013, 0], [0.013, 0.016], [0.008, 0.024], [-0.008, 0.024], [-0.013, 0.016]], -0.15, 0.185, 0.05, 'ano', 0.0018); // Alugehäuse
  trigger(b, 0.02, -0.024, 'poly');
  if (b.hd) {
    b.ext([[-0.042, -0.03, 0.008], [-0.052, -0.092, 0.006], [-0.078, -0.096, 0.006], [-0.066, -0.03, 0.008]], 0.0482, 'grip', 0, 0.0008);
    pins(b, 0.0475, [[-0.03, 0.03], [0.1, 0.02], [-0.3, 0.03, 1]], 0.0036); b.box(0.012, 0.012, 0.05, -0.06, 0.012, 'poly', 0, 0.003); // Sicherungsbolzen
    b.ext([[-0.31, -0.012, 0.01], [-0.31, 0.034, 0.01], [-0.24, 0.036, 0.01], [-0.24, -0.01, 0.01]], 0.0476, 'olive', 0, 0.0014);
    for (const s of SIDES) { b.slab(0.2, 0.0016, 0.0012, -0.12, 0.048, 'dark', s * 0.0232); for (let i = 0; i < 5; i++) b.box(0.004, 0.028, 0.0018, 0.112 + i * 0.0095, 0.022, 'olive', s * 0.0232, 0.001); }
    b.mark('brand2', -0.19, 0.022, 0.066, 0.0064, -0.0234); b.mark('serC', -0.19, 0.011, 0.036, 0.005, -0.0234); b.mark('cal556', 0.04, 0.0615, 0.044, 0.005, -0.0133);
    b.ringLoop(0.175, 0.052, -0.016, 'steel'); b.ringLoop(-0.33, 0.06, 0, 'steel');
  }
  port(b, -0.215, 0.035, 0.055, 0.02, 0.0236);
  b.lathe([[0.16, 0], [0.16, 0.0165], [0.185, 0.0165], [0.19, 0.0112], [0.33, 0.0104], [0.425, 0.0098], [0.425, 0]], 0.03, 'steel', 0, 20);
  b.box(0.042, 0.028, 0.026, 0.222, 0.036, 'ano', 0, 0.005); b.tube(0.007, 0.2, 0.262, 0.053, 'steel', 0, 14);
  if (b.hd) { b.knob(0.258, 0.053, 0.0082, 0.0075, 'steel', 0, 'z'); for (let i = 0; i < 6; i++) b.tube(0.0116, 0.29 + i * 0.01, 0.294 + i * 0.01, 0.03, 'steel', 0, 18); }
  flashHider(b, 0.42, 0.475, 0.03, 0.0126, 5); muzzleHole(b, 0.4755, 0.03, 0.0052);
  // klappbarer Vordergriff mit Rillen
  b.ext([[0.202, 0.022, 0.003], [0.242, 0.022, 0.003], [0.24, -0.02, 0.01], [0.236, -0.068, 0.008], [0.208, -0.068, 0.008], [0.205, -0.02, 0.01]], 0.027, 'olive', 0, 0.007);
  if (b.hd) for (let i = 0; i < 6; i++) b.box(0.0365, 0.0032, 0.0282, 0.222, -0.008 - i * 0.009, 'olive', 0, 0.0014);
  // Tragegriff-Optik
  b.ext([[-0.13, 0.07], [-0.12, 0.09, 0.006], [0.055, 0.09, 0.006], [0.085, 0.07]], 0.02, 'ano', 0, 0.003, b.hd ? [[[-0.08, 0.075, 0.003], [-0.08, 0.084, 0.003], [0.03, 0.084, 0.003], [0.03, 0.075, 0.003]]] : null);
  b.scope(-0.16, 0.1, 0.1, 0.016, 0.022, 0.02, 'ano');
  if (b.hd) { frontPost(b, -0.02, 0.121, 0.009, 'ano', 0.008); b.box(0.008, 0.006, 0.01, -0.08, 0.119, 'ano', 0, 0.001); }
  const mag = b.sub('mag'); b.into(mag);
  b.curvedMag(-0.2, 0.13, 0.058, 0.055, 0.2, 0.024, 'smokePoly', -0.02);
  b.into();
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.012, 0.012, 0.016, 0.08, 0.06, 'steel', -0.02, 0.003); b.box(0.016, 0.016, 0.008, 0.08, 0.06, 'poly', -0.029, 0.003);
  b.into();
  return b.done({ grip: V(-0.035, -0.05), fore: V(0.22, -0.035), muzzle: V(0.48, 0.03), eject: V(-0.25, 0.03, 0.03), magPos: V(-0.18, -0.13), gripAngle: 0.3, foreKind: 'vertical', type: 'rifle', scopeY: 0.1 });
}
function m249(b) {
  const A = 'ano';
  b.ext([[-0.122, -0.018, 0.006], [0.24, -0.02, 0.004], [0.24, 0.066], [-0.122, 0.066, 0.006]], 0.048, A, 0, 0.0035);
  b.prism([[-0.0235, 0], [0.0235, 0], [0.0235, 0.012], [0.016, 0.024], [-0.016, 0.024], [-0.0235, 0.012]], -0.11, 0.16, 0.068, A, 0.0025); // Zuführdeckel
  b.rail(-0.08, 0.14, 0.092, A);
  if (b.hd) {
    b.box(0.022, 0.014, 0.052, -0.112, 0.074, 'steel', 0, 0.004); b.pin(0.165, 0.074, 0.05, 0.005);
    for (const s of SIDES) { b.box(0.3, 0.006, 0.003, 0.05, 0.022, A, s * 0.0245, 0.0014); b.box(0.12, 0.012, 0.003, -0.03, 0.05, A, s * 0.0245, 0.002); }
    pins(b, 0.0495, [[-0.105, 0.0], [-0.105, 0.045], [0.0, 0.0], [0.062, 0.0], [0.2, 0.0], [0.225, 0.045], [0.18, 0.045], [0.12, 0.004]], 0.0034);
    b.box(0.07, 0.022, 0.012, 0.09, 0.058, 'steel', -0.029, 0.003); b.slab(0.055, 0.012, 0.0125, 0.09, 0.058, 'dark', -0.03, 0.001); // Gurtzuführung
    b.mark('brand', -0.045, 0.036, 0.07, 0.007, -0.0247); b.mark('cal556', 0.18, 0.012, 0.05, 0.006, -0.0247); b.mark('serD', -0.045, 0.008, 0.044, 0.0055, -0.0247); b.mark('warn', 0.03, 0.0805, 0.04, 0.011, -0.0238, 'markW');
  }
  port(b, 0.04, 0.0, 0.07, 0.016, 0.0247);
  guard(b, 0.0, 0.086, -0.02, 0.032, A, 0.011); trigger(b, 0.042, -0.024); pgrip(b, 0.002, -0.018, 'poly', 0.033);
  b.ext([[0.24, -0.008, 0.006], [0.34, -0.012, 0.03], [0.46, 0.0, 0.01], [0.46, 0.046, 0.01], [0.24, 0.054, 0.006]], 0.056, 'poly', 0, 0.012);
  slots(b, 0.27, 7, 0.028, 0.034, 0.017, 0.008, 0.0281); slots(b, 0.27, 7, 0.028, 0.012, 0.017, 0.008, 0.0281);
  b.lathe([[0.24, 0], [0.24, 0.0145], [0.47, 0.0142], [0.475, 0.0118], [0.62, 0.0112], [0.785, 0.0104], [0.785, 0]], 0.05, 'steel', 0, 22);
  // gelochtes Hitzeschild auf dem Lauf
  b.prism([[-0.017, 0], [0.017, 0], [0.014, 0.011], [0.006, 0.016], [-0.006, 0.016], [-0.014, 0.011]], 0.245, 0.47, 0.052, A, 0.0015);
  if (b.hd) for (let i = 0; i < 8; i++) { b.slab(0.014, 0.001, 0.008, 0.262 + i * 0.027, 0.0683, 'dark', 0, 0.002); for (const s of SIDES) b.slab(0.014, 0.001, 0.006, 0.262 + i * 0.027, 0.0655, 'dark', s * 0.0102, 0, -s * 0.56); }
  b.tube(0.0088, 0.46, 0.635, 0.022, 'steel', 0, 14); b.box(0.028, 0.044, 0.022, 0.635, 0.036, A, 0, 0.004); if (b.hd) { b.knob(0.655, 0.022, 0.0105, 0.012, 'steel', 0, 'z'); b.pin(0.635, 0.03, 0.0245, 0.003); }
  b.box(0.03, 0.022, 0.018, 0.7, 0.058, A, 0, 0.004); frontPost(b, 0.7, 0.066, 0.036, A);
  aperture(b, -0.06, 0.1, 0.026, A);
  flashHider(b, 0.78, 0.835, 0.05, 0.0136, 6); muzzleHole(b, 0.8355, 0.05, 0.0056);
  b.box(0.026, 0.02, 0.04, 0.615, 0.004, 'steel', 0, 0.004);
  for (const s of SIDES) { b.tube(0.0056, 0.44, 0.62, -0.002, 'steel', s * 0.0165, 12); b.tube(0.0072, 0.47, 0.54, -0.002, A, s * 0.0165, 12); b.box(0.02, 0.012, 0.014, 0.434, -0.002, 'rubber', s * 0.0165, 0.004); }
  // Tragegriff am Lauf
  b.ext([[0.395, 0.066], [0.4, 0.118, 0.008], [0.41, 0.128, 0.008], [0.5, 0.124, 0.008], [0.5, 0.11, 0.006], [0.42, 0.112, 0.006], [0.415, 0.066]], 0.016, 'poly', 0, 0.004);
  if (b.hd) for (let i = 0; i < 6; i++) b.box(0.004, 0.017, 0.0175, 0.432 + i * 0.011, 0.1185, 'poly', 0, 0.0014);
  const mag = b.sub('mag'); b.into(mag);
  b.box(0.115, 0.1, 0.088, 0.1, -0.082, 'olive', -0.01, 0.01); b.box(0.12, 0.014, 0.093, 0.1, -0.034, 'olive', -0.01, 0.004);
  if (b.hd) {
    for (let i = 0; i < 4; i++) b.box(0.0045, 0.078, 0.0915, 0.06 + i * 0.027, -0.088, 'olive', -0.01, 0.002);
    b.box(0.02, 0.026, 0.004, 0.1, -0.045, 'steel', -0.057, 0.0014); b.disc(0.1, -0.052, -0.06, 0.004, 0.002, 'chrome'); b.mark('box200', 0.1, -0.082, 0.07, 0.02, -0.0562, 'markW');
  }
  const n = b.hd ? 9 : 6;
  for (let i = 0; i < n; i++) { const a = i / (n - 1), x = -0.052 + a * a * 0.026, y = -0.024 + a * 0.082, uu = 0.09 + a * 0.004; b.add(new THREE.CylinderGeometry(0.0044, 0.0044, 0.036, 10).rotateX(Math.PI / 2), 'brass', x, y, -uu); b.add(new THREE.ConeGeometry(0.0034, 0.015, 10).rotateX(-Math.PI / 2), 'copper', x, y, -(uu + 0.0255)); if (b.hd) b.box(0.008, 0.0098, 0.0098, uu + 0.002, y, 'dark', x, 0.002); }
  b.into();
  b.ext([[-0.122, 0.058, 0.004], [-0.22, 0.05, 0.03], [-0.4, 0.05, 0.008], [-0.41, 0.04, 0.004], [-0.41, -0.066, 0.006], [-0.385, -0.07, 0.01], [-0.28, -0.03, 0.03], [-0.16, -0.012, 0.02], [-0.122, -0.012, 0.004]], 0.04, 'poly', 0, 0.009, b.hd ? [[[-0.2, 0.022, 0.006], [-0.3, 0.022, 0.008], [-0.3, -0.004, 0.008], [-0.2, 0.004, 0.006]]] : null);
  buttpad(b, -0.418, -0.008, 0.118, 0.041); if (b.hd) { pins(b, 0.0415, [[-0.14, 0.04, 1], [-0.14, 0.004, 1], [-0.37, 0.02, 1]]); b.ringLoop(-0.38, -0.062, 0, 'steel'); }
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.018, 0.012, 0.022, 0.16, 0.04, 'steel', 0.034, 0.003); b.box(0.024, 0.018, 0.009, 0.16, 0.036, 'poly', 0.045, 0.003);
  b.into();
  return b.done({ grip: V(-0.03, -0.065), fore: V(0.34, -0.005), muzzle: V(0.84, 0.05), eject: V(0.05, 0.0, 0.03), magPos: V(0.1, -0.15), gripAngle: 0.35, foreKind: 'under', type: 'mg' });
}

// ---------------- Maschinenpistolen ----------------
function mp5(b) {
  const A = 'ano';
  b.prism([[-0.0145, 0], [0.0145, 0], [0.0165, 0.012], [0.0148, 0.024], [0.0095, 0.033], [-0.0095, 0.033], [-0.0148, 0.024], [-0.0165, 0.012]], -0.122, 0.202, 0.026, A, 0.0018);
  b.ext([[-0.12, 0.002, 0.006], [0.084, 0.0, 0.004], [0.084, 0.028], [-0.12, 0.028]], 0.03, 'poly', 0, 0.0035); // Griffstück
  b.ext([[0.084, 0.0, 0.004], [0.142, -0.008, 0.004], [0.142, 0.03], [0.084, 0.03]], 0.0272, A, 0, 0.0025); // Magazinschacht
  b.tube(0.0085, 0.16, 0.392, 0.066, A, 0, 16); b.tube(0.0094, 0.384, 0.396, 0.066, A, 0, 16);
  if (b.hd) {
    for (const s of SIDES) { b.box(0.26, 0.0035, 0.002, 0.02, 0.0375, A, s * 0.0168, 0.001); for (let i = 0; i < 3; i++) b.box(0.0028, 0.022, 0.0016, 0.098 + i * 0.014, 0.01, A, s * 0.0138, 0.0008); }
    pins(b, 0.0318, [[-0.108, 0.017], [0.074, 0.017], [0.02, 0.014], [0.05, 0.014]], 0.003); b.pin(0.152, 0.032, 0.034, 0.003);
    b.mark('brand', 0.03, 0.046, 0.058, 0.0056, -0.0155); b.mark('cal9', 0.1, 0.0465, 0.034, 0.005, -0.0155); b.mark('serA', 0.113, 0.019, 0.03, 0.0045, -0.0143);
    b.box(0.012, 0.018, 0.007, 0.081, -0.006, 'steel', 0, 0.002, 0.15);
  }
  port(b, 0.06, 0.045, 0.055, 0.013, 0.0158); selector(b, -0.012, 0.016, -0.0158, 0.6, 'fire4');
  // Trommelvisier
  b.box(0.034, 0.008, 0.02, -0.074, 0.062, A, 0, 0.002); b.add(new THREE.CylinderGeometry(0.0098, 0.0098, 0.013, 20), A, 0, 0.0715, 0.074); if (b.hd) { for (let i = 0; i < 4; i++) b.add(new THREE.CylinderGeometry(0.0026, 0.0026, 0.0208, 10).rotateX(Math.PI / 2).rotateY(i * Math.PI / 4), 'dark', 0, 0.0735, 0.074); b.screw(-0.074, 0.062, 0.021, 0.0024); }
  guard(b, 0.0, 0.08, 0.002, 0.03, 'poly'); trigger(b, 0.038, -0.002); pgrip(b, 0.0, 0.002, 'poly', 0.031, 0.96);
  b.ext([[0.2, 0.004, 0.004], [0.25, -0.006, 0.02], [0.35, 0.0, 0.02], [0.372, 0.012, 0.006], [0.372, 0.05, 0.006], [0.2, 0.054, 0.004]], 0.04, 'poly', 0, 0.012);
  if (b.hd) { for (let i = 0; i < 9; i++) for (const s of SIDES) b.box(0.007, 0.026, 0.0022, 0.226 + i * 0.0148, 0.022, 'poly', s * 0.0198, 0.001); b.pin(0.362, 0.03, 0.0415, 0.003); slots(b, 0.23, 4, 0.034, 0.0435, 0.022, 0.004, 0.0186); }
  b.lathe([[0.37, 0], [0.37, 0.0085], [0.408, 0.0085], [0.41, 0.0102], [0.428, 0.0102], [0.43, 0.009], [0.43, 0]], 0.035, 'steel', 0, 18); if (b.hd) for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283; b.slab(0.006, 0.003, 0.004, 0.419, 0.035 + Math.cos(a) * 0.011, 'steel', Math.sin(a) * 0.011, 0.001, -a); }
  muzzleHole(b, 0.4305, 0.035, 0.0055);
  b.ext([[0.374, 0.026, 0.003], [0.39, 0.026, 0.003], [0.388, 0.074], [0.376, 0.074]], 0.013, A, 0, 0.002); b.add(new THREE.TorusGeometry(0.0125, 0.0022, 10, 26), A, 0, 0.0855, -0.382); b.box(0.0025, 0.014, 0.0025, 0.382, 0.08, 'steel', 0, 0.0005); // Ringkorn
  const mag = b.sub('mag'); b.into(mag);
  b.curvedMag(0.112, 0.17, 0.034, 0.032, 0.5, 0.021, 'magGrey', 0.0);
  b.into();
  b.box(0.012, 0.056, 0.03, -0.126, 0.029, A, 0, 0.003);
  b.ext([[-0.13, 0.056, 0.004], [-0.2, 0.05, 0.03], [-0.33, 0.05, 0.008], [-0.338, 0.036, 0.004], [-0.338, -0.056, 0.006], [-0.318, -0.06, 0.008], [-0.286, -0.018, 0.02], [-0.18, 0.006, 0.03], [-0.13, 0.004, 0.004]], 0.031, 'poly', 0, 0.007, b.hd ? [[[-0.3, 0.012, 0.005], [-0.322, 0.012, 0.004], [-0.322, -0.03, 0.004], [-0.306, -0.012, 0.008]]] : null);
  buttpad(b, -0.342, -0.004, 0.11, 0.031); if (b.hd) { pins(b, 0.0318, [[-0.15, 0.04, 1], [-0.15, 0.018, 1]]); b.ringLoop(-0.128, 0.03, -0.02, 'steel'); }
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.012, 0.008, 0.02, 0.27, 0.066, 'steel', -0.016, 0.002); b.tube(0.0058, 0.258, 0.282, 0.066, 'poly', -0.028, 12);
  b.into();
  return b.done({ grip: V(-0.035, -0.045), fore: V(0.28, 0.0), muzzle: V(0.44, 0.035), eject: V(0.06, 0.045, 0.02), magPos: V(0.14, -0.12), gripAngle: 0.35, foreKind: 'under', type: 'smg' });
}
function ump(b) {
  b.ext([[-0.122, -0.006, 0.006], [0.09, -0.01, 0.004], [0.16, -0.022, 0.006], [0.22, -0.01, 0.012], [0.264, 0.012, 0.008], [0.264, 0.05, 0.008], [0.24, 0.062, 0.006], [-0.122, 0.062, 0.008]], 0.039, 'poly', 0, 0.007);
  b.rail(-0.06, 0.2, 0.062, 'ano');
  if (b.hd) {
    b.slab(0.36, 0.0014, 0.0394, 0.06, 0.03, 'dark'); // Trennfuge
    for (const s of SIDES) { for (let i = 0; i < 4; i++) b.box(0.004, 0.022, 0.002, 0.1 + i * 0.012, 0.004, 'poly', s * 0.0194, 0.001); b.box(0.08, 0.009, 0.0025, 0.205, 0.022, 'ano', s * 0.0195, 0.001); for (let i = 0; i < 6; i++) b.box(0.005, 0.009, 0.0045, 0.174 + i * 0.0125, 0.022, 'ano', s * 0.0198, 0.0008); }
    pins(b, 0.0402, [[-0.105, 0.015], [0.085, 0.014], [0.02, 0.01], [0.052, 0.01], [0.245, 0.04, 1]], 0.0032);
    b.mark('brand3', 0.0, 0.047, 0.07, 0.0066, -0.0197); b.mark('cal45', 0.075, 0.046, 0.034, 0.0056, -0.0197); b.mark('serE', -0.075, 0.042, 0.034, 0.005, -0.0197);
    b.box(0.018, 0.007, 0.004, 0.078, 0.024, 'steel', -0.0205, 0.0015, 0.2);
  }
  port(b, 0.06, 0.045, 0.06, 0.015, 0.0196); selector(b, -0.012, 0.014, -0.0203, 0.5, 'fire4');
  guard(b, 0.0, 0.082, -0.008, 0.029, 'poly'); trigger(b, 0.04, -0.012); pgrip(b, 0.0, -0.006, 'poly', 0.032, 0.95);
  b.lathe([[0.25, 0], [0.25, 0.013], [0.268, 0.013], [0.27, 0.0095], [0.31, 0.0095], [0.312, 0.0115], [0.33, 0.0115], [0.332, 0.0095], [0.332, 0]], 0.035, 'steel', 0, 18); muzzleHole(b, 0.3325, 0.035, 0.0062);
  frontPost(b, 0.238, 0.06, 0.03, 'ano'); aperture(b, -0.082, 0.062, 0.028, 'ano');
  const mag = b.sub('mag'); b.into(mag);
  b.ext([[0.1, 0.0], [0.15, 0.0], [0.15, -0.166, 0.003], [0.105, -0.17, 0.003]], 0.024, 'poly', 0, 0.003);
  b.box(0.054, 0.01, 0.029, 0.128, -0.17, 'poly', 0, 0.003);
  if (b.hd) for (const s of SIDES) { b.box(0.008, 0.12, 0.0018, 0.112, -0.09, 'poly', s * 0.012, 0.0008); b.slab(0.009, 0.11, 0.0012, 0.134, -0.09, 'dark', s * 0.0118, 0.004); for (let i = 0; i < 6; i++) b.tube(0.0052, 0.1305, 0.1375, -0.045 - i * 0.017, 'brass', s * 0.0072, 10); }
  b.into();
  b.box(0.018, 0.05, 0.028, -0.13, 0.028, 'ano', 0, 0.004);
  b.ext([[-0.136, 0.05, 0.006], [-0.315, 0.05, 0.01], [-0.33, 0.036, 0.004], [-0.33, -0.046, 0.006], [-0.31, -0.05, 0.008], [-0.285, -0.012, 0.02], [-0.16, 0.004, 0.012], [-0.136, 0.012, 0.004]], 0.028, 'poly', 0, 0.006, [[[-0.165, 0.035, 0.005], [-0.292, 0.033, 0.008], [-0.288, 0.008, 0.008], [-0.165, 0.018, 0.005]]]);
  buttpad(b, -0.335, 0.0, 0.096, 0.029); if (b.hd) { b.pin(-0.132, 0.03, 0.031, 0.0045); b.ringLoop(-0.31, -0.044, 0, 'steel'); }
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.013, 0.01, 0.018, 0.22, 0.052, 'steel', -0.024, 0.002); b.box(0.02, 0.013, 0.008, 0.22, 0.052, 'poly', -0.034, 0.003);
  b.into();
  return b.done({ grip: V(-0.035, -0.05), fore: V(0.2, -0.01), muzzle: V(0.34, 0.035), eject: V(0.05, 0.05, 0.02), magPos: V(0.13, -0.13), gripAngle: 0.35, foreKind: 'under', type: 'smg' });
}
function p90(b) {
  b.ext([[-0.298, -0.056, 0.012], [-0.302, 0.04, 0.015], [-0.27, 0.058, 0.012], [0.11, 0.06, 0.015], [0.172, 0.038, 0.012], [0.196, 0.004, 0.012], [0.176, -0.022, 0.012], [0.14, -0.032, 0.012], [0.088, -0.1, 0.014], [0.042, -0.106, 0.014], [0.018, -0.044, 0.014], [-0.055, -0.042, 0.012], [-0.096, -0.108, 0.014], [-0.142, -0.11, 0.012], [-0.162, -0.06, 0.02]], 0.052, 'poly', 0, 0.013,
    [[[0.122, -0.03, 0.008], [0.078, -0.09, 0.01], [0.052, -0.09, 0.008], [0.038, -0.034, 0.01]], [[-0.066, -0.05, 0.01], [-0.1, -0.096, 0.008], [-0.13, -0.096, 0.008], [-0.122, -0.05, 0.01]]]);
  buttpad(b, -0.305, -0.008, 0.096, 0.05);
  trigger(b, -0.045, -0.044, 'steel');
  if (b.hd) {
    b.slab(0.4, 0.0014, 0.0525, -0.08, 0.036, 'dark');
    for (const s of SIDES) { b.ext([[-0.27, -0.03, 0.008], [-0.27, 0.022, 0.008], [-0.2, 0.024, 0.008], [-0.2, -0.026, 0.008]], 0.0018, 'grip', s * 0.0258, 0.0008); for (let i = 0; i < 6; i++) b.box(0.005, 0.03, 0.002, 0.1 + i * 0.0105, 0.01, 'poly', s * 0.026, 0.001); }
    pins(b, 0.053, [[-0.18, 0.0], [0.08, 0.015], [-0.02, 0.01, 1]], 0.0034); b.disc(-0.042, -0.026, -0.0265, 0.0075, 0.003, 'steel'); b.disc(-0.042, -0.026, -0.0285, 0.0016, 0.001, 'dotR');
    b.mark('brand3', -0.1, 0.024, 0.07, 0.0068, -0.0263); b.mark('cal57', 0.03, 0.024, 0.04, 0.006, -0.0263); b.mark('serB', -0.1, 0.012, 0.036, 0.005, -0.0263); b.ringLoop(-0.27, 0.05, -0.024, 'steel');
  }
  b.lathe([[0.19, 0], [0.19, 0.013], [0.205, 0.013], [0.207, 0.0088], [0.224, 0.0088], [0.226, 0.011], [0.25, 0.011], [0.252, 0.0092], [0.252, 0]], 0.02, 'steel', 0, 18); muzzleHole(b, 0.2525, 0.02, 0.0045);
  if (b.hd) for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; b.slab(0.015, 0.001, 0.003, 0.239, 0.02 + Math.cos(a) * 0.0109, 'dark', Math.sin(a) * 0.0109, 0, -a); }
  // Reflexvisier auf Sockel mit Schienen
  b.ext([[-0.01, 0.082], [0.004, 0.096, 0.004], [0.09, 0.096, 0.004], [0.11, 0.058], [0.098, 0.056], [0.09, 0.082]], 0.02, 'ano', 0, 0.003);
  b.tube(0.0125, 0.012, 0.078, 0.108, 'ano', 0, 22); b.tube(0.0142, 0.066, 0.08, 0.108, 'ano', 0, 22); b.tube(0.0142, 0.01, 0.02, 0.108, 'ano', 0, 22);
  b.add(new THREE.CircleGeometry(0.0112, 22), 'lens', 0, 0.108, -0.0094); const l = b.add(new THREE.CircleGeometry(0.0118, 22), 'lens', 0, 0.108, -0.0806); l.rotation.y = Math.PI;
  if (b.hd) { b.add(new THREE.CircleGeometry(0.0009, 10), 'redDot', 0, 0.108, -0.0092); b.knob(0.045, 0.108, 0.0055, 0.0165, 'steel', 1); b.screw(0.03, 0.09, 0.021, 0.0026); b.screw(0.07, 0.09, 0.021, 0.0026); for (const s of SIDES) b.rail2(0.03, 0.09, 0.066, 'ano', s * 0.017); }
  const mag = b.sub('mag'); b.into(mag);
  b.box(0.3, 0.018, 0.046, -0.05, 0.071, new THREE.MeshStandardMaterial({ color: 0x9aa0a4, transparent: true, opacity: 0.42, roughness: 0.1, metalness: 0.2 }), 0, 0.006);
  if (b.hd) {
    for (let i = 0; i < 24; i++) { const u = -0.17 + i * 0.0104; b.add(new THREE.CylinderGeometry(0.0038, 0.0038, 0.024, 8).rotateZ(Math.PI / 2), 'brass', -0.004, 0.0705, -u); b.add(new THREE.ConeGeometry(0.003, 0.011, 8).rotateZ(-Math.PI / 2), 'copper', 0.0135, 0.0705, -u); }
    b.box(0.03, 0.019, 0.047, -0.188, 0.071, 'poly', 0, 0.006); b.box(0.012, 0.0185, 0.0468, 0.094, 0.071, 'poly', 0, 0.004);
  }
  b.into();
  const bolt = b.sub('bolt'); b.into(bolt);
  for (const s of SIDES) b.box(0.016, 0.01, 0.009, 0.09, 0.046, 'steel', s * 0.028, 0.003);
  b.into();
  return b.done({ grip: V(-0.11, -0.07), fore: V(0.07, -0.06), muzzle: V(0.26, 0.02), eject: V(-0.2, -0.06, 0.0), magPos: V(-0.05, 0.12), gripAngle: 0.25, foreKind: 'pistol2', type: 'smg' });
}
function mac10(b) {
  const A = 'parker';
  b.ext([[-0.082, 0.026], [0.172, 0.026], [0.172, 0.06, 0.003], [-0.082, 0.06, 0.003]], 0.046, A, 0, 0.0022);
  b.ext([[-0.078, -0.008, 0.003], [0.168, -0.008, 0.003], [0.168, 0.027], [-0.078, 0.027]], 0.043, A, 0, 0.0022);
  if (b.hd) {
    b.slab(0.248, 0.0014, 0.0436, 0.045, 0.0262, 'dark'); b.slab(0.13, 0.0012, 0.0085, 0.05, 0.0612, 'dark', 0, 0.002); // Spannschlitz
    pins(b, 0.0445, [[0.155, 0.01, 1], [-0.066, 0.01], [0.058, 0.008], [0.09, 0.008]], 0.0034);
    for (const s of SIDES) for (let i = 0; i < 3; i++) b.box(0.05, 0.0022, 0.0014, -0.045, 0.038 + i * 0.006, A, s * 0.0232, 0.0006);
    b.mark('brand', 0.06, 0.049, 0.074, 0.0066, -0.0233); b.mark('cal45', 0.06, 0.039, 0.036, 0.0054, -0.0233); b.mark('serD', 0.13, 0.017, 0.036, 0.005, -0.0218); b.mark('fire2', 0.1, 0.018, 0.022, 0.0045, -0.0218);
    b.box(0.02, 0.005, 0.004, 0.112, 0.003, 'steel', -0.0225, 0.0014, 0.3); b.disc(0.106, 0.002, -0.0222, 0.004, 0.003, 'steel');
  }
  port(b, 0.055, 0.045, 0.05, 0.016, 0.0231);
  b.lathe([[0.17, 0], [0.17, 0.0135], [0.18, 0.0135], [0.182, 0.0105], [0.22, 0.0105], [0.222, 0.009], [0.222, 0]], 0.035, 'steel', 0, 18); if (b.hd) for (let i = 0; i < 9; i++) b.tube(0.0112, 0.185 + i * 0.0036, 0.1866 + i * 0.0036, 0.035, 'steel', 0, 16); muzzleHole(b, 0.2225, 0.035, 0.006);
  b.box(0.007, 0.018, 0.013, 0.162, 0.067, 'steel', 0, 0.002); b.ext([[-0.078, 0.058], [-0.066, 0.058], [-0.07, 0.08, 0.004], [-0.078, 0.08, 0.004]], 0.02, 'steel', 0, 0.0015); if (b.hd) b.tube(0.0028, -0.08, -0.064, 0.0735, 'dark', 0, 12);
  guard(b, 0.052, 0.118, -0.008, 0.029, 'steel', 0.008); trigger(b, 0.085, -0.012);
  b.ext([[-0.002, -0.006], [0.05, -0.006], [0.047, -0.05, 0.01], [0.041, -0.108, 0.003], [-0.012, -0.11, 0.003], [-0.006, -0.05, 0.02]], 0.033, 'poly', 0, 0.005);
  if (b.hd) { b.ext([[0.008, -0.022, 0.005], [0.04, -0.022, 0.005], [0.034, -0.098, 0.005], [0.001, -0.099, 0.005]], 0.0346, 'grip', 0, 0.0008); b.box(0.016, 0.007, 0.012, -0.008, -0.106, 'steel', 0, 0.002); }
  const mag = b.sub('mag'); b.into(mag);
  b.ext([[0.003, -0.11], [0.04, -0.11], [0.036, -0.18], [0.0, -0.18]], 0.024, 'steel', 0, 0.002); b.box(0.044, 0.006, 0.028, 0.018, -0.18, 'steel', 0, 0.002, -0.0);
  if (b.hd) for (const s of SIDES) for (let i = 0; i < 4; i++) b.disc(0.02, -0.124 - i * 0.015, s * 0.0121, 0.0018, 0.0008, 'dark');
  b.into();
  // Riemenschlaufe aus Gurtband
  b.ext([[0.148, 0.0, 0.004], [0.186, -0.038, 0.006], [0.18, -0.05, 0.006], [0.166, -0.048, 0.006], [0.138, -0.006, 0.004]], 0.02, 'strap', 0, 0.0014); b.box(0.01, 0.014, 0.024, 0.15, -0.006, 'steel', 0, 0.003);
  // eingeschobene Drahtschulterstütze
  for (const s of SIDES) b.tube(0.0026, -0.112, -0.076, 0.004, 'steel', s * 0.017, 8); b.box(0.006, 0.006, 0.04, -0.113, 0.004, 'steel', 0, 0.0025);
  const bolt = b.sub('bolt'); b.into(bolt);
  b.add(new THREE.CylinderGeometry(0.0062, 0.0048, 0.013, 14), 'steel', 0, 0.0675, -0.08); if (b.hd) b.slab(0.0128, 0.0026, 0.0026, 0.08, 0.0738, 'dark');
  b.into();
  return b.done({ grip: V(0.02, -0.06), fore: V(0.15, -0.045), muzzle: V(0.23, 0.035), eject: V(0.05, 0.05, 0.025), magPos: V(0.02, -0.2), gripAngle: 0.1, foreKind: 'strap', type: 'smg' });
}
function tmp(b) {
  b.ext([[-0.064, 0.0, 0.006], [0.0, -0.01, 0.006], [0.16, -0.01, 0.006], [0.182, 0.008, 0.006], [0.182, 0.05, 0.006], [0.165, 0.058, 0.006], [-0.05, 0.058, 0.008], [-0.064, 0.046, 0.004]], 0.039, 'poly', 0, 0.007);
  b.rail(-0.03, 0.14, 0.057, 'ano');
  if (b.hd) {
    b.slab(0.235, 0.0014, 0.0394, 0.058, 0.026, 'dark');
    for (const s of SIDES) for (let i = 0; i < 5; i++) b.box(0.0045, 0.018, 0.002, -0.05 + i * 0.0085, 0.04, 'poly', s * 0.0194, 0.001, 0.2);
    pins(b, 0.0402, [[-0.048, 0.012], [0.07, 0.006], [0.165, 0.02, 1]], 0.0032); b.pin(0.052, 0.008, 0.042, 0.0045, 'steel');
    b.mark('brand2', 0.06, 0.044, 0.07, 0.0066, -0.0197); b.mark('cal9', 0.125, 0.034, 0.034, 0.005, -0.0197); b.mark('serA', 0.02, 0.016, 0.034, 0.005, -0.0197); b.ringLoop(-0.062, 0.03, -0.014, 'steel');
  }
  port(b, 0.05, 0.042, 0.048, 0.014, 0.0196);
  guard(b, 0.036, 0.122, -0.008, 0.028, 'poly'); trigger(b, 0.072, -0.012);
  b.ext([[-0.002, -0.006], [0.046, -0.006], [0.042, -0.045, 0.01], [0.036, -0.104, 0.003], [-0.014, -0.106, 0.003], [-0.006, -0.05, 0.02]], 0.031, 'poly', 0, 0.005); if (b.hd) b.ext([[0.007, -0.022, 0.005], [0.036, -0.022, 0.005], [0.03, -0.094, 0.005], [-0.002, -0.095, 0.005]], 0.0326, 'grip', 0, 0.0008);
  const mag = b.sub('mag'); b.into(mag);
  b.ext([[0.002, -0.105], [0.035, -0.105], [0.03, -0.17], [-0.002, -0.17]], 0.024, 'ano', 0, 0.002); b.box(0.04, 0.007, 0.028, 0.0135, -0.171, 'poly', 0, 0.002);
  if (b.hd) for (const s of SIDES) for (let i = 0; i < 4; i++) b.disc(0.018, -0.116 - i * 0.014, s * 0.0121, 0.0018, 0.0008, 'brass');
  b.into();
  b.ext([[0.121, -0.006, 0.004], [0.157, -0.006, 0.004], [0.153, -0.04, 0.012], [0.151, -0.08, 0.007], [0.124, -0.08, 0.007], [0.123, -0.04, 0.012]], 0.027, 'poly', 0, 0.007); if (b.hd) for (let i = 0; i < 6; i++) b.box(0.0315, 0.0034, 0.0284, 0.138, -0.022 - i * 0.0092, 'poly', 0, 0.0014);
  b.lathe([[0.178, 0], [0.178, 0.0155], [0.184, 0.0182], [0.205, 0.0182], [0.207, 0.017], [0.212, 0.017], [0.214, 0.0182], [0.32, 0.0182], [0.322, 0.017], [0.327, 0.017], [0.329, 0.0175], [0.335, 0.013], [0.335, 0.007], [0.33, 0]], 0.032, 'ano', 0, 28);
  if (b.hd) { for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283; b.slab(0.017, 0.0016, 0.0016, 0.1945, 0.032 + Math.cos(a) * 0.0182, 'ano', Math.sin(a) * 0.0182, 0, -a); } b.mark('sil', 0.267, 0.037, 0.05, 0.0052, -0.0181); }
  muzzleHole(b, 0.3352, 0.032, 0.0065);
  frontPost(b, 0.15, 0.066, 0.018, 'ano', 0.014); aperture(b, -0.044, 0.056, 0.026, 'ano');
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.012, 0.01, 0.034, -0.062, 0.05, 'steel', 0, 0.003); if (b.hd) for (const s of SIDES) for (let i = 0; i < 3; i++) b.slab(0.0125, 0.0105, 0.001, -0.0622, 0.05, 'dark', s * (0.009 + i * 0.003));
  b.into();
  return b.done({ grip: V(0.015, -0.055), fore: V(0.137, -0.05), muzzle: V(0.34, 0.032), eject: V(0.06, 0.05, 0.02), magPos: V(0.02, -0.19), gripAngle: 0.15, foreKind: 'vertical', type: 'smg' });
}

// ---------------- Schrotflinten ----------------
function shells(b, u, y, x, n = 5) { // Patronenhalter am Gehäuse
  b.box(n * 0.0205 + 0.006, 0.026, 0.004, u, y, 'poly', x, 0.002);
  for (let i = 0; i < n; i++) { const uu = u - (n - 1) * 0.01025 + i * 0.0205, xx = x + Math.sign(x) * 0.0105; b.add(new THREE.CylinderGeometry(0.0088, 0.0088, 0.046, 14), 'shellRed', xx, y + 0.008, -uu); b.add(new THREE.CylinderGeometry(0.0094, 0.0094, 0.012, 14), 'brass', xx, y - 0.018, -uu); b.add(new THREE.CylinderGeometry(0.0106, 0.0106, 0.016, 14, 1, true), 'poly', xx, y, -uu); }
}
function m3(b) {
  const B = 'blued';
  b.ext([[-0.12, 0.0, 0.006], [0.12, -0.005, 0.004], [0.122, 0.058, 0.004], [0.09, 0.064, 0.02], [-0.06, 0.066, 0.02], [-0.122, 0.048, 0.01]], 0.034, B, 0, 0.005);
  port(b, 0.045, 0.044, 0.075, 0.018, 0.0171);
  guard(b, -0.004, 0.08, -0.004, 0.03, B, 0.011); trigger(b, 0.036, -0.006, 'chrome');
  b.lathe([[0.118, 0], [0.118, 0.0142], [0.14, 0.0142], [0.15, 0.0125], [0.655, 0.0115], [0.655, 0.0092], [0.64, 0.0088], [0.64, 0]], 0.045, B, 0, 22); muzzleHole(b, 0.6555, 0.045, 0.0092);
  b.tube(0.0112, 0.12, 0.57, 0.017, B, 0, 18); b.lathe([[0.568, 0], [0.568, 0.0128], [0.584, 0.0128], [0.59, 0.009], [0.59, 0]], 0.017, B, 0, 18);
  b.ext([[0.545, 0.004, 0.008], [0.557, 0.004, 0.008], [0.557, 0.06, 0.008], [0.545, 0.06, 0.008]], 0.03, B, 0, 0.003);
  b.box(0.52, 0.0035, 0.0085, 0.385, 0.0605, B, 0, 0.001); b.tube(0.0022, 0.645, 0.651, 0.0645, 'dotR', 0, 10); // Laufschiene und Perlkorn
  if (b.hd) {
    for (let i = 0; i < 20; i++) b.box(0.007, 0.0045, 0.0045, 0.14 + i * 0.026, 0.0572, B, 0, 0.0008); // Schienenfüße
    for (let i = 0; i < 40; i++) b.slab(0.0012, 0.0006, 0.0075, 0.132 + i * 0.0128, 0.0624, 'dark');
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; b.slab(0.012, 0.0018, 0.002, 0.577, 0.017 + Math.cos(a) * 0.0128, 'steel', Math.sin(a) * 0.0128, 0, -a); }
    pins(b, 0.0355, [[-0.045, 0.008], [0.062, 0.006]], 0.0032); b.pin(-0.02, 0.0, 0.014, 0.0045, 'dotR'); b.box(0.06, 0.006, 0.02, 0.06, -0.005, 'chrome', 0, 0.002);
    b.mark('brand', 0.07, 0.049, 0.066, 0.0066, -0.0174); b.mark('gauge', 0.08, 0.0395, 0.052, 0.0056, -0.0174); b.mark('serC', -0.06, 0.012, 0.038, 0.005, -0.0174); b.ringLoop(0.578, 0.002, 0, 'steel');
  }
  const pump = b.sub('pump'); b.into(pump);
  b.prism(oval(0.0245, 0.0215, 22), 0.198, 0.41, 0.016, 'poly', 0.004);
  for (let i = 0; i < (b.hd ? 14 : 7); i++) b.prism(oval(0.0258, 0.0228, 22), 0.215 + i * (b.hd ? 0.0128 : 0.0256), 0.2225 + i * (b.hd ? 0.0128 : 0.0256), 0.016, 'poly', 0.0016);
  for (const s of SIDES) b.box(0.1, 0.007, 0.0028, 0.16, 0.022, 'steel', s * 0.0128, 0.001); // Schubstangen
  b.into();
  b.ext([[-0.118, 0.046, 0.006], [-0.2, 0.03, 0.04], [-0.42, 0.024, 0.006], [-0.43, -0.088, 0.006], [-0.405, -0.094, 0.01], [-0.24, -0.045, 0.04], [-0.165, -0.04, 0.02], [-0.128, -0.104, 0.012], [-0.08, -0.106, 0.012], [-0.066, -0.055, 0.02], [-0.052, -0.004, 0.012]], 0.036, 'poly', 0, 0.009);
  buttpad(b, -0.437, -0.032, 0.12, 0.037); if (b.hd) { b.ext([[-0.08, -0.03, 0.01], [-0.092, -0.096, 0.006], [-0.12, -0.094, 0.006], [-0.14, -0.045, 0.012], [-0.12, -0.02, 0.012]], 0.0376, 'grip', 0, 0.0008); b.screw(-0.1, 0.024, 0.0365, 0.0034); b.ringLoop(-0.38, -0.09, 0, 'steel'); shells(b, -0.27, 0.0, -0.0195, 4); }
  return b.done({ grip: V(-0.1, -0.055), fore: V(0.3, -0.006), muzzle: V(0.67, 0.045), eject: V(0.03, 0.05, 0.02), magPos: V(0.05, -0.04), gripAngle: 0.55, foreKind: 'pump', type: 'shotgun', pump: true });
}
function xm1014(b) {
  const A = 'ano';
  b.ext([[-0.12, 0.0, 0.006], [0.14, -0.005, 0.004], [0.14, 0.066, 0.003], [-0.09, 0.066, 0.012], [-0.122, 0.05, 0.008]], 0.036, A, 0, 0.005);
  b.rail(-0.09, 0.12, 0.065, A);
  port(b, 0.055, 0.044, 0.078, 0.019, 0.0181);
  if (b.hd) {
    pins(b, 0.0374, [[-0.05, 0.008], [0.06, 0.006], [0.128, 0.01]], 0.0032); b.pin(-0.014, 0.0, 0.014, 0.0045, 'dotR'); b.box(0.055, 0.006, 0.02, 0.065, -0.006, 'chrome', 0, 0.002);
    b.mark('brand3', -0.02, 0.051, 0.07, 0.0068, -0.0184); b.mark('gauge', -0.02, 0.041, 0.052, 0.0056, -0.0184); b.mark('serE', -0.08, 0.018, 0.036, 0.005, -0.0184); shells(b, 0.07, 0.034, -0.0196, 5);
  }
  guard(b, 0.0, 0.08, -0.004, 0.03, A, 0.011); trigger(b, 0.038, -0.006); pgrip(b, 0.002, -0.003, 'poly', 0.032, 0.97);
  b.lathe([[0.138, 0], [0.138, 0.0145], [0.16, 0.0125], [0.625, 0.0116], [0.625, 0.0128], [0.64, 0.0128], [0.64, 0.0092], [0.63, 0]], 0.048, A, 0, 22); muzzleHole(b, 0.6405, 0.048, 0.0092);
  b.tube(0.0122, 0.14, 0.552, 0.018, A, 0, 18); b.lathe([[0.55, 0], [0.55, 0.0136], [0.566, 0.0136], [0.572, 0.01], [0.572, 0]], 0.018, A, 0, 18); b.ext([[0.52, 0.004, 0.008], [0.533, 0.004, 0.008], [0.533, 0.064, 0.008], [0.52, 0.064, 0.008]], 0.031, A, 0, 0.003);
  b.ext([[0.156, -0.006, 0.006], [0.25, -0.012, 0.03], [0.42, -0.006, 0.02], [0.446, 0.006, 0.008], [0.446, 0.056, 0.01], [0.156, 0.062, 0.006]], 0.048, 'poly', 0, 0.012);
  if (b.hd) { for (const s of SIDES) b.ext([[0.19, 0.002, 0.006], [0.41, 0.004, 0.006], [0.41, 0.026, 0.006], [0.19, 0.026, 0.006]], 0.0018, 'grip', s * 0.0238, 0.0008); slots(b, 0.2, 6, 0.04, 0.043, 0.026, 0.005, 0.0241); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; b.slab(0.012, 0.0018, 0.002, 0.559, 0.018 + Math.cos(a) * 0.0136, 'steel', Math.sin(a) * 0.0136, 0, -a); } b.ringLoop(0.53, 0.002, 0, 'steel'); }
  frontPost(b, 0.615, 0.058, 0.03, A); aperture(b, -0.07, 0.075, 0.026, A);
  b.tube(0.0145, -0.12, -0.3, 0.036, A, 0, 20); b.tube(0.0175, -0.12, -0.13, 0.036, A, 0, 20);
  b.ext([[-0.2, 0.056, 0.004], [-0.395, 0.056, 0.008], [-0.406, 0.046, 0.004], [-0.406, -0.066, 0.006], [-0.385, -0.07, 0.008], [-0.35, -0.03, 0.02], [-0.24, 0.008, 0.02], [-0.2, 0.014, 0.004]], 0.034, 'poly', 0, 0.008, b.hd ? [[[-0.36, 0.01, 0.006], [-0.388, 0.01, 0.005], [-0.388, -0.036, 0.005], [-0.368, -0.018, 0.01]]] : null);
  buttpad(b, -0.413, -0.006, 0.122, 0.036); if (b.hd) { slots(b, -0.235, 4, -0.03, 0.042, 0.02, 0.006, 0.0169); b.box(0.028, 0.007, 0.012, -0.24, 0.004, 'poly', 0, 0.002, 0.25); }
  const bolt = b.sub('bolt'); b.into(bolt);
  b.box(0.014, 0.01, 0.024, 0.08, 0.044, 'steel', 0.027, 0.003); b.box(0.02, 0.013, 0.008, 0.08, 0.044, 'steel', 0.038, 0.003);
  b.into();
  return b.done({ grip: V(-0.03, -0.05), fore: V(0.3, -0.008), muzzle: V(0.65, 0.048), eject: V(0.04, 0.05, 0.02), magPos: V(0.05, -0.04), gripAngle: 0.35, foreKind: 'under', type: 'shotgun' });
}

// ---------------- Messer, Granaten, C4 ----------------
function knife(b) {
  // Klinge mit Hohlkehle, Hohlschliff und Sägerücken
  b.ext([[0.0, -0.012], [0.13, -0.0125, 0.02], [0.17, -0.007, 0.02], [0.203, 0.007], [0.168, 0.0125, 0.02], [0.135, 0.0165], [0.0, 0.0165]], 0.0052, 'blade', 0, 0.0022);
  b.ext([[0.004, -0.0135], [0.13, -0.014, 0.02], [0.172, -0.008, 0.02], [0.2055, 0.007], [0.165, -0.0035, 0.02], [0.13, -0.0075, 0.02], [0.004, -0.0072]], 0.0012, 'edge', 0, 0.0005);
  if (b.hd) {
    for (const s of SIDES) b.ext([[0.012, 0.0055, 0.0018], [0.112, 0.0055, 0.0018], [0.112, 0.0092, 0.0018], [0.012, 0.0092, 0.0018]], 0.0008, 'steel', s * 0.0023, 0.0002);
    for (let i = 0; i < 11; i++) b.ext([[0.03 + i * 0.008, 0.0155], [0.0375 + i * 0.008, 0.0155], [0.0315 + i * 0.008, 0.0205]], 0.0046, 'blade', 0, 0.0004);
    b.mark('knife', 0.036, -0.0005, 0.04, 0.0044, -0.00275); b.mark('knife', 0.036, -0.0005, 0.04, 0.0044, 0.00275);
  }
  b.ext([[-0.012, -0.03, 0.004], [0.0, -0.028, 0.003], [0.001, 0.026, 0.003], [-0.004, 0.033, 0.004], [-0.012, 0.03, 0.003]], 0.02, 'steel', 0, 0.003); // Parierstange
  if (b.hd) b.disc(-0.0055, 0.0245, 0, 0.003, 0.0212, 'dark');
  b.lathe([[-0.012, 0], [-0.012, 0.0138], [-0.03, 0.013], [-0.06, 0.0148], [-0.095, 0.0136], [-0.112, 0.0158], [-0.122, 0.0138], [-0.122, 0]], 0, 'rubber', 0, 20);
  const n = b.hd ? 12 : 6; for (let i = 0; i < n; i++) b.lathe([[-0.024 - i * (0.084 / n), 0.0132], [-0.0255 - i * (0.084 / n), 0.0154], [-0.0285 - i * (0.084 / n), 0.0154], [-0.03 - i * (0.084 / n), 0.0132]], 0, 'rubber', 0, 18);
  b.lathe([[-0.12, 0], [-0.12, 0.0148], [-0.124, 0.0162], [-0.132, 0.0162], [-0.137, 0.012], [-0.137, 0]], 0, 'steel', 0, 20); if (b.hd) { b.pin(-0.128, 0, 0.0335, 0.0022, 'dark'); b.ringLoop(-0.134, -0.016, 0, 'steel'); }
  return b.done({ grip: V(-0.06, 0), fore: V(-0.06, 0), muzzle: V(0.2, 0), eject: V(0, 0), gripAngle: 0, foreKind: 'none', type: 'knife', knifeGrip: true });
}
function grenade(b, kind) {
  const Y = (prof, m, seg = 26) => b.add(new THREE.LatheGeometry(prof.map(([y, r]) => new THREE.Vector2(r, y)), seg), m);
  if (kind === 'he') {
    // Splittermantel mit Kerben
    const prof = []; for (let i = 0; i <= 28; i++) { const t = i / 28, y = -0.042 + t * 0.084, r = 0.0345 * Math.sqrt(Math.max(0.0, 1 - ((y / 0.0445) ** 2))); prof.push([y, Math.max(0.0001, r - (b.hd && i > 3 && i < 25 && i % 4 === 0 ? 0.0022 : 0))]); }
    const body = Y(prof, 'nadeOlive', b.hd ? 40 : 28);
    if (b.hd) { // senkrechte Kerben: jede vierte Segmentspalte nach innen gezogen
      const g = body.geometry, p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (Math.floor(i / prof.length) % 4 === 0 && y > -0.032 && y < 0.03) { p.setX(i, p.getX(i) * 0.93); p.setZ(i, p.getZ(i) * 0.93); } }
      g.computeVertexNormals();
    }
    Y([[0.016, 0.0337], [0.016, 0.0344], [0.0215, 0.0318], [0.0215, 0.0308]], 'nadeBand', 28);
    Y([[0.036, 0.0], [0.036, 0.0165], [0.042, 0.0165], [0.043, 0.012], [0.056, 0.011], [0.058, 0.007], [0.058, 0]], 'steel', 20);
  } else {
    const fl = kind === 'flash', m = fl ? 'nadeGrey' : 'nadeSmoke', R = 0.025;
    Y([[-0.056, 0], [-0.056, R - 0.003], [-0.0545, R], [-0.05, R], [-0.049, R - 0.0015], [-0.046, R - 0.0015], [-0.045, R], [0.045, R], [0.046, R - 0.0015], [0.049, R - 0.0015], [0.05, R], [0.0545, R], [0.057, R - 0.004], [0.057, 0]], m);
    if (fl) for (let i = 0; i < 4; i++) for (let k = 0; k < 8; k++) { const a = (k + (i % 2) * 0.5) / 8 * 6.283; b.add(new THREE.CylinderGeometry(0.0042, 0.0042, 0.0012, 12).rotateX(Math.PI / 2), 'dark', Math.sin(a) * R, -0.034 + i * 0.0165, Math.cos(a) * R, 0, a, 0); if (b.hd) b.add(new THREE.TorusGeometry(0.0044, 0.0007, 6, 14), m, Math.sin(a) * R, -0.034 + i * 0.0165, Math.cos(a) * R, 0, a, 0); }
    else if (b.hd) for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283; b.add(new THREE.CylinderGeometry(0.0026, 0.0026, 0.001, 10), 'dark', Math.sin(a) * 0.017, 0.0575, Math.cos(a) * 0.017); }
    Y([[0.028, R], [0.0285, R + 0.0005], [0.0395, R + 0.0005], [0.04, R]], fl ? 'nadeBandW' : 'nadeBand');
    Y([[0.056, 0], [0.056, 0.0165], [0.06, 0.0165], [0.062, 0.012], [0.074, 0.011], [0.076, 0.007], [0.076, 0]], 'steel', 20);
  }
  const he = kind === 'he', top = he ? 0.05 : 0.068, R = he ? 0.0345 : 0.025;
  if (b.hd) { // Aufdruck zur Kamera hin
    const t = b.mark(he ? 'nHe' : kind === 'flash' ? 'nFl' : 'nSm', 0, 0, 0.036, 0.015, -1, 'markW');
    if (t) { t.position.set(0, he ? -0.002 : 0.012, R + 0.0012); t.rotation.set(0, 0, 0); if (kind === 'flash') t.position.y = 0.0338, t.scale.setScalar(0.62), t.material = b.M.mark; }
  }
  // Zünderkopf, Sicherungsbügel folgt der Form, Splint mit Ring
  b.add(new RoundedBoxGeometry(0.014, 0.012, 0.024, 1, 0.002), 'steel', 0, top + 0.006, -0.006);
  const spoon = new THREE.CatmullRomCurve3([new THREE.Vector3(0, top + 0.012, 0.006), new THREE.Vector3(0, top + 0.012, -0.016), new THREE.Vector3(0, top + 0.002, -0.026), new THREE.Vector3(0, top - 0.02, -R - 0.004), new THREE.Vector3(0, top - 0.05, -R - 0.005), new THREE.Vector3(0, top - 0.07, -R - 0.002)]);
  const sg = new THREE.TubeGeometry(spoon, 18, 0.0062, 6, false); { const p = sg.attributes.position, nn = sg.attributes.normal; const fr = spoon.computeFrenetFrames(18); void fr; for (let i = 0; i < p.count; i++) { const k = Math.floor(i / 7), c = spoon.getPointAt(k / 18); p.setY(i, c.y + (p.getY(i) - c.y) * 0.22); p.setZ(i, c.z + (p.getZ(i) - c.z) * 0.22); } sg.computeVertexNormals(); void nn; }
  b.add(sg, 'steel');
  if (b.hd) b.add(new THREE.CylinderGeometry(0.0016, 0.0016, 0.022, 8).rotateZ(Math.PI / 2), 'chrome', 0, top + 0.007, -0.01);
  const pin = b.sub('pin'); b.into(pin);
  b.add(new THREE.TorusGeometry(0.0115, 0.0013, 8, 26), 'chrome', 0.021, top + 0.001, 0, 0, Math.PI / 2 - 0.25, 0);
  b.add(new THREE.CylinderGeometry(0.0011, 0.0011, 0.026, 8).rotateZ(Math.PI / 2), 'chrome', 0.008, top + 0.004, 0.002);
  b.into();
  return b.done({ grip: V(0, -0.01), fore: V(0, top, 0.03), muzzle: V(0, 0), eject: V(0, 0), gripAngle: 0, foreKind: 'pin', type: 'grenade', nade: true });
}
function c4(b) {
  for (let i = 0; i < 3; i++) { b.box(0.2, 0.034, 0.05, 0, 0, 'c4', (i - 1) * 0.052, 0.005); if (b.hd) { b.slab(0.06, 0.0005, 0.03, -0.0, 0.0172, 'c4paper', (i - 1) * 0.052); for (const s of SIDES) b.box(0.004, 0.0345, 0.0505, s * 0.088, 0, 'c4paper', (i - 1) * 0.052, 0.004); } }
  for (const u of [-0.066, 0.066]) { b.box(0.024, 0.037, 0.16, u, 0.0, 'c4tape', 0, 0.002); if (b.hd) for (let i = 0; i < 3; i++) b.box(0.0012, 0.0376, 0.1606, u - 0.007 + i * 0.006, 0, 'dark', 0, 0.0004); }
  // Zündgerät: Gehäuse, Platine, Anzeige, Tastenfeld, Leuchten, Batterie
  b.box(0.096, 0.012, 0.074, 0.0, 0.024, 'poly', 0, 0.003); b.box(0.088, 0.003, 0.066, 0.0, 0.0302, 'pcb', 0, 0.001);
  b.box(0.034, 0.006, 0.05, 0.024, 0.033, 'poly', 0, 0.002); b.box(0.022, 0.0015, 0.04, 0.024, 0.0362, 'lcd', 0, 0.0005);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) b.box(0.0085, 0.005, 0.01, -0.004 - r * 0.0108, 0.0335, r === 3 && c === 2 ? 'dotR' : 'magGrey', -0.0125 + c * 0.0125, 0.0015);
  if (b.hd) {
    const t = b.mark('lcd', 0, 0, 0.036, 0.0115, -1, 'markD'); if (t) { t.position.set(0, 0.0371, -0.024); t.rotation.set(-Math.PI / 2, 0, 0); }
    for (let i = 0; i < 5; i++) { b.box(0.006, 0.0035, 0.004, -0.036 + i * 0.012, 0.0325, i % 2 ? 'dark' : 'copper', 0.028, 0.0006); b.box(0.005, 0.0028, 0.007, -0.034 + i * 0.013, 0.0322, 'dark', -0.028, 0.0005); }
    b.add(new THREE.SphereGeometry(0.0026, 10, 8), 'redDot', 0.028, 0.0345, 0.042); b.add(new THREE.CylinderGeometry(0.0072, 0.0072, 0.046, 16).rotateX(Math.PI / 2), 'nadeBand', -0.052, 0.026, 0.0); b.add(new THREE.CylinderGeometry(0.0026, 0.0026, 0.05, 10).rotateX(Math.PI / 2), 'chrome', -0.052, 0.026, 0.0);
    for (const [x, z] of [[-0.033, -0.044], [0.033, -0.044], [-0.033, 0.044], [0.033, 0.044]]) b.add(new THREE.CylinderGeometry(0.0022, 0.0022, 0.002, 10), 'chrome', x, 0.0312, z);
  }
  // Kabel als Bögen
  const wire = (m, pts) => b.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), b.hd ? 24 : 10, 0.0016, 6), m);
  wire('wireR', [[0.03, 0.031, 0.02], [0.044, 0.042, 0.03], [0.058, 0.034, 0.055], [0.055, 0.016, 0.082]]); wire('wireB', [[0.03, 0.031, 0.01], [0.05, 0.046, 0.012], [0.062, 0.032, 0.03], [0.05, 0.016, 0.088]]); wire('wireY', [[-0.03, 0.031, -0.02], [-0.046, 0.044, -0.03], [-0.06, 0.03, -0.055], [-0.052, 0.016, -0.085]]);
  for (const [x, z] of [[0.052, 0.086], [-0.052, -0.087]]) b.add(new THREE.CylinderGeometry(0.003, 0.003, 0.022, 10).rotateX(Math.PI / 2), 'alloy', x, 0.0165, z); // Sprengkapseln
  return b.done({ grip: V(-0.05, -0.02, 0.05), fore: V(-0.05, -0.02, -0.05), muzzle: V(0, 0), eject: V(0, 0), gripAngle: 0, foreKind: 'c4', type: 'c4' });
}

// ---------------- Fabrik ----------------
function bake(group) {
  const byMat = new Map(), remove = [];
  for (const c of group.children) {
    if (!c.isMesh || !c.userData.part || c.material.transparent) continue;
    c.updateMatrix();
    const g = c.geometry.clone().applyMatrix4(c.matrix);
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k) && !(k === 'color' && c.material.vertexColors)) g.deleteAttribute(k);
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
function build(id, silenced, hd = false) {
  const def = WEAPONS[id];
  const b = new GunBuilder(hd);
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
      const a = berettaStyle(new GunBuilder(hd));
      const c = berettaStyle(new GunBuilder(hd));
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
  return build(id, silenced, true);
}
// fertig zusammengefasste Ego-Waffe, einmal je Waffe gebaut
const cacheV = new Map();
function viewGun(id, silenced) {
  const k = id + (silenced ? 's' : '');
  if (!cacheV.has(k)) { const g = build(id, silenced, true); bake(g); cacheV.set(k, g); }
  const src = cacheV.get(k), c = src.clone(true);
  c.userData = { ...src.userData };
  return c;
}
// Waffen schon im Menü nach und nach bauen, damit der erste Waffenwechsel nicht hakt
export function warmGuns(paused) {
  const todo = Object.keys(WEAPONS).filter((id) => WEAPONS[id].type).flatMap((id) => (WEAPONS[id].silencer ? [[id, false], [id, true]] : [[id, false]]));
  const idle = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 1500 }) : (f) => setTimeout(f, 60);
  const step = () => {
    if (!todo.length) return;
    if (paused()) { setTimeout(step, 1000); return; }
    viewGun(...todo.shift()); idle(step);
  };
  idle(step);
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
  // Je Shader-Variante der Waffenmaterialien ein winziges Dreieck, damit alles vor dem Spiel übersetzt wird
  warm(on) {
    if (!on) { if (this.warmG) { this.scene.remove(this.warmG); this.warmG.children[0].geometry.dispose(); this.warmG = null; } return; }
    const g = this.warmG = new THREE.Group(), geo = new THREE.BufferGeometry(), seen = new Set();
    const T = [0, 0, 0, 1e-5, 0, 0, 0, 1e-5, 0];
    geo.setAttribute('position', new THREE.Float32BufferAttribute(T, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1], 2)); geo.setAttribute('color', new THREE.Float32BufferAttribute([1, 1, 1, 1, 1, 1, 1, 1, 1], 3));
    for (const m of Object.values(matsHD())) {
      const k = [!!m.map, !!m.normalMap, !!m.roughnessMap, !!m.bumpMap, m.alphaTest, m.transparent, m.type].join();
      if (seen.has(k)) continue; seen.add(k);
      const q = new THREE.Mesh(geo, m); q.frustumCulled = false; q.position.set(0, 0, -1); g.add(q);
    }
    this.scene.add(g);
  }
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
    const model = viewGun(id, sil); // Einzelteile je Material zusammengefasst, bewegliche Gruppen bleiben getrennt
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
