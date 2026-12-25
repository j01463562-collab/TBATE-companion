// Makes a floating panel behave like a window: drag it by its top, pull any edge or corner, double-click the top to put it back.
const STYLE = `
.lw-frame{position:fixed;pointer-events:none;background:none;border:0;margin:0;padding:0}
.lw-grip{position:absolute;pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none}
.lw-grip.n{top:-5px;left:14px;right:14px;height:9px;cursor:ns-resize}.lw-grip.s{bottom:-5px;left:14px;right:14px;height:10px;cursor:ns-resize}
.lw-grip.w{left:-5px;top:14px;bottom:14px;width:9px;cursor:ew-resize}.lw-grip.e{right:-5px;top:14px;bottom:14px;width:9px;cursor:ew-resize}
.lw-grip.nw,.lw-grip.ne,.lw-grip.sw,.lw-grip.se{width:18px;height:18px}.lw-grip.se{width:24px;height:24px}
.lw-grip.nw{left:-5px;top:-5px;cursor:nwse-resize}.lw-grip.se{right:-5px;bottom:-5px;cursor:nwse-resize}.lw-grip.ne{right:-5px;top:-5px;cursor:nesw-resize}.lw-grip.sw{left:-5px;bottom:-5px;cursor:nesw-resize}
.lw-grip.se::after{content:"";position:absolute;right:10px;bottom:10px;width:9px;height:9px;border-right:2px solid #fff;border-bottom:2px solid #fff;border-radius:0 0 4px;opacity:.65;filter:drop-shadow(0 0 1px #000)}
.lw-grip.se:hover::after,.lw-grip.se:focus-visible::after{opacity:1}.lw-grip:focus-visible{outline:none}
.lw-moving,.lw-moving *{user-select:none!important;-webkit-user-select:none!important}
@media (pointer:coarse){.lw-grip.sw,.lw-grip.se{width:34px;height:34px}}
`;
const SIDES = ['n', 's', 'w', 'e', 'nw', 'ne', 'sw', 'se'];
/** The edges and corners you pull. They lie on top of the panel and a little outside it, so a rounded corner can be caught too. */
export function makeFrame(down, keys) {
  if (!document.getElementById('lw-win-style')) { const s = document.createElement('style'); s.id = 'lw-win-style'; s.textContent = STYLE; document.head.append(s); }
  const frame = document.createElement('div'); frame.className = 'lw-frame';
  for (const s of SIDES) {
    const g = document.createElement('div'); g.className = `lw-grip ${s}`; g.dataset.grip = s;
    if (s === 'se') { g.tabIndex = 0; g.title = 'Drag to resize'; g.setAttribute('role', 'separator'); g.setAttribute('aria-label', 'Resize. Use the arrow keys.'); }
    frame.append(g);
  }
  frame.addEventListener('pointerdown', down); frame.addEventListener('keydown', keys);
  let box = null; const eye = typeof ResizeObserver === 'function' ? new ResizeObserver(() => sync()) : null;
  /** Lay the frame around the panel; with none it goes away. */
  function sync() {
    const r = box?.isConnected ? box.getBoundingClientRect() : null;
    if (!r?.width) { frame.remove(); return; }
    if (box.nextSibling !== frame) box.after(frame);
    Object.assign(frame.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, zIndex: getComputedStyle(box).zIndex });
  }
  const ends = ['transitionend', 'animationend']; // a panel that slides in ends up elsewhere without changing its size
  return { around(b) { if (b !== box) { eye?.disconnect(); for (const n of ends) { box?.removeEventListener(n, sync); b?.addEventListener(n, sync); } box = b; if (b) eye?.observe(b); } sync(); } };
}
const fit = (v, lo, hi) => Math.max(lo, Math.min(Math.max(lo, hi), v));

/**
 * host: element that hears the pointer. el(): the panel itself (it may be redrawn). drag: selector of what it can be grabbed by.
 * get()/set(geo): where the place and size are kept, as { x, y, w, h }; w and h are missing until it has been resized.
 * small(): true while folded (moves, but keeps its own size). off(): true while it should not be a window at all.
 */
