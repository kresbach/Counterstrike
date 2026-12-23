// Bot-KI: Wahrnehmung, Zielen, Kampf, Ziele (Bombe legen/entschärfen), Wegfindung.
import * as THREE from 'three';
import { DIFFICULTY, CELL } from './config.js';
import { findPath, SITES, siteAt, T_HOLDS, CT_HOLDS, lineOfSight, walkLineClear, roofAt, MAP } from './map.js';

const tmp = new THREE.Vector3();
const wrap = (a) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };
const rand = (a, b) => a + Math.random() * (b - a);

export class BotBrain {
  constructor(ent, game, skill) {
    this.e = ent; this.g = game;
    this.setSkill(skill);
    this.reset();
  }
  setSkill(skill) { this.sk = DIFFICULTY[skill] || DIFFICULTY.normal; }
  reset() {
    this.path = null; this.pathIdx = 0; this.pathGoal = null; this.repathAt = 0;
    this.waypoints = []; this.hold = null; this.holdReached = false;
    this.target = null; this.reactAt = 0; this.spotTime = 0; this.lastSeen = null; this.lastSeenTime = -10;
    this.aimErr = new THREE.Vector3(); this.aimHead = false;
    this.strafeDir = 1; this.strafeUntil = 0; this.crouchUntil = 0;
    this.pauseUntil = 0; this.burstLen = 3; this.semiToggle = false;
    this.thinkAt = 0; this.lookAt = null; this.lookUntil = 0; this.heard = null;
    this.stuckCheck = 0; this.stuckPos = new THREE.Vector3(); this.unstickUntil = 0;
    this.throwPlan = null; this.order = null; this.startDelay = 0; this.role = null; this.site = null; this.routeIdx = null; this.holdKey = null; this.retakeSmoked = false; this.retakeWait = 0; this.dodgeUntil = 0;
    this.glanceAt = 0; this.glanceYaw = 0;
    this.moveDir = null;
    this.mv = null; this.sv = 0; this.speedK = 1; this.dt = 1 / 60;
    this.walkGlanceAt = 0; this.walkGlance = 0; this.walkGlanceUntil = 0;
    this.dm = false; this.dmGoal = null; this.dmGoalUntil = 0;
  }

  // Vom Spiel zu Rundenbeginn gesetzt
  plan(p) {
    this.reset();
    Object.assign(this, p);
  }

  onDamaged(attacker) {
    if (!attacker || this.target) return;
    this.lookAt = attacker.eye(new THREE.Vector3());
    this.lookUntil = this.g.now + 1.5;
    this.lastSeen = attacker.pos.clone(); this.lastSeenTime = this.g.now - 1;
  }
  hear(pos) {
    if (this.target) return;
    this.heard = { pos: pos.clone(), t: this.g.now };
    if (Math.random() < this.sk.hear) { this.lookAt = new THREE.Vector3(pos.x, pos.y + 1.4, pos.z); this.lookUntil = this.g.now + rand(1, 2.2); }
  }

