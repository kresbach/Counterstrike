// Killcam: zeichnet laufend die letzten Sekunden auf (Positionen, Blickrichtung, Waffe jeder Figur,
// Schüsse und Treffer) und spielt sie nach dem eigenen Tod aus der Sicht des Gegners ab.
import * as THREE from 'three';
import { WEAPONS } from './weapons.js';
import { Sound } from './audio.js';

const KEEP = 7;          // Sekunden Aufzeichnung
const RATE = 1 / 30;     // Aufnahmetakt
export const KC = { before: 4.2, after: 0.7, delay: 1.1 };

const lerpA = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;

export class KillCam {
  constructor(game) {
    this.g = game;
    this.frames = [];
    this.events = [];
    this.acc = 0;
    this.active = null;
  }

  reset() { this.frames.length = 0; this.events.length = 0; this.active = null; }

  record(dt) {
    const g = this.g;
    this.acc += dt;
    if (this.acc < RATE) return;
    this.acc = 0;
    const ents = g.entities.map((e) => {
      const gun = e.curGun();
      return {
        x: e.pos.x, y: e.pos.y, z: e.pos.z, vx: e.vel.x, vz: e.vel.z,
        yaw: e.yaw, pitch: e.pitch, c: e.crouchAmt, a: e.alive, og: e.onGround,
        w: e.alive ? e.curId() : null, sil: !!(gun && gun.silenced), zoom: e.zoom || 0,
        dd: e.deathDir, dh: !!e.deathHead, dv: e.deathVel ? e.deathVel.clone() : null,
      };
    });
    this.frames.push({ t: g.now, ents });
    const old = g.now - KEEP;
    while (this.frames.length && this.frames[0].t < old) this.frames.shift();
    while (this.events.length && this.events[0].t < old) this.events.shift();
  }

  // Schuss (Mündungsfeuer, Geräusch) und Leuchtspur
  shot(e, a, def, silenced) {
    this.events.push({ t: this.g.now, kind: 'shot', id: this.g.entities.indexOf(e), a: a.clone(), snd: def.snd, sil: !!silenced });
  }
  tracer(a, b) { this.events.push({ t: this.g.now, kind: 'tracer', a: a.clone(), b: b.clone() }); }
  blood(pos, dir, head) {
    this.events.push({ t: this.g.now, kind: 'blood', pos: pos.clone(), dir: dir.clone(), head });
  }

  start(victim, killer) {
    const g = this.g;
    const ki = g.entities.indexOf(killer);
    if (ki < 0 || this.frames.length < 10) return false;
    const t0 = Math.max(this.frames[0].t, g.now - KC.before);
    const proxies = g.entities.map((e) => {
      const p = Object.create(e);
      p.real = e;
      p.pos = new THREE.Vector3(); p.vel = new THREE.Vector3();
      p.punchP = 0; p.punchY = 0; p.reloadEnd = 0; p.switchEnd = 0; p.inspectAt = 0; p.throwAt = 0; p.planting = 0; p.defusing = 0;
      p.blindUntil = 0;
      p._w = null; p._sil = false;
      p.curId = () => p._w || 'knife';
      p.curDef = () => WEAPONS[p._w] || WEAPONS.knife;
      p.curGun = () => {
        const d = p._w && WEAPONS[p._w];
        if (!d || (d.slot !== 'primary' && d.slot !== 'secondary')) return null;
        const live = [e.primary, e.secondary].find((x) => x && x.id === p._w);
        return { id: p._w, def: d, silenced: p._sil, mag: live ? live.mag : d.mag, reserve: live ? live.reserve : d.reserve };
      };
      return p;
    });
    this.active = {
      killer, victim, ki, proxies, t0, t1: g.now + KC.after, startReal: g.now + KC.delay,
      lastTp: t0, view: proxies[ki], playing: false, wasAlive: g.entities.map(() => null),
      saved: g.entities.map((e) => (e.model && e.model.saveRag ? e.model.saveRag() : null)),
    };
    return true;
  }
  get duration() { return this.active ? this.active.t1 - this.active.t0 : 0; }
  get endsAt() { return this.active ? this.active.startReal + this.duration : 0; }
  get playing() { return !!(this.active && this.active.playing); }
  view() { return this.active && this.active.playing ? this.active.view : null; }

