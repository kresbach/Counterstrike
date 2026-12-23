// Spieler- und Bot-Figur: Bewegung, Inventar, Waffenlogik.
import * as THREE from 'three';
import {
  U, CELL, GRAVITY, JUMP_VEL, STEP, PLAYER_R, STAND_H, CROUCH_H, EYE_STAND, EYE_CROUCH,
  FRICTION, STOPSPEED, ACCEL, AIRACCEL, AIR_WISH_CAP, WALK_MUL, CROUCH_MUL,
} from './config.js';
import { cellH, roofAt, ROOF_H, ceilAt, cellAt, ladderTo, W as MAP_W } from './map.js';
const DECK = ROOF_H + 0.4; // Oberseite von Dächern/Brücken (begehbar)
import { WEAPONS, newGun, sprayPattern } from './weapons.js';
import { Sound } from './audio.js';

const DEG = Math.PI / 180;
// Fallschaden: bis ~4,8 m Fallhöhe nichts, danach 10 Punkte je m/s Aufprall
const SAFE_FALL_V = Math.sqrt(2 * GRAVITY * 4.8);
const FALL_DMG = 10;
const LADDER_SPEED = 200 * U;
const DUCK_LIFT = STAND_H - CROUCH_H;
const BHOP_CAP = 1.7; // wie im Klassiker: darüber wird der Schwung beim Absprung gekappt
let NEXT_ID = 1;

export class Entity {
  constructor(game, name, team, isBot) {
    this.id = NEXT_ID++;
    this.game = game; this.name = name; this.team = team; this.isBot = isBot;
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3();
    this.yaw = 0; this.pitch = 0; this.punchP = 0; this.punchY = 0; this.sideDir = 1;
    this.crouchAmt = 0; this.onGround = true;
    this.input = { f: 0, s: 0, jump: false, crouch: false, walk: false, fire: false, alt: false, use: false, reload: false };
    this.hp = 100; this.armor = 0; this.helmet = false; this.money = 800;
    this.kills = 0; this.deaths = 0; this.alive = true;
    this.primary = null; this.secondary = null; this.nades = { he: 0, flash: 0, smoke: 0 };
    this.hasBomb = false; this.hasKit = false;
    this.cur = 'knife'; this.last = 'knife';
    this.nextFire = 0; this.reloadEnd = 0; this.switchEnd = 0; this.inspectAt = 0; this.spray = 0; this.lastShot = -10;
    this.zoom = 0; this.rezoomAt = 0; this.rezoomLevel = 0; this.burstLeft = 0; this.burstNext = 0;
    this.fireLatch = false; this.altLatch = false; this.jumpLatch = false;
    this.blindUntil = 0; this.blindStrength = 0;
    this.stepAcc = 0; this.deathTime = 0; this.deathDir = 1;
    this.planting = 0; this.defusing = 0; this.throwAt = 0; this.pendingThrow = null;
    this.frozen = false; this.lastHurt = -10; this.hurtFrom = null;
    this.onLadder = false; this.ladderAcc = 0; this.airDucked = false; this.stamina = 0; this.jumpBuf = -1;
    this.inWater = false;
    this.model = null;
  }

