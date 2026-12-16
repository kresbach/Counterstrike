// Einstieg: Menü, Eingabe, Spielschleife.
import { Game } from './game.js';
import { Sound } from './audio.js';
import { preload } from './textures.js';
import { createGpuRenderer, gpuAvailable } from './gpu.js';

const $ = (id) => document.getElementById(id);
let canvas = $('view');
const opts = { team: 'auto', size: 5, difficulty: 'normal', sens: 1.4, volume: 0.6, gfx: 'high', freeze: 10, map: 'oase', full: 0, fps: 0, res: 0, api: 'auto' };
try { Object.assign(opts, JSON.parse(localStorage.getItem('sandsturm-opts') || '{}')); } catch { /* egal */ }

function bindSeg(id, key, num = false) {
  const el = $(id);
  el.querySelectorAll('button').forEach((b) => {
    b.classList.toggle('on', String(opts[key]) === b.dataset.v);
    b.addEventListener('click', () => {
      el.querySelectorAll('button').forEach((x) => x.classList.remove('on'));
      b.classList.add('on');
      opts[key] = num ? +b.dataset.v : b.dataset.v;
    });
  });
}
bindSeg('optTeam', 'team'); bindSeg('optSize', 'size', true); bindSeg('optDiff', 'difficulty'); bindSeg('optGfx', 'gfx'); bindSeg('optFreeze', 'freeze', true); bindSeg('optMap', 'map'); bindSeg('optFull', 'full', true); bindSeg('optFps', 'fps', true); bindSeg('optRes', 'res', true); bindSeg('optApi', 'api');
if (!gpuAvailable()) { const b = document.querySelector('#optApi [data-v="webgpu"]'); if (b) { b.disabled = true; b.title = 'Dieser Browser unterstützt kein WebGPU'; } }
$('optSens').value = opts.sens; $('sensv').textContent = (+opts.sens).toFixed(2);
$('optSens').addEventListener('input', (e) => { opts.sens = +e.target.value; $('sensv').textContent = opts.sens.toFixed(2); });
$('optVol').value = opts.volume;
$('optVol').addEventListener('input', (e) => { opts.volume = +e.target.value; Sound.setVolume(opts.volume); });

let game = null;
let last = 0;
let boardHeld = false;
const keys = new Set();

function locked() { return document.pointerLockElement === canvas; }
function requestLock() {
  try {
    const r = canvas.requestPointerLock({ unadjustedMovement: true });
    if (r && r.catch) r.catch(() => { try { canvas.requestPointerLock(); } catch { /* egal */ } });
  } catch { try { canvas.requestPointerLock(); } catch { /* egal */ } }
}

function notice(text) {
  let el = $('gpuNotice');
  if (!el) { el = document.createElement('div'); el.id = 'gpuNotice'; document.body.appendChild(el); }
  el.textContent = text; el.classList.add('show');
  clearTimeout(notice.t); notice.t = setTimeout(() => el.classList.remove('show'), 12000);
}
// Hinweis im Menü, wenn WebGPU automatisch abgeschaltet wurde
function apiNote() {
  const f = localStorage.getItem('sandsturm-gpu-failed');
  const el = $('apiNote');
  if (el) el.textContent = f && opts.api === 'auto' ? 'WebGPU wurde hier automatisch abgeschaltet (' + f + '). Zum erneuten Versuch „WebGPU“ wählen.' : '';
}
apiNote();
$('optApi').addEventListener('click', () => setTimeout(apiNote, 0));

