// Einstieg: Menü, Eingabe, Spielschleife.
import { Game } from './game.js';
import { Sound } from './audio.js';
import { preload } from './textures.js';
import { createGpuRenderer, gpuAvailable } from './gpu.js';
import { setLang, applyStatic, t, addTexts } from './i18n.js';
import { Voice } from './voice.js';
import { RADIO_GROUPS, issueRadio } from './radio.js';
import { prebuild, waitPrebuilt, rememberJobs, resetJobLog, setStorePaused } from './texpool.js';
import { tl } from './texts.js';
import { ACTIONS, DEFAULT_KEYS, keyName } from './keys.js';
import { XHAIR_DEFAULT, xhairCfg, drawXhair } from './crosshair.js';

const $ = (id) => document.getElementById(id);
let canvas = $('view');
const opts = { team: 'auto', size: 5, difficulty: 'normal', sens: 1.4, volume: 0.6, gfx: 'high', freeze: 10, map: 'oase', full: 0, fps: 0, res: 0, api: 'auto',
  lang: (navigator.language || 'de').startsWith('de') ? 'de' : 'en', raw: 1, invert: 0, keys: {}, xhair: {} };
try { Object.assign(opts, JSON.parse(localStorage.getItem('sandsturm-opts') || '{}')); } catch { /* egal */ }
const saveOpts = () => { try { localStorage.setItem('sandsturm-opts', JSON.stringify(opts)); } catch { /* egal */ } };

addTexts({
  loadTex: 'Texturen werden erzeugt … {0} %', loadMap: 'Karte wird gebaut …', loadShader: 'Shader werden übersetzt …',
  noGpu: 'Dieser Browser unterstützt kein WebGPU',
  gpuOff: 'WebGPU wurde hier automatisch abgeschaltet ({0}). Zum erneuten Versuch „WebGPU“ wählen.',
  gpuFail: 'WebGPU lieferte auf diesem Gerät kein Bild ({0}). Das Spiel läuft jetzt mit WebGL.',
}, {
  loadTex: 'Generating textures … {0} %', loadMap: 'Building map …', loadShader: 'Compiling shaders …',
  noGpu: 'This browser does not support WebGPU',
  gpuOff: 'WebGPU was switched off automatically here ({0}). Choose “WebGPU” to try again.',
  gpuFail: 'WebGPU produced no image on this device ({0}). The game now runs with WebGL.',
});

function bindSeg(id, key, num = false, onChange = null) {
  const el = $(id);
  el.querySelectorAll('button').forEach((b) => {
    b.classList.toggle('on', String(opts[key]) === b.dataset.v);
    b.addEventListener('click', () => {
      el.querySelectorAll('button').forEach((x) => x.classList.remove('on'));
      b.classList.add('on');
      opts[key] = num ? +b.dataset.v : b.dataset.v;
      saveOpts();
      if (onChange) onChange();
    });
  });
}
bindSeg('optMap', 'map', false, () => prebuild(opts.map)); bindSeg('optTeam', 'team'); bindSeg('optSize', 'size', true); bindSeg('optDiff', 'difficulty'); bindSeg('optGfx', 'gfx'); bindSeg('optFreeze', 'freeze', true); bindSeg('optFull', 'full', true); bindSeg('optFps', 'fps', true); bindSeg('optRes', 'res', true); bindSeg('optApi', 'api');
bindSeg('optVoice', 'voice', true); bindSeg('optRaw', 'raw', true); bindSeg('optInvert', 'invert', true);
bindSeg('optLang', 'lang', false, () => { setLang(opts.lang); refreshTexts(); });
if (!gpuAvailable()) { const b = document.querySelector('#optApi [data-v="webgpu"]'); if (b) { b.disabled = true; b.title = t('noGpu'); } }

// ---------- Reiter ----------
document.querySelectorAll('#tabs button').forEach((b) => b.addEventListener('click', () => {
  document.querySelectorAll('#tabs button').forEach((x) => x.classList.toggle('on', x === b));
  document.querySelectorAll('.tab').forEach((x) => x.classList.toggle('hidden', x.id !== 'tab-' + b.dataset.tab));
}));

