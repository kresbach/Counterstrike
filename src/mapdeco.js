// Eigener Charakter je Karte: Fassadenteile, Wahrzeichen, begehbare Häuser, Plakate, Pfützen,
// Umgebung und bewegte Dinge (Fahnen, Vögel, Zug, Kran, Glocke). Alles nur Optik, keine Kollision.
import { reflective } from './ssr.js';
import * as THREE from 'three';
import { CELL } from './config.js';
import { W, H, cellAt, cellH, roofAt, atticAt, MAP, HOUSES, PLATFORM, ATTIC_H, HOUSE_H, DECK, ROOF_H } from './map.js';

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (a, b, h, n = 10) => new THREE.CylinderGeometry(a, b, h, n);
const cone = (r, h, n = 8) => new THREE.ConeGeometry(r, h, n);
const PI = Math.PI;

// Farben und Bauweise je Karte
const STYLES = {
  oase: { shutter: 0x7a5230, trim: 0xa8402c, roof: 'flat', far: 'flat', lamp: 'lantern', floor: 'awnR' },
  altstadt: { shutter: 0x2f7f86, trim: 0x2c5e8a, roof: 'gable', roofKey: 'tile', far: 'gable', lamp: 'lantern', floor: 'awnB' },
  borgo: { door: 0x6a4a30, shutter: 0x56683c, trim: 0x7a2f3c, roof: 'gable', roofKey: 'tile', far: 'gable', farN: 90, lamp: 'lantern', floor: 'awnG' },
  tempel: { door: 0x5a4a34, shutter: 0x4a3a28, trim: 0xb08a38, roof: 'stone', far: 'none', lamp: 'torch', floor: null },
  werft: { door: 0x6c747a, shutter: 0x55606a, trim: 0xc4412c, roof: 'shed', roofKey: 'metalLight', far: 'hall', lamp: 'work', floor: null },
  zitadelle: { door: 0x6e4a2c, shutter: 0x5a3a22, trim: 0x8c2f24, roof: 'merlon', far: 'flat', farN: 60, lamp: 'torch', floor: 'awnR', tint: 0xe9c9a2 },
  bergdorf: { door: 0x6a3a26, shutter: 0x7c2c24, trim: 0x2f5a3c, roof: 'gable', roofKey: 'firSnow', far: 'gable', farN: 70, lamp: 'lantern', floor: 'awnG' },
  bahnhof: { door: 0x4a5a52, shutter: 0x3f5a4c, trim: 0x1d4f91, roof: 'gable', roofKey: 'slate', far: 'gable', lamp: 'work', floor: null },
};
export const style = () => STYLES[MAP.id] || STYLES.oase;

export function decoMats(woodTex) {
  const S = style();
  const std = (color, roughness = 0.8, o = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...o });
  return {
    shutter: std(S.shutter, 0.75, { map: woodTex.map, normalMap: woodTex.normalMap }),
    timber: std(0x6a4a34, 0.85, { map: woodTex.map, normalMap: woodTex.normalMap }),
    trim: std(S.trim, 0.7, { side: THREE.DoubleSide }),
    white: std(0xe6e2d8, 0.7),
    plank: std(0x8a6a48, 0.7),
    slate: std(0x4c5058, 0.7),
    ice: std(0xcfe4f2, 0.12, { metalness: 0.1 }),
    brass: std(0xc09a48, 0.35, { metalness: 0.75 }),
  };
}

