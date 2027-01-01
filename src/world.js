// Baut die detaillierte 3D-Welt aus dem Raster.
import { initOcclusion, tileMesh } from './occlusion.js';
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { CELL } from './config.js';
import { W, H, cellAt, cellH, SITES, roofAt, ROOF_H, MAP, PLATFORM, ceilAt, ladderTo, atticAt, HOUSE_H } from './map.js';
import { MapDeco, decoMats, farWindowTex, style } from './mapdeco.js';
import * as TX from './textures.js';
import { weather } from './realism.js';
import { bakeGI } from './gi.js';
import { reflective } from './ssr.js';
import { wetNode } from './gpu.js';

// ---------------- Hilfen ----------------
function hsh(a, b, c = 0) {
  let h = (Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(c, 2246822519)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
const isWallCh = (ch) => ch === '#' || ch === 'D';

class GB {
  constructor() { this.p = []; this.n = []; this.uv = []; this.c = []; this.i = []; }
  quad(v, n, uv, col) {
    const b = this.p.length / 3;
    for (let k = 0; k < 4; k++) { this.p.push(v[k][0], v[k][1], v[k][2]); this.n.push(n[0], n[1], n[2]); this.uv.push(uv[k][0], uv[k][1]); this.c.push(col[k], col[k], col[k]); }
    this.i.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }
  build() {
    if (!this.p.length) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setIndex(this.i);
    g.computeBoundingSphere();
    return g;
  }
}

// Sammelt Deko-Geometrien pro Material und verschmilzt sie.
// Detailstufen: abgerundete Bauteile (Fenstersimse, Stürze, Kästen) werden zusätzlich als einfache
// Quader gesammelt und in Kacheln von LOD_CHUNK Metern zusammengefasst. Nahe Kacheln zeigen die
// runde Fassung, entfernte die schlichte (rund ein Neuntel der Dreiecke).
const LOD_CHUNK = 48;
export const LOD_NEAR = 30;
class Batch {
  constructor() { this.parts = new Map(); this.lodParts = new Map(); }
  add(key, geo, matrix) {
    let g = geo.clone();
    g.applyMatrix4(matrix);
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (geo instanceof RoundedBoxGeometry) {
      // schlichte Fassung: Quader mit denselben Maßen
      if (!geo.boundingBox) geo.computeBoundingBox();
      const bb = geo.boundingBox, sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
      const lo = new THREE.BoxGeometry(sz.x, sz.y, sz.z).translate(c.x, c.y, c.z).applyMatrix4(matrix);
      const p = new THREE.Vector3().setFromMatrixPosition(matrix);
      const ck = key + '|' + Math.floor(p.x / LOD_CHUNK) + '|' + Math.floor(p.z / LOD_CHUNK);
      if (!this.lodParts.has(ck)) this.lodParts.set(ck, { key, hi: [], lo: [] });
      const e = this.lodParts.get(ck); e.hi.push(g); e.lo.push(lo);
      return;
    }
    if (!this.parts.has(key)) this.parts.set(key, []);
    this.parts.get(key).push(g);
  }
  merge(list) {
    // alles indiziert zusammenfügen (nicht entindizieren: das verdreifacht die Eckpunkte)
    return mergeGeometries(list.map((g) => { if (!g.index) { const n = g.attributes.position.count; const ix = new (n > 65535 ? Uint32Array : Uint16Array)(n); for (let i = 0; i < n; i++) ix[i] = i; g.setIndex(new THREE.BufferAttribute(ix, 1)); } return g; }), false);
  }
  mesh(scene, mats, key, geo, shadow) {
    const m = new THREE.Mesh(geo, mats[key]);
    m.name = key;
    m.castShadow = shadow && !key.startsWith('glass') && !key.startsWith('lamp') && key !== 'cable';
    m.receiveShadow = true;
    scene.add(m);
    return m;
  }
  build(scene, mats, shadow = true) {
    const out = [];
    for (const [key, list] of this.parts) {
      const geo = this.merge(list);
      if (!geo) { console.warn('merge failed', key); continue; }
      out.push(this.mesh(scene, mats, key, geo, shadow));
    }
    // Detailstufen je Kachel
    this.lods = [];
    for (const { key, hi, lo } of this.lodParts.values()) {
      const gh = this.merge(hi), gl = this.merge(lo);
      if (!gh || !gl) continue;
      gh.computeBoundingBox();
      const mh = this.mesh(scene, mats, key, gh, shadow), ml = this.mesh(scene, mats, key, gl, shadow);
      ml.visible = false;
      this.lods.push({ hi: mh, lo: ml, box: gh.boundingBox.clone(), near: true, dist: LOD_NEAR });
    }
    return out;
  }
}
// Instanzen in Kacheln aufteilen: nahe Kacheln mit der vollen Geometrie, entfernte mit der
// schlichten (lo) oder – ohne lo – gar nicht (kleines Geröll). Ergebnis landet in LODS.
let LODS = [];
const _p = new THREE.Vector3();
function lodInstances(scene, geo, lo, mat, list, shadow, near = LOD_NEAR) {
  if (!list.length) return;
  const chunks = new Map();
  for (const mm of list) {
    _p.setFromMatrixPosition(mm);
    const k = Math.floor(_p.x / LOD_CHUNK) + '|' + Math.floor(_p.z / LOD_CHUNK);
    if (!chunks.has(k)) chunks.set(k, []);
    chunks.get(k).push(mm);
  }
  const mk = (g, l) => {
    const im = new THREE.InstancedMesh(g, mat, l.length);
    l.forEach((mm, i) => im.setMatrixAt(i, mm));
    im.castShadow = shadow; im.receiveShadow = true;
    im.computeBoundingSphere(); im.computeBoundingBox();
    scene.add(im);
    return im;
  };
  for (const l of chunks.values()) {
    const hi = mk(geo, l);
    const lw = lo ? mk(lo, l) : null;
    if (lw) lw.visible = false;
    LODS.push({ hi, lo: lw, box: hi.boundingBox.clone(), near: true, dist: near });
  }
}
const boxOf = (geo) => { if (!geo.boundingBox) geo.computeBoundingBox(); const b = geo.boundingBox; const sz = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3()); return new THREE.BoxGeometry(sz.x, sz.y, sz.z).translate(c.x, c.y, c.z); };

const M4 = () => new THREE.Matrix4();
const mtx = (x, y, z, ry = 0, rx = 0, rz = 0, sx = 1, sy = 1, sz = 1) =>
  M4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(sx, sy, sz));

// Seitenrichtungen einer Zelle: Ursprung (links unten von außen), Laufrichtung t, Normale n
function faceFrame(cx, cz, d) {
  const x0 = cx * CELL, x1 = x0 + CELL, z0 = cz * CELL, z1 = z0 + CELL;
  switch (d) {
    case 0: return { o: [x1, z1], t: [0, -1], n: [1, 0], nb: [cx + 1, cz] };
    case 1: return { o: [x0, z0], t: [0, 1], n: [-1, 0], nb: [cx - 1, cz] };
    case 2: return { o: [x0, z1], t: [1, 0], n: [0, 1], nb: [cx, cz + 1] };
    default: return { o: [x1, z0], t: [-1, 0], n: [0, -1], nb: [cx, cz - 1] };
  }
}

// Aussehen je Kartenthema
const THEMES = {
  wueste: { pv: 0 },
  mediterran: { pv: 4 },
  toskana: { pv: 8 },
  dschungel: { temple: true, ground: 'jungle', noDrift: true, ruins: true, outer: 0x5e6a3c, water: 0x3a5a3a, quay: 'stoneV' },
  werft: { pv: 12, ground: 'asphalt', noDrift: true, noAwning: true, outer: 0x8e8c86, water: 0x2a4c58, quay: 'quayV', containers: true },
  // Bergdorf im Schnee: gekalkte Häuser, Schneedächer, Tannen, Berge am Horizont
  schnee: { pv: 16, ground: 'snow', noAwning: true, outer: 0xf2f6fa, water: 0x5a7080, firs: true, snowRoof: true, hills: 0xeef2f6 },
  // Bahnhof: Klinker, Asphalt, Gleisschotter, Waggons
  bahnhof: { pv: 20, ground: 'asphalt', noDrift: true, noAwning: true, outer: 0x8a8884, brick: true, wagons: true, hills: 0x7c7e78 },
};
// weiße Ersatztextur: Farbe kommt nur vom Material (die Verwitterung braucht eine Textur)
const plainTex = () => { const t = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
let TH = THEMES.wueste;
let MD = null; // Kartencharakter (mapdeco.js)

// mittlere Farbe eines Materials (linear)
function meanColor(m) {
  const c = m.color, out = [c.r, c.g, c.b];
  try {
    const im = m.map && m.map.image;
    if (im && !m.map.isDataTexture) {
      const cv = document.createElement('canvas'); cv.width = cv.height = 8;
      const g = cv.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, 8, 8);
      const d = g.getImageData(0, 0, 8, 8).data, s = [0, 0, 0];
      for (let i = 0; i < 256; i += 4) for (let k = 0; k < 3; k++) s[k] += (d[i + k] / 255) ** 2.2 / 64;
      for (let k = 0; k < 3; k++) out[k] *= s[k];
    }
  } catch { /* ohne Bild: nur Materialfarbe */ }
  return out.map((v) => Math.min(0.85, v));
}

