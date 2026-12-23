// HUD, Kaufmenü, Punkteliste, Radar.
import { xhairCfg, drawXhair } from './crosshair.js';
import { Sound } from './audio.js';
import { Voice } from './voice.js';
import { weaponIcon, HEADSHOT_ICON, WALLBANG_ICON } from './icons.js';
import { CELL, ROUND } from './config.js';
import { W, H, cellAt, SITES, roofAt } from './map.js';
import { WEAPONS, EQUIP, BUY_MENU, itemInfo } from './weapons.js';
import { t as tr } from './i18n.js';
import { tl } from './texts.js';
import { DEFAULT_KEYS, keyName } from './keys.js';

const $ = (id) => document.getElementById(id);

export class HUD {
  constructor(game) {
    this.g = game;
    this.el = {};
    for (const id of ['hud', 'hpv', 'armv', 'armicon', 'timer', 'money', 'mdelta', 'wname', 'mag', 'res', 'scoreT', 'scoreCT', 'aliveT', 'aliveCT', 'round',
      'killfeed', 'radio', 'center', 'notice', 'targetname', 'progress', 'progresslabel', 'bombicon', 'buyicon', 'scope', 'blind', 'hurt', 'hitdir', 'spec', 'kclabel',
      'buy', 'board', 'radar', 'radarlabel', 'cross']) this.el[id] = $(id);
    this.centerUntil = 0; this.noticeUntil = 0; this.moneyDeltaUntil = 0;
    this.buyOpen = false; this.buyCat = -1;
    this.hurtAlpha = 0; this.hitAlpha = 0; this.hitAngle = 0;
    this.radarCtx = this.el.radar.getContext('2d');
    this.buildRadarMap();
    this.feed = [];
    // Trefferanzeige: vier schräge Striche um das Fadenkreuz
    const hm = this.hitmark = document.createElement('div');
    hm.id = 'hitmark';
    for (let i = 0; i < 4; i++) { const d = document.createElement('div'); d.style.transform = `rotate(${45 + i * 90}deg) translateY(-15px)`; hm.appendChild(d); }
    this.el.hud.appendChild(hm);
    this.hmUntil = 0; this.hmDur = 0.2;
  }

  // Treffer des Spielers bestätigen: weiß normal, rot bei Kopfschuss, größer bei Tötung
  hitConfirm(headshot, killed) {
    const hm = this.hitmark;
    hm.className = (headshot ? 'hs' : '') + (killed ? ' kill' : '');
    this.hmDur = killed ? 0.45 : 0.22;
    this.hmUntil = this.g.now + this.hmDur;
    hm.style.opacity = '1';
  }

  show(v) { this.el.hud.classList.toggle('hidden', !v); }

