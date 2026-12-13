// HUD, Kaufmenü, Punkteliste, Radar.
import { CELL, ROUND } from './config.js';
import { W, H, cellAt, SITES } from './map.js';
import { WEAPONS, EQUIP, BUY_MENU, itemInfo } from './weapons.js';

const $ = (id) => document.getElementById(id);

export class HUD {
  constructor(game) {
    this.g = game;
    this.el = {};
    for (const id of ['hud', 'hpv', 'armv', 'armicon', 'timer', 'money', 'mdelta', 'wname', 'mag', 'res', 'scoreT', 'scoreCT', 'aliveT', 'aliveCT', 'round',
      'killfeed', 'center', 'notice', 'targetname', 'progress', 'progresslabel', 'bombicon', 'buyicon', 'scope', 'blind', 'hurt', 'hitdir', 'spec',
      'buy', 'board', 'radar', 'radarlabel', 'cross', 'c1', 'c2', 'c3', 'c4']) this.el[id] = $(id);
    this.centerUntil = 0; this.noticeUntil = 0; this.moneyDeltaUntil = 0;
    this.buyOpen = false; this.buyCat = -1;
    this.hurtAlpha = 0; this.hitAlpha = 0; this.hitAngle = 0;
    this.radarCtx = this.el.radar.getContext('2d');
    this.buildRadarMap();
    this.feed = [];
  }

  show(v) { this.el.hud.classList.toggle('hidden', !v); }