export function buildWorld(scene, quality) {
  LODS = [];
  TH = THEMES[MAP.theme] || THEMES.wueste;
  const groundTex = TH.ground === 'jungle' ? TX.jungleGround() : TH.ground === 'asphalt' ? TX.asphalt() : TH.ground === 'snow' ? TX.snow() : TX.sand();
  const T = {
    plaster: [0, 1, 2, 3].map((v) => (TH.temple ? TX.templeStone(v) : TH.containers && v < 3 ? TX.corrugated([0x9a9c98, 0x6a7c88, 0x9a5c44][v]) : TH.brick && v !== 1 ? TX.brick(v === 3 ? 1 : v === 2 ? 2 : 0) : TX.plaster(v + (TH.pv || 0)))), stone: TX.stone(), sand: groundTex, cobbles: TH.containers ? TX.concrete() : TX.cobbles(),
    flag: TX.flagstones(), concrete: TX.concrete(), crate: [0, 1, 2].map((v) => TX.crateWood(v)), door: TX.doorWood(),
    burlap: TX.burlap(), bark: TX.bark(), grass: TH.temple || TH.firs ? groundTex : TX.grassDry(),
  };
  const std = (t, o = {}) => new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, roughness: 0.92, ...o });
  const mats = {
    plaster0: std(T.plaster[0], { vertexColors: true }), plaster1: std(T.plaster[1], { vertexColors: true }),
    plaster2: std(T.plaster[2], { vertexColors: true }), plaster3: std(T.plaster[3], { vertexColors: true }),
    stoneV: std(T.stone, { vertexColors: true, color: TH.containers ? 0xa09e98 : 0xffffff }), doorV: std(T.door, { vertexColors: true, roughness: 0.8 }),
    flagV: std(T.flag, { vertexColors: true, color: 0xcdbb9c }),
    sandF: std(T.sand, { vertexColors: true, roughness: 1 }), cobF: std(T.cobbles, { vertexColors: true, roughness: 0.88, color: TH.containers ? 0xc8c4ba : 0xd6ccb8 }),
    conF: std(T.concrete, { vertexColors: true, color: 0xe6d6b8, roughness: 1, envMapIntensity: 0.5 }), flagF: std(T.flag, { vertexColors: true, roughness: 0.82, color: 0xcdbfa6 }), grassF: std(T.grass, { vertexColors: true, roughness: 1, color: TH.temple ? 0xb0c088 : 0xffffff }),
    quayV: std(TX.concrete(), { vertexColors: true, color: 0xb4b2aa }),
    stone: std(T.stone, { color: TH.containers ? 0xa09e98 : 0xffffff }), concrete: std(T.concrete), door: std(T.door, { roughness: 0.8 }),
    wood: std(T.crate[1], { roughness: 0.85 }), bark: std(T.bark),
    glass: new THREE.MeshStandardMaterial({ color: 0x18222a, roughness: 0.08, metalness: 0.9 }),
    glassDark: new THREE.MeshStandardMaterial({ color: 0x0d0f11, roughness: 0.6 }),
    iron: new THREE.MeshStandardMaterial({ color: 0x4a4744, roughness: 0.55, metalness: 0.55 }),
    pipe: new THREE.MeshStandardMaterial({ color: 0x9a9890, roughness: 0.6, metalness: 0.35 }),
    metalLight: new THREE.MeshStandardMaterial({ color: 0xbfc2c2, roughness: 0.4, metalness: 0.7 }),
    craneP: new THREE.MeshStandardMaterial({ color: 0xc8a030, roughness: 0.6, metalness: 0.3 }),
    cable: new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.7 }),
    lamp: new THREE.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xffc070, emissiveIntensity: 2.5 }),
    leaf: new THREE.MeshStandardMaterial({ map: TX.palmLeaf(), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.75 }),
    bush: new THREE.MeshStandardMaterial({ color: 0x4a562c, roughness: 0.85 }),
    pot: new THREE.MeshStandardMaterial({ color: 0x8a5a42, roughness: 0.95 }),
    water: new THREE.MeshStandardMaterial({ color: 0x24443e, roughness: 0.05, metalness: 0.2 }),
    shallow: new THREE.MeshPhysicalMaterial({ color: TH.water ? new THREE.Color(TH.water).lerp(new THREE.Color(0x8aa8a0), 0.35) : 0x4a6a60, transparent: true, opacity: 0.62, roughness: 0.03, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, normalMap: TX.waterNormal(), normalScale: new THREE.Vector2(0.35, 0.35), envMapIntensity: 1.5, depthWrite: false }),
    river: new THREE.MeshPhysicalMaterial({ color: TH.water || 0x24443e, roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, normalMap: TX.waterNormal(), normalScale: new THREE.Vector2(0.25, 0.25), clearcoatNormalMap: TX.waterNormal(), clearcoatNormalScale: new THREE.Vector2(0.15, 0.15), envMapIntensity: 1.6 }),
    awnR: std(TX.awning('#b8382c', '#e9dfca'), { side: THREE.DoubleSide, roughness: 0.95 }),
    awnB: std(TX.awning('#2c5e8a', '#e9dfca'), { side: THREE.DoubleSide, roughness: 0.95 }),
    awnG: std(TX.awning('#4c6a34', '#e0d6b6'), { side: THREE.DoubleSide, roughness: 0.95 }),
    burlap: std(T.burlap, { roughness: 1 }),
    roofTop: TH.snowRoof ? std(groundTex, { vertexColors: true, roughness: 1 }) : std(T.concrete, { vertexColors: true, color: MAP.theme === 'toskana' ? 0xb8714e : TH.brick ? 0x8a8a86 : 0xd9c9a8 }),
    balF: MAP.ballast ? std(TX.ballast(), { vertexColors: true, roughness: 1 }) : null,
    fir: new THREE.MeshStandardMaterial({ color: 0x1f3a2a, roughness: 0.95 }),
    firSnow: new THREE.MeshStandardMaterial({ color: 0xf4f7fa, roughness: 0.9 }),
    rail: new THREE.MeshStandardMaterial({ color: 0x8a8680, roughness: 0.35, metalness: 0.85 }),
    sleeper: std(T.crate[2], { color: 0x6a5a48, roughness: 0.95 }),
    tile: new THREE.MeshStandardMaterial({ color: 0xa9563a, roughness: 0.78 }),
    cypress: new THREE.MeshStandardMaterial({ color: 0x2c3c22, roughness: 0.95 }),
    vine: new THREE.MeshStandardMaterial({ color: 0x55682e, roughness: 0.9 }),
  };
  Object.assign(mats, decoMats(T.crate[1]));
  if (style().far !== 'none') mats.farWin = new THREE.MeshStandardMaterial({ map: farWindowTex(), alphaTest: 0.5, roughness: 0.5 });
  [0, 1, 2, 3].forEach((v) => { mats['plasterS' + v] = std(T.plaster[v]); });
  if (style().tint) for (const v of [0, 1, 2, 3]) { mats['plaster' + v].color.set(style().tint); mats['plasterS' + v].color.set(style().tint); }
  for (const k of ['plaster0', 'plaster1', 'plaster2', 'plaster3']) mats[k].normalScale.set(1.2, 1.2);
  mats.cobF.normalScale.set(1.4, 1.4);
  // Verwitterung + Parallax-Tiefe (Höhenkarte, Tiefe in Metern)
  const P = (t, d) => ({ tex: t.heightMap, depth: d });
  [0, 1, 2, 3].forEach((v) => { weather(mats['plaster' + v], 'wall', P(T.plaster[v], 0.014)); weather(mats['plasterS' + v], 'wall'); });
  weather(mats.stoneV, 'wall', P(T.stone, 0.03)); weather(mats.stone, 'wall', P(T.stone, 0.03));
  weather(mats.doorV, 'wall', P(T.door, 0.01)); weather(mats.door, 'wall', P(T.door, 0.01));
  weather(mats.roofTop, 'wall', P(T.concrete, 0.008)); weather(mats.concrete, 'wall', P(T.concrete, 0.008));
  const wetF = quality === 'ultra' ? 0.62 : 0; // Ultra: feuchte Stellen auf Platten und Asphalt spiegeln
  weather(mats.sandF, 'ground', P(T.sand, TH.temple ? 0.006 : 0.018), TH.ground === 'asphalt' ? wetF : 0); weather(mats.cobF, 'ground', P(T.cobbles, 0.04));
  weather(mats.conF, 'ground', P(T.concrete, 0.008)); weather(mats.grassF, 'ground', P(T.grass, 0.012));
  // Dschungelboden: dunkle Erde im Mauerschatten sonst fast schwarz -> aufhellen
  if (TH.temple) { mats.sandF.color.setScalar(1.3); mats.grassF.color.multiplyScalar(1.25); mats.sandF.normalScale.set(0.45, 0.45); mats.grassF.normalScale.set(0.45, 0.45); }
  weather(mats.flagV, 'ground', P(T.flag, 0.025)); weather(mats.flagF, 'ground', P(T.flag, 0.025), wetF);
  if (wetF) {
    const k = 'smoothstep(0.55, 0.75, rf(vWPos.xz * 0.16 + 13.0)) * 0.75';
    reflective(mats.flagF, k, wetNode(), 0.75);
    if (TH.ground === 'asphalt') reflective(mats.sandF, k, wetNode(), 0.75);
    mats.shallow.opacity = 0.8; mats.shallow.ior = mats.river.ior = 1.9; mats.water.metalness = 0.6;
    for (const w of ['river', 'shallow', 'water']) reflective(mats[w]);
  }
  if (mats.balF) weather(mats.balF, 'ground', P(TX.ballast(), 0.03));
  // Schnee: Pflaster und Platten mit leichtem Schneeschleier
  if (TH.firs) { mats.cobF.color.set(0xe4e8ec); mats.flagF.color.set(0xe0e4e8); }
  if (style().door) for (const k of ['door', 'doorV']) { mats[k].map = plainTex(); mats[k].color.set(style().door); }
  if (TH.brick) { mats.cobF.color.set(0xaeb2b4); mats.flagF.color.set(0xb4b2ac); }
  weather(mats.wood, 'generic', P(T.crate[1], 0.012));
  for (const k of ['burlap', 'bark', 'pot', 'tile']) weather(mats[k], 'generic');

  const gb = {};
  const G = (k) => (gb[k] || (gb[k] = new GB()));
  const deco = new Batch();
  const H0 = (x, z) => (x < 0 || z < 0 || x >= W || z >= H ? 12 : cellH(x, z));
  const openNear = (cx, cz, r) => {
    for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) { const ch = cellAt(cx + dx, cz + dz); if (!isWallCh(ch)) return true; }
    return false;
  };
  const plasterKey = (cx, cz) => 'plaster' + Math.floor(hsh(Math.floor((cx + 1) / 4), Math.floor((cz + 2) / 5), 9) * 4);

  // ---------- Wandflächen ----------
  // Fläche entlang einer Seite, zwischen Höhe y0..y1 mit Versatz nach außen
  // Höhe einer Zelle für Eckentscheidungen (0 = offen)
  const topOf = (x, z) => { const ch = cellAt(x, z); return isWallCh(ch) ? H0(x, z) : ch === 'w' ? 2.6 : ceilAt(x, z) > 0 ? 99 : PLATFORM.has(ch) ? cellH(x, z) : 0; };
  // Enden einer Zellseite: Innenecke (Nachbarwand steht davor) oder Außenecke (eigene Wand endet)
  const ends = (f, y0, y1) => {
    const [bx, bz] = f.nb, [tx, tz] = f.t, [nx, nz] = f.n;
    const at = (k) => {
      const inner = isWallCh(cellAt(bx + tx * k, bz + tz * k)) && H0(bx + tx * k, bz + tz * k) > y0 + 0.01;
      return { inner, outer: !inner && topOf(bx - nx + tx * k, bz - nz + tz * k) < y1 - 0.01 };
    };
    return [at(-1), at(1)];
  };
  const sideQuad = (key, f, s0, s1, y0, y1, off, c0, c1, uvMode) => {
    if (!f.nb || s0 !== 0 || s1 !== CELL) return sidePart(key, f, s0, s1, y0, y1, off, c0, c1, uvMode);
    const [l, r] = ends(f, y0, y1);
    // vorstehende Leisten an Außenecken verlängern (sonst Lücke), Innenecken weich abdunkeln
    if (off > 0 && l.outer) s0 = -off;
    if (off > 0 && r.outer) s1 = CELL + off;
    const e0 = l.inner ? 0.8 : s0, e1 = r.inner ? CELL - 0.8 : s1;
    if (l.inner) sidePart(key, f, s0, e0, y0, y1, off, c0, c1, uvMode, 0.62, 1);
    sidePart(key, f, e0, e1, y0, y1, off, c0, c1, uvMode);
    if (r.inner) sidePart(key, f, e1, s1, y0, y1, off, c0, c1, uvMode, 1, 0.62);
  };
  const sidePart = (key, f, s0, s1, y0, y1, off, c0, c1, uvMode, kl = 1, kr = 1) => {
    const [ox, oz] = f.o, [tx, tz] = f.t, [nx, nz] = f.n;
    const P = (s, y) => [ox + tx * s + nx * off, y, oz + tz * s + nz * off];
    const along = (s) => (tx !== 0 ? ox + tx * s : oz + tz * s);
    let uv;
    if (uvMode === 'door') uv = [[s0 / CELL, y0 / 3.4], [s1 / CELL, y0 / 3.4], [s1 / CELL, y1 / 3.4], [s0 / CELL, y1 / 3.4]];
    else { const sc = uvMode === 'stone' ? 1 / 2 : 1 / 3; uv = [[along(s0) * sc, y0 * sc], [along(s1) * sc, y0 * sc], [along(s1) * sc, y1 * sc], [along(s0) * sc, y1 * sc]]; }
    G(key).quad([P(s0, y0), P(s1, y0), P(s1, y1), P(s0, y1)], [nx, 0, nz], uv, [c0 * kl, c0 * kr, c1 * kr, c1 * kl]);
  };
  // Waagerechte Leiste (Oberseite/Unterseite eines Vorsprungs)
  const ledge = (key, f, y, off0, off1, up, col) => {
    const [ox, oz] = f.o, [tx, tz] = f.t, [nx, nz] = f.n;
    const P = (s, o) => [ox + tx * s + nx * o, y, oz + tz * s + nz * o];
    const [l, r] = f.nb && off1 > 0 ? ends(f, y, y) : [{}, {}];
    const a0 = l.outer ? -off1 : 0, a1 = r.outer ? CELL + off1 : CELL;
    const v = up ? [P(a0, off1), P(a1, off1), P(a1, off0), P(a0, off0)] : [P(a0, off0), P(a1, off0), P(a1, off1), P(a0, off1)];
    // Wicklung prüfen: Normale nach oben/unten
    const a = v[0], b = v[1], c = v[2];
    const cr = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]);
    if ((cr > 0) !== up) v.reverse();
    G(key).quad(v, [0, up ? 1 : -1, 0], v.map((p) => [p[0] / 2, p[2] / 2]), [col, col, col, col]);
  };

  const lights = [];
  MD = new MapDeco({ scene, deco, mats, lights, quality, hsh, mtx, faceAt, faceFrame, merge: (l) => deco.merge(l.map((g) => { const c = g.index ? g : g; for (const k of Object.keys(c.attributes)) if (!['position', 'normal', 'uv'].includes(k)) c.deleteAttribute(k); return c; })) });
  for (let cz = 0; cz < H; cz++) for (let cx = 0; cx < W; cx++) {
    const ch = cellAt(cx, cz);
    const x0 = cx * CELL, z0 = cz * CELL;
    if (ch === 'L') {
      // Leiter an der Seite der oberen Ebene
      const ti = ladderTo[cz * W + cx];
      if (ti >= 0) {
        const tx = ti % W, tz = (ti / W) | 0, nx = tx - cx, nz = tz - cz;
        const top = cellH(tx, tz);
        const fx = nx ? (nx > 0 ? tx * CELL : (tx + 1) * CELL) - nx * 0.09 : x0 + 1;
        const fz = nz ? (nz > 0 ? tz * CELL : (tz + 1) * CELL) - nz * 0.09 : z0 + 1;
        const tX = -nz, tZ = nx, len = top + 1.05;
        for (const side of [-0.27, 0.27]) {
          deco.add('iron', new THREE.BoxGeometry(0.05, len, 0.07).rotateY(nx ? 0 : Math.PI / 2), mtx(fx + tX * side, len / 2, fz + tZ * side));
          // Bügel oben zum Festhalten
          deco.add('iron', new THREE.BoxGeometry(0.05, 0.05, 0.5).rotateY(nx ? 0 : Math.PI / 2), mtx(fx + tX * side + nx * 0.2, len - 0.02, fz + tZ * side + nz * 0.2));
        }
        for (let y = 0.3; y < top + 0.6; y += 0.3) deco.add('iron', new THREE.CylinderGeometry(0.018, 0.018, 0.54, 6).rotateZ(Math.PI / 2).rotateY(nx ? Math.PI / 2 : 0), mtx(fx, y, fz));
        for (let y = 1.2; y < top; y += 1.6) for (const side of [-0.27, 0.27]) deco.add('iron', new THREE.BoxGeometry(0.04, 0.04, 0.1).rotateY(nx ? 0 : Math.PI / 2), mtx(fx + tX * side + nx * 0.06, y, fz + tZ * side + nz * 0.06));
      }
      continue;
    }
    if (ch === 'a') {
      // flaches Wasser mit niedriger Steinkante zum trockenen Boden
      G('shallow').quad([[x0, 0.24, z0 + CELL], [x0 + CELL, 0.24, z0 + CELL], [x0 + CELL, 0.24, z0], [x0, 0.24, z0]], [0, 1, 0],
        [[x0 / 4, (z0 + CELL) / 4], [(x0 + CELL) / 4, (z0 + CELL) / 4], [(x0 + CELL) / 4, z0 / 4], [x0 / 4, z0 / 4]], [1, 1, 1, 1]);
      for (let d = 0; d < 4; d++) {
        const f = faceFrame(cx, cz, d);
        const nch = cellAt(...f.nb);
        if (nch === 'a' || isWallCh(nch) || ceilAt(...f.nb) > 0) continue;
        const fi = { o: [f.o[0] + f.t[0] * CELL - f.n[0] * 0.16, f.o[1] + f.t[1] * CELL - f.n[1] * 0.16], t: [-f.t[0], -f.t[1]], n: [-f.n[0], -f.n[1]] };
        sideQuad('stoneV', fi, 0, CELL, 0, 0.3, 0, 0.45, 0.75, 'stone');
        sideQuad('stoneV', f, 0, CELL, 0, 0.3, 0, 0.6, 0.9, 'stone');
        ledge('stoneV', f, 0.3, -0.16, 0, true, 0.95);
      }
      continue;
    }
    const ceil = ceilAt(cx, cz);
    if (ceil > 0) {
      // Öffnung in einer Wand (Tür, Fenster, Lüftungsschacht): massiver Sturz darüber, beim Fenster Brüstung darunter
      let topH = 6;
      const wallNb = [];
      for (let d = 0; d < 4; d++) { const f = faceFrame(cx, cz, d); if (isWallCh(cellAt(...f.nb))) wallNb.push(H0(...f.nb)); }
      if (wallNb.length) topH = Math.max(ceil + 0.8, Math.min(...wallNb));
      if (atticAt(cx, cz)) topH = HOUSE_H;
      const pk2 = plasterKey(cx, cz);
      const sill = ch === 'G' || ch === 'H' ? 1.0 : ch === 'W' || ch === 'N' ? cellH(cx, cz) : 0;
      const upper = ch === 'W' || ch === 'N';
      for (let d = 0; d < 4; d++) {
        const f = faceFrame(cx, cz, d);
        const nch = cellAt(...f.nb);
        if (isWallCh(nch)) continue;
        const nc = ceilAt(...f.nb);
        if (nc > 0 && Math.abs(nc - ceil) < 0.01) continue;
        const roofed = roofAt(...f.nb), dim = roofed ? 0.6 : 1;
        sideQuad(pk2, f, 0, CELL, ceil, topH - 0.35, 0, 0.8 * dim, dim, 'w');
        sideQuad('stoneV', f, 0, CELL, topH - 0.35, topH, 0.12, 0.9, 1, 'stone');
        ledge('stoneV', f, topH - 0.35, 0, 0.12, false, 0.55);
        ledge('stoneV', f, topH, 0, 0.12, true, 0.95);
        // Sturzbalken
        sideQuad('stoneV', f, 0, CELL, ceil, ceil + 0.22, 0.03, 0.55 * dim, 0.8 * dim, 'stone');
        if (upper) {
          // Wand unter dem Fenster im Obergeschoss: Sockel, Putz, Fensterbank
          sideQuad('stoneV', f, 0, CELL, 0, 0.7, 0.05, 0.5 * dim, 0.82 * dim, 'stone'); ledge('stoneV', f, 0.7, 0, 0.05, true, 0.85 * dim);
          sideQuad(pk2, f, 0, CELL, 0.7, sill, 0, 0.72 * dim, dim, 'w');
          sideQuad('stoneV', f, 0, CELL, sill - 0.16, sill, 0.1, 0.8, 1, 'stone'); ledge('stoneV', f, sill - 0.16, 0, 0.1, false, 0.6); ledge('stoneV', f, sill, 0, 0.1, true, 0.95);
          if (!roofed && !atticAt(...f.nb)) for (const s of [0.24, 1.76]) MD.face(f, 'shutter', new THREE.BoxGeometry(0.42, 1.75, 0.05), s, (sill + ceil) / 2, 0.1);
        } else if (sill) { sideQuad('stoneV', f, 0, CELL, 0, sill, 0.02, 0.5 * dim, 0.8 * dim, 'stone'); ledge('stoneV', f, sill, 0, 0.06, true, 0.9); }
        if (nc > 0 && nc < ceil) sideQuad(pk2, f, 0, CELL, nc, ceil, 0, 0.7, 0.8, 'w');
      }
      // Unterseite des Sturzes, Oberseite der Brüstung, Abschluss oben
      const ceilQ = (y, up, key, col) => {
        const v = [[x0, y, z0 + CELL], [x0 + CELL, y, z0 + CELL], [x0 + CELL, y, z0], [x0, y, z0]];
        if (!up) v.reverse();
        G(key).quad(v, [0, up ? 1 : -1, 0], v.map((q) => [q[0] / 2, q[2] / 2]), [col, col, col, col]);
      };
      ceilQ(ceil, false, 'stoneV', ch === 'e' || ch === 'E' ? 0.3 : 0.55);
      if (sill) ceilQ(sill, true, 'stoneV', 0.9);
      ceilQ(topH, true, 'roofTop', 0.9);
      if (ch === 'e' || ch === 'E') {
        // Schacht: Blechverkleidung innen
        for (let d = 0; d < 4; d++) {
          const f = faceFrame(cx, cz, d);
          if (!isWallCh(cellAt(...f.nb))) continue;
          deco.add('iron', new THREE.BoxGeometry(f.n[0] ? 0.03 : CELL, 1.2, f.n[0] ? CELL : 0.03), mtx(x0 + 1 + f.n[0] * 0.985, 0.6, z0 + 1 + f.n[1] * 0.985));
        }
      }
      continue;
    }
    if (PLATFORM.has(ch)) {
      // Erhöhte Ebene (Steg, Treppenstufe, Galerie): Seiten bis zur Höhe der Nachbarzelle
      const ph = cellH(cx, cz);
      const sideK = ph > 0.6 ? (TH.containers ? 'quayV' : 'stoneV') : 'stoneV';
      for (let d = 0; d < 4; d++) {
        const f = faceFrame(cx, cz, d);
        const nch = cellAt(...f.nb);
        if (isWallCh(nch)) continue;
        const nh = PLATFORM.has(nch) ? cellH(...f.nb) : nch === 'w' ? 2.6 : 0;
        if (nh >= ph - 0.01) continue;
        sideQuad(sideK, f, 0, CELL, nh, ph, 0, nh > 0 ? 0.75 : 0.55, 0.95, 'stone');
        // Kante der Lauffläche
        if (ph > 0.6) { sideQuad('stoneV', f, 0, CELL, ph - 0.12, ph + 0.02, 0.04, 0.8, 1, 'stone'); ledge('stoneV', f, ph - 0.12, 0, 0.04, false, 0.6); ledge('stoneV', f, ph + 0.02, 0, 0.04, true, 1); }
      }
      G('flagV').quad([[x0, ph, z0 + CELL], [x0 + CELL, ph, z0 + CELL], [x0 + CELL, ph, z0], [x0, ph, z0]], [0, 1, 0],
        [[x0 / 3, z0 / 3 + 0.666], [x0 / 3 + 0.666, z0 / 3 + 0.666], [x0 / 3 + 0.666, z0 / 3], [x0 / 3, z0 / 3]], [1, 1, 1, 1]);
      continue;
    }
    if (ch === 'r') {
      // Wasser mit Ufermauer (Höhe 1,3 m wie in der Kollision)
      G('river').quad([[x0, 0.05, z0 + CELL], [x0 + CELL, 0.05, z0 + CELL], [x0 + CELL, 0.05, z0], [x0, 0.05, z0]], [0, 1, 0],
        [[x0 / 4, (z0 + CELL) / 4], [(x0 + CELL) / 4, (z0 + CELL) / 4], [(x0 + CELL) / 4, z0 / 4], [x0 / 4, z0 / 4]], [1, 1, 1, 1]);
      const qk = TH.quay || 'stoneV';
      for (let d = 0; d < 4; d++) {
        const f = faceFrame(cx, cz, d);
        const nch = cellAt(...f.nb);
        if (nch === 'r') continue;
        const wallN = isWallCh(nch);
        // Innenseite (vom Wasser aus sichtbar): Rahmen umgedreht und nach innen versetzt
        const inset = wallN ? 0 : 0.3;
        const fi = { o: [f.o[0] + f.t[0] * CELL - f.n[0] * inset, f.o[1] + f.t[1] * CELL - f.n[1] * inset], t: [-f.t[0], -f.t[1]], n: [-f.n[0], -f.n[1]] };
        sideQuad(qk, fi, 0, CELL, 0, wallN ? 0.6 : 1.3, 0, 0.35, 0.9, 'stone');
        if (wallN) continue;
        // Außenseite + Abdeckung
        if (PLATFORM.has(nch) && cellH(...f.nb) >= 1.3) continue;
        sideQuad(qk, f, 0, CELL, PLATFORM.has(nch) ? cellH(...f.nb) : 0, 1.3, 0, 0.6, 0.95, 'stone');
        ledge(qk, f, 1.3, -0.3, 0, true, 1);
        if (TH.containers && hsh(cx, cz, d + 40) < 0.25) { const q = faceAt(f, 1, 1.3, -0.15); deco.add('iron', new THREE.CylinderGeometry(0.1, 0.13, 0.35, 10), mtx(q.x, 1.47, q.z)); }
      }
      continue;
    }
    if (ch === 'w') {
      // Niedrige Gartenmauer
      for (let d = 0; d < 4; d++) {
        const f = faceFrame(cx, cz, d);
        const nch = cellAt(...f.nb);
        if (nch === 'w' || isWallCh(nch)) continue;
        sideQuad('stoneV', f, 0, CELL, 0, 0.45, 0.04, 0.55, 0.85, 'stone');
        ledge('stoneV', f, 0.45, 0, 0.04, true, 0.85);
        sideQuad('plaster3', f, 0, CELL, 0.45, 2.45, 0, 0.75, 1, 'w');
        sideQuad('stoneV', f, 0, CELL, 2.45, 2.6, 0.07, 1, 1, 'stone');
        ledge('stoneV', f, 2.45, 0, 0.07, false, 0.7);
        ledge('stoneV', f, 2.6, 0, 0.07, true, 1);
      }
      G('stoneV').quad([[x0, 2.6, z0 + CELL], [x0 + CELL, 2.6, z0 + CELL], [x0 + CELL, 2.6, z0], [x0, 2.6, z0]], [0, 1, 0],
        [[0, 1], [1, 1], [1, 0], [0, 0]], [1, 1, 1, 1]);
      continue;
    }
    if (!isWallCh(ch)) continue;
    if (!openNear(cx, cz, 3)) continue;
    const h = cellH(cx, cz);
    const pk = plasterKey(cx, cz);
    for (let d = 0; d < 4; d++) {
      const f = faceFrame(cx, cz, d);
      const nch = cellAt(...f.nb);
      const nh = isWallCh(nch) ? H0(...f.nb) : 0;
      if (nh >= h - 0.01) continue;
      const roofed = roofAt(...f.nb);
      const dim = roofed ? 0.55 : 1;
      const groundFace = !isWallCh(nch);
      let yStart = nh;
      if (groundFace) {
        if (ch === 'D') {
          sideQuad('doorV', f, 0, CELL, 0, 3.4, 0, 0.55 * dim, 0.9 * dim, 'door');
          sideQuad('stoneV', f, 0, CELL, 3.4, 3.7, 0.05, dim, dim, 'stone');
          ledge('stoneV', f, 3.4, 0, 0.05, false, 0.6 * dim);
          ledge('stoneV', f, 3.7, 0, 0.05, true, dim);
          yStart = 3.7;
        } else {
          // Steinsockel
          sideQuad('stoneV', f, 0, CELL, 0, 0.7, 0.05, 0.5 * dim, 0.82 * dim, 'stone');
          ledge('stoneV', f, 0.7, 0, 0.05, true, 0.85 * dim);
          yStart = 0.7;
          sideQuad(pk, f, 0, CELL, 0.7, 1.9, 0, 0.72 * dim, (roofed ? 0.62 : 1), 'w');
          yStart = 1.9;
        }
      }
      const corn = h - 0.35;
      const topDim = roofed && yStart < ROOF_H ? 0.62 : 1;
      if (roofed && yStart < ROOF_H) {
        sideQuad(pk, f, 0, CELL, yStart, ROOF_H, 0, topDim, 0.5, 'w');
        sideQuad(pk, f, 0, CELL, ROOF_H, corn, 0, 1, 1, 'w');
      } else if (corn > yStart) sideQuad(pk, f, 0, CELL, yStart, corn, 0, groundFace ? 1 : 0.85, 1, 'w');
      // Gesims
      sideQuad('stoneV', f, 0, CELL, corn, h, 0.12, 0.9, 1, 'stone');
      ledge('stoneV', f, corn, 0, 0.12, false, 0.55);
      ledge('stoneV', f, h, 0, 0.12, true, 0.95);
      // Toskana: Traufe aus Mönch-und-Nonne-Ziegeln
      if (MAP.theme === 'toskana' && groundFace && !roofed) {
        const q0 = faceAt(f, 1, h, 0.28);
        deco.add('tile', new THREE.BoxGeometry(CELL, 0.04, 0.62), mtx(q0.x, h + 0.02, q0.z, q0.ry, 0.28));
        for (let i = 0; i < 5; i++) {
          const q = faceAt(f, 0.2 + i * 0.4, h, 0.28);
          deco.add('tile', TILE_GEO, mtx(q.x, h + 0.05, q.z, q.ry, 0.28));
        }
      }
      if (groundFace && !atticAt(...f.nb) && !(PLATFORM.has(nch) && cellH(...f.nb) > 0.6) && !ceilAt(...f.nb) && nch !== 'L') placeFaceDeco(deco, f, cx, cz, h, ch, roofed, lights);
    }
    // Dachfläche
    G('roofTop').quad([[x0, h, z0 + CELL], [x0 + CELL, h, z0 + CELL], [x0 + CELL, h, z0], [x0, h, z0]], [0, 1, 0],
      [[x0 / 3, (z0 + CELL) / 3], [(x0 + CELL) / 3, (z0 + CELL) / 3], [(x0 + CELL) / 3, z0 / 3], [x0 / 3, z0 / 3]], [0.9, 0.9, 0.9, 0.9]);
    // Dachaufbauten am Rand
    if (!TH.ruins && openNear(cx, cz, 1) && hsh(cx, cz, 5) < 0.07 && !atticAt(cx, cz)) MD.roofProp(x0 + 1, h, z0 + 1, hsh(cx, cz, 6));
  }

  // ---------- Böden ----------
  const paved = MAP.paved;
  const flagged = MAP.flag || (() => false);
  // Umgebungsverdeckung am Boden: Anteil der verbauten Fläche im Umkreis (in Eckfarben gebacken, kostet zur Laufzeit nichts)
  const occ = new Float32Array(W * H);
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    const ch = cellAt(x, z);
    occ[z * W + x] = isWallCh(ch) ? 1 : ch === 'w' ? 0.9 : ch === 'C' ? 0.8 : PLATFORM.has(ch) ? 0.7 * Math.min(1, cellH(x, z) / 1.5) : 0;
  }
  const occAt = (x, z) => (x < 0 || z < 0 || x >= W || z >= H ? 1 : occ[z * W + x]);
  const AO_PTS = [];
  for (const [r, n] of [[0.2, 6], [0.5, 8], [0.85, 12], [1.25, 16]]) for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * Math.PI * 2; AO_PTS.push([Math.cos(a) * r, Math.sin(a) * r, 1 / n]); }
  const groundAO = (px, pz) => {
    let s = 0;
    for (const [dx, dz, w] of AO_PTS) s += w * occAt(Math.floor((px + dx) / CELL), Math.floor((pz + dz) / CELL));
    return 1 - 0.9 * s / 4;
  };
  const groundKey = new Array(W * H).fill('sandF');
  for (let cz = 0; cz < H; cz++) for (let cx = 0; cx < W; cx++) {
    const ch = cellAt(cx, cz);
    if (isWallCh(ch) || ch === 'w' || PLATFORM.has(ch) || ch === 'r') continue;
    const key = groundKey[cz * W + cx] = ch === 'g' ? 'grassF' : roofAt(cx, cz) || MAP.concrete(cx, cz) ? 'conF' : MAP.ballast && MAP.ballast(cx, cz) ? 'balF' : flagged(cx, cz) ? 'flagF' : paved(cx, cz) ? 'cobF' : 'sandF';
    const x0 = cx * CELL, z0 = cz * CELL;
    const sc = key === 'cobF' ? 1 / 3 : key === 'sandF' ? 1 / 5 : key === 'flagF' ? 1 / 2.5 : key === 'balF' ? 1 / 2 : 1 / 3;
    const wetK = ch === 'a' ? 0.5 : ch === 'e' || ch === 'E' ? 0.35 : 1;
    const base = wetK * (roofAt(cx, cz) ? 0.8 : 1);
    // nur Zellen neben Bauteilen fein unterteilen
    let near = false;
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) if (occAt(cx + dx, cz + dz) > 0) near = true;
    const N = near ? 3 : 1, st = CELL / N;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const xa = x0 + i * st, xb = xa + st, za = z0 + j * st, zb = za + st;
      const c = near ? [groundAO(xa, zb), groundAO(xb, zb), groundAO(xb, za), groundAO(xa, za)] : [1, 1, 1, 1];
      G(key).quad([[xa, 0, zb], [xb, 0, zb], [xb, 0, za], [xa, 0, za]], [0, 1, 0],
        [[xa * sc, zb * sc], [xb * sc, zb * sc], [xb * sc, za * sc], [xa * sc, za * sc]], c.map((k) => k * base));
    }
    // Bordsteine zwischen Pflaster und Sand
    if (key === 'cobF' || key === 'flagF') {
      for (let d = 0; d < 4; d++) {
        const f = faceFrame(cx, cz, d);
        const [nx2, nz2] = f.nb;
        const nch = cellAt(nx2, nz2);
        if (isWallCh(nch) || nch === 'w' || paved(nx2, nz2) || flagged(nx2, nz2) || PLATFORM.has(nch) || nch === 'a' || ch === 'a') continue;
        const cxm = x0 + 1 + f.n[0] * 0.95, czm = z0 + 1 + f.n[1] * 0.95;
        const geo = new THREE.BoxGeometry(f.n[0] ? 0.18 : 2, 0.07, f.n[0] ? 2 : 0.18);
        deco.add('stone', geo, mtx(cxm, 0.035, czm));
      }
    }
  }
  // Außenboden (unter allem)
  const outer = new THREE.Mesh(new THREE.PlaneGeometry(2000, 2000), new THREE.MeshStandardMaterial({ map: T.sand.map, normalMap: T.sand.normalMap, roughness: 1, color: TH.outer || 0xe0d0b0 }));
  outer.material.map = T.sand.map.clone(); outer.material.map.repeat.set(400, 400); outer.material.map.needsUpdate = true;
  outer.material.normalMap = T.sand.normalMap.clone(); outer.material.normalMap.repeat.set(400, 400); outer.material.normalMap.needsUpdate = true;
  outer.rotation.x = -Math.PI / 2; outer.position.set(60, -0.25, 64); outer.receiveShadow = true; // deutlich unter dem Boden, sonst Tiefenkonflikt
  scene.add(outer);

  // ---------- Tunneldächer ----------
  for (let cz = 0; cz < H; cz++) for (let cx = 0; cx < W; cx++) {
    if (!roofAt(cx, cz)) continue;
    const x0 = cx * CELL, z0 = cz * CELL;
    deco.add('concrete', new THREE.BoxGeometry(CELL, 0.4, CELL), mtx(x0 + 1, ROOF_H + 0.2, z0 + 1));
    // Holzbalken
    const alongX = MAP.beamAlongX(cx, cz);
    if ((alongX ? cx : cz) % 2 === 0) deco.add('wood', new THREE.BoxGeometry(alongX ? 0.2 : CELL, 0.25, alongX ? CELL : 0.2), mtx(x0 + 1, ROOF_H - 0.12, z0 + 1));
  }
  const tunnelLamps = MAP.lamps;
  for (const [lx, lz] of tunnelLamps) {
    const x = lx * CELL, z = lz * CELL;
    deco.add('cable', new THREE.CylinderGeometry(0.01, 0.01, 0.5, 4), mtx(x, ROOF_H - 0.25, z));
    deco.add('iron', new THREE.ConeGeometry(0.22, 0.15, 12, 1, true), mtx(x, ROOF_H - 0.5, z));
    deco.add('lamp', new THREE.SphereGeometry(0.07, 10, 8), mtx(x, ROOF_H - 0.57, z));
    lights.push({ pos: new THREE.Vector3(x, ROOF_H - 0.7, z), color: 0xffbb70, intensity: 9, dist: 11 });
  }

  // ---------- Türstürze über den Toren ----------
  for (const [x, z, len, ry] of MAP.lintels) deco.add('stone', new RoundedBoxGeometry(len, 0.75, 0.7, 1, 0.04), mtx(x, 4.05, z, ry));

  // ---------- Kisten, Fässer, Sandsäcke (instanziert) ----------
  buildProps(scene, T, mats, quality);
  buildGroundDetail(scene, T, (cx, cz) => TH.noDrift || paved(cx, cz), quality);

  // ---------- Höfe mit Palmen ----------
  buildGardens(scene, deco, mats);
  // ---------- Gleise ----------
  if (MAP.rails) buildRails(deco);

  // ---------- Stromkabel zwischen Häusern ----------
  if (!TH.ruins && !TH.containers) buildCables(deco);
  if (MAP.wires) buildWires(deco);

  // ---------- Markierungen & Graffiti ----------
  const decals = [];
  for (const k of ['A', 'B']) {
    const s = SITES[k];
    const dec = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), new THREE.MeshStandardMaterial({ map: TX.siteDecal(k), transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 }));
    dec.rotation.x = -Math.PI / 2; dec.rotation.z = 0.2;
    const ph = Math.max(0, cellH(Math.floor(s.plant.x / CELL), Math.floor(s.plant.z / CELL)));
    dec.position.set(s.plant.x + (ph ? 0.6 : 2.5), ph + 0.015, s.plant.z + (ph ? 0 : 1.5));
    if (ph) dec.scale.setScalar(0.6);
    dec.receiveShadow = true;
    scene.add(dec); decals.push(dec);
  }
  const wallSign = (tex, x, y, z, ry, w = 2.4, h = 1.2) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2 }));
    m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true;
    scene.add(m);
  };
  // Wegweiser (Blickrichtung des Betrachters beachtet)
  for (const [txt, col, x, y, z, ry, w, h] of MAP.signs) wallSign(TX.graffiti(txt, col), x, y, z, ry, w, h);

  // ---------- Stadt am Horizont ----------
  buildSkyline(scene, mats);
  MD.houses(); MD.decks(); MD.ground(paved); MD.landmark();
  MD.finishDecals(MD.merge);

  // ---------- Wandgeometrie fertigstellen ----------
  const big = [];
  for (const [k, b] of Object.entries(gb)) {
    const g = b.build();
    if (!g) continue;
    const m = new THREE.Mesh(g, mats[k]);
    if (k === 'shallow') {
      m.castShadow = false; m.receiveShadow = true; m.renderOrder = 2;
      const nm = mats.shallow.normalMap;
      m.onBeforeRender = () => { const t = performance.now() * 0.00003; nm.offset.set(t * 0.6, t); };
      scene.add(m); continue;
    }
    if (k === 'river') {
      // Wellen langsam verschieben
      m.castShadow = false; m.receiveShadow = true;
      const nm = mats.river.normalMap;
      m.onBeforeRender = () => { const t = performance.now() * 0.00002; nm.offset.set(t * 0.7, t); };
      scene.add(m); continue;
    }
    m.castShadow = !k.endsWith('F');
    m.receiveShadow = true;
    scene.add(m); big.push(m);
  }
  for (const m of deco.build(scene, mats)) big.push(m);

  // Punktlichter (Tunnel)
  const pl = [];
  if (quality !== 'low') for (const l of lights.slice(0, quality === 'ultra' ? 5 : 3)) {
    const p = new THREE.PointLight(l.color, l.intensity, l.dist, 1.6);
    p.position.copy(l.pos);
    p.userData.base = l.intensity;
    scene.add(p); pl.push(p);
  }
  const ups = MD.updates;
  initOcclusion();
  // ---------- Indirektes Licht ----------
  const avg = new Map();
  const colorOf = (key) => {
    if (!avg.has(key)) avg.set(key, meanColor(mats[key]));
    return avg.get(key);
  };
  const giMs = bakeGI((h) => {
    const cx = Math.floor((h.x - h.nx * 0.05) / CELL), cz = Math.floor((h.z - h.nz * 0.05) / CELL);
    if (h.cell === '.' || (h.ny > 0.5 && h.y < 0.05)) return colorOf(groundKey[cz * W + cx] || 'sandF');
    if (h.cell === 'r') return colorOf('concrete');
    if (h.cell === 'C' || h.cell === 'x' || h.cell === 'm') return colorOf('wood');
    if (h.cell === 'D' || h.cell === 'O') return colorOf('door');
    if (h.ny > 0.5) return colorOf('roofTop');
    return colorOf(plasterKey(cx, cz));
  }, pl);
  return { giMs, lights: pl, tiled: big.map(tileMesh).filter(Boolean), lods: [...(deco.lods || []), ...LODS], update: (now, cam, snd) => { for (const u of ups) u(now, cam, snd); } };
}