export function makeWindow({ host, el, drag, get, set, min = [260, 180], small = () => false, off = () => false, changed = () => {} }) {
  const frame = makeFrame((e) => down(e), (e) => keys(e));
  const clear = (z) => { for (const k of ['left', 'top', 'right', 'bottom', 'width', 'height', 'maxWidth', 'maxHeight', 'position', 'margin']) z[k] = ''; };

  function place() {
    const box = el(); if (!box) { frame.around(null); return; }
    settle(box); frame.around(off() || small() ? null : box);
  }
  function settle(box) {
    const folded = small(), none = off();
    const z = box.style, g = none ? null : get();
    clear(z); box.classList.toggle('sized', !!g?.w && !folded);
    if (!g) { changed(box, null); return; }
    z.position = 'fixed'; z.margin = '0'; z.right = z.bottom = 'auto'; z.maxWidth = 'none';
    const w = g.w && !folded ? fit(g.w, Math.min(min[0], innerWidth), innerWidth) : 0, h = g.h && !folded ? fit(g.h, Math.min(min[1], innerHeight), innerHeight) : 0;
    if (w) z.width = `${w}px`;
    if (h) { z.height = `${h}px`; z.maxHeight = 'none'; }
    const W = w || box.offsetWidth, H = h || Math.min(box.offsetHeight, folded ? 80 : min[1]);
    const x = fit(g.x, 0, innerWidth - W), y = fit(g.y, 0, innerHeight - H);
    z.left = `${x}px`; z.top = `${y}px`;
    if (!h && !folded) z.maxHeight = `${Math.max(min[1], innerHeight - y - 8)}px`;            // the lower corners stay within reach
    changed(box, { w, h });
  }

  let tapped = 0;
  function down(e) {
    const box = el(); if (!box || off() || e.button > 0 || !e.target.closest) return;
    const grip = e.target.closest('.lw-grip'), bar = !grip && e.target.closest(drag);
    if (!(grip || box.contains(bar)) || (!grip && e.target.closest('button,a,input,select,textarea,summary,label'))) return;
    const side = grip?.dataset.grip || '', r = box.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY;
    let on = false;
    const move = (v) => {
      if (v.pointerId !== e.pointerId) return;
      const dx = v.clientX - x0, dy = v.clientY - y0;
      if (!on && Math.hypot(dx, dy) < 4) return;
      if (!on) { on = true; box.classList.add('lw-moving'); }
      const old = get() || {};
      if (!side) set({ ...old, x: fit(r.left + dx, 0, innerWidth - r.width), y: fit(r.top + dy, 0, innerHeight - 40) });
      else {
        const L = side.includes('w'), T = side.includes('n'), wide = L || side.includes('e'), tall = T || side.includes('s');
        const w = wide ? fit(L ? r.width - dx : r.width + dx, min[0], L ? r.right : innerWidth - r.left) : r.width;
        const h = tall ? fit(T ? r.height - dy : r.height + dy, min[1], T ? r.bottom : innerHeight - r.top) : old.h;
        set({ x: L ? r.right - w : r.left, y: T ? r.bottom - h : r.top, w, ...(h ? { h } : {}) });
      }
      place();
    };
    const up = (v) => {
      if (v.pointerId !== e.pointerId) return;
      removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
      el()?.classList.remove('lw-moving');
      if (on) {                                                                               // letting go is not a click
        tapped = 0; set(get(), true);
        const eat = (c) => { c.stopPropagation(); c.preventDefault(); };
        addEventListener('click', eat, { capture: true, once: true }); setTimeout(() => removeEventListener('click', eat, true), 0);
      } else if (bar) { const t = Date.now(); if (t - tapped < 380) { tapped = 0; set(null, true); place(); } else tapped = t; }
    };
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    if (e.pointerType !== 'touch' || grip) e.preventDefault();
  }
  function keys(e) {
    const step = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
    if (!step || !e.target.closest?.('.lw-grip')) return;
    e.preventDefault(); e.stopPropagation();
    const r = el().getBoundingClientRect();
    set({ x: r.left, y: r.top, w: fit(r.width + step[0], min[0], innerWidth - r.left), h: fit(r.height + step[1], min[1], innerHeight - r.top) }, true); place();
  }
  host.addEventListener('pointerdown', down);
  return { place };
}
