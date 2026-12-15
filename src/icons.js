// Einfache, eigene Silhouetten für den Killfeed (SVG, Blickrichtung nach rechts wie beim Schützen)
const P = {
  pistol: 'M2 4h22v3h-3v1h-9l-1.5 9h-5l1.5-9H2z M14 8h3l-1 3h-3z',
  smg: 'M2 6h6l2-2h20v4h-4l-1 2h-6l-1.5 8h-4l1-8h-3l-1 4H4l1-5H2z M28 4h6v2h-6z',
  rifle: 'M1 8l5-2h6l2-2h24v3h4v2h-9l-1 2h-6l-2 7h-4l1-7h-2l-2 2h-7l-2 2H1z M36 3h2v1h-2z',
  shotgun: 'M1 8l6-2h8l2-1h26v3H22l-1 2h-6l-2 3H8l1-3H1z M22 9h14v2H22z',
  sniper: 'M1 9l6-3h6l2-1h29v2H22l-1 2h-5l-2 6h-4l1-6H8l-2 2H1z M16 1h10v3H16z',
  mg: 'M1 8l6-2h6l2-2h27v3h-6l-1 2h-6v5h-9v-5h-1l-2 6h-4l1-6H7l-2 2H1z M42 5h3v1h-3z',
  knife: 'M2 9h10l2-2h3v6h-3l-2-2H2z M17 7l22 1-4 4-18 1z',
  grenade: 'M8 6a6 6 0 1 0 0.01 0z M10 3h5v3h-5z M15 2l5 1-1 2-4-1z',
  c4: 'M2 4h22v12H2z M5 6h9v4H5z M16 6h6v2h-6z',
  world: 'M10 2a7 7 0 0 1 7 7v3l-2 1v3h-3v-2h-1v2H8v-2H7v2H4v-3l-2-1V9a7 7 0 0 1 8-7z M6 8a2 2 0 1 0 .01 0z M14 8a2 2 0 1 0 .01 0z',
};
const WIDTH = { pistol: 26, smg: 36, rifle: 44, shotgun: 44, sniper: 46, mg: 46, knife: 40, grenade: 22, c4: 26, world: 20 };

export function weaponIcon(def) {
  let k = 'world';
  if (def) {
    if (def.type === 'grenade' || /Granate/.test(def.name || '')) k = 'grenade';
    else if (def.type === 'c4' || def.name === 'Bombe') k = 'c4';
    else if (P[def.type]) k = def.type;
  }
  const w = WIDTH[k];
  return `<svg class="wicon" viewBox="0 0 ${w} 20" width="${w * 1.15}" height="23"><path fill="currentColor" d="${P[k]}"/></svg>`;
}
export const HEADSHOT_ICON = '<svg class="wicon" viewBox="0 0 20 20" width="20" height="20"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 1v6M10 13v6M1 10h6M13 10h6" stroke="currentColor" stroke-width="2"/></svg>';
export const WALLBANG_ICON = '<svg class="wicon" viewBox="0 0 20 20" width="18" height="18"><path fill="currentColor" d="M2 2h7v4H2zM11 2h7v4h-7zM2 8h4v4H2zM8 8h7v4H8zM2 14h7v4H2zM11 14h7v4h-7z"/><path d="M0 19L20 1" stroke="#ff8a50" stroke-width="2.2"/></svg>';