// ---------------- Deko an Wandflächen ----------------
function placeFaceDeco(deco, f, cx, cz, h, ch, roofed, lights) {
  // Schilder freihalten
  { const p = faceAt(f, 1, 0, 0); for (const g of MAP.signs) if (Math.hypot(g[2] - p.x, g[4] - p.z) < (g[6] || 2.4) / 2 + 0.9) return; }
  if (ch === 'D') {
    // Metallbeschläge am Tor
    for (const y of [0.6, 2.8]) {
      const c = faceAt(f, 1, y, 0.03);
      deco.add('iron', new THREE.BoxGeometry(1.7, 0.1, 0.03), mtx(c.x, y, c.z, c.ry));
    }
    const c = faceAt(f, 1.75, 1.3, 0.06);
    deco.add('iron', new THREE.TorusGeometry(0.08, 0.015, 6, 12), mtx(c.x, 1.3, c.z, c.ry));
    return;
  }
  const r = hsh(cx, cz, f.n[0] * 3 + f.n[1] * 7 + 11);
  const r2 = hsh(cz, cx, 3);
  const c = (s, y, off) => faceAt(f, s, y, off);
  // Plakate und Eiszapfen zusätzlich zu den Bauteilen
  if (!TH.ruins && !roofed && !(r >= 0.42 && r < 0.5) && hsh(cx + 7, cz, f.n[0] + 2 * f.n[1] + 400) < 0.09) { MD.poster(f, cx, cz, 0); if (r > 0.5) return; }
  if (TH.firs && !roofed && hsh(cz, cx, f.n[0] + 2 * f.n[1] + 230) < 0.4) MD.icicles(f, cx, cz, h);
  if (TH.ruins && r >= 0.5) { MD.ruinPart(f, cx, cz, h, roofed, (r - 0.5) * 2); return; }
  if (TH.ruins) {
    // Ruinen: nur Fackeln und Lianen, keine Fenster/Türen/Klimageräte
    if (r < 0.1) {
      const p = c(1, 2.6, 0.12);
      deco.add('wood', new THREE.CylinderGeometry(0.035, 0.03, 0.5, 6), mtx(p.x, 2.5, p.z, 0, 0.35));
      deco.add('lamp', new THREE.SphereGeometry(0.06, 8, 6), mtx(p.x, 2.8, p.z));
      if (roofed) lights.push({ pos: new THREE.Vector3(p.x, 2.7, p.z), color: 0xff9a40, intensity: 5, dist: 8 });
    } else if (r < 0.5) {
      for (let k = 0; k < 3; k++) {
        const s = 0.3 + hsh(cx, cz, k + 60) * 1.4, len = 1.2 + hsh(cz, cx, k + 61) * Math.min(3.5, h - 1.5);
        const p = c(s, h - len / 2, 0.06);
        deco.add('vine', new THREE.BoxGeometry(0.16 + hsh(cx, k, 62) * 0.2, len, 0.05), mtx(p.x, h - len / 2, p.z, p.ry));
      }
    }
    return;
  }
  // Fenster (obere Etage)
  const winY = roofed ? 5.0 : 3.4;
  if (TH.containers) {
    // Hafen: Industriefenster und Rolltore statt Fensterläden und Holztüren
    if (r < 0.16 && h >= 6) {
      const y = h - 1.6, p = c(1, y, 0.03);
      deco.add('glassDark', new THREE.BoxGeometry(1.5, 0.8, 0.04), mtx(p.x, y, p.z, p.ry));
      for (const dy of [-0.42, 0, 0.42]) { const q = c(1, y + dy, 0.06); deco.add('iron', new THREE.BoxGeometry(1.6, 0.05, 0.05), mtx(q.x, y + dy, q.z, q.ry)); }
      for (const s of [0.22, 0.6, 1, 1.4, 1.78]) { const q = c(s, y, 0.06); deco.add('iron', new THREE.BoxGeometry(0.05, 0.88, 0.05), mtx(q.x, y, q.z, q.ry)); }
    } else if (!roofed && r < 0.32) {
      const p = c(1, 1.4, 0.09);
      deco.add('metalLight', new THREE.BoxGeometry(1.8, 2.8, 0.06), mtx(p.x, 1.4, p.z, p.ry));
      for (let y = 0.15; y < 2.8; y += 0.14) { const q = c(1, y, 0.125); deco.add('pipe', new THREE.BoxGeometry(1.8, 0.03, 0.02), mtx(q.x, y, q.z, q.ry)); }
      const b = c(1, 2.95, 0.18); deco.add('iron', new THREE.BoxGeometry(2.0, 0.3, 0.3), mtx(b.x, 2.95, b.z, b.ry));
      for (const s of [0.05, 1.95]) { const q = c(s, 1.4, 0.1); deco.add('iron', new THREE.BoxGeometry(0.1, 2.8, 0.12), mtx(q.x, 1.4, q.z, q.ry)); }
    }
    if (r < 0.5) return;
  }
  if (r < 0.42 && h >= winY + 2) {
    addWindow(deco, f, 1, winY, r2);
    if (h >= winY + 4.2 && r2 < 0.6) addWindow(deco, f, 1, winY + 3, hsh(cx, cz, 77));
  } else if (!roofed && r < 0.5) {
    // Tür im Erdgeschoss
    // Tür steht vor dem 5 cm starken Steinsockel, sonst flimmert der Sockel durch das Türblatt
    const p = c(1, 1.15, 0.09);
    deco.add('door', new THREE.BoxGeometry(1.15, 2.3, 0.06), mtx(p.x, 1.15, p.z, p.ry));
    const fr = c(1, 1.2, 0.1);
    deco.add('stone', new THREE.BoxGeometry(1.45, 0.18, 0.12), mtx(fr.x, 2.4, fr.z, fr.ry));
    for (const s of [0.34, 1.66]) { const q = c(s, 1.2, 0.1); deco.add('stone', new THREE.BoxGeometry(0.15, 2.4, 0.12), mtx(q.x, 1.2, q.z, q.ry)); }
    const th = c(1, 0.03, 0.12); deco.add('stone', new THREE.BoxGeometry(1.3, 0.06, 0.16), mtx(th.x, 0.03, th.z, th.ry));
    const k = c(1.4, 1.1, 0.14); deco.add('iron', new THREE.SphereGeometry(0.035, 8, 6), mtx(k.x, 1.1, k.z));
    if (r2 < 0.5 && !TH.noAwning) {
      // Markise über der Tür
      const a = c(1, 3.0, 0.65);
      const key = ['awnR', 'awnB', 'awnG'][Math.floor(r2 * 6) % 3];
      deco.add(key, new THREE.PlaneGeometry(1.8, 1.4, 1, 1), mtx(a.x, 2.85, a.z, a.ry, -1.05));
      for (const s of [0.15, 1.85]) { const q = c(s, 2.6, 0.6); deco.add('iron', new THREE.CylinderGeometry(0.015, 0.015, 1.25, 5), mtx(q.x, 2.6, q.z, q.ry, -1.05)); }
    }
  } else if (r >= 0.5) MD.wallPart(f, cx, cz, h, roofed, (r - 0.5) * 2);
}
function faceAt(f, s, y, off) {
  const [ox, oz] = f.o, [tx, tz] = f.t, [nx, nz] = f.n;
  return { x: ox + tx * s + nx * off, y, z: oz + tz * s + nz * off, ry: Math.atan2(nx, nz) };
}
function addWindow(deco, f, s, y, r) {
  const c = faceAt(f, s, y, 0);
  const ry = c.ry;
  const at = (off, yy = y) => { const p = faceAt(f, s, yy, off); return [p.x, yy, p.z]; };
  const w = 0.95, hh = 1.35;
  // Rahmen
  // tiefe Laibung: Umrahmung steht 20 cm vor, dadurch wirkt das Fenster eingelassen
  let p = at(0.13); deco.add('stone', new RoundedBoxGeometry(w + 0.34, 0.12, 0.26, 1, 0.015), mtx(p[0], y - hh / 2 - 0.06, p[2], ry));
  p = at(0.1); deco.add('stone', new RoundedBoxGeometry(w + 0.28, 0.16, 0.2, 1, 0.015), mtx(p[0], y + hh / 2 + 0.08, p[2], ry));
  p = at(0.11); deco.add('stone', new THREE.BoxGeometry(w + 0.4, 0.05, 0.22), mtx(p[0], y + hh / 2 + 0.18, p[2], ry));
  for (const d of [-1, 1]) { const q = faceAt(f, s + d * (w / 2 + 0.07), y, 0.1); deco.add('stone', new RoundedBoxGeometry(0.14, hh + 0.02, 0.2, 1, 0.015), mtx(q.x, y, q.z, ry)); }
  // Glas & Sprossen
  p = at(0.012); deco.add(r < 0.35 ? 'glassDark' : 'glass', new THREE.PlaneGeometry(w, hh), mtx(p[0], y, p[2], ry));
  p = at(0.025); deco.add('wood', new THREE.BoxGeometry(0.04, hh, 0.03), mtx(p[0], y, p[2], ry));
  deco.add('wood', new THREE.BoxGeometry(w, 0.04, 0.03), mtx(p[0], y + 0.15, p[2], ry));
  if (r < 0.6) {
    // Fensterläden (aufgeklappt)
    for (const d of [-1, 1]) {
      const q = faceAt(f, s + d * (w / 2 + 0.4), y, 0.2);
      deco.add('shutter', new THREE.BoxGeometry(0.5, hh + 0.05, 0.035), mtx(q.x, y, q.z, ry + d * 0.25));
    }
  } else if (r < 0.8) {
    // Gitter
    for (let k = -2; k <= 2; k++) { const q = faceAt(f, s + k * 0.19, y, 0.17); deco.add('iron', new THREE.CylinderGeometry(0.012, 0.012, hh, 4), mtx(q.x, y, q.z)); }
  }
}
// ---------------- Sandverwehungen, Geröll, Steine ----------------
function buildGroundDetail(scene, T, paved, quality) {
  const sandMat = weather(new THREE.MeshStandardMaterial({ map: T.sand.map, normalMap: T.sand.normalMap, roughness: 1, color: 0xc4b292 }), 'ground', { tex: T.sand.heightMap, depth: 0.015 });
  const rockMat = weather(new THREE.MeshStandardMaterial({ map: T.stone.map, normalMap: T.stone.normalMap, roughness: 0.95, color: 0xc8b89a }), 'generic');
  const drift = new THREE.SphereGeometry(1, 14, 5, 0, Math.PI * 2, 0, Math.PI / 2);
  // Rand der Verwehung flach auslaufen lassen
  { const p = drift.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setY(i, Math.pow(y, 1.6)); } drift.computeVertexNormals(); }
  const rocks = [0, 1, 2].map((k) => {
    const g = mergeVertices(new THREE.DodecahedronGeometry(1, 0).deleteAttribute('normal').deleteAttribute('uv'));
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const s = 0.75 + 0.45 * hsh(i, k, 77); p.setXYZ(i, p.getX(i) * s, p.getY(i) * s * 0.7, p.getZ(i) * s); }
    g.computeVertexNormals();
    // einfache UVs aus der Position
    const uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) * 0.5 + p.getZ(i) * 0.3; uv[i * 2 + 1] = p.getY(i) * 0.5; }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    return g;
  });
  const drifts = [], stones = [[], [], []];
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), s = new THREE.Vector3();
  const dense = quality === 'low' ? 0.4 : 1;
  for (let cz = 1; cz < H - 1; cz++) for (let cx = 1; cx < W - 1; cx++) {
    const ch = cellAt(cx, cz);
    if (ch !== '.' || roofAt(cx, cz)) continue;
    const sandy = !paved(cx, cz);
    let nearGate = false;
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) if (cellAt(cx + dx, cz + dz) === 'D') nearGate = true;
    for (let d = 0; d < 4; d++) {
      const nb = cellAt(cx + dirs[d][0], cz + dirs[d][1]);
      if (!isWallCh(nb)) continue;
      const nx = dirs[d][0], nz = dirs[d][1];
      const wx = cx * CELL + CELL / 2 + nx * CELL / 2, wz = cz * CELL + CELL / 2 + nz * CELL / 2;
      const tx = -nz, tz = nx;
      if (sandy && nb === '#' && !nearGate && hsh(cx, cz, 40 + d) < 0.7) { // keine Verwehungen vor/neben Toren
        const along = (hsh(cx, cz, 50 + d) - 0.5) * 0.5;
        v.set(wx + tx * along - nx * 0.05, -0.02, wz + tz * along - nz * 0.05);
        q.setFromEuler(e.set(0, Math.atan2(tx, tz), 0));
        s.set(0.35 + hsh(cx, cz, 60 + d) * 0.3, 0.12 + hsh(cx, cz, 70 + d) * 0.2, Math.min(0.9 + hsh(cx, cz, 80 + d) * 0.9, 0.95 - Math.abs(along)));
        drifts.push(m.compose(v, q, s).clone());
      }
      // Geröll an der Wand
      const n = Math.floor(hsh(cx, cz, 90 + d) * 4 * dense);
      for (let i = 0; i < n; i++) {
        const along = (hsh(cx + i, cz, 100 + d) - 0.5) * 1.8, off = 0.06 + hsh(cx, cz + i, 110 + d) * 0.3;
        const r = 0.03 + Math.pow(hsh(i, cx, cz + d), 2) * 0.12;
        v.set(wx + tx * along - nx * off, r * 0.25, wz + tz * along - nz * off);
        q.setFromEuler(e.set(hsh(i, cz, 1) * 6, hsh(i, cx, 2) * 6, 0));
        s.setScalar(r);
        stones[i % 3].push(m.compose(v, q, s).clone());
      }
    }
    // verstreute Kiesel im Sand
    const k = Math.floor(hsh(cx, cz, 120) * (sandy ? 5 : 2) * dense);
    for (let i = 0; i < k; i++) {
      const r = 0.015 + Math.pow(hsh(cx, i, cz), 3) * 0.07;
      v.set(cx * CELL + hsh(cx, cz, 130 + i) * CELL, r * 0.2, cz * CELL + hsh(cx, cz, 140 + i) * CELL);
      q.setFromEuler(e.set(hsh(i, cz, 3) * 6, hsh(i, cx, 4) * 6, 0));
      s.setScalar(r);
      stones[(i + cx) % 3].push(m.compose(v, q, s).clone());
    }
  }
  const addInst = (geo, mat, list, shadow) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((mm, i) => im.setMatrixAt(i, mm));
    im.receiveShadow = true; im.castShadow = shadow;
    im.computeBoundingSphere();
    scene.add(im);
  };
  addInst(drift, sandMat, drifts, false);
  // kleines Geröll nur in der Nähe zeichnen
  rocks.forEach((g, i) => lodInstances(scene, g, null, rockMat, stones[i], quality === 'ultra', 36));
}

