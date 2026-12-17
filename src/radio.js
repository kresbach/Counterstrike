// Funkbefehle des Spielers (Radialmenü auf Z / X / C) und die Reaktion der Bots im eigenen Team.
import { SITES, CT_HOLDS, T_HOLDS } from './map.js';
import { addTexts, t } from './i18n.js';

// Gruppen: Befehle, Team, Meldungen. Jeder Eintrag: Textschlüssel und Kennung der Aktion.
export const RADIO_GROUPS = {
  radioZ: ['r_follow', 'r_cover', 'r_hold', 'r_smokeA', 'r_smokeB', 'r_goA', 'r_goB'],
  radioX: ['r_help', 'r_regroup', 'r_go', 'r_fallback', 'r_ok', 'r_no'],
  radioC: ['r_spotted', 'r_enemyA', 'r_enemyB', 'r_clear', 'r_inpos', 'r_bombhere'],
};

addTexts({
  radioZ: 'Befehle', radioX: 'Team', radioC: 'Meldungen',
  r_follow: 'Folgt mir!', r_cover: 'Gebt mir Deckung!', r_hold: 'Haltet die Stellung!', r_smokeA: 'Rauch auf A!', r_smokeB: 'Rauch auf B!',
  r_goA: 'Alle zu A!', r_goB: 'Alle zu B!', r_help: 'Brauche Hilfe!', r_regroup: 'Sammeln bei mir!', r_go: 'Los, los, los!', r_fallback: 'Rückzug!',
  r_ok: 'Verstanden!', r_no: 'Negativ!', r_spotted: 'Gegner gesichtet!', r_enemyA: 'Gegner bei A!', r_enemyB: 'Gegner bei B!', r_clear: 'Bereich gesichert.',
  r_inpos: 'Bin in Position.', r_bombhere: 'Die Bombe ist hier!', r_ack: 'Verstanden!', r_ack2: 'Bin unterwegs!', r_ack3: 'Mache ich!', r_nosmoke: 'Hab keinen Rauch mehr!',
  radioHint: 'Maus in die Richtung bewegen und Taste loslassen · Ziffer wählt direkt · Esc schließt',
}, {
  radioZ: 'Commands', radioX: 'Team', radioC: 'Reports',
  r_follow: 'Follow me!', r_cover: 'Cover me!', r_hold: 'Hold this position!', r_smokeA: 'Smoke A!', r_smokeB: 'Smoke B!',
  r_goA: 'Everyone to A!', r_goB: 'Everyone to B!', r_help: 'Need backup!', r_regroup: 'Regroup on me!', r_go: 'Go, go, go!', r_fallback: 'Fall back!',
  r_ok: 'Roger that!', r_no: 'Negative!', r_spotted: 'Enemy spotted!', r_enemyA: 'Enemy at A!', r_enemyB: 'Enemy at B!', r_clear: 'Sector clear.',
  r_inpos: 'In position.', r_bombhere: 'The bomb is here!', r_ack: 'Roger!', r_ack2: 'On my way!', r_ack3: 'Copy that!', r_nosmoke: 'I am out of smokes!',
  radioHint: 'Move the mouse towards an entry and release the key · number picks directly · Esc closes',
});

const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

// eigene Bots, nach Abstand zum Spieler sortiert
function mates(g) {
  const p = g.player;
  return g.entities.filter((e) => e.isBot && e.alive && e.team === p.team).sort((a, b) => dist(a.pos, p.pos) - dist(b.pos, p.pos));
}

function ack(g, bot, key = null) {
  if (!bot) return;
  const k = key || ['r_ack', 'r_ack2', 'r_ack3'][Math.floor(Math.random() * 3)];
  setTimeout(() => { if (bot.alive && g.player) g.hud.radio(bot.name, t(k), bot.team); }, 500 + Math.random() * 500);
}

function order(bot, o, g) { bot.brain.order = { ...o, until: g.now + o.dur }; bot.brain.path = null; }