  buildRadarMap() {
    const s = 4;
    const c = document.createElement('canvas'); c.width = W * s; c.height = H * s;
    const g = c.getContext('2d');
    for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
      const ch = cellAt(x, z);
      g.fillStyle = ch === '#' || ch === 'D' ? 'rgba(0,0,0,0)' : ch === 'C' ? 'rgba(120,100,70,0.9)' : ch === 'c' ? 'rgba(170,145,105,0.9)' : ch === 'p' ? 'rgba(190,175,150,0.95)' : 'qkKuUY'.includes(ch) ? `rgba(${235 - 'qkKuUY'.indexOf(ch) * 6},${215 - 'qkKuUY'.indexOf(ch) * 6},${170 - 'qkKuUY'.indexOf(ch) * 4},0.95)` : ch === 'g' ? 'rgba(120,135,80,0.9)' : ch === 'w' ? 'rgba(110,95,70,0.9)' : ch === 'W' ? 'rgba(90,150,170,0.75)' : roofAt(x, z) ? 'rgba(170,165,160,0.9)' : ch === 'b' ? 'rgba(90,100,110,0.9)' : ch === 'S' ? 'rgba(150,135,100,0.9)' : ch === 'r' ? 'rgba(60,110,150,0.9)' : 'rgba(205,185,145,0.85)';
      g.fillRect(x * s, z * s, s, s);
    }
    g.font = 'bold 22px sans-serif'; g.fillStyle = 'rgba(200,40,30,0.9)'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const k of ['A', 'B']) { const st = SITES[k]; g.fillText(k, (st.center.x / CELL) * s, (st.center.z / CELL) * s); }
    this.radarMap = c; this.radarScale = s;
  }

  notice(text, dur = 2.5) { this.txt(this.el.notice, tl(text)); this.noticeUntil = this.g.now + dur; }
  center(text, color = '#f0e6d0', dur = 3) { this.txt(this.el.center, tl(text)); this.el.center.style.color = color; this.centerUntil = this.g.now + dur; }
  moneyDelta(v) { this.txt(this.el.mdelta, (v >= 0 ? '+$' : '-$') + Math.abs(v)); this.el.mdelta.style.color = v >= 0 ? '#8fdc6e' : '#ff6a4a'; this.moneyDeltaUntil = this.g.now + 2.5; }
  hurt(amount, angle) { this.hurtAlpha = Math.min(0.9, this.hurtAlpha + amount / 60); if (angle !== null) { this.hitAlpha = 1; this.hitAngle = angle; } }

  kill(att, vic, def, hs, wallbang) {
    const d = document.createElement('div');
    const me = this.g.player;
    if (att === me || vic === me) d.className = 'me';
    const tc = (e) => (e.team === 'T' ? 'tc' : 'ctc');
    const esc = (t) => String(t).replace(/[<&>]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' })[c]);
    d.innerHTML = (att && att !== vic ? `<span class="${tc(att)}">${esc(att.name)}</span> ` : '') +
      `<span class="kfw" title="${esc(tl(def ? def.name : 'Welt'))}">${weaponIcon(def)}${wallbang ? WALLBANG_ICON : ''}${hs ? HEADSHOT_ICON : ''}</span> <span class="${tc(vic)}">${esc(vic.name)}</span>`;
    this.el.killfeed.prepend(d);
    this.feed.push({ d, t: this.g.now + 6 });
    while (this.el.killfeed.children.length > 6) this.el.killfeed.lastChild.remove();
  }

  radio(name, text, team) {
    const d = document.createElement('div');
    d.innerHTML = `<b class="${team === 'T' ? 'tc' : 'ctc'}">${name}</b> <span style="opacity:.7">(${tr('radio')})</span>: `;
    const said = tl(text);
    d.appendChild(document.createTextNode(said));
    if (this.g.opts.voice !== 0) Voice.say(name, said, 0.9, true);
    this.el.radio.appendChild(d);
    this.feed.push({ d, t: this.g.now + 5 });
    while (this.el.radio.children.length > 4) this.el.radio.firstChild.remove();
    Sound.radio();
  }

  // DOM nur bei Änderung anfassen (spart Layout-Arbeit pro Bild)
  txt(el, v) { v = String(v); if (el._t !== v) { el._t = v; el.textContent = v; } }
  sty(el, k, v) { const key = '_s' + k; if (el[key] !== v) { el[key] = v; el.style[k] = v; } }

  update(dt) {
    const g = this.g, p = g.player, now = g.now;
    const v = g.viewEntity();
    const ve = v || p;
    this.txt(this.el.hpv, Math.max(0, Math.ceil(ve.hp)));
    this.el.hpv.style.color = ve.hp <= 25 ? '#ff5a3c' : '';
    this.txt(this.el.armv, Math.ceil(ve.armor));
    this.txt(this.el.armicon, ve.helmet ? '⛑' : '⛉');
    this.el.money.firstChild.textContent = '$' + p.money;
    if (now > this.moneyDeltaUntil) this.txt(this.el.mdelta, '');
    // Munition
    const gun = ve.curGun();
    const def = ve.curDef();
    this.txt(this.el.wname, tl(def.name) + (gun && gun.silenced ? tr('silenced') : '') + (gun && gun.burstMode ? tr('burstMode') : ''));
    if (gun) { this.txt(this.el.mag, gun.mag); this.txt(this.el.res, '/ ' + gun.reserve); }
    else if (def.type === 'grenade') { this.txt(this.el.mag, ve.nades[ve.cur]); this.txt(this.el.res, ''); }
    else { this.txt(this.el.mag, '–'); this.txt(this.el.res, ''); }
    // Zeit
    let t, bombT = false;
    if (g.phase === 'freeze') t = g.phaseEnd - now;
    else if (g.bomb.state === 'planted') { t = g.bomb.explodeAt - now; bombT = true; }
    else if (g.phase === 'live') t = g.phaseEnd - now;
    else t = 0;
    t = Math.max(0, t);
    this.txt(this.el.timer, bombT ? '💣 ' + Math.ceil(t) : Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'));
    this.el.timer.classList.toggle('bomb', bombT);
    // Punktestand
    this.txt(this.el.scoreT, g.score.T); this.txt(this.el.scoreCT, g.score.CT);
    this.txt(this.el.aliveT, g.entities.filter((e) => e.team === 'T' && e.alive).length + ' ♟');
    this.txt(this.el.aliveCT, '♟ ' + g.entities.filter((e) => e.team === 'CT' && e.alive).length);
    this.txt(this.el.round, g.dm ? tr('dmRound') : tr('round', g.roundNum));
    if (g.dm !== this._dmMoney) { this._dmMoney = g.dm; this.el.money.style.display = g.dm ? 'none' : ''; }
    if (now > this.centerUntil) this.txt(this.el.center, '');
    if (now > this.noticeUntil) this.txt(this.el.notice, '');
    for (const f of this.feed) if (now > f.t) f.d.remove();
    this.feed = this.feed.filter((f) => now <= f.t);
    this.el.bombicon.classList.toggle('hidden', !(p.alive && p.hasBomb));
    this.el.buyicon.classList.toggle('hidden', !g.canBuy(p));
    if (g.canBuy(p)) this.txt(this.el.buyicon, tr('buyIcon', this.buyKeyLabel()));
    if (this.buyOpen && !g.canBuy(p)) this.closeBuy();
    // Fadenkreuz
    const scoped = ve.zoom > 0 && def.type === 'sniper';
    this.el.scope.classList.toggle('hidden', !scoped);
    const showCross = !scoped && def.type !== 'sniper' && ve.alive;
    this.el.cross.style.display = showCross || (def.type === 'sniper' && !scoped && ve.alive) ? '' : 'none';
    // Fadenkreuz nach den Menüeinstellungen; optional mit Spreizung bei Bewegung und Rückstoß
    if (!this.xcfg) this.xcfg = xhairCfg(g.opts);
    let extra = 0;
    if (this.xcfg.dyn && ve.alive) {
      const sp = Math.hypot(ve.vel.x, ve.vel.z);
      extra = Math.min(14, sp * 1.1 + Math.abs(ve.punchP) * 110 + (ve.onGround ? 0 : 6));
      extra = Math.round(extra * 2) / 2;
    }
    if (extra !== this.xExtra) { this.xExtra = extra; drawXhair(this.el.cross, this.xcfg, extra); }
    if (this.hmUntil) {
      const a = (this.hmUntil - now) / this.hmDur;
      if (a <= 0) { this.hmUntil = 0; this.hitmark.style.opacity = '0'; }
      else this.hitmark.style.opacity = Math.min(1, a * 1.6).toFixed(2);
    }
    // Blendung / Treffer
    const blind = Math.max(0, Math.min(1, (ve.blindUntil - now) / 1.5)) * ve.blindStrength;
    this.sty(this.el.blind, "opacity", blind.toFixed(3));
    this.hurtAlpha = Math.max(0, this.hurtAlpha - dt * 1.5);
    this.sty(this.el.hurt, "opacity", this.hurtAlpha.toFixed(3));
    this.hitAlpha = Math.max(0, this.hitAlpha - dt * 1.2);
    const hd = this.el.hitdir.firstChild;
    hd.style.opacity = this.hitAlpha.toFixed(3);
    hd.style.transform = `rotate(${this.hitAngle}rad)`;
    // Fortschrittsbalken
    let prog = null, label = '';
    if (p.planting) { prog = (now - p.planting) / ROUND.plant; label = 'Bombe wird gelegt …'; }
    if (p.defusing) { prog = (now - p.defusing) / (p.hasKit ? ROUND.defuseKit : ROUND.defuse); label = 'Bombe wird entschärft …'; }
    this.el.progress.classList.toggle('hidden', prog === null);
    this.txt(this.el.progresslabel, tl(label));
    if (prog !== null) this.el.progress.firstChild.style.width = Math.min(100, prog * 100) + '%';
    // Zuschauer
    const kcOn = g.kc.playing;
    if (kcOn !== this._kcOn) { this._kcOn = kcOn; this.el.hud.classList.toggle('kc', kcOn); this.el.kclabel.classList.toggle('hidden', !kcOn); }
    if (kcOn) this.el.kclabel.innerHTML = `${tr('kcTitle')} · ${g.kc.active.killer.name}<small>${tr('kcSkip')}</small>`;
    if (!p.alive && g.dm && p.respawnAt) {
      this.txt(this.el.spec, tr('dmRespawn', Math.max(0, Math.ceil(p.respawnAt - now))));
    } else if (!p.alive) {
      const tgt = g.specTarget;
      this.txt(this.el.spec, tgt ? tr('spec', tgt.name, Math.ceil(tgt.hp), tl(tgt.curDef().name), tl(g.specThird ? 'Ego-Sicht' : 'Verfolgerkamera')) : tl('Du bist tot – warte auf die nächste Runde'));
    } else this.txt(this.el.spec, '');
    // Zielname
    const tn = g.aimedEntity;
    if (tn) {
      const html = tn.team === p.team ? `<span class="${tn.team === 'T' ? 'tc' : 'ctc'}">${tr('mate', tn.name, Math.ceil(tn.hp))}</span>` : `<span style="color:#ff6a4a">${tr('foe', tn.name)}${tn.skill ? ' (' + tl(tn.skill.label) + ')' : ''}</span>`;
      if (this.el.targetname._t !== html) { this.el.targetname._t = html; this.el.targetname.innerHTML = html; }
    } else this.txt(this.el.targetname, '');
    // Radar mit ~30 Hz zeichnen
    this.radarT = (this.radarT || 0) + dt;
    if (this.radarT >= 1 / 30) { this.radarT = 0; this.drawRadar(ve); }
    this.txt(this.el.radarlabel, tl(g.locationName(ve.pos)));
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

  buyKeyLabel() { const k = this.g.opts && this.g.opts.keys; return keyName((k && k.buy) || DEFAULT_KEYS.buy); }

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
    const cats = BUY_MENU.map((c, i) => `<div class="row ${i === this.buyCat ? 'sel' : ''}" data-cat="${i}"><span><span class="key">${i + 1}</span>${tl(c.name)}</span></div>`).join('');
    let items = `<h2>${tr('buyChoose')}</h2><div class="stats">${tr(this.g.dm ? 'dmBuyInfo' : 'buyInfo')}</div>`;
    if (this.buyCat >= 0) {
      const cat = BUY_MENU[this.buyCat];
      items = `<h2>${tl(cat.name)}</h2>` + cat.items.map((id, i) => {
        const info = itemInfo(id);
        const ok = this.g.canBuyItem(p, id);
        const teamTag = info.team ? ` <span style="opacity:.6;font-size:12px">(${tr(info.team === 'T' ? 'onlyT' : 'onlyCT')})</span>` : '';
        return `<div class="row ${ok === true ? '' : 'off'}" data-item="${id}" title="${ok === true ? '' : tl(ok)}"><span><span class="key">${(i + 1) % 10}</span>${tl(info.name)}${teamTag}</span><span class="price">${this.g.dm ? '' : '$' + info.price}</span></div>`;
      }).join('');
      const first = WEAPONS[cat.items[0]];
      if (first && first.dmg) items += `<div class="stats">${tr('buyStats')}</div>`;
    }
    el.innerHTML = `<div class="cats"><h2>${this.g.dm ? tr('dmBuyTitle') : tr('buyTitle', p.money)}</h2>${cats}<div class="foot">${tr('buyFoot', this.buyKeyLabel())}</div></div><div class="items">${items}</div>`;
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
      const rows = list.map((e) => `<tr class="${e.alive ? '' : 'dead'} ${e === g.player ? 'me' : ''}"><td>${e.name}${e.skill ? ` <span class="lvl lvl-${e.skill.key}">${tl(e.skill.label)}</span>` : ''}${e.hasBomb && g.player.team === 'T' ? ' 💣' : ''}</td><td>${e.alive ? '' : tl('TOT')}</td><td>${e.kills}</td><td>${e.deaths}</td><td>${team === g.player.team && !g.dm ? '$' + e.money : ''}</td></tr>`).join('');
      return `<h3 class="${team === 'T' ? 'tc' : 'ctc'}">${tr(team === 'T' ? 'teamT' : 'teamCTlong')} – ${g.score[team]}</h3><table><tr><th>${tr('colName')}</th><th></th><th>${tr('colKills')}</th><th>${tr('colDeaths')}</th><th>${tr('colMoney')}</th></tr>${rows}</table>`;
    };
    this.el.board.innerHTML = tbl('T') + tbl('CT') + `<div style="opacity:.6;font-size:12px">${g.dm ? tr('dmBoardFoot') : tr('boardFoot', g.roundNum, ROUND.winRounds, ROUND.halftime)}</div>`;
  }
}

export { EQUIP, H };