// ---------------- Kisten, Fässer, Sandsäcke ----------------
function buildProps(scene, T, mats, quality) {
  const crateMats = T.crate.map((t) => weather(new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, roughness: 0.85 }), 'generic', { tex: t.heightMap, depth: 0.012 }));
  const gLow = new RoundedBoxGeometry(0.97, 0.9, 0.97, 1, 0.015);
  const gTall = new RoundedBoxGeometry(0.97, 1.15, 0.97, 1, 0.015);
  const gTop = new RoundedBoxGeometry(0.97, 0.7, 0.97, 1, 0.015);
  const inst = new Map();
  const put = (geo, mi, m) => {
    const k = geo.uuid + mi;
    if (!inst.has(k)) inst.set(k, { geo, mat: crateMats[mi], list: [] });
    inst.get(k).list.push(m);
  };
  const barrelCols = [0x2f5d8a, 0x8a2f25, 0x3e5a32, 0x6b6f72];
  const barrelMats = barrelCols.map((c) => { const t = TX.paintedMetal(c); return new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, roughness: 0.55, metalness: 0.45 }); });
  const prof = [];
  const bh = 0.92, br = 0.3;
  for (const [y, r] of [[0, 0.27], [0.01, br], [0.02, br], [0.18, br], [0.19, br + 0.012], [0.21, br + 0.012], [0.22, br], [0.7, br], [0.71, br + 0.012], [0.73, br + 0.012], [0.74, br], [bh - 0.02, br], [bh - 0.01, br - 0.01], [bh, 0.28], [bh, 0]]) prof.push(new THREE.Vector2(r, y));
  const barrelGeo = new THREE.LatheGeometry(prof, 20);
  const barrels = barrelCols.map(() => []);
  const bagGeo = new RoundedBoxGeometry(0.58, 0.17, 0.34, 1, 0.06);
  const bags = [];
  const pallets = [];
  const q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3(1, 1, 1);
  const special = [];
  const under = [];
  for (let cz = 0; cz < H; cz++) for (let cx = 0; cx < W; cx++) {
    const ch = cellAt(cx, cz);
    const x0 = cx * CELL, z0 = cz * CELL;
    if (ch === 'C' && (TH.containers || TH.ruins || TH.wagons)) {
      // Schiffscontainer bzw. bemooster Steinquader über die ganze Zelle
      if (TH.containers || TH.wagons) {
        // Container: zusammenhängende Reihen zu einem langen Container verbinden
        const run = (dx, dz) => { let n = 0; while (cellAt(cx + dx * (n + 1), cz + dz * (n + 1)) === 'C') n++; return n; };
        const prevX = cellAt(cx - 1, cz) === 'C', prevZ = cellAt(cx, cz - 1) === 'C';
        const nx = run(1, 0), nz = run(0, 1);
        if (nx >= nz ? prevX : prevZ) continue; // Teil einer bereits erfassten Reihe
        const alongX = nx >= nz, n = (alongX ? nx : nz) + 1;
        const len = n * 2 - 0.06;
        const cxw = alongX ? x0 + n : x0 + 1, czw = alongX ? z0 + 1 : z0 + n;
        e.set(0, (hsh(cx, cz, 78) - 0.5) * 0.02, 0); q.setFromEuler(e);
        const sx = alongX ? len : 1.94, sz = alongX ? 1.94 : len;
        // Güterwagen: Aufbau auf Fahrgestell mit Drehgestellen, etwas schmaler als die Zelle
        const BH = TH.wagons ? 1.62 : 2.4, BY = TH.wagons ? 1.55 : 1.2;
        const bx = TH.wagons ? (alongX ? sx : 1.8) : sx, bz = TH.wagons ? (alongX ? 1.8 : sz) : sz;
        const g = new THREE.BoxGeometry(bx, BH, bz);
        // UVs in Metern (Textur = 2,4 m), damit die Sicken nicht verzerrt werden
        const uv = g.attributes.uv, fw = [bz, bz, bx, bx, bx, bx], fh = [BH, BH, bz, bz, BH, BH];
        for (let i = 0; i < uv.count; i++) { const fi = Math.floor(i / 4); uv.setXY(i, uv.getX(i) * fw[fi] / 2.4, uv.getY(i) * fh[fi] / 2.4); }
        g.applyMatrix4(new THREE.Matrix4().compose(v.set(cxw, BY, czw), q, sc));
        if (TH.wagons) {
          const parts = [];
          const L = alongX ? sx : sz;
          const ax = (o, y, z, w, h, d) => { const b = new THREE.BoxGeometry(alongX ? w : d, h, alongX ? d : w); b.translate(cxw + (alongX ? o : z), y, czw + (alongX ? z : o)); parts.push(b); };
          ax(0, 0.66, 0, L - 0.2, 0.14, 1.9);              // Rahmen
          ax(0, 2.42, 0, L - 0.1, 0.1, 1.86);              // Dach
          for (const e2 of [-1, 1]) {
            const o = e2 * (L / 2 - 1.3);
            ax(o, 0.42, 0, 2.0, 0.34, 1.5);                // Drehgestell
            for (const w of [-0.55, 0.55]) for (const side of [-0.72, 0.72]) {
              const c = new THREE.CylinderGeometry(0.42, 0.42, 0.1, 12).rotateX(Math.PI / 2);
              if (!alongX) c.rotateY(Math.PI / 2);
              c.translate(cxw + (alongX ? o + w : side), 0.42, czw + (alongX ? side : o + w)); parts.push(c);
            }
            ax(e2 * (L / 2 - 0.05), 0.78, 0.55, 0.12, 0.2, 0.3); ax(e2 * (L / 2 - 0.05), 0.78, -0.55, 0.12, 0.2, 0.3); // Puffer
          }
          under.push(mergeGeometries(parts.map((pp) => pp.index ? pp.toNonIndexed() : pp)));
        }
        special.push({ k: Math.floor(hsh(cx, cz, n === 1 ? 79 : 77) * 5), g });
      } else {
        e.set(0, (hsh(cx, cz, 78) - 0.5) * 0.03, 0); q.setFromEuler(e);
        special.push({ k: Math.floor(hsh(Math.floor(cx / 3), cz, 77) * 2), m: new THREE.Matrix4().compose(v.set(x0 + 1, 1.15, z0 + 1), q, sc) });
      }
      continue;
    }
    if (ch === 'm') {
      // Kistenstapel 1,6 m: nur mit Duck-Jump zu erklimmen
      for (let k = 0; k < 4; k++) {
        const ox = (k % 2) * 1 + 0.5, oz = Math.floor(k / 2) + 0.5;
        const r = hsh(cx, cz, k + 30);
        e.set(0, (r - 0.5) * 0.05, 0); q.setFromEuler(e); v.set(x0 + ox, 0.45, z0 + oz);
        put(gLow, Math.floor(r * 3), new THREE.Matrix4().compose(v, q, sc));
        e.set(0, (hsh(cz, cx, k + 31) - 0.5) * 0.1, 0); q.setFromEuler(e); v.set(x0 + ox, 0.9 + 0.35, z0 + oz);
        put(gTop, Math.floor(hsh(cz, cx, k + 32) * 3), new THREE.Matrix4().compose(v, q, sc));
      }
    } else if (ch === 'C' && (MAP.id === 'bergdorf' || MAP.id === 'borgo') && hsh(Math.floor(cx / 2), Math.floor(cz / 2), 83) < 0.7) {
      MD.tallProp(x0 + 1, z0 + 1, cx, cz);
    } else if (ch === 'c' || ch === 'C') {
      for (let k = 0; k < 4; k++) {
        const ox = (k % 2) * 1 + 0.5, oz = Math.floor(k / 2) + 0.5;
        const r = hsh(cx, cz, k);
        if (ch === 'c') {
          e.set(0, (r - 0.5) * 0.06, 0); q.setFromEuler(e); v.set(x0 + ox, 0.45, z0 + oz);
          put(gLow, Math.floor(r * 3), new THREE.Matrix4().compose(v, q, sc));
        } else {
          e.set(0, (r - 0.5) * 0.04, 0); q.setFromEuler(e); v.set(x0 + ox, 0.575, z0 + oz);
          put(gTall, Math.floor(r * 3), new THREE.Matrix4().compose(v, q, sc));
          const r2 = hsh(cz, cx, k + 4);
          e.set(0, (r2 - 0.5) * 0.12, 0); q.setFromEuler(e); v.set(x0 + ox + (r2 - 0.5) * 0.03, 1.15 + 0.575, z0 + oz);
          put(gTall, Math.floor(r2 * 3), new THREE.Matrix4().compose(v, q, sc));
        }
      }
    } else if (ch === 'b') {
      pallets.push(new THREE.Matrix4().compose(new THREE.Vector3(x0 + 1, 0.06, z0 + 1), new THREE.Quaternion(), new THREE.Vector3(1, 1, 1)));
      for (let k = 0; k < 4; k++) {
        const r = hsh(cx, cz, k + 9);
        const bx = x0 + 0.55 + (k % 2) * 0.9 + (r - 0.5) * 0.1, bz = z0 + 0.55 + Math.floor(k / 2) * 0.9 + (hsh(cz, cx, k) - 0.5) * 0.1;
        e.set(0, r * 6, 0); q.setFromEuler(e);
        barrels[Math.floor(r * 4) % 4].push(new THREE.Matrix4().compose(new THREE.Vector3(bx, 0.12, bz), q, new THREE.Vector3(1, 1.1, 1)));
      }
    } else if (ch === 'S') {
      for (let layer = 0; layer < 6; layer++) for (let row = 0; row < 5; row++) for (let i = 0; i < 4; i++) {
        const r = hsh(cx * 7 + i, cz * 5 + row, layer);
        const off = layer % 2 ? 0.27 : 0;
        let px = 0.3 + i * 0.5 + off;
        if (px > 1.75) continue;
        const pz = 0.2 + row * 0.4;
        e.set((r - 0.5) * 0.08, (r - 0.5) * 0.25, (hsh(i, row, layer) - 0.5) * 0.06); q.setFromEuler(e);
        bags.push(new THREE.Matrix4().compose(new THREE.Vector3(x0 + px, 0.085 + layer * 0.155, z0 + pz), q, new THREE.Vector3(0.95 + r * 0.1, 1, 1)));
      }
    }
  }
  // Kisten und Sandsäcke: in der Ferne schlichte Quader statt abgerundeter Kästen
  const mk = (geo, mat, list) => lodInstances(scene, geo, geo instanceof RoundedBoxGeometry ? boxOf(geo) : null, mat, list, true, geo instanceof RoundedBoxGeometry ? LOD_NEAR : 1e9);
  for (const { geo, mat, list } of inst.values()) mk(geo, mat, list);
  if (special.length) {
    let geo, matsS;
    if (TH.containers || TH.wagons) {
      if (under.length) { const m = new THREE.Mesh(mergeGeometries(under), new THREE.MeshStandardMaterial({ color: 0x24221f, roughness: 0.7, metalness: 0.5 })); m.castShadow = true; m.receiveShadow = true; scene.add(m); }
      matsS = (TH.wagons ? [0x6a2a1e, 0x4a5058, 0x2e4a36, 0x7a4a22, 0x5a2420] : [0x8a2f25, 0x2f5d8a, 0x3e6a3a, 0xb07a20, 0x6b6f72]).map((c) => { const t = TX.corrugated(c); return new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, roughness: 0.5, metalness: 0.4 }); });
      matsS.forEach((mt, i) => {
        const gs = special.filter((o) => o.k === i).map((o) => o.g);
        if (!gs.length) return;
        const m = new THREE.Mesh(mergeGeometries(gs), mt);
        m.castShadow = true; m.receiveShadow = true;
        scene.add(m);
      });
    } else {
      geo = new RoundedBoxGeometry(1.98, 2.3, 1.98, 2, 0.08);
      matsS = [0, 2].map((vv) => { const t = TX.templeStone(vv); return weather(new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, roughness: 0.95 }), 'generic', { tex: t.heightMap, depth: 0.03 }); });
      matsS.forEach((mt, i) => mk(geo, mt, special.filter((o) => o.k === i).map((o) => o.m)));
    }
  }
  barrels.forEach((list, i) => mk(barrelGeo, barrelMats[i], list));
  mk(bagGeo, mats.burlap, bags);
  mk(new THREE.BoxGeometry(1.9, 0.12, 1.9), mats.wood, pallets);
  void quality;
}