// ---------- Tastenbelegung ----------
const bindOf = (a) => opts.keys[a] || DEFAULT_KEYS[a];
let codeToAction = new Map();
function rebuildKeyMap() { codeToAction = new Map(ACTIONS.map(([a]) => [bindOf(a), a])); }
let waitingBind = null;
function renderBinds() {
  const box = $('binds'); box.innerHTML = '';
  const used = new Map();
  for (const [a] of ACTIONS) used.set(bindOf(a), (used.get(bindOf(a)) || 0) + 1);
  for (const [a] of ACTIONS) {
    const row = document.createElement('div'); row.className = 'b';
    const l = document.createElement('span'); l.textContent = t('k_' + a);
    const btn = document.createElement('button');
    btn.textContent = waitingBind === a ? t('key_wait') : keyName(bindOf(a));
    if (waitingBind === a) btn.classList.add('wait');
    if (used.get(bindOf(a)) > 1) btn.classList.add('dup');
    btn.addEventListener('click', () => { waitingBind = waitingBind === a ? null : a; renderBinds(); });
    row.append(l, btn); box.appendChild(row);
  }
}
addEventListener('keydown', (e) => {
  if (!waitingBind) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if (e.code !== 'Escape' && e.code !== 'Tab') {
    if (e.code === DEFAULT_KEYS[waitingBind]) delete opts.keys[waitingBind]; else opts.keys[waitingBind] = e.code;
    saveOpts(); rebuildKeyMap(); renderKeyHelp();
  }
  waitingBind = null; renderBinds();
}, true);
$('bindReset').addEventListener('click', () => { opts.keys = {}; saveOpts(); rebuildKeyMap(); renderBinds(); renderKeyHelp(); });
function renderKeyHelp() {
  const k = (a) => '<b>' + keyName(bindOf(a)) + '</b>';
  const mv = ['forward', 'left', 'back', 'right'].map((a) => keyName(bindOf(a))).join('');
  const lines = [t('help1', '<b>' + mv + '</b>'), t('help2'), t('help3', k('jump'), k('crouch')), t('help4', k('walk')), t('help5', k('reload'), k('drop')),
    t('help6', '<b>' + ['slot1', 'slot5'].map((a) => keyName(bindOf(a))).join('–') + '</b>', k('last')), t('help7', k('use')), t('help8', k('buy')), t('help10', k('radioZ'), k('radioX'), k('radioC'), k('inspect')), t('help9')];
  $('keyHelp').innerHTML = lines.map((l) => '<div>' + l + '</div>').join('');
}
rebuildKeyMap();

// ---------- Fadenkreuz ----------
function xhairUI() {
  const c = xhairCfg(opts);
  const rng = (id, key, fmt = (v) => v) => {
    const el = $(id); el.value = c[key]; $(id + 'V').textContent = fmt(c[key]);
    el.oninput = () => { opts.xhair = { ...xhairCfg(opts), [key]: +el.value }; $(id + 'V').textContent = fmt(+el.value); saveOpts(); drawXhair($('xprevc'), xhairCfg(opts)); };
  };
  rng('xLen', 'len'); rng('xThick', 'thick'); rng('xGap', 'gap'); rng('xAlpha', 'alpha', (v) => Math.round(v * 100) + ' %');
  const seg = (id, key, num) => {
    $(id).querySelectorAll('button').forEach((b) => {
      b.classList.toggle('on', String(c[key]) === b.dataset.v);
      b.onclick = () => {
        $(id).querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
        opts.xhair = { ...xhairCfg(opts), [key]: num ? +b.dataset.v : b.dataset.v }; saveOpts(); drawXhair($('xprevc'), xhairCfg(opts));
      };
    });
  };
  seg('xColor', 'color', false); seg('xDot', 'dot', true); seg('xOutline', 'outline', true); seg('xDyn', 'dyn', true);
  drawXhair($('xprevc'), c);
}
$('xReset').addEventListener('click', () => { opts.xhair = { ...XHAIR_DEFAULT }; saveOpts(); xhairUI(); });
xhairUI();

function refreshTexts() { applyStatic(); renderBinds(); renderKeyHelp(); apiNote(); }
$('optSens').value = opts.sens; $('sensv').textContent = (+opts.sens).toFixed(2);
$('optSens').addEventListener('input', (e) => { opts.sens = +e.target.value; $('sensv').textContent = opts.sens.toFixed(2); });
$('optVol').value = opts.volume;
$('optVol').addEventListener('input', (e) => { opts.volume = +e.target.value; Sound.setVolume(opts.volume); Voice.setVolume(opts.volume); });

let game = null;
let last = 0;
let boardHeld = false;
const keys = new Set();

