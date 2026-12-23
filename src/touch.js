// Touch-Steuerung für Tablet und Handy: linker Bildschirmteil = Joystick (erscheint unter dem Finger),
// rechts wischen = umsehen, Tasten für Feuer (auch zum Zielen ziehbar), Zoom, Springen, Ducken,
// Nachladen, Waffenwechsel, Benutzen, Kaufen, Punkteliste und Pause.

export function isTouchDevice() {
  return (navigator.maxTouchPoints || 0) > 0 && matchMedia('(pointer: coarse)').matches;
}

const BTN = [
  // id, Beschriftung, Klasse (Lage per CSS)
  ['fire', '●', 'big'], ['fire2', '●', 'left'], ['alt', '⌖', ''], ['jump', '⤒', ''], ['crouch', '⤓', ''], ['reload', '↻', ''],
  ['next', '⇄', ''], ['use', 'E', ''], ['buy', '🛒', 'top'], ['board', '☰', 'top'], ['pause', 'Ⅱ', 'top'],
];

export class TouchControls {
  constructor({ getGame, opts, onPause }) {
    this.getGame = getGame; this.opts = opts; this.onPause = onPause;
    this.active = false;
    this.ptr = new Map(); // pointerId -> { kind, x, y, sx, sy }
    this.crouchOn = false;
    this.build();
  }

