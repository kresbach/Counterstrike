// Gedächtnis der Bots über ein Spiel: welche Plätze und Routen Erfolg hatten, wo Verteidiger
// starben und welchen Platz die Angreifer bevorzugen. Daraus wählen beide Seiten jede Runde neu –
// mit etwas Zufall, damit sie nicht berechenbar werden.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function pick(weights) {
  const sum = weights.reduce((s, w) => s + w, 0);
  let r = Math.random() * sum;
  for (let i = 0; i < weights.length; i++) { r -= weights[i]; if (r <= 0) return i; }
  return weights.length - 1;
}

export class BotMemory {
  constructor() {
    this.site = { A: { w: 0, l: 0 }, B: { w: 0, l: 0 } };
    this.route = {};          // 'A0' -> { w, l, deaths }
    this.attacked = { A: 0, B: 0 }; // wie oft (gewichtet) die Angreifer welchen Platz nahmen
    this.holdDeaths = {};     // 'A3' -> Anzahl gefallener Verteidiger an diesem Posten
    this.lastSites = [];
    this.cur = null;          // Plan der laufenden Runde
  }
  r(key) { return this.route[key] || (this.route[key] = { w: 0, l: 0, deaths: 0 }); }

  // Angreifer: Platz wählen (Erfolg zählt, Niederlagen schrecken ab, nicht dreimal gleich)
  chooseSite() {
    const w = ['A', 'B'].map((s) => {
      const st = this.site[s];
      let v = clamp(1 + (st.w - st.l * 0.9) * 0.35, 0.25, 3);
      const n = this.lastSites.length;
      if (n >= 2 && this.lastSites[n - 1] === s && this.lastSites[n - 2] === s) v *= 0.35;
      return v;
    });
    return pick(w) === 0 ? 'A' : 'B';
  }
  // Route je Platz: Gewicht aus Siegen/Niederlagen und Verlusten auf dem Weg
  routeWeights(site, n) {
    const out = [];
    for (let i = 0; i < n; i++) { const st = this.r(site + i); out.push(clamp(1 + (st.w - st.l) * 0.4 - st.deaths * 0.08, 0.2, 3)); }
    return out;
  }
  chooseRoute(site, n) { return pick(this.routeWeights(site, n)); }

  // Verteidiger: Anteil auf Platz A nach dem bisherigen Verhalten der Angreifer
  shareA() { return clamp((this.attacked.A + 1) / (this.attacked.A + this.attacked.B + 2), 0.2, 0.8); }
  holdWeight(site, i) { return 1 / (1 + (this.holdDeaths[site + i] || 0) * 0.7); }

  startRound(site, routes) { this.cur = { site, routes: [...new Set(routes)] }; }
  // Tod während der Runde
  died(e) {
    if (!e.isBot || !e.brain) return;
    if (e.team === 'T' && this.cur && e.brain.routeIdx != null) this.r(this.cur.site + e.brain.routeIdx).deaths++;
    if (e.team === 'CT' && e.brain.holdKey) this.holdDeaths[e.brain.holdKey] = (this.holdDeaths[e.brain.holdKey] || 0) + 1;
  }
  // Rundenende: Ergebnis der Angreifer-Taktik eintragen; attackedSite = gelegter Platz bzw. Plan
  endRound(winner, attackedSite) {
    const c = this.cur;
    if (c) {
      const won = winner === 'T';
      this.site[c.site][won ? 'w' : 'l']++;
      for (const ri of c.routes) this.r(c.site + ri)[won ? 'w' : 'l']++;
      this.lastSites.push(c.site);
    }
    for (const s of ['A', 'B']) this.attacked[s] *= 0.8;
    if (attackedSite === 'A' || attackedSite === 'B') this.attacked[attackedSite] += 1;
    this.cur = null;
  }
}