let texturesReady = false;
let starting = false;
async function startGame(forceGL = false) {
  if (starting) return;
  starting = true;
  localStorage.setItem('sandsturm-opts', JSON.stringify(opts));
  Sound.init(); Sound.setVolume(opts.volume);
  if (game) { game.dispose(); game.hud.show(false); game = null; }
  const load = $('loading');
  if (!texturesReady) {
    load.classList.remove('hidden');
    await preload((f) => { $('loadbar').style.width = Math.round(f * 100) + '%'; $('loadtxt').textContent = 'Texturen werden erzeugt … ' + Math.round(f * 100) + ' %'; });
    texturesReady = true;
  }
  $('loadtxt').textContent = 'Karte wird gebaut …';
  load.classList.remove('hidden');
  await new Promise((r) => setTimeout(r, 30));
  try {
    // frische Zeichenfläche: ein Canvas kann nur einen Grafikkontext (WebGL oder WebGPU) haben
    const c2 = canvas.cloneNode(false); canvas.replaceWith(c2); canvas = c2; bindCanvas();
    const Q = opts.gfx === 'low' || opts.gfx === 'ultra' ? opts.gfx : 'high';
    // „Auto“ nimmt WebGL, wenn WebGPU auf diesem Gerät schon einmal versagt hat
    const failed = localStorage.getItem('sandsturm-gpu-failed');
    const useGL = forceGL || opts.api === 'webgl' || (opts.api === 'auto' && failed);
    const gpu = useGL ? null : await createGpuRenderer(canvas, Q, opts.api === 'tsl-gl');
    game = new Game(canvas, opts, gpu);
    if (gpu) { $('loadtxt').textContent = 'Shader werden übersetzt …'; await game.prewarmAsync(); }
  } finally { load.classList.add('hidden'); starting = false; }
  window.__game = game;
  game.onRequestLock = requestLock;
  game.onGpuFail = (reason) => {
    // WebGPU liefert kein brauchbares Bild: merken und sofort mit WebGL neu starten
    localStorage.setItem('sandsturm-gpu-failed', reason);
    console.warn('WebGPU abgeschaltet:', reason);
    setTimeout(async () => {
      await startGame(true);
      notice('WebGPU lieferte auf diesem Gerät kein Bild (' + reason + '). Das Spiel läuft jetzt mit WebGL.');
    }, 0);
  };
  game.onGameOver = (title, text) => {
    document.exitPointerLock && document.exitPointerLock();
    $('goTitle').textContent = title; $('goText').textContent = text;
    $('gameover').classList.remove('hidden');
  };
  game.start();
  $('menu').classList.add('hidden');
  $('gameover').classList.add('hidden');
  game.hud.show(true);
  requestLock();
}
// Vollbild muss direkt im Klick angefordert werden (Browser-Vorgabe)
function enterFullscreen() {
  if (!opts.full || document.fullscreenElement) return;
  const el = document.documentElement;
  const req = el.requestFullscreen || el.webkitRequestFullscreen;
  if (!req) return;
  try {
    const p = req.call(el, { navigationUI: 'hide' });
    if (p && p.catch) p.catch(() => { /* z. B. in eingebetteten Ansichten gesperrt */ });
  } catch { /* nicht verfügbar */ }
}
$('startBtn').addEventListener('click', () => { enterFullscreen(); startGame(); });
document.addEventListener('fullscreenchange', () => { if (game) game.resize(); });
$('againBtn').addEventListener('click', () => { enterFullscreen(); startGame(); });
$('resumeBtn').addEventListener('click', () => { enterFullscreen(); requestLock(); });
$('quitBtn').addEventListener('click', () => {
  if (game) { game.dispose(); game.hud.show(false); game = null; }
  $('pause').classList.add('hidden'); $('menu').classList.remove('hidden');
});

document.addEventListener('pointerlockchange', () => {
  if (!game || game.over) return;
  if (locked()) { $('pause').classList.add('hidden'); game.paused = false; }
  else if (!game.hud.buyOpen) { game.paused = true; $('pause').classList.remove('hidden'); clearInput(); }
});
function bindCanvas() {
  canvas.addEventListener('click', () => { if (game && !locked() && !game.hud.buyOpen) requestLock(); });
  canvas.addEventListener('mousedown', onCanvasDown);
}

function clearInput() {
  keys.clear();
  if (!game) return;
  const i = game.player.input;
  i.f = i.s = 0; i.fire = i.alt = i.jump = i.crouch = i.walk = i.use = false;
}

function applyKeys() {
  if (!game) return;
  const i = game.player.input;
  i.f = (keys.has('KeyW') ? 1 : 0) - (keys.has('KeyS') ? 1 : 0);
  i.s = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0);
  i.jump = keys.has('Space');
  i.crouch = keys.has('KeyC') || keys.has('ControlLeft') || keys.has('ControlRight');
  i.walk = keys.has('ShiftLeft') || keys.has('ShiftRight');
  i.use = keys.has('KeyE');
}