  height() { return STAND_H - (STAND_H - CROUCH_H) * this.crouchAmt; }
  eyeH() { return EYE_STAND - (EYE_STAND - EYE_CROUCH) * this.crouchAmt; }
  eye(out = new THREE.Vector3()) { return out.set(this.pos.x, this.pos.y + this.eyeH(), this.pos.z); }
  viewDir(out = new THREE.Vector3(), withPunch = true) {
    const y = this.yaw + (withPunch ? this.punchY : 0), p = this.pitch + (withPunch ? this.punchP : 0);
    return out.set(-Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p));
  }
  curGun() { return this.cur === 'primary' ? this.primary : this.cur === 'secondary' ? this.secondary : null; }
  curDef() {
    const g = this.curGun();
    if (g) return g.def;
    return WEAPONS[this.cur] || WEAPONS.knife;
  }
  curId() {
    const g = this.curGun();
    if (g) return g.id;
    return WEAPONS[this.cur] ? this.cur : 'knife';
  }
  hasSlot(s) {
    if (s === 'primary') return !!this.primary;
    if (s === 'secondary') return !!this.secondary;
    if (s === 'knife') return true;
    if (s === 'c4') return this.hasBomb;
    return this.nades[s] > 0;
  }
  speedMax() {
    const def = this.curDef();
    let sp = (this.zoom && def.zoomSpeed ? def.zoomSpeed : def.speed || 250) * U;
    return sp;
  }

  // ---------- Inventar ----------
  resetLoadout() {
    this.primary = null;
    this.secondary = newGun(this.team === 'T' ? 'glock' : 'usp');
    this.nades = { he: 0, flash: 0, smoke: 0 };
    this.armor = 0; this.helmet = false; this.hasKit = false; this.hasBomb = false;
    this.cur = 'secondary'; this.last = 'knife';
  }
  giveGun(id) {
    const g = newGun(id);
    if (g.def.slot === 'primary') this.primary = g; else this.secondary = g;
    this.select(g.def.slot, true);
    return g;
  }
  select(slot, force = false) {
    if (!this.alive) return;
    if (!this.hasSlot(slot)) return;
    if (this.cur === slot && !force) return;
    if (this.planting || this.defusing) return;
    if (this.cur !== slot) this.last = this.cur;
    this.cur = slot;
    const def = this.curDef();
    this.switchEnd = this.game.now + (def.draw || 0.6);
    this.inspectAt = 0;
    this.reloadEnd = 0; this.zoom = 0; this.rezoomAt = 0; this.burstLeft = 0; this.spray = 0;
    if (this.pendingThrow) { this.pendingThrow = null; this.throwAt = 0; }
    if (!this.isBot || this.game.isNear(this.pos, 10)) Sound.draw(this.isBot ? this.pos : null);
    if (!this.isBot) this.game.onPlayerWeaponChanged();
  }
  bestSlot() { return this.primary ? 'primary' : this.secondary ? 'secondary' : 'knife'; }
  cycleNade() {
    const order = ['he', 'flash', 'smoke'];
    const start = order.indexOf(this.cur);
    for (let i = 1; i <= 3; i++) {
      const s = order[(start + i + 3) % 3];
      if (this.nades[s] > 0) { this.select(s); return; }
    }
  }

  // ---------- Pro Frame ----------
  update(dt) {
    const now = this.game.now;
    if (!this.alive) {
      this.vel.set(0, 0, 0);
      // Leiche folgt dem Becken der Ragdoll (für Todeskamera und Abstände)
      const m = this.model, kc = this.game.kc;
      const pp = m && m.ragPelvis && !(kc && kc.playing) ? m.ragPelvis(this._rp || (this._rp = new THREE.Vector3())) : null;
      if (pp) { this.pos.set(pp.x, Math.max(0, pp.y - 0.14), pp.z); this.deathVel = null; }
      else if (this.deathVel) this.updateCorpse(dt);
      return;
    }
    if (!this.hasSlot(this.cur)) this.select(this.bestSlot(), true);
    this.updateMovement(dt);
    this.updateWeapon(now, dt);
  }

  // Leiche nach dem Tod: wird vom Treffer weggeschleudert und rutscht aus
  updateCorpse(dt) {
    const v = this.deathVel;
    const sp = Math.hypot(v.x, v.z);
    if (sp < 0.05 && v.y === 0 && this.onGround) { this.deathVel = null; return; }
    const sub = Math.max(1, Math.ceil(sp * dt / 0.15));
    const h = dt / sub;
    for (let i = 0; i < sub; i++) {
      const nx = this.pos.x + v.x * h, nz = this.pos.z + v.z * h;
      if (!this.blocked(nx, this.pos.z, this.pos.y)) this.pos.x = nx; else v.x *= -0.15;
      if (!this.blocked(this.pos.x, nz, this.pos.y)) this.pos.z = nz; else v.z *= -0.15;
    }
    const g = this.groundH(this.pos.x, this.pos.z, this.pos.y);
    if (!this.onGround || v.y > 0 || this.pos.y > g + 0.01) {
      this.onGround = false;
      v.y -= GRAVITY * dt;
      this.pos.y += v.y * dt;
      if (this.pos.y <= g) { this.pos.y = g; v.y = 0; this.onGround = true; }
    }
    if (this.onGround) {
      const k = Math.max(0, 1 - dt * 5.5);
      v.x *= k; v.z *= k;
    }
  }

  // Zelle mit Decke (Schacht, Sturz) über den Füßen: Aufstehen dort nicht möglich
  headroom(x, z, y, h) {
    const r = PLAYER_R;
    const x0 = Math.floor((x - r) / CELL), x1 = Math.floor((x + r) / CELL);
    const z0 = Math.floor((z - r) / CELL), z1 = Math.floor((z + r) / CELL);
    for (let cz = z0; cz <= z1; cz++) for (let cx = x0; cx <= x1; cx++) {
      const c = ceilAt(cx, cz);
      if (c > 0 && y + h > c) return false;
    }
    return true;
  }
  // Leiter in Reichweite? Gibt die Wandnormale (zur Leiter hin) und die Oberkante zurück
  ladderNear() {
    const cx = Math.floor(this.pos.x / CELL), cz = Math.floor(this.pos.z / CELL);
    const cand = [[cx, cz], [cx + 1, cz], [cx - 1, cz], [cx, cz + 1], [cx, cz - 1]];
    for (const [lx, lz] of cand) {
      if (cellAt(lx, lz) !== 'L') continue;
      const ti = ladderTo[lz * MAP_W + lx];
      if (ti < 0) continue;
      const tx = ti % MAP_W, tz = (ti / MAP_W) | 0;
      const nx = tx - lx, nz = tz - lz;
      // Leiterfläche liegt auf der Grenze zwischen Leiter- und Zielzelle
      const fx = nx ? (nx > 0 ? tx * CELL : (tx + 1) * CELL) : null;
      const fz = nz ? (nz > 0 ? tz * CELL : (tz + 1) * CELL) : null;
      const dist = fx !== null ? Math.abs(fx - this.pos.x) : Math.abs(fz - this.pos.z);
      const lat = fx !== null ? this.pos.z - (lz + 0.5) * CELL : this.pos.x - (lx + 0.5) * CELL;
      if (dist > PLAYER_R + 1.0 || Math.abs(lat) > 0.95) continue;
      return { nx, nz, top: cellH(tx, tz), dist };
    }
    return null;
  }

  updateMovement(dt) {
    const inp = this.input;
    const busy = this.frozen || this.planting > 0 || this.defusing > 0;
    const was = this.crouchAmt;
    // Ducken; in der Luft sofort (Beine werden angezogen: Duck-Jump)
    let wantC = inp.crouch ? 1 : 0;
    if (!wantC && this.crouchAmt > 0 && !this.headroom(this.pos.x, this.pos.z, this.pos.y + (this.airDucked && !this.onGround ? -DUCK_LIFT * this.crouchAmt : 0), STAND_H)) wantC = this.crouchAmt;
    if (!this.onGround && !this.onLadder) {
      if (wantC === 1 && this.crouchAmt < 1) {
        this.pos.y += DUCK_LIFT * (1 - this.crouchAmt); this.crouchAmt = 1; this.airDucked = true;
      } else if (wantC === 0 && this.crouchAmt > 0) {
        const ny = this.pos.y - (this.airDucked ? DUCK_LIFT * this.crouchAmt : 0);
        if (this.headroom(this.pos.x, this.pos.z, Math.max(ny, 0), STAND_H) && !this.blocked(this.pos.x, this.pos.z, Math.max(ny, 0))) { this.pos.y = Math.max(ny, 0); this.crouchAmt = 0; this.airDucked = false; }
      }
    } else {
      this.crouchAmt += Math.sign(wantC - this.crouchAmt) * Math.min(Math.abs(wantC - this.crouchAmt), dt / 0.18);
      if (this.onGround) this.airDucked = false;
    }
    void was;
    // Wunschrichtung
    const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw);
    let wx = fx * inp.f + rx * inp.s, wz = fz * inp.f + rz * inp.s;
    const wl = Math.hypot(wx, wz);
    let wishspeed = 0;
    if (wl > 0.001 && !busy) {
      // Eingabestärke zählt (Bots: weiches Abbremsen in Kurven, sanfte Seitschritte)
      wishspeed = this.speedMax() * Math.min(1, wl);
      wx /= wl; wz /= wl;
      if (this.crouchAmt > 0.5) wishspeed *= CROUCH_MUL;
      else if (inp.walk) wishspeed *= WALK_MUL;
      if (this.inWater) wishspeed *= 0.8;
    }
    // Sprung vormerken (kurz vor der Landung gedrückt zählt bei der Landung)
    const jumpEdge = (inp.jump && !this.jumpLatch) || inp.jumpPulse;
    if (jumpEdge) this.jumpBuf = this.game.now;
    inp.jumpPulse = false;
    if (inp.jump) this.jumpLatch = true; else this.jumpLatch = false;
    if (this.stamina > 0) this.stamina = Math.max(0, this.stamina - dt);

    // ---------- Leiter ----------
    const lad = this.alive && !busy ? this.ladderNear() : null;
    let climbing = false;
    if (lad && this.pos.y < lad.top - 0.02) {
      const into = wl > 0.001 ? wx * lad.nx + wz * lad.nz : 0;
      const faceInto = fx * lad.nx + fz * lad.nz;
      if (this.onLadder) climbing = !(this.onGround && into < -0.3) && lad.dist < PLAYER_R + 0.6;
      else if (this.pos.y < lad.top - 0.1) {
        // gegen die Leiter laufen oder (rückwärts von oben kommend) mit Blick zur Leiter fallen
        climbing = (into > 0.35 && lad.dist < PLAYER_R + 0.3 && (!this.onGround || lad.dist < PLAYER_R + 0.12)) ||
          (!this.isBot && !this.onGround && this.vel.y < 0 && this.pos.y > 0.4 && (faceInto > 0.3 || this.pitch < -0.3));
        // Bots steigen von hohen Türmen die Leiter hinab statt zu springen
        if (!climbing && this.isBot && !this.onGround && this.vel.y < 0 && this.pos.y > 0.6 && lad.top > 5) { climbing = true; this.ladderDown = true; }
      }
    }
    if (climbing) {
      if (!this.onLadder) { this.onLadder = true; this.vel.set(0, 0, 0); }
      if (jumpEdge && this.game.now - this.jumpBuf < 0.01) {
        // Absprung von der Leiter
        this.onLadder = false; this.onGround = false; this.jumpBuf = -1;
        this.vel.set(-lad.nx * 3.2, 2.2, -lad.nz * 3.2);
      } else {
        // vorwärts = hoch (nach unten schauend: runter), rückwärts umgekehrt; Bots klettern immer hoch
        const dirV = this.isBot ? (this.ladderDown ? -1 : wl > 0.001 ? 1 : 0) : inp.f * (this.pitch < -0.45 ? -1 : 1);
        this.vel.y = dirV * LADDER_SPEED * (this.crouchAmt > 0.5 ? 0.6 : 1);
        // seitlich entlang der Leiter, leicht an die Wand ziehen
        const tx = -lad.nz, tz = lad.nx;
        const side = (wx * tx + wz * tz) * (wl > 0.001 ? 1 : 0);
        const pull = Math.min(3, (lad.dist - PLAYER_R - 0.05) * 6);
        this.vel.x = tx * side * 1.2 + lad.nx * pull;
        this.vel.z = tz * side * 1.2 + lad.nz * pull;
        if (this.pos.y > lad.top - STEP - 0.05 && dirV > 0) { this.vel.x += lad.nx * 2.5; this.vel.z += lad.nz * 2.5; }
        this.ladderAcc += Math.abs(this.vel.y) * dt;
        if (this.ladderAcc > 0.6) {
          this.ladderAcc = 0;
          if (!this.isBot) Sound.ladder(null); else if (this.game.isNear(this.pos, 25)) Sound.ladder(this.pos);
          this.game.emitNoise(this, 14);
        }
      }
    } else if (this.onLadder) {
      this.onLadder = false;
    }
    if (!this.onLadder) this.ladderDown = false;

    if (!this.onLadder) {
      if (this.onGround) {
        // Springen vor der Reibung: wer genau bei der Landung springt, behält den Schwung (Bunny-Hopping)
        if (this.game.now - this.jumpBuf < 0.07 && !busy && this.headroom(this.pos.x, this.pos.z, this.pos.y + 0.3, this.height())) {
          this.jumpBuf = -1;
          let vy = JUMP_VEL;
          // Ausdauer wie im Klassiker: schnelle Folgesprünge sind niedriger
          if (this.stamina > 0) vy *= (100 - this.stamina * 1000 * 0.001 * 19) * 0.01;
          if (this.crouchAmt > 0.5) vy *= 0.85;
          this.vel.y = vy; this.onGround = false;
          this.stamina = 1.315;
          const sp2 = Math.hypot(this.vel.x, this.vel.z), cap = this.speedMax() * BHOP_CAP;
          if (sp2 > cap) { const k = (cap / sp2) * 0.65; this.vel.x *= k; this.vel.z *= k; }
          if (this.inWater) this.game.splash(this, 0.8);
        } else {
          // Reibung
          const sp = Math.hypot(this.vel.x, this.vel.z);
          if (sp > 0.0001) {
            const control = Math.max(sp, STOPSPEED);
            const ns = Math.max(0, sp - control * FRICTION * dt) / sp;
            this.vel.x *= ns; this.vel.z *= ns;
          }
          // nach einer Landung kurz ausgebremst (verhindert Dauerhüpfen ohne Timing)
          if (this.stamina > 0) {
            const k = Math.pow(Math.max(0, (100 - this.stamina * 19) * 0.01), dt * 100);
            this.vel.x *= k; this.vel.z *= k;
          }
          this.accelerate(wx, wz, wishspeed, ACCEL, dt);
        }
      }
      if (!this.onGround && wishspeed > 0) {
        const cur = this.vel.x * wx + this.vel.z * wz;
        const add = Math.min(wishspeed, AIR_WISH_CAP) - cur;
        if (add > 0) {
          const as = Math.min(AIRACCEL * dt * wishspeed, add);
          this.vel.x += as * wx; this.vel.z += as * wz;
        }
      }
    }
    // Kollision in Teilschritten
    const steps = Math.max(1, Math.ceil((Math.hypot(this.vel.x, this.vel.z) * dt) / 0.15));
    const sdt = dt / steps;
    for (let i = 0; i < steps; i++) {
      this.moveAxis(this.vel.x * sdt, 0);
      this.moveAxis(0, this.vel.z * sdt);
    }
    this.moveVertical(dt);
    // Wasser
    const wch = cellAt(Math.floor(this.pos.x / CELL), Math.floor(this.pos.z / CELL));
    const wet = wch === 'a' && this.pos.y < 0.3;
    if (wet && !this.inWater && this.vel.y < -2) this.game.splash(this, 1);
    this.inWater = wet;
    // Schritte
    const hs = Math.hypot(this.vel.x, this.vel.z);
    if (this.onGround && hs > 150 * U && !inp.walk && this.crouchAmt < 0.5) {
      this.stepAcc += hs * dt;
      if (this.stepAcc > 1.9) {
        this.stepAcc = 0;
        this.game.footstep(this);
        this.game.emitNoise(this, this.inWater ? 15 : 12);
      }
    }
  }
  accelerate(wx, wz, wishspeed, accel, dt) {
    if (wishspeed <= 0) return;
    const cur = this.vel.x * wx + this.vel.z * wz;
    const add = wishspeed - cur;
    if (add <= 0) return;
    const as = Math.min(accel * dt * wishspeed, add);
    this.vel.x += as * wx; this.vel.z += as * wz;
  }
  blocked(x, z, y) {
    const r = PLAYER_R;
    const tol = this.onGround || this.onLadder ? STEP : 0.05;
    const x0 = Math.floor((x - r) / CELL), x1 = Math.floor((x + r) / CELL);
    const z0 = Math.floor((z - r) / CELL), z1 = Math.floor((z + r) / CELL);
    // Stufe hoch zählt mit: sonst steigt man unter einer Platte auf und steckt mit dem Kopf darin fest
    let y2 = y;
    for (let cz = z0; cz <= z1; cz++) for (let cx = x0; cx <= x1; cx++) {
      const h = cellH(cx, cz);
      if (h > y + tol) return true;
      if (h > y2) y2 = h;
    }
    y = y2;
    const top = y + this.height();
    for (let cz = z0; cz <= z1; cz++) for (let cx = x0; cx <= x1; cx++) {
      const c = ceilAt(cx, cz);
      if (c > 0 && top > c) return true;
      // Brückenplatte: von der Seite nicht durchlaufbar, darunter und darauf frei
      if (roofAt(cx, cz) && y + tol < DECK && top > ROOF_H) return true;
    }
    return false;
  }
  groundH(x, z, y) {
    const r = PLAYER_R - 0.02;
    const x0 = Math.floor((x - r) / CELL), x1 = Math.floor((x + r) / CELL);
    const z0 = Math.floor((z - r) / CELL), z1 = Math.floor((z + r) / CELL);
    let g = 0;
    for (let cz = z0; cz <= z1; cz++) for (let cx = x0; cx <= x1; cx++) {
      const h = cellH(cx, cz);
      if (h <= y + STEP + 0.01 && h > g) g = h;
      if (roofAt(cx, cz) && DECK <= y + STEP + 0.01 && y > ROOF_H - 0.12 && DECK > g) g = DECK;
    }
    return g;
  }
  moveAxis(dx, dz) {
    if (!dx && !dz) return;
    const r = PLAYER_R;
    const nx = this.pos.x + dx, nz = this.pos.z + dz;
    if (!this.blocked(nx, nz, this.pos.y)) { this.pos.x = nx; this.pos.z = nz; return; }
    if (dx) {
      const edge = dx > 0 ? Math.floor((nx + r) / CELL) * CELL - r - 1e-4 : Math.ceil((nx - r) / CELL) * CELL + r + 1e-4;
      const cand = dx > 0 ? Math.max(this.pos.x, Math.min(nx, edge)) : Math.min(this.pos.x, Math.max(nx, edge));
      if (!this.blocked(cand, this.pos.z, this.pos.y)) this.pos.x = cand;
      this.vel.x = 0;
    } else {
      const edge = dz > 0 ? Math.floor((nz + r) / CELL) * CELL - r - 1e-4 : Math.ceil((nz - r) / CELL) * CELL + r + 1e-4;
      const cand = dz > 0 ? Math.max(this.pos.z, Math.min(nz, edge)) : Math.min(this.pos.z, Math.max(nz, edge));
      if (!this.blocked(this.pos.x, cand, this.pos.y)) this.pos.z = cand;
      this.vel.z = 0;
    }
  }
  moveVertical(dt) {
    const g = this.groundH(this.pos.x, this.pos.z, this.pos.y);
    if (this.onLadder) {
      this.pos.y += this.vel.y * dt;
      if (this.pos.y <= g && this.vel.y <= 0) { this.pos.y = g; this.onGround = true; this.vel.y = 0; }
      else this.onGround = false;
      // oben angekommen: auf die Plattform treten
      const g2 = this.groundH(this.pos.x, this.pos.z, this.pos.y);
      if (g2 > 0.5 && g2 > this.pos.y - 0.02 && g2 <= this.pos.y + STEP + 0.01) { this.pos.y = g2; this.onGround = true; this.onLadder = false; this.vel.y = 0; }
      return;
    }
    if (this.onGround) {
      if (g > this.pos.y) this.pos.y = g; // Stufe hoch
      else if (g < this.pos.y - 0.02) { this.onGround = false; this.vel.y = 0; }
      else this.pos.y = g;
    }
    if (!this.onGround) {
      this.vel.y -= GRAVITY * dt;
      this.pos.y += this.vel.y * dt;
      const g2 = this.groundH(this.pos.x, this.pos.z, Math.max(this.pos.y, g - STEP));
      if (this.pos.y <= g2 && this.vel.y <= 0) {
        const fall = -this.vel.y;
        if (this.vel.y < -4) {
          const wet = cellAt(Math.floor(this.pos.x / CELL), Math.floor(this.pos.z / CELL)) === 'a' && g2 < 0.3;
          if (wet) this.game.splash(this, Math.min(1.5, fall / 8));
          else if (!this.isBot) Sound.land(null, fall > SAFE_FALL_V); else if (this.game.isNear(this.pos, 15)) Sound.land(this.pos, fall > SAFE_FALL_V);
        }
        this.pos.y = g2; this.vel.y = 0; this.onGround = true;
        if (fall > SAFE_FALL_V && this.alive) this.game.fallDamage(this, (fall - SAFE_FALL_V) * FALL_DMG);
      }
    }
  }

  // ---------- Waffen ----------
  spreadNow() {
    const def = this.curDef();
    const hs = Math.hypot(this.vel.x, this.vel.z);
    const sf = Math.min(1, hs / (def.speed * U || 6));
    let s = def.spread || 0;
    if (def.type === 'sniper') {
      if (!this.zoom) s += def.noScope;
      s += def.moveInacc * Math.min(1, sf * 1.5);
    } else s += def.moveInacc * (sf > 0.35 ? sf : sf * 0.3);
    if (!this.onGround) s += def.airInacc;
    if (this.crouchAmt > 0.5 && this.onGround) s *= 0.75;
    // mit festem Muster bleibt nur eine kleine Zufallsstreuung (das Muster soll erkennbar sein)
    s += Math.min(this.spray, def.sprayCap) * def.sprayInacc * (def.auto && def.type !== 'shotgun' ? 0.45 : 1);
    if (this.cur === 'secondary' && this.secondary && this.secondary.silenced) s *= 0.85;
    if (this.cur === 'primary' && this.primary && this.primary.silenced) s *= 0.9;
    // insgesamt präziser: Zufallsstreuung deutlich kleiner (Schrot bleibt breiter)
    return s * (def.type === 'shotgun' ? 0.8 : 0.55);
  }

  updateWeapon(now, dt) {
    const inp = this.input;
    const def = this.curDef();
    const gun = this.curGun();
    // Rückstoß abbauen
    const since = now - this.lastShot;
    if (since > (def.cycle || 0.1) * 1.2) {
      const k = Math.min(1, dt * 9);
      this.punchP -= this.punchP * k; this.punchY -= this.punchY * k;
      this.spray = Math.max(0, this.spray - dt * (def.type === 'pistol' ? 14 : 22));
    }
    // Nachladen abgeschlossen
    if (this.reloadEnd && now >= this.reloadEnd && gun) {
      if (def.shellReload) {
        if (gun.reserve > 0 && gun.mag < def.mag) { gun.mag++; gun.reserve--; if (!this.isBot || this.game.isNear(this.pos, 10)) Sound.shell(this.isBot ? this.pos : null); }
        if (gun.reserve > 0 && gun.mag < def.mag && !inp.fire) this.reloadEnd = now + def.reload; else this.reloadEnd = 0;
      } else {
        const take = Math.min(def.mag - gun.mag, gun.reserve);
        gun.mag += take; gun.reserve -= take; this.reloadEnd = 0;
      }
    }
    // Wieder-Zoom nach Repetierschuss
    if (this.rezoomAt && now >= this.rezoomAt) { this.zoom = this.rezoomLevel; this.rezoomAt = 0; }
    // Granate: Stift gezogen halten, solange die Maustaste gedrückt ist; geworfen wird beim Loslassen
    if (this.pendingThrow && !this.pendingThrow.released) {
      const p = this.pendingThrow;
      if (!this.isBot && (p.strong ? inp.fire : inp.alt)) { p.at = Math.max(p.at, now + 0.03); this.throwAt = p.at; }
      else p.released = true;
    }
    if (this.pendingThrow && now >= this.pendingThrow.at) {
      const p = this.pendingThrow; this.pendingThrow = null;
      this.game.throwGrenade(this, p.type, p.strong);
      this.nades[p.type]--;
      if (this.nades[p.type] <= 0) {
        const nxt = ['he', 'flash', 'smoke'].find((n) => this.nades[n] > 0);
        if (nxt) this.select(nxt, true); else this.select(this.hasSlot(this.last) && !['he', 'flash', 'smoke'].includes(this.last) ? this.last : this.bestSlot(), true);
      }
    }
    // Feuerstoß (Burst)
    if (this.burstLeft > 0 && now >= this.burstNext && gun && gun.mag > 0) {
      this.burstLeft--; this.burstNext = now + 0.055;
      this.shootGun(now, gun, def, true);
    }
    if (inp.reload) { this.startReload(); inp.reload = false; }
    if (this.inspectAt && (inp.fire || inp.alt || this.reloadEnd)) this.inspectAt = 0;
    if (now < this.switchEnd) { this.fireLatch = inp.fire; this.altLatch = inp.alt; return; }
    // Startzeit: kein Schießen, Stechen oder Werfen (Nachladen, Zoom, Schalldämpfer erlaubt)
    if (this.game.phase === 'freeze') {
      if (inp.alt && !this.altLatch && def.type !== 'knife' && def.type !== 'grenade') this.secondaryAction(now, def, gun);
      this.fireLatch = inp.fire; this.altLatch = inp.alt;
      return;
    }

    // Sekundärfunktion
    if (inp.alt && !this.altLatch) this.secondaryAction(now, def, gun);
    this.altLatch = inp.alt;

    if (def.type === 'c4') { this.fireLatch = inp.fire; return; } // Legen in game.js
    if (inp.fire) {
      if (def.type === 'knife') { if (now >= this.nextFire) this.knifeAttack(now, false); }
      else if (def.type === 'grenade') { if (!this.fireLatch && !this.pendingThrow) this.startThrow(now, true); }
      else if (gun) {
        const canSemi = !this.fireLatch;
        if (def.shellReload && this.reloadEnd && gun.mag > 0) this.reloadEnd = 0;
        if (now >= this.nextFire && !this.reloadEnd && (def.auto || canSemi)) {
          if (gun.mag <= 0) {
            if (canSemi) { Sound.click(this.isBot ? this.pos : null); this.nextFire = now + 0.25; }
            if (gun.reserve > 0) this.startReload();
          } else if (gun.burstMode && def.burst) {
            this.burstLeft = 2; this.burstNext = now + 0.055;
            this.shootGun(now, gun, def, false);
            this.nextFire = now + (def.id === 'glock' ? 0.5 : 0.45);
          } else this.shootGun(now, gun, def, false);
        }
      }
    }
    this.fireLatch = inp.fire;
    // Automatisch nachladen, wenn leer
    if (gun && gun.mag === 0 && gun.reserve > 0 && !this.reloadEnd && now >= this.nextFire) this.startReload();
  }

  secondaryAction(now, def, gun) {
    if (def.type === 'knife') { if (now >= this.nextFire) this.knifeAttack(now, true); return; }
    if (def.type === 'grenade') { if (!this.pendingThrow) this.startThrow(now, false); return; }
    if (!gun) return;
    if (def.zoom) {
      this.zoom = (this.zoom + 1) % (def.zoom.length + 1);
      this.rezoomAt = 0;
      if (!this.isBot) Sound.zoom();
      this.nextFire = Math.max(this.nextFire, now + 0.15);
    } else if (def.silencer) {
      gun.silenced = !gun.silenced;
      this.switchEnd = now + 2.0; this.reloadEnd = 0;
      if (!this.isBot) this.game.onPlayerWeaponChanged(gun.silenced ? 'Schalldämpfer aufgesetzt' : 'Schalldämpfer abgenommen');
    } else if (def.burst) {
      gun.burstMode = !gun.burstMode;
      if (!this.isBot) this.game.hud.notice(gun.burstMode ? 'Feuerstoß-Modus' : (def.id === 'glock' ? 'Halbautomatik' : 'Vollautomatik'));
    }
  }

  // Waffe in die Hand nehmen und ansehen (nur Spieler, nur Waffen und Messer)
  inspect() {
    const def = this.curDef(), now = this.game.now;
    if (!this.alive || now < this.switchEnd || this.reloadEnd || this.zoom) return;
    if (!['rifle', 'smg', 'pistol', 'sniper', 'shotgun', 'mg', 'knife'].includes(def.type)) return;
    if (this.inspectAt && now - this.inspectAt < 0.6) return;
    this.inspectAt = now;
  }

  startReload() {
    const gun = this.curGun();
    if (!gun || this.reloadEnd || gun.mag >= gun.def.mag || gun.reserve <= 0) return;
    if (this.game.now < this.switchEnd) return;
    this.reloadEnd = this.game.now + gun.def.reload;
    if (this.zoom) { this.zoom = 0; this.rezoomAt = 0; }
    this.burstLeft = 0;
    if (!this.isBot || this.game.isNear(this.pos, 12)) Sound.reload(this.isBot ? this.pos : null, gun.def.reload);
    if (this.isBot && gun.mag < gun.def.mag * 0.5) this.game.shout(this, 'reload', 0.45);
  }

  shootGun(now, gun, def, fromBurst) {
    gun.mag--;
    if (!fromBurst) this.nextFire = now + def.cycle;
    this.lastShot = now;
    const spread = this.spreadNow();
    const eye = this.eye();
    const dir = this.viewDir();
    // Basisvektoren für Streuung
    const right = new THREE.Vector3(Math.cos(this.yaw + this.punchY), 0, -Math.sin(this.yaw + this.punchY));
    const up = new THREE.Vector3().crossVectors(right, dir).normalize();
    const silenced = gun.silenced || def.alwaysSilenced;
    let dmg = def.dmg;
    if (silenced && def.id === 'usp') dmg = 30;
    if (silenced && def.id === 'm4a1') dmg = 32;
    for (let i = 0; i < def.pellets; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = spread * Math.sqrt(Math.random()) * (def.pellets > 1 ? 1 : (Math.random() < 0.5 ? 1 : 0.6));
      const d = dir.clone().addScaledVector(right, Math.cos(a) * r).addScaledVector(up, Math.sin(a) * r).normalize();
      this.game.fireBullet(this, eye, d, def, dmg, i === 0);
    }
    // Rückstoß: Automatikwaffen mit festem, lernbarem Muster
    const pat = sprayPattern(def);
    if (pat) {
      const st = pat[Math.min(Math.floor(this.spray), pat.length - 1)];
      const ck = this.crouchAmt > 0.5 ? 0.8 : 1;
      this.punchP = st[0] * DEG * ck; this.punchY = st[1] * DEG * ck;
      this.spray++;
      if (def.bolt && this.zoom) { this.rezoomLevel = this.zoom; this.zoom = 0; this.rezoomAt = now + def.cycle * 0.85; }
      this.game.onShot(this, def, silenced);
      return;
    }
    const rc = def.recoil;
    const kick = rc[0] + rc[1] * Math.min(this.spray, 12);
    this.punchP = Math.min(rc[2] * DEG, this.punchP + kick * DEG * (this.crouchAmt > 0.5 ? 0.8 : 1));
    if (this.spray > 2 || def.type === 'pistol') {
      this.punchY += (this.sideDir * rc[3] * (0.5 + Math.random() * 0.8)) * DEG;
      this.punchY = Math.max(-rc[4] * DEG, Math.min(rc[4] * DEG, this.punchY));
      if (Math.random() < 0.18) this.sideDir *= -1;
    }
    this.spray++;
    // Repetierer: Zoom kurz raus
    if (def.bolt && this.zoom) { this.rezoomLevel = this.zoom; this.zoom = 0; this.rezoomAt = now + def.cycle * 0.85; }
    this.game.onShot(this, def, silenced);
  }

  knifeAttack(now, stab) {
    this.nextFire = now + (stab ? 1.1 : 0.4);
    const eye = this.eye();
    const dir = this.viewDir();
    const hit = this.game.meleeTrace(this, eye, dir, stab ? 1.3 : 1.6, stab ? 65 : (this.spray === 0 ? 20 : 15));
    this.spray = stab ? 0 : 1;
    this.lastShot = now;
    if (!this.isBot || this.game.isNear(this.pos, 10)) Sound.knife(this.isBot ? this.pos : null, hit);
    if (!this.isBot) this.game.viewmodel.knife();
  }

  // Gehaltene Granate wieder sichern (Pause, Kaufmenü, Fensterwechsel), statt sie ungewollt zu werfen
  cancelHeldThrow() {
    if (this.pendingThrow && !this.pendingThrow.released) { this.pendingThrow = null; this.throwAt = 0; }
  }

  startThrow(now, strong) {
    this.pendingThrow = { type: this.cur, at: now + 0.25, strong };
    this.throwAt = now + 0.25;
    if (!this.isBot || this.game.isNear(this.pos, 8)) Sound.pin(this.isBot ? this.pos : null);
  }
}