  buildRadarMap() {
    const s = 4;
    const c = document.createElement('canvas'); c.width = W * s; c.height = H * s;
    const g = c.getContext('2d');
    for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
      const ch = cellAt(x, z);
      g.fillStyle = ch === '#' || ch === 'D' ? 'rgba(0,0,0,0)' : ch === 'C' ? 'rgba(120,100,70,0.9)' : ch === 'c' ? 'rgba(170,145,105,0.9)' : ch === 'p' ? 'rgba(190,175,150,0.95)' : ch === 'g' ? 'rgba(120,135,80,0.9)' : ch === 'w' ? 'rgba(110,95,70,0.9)' : ch === 'b' ? 'rgba(90,100,110,0.9)' : ch === 'S' ? 'rgba(150,135,100,0.9)' : 'rgba(205,185,145,0.85)';
      g.fillRect(x * s, z * s, s, s);
    }
    g.font = 'bold 22px sans-serif'; g.fillStyle = 'rgba(200,40,30,0.9)'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const k of ['A', 'B']) { const st = SITES[k]; g.fillText(k, (st.center.x / CELL) * s, (st.center.z / CELL) * s); }
    this.radarMap = c; this.radarScale = s;
  }

  notice(text, dur = 2.5) { this.el.notice.textContent = text; this.noticeUntil = this.g.now + dur; }
  center(text, color = '#f0e6d0', dur = 3) { this.el.center.textContent = text; this.el.center.style.color = color; this.centerUntil = this.g.now + dur; }
  moneyDelta(v) { this.el.mdelta.textContent = (v >= 0 ? '+$' : '-$') + Math.abs(v); this.el.mdelta.style.color = v >= 0 ? '#8fdc6e' : '#ff6a4a'; this.moneyDeltaUntil = this.g.now + 2.5; }
  hurt(amount, angle) { this.hurtAlpha = Math.min(0.9, this.hurtAlpha + amount / 60); if (angle !== null) { this.hitAlpha = 1; this.hitAngle = angle; } }

  kill(att, vic, weaponName, hs) {
    const d = document.createElement('div');
    const me = this.g.player;
    if (att === me || vic === me) d.className = 'me';
    const tc = (e) => (e.team === 'T' ? 'tc' : 'ctc');
    d.innerHTML = (att && att !== vic ? `<span class="${tc(att)}">${att.name}</span> ` : '') +
      `<span style="opacity:.85">[${weaponName}${hs ? ' ✛Kopf' : ''}]</span> <span class="${tc(vic)}">${vic.name}</span>`;
    this.el.killfeed.prepend(d);
    this.feed.push({ d, t: this.g.now + 6 });
    while (this.el.killfeed.children.length > 6) this.el.killfeed.lastChild.remove();
  }

  update(dt) {
    const g = this.g, p = g.player, now = g.now;
    const v = g.viewEntity();
    const ve = v || p;
    this.el.hpv.textContent = Math.max(0, Math.ceil(ve.hp));
    this.el.hpv.style.color = ve.hp <= 25 ? '#ff5a3c' : '';
    this.el.armv.textContent = Math.ceil(ve.armor);
    this.el.armicon.textContent = ve.helmet ? '⛑' : '⛉';
    this.el.money.firstChild.textContent = '$' + p.money;
    if (now > this.moneyDeltaUntil) this.el.mdelta.textContent = '';
    // Munition
    const gun = ve.curGun();
    const def = ve.curDef();
    this.el.wname.textContent = def.name + (gun && gun.silenced ? ' (Schalldämpfer)' : '') + (gun && gun.burstMode ? ' (Feuerstoß)' : '');
    if (gun) { this.el.mag.textContent = gun.mag; this.el.res.textContent = '/ ' + gun.reserve; }
    else if (def.type === 'grenade') { this.el.mag.textContent = ve.nades[ve.cur]; this.el.res.textContent = ''; }
    else { this.el.mag.textContent = '–'; this.el.res.textContent = ''; }
    // Zeit
    let t, bombT = false;
    if (g.phase === 'freeze') t = g.phaseEnd - now;
    else if (g.bomb.state === 'planted') { t = g.bomb.explodeAt - now; bombT = true; }
    else if (g.phase === 'live') t = g.phaseEnd - now;
    else t = 0;
    t = Math.max(0, t);
    this.el.timer.textContent = bombT ? '💣 ' + Math.ceil(t) : Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
    this.el.timer.classList.toggle('bomb', bombT);
    // Punktestand
    this.el.scoreT.textContent = g.score.T; this.el.scoreCT.textContent = g.score.CT;
    this.el.aliveT.textContent = g.entities.filter((e) => e.team === 'T' && e.alive).length + ' ♟';
    this.el.aliveCT.textContent = '♟ ' + g.entities.filter((e) => e.team === 'CT' && e.alive).length;
    this.el.round.textContent = 'Runde ' + g.roundNum;
    if (now > this.centerUntil) this.el.center.textContent = '';
    if (now > this.noticeUntil) this.el.notice.textContent = '';
    for (const f of this.feed) if (now > f.t) f.d.remove();
    this.feed = this.feed.filter((f) => now <= f.t);
    this.el.bombicon.classList.toggle('hidden', !(p.alive && p.hasBomb));
    this.el.buyicon.classList.toggle('hidden', !g.canBuy(p));
    if (this.buyOpen && !g.canBuy(p)) this.closeBuy();
    // Fadenkreuz
    const scoped = ve.zoom > 0 && def.type === 'sniper';
    this.el.scope.classList.toggle('hidden', !scoped);
    const showCross = !scoped && def.type !== 'sniper' && ve.alive;
    this.el.cross.style.display = showCross || (def.type === 'sniper' && !scoped && ve.alive) ? '' : 'none';
    const sp = ve.spreadNow ? ve.spreadNow() : 0.01;
    const gap = Math.max(3, Math.min(60, sp * (innerHeight / (2 * Math.tan((g.camera.fov * Math.PI) / 360))) * 0.9));
    const len = 8, th = 2;
    const s = (el, x, y, w, h2) => { el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.width = w + 'px'; el.style.height = h2 + 'px'; };
    s(this.el.c1, -th / 2, -gap - len, th, len); s(this.el.c2, -th / 2, gap, th, len);
    s(this.el.c3, -gap - len, -th / 2, len, th); s(this.el.c4, gap, -th / 2, len, th);
    // Blendung / Treffer
    const blind = Math.max(0, Math.min(1, (ve.blindUntil - now) / 1.5)) * ve.blindStrength;
    this.el.blind.style.opacity = blind.toFixed(3);
    this.hurtAlpha = Math.max(0, this.hurtAlpha - dt * 1.5);
    this.el.hurt.style.opacity = this.hurtAlpha.toFixed(3);
    this.hitAlpha = Math.max(0, this.hitAlpha - dt * 1.2);
    const hd = this.el.hitdir.firstChild;
    hd.style.opacity = this.hitAlpha.toFixed(3);
    hd.style.transform = `rotate(${this.hitAngle}rad)`;
    // Fortschrittsbalken
    let prog = null, label = '';
    if (p.planting) { prog = (now - p.planting) / ROUND.plant; label = 'Bombe wird gelegt …'; }
    if (p.defusing) { prog = (now - p.defusing) / (p.hasKit ? ROUND.defuseKit : ROUND.defuse); label = 'Bombe wird entschärft …'; }
    this.el.progress.classList.toggle('hidden', prog === null);
    this.el.progresslabel.textContent = label;
    if (prog !== null) this.el.progress.firstChild.style.width = Math.min(100, prog * 100) + '%';
    // Zuschauer
    if (!p.alive) {
      const tgt = g.specTarget;
      this.el.spec.textContent = tgt ? `Zuschauer: ${tgt.name} (${Math.ceil(tgt.hp)} HP) – Klick: nächster Spieler` : 'Du bist tot – warte auf die nächste Runde';
    } else this.el.spec.textContent = '';
    // Zielname
    const tn = g.aimedEntity;
    if (tn) {
      this.el.targetname.innerHTML = tn.team === p.team ? `<span class="${tn.team === 'T' ? 'tc' : 'ctc'}">Teamkamerad: ${tn.name} · ${Math.ceil(tn.hp)} HP</span>` : `<span style="color:#ff6a4a">Gegner: ${tn.name}${tn.skill ? ' (' + tn.skill.label + ')' : ''}</span>`;
    } else this.el.targetname.textContent = '';
    this.drawRadar(ve);
    this.el.radarlabel.textContent = g.locationName(ve.pos);
  }

  drawRadar(ve) {
    const g = this.g, c = this.radarCtx, S = 180, s = this.radarScale;
    const zoom = 1.35;
    c.clearRect(0, 0, S, S);
    c.save();
    c.beginPath(); c.arc(S / 2, S / 2, S / 2 - 2, 0, Math.PI * 2); c.clip();
    c.translate(S / 2, S / 2);
    c.rotate(ve.yaw);
    c.scale(zoom, zoom);
    const px = (ve.pos.x / CELL) * s, pz = (ve.pos.z / CELL) * s;
    c.drawImage(this.radarMap, -px, -pz);
    const dot = (e, col, r = 3.2) => {
      c.fillStyle = col;
      c.beginPath(); c.arc((e.x / CELL) * s - px, (e.z / CELL) * s - pz, r, 0, Math.PI * 2); c.fill();
    };
    const now = g.now;
    for (const e of g.entities) {
      if (!e.alive || e === ve) continue;
      if (e.team === g.player.team) dot(e.pos, e.team === 'T' ? '#f0c060' : '#7fb8ff');
      else if (g.spotted.get(e.id) > now - 1.2) dot(e.pos, '#ff3b2b');
    }
    if (g.bomb.state === 'dropped' || g.bomb.state === 'planted') {
      if (g.player.team === 'T' || g.bomb.state === 'planted') dot(g.bomb.pos, now % 1 < 0.5 ? '#ff6a00' : '#ffd000', 4);
    }
    c.restore();
    // Spieler-Pfeil
    c.fillStyle = '#fff';
    c.beginPath(); c.moveTo(S / 2, S / 2 - 7); c.lineTo(S / 2 - 5, S / 2 + 5); c.lineTo(S / 2 + 5, S / 2 + 5); c.fill();
  }

  // ---------- Kaufmenü ----------
  toggleBuy() { if (this.buyOpen) this.closeBuy(); else this.openBuy(); }
  openBuy() {
    if (!this.g.canBuy(this.g.player)) { this.notice(this.g.buyReason()); return; }
    this.buyOpen = true; this.buyCat = -1;
    this.el.buy.classList.remove('hidden');
    this.renderBuy();
    document.exitPointerLock && document.exitPointerLock();
  }
  closeBuy(relock = true) {
    if (!this.buyOpen) return;
    this.buyOpen = false;
    this.el.buy.classList.add('hidden');
    if (relock) this.g.lockPointer();
  }
  buyKey(n) {
    if (this.buyCat < 0) {
      const cat = BUY_MENU[n - 1];
      if (!cat) return;
      if (cat.action) { this.g.buy(this.g.player, cat.action); this.renderBuy(); return; }
      this.buyCat = n - 1; this.renderBuy();
    } else {
      const id = BUY_MENU[this.buyCat].items[n - 1];
      if (id) { if (this.g.buy(this.g.player, id)) this.closeBuy(); else this.renderBuy(); }
    }
  }
  hasTenth() { const c = BUY_MENU[this.buyCat]; return !!(c && c.items && c.items.length >= 10); }
  renderBuy() {
    const p = this.g.player, el = this.el.buy;
    const cats = BUY_MENU.map((c, i) => `<div class="row ${i === this.buyCat ? 'sel' : ''}" data-cat="${i}"><span><span class="key">${i + 1}</span>${c.name}</span></div>`).join('');
    let items = '<h2>Wähle eine Kategorie</h2><div class="stats">Kaufe mit Mausklick oder Zifferntasten. Kaufen ist nur in der Kaufzone und in den ersten Sekunden der Runde möglich.</div>';
    if (this.buyCat >= 0) {
      const cat = BUY_MENU[this.buyCat];
      items = `<h2>${cat.name}</h2>` + cat.items.map((id, i) => {
        const info = itemInfo(id);
        const ok = this.g.canBuyItem(p, id);
        const teamTag = info.team ? ` <span style="opacity:.6;font-size:12px">(${info.team === 'T' ? 'nur T' : 'nur CT'})</span>` : '';
        return `<div class="row ${ok === true ? '' : 'off'}" data-item="${id}" title="${ok === true ? '' : ok}"><span><span class="key">${(i + 1) % 10}</span>${info.name}${teamTag}</span><span class="price">$${info.price}</span></div>`;
      }).join('');
      const first = WEAPONS[cat.items[0]];
      if (first && first.dmg) items += `<div class="stats">Schaden · Magazin · Preis siehe Liste. Rechtsklick: Zoom / Schalldämpfer / Feuerstoß je nach Waffe.</div>`;
    }
    el.innerHTML = `<div class="cats"><h2>Kaufmenü · $${p.money}</h2>${cats}<div class="foot">[B] oder [Esc] schließen · [Rücktaste] zurück</div></div><div class="items">${items}</div>`;
    el.querySelectorAll('[data-cat]').forEach((r) => r.addEventListener('click', () => { this.buyKey(+r.dataset.cat + 1); }));
    el.querySelectorAll('[data-item]').forEach((r) => r.addEventListener('click', () => {
      if (this.g.buy(p, r.dataset.item)) this.closeBuy(); else this.renderBuy();
    }));
  }

  // ---------- Punkteliste ----------
  showBoard(v) {
    this.el.board.classList.toggle('hidden', !v);
    if (!v) return;
    const g = this.g;
    const tbl = (team) => {
      const list = g.entities.filter((e) => e.team === team).sort((a, b) => b.kills - a.kills || a.deaths - b.deaths);
      const rows = list.map((e) => `<tr class="${e.alive ? '' : 'dead'} ${e === g.player ? 'me' : ''}"><td>${e.name}${e.skill ? ` <span class="lvl lvl-${e.skill.key}">${e.skill.label}</span>` : ''}${e.hasBomb && g.player.team === 'T' ? ' 💣' : ''}</td><td>${e.alive ? '' : 'TOT'}</td><td>${e.kills}</td><td>${e.deaths}</td><td>${team === g.player.team ? '$' + e.money : ''}</td></tr>`).join('');
      return `<h3 class="${team === 'T' ? 'tc' : 'ctc'}">${team === 'T' ? 'Terroristen' : 'Antiterroreinheit'} – ${g.score[team]}</h3><table><tr><th>Name</th><th></th><th>Kills</th><th>Tode</th><th>Geld</th></tr>${rows}</table>`;
    };
    this.el.board.innerHTML = tbl('T') + tbl('CT') + `<div style="opacity:.6;font-size:12px">Runde ${g.roundNum} · Gewonnen hat, wer zuerst ${ROUND.winRounds} Runden holt · Seitenwechsel nach ${ROUND.halftime} Runden</div>`;
  }
}

export { EQUIP, H };