  build() {
    const root = this.root = document.createElement('div');
    root.id = 'touch';
    root.className = 'hidden';
    root.innerHTML = `<div class="tzone tmove"></div><div class="tzone tlook"></div><div class="tstick hidden"><div class="tknob"></div></div>` +
      BTN.map(([id, label, cls]) => `<div class="tbtn t-${id} ${cls}" data-b="${id}">${label}</div>`).join('');
    document.body.appendChild(root);
    this.stick = root.querySelector('.tstick'); this.knob = root.querySelector('.tknob');
    const st = document.createElement('style');
    st.textContent = `
#touch { position: fixed; inset: 0; z-index: 30; touch-action: none; user-select: none; -webkit-user-select: none; pointer-events: none; }
#touch.hidden { display: none; }
#touch .tzone { position: absolute; top: 0; bottom: 0; pointer-events: auto; touch-action: none; }
#touch .tmove { left: 0; width: 42%; }
#touch .tlook { left: 42%; right: 0; }
#touch .tstick { position: absolute; width: 130px; height: 130px; margin: -65px 0 0 -65px; border-radius: 50%; border: 2px solid rgba(255,255,255,.35); background: rgba(0,0,0,.18); pointer-events: none; }
#touch .tstick.hidden { display: none; }
#touch .tknob { position: absolute; left: 40px; top: 40px; width: 50px; height: 50px; border-radius: 50%; background: rgba(255,255,255,.45); }
#touch .tbtn { position: absolute; width: 58px; height: 58px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font: 700 22px/1 system-ui, sans-serif; color: #fff;
  background: rgba(20,20,20,.38); border: 2px solid rgba(255,255,255,.35); pointer-events: auto; touch-action: none; }
#touch .tbtn.on { background: rgba(232,176,74,.55); }
#touch .t-fire { right: 24px; bottom: 130px; width: 84px; height: 84px; font-size: 34px; background: rgba(170,30,20,.45); }
#touch .t-fire2 { left: 24px; bottom: 130px; width: 56px; height: 56px; font-size: 22px; background: rgba(170,30,20,.4); }
#touch .t-alt { right: 120px; bottom: 150px; }
#touch .t-jump { right: 30px; bottom: 230px; }
#touch .t-reload { right: 100px; bottom: 225px; }
#touch .t-next { right: 175px; bottom: 215px; }
#touch .t-crouch { right: 190px; bottom: 120px; }
#touch .t-use { right: 255px; bottom: 165px; font-size: 20px; }
#touch .tbtn.top { width: 44px; height: 44px; font-size: 18px; top: 52px; }
#touch .t-pause { right: 12px; }
#touch .t-board { right: 64px; }
#touch .t-buy { right: 116px; }
#touch.dim .tzone, #touch.dim .tbtn:not(.t-buy) { pointer-events: none; opacity: .2; }
#touch.dim .tstick { display: none; }
`;
    document.head.appendChild(st);
    root.addEventListener('pointerdown', (e) => this.down(e));
    root.addEventListener('pointermove', (e) => this.move(e));
    root.addEventListener('pointerup', (e) => this.up(e));
    root.addEventListener('pointercancel', (e) => this.up(e));
    root.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  show(on) {
    this.active = on;
    this.root.classList.toggle('hidden', !on);
    document.body.classList.toggle('touchmode', on);
    if (!on) this.release();
  }

  release() {
    const g = this.getGame();
    this.ptr.clear();
    this.stick.classList.add('hidden');
    this.root.querySelectorAll('.tbtn').forEach((b) => b.classList.toggle('on', b.dataset.b === 'crouch' && this.crouchOn));
    if (g) { g.player.cancelHeldThrow(); const i = g.player.input; i.f = i.s = 0; i.fire = i.alt = i.jump = i.use = false; }
  }

  down(e) {
    const g = this.getGame();
    if (!g || g.paused) return;
    e.preventDefault();
    const tgt = e.target;
    const b = tgt.dataset && tgt.dataset.b;
    const p = g.player, inp = p.input;
    try { tgt.setPointerCapture(e.pointerId); } catch { /* egal */ }
    const rec = { kind: b ? 'btn:' + b : tgt.classList.contains('tmove') ? 'move' : 'look', x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() };
    this.ptr.set(e.pointerId, rec);
    if (b) tgt.classList.add('on');
    if (!p.alive) {
      // Zuschauer: tippen = Killcam überspringen / nächster Spieler, Springen = Kameraart
      if (b === 'jump') { if (!g.skipKillcam()) g.specThird = !g.specThird; }
      else if (b === 'pause') this.onPause();
      else if (b === 'board') g.hud.showBoard(true);
      else if (!g.skipKillcam()) g.nextSpec(1);
      return;
    }
    switch (b) {
      case 'fire': case 'fire2': inp.fire = true; break;
      case 'alt': inp.alt = true; break;
      case 'jump': inp.jump = true; inp.jumpPulse = true; break;
      case 'crouch': this.crouchOn = !this.crouchOn; inp.crouch = this.crouchOn; break;
      case 'reload': inp.reload = true; break;
      case 'use': inp.use = true; if (g.bomb.state !== 'planted' || p.team !== 'CT') g.playerUse(); break;
      case 'next': {
        const order = ['primary', 'secondary', 'knife', 'he', 'flash', 'smoke', 'c4'];
        const avail = order.filter((s) => p.hasSlot(s));
        const i = avail.indexOf(p.cur);
        p.select(avail[(i + 1) % avail.length]);
        break;
      }
      case 'buy': if (g.hud.buyOpen) g.hud.closeBuy(false); else g.hud.openBuy(); break;
      case 'board': g.hud.showBoard(true); break;
      case 'pause': this.onPause(); break;
      default:
        if (rec.kind === 'move') {
          this.stick.classList.remove('hidden');
          this.stick.style.left = e.clientX + 'px'; this.stick.style.top = e.clientY + 'px';
          this.knob.style.transform = '';
        }
    }
  }

  move(e) {
    const rec = this.ptr.get(e.pointerId);
    const g = this.getGame();
    if (!rec || !g) return;
    e.preventDefault();
    const dx = e.clientX - rec.x, dy = e.clientY - rec.y;
    rec.x = e.clientX; rec.y = e.clientY;
    const p = g.player, inp = p.input;
    if (rec.kind === 'move') {
      const R = 55;
      let mx = e.clientX - rec.sx, my = e.clientY - rec.sy;
      const l = Math.hypot(mx, my);
      if (l > R) { mx *= R / l; my *= R / l; }
      this.knob.style.transform = `translate(${mx}px, ${my}px)`;
      // kleiner Totbereich; leichter Ausschlag = leise gehen
      const k = Math.min(1, l / R);
      inp.f = Math.abs(my) > 8 ? -my / R : 0;
      inp.s = Math.abs(mx) > 8 ? mx / R : 0;
      inp.walk = k < 0.55 && k > 0.12;
      return;
    }
    // umsehen: Wischen auf der rechten Seite und auf der Feuertaste
    if (rec.kind === 'look' || rec.kind === 'btn:fire' || rec.kind === 'btn:alt') {
      g.mouseDX += dx; g.mouseDY += dy;
      if (!p.alive || g.paused) return;
      let s = 0.0042 * (this.opts.sens || 1.4) / 1.4 * (this.opts.touchSens || 1);
      const def = p.curDef();
      if (p.zoom && def.zoom) s *= def.zoom[p.zoom - 1] / 90;
      p.yaw -= dx * s;
      p.pitch = Math.max(-1.5, Math.min(1.5, p.pitch - dy * s * (this.opts.invert ? -1 : 1)));
    }
  }

  up(e) {
    const rec = this.ptr.get(e.pointerId);
    const g = this.getGame();
    this.ptr.delete(e.pointerId);
    if (!rec || !g) return;
    const inp = g.player.input;
    const b = rec.kind.startsWith('btn:') ? rec.kind.slice(4) : null;
    if (b && b !== 'crouch') this.root.querySelector('.t-' + b).classList.remove('on');
    switch (b) {
      case 'fire': case 'fire2': if (![...this.ptr.values()].some((r) => r.kind === 'btn:fire' || r.kind === 'btn:fire2')) inp.fire = false; break;
      case 'alt': inp.alt = false; break;
      case 'jump': inp.jump = false; break;
      case 'use': inp.use = false; break;
      case 'board': g.hud.showBoard(false); break;
    }
    if (rec.kind === 'move') {
      inp.f = 0; inp.s = 0; inp.walk = false;
      this.stick.classList.add('hidden');
    }
  }

  // Ducken bleibt als Schalter aktiv (applyKeys der Tastatur überschreibt es sonst)
  apply(g) {
    if (!this.active || !g) return;
    if (this.crouchOn) g.player.input.crouch = true;
  }
}