// ---------------- Tannen ----------------
function makeFir(deco, x, z, h) {
  deco.add('bark', new THREE.CylinderGeometry(0.08 * h / 6, 0.16 * h / 6, h * 0.3, 6), mtx(x, h * 0.15, z));
  const tiers = 4;
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers, r = h * 0.3 * (1 - t * 0.7), th = h * 0.34;
    const y = h * 0.2 + t * h * 0.62;
    const ry = hsh(x | 0, z | 0, i) * 6;
    deco.add('fir', new THREE.ConeGeometry(r, th, 8, 1), mtx(x, y + th / 2, z, ry));
    if (TH.firs) deco.add('firSnow', new THREE.ConeGeometry(r * 0.72, th * 0.38, 8, 1), mtx(x, y + th * 0.72, z, ry));
  }
}

// ---------------- Gleise ----------------
// MAP.rails: [x0, z, x1] (Zellen) – Gleis entlang X in der Zellmitte, Schwellen alle 0,65 m
function buildRails(deco) {
  for (const [x0, z, x1] of MAP.rails) {
    const zc = (z + 0.5) * CELL, xa = x0 * CELL, xb = (x1 + 1) * CELL, len = xb - xa;
    for (let x = xa + 0.3; x < xb - 0.2; x += 0.65) deco.add('sleeper', new THREE.BoxGeometry(0.24, 0.12, 2.5), mtx(x, 0.06, zc));
    for (const o of [-0.72, 0.72]) {
      deco.add('rail', new THREE.BoxGeometry(len, 0.08, 0.06), mtx((xa + xb) / 2, 0.16, zc + o));
      deco.add('rail', new THREE.BoxGeometry(len, 0.02, 0.14), mtx((xa + xb) / 2, 0.125, zc + o));
    }
  }
}
// Oberleitungen quer über das Gleisfeld (MAP.wires: [x, z0, z1] in Zellen)
function buildWires(deco) {
  for (const [x, z0, z1] of MAP.wires) {
    const px = (x + 0.5) * CELL, za = z0 * CELL, zb = (z1 + 1) * CELL;
    deco.add('iron', new THREE.BoxGeometry(0.12, 0.12, zb - za), mtx(px, 6.2, (za + zb) / 2));
    for (const [rz] of MAP.rails.filter((r) => r[0] <= x && r[2] >= x).map((r) => [r[1]])) {
      const zc = (rz + 0.5) * CELL;
      deco.add('cable', new THREE.CylinderGeometry(0.012, 0.012, 0.75, 4), mtx(px, 5.8, zc));
    }
  }
  for (const [x0, z, x1] of MAP.rails) {
    const zc = (z + 0.5) * CELL;
    deco.add('cable', new THREE.CylinderGeometry(0.01, 0.01, (x1 - x0 + 1) * CELL, 4).rotateZ(Math.PI / 2), mtx((x0 + x1 + 1) * CELL / 2, 5.42, zc));
  }
}

