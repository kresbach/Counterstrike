// Team-Taktik der Bots: gemeinsamer Angriff der Terroristen (sammeln → Rauch/Blend → stürmen),
// Feindmeldungen und Rotation der Antiterroreinheit, gemeinsames Zurückerobern nach dem Legen.
import * as THREE from 'three';
import { SITES, T_ROUTES, CT_HOLDS, lineOfSight, walkable } from './map.js';
import { CELL } from './config.js';

const SITE_R = 24; // Meldungen in diesem Umkreis zählen für einen Bombenplatz
const v3 = (p, y = 1.5) => new THREE.Vector3(p.x, y, p.z);

// Punkt auf der Strecke a→b, der auf begehbarem Boden liegt (für Rauchziele)
function freePointOn(a, b, ts) {
  for (const t of ts) {
    const x = a.x + (b.x - a.x) * t, z = a.z + (b.z - a.z) * t;
    if (walkable(Math.floor(x / CELL), Math.floor(z / CELL))) return { x, z };
  }
  return null;
}

export class Tactics {
  constructor(game) { this.g = game; this.cfg = { exec: true, retakeWait: true, rotate: true }; this.reset(); }

  reset() {
    this.T = null;
    this.CT = { sightings: [], rotatedTo: null, smoked: false, calls: new Map() };
  }

  // ---------- Terroristen ----------
  planT(site, routeIdx) {
    const routes = T_ROUTES[site];
    const entries = [...new Set(routeIdx)].map((i) => {
      const r = routes[i];
      return { route: i, entry: r[r.length - 1], stage: r.length >= 3 ? r[r.length - 2] : null };
    });
    const smokeTargets = [], flashTargets = [];
    for (const en of entries) {
      const E = en.entry;
      // Verteidigerpositionen, die den Eingang einsehen: Rauch zwischen Verteidiger und Eingang
      const cands = [];
      for (const [hp] of CT_HOLDS[site] || []) {
        const d = Math.hypot(hp.x - E.x, hp.z - E.z);
        if (d < 6 || d > 40) continue;
        if (!lineOfSight(v3(hp), v3(E))) continue;
        const p = freePointOn(E, hp, [0.4, 0.5, 0.3, 0.6, 0.25]);
        if (p) cands.push({ p, d });
      }
      cands.sort((a, b) => a.d - b.d);
      for (const c of cands) {
        if (smokeTargets.some((s) => Math.hypot(s.x - c.p.x, s.z - c.p.z) < 6)) continue;
        smokeTargets.push({ ...c.p, entry: en.route });
        if (smokeTargets.filter((s) => s.entry === en.route).length >= 2) break;
      }
      // Blendgranate: ein Stück hinter den Eingang Richtung Platz
      const P = SITES[site].plant;
      const dl = Math.hypot(P.x - E.x, P.z - E.z) || 1;
      flashTargets.push({ x: E.x + ((P.x - E.x) / dl) * Math.min(6, dl), z: E.z + ((P.z - E.z) / dl) * Math.min(6, dl), entry: en.route });
    }
    this.T = { site, phase: 'move', staged: new Set(), firstArrive: 0, goAt: 0, smokeTargets, flashTargets, announced: false };
  }

  arrive(e) {
    const T = this.T;
    if (!T || T.phase !== 'move') return;
    if (!T.staged.size) { T.firstArrive = this.g.now; this.radio(e, `Sammeln vor ${T.site} – warten auf das Team.`); }
    T.staged.add(e);
  }
  goT() { const T = this.T; return !this.cfg.exec || !T || (T.phase === 'execute' && this.g.now >= T.goAt); }

  startExecute() {
    const g = this.g, T = this.T;
    T.phase = 'execute';
    const staged = [...T.staged].filter((e) => e.alive);
    let smokes = 0;
    const used = new Set();
    for (const s of T.smokeTargets) {
      const thrower = staged.filter((e) => !used.has(e) && e.nades.smoke > 0)
        .sort((a, b) => Math.hypot(a.pos.x - s.x, a.pos.z - s.z) - Math.hypot(b.pos.x - s.x, b.pos.z - s.z))[0];
      if (!thrower) break;
      const plan = g.planThrow(thrower, s, 'smoke');
      if (!plan || plan.err > 4) continue;
      thrower.brain.setThrow('smoke', plan, 0);
      used.add(thrower); smokes++;
    }
    let flash = 0;
    for (const f of T.flashTargets) {
      const thrower = staged.find((e) => !used.has(e) && e.nades.flash > 0);
      if (!thrower) break;
      const plan = g.planThrow(thrower, f, 'flash');
      if (!plan || plan.err > 6) continue;
      thrower.brain.setThrow('flash', plan, smokes ? 1.4 : 0.2);
      used.add(thrower); flash++;
    }
    T.goAt = g.now + (smokes ? 2.6 : flash ? 1.6 : 0.4);
    const lead = staged[0];
    if (lead) this.radio(lead, smokes ? `Rauch auf ${T.site} – dann rein!` : flash ? `Blendgranate – rein auf ${T.site}!` : `Los, los, los – ${T.site}!`);
  }