addEventListener('keydown', (e) => {
  if (!game || game.over) return;
  const buyOpen = game.hud.buyOpen;
  if (e.code === 'Tab') { e.preventDefault(); boardHeld = true; game.hud.showBoard(true); return; }
  if (buyOpen) {
    e.preventDefault();
    if (e.code === 'KeyB' || e.code === 'Escape') { game.hud.closeBuy(e.code === 'KeyB'); if (e.code === 'Escape') { game.paused = true; $('pause').classList.remove('hidden'); } return; }
    const m = e.code.match(/^(Digit|Numpad)(\d)$/);
    if (e.code === 'Backspace') { game.hud.buyCat = -1; game.hud.renderBuy(); return; }
    if (m) {
      const n = +m[2];
      if (n === 0) {
        if (game.hud.buyCat >= 0 && game.hud.hasTenth()) game.hud.buyKey(10);
        else { game.hud.buyCat = -1; game.hud.renderBuy(); }
      } else game.hud.buyKey(n);
    }
    return;
  }
  if (!locked()) return;
  if (e.ctrlKey && e.code !== 'ControlLeft' && e.code !== 'ControlRight') e.preventDefault();
  if (['Space', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) e.preventDefault();
  keys.add(e.code);
  applyKeys();
  const p = game.player;
  if (e.repeat) return;
  if (!p.alive && e.code === 'Space') { game.specThird = !game.specThird; return; }
  switch (e.code) {
    case 'Digit1': p.select('primary'); break;
    case 'Digit2': p.select('secondary'); break;
    case 'Digit3': p.select('knife'); break;
    case 'Digit4': if (['he', 'flash', 'smoke'].includes(p.cur)) p.cycleNade(); else { const n = ['he', 'flash', 'smoke'].find((x) => p.nades[x] > 0); if (n) p.select(n); } break;
    case 'Digit5': p.select('c4'); break;
    case 'KeyQ': if (p.hasSlot(p.last)) p.select(p.last); break;
    case 'KeyR': p.input.reload = true; break;
    case 'KeyG': game.playerDrop(); break;
    case 'KeyE': if (game.bomb.state !== 'planted' || p.team !== 'CT') game.playerUse(); break;
    case 'KeyB': game.hud.openBuy(); clearInput(); break;
  }
});
addEventListener('keyup', (e) => {
  if (e.code === 'Tab') { boardHeld = false; if (game) game.hud.showBoard(false); }
  keys.delete(e.code);
  applyKeys();
});
addEventListener('blur', clearInput);

bindCanvas();
function onCanvasDown(e) {
  if (!game || !locked()) return;
  if (!game.player.alive) { if (e.button === 0) game.nextSpec(1); if (e.button === 2) game.nextSpec(-1); return; }
  if (e.button === 0) game.player.input.fire = true;
  if (e.button === 2) game.player.input.alt = true;
}
addEventListener('mouseup', (e) => {
  if (!game) return;
  if (e.button === 0) game.player.input.fire = false;
  if (e.button === 2) game.player.input.alt = false;
});
addEventListener('contextmenu', (e) => e.preventDefault());
addEventListener('wheel', (e) => {
  if (!game || !locked() || !game.player.alive) return;
  const order = ['primary', 'secondary', 'knife', 'he', 'flash', 'smoke', 'c4'];
  const p = game.player;
  const avail = order.filter((s) => p.hasSlot(s));
  let i = avail.indexOf(p.cur);
  i = (i + (e.deltaY > 0 ? 1 : -1) + avail.length) % avail.length;
  p.select(avail[i]);
}, { passive: true });

addEventListener('mousemove', (e) => {
  if (!game || !locked()) return;
  const p = game.player;
  game.mouseDX += e.movementX; game.mouseDY += e.movementY;
  if (!p.alive || game.paused) return;
  let s = 0.0022 * opts.sens;
  const def = p.curDef();
  if (p.zoom && def.zoom) s *= def.zoom[p.zoom - 1] / 90;
  p.yaw -= e.movementX * s;
  p.pitch = Math.max(-1.5, Math.min(1.5, p.pitch - e.movementY * s));
});

function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
  last = t;
  if (!game) return;
  if (!game.paused && !game.over) {
    // Feste Teilschritte für stabile Physik
    let rest = dt;
    while (rest > 1e-4) { const s = Math.min(rest, 1 / 60); game.update(s); rest -= s; if (game.over) break; }
  }
  if (game) game.render(dt);
}
requestAnimationFrame(frame);