  update(dt) {
    const e = this.e, g = this.g, now = g.now;
    const inp = e.input;
    if (!e.alive) return;
    this.dt = dt;
    inp.fire = false; inp.alt = false; inp.use = false; inp.jump = false; inp.walk = false;
    if (now >= this.thinkAt) { this.think(); this.thinkAt = now + rand(0.08, 0.16); }

    const blind = now < e.blindUntil && e.blindStrength > 0.4;
    let aimPoint = null;
    let moving = true;

    // --------- Kampf ---------
    const dodging = now < (this.dodgeUntil || 0);
    if (dodging && !blind && this.lookAt) { inp.f = 0; inp.s = 0; this.turnTo(this.lookAt, dt, true); return; }
    if (this.target && this.target.alive && this.targetVisible && !blind) {
      const t = this.target;
      const dist = e.pos.distanceTo(t.pos);
      const H = t.height();
      aimPoint = new THREE.Vector3(t.pos.x, t.pos.y + (this.aimHead ? H - 0.14 : H * 0.62), t.pos.z);
      // Zielfehler, der mit der Zeit kleiner wird
      const decay = Math.exp(-(now - this.spotTime) / 0.7);
      aimPoint.addScaledVector(this.aimErr, dist * (0.25 + decay));
      // Vorhalten (Bewegung des Ziels)
      aimPoint.addScaledVector(t.vel, 0.05);
      const def = e.curDef();
      // Waffe wählen
      if (e.cur !== 'primary' && e.cur !== 'secondary' && e.cur !== 'knife') e.select(e.bestSlot());
      const gun = e.curGun();
      if (e.cur === 'primary' && gun && gun.mag === 0 && gun.reserve === 0 && e.secondary) e.select('secondary');
      else if (e.cur === 'primary' && gun && gun.mag === 0 && dist < 12 && e.secondary && e.secondary.mag > 0 && Math.random() < 0.5) e.select('secondary');
      else if (e.cur === 'knife' && e.bestSlot() !== 'knife') e.select(e.bestSlot());
      // Zoomen
      if (def.zoom && def.type === 'sniper' && e.zoom === 0 && !e.rezoomAt && dist > 6 && now >= e.switchEnd) inp.alt = true;
      // Schießen?
      const ang = this.angleTo(aimPoint);
      const tol = Math.max(0.012, Math.atan2(0.28, dist)) * (def.type === 'shotgun' ? 2.5 : 1.3);
      const ready = now >= this.reactAt && now >= e.switchEnd;
      if (ready && ang < tol) {
        if (def.type === 'knife') { if (dist < 1.8) inp.fire = true; }
        else if (def.auto) {
          if (now >= this.pauseUntil) {
            if (e.spray < this.burstLen) inp.fire = true;
            else {
              this.pauseUntil = now + (dist > 22 ? rand(0.3, 0.5) : dist > 10 ? rand(0.18, 0.3) : 0.05) / this.sk.burst;
              this.burstLen = Math.round((dist > 22 ? rand(2, 4) : dist > 10 ? rand(4, 8) : 30) * this.sk.burst);
            }
          }
        } else {
          this.semiToggle = !this.semiToggle;
          const wait = def.type === 'sniper' ? Math.hypot(e.vel.x, e.vel.z) < 1.2 : true;
          inp.fire = this.semiToggle && wait && (def.type !== 'pistol' || dist < 12 || e.spray < 2 || now - e.lastShot > 0.3);
        }
      }
      // Bewegung im Kampf
      inp.f = 0; inp.s = 0; moving = false;
      if (def.type === 'knife' || (def.type === 'shotgun' && dist > 7)) {
        this.moveToward(t.pos); moving = true;
      } else if (def.type === 'sniper' || (def.type === 'rifle' || def.type === 'mg') && dist > 18 && this.sk !== DIFFICULTY.leicht) {
        if (dist > 25 && now < this.crouchUntil) inp.crouch = true;
        else if (dist > 25 && Math.random() < 0.01) this.crouchUntil = now + rand(1, 3);
      } else {
        if (now > this.strafeUntil) {
          // menschlicher: mal stehen bleiben, mal längere Seitschritte
          const r = Math.random();
          this.strafeDir = r < 0.2 ? 0 : (Math.random() < 0.5 ? -1 : 1);
          this.strafeUntil = now + rand(0.45, 1.2);
        }
        const want = this.sk.strafe ? this.strafeDir : 0;
        this.sv += (want - this.sv) * Math.min(1, dt * 5);
        inp.s = this.sv;
        // Gegenlenken: beim Feuern auf Distanz kurz stillstehen (präziser, wie echte Spieler)
        if (inp.fire && dist > 8 && this.sk !== DIFFICULTY.leicht && def.type !== 'shotgun') inp.s *= 0.15;
        if (this.sk === DIFFICULTY.leicht) inp.f = 0.5;
        inp.crouch = false;
      }
    } else {
      inp.crouch = false;
      // Kein sichtbares Ziel
      if (this.throwPlan) {
        aimPoint = this.updateThrow();
      } else if (now < this.lookUntil && this.lookAt) {
        aimPoint = this.lookAt;
      }
      // Nachladen in Ruhe
      const gun = e.curGun();
      if (gun && gun.mag < gun.def.mag * 0.4 && gun.reserve > 0 && !e.reloadEnd && now - this.lastSeenTime > 2) inp.reload = true;
      if (e.cur === 'knife' && e.bestSlot() !== 'knife' && !this.throwPlan) e.select(e.bestSlot());
      this.objective(dt);
      if (this.throwPlan) { inp.f = 0; inp.s = 0; }
      if (!aimPoint) aimPoint = this.idleLook();
    }

    if (blind) { inp.f = Math.sin(now * 3) > 0 ? -0.5 : 0.3; inp.s = Math.sin(now * 2) > 0 ? 1 : -1; inp.fire = this.target && Math.random() < 0.1; }

    // --------- Zielen ---------
    if (aimPoint) this.turnTo(aimPoint, dt, !!(this.target && this.targetVisible));
    if (moving) this.avoidTeammates();
  }