  // ---------- Antiterror ----------
  report(viewer, enemy) {
    if (viewer.team !== 'CT') return;
    const now = this.g.now;
    this.CT.sightings.push({ pos: enemy.pos.clone(), t: now, carrier: enemy.hasBomb, id: enemy.id });
    if (this.CT.sightings.length > 40) this.CT.sightings.splice(0, 10);
    const site = this.nearSite(enemy.pos);
    const key = site || 'X';
    if (now - (this.CT.calls.get(key) || -99) > 8) {
      this.CT.calls.set(key, now);
      this.radio(viewer, site ? `Gegner bei ${site}!` : `Feindkontakt – ${this.g.locationName(enemy.pos)}.`);
    }
  }
  nearSite(p) {
    let best = null, bd = SITE_R;
    for (const k of ['A', 'B']) { const c = SITES[k].center; const d = Math.hypot(p.x - c.x, p.z - c.z); if (d < bd) { bd = d; best = k; } }
    return best;
  }

  update() {
    const g = this.g, now = g.now;
    if (g.phase !== 'live') return;
    // Terroristen: Angriff auslösen
    const T = this.T;
    if (T && T.phase === 'move' && this.cfg.exec) {
      const onPlan = g.entities.filter((e) => e.isBot && e.alive && e.team === 'T' && e.brain.waypoints.some((w) => w.stage));
      const staged = [...T.staged].filter((e) => e.alive).length;
      const need = Math.max(1, Math.ceil((onPlan.length + staged) * 0.75));
      const inFight = [...T.staged].some((e) => e.alive && e.brain.target);
      if (staged && (staged >= need || now - T.firstArrive > 9 || g.roundTimeLeft() < 50 || inFight)) this.startExecute();
      else if (!staged && g.roundTimeLeft() < 45) T.phase = 'execute';
    }
    // Antiterror: rotieren, wenn ein Platz angegriffen wird
    const C = this.CT;
    if (this.cfg.rotate && !C.rotatedTo && g.bomb.state !== 'planted') {
      const recent = C.sightings.filter((s) => now - s.t < 5);
      for (const site of ['A', 'B']) {
        const here = recent.filter((s) => this.nearSite(s.pos) === site);
        const ids = new Set(here.map((s) => s.id));
        // ein gefallener Kamerad am Platz zählt wie eine zweite Sichtung
        const lost = here.length && g.entities.some((e) => e.team === 'CT' && !e.alive && this.nearSite(e.pos) === site);
        if (ids.size >= 2 || lost || here.some((s) => s.carrier)) { this.rotate(site, here); break; }
      }
    }
  }

  rotate(site, sightings) {
    const g = this.g, C = this.CT;
    C.rotatedTo = site;
    const cts = g.entities.filter((e) => e.isBot && e.alive && e.team === 'CT');
    const away = cts.filter((e) => e.brain.hold && e.brain.hold.site !== site && !e.brain.target);
    // pro anderem Platz bleibt einer als Anker
    const keep = new Set();
    for (const e of away) if (e.brain.hold.site !== 'MID' && ![...keep].some((k) => k.brain.hold.site === e.brain.hold.site)) keep.add(e);
    let n = 0;
    for (const e of away) if (!keep.has(e)) { e.brain.pickHold(CT_HOLDS[site], site); n++; }
    const caller = cts.find((e) => e.brain.hold && e.brain.hold.site === site) || cts[0];
    if (caller && n) this.radio(caller, `Sie kommen auf ${site} – rotiert zu mir!`);
    // Verteidigungsrauch auf den Eingang, aus dem sie kommen
    const mean = sightings.reduce((a, s) => ({ x: a.x + s.pos.x / sightings.length, z: a.z + s.pos.z / sightings.length }), { x: 0, z: 0 });
    const entries = T_ROUTES[site].map((r) => r[r.length - 1]);
    const entry = entries.sort((a, b) => Math.hypot(a.x - mean.x, a.z - mean.z) - Math.hypot(b.x - mean.x, b.z - mean.z))[0];
    const smoker = cts.filter((e) => e.nades.smoke > 0 && !e.brain.target && Math.hypot(e.pos.x - entry.x, e.pos.z - entry.z) < 30)[0];
    // HE auf die gemeldete Gruppe
    const he = cts.filter((e) => e !== smoker && e.nades.he > 0 && !e.brain.target && !e.brain.throwPlan && Math.hypot(e.pos.x - mean.x, e.pos.z - mean.z) < 26)[0];
    if (he) {
      const plan = g.planThrow(he, mean, 'he');
      if (plan && plan.err < 4) he.brain.setThrow('he', plan, 0);
    }
    if (smoker && !C.smoked) {
      const plan = g.planThrow(smoker, entry, 'smoke');
      if (plan && plan.err < 4) { smoker.brain.setThrow('smoke', plan, 0); C.smoked = true; }
    }
  }

  radio(e, text) {
    const g = this.g;
    if (!e || e.team !== g.player.team) return;
    g.hud.radio(e.name, text, e.team);
  }
}