// Satteldach: First entlang x, Unterkante bei y = 0
function gable(w, d, h, o = 0.35) {
  const x = w / 2 + o, z = d / 2 + o, y0 = -o * h / (d / 2), t = 0.14;
  const p = [], uv = [];
  const quad = (a, b, c, e, su, sv) => { p.push(...a, ...b, ...c, ...a, ...c, ...e); uv.push(0, 0, su, 0, su, sv, 0, 0, su, sv, 0, sv); };
  const L = Math.hypot(z, h - y0);
  for (const s of [1, -1]) {
    quad([-x * s, y0, z * s], [x * s, y0, z * s], [x * s, h, 0], [-x * s, h, 0], w / 2, L / 2);
    quad([-x * s, y0 - t, z * s], [x * s, y0 - t, z * s], [x * s, y0, z * s], [-x * s, y0, z * s], w / 2, 0.1); // Traufe
    quad([x * s, y0 - t, z * s], [-x * s, y0 - t, z * s], [-x * s, h - t, 0], [x * s, h - t, 0], w / 2, L / 2); // Untersicht
    p.push(x * s, y0, z * s, x * s, y0, -z * s, x * s, h, 0); uv.push(0, 0, d / 2, 0, d / 4, h / 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}

export class MapDeco {
  constructor(o) { Object.assign(this, o); this.S = style(); this.updates = []; this.decalQuads = []; this.puddles = []; }

  add(key, geo, x, y, z, ry = 0, rx = 0, rz = 0) { this.deco.add(key, geo, this.mtx(x, y, z, ry, rx, rz)); }
  // Bauteil an einer Wandfläche: s = Meter entlang der Zellseite, y = Höhe, off = Abstand der Mitte von der Wand
  face(f, key, geo, s, y, off, rx = 0, rz = 0) { const p = this.faceAt(f, s, y, off); this.add(key, geo, p.x, y, p.z, p.ry, rx, rz); }

  lamp(f, roofed) {
    const k = this.S.lamp;
    if (k === 'torch') {
      this.face(f, 'iron', box(0.1, 0.22, 0.1), 1, 2.35, 0.08);
      this.face(f, 'timber', cyl(0.035, 0.028, 0.5, 6), 1, 2.5, 0.17, 0.3);
      this.face(f, 'lamp', cone(0.07, 0.2, 7), 1, 2.84, 0.25);
    } else if (k === 'work') {
      this.face(f, 'iron', box(0.06, 0.06, 0.55), 1, 3.3, 0.27);
      this.face(f, 'iron', cone(0.24, 0.16, 12), 1, 3.24, 0.5);
      this.face(f, 'lamp', cyl(0.12, 0.12, 0.03, 10), 1, 3.15, 0.5);
    } else {
      this.face(f, 'iron', box(0.04, 0.04, 0.42), 1, 3.05, 0.21);
      this.face(f, 'iron', cone(0.15, 0.12, 6), 1, 2.98, 0.36);
      this.face(f, 'lamp', cyl(0.09, 0.06, 0.22, 6), 1, 2.8, 0.36);
      this.face(f, 'iron', cyl(0.07, 0.07, 0.03, 6), 1, 2.67, 0.36);
    }
    if (roofed) { const p = this.faceAt(f, 1, 2.7, 0.4); this.lights.push({ pos: new THREE.Vector3(p.x, 2.7, p.z), color: 0xffb060, intensity: 5, dist: 8 }); }
  }
  // Balkon mit Geländer, optional Blumen
  balcony(f, y, key, flowers) {
    this.face(f, key === 'iron' ? 'stone' : key, box(1.8, 0.1, 0.75), 1, y, 0.37);
    for (const s of [0.3, 1.7]) this.face(f, key, box(0.08, 0.35, 0.5), s, y - 0.2, 0.22, 0.5);
    this.face(f, key, box(1.8, 0.05, 0.05), 1, y + 0.95, 0.72);
    for (const s of [0.1, 1.9]) this.face(f, key, box(0.05, 0.05, 0.7), s, y + 0.95, 0.37);
    if (key === 'iron') for (let i = 0; i < 9; i++) this.face(f, key, box(0.022, 0.9, 0.022), 0.12 + i * 0.22, y + 0.48, 0.72);
    else { this.face(f, key, box(1.8, 0.62, 0.04), 1, y + 0.52, 0.72); this.face(f, key, box(0.04, 0.62, 0.7), 0.1, y + 0.52, 0.37); this.face(f, key, box(0.04, 0.62, 0.7), 1.9, y + 0.52, 0.37); }
    // Balkontür
    this.face(f, 'glassDark', box(0.9, 1.9, 0.03), 1, y + 1.0, 0.02);
    for (const s of [0.42, 1.58]) this.face(f, 'shutter', box(0.42, 1.9, 0.04), s - (s < 1 ? 0.12 : -0.12), y + 1.0, 0.06);
    if (flowers) for (let i = 0; i < 5; i++) {
      const s = 0.25 + i * 0.37;
      this.face(f, 'bush', new THREE.IcosahedronGeometry(0.15, 0), s, y + 0.92, 0.82);
      this.face(f, i % 2 ? 'trim' : 'white', new THREE.IcosahedronGeometry(0.075, 0), s + 0.06, y + 1.02, 0.9);
    }
  }

  // Fassadenteile; k in 0..1. true = Fläche ist belegt
  wallPart(f, cx, cz, h, roofed, k) {
    const q = this.hsh(cx, cz, f.n[0] * 5 + f.n[1] * 9 + 300);
    const low = !roofed, tall = h >= 6 && !roofed;
    const F = (...a) => this.face(f, ...a);
    if (k > 0.82 && k < 0.93) { this.lamp(f, roofed); return; }
    switch (MAP.id) {
      case 'oase':
        if (k < 0.24 && tall) { // Holzerker mit Gitterwerk
          F('timber', box(1.5, 1.6, 0.55), 1, 4.2, 0.28); F('timber', box(1.7, 0.1, 0.7), 1, 5.05, 0.34); F('timber', box(1.6, 0.12, 0.62), 1, 3.38, 0.3);
          for (let i = 0; i < 6; i++) F('wood', box(0.04, 1.1, 0.04), 0.4 + i * 0.24, 4.25, 0.57);
          for (let i = 0; i < 4; i++) F('wood', box(1.3, 0.04, 0.04), 1, 3.8 + i * 0.3, 0.57);
        } else if (k < 0.46 && low) { // Teppich zum Lüften
          F(q < 0.5 ? 'awnR' : 'awnG', new THREE.PlaneGeometry(1.15, 1.9), 1, 2.95, 0.06); F('timber', cyl(0.03, 0.03, 1.4, 6), 1, 3.92, 0.08, 0, PI / 2);
        } else if (k < 0.66) { // Blendnische mit Bogen
          F('glassDark', box(0.8, 1.5, 0.02), 1, 1.75, 0.03); F('glassDark', new THREE.CircleGeometry(0.4, 14, 0, PI), 1, 2.5, 0.042);
          F('stone', new THREE.TorusGeometry(0.46, 0.08, 5, 12, PI), 1, 2.5, 0.05); for (const s of [0.54, 1.46]) F('stone', box(0.15, 1.6, 0.12), s, 1.75, 0.05); F('stone', box(1.2, 0.12, 0.2), 1, 0.96, 0.09);
        } else if (tall) for (const s of [0.4, 1, 1.6]) F('timber', cyl(0.07, 0.07, 0.6, 7), s, h - 0.7, 0.25, PI / 2);
        break;
      case 'altstadt':
        if (k < 0.34 && tall) this.balcony(f, 3.25, 'iron', true);
        else if (k < 0.5) this.downpipe(f, h);
        else if (k < 0.68 && low) { // Ladenschild am Eisenarm
          F('iron', box(0.03, 0.03, 0.8), 1, 3.2, 0.4); F('iron', new THREE.TorusGeometry(0.12, 0.015, 5, 10), 1, 3.05, 0.2, 0, 0); F('trim', box(0.05, 0.5, 0.6), 1, 2.85, 0.48); F('white', box(0.055, 0.3, 0.42), 1, 2.85, 0.48);
        } else if (low) { // Wäscheleine an der Wand
          F('cable', cyl(0.008, 0.008, 1.8, 3), 1, 3.6, 0.35, 0, PI / 2); ['white', 'trim', 'white', 'awnB'].forEach((m, i) => F(m, box(0.32, 0.5 + 0.12 * (i % 2), 0.012), 0.35 + i * 0.44, 3.32, 0.35));
        }
        break;
      case 'borgo':
        if (k < 0.3) { // Efeu
          for (let i = 0; i < 14; i++) { const s = 0.2 + this.hsh(cx, i, 41) * 1.6, y = 0.3 + this.hsh(cz, i, 42) * Math.min(h - 1, 5) * (1 - Math.abs(s - 1) * 0.5); F('vine', new THREE.IcosahedronGeometry(0.2 + this.hsh(i, cx, 43) * 0.16, 0), s, y, 0.05); }
        } else if (k < 0.52 && low) { // Bruchsteinpfeiler
          F('stone', box(0.7, Math.min(h - 1, 4.2), 0.26), 1, Math.min(h - 1, 4.2) / 2, 0.13); F('tile', box(0.85, 0.08, 0.4), 1, Math.min(h - 1, 4.2) + 0.05, 0.18, 0.35);
        } else if (k < 0.7 && low) { // Terrakottatöpfe auf Wandkonsolen
          for (const s of [0.45, 1, 1.55]) { F('iron', box(0.2, 0.03, 0.24), s, 1.9, 0.14); F('pot', cyl(0.12, 0.08, 0.2, 10), s, 2.02, 0.15); F('bush', new THREE.IcosahedronGeometry(0.15, 0), s, 2.2, 0.15); F('trim', new THREE.IcosahedronGeometry(0.06, 0), s + 0.08, 2.28, 0.2); }
        } else if (tall) for (const s of [0.4, 1, 1.6]) F('timber', box(0.14, 0.16, 0.5), s, h - 0.55, 0.22);
        break;
      case 'werft':
        if (k < 0.3) { // Rohrbündel
          for (const [y, r] of [[3.9, 0.11], [4.2, 0.07], [4.42, 0.05]]) if (h > y + 0.6 && !(roofed && y < 4)) F(y < 4 ? 'craneP' : 'pipe', cyl(r, r, 2.02, 10), 1, y, 0.22, 0, PI / 2);
          F('iron', box(0.08, 0.8, 0.34), 1, 4.15, 0.17);
        } else if (k < 0.48 && tall) { // Lüfter
          F('metalLight', box(1.1, 0.9, 0.3), 1, 3.6, 0.15); F('glassDark', new THREE.CircleGeometry(0.36, 18), 1, 3.6, 0.305); F('iron', new THREE.TorusGeometry(0.37, 0.03, 5, 18), 1, 3.6, 0.31); for (let i = 0; i < 3; i++) F('iron', box(0.7, 0.05, 0.02), 1, 3.6, 0.315, 0, i * PI / 3);
        } else if (k < 0.66 && low) { // Rammschutz
          for (const s of [0.35, 1.65]) { F('craneP', cyl(0.09, 0.09, 1.1, 10), s, 0.55, 0.2); for (const y of [0.35, 0.75]) F('glassDark', cyl(0.093, 0.093, 0.14, 10), s, y, 0.2); }
        } else if (low && (cx + cz) % 2) { // Rettungsring
          F('white', box(0.8, 0.8, 0.04), 1, 1.7, 0.03); F('trim', new THREE.TorusGeometry(0.27, 0.075, 7, 18), 1, 1.7, 0.1);
        }
        break;
      case 'zitadelle':
        if (k < 0.34 && low) { // Strebepfeiler
          F('stone', box(0.9, h * 0.62, 0.3), 1, h * 0.31, 0.14); F('stone', box(1.0, 0.14, 0.42), 1, h * 0.62, 0.15, 0.4);
        } else if (k < 0.58) { // Schießscharte
          const y = roofed ? 4.6 : 3.7; if (h > y + 1) { F('stone', box(0.75, 1.6, 0.1), 1, y, 0.04); F('glassDark', box(0.12, 1.2, 0.03), 1, y, 0.09); F('glassDark', new THREE.CircleGeometry(0.13, 10), 1, y - 0.55, 0.106); }
        } else if (tall) { // Banner
          F('timber', cyl(0.03, 0.03, 1.2, 6), 1, 4.9, 0.12, 0, PI / 2); F('trim', box(0.95, 2.3, 0.015), 1, 3.72, 0.12); F('brass', new THREE.RingGeometry(0.18, 0.28, 6), 1, 4.0, 0.135); F('brass', box(0.95, 0.06, 0.02), 1, 2.66, 0.12);
        }
        break;
      case 'bergdorf':
        if (k < 0.36 && low) { // Fachwerk
          const y1 = Math.min(h - 0.45, 5.6); for (const s of [0.08, 1, 1.92]) F('timber', box(0.16, y1 - 1.9, 0.07), s, (y1 + 1.9) / 2, 0.03); for (const y of [1.95, y1]) F('timber', box(2.0, 0.17, 0.08), 1, y, 0.035);
          for (const d of [-1, 1]) F('timber', box(0.13, (y1 - 1.9) * 1.02, 0.06), 1 + d * 0.48, (y1 + 1.9) / 2, 0.028, 0, d * 0.24);
        } else if (k < 0.52 && tall) { this.balcony(f, 3.2, 'timber', false); F('firSnow', box(1.8, 0.08, 0.12), 1, 4.22, 0.72); }
        else if (k < 0.72 && low) { // Brennholzstapel
          for (let r = 0; r < 5; r++) for (let i = 0; i < 9 - r % 2; i++) F('bark', cyl(0.095, 0.095, 0.3, 6), 0.2 + i * 0.2 + (r % 2) * 0.1, 0.1 + r * 0.175, 0.16, PI / 2); F('firSnow', box(1.9, 0.09, 0.4), 1, 1.02, 0.18);
        } else if (low) { F('timber', box(0.7, 0.5, 0.05), 1, 2.6, 0.05); F('white', new THREE.SphereGeometry(0.1, 8, 6), 1, 2.62, 0.12); for (const d of [-1, 1]) { F('bark', cyl(0.018, 0.03, 0.5, 5), 1 + d * 0.2, 2.9, 0.16, 0.2, -d * 0.7); F('bark', cyl(0.012, 0.02, 0.28, 5), 1 + d * 0.34, 3.04, 0.2, 0.2, d * 0.2); } }
        break;
      case 'bahnhof':
        if (k < 0.32 && low) { // Klinkerpfeiler mit hellem Kapitell
          F('plasterS1', box(0.5, h - 1.2, 0.16), 1, (h - 1.2) / 2 + 0.2, 0.07); F('white', box(0.66, 0.2, 0.24), 1, h - 0.9, 0.1); F('stone', box(0.62, 0.7, 0.24), 1, 0.35, 0.1);
        } else if (k < 0.45 && low) this.clock(f, 1, 3.5, 0.42);
        else if (k < 0.6) this.downpipe(f, h);
        else if (low) { // Hinweistafel mit Dach
          F('trim', box(1.4, 0.95, 0.06), 1, 1.8, 0.05); F('white', box(1.2, 0.75, 0.02), 1, 1.8, 0.085); for (let i = 0; i < 6; i++) F(i % 3 ? 'glassDark' : 'trim', box(0.9 - (i % 3) * 0.2, 0.035, 0.01), 0.9, 2.08 - i * 0.1, 0.098);
        }
        break;
      default:
    }
  }
  downpipe(f, h) {
    this.face(f, 'pipe', cyl(0.05, 0.05, h - 0.3, 8), 0.3, h / 2, 0.09);
    this.face(f, 'pipe', box(0.3, 0.22, 0.2), 0.3, h - 0.35, 0.12);
    for (let y = 1; y < h - 1; y += 2) this.face(f, 'pipe', box(0.15, 0.04, 0.1), 0.3, y, 0.05);
  }
  clock(f, s, y, r) {
    this.face(f, 'iron', cyl(r + 0.05, r + 0.05, 0.12, 24), s, y, 0.07, PI / 2);
    this.face(f, 'white', new THREE.CircleGeometry(r, 24), s, y, 0.135);
    for (let i = 0; i < 12; i++) { const a = i * PI / 6; this.face(f, 'glassDark', box(0.025, r * 0.16, 0.01), s + Math.sin(a) * r * 0.84, y + Math.cos(a) * r * 0.84, 0.14, 0, -a); }
    this.face(f, 'glassDark', box(0.04, r * 0.55, 0.01), s + r * 0.16, y + r * 0.14, 0.145, 0, -0.85); this.face(f, 'glassDark', box(0.03, r * 0.75, 0.01), s - r * 0.2, y + r * 0.26, 0.145, 0, 0.6);
  }
  // Tempel: Reliefs, Halbsäulen, Wurzeln
  ruinPart(f, cx, cz, h, roofed, k) {
    const F = (...a) => this.face(f, ...a);
    if (k < 0.2 && !roofed && (cx + cz) % 3 === 0) { // Steingesicht
      const y = 2.6; F('stone', box(1.3, 1.6, 0.2), 1, y, 0.08); F('stone', box(1.45, 0.25, 0.28), 1, y + 0.75, 0.12);
      for (const d of [-1, 1]) { F('glassDark', box(0.26, 0.12, 0.03), 1 + d * 0.28, y + 0.2, 0.185); F('stone', box(0.36, 0.09, 0.12), 1 + d * 0.28, y + 0.35, 0.2); F('stone', box(0.16, 0.6, 0.24), 1 + d * 0.74, y, 0.1); }
      F('stone', box(0.2, 0.5, 0.2), 1, y - 0.02, 0.22); F('glassDark', box(0.6, 0.1, 0.03), 1, y - 0.45, 0.185); F('stone', box(0.7, 0.1, 0.12), 1, y - 0.58, 0.2);
    } else if (k < 0.45) { // Halbsäule
      const t = roofed ? ROOF_H - 0.1 : Math.min(h - 0.5, 4.6); F('stone', cyl(0.26, 0.3, t, 10), 1, t / 2, 0); for (const y of [0.25, t - 0.15]) F('stone', box(0.75, 0.3, 0.32), 1, y, 0.12);
    } else if (k < 0.62 && !roofed) { // Mäanderfries
      for (let i = 0; i < 4; i++) { F('stone', box(0.34, 0.09, 0.09), 0.25 + i * 0.5, 3.4 + (i % 2) * 0.3, 0.04); F('stone', box(0.09, 0.39, 0.09), 0.46 + i * 0.5, 3.55, 0.04); }
    } else if (k < 0.8) for (let i = 0; i < 4; i++) { const s = 0.3 + i * 0.42, l = 1.4 + this.hsh(cx, cz, i + 210) * 2.4; F('bark', cyl(0.03, 0.075, l, 5), s, l / 2, 0.05, 0, (this.hsh(cz, cx, i + 215) - 0.5) * 0.5); }
    else this.lamp(f, roofed);
  }
  // Eiszapfen unter dem Gesims
  icicles(f, cx, cz, h) {
    for (let i = 0; i < 7; i++) { const l = 0.18 + this.hsh(cx, cz, i + 220) * 0.5; this.face(f, 'ice', cone(0.035, l, 5), 0.15 + i * 0.28, h - 0.36 - l / 2, 0.1, PI); }
  }

  // hohe Deckung: Baumstammstapel (Bergdorf) bzw. liegendes Weinfass (Borgo)
  tallProp(x, z, cx, cz) {
    if (MAP.id === 'bergdorf') {
      const rows = [[5, 0.2], [5, 0.58], [5, 0.96], [5, 1.34], [5, 1.72], [4, 2.06]];
      for (const [n, y] of rows) for (let i = 0; i < n; i++) { const r = 0.185 + this.hsh(cx + i, cz, Math.round(y * 9)) * 0.02, o = (i - (n - 1) / 2) * 0.395; this.add('bark', cyl(r, r, 1.92, 8), x + o, y, z, 0, PI / 2); for (const s of [-1, 1]) this.add('wood', new THREE.CircleGeometry(r * 0.86, 8), x + o, y, z + s * 0.98, s > 0 ? 0 : PI); }
      for (const a of [-1, 1]) for (const b of [-1, 1]) this.add('timber', box(0.09, 2.2, 0.09), x + a * 0.95, 1.1, z + b * 0.6);
      this.add('firSnow', box(1.7, 0.08, 1.8), x, 2.28, z);
    } else {
      const g = new THREE.LatheGeometry([[0, -0.95], [0.82, -0.95], [0.95, -0.5], [1.0, 0], [0.95, 0.5], [0.82, 0.95], [0, 0.95]].map(([a, b]) => new THREE.Vector2(a, b)), 20);
      this.add('timber', g, x, 1.24, z, 0, PI / 2); for (const o of [-0.78, -0.4, 0.4, 0.78]) this.add('iron', new THREE.TorusGeometry(1.005 - Math.abs(o) * 0.14, 0.025, 4, 20), x, 1.24, z + o);
      for (const o of [-0.6, 0.6]) this.add('wood', box(1.7, 0.42, 0.2), x, 0.21, z + o); for (const s of [-1, 1]) this.add('brass', cyl(0.05, 0.05, 0.16, 8), x, 0.72, z + s * 1.0, 0, PI / 2);
    }
  }

  // Dachaufbauten passend zur Karte
  roofProp(x, h, z, r) {
    const A = (...a) => this.add(...a);
    switch (MAP.id) {
      case 'bergdorf': case 'altstadt': case 'borgo': { // Schornstein
        A('stone', box(0.7, 1.5, 0.7), x, h + 0.75, z); A(MAP.id === 'bergdorf' ? 'firSnow' : 'tile', box(0.85, 0.12, 0.85), x, h + 1.56, z);
        if (r > 0.5) A('stone', box(0.45, 0.9, 0.45), x + 0.8, h + 0.45, z); break;
      }
      case 'werft': case 'bahnhof': // Lüfterhaube oder Oberlicht
        if (r < 0.5) { A('metalLight', cyl(0.35, 0.35, 0.9, 12), x, h + 0.45, z); A('metalLight', cone(0.6, 0.35, 12), x, h + 1.1, z); }
        else { A('iron', box(1.6, 0.5, 1.6), x, h + 0.25, z); A('glass', gable(1.6, 1.6, 0.6, 0), x, h + 0.5, z); } break;
      case 'zitadelle': for (const d of [-0.65, 0.65]) A('stone', box(0.6, 0.9, 1.6), x + d, h + 0.45, z); break;
      default: // Kuppelchen oder Wassertank
        if (r < 0.5) { A('white', new THREE.SphereGeometry(0.9, 14, 7, 0, PI * 2, 0, PI / 2), x, h, z); A('brass', cone(0.06, 0.5, 6), x, h + 1.1, z); }
        else { A('pot', cyl(0.5, 0.38, 1.0, 12), x, h + 0.6, z); A('timber', box(1.1, 0.12, 1.1), x, h + 0.06, z); }
    }
  }

  // ---------- begehbare Häuser: Decke, Dach, Lampen, Teppich ----------
  houses() {
    HOUSES.forEach(([hx, hz, hw, hh], i) => {
      const w = hw * CELL, d = hh * CELL, x = hx * CELL + w / 2, z = hz * CELL + d / 2;
      const iw = w - 4, id = d - 4;
      this.add('white', box(iw, 0.08, id), x, ATTIC_H + 0.05, z);
      for (let o = -iw / 2 + 0.6; o < iw / 2; o += 1.6) this.add('timber', box(0.18, 0.18, id), x + o, ATTIC_H - 0.06, z);
      this.add('concrete', box(iw + 0.2, 0.2, id + 0.2), x, HOUSE_H - 0.12, z);
      for (let cz = hz; cz < hz + hh; cz++) for (let cx = hx; cx < hx + hw; cx++) if (roofAt(cx, cz) && atticAt(cx, cz)) for (let i = 0; i < 5; i++) this.add('plank', box(2, 0.02 + this.hsh(cz, i, 88) * 0.008, 0.385), cx * CELL + 1, DECK + 0.01, cz * CELL + 0.2 + i * 0.4); // Dielen
      // Lampen unten und oben (mittlere Zelle ohne Treppe suchen)
      let lx = x, lz = z;
      for (let cz = hz + 1; cz < hz + hh - 1; cz++) for (let cx = hx + 1; cx < hx + hw - 1; cx++) if (roofAt(cx, cz) && roofAt(cx - 1, cz) && roofAt(cx, cz + 1)) { lx = cx * CELL; lz = (cz + 1) * CELL; }
      for (const y of [ROOF_H, ATTIC_H]) {
        this.add('cable', cyl(0.01, 0.01, 0.45, 4), lx, y - 0.22, lz); this.add('iron', cone(0.24, 0.16, 12), lx, y - 0.45, lz); this.add('lamp', new THREE.SphereGeometry(0.07, 8, 6), lx, y - 0.54, lz);
      }
      this.lights.unshift({ pos: new THREE.Vector3(lx, ATTIC_H - 0.8, lz), color: 0xffc080, intensity: 10, dist: 12 });
      if (this.S.floor) for (const y of [0.012, DECK + 0.032]) this.add(this.S.floor, new THREE.PlaneGeometry(2.6, 1.7), lx, y, lz, 0, -PI / 2);
      const rk = this.S.roofKey, alongX = w >= d;
      if (this.S.roof === 'gable') {
        this.add(rk, gable(alongX ? w : d, alongX ? d : w, 2.4), x, HOUSE_H + 0.06, z, alongX ? 0 : PI / 2);
        this.add('stone', box(0.8, 2.6, 0.8), x + w * 0.28, HOUSE_H + 1.6, z + d * 0.18);
        if (MAP.id === 'bergdorf') this.add('firSnow', box(0.95, 0.14, 0.95), x + w * 0.28, HOUSE_H + 2.95, z + d * 0.18);
      } else if (this.S.roof === 'shed') {
        this.add(rk, gable(w, d, 1.1), x, HOUSE_H + 0.06, z);
      } else {
        // Zinnen oder Brüstung
        const step = this.S.roof === 'merlon' ? 1.4 : 99;
        if (step > 9) for (const s of [-1, 1]) { this.add('stone', box(w, 0.5, 0.3), x, HOUSE_H + 0.25, z + s * (d / 2 - 0.15)); this.add('stone', box(0.3, 0.5, d), x + s * (w / 2 - 0.15), HOUSE_H + 0.25, z); }
        else for (const s of [-1, 1]) { for (let o = -w / 2 + 0.4; o < w / 2; o += step) this.add('stone', box(0.8, 0.8, 0.5), x + o, HOUSE_H + 0.4, z + s * (d / 2 - 0.25)); for (let o = -d / 2 + 0.4; o < d / 2; o += step) this.add('stone', box(0.5, 0.8, 0.8), x + s * (w / 2 - 0.25), HOUSE_H + 0.4, z + o); }
        if (MAP.id === 'oase') { this.add('white', new THREE.SphereGeometry(2.6, 20, 9, 0, PI * 2, 0, PI / 2), x, HOUSE_H - 0.1, z); this.add('brass', cone(0.1, 0.9, 6), x, HOUSE_H + 2.9, z); }
      }
    });
  }
  // Kanten und Stützen frei stehender Dachplatten (Brücken, Balkone, Galerien)
  decks() {
    const railKey = MAP.id === 'tempel' || MAP.id === 'bergdorf' ? 'timber' : MAP.theme === 'werft' || MAP.theme === 'bahnhof' ? 'iron' : 'stone';
    for (let cz = 1; cz < H - 1; cz++) for (let cx = 1; cx < W - 1; cx++) {
      if (!roofAt(cx, cz) || atticAt(cx, cz)) continue;
      for (let d = 0; d < 4; d++) {
        const f = this.faceFrame(cx, cz, d), [nx, nz] = f.nb, ch = cellAt(nx, nz);
        if (roofAt(nx, nz) || ch === '#' || ch === 'D' || (PLATFORM.has(ch) && cellH(nx, nz) > 2.9)) continue;
        this.face(f, railKey, box(2.0, 0.14, 0.12), 1, DECK + 0.07, -0.06);
        this.face(f, railKey, box(2.0, 0.16, 0.06), 1, ROOF_H + 0.12, 0.03);
      }
      // Stütze an jeder zweiten Zelle
      if ((cx + cz) % 3 === 0 && !['r', 'a'].includes(cellAt(cx, cz))) for (const s of [-1, 1]) {
        const sx = cellAt(cx + 1, cz) !== '#' && !roofAt(cx + 1, cz) ? 1 : cellAt(cx - 1, cz) !== '#' && !roofAt(cx - 1, cz) ? -1 : 0;
        const sz = cellAt(cx, cz + 1) !== '#' && !roofAt(cx, cz + 1) ? 1 : cellAt(cx, cz - 1) !== '#' && !roofAt(cx, cz - 1) ? -1 : 0;
        if ((!sx && !sz) || s < 0) continue;
        this.add(railKey, box(0.22, ROOF_H, 0.22), cx * CELL + 1 + sx * 0.86, ROOF_H / 2, cz * CELL + 1 + sz * 0.86);
        this.add(railKey, box(0.4, 0.14, 0.4), cx * CELL + 1 + sx * 0.8, ROOF_H - 0.07, cz * CELL + 1 + sz * 0.8);
      }
    }
  }

  // ---------- Plakate, Pfützen, Schutt ----------
  poster(f, cx, cz, i) {
    const s = 0.55 + this.hsh(cx, cz, 401) * 0.9, y = 1.65 + this.hsh(cx, cz, 402) * 0.35;
    const n = Math.floor(this.hsh(cz, cx, 403) * 8), tilt = (this.hsh(cx, i, 404) - 0.5) * 0.08;
    const g = new THREE.PlaneGeometry(0.9, 1.3), uv = g.attributes.uv;
    for (let k = 0; k < 4; k++) uv.setXY(k, (n % 4 + uv.getX(k)) / 4, 1 - (Math.floor(n / 4) + 1 - uv.getY(k)) / 2);
    const p = this.faceAt(f, s, y, 0.012); g.applyMatrix4(this.mtx(p.x, y, p.z, p.ry, 0, tilt));
    this.decalQuads.push(g);
  }
  ground(paved) {
    const wet = { werft: 0.07, bahnhof: 0.06, altstadt: 0.035, tempel: 0.06, bergdorf: 0.05, borgo: 0.02 }[MAP.id] || 0;
    for (let cz = 2; cz < H - 2; cz++) for (let cx = 2; cx < W - 2; cx++) {
      if (cellAt(cx, cz) !== '.' || roofAt(cx, cz)) continue;
      const q = this.hsh(cx, cz, 500);
      const x = cx * CELL + 1, z = cz * CELL + 1;
      if (q < wet) {
        const r = 0.5 + this.hsh(cx, cz, 501) * 0.6, n = 16, sh = new THREE.CircleGeometry(r, n), p = sh.attributes.position;
        for (let i = 1; i <= n; i++) { const k = 0.7 + this.hsh(cx + (i % n), cz, 502) * 0.5; p.setXY(i, p.getX(i) * k * 1.25, p.getY(i) * k * 0.85); }
        p.setXY(n + 1, p.getX(1), p.getY(1));
        sh.applyMatrix4(this.mtx(x, 0.014, z, this.hsh(cx, cz, 503) * 3, -PI / 2)); this.puddles.push(sh); continue;
      }
      // Kleinkram am Wandfuß
      if (q < 0.9) continue;
      const wall = [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([a, b]) => cellAt(cx + a, cz + b) === '#');
      if (!wall) continue;
      const wx = x + wall[0] * 0.7, wz = z + wall[1] * 0.7, a = this.hsh(cx, cz, 504) * 6;
      switch (MAP.id) {
        case 'werft': if (q < 0.95) for (let i = 0; i < 5; i++) this.add('wood', box(1.1, 0.03, 0.12), wx, 0.13, wz + (i - 2) * 0.17, 0); else this.add('cable', new THREE.TorusGeometry(0.3, 0.05, 5, 18), wx, 0.05, wz, 0, PI / 2); break;
        case 'bahnhof': if (q < 0.95) { this.add('trim', box(0.4, 0.75, 0.34), wx, 0.5, wz, a > 3 ? 0 : PI / 2); this.add('iron', box(0.44, 0.07, 0.38), wx, 0.9, wz, a > 3 ? 0 : PI / 2); } else for (let i = 0; i < 3; i++) this.add('sleeper', box(1.5, 0.12, 0.2), wx, 0.07 + (i === 2 ? 0.12 : 0), wz + (i === 2 ? 0 : i * 0.26 - 0.13), wall[0] ? PI / 2 : 0); break;
        case 'bergdorf': this.add('firSnow', new THREE.SphereGeometry(0.55, 9, 5, 0, PI * 2, 0, PI / 2), wx, -0.05, wz, a); break;
        case 'altstadt': case 'borgo': { const n = q < 0.95 ? 2 : 3; for (let i = 0; i < n; i++) { const o = i * 0.42 - 0.3, px = wx + (wall[1] ? o : 0), pz = wz + (wall[0] ? o : 0); this.add('pot', cyl(0.17, 0.12, 0.3, 10), px, 0.15, pz); this.add('bush', new THREE.IcosahedronGeometry(0.2 + i * 0.03, 0), px, 0.42, pz, a + i); this.add(i % 2 ? 'white' : 'trim', new THREE.IcosahedronGeometry(0.07, 0), px + 0.1, 0.56, pz + 0.05); } break; }
        case 'oase': if (q < 0.94) { this.add('pot', new THREE.SphereGeometry(0.24, 10, 8), wx, 0.24, wz); this.add('pot', cyl(0.12, 0.09, 0.16, 10), wx, 0.5, wz); break; } // eslint-disable-line no-fallthrough
        default: for (let i = 0; i < 6; i++) { const r = 0.08 + this.hsh(cx, i, 505) * 0.16; this.add('stone', new THREE.DodecahedronGeometry(r, 0), wx + (this.hsh(i, cz, 506) - 0.5) * 0.9 * (wall[1] ? 1 : 0.4), r * 0.6, wz + (this.hsh(cz, i, 507) - 0.5) * 0.9 * (wall[0] ? 1 : 0.4), i, i); }
      }
    }
  }
  finishDecals(merge) {
    if (this.decalQuads.length) {
      const m = new THREE.Mesh(merge(this.decalQuads), new THREE.MeshStandardMaterial({ map: posterAtlas(), roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2 }));
      m.receiveShadow = true; this.scene.add(m);
    }
    if (this.puddles.length) {
      const ice = MAP.id === 'bergdorf';
      const m = new THREE.Mesh(merge(this.puddles), new THREE.MeshStandardMaterial({ color: ice ? 0xa8c4d8 : 0x20262a, roughness: 0.03, metalness: ice ? 0 : 0.35, transparent: true, opacity: ice ? 0.6 : 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, envMapIntensity: 1.4 }));
      if (this.quality === 'ultra' && !ice) { m.material.color.set(0x77828a); m.material.metalness = 0.85; m.material.opacity = 0.82; }
      reflective(m.material);
      m.receiveShadow = true; m.renderOrder = 1; this.scene.add(m);
    }
  }

  // ---------- Wahrzeichen ----------
  landmark() {
    const A = (k, g, x, y, z, ry, rx, rz) => this.add(k, g, x, y, z, ry, rx, rz);
    const merlons = (x, z, y, w, n, k = 'stone') => { for (let i = 0; i < n; i++) { const o = -w / 2 + (i + 0.5) * w / n; for (const s of [-1, 1]) { A(k, box(w / n * 0.6, 1, 0.45), x + o, y, z + s * w / 2); A(k, box(0.45, 1, w / n * 0.6), x + s * w / 2, y, z + o); } } };
    const bell = (x, y, z, r) => {
      const g = new THREE.LatheGeometry([[0, 1], [0.35, 0.95], [0.5, 0.6], [0.6, 0.25], [0.85, 0], [0.75, 0], [0, 0.15]].map(([a, b]) => new THREE.Vector2(a * r, (b - 1) * r * 1.5)), 14);
      const m = new THREE.Mesh(g, this.mats.brass); m.position.set(x, y, z); this.scene.add(m);
      this.updates.push((now) => { const t = now % 42; m.rotation.x = t < 9 ? Math.sin(t * 3.4) * 0.5 * Math.min(1, (9 - t) / 3) : 0; });
    };
    switch (MAP.id) {
      case 'oase': { // Moschee-artiger Windturm mit Kuppel, dazu ein Windrad
        const x = 40, z = 66; A('plasterS0', box(6, 17, 6), x, 8.5, z); A('stone', box(6.8, 0.5, 6.8), x, 17, z);
        for (const s of [-1, 1]) { for (const o of [-1.6, 0, 1.6]) { A('glassDark', box(0.9, 3.4, 0.05), x + o, 14, z + s * 3.02); A('glassDark', box(0.05, 3.4, 0.9), x + s * 3.02, 14, z + o); } for (const t of [-1, 1]) A('timber', cyl(0.09, 0.09, 7.4, 6), x + s * 1.2, 11.6, z + t * 0, 0, PI / 2); }
        A('white', new THREE.SphereGeometry(3, 24, 12, 0, PI * 2, 0, PI / 2), x, 17.2, z); A('brass', cone(0.16, 1.8, 8), x, 21, z); A('brass', new THREE.SphereGeometry(0.3, 10, 8), x, 20.4, z);
        const wx = 90, wz = 60; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) A('iron', cyl(0.06, 0.09, 15.2, 5), wx + a * 0.75, 7.5, wz + b * 0.75, 0, -b * 0.07, a * 0.07);
        for (let y = 2; y < 14; y += 2.4) { const k = 1.5 * (1 - y / 17) + 0.4; for (const s of [-1, 1]) { A('iron', box(k * 2, 0.06, 0.06), wx, y, wz + s * k); A('iron', box(0.06, 0.06, k * 2), wx + s * k, y, wz); } }
        this.rotor(wx, 15.4, wz + 0.8, 2.6, 12, 1.3); break;
      }
      case 'altstadt': { // Campanile
        const x = 47, z = 46; A('plasterS1', box(5.4, 20, 5.4), x, 10, z); for (const y of [7, 14, 20]) A('stone', box(6, 0.45, 6), x, y, z);
        for (const a of [-1, 1]) for (const b of [-1, 1]) A('plasterS1', box(1.1, 4.4, 1.1), x + a * 2.1, 22.2, z + b * 2.1); A('stone', box(6, 0.5, 6), x, 24.6, z);
        A('tile', cone(4.2, 5, 4), x, 27.3, z, PI / 4); A('brass', cone(0.12, 1.6, 6), x, 30.4, z); bell(x, 23.8, z, 0.95);
        for (let d = 0; d < 4; d++) this.clock(this.boxFace(x, z, 5.4, d), 2.7, 16.6, 1.3); break;
      }
      case 'borgo': { // Zinnenturm
        const x = 92, z = 66; A('stone', box(6.4, 23, 6.4), x, 11.5, z); A('stone', box(7.8, 0.6, 7.8), x, 23, z); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { A('stone', box(0.4, 1, 0.8), x - 3 + i * 1.2, 22.3, z + s * 3.5, 0, s * 0.5); A('stone', box(0.8, 1, 0.4), x + s * 3.5, 22.3, z - 3 + i * 1.2, 0, 0, -s * 0.5); }
        merlons(x, z, 23.8, 7.2, 6); A('tile', cone(3.4, 3, 4), x, 25.2, z, PI / 4); for (const y of [9, 14, 19]) for (const s of [-1, 1]) { A('glassDark', box(0.7, 1.6, 0.06), x, y, z + s * 3.22); A('glassDark', box(0.06, 1.6, 0.7), x + s * 3.22, y, z); }
        break;
      }
      case 'tempel': { // große Stufenpyramide hinter dem Tempelhof
        const x = 88, z = -20; for (let i = 0; i < 7; i++) { const w = 48 - i * 6; A('stone', box(w, 4, w), x, 2 + i * 4, z); A('stone', box(w + 0.6, 0.4, w + 0.6), x, 4 + i * 4, z); }
        A('stone', box(7, 32, 2), x, 13.5, z + 13, 0, -0.64); for (let i = 0; i < 26; i++) A('stone', box(5.4, 0.35, 0.5), x, 1.5 + i * 1.02, z + 24 - i * 0.77);
        A('stone', box(8, 5, 8), x, 30.5, z); A('glassDark', box(2, 3.2, 0.1), x, 29.8, z + 4.02); A('stone', box(9.4, 0.9, 9.4), x, 33.4, z); A('stone', box(6, 2.6, 1.2), x, 35, z); 
        for (let i = 0; i < 40; i++) { const r = this.hsh(i, 9, 60), l = 1 + Math.floor(r * 5), w = 24 - l * 3; A('bush', new THREE.IcosahedronGeometry(0.8 + r, 0), x + (this.hsh(i, 3, 61) - 0.5) * w * 2, l * 4 + 0.4, z + w - 0.8); } break;
      }
      case 'werft': { // Portalkran über dem Terminal
        const x = 116, z = 96; for (const a of [-1, 1]) for (const b of [-1, 1]) A('craneP', box(1.1, 26, 1.1), x + a * 4, 13, z + b * 6); for (const b of [-1, 1]) { A('craneP', box(9, 1.2, 1.2), x, 9, z + b * 6); A('craneP', cyl(0.3, 0.3, 19, 6), x, 17, z + b * 6, 0, 0, 0.46); } A('craneP', box(1.2, 1.2, 13), x - 4, 25, z); A('craneP', box(1.2, 1.2, 13), x + 4, 25, z);
        for (const s of [-1, 1]) { A('craneP', box(62, 1.1, 0.7), x - 14, 27, z + s * 1.9); A('craneP', box(62, 0.3, 0.3), x - 14, 29.4, z + s * 1.4); for (let i = 0; i < 16; i++) A('craneP', box(0.22, 3.1, 0.22), x - 43 + i * 3.8, 28.2, z + s * 1.6, 0, 0, i % 2 ? 0.75 : -0.75); }
        A('craneP', box(1, 12, 1), x, 33, z); for (const s of [-1, 1]) A('cable', cyl(0.07, 0.07, 42, 4), x - 20, 33.4, z + s * 1.4, 0, 0, 1.33); A('metalLight', box(5, 3, 4.6), x + 9, 29.6, z);
        const g = new THREE.Group(), M = (k, geo, px, py) => { const m = new THREE.Mesh(geo, this.mats[k]); m.position.set(px, py, 0); g.add(m); };
        M('metalLight', box(3, 0.8, 4), 0, 0); for (const s of [-1, 1]) M('cable', cyl(0.04, 0.04, 9, 4), s * 1.1, -4.8); M('craneP', box(5.6, 0.4, 2.2), 0, -9.3); M('trim', box(6, 2.5, 2.4), 0, -10.8);
        g.position.set(x - 20, 26, z); this.scene.add(g); this.updates.push((now) => { g.position.x = x - 22 + Math.sin(now * 0.09) * 16; }); break;
      }
      case 'zitadelle': { // Bergfried
        const x = 84, z = 84; A('stone', box(12, 22, 12), x, 11, z); for (const a of [-1, 1]) for (const b of [-1, 1]) { A('stone', cyl(2, 2.2, 25, 12), x + a * 5.6, 12.5, z + b * 5.6); for (let i = 0; i < 6; i++) { const t = i * PI / 3; A('stone', box(0.7, 1, 0.7), x + a * 5.6 + Math.cos(t) * 1.8, 25.5, z + b * 5.6 + Math.sin(t) * 1.8, -t); } }
        merlons(x, z, 22.5, 11.4, 6); for (const y of [11, 16.5]) for (const o of [-2.4, 2.4]) for (const s of [-1, 1]) { A('glassDark', box(0.5, 2, 0.06), x + o, y, z + s * 6.02); A('glassDark', box(0.06, 2, 0.5), x + s * 6.02, y, z + o); }
        for (const s of [-1, 1]) A('trim', box(2.4, 8, 0.06), x, 15, z + s * 6.08); break;
      }
      case 'bergdorf': { // Kapelle mit Zwiebelhaube
        const x = 46, z = 46; A('white', box(5, 17, 5), x, 8.5, z); A('timber', box(5.5, 0.4, 5.5), x, 13, z); A('timber', box(5.8, 0.5, 5.8), x, 17, z); for (const s of [-1, 1]) { A('glassDark', box(1.5, 2.4, 0.06), x, 15.1, z + s * 2.5); A('glassDark', box(0.06, 2.4, 1.5), x + s * 2.5, 15.1, z); }
        A('firSnow', new THREE.LatheGeometry([[3.3, 0], [2.9, 0.5], [2.0, 1.2], [2.5, 2.2], [2.7, 3], [2.2, 4.1], [1, 5.2], [0.35, 6.4], [0.12, 8], [0, 8.2]].map(([a, b]) => new THREE.Vector2(a, b)), 16), x, 17.2, z); A('brass', box(0.12, 1.8, 0.12), x, 26, z); A('brass', box(1, 0.12, 0.12), x, 26.2, z);
        for (let d = 0; d < 4; d++) this.clock(this.boxFace(x, z, 5, d), 2.5, 10.6, 1.1); A('white', box(6.5, 9.5, 8), x + 5.4, 4.75, z); A('firSnow', gable(8, 6.5, 4), x + 5.4, 9.5, z, PI / 2); break;
      }
      case 'bahnhof': this.station(A); break;
      default:
    }
    this.motion();
  }
  // Seitenfläche eines Turms mit Kantenlänge w (Format wie faceFrame)
  boxFace(x, z, w, d) {
    const r = w / 2;
    return [{ o: [x + r, z + r], t: [0, -1], n: [1, 0] }, { o: [x - r, z - r], t: [0, 1], n: [-1, 0] }, { o: [x - r, z + r], t: [1, 0], n: [0, 1] }, { o: [x + r, z - r], t: [-1, 0], n: [0, -1] }][d];
  }
  rotor(x, y, z, r, n, speed) {
    const parts = [];
    for (let i = 0; i < n; i++) { const g = box(r * 0.26, r * 0.62, 0.03).translate(0, r * 0.66, 0); g.applyMatrix4(new THREE.Matrix4().makeRotationZ(i / n * PI * 2)); parts.push(g); }
    parts.push(new THREE.TorusGeometry(r * 0.94, 0.03, 4, 28), new THREE.TorusGeometry(r * 0.4, 0.03, 4, 20), cyl(0.18, 0.18, 0.4, 8).rotateX(PI / 2));
    const m = new THREE.Mesh(this.merge(parts), this.mats.metalLight); m.position.set(x, y, z); this.scene.add(m);
    this.add('trim', box(0.06, 1.2, 1.8), x, y, z - 2); this.add('iron', box(0.1, 0.1, 2.6), x, y, z - 1.2);
    this.updates.push((now) => { m.rotation.z = -now * speed; });
  }

  // Bahnhof: Hallendach, Uhrturm mit echter Uhrzeit, Hochbahn mit vorbeifahrendem Zug, Signale
  station(A) {
    // Bogenträger der Halle
    const x0 = 60, x1 = 100, z0 = 10, z1 = 36, zc = 23, R = 13.6, base = 8.5;
    for (let x = x0 + 1; x <= x1; x += 6.4) {
      A('iron', new THREE.TorusGeometry(R, 0.2, 5, 20, PI).scale(1, 0.5, 1).rotateY(PI / 2), x, base, zc);
      for (const z of [z0 - 0.4, z1 + 0.4]) A('iron', box(0.3, base, 0.3), x, base / 2, z);
      A('iron', box(0.12, 0.12, R * 2), x, base + 0.1, zc);
    }
    for (let i = 1; i < 8; i++) { const a = i / 8 * PI; A('iron', box(x1 - x0, 0.12, 0.12), (x0 + x1) / 2 + 0.3, base + Math.sin(a) * R * 0.5, zc + Math.cos(a) * R); }
    const glass = new THREE.Mesh(cyl(R, R, x1 - x0, 20, 1).toNonIndexed(), new THREE.MeshStandardMaterial({ color: 0xbfd4dc, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }));
    glass.geometry.dispose(); glass.geometry = new THREE.CylinderGeometry(R, R, x1 - x0, 20, 1, true, 0.55, PI - 1.1).rotateZ(PI / 2).rotateX(0); glass.scale.y = 0.5; glass.rotation.x = 0; glass.position.set((x0 + x1) / 2, base, zc);
    glass.geometry.computeBoundingBox(); { const bb = glass.geometry.boundingBox; if (Math.abs(bb.max.y) < Math.abs(bb.min.y) || bb.max.z - bb.min.z < R) { glass.geometry.rotateX(-PI / 2); glass.geometry.computeBoundingBox(); if (glass.geometry.boundingBox.min.y < -R * 0.9) glass.geometry.rotateX(PI); } }
    this.scene.add(glass);
    // Uhrturm
    const tx = 92, tz = 41; A('plasterS0', box(6.4, 22, 6.4), tx, 11, tz); for (const y of [8, 15.2, 22]) A('white', box(7, 0.5, 7), tx, y, tz); for (const a of [-1, 1]) for (const b of [-1, 1]) A('stone', box(0.9, 22, 0.9), tx + a * 3, 11, tz + b * 3);
    A('slate', cone(5, 6, 4), tx, 25.2, tz, PI / 4); A('brass', cone(0.14, 2, 6), tx, 29, tz);
    const hands = [0, 1].map((k) => { const g = box(k ? 0.1 : 0.16, k ? 1.5 : 1.0, 0.03).translate(0, k ? 0.62 : 0.4, 0); const im = new THREE.InstancedMesh(g, this.mats.glassDark, 4); im.frustumCulled = false; this.scene.add(im); return im; });
    const fr = [0, 1, 2, 3].map((d) => this.boxFace(tx, tz, 6.4, d));
    for (const f of fr) { this.face(f, 'iron', cyl(2, 2, 0.16, 28), 3.2, 18.6, 0.08, PI / 2); this.face(f, 'white', new THREE.CircleGeometry(1.85, 28), 3.2, 18.6, 0.17); for (let i = 0; i < 12; i++) { const a = i * PI / 6; this.face(f, 'glassDark', box(0.1, 0.3, 0.02), 3.2 + Math.sin(a) * 1.55, 18.6 + Math.cos(a) * 1.55, 0.18, 0, -a); } }
    let lastMin = -1;
    this.updates.push(() => {
      const d = new Date(), mn = d.getHours() * 60 + d.getMinutes(); if (mn === lastMin) return; lastMin = mn;
      hands.forEach((im, k) => { const a = k ? (mn % 60) / 60 * PI * 2 : (mn % 720) / 720 * PI * 2; fr.forEach((f, i) => { const p = this.faceAt(f, 3.2, 18.6, 0.2 + k * 0.03); im.setMatrixAt(i, this.mtx(p.x, 18.6, p.z, p.ry, 0, -a)); }); im.instanceMatrix.needsUpdate = true; });
    });
    // Hochbahn quer über die Karte
    const vz = 47.6, vy = 11; A('concrete', box(260, 0.9, 4.6), 60, vy + 0.45, vz); for (const s of [-1, 1]) { A('iron', box(260, 0.7, 0.15), 60, vy + 1.1, vz + s * 2.25); A('rail', box(260, 0.1, 0.08), 60, vy + 1.0, vz + s * 0.72); }
    for (const x of [-30, 3, 28, 52, 66, 84, 102, 116, 150]) { A('concrete', box(1.6, vy, 2.6), x, vy / 2, vz); A('concrete', box(2.2, 0.9, 4.2), x, vy - 0.3, vz); }
    const train = new THREE.Group(); const body = [], win = [], und = [];
    for (let i = 0; i < 4; i++) { const o = i * 13; body.push(box(12.4, 2.7, 2.9).translate(o, 1.95, 0)); und.push(box(12.6, 0.25, 2.7).translate(o, 3.4, 0), box(11.4, 0.5, 2.3).translate(o, 0.4, 0)); for (let k = 0; k < 7; k++) win.push(box(1.1, 0.95, 2.95).translate(o - 5.1 + k * 1.7, 2.35, 0)); }
    for (const [l, k] of [[body, 'trim'], [win, 'glass'], [und, 'iron']]) train.add(new THREE.Mesh(this.merge(l), this.mats[k]));
    train.position.set(-400, vy + 1, vz); this.scene.add(train);
    let last = -1;
    this.updates.push((now, cam, snd) => { const T = 46, t = now % T, n = Math.floor(now / T), dir = n % 2 ? -1 : 1; const x = 60 + dir * (t - 8) * 24; train.visible = t < 17; train.position.x = x - 19; if (n !== last && t > 1) { last = n; if (snd) snd.train(new THREE.Vector3(60, vy, vz)); } });
    // Lichtsignale am Gleisfeld
    for (const [x, z] of [[35.4, 59.4], [80.6, 62.6], [35.4, 72]]) { A('iron', cyl(0.06, 0.08, 4.2, 8), x, 2.1, z); A('glassDark', box(0.4, 1.0, 0.22), x, 4.1, z); A('trim', box(0.5, 0.1, 0.3), x, 4.65, z); A('lamp', new THREE.SphereGeometry(0.09, 8, 6), x + 0.0, 4.3, z + 0.12); }
  }

  // ---------- Bewegung: Fahnen und Vögel ----------
  flag(x, y, z, w = 2.2, h = 1.3, pole = 4) {
    this.add('metalLight', cyl(0.04, 0.06, pole, 8), x, y - pole / 2 + h * 0.6, z); this.add('brass', new THREE.SphereGeometry(0.09, 8, 6), x, y + h * 0.62, z);
    const g = new THREE.PlaneGeometry(w, h, 9, 2).translate(w / 2, 0, 0), p = g.attributes.position, bx = p.array.slice();
    const m = new THREE.Mesh(g, this.mats.trim); m.position.set(x, y, z); m.rotation.y = -0.6; this.scene.add(m);

    this.updates.push((now, cam) => {
      if (cam.distanceToSquared(m.position) > 8100) return;
      for (let i = 0; i < p.count; i++) { const u = bx[i * 3] / w; p.setZ(i, Math.sin(now * 5 - u * 6 + x) * 0.22 * u); p.setY(i, bx[i * 3 + 1] - u * u * 0.18 + Math.sin(now * 3 - u * 4) * 0.05 * u); }
      p.needsUpdate = true;
    });
  }
  motion() {
    const F = { oase: [[50.2, 11.5, 33.4], [60.5, 10.6, 5.5]], altstadt: [[47, 33.6, 46], [59.8, 10.4, 5]], borgo: [[92, 30, 66], [100, 10.4, 5]], tempel: [], werft: [[98, 10, 7], [116, 41, 96]], zitadelle: [[84, 27, 84], [79, 29.6, 78.5], [97, 9, 44.6], [40.6, 9, 19.6]], bergdorf: [[60, 10.4, 5], [70, 13.5, 77]], bahnhof: [[80, 9.4, 54], [113.4, 10.4, 53]] }[MAP.id] || [];
    for (const [x, y, z] of F) this.flag(x, y, z);
    // Vogelschwarm (ein Zeichenaufruf)
    const col = { altstadt: 0xf0f0ec, werft: 0xf0f0ec, tempel: 0xc83a28, bergdorf: 0x18181a, borgo: 0x2a2624, zitadelle: 0x4a3626, oase: 0xd8d0c0, bahnhof: 0x6a6e78 }[MAP.id];
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.28, 0, 0, 0.3, 0.75, 0.3, 0.05, 0, 0, 0.3, 0, 0, -0.28, -0.75, 0.3, 0.05, -0.07, 0, 0, 0.07, 0, 0, 0, 0, 0.55], 3));
    g.computeVertexNormals();
    const n = 10, im = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: col, roughness: 0.9, side: THREE.DoubleSide }), n); im.frustumCulled = false; this.scene.add(im);
    const sc = MAP.id === 'zitadelle' ? 1.7 : 1, M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3();
    const cx = W, cz = H;
    this.updates.push((now) => {
      for (let i = 0; i < n; i++) {
        const grp = i < 6 ? 0 : 1, a = now * (0.16 + grp * 0.05) * (grp ? -1 : 1) + i * 0.17 + grp * 2, r = 26 + grp * 16 + this.hsh(i, 1, 70) * 7;
        const y = 19 + grp * 7 + this.hsh(i, 2, 71) * 3 + Math.sin(now * 0.5 + i) * 1.2;
        const flap = Math.sin(now * (9 + i % 3) + i * 2) * (Math.sin(now * 0.4 + i) > 0.2 ? 0.25 : 1.1);
        V.set(cx + Math.cos(a) * r * 1.2, y, cz + Math.sin(a) * r); E.set(0, -a + (grp ? PI : 0), 0.3 * (grp ? -1 : 1)); Q.setFromEuler(E);
        im.setMatrixAt(i, M.compose(V, Q, S.set(sc, sc * (flap + 0.15), sc)));
      }
      im.instanceMatrix.needsUpdate = true;
    });
  }

  // ---------- Umgebung hinter dem Kartenrand ----------
  farHouse(batch, i, x, z, w, d, h, ry, rnd) {
    const add = (k, g, px, py, pz, r = ry) => batch.add(k, g, this.mtx(px, py, pz, r));
    const S = this.S;
    add('plasterS' + (i % 4), box(w, h, d), x, h / 2, z);
    // Fensterreihen auf den zur Karte zeigenden Seiten
    const cx = W, cz = H, c = Math.cos(ry), s = Math.sin(ry);
    const side = (nx, nz, len, off) => {
      const wx = nx * c + nz * s, wz = -nx * s + nz * c;
      if (wx * (cx - x) + wz * (cz - z) <= 0) return;
      const g = new THREE.PlaneGeometry(len, h - 1), uv = g.attributes.uv, nu = Math.max(1, Math.round(len / 2.6)), nv = Math.max(1, Math.round((h - 1) / 3));
      for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * nu, uv.getY(k) * nv);
      batch.add('farWin', g, this.mtx(x + wx * (off + 0.05), h / 2, z + wz * (off + 0.05), Math.atan2(wx, wz)));
    };
    side(1, 0, d, w / 2); side(-1, 0, d, w / 2); side(0, 1, w, d / 2); side(0, -1, w, d / 2);
    const r = rnd(i + 5000);
    if (S.far === 'gable') {
      const ax = w >= d; batch.add(S.roofKey, gable(ax ? w : d, ax ? d : w, Math.min(w, d) * 0.38), this.mtx(x, h, z, ry + (ax ? 0 : PI / 2)));
      if (r < 0.5) add('stone', box(0.9, 2.4, 0.9), x + w * 0.2, h + Math.min(w, d) * 0.3, z);
      if (r > 0.95) { add('white', box(4, h + 9, 4), x + w / 2, (h + 9) / 2, z); batch.add(S.roofKey, cone(3.4, 7, 4), this.mtx(x + w / 2, h + 12.4, z, ry + PI / 4)); }
    } else if (S.far === 'hall') {
      batch.add('metalLight', gable(w, d, 2), this.mtx(x, h, z, ry));
      if (r < 0.14) { add('white', cyl(1.1, 1.5, 30, 12), x, 15, z); add('trim', cyl(1.16, 1.2, 3, 12), x, 27, z); } else if (r < 0.3) { add('metalLight', cyl(5, 5, 9, 18), x + w, 4.5, z); }
    } else {
      add('stone', box(w + 0.3, 0.6, d + 0.3), x, h, z);
      if (r < 0.14) add('white', new THREE.SphereGeometry(Math.min(w, d) * 0.38, 16, 8, 0, PI * 2, 0, PI / 2), x, h, z);
      else if (r < 0.2) { add('plasterS3', cyl(1.2, 1.5, h + 12, 12), x + w / 2, (h + 12) / 2, z); add('stone', cyl(1.8, 1.8, 0.5, 12), x + w / 2, h + 9, z); add('stone', cone(1.3, 2.5, 12), x + w / 2, h + 13.2, z); }
      else if (r < 0.45) add('pot', cyl(0.7, 0.6, 1.2, 10), x, h + 0.9, z);
      else if (r < 0.62) add('stone', box(w * 0.5, 2.6, d * 0.5), x - w * 0.15, h + 1.3, z);
    }
  }
}