  angleTo(p) {
    const e = this.e;
    const eye = e.eye(tmp);
    const dx = p.x - eye.x, dy = p.y - eye.y, dz = p.z - eye.z;
    const wantYaw = Math.atan2(-dx, -dz), wantPitch = Math.atan2(dy, Math.hypot(dx, dz));
    const dy1 = wrap(wantYaw - (e.yaw + e.punchY)), dp1 = wantPitch - (e.pitch + e.punchP);
    return Math.hypot(dy1, dp1);
  }
  turnTo(p, dt, combat = true) {
    const e = this.e;
    const eye = e.eye(tmp);
    const dx = p.x - eye.x, dy = p.y - eye.y, dz = p.z - eye.z;
    let wantYaw = Math.atan2(-dx, -dz), wantPitch = Math.atan2(dy, Math.hypot(dx, dz));
    // Rückstoßkompensation
    wantYaw -= e.punchY * this.sk.comp; wantPitch -= e.punchP * this.sk.comp;
    const dyaw = wrap(wantYaw - e.yaw), dp = wantPitch - e.pitch;
    // im Kampf schnell, sonst ruhige, weich auslaufende Kopfbewegungen
    const k = Math.min(1, dt * (combat ? this.sk.turn : 4.5));
    const maxStep = dt * (combat ? 14 : 4.2);
    e.yaw = wrap(e.yaw + Math.max(-maxStep, Math.min(maxStep, dyaw * k)));
    e.pitch = Math.max(-1.45, Math.min(1.45, e.pitch + Math.max(-maxStep, Math.min(maxStep, dp * k))));
  }

  idleLook() {
    const e = this.e, now = this.g.now;
    if (this.hold && this.holdReached) {
      const l = this.hold.look;
      if (now > this.glanceAt) { this.glanceYaw = rand(-0.5, 0.5); this.glanceAt = now + rand(1.5, 4); }
      const base = new THREE.Vector3(l.x, 1.5, l.z);
      const eye = e.eye(new THREE.Vector3());
      const dir = base.sub(eye); dir.y = 0;
      dir.applyAxisAngle(new THREE.Vector3(0, 1, 0), this.glanceYaw * 0.6);
      return eye.add(dir).setY(1.5 + e.pos.y * 0.5);
    }
    if (this.mv && this.wantsMove) {
      // in Laufrichtung schauen, ab und zu kurz zur Seite (Ecken checken)
      if (now > this.walkGlanceAt) {
        this.walkGlance = rand(-0.9, 0.9); this.walkGlanceUntil = now + rand(0.5, 1.1); this.walkGlanceAt = now + rand(2.5, 5);
      }
      const gl = now < this.walkGlanceUntil ? this.walkGlance : 0;
      const c = Math.cos(gl), s = Math.sin(gl);
      const dx = this.mv.x * c - this.mv.z * s, dz = this.mv.x * s + this.mv.z * c;
      return new THREE.Vector3(e.pos.x + dx * 8, e.pos.y + 1.5, e.pos.z + dz * 8);
    }
    return null;
  }