function locked() { return document.pointerLockElement === canvas; }
function requestLock() {
  try {
    // rohe Mauseingabe = ohne Mausbeschleunigung des Systems (falls vom Browser unterstützt)
    const r = canvas.requestPointerLock(opts.raw ? { unadjustedMovement: true } : {});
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
  if (el) el.textContent = f && opts.api === 'auto' ? t('gpuOff', f) : '';
}
setLang(opts.lang); refreshTexts();
// Texturen der gewählten Karte schon jetzt im Hintergrund vorbereiten
setTimeout(() => prebuild(opts.map), 300);
$('optApi').addEventListener('click', () => setTimeout(apiNote, 0));

let texturesReady = false;
let starting = false;
async function startGame(forceGL = false) {
  if (starting) return;
  starting = true;
  saveOpts();
  Sound.init(); Sound.setVolume(opts.volume); Voice.setVolume(opts.volume); Voice.setEnabled(opts.voice !== 0);
  if (game) { game.dispose(); game.hud.show(false); game = null; }
  const load = $('loading');
  if (!texturesReady) {
    load.classList.remove('hidden');
    texturesReady = true;
  }
  // Texturen aus den Hintergrund-Threads abwarten (meist schon im Menü fertig), Rest wie früher erzeugen
  prebuild(opts.map);
  setStorePaused(true);
  const prog = (f) => { $('loadbar').style.width = Math.round(f * 100) + '%'; $('loadtxt').textContent = t('loadTex', Math.round(f * 100)); };
  await waitPrebuilt((f) => { if (f < 1) { load.classList.remove('hidden'); prog(f * 0.9); } });
  await preload((f) => prog(0.9 + f * 0.1));
  resetJobLog();
  $('loadtxt').textContent = t('loadMap');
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
    $('loadtxt').textContent = t('loadShader');
    if (gpu) await game.prewarmAsync(); else await game.prewarmGL();
  } finally { load.classList.add('hidden'); starting = false; setTimeout(() => setStorePaused(false), 5000); }
  window.__game = game;
  game.onRequestLock = requestLock;
  game.onGpuFail = (reason) => {
    // WebGPU liefert kein brauchbares Bild: merken und sofort mit WebGL neu starten
    localStorage.setItem('sandsturm-gpu-failed', reason);
    console.warn('WebGPU abgeschaltet:', reason);
    setTimeout(async () => {
      await startGame(true);
      notice(t('gpuFail', reason));
    }, 0);
  };
  game.onGameOver = (title, text) => {
    document.exitPointerLock && document.exitPointerLock();
    $('goTitle').textContent = tl(title); $('goText').textContent = tl(text);
    $('gameover').classList.remove('hidden');
  };
  game.start();
  const mapNow = opts.map;
  setTimeout(() => { if (game && game.opts.map === mapNow) rememberJobs(mapNow); }, 8000);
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
  keys.clear(); held.clear();
  if (!game) return;
  const i = game.player.input;
  i.f = i.s = 0; i.fire = i.alt = i.jump = i.crouch = i.walk = i.use = false;
}

// gedrückte Aktionen (über die Tastenbelegung); Strg und rechte Shift-Taste wirken zusätzlich fest
const held = new Set();
function applyKeys() {
  if (!game) return;
  const i = game.player.input;
  i.f = (held.has('forward') ? 1 : 0) - (held.has('back') ? 1 : 0);
  i.s = (held.has('right') ? 1 : 0) - (held.has('left') ? 1 : 0);
  i.jump = held.has('jump');
  i.crouch = held.has('crouch') || keys.has('ControlLeft') || keys.has('ControlRight');
  i.walk = held.has('walk') || keys.has('ShiftRight');
  i.use = held.has('use');
}

