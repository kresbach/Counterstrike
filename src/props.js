// Bewegliche und zerstörbare Teile der Karte: Türen, Fensterglas, Holzkisten, Lüftungsgitter.
// Der Zustand steht im Kartenraster (setCell), damit Kollision, Sicht und Wegfindung ihn kennen.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import * as TX from './textures.js';
import { CELL, PLAYER_R } from './config.js';
import { style } from './mapdeco.js';
import { W, H, cellAt, cellH, setCell, resetCells, baseCell, ceilAt } from './map.js';
import { Sound } from './audio.js';

const isWall = (ch) => ch === '#' || ch === 'D';
const HP = { x: 55, E: 30, G: 1 };

export class Props {
  constructor(game, scene) {
    this.game = game; this.scene = scene;
    this.doors = []; this.breaks = new Map();
    const tex = (t, o = {}) => new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, roughness: 0.85, ...o });
    const dw = TX.doorWood();
    this.mats = {
      door: tex(dw, { roughness: 0.75 }),
      frame: tex(TX.crateWood(2), { color: 0x7a6a58 }),
      crate: tex(TX.crateWood(0)),
      glass: new THREE.MeshPhysicalMaterial({ color: 0xa8c4cc, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.28, envMapIntensity: 1.6, side: THREE.DoubleSide, depthWrite: false }),
      iron: new THREE.MeshStandardMaterial({ color: 0x6a6c6a, roughness: 0.45, metalness: 0.75 }),
      handle: new THREE.MeshStandardMaterial({ color: 0xb89a5a, roughness: 0.3, metalness: 0.9 }),
    };
    if (style().door) { this.mats.door.map = null; this.mats.door.color.set(style().door); }
    this.shardMat = new THREE.MeshStandardMaterial({ color: 0xc8e0e8, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.7 });
    this.chipMat = new THREE.MeshStandardMaterial({ color: 0x8a6a42, roughness: 0.9 });
    this.metalChip = new THREE.MeshStandardMaterial({ color: 0x5a5c5a, roughness: 0.5, metalness: 0.7 });
    this.build();
  }

  // Richtung der Wand, in der eine Öffnung sitzt: true = Wand läuft entlang X
  wallAlongX(cx, cz) {
    // echte Wände zählen doppelt, benachbarte Öffnungen (Tür neben Fenster) einfach
    const sc = (x, z) => (isWall(cellAt(x, z)) ? 2 : ceilAt(x, z) > 0 && cellAt(x, z) !== 'e' ? 1 : 0);
    const sx = sc(cx - 1, cz) + sc(cx + 1, cz), sz = sc(cx, cz - 1) + sc(cx, cz + 1);
    if (sx !== sz) return sx > sz;
    // Schacht: Gitter quer zur Schachtrichtung
    if (cellAt(cx - 1, cz) === 'e' || cellAt(cx + 1, cz) === 'e') return false;
    return true;
  }

  build() {
    for (let cz = 0; cz < H; cz++) for (let cx = 0; cx < W; cx++) {
      const ch = cellAt(cx, cz);
      if (ch === 'O') this.addDoor(cx, cz);
      else if (ch === 'G') this.addWindow(cx, cz);
      else if (ch === 'x') this.addCrate(cx, cz);
      else if (ch === 'E') this.addGrate(cx, cz);
    }
  }

  addDoor(cx, cz) {
    const alongX = this.wallAlongX(cx, cz);
    const x0 = cx * CELL, z0 = cz * CELL;
    // Scharnier an der „linken“ Kante; bei Doppeltüren außen (gespiegelt)
    const mirror = alongX ? cellAt(cx - 1, cz) === 'O' : cellAt(cx, cz - 1) === 'O';
    const hinge = alongX ? new THREE.Vector3(mirror ? x0 + CELL - 0.04 : x0 + 0.04, 0, z0 + 1) : new THREE.Vector3(x0 + 1, 0, mirror ? z0 + CELL - 0.04 : z0 + 0.04);
    const g = new THREE.Group();
    g.position.copy(hinge);
    const base = (alongX ? 0 : -Math.PI / 2) + (mirror ? Math.PI : 0);
    g.rotation.y = base;
    const leaf = new THREE.Mesh(new RoundedBoxGeometry(1.9, 2.66, 0.08, 1, 0.012), this.mats.door);
    leaf.position.set(0.97, 1.33, 0);
    leaf.castShadow = true; leaf.receiveShadow = true;
    g.add(leaf);
    for (const s of [-1, 1]) {
      const h = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.14, 8), this.mats.handle);
      h.rotation.z = Math.PI / 2; h.position.set(1.7, 1.05, s * 0.08);
      g.add(h);
      const k = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.2, 0.02), this.mats.handle);
      k.position.set(1.72, 1.1, s * 0.05); g.add(k);
    }
    // Zarge
    const fr = (w, h, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(alongX ? w : 0.16, h, alongX ? 0.16 : w), this.mats.frame); m.position.set(alongX ? x0 + x : x0 + 1, y, alongX ? z0 + 1 : z0 + x); m.receiveShadow = true; this.scene.add(m); return m; };
    const frames = [fr(0.07, 2.8, 0.035, 1.4), fr(0.07, 2.8, CELL - 0.035, 1.4), fr(CELL, 0.08, 1, 2.76)];
    this.scene.add(g);
    this.doors.push({ cx, cz, g, base, alongX, angle: 0, target: 0, open: false, moving: 0, passAt: 0, frames });
  }

  addWindow(cx, cz) {
    const alongX = this.wallAlongX(cx, cz);
    const x0 = cx * CELL, z0 = cz * CELL;
    const grp = new THREE.Group();
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.84, 1.62), this.mats.glass);
    glass.position.set(1, 1.86, 0); glass.renderOrder = 3;
    grp.add(glass);
    const bar = (w, h, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.09), this.mats.frame); m.position.set(x, y, 0); m.castShadow = true; m.receiveShadow = true; grp.add(m); return m; };
    // fester Rahmen (bleibt beim Zerbrechen) und Sprossen (fallen mit heraus)
    bar(0.08, 1.7, 0.04, 1.85); bar(0.08, 1.7, CELL - 0.04, 1.85); bar(CELL, 0.08, 1, 1.04); bar(CELL, 0.08, 1, 2.66);
    const mull = [bar(0.05, 1.62, 1, 1.86), bar(1.84, 0.05, 1, 1.86)];
    grp.position.set(alongX ? x0 : x0 + 1, 0, alongX ? z0 + 1 : z0 + CELL);
    grp.rotation.y = alongX ? 0 : Math.PI / 2;
    this.scene.add(grp);
    this.breaks.set(cz * W + cx, { kind: 'G', cx, cz, hp: HP.G, parts: [glass, ...mull], grp });
  }

  addCrate(cx, cz) {
    const x0 = cx * CELL, z0 = cz * CELL;
    const m = new THREE.Mesh(new RoundedBoxGeometry(1.86, 0.9, 1.86, 1, 0.02), this.mats.crate);
    m.position.set(x0 + 1, 0.45, z0 + 1);
    m.rotation.y = (((cx * 7 + cz * 13) % 10) - 5) * 0.004;
    m.castShadow = true; m.receiveShadow = true;
    // Querlatten
    for (const s of [-1, 1]) {
      const sl = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.1, 0.06), this.mats.frame);
      sl.position.set(0, 0, s * 0.94); sl.rotation.z = s * 0.42; m.add(sl);
    }
    this.scene.add(m);
    this.breaks.set(cz * W + cx, { kind: 'x', cx, cz, hp: HP.x, parts: [m] });
  }

  addGrate(cx, cz) {
    const alongX = this.wallAlongX(cx, cz);
    const x0 = cx * CELL, z0 = cz * CELL;
    // Gitter an der offenen Seite des Schachts
    let off = 1;
    if (alongX) { if (cellAt(cx, cz - 1) === 'e') off = CELL - 0.06; else if (cellAt(cx, cz + 1) === 'e') off = 0.06; }
    else if (cellAt(cx - 1, cz) === 'e') off = CELL - 0.06; else if (cellAt(cx + 1, cz) === 'e') off = 0.06;
    const grp = new THREE.Group();
    const parts = [];
    const add = (geo, x, y) => { const m = new THREE.Mesh(geo, this.mats.iron); m.position.set(x, y, 0); m.castShadow = true; grp.add(m); parts.push(m); };
    add(new THREE.BoxGeometry(CELL - 0.04, 0.06, 0.05), 1, 0.05); add(new THREE.BoxGeometry(CELL - 0.04, 0.06, 0.05), 1, 1.2);
    add(new THREE.BoxGeometry(0.06, 1.2, 0.05), 0.05, 0.62); add(new THREE.BoxGeometry(0.06, 1.2, 0.05), CELL - 0.05, 0.62);
    for (let i = 1; i < 12; i++) add(new THREE.BoxGeometry(0.025, 1.12, 0.12), i * CELL / 12, 0.62);
    grp.position.set(alongX ? x0 : x0 + off, 0, alongX ? z0 + off : z0 + CELL);
    grp.rotation.y = alongX ? 0 : Math.PI / 2;
    this.scene.add(grp);
    this.breaks.set(cz * W + cx, { kind: 'E', cx, cz, hp: HP.E, parts, grp });
  }

  // ---------- Rundenbeginn ----------
  reset() {
    resetCells();
    for (const d of this.doors) { d.angle = 0; d.target = 0; d.open = false; d.moving = 0; d.g.rotation.y = d.base; }
    for (const b of this.breaks.values()) {
      b.hp = HP[b.kind];
      for (const p of b.parts) p.visible = true;
    }
  }

  // ---------- Türen ----------
  doorAt(cx, cz) { return this.doors.find((d) => d.cx === cx && d.cz === cz); }
  // Benutzen-Taste: nächste Tür vor der Figur umschalten
  use(e) {
    const eye = e.eye(new THREE.Vector3());
    const dir = e.viewDir(new THREE.Vector3(), false);
    let best = null, bd = e.isBot ? 2.4 : 2.3;
    for (const d of this.doors) {
      const c = new THREE.Vector3(d.cx * CELL + 1, eye.y, d.cz * CELL + 1);
      const to = c.clone().sub(eye); const dist = Math.hypot(to.x, to.z);
      if (dist > bd) continue;
      if (!e.isBot && dist > 0.9 && (to.x * dir.x + to.z * dir.z) / dist < 0.45) continue;
      best = d; bd = dist;
    }
    if (!best) return false;
    this.toggle(best, e);
    return true;
  }
  toggle(d, e) {
    if (d.moving && this.game.now - d.moving < 0.25) return;
    if (d.open) {
      // nicht schließen, solange jemand in der Tür steht
      const x0 = d.cx * CELL - PLAYER_R, x1 = (d.cx + 1) * CELL + PLAYER_R, z0 = d.cz * CELL - PLAYER_R, z1 = (d.cz + 1) * CELL + PLAYER_R;
      for (const o of this.game.entities) if (o.alive && o.pos.x > x0 && o.pos.x < x1 && o.pos.z > z0 && o.pos.z < z1) return;
      d.open = false; d.target = 0;
      setCell(d.cx, d.cz, 'O');
    } else {
      // vom Benutzer weg aufschwingen: Blattrichtung nach dem Öffnen zeigt vom Benutzer weg
      const nX = d.alongX ? 0 : 1, nZ = d.alongX ? 1 : 0;
      const rel = (e.pos.x - (d.cx * CELL + 1)) * nX + (e.pos.z - (d.cz * CELL + 1)) * nZ;
      const away = rel > 0 ? -1 : 1;
      const a = d.base + Math.PI / 2;
      const dot = (Math.cos(a) * nX - Math.sin(a) * nZ) * away;
      d.target = (dot > 0 ? 1 : -1) * Math.PI / 2 * 0.96;
      d.open = true; d.passAt = this.game.now + 0.15;
    }
    d.moving = this.game.now;
    const p = new THREE.Vector3(d.cx * CELL + 1, 1.3, d.cz * CELL + 1);
    if (this.game.isNear(p, 40)) Sound.door(p, d.open);
    this.game.emitNoise(e, 18);
  }

  update(dt) {
    for (const d of this.doors) {
      if (d.open && d.passAt && this.game.now >= d.passAt) { setCell(d.cx, d.cz, 'O', 0); d.passAt = 0; }
      if (d.angle === d.target) continue;
      const sp = dt * 3.4;
      d.angle += Math.max(-sp, Math.min(sp, d.target - d.angle));
      d.g.rotation.y = d.base + d.angle;
      this.game.markShadowDirty && this.game.markShadowDirty();
    }
  }

  // Bots: steht eine geschlossene Tür im Weg? Dann öffnen.
  botDoorAhead(e, dx, dz) {
    for (const dist of [0.9, 1.6]) {
      const cx = Math.floor((e.pos.x + dx * dist) / CELL), cz = Math.floor((e.pos.z + dz * dist) / CELL);
      if (cellAt(cx, cz) === 'O' && cellH(cx, cz) > 0) {
        const d = this.doorAt(cx, cz);
        if (d && !d.open && (!d.moving || this.game.now - d.moving > 1.2)) { this.toggle(d, e); return true; }
      }
    }
    return false;
  }

  // ---------- Zerstörbares ----------
  // Treffer durch Kugel/Messer an einer Weltstelle. Gibt true zurück, wenn das Teil zerbrochen ist.
  hit(wh, dmg, dir) {
    const cx = Math.floor((wh.x - (wh.nx || 0) * 0.01) / CELL), cz = Math.floor((wh.z - (wh.nz || 0) * 0.01) / CELL);
    const b = this.breaks.get(cz * W + cx);
    if (!b || b.hp <= 0) return false;
    if (b.kind === 'G' && (wh.y < 1.0 || wh.y > 2.7)) return false;
    b.hp -= dmg;
    const p = new THREE.Vector3(wh.x, wh.y, wh.z);
    if (b.hp > 0) {
      if (this.game.isNear(p, 25)) Sound.thunk(p, b.kind === 'E' ? 'metal' : 'wood');
      return false;
    }
    this.breakIt(b, p, dir);
    return true;
  }
  breakIt(b, p, dir) {
    b.hp = 0;
    for (const part of b.parts) part.visible = false;
    const fx = b.cx * CELL + 1, fz = b.cz * CELL + 1;
    const fx2 = this.game.effects;
    if (b.kind === 'G') {
      setCell(b.cx, b.cz, 'H');
      const c = new THREE.Vector3(fx, 1.85, fz);
      fx2.throwDebris(c, 26, 2.2 + (dir ? 1 : 0), this.shardMat, 1.6, 1.0, 1.5);
      fx2.throwDebris(new THREE.Vector3(fx, 0.2, fz), 14, 2.4, this.shardMat, 1.3, 0.03, 1.2);
      if (dir) for (let i = 0; i < 8; i++) fx2.particle(p.x, p.y, p.z, dir.x * 3 + (Math.random() - 0.5) * 2, 1 + Math.random() * 2, dir.z * 3 + (Math.random() - 0.5) * 2, 0xe0f0f4, 0.04, 0.6, 0, 9.8, 0.9, fx2.soft, 0.4);
      Sound.shatter(c, 'glass');
    } else if (b.kind === 'x') {
      setCell(b.cx, b.cz, '.');
      const c = new THREE.Vector3(fx, 0.2, fz);
      fx2.throwDebris(c, 22, 3, this.chipMat, 3.5, 0.03, 1.4);
      for (let i = 0; i < 6; i++) fx2.particle(fx + (Math.random() - 0.5), 0.5, fz + (Math.random() - 0.5), (Math.random() - 0.5), 0.6, (Math.random() - 0.5), 0x8a7050, 0.4, 1.2, 1.2, 0, 0.5, fx2.smokeTex, 2);
      Sound.shatter(c, 'wood');
    } else if (b.kind === 'E') {
      setCell(b.cx, b.cz, 'e');
      const c = new THREE.Vector3(fx, 0.6, fz);
      fx2.throwDebris(c, 10, 2, this.metalChip, 2.5, 0.03, 1.2);
      Sound.shatter(c, 'metal');
    }
    this.game.emitNoiseAt && this.game.emitNoiseAt(p || new THREE.Vector3(fx, 1, fz), 30);
    this.game.markShadowDirty && this.game.markShadowDirty();
  }
  // Explosion: Glas und Kisten im Umkreis zerbrechen
  blast(pos, radius) {
    for (const b of this.breaks.values()) {
      if (b.hp <= 0) continue;
      const d = Math.hypot(b.cx * CELL + 1 - pos.x, b.cz * CELL + 1 - pos.z);
      if (d > radius) continue;
      const dmg = (1 - d / radius) * 140;
      b.hp -= dmg;
      if (b.hp <= 0) this.breakIt(b, null, null);
    }
  }
  // Ist an dieser Rasterzelle etwas Zerbrechliches (für den Messerhieb)?
  breakableAt(cx, cz) { const b = this.breaks.get(cz * W + cx); return b && b.hp > 0 ? b : null; }
  dispose() {
    for (const d of this.doors) { this.scene.remove(d.g); for (const f of d.frames) this.scene.remove(f); }
    for (const b of this.breaks.values()) { if (b.grp) this.scene.remove(b.grp); else for (const p of b.parts) this.scene.remove(p); }
    void baseCell;
  }
}