  // ---------- Wahrnehmung & Entscheidungen ----------
  think() {
    const e = this.e, g = this.g, now = g.now;
    // Sichtbare Gegner
    let best = null, bestD = Infinity;
    for (const o of g.entities) {
      if (!o.alive || o.team === e.team) continue;
      if (!g.canSee(e, o, this.sk.fov)) continue;
      const d = e.pos.distanceTo(o.pos);
      if (d < bestD) { best = o; bestD = d; }
    }
    if (best) {
      g.spotted.set(best.id, now);
      if (best !== this.target || !this.targetVisible) {
        if (best !== this.target || now - this.lastSeenTime > 1.2) {
          // Wer als Verteidiger seinen Posten hält, ist auf den Winkel vorbereitet (Stärke je Karte: Balance)
          const h = e.team === 'CT' && g.bomb.state !== 'planted' && this.hold && Math.hypot(e.pos.x - this.hold.pos.x, e.pos.z - this.hold.pos.z) < 8;
          this.reactAt = now + this.sk.reaction * rand(0.75, 1.35) * (h ? MAP.guard || 1 : 1) + Math.min(0.3, bestD / 150);
          this.spotTime = now;
          this.aimHead = Math.random() < this.sk.head;
          const er = this.sk.error * (h ? 0.5 + (MAP.guard || 1) / 2 : 1);
          this.aimErr.set(rand(-er, er), rand(-er * 0.6, er * 0.6), rand(-er, er));
          this.burstLen = bestD > 22 ? 3 : bestD > 10 ? 6 : 30;
        }
      }
      if (best !== this.target || now - this.lastSeenTime > 3) g.tactics.report(e, best);
      this.target = best; this.targetVisible = true;
      this.lastSeen = best.pos.clone(); this.lastSeenTime = now;
      this.throwPlan = null;
    } else {
      this.targetVisible = false;
      if (this.target && (!this.target.alive || now - this.lastSeenTime > 2.5)) this.target = null;
      if (this.target && this.lastSeen && now - this.lastSeenTime < 0.6) {
        this.lookAt = this.lastSeen.clone().setY(this.lastSeen.y + 1.5); this.lookUntil = now + 1.5;
      }
      // Granate auf zuletzt gesehene Position
      if (!this.throwPlan && this.lastSeen && now - this.lastSeenTime > 0.8 && now - this.lastSeenTime < 4 && Math.random() < 0.13 * this.sk.nade) {
        const d = e.pos.distanceTo(this.lastSeen);
        const type = e.nades.he > 0 ? 'he' : e.nades.flash > 0 && d > 8 ? 'flash' : null;
        if (type && d > 6 && d < 28) {
          // spontane Würfe streuen je nach Können (geplante Team-Würfe sind genauer)
          const sc = 1.2 + this.sk.error * 45;
          const tgt = { x: this.lastSeen.x + rand(-sc, sc), z: this.lastSeen.z + rand(-sc, sc) };
          const plan = g.planThrow(e, tgt, type);
          if (plan && plan.err < (type === 'flash' ? 6 : 3.5)) this.setThrow(type, plan, 0);
        }
      }
    }
    // Feststecken?
    if (now > this.stuckCheck) {
      const moved = Math.hypot(e.pos.x - this.stuckPos.x, e.pos.z - this.stuckPos.z);
      if (this.wantsMove && moved < 0.35 && !e.frozen && !e.onLadder) {
        this.unstickUntil = now + 0.6; this.strafeDir = Math.random() < 0.5 ? -1 : 1;
        this.path = null;
        if (Math.random() < 0.5) e.input.jump = true;
      }
      this.stuckPos.copy(e.pos); this.stuckCheck = now + 1.0;
    }
  }

