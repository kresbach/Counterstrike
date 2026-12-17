// Stimmen über die Sprachausgabe des Browsers: Funksprüche des eigenen Teams und kurze Rufe
// von Spielern in der Nähe (Gegner und Kameraden). Jede Figur bekommt eine eigene Tonlage.
import { lang } from './i18n.js';

const synth = typeof window !== 'undefined' && window.speechSynthesis ? window.speechSynthesis : null;
let enabled = true, master = 0.6, voices = [], pending = 0, lastAt = 0;

function loadVoices() { if (synth) voices = synth.getVoices() || []; }
if (synth) { loadVoices(); synth.addEventListener && synth.addEventListener('voiceschanged', loadVoices); }

// mehrere Stimmen der Sprache bevorzugen, damit Bots verschieden klingen
function pickVoice(seed) {
  const code = lang() === 'en' ? 'en' : 'de';
  const list = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith(code));
  if (!list.length) return null;
  const local = list.filter((v) => v.localService);
  const pool = local.length ? local : list;
  return pool[seed % pool.length];
}

function hash(s) { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }

// Rufe der Spielfiguren
const SHOUT = {
  de: { nade: ['Granate!', 'Achtung, Granate!'], flash: ['Blendgranate!', 'Augen zu!'], smoke: ['Rauch!'], reload: ['Nachladen!', 'Lade nach!', 'Deckt mich!'], spot: ['Da ist einer!', 'Kontakt!', 'Gegner!'], hurt: ['Bin getroffen!', 'Argh!'], kill: ['Erwischt!', 'Einer weniger!', 'Ausgeschaltet!'] },
  en: { nade: ['Grenade!', 'Fire in the hole!'], flash: ['Flashbang!', 'Flash out!'], smoke: ['Smoke out!'], reload: ['Reloading!', 'Cover me!'], spot: ['Contact!', 'Enemy spotted!', 'There he is!'], hurt: ['I am hit!', 'Argh!'], kill: ['Got him!', 'Enemy down!', 'One less!'] },
};

export const Voice = {
  setEnabled(v) { enabled = !!v; if (!v && synth) synth.cancel(); },
  setVolume(v) { master = v; },
  available() { return !!synth; },
  // name: Sprecher (Tonlage), text: fertiger Text, vol 0..1, prio: wichtig (Funk) oder Ruf
  say(name, text, vol = 1, radio = false) {
    if (!synth || !enabled || !text || master <= 0 || vol <= 0.03) return;
    const now = performance.now();
    // nicht zuschütten: höchstens zwei Sätze in der Warteschlange, Rufe nur wenn frei
    if (pending >= 2 || (!radio && pending >= 1) || (!radio && now - lastAt < 700)) return;
    lastAt = now;
    const u = new SpeechSynthesisUtterance(text.replace(/[–—]/g, ','));
    const h = hash(name || 'x');
    const v = pickVoice(h);
    if (v) u.voice = v;
    u.lang = lang() === 'en' ? 'en-US' : 'de-DE';
    u.pitch = 0.75 + (h % 7) * 0.08;
    u.rate = radio ? 1.15 + (h % 3) * 0.05 : 1.3;
    u.volume = Math.max(0, Math.min(1, vol * master * 1.3));
    pending++;
    const done = () => { pending = Math.max(0, pending - 1); };
    u.onend = done; u.onerror = done;
    try { synth.speak(u); } catch (e) { done(); }
  },
  shout(name, kind, vol) {
    const set = SHOUT[lang() === 'en' ? 'en' : 'de'][kind];
    if (!set) return;
    this.say(name, set[Math.floor(Math.random() * set.length)], vol, false);
  },
  stop() { if (synth) synth.cancel(); pending = 0; },
};