  stop() {
    const k = this.active;
    if (!k) return;
    this.active = null;
    // echte Todesposen wiederherstellen (Leichen liegen schon)
    this.g.entities.forEach((e, i) => {
      if (e.alive || !e.model) return;
      if (k.saved[i] && e.model.loadRag) e.model.loadRag(k.saved[i]);
      else e.model.deathT = 1;
    });
    this.g.onKillcamEnd && this.g.onKillcamEnd();
  }

  // Wird vor dem Rendern aufgerufen: setzt die Stellvertreter auf den Stand des Wiedergabezeitpunkts
  update() {
    const k = this.active, g = this.g;
    if (!k) return;
    if (g.now < k.startReal) return;
    const tp = k.t0 + (g.now - k.startReal);
    if (tp >= k.t1) { this.stop(); return; }
    if (!k.playing) {
      k.playing = true;
      // Figuren, die schon zu Beginn liegen, liegen sofort; alle anderen starten stehend
      const f0 = this.frameAt(k.t0);
      g.entities.forEach((e, i) => {
        const s = f0.a.ents[i];
        if (e.model) e.model.deathT = s && !s.a ? 1 : 0;
        k.wasAlive[i] = s ? s.a : true;
      });
    }
    const { a, b, f } = this.frameAt(tp);
    g.entities.forEach((e, i) => {
      const p = k.proxies[i], s0 = a.ents[i], s1 = (b || a).ents[i];
      if (!s0) return;
      const s = f > 0.5 ? s1 : s0;
      p.pos.set(s0.x + (s1.x - s0.x) * f, s0.y + (s1.y - s0.y) * f, s0.z + (s1.z - s0.z) * f);
      p.vel.set(s0.vx + (s1.vx - s0.vx) * f, 0, s0.vz + (s1.vz - s0.vz) * f);
      p.yaw = lerpA(s0.yaw, s1.yaw, f); p.pitch = s0.pitch + (s1.pitch - s0.pitch) * f;
      p.crouchAmt = s0.c + (s1.c - s0.c) * f;
      p.onGround = s.og; p.zoom = s.zoom;
      p._w = s.w || s0.w; p._sil = s.sil;
      p.deathDir = s.dd; p.deathHead = s.dh; p.deathVel = s.dv;
      // Übergang lebend → tot: Sterben neu abspielen
      if (k.wasAlive[i] && !s.a && e.model) e.model.deathT = 0;
      k.wasAlive[i] = s.a;
      p.alive = s.a;
      p.hp = s.a ? Math.max(1, e.hp) : 0;
    });
    // Ereignisse im Zeitfenster abspielen
    const kp = k.proxies[k.ki];
    for (const ev of this.events) {
      if (ev.t <= k.lastTp || ev.t > tp) continue;
      if (ev.kind === 'shot') {
        const own = ev.id === k.ki;
        if (own) { g.viewmodel.fire(); Sound.shot(ev.snd, null, ev.sil); }
        else {
          const m = g.entities[ev.id] && g.entities[ev.id].model;
          if (m && !ev.sil) { m.fire(); g.effects.muzzle(m.muzzleWorld(new THREE.Vector3())); }
          Sound.shot(ev.snd, ev.a, ev.sil, false);
        }
      } else if (ev.kind === 'tracer') g.effects.tracer(ev.a, ev.b);
      else if (ev.kind === 'blood') g.effects.blood(ev.pos.x, ev.pos.y, ev.pos.z, ev.dir, ev.head);
    }
    k.lastTp = tp;
    void kp;
  }

  frameAt(t) {
    const fr = this.frames;
    let i = 0;
    while (i < fr.length - 1 && fr[i + 1].t <= t) i++;
    const a = fr[i], b = fr[i + 1] || null;
    const f = b ? Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t))) : 0;
    return { a, b, f };
  }

  proxy(e) {
    const k = this.active;
    if (!k || !k.playing) return e;
    return k.proxies[this.g.entities.indexOf(e)] || e;
  }
}