  // Wurf mit vorab berechnetem Winkel (siehe Game.planThrow)
  setThrow(type, plan, delay = 0) {
    const now = this.g.now;
    this.throwPlan = { type, yaw: plan.yaw, pitch: plan.pitch, notBefore: now + delay, until: now + delay + 4, fired: false };
  }
  updateThrow() {
    const e = this.e, now = this.g.now, p = this.throwPlan;
    const eye = e.eye(new THREE.Vector3());
    const aim = eye.clone().add(new THREE.Vector3(-Math.sin(p.yaw) * Math.cos(p.pitch), Math.sin(p.pitch), -Math.cos(p.yaw) * Math.cos(p.pitch)).multiplyScalar(10));
    if (p.fired) { if (!e.pendingThrow) this.throwPlan = null; return aim; }
    if (now > p.until || e.nades[p.type] <= 0) { this.throwPlan = null; return null; }
    if (e.cur !== p.type) { e.select(p.type); return aim; }
    if (now >= p.notBefore && now >= e.switchEnd && this.angleTo(aim) < 0.025 && Math.hypot(e.vel.x, e.vel.z) < 0.8 && !e.pendingThrow) {
      e.input.fire = true;
      p.fired = true;
    }
    return aim;
  }

  objective() {
    const e = this.e, g = this.g, now = g.now;
    const inp = e.input;
    this.wantsMove = false;
    if (e.frozen || now < this.startDelay) { inp.f = 0; inp.s = 0; return; }
    const bomb = g.bomb;
    // Funkbefehl des Spielers (Folgen / Stellung halten) hat Vorrang, außer beim Entschärfen
    const o = this.order;
    if (o && (now > o.until || (o.who && !o.who.alive) || g.defuserBot === e || (e.hasBomb && bomb.state !== 'planted' && siteAt(e.pos.x, e.pos.z)))) this.order = null;
    else if (o && o.type === 'stay') { inp.f = 0; inp.s = 0; inp.walk = true; return; }
    else if (o && o.type === 'follow') {
      const L = o.who;
      const d = Math.hypot(e.pos.x - L.pos.x, e.pos.z - L.pos.z);
      // seitlich versetzt hinterher, damit nicht alle auf einem Punkt stehen
      const side = (e.id % 2 ? 1 : -1) * 1.4, back = o.guard ? 1.2 : 2.4;
      const fx = -Math.sin(L.yaw), fz = -Math.cos(L.yaw);
      const goalF = { x: L.pos.x - fx * back + fz * side, z: L.pos.z - fz * back - fx * side };
      if (d < (o.guard ? 2.6 : 3.6)) {
        inp.f = 0; inp.s = 0; inp.walk = true;
        // Deckung: in Blickrichtung des Spielers sichern, sonst nach hinten
        const s = o.guard ? 1 : -1;
        this.lookAt = new THREE.Vector3(e.pos.x + fx * 10 * s, e.pos.y + 1.5, e.pos.z + fz * 10 * s); this.lookUntil = now + 0.3;
        return;
      }
      this.wantsMove = true;
      this.navigate(goalF);
      if (d < 6 && L.input && L.input.walk) inp.walk = true;
      return;
    }
    // Team-Deathmatch: Geräuschen und zuletzt gesehenen Gegnern nachgehen, sonst in die Nähe eines Gegners
    if (this.dm) {
      const dg = this.dmGoal;
      if (!dg || now > this.dmGoalUntil || Math.hypot(e.pos.x - dg.x, e.pos.z - dg.z) < 2) {
        let p = null;
        if (this.heard && now - this.heard.t < 6) { p = this.heard.pos; this.heard = null; }
        else if (this.lastSeen && now - this.lastSeenTime < 8 && (!dg || Math.hypot(this.lastSeen.x - dg.x, this.lastSeen.z - dg.z) > 2)) p = this.lastSeen;
        const spots = g.dmSpots || [];
        if (!p && spots.length) {
          const foes = g.entities.filter((o) => o.alive && o.team !== e.team);
          const f = foes.length && Math.random() < 0.75 ? foes[Math.floor(Math.random() * foes.length)] : null;
          let best = null, bd = Infinity;
          for (let i = 0; i < 12; i++) {
            const s = spots[Math.floor(Math.random() * spots.length)];
            const d = f ? Math.hypot(s.x - f.pos.x, s.z - f.pos.z) : -Math.hypot(s.x - e.pos.x, s.z - e.pos.z);
            if (d < bd) { bd = d; best = s; }
          }
          p = best;
        }
        if (!p) { inp.f = 0; inp.s = 0; return; }
        this.dmGoal = { x: p.x, z: p.z }; this.dmGoalUntil = now + rand(5, 9);
        this.path = null;
      }
      this.wantsMove = true;
      this.navigate(this.dmGoal);
      return;
    }
    let goal = null;
    let stopDist = 0.5;
    if (e.team === 'T') {
      if (bomb.state === 'planted') {
        if (!this.hold || this.hold.site !== bomb.site) this.pickHold(T_HOLDS[bomb.site], bomb.site);
        goal = this.hold.pos;
        // wird entschärft: zur Bombe drängen
        if (bomb.defuser && Math.hypot(e.pos.x - bomb.pos.x, e.pos.z - bomb.pos.z) < 30) { goal = bomb.pos; stopDist = 3; }
      } else if (e.hasBomb) {
        const site = SITES[this.site || 'A'];
        if (this.waypoints.length) goal = this.waypoints[0];
        else {
          goal = site.plant;
          const d = Math.hypot(e.pos.x - site.plant.x, e.pos.z - site.plant.z);
          if (d < 1.2 && siteAt(e.pos.x, e.pos.z)) {
            inp.f = 0; inp.s = 0; inp.use = true; inp.crouch = true; return;
          }
        }
      } else if (bomb.state === 'dropped' && g.bombFetcher === e) {
        goal = bomb.pos; stopDist = 0.2;
      } else {
        if (this.waypoints.length) goal = this.waypoints[0];
        else {
          if (!this.hold) this.pickHold(T_HOLDS[this.site || 'A'], this.site);
          goal = this.hold.pos;
        }
      }
    } else {
      if (bomb.state === 'planted') {
        const d = Math.hypot(e.pos.x - bomb.pos.x, e.pos.z - bomb.pos.z) + (Math.abs(e.pos.y - bomb.pos.y) > 1.9 ? 4 : 0);
        if (g.defuserBot === e || !g.defuserBot) {
          g.defuserBot = e;
          goal = bomb.pos; stopDist = 0.4;
          const tAlive = g.entities.some((o) => o.alive && o.team === 'T');
          const mates = g.entities.filter((o) => o !== e && o.alive && o.team === 'CT');
          const left = bomb.explodeAt - now;
          // Rauch auf die Bombe als Deckung fürs Entschärfen
          if (tAlive && !this.retakeSmoked && d < 18 && d > 6 && e.nades.smoke > 0 && left > 12) {
            this.retakeSmoked = true;
            const plan = g.planThrow(e, bomb.pos, 'smoke');
            if (plan && plan.err < 3.5) { this.setThrow('smoke', plan, 0); g.tactics.radio(e, 'Rauch auf die Bombe – ich entschärfe!'); inp.f = 0; inp.s = 0; return; }
          }
          // auf Unterstützung warten, solange Zeit ist
          if (g.tactics.cfg.retakeWait && tAlive && d < 14 && d > 2 && left > (e.hasKit ? 12 : 17) && mates.length && !mates.some((o) => Math.hypot(o.pos.x - bomb.pos.x, o.pos.z - bomb.pos.z) < 16)) {
            if (!this.retakeWait) { this.retakeWait = now; g.tactics.radio(e, `Bombe auf ${bomb.site} – sammeln zum Zurückholen!`); }
            if (now - this.retakeWait < 7) { inp.f = 0; inp.s = 0; inp.walk = true; return; }
          }
          if (d < 1.1) { inp.f = 0; inp.s = 0; inp.use = true; inp.crouch = true; return; }
        } else {
          if (!this.hold || this.hold.site !== bomb.site) this.pickHold(CT_HOLDS[bomb.site], bomb.site);
          goal = this.hold.pos;
        }
      } else if (bomb.state === 'dropped' && this.heardBombSite) {
        goal = bomb.pos;
      } else {
        if (!this.hold) this.pickHold(CT_HOLDS[this.site || 'A'], this.site);
        goal = this.hold.pos;
      }
    }
    // Spätphase: Ts stürmen den Platz
    if (e.team === 'T' && bomb.state !== 'planted' && g.roundTimeLeft() < 35 && this.waypoints.length > 1) this.waypoints = this.waypoints.slice(-1);

    if (!goal) { inp.f = 0; inp.s = 0; return; }
    // Ziel im anderen Stockwerk zählt nicht als erreicht
    const d = Math.hypot(e.pos.x - goal.x, e.pos.z - goal.z) + (Math.abs(e.pos.y - (goal.y || 0)) > 1.9 && (goal.y > 1.9 || roofAt(Math.floor(e.pos.x / CELL), Math.floor(e.pos.z / CELL))) ? 4 : 0);
    if (this.waypoints.length && goal === this.waypoints[0] && d < 2.2) {
      // Sammelpunkt vor dem Platz: warten, bis das Team bereit ist
      if (goal.stage && !g.tactics.goT()) {
        g.tactics.arrive(e);
        const nx = this.waypoints[1];
        if (nx && !this.throwPlan) { this.lookAt = new THREE.Vector3(nx.x, e.pos.y + 1.5, nx.z); this.lookUntil = now + 0.3; }
        inp.f = 0; inp.s = 0; inp.walk = true; return;
      }
      this.waypoints.shift(); this.path = null; return;
    }
    if (this.hold && goal === this.hold.pos) {
      if (d < 0.6) this.holdReached = true;
      if (this.holdReached && d < 1.5) { inp.f = 0; inp.s = 0; inp.walk = true; return; }
    }
    if (d < stopDist) { inp.f = 0; inp.s = 0; return; }
    this.wantsMove = true;
    this.navigate(goal);
    // die letzten Meter zur Position leise gehen
    if (this.hold && goal === this.hold.pos && d < 5) inp.walk = true;
  }