addEventListener('keydown', (e) => {
  if (!game || game.over) return;
  const buyOpen = game.hud.buyOpen;
  const act = codeToAction.get(e.code);
  if (e.code === 'Tab') { e.preventDefault(); boardHeld = true; game.hud.showBoard(true); return; }
  if (buyOpen) {
    e.preventDefault();
    if (act === 'buy' || e.code === 'Escape') { game.hud.closeBuy(act === 'buy'); if (e.code === 'Escape') { game.paused = true; $('pause').classList.remove('hidden'); } return; }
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
  if (radial) {
    const m = e.code.match(/^(Digit|Numpad)(\d)$/);
    if (m) { e.preventDefault(); radialPick(+m[2] - 1); return; }
    if (e.code === 'Escape') { radialClose(); return; }
    if (act === radial.group && !e.repeat) { radialClose(); return; }
  }
  if (!locked()) return;
  if (e.ctrlKey && e.code !== 'ControlLeft' && e.code !== 'ControlRight') e.preventDefault();
  if (act || e.code === 'Space') e.preventDefault();
  keys.add(e.code);
  if (act) held.add(act);
  applyKeys();
  const p = game.player;
  if (e.repeat) return;
  if (!p.alive && act === 'jump') { game.specThird = !game.specThird; return; }
  switch (act) {
    case 'slot1': p.select('primary'); break;
    case 'slot2': p.select('secondary'); break;
    case 'slot3': p.select('knife'); break;
    case 'slot4': if (['he', 'flash', 'smoke'].includes(p.cur)) p.cycleNade(); else { const n = ['he', 'flash', 'smoke'].find((x) => p.nades[x] > 0); if (n) p.select(n); } break;
    case 'slot5': p.select('c4'); break;
    case 'last': if (p.hasSlot(p.last)) p.select(p.last); break;
    case 'reload': p.input.reload = true; break;
    case 'drop': game.playerDrop(); break;
    case 'use': if (game.bomb.state !== 'planted' || p.team !== 'CT') game.playerUse(); break;
    case 'buy': game.hud.openBuy(); clearInput(); break;
    case 'radioZ': case 'radioX': case 'radioC': radialOpen(act); break;
    case 'inspect': p.inspect(); break;
  }
});
addEventListener('keyup', (e) => {
  if (e.code === 'Tab') { boardHeld = false; if (game) game.hud.showBoard(false); }
  keys.delete(e.code);
  const act = codeToAction.get(e.code);
  if (act) held.delete(act);
  applyKeys();
  // Radialmenü: beim Loslassen den angezeigten Eintrag senden (wenn die Maus eine Richtung gewählt hat)
  if (radial && act === radial.group && radial.sel >= 0 && performance.now() - radial.at > 120) radialPick(radial.sel);
});
addEventListener('blur', clearInput);

bindCanvas();
// ---------- Funk-Radialmenü ----------
let radial = null;
function radialOpen(group) {
  if (!game || !game.player.alive) return;
  radialClose();
  const items = RADIO_GROUPS[group];
  const box = $('radial');
  const R = 128;
  box.innerHTML = `<div class="rtitle">${t(group)}</div><div class="rhint">${t('radioHint')}</div>` + items.map((k, i) => {
    const a = -Math.PI / 2 + (i / items.length) * Math.PI * 2;
    return `<div class="ritem" data-i="${i}" style="left:${Math.cos(a) * R * 1.55}px;top:${Math.sin(a) * R}px"><b>${i + 1}</b> ${t(k)}</div>`;
  }).join('');
  box.classList.remove('hidden');
  radial = { group, items, x: 0, y: 0, sel: -1, at: performance.now(), box };
  const i = game.player.input; i.fire = false;
}
function radialMove(dx, dy) {
  radial.x = Math.max(-90, Math.min(90, radial.x + dx)); radial.y = Math.max(-90, Math.min(90, radial.y + dy));
  const n = radial.items.length;
  if (Math.hypot(radial.x, radial.y) < 25) radial.sel = -1;
  else {
    let a = Math.atan2(radial.y, radial.x) + Math.PI / 2;
    if (a < 0) a += Math.PI * 2;
    radial.sel = Math.round(a / (Math.PI * 2 / n)) % n;
  }
  radial.box.querySelectorAll('.ritem').forEach((el) => el.classList.toggle('sel', +el.dataset.i === radial.sel));
}
function radialPick(i) {
  if (!radial) return;
  const key = radial.items[i];
  radialClose();
  if (key && game) issueRadio(game, key);
}
function radialClose() { if (radial) { radial.box.classList.add('hidden'); radial = null; } }

function onCanvasDown(e) {
  if (!game || !locked()) return;
  if (!game.player.alive) { if (e.button === 0) game.nextSpec(1); if (e.button === 2) game.nextSpec(-1); return; }
  if (radial) { if (e.button === 0 && radial.sel >= 0) radialPick(radial.sel); else radialClose(); return; }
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
  if (radial) { radialMove(e.movementX, e.movementY); return; }
  let s = 0.0022 * opts.sens;
  const def = p.curDef();
  if (p.zoom && def.zoom) s *= def.zoom[p.zoom - 1] / 90;
  p.yaw -= e.movementX * s;
  p.pitch = Math.max(-1.5, Math.min(1.5, p.pitch - e.movementY * s * (opts.invert ? -1 : 1)));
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