// ---------------- Gärten ----------------
function makePalm(deco, x, z, height, seed) {
  const lean = (hsh(seed, 1) - 0.5) * 1.6, leanZ = (hsh(seed, 2) - 0.5) * 1.6;
  const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(x, 0, z), new THREE.Vector3(x + lean * 0.2, height * 0.55, z + leanZ * 0.2), new THREE.Vector3(x + lean, height, z + leanZ));
  const segs = 16;
  for (let i = 0; i < segs; i++) {
    const t0 = i / segs, t1 = (i + 1) / segs;
    const a = curve.getPoint(t0), b = curve.getPoint(t1);
    const len = a.distanceTo(b);
    const r0 = 0.2 - t0 * 0.08, r1 = 0.2 - t1 * 0.08;
    const g = new THREE.CylinderGeometry(r1 * 0.92, r0 * 1.04, len * 1.02, 9);
    const dir = b.clone().sub(a).normalize();
    const qq = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    const m = new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), qq, new THREE.Vector3(1, 1, 1));
    deco.add('bark', g, m);
  }
  const top = curve.getPoint(1);
  const n = 13;
  for (let i = 0; i < n; i++) {
    const L = 2.6 + hsh(seed, i) * 1.2;
    const g = new THREE.PlaneGeometry(L, 0.75, 10, 2);
    const pos = g.attributes.position;
    for (let k = 0; k < pos.count; k++) {
      const px = pos.getX(k) + L / 2, pz = pos.getY(k);
      const tt = px / L;
      pos.setXYZ(k, px, -tt * tt * 1.6 + Math.abs(pz) * 0.35, pz);
    }
    g.computeVertexNormals();
    const az = (i / n) * Math.PI * 2 + hsh(seed, i + 30);
    const up = 0.35 + hsh(seed, i + 60) * 0.5;
    const m = new THREE.Matrix4().compose(top, new THREE.Quaternion().setFromEuler(new THREE.Euler(0, az, up, 'YZX')), new THREE.Vector3(1, 1, 1));
    deco.add('leaf', g, m);
  }
  for (let i = 0; i < 5; i++) deco.add('wood', new THREE.SphereGeometry(0.09, 8, 6), mtx(top.x + Math.cos(i) * 0.2, top.y - 0.2, top.z + Math.sin(i) * 0.2));
}
// Halbrunder Dachziegel (Achse entlang der Traufrichtung)
const TILE_GEO = new THREE.CylinderGeometry(0.085, 0.085, 0.68, 8, 1, true, -Math.PI / 2, Math.PI).rotateX(-Math.PI / 2);
// unregelmäßiges Laubbüschel
const leafCache = [];
function leafClump(seed) {
  const k = Math.abs(Math.floor(seed)) % 6;
  if (!leafCache[k]) {
    let g = mergeVertices(new THREE.IcosahedronGeometry(0.32, 1).deleteAttribute('normal').deleteAttribute('uv'));
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const s = 0.65 + 0.6 * TX.fbm(x * 3 + k, y * 3 + z * 2, 3, 2, 960 + k);
      p.setXYZ(i, x * s * 1.25, y * s * 0.9, z * s * 0.85);
    }
    g.computeVertexNormals();
    leafCache[k] = g.toNonIndexed();
  }
  return leafCache[k].clone();
}
function makeCypress(deco, x, z, h) {
  deco.add('bark', new THREE.CylinderGeometry(0.08, 0.12, 1.2, 6), mtx(x, 0.6, z));
  // schlanke Flammenform mit unruhiger Oberfläche
  let g = mergeVertices(new THREE.SphereGeometry(1, 14, 16).deleteAttribute('normal').deleteAttribute('uv'));
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i);
    const taper = Y > 0 ? 1 - Y * 0.55 : 1 - Y * Y * 0.15;
    const n = 0.8 + 0.4 * TX.fbm(X * 2 + x, Y * 5 + Z * 2, 3, 2, 970);
    p.setXYZ(i, X * taper * n * (0.5 + h * 0.03), Y * h * 0.5, Z * taper * n * (0.5 + h * 0.03));
  }
  g.computeVertexNormals();
  deco.add('cypress', g.toNonIndexed(), mtx(x, 0.8 + h * 0.5, z));
}
function buildGardens(scene, deco, mats) {
  const gardens = MAP.gardens;
  gardens.forEach(([gx, gz, gw, gh], gi) => {
    const cx = (gx + gw / 2) * CELL, cz = (gz + gh / 2) * CELL;
    // Brunnen
    const ring = new THREE.LatheGeometry([new THREE.Vector2(1.0, 0), new THREE.Vector2(1.05, 0.05), new THREE.Vector2(1.05, 0.7), new THREE.Vector2(0.85, 0.75), new THREE.Vector2(0.8, 0.7), new THREE.Vector2(0.8, 0.2)], 24);
    deco.add('stone', ring, mtx(cx, 0, cz));
    deco.add('water', new THREE.CircleGeometry(0.82, 24), mtx(cx, 0.5, cz, 0, -Math.PI / 2));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + gi;
      const px = cx + Math.cos(a) * gw * 0.75, pz = cz + Math.sin(a) * gh * 0.65;
      if (MAP.theme === 'toskana') makeCypress(deco, px, pz, 6 + hsh(gi, i) * 3);
      else if (TH.firs) makeFir(deco, px, pz, 6 + hsh(gi, i) * 4);
      else makePalm(deco, px, pz, 7.5 + hsh(gi, i) * 3.5, gi * 10 + i);
    }
    if (TH.firs) {
      for (let i = 0; i < 10; i++) {
        const px = gx * CELL + 1.5 + hsh(gi, i, 11) * (gw * CELL - 3), pz = gz * CELL + 1.5 + hsh(gi, i, 12) * (gh * CELL - 3);
        if (Math.hypot(px - cx, pz - cz) < 3) continue;
        makeFir(deco, px, pz, 3 + hsh(gi, i, 13) * 5);
      }
      return;
    }
    if (MAP.theme === 'toskana') {
      // Weinreben in Reihen mit Holzpfählen
      for (let r = 0; r < Math.floor(gh * CELL / 2.2) - 1; r++) {
        const z = gz * CELL + 2 + r * 2.2;
        if (Math.abs(z - cz) < 1.6) continue;
        const x0 = gx * CELL + 1.2, x1 = (gx + gw) * CELL - 1.2, len = x1 - x0;
        // Spanndraht + Pfähle, daran unregelmäßige Laubbüschel
        deco.add('iron', new THREE.CylinderGeometry(0.006, 0.006, len, 3).rotateZ(Math.PI / 2), mtx((x0 + x1) / 2, 1.15, z));
        for (let px = x0; px <= x1 + 0.01; px += 2.4) deco.add('wood', new THREE.BoxGeometry(0.07, 1.3, 0.07), mtx(px, 0.65, z));
        for (let px = x0 + 0.3; px < x1 - 0.2; px += 0.55 + hsh(r, px, 3) * 0.35) {
          if (hsh(r, px, 4) < 0.12) continue; // Lücken
          deco.add('vine', leafClump(r * 31 + px), mtx(px, 0.85 + hsh(r, px, 5) * 0.25, z + (hsh(r, px, 6) - 0.5) * 0.12, hsh(r, px, 7) * 6));
        }
      }
      return;
    }
    for (let i = 0; i < 14; i++) {
      const px = gx * CELL + 1 + hsh(gi, i, 1) * (gw * CELL - 2), pz = gz * CELL + 1 + hsh(gi, i, 2) * (gh * CELL - 2);
      if (Math.hypot(px - cx, pz - cz) < 2) continue;
      const r0 = 0.45 + hsh(gi, i, 3) * 0.45;
      for (let c = 0; c < 3; c++) {
        let g = mergeVertices(new THREE.IcosahedronGeometry(r0 * (0.75 - c * 0.12), 2).deleteAttribute('normal').deleteAttribute('uv'));
        const p = g.attributes.position;
        for (let k = 0; k < p.count; k++) {
          const x = p.getX(k), y = p.getY(k), z = p.getZ(k);
          const s = 0.82 + 0.35 * TX.fbm(x * 0.7 + i, z * 0.7 + y * 0.5 + c, 3, 2, 900);
          p.setXYZ(k, x * s, Math.max(-0.15, y * s * 0.85), z * s);
        }
        g.computeVertexNormals();
        g = g.toNonIndexed();
        const a = c * 2.1 + i, d = c === 0 ? 0 : r0 * 0.55;
        deco.add('bush', g, mtx(px + Math.cos(a) * d, 0.3 + (c === 0 ? 0.12 : 0), pz + Math.sin(a) * d));
      }
    }
    for (let i = 0; i < 4; i++) {
      const px = cx + (i - 1.5) * 2.6, pz = cz + gh * 0.8;
      const pot = new THREE.LatheGeometry([new THREE.Vector2(0.18, 0), new THREE.Vector2(0.3, 0.3), new THREE.Vector2(0.26, 0.55), new THREE.Vector2(0.3, 0.6), new THREE.Vector2(0.26, 0.6)], 14);
      deco.add('pot', pot, mtx(px, 0, pz));
    }
  });
}