  pickHold(list, site) {
    const mates = this.g.entities.filter((o) => o !== this.e && o.isBot && o.alive && o.team === this.e.team && o.brain.hold);
    const used = new Set(mates.map((o) => o.brain.hold.pos));
    let options = list.filter((h) => !used.has(h[0]));
    if (!options.length) options = list;
    const h = options[Math.floor(Math.random() * options.length)];
    this.hold = { pos: h[0], look: h[1], site };
    this.holdReached = false;
    this.path = null;
  }

  navigate(goal) {
    const e = this.e, now = this.g.now;
    if (!this.path || !this.pathGoal || Math.hypot(this.pathGoal.x - goal.x, this.pathGoal.z - goal.z) > 0.5 || this.pathGoal.y !== goal.y && Math.abs((this.pathGoal.y || 0) - (goal.y || 0)) > 1.5 || now > this.repathAt) {
      this.path = findPath(e.pos.x, e.pos.z, goal.x, goal.z, e.pos.y, goal.y) || [goal];
      this.pathIdx = 0; this.pathGoal = { x: goal.x, z: goal.z, y: goal.y }; this.repathAt = now + 4;
    }
    let n = this.path[this.pathIdx];
    while (n && Math.hypot(n.x - e.pos.x, n.z - e.pos.z) < 0.7 && !(n.y !== undefined && Math.abs(n.y - e.pos.y) > 1.2) && this.pathIdx < this.path.length - 1) n = this.path[++this.pathIdx];
    if (!n) return;
    // Kurven weich schneiden: Punkt ~2,5 m voraus auf dem Pfad anpeilen, wenn frei begehbar
    let target = n;
    const dn = Math.hypot(n.x - e.pos.x, n.z - e.pos.z);
    const nx = this.path[this.pathIdx + 1];
    this.speedK = 1;
    if (nx && dn < 2.5) {
      const ax = n.x - e.pos.x, az = n.z - e.pos.z, bx = nx.x - n.x, bz = nx.z - n.z;
      const lb = Math.hypot(bx, bz) || 1;
      const rem = 2.5 - dn;
      const la = { y: n.y === nx.y ? n.y : undefined, x: n.x + (bx / lb) * Math.min(rem, lb), z: n.z + (bz / lb) * Math.min(rem, lb) };
      if (walkLineClear(e.pos, la)) target = la;
      // scharfe Ecke: etwas langsamer werden
      const cosA = (ax * bx + az * bz) / ((Math.hypot(ax, az) || 1) * lb);
      if (cosA < 0.3) this.speedK = 0.7;
    }
    this.moveToward(target);
  }