// Fensterraster für ferne Häuser (durchsichtige Zwischenräume)
export function farWindowTex() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 96; const g = c.getContext('2d');
  g.fillStyle = '#d8d2c6'; g.fillRect(17, 22, 30, 50); g.fillStyle = '#1b242c'; g.fillRect(20, 25, 24, 42); g.fillStyle = 'rgba(150,180,200,0.45)'; g.fillRect(20, 25, 11, 18); g.fillStyle = '#d8d2c6'; g.fillRect(31, 25, 2, 42); g.fillRect(20, 44, 24, 2); g.fillRect(14, 70, 36, 5);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}

// Acht Plakate je Karte in einer Textur; alle Namen erfunden
const POSTERS = {
  oase: ['KARAWANE', 'DATTELN', 'TEEHAUS', 'SALZMARKT', 'WASSER!', 'ZONE 7', 'TEPPICHE', 'KAMELRENNEN'],
  zitadelle: ['WACHE', 'SPERRZONE', 'BASAR', 'GEWÜRZE', 'KEIN ZUTRITT', 'MUSEUM', 'FALKNEREI', 'FESTSPIELE'],
  altstadt: ['MERCATO', 'REGATTA', 'GELATO', 'PORTO', 'CONCERTO', 'PESCE', 'TEATRO', 'FESTA'],
  borgo: ['VINO', 'CANTINA', 'OLIO', 'PALIO', 'SAGRA', 'MIELE', 'TRATTORIA', 'OPERA'],
  werft: ['HELMPFLICHT', 'DOCK 4', 'KRAN!', 'FÄHRE', 'STREIK', 'ZOLL', 'NACHTSCHICHT', 'SEEMANN'],
  bergdorf: ['SKILIFT', 'HÜTTE', 'ALMKÄSE', 'LAWINE!', 'JODLER', 'RODELN', 'GASTHOF', 'BERGWACHT'],
  bahnhof: ['FAHRPLAN', 'NACHTZUG', 'KAFFEE', 'GLEIS 9', 'REISEN', 'ZIRKUS', 'KINO', 'STREIK'],
};
function posterAtlas() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 768; const g = c.getContext('2d');
  const words = POSTERS[MAP.id] || POSTERS.oase, pal = [['#e8dcc0', '#8a2c20'], ['#24506e', '#f0e4c0'], ['#c8963a', '#2a1c14'], ['#3c5a3c', '#f0ead0'], ['#e6e2d8', '#1c2a3a'], ['#8c2f2a', '#f4e6c4'], ['#d8c8a4', '#304a5a'], ['#2c2a30', '#e8b04a']];
  const rnd = (i) => { const s = Math.sin(i * 127.1) * 43758.5; return s - Math.floor(s); };
  words.forEach((w, i) => {
    const x = (i % 4) * 256, y = Math.floor(i / 4) * 384, [bg, fg] = pal[i];
    g.save(); g.beginPath(); g.rect(x, y, 256, 384); g.clip();
    g.fillStyle = bg; g.fillRect(x, y, 256, 384); g.fillStyle = fg; g.strokeStyle = fg; g.lineWidth = 6; g.strokeRect(x + 12, y + 12, 232, 360);
    // einfaches Motiv aus Formen
    const cx = x + 128, cy = y + 150;
    if (i % 4 === 0) { for (let k = 0; k < 12; k++) { g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 92, k * PI / 6, k * PI / 6 + 0.26); g.fill(); } g.beginPath(); g.arc(cx, cy, 34, 0, 7); g.fillStyle = bg; g.fill(); g.fillStyle = fg; g.beginPath(); g.arc(cx, cy, 24, 0, 7); g.fill(); }
    else if (i % 4 === 1) { g.beginPath(); g.moveTo(x + 40, cy + 70); g.lineTo(cx - 20, cy - 70); g.lineTo(cx + 24, cy + 10); g.lineTo(cx + 50, cy - 30); g.lineTo(x + 216, cy + 70); g.fill(); g.beginPath(); g.arc(x + 190, cy - 58, 22, 0, 7); g.fill(); }
    else if (i % 4 === 2) { for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(cx, cy + 20, 90 - k * 18, PI, 0); g.lineWidth = 9; g.stroke(); } g.fillRect(x + 36, cy + 30, 184, 10); }
    else { g.fillRect(cx - 60, cy - 70, 120, 140); g.fillStyle = bg; for (let k = 0; k < 3; k++) g.fillRect(cx - 44, cy - 54 + k * 44, 88, 22); g.fillStyle = fg; }
    let fs = 54; do { g.font = `bold ${fs}px Impact, "Arial Black", sans-serif`; fs -= 3; } while (g.measureText(w).width > 214);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(w, cx, y + 296); g.fillRect(x + 50, y + 330, 156, 5); g.fillRect(x + 74, y + 344, 108, 4);
    // Alterung und Risse
    for (let k = 0; k < 500; k++) { g.fillStyle = `rgba(${k % 2 ? '255,250,235' : '40,30,20'},${rnd(k + i * 99) * 0.16})`; const r = 1 + rnd(k * 3 + i) * 5; g.fillRect(x + rnd(k * 7 + i) * 256, y + rnd(k * 11 + i) * 384, r, r); }
    g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(x + 126, y, 2, 384); g.fillRect(x, y + 190, 256, 2);
    g.restore();
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