// Bots schicken die Bombe/Haltepositionen auf einen Platz
function sendTo(g, bots, site) {
  for (const b of bots) {
    b.brain.order = null;
    if (b.team === 'T') {
      b.brain.site = site; b.brain.waypoints = []; b.brain.hold = null;
      if (T_HOLDS[site]) b.brain.pickHold(T_HOLDS[site], site);
    } else if (CT_HOLDS[site]) b.brain.pickHold(CT_HOLDS[site], site);
  }
  if (g.player.team === 'T' && g.tactics.T) { g.tactics.T.site = site; g.tactics.T.phase = 'execute'; g.tactics.T.goAt = g.now; }
  if (g.player.team === 'CT') g.tactics.CT.rotatedTo = site;
}

export function issueRadio(g, key) {
  const p = g.player;
  if (!p.alive) return;
  g.hud.radio(p.name, t(key), p.team);
  const bots = mates(g);
  const near = bots.filter((b) => dist(b.pos, p.pos) < 40);
  switch (key) {
    case 'r_follow': case 'r_regroup': {
      const list = key === 'r_follow' ? near.slice(0, 2) : bots;
      for (const b of list) order(b, { type: 'follow', who: p, dur: key === 'r_follow' ? 25 : 18 }, g);
      ack(g, list[0]);
      break;
    }
    case 'r_cover': case 'r_help': {
      const list = bots.slice(0, key === 'r_help' ? 2 : 1);
      for (const b of list) order(b, { type: 'follow', who: p, dur: 15, guard: true }, g);
      ack(g, list[0], 'r_ack2');
      break;
    }
    case 'r_hold': for (const b of near) order(b, { type: 'stay', dur: 15 }, g); ack(g, near[0]); break;
    case 'r_smokeA': case 'r_smokeB': {
      const site = key === 'r_smokeA' ? 'A' : 'B';
      const S = SITES[site];
      // Rauch zwischen Spieler und Platzmitte, 60 % des Weges
      const tgt = { x: p.pos.x + (S.center.x - p.pos.x) * 0.6, z: p.pos.z + (S.center.z - p.pos.z) * 0.6 };
      const cand = bots.filter((b) => b.nades.smoke > 0 && !b.brain.target && dist(b.pos, tgt) < 32);
      let done = false;
      for (const b of cand) {
        const plan = g.planThrow(b, tgt, 'smoke');
        if (plan && plan.err < 5) { b.brain.setThrow('smoke', plan, 0.3); ack(g, b); done = true; break; }
      }
      if (!done && bots[0]) ack(g, bots[0], 'r_nosmoke');
      break;
    }
    case 'r_goA': case 'r_goB': case 'r_enemyA': case 'r_enemyB': {
      const site = key.endsWith('A') ? 'A' : 'B';
      // Meldung: nur die Antiterroreinheit verlegt dorthin; Befehl: alle
      if (key.startsWith('r_enemy') && p.team !== 'CT') break;
      sendTo(g, key.startsWith('r_enemy') ? bots.filter((b) => !b.brain.target).slice(0, Math.max(1, bots.length - 1)) : bots, site);
      ack(g, bots[0], 'r_ack2');
      break;
    }
    case 'r_go':
      for (const b of bots) if (b.brain.order && b.brain.order.type === 'stay') b.brain.order = null;
      if (g.tactics.T && p.team === 'T') { g.tactics.T.phase = 'execute'; g.tactics.T.goAt = g.now; for (const b of bots) b.brain.waypoints = b.brain.waypoints.filter((w) => !w.stage); }
      ack(g, bots[0]);
      break;
    case 'r_fallback': {
      // zurück zum Spieler, falls er hinten steht, sonst Stellung halten
      for (const b of near) order(b, { type: 'follow', who: p, dur: 10 }, g);
      ack(g, near[0]);
      break;
    }
    case 'r_spotted': {
      // Bots schauen dorthin, wohin der Spieler zielt
      const look = g.aimPoint ? g.aimPoint() : null;
      if (look) for (const b of near) if (!b.brain.target) { b.brain.lookAt = look.clone(); b.brain.lookUntil = g.now + 3; }
      break;
    }
    default: break;
  }
}