  moveToward(p) {
    const e = this.e, inp = e.input;
    let dx = p.x - e.pos.x, dz = p.z - e.pos.z;
    const l = Math.hypot(dx, dz) || 1;
    dx /= l; dz /= l;
    if (this.g.now < this.unstickUntil) { const t = dx; dx = dx * 0.3 - dz * this.strafeDir; dz = dz * 0.3 + t * this.strafeDir; }
    // Richtung weich nachführen (kein abruptes Abknicken)
    if (!this.mv) this.mv = { x: dx, z: dz };
    const k = Math.min(1, this.dt * 7);
    this.mv.x += (dx - this.mv.x) * k; this.mv.z += (dz - this.mv.z) * k;
    const ml = Math.hypot(this.mv.x, this.mv.z) || 1;
    dx = this.mv.x / ml; dz = this.mv.z / ml;
    this.moveDir = { x: dx, z: dz };
    const sk = this.speedK;
    this.speedK = 1;
    const fx = -Math.sin(e.yaw), fz = -Math.cos(e.yaw);
    const rx = Math.cos(e.yaw), rz = -Math.sin(e.yaw);
    inp.f = (dx * fx + dz * fz) * sk; inp.s = (dx * rx + dz * rz) * sk;
    // geschlossene Tür im Weg: öffnen
    if (this.g.props) this.g.props.botDoorAhead(e, dx, dz);
  }

  avoidTeammates() {
    const e = this.e, inp = e.input;
    for (const o of this.g.entities) {
      if (o === e || !o.alive) continue;
      const dx = e.pos.x - o.pos.x, dz = e.pos.z - o.pos.z;
      const d = Math.hypot(dx, dz);
      if (d < 1.1 && d > 0.001) {
        const fx = -Math.sin(e.yaw), fz = -Math.cos(e.yaw);
        const rx = Math.cos(e.yaw), rz = -Math.sin(e.yaw);
        const k = (1.1 - d) * 1.5;
        inp.f += ((dx / d) * fx + (dz / d) * fz) * k;
        inp.s += ((dx / d) * rx + (dz / d) * rz) * k;
      }
    }
  }
}

export { lineOfSight, CELL };
