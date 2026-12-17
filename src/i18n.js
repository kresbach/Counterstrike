// Sprachen: Deutsch (Standard) und Englisch.
// Feste Menütexte tragen data-i18n="schlüssel" im HTML (deutscher Text steht dort selbst),
// Texte aus dem Programm laufen über t('schlüssel', ...werte) mit Platzhaltern {0}, {1}, …
let LANG = 'de';

const DE = {};
const EN = {
  // ---- Menü ----
  sub: 'Tactical shooter · Eight maps · Attackers vs. defenders with bots',
  tabGame: 'Game', tabGfx: 'Graphics', tabCtrl: 'Controls', tabXhair: 'Crosshair',
  lang: 'Language', map: 'Map', mapOase: 'Oasis (desert)', mapAltstadt: 'Old Town (Mediterranean)', mapBorgo: 'Borgo (Tuscany)',
  mapTempel: 'Temple (jungle)', mapWerft: 'Shipyard (harbour)', mapZitadelle: 'Citadel (desert fortress)', mapBergdorf: 'Mountain village (snow)', mapBahnhof: 'Railway station (city)',
  team: 'Team', teamT: 'Terrorists', teamCT: 'Counter-Terrorists', auto: 'Automatic',
  size: 'Players per team', diff: 'Bot difficulty', diffEasy: 'Easy', diffMid: 'Medium', diffHard: 'Hard', diffMix: 'Mixed',
  freeze: 'Freeze time (buying)', vol: 'Volume',
  gfx: 'Graphics', gfxLow: 'Fast', gfxHigh: 'Nice', res: 'Resolution', resAuto: 'Auto',
  resHint: '“Auto” lowers the resolution as soon as the frame rate drops below 60 and raises it again when there is headroom.',
  api: 'Renderer', full: 'Fullscreen', fps: 'Performance overlay', off: 'Off', on: 'On',
  sens: 'Mouse sensitivity', raw: 'Mouse acceleration', rawOff: 'Off (raw input)', rawOn: 'System',
  rawHint: '“Off” uses the mouse movement 1:1 without the operating system’s acceleration – same hand movement, same turn angle.',
  invert: 'Invert mouse', voice: 'Voices (radio and shouts)', bindHint: 'Click a key and press the new key (Esc cancels). Tab, Esc and mouse buttons are fixed.',
  bindReset: 'Default keys',
  xLen: 'Length', xThick: 'Thickness', xGap: 'Gap', xAlpha: 'Opacity', xColor: 'Colour', xDot: 'Centre dot', xOutline: 'Outline',
  xDyn: 'Movement spread', xReset: 'Reset', start: 'Start game',
  // Pause / Spielende / Laden
  pauseTitle: 'PAUSE', resume: 'Resume', quit: 'Main menu', again: 'Play again',
};

export function setLang(l) { LANG = l === 'en' ? 'en' : 'de'; document.documentElement.lang = LANG; applyStatic(); }
export function lang() { return LANG; }

// Deutsch steht im Programm direkt: t(key, deText, ...werte) wäre doppelt, daher Tabellen hier
export function addTexts(de, en) { Object.assign(DE, de); Object.assign(EN, en); }

export function t(key, ...args) {
  let s = (LANG === 'en' ? EN[key] : DE[key]) ?? DE[key] ?? EN[key] ?? key;
  if (args.length) s = s.replace(/\{(\d)\}/g, (m, i) => (args[+i] ?? ''));
  return s;
}

// statische Texte im HTML umschalten (deutscher Originaltext wird beim ersten Mal gemerkt)
export function applyStatic(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    if (el.dataset.de == null) el.dataset.de = el.textContent;
    const k = el.dataset.i18n;
    el.textContent = LANG === 'en' ? (EN[k] ?? el.dataset.de) : el.dataset.de;
  });
}