// ---------------- Kabel ----------------
function buildCables(deco) {
  let count = 0;
  for (let cz = 2; cz < H - 2 && count < 40; cz++) for (let cx = 2; cx < W - 2 && count < 40; cx++) {
    if (cellAt(cx, cz) !== '.' || roofAt(cx, cz)) continue;
    if (hsh(cx, cz, 91) > 0.09) continue;
    for (const [dx, dz] of [[1, 0], [0, 1]]) {
      let a = 0, b = 0;
      while (a < 8 && !isWallCh(cellAt(cx - dx * (a + 1), cz - dz * (a + 1)))) a++;
      while (b < 8 && !isWallCh(cellAt(cx + dx * (b + 1), cz + dz * (b + 1)))) b++;
      if (a >= 8 || b >= 8 || a + b < 1) continue;
      // keine Kabel durch Häuser und über Laufstege
      let inside = false;
      for (let k = -a - 1; k <= b + 1; k++) if (atticAt(cx + dx * k, cz + dz * k) || roofAt(cx + dx * k, cz + dz * k)) inside = true;
      if (inside) continue;
      const pA = [(cx - dx * a) * CELL + (dx ? 0 : 1), (cz - dz * a) * CELL + (dz ? 0 : 1)];
      const pB = [(cx + dx * (b + 1)) * CELL + (dx ? 0 : 1), (cz + dz * (b + 1)) * CELL + (dz ? 0 : 1)];
      const hA = cellH(cx - dx * (a + 1), cz - dz * (a + 1)), hB = cellH(cx + dx * (b + 1), cz + dz * (b + 1));
      const y = Math.min(hA, hB) - 0.7 - hsh(cx, cz, 92) * 1.2;
      if (y < 4) continue;
      const A = new THREE.Vector3(pA[0], y, pA[1]), B = new THREE.Vector3(pB[0], y, pB[1]);
      const mid = A.clone().add(B).multiplyScalar(0.5); mid.y -= A.distanceTo(B) * 0.08;
      const curve = new THREE.QuadraticBezierCurve3(A, mid, B);
      deco.add('cable', new THREE.TubeGeometry(curve, 12, 0.014, 4), new THREE.Matrix4());
      if (hsh(cx, cz, 93) < 0.4) {
        // Wäscheleine mit Tüchern
        for (let k = 1; k < 5; k++) {
          const p = curve.getPoint(k / 5);
          deco.add(['awnR', 'awnB', 'awnG'][k % 3], new THREE.PlaneGeometry(0.5, 0.7), mtx(p.x, p.y - 0.36, p.z, dx ? 0 : Math.PI / 2));
        }
      }
      count++;
      break;
    }
  }
}

