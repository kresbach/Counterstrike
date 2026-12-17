// Fadenkreuz: Einstellungen und Zeichnen (für HUD und Menüvorschau)
export const XHAIR_DEFAULT = { len: 7, thick: 2, gap: 4, alpha: 1, color: '#6eff6e', dot: 0, outline: 1, dyn: 0 };

export function xhairCfg(opts) {
  return { ...XHAIR_DEFAULT, ...(opts && opts.xhair) };
}

// Baut die vier Striche und den Mittelpunkt in `box` (ein 0×0-Element in der Bildmitte).
// extra: zusätzliche Spreizung in Pixeln (Bewegung/Schießen, nur mit „dyn“)
export function drawXhair(box, cfg, extra = 0) {
  if (!box.__parts) {
    box.innerHTML = '';
    box.__parts = [0, 1, 2, 3, 4].map(() => { const d = document.createElement('div'); box.appendChild(d); return d; });
  }
  const [a, b, c, d, dot] = box.__parts;
  const th = cfg.thick, len = cfg.len, gap = cfg.gap + extra;
  const shadow = cfg.outline ? '0 0 0 1px rgba(0,0,0,0.85)' : '0 0 1px rgba(0,0,0,0.6)';
  const s = (el, x, y, w, h) => {
    const st = el.style;
    st.left = x + 'px'; st.top = y + 'px'; st.width = w + 'px'; st.height = h + 'px';
    st.background = cfg.color; st.opacity = cfg.alpha; st.boxShadow = shadow; st.display = '';
  };
  s(a, -th / 2, -gap - len, th, len); s(b, -th / 2, gap, th, len);
  s(c, -gap - len, -th / 2, len, th); s(d, gap, -th / 2, len, th);
  if (cfg.dot) s(dot, -th / 2, -th / 2, th, th); else dot.style.display = 'none';
}