// ---------------- Skyline ----------------
function buildSkyline(scene, mats) {
  const batch = new Batch();
  const cx = (W * CELL) / 2, cz = (H * CELL) / 2;
  const rnd = (i) => hsh(i, 777);
  for (let i = 0; i < (TH.ruins ? 0 : style().farN || 140); i++) {
    const a = rnd(i) * Math.PI * 2;
    const d = 85 + rnd(i + 500) * 110;
    const x = cx + Math.cos(a) * d * 1.05, z = cz + Math.sin(a) * d;
    if (x > -8 && x < W * CELL + 8 && z > -8 && z < H * CELL + 8) continue;
    const w = 6 + rnd(i + 1000) * 12, dd = 6 + rnd(i + 2000) * 12, h = 6 + rnd(i + 3000) * 14;
    MD.farHouse(batch, i, x, z, w, dd, h, rnd(i + 4000) * 0.3, rnd);
  }
  // Palmen und Dünen in der Ferne
  const far = new Batch();
  for (let i = 0; i < 26; i++) {
    const a = rnd(i + 9000) * Math.PI * 2, d = 70 + rnd(i + 9100) * 60;
    const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
    if (x > -4 && x < W * CELL + 4 && z > -4 && z < H * CELL + 4) continue;
    if (TH.containers || TH.brick) continue;
    if (TH.firs) { for (let k = 0; k < 4; k++) makeFir(far, x + (rnd(i * 4 + k + 9300) - 0.5) * 10, z + (rnd(i * 4 + k + 9400) - 0.5) * 10, 8 + rnd(i * 4 + k) * 8); continue; }
    if (MAP.theme === 'toskana') makeCypress(far, x, z, 8 + rnd(i) * 5);
    else makePalm(far, x, z, 9 + rnd(i) * 5, 500 + i);
  }
  if (TH.ruins) {
    // Dschungel: dichtes Blätterdach rund um die Karte
    for (let i = 0; i < 140; i++) {
      const a = rnd(i + 3000) * Math.PI * 2, d = 70 + rnd(i + 3100) * 90;
      const x = cx + Math.cos(a) * d * 1.05, z = cz + Math.sin(a) * d;
      if (x > -6 && x < W * CELL + 6 && z > -6 && z < H * CELL + 6) continue;
      const hgt = 10 + rnd(i + 3200) * 14;
      far.add('bark', new THREE.CylinderGeometry(0.4, 0.7, hgt, 7), mtx(x, hgt / 2, z));
      for (let k = 0; k < 3; k++) far.add('bush', new THREE.IcosahedronGeometry(4 + rnd(i * 3 + k + 3300) * 3, 1), mtx(x + (rnd(i * 3 + k + 3400) - 0.5) * 5, hgt + (rnd(i * 3 + k + 3500) - 0.3) * 3, z + (rnd(i * 3 + k + 3600) - 0.5) * 5));
    }
  }
  if (TH.containers) {
    // Hafen: Portalkräne
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3, d = 110 + rnd(i + 8000) * 40;
      const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d, ry = a;
      for (const sx of [-5, 5]) for (const sz of [-4, 4]) { const p = new THREE.Vector3(sx, 0, sz).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry); batch.add('craneP', new THREE.BoxGeometry(1, 34, 1), mtx(x + p.x, 17, z + p.z, ry)); }
      batch.add('craneP', new THREE.BoxGeometry(1.4, 2, 46), mtx(x, 34, z, ry));
      batch.add('metalLight', new THREE.BoxGeometry(4, 3, 4), mtx(x, 31, z, ry));
    }
  }
  // Toskana: sanfte olivgrüne Hügel statt Dünen
  const duneMat = new THREE.MeshStandardMaterial({ color: TH.hills || { toskana: 0x7d8048, dschungel: 0x3e5a2c, werft: 0x7a7c7a }[MAP.theme] || 0xd2b07c, roughness: 1 });
  if (TH.firs) {
    // Berge mit Schneegipfeln und dunklen Felsflanken
    const rock = new THREE.MeshStandardMaterial({ color: 0x6a6e74, roughness: 1, flatShading: true });
    const snowM = new THREE.MeshStandardMaterial({ color: 0xf2f5f8, roughness: 0.95, flatShading: true });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + rnd(i + 7600) * 0.3, d = 330 + rnd(i + 7700) * 160;
      const h = 90 + rnd(i + 7800) * 110, r = 110 + rnd(i + 7900) * 80;
      const g = new THREE.ConeGeometry(r, h, 7, 3);
      const p = g.attributes.position;
      for (let k = 0; k < p.count; k++) { const y = p.getY(k); if (y < h / 2 - 1) { p.setX(k, p.getX(k) * (0.85 + rnd(k + i * 50) * 0.3)); p.setZ(k, p.getZ(k) * (0.85 + rnd(k + i * 50 + 25) * 0.3)); } }
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, rock); m.position.set(cx + Math.cos(a) * d, h / 2 - 8, cz + Math.sin(a) * d); m.rotation.y = rnd(i) * 3;
      scene.add(m);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.42, h * 0.42, 7, 1), snowM);
      cap.position.set(m.position.x, h - 8 - h * 0.21 + 0.5, m.position.z); cap.rotation.y = m.rotation.y; cap.scale.setScalar(1.02);
      scene.add(cap);
    }
  }
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * Math.PI * 2, d = 260 + rnd(i + 7000) * 120;
    const g = new THREE.SphereGeometry(60 + rnd(i + 7100) * 50, 16, 8);
    const m = new THREE.Mesh(g, duneMat);
    m.scale.y = 0.18 + rnd(i + 7200) * 0.12;
    m.position.set(cx + Math.cos(a) * d, -4, cz + Math.sin(a) * d);
    scene.add(m);
  }
  batch.build(scene, mats, false);
  far.build(scene, mats, false);
}
