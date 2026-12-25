// TBATE Companion 2.1.0 for Lumiverse. Built from index.js and the files beside it.
const __OPT = {"id":"tbate_companion","name":"TBATE Companion","short":"TBATE","about":"Where you are and who is with you in the TBATE Living World: pictures, maps and party portraits","words":["tbate","party","portrait","location","map"],"icon":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/></svg>","parts":"#tbc-float,#tbc-style,.tlv-overlay","backend":false,"below":false};

// c:css
var css_default = `/* TBATE Companion 2.0.0 */
/* styles are injected by index.js */

/* styles are injected by index.js */

/* In-chat HUD motion (TBATE Living World V8.3 regex panels carry data-tbate-hud). Without this extension the panels still show, just without motion. */
@keyframes tbateHudRise { from { opacity: 0; transform: translateY(6px) scale(.985); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes tbateHudGlow { 0% { box-shadow: 0 0 0 1px rgba(124,92,255,.18) inset, 0 0 0 rgba(124,92,255,0); } 40% { box-shadow: 0 0 0 1px rgba(124,92,255,.35) inset, 0 0 26px rgba(124,92,255,.55); } 100% { box-shadow: 0 0 0 1px rgba(124,92,255,.18) inset, 0 0 16px rgba(124,92,255,.25); } }
@keyframes tbateHudSweep { from { background-position: -160% 0; } to { background-position: 260% 0; } }
@keyframes tbateCombatPulse { 0%,100% { box-shadow: 0 0 14px rgba(220,60,50,.25); } 50% { box-shadow: 0 0 24px rgba(220,60,50,.5); } }
.mes_text [data-tbate-hud="ws"] { animation: tbateHudRise .55s ease-out both, tbateHudGlow 1.6s ease-out .2s both; }
.mes_text [data-tbate-hud="ws"] > div:first-child { background-size: 220% 100% !important; animation: tbateHudSweep 2.4s ease-in-out .3s 1; }
.mes_text [data-tbate-hud="ws"] > div:last-child > div { animation: tbateHudRise .45s ease-out both; }
.mes_text [data-tbate-hud="ws"] > div:last-child > div:nth-child(2) { animation-delay: .08s; }
.mes_text [data-tbate-hud="ws"] > div:last-child > div:nth-child(3) { animation-delay: .14s; }
.mes_text [data-tbate-hud="ws"] > div:last-child > div:nth-child(4) { animation-delay: .2s; }
.mes_text [data-tbate-hud="ws"] > div:last-child > div:nth-child(5) { animation-delay: .26s; }
.mes_text [data-tbate-hud="ws"] > div:last-child > div:nth-child(n+6) { animation-delay: .32s; }
.mes_text [data-tbate-hud="combat"] { animation: tbateHudRise .5s ease-out both, tbateCombatPulse 2.2s ease-in-out .5s 2; }
.mes_text [data-tbate-hud="ledger"] { animation: tbateHudRise .5s ease-out .35s both; }
@media (prefers-reduced-motion: reduce) { .mes_text [data-tbate-hud], .mes_text [data-tbate-hud] * { animation: none !important; } }
`;

// c:app
function app_default(__B, __HERE) {
  (() => {
    var STYLE = `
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
`, SIDES = ["n", "s", "w", "e", "nw", "ne", "sw", "se"];
    function makeFrame(down, keys) {
      if (!document.getElementById("lw-win-style")) {
        let s = document.createElement("style");
        s.id = "lw-win-style", s.textContent = STYLE, document.head.append(s);
      }
      let frame = document.createElement("div");
      frame.className = "lw-frame";
      for (let s of SIDES) {
        let g = document.createElement("div");
        g.className = `lw-grip ${s}`, g.dataset.grip = s, s === "se" && (g.tabIndex = 0, g.title = "Drag to resize", g.setAttribute("role", "separator"), g.setAttribute("aria-label", "Resize. Use the arrow keys.")), frame.append(g);
      }
      frame.addEventListener("pointerdown", down), frame.addEventListener("keydown", keys);
      let box = null, eye = typeof ResizeObserver == "function" ? new ResizeObserver(() => sync()) : null;
      function sync() {
        let r = box?.isConnected ? box.getBoundingClientRect() : null;
        if (!r?.width) {
          frame.remove();
          return;
        }
        box.nextSibling !== frame && box.after(frame), Object.assign(frame.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, zIndex: getComputedStyle(box).zIndex });
      }
      let ends = ["transitionend", "animationend"];
      return { around(b) {
        if (b !== box) {
          eye?.disconnect();
          for (let n of ends)
            box?.removeEventListener(n, sync), b?.addEventListener(n, sync);
          box = b, b && eye?.observe(b);
        }
        sync();
      } };
    }
    var fit = (v, lo, hi) => Math.max(lo, Math.min(Math.max(lo, hi), v));
    function makeWindow({ host, el, drag, get, set, min = [260, 180], small = () => !1, off = () => !1, changed = () => {
    } }) {
      let frame = makeFrame((e) => down(e), (e) => keys(e)), clear = (z) => {
        for (let k of ["left", "top", "right", "bottom", "width", "height", "maxWidth", "maxHeight", "position", "margin"]) z[k] = "";
      };
      function place() {
        let box = el();
        if (!box) {
          frame.around(null);
          return;
        }
        settle(box), frame.around(off() || small() ? null : box);
      }
      function settle(box) {
        let folded = small(), none = off(), z = box.style, g = none ? null : get();
        if (clear(z), box.classList.toggle("sized", !!g?.w && !folded), !g) {
          changed(box, null);
          return;
        }
        z.position = "fixed", z.margin = "0", z.right = z.bottom = "auto", z.maxWidth = "none";
        let w = g.w && !folded ? fit(g.w, Math.min(min[0], innerWidth), innerWidth) : 0, h = g.h && !folded ? fit(g.h, Math.min(min[1], innerHeight), innerHeight) : 0;
        w && (z.width = `${w}px`), h && (z.height = `${h}px`, z.maxHeight = "none");
        let W = w || box.offsetWidth, H = h || Math.min(box.offsetHeight, folded ? 80 : min[1]), x = fit(g.x, 0, innerWidth - W), y = fit(g.y, 0, innerHeight - H);
        z.left = `${x}px`, z.top = `${y}px`, !h && !folded && (z.maxHeight = `${Math.max(min[1], innerHeight - y - 8)}px`), changed(box, { w, h });
      }
      let tapped = 0;
      function down(e) {
        let box = el();
        if (!box || off() || e.button > 0 || !e.target.closest) return;
        let grip = e.target.closest(".lw-grip"), bar = !grip && e.target.closest(drag);
        if (!(grip || box.contains(bar)) || !grip && e.target.closest("button,a,input,select,textarea,summary,label")) return;
        let side = grip?.dataset.grip || "", r = box.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY, on = !1, move = (v) => {
          if (v.pointerId !== e.pointerId) return;
          let dx = v.clientX - x0, dy = v.clientY - y0;
          if (!on && Math.hypot(dx, dy) < 4) return;
          on || (on = !0, box.classList.add("lw-moving"));
          let old = get() || {};
          if (!side) set({ ...old, x: fit(r.left + dx, 0, innerWidth - r.width), y: fit(r.top + dy, 0, innerHeight - 40) });
          else {
            let L = side.includes("w"), T = side.includes("n"), wide = L || side.includes("e"), tall = T || side.includes("s"), w = wide ? fit(L ? r.width - dx : r.width + dx, min[0], L ? r.right : innerWidth - r.left) : r.width, h = tall ? fit(T ? r.height - dy : r.height + dy, min[1], T ? r.bottom : innerHeight - r.top) : old.h;
            set({ x: L ? r.right - w : r.left, y: T ? r.bottom - h : r.top, w, ...h ? { h } : {} });
          }
          place();
        }, up = (v) => {
          if (v.pointerId === e.pointerId) {
            if ((0, __B.offWindow)("pointermove", move), (0, __B.offWindow)("pointerup", up), (0, __B.offWindow)("pointercancel", up), el()?.classList.remove("lw-moving"), on) {
              tapped = 0, set(get(), !0);
              let eat = (c) => {
                c.stopPropagation(), c.preventDefault();
              };
              (0, __B.onWindow)("click", eat, { capture: !0, once: !0 }), setTimeout(() => (0, __B.offWindow)("click", eat, !0), 0);
            } else if (bar) {
              let t = Date.now();
              t - tapped < 380 ? (tapped = 0, set(null, !0), place()) : tapped = t;
            }
          }
        };
        (0, __B.onWindow)("pointermove", move), (0, __B.onWindow)("pointerup", up), (0, __B.onWindow)("pointercancel", up), (e.pointerType !== "touch" || grip) && e.preventDefault();
      }
      function keys(e) {
        let step = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
        if (!step || !e.target.closest?.(".lw-grip")) return;
        e.preventDefault(), e.stopPropagation();
        let r = el().getBoundingClientRect();
        set({ x: r.left, y: r.top, w: fit(r.width + step[0], min[0], innerWidth - r.left), h: fit(r.height + step[1], min[1], innerHeight - r.top) }, !0), place();
      }
      return host.addEventListener("pointerdown", down), { place };
    }
    var TBC_HERE = (() => {
      try {
        return new URL(".", __HERE).href;
      } catch {
        return "";
      }
    })();
    function TBC_ASSET(path) {
      return TBC_HERE ? TBC_HERE + "images/" + path : null;
    }
    var TBATE_INDEX = { v: 1, source: "TBATE visual archive st_location_index.json (538 locations) + 9 places named on the official Alacrya map", locs: [{ i: "TBL-0001", n: "Dicathen", p: null, f: null, q: 0, k: [["dicathen", 1]], img: [{ id: "IMG-0082", u: "https://static.wikia.nocookie.net/thebate/images/2/2e/Dicathen.png/revision/latest?cb=20200113134418", f: "DICATHEN_001.webp", v: "C", r: "map", s: "https://tbate.fandom.com/wiki/File:Dicathen.png", a: "Official TBATE webcomic/novel art", d: "Colour map of Dicathen on black: green Elenoir in the north, Sapin west, Beast Glades east, Darv south, with labelled cities in white." }, { id: "IMG-0083", u: "https://static.wikia.nocookie.net/thebate/images/0/04/Detailed_Dicathen_Map.jpeg/revision/latest?cb=20211125012818", f: "DICATHEN_002.webp", v: "C", r: "map", s: "https://tbate.fandom.com/wiki/File:Detailed_Dicathen_Map.jpeg", a: "Official TBATE webcomic/novel art", d: "Greyscale official parchment map of Dicathen with labels for Elenoir, Sapin, Darv, the Beast Glades and their cities, the Wall, Dragonspire Inn, Dire Tombs, Wid" }, { id: "IMG-0088", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "DICATHEN_006.webp", v: "C", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }, { id: "IMG-0089", u: "https://static.wixstatic.com/media/f2abb2_6bd2bd5e08f1485c9dc30c3326af6942~mv2.jpg", f: "DICATHEN_007.webp", v: "X", r: "contextual", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Unlabelled version of the official Dicathen map." }, { id: "IMG-0084", u: "https://static.wikia.nocookie.net/thebate/images/4/41/Arthur%27s_Dicathen_Map.png/revision/latest?cb=20200118104556", f: "DICATHEN_003.webp", v: "X", r: "map", s: "https://tbate.fandom.com/wiki/File:Arthur%27s_Dicathen_Map.png", a: "Official TBATE webcomic/novel art", d: "Hand-drawn notebook map of Dicathen with arrows naming the kingdoms and Beast Glades and rough city marks." }, { id: "IMG-0086", u: "https://static.wikia.nocookie.net/thebate/images/2/25/Dicathen-Map.png/revision/latest?cb=20200219114051", f: "DICATHEN_005.webp", v: "X", r: "map", s: "https://tbate.fandom.com/wiki/File:Dicathen-Map.png", a: "Official TBATE webcomic/novel art", d: "Composite banner: the colour Dicathen map flanked by the Sapin castle art and the Darv cavern art." }] }, { i: "TBL-0002", n: "Sapin", p: "TBL-0001", f: null, q: 0, k: [["sapin", 1], ["kingdom of sapin", 1]], img: [{ id: "IMG-0077", u: "https://static.wikia.nocookie.net/thebate/images/8/87/Kingdom-of-Sapin.png/revision/latest?cb=20200219125911", f: "SAPIN_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Kingdom-of-Sapin.png", a: "Official TBATE webcomic/novel art", d: "Official 'SAPIN' title card: a towering hilltop castle of spires above a dense town of red-tiled roofs and a domed church, blue sky with clouds." }, { id: "IMG-0115", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "SAPIN_002.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0003", n: "Xyrus City", p: "TBL-0002", f: null, q: 0, k: [["xyrus city", 1], ["xyrus", 1]], img: [{ id: "IMG-0062", u: "https://static.wikia.nocookie.net/thebate/images/7/77/Xyrus-City.jpg/revision/latest?cb=20200228170153", f: "XYRUS_CITY_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Xyrus-City.jpg", a: "Official TBATE webcomic/novel art", d: "Xyrus City: a floating island above white clouds, covered in a walled city with a pale palace complex on its central hill; the underside is bare rock tapering t" }, { id: "IMG-0118", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "XYRUS_CITY_002.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0004", n: "Floating quarter", p: "TBL-0003", f: "TBL-0003", q: 0, k: [["floating quarter", 1]], img: [] }, { i: "TBL-0005", n: "Ground-city below Xyrus", p: "TBL-0003", f: "TBL-0003", q: 0, k: [["ground-city below xyrus", 1], ["ground city", 0]], img: [] }, { i: "TBL-0006", n: "Xyrus Academy", p: "TBL-0003", f: null, q: 0, k: [["xyrus academy", 1], ["xyrus academy campus", 1]], img: [{ id: "IMG-0063", u: "https://static.wikia.nocookie.net/thebate/images/2/2a/Xyrus-Academy.jpg/revision/latest?cb=20200228170207", f: "XYRUS_ACADEMY_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Xyrus-Academy.jpg", a: "Official TBATE webcomic/novel art", d: "Silhouette of Xyrus Academy at night: a black castle skyline with pointed towers around one extremely tall central tower topped by an emblem, glowing orbs in a " }, { id: "IMG-0064", u: "https://static.wikia.nocookie.net/thebate/images/8/84/C348254b6a5f2b0d98162cf89d0f80cf_original.webp/revision/latest?cb=20260114213715", f: "XYRUS_ACADEMY_002.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:C348254b6a5f2b0d98162cf89d0f80cf_original.webp", a: "Official TBATE webcomic/novel art", d: "Official novel illustration of Xyrus Academy: a pale gothic campus of spires around a tall clock tower with a rose window, lilac banners and lampposts; crowds o" }, { id: "IMG-0152", u: "https://static.wikia.nocookie.net/thebate/images/0/0e/Panel_Chapter_82.png/revision/latest?cb=20201107050207", f: "XYRUS_ACADEMY_004.webp", v: "L", r: "direct", s: "https://tbate.fandom.com/wiki/File:Panel_Chapter_82.png", a: "Official TBATE webcomic art", d: "Tilted high aerial view of a huge paved plaza packed with a crowd, with a gothic spired building and a tall white tower beside lawns and trees; 'CLAMOR' letteri" }] }, { i: "TBL-0007", n: "Director's office", p: "TBL-0006", f: "TBL-0006", q: 0, k: [["director's office", 1], ["headmaster's office", 1], ["director office", 1]], img: [] }, { i: "TBL-0008", n: "Disciplinary committee's seat/office", p: "TBL-0006", f: "TBL-0006", q: 0, k: [["disciplinary committee's seat", 1], ["office", 0], ["disciplinary committee", 1]], img: [] }, { i: "TBL-0009", n: "Training grounds", p: "TBL-0006", f: "TBL-0006", q: 0, k: [["training grounds", 0]], img: [] }, { i: "TBL-0010", n: "Dueling halls", p: "TBL-0006", f: "TBL-0006", q: 0, k: [["dueling halls", 1], ["dueling hall", 1]], img: [] }, { i: "TBL-0011", n: "Academy halls/corridors", p: "TBL-0006", f: "TBL-0006", q: 0, k: [["academy halls", 0], ["corridors", 0], ["academy corridor", 0], ["academy hallway", 1]], img: [] }, { i: "TBL-0012", n: "Bell tower", p: "TBL-0006", f: "TBL-0006", q: 0, k: [["bell tower", 1]], img: [] }, { i: "TBL-0013", n: "Railway terminal beneath Xyrus", p: "TBL-0003", f: "TBL-0003", q: 0, k: [["railway terminal beneath xyrus", 1], ["railway terminal", 0], ["train station", 1]], img: [] }, { i: "TBL-0014", n: "Attack-era red barrier over the campus", p: "TBL-0006", f: "TBL-0006", q: 0, k: [["attack-era red barrier over the campus", 1], ["red barrier", 0]], img: [] }, { i: "TBL-0015", n: "Ashber", p: "TBL-0002", f: null, q: 0, k: [["ashber", 1], ["ashber town", 1]], img: [{ id: "IMG-0066", u: "https://static.wikia.nocookie.net/thebate/images/e/e4/Ashber.night_.jpg/revision/latest?cb=20250119000343", f: "ASHBER_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Ashber.night_.jpg", a: "Official TBATE webcomic/novel art", d: "Moonlit village street of Ashber: half-timbered gabled houses, a covered wagon and figures with a mount under a full moon and stars." }, { id: "IMG-0068", u: "https://static.wikia.nocookie.net/thebate/images/d/dc/The_Market_Square_from_Ashber_Town.png/revision/latest?cb=20230929192440", f: "ASHBER_002.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:The_Market_Square_from_Ashber_Town.png", a: "Official TBATE webcomic/novel art", d: "Phone screenshot of a bustling market street: canvas stalls, stone houses and crowds walking toward a distant blue mountain; caption about an archaic period." }, { id: "IMG-0119", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "ASHBER_003.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0016", n: "Early Leywin family house", p: "TBL-0015", f: null, q: 0, k: [["early leywin family house", 1], ["leywin house", 1]], img: [{ id: "IMG-0067", u: "https://static.wikia.nocookie.net/thebate/images/4/42/The_Home_of_the_Leywin_Family.jpeg/revision/latest?cb=20230929192307", f: "EARLY_LEYWIN_FAMILY_HOUSE_001.webp", v: "L", r: "contextual", s: "https://tbate.fandom.com/wiki/File:The_Home_of_the_Leywin_Family.jpeg", a: "Official TBATE webcomic/novel art", d: "Overhead view of a small cottage with a thick thatched roof and plastered walls among green leaves and forest." }] }, { i: "TBL-0017", n: "Leywin estate / mansion", p: "TBL-0015", f: "TBL-0015", q: 0, k: [["leywin estate", 1], ["mansion", 0], ["leywin mansion", 1]], img: [] }, { i: "TBL-0018", n: "Study", p: "TBL-0017", f: "TBL-0015", q: 0, k: [["study", 0]], img: [] }, { i: "TBL-0019", n: "Mezzanine", p: "TBL-0017", f: "TBL-0015", q: 0, k: [["mezzanine", 0]], img: [] }, { i: "TBL-0020", n: "Basement chamber", p: "TBL-0017", f: "TBL-0015", q: 0, k: [["basement chamber", 0], ["basement", 0]], img: [] }, { i: "TBL-0021", n: "Estate lake (filled with ocean water by Veruhn)", p: "TBL-0017", f: "TBL-0015", q: 0, k: [["estate lake", 0], ["lake", 0], ["goldfish", 1]], img: [] }, { i: "TBL-0022", n: "North field of wogarts", p: "TBL-0017", f: "TBL-0015", q: 0, k: [["north field of wogarts", 1], ["wogarts", 1], ["wogart field", 1]], img: [] }, { i: "TBL-0023", n: "Waterfall wall / water feature surrounding the study", p: "TBL-0018", f: "TBL-0015", q: 0, k: [["waterfall wall", 1], ["water feature surrounding the study", 1]], img: [] }, { i: "TBL-0024", n: "Etistin City", p: "TBL-0002", f: null, q: 0, k: [["etistin city", 1], ["etistin", 1]], img: [{ id: "IMG-0074", u: "https://static.wikia.nocookie.net/thebate/images/f/fe/Etistin_view_.jpg/revision/latest?cb=20250120004306", f: "ETISTIN_CITY_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Etistin_view_.jpg", a: "Official TBATE webcomic/novel art", d: "Small image: view from a wooden balcony over a green city of towers, domes and market awnings among trees." }, { id: "IMG-0122", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "ETISTIN_CITY_002.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0025", n: "Etistin Palace", p: "TBL-0024", f: "TBL-0024", q: 0, k: [["etistin palace", 1], ["etistin castle", 1]], img: [] }, { i: "TBL-0026", n: "East Wing", p: "TBL-0025", f: "TBL-0024", q: 0, k: [["east wing", 0]], img: [] }, { i: "TBL-0027", n: "Etistin city square / central area", p: "TBL-0024", f: "TBL-0024", q: 0, k: [["etistin city square", 1], ["central area", 0], ["city square", 0]], img: [] }, { i: "TBL-0028", n: "Balcony where Arthur addresses the population", p: "TBL-0024", f: "TBL-0024", q: 0, k: [["balcony where arthur addresses the population", 1], ["balcony", 0]], img: [] }, { i: "TBL-0029", n: "Stone pillar used by the Alacryan herald", p: "TBL-0024", f: "TBL-0024", q: 0, k: [["stone pillar used by the alacryan herald", 1], ["stone pillar", 1], ["day of rebirth", 1]], img: [] }, { i: "TBL-0030", n: "Etistin Bay / coast", p: "TBL-0024", f: null, q: 0, k: [["etistin bay", 1], ["coast", 0]], img: [{ id: "IMG-0123", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "ETISTIN_BAY_COAST_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0031", n: "Varay's glacial field by the bay", p: "TBL-0030", f: "TBL-0030", q: 0, k: [["varay's glacial field by the bay", 1], ["glacial field", 1], ["varay's ice", 1]], img: [] }, { i: "TBL-0032", n: "Graveyard at the end of the Battle of the Bloodfrost", p: "TBL-0030", f: "TBL-0030", q: 0, k: [["graveyard at the end of the battle of the bloodfrost", 1], ["bloodfrost graveyard", 1], ["battle of the bloodfrost", 1]], img: [] }, { i: "TBL-0033", n: "High Council of Sapin", p: "TBL-0024", f: "TBL-0024", q: 0, k: [["high council of sapin", 1], ["high council", 0]], img: [] }, { i: "TBL-0034", n: "Blackbend", p: "TBL-0002", f: null, q: 0, k: [["blackbend", 1], ["blackbend city", 1]], img: [{ id: "IMG-0130", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "BLACKBEND_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0035", n: "Adventurers Guild branch / guild hall (Blackbend)", p: "TBL-0034", f: "TBL-0034", q: 0, k: [["adventurers guild branch", 1], ["guild hall", 0], ["blackbend guild", 1]], img: [] }, { i: "TBL-0036", n: "The Wall", p: "TBL-0002", f: null, q: 0, k: [["the wall", 0]], img: [{ id: "IMG-0041", u: "https://static.wikia.nocookie.net/thebate/images/e/e0/The_Wall_1.jpg/revision/latest?cb=20261008201932", f: "THE_WALL_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:The_Wall_1.jpg", a: "Official TBATE webcomic/novel art", d: "The Wall seen from above: an enormous grey stone rampart with buttress towers along a rocky ridge, snowy forest below, explosions at its base; speech bubble nea" }, { id: "IMG-0042", u: "https://static.wikia.nocookie.net/thebate/images/a/a0/The_Wall_2.jpg/revision/latest?cb=20261008201805", f: "THE_WALL_002.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:The_Wall_2.jpg", a: "Official TBATE webcomic/novel art", d: "Inside the Wall: a heavy iron pulley and chain lift raising a crate in a stone shaft while soldiers and an archer work nearby." }, { id: "IMG-0043", u: "https://static.wikia.nocookie.net/thebate/images/2/2c/The_Wall_3.jpg/revision/latest?cb=20261008201919", f: "THE_WALL_003.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:The_Wall_3.jpg", a: "Official TBATE webcomic/novel art", d: "Close view of chains and crates being hoisted through a tall stone shaft; a character in the foreground." }, { id: "IMG-0044", u: "https://static.wikia.nocookie.net/thebate/images/b/bd/The_Wall_4.jpg/revision/latest?cb=20261008201604", f: "THE_WALL_004.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:The_Wall_4.jpg", a: "Official TBATE webcomic/novel art", d: "Top-down view into the Wall's inner yard: iron scaffolding and beams over a cobbled floor with furnaces, smoke and workers." }, { id: "IMG-0048", u: "https://static.wikia.nocookie.net/thebate/images/6/65/TheWall.png/revision/latest?cb=20260403203909", f: "THE_WALL_007.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:TheWall.png", a: "Official TBATE webcomic/novel art", d: "The Wall stretching across a valley beneath jagged snow-covered mountains, smoke and fire bursting at its foot." }, { id: "IMG-0045", u: "https://static.wikia.nocookie.net/thebate/images/4/4a/The_Wall_5.jpg/revision/latest?cb=20261008201549", f: "THE_WALL_005.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:The_Wall_5.jpg", a: "Official TBATE webcomic/novel art", d: "A great forge inside the Wall: tall furnace with fire jets, smoke and smiths on platforms; a cloaked figure watches." }, { id: "IMG-0047", u: "https://static.wikia.nocookie.net/thebate/images/a/ae/The_Wall_7.jpg/revision/latest?cb=20261008201450", f: "THE_WALL_006.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:The_Wall_7.jpg", a: "Official TBATE webcomic/novel art", d: "A large blue-and-white command tent on a grassy field, lined by armoured guards and soldiers; mountains faint behind." }, { id: "IMG-0131", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "THE_WALL_008.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0037", n: "Chamber where Arthur said he would hide", p: "TBL-0036", f: "TBL-0036", q: 0, k: [["chamber where arthur said he would hide", 1]], img: [] }, { i: "TBL-0038", n: "Greengate", p: "TBL-0002", f: null, q: 0, k: [["greengate", 1]], img: [{ id: "IMG-0129", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "GREENGATE_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0039", n: "Village square (Greengate)", p: "TBL-0038", f: "TBL-0038", q: 0, k: [["village square", 0]], img: [] }, { i: "TBL-0040", n: "Halim Topurn's house", p: "TBL-0038", f: "TBL-0038", q: 0, k: [["halim topurn's house", 1], ["halim's house", 1]], img: [] }, { i: "TBL-0041", n: "Jasmine and Camellia's house", p: "TBL-0038", f: "TBL-0038", q: 0, k: [["jasmine and camellia's house", 1], ["jasmine's house", 1]], img: [] }, { i: "TBL-0042", n: "Stone column in the square", p: "TBL-0039", f: "TBL-0038", q: 0, k: [["stone column in the square", 1], ["stone column", 1]], img: [] }, { i: "TBL-0043", n: "Surrounding crop fields", p: "TBL-0038", f: "TBL-0038", q: 0, k: [["surrounding crop fields", 1], ["crop fields", 1]], img: [] }, { i: "TBL-0044", n: "Slore", p: "TBL-0002", f: null, q: 0, k: [["slore", 1]], img: [{ id: "IMG-0124", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "SLORE_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0045", n: "Swamp near Slore (where Jagrette is killed)", p: "TBL-0044", f: "TBL-0044", q: 0, k: [["swamp near slore", 1], ["swamp", 0], ["jagrette", 1]], img: [] }, { i: "TBL-0046", n: "Telmore", p: "TBL-0002", f: null, q: 0, k: [["telmore", 1], ["telmore city", 1]], img: [{ id: "IMG-0125", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "TELMORE_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0047", n: "Telmore city gate", p: "TBL-0046", f: "TBL-0046", q: 0, k: [["telmore city gate", 1], ["city gate", 0]], img: [] }, { i: "TBL-0048", n: "Maybur City", p: "TBL-0002", f: null, q: 0, k: [["maybur city", 1], ["mayburn", 1], ["mayburn city", 1]], img: [{ id: "IMG-0135", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "MAYBUR_CITY_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0049", n: "Kalberk City", p: "TBL-0002", f: null, q: 0, k: [["kalberk city", 1], ["kalberk", 1]], img: [{ id: "IMG-0127", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "KALBERK_CITY_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0050", n: "Lanceler Academy", p: "TBL-0049", f: "TBL-0049", q: 0, k: [["lanceler academy", 1], ["lanceler", 1]], img: [] }, { i: "TBL-0051", n: "Mirror Lake", p: "TBL-0049", f: null, q: 0, k: [["mirror lake", 1]], img: [{ id: "IMG-0128", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "MIRROR_LAKE_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0052", n: "Arthur statue above Mirror Lake", p: "TBL-0051", f: "TBL-0051", q: 0, k: [["arthur statue above mirror lake", 1], ["arthur statue", 1]], img: [] }, { i: "TBL-0053", n: "Valden City", p: "TBL-0002", f: null, q: 0, k: [["valden city", 1], ["valden", 1]], img: [{ id: "IMG-0120", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "VALDEN_CITY_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0054", n: "Sehz River", p: "TBL-0002", f: null, q: 0, k: [["sehz river", 1], ["sehz", 1]], img: [{ id: "IMG-0133", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "SEHZ_RIVER_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0055", n: "Carn", p: "TBL-0002", f: null, q: 0, k: [["carn", 1]], img: [{ id: "IMG-0132", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "CARN_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0056", n: "Sehz Canal", p: "TBL-0002", f: null, q: 0, k: [["sehz canal", 1]], img: [{ id: "IMG-0134", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "SEHZ_CANAL_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0057", n: "Marlow", p: "TBL-0002", f: null, q: 0, k: [["marlow", 1]], img: [{ id: "IMG-0121", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "MARLOW_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0058", n: "Ekshire City", p: "TBL-0002", f: null, q: 0, k: [["ekshire city", 1], ["ekshire", 1]], img: [{ id: "IMG-0126", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "EKSHIRE_CITY_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0059", n: "Elenoir", p: "TBL-0001", f: null, q: 0, k: [["elenoir", 1], ["kingdom of elenoir", 1]], img: [{ id: "IMG-0078", u: "https://static.wikia.nocookie.net/thebate/images/4/41/Kingdom-of-Elenoir.png/revision/latest?cb=20200219124534", f: "ELENOIR_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Kingdom-of-Elenoir.png", a: "Official TBATE webcomic/novel art", d: "Official 'ELENOIR' title card: a misty forest of tall pale trunks with floating golden light-motes and an antlered beast among them." }, { id: "IMG-0114", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "ELENOIR_002.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0060", n: "Elshire Forest", p: "TBL-0059", f: null, q: 0, k: [["elshire forest", 1], ["elshire", 1]], img: [{ id: "IMG-0142", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "ELSHIRE_FOREST_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0061", n: "Elenoir Wastes", p: "TBL-0059", f: "TBL-0059", q: 0, k: [["elenoir wastes", 1], ["the wastes", 1], ["beast glades of ash", 1]], img: [] }, { i: "TBL-0062", n: "Elshire Grove beneath Vildorial", p: "TBL-0123", f: "TBL-0123", q: 0, k: [["elshire grove beneath vildorial", 1], ["elshire grove", 1], ["elshire grove cavern", 1]], img: [] }, { i: "TBL-0063", n: "Zestier", p: "TBL-0059", f: null, q: 0, k: [["zestier", 1]], img: [{ id: "IMG-0140", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "ZESTIER_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0064", n: "Eralith Palace", p: "TBL-0063", f: null, q: 0, k: [["eralith palace", 1], ["royal castle of the eralith family", 1], ["eralith castle", 1]], img: [{ id: "IMG-0056", u: "https://static.wikia.nocookie.net/thebate/images/0/03/The_Royal_Castle_of_the_Eralith_Family.jpeg/revision/latest?cb=20231002061057", f: "ERALITH_PALACE_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:The_Royal_Castle_of_the_Eralith_Family.jpeg", a: "Official TBATE webcomic/novel art", d: "The Eralith palace: a white domed building with a gold spire and golden doorway set against a colossal tree trunk/cliff in mist, with waterfalls and a floating " }, { id: "IMG-0057", u: "https://static.wikia.nocookie.net/thebate/images/c/c3/The_Royal_Castle_of_the_Eralith_Family_1.jpeg/revision/latest?cb=20231002064924", f: "ERALITH_PALACE_002.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:The_Royal_Castle_of_the_Eralith_Family_1.jpeg", a: "Official TBATE webcomic/novel art", d: "Bright white entrance hall with a skylit dome, twin curving staircases to a gallery, and rows of maids greeting two children." }, { id: "IMG-0058", u: "https://static.wikia.nocookie.net/thebate/images/3/38/The_Royal_Castle_of_the_Eralith_Family_2.jpeg/revision/latest?cb=20231002065020", f: "ERALITH_PALACE_003.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:The_Royal_Castle_of_the_Eralith_Family_2.jpeg", a: "Official TBATE webcomic/novel art", d: "Top-down view of a long pale wooden table with carved high-backed chairs on a white tiled floor; Eralith family and guests seated; chandelier and stone walls at" }, { id: "IMG-0059", u: "https://static.wikia.nocookie.net/thebate/images/0/08/The_Royal_Castle_of_the_Eralith_Family_3.png/revision/latest?cb=20231002065109", f: "ERALITH_PALACE_004.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:The_Royal_Castle_of_the_Eralith_Family_3.png", a: "Official TBATE webcomic/novel art", d: "Phone screenshot (status bar visible) of a curved balcony garden at night: a stone walkway between beds of glowing white flowers along a tower, with a speech bu" }, { id: "IMG-0060", u: "https://static.wikia.nocookie.net/thebate/images/1/1e/The_Royal_Castle_of_the_Eralith_Family_4.jpeg/revision/latest?cb=20231002065249", f: "ERALITH_PALACE_005.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:The_Royal_Castle_of_the_Eralith_Family_4.jpeg", a: "Official TBATE webcomic/novel art", d: "Guest room with a wall of tall oval windows filled with swirling wrought-iron grilles, climbing vines, marble pillars, a low sofa and round table; 'SPARKLE' let" }, { id: "IMG-0061", u: "https://static.wikia.nocookie.net/thebate/images/7/71/The_Royal_Castle_of_the_Eralith_Family_5.jpeg/revision/latest?cb=20231002065316", f: "ERALITH_PALACE_006.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:The_Royal_Castle_of_the_Eralith_Family_5.jpeg", a: "Official TBATE webcomic/novel art", d: "Same guest room: a black tufted sofa and dark oval table before the iron-grille windows; a child lies on the sofa." }] }, { i: "TBL-0065", n: "Eralith manor", p: "TBL-0063", f: "TBL-0063", q: 0, k: [["eralith manor", 1]], img: [] }, { i: "TBL-0066", n: "Rinia's hut", p: "TBL-0063", f: "TBL-0063", q: 0, k: [["rinia's hut", 1], ["rinia's house", 1]], img: [] }, { i: "TBL-0067", n: "Ruined Zestier", p: "TBL-0061", f: "TBL-0059", q: 0, k: [["ruined zestier", 1], ["ruins of zestier", 1]], img: [] }, { i: "TBL-0068", n: "Occupation-era holds near Elshire", p: "TBL-0059", f: "TBL-0059", q: 0, k: [["occupation-era holds near elshire", 1], ["holds", 0], ["elven prisoners", 1]], img: [] }, { i: "TBL-0069", n: "Asyphin", p: "TBL-0059", f: null, q: 0, k: [["asyphin", 1]], img: [{ id: "IMG-0139", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "ASYPHIN_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0070", n: "Eidelholm", p: "TBL-0059", f: null, q: 0, k: [["eidelholm", 1]], img: [{ id: "IMG-0141", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "EIDELHOLM_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0071", n: "Ridia's Hideout", p: "TBL-0059", f: null, q: 0, k: [["ridia's hideout", 1]], img: [{ id: "IMG-0143", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "RIDIAS_HIDEOUT_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0072", n: "The Beast Glades", p: "TBL-0001", f: null, q: 0, k: [["the beast glades", 1], ["beast glades", 1]], img: [{ id: "IMG-0073", u: "https://static.wikia.nocookie.net/thebate/images/3/3e/Beast_Glades.jpeg/revision/latest?cb=20230930063009", f: "THE_BEAST_GLADES_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Beast_Glades.jpeg", a: "Official TBATE webcomic/novel art", d: "Sunset over rolling forested hills and a grassy meadow, two rabbit-like ears in the foreground." }, { id: "IMG-0153", u: "https://static.wikia.nocookie.net/thebate/images/3/33/Panel_Episode_66.jpg/revision/latest?cb=20200305012941", f: "THE_BEAST_GLADES_003.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Panel_Episode_66.jpg", a: "Official TBATE webcomic art", d: "Night campfire in a forest clearing seen from above: two adventurers on a log by the fire while a large owl-like bird watches from a branch." }, { id: "IMG-0117", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "THE_BEAST_GLADES_002.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0073", n: "Widow's Crypt", p: "TBL-0072", f: null, q: 0, k: [["widow's crypt", 1]], img: [{ id: "IMG-0154", u: "https://static.wikia.nocookie.net/thebate/images/4/49/Panel_Episode_71.png/revision/latest?cb=20200601051324", f: "WIDOWS_CRYPT_002.webp", v: "L", r: "direct", s: "https://tbate.fandom.com/wiki/File:Panel_Episode_71.png", a: "Official TBATE webcomic art", d: "A party of adventurers fighting in a green-lit circle on a cavern floor, surrounded by skeletal spider-like monsters emerging from dark rock walls." }, { id: "IMG-0155", u: "https://static.wikia.nocookie.net/thebate/images/3/38/Panel_Episode_73.png/revision/latest?cb=20200607112331", f: "WIDOWS_CRYPT_003.webp", v: "L", r: "direct", s: "https://tbate.fandom.com/wiki/File:Panel_Episode_73.png", a: "Official TBATE webcomic art", d: "Adventurers led by a shielded knight stand in a cavern with warm orange glowing patches set in scaly reddish rock walls." }, { id: "IMG-0156", u: "https://static.wikia.nocookie.net/thebate/images/2/28/Panel_Episode_76.png/revision/latest?cb=20200620141443", f: "WIDOWS_CRYPT_004.webp", v: "L", r: "direct", s: "https://tbate.fandom.com/wiki/File:Panel_Episode_76.png", a: "Official TBATE webcomic art", d: "Seen from behind, the party faces a tall pale glowing slab or doorway set in jagged purple cavern rock." }, { id: "IMG-0145", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "WIDOWS_CRYPT_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0074", n: "The Dire Tombs", p: "TBL-0072", f: null, q: 0, k: [["the dire tombs", 1], ["dire tombs", 1]], img: [{ id: "IMG-0147", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "THE_DIRE_TOMBS_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0075", n: "Adventurers Guild Hall (Beast Glades map)", p: "TBL-0072", f: null, q: 0, k: [["adventurers guild hall", 1]], img: [{ id: "IMG-0144", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "ADVENTURERS_GUILD_HALL_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0076", n: "Dragonspire Inn", p: "TBL-0072", f: null, q: 0, k: [["dragonspire inn", 1]], img: [{ id: "IMG-0146", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "DRAGONSPIRE_INN_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0077", n: "The Hearth", p: "TBL-0072", f: "TBL-0072", q: 0, k: [["the hearth", 0], ["hearth", 0], ["asclepius", 1]], img: [] }, { i: "TBL-0078", n: "Deep dungeons used by Alacryans", p: "TBL-0072", f: "TBL-0072", q: 0, k: [["deep dungeons used by alacryans", 1]], img: [] }, { i: "TBL-0079", n: "Rift above the Glades", p: "TBL-0072", f: "TBL-0072", q: 0, k: [["rift above the glades", 1], ["rift", 0], ["sky wound", 1]], img: [] }, { i: "TBL-0080", n: "Hollow's Edge", p: "TBL-0072", f: "TBL-0072", q: 0, k: [["hollow's edge", 1]], img: [] }, { i: "TBL-0081", n: "Giant-tree forest above the entrance", p: "TBL-0080", f: "TBL-0072", q: 0, k: [["giant-tree forest above the entrance", 1], ["orange leaves", 0]], img: [] }, { i: "TBL-0082", n: "Natural ground crack / ravine", p: "TBL-0080", f: "TBL-0072", q: 0, k: [["natural ground crack", 1], ["ravine", 0]], img: [] }, { i: "TBL-0083", n: "Descent into the earth (sconces)", p: "TBL-0080", f: "TBL-0072", q: 0, k: [["descent into the earth", 1]], img: [] }, { i: "TBL-0084", n: "Bone-covered floor at the bottom of the descent", p: "TBL-0080", f: "TBL-0072", q: 0, k: [["bone-covered floor at the bottom of the descent", 1], ["bone floor", 1]], img: [] }, { i: "TBL-0085", n: "Cave off the ravine with the first matte-black doors", p: "TBL-0080", f: "TBL-0072", q: 0, k: [["cave off the ravine with the first matte-black doors", 1], ["black doors", 0]], img: [] }, { i: "TBL-0086", n: "Dark bedrock halls lined with bones", p: "TBL-0080", f: "TBL-0072", q: 0, k: [["dark bedrock halls lined with bones", 1]], img: [] }, { i: "TBL-0087", n: "Labyrinthine tunnels with nests", p: "TBL-0080", f: "TBL-0072", q: 0, k: [["labyrinthine tunnels with nests", 1]], img: [] }, { i: "TBL-0088", n: "Claw-marked chamber", p: "TBL-0080", f: "TBL-0072", q: 0, k: [["claw-marked chamber", 1]], img: [] }, { i: "TBL-0089", n: "Second set of black charwood doors", p: "TBL-0080", f: "TBL-0072", q: 0, k: [["second set of black charwood doors", 1], ["charwood doors", 1]], img: [] }, { i: "TBL-0090", n: "Inner chamber beyond the second doors", p: "TBL-0080", f: "TBL-0072", q: 0, k: [["inner chamber beyond the second doors", 1]], img: [] }, { i: "TBL-0091", n: "Hearth's doors (first mature charwood)", p: "TBL-0080", f: "TBL-0072", q: 0, k: [["hearth's doors", 1]], img: [] }, { i: "TBL-0092", n: "Hot springs (the Hearth)", p: "TBL-0077", f: "TBL-0072", q: 0, k: [["hot springs", 0]], img: [] }, { i: "TBL-0093", n: "Chul's training area / day-marking wall", p: "TBL-0077", f: "TBL-0072", q: 0, k: [["chul's training area", 1], ["day-marking wall", 1], ["chul", 1]], img: [] }, { i: "TBL-0094", n: "The flying castle", p: "TBL-0001", f: null, q: 0, k: [["the flying castle", 1], ["council's castle", 1], ["floating castle", 1]], img: [{ id: "IMG-0001", u: "https://static.wikia.nocookie.net/thebate/images/e/e1/Castle.jpg/revision/latest?cb=20250221132159", f: "THE_FLYING_CASTLE_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Castle.jpg", a: "Official TBATE webcomic/novel art", d: "The Council's flying castle seen from below at dusk: an inverted rocky island tapering to a point, crowned by a gothic central spire, a domed tower and smaller " }, { id: "IMG-0003", u: "https://static.wikia.nocookie.net/thebate/images/5/52/The_Floating_Castle_2.jpeg/revision/latest?cb=20230926233528", f: "THE_FLYING_CASTLE_003.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:The_Floating_Castle_2.jpeg", a: "Official TBATE webcomic/novel art", d: "High aerial view of the flying castle on its island, wrapped by a ring of arched walls, sitting in bright golden sunlit clouds." }, { id: "IMG-0004", u: "https://static.wikia.nocookie.net/thebate/images/6/6f/Castle.night.jpg/revision/latest?cb=20250221132235", f: "THE_FLYING_CASTLE_004.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Castle.night.jpg", a: "Official TBATE webcomic/novel art", d: "Close view of the castle at night under a full moon: a steep-roofed gothic hall with a tall red-and-gold stained-glass window, a clock face, a crenellated tower" }, { id: "IMG-0005", u: "https://static.wikia.nocookie.net/thebate/images/8/88/Castle.sideview_%281%29.jpg/revision/latest?cb=20250221142836", f: "THE_FLYING_CASTLE_005.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Castle.sideview_(1).jpg", a: "Official TBATE webcomic/novel art", d: "Side view of the flying castle in a clear blue sky: grey stone island with a white gothic building and glass-paned roof, ringed by a broad arched colonnade." }, { id: "IMG-0006", u: "https://static.wikia.nocookie.net/thebate/images/2/29/Castle.balcony_.jpg/revision/latest?cb=20250221131850", f: "THE_FLYING_CASTLE_006.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Castle.balcony_.jpg", a: "Official TBATE webcomic/novel art", d: "Night balcony of the castle: tall green-framed arched windows glowing warm yellow, a white stone balustrade, two small figures, starry sky and sound-effect lett" }, { id: "IMG-0011", u: "https://static.wikia.nocookie.net/thebate/images/8/83/Castle.stairs.jpg/revision/latest?cb=20250221132436", f: "THE_FLYING_CASTLE_007.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Castle.stairs.jpg", a: "Official TBATE webcomic/novel art", d: "Top-down view of floating rectangular stone slabs forming a stair inside a pale hall; small figures step across them." }, { id: "IMG-0023", u: "https://static.wikia.nocookie.net/thebate/images/2/29/Castle.ballroom.jpg/revision/latest?cb=20250221131912", f: "THE_FLYING_CASTLE_008.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Castle.ballroom.jpg", a: "Official TBATE webcomic/novel art", d: "Vast warm-lit ballroom with a curved glass roof, chandeliers, curving staircases and balconies, crowds of nobles in gowns; music-note and 'WHOA' lettering." }, { id: "IMG-0024", u: "https://static.wikia.nocookie.net/thebate/images/6/64/Castle.ballroom.stairs_.jpg/revision/latest?cb=20250221131935", f: "THE_FLYING_CASTLE_009.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Castle.ballroom.stairs_.jpg", a: "Official TBATE webcomic/novel art", d: "Spiral of floating stone slabs rising toward a hexagonal glowing crystal structure under a sunset sky; characters climb." }, { id: "IMG-0025", u: "https://static.wikia.nocookie.net/thebate/images/3/34/Castle.virion.office.jpg/revision/latest?cb=20250221131810", f: "THE_FLYING_CASTLE_010.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Castle.virion.office.jpg", a: "Official TBATE webcomic/novel art", d: "Bright office with herringbone wood floor, green damask walls, a large carved desk piled with books, green sofas, a tea tray and a tall window; a speech bubble " }, { id: "IMG-0026", u: "https://static.wikia.nocookie.net/thebate/images/6/6e/Castle.virion.office.2.jpg/revision/latest?cb=20250221132504", f: "THE_FLYING_CASTLE_011.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Castle.virion.office.2.jpg", a: "Official TBATE webcomic/novel art", d: "Same office from another angle: floor-to-ceiling bookshelves with a rolling ladder, green sofa, books, two characters in the foreground." }] }, { i: "TBL-0095", n: "Entrance stairs", p: "TBL-0094", f: null, q: 0, k: [["entrance stairs", 1], ["glowing stairs", 1]], img: [{ id: "IMG-0009", u: "https://static.wikia.nocookie.net/thebate/images/c/ca/Stairs.jpeg/revision/latest?cb=20230927000625", f: "ENTRANCE_STAIRS_002.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Stairs.jpeg", a: "Official TBATE webcomic/novel art", d: "Long stone staircase climbing steeply up the inside of a dark blue rock cavern; several cloaked figures ascend single file." }, { id: "IMG-0010", u: "https://static.wikia.nocookie.net/thebate/images/5/5e/Stairs_2.jpeg/revision/latest?cb=20230927000804", f: "ENTRANCE_STAIRS_003.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Stairs_2.jpeg", a: "Official TBATE webcomic/novel art", d: "Very dark view of the same zigzag stone staircase inside the rock." }, { id: "IMG-0008", u: "https://static.wikia.nocookie.net/thebate/images/3/35/Entrance_Gate_Floating_Castle.jpeg/revision/latest?cb=20230927000259", f: "ENTRANCE_STAIRS_001.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Entrance_Gate_Floating_Castle.jpeg", a: "Official TBATE webcomic/novel art", d: "A cave-like opening in the floating island's rock where a huge winged ray-shaped mount has landed on a pale platform; figures dismount; sunset sky." }] }, { i: "TBL-0096", n: "Rune-carved corridor", p: "TBL-0094", f: null, q: 0, k: [["rune-carved corridor", 1]], img: [{ id: "IMG-0012", u: "https://static.wikia.nocookie.net/thebate/images/f/fa/Interior.jpeg/revision/latest?cb=20230927001033", f: "RUNE_CARVED_CORRIDOR_001.webp", v: "L", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Interior.jpeg", a: "Official TBATE webcomic/novel art", d: "Long vaulted corridor with chandeliers, red carpet runner and pillars whose wall panels are covered in carved script; three figures walk toward a dark archway." }, { id: "IMG-0013", u: "https://static.wikia.nocookie.net/thebate/images/e/ef/Castle.corridor.jpg/revision/latest?cb=20250221131958", f: "RUNE_CARVED_CORRIDOR_002.webp", v: "L", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Castle.corridor.jpg", a: "Official TBATE webcomic/novel art", d: "Top-down view of a corridor with red carpet over grey marble, walls covered in carved script, a white arched door and a tall red-and-gold pointed door." }] }, { i: "TBL-0097", n: "Glass-domed council chamber", p: "TBL-0094", f: null, q: 0, k: [["glass-domed council chamber", 1], ["council chamber", 0]], img: [{ id: "IMG-0014", u: "https://static.wikia.nocookie.net/thebate/images/1/1b/Castle.council.meeting.jpg/revision/latest?cb=20250221132021", f: "GLASS_DOMED_COUNCIL_CHAMBER_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Castle.council.meeting.jpg", a: "Official TBATE webcomic/novel art", d: "Council chamber with towering crystalline glass panels, a long curved wooden council bench with tall-backed seats where council members sit, and a black-and-whi" }, { id: "IMG-0015", u: "https://static.wikia.nocookie.net/thebate/images/a/ab/Castle.meeting_.jpg/revision/latest?cb=20250221145701", f: "GLASS_DOMED_COUNCIL_CHAMBER_002.webp", v: "X", r: "direct", s: "https://tbate.fandom.com/wiki/File:Castle.meeting_.jpg", a: "Official TBATE webcomic/novel art", d: "Wood-paneled meeting room with a large round table covered in a map, candles and books; council members and armored guards around it." }] }, { i: "TBL-0098", n: "Dungeon below / dungeon level", p: "TBL-0094", f: null, q: 0, k: [["dungeon below", 0], ["dungeon level", 0], ["castle dungeon", 0]], img: [{ id: "IMG-0020", u: "https://static.wikia.nocookie.net/thebate/images/a/a9/Castle.dungeons.jpg/revision/latest?cb=20250221132058", f: "DUNGEON_BELOW_DUNGEON_LEVEL_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Castle.dungeons.jpg", a: "Official TBATE webcomic/novel art", d: "Gloomy blue-grey dungeon hall of stone with tall barred cell fronts along the walls; a white-cloaked figure walks away; panel inset and character arm cover part" }, { id: "IMG-0021", u: "https://static.wikia.nocookie.net/thebate/images/d/de/Castle.dungeon.jpg/revision/latest?cb=20250221132039", f: "DUNGEON_BELOW_DUNGEON_LEVEL_002.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Castle.dungeon.jpg", a: "Official TBATE webcomic/novel art", d: "Curved stone dungeon corridor with arched cell doors, a blue-flamed wall torch and spiked iron railings; speech bubbles at top and bottom." }, { id: "IMG-0022", u: "https://static.wikia.nocookie.net/thebate/images/e/e5/Castle.Arthur.Cell.jpg/revision/latest?cb=20250221131831", f: "DUNGEON_BELOW_DUNGEON_LEVEL_003.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Castle.Arthur.Cell.jpg", a: "Official TBATE webcomic/novel art", d: "Small stone-brick cell lit cold blue, an arched barred gate with two figures behind it, a simple cot at the right." }] }, { i: "TBL-0099", n: "Teleportation gate room", p: "TBL-0094", f: null, q: 0, k: [["teleportation gate room", 1], ["teleport gate room", 1]], img: [{ id: "IMG-0016", u: "https://static.wikia.nocookie.net/thebate/images/f/fe/Castle.portalroom.jpg/revision/latest?cb=20250221132423", f: "TELEPORTATION_GATE_ROOM_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Castle.portalroom.jpg", a: "Official TBATE webcomic/novel art", d: "Portal room shown sideways: a glowing cyan swirl portal in an arched frame, wounded soldiers and stretchers on a blood-streaked floor." }, { id: "IMG-0017", u: "https://static.wikia.nocookie.net/thebate/images/0/08/Castle.portalroom_.jpg/revision/latest?cb=20250221132316", f: "TELEPORTATION_GATE_ROOM_002.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Castle.portalroom_.jpg", a: "Official TBATE webcomic/novel art", d: "Portal room from above: a glowing cyan spiral portal at one side, soldiers carrying a stretcher, covered bodies on the floor." }, { id: "IMG-0018", u: "https://static.wikia.nocookie.net/thebate/images/0/0b/Castle.portalroom.door_.jpg/revision/latest?cb=20250221132340", f: "TELEPORTATION_GATE_ROOM_003.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Castle.portalroom.door_.jpg", a: "Official TBATE webcomic/novel art", d: "Tall pointed red-and-gold door with a green gem lock between walls of carved script; knights open it while three figures watch." }] }, { i: "TBL-0100", n: "Cynthia's casket location", p: "TBL-0098", f: "TBL-0098", q: 0, k: [["cynthia's casket location", 1], ["cynthia's casket", 1]], img: [] }, { i: "TBL-0101", n: "Domed rooftop", p: "TBL-0094", f: "TBL-0094", q: 0, k: [["domed rooftop", 1]], img: [] }, { i: "TBL-0102", n: "Skydock", p: "TBL-0094", f: null, q: 0, k: [["skydock", 1]], img: [{ id: "IMG-0007", u: "https://static.wikia.nocookie.net/thebate/images/1/17/Castle.entrence.pier_.jpg/revision/latest?cb=20250221143051", f: "SKYDOCK_001.webp", v: "L", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Castle.entrence.pier_.jpg", a: "Official TBATE webcomic/novel art", d: "Underside of the castle's rock with a narrow stone pier jutting into open sky; a small figure stands on it; part of the castle's lit windows above." }] }, { i: "TBL-0103", n: "Walled dirt training ground", p: "TBL-0094", f: "TBL-0094", q: 0, k: [["walled dirt training ground", 1]], img: [] }, { i: "TBL-0104", n: "Dining hall", p: "TBL-0094", f: "TBL-0094", q: 0, k: [["dining hall", 0]], img: [] }, { i: "TBL-0105", n: "Emily's sensor-wired training room", p: "TBL-0094", f: "TBL-0094", q: 0, k: [["emily's sensor-wired training room", 1], ["emily's lab", 1]], img: [] }, { i: "TBL-0106", n: "Gentry's interrogation vault", p: "TBL-0094", f: "TBL-0094", q: 0, k: [["gentry's interrogation vault", 1], ["interrogation vault", 1]], img: [] }, { i: "TBL-0107", n: "Rahdeas's closet-sized cell", p: "TBL-0094", f: "TBL-0094", q: 0, k: [["rahdeas's closet-sized cell", 1], ["rahdeas cell", 1]], img: [] }, { i: "TBL-0108", n: "Portal controls / teleport gates", p: "TBL-0094", f: null, q: 0, k: [["portal controls", 1], ["teleport gates", 1]], img: [{ id: "IMG-0019", u: "https://static.wikia.nocookie.net/thebate/images/d/d9/Castle.portal_.jpg/revision/latest?cb=20250221132254", f: "PORTAL_CONTROLS_TELEPORT_GATES_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Castle.portal_.jpg", a: "Official TBATE webcomic/novel art", d: "A tall oval teleport gate rimmed in gold, its surface a glowing cyan spiral crackling with lightning, flanked by guards holding spears." }] }, { i: "TBL-0109", n: "Grand Mountains", p: "TBL-0001", f: null, q: 0, k: [["grand mountains", 0]], img: [{ id: "IMG-0148", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "GRAND_MOUNTAINS_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0110", n: "Earthborn Institute", p: "TBL-0123", f: null, q: 0, k: [["earthborn institute", 1]], img: [{ id: "IMG-0137", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "EARTHBORN_INSTITUTE_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0111", n: "Burim", p: "TBL-0112", f: null, q: 0, k: [["burim", 1]], img: [{ id: "IMG-0138", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "BURIM_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0112", n: "Darv", p: "TBL-0001", f: null, q: 0, k: [["darv", 1], ["kingdom of darv", 1]], img: [{ id: "IMG-0079", u: "https://static.wikia.nocookie.net/thebate/images/3/38/Kingdom-of-Darv.png/revision/latest?cb=20200219124542", f: "DARV_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Kingdom-of-Darv.png", a: "Official TBATE webcomic/novel art", d: "Official 'DARV' title card: dark cavern with stalactites above stacked stone buildings lit by warm windows and lanterns." }, { id: "IMG-0116", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "DARV_002.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0113", n: "Underground tunnels beneath the desert", p: "TBL-0112", f: "TBL-0112", q: 0, k: [["underground tunnels beneath the desert", 1], ["darv tunnels", 1]], img: [] }, { i: "TBL-0114", n: "Forgemasters' guild", p: "TBL-0112", f: "TBL-0112", q: 0, k: [["forgemasters' guild", 1]], img: [] }, { i: "TBL-0115", n: "Earthmovers' guild", p: "TBL-0112", f: "TBL-0112", q: 0, k: [["earthmovers' guild", 1]], img: [] }, { i: "TBL-0116", n: "The refuge (ancient-mage hidden city)", p: "TBL-0112", f: "TBL-0112", q: 0, k: [["the refuge", 0], ["refuge", 0], ["hidden city", 0], ["sanctuary", 0], ["ancient mages", 1]], img: [] }, { i: "TBL-0117", n: "Aether-keyed entrance", p: "TBL-0116", f: "TBL-0112", q: 0, k: [["aether-keyed entrance", 1]], img: [] }, { i: "TBL-0118", n: "Time-trap guarding the approach", p: "TBL-0116", f: "TBL-0112", q: 0, k: [["time-trap guarding the approach", 1], ["time trap", 1]], img: [] }, { i: "TBL-0119", n: "Underground city of stone and petrified wood", p: "TBL-0116", f: "TBL-0112", q: 0, k: [["underground city of stone and petrified wood", 1]], img: [] }, { i: "TBL-0120", n: "Stream with glitterfish", p: "TBL-0116", f: "TBL-0112", q: 0, k: [["stream with glitterfish", 1], ["glitterfish", 1]], img: [] }, { i: "TBL-0121", n: "Tunnels beneath/around the refuge", p: "TBL-0116", f: "TBL-0112", q: 0, k: [["tunnels beneath", 0], ["around the refuge", 0]], img: [] }, { i: "TBL-0122", n: "Rinia's teleport-gate area", p: "TBL-0116", f: "TBL-0112", q: 0, k: [["rinia's teleport-gate area", 1], ["aether teleport gates", 1]], img: [] }, { i: "TBL-0123", n: "Vildorial", p: "TBL-0112", f: null, q: 0, k: [["vildorial", 1]], img: [{ id: "IMG-0049", u: "https://static.wikia.nocookie.net/thebate/images/9/99/Vildorial_1.jpg/revision/latest?cb=20261008201945", f: "VILDORIAL_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Vildorial_1.jpg", a: "Official TBATE webcomic/novel art", d: "Overhead view of Vildorial: pale stone buildings clustered around a vast cavern pit whose central column is cracked with glowing red lava veins; speech bubble u" }, { id: "IMG-0050", u: "https://static.wikia.nocookie.net/thebate/images/8/87/Vildorial_2.jpg/revision/latest?cb=20261008201958", f: "VILDORIAL_002.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Vildorial_2.jpg", a: "Official TBATE webcomic/novel art", d: "Warm lantern-lit street of stone houses with outside stairs and an arched doorway; two dwarf children grin in the foreground and adventurers walk past." }, { id: "IMG-0051", u: "https://static.wikia.nocookie.net/thebate/images/c/c9/Vildorial_3.jpg/revision/latest?cb=20261008202013", f: "VILDORIAL_003.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Vildorial_3.jpg", a: "Official TBATE webcomic/novel art", d: "Dim lantern-lit dwarven street/workshop with tables, cots and dwarves; a character's face in the foreground." }, { id: "IMG-0052", u: "https://static.wikia.nocookie.net/thebate/images/a/a1/Vildorial_4.jpg/revision/latest?cb=20261008201656", f: "VILDORIAL_004.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Vildorial_4.jpg", a: "Official TBATE webcomic/novel art", d: "Sideways panel of a stone street where dwarves and adventurers walk past buildings." }, { id: "IMG-0136", u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", f: "VILDORIAL_005.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Dicathen from TurtleMe's site, with all major cities and sites labelled (Elenoir, Sapin, Darv, Beast Glades, Xyrus City, the Wa" }] }, { i: "TBL-0124", n: "Spiral highway down the cavern walls", p: "TBL-0123", f: "TBL-0123", q: 0, k: [["spiral highway down the cavern walls", 1], ["spiral highway", 1]], img: [] }, { i: "TBL-0125", n: "Houses carved into the rock", p: "TBL-0123", f: null, q: 0, k: [["houses carved into the rock", 1]], img: [{ id: "IMG-0053", u: "https://static.wikia.nocookie.net/thebate/images/0/0a/Vildorial_5.JPG/revision/latest?cb=20261008201721", f: "HOUSES_CARVED_INTO_THE_ROCK_001.webp", v: "L", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Vildorial_5.JPG", a: "Official TBATE webcomic/novel art", d: "Looking up the curved cavern walls of Vildorial: tiers of carved openings and doorways, a ring of torches and a domed ceiling with a grid pattern." }] }, { i: "TBL-0126", n: "Lodenhold", p: "TBL-0123", f: "TBL-0123", q: 0, k: [["lodenhold", 1], ["royal palace of vildorial", 1]], img: [] }, { i: "TBL-0127", n: "Hall of Lords", p: "TBL-0126", f: "TBL-0123", q: 0, k: [["hall of lords", 1], ["geode chamber", 1]], img: [] }, { i: "TBL-0128", n: "Teleport frames (Vildorial)", p: "TBL-0123", f: null, q: 0, k: [["teleport frames", 1]], img: [{ id: "IMG-0054", u: "https://static.wikia.nocookie.net/thebate/images/c/c7/Vildorial_6.JPG/revision/latest?cb=20261008201750", f: "TELEPORT_FRAMES_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Vildorial_6.JPG", a: "Official TBATE webcomic/novel art", d: "Red-rock hall with carved doorways where a crowd of soldiers stands beside a tall glowing pink swirling portal." }] }, { i: "TBL-0129", n: "King's Trial lava arena", p: "TBL-0123", f: "TBL-0123", q: 0, k: [["king's trial lava arena", 1], ["king's trial", 1]], img: [] }, { i: "TBL-0130", n: "Three sealed passages", p: "TBL-0123", f: "TBL-0123", q: 0, k: [["three sealed passages", 1], ["sealed passages", 1]], img: [] }, { i: "TBL-0131", n: "Lowest cells", p: "TBL-0126", f: "TBL-0123", q: 0, k: [["lowest cells", 1], ["caera's cell", 1]], img: [] }, { i: "TBL-0132", n: "War room (Lodenhold)", p: "TBL-0126", f: "TBL-0123", q: 0, k: [["war room", 1]], img: [] }, { i: "TBL-0133", n: "Throne room (Lodenhold)", p: "TBL-0126", f: "TBL-0123", q: 0, k: [["throne room", 0]], img: [] }, { i: "TBL-0134", n: "Portal frames at the top of the highway", p: "TBL-0126", f: null, q: 0, k: [["portal frames at the top of the highway", 1], ["portal frames", 1]], img: [{ id: "IMG-0055", u: "https://static.wikia.nocookie.net/thebate/images/c/c7/Vildorial_6.JPG/revision/latest?cb=20261008201750", f: "PORTAL_FRAMES_AT_THE_TOP_OF_THE_HIGHWAY_001.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Vildorial_6.JPG", a: "Official TBATE webcomic/novel art", d: "Red-rock hall with carved doorways where a crowd of soldiers stands beside a tall glowing pink swirling portal." }] }, { i: "TBL-0135", n: "Three Lakes", p: "TBL-0112", f: "TBL-0112", q: 0, k: [["three lakes", 1]], img: [] }, { i: "TBL-0136", n: "Tunnel from Vildorial", p: "TBL-0135", f: "TBL-0112", q: 0, k: [["tunnel from vildorial", 1]], img: [] }, { i: "TBL-0137", n: "Gate in a rough granite wall", p: "TBL-0135", f: "TBL-0112", q: 0, k: [["gate in a rough granite wall", 1]], img: [] }, { i: "TBL-0138", n: "Dwarven fishing outpost", p: "TBL-0135", f: "TBL-0112", q: 0, k: [["dwarven fishing outpost", 1], ["fishing outpost", 1]], img: [] }, { i: "TBL-0139", n: "Outpost buildings", p: "TBL-0138", f: "TBL-0112", q: 0, k: [["outpost buildings", 1]], img: [] }, { i: "TBL-0140", n: "Stone pier and flat-bottomed boats", p: "TBL-0138", f: "TBL-0112", q: 0, k: [["stone pier and flat-bottomed boats", 1], ["stone pier", 0]], img: [] }, { i: "TBL-0141", n: "First lake", p: "TBL-0135", f: "TBL-0112", q: 0, k: [["first lake", 0]], img: [] }, { i: "TBL-0142", n: "Waterfalls into the second lake", p: "TBL-0135", f: "TBL-0112", q: 0, k: [["waterfalls into the second lake", 1]], img: [] }, { i: "TBL-0143", n: "Second lake", p: "TBL-0135", f: "TBL-0112", q: 0, k: [["second lake", 0]], img: [] }, { i: "TBL-0144", n: "Third lake", p: "TBL-0135", f: "TBL-0112", q: 0, k: [["third lake", 0]], img: [] }, { i: "TBL-0145", n: "Mushroom shore", p: "TBL-0135", f: "TBL-0112", q: 0, k: [["mushroom shore", 0], ["giant mushrooms", 1]], img: [] }, { i: "TBL-0146", n: "Salt-banded cavern wall", p: "TBL-0135", f: "TBL-0112", q: 0, k: [["salt-banded cavern wall", 1]], img: [] }, { i: "TBL-0147", n: "Epheotus", p: null, f: null, q: 0, k: [["epheotus", 1], ["asuran homeland", 1]], img: [] }, { i: "TBL-0148", n: "Everburn", p: "TBL-0147", f: null, q: 0, k: [["everburn", 1]], img: [] }, { i: "TBL-0149", n: "Guest house chosen by Myre", p: "TBL-0148", f: null, q: 0, k: [["guest house chosen by myre", 1], ["guest house", 1]], img: [] }, { i: "TBL-0150", n: "Everburn Fountain", p: "TBL-0148", f: null, q: 0, k: [["everburn fountain", 1], ["fountain", 0], ["purple fire", 0]], img: [] }, { i: "TBL-0151", n: "Everburn house (Arthur's return as archon)", p: "TBL-0148", f: null, q: 0, k: [["everburn house", 1]], img: [] }, { i: "TBL-0152", n: "Indrath Castle", p: "TBL-0147", f: null, q: 0, k: [["indrath castle", 1], ["castle indrath", 1]], img: [{ id: "IMG-0027", u: "https://static.wikia.nocookie.net/thebate/images/f/ff/Indrath.castle%281%29.jpg/revision/latest?cb=20250304152919", f: "INDRATH_CASTLE_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Indrath.castle(1).jpg", a: "Official TBATE webcomic/novel art", d: "Indrath Castle approached from below: a soaring gothic cathedral-like keep with a round rose window, topped by a dragon sculpture whose huge wings arc overhead;" }, { id: "IMG-0028", u: "https://static.wikia.nocookie.net/thebate/images/3/3f/Indrath.castle%283%29.jpg/revision/latest?cb=20250304152903", f: "INDRATH_CASTLE_002.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Indrath.castle(3).jpg", a: "Official TBATE webcomic/novel art", d: "Front view of Indrath Castle: tall pale gothic keep crowned by a dragon statue with enormous feathered wings, approached by a shining bridge between rows of pin" }, { id: "IMG-0032", u: "https://static.wikia.nocookie.net/thebate/images/8/85/Indrath.castle.entrance%282%29.jpg/revision/latest?cb=20250304152800", f: "INDRATH_CASTLE_004.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Indrath.castle.entrance(2).jpg", a: "Official TBATE webcomic/novel art", d: "Massive gold-edged pointed doors swung open onto blinding white light; a red carpet runs across a geometric marble floor with a lone figure walking in." }, { id: "IMG-0034", u: "https://static.wikia.nocookie.net/thebate/images/c/c3/Indrath.castle.entrancegate.jpg/revision/latest?cb=20250304152729", f: "INDRATH_CASTLE_005.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Indrath.castle.entrancegate.jpg", a: "Official TBATE webcomic/novel art", d: "Low view of the castle's golden faceted gate, flanked by snarling stone dragon statues, the keep with dragon crown above in a blue sky with petals." }, { id: "IMG-0040", u: "https://static.wikia.nocookie.net/thebate/images/8/83/2022-09-09_21-38-41.png/revision/latest?cb=20220909183916", f: "INDRATH_CASTLE_006.webp", v: "C", r: "contextual", s: "https://tbate.fandom.com/wiki/File:2022-09-09_21-38-41.png", a: "Official TBATE webcomic/novel art", d: "Indrath Castle as a pale gothic cathedral with stained-glass façade, crowned by a giant dragon sculpture whose feathered wings spread wide, a rainbow across the" }, { id: "IMG-0031", u: "https://static.wikia.nocookie.net/thebate/images/f/fb/Indrath.castle.corridor.jpg/revision/latest?cb=20250304152816", f: "INDRATH_CASTLE_003.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Indrath.castle.corridor.jpg", a: "Official TBATE webcomic/novel art", d: "Grand golden corridor with fluted columns, ribbed barrel vault, red carpet and a huge pointed gold door framed by a band of glowing script." }] }, { i: "TBL-0153", n: "Many-colored bridge", p: "TBL-0152", f: null, q: 0, k: [["many-colored bridge", 1], ["rainbow bridge", 1], ["stained-glass bridge", 1]], img: [{ id: "IMG-0029", u: "https://static.wikia.nocookie.net/thebate/images/c/c2/Indrath.castle.%282%29.jpg/revision/latest?cb=20250304152846", f: "MANY_COLORED_BRIDGE_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Indrath.castle.(2).jpg", a: "Official TBATE webcomic/novel art", d: "Wide view of the iridescent, curving bridge leading to Indrath Castle, lined with blossom trees, the castle and its dragon crown rising behind amid floating mou" }, { id: "IMG-0030", u: "https://static.wikia.nocookie.net/thebate/images/5/56/Indrath.castle.bridge.jpg/revision/latest?cb=20250304152832", f: "MANY_COLORED_BRIDGE_002.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Indrath.castle.bridge.jpg", a: "Official TBATE webcomic/novel art", d: "Two figures walk a broad reflective pale walkway between thick pink cherry-blossom trees under a bright sky." }] }, { i: "TBL-0154", n: "Throne / throne room (Indrath Castle)", p: "TBL-0152", f: null, q: 0, k: [["throne", 0], ["throne room", 0]], img: [{ id: "IMG-0035", u: "https://static.wikia.nocookie.net/thebate/images/3/37/Indrath.castle.throne.jpg/revision/latest?cb=20250304152712", f: "THRONE_THRONE_ROOM_002.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Indrath.castle.throne.jpg", a: "Official TBATE webcomic/novel art", d: "Kezess seated on a tall red-cushioned golden throne set against a towering gold-and-red diamond-patterned backdrop." }, { id: "IMG-0037", u: "https://static.wikia.nocookie.net/thebate/images/e/ec/Indrath.castle.throneroom%281%29.jpg/revision/latest?cb=20250304152655", f: "THRONE_THRONE_ROOM_003.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Indrath.castle.throneroom(1).jpg", a: "Official TBATE webcomic/novel art", d: "Dim, wide throne room: a broad flight of red-carpeted steps up to two small thrones, tall gold lattice pillars and a large ornate golden window/screen casting l" }, { id: "IMG-0039", u: "https://static.wikia.nocookie.net/thebate/images/c/cc/Indrath.castle.throneroom%282%29.jpg/revision/latest?cb=20250304152639", f: "THRONE_THRONE_ROOM_004.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Indrath.castle.throneroom(2).jpg", a: "Official TBATE webcomic/novel art", d: "Side view of the golden throne room: tall gold-framed windows with stained-glass tracery, a long red-carpeted stepped dais rising to a throne where a small figu" }, { id: "IMG-0033", u: "https://static.wikia.nocookie.net/thebate/images/6/64/Indrath.castle.entrance.jpg/revision/latest?cb=20250304152747", f: "THRONE_THRONE_ROOM_001.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Indrath.castle.entrance.jpg", a: "Official TBATE webcomic/novel art", d: "Three figures before towering red-and-gold doors that creak open, flanked by carved dragon reliefs." }] }, { i: "TBL-0155", n: "Sylvia's shrine and portrait", p: "TBL-0152", f: "TBL-0152", q: 0, k: [["sylvia's shrine and portrait", 1], ["sylvia's shrine", 1]], img: [] }, { i: "TBL-0156", n: "Cell holding the comatose body believed to be Agrona", p: "TBL-0152", f: "TBL-0152", q: 0, k: [["cell holding the comatose body believed to be agrona", 1]], img: [] }, { i: "TBL-0157", n: "Ravine of the castle's collapse", p: "TBL-0152", f: "TBL-0152", q: 0, k: [["ravine of the castle's collapse", 1]], img: [] }, { i: "TBL-0158", n: "Lord Indrath's Hall / throne hall", p: "TBL-0152", f: null, q: 0, k: [["lord indrath's hall", 1], ["throne hall", 0]], img: [{ id: "IMG-0036", u: "https://static.wikia.nocookie.net/thebate/images/3/37/Indrath.castle.throne.jpg/revision/latest?cb=20250304152712", f: "LORD_INDRATHS_HALL_THRONE_HALL_001.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Indrath.castle.throne.jpg", a: "Official TBATE webcomic/novel art", d: "Kezess seated on a tall red-cushioned golden throne set against a towering gold-and-red diamond-patterned backdrop." }, { id: "IMG-0038", u: "https://static.wikia.nocookie.net/thebate/images/e/ec/Indrath.castle.throneroom%281%29.jpg/revision/latest?cb=20250304152655", f: "LORD_INDRATHS_HALL_THRONE_HALL_002.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:Indrath.castle.throneroom(1).jpg", a: "Official TBATE webcomic/novel art", d: "Dim, wide throne room: a broad flight of red-carpeted steps up to two small thrones, tall gold lattice pillars and a large ornate golden window/screen casting l" }] }, { i: "TBL-0159", n: "Throne of white fire", p: "TBL-0158", f: "TBL-0158", q: 0, k: [["throne of white fire", 0], ["white fire throne", 0]], img: [] }, { i: "TBL-0160", n: "Mount Geolus", p: "TBL-0147", f: null, q: 0, k: [["mount geolus", 1], ["geolus", 1]], img: [] }, { i: "TBL-0161", n: "Split peak over Everburn", p: "TBL-0160", f: null, q: 0, k: [["split peak over everburn", 1]], img: [] }, { i: "TBL-0162", n: "Story wall (Arkanus cleaving the mountain)", p: "TBL-0160", f: null, q: 0, k: [["story wall", 1]], img: [] }, { i: "TBL-0163", n: "Deep pool beneath Mount Geolus", p: "TBL-0160", f: null, q: 0, k: [["deep pool beneath mount geolus", 1], ["pool beneath mount geolus", 1]], img: [] }, { i: "TBL-0164", n: "Battle's End", p: "TBL-0160", f: null, q: 0, k: [["battle's end", 1], ["kordri", 1]], img: [] }, { i: "TBL-0165", n: "Tall training posts", p: "TBL-0164", f: null, q: 0, k: [["tall training posts", 1]], img: [] }, { i: "TBL-0166", n: "Ecclesia", p: "TBL-0147", f: null, q: 0, k: [["ecclesia", 1], ["veruhn's coast", 1]], img: [] }, { i: "TBL-0167", n: "Sandstone square", p: "TBL-0166", f: null, q: 0, k: [["sandstone square", 1]], img: [] }, { i: "TBL-0168", n: "Jade arches", p: "TBL-0166", f: null, q: 0, k: [["jade arches", 0]], img: [] }, { i: "TBL-0169", n: "Pier built of serpent bone", p: "TBL-0166", f: null, q: 0, k: [["pier built of serpent bone", 1], ["bone pier", 1]], img: [] }, { i: "TBL-0170", n: "Rocky cove on the aether-rich sea", p: "TBL-0166", f: null, q: 0, k: [["rocky cove on the aether-rich sea", 1]], img: [] }, { i: "TBL-0171", n: "Motionless-water vision under a black-purple sky", p: "TBL-0166", f: null, q: 0, k: [["motionless-water vision under a black-purple sky", 1]], img: [] }, { i: "TBL-0172", n: "Featherwalk Aerie", p: "TBL-0147", f: null, q: 0, k: [["featherwalk aerie", 1]], img: [] }, { i: "TBL-0173", n: "Avignis fortress", p: "TBL-0172", f: null, q: 0, k: [["avignis fortress", 1]], img: [] }, { i: "TBL-0174", n: "Sitting room in the fortress", p: "TBL-0173", f: null, q: 0, k: [["sitting room in the fortress", 1]], img: [] }, { i: "TBL-0175", n: "Cliff city and gnarled trees", p: "TBL-0172", f: null, q: 0, k: [["cliff city and gnarled trees", 1]], img: [] }, { i: "TBL-0176", n: "Boundary Sea", p: "TBL-0147", f: null, q: 0, k: [["boundary sea", 1]], img: [] }, { i: "TBL-0177", n: "Three rings", p: "TBL-0147", f: null, q: 0, k: [["three rings", 1], ["rings", 0]], img: [] }, { i: "TBL-0178", n: "First ring", p: "TBL-0177", f: null, q: 0, k: [["first ring", 0]], img: [] }, { i: "TBL-0179", n: "Lowest ring (strip of Veruhn's ocean)", p: "TBL-0177", f: null, q: 0, k: [["lowest ring", 1]], img: [] }, { i: "TBL-0180", n: "Myre's Cottage", p: "TBL-0147", f: null, q: 0, k: [["myre's cottage", 1], ["myre", 1]], img: [] }, { i: "TBL-0181", n: "Wren's Crater", p: "TBL-0147", f: null, q: 0, k: [["wren's crater", 1], ["wren", 1]], img: [] }, { i: "TBL-0182", n: "Shelter in Wren's Crater", p: "TBL-0181", f: null, q: 0, k: [["shelter in wren's crater", 1]], img: [] }, { i: "TBL-0183", n: "Golem mock-battle ground", p: "TBL-0181", f: null, q: 0, k: [["golem mock-battle ground", 1], ["golems", 0]], img: [] }, { i: "TBL-0184", n: "Alacrya", p: null, f: null, q: 0, k: [["alacrya", 1]], img: [{ id: "IMG-0080", u: "https://static.wikia.nocookie.net/thebate/images/8/8a/Alacrya_Map.webp/revision/latest?cb=20240607211434", f: "ALACRYA_001.webp", v: "C", r: "map", s: "https://tbate.fandom.com/wiki/File:Alacrya_Map.webp", a: "Official TBATE webcomic/novel art", d: "Official colour map of Alacrya on parchment: five dominions (Truacia, Vechor, Etril, Sehz-Clar and the central lands) with labelled cities, the Basilisk Fang Mo" }, { id: "IMG-0081", u: "https://static.wikia.nocookie.net/thebate/images/0/03/Detailed_Alacrya_Map.png/revision/latest?cb=20250820210450", f: "ALACRYA_002.webp", v: "C", r: "map", s: "https://tbate.fandom.com/wiki/File:Detailed_Alacrya_Map.png", a: "Official TBATE webcomic/novel art", d: "Greyscale version of the official Alacrya map with the same labels." }, { id: "IMG-0090", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "ALACRYA_004.webp", v: "C", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }, { id: "IMG-0091", u: "https://static.wixstatic.com/media/f2abb2_9b860a8a53ac42a9a40df0deb2303580~mv2.jpg", f: "ALACRYA_005.webp", v: "X", r: "contextual", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Unlabelled version of the official Alacrya map." }] }, { i: "TBL-0185", n: "Truacia", p: "TBL-0184", f: null, q: 0, k: [["truacia", 1]], img: [{ id: "IMG-0093", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "TRUACIA_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0186", n: "Sehz-Clar", p: "TBL-0184", f: null, q: 0, k: [["sehz-clar", 1]], img: [{ id: "IMG-0096", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "SEHZ_CLAR_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0187", n: "Etril", p: "TBL-0184", f: null, q: 0, k: [["etril", 1]], img: [{ id: "IMG-0095", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "ETRIL_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0188", n: "Vechor", p: "TBL-0184", f: null, q: 0, k: [["vechor", 1]], img: [{ id: "IMG-0094", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "VECHOR_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0189", n: "Central dominion", p: "TBL-0184", f: "TBL-0184", q: 0, k: [["central dominion", 1]], img: [] }, { i: "TBL-0190", n: "Darrin Ordin's country estate", p: "TBL-0186", f: null, q: 0, k: [["darrin ordin's country estate", 1], ["darrin's estate", 1]], img: [{ id: "IMG-0106", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "DARRIN_ORDINS_COUNTRY_ESTATE_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0191", n: "Warded training room", p: "TBL-0190", f: "TBL-0190", q: 0, k: [["warded training room", 1]], img: [] }, { i: "TBL-0192", n: "Warp chamber", p: "TBL-0190", f: "TBL-0190", q: 0, k: [["warp chamber", 1]], img: [] }, { i: "TBL-0193", n: "Aedelgard", p: "TBL-0186", f: null, q: 0, k: [["aedelgard", 1]], img: [{ id: "IMG-0102", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "AEDELGARD_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0194", n: "Aedelgard Ascenders Association", p: "TBL-0193", f: "TBL-0193", q: 0, k: [["aedelgard ascenders association", 1], ["anvald torpor", 1]], img: [] }, { i: "TBL-0195", n: "Seris's estate / compound on the cliffs", p: "TBL-0193", f: "TBL-0193", q: 0, k: [["seris's estate", 1], ["compound on the cliffs", 1], ["seris's cliffside estate", 1]], img: [] }, { i: "TBL-0196", n: "War-room balcony", p: "TBL-0195", f: "TBL-0193", q: 0, k: [["war-room balcony", 1]], img: [] }, { i: "TBL-0197", n: "Chamber beneath the estate (shield battery)", p: "TBL-0195", f: "TBL-0193", q: 0, k: [["chamber beneath the estate", 0], ["glass tubes", 1], ["shield battery", 1]], img: [] }, { i: "TBL-0198", n: "Shield over the cliffs", p: "TBL-0193", f: "TBL-0193", q: 0, k: [["shield over the cliffs", 0]], img: [] }, { i: "TBL-0199", n: "Supply tunnel from Sandaerene to the cliffs", p: "TBL-0186", f: "TBL-0186", q: 0, k: [["supply tunnel from sandaerene to the cliffs", 1]], img: [] }, { i: "TBL-0200", n: "Dzianis", p: "TBL-0184", f: null, q: 0, k: [["dzianis", 1]], img: [{ id: "IMG-0098", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "DZIANIS_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0201", n: "Vritra's Maw Sea", p: "TBL-0186", f: null, q: 0, k: [["vritra's maw sea", 1], ["vritra's maw", 1]], img: [{ id: "IMG-0103", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "VRITRAS_MAW_SEA_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0202", n: "Cliffs / rocks below the shield", p: "TBL-0201", f: "TBL-0201", q: 0, k: [["cliffs", 0], ["rocks below the shield", 1]], img: [] }, { i: "TBL-0203", n: "Rosaere", p: "TBL-0186", f: null, q: 0, k: [["rosaere", 1]], img: [{ id: "IMG-0105", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "ROSAERE_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0204", n: "Shield over Rosaere", p: "TBL-0203", f: "TBL-0203", q: 0, k: [["shield over rosaere", 1]], img: [] }, { i: "TBL-0205", n: "Rebel bunker line above the city", p: "TBL-0203", f: "TBL-0203", q: 0, k: [["rebel bunker line above the city", 1]], img: [] }, { i: "TBL-0206", n: "Sandaerene", p: "TBL-0186", f: null, q: 0, k: [["sandaerene", 1]], img: [{ id: "IMG-0104", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "SANDAERENE_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0207", n: "Research facility in Sandaerene", p: "TBL-0206", f: "TBL-0206", q: 0, k: [["research facility in sandaerene", 1], ["command center", 1]], img: [] }, { i: "TBL-0208", n: "War-council area", p: "TBL-0207", f: "TBL-0206", q: 0, k: [["war-council area", 1]], img: [] }, { i: "TBL-0209", n: "Granbehl estate", p: "TBL-0188", f: "TBL-0188", q: 0, k: [["granbehl estate", 1], ["granbehl", 1]], img: [] }, { i: "TBL-0210", n: "Bloodrock Academy", p: "TBL-0188", f: "TBL-0188", q: 0, k: [["bloodrock academy", 1]], img: [] }, { i: "TBL-0211", n: "Obsidian Vault", p: "TBL-0188", f: "TBL-0188", q: 0, k: [["obsidian vault", 1]], img: [] }, { i: "TBL-0212", n: "Victorious", p: "TBL-0188", f: null, q: 0, k: [["victorious", 0], ["victorious city", 0]], img: [{ id: "IMG-0101", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "VICTORIOUS_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0213", n: "Victoriad (tournament grounds)", p: "TBL-0212", f: "TBL-0212", q: 0, k: [["victoriad", 1]], img: [] }, { i: "TBL-0214", n: "Victorious Coliseum", p: "TBL-0212", f: null, q: 0, k: [["victorious coliseum", 0], ["coliseum", 0]], img: [] }, { i: "TBL-0215", n: "Staging areas by school", p: "TBL-0214", f: "TBL-0214", q: 0, k: [["staging areas by school", 1]], img: [] }, { i: "TBL-0216", n: "Underworks beneath the coliseum", p: "TBL-0214", f: "TBL-0214", q: 0, k: [["underworks beneath the coliseum", 1]], img: [] }, { i: "TBL-0217", n: "Private boxes", p: "TBL-0214", f: "TBL-0214", q: 0, k: [["private boxes", 0]], img: [] }, { i: "TBL-0218", n: "Spectator seating (~50,000)", p: "TBL-0214", f: "TBL-0214", q: 0, k: [["spectator seating", 1]], img: [] }, { i: "TBL-0219", n: "Merchant carnival outside the coliseum", p: "TBL-0212", f: "TBL-0212", q: 0, k: [["merchant carnival outside the coliseum", 1]], img: [] }, { i: "TBL-0220", n: "Redwater River", p: "TBL-0188", f: null, q: 0, k: [["redwater river", 1], ["redwater", 1]], img: [{ id: "IMG-0100", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "REDWATER_RIVER_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0221", n: "Aensgar", p: "TBL-0188", f: null, q: 0, k: [["aensgar", 1]], img: [{ id: "IMG-0099", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "AENSGAR_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0222", n: "Large three-story inn near the river", p: "TBL-0221", f: "TBL-0221", q: 0, k: [["large three-story inn near the river", 1]], img: [] }, { i: "TBL-0223", n: "Inn barroom", p: "TBL-0222", f: "TBL-0221", q: 0, k: [["inn barroom", 1]], img: [] }, { i: "TBL-0224", n: "Inn back room (Caera's meeting)", p: "TBL-0222", f: "TBL-0221", q: 0, k: [["inn back room", 0]], img: [] }, { i: "TBL-0225", n: "Alley beside the inn", p: "TBL-0222", f: "TBL-0221", q: 0, k: [["alley beside the inn", 1]], img: [] }, { i: "TBL-0226", n: "Residential quarter", p: "TBL-0221", f: "TBL-0221", q: 0, k: [["residential quarter", 1]], img: [] }, { i: "TBL-0227", n: "Redwater riverbanks near Aensgar", p: "TBL-0220", f: "TBL-0220", q: 0, k: [["redwater riverbanks near aensgar", 1], ["spice", 0]], img: [] }, { i: "TBL-0228", n: "Grevorind region", p: "TBL-0187", f: "TBL-0187", q: 0, k: [["grevorind region", 1], ["grevorind", 1]], img: [] }, { i: "TBL-0229", n: "Aramoor", p: "TBL-0228", f: null, q: 0, k: [["aramoor", 1], ["aramoor city", 1]], img: [{ id: "IMG-0108", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "ARAMOOR_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0230", n: "Stormcove Academy", p: "TBL-0228", f: "TBL-0187", q: 0, k: [["stormcove academy", 1], ["stormcove", 1]], img: [] }, { i: "TBL-0231", n: "Nirmala", p: "TBL-0187", f: null, q: 0, k: [["nirmala", 1]], img: [{ id: "IMG-0109", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "NIRMALA_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0232", n: "Exeges's palace", p: "TBL-0231", f: "TBL-0231", q: 0, k: [["exeges's palace", 1]], img: [] }, { i: "TBL-0233", n: "Basilisk Fang Mountains", p: "TBL-0187", f: null, q: 0, k: [["basilisk fang mountains", 1], ["basilisk fang", 1]], img: [{ id: "IMG-0113", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "BASILISK_FANG_MOUNTAINS_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0234", n: "Onaeka", p: "TBL-0185", f: null, q: 0, k: [["onaeka", 1]], img: [{ id: "IMG-0097", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "ONAEKA_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0235", n: "Cargidan City", p: "TBL-0189", f: null, q: 0, k: [["cargidan city", 1], ["cargidan", 1]], img: [{ id: "IMG-0111", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "CARGIDAN_CITY_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0236", n: "Library of the Sovereigns / Great Library", p: "TBL-0235", f: "TBL-0235", q: 0, k: [["library of the sovereigns", 1], ["great library", 0]], img: [] }, { i: "TBL-0237", n: "Ascenders Association hall (Cargidan)", p: "TBL-0235", f: "TBL-0235", q: 0, k: [["ascenders association hall", 1]], img: [] }, { i: "TBL-0238", n: "Central Academy", p: "TBL-0235", f: null, q: 0, k: [["central academy", 0]], img: [{ id: "IMG-0112", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "CENTRAL_ACADEMY_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0239", n: "Chapel (Central Academy)", p: "TBL-0238", f: "TBL-0238", q: 0, k: [["chapel", 0], ["black-stone chapel", 0]], img: [] }, { i: "TBL-0240", n: "Classroom / teaching space (Enhancement Tactics)", p: "TBL-0238", f: "TBL-0238", q: 0, k: [["classroom", 0], ["teaching space", 1]], img: [] }, { i: "TBL-0241", n: "Denoir estate", p: "TBL-0235", f: "TBL-0235", q: 0, k: [["denoir estate", 1], ["denoir", 1]], img: [] }, { i: "TBL-0242", n: "Assembly seat / Assembly institution", p: "TBL-0235", f: "TBL-0235", q: 0, k: [["assembly seat", 1], ["assembly institution", 1]], img: [] }, { i: "TBL-0243", n: "Reliquary", p: "TBL-0235", f: "TBL-0235", q: 0, k: [["reliquary", 0]], img: [] }, { i: "TBL-0244", n: "Taegrin Caelum", p: "TBL-0189", f: null, q: 0, k: [["taegrin caelum", 1]], img: [{ id: "IMG-0110", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "TAEGRIN_CAELUM_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0245", n: "Fortress depths", p: "TBL-0244", f: "TBL-0244", q: 0, k: [["fortress depths", 1]], img: [] }, { i: "TBL-0246", n: "Harvester chamber", p: "TBL-0244", f: "TBL-0244", q: 0, k: [["harvester chamber", 1]], img: [] }, { i: "TBL-0247", n: "Hidden chamber (Agrona in stasis)", p: "TBL-0244", f: "TBL-0244", q: 0, k: [["hidden chamber", 0]], img: [] }, { i: "TBL-0248", n: "Vault holding Ji-ae", p: "TBL-0244", f: "TBL-0244", q: 0, k: [["vault holding ji-ae", 1]], img: [] }, { i: "TBL-0249", n: "Tower that falls", p: "TBL-0244", f: "TBL-0244", q: 0, k: [["tower that falls", 1]], img: [] }, { i: "TBL-0250", n: "Pocket dimension inside the fortress", p: "TBL-0244", f: "TBL-0244", q: 0, k: [["pocket dimension inside the fortress", 0]], img: [] }, { i: "TBL-0251", n: "Maerin Town", p: "TBL-0184", f: null, q: 0, k: [["maerin town", 1], ["maerin", 1]], img: [{ id: "IMG-0107", u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", f: "MAERIN_TOWN_001.webp", v: "X", r: "map", s: "https://www.turtleme.com/maps", a: "TurtleMe", d: "Official colour parchment map of Alacrya from TurtleMe's site, labelled." }] }, { i: "TBL-0252", n: "Descension chamber", p: "TBL-0251", f: "TBL-0251", q: 0, k: [["descension chamber", 1]], img: [] }, { i: "TBL-0253", n: "Twenty-foot town wall", p: "TBL-0251", f: "TBL-0251", q: 0, k: [["twenty-foot town wall", 1]], img: [] }, { i: "TBL-0254", n: "Reception desk/office (Loreni)", p: "TBL-0251", f: "TBL-0251", q: 0, k: [["reception desk", 0], ["office", 0]], img: [] }, { i: "TBL-0255", n: "Residential area behind the wall", p: "TBL-0251", f: "TBL-0251", q: 0, k: [["residential area behind the wall", 1]], img: [] }, { i: "TBL-0256", n: "Ascension chamber (Aramoor)", p: "TBL-0229", f: "TBL-0229", q: 0, k: [["ascension chamber", 1]], img: [] }, { i: "TBL-0257", n: "Ascenders' inn and bar", p: "TBL-0229", f: "TBL-0229", q: 0, k: [["ascenders' inn and bar", 1], ["alaric", 1]], img: [] }, { i: "TBL-0258", n: "Library (Aramoor)", p: "TBL-0229", f: "TBL-0229", q: 0, k: [["library", 0]], img: [] }, { i: "TBL-0259", n: "Shops and café patios", p: "TBL-0229", f: "TBL-0229", q: 0, k: [["shops and café patios", 1]], img: [] }, { i: "TBL-0260", n: "Stormcove housing", p: "TBL-0230", f: "TBL-0187", q: 0, k: [["stormcove housing", 1]], img: [] }, { i: "TBL-0261", n: "Tempus warp to Aramoor", p: "TBL-0230", f: "TBL-0187", q: 0, k: [["tempus warp to aramoor", 1], ["tempus warp", 1]], img: [] }, { i: "TBL-0262", n: "High Hall in Aramoor", p: "TBL-0229", f: "TBL-0229", q: 0, k: [["high hall in aramoor", 1], ["high hall", 0]], img: [] }, { i: "TBL-0263", n: "Courtroom", p: "TBL-0262", f: "TBL-0229", q: 0, k: [["courtroom", 0]], img: [] }, { i: "TBL-0264", n: "Binding chair", p: "TBL-0263", f: "TBL-0229", q: 0, k: [["binding chair", 1]], img: [] }, { i: "TBL-0265", n: "Milview Manor", p: "TBL-0184", f: "TBL-0184", q: 0, k: [["milview manor", 1], ["milview", 1]], img: [] }, { i: "TBL-0266", n: "Stage built at Milview Manor", p: "TBL-0265", f: "TBL-0184", q: 0, k: [["stage built at milview manor", 1]], img: [] }, { i: "TBL-0267", n: "Windsom's Potions and Medicines", p: "TBL-0003", f: null, q: 0, k: [["windsom's potions and medicines", 1], ["windsom", 1]], img: [{ id: "IMG-0069", u: "https://static.wikia.nocookie.net/thebate/images/a/ac/Windsom%E2%80%99s_Potions_and_Medicines.jpeg/revision/latest?cb=20231002125438", f: "WINDSOMS_POTIONS_AND_MEDICINES_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Windsom%E2%80%99s_Potions_and_Medicines.jpeg", a: "Official TBATE webcomic/novel art", d: "A narrow alley ending in a moss-covered half-timbered shop with cobwebs, crates and a hanging sign; bubble asks if they sell potions here." }] }, { i: "TBL-0268", n: "Alley near Xyrus / Xyrus Elixirs", p: "TBL-0003", f: null, q: 0, k: [["alley near xyrus", 1], ["xyrus elixirs", 1]], img: [{ id: "IMG-0070", u: "https://static.wikia.nocookie.net/thebate/images/1/11/Xyrus_Elixirs.jpeg/revision/latest?cb=20231002125617", f: "ALLEY_NEAR_XYRUS_XYRUS_ELIXIRS_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Xyrus_Elixirs.jpeg", a: "Official TBATE webcomic/novel art", d: "A white neoclassical building with columns and a sign 'XYRUS ELIXIRS' at the top of steps on a sunny street; four women with shopping bags look at it." }] }, { i: "TBL-0269", n: "Crack in the alley holding an orb", p: "TBL-0268", f: "TBL-0268", q: 0, k: [["crack in the alley holding an orb", 1]], img: [] }, { i: "TBL-0270", n: "Empty white room (spatial warp)", p: "TBL-0268", f: "TBL-0268", q: 0, k: [["empty white room", 1], ["white room", 0]], img: [] }, { i: "TBL-0271", n: "Hill of Corpses", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["hill of corpses", 1]], img: [] }, { i: "TBL-0272", n: "Ambush cavern", p: "TBL-0271", f: "TBL-0300", q: 0, k: [["ambush cavern", 1]], img: [] }, { i: "TBL-0273", n: "Metal doors", p: "TBL-0271", f: "TBL-0300", q: 0, k: [["metal doors", 0]], img: [] }, { i: "TBL-0274", n: "Ultimatum Platform", p: "TBL-0001", f: "TBL-0001", q: 0, k: [["ultimatum platform", 1], ["black platform", 0]], img: [] }, { i: "TBL-0275", n: "Vanesy's Camp", p: "TBL-0002", f: "TBL-0002", q: 0, k: [["vanesy's camp", 1]], img: [] }, { i: "TBL-0276", n: "Sparring ring", p: "TBL-0275", f: "TBL-0002", q: 0, k: [["sparring ring", 1]], img: [] }, { i: "TBL-0277", n: "Boulder wall", p: "TBL-0275", f: "TBL-0002", q: 0, k: [["boulder wall", 1]], img: [] }, { i: "TBL-0278", n: "Cook's / feast area", p: "TBL-0275", f: "TBL-0002", q: 0, k: [["cook's", 1], ["feast area", 1]], img: [] }, { i: "TBL-0279", n: "The Dwarven Gate", p: "TBL-0112", f: "TBL-0112", q: 0, k: [["the dwarven gate", 1]], img: [] }, { i: "TBL-0280", n: "Hidden ravine door", p: "TBL-0279", f: "TBL-0112", q: 0, k: [["hidden ravine door", 0]], img: [] }, { i: "TBL-0281", n: "Domed beehive cavern", p: "TBL-0279", f: "TBL-0112", q: 0, k: [["domed beehive cavern", 1]], img: [] }, { i: "TBL-0282", n: "Large teleportation gate", p: "TBL-0281", f: "TBL-0112", q: 0, k: [["large teleportation gate", 1]], img: [] }, { i: "TBL-0283", n: "Concealed stone hiding place", p: "TBL-0281", f: "TBL-0112", q: 0, k: [["concealed stone hiding place", 1]], img: [] }, { i: "TBL-0284", n: "The Dim Tunnels", p: "TBL-0123", f: "TBL-0123", q: 0, k: [["the dim tunnels", 1]], img: [] }, { i: "TBL-0285", n: "Ludo's bar", p: "TBL-0284", f: "TBL-0123", q: 0, k: [["ludo's bar", 1]], img: [] }, { i: "TBL-0286", n: "Dwarven radical / Alacryan safe houses", p: "TBL-0284", f: "TBL-0123", q: 0, k: [["dwarven radical", 1], ["alacryan safe houses", 1]], img: [] }, { i: "TBL-0287", n: "Grotto (Scythe confrontation)", p: "TBL-0284", f: "TBL-0123", q: 0, k: [["grotto", 0]], img: [] }, { i: "TBL-0288", n: "Washed-Up Ship cove", p: "TBL-0001", f: "TBL-0001", q: 0, k: [["washed-up ship cove", 1], ["cliff cove on the eastern shore", 1]], img: [] }, { i: "TBL-0289", n: "Half-sunken metal ship", p: "TBL-0288", f: "TBL-0001", q: 0, k: [["half-sunken metal ship", 1]], img: [] }, { i: "TBL-0290", n: "Kage's Camp", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["kage's camp", 1]], img: [] }, { i: "TBL-0291", n: "Shrine with a blood glyph", p: "TBL-0290", f: "TBL-0300", q: 0, k: [["shrine with a blood glyph", 1]], img: [] }, { i: "TBL-0292", n: "Hidden earth passages", p: "TBL-0290", f: "TBL-0300", q: 0, k: [["hidden earth passages", 1]], img: [] }, { i: "TBL-0293", n: "Scarlet-curtained portal", p: "TBL-0290", f: "TBL-0300", q: 0, k: [["scarlet-curtained portal", 1]], img: [] }, { i: "TBL-0294", n: "The Obelisk / geode zone", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["the obelisk", 0], ["geode zone", 1]], img: [] }, { i: "TBL-0295", n: "Black obelisk", p: "TBL-0294", f: "TBL-0300", q: 0, k: [["black obelisk", 0]], img: [] }, { i: "TBL-0296", n: "Ancient portal chamber in the refuge tunnels", p: "TBL-0116", f: "TBL-0112", q: 0, k: [["ancient portal chamber in the refuge tunnels", 0]], img: [] }, { i: "TBL-0297", n: "Hall carved with the story of the Relictombs", p: "TBL-0296", f: "TBL-0112", q: 0, k: [["hall carved with the story of the relictombs", 1]], img: [] }, { i: "TBL-0298", n: "Hexagonal amphitheatre", p: "TBL-0296", f: "TBL-0112", q: 0, k: [["hexagonal amphitheatre", 1]], img: [] }, { i: "TBL-0299", n: "Cold portal frame", p: "TBL-0296", f: "TBL-0112", q: 0, k: [["cold portal frame", 1]], img: [] }, { i: "TBL-0300", n: "Relictombs", p: null, f: null, q: 0, k: [["relictombs", 1]], img: [] }, { i: "TBL-0301", n: "First level's fixed point", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["first level's fixed point", 1]], img: [] }, { i: "TBL-0302", n: "Convergence Zone", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["convergence zone", 1], ["carallians", 1], ["red moon", 0]], img: [] }, { i: "TBL-0303", n: "Tower with the red sphere", p: "TBL-0302", f: "TBL-0300", q: 0, k: [["tower with the red sphere", 1]], img: [] }, { i: "TBL-0304", n: "Sanctuaries", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["sanctuaries", 0], ["sanctuary", 0]], img: [] }, { i: "TBL-0305", n: "White sanctuary hall with pillars and fountain", p: "TBL-0304", f: "TBL-0300", q: 0, k: [["white sanctuary hall with pillars and fountain", 1]], img: [] }, { i: "TBL-0306", n: "Mirror Room", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["mirror room", 1], ["mirror phantoms", 1]], img: [] }, { i: "TBL-0307", n: "Keystone chambers", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["keystone chambers", 0]], img: [] }, { i: "TBL-0308", n: "Chimera Hall", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["chimera hall", 1], ["chimeras", 0]], img: [] }, { i: "TBL-0309", n: "Lava gorge / lava chasm and cut bridge", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["lava gorge", 1], ["lava chasm and cut bridge", 1], ["lava chasm", 1]], img: [] }, { i: "TBL-0310", n: "Floating colored platforms", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["floating colored platforms", 1], ["red platform", 0], ["blue platform", 0]], img: [] }, { i: "TBL-0311", n: "Jungle zone (millipede zone)", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["jungle zone", 1], ["flytrap", 1]], img: [] }, { i: "TBL-0312", n: "Millipede's den and crystal hoard", p: "TBL-0311", f: "TBL-0300", q: 0, k: [["millipede's den and crystal hoard", 1], ["millipede", 1]], img: [] }, { i: "TBL-0313", n: "Face Hall", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["face hall", 1], ["carved faces", 1]], img: [] }, { i: "TBL-0314", n: "Statue's stone mouth and door in its throat", p: "TBL-0313", f: "TBL-0300", q: 0, k: [["statue's stone mouth and door in its throat", 1]], img: [] }, { i: "TBL-0315", n: "Snowy zone", p: "TBL-0300", f: null, q: 0, k: [["snowy zone", 1], ["spear beaks", 1], ["ghost bears", 0]], img: [] }, { i: "TBL-0316", n: "Flooded forest zone", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["flooded forest zone", 1], ["skyrays", 1]], img: [] }, { i: "TBL-0317", n: "Blood zone", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["blood zone", 1]], img: [] }, { i: "TBL-0318", n: "Second ruin", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["second ruin", 0]], img: [] }, { i: "TBL-0319", n: "Third ruin", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["third ruin", 0]], img: [] }, { i: "TBL-0320", n: "One last ruin", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["one last ruin", 1]], img: [] }, { i: "TBL-0321", n: "First cube keystone interior", p: "TBL-0307", f: "TBL-0300", q: 0, k: [["first cube keystone interior", 1], ["floating shapes", 1]], img: [] }, { i: "TBL-0322", n: "Black cube / missing keystone", p: "TBL-0307", f: "TBL-0300", q: 0, k: [["black cube", 0], ["missing keystone", 1]], img: [] }, { i: "TBL-0323", n: "Djinn skeleton / portal site", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["djinn skeleton", 1], ["portal site", 1]], img: [] }, { i: "TBL-0324", n: "Last keystone interior", p: "TBL-0307", f: "TBL-0300", q: 0, k: [["last keystone interior", 1]], img: [] }, { i: "TBL-0325", n: "Aetheric realm", p: null, f: null, q: 0, k: [["aetheric realm", 1], ["aether", 0]], img: [] }, { i: "TBL-0326", n: "River of time", p: "TBL-0325", f: null, q: 0, k: [["river of time", 1]], img: [] }, { i: "TBL-0327", n: "Aetheric opening / small hole", p: "TBL-0325", f: null, q: 0, k: [["aetheric opening", 1], ["small hole", 1]], img: [] }, { i: "TBL-0328", n: "Sylvie's waking place outside the Relictombs", p: "TBL-0325", f: null, q: 0, k: [["sylvie's waking place outside the relictombs", 1]], img: [] }, { i: "TBL-0329", n: "Relictombs Spire", p: "TBL-0300", f: "TBL-0300", q: 0, k: [["relictombs spire", 1], ["the spire", 1]], img: [] }, { i: "TBL-0330", n: "Base of the Spire (former Taegrin Caelum site)", p: "TBL-0329", f: "TBL-0300", q: 0, k: [["base of the spire", 1]], img: [] }, { i: "TBL-0331", n: "Zones within the Spire", p: "TBL-0329", f: "TBL-0300", q: 0, k: [["zones within the spire", 1]], img: [] }, { i: "TBL-0332", n: "Earth", p: null, f: null, q: 0, k: [["earth", 0], ["king grey's world", 1]], img: [] }, { i: "TBL-0333", n: "Etharia", p: "TBL-0332", f: null, q: 0, k: [["etharia", 1]], img: [{ id: "IMG-0075", u: "https://static.wikia.nocookie.net/thebate/images/7/7e/Etharia.jpg/revision/latest?cb=20250311144633", f: "ETHARIA_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Etharia.jpg", a: "Official TBATE webcomic/novel art", d: "Futuristic city seen through a window: hazy skyscrapers, a giant spire, flying vehicles and a circular machine platform below." }] }, { i: "TBL-0334", n: "Trayden", p: "TBL-0332", f: null, q: 0, k: [["trayden", 1]], img: [] }, { i: "TBL-0335", n: "Arcastead", p: "TBL-0333", f: "TBL-0333", q: 0, k: [["arcastead", 1]], img: [] }, { i: "TBL-0336", n: "Etharia National Hospital", p: "TBL-0333", f: "TBL-0333", q: 0, k: [["etharia national hospital", 1]], img: [] }, { i: "TBL-0337", n: "Warbridge estate / Warbridge House", p: "TBL-0333", f: "TBL-0333", q: 0, k: [["warbridge estate", 1], ["warbridge house", 1], ["lady vera", 1]], img: [] }, { i: "TBL-0338", n: "Orphanage (Olivia Wilbeck's)", p: "TBL-0335", f: "TBL-0333", q: 0, k: [["orphanage", 0]], img: [] }, { i: "TBL-0339", n: "Military institute / academy Grey attends", p: "TBL-0333", f: null, q: 0, k: [["military institute", 1], ["academy grey attends", 1]], img: [] }, { i: "TBL-0340", n: "Royal castle", p: "TBL-0333", f: "TBL-0333", q: 0, k: [["royal castle", 1]], img: [] }, { i: "TBL-0341", n: "Royal bedchamber", p: "TBL-0340", f: "TBL-0333", q: 0, k: [["royal bedchamber", 1]], img: [] }, { i: "TBL-0342", n: "Riverside cabin outside a city", p: "TBL-0332", f: null, q: 0, k: [["riverside cabin outside a city", 1]], img: [] }, { i: "TBL-0343", n: "Zhoroa", p: null, f: null, q: 0, k: [["zhoroa", 1], ["djinn city", 1]], img: [] }, { i: "TBL-0344", n: "Unnamed ancient asuran city", p: null, f: null, q: 0, k: [["unnamed ancient asuran city", 1]], img: [] }, { i: "TBL-0345", n: "Unnamed ancient coastline", p: null, f: null, q: 0, k: [["unnamed ancient coastline", 1]], img: [] }, { i: "TBL-0346", n: "Ambale Star", p: "TBL-0003", f: "TBL-0003", q: 1, k: [["ambale star", 1]], img: [] }, { i: "TBL-0347", n: "Grand Gate", p: "TBL-0003", f: "TBL-0003", q: 1, k: [["grand gate", 0]], img: [] }, { i: "TBL-0348", n: "Academy gates", p: "TBL-0006", f: "TBL-0006", q: 1, k: [["academy gates", 0]], img: [] }, { i: "TBL-0349", n: "Lantern Row", p: "TBL-0003", f: "TBL-0003", q: 1, k: [["lantern row", 1]], img: [] }, { i: "TBL-0350", n: "Six Corners", p: "TBL-0003", f: "TBL-0003", q: 1, k: [["six corners", 1]], img: [] }, { i: "TBL-0351", n: "Cooper's Run", p: "TBL-0003", f: "TBL-0003", q: 1, k: [["cooper's run", 1]], img: [] }, { i: "TBL-0352", n: "Sighing Stair", p: "TBL-0003", f: "TBL-0003", q: 1, k: [["sighing stair", 1]], img: [] }, { i: "TBL-0353", n: "Vincent Helstea's Auction House", p: "TBL-0003", f: null, q: 1, k: [["vincent helstea's auction house", 1], ["helstea auction house", 1]], img: [{ id: "IMG-0071", u: "https://static.wikia.nocookie.net/thebate/images/0/02/Helstea-Auction-House.jpg/revision/latest?cb=20200228170200", f: "VINCENT_HELSTEAS_AUCTION_HOUSE_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Helstea-Auction-House.jpg", a: "Official TBATE webcomic/novel art", d: "Low view of a grand gothic-style building with twin spired towers, a big rose window, ornate green-gold gates and carriages before it." }, { id: "IMG-0072", u: "https://static.wikia.nocookie.net/thebate/images/0/0f/Helstea_Auction_House.jpeg/revision/latest?cb=20230925021443", f: "VINCENT_HELSTEAS_AUCTION_HOUSE_002.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Helstea_Auction_House.jpeg", a: "Official TBATE webcomic/novel art", d: "Two panels of the auction house: spired towers rising behind trees, and a round arcaded rotunda ringed by giant sword statues." }] }, { i: "TBL-0354", n: "Marble lobby", p: "TBL-0353", f: "TBL-0353", q: 1, k: [["marble lobby", 0]], img: [] }, { i: "TBL-0355", n: "Auction / slave-block area", p: "TBL-0353", f: "TBL-0353", q: 1, k: [["auction", 0], ["slave-block area", 1]], img: [] }, { i: "TBL-0356", n: "Kaspian's Provisions", p: "TBL-0003", f: "TBL-0003", q: 1, k: [["kaspian's provisions", 1]], img: [] }, { i: "TBL-0357", n: "Kaspian's back room (guild branch / parcel drop)", p: "TBL-0356", f: "TBL-0003", q: 1, k: [["kaspian's back room", 1]], img: [] }, { i: "TBL-0358", n: "The Silver Sheath", p: "TBL-0003", f: "TBL-0003", q: 1, k: [["the silver sheath", 1]], img: [] }, { i: "TBL-0359", n: "Twice-Sold Tomes", p: "TBL-0003", f: "TBL-0003", q: 1, k: [["twice-sold tomes", 1]], img: [] }, { i: "TBL-0360", n: "Marla's Meat Pies", p: "TBL-0350", f: "TBL-0003", q: 1, k: [["marla's meat pies", 1]], img: [] }, { i: "TBL-0361", n: "Farrier's Corner", p: "TBL-0003", f: "TBL-0003", q: 1, k: [["farrier's corner", 1]], img: [] }, { i: "TBL-0362", n: "The Little Grove", p: "TBL-0003", f: "TBL-0003", q: 1, k: [["the little grove", 1]], img: [] }, { i: "TBL-0363", n: "Terraces", p: "TBL-0003", f: "TBL-0003", q: 1, k: [["terraces", 0]], img: [] }, { i: "TBL-0364", n: "Noble quarter", p: "TBL-0003", f: "TBL-0003", q: 1, k: [["noble quarter", 1]], img: [] }, { i: "TBL-0365", n: "Craft quarter", p: "TBL-0003", f: "TBL-0003", q: 1, k: [["craft quarter", 1]], img: [] }, { i: "TBL-0366", n: "Commons", p: "TBL-0003", f: "TBL-0003", q: 1, k: [["commons", 0]], img: [] }, { i: "TBL-0367", n: "Ring Road", p: "TBL-0015", f: "TBL-0015", q: 1, k: [["ring road", 0]], img: [] }, { i: "TBL-0368", n: "Well Lane", p: "TBL-0015", f: "TBL-0015", q: 1, k: [["well lane", 1]], img: [] }, { i: "TBL-0369", n: "River Track", p: "TBL-0015", f: "TBL-0015", q: 1, k: [["river track", 1], ["swimming hole", 1]], img: [] }, { i: "TBL-0370", n: "Leywin farm", p: "TBL-0015", f: "TBL-0015", q: 1, k: [["leywin farm", 1]], img: [] }, { i: "TBL-0371", n: "Goodwin's Smithy", p: "TBL-0015", f: "TBL-0015", q: 1, k: [["goodwin's smithy", 1]], img: [] }, { i: "TBL-0372", n: "The Mill", p: "TBL-0015", f: "TBL-0015", q: 1, k: [["the mill", 1]], img: [] }, { i: "TBL-0373", n: "Chapel of the Twin Moons", p: "TBL-0015", f: "TBL-0015", q: 1, k: [["chapel of the twin moons", 1]], img: [] }, { i: "TBL-0374", n: "Aunt Beta's Bake", p: "TBL-0015", f: "TBL-0015", q: 1, k: [["aunt beta's bake", 1]], img: [] }, { i: "TBL-0375", n: "Caravan camp at the common", p: "TBL-0015", f: "TBL-0015", q: 1, k: [["caravan camp at the common", 1]], img: [] }, { i: "TBL-0376", n: "Grand Esplanade", p: "TBL-0024", f: "TBL-0024", q: 1, k: [["grand esplanade", 1]], img: [] }, { i: "TBL-0377", n: "Saltmarket", p: "TBL-0024", f: "TBL-0024", q: 1, k: [["saltmarket", 1]], img: [] }, { i: "TBL-0378", n: "Rope Walk", p: "TBL-0024", f: "TBL-0024", q: 1, k: [["rope walk", 1]], img: [] }, { i: "TBL-0379", n: "Whispering Vaults", p: "TBL-0024", f: "TBL-0024", q: 1, k: [["whispering vaults", 1]], img: [] }, { i: "TBL-0380", n: "Admiralty House", p: "TBL-0024", f: "TBL-0024", q: 1, k: [["admiralty house", 1]], img: [] }, { i: "TBL-0381", n: "Admiralty war room", p: "TBL-0380", f: "TBL-0024", q: 1, k: [["admiralty war room", 1]], img: [] }, { i: "TBL-0382", n: "Admiralty tower", p: "TBL-0380", f: "TBL-0024", q: 1, k: [["admiralty tower", 1]], img: [] }, { i: "TBL-0383", n: "Fishwives' Hall", p: "TBL-0024", f: "TBL-0024", q: 1, k: [["fishwives' hall", 1]], img: [] }, { i: "TBL-0384", n: "Carver's Court", p: "TBL-0024", f: "TBL-0024", q: 1, k: [["carver's court", 1]], img: [] }, { i: "TBL-0385", n: "Harbor Stairs", p: "TBL-0024", f: "TBL-0024", q: 1, k: [["harbor stairs", 0]], img: [] }, { i: "TBL-0386", n: "Salt-Spire", p: "TBL-0024", f: "TBL-0024", q: 1, k: [["salt-spire", 1], ["lighthouse", 0]], img: [] }, { i: "TBL-0387", n: "Processional Root", p: "TBL-0059", f: "TBL-0059", q: 1, k: [["processional root", 1]], img: [] }, { i: "TBL-0388", n: "Scribes' Terrace", p: "TBL-0059", f: "TBL-0059", q: 1, k: [["scribes' terrace", 1]], img: [] }, { i: "TBL-0389", n: "Mirror Pool Walk", p: "TBL-0059", f: "TBL-0059", q: 1, k: [["mirror pool walk", 1]], img: [] }, { i: "TBL-0390", n: "Borderwood Road", p: "TBL-0059", f: "TBL-0059", q: 1, k: [["borderwood road", 1]], img: [] }, { i: "TBL-0391", n: "Grove Cathedral", p: "TBL-0059", f: "TBL-0059", q: 1, k: [["grove cathedral", 1], ["heart-tree court", 1]], img: [] }, { i: "TBL-0392", n: "Healers' Hollow", p: "TBL-0059", f: "TBL-0059", q: 1, k: [["healers' hollow", 1]], img: [] }, { i: "TBL-0393", n: "Rinia's Cottage", p: "TBL-0059", f: "TBL-0059", q: 1, k: [["rinia's cottage", 1]], img: [] }, { i: "TBL-0394", n: "War Terrace", p: "TBL-0059", f: "TBL-0059", q: 1, k: [["war terrace", 1]], img: [] }, { i: "TBL-0395", n: "Long Climb", p: "TBL-0036", f: "TBL-0036", q: 1, k: [["long climb", 1]], img: [] }, { i: "TBL-0396", n: "Sentry Mile", p: "TBL-0036", f: "TBL-0036", q: 1, k: [["sentry mile", 1]], img: [] }, { i: "TBL-0397", n: "Underdeep Stair", p: "TBL-0036", f: "TBL-0036", q: 1, k: [["underdeep stair", 1]], img: [] }, { i: "TBL-0398", n: "Trader's Flat", p: "TBL-0036", f: null, q: 1, k: [["trader's flat", 1]], img: [{ id: "IMG-0046", u: "https://static.wikia.nocookie.net/thebate/images/4/4a/The_Wall_6.jpg/revision/latest?cb=20261008201906", f: "TRADERS_FLAT_001.webp", v: "X", r: "contextual", s: "https://tbate.fandom.com/wiki/File:The_Wall_6.jpg", a: "Official TBATE webcomic/novel art", d: "A cobbled market lane inside the Wall with produce stalls and passers-by, seen from above." }] }, { i: "TBL-0399", n: "Command Redoubt", p: "TBL-0036", f: "TBL-0036", q: 1, k: [["command redoubt", 1]], img: [] }, { i: "TBL-0400", n: "Map room (Command Redoubt)", p: "TBL-0399", f: "TBL-0036", q: 1, k: [["map room", 1]], img: [] }, { i: "TBL-0401", n: "Healing Hall", p: "TBL-0036", f: "TBL-0036", q: 1, k: [["healing hall", 1]], img: [] }, { i: "TBL-0402", n: "Beast-Keeper's Yard", p: "TBL-0036", f: "TBL-0036", q: 1, k: [["beast-keeper's yard", 1]], img: [] }, { i: "TBL-0403", n: "Shrines of the Six", p: "TBL-0036", f: "TBL-0036", q: 1, k: [["shrines of the six", 1]], img: [] }, { i: "TBL-0404", n: "The Levee", p: "TBL-0034", f: "TBL-0034", q: 1, k: [["the levee", 1]], img: [] }, { i: "TBL-0405", n: "Ford Lane", p: "TBL-0034", f: "TBL-0034", q: 1, k: [["ford lane", 1]], img: [] }, { i: "TBL-0406", n: "Ashen Steps", p: "TBL-0034", f: "TBL-0034", q: 1, k: [["ashen steps", 1]], img: [] }, { i: "TBL-0407", n: "Sunken Church", p: "TBL-0034", f: "TBL-0034", q: 1, k: [["sunken church", 1]], img: [] }, { i: "TBL-0408", n: "Sunken Church cellar (radio-stone)", p: "TBL-0407", f: "TBL-0034", q: 1, k: [["sunken church cellar", 1]], img: [] }, { i: "TBL-0409", n: "Barge-Office", p: "TBL-0034", f: "TBL-0034", q: 1, k: [["barge-office", 1]], img: [] }, { i: "TBL-0410", n: "Cooper's Cellar", p: "TBL-0034", f: "TBL-0034", q: 1, k: [["cooper's cellar", 1]], img: [] }, { i: "TBL-0411", n: "Night-School", p: "TBL-0034", f: "TBL-0034", q: 1, k: [["night-school", 1]], img: [] }, { i: "TBL-0412", n: "The Gauntlet", p: "TBL-0251", f: "TBL-0251", q: 1, k: [["the gauntlet", 1]], img: [] }, { i: "TBL-0413", n: "Rune Row", p: "TBL-0251", f: "TBL-0251", q: 1, k: [["rune row", 1]], img: [] }, { i: "TBL-0414", n: "The Last Supper", p: "TBL-0251", f: "TBL-0251", q: 1, k: [["the last supper", 1]], img: [] }, { i: "TBL-0415", n: "Elderfare", p: "TBL-0251", f: "TBL-0251", q: 1, k: [["elderfare", 1]], img: [] }, { i: "TBL-0416", n: "Gate-Plaza", p: "TBL-0251", f: "TBL-0251", q: 1, k: [["gate-plaza", 0]], img: [] }, { i: "TBL-0417", n: "High Hall's Maerin Bench", p: "TBL-0251", f: "TBL-0251", q: 1, k: [["high hall's maerin bench", 1]], img: [] }, { i: "TBL-0418", n: "Bloods' Baths", p: "TBL-0251", f: "TBL-0251", q: 1, k: [["bloods' baths", 1]], img: [] }, { i: "TBL-0419", n: "Boarding House of the Silver Cage", p: "TBL-0251", f: "TBL-0251", q: 1, k: [["boarding house of the silver cage", 1]], img: [] }, { i: "TBL-0420", n: "Caera's former rooms", p: "TBL-0419", f: "TBL-0251", q: 1, k: [["caera's former rooms", 1]], img: [] }, { i: "TBL-0421", n: "The Parade", p: "TBL-0229", f: "TBL-0229", q: 1, k: [["the parade", 1]], img: [] }, { i: "TBL-0422", n: "Training Halls", p: "TBL-0229", f: "TBL-0229", q: 1, k: [["training halls", 0]], img: [] }, { i: "TBL-0423", n: "Dormitory Courts", p: "TBL-0229", f: "TBL-0229", q: 1, k: [["dormitory courts", 1]], img: [] }, { i: "TBL-0424", n: "Instructors' Row", p: "TBL-0229", f: "TBL-0229", q: 1, k: [["instructors' row", 1]], img: [] }, { i: "TBL-0425", n: "Graduation Gate", p: "TBL-0229", f: "TBL-0229", q: 1, k: [["graduation gate", 1]], img: [] }, { i: "TBL-0426", n: "The Sigh", p: "TBL-0229", f: "TBL-0229", q: 1, k: [["the sigh", 1]], img: [] }, { i: "TBL-0427", n: "Sky-Ramp", p: "TBL-0123", f: "TBL-0123", q: 1, k: [["sky-ramp", 1]], img: [] }, { i: "TBL-0428", n: "Garden of Scales", p: "TBL-0123", f: "TBL-0123", q: 1, k: [["garden of scales", 1]], img: [] }, { i: "TBL-0429", n: "Embassy Row", p: "TBL-0123", f: "TBL-0123", q: 1, k: [["embassy row", 1]], img: [] }, { i: "TBL-0430", n: "Under-Halls", p: "TBL-0123", f: "TBL-0123", q: 1, k: [["under-halls", 0]], img: [] }, { i: "TBL-0431", n: "Alliance treasury", p: "TBL-0430", f: "TBL-0123", q: 1, k: [["alliance treasury", 1]], img: [] }, { i: "TBL-0432", n: "Under-Halls war room", p: "TBL-0430", f: "TBL-0123", q: 1, k: [["under-halls war room", 1]], img: [] }, { i: "TBL-0433", n: "Echo-rooms", p: "TBL-0430", f: "TBL-0123", q: 1, k: [["echo-rooms", 1]], img: [] }, { i: "TBL-0434", n: "Great Hearth", p: "TBL-0123", f: "TBL-0123", q: 1, k: [["great hearth", 0]], img: [] }, { i: "TBL-0435", n: "Healer's Atrium", p: "TBL-0123", f: "TBL-0123", q: 1, k: [["healer's atrium", 1]], img: [] }, { i: "TBL-0436", n: "Warden Court", p: "TBL-0123", f: "TBL-0123", q: 1, k: [["warden court", 1]], img: [] }, { i: "TBL-0437", n: "Memorial Stair", p: "TBL-0123", f: "TBL-0123", q: 1, k: [["memorial stair", 0]], img: [] }, { i: "TBL-0438", n: "Mortal town / market quarter at the gates", p: "TBL-0123", f: "TBL-0123", q: 1, k: [["mortal town", 1], ["market quarter at the gates", 0]], img: [] }, { i: "TBL-0439", n: "Deep Road", p: "TBL-0112", f: "TBL-0112", q: 1, k: [["deep road", 1]], img: [] }, { i: "TBL-0440", n: "Bell Terrace", p: "TBL-0112", f: "TBL-0112", q: 1, k: [["bell terrace", 1]], img: [] }, { i: "TBL-0441", n: "Steam Galleries", p: "TBL-0112", f: "TBL-0112", q: 1, k: [["steam galleries", 1]], img: [] }, { i: "TBL-0442", n: "Merchant's Sluice", p: "TBL-0112", f: "TBL-0112", q: 1, k: [["merchant's sluice", 1]], img: [] }, { i: "TBL-0443", n: "Grand Forge", p: "TBL-0112", f: "TBL-0112", q: 1, k: [["grand forge", 1]], img: [] }, { i: "TBL-0444", n: "Pattern-Locked Vault", p: "TBL-0112", f: "TBL-0112", q: 1, k: [["pattern-locked vault", 1]], img: [] }, { i: "TBL-0445", n: "Deep Chapel", p: "TBL-0112", f: "TBL-0112", q: 1, k: [["deep chapel", 1]], img: [] }, { i: "TBL-0446", n: "Free-Market", p: "TBL-0112", f: "TBL-0112", q: 1, k: [["free-market", 1]], img: [] }, { i: "TBL-0447", n: "Pale Avenue", p: "TBL-0063", f: "TBL-0063", q: 1, k: [["pale avenue", 1]], img: [] }, { i: "TBL-0448", n: "Wardens' Yard", p: "TBL-0063", f: "TBL-0063", q: 1, k: [["wardens' yard", 1]], img: [] }, { i: "TBL-0449", n: "Quiet Lanes", p: "TBL-0063", f: "TBL-0063", q: 1, k: [["quiet lanes", 1]], img: [] }, { i: "TBL-0450", n: "Last Meadow", p: "TBL-0063", f: "TBL-0063", q: 1, k: [["last meadow", 0]], img: [] }, { i: "TBL-0451", n: "Ranger Hall", p: "TBL-0063", f: "TBL-0063", q: 1, k: [["ranger hall", 1]], img: [] }, { i: "TBL-0452", n: "Ranger Hall map room", p: "TBL-0451", f: "TBL-0063", q: 1, k: [["ranger hall map room", 1]], img: [] }, { i: "TBL-0453", n: "Ranger Hall crisis room / corridor", p: "TBL-0451", f: "TBL-0063", q: 1, k: [["ranger hall crisis room", 1], ["corridor", 0]], img: [] }, { i: "TBL-0454", n: "Healers' Rest", p: "TBL-0063", f: "TBL-0063", q: 1, k: [["healers' rest", 1]], img: [] }, { i: "TBL-0455", n: "Trade-Court", p: "TBL-0063", f: "TBL-0063", q: 1, k: [["trade-court", 1]], img: [] }, { i: "TBL-0456", n: "Grove-Annex", p: "TBL-0063", f: "TBL-0063", q: 1, k: [["grove-annex", 1]], img: [] }, { i: "TBL-0457", n: "Londen", p: "TBL-0002", f: "TBL-0002", q: 1, k: [["londen", 1]], img: [] }, { i: "TBL-0458", n: "Great Market", p: "TBL-0457", f: "TBL-0002", q: 1, k: [["great market", 0]], img: [] }, { i: "TBL-0459", n: "Chandlers' Mile", p: "TBL-0457", f: "TBL-0002", q: 1, k: [["chandlers' mile", 1]], img: [] }, { i: "TBL-0460", n: "Assize Rows", p: "TBL-0457", f: "TBL-0002", q: 1, k: [["assize rows", 1]], img: [] }, { i: "TBL-0461", n: "Beggars' Curtain", p: "TBL-0457", f: "TBL-0002", q: 1, k: [["beggars' curtain", 1]], img: [] }, { i: "TBL-0462", n: "Grain-Hall", p: "TBL-0457", f: "TBL-0002", q: 1, k: [["grain-hall", 1]], img: [] }, { i: "TBL-0463", n: "Garrison Yard", p: "TBL-0457", f: "TBL-0002", q: 1, k: [["garrison yard", 1]], img: [] }, { i: "TBL-0464", n: "Chapel of Commerce", p: "TBL-0457", f: "TBL-0002", q: 1, k: [["chapel of commerce", 1]], img: [] }, { i: "TBL-0465", n: "Letter-Office", p: "TBL-0457", f: "TBL-0002", q: 1, k: [["letter-office", 1]], img: [] }, { i: "TBL-0466", n: "Pilgrim's Tail", p: "TBL-0244", f: "TBL-0244", q: 1, k: [["pilgrim's tail", 1]], img: [] }, { i: "TBL-0467", n: "Relief-Way", p: "TBL-0244", f: "TBL-0244", q: 1, k: [["relief-way", 1]], img: [] }, { i: "TBL-0468", n: "Wash-Water", p: "TBL-0244", f: "TBL-0244", q: 1, k: [["wash-water", 1]], img: [] }, { i: "TBL-0469", n: "Signal-Ridge", p: "TBL-0244", f: "TBL-0244", q: 1, k: [["signal-ridge", 1]], img: [] }, { i: "TBL-0470", n: "Army's Market", p: "TBL-0244", f: "TBL-0244", q: 1, k: [["army's market", 1]], img: [] }, { i: "TBL-0471", n: "Tenth-Bed", p: "TBL-0244", f: "TBL-0244", q: 1, k: [["tenth-bed", 1]], img: [] }, { i: "TBL-0472", n: "Colors-Way", p: "TBL-0244", f: "TBL-0244", q: 1, k: [["colors-way", 1]], img: [] }, { i: "TBL-0473", n: "Quiet-Fence", p: "TBL-0244", f: "TBL-0244", q: 1, k: [["quiet-fence", 1]], img: [] }, { i: "TBL-0474", n: "Concourse", p: "TBL-0235", f: "TBL-0235", q: 1, k: [["concourse", 0]], img: [] }, { i: "TBL-0475", n: "Ring-Plaza", p: "TBL-0235", f: "TBL-0235", q: 1, k: [["ring-plaza", 0]], img: [] }, { i: "TBL-0476", n: "Quill-Row", p: "TBL-0235", f: "TBL-0235", q: 1, k: [["quill-row", 1]], img: [] }, { i: "TBL-0477", n: "Green Terrace", p: "TBL-0235", f: "TBL-0235", q: 1, k: [["green terrace", 0]], img: [] }, { i: "TBL-0478", n: "Assembly Hall", p: "TBL-0235", f: "TBL-0235", q: 1, k: [["assembly hall", 1]], img: [] }, { i: "TBL-0479", n: "Hall of Nations", p: "TBL-0235", f: "TBL-0235", q: 1, k: [["hall of nations", 1]], img: [] }, { i: "TBL-0480", n: "Ledger-House", p: "TBL-0235", f: "TBL-0235", q: 1, k: [["ledger-house", 1]], img: [] }, { i: "TBL-0481", n: "Memorial Gate", p: "TBL-0235", f: "TBL-0235", q: 1, k: [["memorial gate", 0]], img: [] }, { i: "TBL-0482", n: "Wedding Lane", p: "TBL-0017", f: "TBL-0015", q: 1, k: [["wedding lane", 1]], img: [] }, { i: "TBL-0483", n: "School-Walk", p: "TBL-0017", f: "TBL-0015", q: 1, k: [["school-walk", 1]], img: [] }, { i: "TBL-0484", n: "Market-Hamlet", p: "TBL-0017", f: "TBL-0015", q: 1, k: [["market-hamlet", 1]], img: [] }, { i: "TBL-0485", n: "River-Mile", p: "TBL-0017", f: "TBL-0015", q: 1, k: [["river-mile", 1]], img: [] }, { i: "TBL-0486", n: "Crossroads-School", p: "TBL-0017", f: "TBL-0015", q: 1, k: [["crossroads-school", 1]], img: [] }, { i: "TBL-0487", n: "Chapel-of-all", p: "TBL-0017", f: "TBL-0015", q: 1, k: [["chapel-of-all", 1]], img: [] }, { i: "TBL-0488", n: "Smithy-and-therapy", p: "TBL-0017", f: "TBL-0015", q: 1, k: [["smithy-and-therapy", 1], ["darrin's forge", 1]], img: [] }, { i: "TBL-0489", n: "Wish-tree", p: "TBL-0017", f: "TBL-0015", q: 1, k: [["wish-tree", 1], ["oak", 0]], img: [] }, { i: "TBL-0490", n: "Hearthside", p: "TBL-0077", f: "TBL-0072", q: 1, k: [["hearthside", 1]], img: [] }, { i: "TBL-0491", n: "Quiet-Row", p: "TBL-0077", f: "TBL-0072", q: 1, k: [["quiet-row", 1]], img: [] }, { i: "TBL-0492", n: "Grove-Walk", p: "TBL-0077", f: "TBL-0072", q: 1, k: [["grove-walk", 1]], img: [] }, { i: "TBL-0493", n: "Pilgrim's Cut", p: "TBL-0077", f: "TBL-0072", q: 1, k: [["pilgrim's cut", 1], ["rope bridges", 1]], img: [] }, { i: "TBL-0494", n: "Hearth proper / great hall", p: "TBL-0077", f: "TBL-0072", q: 1, k: [["hearth proper", 1], ["great hall", 0]], img: [] }, { i: "TBL-0495", n: "Soleil's medicine rooms", p: "TBL-0077", f: "TBL-0072", q: 1, k: [["soleil's medicine rooms", 1]], img: [] }, { i: "TBL-0496", n: "Ash-grove", p: "TBL-0077", f: "TBL-0072", q: 1, k: [["ash-grove", 1]], img: [] }, { i: "TBL-0497", n: "Hot-springs bathhouse", p: "TBL-0077", f: "TBL-0072", q: 1, k: [["hot-springs bathhouse", 0]], img: [] }, { i: "TBL-0498", n: "Warden's post", p: "TBL-0077", f: "TBL-0072", q: 1, k: [["warden's post", 1]], img: [] }, { i: "TBL-0499", n: "Memorial wall of names / pilgrimage site", p: "TBL-0036", f: "TBL-0036", q: 1, k: [["memorial wall of names", 1], ["pilgrimage site", 1]], img: [] }, { i: "TBL-0500", n: "Mustering fields", p: "TBL-0244", f: "TBL-0244", q: 1, k: [["mustering fields", 1]], img: [] }, { i: "TBL-0501", n: "Exile-capital", p: "TBL-0244", f: "TBL-0244", q: 1, k: [["exile-capital", 1]], img: [] }, { i: "TBL-0502", n: "Post-office", p: "TBL-0244", f: "TBL-0244", q: 1, k: [["post-office", 1]], img: [] }, { i: "TBL-0503", n: "Alaric and Darrin's stairwell", p: "TBL-0244", f: "TBL-0244", q: 1, k: [["alaric and darrin's stairwell", 1]], img: [] }, { i: "TBL-0504", n: "Dragon-skull door", p: "TBL-0244", f: "TBL-0244", q: 1, k: [["dragon-skull door", 1]], img: [] }, { i: "TBL-0505", n: "After-era mountain-city / memorial", p: "TBL-0244", f: "TBL-0244", q: 1, k: [["after-era mountain-city", 1], ["memorial", 0]], img: [] }, { i: "TBL-0506", n: "Rune-net hub", p: "TBL-0244", f: "TBL-0244", q: 1, k: [["rune-net hub", 1]], img: [] }, { i: "TBL-0507", n: "Crystalline-curtain arena", p: "TBL-0244", f: "TBL-0244", q: 1, k: [["crystalline-curtain arena", 1]], img: [] }, { i: "TBL-0508", n: "Forged-medallion / census workshops", p: "TBL-0034", f: "TBL-0034", q: 1, k: [["forged-medallion", 1], ["census workshops", 1]], img: [] }, { i: "TBL-0509", n: "River routes and barge network", p: "TBL-0034", f: "TBL-0034", q: 1, k: [["river routes and barge network", 1]], img: [] }, { i: "TBL-0510", n: "Milview household grounds", p: "TBL-0265", f: "TBL-0184", q: 1, k: [["milview household grounds", 1]], img: [] }, { i: "TBL-0511", n: "Founding grounds", p: "TBL-0017", f: "TBL-0015", q: 1, k: [["founding grounds", 1]], img: [] }, { i: "TBL-0512", n: "Garden", p: "TBL-0017", f: "TBL-0015", q: 1, k: [["garden", 0]], img: [] }, { i: "TBL-0513", n: "Oak door with height marks", p: "TBL-0017", f: "TBL-0015", q: 1, k: [["oak door with height marks", 1]], img: [] }, { i: "TBL-0514", n: "Rim-forts", p: "TBL-0072", f: "TBL-0072", q: 1, k: [["rim-forts", 1]], img: [] }, { i: "TBL-0515", n: "Waystations", p: "TBL-0072", f: "TBL-0072", q: 1, k: [["waystations", 0]], img: [] }, { i: "TBL-0516", n: "Dragonspine outposts", p: "TBL-0072", f: "TBL-0072", q: 1, k: [["dragonspine outposts", 1]], img: [] }, { i: "TBL-0517", n: "S-class lairs", p: "TBL-0072", f: "TBL-0072", q: 1, k: [["s-class lairs", 1]], img: [] }, { i: "TBL-0518", n: "Elderwood country", p: "TBL-0072", f: "TBL-0072", q: 1, k: [["elderwood country", 1]], img: [] }, { i: "TBL-0519", n: "Titan country", p: "TBL-0072", f: "TBL-0072", q: 1, k: [["titan country", 1]], img: [] }, { i: "TBL-0520", n: "Rift rim", p: "TBL-0079", f: "TBL-0072", q: 1, k: [["rift rim", 1]], img: [] }, { i: "TBL-0521", n: "Shield-generator positions", p: "TBL-0072", f: "TBL-0072", q: 1, k: [["shield-generator positions", 1]], img: [] }, { i: "TBL-0522", n: "Instillers' base", p: "TBL-0072", f: "TBL-0072", q: 1, k: [["instillers' base", 1]], img: [] }, { i: "TBL-0523", n: "Terraces (Epheotus)", p: "TBL-0147", f: null, q: 1, k: [["terraces", 0]], img: [] }, { i: "TBL-0524", n: "Fountain-court", p: "TBL-0147", f: null, q: 1, k: [["fountain-court", 0]], img: [] }, { i: "TBL-0525", n: "Sky / herding areas", p: "TBL-0147", f: null, q: 1, k: [["sky", 0], ["herding areas", 1]], img: [] }, { i: "TBL-0526", n: "Student quarters", p: "TBL-0235", f: "TBL-0235", q: 1, k: [["student quarters", 1]], img: [] }, { i: "TBL-0527", n: "Betting houses", p: "TBL-0235", f: "TBL-0235", q: 1, k: [["betting houses", 1]], img: [] }, { i: "TBL-0528", n: "Regalia exhibits", p: "TBL-0235", f: "TBL-0235", q: 1, k: [["regalia exhibits", 1]], img: [] }, { i: "TBL-0529", n: "Library / warp area", p: "TBL-0235", f: "TBL-0235", q: 1, k: [["library", 0], ["warp area", 1]], img: [] }, { i: "TBL-0530", n: "Fire-mana domain", p: "TBL-0077", f: "TBL-0072", q: 1, k: [["fire-mana domain", 1]], img: [] }, { i: "TBL-0531", n: "Message-relay area", p: "TBL-0077", f: "TBL-0072", q: 1, k: [["message-relay area", 1]], img: [] }, { i: "TBL-0532", n: "Wren's stone-ship port", p: "TBL-0077", f: "TBL-0072", q: 1, k: [["wren's stone-ship port", 1]], img: [] }, { i: "TBL-0533", n: "Tree-castle", p: "TBL-0063", f: "TBL-0063", q: 1, k: [["tree-castle", 0]], img: [] }, { i: "TBL-0534", n: "Petrified white tree", p: "TBL-0063", f: "TBL-0063", q: 1, k: [["petrified white tree", 1]], img: [] }, { i: "TBL-0535", n: "Jade buildings", p: "TBL-0063", f: "TBL-0063", q: 1, k: [["jade buildings", 0]], img: [] }, { i: "TBL-0536", n: "Floating light-orbs", p: "TBL-0063", f: "TBL-0063", q: 1, k: [["floating light-orbs", 1]], img: [] }, { i: "TBL-0537", n: "Moss-ground court", p: "TBL-0063", f: "TBL-0063", q: 1, k: [["moss-ground court", 1]], img: [] }, { i: "TBL-0538", n: "Later replanted groves", p: "TBL-0063", f: "TBL-0063", q: 1, k: [["later replanted groves", 1]], img: [] }, { i: "TBL-0539", n: "Itri", p: "TBL-0185", f: null, q: 0, k: [["itri", 1]], img: [] }, { i: "TBL-0540", n: "Saluamatu", p: "TBL-0185", f: null, q: 0, k: [["saluamatu", 1]], img: [] }, { i: "TBL-0541", n: "Fiachra", p: "TBL-0186", f: null, q: 0, k: [["fiachra", 1]], img: [] }, { i: "TBL-0542", n: "Mount Nishan", p: "TBL-0233", f: null, q: 0, k: [["mount nishan", 1], ["nishan", 1]], img: [] }, { i: "TBL-0543", n: "Lake Boolan", p: "TBL-0228", f: null, q: 0, k: [["lake boolan", 1], ["boolan", 1]], img: [] }, { i: "TBL-0544", n: "Etril Plateau", p: "TBL-0187", f: null, q: 0, k: [["etril plateau", 1]], img: [] }, { i: "TBL-0545", n: "Heart's Blood River", p: "TBL-0187", f: null, q: 0, k: [["heart's blood river", 1], ["hearts blood river", 1]], img: [] }, { i: "TBL-0546", n: "Silverstream River", p: "TBL-0185", f: null, q: 0, k: [["silverstream river", 1], ["silverstream", 1]], img: [] }, { i: "TBL-0547", n: "The Rykstroom", p: "TBL-0185", f: null, q: 0, k: [["the rykstroom", 1], ["rykstroom", 1]], img: [] }, { i: "TBL-0548", n: "Helstea estate", p: "TBL-0003", f: null, q: 0, k: [["helstea estate", 1], ["helstea mansion", 1], ["helstea manor", 1], ["helstea residence", 1], ["helstea home", 1], ["helstea house", 1], ["helsteas", 0]], img: [{ id: "IMG-0901", u: "https://static.wikia.nocookie.net/thebate/images/2/22/Helstea-Mansion.jpg/revision/latest?cb=20200228170401", f: "HELSTEA_ESTATE_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Helstea-Mansion.jpg", a: "Official TBATE webcomic art", d: "The Helstea mansion: white facade with two round towers and blue roofs under a clear sky." }, { id: "IMG-0902", u: "https://static.wikia.nocookie.net/thebate/images/3/31/Helstea-Mansion-Front.jpg/revision/latest?cb=20200228171303", f: "HELSTEA_ESTATE_002.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Helstea-Mansion-Front.jpg", a: "Official TBATE webcomic art", d: "Arthur arriving with his luggage at the Helstea mansion's front steps at dusk." }, { id: "IMG-0903", u: "https://static.wikia.nocookie.net/thebate/images/3/37/Helstea-Mansion-Back.jpg/revision/latest?cb=20200228171310", f: "HELSTEA_ESTATE_003.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Helstea-Mansion-Back.jpg", a: "Official TBATE webcomic art", d: "The back of the Helstea mansion with its covered balcony and a small tower." }] }, { i: "TBL-0549", n: "Adventurers Guild (Xyrus branch)", p: "TBL-0003", f: null, q: 0, k: [["xyrus guild", 1], ["xyrus adventurers guild", 1], ["xyrus adventurers' guild", 1], ["adventurers guild", 0], ["adventurers' guild", 0], ["guild hall", 0]], img: [{ id: "IMG-0904", u: "https://static.wikia.nocookie.net/thebate/images/4/41/Xyrus-Guild.jpg/revision/latest?cb=20200228170215", f: "XYRUS_GUILD_001.webp", v: "C", r: "direct", s: "https://tbate.fandom.com/wiki/File:Xyrus-Guild.jpg", a: "Official TBATE webcomic art", d: "Arthur and Jasmine with their packs in front of the white Adventurers Guild building in Xyrus." }] }] }, TBATE_PORTRAITS = {
      v: 1,
      chars: [
        {
          i: "CHR-0001",
          n: "Aadaan",
          k: [
            [
              "Aadaan",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0002",
          n: "Abby Redcliff",
          k: [
            [
              "Abby Redcliff",
              1
            ],
            [
              "Abby",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0003",
          n: "Abrham Astor",
          k: [
            [
              "Abrham Astor",
              1
            ],
            [
              "Abrham",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0004",
          n: "Ada Granbehl",
          k: [
            [
              "Ada Granbehl",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0005",
          n: "Adaenn Umburter",
          k: [
            [
              "Adaenn Umburter",
              1
            ],
            [
              "Adaenn",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0006",
          n: "Adam Krensh",
          k: [
            [
              "Adam Krensh",
              1
            ],
            [
              "Adam",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/d/dd/AdamKrenshSeason1.jpeg/revision/latest/scale-to-width-down/240?cb=20250512183946",
              c: [
                0.35,
                0.24,
                0.45
              ],
              r: 2.23,
              l: "Twin Horns",
              a: 0,
              f: "CHR-0006_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/35/AdamKrenshSeason2.jpeg/revision/latest/scale-to-width-down/240?cb=20250512184816",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.363,
              l: "Season 2",
              a: 15,
              f: "CHR-0006_02.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/cd/AdamKrenshSeason5.jpeg/revision/latest/scale-to-width-down/240?cb=20250512185632",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.863,
              l: "Season 5",
              a: 79,
              f: "CHR-0006_03.webp"
            }
          ]
        },
        {
          i: "CHR-0007",
          n: "Adeline",
          k: [
            [
              "Adeline",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/bb/Adeline.jpeg/revision/latest/scale-to-width-down/240?cb=20250218022406",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 2.043,
              a: 0,
              f: "CHR-0007_01.webp"
            }
          ]
        },
        {
          i: "CHR-0008",
          n: "Adem",
          k: [
            [
              "Adem",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0009",
          n: "Ademir",
          k: [
            [
              "Ademir",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0010",
          n: "Adi",
          k: [
            [
              "Adi",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0011",
          n: "Aekrom",
          k: [
            [
              "Aekrom",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0012",
          n: "Agrona Vritra",
          k: [
            [
              "Agrona Vritra",
              1
            ],
            [
              "Agrona",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/fc/Agrona-official-art.png/revision/latest/scale-to-width-down/240?cb=20220718200625",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.703,
              a: 0,
              f: "CHR-0012_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/0/09/Possessed_Sylvie.jpg/revision/latest/scale-to-width-down/240?cb=20260312182408",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.657,
              l: "In Sylvie's body",
              t: [
                "possess"
              ],
              f: "CHR-0012_02.webp"
            }
          ]
        },
        {
          i: "CHR-0013",
          n: "Alanis Emeria",
          k: [
            [
              "Alanis Emeria",
              1
            ],
            [
              "Alanis",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/5/50/Alanis.jpg/revision/latest/scale-to-width-down/240?cb=20250306200609",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.46,
              a: 0,
              f: "CHR-0013_01.webp"
            }
          ]
        },
        {
          i: "CHR-0014",
          n: "Alaric",
          k: [
            [
              "Alaric",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0015",
          n: "Albanth Kelris",
          k: [
            [
              "Albanth Kelris",
              1
            ],
            [
              "Albanth",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/8/89/AlbanthKelris.png/revision/latest/scale-to-width-down/240?cb=20260402231311",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.673,
              a: 0,
              f: "CHR-0015_01.webp"
            }
          ]
        },
        {
          i: "CHR-0016",
          n: "Albold Chaffer",
          k: [
            [
              "Albold Chaffer",
              1
            ],
            [
              "Albold",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/8/88/Albold.jpg/revision/latest/scale-to-width-down/240?cb=20250529170207",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.907,
              a: 0,
              f: "CHR-0016_01.webp"
            }
          ]
        },
        {
          i: "CHR-0017",
          n: "Albreda",
          k: [
            [
              "Albreda",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/b8/Elder_Albreda.img_.jpg/revision/latest/scale-to-width-down/240?cb=20250115173053",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.353,
              a: 0,
              f: "CHR-0017_01.webp"
            }
          ]
        },
        {
          i: "CHR-0018",
          n: "Aldir",
          k: [
            [
              "Aldir",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/6b/AldirSeason6.jpeg/revision/latest/scale-to-width-down/240?cb=20260709191649",
              c: [
                0.65,
                0.1,
                0.4
              ],
              r: 1.857,
              a: 0,
              f: "CHR-0018_01.webp"
            }
          ]
        },
        {
          i: "CHR-0019",
          n: "Alduin Eralith",
          k: [
            [
              "Alduin Eralith",
              1
            ],
            [
              "Alduin",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/36/Alduin_Eralith.png/revision/latest/scale-to-width-down/240?cb=20200919102623",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.383,
              a: 0,
              f: "CHR-0019_01.webp"
            }
          ]
        },
        {
          i: "CHR-0020",
          n: "Alea Triscan",
          k: [
            [
              "Alea Triscan",
              1
            ],
            [
              "Alea",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/cf/Comic_Episode_132.png/revision/latest/scale-to-width-down/240?cb=20210604143841",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              a: 0,
              f: "CHR-0020_01.webp"
            }
          ]
        },
        {
          i: "CHR-0021",
          n: "Alice Leywin",
          k: [
            [
              "Alice Leywin",
              1
            ],
            [
              "Alice",
              1
            ],
            [
              "Mom",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/a/a9/Comic_Episode_3.png/revision/latest/scale-to-width-down/240?cb=20200130085835",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Young mother",
              a: 0,
              f: "CHR-0021_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/e/e7/Comic_Episode_43.png/revision/latest/scale-to-width-down/240?cb=20200131112535",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Season 2",
              a: 20,
              f: "CHR-0021_02.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/0/0b/Comic_Episode_91.png/revision/latest/scale-to-width-down/240?cb=20200925165955",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Season 3",
              a: 36,
              f: "CHR-0021_03.webp"
            }
          ]
        },
        {
          i: "CHR-0022",
          n: "Alkis",
          k: [
            [
              "Alkis",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0023",
          n: "Allium",
          k: [
            [
              "Allium",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0024",
          n: "Amand",
          k: [
            [
              "Amand",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0025",
          n: "Amber",
          k: [
            [
              "Amber",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0026",
          n: "Amelie Bellerose",
          k: [
            [
              "Amelie Bellerose",
              1
            ],
            [
              "Amelie",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0027",
          n: "Anakasha",
          k: [
            [
              "Anakasha",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0028",
          n: "Angela Rose",
          k: [
            [
              "Angela Rose",
              1
            ],
            [
              "Angela",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/4/4a/Comic_Episode_6.png/revision/latest/scale-to-width-down/240?cb=20200130085835",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Twin Horns",
              a: 0,
              f: "CHR-0028_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/60/Angela_rose.png/revision/latest/scale-to-width-down/240?cb=20200101151506",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.64,
              l: "Season 2",
              a: 15,
              f: "CHR-0028_02.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/9/99/AngelaRoseSeason5.jpeg/revision/latest/scale-to-width-down/240?cb=20250512192222",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.467,
              l: "Season 5",
              a: 79,
              f: "CHR-0028_03.webp"
            }
          ]
        },
        {
          i: "CHR-0029",
          n: "Ankor",
          k: [
            [
              "Ankor",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0030",
          n: "Anna",
          k: [
            [
              "Anna",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/8/88/Anna.jpeg/revision/latest/scale-to-width-down/240?cb=20230920200955",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.213,
              a: 0,
              f: "CHR-0030_01.webp"
            }
          ]
        },
        {
          i: "CHR-0031",
          n: "Antioch Eccleiah",
          k: [
            [
              "Antioch Eccleiah",
              1
            ],
            [
              "Antioch",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0032",
          n: "Anvald Torpor",
          k: [
            [
              "Anvald Torpor",
              1
            ],
            [
              "Anvald",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0033",
          n: "Aphene Mandrick",
          k: [
            [
              "Aphene Mandrick",
              1
            ],
            [
              "Aphene",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0034",
          n: "Aquinas",
          k: [
            [
              "Aquinas",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0035",
          n: "Arden Denoir",
          k: [
            [
              "Arden Denoir",
              1
            ],
            [
              "Arden",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0036",
          n: "Arian",
          k: [
            [
              "Arian",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0037",
          n: "Arkanus Indrath",
          k: [
            [
              "Arkanus Indrath",
              1
            ],
            [
              "Arkanus",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0038",
          n: "Arno Denoir",
          k: [
            [
              "Arno Denoir",
              1
            ],
            [
              "Arno",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0039",
          n: "Arthur Leywin",
          k: [
            [
              "Professor Grey",
              1
            ],
            [
              "Arthur Leywin",
              1
            ],
            [
              "Ascender Grey",
              1
            ],
            [
              "King Grey",
              1
            ],
            [
              "Godspell",
              1
            ],
            [
              "Arthur",
              1
            ],
            [
              "Note",
              1
            ],
            [
              "Grey",
              1
            ],
            [
              "Art",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/5/55/Comic_Episode_1.png/revision/latest/scale-to-width-down/240?cb=20200130085835",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Baby",
              a: 0,
              f: "CHR-0039_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/8/85/Arthur_happy.png/revision/latest/scale-to-width-down/240?cb=20200209061153",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Age 4",
              a: 4,
              f: "CHR-0039_02.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/2c/Arthur_current.png/revision/latest/scale-to-width-down/240?cb=20200208152816",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Age 7",
              a: 16,
              f: "CHR-0039_03.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/7/7d/Comic_Episode_44.png/revision/latest/scale-to-width-down/240?cb=20200131112535",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Age 8",
              a: 20,
              f: "CHR-0039_04.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/6f/Comic_Episode_67.png/revision/latest/scale-to-width-down/240?cb=20200314014234",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Age 10, adventurer",
              a: 28,
              f: "CHR-0039_05.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/18/Comic_Episode_105.png/revision/latest/scale-to-width-down/240?cb=20201127184010",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Age 12",
              a: 39,
              f: "CHR-0039_06.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/e/eb/Comic_Episode_108.png/revision/latest/scale-to-width-down/240?cb=20210101181029",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Xyrus Academy",
              a: 43,
              f: "CHR-0039_07.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/d/de/Comic_Episode_128.png/revision/latest/scale-to-width-down/240?cb=20210507182426",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Academy, second year",
              a: 58,
              f: "CHR-0039_08.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/34/Comic_Episode_151.jpg/revision/latest/scale-to-width-down/240?cb=20220121125859",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Age 14",
              a: 79,
              f: "CHR-0039_09.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/f8/Comic_Episode_173.jpg/revision/latest/scale-to-width-down/240?cb=20220711031613",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Epheotus training",
              a: 98,
              f: "CHR-0039_10.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/bb/Arthur_S6.png/revision/latest/scale-to-width-down/240?cb=20250318200241",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.63,
              l: "The war (Lance Godspell)",
              a: 139,
              f: "CHR-0039_11.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/35/Arthur_Vol_10.png/revision/latest/scale-to-width-down/240?cb=20250318204554",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.437,
              l: "Ascender Grey (asura-forged body)",
              a: 254,
              f: "CHR-0039_12.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/6a/Realmheart_Arthur.png/revision/latest/scale-to-width-down/240?cb=20250321194512",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.65,
              l: "Realmheart",
              t: [
                "realmheart"
              ],
              f: "CHR-0039_13.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/5/58/3arthur_leywin_asura.png/revision/latest/scale-to-width-down/240?cb=20220526230123",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.277,
              l: "Relic armor",
              t: [
                "relic armor",
                "armor relic"
              ],
              f: "CHR-0039_14.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/b9/Teenage_Grey.png/revision/latest/scale-to-width-down/240?cb=20250318200301",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.357,
              l: "King Grey (past life)",
              t: [
                "king grey",
                "his-00"
              ],
              f: "CHR-0039_15.webp"
            }
          ]
        },
        {
          i: "CHR-0040",
          n: "Ashton",
          k: [
            [
              "Ashton",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/17/Ashton.jpg/revision/latest/scale-to-width-down/240?cb=20260319183839",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.2,
              a: 0,
              f: "CHR-0040_01.webp"
            }
          ]
        },
        {
          i: "CHR-0041",
          n: "Augustine Ramseyer",
          k: [
            [
              "Augustine Ramseyer",
              1
            ],
            [
              "Augustine",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0042",
          n: "Aurora",
          k: [
            [
              "Aurora",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0043",
          n: "Avhilasha",
          k: [
            [
              "Avhilasha",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0044",
          n: "Avier",
          k: [
            [
              "Avier",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/26/Avier.jpg/revision/latest/scale-to-width-down/240?cb=20220611150941",
              c: [
                0.5,
                0.5,
                0.983
              ],
              r: 0.983,
              a: 0,
              f: "CHR-0044_01.webp"
            }
          ]
        },
        {
          i: "CHR-0045",
          n: "Aya Grephin",
          k: [
            [
              "Aya Grephin",
              1
            ],
            [
              "Aya",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/4/45/Aya.png/revision/latest/scale-to-width-down/240?cb=20201108134506",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.75,
              a: 0,
              f: "CHR-0045_01.webp"
            }
          ]
        },
        {
          i: "CHR-0046",
          n: "Azulia Flamesworth",
          k: [
            [
              "Azulia Flamesworth",
              1
            ],
            [
              "Azulia",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/5/5b/AzuliaFlamesworth%28Wind-Borne%29.jpeg/revision/latest/scale-to-width-down/240?cb=20250910145513",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.68,
              a: 0,
              f: "CHR-0046_01.webp"
            }
          ]
        },
        {
          i: "CHR-0047",
          n: "Bairon Wykes",
          k: [
            [
              "Bairon Wykes",
              1
            ],
            [
              "Bairon",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/a/a1/Bairon_Wykes.png/revision/latest/scale-to-width-down/240?cb=20201108134308",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.343,
              a: 0,
              f: "CHR-0047_01.webp"
            }
          ]
        },
        {
          i: "CHR-0048",
          n: "Balder Vassare",
          k: [
            [
              "Balder Vassare",
              1
            ],
            [
              "Balder",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0049",
          n: "Belmun",
          k: [
            [
              "Belmun",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0050",
          n: "Bilal",
          k: [
            [
              "Bilal",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0051",
          n: "Bivrae",
          k: [
            [
              "Bivrae",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0052",
          n: "Bivran",
          k: [
            [
              "Bivran",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0053",
          n: "Blaine Glayder",
          k: [
            [
              "Blaine Glayder",
              1
            ],
            [
              "Blaine",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/7/72/Blaine.png/revision/latest/scale-to-width-down/240?cb=20200209084642",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.21,
              a: 0,
              f: "CHR-0053_01.webp"
            }
          ]
        },
        {
          i: "CHR-0054",
          n: "Blaise",
          k: [
            [
              "Blaise",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/8/82/Wraith_Blaise.png/revision/latest/scale-to-width-down/240?cb=20230628022607",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.133,
              a: 0,
              f: "CHR-0054_01.webp"
            }
          ]
        },
        {
          i: "CHR-0055",
          n: "Boo",
          k: [
            [
              "Boo",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/9/93/Boo_2.jpeg/revision/latest/scale-to-width-down/240?cb=20231004121440",
              c: [
                0.72,
                0.22,
                0.35
              ],
              r: 1.013,
              a: 0,
              f: "CHR-0055_01.webp"
            }
          ]
        },
        {
          i: "CHR-0056",
          n: "Boreas Aerind",
          k: [
            [
              "Boreas Aerind",
              1
            ],
            [
              "Boreas",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0057",
          n: "Brald Landon",
          k: [
            [
              "Brald Landon",
              1
            ],
            [
              "Brald",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/2e/Comic_Episode_71.png/revision/latest/scale-to-width-down/240?cb=20200603051114",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              a: 0,
              f: "CHR-0057_01.webp"
            }
          ]
        },
        {
          i: "CHR-0058",
          n: "Braxton",
          k: [
            [
              "Braxton",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0059",
          n: "Briar Nadir",
          k: [
            [
              "Briar Nadir",
              1
            ],
            [
              "Briar",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0060",
          n: "Brier",
          k: [
            [
              "Brier",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0061",
          n: "Brion Bloodworth",
          k: [
            [
              "Brion Bloodworth",
              1
            ],
            [
              "Brion",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0062",
          n: "Broznean Boor",
          k: [
            [
              "Broznean Boor",
              1
            ],
            [
              "Broznean",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/34/Broznean_Boor.png/revision/latest/scale-to-width-down/240?cb=20210307064708",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.327,
              a: 0,
              f: "CHR-0062_01.webp"
            }
          ]
        },
        {
          i: "CHR-0063",
          n: "Buhndemog Lonuid",
          k: [
            [
              "Buhndemog Lonuid",
              1
            ],
            [
              "Buhndemog",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/1f/Screenshot_2025-03-06_133415.png/revision/latest/scale-to-width-down/240?cb=20250306194359",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.45,
              a: 0,
              f: "CHR-0063_01.webp"
            }
          ]
        },
        {
          i: "CHR-0064",
          n: "Cadell",
          k: [
            [
              "Cadell",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/a/ae/CadellNovel.png/revision/latest/scale-to-width-down/240?cb=20260426124935",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.753,
              a: 0,
              f: "CHR-0064_01.webp"
            }
          ]
        },
        {
          i: "CHR-0065",
          n: "Caera",
          k: [
            [
              "Caera Denoir",
              1
            ],
            [
              "Lady Caera",
              1
            ],
            [
              "Caera",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/4/49/IMG_20241214_202802.png/revision/latest/scale-to-width-down/240?cb=20241214145920",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 2.237,
              a: 0,
              f: "CHR-0065_01.webp"
            }
          ]
        },
        {
          i: "CHR-0066",
          n: "Callum Hembril",
          k: [
            [
              "Callum Hembril",
              1
            ],
            [
              "Callum",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/c9/CallumHembril2.png/revision/latest/scale-to-width-down/240?cb=20260611224707",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.832,
              a: 0,
              f: "CHR-0066_01.webp"
            }
          ]
        },
        {
          i: "CHR-0067",
          n: "Camellia Lehtinen",
          k: [
            [
              "Camellia Lehtinen",
              1
            ],
            [
              "Camellia",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0068",
          n: "Camus Selaridon",
          k: [
            [
              "Camus Selaridon",
              1
            ],
            [
              "Camus",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/d/d0/Screenshot_2025-03-06_133443.png/revision/latest/scale-to-width-down/240?cb=20250306194527",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.757,
              a: 0,
              f: "CHR-0068_01.webp"
            }
          ]
        },
        {
          i: "CHR-0069",
          n: "Caria Rede",
          k: [
            [
              "Caria Rede",
              1
            ],
            [
              "Caria",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/cc/CariaRede.jpeg/revision/latest/scale-to-width-down/240?cb=20250220233233",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.99,
              a: 0,
              f: "CHR-0069_01.webp"
            }
          ]
        },
        {
          i: "CHR-0070",
          n: "Carnelian Earthborn",
          k: [
            [
              "Carnelian Earthborn",
              1
            ],
            [
              "Carnelian",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0071",
          n: "Cassian Flamesworth",
          k: [
            [
              "Cassian Flamesworth",
              1
            ],
            [
              "Cassian",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/5/5a/Cassian_flamesworth.jpg/revision/latest/scale-to-width-down/240?cb=20250106210406",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.48,
              a: 0,
              f: "CHR-0071_01.webp"
            }
          ]
        },
        {
          i: "CHR-0072",
          n: "Cecilia",
          k: [
            [
              "the Legacy",
              1
            ],
            [
              "Cecilia",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/e/e7/Screenshot_2024-05-16_203823.png/revision/latest/scale-to-width-down/240?cb=20240516144259",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.273,
              a: 0,
              f: "CHR-0072_01.webp"
            }
          ]
        },
        {
          i: "CHR-0073",
          n: "Cedry",
          k: [
            [
              "Cedry",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/e/ed/Cedry.jpg/revision/latest/scale-to-width-down/240?cb=20250111070307",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.373,
              a: 0,
              f: "CHR-0073_01.webp"
            }
          ]
        },
        {
          i: "CHR-0074",
          n: "Cerise Milview",
          k: [
            [
              "Cerise Milview",
              1
            ],
            [
              "Cerise",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0075",
          n: "Cethin",
          k: [
            [
              "Cethin",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0076",
          n: "Charles Ravenpor II",
          k: [
            [
              "Charles Ravenpor II",
              1
            ],
            [
              "Charles",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/31/Ravenpor.jpeg/revision/latest/scale-to-width-down/240?cb=20240211102412",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 3.463,
              a: 0,
              f: "CHR-0076_01.webp"
            }
          ]
        },
        {
          i: "CHR-0077",
          n: "Charlotte",
          k: [
            [
              "Charlotte",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/11/Charlotte%28XyrusAcademy%29.jpeg/revision/latest/scale-to-width-down/240?cb=20240214123057",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.433,
              a: 0,
              f: "CHR-0077_01.webp"
            }
          ]
        },
        {
          i: "CHR-0078",
          n: "Charon",
          k: [
            [
              "Charon",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0079",
          n: "Chief Mason",
          k: [
            [
              "Chief Mason",
              1
            ],
            [
              "Chief",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0080",
          n: "Chloe",
          k: [
            [
              "Chloe",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/c0/Chloe.jpeg/revision/latest/scale-to-width-down/240?cb=20230921000825",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.073,
              a: 0,
              f: "CHR-0080_01.webp"
            }
          ]
        },
        {
          i: "CHR-0081",
          n: "Chul",
          k: [
            [
              "Chul",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0082",
          n: "Chumorith",
          k: [
            [
              "Chumorith",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0083",
          n: "Circe Milview",
          k: [
            [
              "Circe Milview",
              1
            ],
            [
              "Circe",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/7/74/CircaMilview2.png/revision/latest/scale-to-width-down/240?cb=20260430163045",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.593,
              a: 0,
              f: "CHR-0083_01.webp"
            }
          ]
        },
        {
          i: "CHR-0084",
          n: "Claire Bladeheart",
          k: [
            [
              "Claire Bladeheart",
              1
            ],
            [
              "Claire",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/0/07/Claire_Bladeheart_S5.png/revision/latest/scale-to-width-down/240?cb=20241212215001",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 2.233,
              a: 0,
              f: "CHR-0084_01.webp"
            }
          ]
        },
        {
          i: "CHR-0085",
          n: "Clara Ravenpor",
          k: [
            [
              "Clara Ravenpor",
              1
            ],
            [
              "Clara",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0086",
          n: "Clawed",
          k: [
            [
              "Clawed",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0087",
          n: "Cleo Ravenpor",
          k: [
            [
              "Cleo Ravenpor",
              1
            ],
            [
              "Cleo",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0088",
          n: "Clive Graves",
          k: [
            [
              "Clive Graves",
              1
            ],
            [
              "Clive",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/e/e6/Clive_Graves.png/revision/latest/scale-to-width-down/240?cb=20210103054139",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.423,
              a: 0,
              f: "CHR-0088_01.webp"
            }
          ]
        },
        {
          i: "CHR-0089",
          n: "Cole",
          k: [
            [
              "Cole",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/25/Cole2.png/revision/latest/scale-to-width-down/240?cb=20260430162221",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.227,
              a: 0,
              f: "CHR-0089_01.webp"
            }
          ]
        },
        {
          i: "CHR-0090",
          n: "Colm Denoir",
          k: [
            [
              "Colm Denoir",
              1
            ],
            [
              "Colm",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0091",
          n: "Cora",
          k: [
            [
              "Cora",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0092",
          n: "Corbett Denoir",
          k: [
            [
              "Corbett Denoir",
              1
            ],
            [
              "Corbett",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0093",
          n: "Cromely Mandrick",
          k: [
            [
              "Cromely Mandrick",
              1
            ],
            [
              "Cromely",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0094",
          n: "Curtis Glayder",
          k: [
            [
              "Curtis Glayder",
              1
            ],
            [
              "Prince Curtis",
              1
            ],
            [
              "Curtis",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/8/88/CurtisSeason2.png/revision/latest/scale-to-width-down/240?cb=20240118105011",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.4,
              l: "Prince, age 12",
              a: 0,
              f: "CHR-0094_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/c5/Curtis_Glayder_%E2%80%93_16_years_old.png/revision/latest/scale-to-width-down/240?cb=20201031133126",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.167,
              l: "Season 3",
              a: 30,
              f: "CHR-0094_02.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/a/a1/Curtis_DC.png/revision/latest/scale-to-width-down/240?cb=20210503164113",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.91,
              l: "Xyrus Academy",
              a: 43,
              f: "CHR-0094_03.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/13/Season_7_Curtis.jpeg/revision/latest/scale-to-width-down/240?cb=20260903193650",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.487,
              l: "The war",
              a: 139,
              f: "CHR-0094_04.webp"
            }
          ]
        },
        {
          i: "CHR-0095",
          n: "Cylrit",
          k: [
            [
              "Cylrit",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/d/d1/Cylrit_s.6.jpg/revision/latest/scale-to-width-down/240?cb=20250318142424",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.3,
              a: 0,
              f: "CHR-0095_01.webp"
            }
          ]
        },
        {
          i: "CHR-0096",
          n: "Cynthia Goodsky",
          k: [
            [
              "Cynthia Goodsky",
              1
            ],
            [
              "Cynthia",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/0/0b/Comic_Episode_41.png/revision/latest/scale-to-width-down/240?cb=20200131112535",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              a: 0,
              f: "CHR-0096_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/16/Panel_Chapter_108.png/revision/latest/scale-to-width-down/240?cb=20210604182845",
              c: [
                0.5,
                0.4,
                0.8
              ],
              r: 1.917,
              l: "Director",
              a: 55,
              f: "CHR-0096_02.webp"
            }
          ]
        },
        {
          i: "CHR-0097",
          n: "Daglun Silvershale",
          k: [
            [
              "Daglun Silvershale",
              1
            ],
            [
              "Daglun",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0098",
          n: "Dalmore",
          k: [
            [
              "Dalmore",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0099",
          n: "Damien",
          k: [
            [
              "Damien",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/7/7e/Damien.jpeg/revision/latest/scale-to-width-down/240?cb=20231017023339",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 3.025,
              a: 0,
              f: "CHR-0099_01.webp"
            }
          ]
        },
        {
          i: "CHR-0100",
          n: "Danton",
          k: [
            [
              "Danton",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/e/eb/Danton_%28full_image%29.jpeg/revision/latest/scale-to-width-down/240?cb=20231018224243",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.957,
              a: 0,
              f: "CHR-0100_01.webp"
            }
          ]
        },
        {
          i: "CHR-0101",
          n: "Daria Lendhert",
          k: [
            [
              "Daria Lendhert",
              1
            ],
            [
              "Daria",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0102",
          n: "Darrin Ordin",
          k: [
            [
              "Darrin Ordin",
              1
            ],
            [
              "Darrin",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0103",
          n: "Darvus Clarell",
          k: [
            [
              "Darvus Clarell",
              1
            ],
            [
              "Darvus",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/a/ae/DarvusClarell.jpeg/revision/latest/scale-to-width-down/240?cb=20250220045417",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.31,
              a: 0,
              f: "CHR-0103_01.webp"
            }
          ]
        },
        {
          i: "CHR-0104",
          n: "Dawn",
          k: [
            [
              "Dawn",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0105",
          n: "Dawsid Greysunders",
          k: [
            [
              "Dawsid Greysunders",
              1
            ],
            [
              "Dawsid",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/60/Dawsid.png/revision/latest/scale-to-width-down/240?cb=20201111012332",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.067,
              a: 0,
              f: "CHR-0105_01.webp"
            }
          ]
        },
        {
          i: "CHR-0106",
          n: "Daymor Silvershale",
          k: [
            [
              "Daymor Silvershale",
              1
            ],
            [
              "Daymor",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0107",
          n: "Deacon Favager",
          k: [
            [
              "Deacon Favager",
              1
            ],
            [
              "Deacon",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0108",
          n: "Dee Mountbatten",
          k: [
            [
              "Dee Mountbatten",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0109",
          n: "Delphine",
          k: [
            [
              "Delphine",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/4/4f/DelphineXyrusAcademy.jpeg/revision/latest/scale-to-width-down/240?cb=20240217013851",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.92,
              a: 0,
              f: "CHR-0109_01.webp"
            }
          ]
        },
        {
          i: "CHR-0110",
          n: "Desmond Wynn",
          k: [
            [
              "Desmond Wynn",
              1
            ],
            [
              "Desmond",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0111",
          n: "Deuce",
          k: [
            [
              "Deuce",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/cf/Deuce_%28full_image%29.jpeg/revision/latest/scale-to-width-down/240?cb=20231019170544",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.123,
              a: 0,
              f: "CHR-0111_01.webp"
            }
          ]
        },
        {
          i: "CHR-0112",
          n: "Dhelia",
          k: [
            [
              "Dhelia",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0113",
          n: "Diane Whitehall",
          k: [
            [
              "Diane Whitehall",
              1
            ],
            [
              "Diane",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/a/a6/Comic_Episode_58.png/revision/latest/scale-to-width-down/240?cb=20200131112535",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              a: 0,
              f: "CHR-0113_01.webp"
            }
          ]
        },
        {
          i: "CHR-0114",
          n: "Director Ramseyer",
          k: [
            [
              "Director Ramseyer",
              1
            ],
            [
              "Director",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0115",
          n: "Djimon Gwede",
          k: [
            [
              "Djimon Gwede",
              1
            ],
            [
              "Djimon",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0116",
          n: "Doradrea Oreguard",
          k: [
            [
              "Doradrea Oreguard",
              1
            ],
            [
              "Doradrea",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/8/8c/Doradrea_Oreguard.PNG/revision/latest/scale-to-width-down/240?cb=20210213101531",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 2.783,
              a: 0,
              f: "CHR-0116_01.webp"
            }
          ]
        },
        {
          i: "CHR-0117",
          n: "Dragoth",
          k: [
            [
              "Dragoth",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/8/82/Dragoth.webp/revision/latest/scale-to-width-down/240?cb=20230721061824",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.78,
              a: 0,
              f: "CHR-0117_01.webp"
            }
          ]
        },
        {
          i: "CHR-0118",
          n: "Draneeve",
          k: [
            [
              "Draneeve",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/34/DraneeveWithoutMask.jpeg/revision/latest/scale-to-width-down/240?cb=20250210003752",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.433,
              a: 0,
              f: "CHR-0118_01.webp"
            }
          ]
        },
        {
          i: "CHR-0119",
          n: "Drekker Vassare",
          k: [
            [
              "Drekker Vassare",
              1
            ],
            [
              "Drekker",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0120",
          n: "Drem",
          k: [
            [
              "Drem",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/8/82/Judge_Drem.jpg/revision/latest/scale-to-width-down/240?cb=20250614121324",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.047,
              a: 0,
              f: "CHR-0120_01.webp"
            }
          ]
        },
        {
          i: "CHR-0121",
          n: "Dresh",
          k: [
            [
              "Dresh",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0122",
          n: "Drogo Lambert",
          k: [
            [
              "Drogo Lambert",
              1
            ],
            [
              "Drogo",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/fb/Drogo_Lambert2.img_.jpg/revision/latest/scale-to-width-down/240?cb=20250119221657",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.503,
              a: 0,
              f: "CHR-0122_01.webp"
            }
          ]
        },
        {
          i: "CHR-0123",
          n: "Durden Walker",
          k: [
            [
              "Durden Walker",
              1
            ],
            [
              "Durden",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/63/Durden_walker.png/revision/latest/scale-to-width-down/240?cb=20200101144922",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.533,
              l: "Twin Horns",
              a: 0,
              f: "CHR-0123_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/bb/DurdenWalkerSeason5.jpeg/revision/latest/scale-to-width-down/240?cb=20250513190032",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.8,
              l: "Season 5",
              a: 79,
              f: "CHR-0123_02.webp"
            }
          ]
        },
        {
          i: "CHR-0124",
          n: "Durgar Silvershale",
          k: [
            [
              "Durgar Silvershale",
              1
            ],
            [
              "Durgar",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0125",
          n: "Echeron",
          k: [
            [
              "Echeron",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/61/Echeron.webp/revision/latest/scale-to-width-down/240?cb=20241224191359",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.777,
              a: 0,
              f: "CHR-0125_01.webp"
            }
          ]
        },
        {
          i: "CHR-0126",
          n: "Ector Ainsworth",
          k: [
            [
              "Ector Ainsworth",
              1
            ],
            [
              "Ector",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0127",
          n: "Edirith",
          k: [
            [
              "Edirith",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0128",
          n: "Edmon Scriven",
          k: [
            [
              "Edmon Scriven",
              1
            ],
            [
              "Edmon",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0129",
          n: "Eithne Grenriver",
          k: [
            [
              "Eithne Grenriver",
              1
            ],
            [
              "Eithne",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0130",
          n: "Elderwood Guardian",
          k: [
            [
              "Elderwood Guardian",
              1
            ],
            [
              "Elderwood",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/c0/Panel_Chapter_77.png/revision/latest/scale-to-width-down/240?cb=20201003034558",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.913,
              a: 0,
              f: "CHR-0130_01.webp"
            }
          ]
        },
        {
          i: "CHR-0131",
          n: "Eleanor Leywin",
          k: [
            [
              "Eleanor Leywin",
              1
            ],
            [
              "Eleanor",
              1
            ],
            [
              "Ellie",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/d/d7/Comic_Episode_36.png/revision/latest/scale-to-width-down/240?cb=20200131112535",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Toddler",
              a: 4,
              f: "CHR-0131_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/9/9f/Eleanor.png/revision/latest/scale-to-width-down/240?cb=20200208164349",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.267,
              l: "Age 5",
              a: 22,
              f: "CHR-0131_02.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/0/08/Comic_Episode_102.png/revision/latest/scale-to-width-down/240?cb=20201113184313",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Age 8",
              a: 30,
              f: "CHR-0131_03.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/ff/Teenage_Ellie_2.jpeg/revision/latest/scale-to-width-down/240?cb=20231004123902",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.496,
              l: "Teen",
              a: 79,
              f: "CHR-0131_04.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/4/47/Ellie_S6.png/revision/latest/scale-to-width-down/240?cb=20250318203923",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.47,
              l: "The war",
              a: 139,
              f: "CHR-0131_05.webp"
            }
          ]
        },
        {
          i: "CHR-0132",
          n: "Elijah Knight",
          k: [
            [
              "Elijah Knight",
              1
            ],
            [
              "Elijah",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/62/Elijah_%28Current%29.png/revision/latest/scale-to-width-down/240?cb=20200604101755",
              c: [
                0.5,
                0.5,
                0.917
              ],
              r: 0.917,
              l: "Young",
              a: 0,
              f: "CHR-0132_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/a/a5/Comic_Episode_84.png/revision/latest/scale-to-width-down/240?cb=20200821155558",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Dire Tombs",
              a: 33,
              f: "CHR-0132_02.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/32/Comic_Episode_137.png/revision/latest/scale-to-width-down/240?cb=20210814150024",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Xyrus Academy",
              a: 55,
              f: "CHR-0132_03.webp"
            }
          ]
        },
        {
          i: "CHR-0133",
          n: "Elizabeth Evans",
          k: [
            [
              "Elizabeth Evans",
              1
            ],
            [
              "Elizabeth",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0134",
          n: "Emily",
          k: [
            [
              "Emily",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/68/Emily.jpeg/revision/latest/scale-to-width-down/240?cb=20230924222647",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.713,
              a: 0,
              f: "CHR-0134_01.webp"
            }
          ]
        },
        {
          i: "CHR-0135",
          n: "Emily Watsken",
          k: [
            [
              "Emily Watsken",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/a/a4/Comic_Episode_117.png/revision/latest/scale-to-width-down/240?cb=20210305185059",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              a: 0,
              f: "CHR-0135_01.webp"
            }
          ]
        },
        {
          i: "CHR-0136",
          n: "Enola Frost",
          k: [
            [
              "Enola Frost",
              1
            ],
            [
              "Enola",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0137",
          n: "Ensel Speight",
          k: [
            [
              "Ensel Speight",
              1
            ],
            [
              "Ensel",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0138",
          n: "Eolia Aerind",
          k: [
            [
              "Eolia Aerind",
              1
            ],
            [
              "Eolia",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0139",
          n: "Evascir",
          k: [
            [
              "Evascir",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0140",
          n: "Exeges",
          k: [
            [
              "Exeges",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0141",
          n: "Ezra Granbehl",
          k: [
            [
              "Ezra Granbehl",
              1
            ],
            [
              "Ezra",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0142",
          n: "Fable Kristwood",
          k: [
            [
              "Fable Kristwood",
              1
            ],
            [
              "Fable",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/2b/Fable_Kristwood.png/revision/latest/scale-to-width-down/240?cb=20210704021758",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.243,
              a: 0,
              f: "CHR-0142_01.webp"
            }
          ]
        },
        {
          i: "CHR-0143",
          n: "Fane",
          k: [
            [
              "Fane",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/f5/Fane.png/revision/latest/scale-to-width-down/240?cb=20260430161644",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 2.053,
              a: 0,
              f: "CHR-0143_01.webp"
            }
          ]
        },
        {
          i: "CHR-0144",
          n: "Fate",
          k: [
            [
              "Fate",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0145",
          n: "Feyrith Ivsaar III",
          k: [
            [
              "Feyrith Ivsaar III",
              1
            ],
            [
              "Feyrith",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/a/a4/Feyfey%27s_embarassed.png/revision/latest/scale-to-width-down/240?cb=20210103062803",
              c: [
                0.5,
                0.5,
                0.92
              ],
              r: 0.92,
              l: "Child",
              a: 15,
              f: "CHR-0145_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/3c/Disciplinary_Committee_Feyfey.png/revision/latest/scale-to-width-down/240?cb=20210213101756",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 2.343,
              l: "Xyrus Academy",
              a: 43,
              f: "CHR-0145_02.webp"
            }
          ]
        },
        {
          i: "CHR-0146",
          n: "Fiorin",
          k: [
            [
              "Fiorin",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0147",
          n: "Florian Glayder",
          k: [
            [
              "Florian Glayder",
              1
            ],
            [
              "Florian",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0148",
          n: "Fulk",
          k: [
            [
              "Fulk",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0149",
          n: "Gard",
          k: [
            [
              "Gard",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0150",
          n: "Gavik Lund",
          k: [
            [
              "Gavik Lund",
              1
            ],
            [
              "Gavik",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/2e/GavikLund.png/revision/latest/scale-to-width-down/240?cb=20260611224148",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.58,
              a: 0,
              f: "CHR-0150_01.webp"
            }
          ]
        },
        {
          i: "CHR-0151",
          n: "Gemma Denoir",
          k: [
            [
              "Gemma Denoir",
              1
            ],
            [
              "Gemma",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0152",
          n: "Gentry",
          k: [
            [
              "Gentry",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/0/02/Gentry.jpg/revision/latest/scale-to-width-down/240?cb=20250529170652",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 2.07,
              a: 0,
              f: "CHR-0152_01.webp"
            }
          ]
        },
        {
          i: "CHR-0153",
          n: "Geolus",
          k: [
            [
              "Geolus",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0154",
          n: "George",
          k: [
            [
              "George",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/4/43/ExaminerGeorge.jpeg/revision/latest/scale-to-width-down/240?cb=20231206162524",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.31,
              a: 0,
              f: "CHR-0154_01.webp"
            }
          ]
        },
        {
          i: "CHR-0155",
          n: "George",
          k: [
            [
              "George",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/cc/Slave_Trader_George.jpeg/revision/latest/scale-to-width-down/240?cb=20231018041017",
              c: [
                0.5,
                0.5,
                0.647
              ],
              r: 0.647,
              a: 0,
              f: "CHR-0155_01.webp"
            }
          ]
        },
        {
          i: "CHR-0156",
          n: "Gideon",
          k: [
            [
              "Gideon",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/9/94/Gideon_%E2%80%93_Suit_%28v2%29.png/revision/latest/scale-to-width-down/240?cb=20201114124459",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.14,
              a: 0,
              f: "CHR-0156_01.webp"
            }
          ]
        },
        {
          i: "CHR-0157",
          n: "Glaudera Greysunders",
          k: [
            [
              "Glaudera Greysunders",
              1
            ],
            [
              "Glaudera",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/7/79/Queen_greysunder.png/revision/latest/scale-to-width-down/240?cb=20220501221725",
              c: [
                0.5,
                0.5,
                0.96
              ],
              r: 0.96,
              a: 0,
              f: "CHR-0157_01.webp"
            }
          ]
        },
        {
          i: "CHR-0158",
          n: "Grand Mountains Bandit Leader",
          k: [
            [
              "Grand Mountains Bandit Leader",
              1
            ],
            [
              "Grand",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/39/GrandMountainsBandit.jpeg/revision/latest/scale-to-width-down/240?cb=20230106050151",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.98,
              a: 0,
              f: "CHR-0158_01.webp"
            }
          ]
        },
        {
          i: "CHR-0159",
          n: "Grawder",
          k: [
            [
              "Grawder",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/17/Cub_Grawder.png/revision/latest/scale-to-width-down/240?cb=20210213101227",
              c: [
                0.5,
                0.5,
                0.963
              ],
              r: 0.963,
              a: 0,
              f: "CHR-0159_01.webp"
            }
          ]
        },
        {
          i: "CHR-0160",
          n: "Gregor Volkunruh",
          k: [
            [
              "Gregor Volkunruh",
              1
            ],
            [
              "Gregor",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0161",
          n: "Grenir",
          k: [
            [
              "Grenir",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/c8/ProfessorGrenir.jpeg/revision/latest/scale-to-width-down/240?cb=20250210011535",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.633,
              a: 0,
              f: "CHR-0161_01.webp"
            }
          ]
        },
        {
          i: "CHR-0162",
          n: "Hachi",
          k: [
            [
              "Hachi",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/be/Hachi.jpeg/revision/latest/scale-to-width-down/240?cb=20260813213008",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.15,
              a: 0,
              f: "CHR-0162_01.webp"
            }
          ]
        },
        {
          i: "CHR-0163",
          n: "Haedrig",
          k: [
            [
              "Haedrig",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0164",
          n: "Haleigh Leech",
          k: [
            [
              "Haleigh Leech",
              1
            ],
            [
              "Haleigh",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0165",
          n: "Halim Topurn",
          k: [
            [
              "Halim Topurn",
              1
            ],
            [
              "Halim",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0166",
          n: "Haneul",
          k: [
            [
              "Haneul",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0167",
          n: "Harlow Edevane",
          k: [
            [
              "Harlow Edevane",
              1
            ],
            [
              "Harlow",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0168",
          n: "Headmaster Landon",
          k: [
            [
              "Headmaster Landon",
              1
            ],
            [
              "Headmaster",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/7/72/Headmaster_Landon.jpeg/revision/latest/scale-to-width-down/240?cb=20260903193431",
              c: [
                0.5,
                0.35,
                0.8
              ],
              r: 1.937,
              a: 0,
              f: "CHR-0168_01.webp"
            }
          ]
        },
        {
          i: "CHR-0169",
          n: "Hector",
          k: [
            [
              "Hector",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/31/Hector.png/revision/latest/scale-to-width-down/240?cb=20260730231817",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.093,
              a: 0,
              f: "CHR-0169_01.webp"
            }
          ]
        },
        {
          i: "CHR-0170",
          n: "Hela",
          k: [
            [
              "Hela",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0171",
          n: "Helen Shard",
          k: [
            [
              "Helen Shard",
              1
            ],
            [
              "Helen",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/fc/Comic_Episode_8.png/revision/latest/scale-to-width-down/240?cb=20200130085835",
              c: [
                0.2,
                0.42,
                0.4
              ],
              r: 1,
              l: "Twin Horns",
              a: 0,
              f: "CHR-0171_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/2c/HelenShardSeason5.jpeg/revision/latest/scale-to-width-down/240?cb=20250513194337",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.683,
              l: "Season 5",
              a: 79,
              f: "CHR-0171_02.webp"
            }
          ]
        },
        {
          i: "CHR-0172",
          n: "Henrik",
          k: [
            [
              "Henrik",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0173",
          n: "Herrick",
          k: [
            [
              "Herrick",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/bc/Herrick.jpg/revision/latest/scale-to-width-down/240?cb=20250111070207",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.38,
              a: 0,
              f: "CHR-0173_01.webp"
            }
          ]
        },
        {
          i: "CHR-0174",
          n: "Hester Flamesworth",
          k: [
            [
              "Hester Flamesworth",
              1
            ],
            [
              "Hester",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/d/d2/Hester_Flamesworth.png/revision/latest/scale-to-width-down/240?cb=20240321164740",
              c: [
                0.5,
                0.5,
                0.837
              ],
              r: 0.837,
              a: 0,
              f: "CHR-0174_01.webp"
            }
          ]
        },
        {
          i: "CHR-0175",
          n: "High Judge Blackshorn",
          k: [
            [
              "High Judge Blackshorn",
              1
            ],
            [
              "High",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0176",
          n: "Himes",
          k: [
            [
              "Himes",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/a/ab/Himes.png/revision/latest/scale-to-width-down/240?cb=20201027235111",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              a: 0,
              f: "CHR-0176_01.webp"
            }
          ]
        },
        {
          i: "CHR-0177",
          n: "Holden Havenhurst",
          k: [
            [
              "Holden Havenhurst",
              1
            ],
            [
              "Holden",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0178",
          n: "Hornfels Earthborn",
          k: [
            [
              "Hornfels Earthborn",
              1
            ],
            [
              "Hornfels",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0179",
          n: "Idir Plainsrunner",
          k: [
            [
              "Idir Plainsrunner",
              1
            ],
            [
              "Idir",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0180",
          n: "Ifiok",
          k: [
            [
              "Ifiok",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/7/72/Ifiok.png/revision/latest/scale-to-width-down/240?cb=20230628022142",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.28,
              a: 0,
              f: "CHR-0180_01.webp"
            }
          ]
        },
        {
          i: "CHR-0181",
          n: "Instructor Crowe",
          k: [
            [
              "Instructor Crowe",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/9/9f/Insructor_Crowe.jpeg/revision/latest/scale-to-width-down/240?cb=20260903193803",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.117,
              a: 0,
              f: "CHR-0181_01.webp"
            }
          ]
        },
        {
          i: "CHR-0182",
          n: "Instructor Gredge",
          k: [
            [
              "Instructor Gredge",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/a/a8/Instructor_Gredge_.jpg/revision/latest/scale-to-width-down/240?cb=20250411153811",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.337,
              a: 0,
              f: "CHR-0182_01.webp"
            }
          ]
        },
        {
          i: "CHR-0183",
          n: "Instructor Resbin",
          k: [
            [
              "Instructor Resbin",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0184",
          n: "Irini",
          k: [
            [
              "Irini",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0185",
          n: "Jack",
          k: [
            [
              "Jack",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/e/ef/JackXyrusAcademy.jpeg/revision/latest/scale-to-width-down/240?cb=20240211104714",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 3.36,
              a: 0,
              f: "CHR-0185_01.webp"
            }
          ]
        },
        {
          i: "CHR-0186",
          n: "Jackun Maxwell",
          k: [
            [
              "Jackun Maxwell",
              1
            ],
            [
              "Jackun",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0187",
          n: "Jagrette",
          k: [
            [
              "Jagrette",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/9/95/Jagrette_masked.png/revision/latest/scale-to-width-down/240?cb=20241111005009",
              c: [
                0.5,
                0.5,
                0.95
              ],
              r: 0.95,
              l: "Masked",
              a: 0,
              f: "CHR-0187_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/14/Jagrette_Unmasked.png/revision/latest/scale-to-width-down/240?cb=20241111005528",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.057,
              l: "Unmasked",
              t: [
                "unmasked"
              ],
              f: "CHR-0187_02.webp"
            }
          ]
        },
        {
          i: "CHR-0188",
          n: "Jameson",
          k: [
            [
              "Jameson",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/f6/Jameson.jpeg/revision/latest/scale-to-width-down/240?cb=20240109181111",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.897,
              a: 0,
              f: "CHR-0188_01.webp"
            }
          ]
        },
        {
          i: "CHR-0189",
          n: "Jamiel Tridant",
          k: [
            [
              "Jamiel Tridant",
              1
            ],
            [
              "Jamiel",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/8/82/Jamiel.png/revision/latest/scale-to-width-down/240?cb=20201103040955",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.71,
              a: 0,
              f: "CHR-0189_01.webp"
            }
          ]
        },
        {
          i: "CHR-0190",
          n: "Janice Creskit",
          k: [
            [
              "Janice Creskit",
              1
            ],
            [
              "Janice",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/4/4c/Janice_Creskit.jpg/revision/latest/scale-to-width-down/240?cb=20250411153912",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 2.023,
              a: 0,
              f: "CHR-0190_01.webp"
            }
          ]
        },
        {
          i: "CHR-0191",
          n: "Janusz Graeme",
          k: [
            [
              "Janusz Graeme",
              1
            ],
            [
              "Janusz",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0192",
          n: "Jarnas Auddyr",
          k: [
            [
              "Jarnas Auddyr",
              1
            ],
            [
              "Jarnas",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/7/71/Jarnas.jpg/revision/latest/scale-to-width-down/240?cb=20250111070250",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.43,
              a: 0,
              f: "CHR-0192_01.webp"
            }
          ]
        },
        {
          i: "CHR-0193",
          n: "Jarrod Redner",
          k: [
            [
              "Jarrod Redner",
              1
            ],
            [
              "Jarrod",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/8/88/Jarrod_Redner.png/revision/latest/scale-to-width-down/240?cb=20210704020751",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.303,
              a: 0,
              f: "CHR-0193_01.webp"
            }
          ]
        },
        {
          i: "CHR-0194",
          n: "Jasmine Flamesworth",
          k: [
            [
              "Jasmine Flamesworth",
              1
            ],
            [
              "Jasmine",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/0/06/Jasmine_Flamesworth.png/revision/latest/scale-to-width-down/240?cb=20201111055835",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 2.327,
              l: "Twin Horns, young",
              a: 0,
              f: "CHR-0194_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/34/Jasmine_flamesworth.png/revision/latest/scale-to-width-down/240?cb=20200101145404",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.223,
              l: "Season 2",
              a: 15,
              f: "CHR-0194_02.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/11/Comic_Episode_66.png/revision/latest/scale-to-width-down/240?cb=20200305005509",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Adventurer",
              a: 26,
              f: "CHR-0194_03.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/b8/Comic_Episode_70.png/revision/latest/scale-to-width-down/240?cb=20200603051106",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Dire Tombs",
              a: 30,
              f: "CHR-0194_04.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/0/0d/JasmineFlamesworthSeason-5.jpeg/revision/latest/scale-to-width-down/240?cb=20231109084551",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.923,
              l: "Season 5",
              a: 79,
              f: "CHR-0194_05.webp"
            }
          ]
        },
        {
          i: "CHR-0195",
          n: "Jasper Cogwright",
          k: [
            [
              "Jasper Cogwright",
              1
            ],
            [
              "Jasper",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/e/e0/JasperCogswright.jpeg/revision/latest/scale-to-width-down/240?cb=20240109150622",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.163,
              a: 0,
              f: "CHR-0195_01.webp"
            }
          ]
        },
        {
          i: "CHR-0196",
          n: "Jast",
          k: [
            [
              "Jast",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0197",
          n: "Jerimiah Poor",
          k: [
            [
              "Jerimiah Poor",
              1
            ],
            [
              "Jerimiah",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0198",
          n: "Jesmiya Cruwer",
          k: [
            [
              "Jesmiya Cruwer",
              1
            ],
            [
              "Jesmiya",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/4/45/JesmiyaCruwer.png/revision/latest/scale-to-width-down/240?cb=20260409163524",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.43,
              a: 0,
              f: "CHR-0198_01.webp"
            }
          ]
        },
        {
          i: "CHR-0199",
          n: "Ji-ae",
          k: [
            [
              "Ji-ae",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0200",
          n: "Jona",
          k: [
            [
              "Jona",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/2c/Jona.jpg/revision/latest/scale-to-width-down/240?cb=20250111070235",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.343,
              a: 0,
              f: "CHR-0200_01.webp"
            }
          ]
        },
        {
          i: "CHR-0201",
          n: "Julor Strejin",
          k: [
            [
              "Julor Strejin",
              1
            ],
            [
              "Julor",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/15/JulorStrejin.png/revision/latest/scale-to-width-down/240?cb=20260611223847",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.407,
              a: 0,
              f: "CHR-0201_01.webp"
            }
          ]
        },
        {
          i: "CHR-0202",
          n: "Juno",
          k: [
            [
              "Juno",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/4/48/JunoXyrusAcademy.jpeg/revision/latest/scale-to-width-down/240?cb=20250131021503",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 2.17,
              a: 0,
              f: "CHR-0202_01.webp"
            }
          ]
        },
        {
          i: "CHR-0203",
          n: "Justus Denoir",
          k: [
            [
              "Justus Denoir",
              1
            ],
            [
              "Justus",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0204",
          n: "Kage",
          k: [
            [
              "Kage",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0205",
          n: "Kagiso",
          k: [
            [
              "Kagiso",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0206",
          n: "Kagul",
          k: [
            [
              "Kagul",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/2b/Kagul.jpeg/revision/latest/scale-to-width-down/240?cb=20240120235225",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.297,
              a: 0,
              f: "CHR-0206_01.webp"
            }
          ]
        },
        {
          i: "CHR-0207",
          n: "Kai Crestless",
          k: [
            [
              "Kai Crestless",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/a/a3/KaiCrestless.png/revision/latest/scale-to-width-down/240?cb=20210213101622",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 3.75,
              a: 0,
              f: "CHR-0207_01.webp"
            }
          ]
        },
        {
          i: "CHR-0208",
          n: "Kalon Granbehl",
          k: [
            [
              "Kalon Granbehl",
              1
            ],
            [
              "Kalon",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0209",
          n: "Karin Granbehl",
          k: [
            [
              "Karin Granbehl",
              1
            ],
            [
              "Karin",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0210",
          n: "Karnal Vale",
          k: [
            [
              "Karnal Vale",
              1
            ],
            [
              "Karnal",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/b4/KarnalVale3.png/revision/latest/scale-to-width-down/240?cb=20260423171314",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.167,
              a: 0,
              f: "CHR-0210_01.webp"
            }
          ]
        },
        {
          i: "CHR-0211",
          n: "Kaspian Bladeheart",
          k: [
            [
              "Kaspian Bladeheart",
              1
            ],
            [
              "Kaspian",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/f5/Kaspian.png/revision/latest/scale-to-width-down/240?cb=20200208140152",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.187,
              a: 0,
              f: "CHR-0211_01.webp"
            }
          ]
        },
        {
          i: "CHR-0212",
          n: "Kastor",
          k: [
            [
              "Kastor",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0213",
          n: "Kathyln Glayder",
          k: [
            [
              "Kathyln Glayder",
              1
            ],
            [
              "Kathyln",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/5/54/Comic_Episode_100.jpg/revision/latest/scale-to-width-down/240?cb=20201030182420",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Princess, age 12",
              a: 39,
              f: "CHR-0213_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/e/ed/Comic_Episode_114.png/revision/latest/scale-to-width-down/240?cb=20210212191100",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Xyrus Academy",
              a: 50,
              f: "CHR-0213_02.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/28/Kaity.jpg/revision/latest/scale-to-width-down/240?cb=20250515234125",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.603,
              l: "The war",
              a: 139,
              f: "CHR-0213_03.webp"
            }
          ]
        },
        {
          i: "CHR-0214",
          n: "Katla",
          k: [
            [
              "Katla",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0215",
          n: "Kayden Aphelion",
          k: [
            [
              "Kayden Aphelion",
              1
            ],
            [
              "Kayden",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0216",
          n: "Kellen Umburter",
          k: [
            [
              "Kellen Umburter",
              1
            ],
            [
              "Kellen",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0217",
          n: "Ketil",
          k: [
            [
              "Ketil",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0218",
          n: "Kezess Indrath",
          k: [
            [
              "Kezess Indrath",
              1
            ],
            [
              "Lord Indrath",
              1
            ],
            [
              "Kezess",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/2b/6c98b1815adf3a9c602628a98b2e2262.jpg/revision/latest/scale-to-width-down/240?cb=20241205163737",
              c: [
                0.5,
                0.45,
                0.8
              ],
              r: 1.71,
              a: 0,
              f: "CHR-0218_01.webp"
            }
          ]
        },
        {
          i: "CHR-0219",
          n: "Kezess the First",
          k: [
            [
              "Kezess the First",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0220",
          n: "Khaernos",
          k: [
            [
              "Khaernos",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0221",
          n: "Khalaen",
          k: [
            [
              "Khalaen",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0222",
          n: "Khoriax",
          k: [
            [
              "Khoriax",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0223",
          n: "Kiros",
          k: [
            [
              "Kiros",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0224",
          n: "Kordri",
          k: [
            [
              "Kordri",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/2d/Kordri.png/revision/latest/scale-to-width-down/240?cb=20220625102921",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.013,
              a: 0,
              f: "CHR-0224_01.webp"
            }
          ]
        },
        {
          i: "CHR-0225",
          n: "Kriol Masser",
          k: [
            [
              "Kriol Masser",
              1
            ],
            [
              "Kriol",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/bc/Kriol_Masser.png/revision/latest/scale-to-width-down/240?cb=20201116063420",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.33,
              a: 0,
              f: "CHR-0225_01.webp"
            }
          ]
        },
        {
          i: "CHR-0226",
          n: "Kyle",
          k: [
            [
              "Kyle",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/18/Sir_Kyle.jpg/revision/latest/scale-to-width-down/240?cb=20261008201641",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.76,
              a: 0,
              f: "CHR-0226_01.webp"
            }
          ]
        },
        {
          i: "CHR-0227",
          n: "Lady Flamesworth",
          k: [
            [
              "Lady Flamesworth",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/7/7c/Moma_flamesworth.jpg/revision/latest/scale-to-width-down/240?cb=20250106210321",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.353,
              a: 0,
              f: "CHR-0227_01.webp"
            }
          ]
        },
        {
          i: "CHR-0228",
          n: "Lady Sae-Areum",
          k: [
            [
              "Lady Sae-Areum",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0229",
          n: "Lady Vera",
          k: [
            [
              "Vera Warbridge",
              1
            ],
            [
              "Lady Vera",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/1f/Vera_Warbridge.png/revision/latest/scale-to-width-down/240?cb=20250612222724",
              c: [
                0.55,
                0.45,
                0.6
              ],
              r: 1.3,
              a: 0,
              f: "CHR-0229_01.webp"
            }
          ]
        },
        {
          i: "CHR-0230",
          n: "Lania Darcassan",
          k: [
            [
              "Lania Darcassan",
              1
            ],
            [
              "Lania",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/f8/LaniaDarcassan.webp/revision/latest/scale-to-width-down/240?cb=20250218015933",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.647,
              a: 0,
              f: "CHR-0230_01.webp"
            }
          ]
        },
        {
          i: "CHR-0231",
          n: "Lars Isenhaert",
          k: [
            [
              "Lars Isenhaert",
              1
            ],
            [
              "Lars",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0232",
          n: "Lauden Denoir",
          k: [
            [
              "Lauden Denoir",
              1
            ],
            [
              "Lauden",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0233",
          n: "Laurel Flamesworth",
          k: [
            [
              "Laurel Flamesworth",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/1a/LaurelFlamesworthWind-Borne.jpeg/revision/latest/scale-to-width-down/240?cb=20250910144243",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.987,
              a: 0,
              f: "CHR-0233_01.webp"
            }
          ]
        },
        {
          i: "CHR-0234",
          n: "Laurel Redcliff",
          k: [
            [
              "Laurel Redcliff",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0235",
          n: "Left Tooth",
          k: [
            [
              "Left Tooth",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0236",
          n: "Lehr",
          k: [
            [
              "Lehr",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0237",
          n: "Leith Rynhorn",
          k: [
            [
              "Leith Rynhorn",
              1
            ],
            [
              "Leith",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0238",
          n: "Lenna Aemaris",
          k: [
            [
              "Lenna Aemaris",
              1
            ],
            [
              "Lenna",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/34/Lenna.jpg/revision/latest/scale-to-width-down/240?cb=20260319183858",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.56,
              a: 0,
              f: "CHR-0238_01.webp"
            }
          ]
        },
        {
          i: "CHR-0239",
          n: "Lenora Denoir",
          k: [
            [
              "Lenora Denoir",
              1
            ],
            [
              "Lenora",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0240",
          n: "Lensa",
          k: [
            [
              "Lensa",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/fe/Lensa.png/revision/latest/scale-to-width-down/240?cb=20240530224848",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.14,
              a: 0,
              f: "CHR-0240_01.webp"
            }
          ]
        },
        {
          i: "CHR-0241",
          n: "Lester",
          k: [
            [
              "Lester",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/f3/LesterXyrusAcademy.jpeg/revision/latest/scale-to-width-down/240?cb=20240216232244",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 2.69,
              a: 0,
              f: "CHR-0241_01.webp"
            }
          ]
        },
        {
          i: "CHR-0242",
          n: "Lilia Helstea",
          k: [
            [
              "Lilia Helstea",
              1
            ],
            [
              "Lilia",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/26/Comic_Episode_39.png/revision/latest/scale-to-width-down/240?cb=20200131112535",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Child",
              a: 15,
              f: "CHR-0242_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/7/7f/Comic_Episode_103.jpg/revision/latest/scale-to-width-down/240?cb=20201120204415",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Age 10",
              a: 30,
              f: "CHR-0242_02.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/4/4f/Lilia_S4.png/revision/latest/scale-to-width-down/240?cb=20210216143903",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Xyrus Academy",
              a: 43,
              f: "CHR-0242_03.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/4/46/Lilia_Season_5.jpeg/revision/latest/scale-to-width-down/240?cb=20231010002636",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.177,
              l: "Season 5",
              a: 79,
              f: "CHR-0242_04.webp"
            }
          ]
        },
        {
          i: "CHR-0243",
          n: "Linden",
          k: [
            [
              "Linden",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0244",
          n: "Lionel Benyir",
          k: [
            [
              "Lionel Benyir",
              1
            ],
            [
              "Lionel",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/67/Lionel_Benyir_.jpg/revision/latest/scale-to-width-down/240?cb=20261008201737",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.61,
              a: 0,
              f: "CHR-0244_01.webp"
            }
          ]
        },
        {
          i: "CHR-0245",
          n: "Lorcan",
          k: [
            [
              "Lorcan",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0246",
          n: "Loreni Fairweather",
          k: [
            [
              "Loreni Fairweather",
              1
            ],
            [
              "Loreni",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0247",
          n: "Lucas Wykes",
          k: [
            [
              "Lucas Wykes",
              1
            ],
            [
              "Lucas",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/6d/Comic_Episode_59.png/revision/latest/scale-to-width-down/240?cb=20200131112535",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Adventurer exam",
              a: 27,
              f: "CHR-0247_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/b9/Comic_Episode_131.jpg/revision/latest/scale-to-width-down/240?cb=20210528182636",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Xyrus Academy",
              a: 55,
              f: "CHR-0247_02.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/19/Panel_Chapter_122.png/revision/latest/scale-to-width-down/240?cb=20210929162714",
              c: [
                0.5,
                0.4,
                0.85
              ],
              r: 1.913,
              l: "Turned",
              a: 73,
              f: "CHR-0247_03.webp"
            }
          ]
        },
        {
          i: "CHR-0248",
          n: "Ludo",
          k: [
            [
              "Ludo",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/0/02/Ludo.jpg/revision/latest/scale-to-width-down/240?cb=20261008201821",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.25,
              a: 0,
              f: "CHR-0248_01.webp"
            }
          ]
        },
        {
          i: "CHR-0249",
          n: "Lyra Dreide",
          k: [
            [
              "Lyra Dreide",
              1
            ],
            [
              "Lyra",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/d/d8/Lyra.png/revision/latest/scale-to-width-down/240?cb=20230721062251",
              c: [
                0.5,
                0.2,
                0.7
              ],
              r: 3.512,
              a: 0,
              f: "CHR-0249_01.webp"
            }
          ]
        },
        {
          i: "CHR-0250",
          n: "Madam Astera",
          k: [
            [
              "Madam Astera",
              1
            ],
            [
              "Astera",
              1
            ],
            [
              "Madam",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/30/Madam_Astera.jpg/revision/latest/scale-to-width-down/240?cb=20241221214130",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.18,
              a: 0,
              f: "CHR-0250_01.webp"
            }
          ]
        },
        {
          i: "CHR-0251",
          n: "Maeve",
          k: [
            [
              "Maeve",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/bf/Maeve.png/revision/latest/scale-to-width-down/240?cb=20260430162042",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.727,
              a: 0,
              f: "CHR-0251_01.webp"
            }
          ]
        },
        {
          i: "CHR-0252",
          n: "Malkinheim",
          k: [
            [
              "Malkinheim",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/c9/Malkinheim.jpeg/revision/latest/scale-to-width-down/240?cb=20250130021807",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.763,
              a: 0,
              f: "CHR-0252_01.webp"
            }
          ]
        },
        {
          i: "CHR-0253",
          n: "Mara Havenhurst",
          k: [
            [
              "Mara Havenhurst",
              1
            ],
            [
              "Mara",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0254",
          n: "Marcois Hutchom",
          k: [
            [
              "Marcois Hutchom",
              1
            ],
            [
              "Marcois",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/d/df/MarcoisHutchom.jpeg/revision/latest/scale-to-width-down/240?cb=20240213123257",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 2.683,
              a: 0,
              f: "CHR-0254_01.webp"
            }
          ]
        },
        {
          i: "CHR-0255",
          n: "Marcus Arkwright",
          k: [
            [
              "Marcus Arkwright",
              1
            ],
            [
              "Marcus",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0256",
          n: "Mari",
          k: [
            [
              "Mari",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/a/ad/Mari.jpg/revision/latest/scale-to-width-down/240?cb=20260319183917",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.337,
              a: 0,
              f: "CHR-0256_01.webp"
            }
          ]
        },
        {
          i: "CHR-0257",
          n: "Maria",
          k: [
            [
              "Maria",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/4/4a/Maria.jpeg/revision/latest/scale-to-width-down/240?cb=20240109172551",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.443,
              a: 0,
              f: "CHR-0257_01.webp"
            }
          ]
        },
        {
          i: "CHR-0258",
          n: "Mary",
          k: [
            [
              "Mary",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/d/d7/ReceptionistMary.jpeg/revision/latest/scale-to-width-down/240?cb=20240109184219",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.32,
              a: 0,
              f: "CHR-0258_01.webp"
            }
          ]
        },
        {
          i: "CHR-0259",
          n: "Matheson",
          k: [
            [
              "Matheson",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0260",
          n: "Matthias",
          k: [
            [
              "Matthias",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/5/51/Matthias.jpg/revision/latest/scale-to-width-down/240?cb=20250106212143",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.497,
              a: 0,
              f: "CHR-0260_01.webp"
            }
          ]
        },
        {
          i: "CHR-0261",
          n: "Mawar",
          k: [
            [
              "Mawar",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/34/Mawar.webp/revision/latest/scale-to-width-down/240?cb=20230721062351",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.78,
              a: 0,
              f: "CHR-0261_01.webp"
            }
          ]
        },
        {
          i: "CHR-0262",
          n: "Mayla",
          k: [
            [
              "Mayla",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0263",
          n: "Mayla Fairweather",
          k: [
            [
              "Mayla Fairweather",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0264",
          n: "Maylis Tremblay",
          k: [
            [
              "Maylis Tremblay",
              1
            ],
            [
              "Maylis",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0265",
          n: "Melitta Denoir",
          k: [
            [
              "Melitta Denoir",
              1
            ],
            [
              "Melitta",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0266",
          n: "Melzri",
          k: [
            [
              "Melzri",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/c5/Melzri.webp/revision/latest/scale-to-width-down/240?cb=20230721061730",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.777,
              a: 0,
              f: "CHR-0266_01.webp"
            }
          ]
        },
        {
          i: "CHR-0267",
          n: "Mendul",
          k: [
            [
              "Mendul",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/4/43/Mendul_.jpg/revision/latest/scale-to-width-down/240?cb=20250215150817",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.173,
              a: 0,
              f: "CHR-0267_01.webp"
            }
          ]
        },
        {
          i: "CHR-0268",
          n: "Merial Eralith",
          k: [
            [
              "Merial Eralith",
              1
            ],
            [
              "Merial",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/c8/Merial_Season_2.png/revision/latest/scale-to-width-down/240?cb=20231024110419",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.01,
              a: 0,
              f: "CHR-0268_01.webp"
            }
          ]
        },
        {
          i: "CHR-0269",
          n: "Miah Havenhurst",
          k: [
            [
              "Miah Havenhurst",
              1
            ],
            [
              "Miah",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0270",
          n: "Mica Earthborn",
          k: [
            [
              "Mica Earthborn",
              1
            ],
            [
              "Mica",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/2c/Mica_Earthborn.png/revision/latest/scale-to-width-down/240?cb=20201108134723",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.463,
              a: 0,
              f: "CHR-0270_01.webp"
            }
          ]
        },
        {
          i: "CHR-0271",
          n: "Mordain Asclepius",
          k: [
            [
              "Mordain Asclepius",
              1
            ],
            [
              "Mordain",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0272",
          n: "Morwenna Mapellia",
          k: [
            [
              "Morwenna Mapellia",
              1
            ],
            [
              "Morwenna",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0273",
          n: "Murtaeg",
          k: [
            [
              "Murtaeg",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0274",
          n: "Myre",
          k: [
            [
              "Lady Myre",
              1
            ],
            [
              "Myre",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/2a/Myre.png/revision/latest/scale-to-width-down/240?cb=20220826190341",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 3.69,
              a: 0,
              f: "CHR-0274_01.webp"
            }
          ]
        },
        {
          i: "CHR-0275",
          n: "Mythelias",
          k: [
            [
              "Mythelias",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0276",
          n: "Naesia",
          k: [
            [
              "Naesia",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0277",
          n: "Nat",
          k: [
            [
              "Nat",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/b9/Net.jpeg/revision/latest/scale-to-width-down/240?cb=20260710023703",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.433,
              a: 0,
              f: "CHR-0277_01.webp"
            }
          ]
        },
        {
          i: "CHR-0278",
          n: "Nephele Aerind",
          k: [
            [
              "Nephele Aerind",
              1
            ],
            [
              "Nephele",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0279",
          n: "Neriah",
          k: [
            [
              "Neriah",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0280",
          n: "Nessa",
          k: [
            [
              "Nessa",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0281",
          n: "Nico Sever",
          k: [
            [
              "Nico Sever",
              1
            ],
            [
              "Nico",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/f1/NicoSeverNovel.png/revision/latest/scale-to-width-down/240?cb=20260426124252",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.815,
              l: "Scythe-in-training",
              a: 139,
              f: "CHR-0281_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/0/0d/Nico_Sever.jpeg/revision/latest/scale-to-width-down/240?cb=20231105032139",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.127,
              l: "Xyrus",
              t: [
                "xyrus"
              ],
              f: "CHR-0281_02.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/28/Nico.child.jpg/revision/latest/scale-to-width-down/240?cb=20250221130151",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.19,
              l: "Past life",
              t: [
                "past life",
                "earth",
                "his-00"
              ],
              f: "CHR-0281_03.webp"
            }
          ]
        },
        {
          i: "CHR-0282",
          n: "Nicolas Dreyl",
          k: [
            [
              "Nicolas Dreyl",
              1
            ],
            [
              "Nicolas",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/cc/Nicolas_Dreyl.png/revision/latest/scale-to-width-down/240?cb=20210307084322",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.487,
              a: 0,
              f: "CHR-0282_01.webp"
            }
          ]
        },
        {
          i: "CHR-0283",
          n: "Niles",
          k: [
            [
              "Niles",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/8/8c/Sir_Niles.jpg/revision/latest/scale-to-width-down/240?cb=20261008201851",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.48,
              a: 0,
              f: "CHR-0283_01.webp"
            }
          ]
        },
        {
          i: "CHR-0284",
          n: "Novis Avignis",
          k: [
            [
              "Novis Avignis",
              1
            ],
            [
              "Novis",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0285",
          n: "Nyphia",
          k: [
            [
              "Nyphia",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/d/dc/Nyphia.webp/revision/latest/scale-to-width-down/240?cb=20250109170050",
              c: [
                0.5,
                0.17,
                0.45
              ],
              r: 2.03,
              a: 0,
              f: "CHR-0285_01.webp"
            }
          ]
        },
        {
          i: "CHR-0286",
          n: "Oberle Lastfire",
          k: [
            [
              "Oberle Lastfire",
              1
            ],
            [
              "Oberle",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/5/55/Oberle.jpg/revision/latest/scale-to-width-down/240?cb=20261008201516",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.55,
              a: 0,
              f: "CHR-0286_01.webp"
            }
          ]
        },
        {
          i: "CHR-0287",
          n: "Odile",
          k: [
            [
              "Odile",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0288",
          n: "Old Broke Beak",
          k: [
            [
              "Old Broke Beak",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0289",
          n: "Oleander Brone",
          k: [
            [
              "Oleander Brone",
              1
            ],
            [
              "Oleander",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0290",
          n: "Olfred Warend",
          k: [
            [
              "Olfred Warend",
              1
            ],
            [
              "Olfred",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/9/96/Olfred_S6.png/revision/latest/scale-to-width-down/240?cb=20250318204943",
              c: [
                0.5,
                0.3,
                0.7
              ],
              r: 1.57,
              a: 0,
              f: "CHR-0290_01.webp"
            }
          ]
        },
        {
          i: "CHR-0291",
          n: "Oliver Hemmbet",
          k: [
            [
              "Oliver Hemmbet",
              1
            ],
            [
              "Oliver",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/1c/Oliver_Hemmbet.png/revision/latest/scale-to-width-down/240?cb=20200920032927",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.097,
              a: 0,
              f: "CHR-0291_01.webp"
            }
          ]
        },
        {
          i: "CHR-0292",
          n: "Olivia Wilbeck",
          k: [
            [
              "Olivia Wilbeck",
              1
            ],
            [
              "Olivia",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/a/a7/OliviaWilbeck.png/revision/latest/scale-to-width-down/240?cb=20240716020052",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              a: 0,
              f: "CHR-0292_01.webp"
            }
          ]
        },
        {
          i: "CHR-0293",
          n: "Oludari",
          k: [
            [
              "Oludari",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0294",
          n: "Orlaeth",
          k: [
            [
              "Orlaeth",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0295",
          n: "Orrin",
          k: [
            [
              "Orrin",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0296",
          n: "Otis Vayhur Wykes",
          k: [
            [
              "Otis Vayhur Wykes",
              1
            ],
            [
              "Otis",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/e/e7/2022-09-09_20-09-37.png/revision/latest/scale-to-width-down/240?cb=20220909171553",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.497,
              a: 0,
              f: "CHR-0296_01.webp"
            }
          ]
        },
        {
          i: "CHR-0297",
          n: "Otto Benyir",
          k: [
            [
              "Otto Benyir",
              1
            ],
            [
              "Otto",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0298",
          n: "Pallisun",
          k: [
            [
              "Pallisun",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0299",
          n: "Pascal Bancroft",
          k: [
            [
              "Pascal Bancroft",
              1
            ],
            [
              "Pascal",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0300",
          n: "Pen",
          k: [
            [
              "Pen",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0301",
          n: "Perhata",
          k: [
            [
              "Perhata",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0302",
          n: "Petras",
          k: [
            [
              "Petras",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0303",
          n: "Pinky",
          k: [
            [
              "Pinky",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/18/Pinky_%28full_image%29.jpeg/revision/latest/scale-to-width-down/240?cb=20231019170720",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.903,
              a: 0,
              f: "CHR-0303_01.webp"
            }
          ]
        },
        {
          i: "CHR-0304",
          n: "Ponytail",
          k: [
            [
              "Ponytail",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/3b/PonytailXyrusAcademy.jpeg/revision/latest/scale-to-width-down/240?cb=20240216234928",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 2.203,
              a: 0,
              f: "CHR-0304_01.webp"
            }
          ]
        },
        {
          i: "CHR-0305",
          n: "Portrel Gladwyn",
          k: [
            [
              "Portrel Gladwyn",
              1
            ],
            [
              "Portrel",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0306",
          n: "Preah Inthirah",
          k: [
            [
              "Preah Inthirah",
              1
            ],
            [
              "Preah",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0307",
          n: "Priscilla Glayder",
          k: [
            [
              "Priscilla Glayder",
              1
            ],
            [
              "Priscilla",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/b6/Priscilla.png/revision/latest/scale-to-width-down/240?cb=20200523111312",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.643,
              a: 0,
              f: "CHR-0307_01.webp"
            }
          ]
        },
        {
          i: "CHR-0308",
          n: "Professor Avius",
          k: [
            [
              "Professor Avius",
              1
            ],
            [
              "Avius",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/d/d6/Professor_Avius.png/revision/latest/scale-to-width-down/240?cb=20210213005334",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.557,
              a: 0,
              f: "CHR-0308_01.webp"
            }
          ]
        },
        {
          i: "CHR-0309",
          n: "Professor Drywell",
          k: [
            [
              "Professor Drywell",
              1
            ],
            [
              "Drywell",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/b1/Professor.png/revision/latest/scale-to-width-down/240?cb=20210620121300",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.553,
              a: 0,
              f: "CHR-0309_01.webp"
            }
          ]
        },
        {
          i: "CHR-0310",
          n: "Professor Geist",
          k: [
            [
              "Professor Geist",
              1
            ],
            [
              "Geist",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/66/Geist.png/revision/latest/scale-to-width-down/240?cb=20210302233747",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 2.133,
              a: 0,
              f: "CHR-0310_01.webp"
            }
          ]
        },
        {
          i: "CHR-0311",
          n: "Professor Mayner",
          k: [
            [
              "Professor Mayner",
              1
            ],
            [
              "Mayner",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/d/da/Professor-Mayner.jpeg/revision/latest/scale-to-width-down/240?cb=20240302001453",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 2.25,
              a: 0,
              f: "CHR-0311_01.webp"
            }
          ]
        },
        {
          i: "CHR-0312",
          n: "Quinten",
          k: [
            [
              "Quinten",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0313",
          n: "Radix Grandus",
          k: [
            [
              "Radix Grandus",
              1
            ],
            [
              "Radix",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0314",
          n: "Raedan Grandus",
          k: [
            [
              "Raedan Grandus",
              1
            ],
            [
              "Raedan",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0315",
          n: "Raest",
          k: [
            [
              "Raest",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0316",
          n: "Rafferty Irongrove",
          k: [
            [
              "Rafferty Irongrove",
              1
            ],
            [
              "Rafferty",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0317",
          n: "Rahdeas",
          k: [
            [
              "Elder Rahdeas",
              1
            ],
            [
              "Rahdeas",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/19/Rahdeas.png/revision/latest/scale-to-width-down/240?cb=20240715000037",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.07,
              a: 0,
              f: "CHR-0317_01.webp"
            }
          ]
        },
        {
          i: "CHR-0318",
          n: "Rai Kothan",
          k: [
            [
              "Rai Kothan",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0319",
          n: "Rat",
          k: [
            [
              "Rat",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0320",
          n: "Reginald Bastion",
          k: [
            [
              "Reginald Bastion",
              1
            ],
            [
              "Reginald",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/9/92/Reginald_Bastion.png/revision/latest/scale-to-width-down/240?cb=20200605140229",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.517,
              a: 0,
              f: "CHR-0320_01.webp"
            }
          ]
        },
        {
          i: "CHR-0321",
          n: "Regis",
          k: [
            [
              "Regis",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/b9/Regis-2ndform.jpeg/revision/latest/scale-to-width-down/240?cb=20210329050237",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.087,
              l: "Wolf form",
              a: 0,
              f: "CHR-0321_01.webp"
            }
          ]
        },
        {
          i: "CHR-0322",
          n: "Remy Seabrook",
          k: [
            [
              "Remy Seabrook",
              1
            ],
            [
              "Remy",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0323",
          n: "Renczi",
          k: [
            [
              "Renczi",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0324",
          n: "Reynolds Leywin",
          k: [
            [
              "Reynolds Leywin",
              1
            ],
            [
              "Reynolds",
              1
            ],
            [
              "Rey",
              1
            ],
            [
              "Dad",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/7/79/Reynolds.png/revision/latest/scale-to-width-down/240?cb=20200208135607",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.127,
              l: "Young father",
              a: 0,
              f: "CHR-0324_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/2d/Comic_Episode_37.png/revision/latest/scale-to-width-down/240?cb=20200131112535",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Season 2",
              a: 15,
              f: "CHR-0324_02.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/6b/Reynolds_Season_4_part_2.jpeg/revision/latest/scale-to-width-down/240?cb=20231004144708",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.403,
              l: "Season 4",
              a: 43,
              f: "CHR-0324_03.webp"
            }
          ]
        },
        {
          i: "CHR-0325",
          n: "Riah Faline",
          k: [
            [
              "Riah Faline",
              1
            ],
            [
              "Riah",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0326",
          n: "Richmal",
          k: [
            [
              "Richmal",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/0/06/Richmal.png/revision/latest/scale-to-width-down/240?cb=20230628021047",
              c: [
                0.5,
                0.5,
                0.957
              ],
              r: 0.957,
              a: 0,
              f: "CHR-0326_01.webp"
            }
          ]
        },
        {
          i: "CHR-0327",
          n: "Rinia Darcassan",
          k: [
            [
              "Rinia Darcassan",
              1
            ],
            [
              "Rinia",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/5/52/Rinia.png/revision/latest/scale-to-width-down/240?cb=20200214145357",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.277,
              a: 0,
              f: "CHR-0327_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/9/9f/Rinia_in_the_past.jpeg/revision/latest/scale-to-width-down/240?cb=20231015214204",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.623,
              l: "Youth",
              t: [
                "young",
                "youth"
              ],
              f: "CHR-0327_02.webp"
            }
          ]
        },
        {
          i: "CHR-0328",
          n: "Riven",
          k: [
            [
              "Riven",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0329",
          n: "Rockford Grandus",
          k: [
            [
              "Rockford Grandus",
              1
            ],
            [
              "Rockford",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0330",
          n: "Roger",
          k: [
            [
              "Roger",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/f5/Roger%28Merchant%29.jpeg/revision/latest/scale-to-width-down/240?cb=20250129183850",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.437,
              a: 0,
              f: "CHR-0330_01.webp"
            }
          ]
        },
        {
          i: "CHR-0331",
          n: "Roland Alderman",
          k: [
            [
              "Roland Alderman",
              1
            ],
            [
              "Roland",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/c3/RolandAlderman.jpeg/revision/latest/scale-to-width-down/240?cb=20240217002839",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.503,
              a: 0,
              f: "CHR-0331_01.webp"
            }
          ]
        },
        {
          i: "CHR-0332",
          n: "Rolluf",
          k: [
            [
              "Rolluf",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0333",
          n: "Romii",
          k: [
            [
              "Romii",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0334",
          n: "Rowan Flamesworth",
          k: [
            [
              "Rowan Flamesworth",
              1
            ],
            [
              "Rowan",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/33/Rowen_flamesworth.jpg/revision/latest/scale-to-width-down/240?cb=20250106210423",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.12,
              a: 0,
              f: "CHR-0334_01.webp"
            }
          ]
        },
        {
          i: "CHR-0335",
          n: "Saelii",
          k: [
            [
              "Saelii",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0336",
          n: "Samantha Tempest",
          k: [
            [
              "Samantha Tempest",
              1
            ],
            [
              "Samantha",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/f4/Comic_Episode_73.png/revision/latest/scale-to-width-down/240?cb=20200701080139",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              a: 0,
              f: "CHR-0336_01.webp"
            }
          ]
        },
        {
          i: "CHR-0337",
          n: "Sanborn Troel",
          k: [
            [
              "Sanborn Troel",
              1
            ],
            [
              "Sanborn",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0338",
          n: "Saria Triscan",
          k: [
            [
              "Saria Triscan",
              1
            ],
            [
              "Saria",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0339",
          n: "Sarvash",
          k: [
            [
              "Sarvash",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0340",
          n: "Sayer",
          k: [
            [
              "Sayer",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/9/9c/Sayer.img_.jpg/revision/latest/scale-to-width-down/240?cb=20250115173836",
              c: [
                0.5,
                0.4,
                0.8
              ],
              r: 1.973,
              a: 0,
              f: "CHR-0340_01.webp"
            }
          ]
        },
        {
          i: "CHR-0341",
          n: "Sebastian",
          k: [
            [
              "Sebastian",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/cb/Comic_Episode_48.png/revision/latest/scale-to-width-down/240?cb=20200131112535",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              a: 0,
              f: "CHR-0341_01.webp"
            }
          ]
        },
        {
          i: "CHR-0342",
          n: "Sebastien Seabrook",
          k: [
            [
              "Sebastien Seabrook",
              1
            ],
            [
              "Sebastien",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0343",
          n: "Seldia",
          k: [
            [
              "Seldia",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/7/7a/Seldia_.jpg/revision/latest/scale-to-width-down/240?cb=20250215150835",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.727,
              a: 0,
              f: "CHR-0343_01.webp"
            }
          ]
        },
        {
          i: "CHR-0344",
          n: "Sembian",
          k: [
            [
              "Sembian",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0345",
          n: "Senyir Flamesworth",
          k: [
            [
              "Senyir Flamesworth",
              1
            ],
            [
              "Senyir",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/d/d4/SenyirFlamesworthWindBorne.jpeg/revision/latest/scale-to-width-down/240?cb=20250617191228",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.793,
              a: 0,
              f: "CHR-0345_01.webp"
            }
          ]
        },
        {
          i: "CHR-0346",
          n: "Seren",
          k: [
            [
              "Seren",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/ca/Seren.jpg/revision/latest/scale-to-width-down/240?cb=20260319183937",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.767,
              a: 0,
              f: "CHR-0346_01.webp"
            }
          ]
        },
        {
          i: "CHR-0347",
          n: "Seris",
          k: [
            [
              "Seris Vritra",
              1
            ],
            [
              "Scythe Seris",
              1
            ],
            [
              "Seris",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/e/e8/Seris.jpg/revision/latest/scale-to-width-down/240?cb=20220112021305",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.977,
              a: 0,
              f: "CHR-0347_01.webp"
            }
          ]
        },
        {
          i: "CHR-0348",
          n: "Seth Milview",
          k: [
            [
              "Seth Milview",
              1
            ],
            [
              "Seth",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0349",
          n: "Sevren Denoir",
          k: [
            [
              "Sevren Denoir",
              1
            ],
            [
              "Sevren",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0350",
          n: "Shester",
          k: [
            [
              "Shester",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/36/Shester_.jpg/revision/latest/scale-to-width-down/240?cb=20250614110701",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.913,
              a: 0,
              f: "CHR-0350_01.webp"
            }
          ]
        },
        {
          i: "CHR-0351",
          n: "Signiz",
          k: [
            [
              "Signiz",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/8/8a/2022-09-09_21-41-56.png/revision/latest/scale-to-width-down/240?cb=20220909184612",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.297,
              a: 0,
              f: "CHR-0351_01.webp"
            }
          ]
        },
        {
          i: "CHR-0352",
          n: "Silas Milview",
          k: [
            [
              "Silas Milview",
              1
            ],
            [
              "Silas",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0353",
          n: "Sinder",
          k: [
            [
              "Sinder",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/f6/Sinder.png/revision/latest/scale-to-width-down/240?cb=20260730231604",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.34,
              a: 0,
              f: "CHR-0353_01.webp"
            }
          ]
        },
        {
          i: "CHR-0354",
          n: "Skarn Earthborn",
          k: [
            [
              "Skarn Earthborn",
              1
            ],
            [
              "Skarn",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0355",
          n: "Sleeps-in-Snow",
          k: [
            [
              "Sleeps-in-Snow",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0356",
          n: "Sloane Lowe",
          k: [
            [
              "Sloane Lowe",
              1
            ],
            [
              "Sloane",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0357",
          n: "Soleil",
          k: [
            [
              "Soleil",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0358",
          n: "Sonova",
          k: [
            [
              "Sonova",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/c3/Sonova.jpeg/revision/latest/scale-to-width-down/240?cb=20231017023257",
              c: [
                0.5,
                0.15,
                0.6
              ],
              r: 2.339,
              a: 0,
              f: "CHR-0358_01.webp"
            }
          ]
        },
        {
          i: "CHR-0359",
          n: "Sorrel",
          k: [
            [
              "Sorrel",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0360",
          n: "Spiros",
          k: [
            [
              "Spiros",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0361",
          n: "Ssanyu",
          k: [
            [
              "Ssanyu",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0362",
          n: "Stannard Berwick",
          k: [
            [
              "Stannard Berwick",
              1
            ],
            [
              "Stannard",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/5/55/StannardBerwick.jpeg/revision/latest/scale-to-width-down/240?cb=20250319135315",
              c: [
                0.5,
                0.08,
                0.5
              ],
              r: 2.897,
              a: 0,
              f: "CHR-0362_01.webp"
            }
          ]
        },
        {
          i: "CHR-0363",
          n: "Steffan Vale",
          k: [
            [
              "Steffan Vale",
              1
            ],
            [
              "Steffan",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/65/Steffan.jpg/revision/latest/scale-to-width-down/240?cb=20260319183956",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.603,
              a: 0,
              f: "CHR-0363_01.webp"
            }
          ]
        },
        {
          i: "CHR-0364",
          n: "Stella",
          k: [
            [
              "Stella",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/31/Stella.png/revision/latest/scale-to-width-down/240?cb=20260618230214",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.246,
              a: 0,
              f: "CHR-0364_01.webp"
            }
          ]
        },
        {
          i: "CHR-0365",
          n: "Sulla Drusus",
          k: [
            [
              "Sulla Drusus",
              1
            ],
            [
              "Sulla",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0366",
          n: "Swiftsure",
          k: [
            [
              "Swiftsure",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0367",
          n: "Sylvia",
          k: [
            [
              "Sylvia Indrath",
              1
            ],
            [
              "Sylvia",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/6c/Sylvia.png/revision/latest/scale-to-width-down/240?cb=20200110162330",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.33,
              l: "Dragon",
              a: 0,
              f: "CHR-0367_01.webp"
            }
          ]
        },
        {
          i: "CHR-0368",
          n: "Sylvie Leywin",
          k: [
            [
              "Sylvie Leywin",
              1
            ],
            [
              "Lady Sylvie",
              1
            ],
            [
              "Sylvie",
              1
            ],
            [
              "Sylv",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/0/0e/Spoilers.png/revision/latest/scale-to-width-down/240?cb=20200111043235",
              c: [
                0.5,
                0.5,
                0.909
              ],
              r: 0.909,
              l: "Hatchling",
              a: 16,
              f: "CHR-0368_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/9/91/SylvieDragonNovel.png/revision/latest/scale-to-width-down/240?cb=20250703223620",
              c: [
                0.5,
                0.5,
                0.543
              ],
              r: 0.543,
              l: "Dragon form",
              a: 139,
              f: "CHR-0368_02.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/9/91/SylvieHumanComic1.png/revision/latest/scale-to-width-down/240?cb=20250703222323",
              c: [
                0.5,
                0.5,
                0.81
              ],
              r: 0.81,
              l: "Human form",
              a: 195,
              f: "CHR-0368_03.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/9/91/SylvieDragonNovel.png/revision/latest/scale-to-width-down/240?cb=20250703223620",
              c: [
                0.5,
                0.5,
                0.543
              ],
              r: 0.543,
              l: "Dragon form",
              t: [
                "dragon",
                "draconic"
              ],
              f: "CHR-0368_04.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/9/91/SylvieHumanComic1.png/revision/latest/scale-to-width-down/240?cb=20250703222323",
              c: [
                0.5,
                0.5,
                0.81
              ],
              r: 0.81,
              l: "Human form",
              t: [
                "human form",
                "human-form"
              ],
              f: "CHR-0368_05.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/0/0e/Spoilers.png/revision/latest/scale-to-width-down/240?cb=20200111043235",
              c: [
                0.5,
                0.5,
                0.909
              ],
              r: 0.909,
              l: "Small form",
              t: [
                "hatchling",
                "fox form",
                "small form"
              ],
              f: "CHR-0368_06.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/0/09/Possessed_Sylvie.jpg/revision/latest/scale-to-width-down/240?cb=20260312182408",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.657,
              l: "Possessed",
              t: [
                "possessed"
              ],
              f: "CHR-0368_07.webp"
            }
          ]
        },
        {
          i: "CHR-0369",
          n: "Tabitha Helstea",
          k: [
            [
              "Tabitha Helstea",
              1
            ],
            [
              "Tabitha",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/9/9e/Tabitha.png/revision/latest/scale-to-width-down/240?cb=20200103122142",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.1,
              a: 0,
              f: "CHR-0369_01.webp"
            }
          ]
        },
        {
          i: "CHR-0370",
          n: "Taci",
          k: [
            [
              "Taci",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/fe/Taci.png/revision/latest/scale-to-width-down/240?cb=20220708191059",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.66,
              a: 0,
              f: "CHR-0370_01.webp"
            }
          ]
        },
        {
          i: "CHR-0371",
          n: "Taegen",
          k: [
            [
              "Taegen",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0372",
          n: "Tani",
          k: [
            [
              "Tani",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0373",
          n: "Tanner",
          k: [
            [
              "Tanner",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0374",
          n: "Tassos",
          k: [
            [
              "Tassos",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0375",
          n: "Tedry",
          k: [
            [
              "Tedry",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0376",
          n: "Tessia Eralith",
          k: [
            [
              "Princess Tessia",
              1
            ],
            [
              "Tessia Eralith",
              1
            ],
            [
              "Tessia",
              1
            ],
            [
              "Tess",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/e/ea/5_years_old.png/revision/latest/scale-to-width-down/240?cb=20200209072108",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Age 5",
              a: 0,
              f: "CHR-0376_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/1b/Tess_current.png/revision/latest/scale-to-width-down/240?cb=20210308112637",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 2.333,
              l: "Age 8",
              a: 18,
              f: "CHR-0376_02.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/a/a9/Comic_Episode_62.png/revision/latest/scale-to-width-down/240?cb=20200221003442",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Age 10",
              a: 28,
              f: "CHR-0376_03.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/4/47/Comic_Episode_109.png/revision/latest/scale-to-width-down/240?cb=20210101191244",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Xyrus Academy",
              a: 43,
              f: "CHR-0376_04.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/5/56/Comic_Episode_119.png/revision/latest/scale-to-width-down/240?cb=20210319183038",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Academy, student council",
              a: 54,
              f: "CHR-0376_05.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/9/96/Tessia_S6.png/revision/latest/scale-to-width-down/240?cb=20250318201649",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.43,
              l: "The war",
              a: 139,
              f: "CHR-0376_06.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/d/d5/Adult-Tessia.png/revision/latest/scale-to-width-down/240?cb=20200226200622",
              c: [
                0.52,
                0.15,
                0.35
              ],
              r: 1.21,
              l: "Adult",
              a: 195,
              f: "CHR-0376_07.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/b0/Tessia_War_Attire.png/revision/latest/scale-to-width-down/240?cb=20221120193009",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.503,
              l: "War attire",
              t: [
                "war attire"
              ],
              f: "CHR-0376_08.webp"
            }
          ]
        },
        {
          i: "CHR-0377",
          n: "Theodore Maxwell",
          k: [
            [
              "Theodore Maxwell",
              1
            ],
            [
              "Theodore",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/b8/Comic_Episode_134.png/revision/latest/scale-to-width-down/240?cb=20210628033926",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              a: 0,
              f: "CHR-0377_01.webp"
            }
          ]
        },
        {
          i: "CHR-0378",
          n: "Three Steps",
          k: [
            [
              "Three Steps",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0379",
          n: "Titus Granbehl",
          k: [
            [
              "Titus Granbehl",
              1
            ],
            [
              "Lord Granbehl",
              1
            ],
            [
              "Titus",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0380",
          n: "Tobi",
          k: [
            [
              "Tobi",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/64/Tobi.jpg/revision/latest/scale-to-width-down/240?cb=20210511204146",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.88,
              a: 0,
              f: "CHR-0380_01.webp"
            }
          ]
        },
        {
          i: "CHR-0381",
          n: "Torple",
          k: [
            [
              "Torple",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/be/Torple.jpg/revision/latest/scale-to-width-down/240?cb=20261009183650",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.653,
              a: 0,
              f: "CHR-0381_01.webp"
            }
          ]
        },
        {
          i: "CHR-0382",
          n: "Torviir",
          k: [
            [
              "Torviir",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0383",
          n: "Tovorin Karsten",
          k: [
            [
              "Tovorin Karsten",
              1
            ],
            [
              "Tovorin",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0384",
          n: "Trider",
          k: [
            [
              "Trider",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0385",
          n: "Tristan Flamesworth",
          k: [
            [
              "Tristan Flamesworth",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/4/47/Tristen_flamesworth.jpg/revision/latest/scale-to-width-down/240?cb=20250106210343",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.257,
              a: 0,
              f: "CHR-0385_01.webp"
            }
          ]
        },
        {
          i: "CHR-0386",
          n: "Tristan Severin",
          k: [
            [
              "Tristan Severin",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0387",
          n: "Trodius Flamesworth",
          k: [
            [
              "Trodius Flamesworth",
              1
            ],
            [
              "Trodius",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/17/Trodius_old.png/revision/latest/scale-to-width-down/240?cb=20260402230854",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.667,
              a: 0,
              f: "CHR-0387_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/9/93/Flames.jpeg/revision/latest/scale-to-width-down/240?cb=20231130140516",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.107,
              l: "Young",
              t: [
                "young"
              ],
              f: "CHR-0387_02.webp"
            }
          ]
        },
        {
          i: "CHR-0388",
          n: "Turman",
          k: [
            [
              "Turman",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/f5/Turman.jpeg/revision/latest/scale-to-width-down/240?cb=20240120222244",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.207,
              a: 0,
              f: "CHR-0388_01.webp"
            }
          ]
        },
        {
          i: "CHR-0389",
          n: "Twain Burr",
          k: [
            [
              "Twain Burr",
              1
            ],
            [
              "Twain",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/27/Twain_Burr.jpg/revision/latest/scale-to-width-down/240?cb=20250411153822",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.36,
              a: 0,
              f: "CHR-0389_01.webp"
            }
          ]
        },
        {
          i: "CHR-0390",
          n: "T’laya",
          k: [
            [
              "T’laya",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0391",
          n: "Udon Plainsrunner",
          k: [
            [
              "Udon Plainsrunner",
              1
            ],
            [
              "Udon",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0392",
          n: "Ulric",
          k: [
            [
              "Ulric",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/4/41/Ulric.jpg/revision/latest/scale-to-width-down/240?cb=20250226143616",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.6,
              a: 0,
              f: "CHR-0392_01.webp"
            }
          ]
        },
        {
          i: "CHR-0393",
          n: "Ulrike",
          k: [
            [
              "Ulrike",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/4/4c/Ulrike.png/revision/latest/scale-to-width-down/240?cb=20230628022358",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.383,
              a: 0,
              f: "CHR-0393_01.webp"
            }
          ]
        },
        {
          i: "CHR-0394",
          n: "Uriel Frost",
          k: [
            [
              "Uriel Frost",
              1
            ],
            [
              "Uriel",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0395",
          n: "Urien",
          k: [
            [
              "Urien",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0396",
          n: "Uto",
          k: [
            [
              "Uto",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/26/Uto.jpg/revision/latest/scale-to-width-down/240?cb=20210903211310",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              a: 0,
              f: "CHR-0396_01.webp"
            }
          ]
        },
        {
          i: "CHR-0397",
          n: "Vajrakor",
          k: [
            [
              "Vajrakor",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0398",
          n: "Valen Ramseyer",
          k: [
            [
              "Valen Ramseyer",
              1
            ],
            [
              "Valen",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0399",
          n: "Valeska",
          k: [
            [
              "Valeska",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/b9/Wraith_Valeska.png/revision/latest/scale-to-width-down/240?cb=20230628022810",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.12,
              a: 0,
              f: "CHR-0399_01.webp"
            }
          ]
        },
        {
          i: "CHR-0400",
          n: "Vanesy Glory",
          k: [
            [
              "Vanesy Glory",
              1
            ],
            [
              "Vanesy",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/2/2c/Glory.png/revision/latest/scale-to-width-down/240?cb=20210319222731",
              c: [
                0.5,
                0.09,
                0.45
              ],
              r: 2.42,
              a: 0,
              f: "CHR-0400_01.webp"
            }
          ]
        },
        {
          i: "CHR-0401",
          n: "Varay Aurae",
          k: [
            [
              "General Varay",
              1
            ],
            [
              "Varay Aurae",
              1
            ],
            [
              "Varay",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/b/bb/Varay_Aurae_Profile.png/revision/latest/scale-to-width-down/240?cb=20210703031910",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.087,
              a: 0,
              f: "CHR-0401_01.webp"
            }
          ]
        },
        {
          i: "CHR-0402",
          n: "Varg",
          k: [
            [
              "Varg",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0403",
          n: "Vedict",
          k: [
            [
              "Vedict",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0404",
          n: "Vera Warbridge",
          k: [
            [
              "Vera Warbridge",
              1
            ],
            [
              "Vera",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0405",
          n: "Verhun",
          k: [
            [
              "Verhun",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0406",
          n: "Vernett",
          k: [
            [
              "Vernett",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/e/e0/Vernett.jpeg/revision/latest/scale-to-width-down/240?cb=20260813212407",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.39,
              a: 0,
              f: "CHR-0406_01.webp"
            }
          ]
        },
        {
          i: "CHR-0407",
          n: "Veruhn Eccleiah",
          k: [
            [
              "Veruhn Eccleiah",
              1
            ],
            [
              "Veruhn",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0408",
          n: "Vesta Lambert",
          k: [
            [
              "Vesta Lambert",
              1
            ],
            [
              "Vesta",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0409",
          n: "Viessa",
          k: [
            [
              "Viessa",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/c4/Viessa.webp/revision/latest/scale-to-width-down/240?cb=20230721061909",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.78,
              a: 0,
              f: "CHR-0409_01.webp"
            }
          ]
        },
        {
          i: "CHR-0410",
          n: "Vincent Helstea",
          k: [
            [
              "Vincent Helstea",
              1
            ],
            [
              "Vincent",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/f1/Vincent.png/revision/latest/scale-to-width-down/240?cb=20200209132108",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              a: 0,
              f: "CHR-0410_01.webp"
            }
          ]
        },
        {
          i: "CHR-0411",
          n: "Vireah Inthirah",
          k: [
            [
              "Vireah Inthirah",
              1
            ],
            [
              "Vireah",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0412",
          n: "Virion Eralith",
          k: [
            [
              "Commander Virion",
              1
            ],
            [
              "Virion Eralith",
              1
            ],
            [
              "Gramps",
              1
            ],
            [
              "Virion",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/1/13/Virion_Season_1.jpeg/revision/latest/scale-to-width-down/240?cb=20231024163253",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1.083,
              l: "Season 1",
              a: 0,
              f: "CHR-0412_01.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/3/30/Virion.png/revision/latest/scale-to-width-down/240?cb=20200209074337",
              c: [
                0.5,
                0.45,
                1
              ],
              r: 1,
              l: "Season 2",
              a: 15,
              f: "CHR-0412_02.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/6b/VirionSeason4.jpeg/revision/latest/scale-to-width-down/240?cb=20240306155534",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.37,
              l: "Season 4",
              a: 43,
              f: "CHR-0412_03.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/5/56/Virion_Season_5.jpeg/revision/latest/scale-to-width-down/240?cb=20231024163653",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.247,
              l: "Season 5",
              a: 79,
              f: "CHR-0412_04.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/6/67/VirionEralithSeason6.jpeg/revision/latest/scale-to-width-down/240?cb=20260709190100",
              c: [
                0.5,
                0.08,
                0.3
              ],
              r: 1.543,
              l: "Commander",
              a: 139,
              f: "CHR-0412_05.webp"
            },
            {
              u: "https://static.wikia.nocookie.net/thebate/images/f/fb/Panther.jpg/revision/latest/scale-to-width-down/240?cb=20210121043648",
              c: [
                0.5,
                0.5,
                0.993
              ],
              r: 0.993,
              l: "Beast will",
              t: [
                "beast will"
              ],
              f: "CHR-0412_06.webp"
            }
          ]
        },
        {
          i: "CHR-0413",
          n: "Vlair Ambrose",
          k: [
            [
              "Vlair Ambrose",
              1
            ],
            [
              "Vlair",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/5/5c/Vlair_Ambrose_.jpg/revision/latest/scale-to-width-down/240?cb=20250411153835",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.53,
              a: 0,
              f: "CHR-0413_01.webp"
            }
          ]
        },
        {
          i: "CHR-0414",
          n: "Walter Kaenig",
          k: [
            [
              "Walter Kaenig",
              1
            ],
            [
              "Kaenig",
              1
            ],
            [
              "Walter",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0415",
          n: "Wendel",
          k: [
            [
              "Wendel",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0416",
          n: "Wess",
          k: [
            [
              "Wess",
              0
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/c/c3/Wess.png/revision/latest/scale-to-width-down/240?cb=20260730232028",
              c: [
                0.5,
                0.25,
                0.8
              ],
              r: 1.453,
              a: 0,
              f: "CHR-0416_01.webp"
            }
          ]
        },
        {
          i: "CHR-0417",
          n: "Windsom",
          k: [
            [
              "Windsom",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/a/a5/Windsom.png/revision/latest/scale-to-width-down/240?cb=20211016110505",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.503,
              a: 0,
              f: "CHR-0417_01.webp"
            }
          ]
        },
        {
          i: "CHR-0418",
          n: "Wolfrum Redwater",
          k: [
            [
              "Wolfrum Redwater",
              1
            ],
            [
              "Wolfrum",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0419",
          n: "Wrastor",
          k: [
            [
              "Wrastor",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0420",
          n: "Wren Kain IV",
          k: [
            [
              "Wren Kain IV",
              1
            ],
            [
              "Wren Kain",
              1
            ],
            [
              "Wren",
              1
            ]
          ],
          p: [
            {
              u: "https://static.wikia.nocookie.net/thebate/images/a/a8/WrenKainIV.png/revision/latest/scale-to-width-down/240?cb=20220924042519",
              c: [
                0.5,
                0.14,
                0.6
              ],
              r: 1.51,
              a: 0,
              f: "CHR-0420_01.webp"
            }
          ]
        },
        {
          i: "CHR-0421",
          n: "Yanick Farshore",
          k: [
            [
              "Yanick Farshore",
              1
            ],
            [
              "Yanick",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0422",
          n: "Yannick",
          k: [
            [
              "Yannick",
              0
            ]
          ],
          p: []
        },
        {
          i: "CHR-0423",
          n: "Zachian Exeter",
          k: [
            [
              "Zachian Exeter",
              1
            ],
            [
              "Zachian",
              1
            ]
          ],
          p: []
        },
        {
          i: "CHR-0424",
          n: "Zelyna",
          k: [
            [
              "Zelyna",
              1
            ]
          ],
          p: []
        }
      ],
      vols: {
        8: [
          [
            254,
            "Hello Darkness"
          ],
          [
            255,
            "The Next Message"
          ],
          [
            256,
            "Resolve"
          ],
          [
            257,
            "Left Behind"
          ],
          [
            258,
            "A Healthy Appetite"
          ],
          [
            259,
            "Round Two"
          ],
          [
            260,
            "Victory"
          ],
          [
            261,
            "The Core"
          ],
          [
            262,
            "Forbidden Fruit"
          ],
          [
            263,
            "Law of the Wild"
          ],
          [
            264,
            "Mother Lode"
          ],
          [
            265,
            "Purge"
          ],
          [
            266,
            "A Quiet Strength"
          ],
          [
            267,
            "The Bridge"
          ],
          [
            268,
            "The Platform"
          ],
          [
            269,
            "Cornered"
          ],
          [
            270,
            "Branch of Destruction"
          ],
          [
            271,
            "First Ascent"
          ],
          [
            272,
            "On Guard"
          ],
          [
            273,
            "Justification"
          ],
          [
            274,
            "Trading Knowledge"
          ],
          [
            275,
            "More Than a Weapon"
          ],
          [
            276,
            "Descent"
          ],
          [
            277,
            "Back to Basics"
          ],
          [
            278,
            "Your Name"
          ],
          [
            279,
            "Being of Aether"
          ],
          [
            280,
            "The Crystal"
          ],
          [
            281,
            "Maerin"
          ],
          [
            282,
            "Blood of the Ancients"
          ],
          [
            283,
            "The Town Chief"
          ],
          [
            284,
            "Bow’s Blight"
          ],
          [
            285,
            "One Step Forward"
          ],
          [
            286,
            "Price to Pay"
          ],
          [
            287,
            "The Day of Bestowment"
          ],
          [
            288,
            "A Social Gathering"
          ],
          [
            289,
            "The Catch"
          ],
          [
            290,
            "Once in a Lifetime"
          ],
          [
            291,
            "Deep Dive"
          ],
          [
            292,
            "A Mutually Beneficial Partnership"
          ],
          [
            293,
            "Blending In"
          ],
          [
            294,
            "Ascension 101"
          ],
          [
            295,
            "How to Survive"
          ],
          [
            296,
            "Familial Ascent"
          ],
          [
            297,
            "Full Circle"
          ],
          [
            298,
            "Familiar Faces"
          ],
          [
            299,
            "Fighting Back"
          ],
          [
            300,
            "The Mirror Room"
          ],
          [
            301,
            "More to Do"
          ],
          [
            302,
            "Telling Tales"
          ],
          [
            303,
            "Missing Pieces"
          ],
          [
            304,
            "Devil's Deal"
          ],
          [
            305,
            "The Faintest Hope"
          ],
          [
            306,
            "Following His Footsteps"
          ],
          [
            307,
            "God Rune"
          ],
          [
            308,
            "Unmasked"
          ],
          [
            309,
            "To Kill or Not to Kill"
          ],
          [
            310,
            "Tracks"
          ],
          [
            311,
            "Victory"
          ],
          [
            312,
            "Feathers in Snow"
          ],
          [
            313,
            "The Four Clans"
          ],
          [
            314,
            "Cost Revealed"
          ],
          [
            315,
            "Uncertain Truths"
          ],
          [
            316,
            "God Step"
          ],
          [
            317,
            "The Mountain"
          ],
          [
            318,
            "Shared Memories"
          ],
          [
            319,
            "Parting"
          ],
          [
            320,
            "The Wild Things"
          ],
          [
            321,
            "Out of Place"
          ],
          [
            322,
            "Festive Tension"
          ],
          [
            323,
            "Misdirection"
          ],
          [
            324,
            "Without Return"
          ],
          [
            325,
            "Intervention"
          ]
        ],
        9: [
          [
            322,
            "Echoes and Accusations"
          ],
          [
            323,
            "Imprisoned"
          ],
          [
            324,
            "Blood Ties"
          ],
          [
            325,
            "Painless"
          ],
          [
            326,
            "Backlash"
          ],
          [
            327,
            "Enough For Now"
          ],
          [
            328,
            "Face to Face"
          ],
          [
            329,
            "A Plea for Help"
          ],
          [
            330,
            "The High Hall"
          ],
          [
            331,
            "The Trial"
          ],
          [
            332,
            "Broken Chains"
          ],
          [
            333,
            "A Shame"
          ],
          [
            334,
            "Last Mercy"
          ],
          [
            335,
            "Haunting Peace"
          ],
          [
            336,
            "Protection"
          ],
          [
            337,
            "Layers"
          ],
          [
            338,
            "A Weapon Against Him"
          ],
          [
            339,
            "The Central Dominion"
          ],
          [
            340,
            "Burden and Stakes"
          ],
          [
            341,
            "Ash and Dust"
          ],
          [
            342,
            "Duality"
          ],
          [
            343,
            "Professor Princess"
          ],
          [
            344,
            "Eyes Locked"
          ],
          [
            345,
            "Socialite"
          ],
          [
            346,
            "A Dim Spark"
          ],
          [
            347,
            "A Stroll With Gods"
          ],
          [
            348,
            "Melee Enhancement Tactics"
          ],
          [
            349,
            "Hope and Lies"
          ],
          [
            350,
            "Colleagues"
          ],
          [
            351,
            "Minimally Catastrophic"
          ],
          [
            352,
            "Relic, Revived"
          ],
          [
            353,
            "Paradigm Shift"
          ],
          [
            354,
            "Somewhat Teaching"
          ],
          [
            355,
            "Just His Name"
          ],
          [
            356,
            "Closure"
          ],
          [
            357,
            "Blood Relic"
          ],
          [
            358,
            "Blood Relic II"
          ],
          [
            359,
            "Potentials"
          ],
          [
            360,
            "Blood Relic III"
          ],
          [
            361,
            "The Second Ruin"
          ],
          [
            362,
            "Fate Intertwined"
          ],
          [
            363,
            "Results and Attention"
          ],
          [
            364,
            "Planting Seeds"
          ],
          [
            365,
            "Unfinished Grudges"
          ],
          [
            366,
            "Unmerciful Promise"
          ],
          [
            367,
            "The Victoriad"
          ],
          [
            368,
            "The Victoriad II"
          ],
          [
            369,
            "The Victoriad III"
          ],
          [
            370,
            "A Brief Reprieve"
          ],
          [
            371,
            "The Victoriad IV"
          ],
          [
            372,
            "Unsanctioned"
          ],
          [
            373,
            "The Victoriad Ends"
          ],
          [
            374,
            "Afterwards"
          ],
          [
            375,
            "Voices"
          ],
          [
            376,
            "Choices"
          ],
          [
            377,
            "Time to Go"
          ],
          [
            378,
            "Last Stand"
          ],
          [
            379,
            "Right Place, Right Time"
          ],
          [
            380,
            "A Void Beyond"
          ]
        ],
        10: [
          [
            322,
            "Echoes and Accusations"
          ],
          [
            323,
            "Imprisoned"
          ],
          [
            324,
            "Blood Ties"
          ],
          [
            325,
            "Painless"
          ],
          [
            326,
            "Backlash"
          ],
          [
            327,
            "Enough For Now"
          ],
          [
            328,
            "Face to Face"
          ],
          [
            329,
            "A Plea for Help"
          ],
          [
            330,
            "The High Hall"
          ],
          [
            331,
            "The Trial"
          ],
          [
            332,
            "Broken Chains"
          ],
          [
            333,
            "A Shame"
          ],
          [
            334,
            "Last Mercy"
          ],
          [
            335,
            "Haunting Peace"
          ],
          [
            336,
            "Protection"
          ],
          [
            337,
            "Layers"
          ],
          [
            338,
            "A Weapon Against Him"
          ],
          [
            339,
            "The Central Dominion"
          ],
          [
            340,
            "Burden and Stakes"
          ],
          [
            341,
            "Ash and Dust"
          ],
          [
            342,
            "Duality"
          ],
          [
            343,
            "Professor Princess"
          ],
          [
            344,
            "Eyes Locked"
          ],
          [
            345,
            "Socialite"
          ],
          [
            346,
            "A Dim Spark"
          ],
          [
            347,
            "A Stroll With Gods"
          ],
          [
            348,
            "Melee Enhancement Tactics"
          ],
          [
            349,
            "Hope and Lies"
          ],
          [
            350,
            "Colleagues"
          ],
          [
            351,
            "Minimally Catastrophic"
          ],
          [
            352,
            "Relic, Revived"
          ],
          [
            353,
            "Paradigm Shift"
          ],
          [
            354,
            "Somewhat Teaching"
          ],
          [
            355,
            "Just His Name"
          ],
          [
            356,
            "Closure"
          ],
          [
            357,
            "Blood Relic"
          ],
          [
            358,
            "Blood Relic II"
          ],
          [
            359,
            "Potentials"
          ],
          [
            360,
            "Blood Relic III"
          ],
          [
            361,
            "The Second Ruin"
          ],
          [
            362,
            "Fate Intertwined"
          ],
          [
            363,
            "Results and Attention"
          ],
          [
            364,
            "Planting Seeds"
          ],
          [
            365,
            "Unfinished Grudges"
          ],
          [
            366,
            "Unmerciful Promise"
          ],
          [
            367,
            "The Victoriad"
          ],
          [
            368,
            "The Victoriad II"
          ],
          [
            369,
            "The Victoriad III"
          ],
          [
            370,
            "A Brief Reprieve"
          ],
          [
            371,
            "The Victoriad IV"
          ],
          [
            372,
            "Unsanctioned"
          ],
          [
            373,
            "The Victoriad Ends"
          ],
          [
            374,
            "Afterwards"
          ],
          [
            375,
            "Voices"
          ],
          [
            376,
            "Choices"
          ],
          [
            377,
            "Time to Go"
          ],
          [
            378,
            "Last Stand"
          ],
          [
            379,
            "Right Place, Right Time"
          ],
          [
            380,
            "A Void Beyond"
          ]
        ],
        12: [
          [
            1,
            "What was Lost"
          ],
          [
            2,
            "Grounded"
          ],
          [
            3,
            "Renegotiation"
          ],
          [
            4,
            "Hell of a Time"
          ],
          [
            5,
            "Contingencies"
          ],
          [
            6,
            "A Great Gathering"
          ],
          [
            7,
            "Nor a Gift"
          ],
          [
            8,
            "The Promise"
          ],
          [
            9,
            "Homecoming"
          ],
          [
            10,
            "Amateurs"
          ],
          [
            11,
            "For The Days To Come"
          ],
          [
            12,
            "An Icy Fist"
          ],
          [
            13,
            "Us Lessers"
          ],
          [
            14,
            "Trust"
          ],
          [
            15,
            "To Be Ready"
          ],
          [
            16,
            "A Call For Aid"
          ],
          [
            17,
            "Firm and Lasting Alliances"
          ],
          [
            18,
            "Long Held Tradition"
          ],
          [
            19,
            "Restless"
          ],
          [
            20,
            "Green in the Gray"
          ],
          [
            21,
            "Aftershocks"
          ],
          [
            22,
            "The Baying of Hounds"
          ],
          [
            23,
            "Echoes of the Fallen"
          ],
          [
            24,
            "People of Alacrya"
          ],
          [
            25,
            "Upper Hand"
          ],
          [
            26,
            "My High Sovereign"
          ],
          [
            27,
            "Curtain Fall"
          ],
          [
            28,
            "Wounded"
          ],
          [
            29,
            "Folded Space"
          ],
          [
            30,
            "Ensuring Justice"
          ],
          [
            31,
            "Growing Urgency"
          ],
          [
            32,
            "Atop Their Bones"
          ],
          [
            33,
            "Crystalline Curtain"
          ],
          [
            34,
            "Ever His Humble Servant"
          ],
          [
            35,
            "Ever His Humble Servant II"
          ],
          [
            36,
            "At the Edge of Nothing"
          ],
          [
            37,
            "At the Edge of Nothing II"
          ],
          [
            38,
            "A Soldier, a Shield"
          ],
          [
            39,
            "Games"
          ],
          [
            40,
            "Unflinching"
          ],
          [
            41,
            "Peace In Your Own"
          ],
          [
            42,
            "Irreversible"
          ],
          [
            43,
            "The Fall of Epheotus"
          ],
          [
            44,
            "The Rise of the Relictombs"
          ],
          [
            45,
            "The Whims of Fate"
          ],
          [
            46,
            "Unprecedented Times"
          ],
          [
            47,
            "Celebrations and Revelations"
          ],
          [
            48,
            "A Wisp of Aether"
          ],
          [
            49,
            "The Beginning After the End"
          ]
        ],
        1: [
          [
            0,
            "Prologue"
          ],
          [
            1,
            "The Light at the End of the Tunnel"
          ],
          [
            2,
            "The Encyclopedia of Mana Manipulation"
          ],
          [
            3,
            "Head Start"
          ],
          [
            4,
            "My Life Now"
          ],
          [
            5,
            "Let the Journey Begin"
          ],
          [
            6,
            "Up the Mountain"
          ],
          [
            7,
            "How I Wished"
          ],
          [
            8,
            "Questions"
          ],
          [
            9,
            "Ones Held Dear"
          ],
          [
            10,
            "Road Ahead"
          ],
          [
            11,
            "To and Fro"
          ],
          [
            12,
            "Meeting"
          ],
          [
            13,
            "Q & A"
          ],
          [
            14,
            "What’s to Come"
          ],
          [
            15,
            "Next Step"
          ],
          [
            16,
            "Companion"
          ],
          [
            17,
            "Family"
          ],
          [
            18,
            "Peaceful"
          ],
          [
            19,
            "Proclamation"
          ],
          [
            20,
            "Everybody Wins"
          ],
          [
            21,
            "For Them"
          ]
        ],
        2: [
          [
            22,
            "Royalty"
          ],
          [
            23,
            "Auction"
          ],
          [
            24,
            "Aftermath"
          ],
          [
            25,
            "Partners in Crime"
          ],
          [
            26,
            "Worth Fighting For"
          ],
          [
            27,
            "Examination"
          ],
          [
            28,
            "Changes in Dicathen"
          ],
          [
            29,
            "Sword and Body"
          ],
          [
            30,
            "Last Leg"
          ],
          [
            31,
            "Dire Tombs"
          ],
          [
            32,
            "Dire Tombs II"
          ],
          [
            33,
            "Dire Tombs III"
          ],
          [
            34,
            "Rash Actions and Limits"
          ],
          [
            35,
            "Precautions"
          ],
          [
            36,
            "A Son, Brother, and Friend"
          ],
          [
            37,
            "In the Meantime"
          ],
          [
            38,
            "Introspection"
          ],
          [
            39,
            "New Winds"
          ],
          [
            40,
            "I’m Not That Nice"
          ],
          [
            41,
            "A Ball"
          ],
          [
            42,
            "A Ball II"
          ]
        ],
        3: [
          [
            43,
            "Xyrus Academy"
          ],
          [
            44,
            "You Dare?"
          ],
          [
            45,
            "Not Quite as Planned"
          ],
          [
            46,
            "Wiser than the Wise"
          ],
          [
            47,
            "Attention"
          ],
          [
            48,
            "Reminisce"
          ],
          [
            49,
            "Disciplinary Committee"
          ],
          [
            50,
            "Classes and Professors"
          ],
          [
            51,
            "Classes and Professors II"
          ],
          [
            52,
            "Classes and Professors III"
          ],
          [
            53,
            "It’s a Pleasure"
          ],
          [
            54,
            "Match Start"
          ],
          [
            55,
            "This is Going to Hurt"
          ],
          [
            56,
            "Family Gathering"
          ],
          [
            57,
            "Feelings and Old Memories"
          ],
          [
            58,
            "First Day on the Job"
          ],
          [
            59,
            "Confrontation"
          ],
          [
            60,
            "Romantic Idiot"
          ],
          [
            61,
            "My Team"
          ],
          [
            62,
            "Baby Steps"
          ],
          [
            63,
            "Field Trip"
          ],
          [
            64,
            "Widow’s Crypt"
          ],
          [
            65,
            "Widow’s Crypt II"
          ],
          [
            66,
            "Widow’s Crypt III"
          ],
          [
            67,
            "Widow’s Crypt IV"
          ],
          [
            68,
            "Widow’s Crypt V"
          ]
        ],
        4: [
          [
            69,
            "An Unfamiliar Burden"
          ],
          [
            70,
            "Course of Breakthrough"
          ],
          [
            71,
            "A Confusing Day"
          ],
          [
            72,
            "One Fallen"
          ],
          [
            73,
            "A Will’s Last Breath"
          ],
          [
            74,
            "Order of Power"
          ],
          [
            75,
            "Manifest Destinies"
          ],
          [
            76,
            "Good to See You"
          ],
          [
            77,
            "Allies?"
          ],
          [
            78,
            "Meanwhile"
          ],
          [
            79,
            "Meanwhile II"
          ],
          [
            80,
            "Meanwhile III"
          ],
          [
            81,
            "At Last"
          ],
          [
            82,
            "Benefactor"
          ],
          [
            83,
            "A Greater Scale"
          ],
          [
            84,
            "Lineage"
          ],
          [
            85,
            "Elven Kingdom"
          ],
          [
            86,
            "Winding Down"
          ],
          [
            87,
            "A Will’s Unwillingness"
          ],
          [
            88,
            "A Stroll"
          ],
          [
            89,
            "A Cursed Blessing"
          ],
          [
            90,
            "The Start"
          ],
          [
            91,
            "Collapse of Xyrus"
          ],
          [
            92,
            "Bird’s Cage"
          ],
          [
            93,
            "Chosen Ones"
          ],
          [
            94,
            "Arrival"
          ],
          [
            95,
            "The Calm Before"
          ],
          [
            96,
            "The Storm"
          ],
          [
            97,
            "Outcome"
          ]
        ],
        5: [
          [
            98,
            "Floating Castle"
          ],
          [
            99,
            "Fellow Captive"
          ],
          [
            100,
            "Intentions"
          ],
          [
            101,
            "Visitors"
          ],
          [
            102,
            "Chess Pieces"
          ],
          [
            103,
            "Peculiar Congregation"
          ],
          [
            104,
            "The Great Eight"
          ],
          [
            105,
            "When Ignorance is Bliss"
          ],
          [
            106,
            "Logic’s Biggest Foe"
          ],
          [
            107,
            "A Grudging Tolerance"
          ],
          [
            108,
            "Ones Closest To Gods"
          ],
          [
            109,
            "Snail’s Pace"
          ],
          [
            110,
            "The Lost Art"
          ],
          [
            111,
            "Good Night"
          ],
          [
            112,
            "Newfound Goal"
          ],
          [
            113,
            "To Hunt a Prey"
          ],
          [
            114,
            "Workings of a Single Step"
          ],
          [
            115,
            "Predator’s Domain"
          ],
          [
            116,
            "What Lay Within"
          ],
          [
            117,
            "Steps Forward and Back"
          ],
          [
            118,
            "The Glass of Water"
          ],
          [
            119,
            "Bearer of Grim News"
          ],
          [
            120,
            "Opportunities to Learn"
          ],
          [
            121,
            "The Last Mentor"
          ],
          [
            122,
            "Wren Kain IV"
          ],
          [
            123,
            "Battles in Various Scenarios"
          ],
          [
            124,
            "Preparations"
          ],
          [
            125,
            "The Calm of War"
          ],
          [
            126,
            "Calm of War II"
          ],
          [
            127,
            "Washed Up Omen"
          ],
          [
            128,
            "Necessary Resolve"
          ],
          [
            129,
            "Concealed Burdens"
          ],
          [
            130,
            "From Princess to Soldier"
          ],
          [
            131,
            "Reunion"
          ],
          [
            132,
            "Drawing Closer"
          ],
          [
            133,
            "Beyond the Door"
          ],
          [
            134,
            "His Return"
          ],
          [
            135,
            "A Warrior’s Maiden Heart"
          ],
          [
            136,
            "As Quickly as He had Appeared"
          ],
          [
            137,
            "Arrival"
          ],
          [
            138,
            "To Right My Wrong"
          ]
        ],
        6: [
          [
            139,
            "Warring Premonitions"
          ],
          [
            140,
            "Ultimatum"
          ],
          [
            141,
            "What War Means For Everyone"
          ],
          [
            142,
            "Unexpectedly"
          ],
          [
            143,
            "Numbers Behind Age"
          ],
          [
            144,
            "Invaluable Allies"
          ],
          [
            145,
            "From The Balcony"
          ],
          [
            146,
            "Speech and Statement"
          ],
          [
            147,
            "Role"
          ],
          [
            148,
            "First Assignment"
          ],
          [
            149,
            "A Simple Cook"
          ],
          [
            150,
            "Rumination"
          ],
          [
            151,
            "Morning After"
          ],
          [
            152,
            "Way of Magic"
          ],
          [
            153,
            "A Normal Soldier"
          ],
          [
            154,
            "Changing Tides"
          ],
          [
            155,
            "Why I’m Here"
          ],
          [
            156,
            "A Lance’s Battle"
          ],
          [
            157,
            "Pinnacle’s Height"
          ],
          [
            158,
            "Covert"
          ],
          [
            159,
            "Down Within"
          ],
          [
            160,
            "Healing Procedure"
          ],
          [
            161,
            "Why Are You Crying?"
          ],
          [
            162,
            "Intermission"
          ],
          [
            163,
            "From Lance to Brother"
          ],
          [
            164,
            "Old Face"
          ],
          [
            165,
            "Center of Attention"
          ],
          [
            166,
            "Meaning"
          ],
          [
            167,
            "The Confidence To"
          ],
          [
            168,
            "View from the Sky"
          ],
          [
            169,
            "A Dwarven Night"
          ],
          [
            170,
            "Old Roots"
          ],
          [
            171,
            "Inside the Tavern"
          ],
          [
            172,
            "Inside the Tavern II"
          ],
          [
            173,
            "Conducting Business"
          ],
          [
            174,
            "Mother Earth's Embrace"
          ],
          [
            175,
            "Appeared"
          ],
          [
            176,
            "The First Scythe"
          ],
          [
            177,
            "Greying Glimpse"
          ],
          [
            178,
            "Strategic Conduct"
          ],
          [
            179,
            "Landship"
          ],
          [
            180,
            "Alacryan Glimpse"
          ],
          [
            181,
            "Gadgets and Magic"
          ],
          [
            182,
            "Elders’ Assessment"
          ],
          [
            183,
            "Measuring Magic"
          ],
          [
            184,
            "Aspect of Unpredictability"
          ],
          [
            185,
            "Guest Teacher"
          ],
          [
            186,
            "Beauty in Magic"
          ],
          [
            187,
            "Offensive Mindset"
          ],
          [
            188,
            "Dragon Steps"
          ],
          [
            189,
            "Inside the Vault"
          ],
          [
            190,
            "Solitary Mindframe"
          ],
          [
            191,
            "Magical Percentile"
          ],
          [
            192,
            "Eat, Drink, Be Merry"
          ],
          [
            193,
            "Broken Seal"
          ],
          [
            194,
            "Man Behind the Veil"
          ]
        ],
        7: [
          [
            195,
            "Next Stage"
          ],
          [
            196,
            "Questioning"
          ],
          [
            197,
            "Torn"
          ],
          [
            198,
            "A City Within"
          ],
          [
            199,
            "Return"
          ],
          [
            200,
            "Responsibilities"
          ],
          [
            201,
            "Allocation"
          ],
          [
            202,
            "Traitor's Request"
          ],
          [
            203,
            "A Poem"
          ],
          [
            204,
            "Enemy Territory"
          ],
          [
            205,
            "Lost Words"
          ],
          [
            206,
            "Brother’s Consent"
          ],
          [
            207,
            "Coordination"
          ],
          [
            208,
            "Enemy Territory II"
          ],
          [
            209,
            "Deployed"
          ],
          [
            210,
            "Awaiting the Horde"
          ],
          [
            211,
            "Awaiting the Horde II"
          ],
          [
            212,
            "A Promise"
          ],
          [
            213,
            "Enemy Territory III"
          ],
          [
            214,
            "Welcoming Gift"
          ],
          [
            215,
            "Two Versus an Army"
          ],
          [
            216,
            "Battlefield"
          ],
          [
            217,
            "Decisions Made"
          ],
          [
            218,
            "From Leader to Soldier"
          ],
          [
            219,
            "Army Approaching"
          ],
          [
            220,
            "The Weight of a Choice"
          ],
          [
            221,
            "Backtrack"
          ],
          [
            222,
            "Dim Tunnels"
          ],
          [
            223,
            "Future’s First Step"
          ],
          [
            224,
            "In Her Element"
          ],
          [
            225,
            "Dim Tunnels II"
          ],
          [
            226,
            "Carried Back"
          ],
          [
            227,
            "Shared Affliction"
          ],
          [
            228,
            "Punishable Actions"
          ],
          [
            229,
            "Above Limitations"
          ],
          [
            230,
            "Anchor"
          ],
          [
            231,
            "Field of White"
          ],
          [
            232,
            "Resounding Horns"
          ],
          [
            233,
            "Dim Tunnels III"
          ],
          [
            234,
            "Following Orders"
          ],
          [
            235,
            "Tainted Blood"
          ],
          [
            236,
            "Treason"
          ],
          [
            237,
            "Dim Tunnels IV"
          ],
          [
            238,
            "Remembrance"
          ],
          [
            239,
            "Wavering Pillar"
          ],
          [
            240,
            "Darkening Grey"
          ],
          [
            241,
            "Expired Arrangement"
          ],
          [
            242,
            "Hidden in Sand"
          ],
          [
            243,
            "Passage of Time"
          ],
          [
            244,
            "Reconciliation"
          ],
          [
            245,
            "Hope and Trust"
          ],
          [
            246,
            "Two Loves"
          ],
          [
            247,
            "On the Surface"
          ],
          [
            248,
            "Day of Rebirth"
          ],
          [
            249,
            "Walking Catastrophe"
          ],
          [
            250,
            "Dear Old Friend"
          ],
          [
            251,
            "Not Alone"
          ],
          [
            252,
            "His Name"
          ],
          [
            253,
            "Gone"
          ]
        ],
        11: [
          [
            1,
            "Opposition"
          ],
          [
            2,
            "Time"
          ],
          [
            3,
            "Overdue"
          ],
          [
            4,
            "Respect and Regards"
          ],
          [
            5,
            "Fellowship Forged"
          ],
          [
            6,
            "Entourage"
          ],
          [
            7,
            "Obscured"
          ],
          [
            8,
            "Scales of Understanding"
          ],
          [
            9,
            "A Broken Path"
          ],
          [
            10,
            "Holding Ground"
          ],
          [
            11,
            "A Loose Idea"
          ],
          [
            12,
            "The Message"
          ],
          [
            13,
            "A Snapped Thread"
          ],
          [
            14,
            "Horns of Exeges"
          ],
          [
            15,
            "A Sword Struck"
          ],
          [
            16,
            "The Truth of Power"
          ],
          [
            17,
            "Scarred"
          ],
          [
            18,
            "A Certain State in Time"
          ],
          [
            19,
            "A Cage Opened"
          ],
          [
            20,
            "Ripple in Timeline"
          ],
          [
            21,
            "A Silent and Unmoving Conflict"
          ],
          [
            22,
            "An Impossible Sight"
          ],
          [
            23,
            "Changes"
          ],
          [
            24,
            "Changes II"
          ],
          [
            25,
            "Amongst the Fallen"
          ],
          [
            26,
            "Amongst the Fallen II"
          ],
          [
            27,
            "Amongst the Fallen III"
          ],
          [
            28,
            "Equivalent Exchange"
          ],
          [
            29,
            "Remembrance"
          ],
          [
            30,
            "Collisions"
          ],
          [
            31,
            "Lady Dawn's Child"
          ],
          [
            32,
            "King’s Gambit"
          ],
          [
            33,
            "Abandoned"
          ],
          [
            34,
            "Not Without Cost"
          ],
          [
            35,
            "A Plan in Many Parts"
          ],
          [
            36,
            "A Cage of Light"
          ],
          [
            37,
            "The Order"
          ],
          [
            38,
            "Like a Summer Storm"
          ],
          [
            39,
            "Words Almost Said"
          ],
          [
            40,
            "Divergence"
          ],
          [
            41,
            "Manaless"
          ],
          [
            42,
            "Hunted"
          ],
          [
            43,
            "Caught"
          ],
          [
            44,
            "Falling into Place"
          ],
          [
            45,
            "Reckoning"
          ],
          [
            46,
            "Beckoning Fates"
          ],
          [
            47,
            "Cracks in the Ice"
          ],
          [
            48,
            "Transcendence"
          ],
          [
            49,
            "Ji-ae"
          ],
          [
            50,
            "Ascension"
          ],
          [
            51,
            "Horizon’s Edge"
          ],
          [
            52,
            "One Last Word"
          ],
          [
            53,
            "Providence"
          ]
        ]
      },
      arcs: {
        "01": 0,
        "02": 22,
        "03": 43,
        "04": 69,
        "05": 98,
        "06": 139,
        "07": 167,
        "08": 195,
        "09": 230,
        10: 254,
        11: 288,
        12: 322,
        13: 357,
        14: 381,
        15: 408,
        16: 434,
        17: 464
      },
      phases: {
        "00": 0,
        "01": 22,
        "02": 139,
        "03": 254,
        "04": 381,
        "05": 434
      }
    };
    function createLocator(INDEX) {
      let byId = /* @__PURE__ */ new Map();
      for (let l of INDEX.locs) byId.set(l.i, l);
      let norm = (s) => String(s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[‘’ʼ`´]/g, "'").replace(/[‐-―]/g, "-").toLowerCase().replace(/\s+/g, " ").trim(), esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), kws = [];
      for (let l of INDEX.locs) for (let [k, strong] of l.k)
        kws.push({ k, strong: !!strong, loc: l, re: new RegExp("(?<![a-z0-9])" + esc(k) + "(?![a-z0-9])") });
      kws.sort((a, b) => b.k.length - a.k.length);
      let ancestors = (l) => {
        let out = [], p = l && l.p, seen = /* @__PURE__ */ new Set();
        for (; p && byId.has(p) && !seen.has(p); ) {
          seen.add(p);
          let a = byId.get(p);
          out.push(a), p = a.p;
        }
        return out;
      };
      function placeLine(text) {
        let t = String(text || ""), m = t.match(/^[ \t>*_]*[◆♦❖]️?[ \t]*(.+)$/m);
        return m ? m[1].trim() : (m = t.match(/^[ \t>*_]*(?:location|place|where)[ \t]*[:\-][ \t]*(.+)$/im), m ? m[1].trim() : null);
      }
      function segments(line) {
        return line.replace(/\[(?:destroyed|occupied|late-arc canon|sparse canon)[^\]]*\]/gi, " ").split(/\s*(?:→|->|=>|»|>|\||;|\(|\)|\[|\]|\+)\s*/).map(norm).filter(Boolean);
      }
      function bestIn(segs) {
        let hits = [];
        if (segs.forEach((seg, depth) => {
          for (let kw of kws) kw.re.test(seg) && hits.push({ loc: kw.loc, depth, kw: kw.k, strong: kw.strong, exact: seg === kw.k });
        }), !hits.length) return null;
        let matched = new Set(hits.map((h) => h.loc.i)), best = null;
        for (let h of hits) {
          let ctx = ancestors(h.loc).filter((a) => matched.has(a.i)).length;
          if (!h.strong && !h.exact && ctx === 0) continue;
          let score = h.depth * 100 + ctx * 40 + h.kw.length + (h.strong ? 30 : 0) + (h.exact ? 15 : 0) - (h.loc.q ? 25 : 0);
          (!best || score > best.score) && (best = { ...h, ctx, score });
        }
        return best;
      }
      function commonAncestor(a, b) {
        let chainA = [a, ...ancestors(a)], idsB = new Set([b, ...ancestors(b)].map((x) => x.i));
        return chainA.find((x) => idsB.has(x.i)) || null;
      }
      function locate(text, { proseFallback = !0 } = {}) {
        let line = placeLine(text);
        if (line) {
          let tr = line.match(/in[ -]transit\s*:?\s*(.+?)\s*(?:→|->|=>|\bto\b)\s*([^\]\n]+)/i);
          if (tr) {
            let from = bestIn(segments(tr[1])), to = bestIn(segments(tr[2])), here = from && to ? commonAncestor(from.loc, to.loc) || from.loc : (from || to || {}).loc;
            if (here) return { loc: here, via: "header", line, transit: { from: from && from.loc, to: to && to.loc, fromText: tr[1].trim(), toText: tr[2].trim() } };
          }
          let b = bestIn(segments(line));
          return b ? { loc: b.loc, via: "header", line, matched: b.kw } : { loc: null, via: "header", line };
        }
        if (!proseFallback) return null;
        let t = norm(text), counts = /* @__PURE__ */ new Map();
        for (let kw of kws) if (kw.strong && kw.k.length >= 5) {
          let n = (t.match(new RegExp(kw.re.source, "g")) || []).length;
          n && counts.set(kw.loc.i, (counts.get(kw.loc.i) || 0) + n);
        }
        let best = null;
        for (let [id, n] of counts) {
          let l = byId.get(id), s = n * 10 + ancestors(l).length * 3 - (l.q ? 5 : 0);
          (!best || s > best.s) && (best = { l, s });
        }
        return best ? { loc: best.l, via: "prose", line: null } : null;
      }
      function pictures(loc, base, mineOn = !0) {
        base = base ? base.replace(/\/+$/, "") : "";
        let chain = [], seen = /* @__PURE__ */ new Set(), push = (l) => {
          l && !seen.has(l.i) && (seen.add(l.i), chain.push(l));
        };
        push(loc), loc && loc.f && push(byId.get(loc.f));
        for (let a of ancestors(loc)) push(a);
        let mine = loc && mineOn ? [{ id: loc.i, f: loc.i, r: "yours", v: "C", mine: !0, srcs: ["jpg", "png", "webp"].map((x) => TBC_ASSET("places/" + loc.i + "." + x)).filter(Boolean) }].filter((m) => m.srcs.length) : [];
        for (let owner of chain) if (owner.img && owner.img.length) {
          let list = owner.img.map((im) => ({ ...im, srcs: [TBC_ASSET("places/" + im.f), TBC_WEB() ? im.u : null].filter(Boolean) }));
          return { owner, own: owner === loc, list: mine.concat(list) };
        }
        return { owner: mine.length ? loc : null, own: !!mine.length, list: mine };
      }
      function label(l) {
        if (!l) return "";
        let n = l.n, anc = ancestors(l).map((a) => norm(a.n)), m = n.match(/^(.*?)\s*\(([^)]*)\)\s*$/);
        if (m && anc.some((a) => a.includes(norm(m[2])) || norm(m[2]).includes(a)) && (n = m[1]), n.includes(" / ")) {
          let [a, b] = n.split(" / ");
          n = norm(b).includes(norm(a)) ? b : a;
        }
        return n = n.trim(), n.charAt(0).toUpperCase() + n.slice(1);
      }
      function breadcrumb(loc) {
        return loc ? [...ancestors(loc)].reverse().concat([loc]).map(label) : [];
      }
      function search(q, limit = 12) {
        let s = norm(q);
        return s ? INDEX.locs.filter((l) => norm(l.n).includes(s) || l.k.some(([k]) => k.includes(s))).slice(0, limit) : [];
      }
      return { locate, pictures, breadcrumb, search, byId, placeLine, label, ancestors };
    }
    var LV_KEY = "tbc_lv", lvEsc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]), lvStore = {
      get(k, d) {
        try {
          let v = localStorage.getItem(LV_KEY + ":" + k);
          return v == null ? d : JSON.parse(v);
        } catch {
          return d;
        }
      },
      set(k, v) {
        try {
          localStorage.setItem(LV_KEY + ":" + k, JSON.stringify(v));
        } catch {
        }
      }
    }, LV_DEFAULTS = { base: "", strip: !0, prose: !0, maps: !0, mode: "pic", mine: !1 };
    function lvSettings() {
      return Object.assign({}, LV_DEFAULTS, lvStore.get("settings", {}));
    }
    function lvSaveSettings(s) {
      lvStore.set("settings", s);
    }
    function lvSafeBase(b) {
      return b = String(b || "").trim(), /^(https?:\/\/|\/)/i.test(b) ? b : "";
    }
    var LV_CSS = `
.tlv-panel{font-size:13px;line-height:1.4;color:var(--lumiverse-text,var(--SmartThemeBodyColor,inherit));padding:8px;display:flex;flex-direction:column;gap:8px}
.tlv-name{font-size:16px;font-weight:600;margin:0}
.tlv-crumb{opacity:.7;font-size:12px}
.tlv-frame{position:relative;border-radius:8px;overflow:hidden;background:rgba(127,127,127,.12);min-height:120px;display:flex;align-items:center;justify-content:center}
.tlv-frame img{display:block;width:100%;height:auto;max-height:60vh;object-fit:contain;cursor:zoom-in}
.tlv-empty{padding:24px 12px;text-align:center;opacity:.75}
.tlv-row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.tlv-row button,.tlv-panel button{font:inherit;padding:3px 9px;border-radius:6px;border:1px solid rgba(127,127,127,.4);background:transparent;color:inherit;cursor:pointer}
.tlv-small{font-size:11px;opacity:.7}
.tlv-panel input[type=text]{font:inherit;width:100%;box-sizing:border-box;padding:4px 6px;border-radius:6px;border:1px solid rgba(127,127,127,.4);background:transparent;color:inherit}
.tlv-results{display:flex;flex-direction:column;gap:2px;max-height:180px;overflow:auto}
.tlv-results button{text-align:left}
.tlv-panel details{border-top:1px solid rgba(127,127,127,.25);padding-top:6px}
.tlv-strip{display:flex;gap:8px;align-items:center;margin:2px 0 6px;padding:4px 6px;border-radius:8px;background:rgba(127,127,127,.10);font-size:12px;cursor:pointer;max-width:100%}
.tlv-strip img{width:44px;height:44px;object-fit:cover;border-radius:6px;flex:none}
.tlv-strip b{font-weight:600}
.tlv-strip .tlv-sub{opacity:.7}
.tlv-tabs{display:flex;gap:4px}
.tlv-tabs button{flex:1}
.tlv-tabs button.on{background:rgba(167,139,250,.22);border-color:rgba(212,175,95,.7)}
.tlv-map{position:relative;width:100%;border-radius:8px;overflow:hidden;background:#1b1a17;cursor:zoom-in;user-select:none}
.tlv-map-inner{position:absolute;inset:0;transition:transform .45s ease}
.tlv-map-inner.tlv-zoomed{transform:scale(2.6)}
.tlv-zoomed .tlv-dot{width:8px!important;height:8px!important;margin:-4px 0 0 -4px!important;border-width:1px;box-shadow:0 0 5px 1px rgba(167,139,250,.9)}
.tlv-zoomed .tlv-dot::after{inset:-4px;border-width:1px}
.tlv-zoomed .tlv-end{width:4px;height:4px;margin:-2px 0 0 -2px}
.tlv-map img{position:absolute;inset:0;width:100%;height:100%;display:block}
.tlv-map-big{cursor:default}
.tlv-map-layer{position:absolute;inset:0;pointer-events:none}
.tlv-dot{position:absolute;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:radial-gradient(circle,#fff 0 22%,#a78bfa 30% 58%,#6d28d9 70%);border:2px solid #f5d98b;box-shadow:0 0 10px 3px rgba(167,139,250,.9);animation:tlvPulse 1.6s ease-out infinite}
.tlv-map-big .tlv-dot{width:20px;height:20px;margin:-10px 0 0 -10px}
.tlv-dot::after{content:"";position:absolute;inset:-9px;border-radius:50%;border:2px solid rgba(245,217,139,.85);animation:tlvRing 1.6s ease-out infinite}
.tlv-area{position:absolute;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(167,139,250,.28),rgba(167,139,250,.08) 65%,transparent 72%);border:1px dashed rgba(245,217,139,.7)}
.tlv-end{position:absolute;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:#f5d98b;border:1px solid #6d28d9}
.tlv-route{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.tlv-route line{stroke:#f5d98b;stroke-width:.6;stroke-dasharray:1.6 1.2;vector-effect:non-scaling-stroke;stroke-width:3px}
@keyframes tlvPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}
@keyframes tlvRing{0%{transform:scale(.4);opacity:1}100%{transform:scale(1.7);opacity:0}}
.tlv-overlay{position:fixed;inset:0;top:0!important;left:0!important;width:100vw!important;height:100vh!important;height:100dvh!important;max-height:none!important;box-sizing:border-box;z-index:4000;background:rgba(5,6,12,.78);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:12px}
.tlv-ov-card{width:min(1100px,100%);max-height:calc(100dvh - 24px);box-sizing:border-box;overflow:auto;border-radius:14px;border:1px solid rgba(212,175,95,.6);background:linear-gradient(160deg,#0d1020,#151a33 55%,#1d1534);box-shadow:0 0 30px rgba(124,92,255,.35);padding:10px;color:#e6e9f5;font-size:14px}
.tlv-ov-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.tlv-ov-title{font-weight:700;letter-spacing:1px;color:#f3e6c0}
.tlv-ov-close{font-size:22px;line-height:1;border:none;background:transparent;color:#f3e6c0;cursor:pointer}
.tlv-ov-foot{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px;font-size:13px;color:#c9cfe6}
.tlv-ov-foot button{font:inherit;padding:3px 10px;border-radius:6px;border:1px solid rgba(212,175,95,.55);background:transparent;color:#f3e6c0;cursor:pointer}
.tlv-hudthumb{width:46px;height:46px;object-fit:cover;border-radius:8px;border:1px solid rgba(212,175,95,.7);box-shadow:0 0 8px rgba(124,92,255,.5);float:left;margin:0 10px 0 0}
.tlv-mapbtn{float:right;font-size:11px;letter-spacing:1px;padding:2px 9px;margin:2px 0 0 8px;border-radius:999px;border:1px solid rgba(212,175,95,.7);background:rgba(124,92,255,.18);color:#f3e6c0;cursor:pointer}
[data-tbate-hud="place"]{cursor:pointer}
[data-tbate-hud="place"]::after{content:"";display:block;clear:both}
`;
    function lvView(L, res, settings) {
      if (!res || !res.loc) return { loc: null, line: res && res.line, via: res && res.via };
      let pics = L.pictures(res.loc, lvSafeBase(settings.base), !!settings.mine);
      if (!settings.maps && pics.list.length) {
        let nonMap = pics.list.filter((p) => p.r !== "map");
        nonMap.length && (pics = { ...pics, list: nonMap });
      }
      return { loc: res.loc, line: res.line, via: res.via, transit: res.transit, pics, crumb: L.breadcrumb(res.loc) };
    }
    function lvStripHtml(view, L) {
      if (!view || !view.loc) return "";
      let im = view.pics.list[0], sub = view.crumb.slice(-3, -1).join(" › ");
      return '<div class="tlv-strip" data-tlv="1">' + (im ? '<img alt="" referrerpolicy="no-referrer" src="' + lvEsc(im.srcs[0]) + '">' : "") + "<div><b>◆ " + lvEsc(L ? L.label(view.loc) : view.loc.n) + "</b>" + (sub ? '<div class="tlv-sub">' + lvEsc(sub) + "</div>" : "") + "</div></div>";
    }
    function lvWireStripImage(wrapper, view) {
      let img = !wrapper || !wrapper.querySelector ? null : wrapper.matches && wrapper.matches(".tlv-strip") ? wrapper.querySelector("img") : wrapper.querySelector(".tlv-strip img");
      if (!img || !view.pics.list.length) return;
      let all = view.pics.list.flatMap((p) => p.srcs), i = 0;
      img.referrerPolicy = "no-referrer", img.addEventListener("error", () => {
        i++, i < all.length ? img.src = all[i] : img.remove();
      });
    }
    function lvController(L, onChange) {
      let chatId = null, cur = null;
      function key() {
        return "chat:" + (chatId || "none");
      }
      function meta() {
        return lvStore.get(key(), {});
      }
      function show() {
        let m = meta(), s = lvSettings(), res = null;
        m.pinned && L.byId.has(m.pinned) ? res = { loc: L.byId.get(m.pinned), via: "pin" } : m.loc && L.byId.has(m.loc) ? res = { loc: L.byId.get(m.loc), via: m.via, line: m.line } : m.line && (res = { loc: null, via: "header", line: m.line }), cur = lvView(L, res, s), onChange(cur, { pinned: !!m.pinned });
      }
      return {
        setChat(id) {
          chatId = id || null, show();
        },
        get chatId() {
          return chatId;
        },
        /* Feed a message's text. Returns the view for that message (or null). */
        read(text, { isUser = !1, latest = !0 } = {}) {
          if (!text || isUser) return null;
          let s = lvSettings(), res = L.locate(text, { proseFallback: s.prose });
          if (!res) return null;
          let v = lvView(L, res, s);
          if (latest) {
            let m = meta();
            m.loc = res.loc ? res.loc.i : null, m.line = res.line || null, m.via = res.via, lvStore.set(key(), m), show();
          }
          return v;
        },
        pin(id) {
          let m = meta();
          m.pinned = id || null, lvStore.set(key(), m), show();
        },
        refresh: show,
        get current() {
          return cur;
        }
      };
    }
    var TBATE_MAPS = {
      dicathen: {
        name: "Dicathen",
        root: "TBL-0001",
        file: "maps/dicathen.webp",
        ratio: 2944 / 2076,
        // fallback: the same official map from TurtleMe's site, framed slightly differently
        web: [{ u: "https://static.wixstatic.com/media/f2abb2_956e9c0e6b6f4cb081ed24795fc4be92~mv2.png", ratio: 1600 / 1113, ax: 1.025, bx: -1.25, ay: 1.0386, by: -1.797 }]
      },
      alacrya: {
        name: "Alacrya",
        root: "TBL-0184",
        file: "maps/alacrya.webp",
        ratio: 1600 / 1113,
        web: [{ u: "https://static.wixstatic.com/media/f2abb2_b9099100d38f478ba05250c70bf77936~mv2.png", ratio: 1600 / 1113, ax: 1, bx: 0, ay: 1, by: 0 }]
      }
    }, TBATE_PINS = {
      "TBL-0002": ["dicathen", 33, 50, 10],
      "TBL-0059": ["dicathen", 51, 27, 9],
      "TBL-0061": ["dicathen", 51, 27, 9],
      "TBL-0060": ["dicathen", 57, 38, 4],
      "TBL-0112": ["dicathen", 44, 72, 9],
      "TBL-0072": ["dicathen", 66, 55, 10],
      "TBL-0109": ["dicathen", 45, 39, 5],
      "TBL-0015": ["dicathen", 38.4, 26.8],
      "TBL-0053": ["dicathen", 34.6, 38.9],
      "TBL-0057": ["dicathen", 39.7, 37.8],
      "TBL-0024": ["dicathen", 23.5, 45.6],
      "TBL-0030": ["dicathen", 21, 43],
      "TBL-0044": ["dicathen", 21.8, 47.4],
      "TBL-0046": ["dicathen", 20.4, 53.4],
      "TBL-0058": ["dicathen", 31.4, 45.6],
      "TBL-0049": ["dicathen", 35, 56.3],
      "TBL-0051": ["dicathen", 33, 57.8],
      "TBL-0003": ["dicathen", 48.3, 51],
      "TBL-0005": ["dicathen", 48.3, 53.4],
      "TBL-0038": ["dicathen", 50.8, 55.1],
      "TBL-0034": ["dicathen", 48.6, 60],
      "TBL-0036": ["dicathen", 52.4, 53.8],
      "TBL-0055": ["dicathen", 38.9, 62.6],
      "TBL-0054": ["dicathen", 44, 61.6, 2],
      "TBL-0056": ["dicathen", 28.5, 72.8],
      "TBL-0048": ["dicathen", 26.6, 67.8],
      "TBL-0123": ["dicathen", 46.8, 74.8],
      "TBL-0111": ["dicathen", 51.3, 79.4],
      "TBL-0069": ["dicathen", 49, 17.5],
      "TBL-0063": ["dicathen", 50.2, 28.6],
      "TBL-0067": ["dicathen", 50.2, 28.6],
      "TBL-0070": ["dicathen", 52.6, 36.8],
      "TBL-0071": ["dicathen", 47.8, 39.5],
      "TBL-0075": ["dicathen", 57.8, 46.1],
      "TBL-0073": ["dicathen", 62, 49.6],
      "TBL-0076": ["dicathen", 58.3, 59.7],
      "TBL-0074": ["dicathen", 59.3, 63.6],
      "TBL-0185": ["alacrya", 54, 31, 9],
      "TBL-0186": ["alacrya", 50, 80, 9],
      "TBL-0187": ["alacrya", 68, 52, 10],
      "TBL-0188": ["alacrya", 30, 52, 9],
      "TBL-0189": ["alacrya", 49, 60, 7],
      "TBL-0201": ["alacrya", 34.7, 67.4, 4],
      "TBL-0220": ["alacrya", 32, 46, 3],
      "TBL-0233": ["alacrya", 50, 48.5, 6],
      "TBL-0193": ["alacrya", 24.7, 66.7],
      "TBL-0200": ["alacrya", 22, 28.8],
      "TBL-0203": ["alacrya", 36.5, 86.4],
      "TBL-0206": ["alacrya", 27.5, 77.4],
      "TBL-0212": ["alacrya", 34.3, 60],
      "TBL-0221": ["alacrya", 27.6, 43.8],
      "TBL-0229": ["alacrya", 77.2, 66.2],
      "TBL-0231": ["alacrya", 60.2, 61.2],
      "TBL-0234": ["alacrya", 63.8, 18.4],
      "TBL-0235": ["alacrya", 47.5, 66.9],
      "TBL-0244": ["alacrya", 48.9, 58.9],
      "TBL-0251": ["alacrya", 84.7, 76.8],
      "TBL-0190": ["alacrya", 60.3, 73.2],
      "TBL-0539": ["alacrya", 45.6, 24.4],
      "TBL-0540": ["alacrya", 56.6, 38.2],
      "TBL-0541": ["alacrya", 48.8, 78],
      "TBL-0542": ["alacrya", 57, 54.3],
      "TBL-0543": ["alacrya", 77, 68.7, 2],
      "TBL-0544": ["alacrya", 68.8, 59.3, 4],
      "TBL-0545": ["alacrya", 62.8, 71, 3],
      "TBL-0546": ["alacrya", 46, 33, 3],
      "TBL-0547": ["alacrya", 63, 31.5, 3]
    }, TBATE_OFFMAP = {
      "TBL-0147": "Epheotus, the asuras' realm, is not on either map.",
      "TBL-0300": "The Relictombs lie beyond any map.",
      "TBL-0325": "The aetheric realm is not on any map.",
      "TBL-0332": "Earth is another world."
    };
    function lvMapSpot(L, loc) {
      if (!loc) return null;
      let chain = [loc, ...L.ancestors(loc)], root = chain[chain.length - 1], key = Object.keys(TBATE_MAPS).find((k) => TBATE_MAPS[k].root === root.i);
      if (!key) return { offmap: TBATE_OFFMAP[root.i] || L.label(root) + " is not on the maps.", root };
      for (let c of chain) {
        let p = TBATE_PINS[c.i];
        if (p && p[0] === key) return { map: key, x: p[1], y: p[2], r: p[3] || 0, owner: c, exact: c === loc };
      }
      return { map: key, x: null, y: null, r: 0, owner: root, exact: !1 };
    }
    function lvMapPlan(L, view) {
      if (!view || !view.loc) return null;
      let here = lvMapSpot(L, view.loc);
      if (view.transit && view.transit.from && view.transit.to) {
        let a = lvMapSpot(L, view.transit.from), b = lvMapSpot(L, view.transit.to);
        if (a && b && a.map && a.map === b.map && a.x != null && b.x != null)
          return {
            map: a.map,
            route: [a, b],
            x: (a.x + b.x) / 2,
            y: (a.y + b.y) / 2,
            r: 0,
            caption: "In transit: " + L.label(view.transit.from) + " → " + L.label(view.transit.to)
          };
      }
      if (!here) return null;
      if (here.offmap) return { offmap: here.offmap };
      let name = L.label(view.loc), caption;
      return here.x == null ? caption = name + ": somewhere in " + TBATE_MAPS[here.map].name + ". This spot isn't marked on the map." : here.exact ? caption = "You are here: " + name + (here.r ? " (the region)" : "") : caption = "You are here: " + name + ", shown at " + L.label(here.owner) + (here.r ? " (the region)" : ""), { map: here.map, x: here.x, y: here.y, r: here.r, caption };
    }
    function lvMapFigure(plan, base, opts = {}) {
      let fig = document.createElement("div");
      fig.className = "tlv-map" + (opts.big ? " tlv-map-big" : "");
      let M = TBATE_MAPS[plan.map];
      base = base ? base.replace(/\/+$/, "") : "";
      let own = TBC_ASSET("places/" + M.file), srcs = (own ? [{ u: own, ratio: M.ratio, ax: 1, bx: 0, ay: 1, by: 0 }] : []).concat(TBC_WEB() ? M.web : []);
      if (!srcs.length)
        return fig.className = "tlv-empty", fig.textContent = "The map picture is missing.", fig;
      let k = 0, img = document.createElement("img");
      img.alt = "Map of " + M.name, img.referrerPolicy = "no-referrer", img.draggable = !1;
      let layer = document.createElement("div");
      layer.className = "tlv-map-layer";
      let inner = document.createElement("div");
      inner.className = "tlv-map-inner", inner.appendChild(img), inner.appendChild(layer), fig.appendChild(inner), fig.tlvZoom = (on) => {
        let s = srcs[k];
        if (plan.x == null) return !1;
        let x = s.ax * plan.x + s.bx, y = s.ay * plan.y + s.by;
        return inner.style.transformOrigin = x + "% " + y + "%", inner.classList.toggle("tlv-zoomed", on), !0;
      };
      function place() {
        let s = srcs[k];
        fig.style.aspectRatio = String(s.ratio), layer.textContent = "";
        let P = (x2, y2) => [s.ax * x2 + s.bx, s.ay * y2 + s.by];
        if (plan.route) {
          let [ax, ay] = P(plan.route[0].x, plan.route[0].y), [bx, by] = P(plan.route[1].x, plan.route[1].y);
          layer.insertAdjacentHTML("beforeend", '<svg class="tlv-route" viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="' + ax + '" y1="' + ay + '" x2="' + bx + '" y2="' + by + '"/></svg>');
          for (let [x2, y2] of [[ax, ay], [bx, by]]) {
            let e = document.createElement("div");
            e.className = "tlv-end", e.style.left = x2 + "%", e.style.top = y2 + "%", layer.appendChild(e);
          }
        }
        if (plan.x == null) return;
        let [x, y] = P(plan.x, plan.y);
        if (plan.r) {
          let a = document.createElement("div");
          a.className = "tlv-area", a.style.left = x + "%", a.style.top = y + "%", a.style.width = plan.r * 2 * s.ax + "%", layer.appendChild(a);
        }
        let d = document.createElement("div");
        d.className = "tlv-dot", d.style.left = x + "%", d.style.top = y + "%", d.title = plan.caption || "", layer.appendChild(d);
      }
      return img.addEventListener("error", () => {
        k + 1 < srcs.length ? (k++, img.src = srcs[k].u, place()) : (fig.textContent = "", fig.className = "tlv-empty", fig.textContent = "The map picture could not be loaded.");
      }), img.src = srcs[0].u, place(), fig;
    }
    function lvOpenMapOverlay(L, view, base) {
      document.querySelectorAll(".tlv-overlay").forEach((e) => e.remove());
      let plan = lvMapPlan(L, view), ov = document.createElement("div");
      ov.className = "tlv-overlay";
      let card = document.createElement("div");
      card.className = "tlv-ov-card", ov.appendChild(card);
      let head = document.createElement("div");
      head.className = "tlv-ov-head";
      let title = document.createElement("div");
      title.className = "tlv-ov-title";
      let close = document.createElement("button");
      close.className = "tlv-ov-close", close.textContent = "×", close.title = "Close", head.appendChild(title), head.appendChild(close), card.appendChild(head);
      let body = document.createElement("div");
      card.appendChild(body);
      let foot = document.createElement("div");
      foot.className = "tlv-ov-foot", card.appendChild(foot);
      let win = null;
      function show(mapKey) {
        body.textContent = "", foot.textContent = "";
        let p = plan && plan.map ? plan : null;
        if (mapKey && (!p || p.map !== mapKey) && (p = { map: mapKey, x: null, y: null, r: 0, caption: "" }), !p) {
          title.textContent = "Where am I?";
          let e = document.createElement("div");
          e.className = "tlv-empty", e.textContent = plan && plan.offmap ? plan.offmap : "No place yet. The dot appears once a reply carries the ◆ place line.", body.appendChild(e), p = { map: "dicathen", x: null, y: null, r: 0 };
        }
        let tr = view && view.transit && view.transit.from && view.transit.to ? L.label(view.transit.from) + " → " + L.label(view.transit.to) : "";
        title.textContent = "🗺 " + TBATE_MAPS[p.map].name + (tr ? "  ·  ◆ " + tr : view && view.loc ? "  ·  ◆ " + L.label(view.loc) : ""), body.appendChild(lvMapFigure(p, base, { big: !0 })), setTimeout(() => win && win.fit(), 0);
        let cap = document.createElement("span");
        cap.textContent = (p === plan ? plan.caption : plan && plan.offmap || (plan && plan.map ? "You are on the other map." : "")) || "", foot.appendChild(cap);
        let fig = body.querySelector(".tlv-map");
        if (fig && p.x != null) {
          let z = window.innerWidth < 700;
          fig.tlvZoom(z);
          let zb = document.createElement("button"), lab = () => {
            zb.textContent = z ? "🔍 Whole map" : "🔍 Zoom to me";
          };
          lab(), zb.onclick = () => {
            z = !z, fig.tlvZoom(z), lab();
          }, foot.appendChild(zb);
        }
        for (let k of Object.keys(TBATE_MAPS)) if (k !== p.map) {
          let b = document.createElement("button");
          b.textContent = "Show " + TBATE_MAPS[k].name, b.onclick = () => show(k), foot.appendChild(b);
        }
        if (plan && plan.map && p.map !== plan.map) {
          let b = document.createElement("button");
          b.textContent = "Back to my spot", b.onclick = () => show(plan.map), foot.appendChild(b);
        }
      }
      let done = () => {
        ov.remove(), __B.offDocument("keydown", esc);
      }, esc = (e) => {
        e.key === "Escape" && done();
      };
      return close.onclick = done, ov.addEventListener("click", (e) => {
        e.target === ov && done();
      }), __B.onDocument("keydown", esc), __B.root.appendChild(ov), show(null), win = tbcWindow(ov, card), ov;
    }
    function createPartyReader(INDEX) {
      let norm = (s) => String(s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[‘’ʼ`´]/g, "'").replace(/[‐-―]/g, "-").toLowerCase().replace(/\s+/g, " ").trim(), esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), byId = /* @__PURE__ */ new Map(), kws = [];
      for (let c of INDEX.chars) {
        byId.set(c.i, c);
        for (let [k, strong] of c.k) kws.push({ k: norm(k), strong: !!strong, c, re: new RegExp("(?<![\\p{L}\\p{N}])" + esc(norm(k)) + "(?![\\p{L}\\p{N}])", "u") });
      }
      kws.sort((a, b) => b.k.length - a.k.length);
      let titles = {};
      for (let [v, list] of Object.entries(INDEX.vols)) {
        let m = /* @__PURE__ */ new Map();
        for (let [n, t] of list) {
          let k = norm(t);
          m.has(k) || m.set(k, n);
        }
        titles[v] = m;
      }
      let absCh = (vol, n) => vol === 11 ? 380 + n : vol === 12 ? 433 + n : n;
      function header(text) {
        let t = String(text || ""), m = t.match(/#{2,}\s*WORLD STATE\s*#{2,}([\s\S]*?)(?:^\s*\*{3}\s*$|$(?![\s\S]))/m);
        return m ? m[1] : /^(?:Identity|Chronology|Condition|Campaign Phase)\s*[:—-]/m.test(t) ? t : null;
      }
      let line = (h, name) => {
        let m = h.match(new RegExp("^[ \\t>*_]*" + name + "\\s*[:\\u2014-]\\s*(.+)$", "im"));
        return m ? m[1].trim() : "";
      };
      function field(h, name) {
        let m = h.match(new RegExp(name + "\\s*:\\s*([^\\n]*?)(?=\\s+[\\u2014\\u2013]\\s+[A-Z][A-Za-z /]{2,30}:|$)", "im"));
        return m ? m[1].trim() : "";
      }
      function timeOf(h) {
        let chron = line(h, "Chronology") || "", m = chron.match(/Volume\s*(\d+)\s*\|\s*([^|]+?)\s*\|/i);
        if (m) {
          let vol = +m[1], title = m[2].replace(/^Chapter\s*\d+\s*:\s*/i, ""), num = m[2].match(/Chapter\s*(\d+)/i);
          if (num) return { t: absCh(vol, +num[1]), how: "chapter", vol };
          let n = titles[vol] && titles[vol].get(norm(title));
          if (n != null) return { t: absCh(vol, n), how: "chapter", vol };
        }
        if (m = (chron + " " + h).match(/Arc Controller\s*:\s*TB-ARC-(\d+)/i) || h.match(/Dicathen Track\s*:\s*\[?\s*TB-ARC-(\d+)/i) || h.match(/TB-ARC-(\d+)/i), m && INDEX.arcs[m[1].padStart(2, "0")] != null) return { t: INDEX.arcs[m[1].padStart(2, "0")], how: "arc", arc: "TB-ARC-" + m[1].padStart(2, "0") };
        if (m = chron.match(/Volume\s*(\d+)/i), m) {
          let v = INDEX.vols[String(+m[1])];
          if (v) return { t: absCh(+m[1], v[0][0]), how: "volume", vol: +m[1] };
        }
        return m = h.match(/(?<![\w-])ARC-0(\d)\b/), m && INDEX.phases["0" + m[1]] != null ? { t: INDEX.phases["0" + m[1]], how: "phase" } : null;
      }
      let historical = (h) => /TB-HIS-00|Perspective\s*:\s*\[?\s*Historical/i.test(h);
      function findChars(text, strongOnly) {
        let t = norm(text), hits = [], taken = [];
        for (let kw of kws) {
          if (strongOnly && !kw.strong) continue;
          let g = new RegExp(kw.re.source, "gu"), m;
          for (; m = g.exec(t); ) {
            let a = m.index, b = a + m[0].length;
            taken.some(([x, y]) => a < y && b > x) || (taken.push([a, b]), hits.push({ c: kw.c, at: a, end: b }));
          }
        }
        hits.sort((x, y) => x.at - y.at);
        let seen = /* @__PURE__ */ new Set();
        return hits.filter((x) => !seen.has(x.c.i) && seen.add(x.c.i));
      }
      function chunks(s) {
        return String(s || "").replace(/\[[^\]]*\]/g, (x) => x.replace(/[,;]/g, " ")).split(/\s*(?:[,;|•·]|\band\b|\+|&|\s[—–]\s)\s*/i).map((x) => x.trim()).filter(Boolean);
      }
      let STOP = /^(?:none|no one|nobody|alone|solo|n\/a|party|bond|formation|companions?|the|a|an|with|and|in|at|on|of|his|her|their|my)$/i;
      function guessName(chunk) {
        let m = chunk.replace(/\(.*?\)|\[.*?\]/g, " ").match(/\b([A-Z][a-z'\-]+(?:\s+(?:of\s+)?[A-Z][a-z'\-]+){0,2})/);
        return !m || STOP.test(m[1]) || m[1].length < 3 ? null : m[1];
      }
      let RES = [
        [/\b(?:full|topped|brimming|fresh|high|strong|steady)\b/, 92],
        [/\b(?:moderate|half|partial|middling|ok|fine)\b/, 55],
        [/\b(?:very low|critical|dregs|near(?:ly)? (?:empty|spent))\b/, 12],
        [/\b(?:low|thin|strained|drained|tired)\b/, 30],
        [/\b(?:spent|empty|depleted|exhausted|gone|none left)\b/, 4]
      ];
      function resLevel(s) {
        s = norm(s);
        for (let [re, v] of RES) if (re.test(s)) return v;
        return null;
      }
      function bars(text, isPlayer, coreText) {
        let t = norm(text), hp = 100, chips = [], inj = t.match(/\[injury:[^\]]*\]/g) || [];
        for (let i of inj) hp -= /raw/.test(i) ? 22 : /permanent/.test(i) ? 10 : /treated/.test(i) ? 14 : /mana-healed|healed/.test(i) ? 6 : 14;
        inj.length && chips.push(inj.length + (inj.length === 1 ? " wound" : " wounds")), isPlayer || (/\b(?:badly|severely|gravely|critically) (?:hurt|wounded|injured)|\bcritical\b|\bdying\b/.test(t) ? (hp = Math.min(hp, 25), chips.push("critical")) : /\b(?:wounded|injured|hurt|bleeding|bruised|limping|burned|broken)\b/.test(t) && (hp = Math.min(hp, 60), chips.push("hurt"))), /\bunconscious|\bknocked out|\bcomatose|\bin a coma\b/.test(t) && (hp = Math.min(hp, 10), chips.push("down")), /\[fatigue\]|\bfatigued?\b|\bexhausted\b/.test(t) && (hp -= 6, chips.push("fatigue")), /\b(?:egg|dormant|sealed|inside (?:the|his|her) (?:egg|stone)|reforming|resting in)\b/.test(t) && chips.push("dormant"), /\b(?:dead|deceased|killed)\b/.test(t) && (hp = 0, chips.push("fallen")), hp = Math.max(hp === 0 ? 0 : 4, Math.min(100, hp));
        let aetherUser = /aether|godrune|aevum|vivum|spatium|fatum/.test(norm(coreText || "") + " " + t), mp = null, label = aetherUser ? "Aether" : "Mana", mm = t.match(/\[(mana|aether)\s*:\s*([^\]]+)\]/);
        return mm && (label = mm[1] === "aether" ? "Aether" : "Mana", mp = resLevel(mm[2])), mp == null && !isPlayer && (/\b(?:out of mana|mana (?:spent|empty)|drained|exhausted)\b/.test(t) ? mp = 15 : /\blow (?:on )?mana\b|\btired\b/.test(t) && (mp = 35)), mp == null && (mp = 100), /\[backlash\]|\bbacklash\b/.test(t) && (mp = Math.min(mp, 40), chips.push("backlash")), { hp, mp, label, chips: [...new Set(chips)] };
      }
      function pick(c, T, ctxText, opts = {}) {
        if (!c || !c.p || !c.p.length) return null;
        let ctx = norm(ctxText);
        if (opts.pin != null && c.p[opts.pin]) return { p: c.p[opts.pin], n: opts.pin, why: "pinned" };
        for (let n = 0; n < c.p.length; n++) {
          let p = c.p[n];
          if (p.t && p.t.some((tag) => ctx.includes(tag) || tag === "his-00" && opts.historical)) return { p, n, why: "tag" };
        }
        let best = null, first = null;
        return c.p.forEach((p, n) => {
          p.a != null && ((!first || p.a < first.p.a) && (first = { p, n }), T != null && p.a <= T && (!best || p.a >= best.p.a) && (best = { p, n }));
        }), best ? { ...best, why: "time" } : first ? { ...first, why: T == null ? "default" : "earliest" } : { p: c.p[0], n: 0, why: "only" };
      }
      function read(text, prev = {}) {
        let h = header(text);
        if (!h) return null;
        let time = timeOf(h) || (prev.time ? { ...prev.time, how: "kept" } : null), T = time ? time.t : null, his = historical(h), identity = line(h, "Identity"), core = field(h, "Core"), cond = field(h, "Condition"), party = field(h, "Bond / Party") || field(h, "Bond") || field(h, "Party"), scene = field(h, "Current Scene") || line(h, "Threads"), pair = line(h, "Pair interaction"), members = [], seen = /* @__PURE__ */ new Set(), add = (m) => {
          let key = m.c ? m.c.i : "x:" + norm(m.name);
          seen.has(key) || (seen.add(key), members.push(m));
        }, idName = (identity.split("|")[0] || "").replace(/^\[|\]$/g, "").trim();
        if (idName) {
          let hit = findChars(idName, !1)[0];
          add({ role: "you", c: hit ? hit.c : null, name: hit ? hit.c.n : idName, ctx: cond, bars: bars(cond, !0, core) });
        }
        for (let ch of chunks(party)) {
          let hits = findChars(ch, !1);
          if (hits.length) for (let x of hits) add({ role: /\bbond|bonded|familiar|weapon\b/i.test(ch) || ["Sylvie", "Regis"].includes(x.c.n.split(" ")[0]) ? "bond" : "party", c: x.c, name: x.c.n, ctx: ch, bars: bars(ch, !1) });
          else {
            let g = guessName(ch);
            g && add({ role: "party", c: null, name: g, ctx: ch, bars: bars(ch, !1) });
          }
        }
        let near = [];
        for (let x of findChars(pair + " " + scene, !0)) {
          let key = x.c.i;
          if (seen.has(key)) continue;
          seen.add(key);
          let around = norm(pair + " " + scene).slice(Math.max(0, x.at - 40), x.end + 60);
          near.push({ role: "near", c: x.c, name: x.c.n, ctx: around, bars: bars(around, !1) });
        }
        for (let m of members.concat(near)) {
          let n = m.c ? m.c.n : "";
          m.bars.label === "Mana" && (n === "Regis" || n === "Arthur Leywin" && T != null && T >= 254 || n === "Sylvie Leywin" && T != null && T >= 381) && (m.bars.label = "Aether");
        }
        return { T, time, his, members, near, party, identity };
      }
      return { read, pick, findChars, timeOf, header, byId, norm, bars };
    }
    var PH_KEY = "tbc_ph", phStore = {
      get(k, d) {
        try {
          let v = localStorage.getItem(PH_KEY + ":" + k);
          return v == null ? d : JSON.parse(v);
        } catch {
          return d;
        }
      },
      set(k, v) {
        try {
          localStorage.setItem(PH_KEY + ":" + k, JSON.stringify(v));
        } catch {
        }
      }
    }, PH_DEFAULTS = { base: "", near: !0, nearMax: 4, strip: !0, web: !0, side: "left" };
    function phSettings() {
      return Object.assign({}, PH_DEFAULTS, phStore.get("settings", {}));
    }
    function phSaveSettings(s) {
      phStore.set("settings", s);
    }
    function phSafeBase(b) {
      return b = String(b || "").trim().replace(/\/+$/, ""), /^(https?:\/\/|\/)/i.test(b) ? b : "";
    }
    var PH_CSS = `
.tph{font-size:12px;line-height:1.3;color:var(--lumiverse-text,var(--SmartThemeBodyColor,#e8e6e3));display:flex;flex-direction:column;gap:6px}
.tph-head{cursor:move;user-select:none;display:flex;justify-content:space-between;align-items:baseline;gap:8px;opacity:.85;font-size:11px;letter-spacing:.02em}
.tph-head b{font-size:12px;letter-spacing:.06em;text-transform:uppercase;opacity:.9}
.tph-m{display:flex;gap:8px;align-items:center;padding:4px 6px;border-radius:10px;background:rgba(127,127,127,.10);cursor:pointer;position:relative}
.tph-m:hover{background:rgba(127,127,127,.18)}
.tph-m.tph-you{background:linear-gradient(90deg,rgba(212,175,55,.20),rgba(127,127,127,.08))}
.tph-av{position:relative;width:46px;height:46px;flex:none;border-radius:50%;overflow:hidden;background:#2a2a33;box-shadow:0 0 0 2px rgba(255,255,255,.25)}
.tph-you .tph-av{box-shadow:0 0 0 2px #d4af37}
.tph-bond .tph-av{box-shadow:0 0 0 2px #8fd3ff}
.tph-av img{position:absolute;max-width:none;display:block}
.tph-av .tph-ini{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:15px;color:#fff;text-shadow:0 1px 2px #0008}
.tph-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.tph-nm{display:flex;gap:6px;align-items:baseline;white-space:nowrap;overflow:hidden}
.tph-nm b{font-weight:600;overflow:hidden;text-overflow:ellipsis}
.tph-st{opacity:.65;font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tph-tag{font-size:9.5px;padding:0 5px;border-radius:6px;background:rgba(212,175,55,.35);flex:none}
.tph-bond .tph-tag{background:rgba(143,211,255,.30)}
.tph-bar{height:6px;border-radius:3px;background:rgba(0,0,0,.35);overflow:hidden;position:relative}
.tph-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:3px;transition:width .4s}
.tph-bar.hp i{background:linear-gradient(90deg,#c0392b,#e67e22 40%,#2ecc71)}
.tph-bar.hp.low i{background:#e74c3c}
.tph-bar.mp i{background:linear-gradient(90deg,#2d6cdf,#6fb3ff)}
.tph-bar.mp.aether i{background:linear-gradient(90deg,#6a2cc9,#c18bff)}
.tph-bars{display:grid;grid-template-columns:auto 1fr;gap:2px 5px;align-items:center;font-size:9.5px;opacity:.95}
.tph-chips{display:flex;gap:3px;flex-wrap:wrap}
.tph-chips span{font-size:9.5px;padding:0 5px;border-radius:6px;background:rgba(231,76,60,.30)}
.tph-near{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.tph-near .tph-m{padding:2px 6px 2px 2px;gap:5px;border-radius:20px}
.tph-near .tph-av{width:28px;height:28px}
.tph-near .tph-ini{font-size:11px}
.tph-sub{font-size:10.5px;opacity:.6}
.tph-detail{display:flex;flex-direction:column;gap:6px;padding:6px;border-radius:10px;background:rgba(127,127,127,.12)}
.tph-stages{display:flex;gap:6px;flex-wrap:wrap}
.tph-stage{display:flex;flex-direction:column;align-items:center;gap:2px;width:64px;cursor:pointer;font-size:9.5px;text-align:center;opacity:.8}
.tph-stage.on{opacity:1}
.tph-stage.on .tph-av{box-shadow:0 0 0 2px #d4af37}
.tph-stage .tph-av{width:56px;height:56px}
.tph button{font:inherit;font-size:11px;padding:2px 8px;border-radius:6px;border:1px solid rgba(127,127,127,.45);background:transparent;color:inherit;cursor:pointer}
.tph details{font-size:11px}
.tph input[type=text]{font:inherit;width:100%;box-sizing:border-box;padding:3px 6px;border-radius:6px;border:1px solid rgba(127,127,127,.4);background:transparent;color:inherit}
.tph-strip{display:flex;flex-direction:row;gap:4px;align-items:center;margin:2px 0 6px;padding:3px 6px;border-radius:20px;background:rgba(127,127,127,.10);width:fit-content;max-width:100%;overflow:hidden;cursor:pointer}
.tph-strip .tph-av{width:26px;height:26px}
.tph-strip .tph-ini{font-size:10px}
.tph-strip .tph-sub{margin-left:4px;white-space:nowrap}
`, phInitials = (n) => String(n || "?").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
    function phHue(n) {
      let h = 0;
      for (let ch of String(n)) h = (h * 31 + ch.charCodeAt(0)) % 360;
      return h;
    }
    function phAvatar(member, P, size) {
      let box = document.createElement("div");
      box.className = "tph-av";
      let ini = document.createElement("div");
      ini.className = "tph-ini", ini.textContent = phInitials(member.name), box.style.background = "hsl(" + phHue(member.name) + ",35%,32%)", box.appendChild(ini);
      let s = phSettings(), base = phSafeBase(s.base), id = member.c && member.c.i, srcs = [], custom = !P;
      if (custom) {
        if (id) for (let x of ["jpg", "png", "webp"]) {
          let a = TBC_ASSET("portraits/" + id + "." + x);
          a && srcs.push(a);
        }
      } else {
        let a = TBC_ASSET("portraits/" + P.f);
        a && srcs.push(a), TBC_WEB() && srcs.push(P.u);
      }
      if (!srcs.length) return box;
      let img = document.createElement("img");
      img.alt = member.name, img.referrerPolicy = "no-referrer", img.loading = "lazy", img.decoding = "async";
      let k = 0, place = () => {
        let r = custom ? img.naturalHeight / img.naturalWidth || 1 : P.r || 1, [cx, cy, sz] = custom ? [0.5, 0.3, Math.min(1, r)] : P.c, B = size, W = B / Math.max(sz, 0.05), H = W * r;
        H < B && (W = B / r, H = B);
        let left = Math.min(0, Math.max(B - W, B / 2 - cx * W)), top = Math.min(0, Math.max(B - H, B / 2 - cy * H));
        Object.assign(img.style, { width: W + "px", height: H + "px", left: left + "px", top: top + "px" });
      };
      return img.onload = () => {
        place(), ini.style.display = "none";
      }, img.onerror = () => {
        k++, k < srcs.length ? img.src = srcs[k] : img.remove();
      }, img.src = srcs[0], place(), box.insertBefore(img, ini), box;
    }
    function phController(R, onChange) {
      let chatId = null, state = { time: null, pins: {} }, view = null, load = (id) => {
        chatId = id || "default", state = phStore.get("chat:" + chatId, { time: null, pins: {} });
      }, save = () => phStore.set("chat:" + chatId, state);
      function compute(v) {
        if (!v) return null;
        let pickFor = (m) => (m.pick = m.c ? R.pick(m.c, v.T, m.ctx, { pin: state.pins[m.c.i], historical: v.his }) : null, m);
        return v.members.forEach(pickFor), v.near.forEach(pickFor), v;
      }
      return {
        get chatId() {
          return chatId;
        },
        setChat(id) {
          load(id), view = null, onChange(null);
        },
        read(text, { latest = !0 } = {}) {
          let v = R.read(text, { time: state.time });
          return v ? (compute(v), latest && (v.time && v.time.how !== "kept" && (state.time = v.time, save()), view = v, onChange(v)), v) : null;
        },
        pin(charId, idx) {
          idx == null ? delete state.pins[charId] : state.pins[charId] = idx, save(), view && (compute(view), onChange(view));
        },
        pins() {
          return state.pins;
        },
        current() {
          return view;
        }
      };
    }
    function phWhen(v) {
      if (!v || !v.time) return "Story time unknown";
      let t = v.time;
      return t.how === "chapter" || t.how === "kept" ? (t.vol ? "Volume " + t.vol + " · " : "") + "chapter " + (t.vol === 11 ? t.t - 380 : t.vol === 12 ? t.t - 433 : t.t) : t.how === "arc" ? t.arc : t.how === "volume" ? "Volume " + t.vol : "Story point " + t.t;
    }
    function phMountHud(root, hooks) {
      let el = document.createElement("div");
      el.className = "tph", root.appendChild(el);
      let view = null, open = null, h = (tag, cls, txt) => {
        let e = document.createElement(tag);
        return cls && (e.className = cls), txt != null && (e.textContent = txt), e;
      };
      function member(m, small) {
        let row = h("div", "tph-m tph-" + m.role), P = m.pick && m.pick.p;
        if (row.appendChild(phAvatar(m, P, small ? 28 : 46)), small)
          row.appendChild(h("span", "tph-sub", m.name.split(" ")[0])), row.title = m.name + (P && P.l ? " · " + P.l : "");
        else {
          let info = h("div", "tph-info"), nm = h("div", "tph-nm");
          nm.appendChild(h("b", null, m.name)), m.role === "you" && nm.appendChild(h("span", "tph-tag", "You")), m.role === "bond" && nm.appendChild(h("span", "tph-tag", "Bond")), info.appendChild(nm), P && P.l && info.appendChild(h("div", "tph-st", P.l + (m.pick.why === "pinned" ? " (pinned)" : "")));
          let b = m.bars, bars = h("div", "tph-bars");
          bars.appendChild(h("span", null, "HP"));
          let hp = h("div", "tph-bar hp" + (b.hp < 35 ? " low" : "")), hi = h("i");
          hi.style.width = b.hp + "%", hp.appendChild(hi), bars.appendChild(hp), bars.appendChild(h("span", null, b.label === "Aether" ? "AE" : "MP"));
          let mp = h("div", "tph-bar mp" + (b.label === "Aether" ? " aether" : "")), mi = h("i");
          if (mi.style.width = b.mp + "%", mp.appendChild(mi), bars.appendChild(mp), hp.title = "Health, estimated from the header (" + b.hp + "%)", mp.title = b.label + ", estimated from the header (" + b.mp + "%)", info.appendChild(bars), b.chips.length) {
            let ch = h("div", "tph-chips");
            for (let c of b.chips) ch.appendChild(h("span", null, c));
            info.appendChild(ch);
          }
          row.appendChild(info);
        }
        return row.addEventListener("click", () => {
          open = open === (m.c ? m.c.i : m.name) ? null : m.c ? m.c.i : m.name, draw();
        }), row;
      }
      function detail(m) {
        let d = h("div", "tph-detail");
        if (!m.c || !m.c.p.length)
          return d.appendChild(h("div", "tph-sub", m.c ? "No picture of " + m.name + " yet. Put one in the image folder named " + m.c.i + ".jpg (or .png, .webp)." : "Not in the character index. Their initials are shown.")), d;
        d.appendChild(h("div", "tph-sub", "Pick the look to keep for this chat, or follow the story."));
        let st = h("div", "tph-stages");
        m.c.p.forEach((P, n) => {
          let s = h("div", "tph-stage" + (m.pick && m.pick.n === n ? " on" : ""));
          s.appendChild(phAvatar(m, P, 56)), s.appendChild(h("span", null, P.l || (P.a != null ? "from ch " + P.a : "look " + (n + 1)))), s.addEventListener("click", (e) => {
            e.stopPropagation(), hooks.pin(m.c.i, n);
          }), st.appendChild(s);
        }), d.appendChild(st);
        let auto = h("button", null, "Follow the story");
        return auto.onclick = (e) => {
          e.stopPropagation(), hooks.pin(m.c.i, null);
        }, d.appendChild(auto), d;
      }
      function draw() {
        el.textContent = "";
        let s = phSettings(), head = h("div", "tph-head");
        if (head.appendChild(h("b", null, "Party")), head.appendChild(h("span", null, phWhen(view))), hooks.noHead || el.appendChild(head), !view || !view.members.length)
          el.appendChild(h("div", "tph-sub", view ? "No party in the header yet. The HUD fills in from the Identity and Bond / Party lines." : "Waiting for a reply with a WORLD STATE header."));
        else
          for (let m of view.members)
            el.appendChild(member(m)), open && open === (m.c ? m.c.i : m.name) && el.appendChild(detail(m));
        if (view && s.near && view.near.length) {
          el.appendChild(h("div", "tph-sub", "Also here"));
          let row = h("div", "tph-near"), shown = view.near.slice(0, s.nearMax);
          for (let m of shown) row.appendChild(member(m, !0));
          el.appendChild(row);
          for (let m of shown) open && open === m.c.i && el.appendChild(detail(m));
        }
        let set = h("details");
        set.appendChild(h("summary", null, "Settings"));
        let mk = (label, key) => {
          let l = h("label"), c = document.createElement("input");
          return c.type = "checkbox", c.checked = !!s[key], c.onchange = () => {
            let x = phSettings();
            x[key] = c.checked, phSaveSettings(x), hooks.refresh && hooks.refresh(), draw();
          }, l.appendChild(c), l.appendChild(document.createTextNode(" " + label)), l;
        };
        set.appendChild(mk("Show people who are also in the scene", "near")), set.appendChild(h("br")), set.appendChild(mk("Small party strip on each story message", "strip")), set.appendChild(h("br")), set.appendChild(mk("Load pictures from the web when your folder lacks them", "web")), set.appendChild(h("div", "tph-sub", "Image folder (pictures here load before the web ones; use the same file names as the bundled portraits, such as CHR-0039_07.webp):"));
        let base = document.createElement("input");
        base.type = "text", base.value = s.base, base.placeholder = "https://…/images", base.onchange = () => {
          let x = phSettings();
          x.base = phSafeBase(base.value), phSaveSettings(x), draw();
        }, set.appendChild(base), hooks.noSettings || el.appendChild(set);
      }
      return draw(), { update(v) {
        view = v, draw();
      } };
    }
    function phStripEl(v) {
      if (!v || !v.members.length) return null;
      let w = document.createElement("div");
      w.className = "tph tph-strip";
      for (let m of v.members.slice(0, 6)) {
        let a = phAvatar(m, m.pick && m.pick.p, 26);
        a.title = m.name + (m.pick && m.pick.p && m.pick.p.l ? " · " + m.pick.p.l : ""), w.appendChild(a);
      }
      let sub = document.createElement("span");
      return sub.className = "tph-sub", sub.textContent = phWhen(v), w.appendChild(sub), w;
    }
    var TBC_KEY = "tbc", tbcStore = {
      get(k, d) {
        try {
          let v = localStorage.getItem(TBC_KEY + ":" + k);
          return v == null ? d : JSON.parse(v);
        } catch {
          return d;
        }
      },
      set(k, v) {
        try {
          localStorage.setItem(TBC_KEY + ":" + k, JSON.stringify(v));
        } catch {
        }
      }
    };
    function TBC_WEB() {
      return !!tbcStore.get("web", !1);
    }
    function tbcDayLine(text) {
      let m = String(text || "").match(/^[ \t>*_]*(Day\s+\d+[^\n]*)$/im);
      return m ? m[1].replace(/[*_]/g, "").split(/\s*[|·•—–-]\s*/).map((x) => x.trim()).filter(Boolean).slice(0, 3).join(" · ") : null;
    }
    var TBC_CSS = `
.tbc{font-size:13px;line-height:1.4;color:var(--lumiverse-text,var(--SmartThemeBodyColor,#e8e6e3));display:flex;flex-direction:column;gap:8px}
.tbc-top{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:12px;font-weight:600;letter-spacing:.04em;opacity:.9;user-select:none}
.tbc-top .tbc-title{cursor:move;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tbc-top button{border:none;background:transparent;color:inherit;cursor:pointer;font-size:14px;padding:0 4px;opacity:.8}
.tbc-top button:hover{opacity:1}
.tbc-hero{position:relative;border-radius:10px;overflow:hidden;background:linear-gradient(160deg,#141a33,#2a1f4a);min-height:120px;aspect-ratio:16/10}
.tbc-hero>img.tbc-pic{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 35%;cursor:zoom-in}
.tbc-shade{position:absolute;left:0;right:0;bottom:0;padding:26px 10px 8px;background:linear-gradient(180deg,transparent,rgba(8,8,20,.88));pointer-events:none}
.tbc-place{font:700 18px/1.15 Georgia,'Times New Roman',serif;color:#f3e6c0;text-shadow:0 1px 3px #000}
.tbc-crumb{font-size:11px;color:#d5d0ee;opacity:.9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tbc-shade.tbc-withmap .tbc-place,.tbc-shade.tbc-withmap .tbc-crumb{margin-right:96px}
.tbc-chip{position:absolute;top:8px;left:8px;font-size:11px;padding:1px 8px;border-radius:10px;background:rgba(12,10,28,.78);border:1px solid rgba(212,175,95,.6);color:#f0d68e}
.tbc-nav{position:absolute;top:8px;right:8px;display:flex;align-items:center;gap:2px;font-size:11px;border-radius:8px;background:rgba(12,10,28,.78);border:1px solid rgba(160,139,255,.55);color:#ddd5ff}
.tbc-nav button{border:none;background:transparent;color:inherit;cursor:pointer;padding:1px 6px;font-size:12px}
.tbc-mini{position:absolute;right:8px;bottom:8px;width:88px;border-radius:6px;overflow:hidden;border:2px solid rgba(212,175,95,.85);box-shadow:0 2px 10px rgba(0,0,0,.6);cursor:zoom-in;background:#1b1a17;transition:transform .15s}
.tbc-mini:hover{transform:scale(1.06)}
.tbc-mini .tlv-map{cursor:zoom-in}
.tbc-mini .tlv-dot{width:9px!important;height:9px!important;margin:-4.5px 0 0 -4.5px!important;border-width:1px}
.tbc-mini .tlv-dot::after{inset:-5px;border-width:1px}
.tbc-mini .tlv-end{width:4px;height:4px;margin:-2px 0 0 -2px}
.tbc-mini-tip{position:absolute;left:0;right:0;bottom:0;font-size:9px;text-align:center;background:rgba(0,0,0,.55);color:#f3e6c0;padding:1px 0}
.tbc-note{font-size:11px;opacity:.65}
.tbc-empty{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:14px;font-size:12px;opacity:.8}
.tbc-sec{font-size:10.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;opacity:.6;margin:2px 2px -2px}
.tbc details{font-size:12px;border-top:1px solid rgba(127,127,127,.25);padding-top:6px}
.tbc details summary{cursor:pointer;opacity:.85}
.tbc input[type=text]{font:inherit;width:100%;box-sizing:border-box;padding:4px 6px;border-radius:6px;border:1px solid rgba(127,127,127,.4);background:transparent;color:inherit;margin:4px 0}
.tbc .tbc-results{display:flex;flex-direction:column;gap:2px;max-height:180px;overflow:auto}
.tbc .tbc-results button,.tbc-btn{font:inherit;font-size:12px;text-align:left;padding:3px 8px;border-radius:6px;border:1px solid rgba(127,127,127,.4);background:transparent;color:inherit;cursor:pointer}
.tbc label{display:flex;gap:6px;align-items:flex-start;margin:4px 0}
.tbc-compact{display:flex;align-items:center;gap:8px;cursor:pointer}
.tbc-compact img.tbc-th{width:54px;height:36px;object-fit:cover;border-radius:6px;border:1px solid rgba(212,175,95,.6);flex:none}
.tbc-compact .tbc-cname{flex:1;min-width:0}
.tbc-compact .tbc-cname b{display:block;font:700 14px Georgia,serif;color:#f3e6c0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tbc-faces,.tbc-faces.tph{display:flex;flex-direction:row;gap:2px;flex:none}
.tbc-faces .tph-av{width:26px;height:26px}
.tbc-faces .tph-ini{font-size:10px}
.tbc-photo{max-width:100%;max-height:calc(100dvh - 120px);display:block;margin:0 auto;border-radius:8px}
`;
    function tbcWindow(ov, card) {
      let fit2 = () => {
        let pic = card.querySelector(".tlv-map-big, .tbc-photo");
        if (!pic || (pic.style.width = pic.style.height = "", !card.classList.contains("sized"))) return;
        let others = [...card.children].filter((c) => !c.contains(pic) && !c.classList.contains("lw-grip")).reduce((n, c) => n + c.offsetHeight + 8, 0), W = card.clientWidth - 24, H = Math.max(60, card.clientHeight - others - 24), r = parseFloat(pic.style.aspectRatio) || pic.naturalWidth / pic.naturalHeight || 1.5, w = Math.min(W, H * r);
        pic.style.width = Math.floor(w) + "px", pic.style.height = Math.floor(w / r) + "px", pic.style.maxHeight = "none", pic.style.margin = "0 auto";
      }, win = makeWindow({ host: ov, el: () => card, drag: ".tlv-ov-head", min: [300, 240], off: () => window.innerWidth <= 700, get: () => tbcStore.get("geo_big", null), set: (g) => tbcStore.set("geo_big", g), changed: fit2 });
      win.fit = fit2, win.place(), __B.onWindow("resize", win.place);
      let gone = ov.remove;
      return ov.remove = function() {
        window.removeEventListener("resize", win.place), gone.call(ov);
      }, win;
    }
    function tbcOpenPicture(srcs, title, caption) {
      document.querySelectorAll(".tlv-overlay").forEach((e) => e.remove());
      let ov = document.createElement("div");
      ov.className = "tlv-overlay";
      let card = document.createElement("div");
      card.className = "tlv-ov-card", ov.appendChild(card);
      let head = document.createElement("div");
      head.className = "tlv-ov-head";
      let t = document.createElement("div");
      t.className = "tlv-ov-title", t.textContent = title;
      let x = document.createElement("button");
      x.className = "tlv-ov-close", x.textContent = "×", x.title = "Close", head.appendChild(t), head.appendChild(x), card.appendChild(head);
      let img = document.createElement("img");
      img.className = "tbc-photo", img.alt = title, img.referrerPolicy = "no-referrer";
      let k = 0;
      if (img.onerror = () => {
        k++, k < srcs.length && (img.src = srcs[k]);
      }, img.src = srcs[0], card.appendChild(img), caption) {
        let f = document.createElement("div");
        f.className = "tlv-ov-foot", f.textContent = caption, card.appendChild(f);
      }
      let done = () => {
        ov.remove(), __B.offDocument("keydown", esc);
      }, esc = (e) => {
        e.key === "Escape" && done();
      };
      x.onclick = done, ov.addEventListener("click", (e) => {
        (e.target === ov || e.target === img) && done();
      }), __B.onDocument("keydown", esc), __B.root.appendChild(ov);
      let win = tbcWindow(ov, card);
      img.addEventListener("load", win.fit);
    }
    function tbcMountScene(root, L, hooks) {
      let el = document.createElement("div");
      el.className = "tbc", root.appendChild(el);
      let h = (tag, cls, txt) => {
        let e = document.createElement(tag);
        return cls && (e.className = cls), txt != null && (e.textContent = txt), e;
      }, place = null, meta = {}, party = null, day = null, imgIdx = 0, srcIdx = 0, collapsed = !!tbcStore.get("collapsed", !1), showSettings = !1, partyBox = h("div"), hud = phMountHud(partyBox, { pin: hooks.pinLook, refresh: hooks.refresh, noSettings: !0, noHead: !0 });
      function topBar() {
        let top = h("div", "tbc-top"), title = h("span", "tbc-title", "✦ TBATE Companion");
        top.appendChild(title);
        let gear = h("button", null, "⚙");
        gear.title = "Settings", gear.onclick = () => {
          showSettings = !showSettings, showSettings && (collapsed = !1), draw();
        };
        let fold = h("button", null, collapsed ? "▾" : "▴");
        if (fold.title = collapsed ? "Expand" : "Collapse", fold.onclick = () => {
          collapsed = !collapsed, tbcStore.set("collapsed", collapsed), hooks.onCollapse && hooks.onCollapse(collapsed), draw();
        }, top.appendChild(gear), top.appendChild(fold), hooks.close) {
          let x = h("button", null, "×");
          x.title = "Hide (bring it back from the extensions menu)", x.onclick = hooks.close, top.appendChild(x);
        }
        return top;
      }
      function hero() {
        let box = h("div", "tbc-hero");
        if (!place || !place.loc)
          return box.appendChild(h("div", "tbc-empty", place && place.line ? "Not in the place index yet: " + place.line : "Waiting for a reply with the ◆ place line of the WORLD STATE header.")), day && box.appendChild(h("span", "tbc-chip", day)), box;
        let list = place.pics.list;
        if (list.length) {
          let i = Math.min(imgIdx, list.length - 1), im = list[i], img = document.createElement("img");
          if (img.className = "tbc-pic", img.alt = L.label(place.loc), img.referrerPolicy = "no-referrer", img.decoding = "async", img.src = im.srcs[srcIdx] || im.srcs[0], img.onerror = () => {
            if (srcIdx + 1 < im.srcs.length) {
              srcIdx++, img.src = im.srcs[srcIdx];
              return;
            }
            if (i + 1 < list.length) {
              imgIdx = i + 1, srcIdx = 0, draw();
              return;
            }
            img.remove();
          }, img.onclick = () => tbcOpenPicture(im.srcs, "◆ " + L.label(place.loc), (place.pics.own ? "" : "Picture of " + L.label(place.pics.owner) + ", the nearest place with one. ") + (im.a ? "Art: " + im.a : "")), box.appendChild(img), list.length > 1) {
            let nav = h("div", "tbc-nav"), p = h("button", null, "‹"), n = h("button", null, "›");
            p.onclick = (e) => {
              e.stopPropagation(), imgIdx = (i - 1 + list.length) % list.length, srcIdx = 0, draw();
            }, n.onclick = (e) => {
              e.stopPropagation(), imgIdx = (i + 1) % list.length, srcIdx = 0, draw();
            }, nav.appendChild(p), nav.appendChild(h("span", null, i + 1 + "/" + list.length)), nav.appendChild(n), box.appendChild(nav);
          }
        }
        day && box.appendChild(h("span", "tbc-chip", day));
        let shade = h("div", "tbc-shade");
        shade.appendChild(h("div", "tbc-place", "◆ " + (place.transit && place.transit.from && place.transit.to ? L.label(place.transit.from) + " → " + L.label(place.transit.to) : L.label(place.loc)))), shade.appendChild(h("div", "tbc-crumb", place.crumb.slice(0, -1).join(" › ") || " ")), box.appendChild(shade);
        let plan = lvMapPlan(L, place);
        if (plan && !plan.offmap && tbcStore.get("mini", !0)) {
          let mini = h("div", "tbc-mini");
          mini.title = plan.caption + " · Click for the big map", mini.appendChild(lvMapFigure(plan, "")), mini.appendChild(h("div", "tbc-mini-tip", "🔍 Map")), mini.onclick = (e) => {
            e.stopPropagation(), lvOpenMapOverlay(L, place, "");
          }, box.appendChild(mini), shade.classList.add("tbc-withmap");
        }
        return box;
      }
      function placeNote() {
        if (!place || !place.loc) return null;
        let bits = [];
        meta.pinned ? bits.push("Place pinned by you.") : place.via === "prose" && bits.push("Place guessed from the story text."), place.pics.list.length ? place.pics.own || bits.push("Picture: " + L.label(place.pics.owner) + " (nearest place with one).") : bits.push("No picture for this place yet.");
        let plan = lvMapPlan(L, place);
        return plan && plan.offmap && bits.push(plan.offmap), bits.length ? h("div", "tbc-note", bits.join(" ")) : null;
      }
      function compact() {
        let row = h("div", "tbc-compact");
        row.title = "Expand", row.onclick = () => {
          collapsed = !1, tbcStore.set("collapsed", !1), hooks.onCollapse && hooks.onCollapse(!1), draw();
        };
        let im = place && place.loc && place.pics.list[0];
        if (im) {
          let t = document.createElement("img");
          t.className = "tbc-th", t.alt = "";
          let k = 0;
          t.onerror = () => {
            k++, k < im.srcs.length ? t.src = im.srcs[k] : t.remove();
          }, t.src = im.srcs[0], row.appendChild(t);
        }
        let nm = h("div", "tbc-cname");
        if (nm.appendChild(h("b", null, place && place.loc ? "◆ " + L.label(place.loc) : "Where am I?")), nm.appendChild(h("div", "tbc-note", [day, phWhen(party)].filter(Boolean).join(" · "))), row.appendChild(nm), party && party.members.length) {
          let f = h("div", "tbc-faces tph");
          for (let m of party.members.slice(0, 5)) f.appendChild(phAvatar(m, m.pick && m.pick.p, 26));
          row.appendChild(f);
        }
        return row;
      }
      function settings() {
        let wrap = h("div"), pin = h("details");
        pin.open = !!meta.pinned, pin.appendChild(h("summary", null, meta.pinned ? "Pinned place" : "Wrong place? Pick it"));
        let q = document.createElement("input");
        q.type = "text", q.placeholder = "Search places (e.g. Vildorial)";
        let res = h("div", "tbc-results");
        if (q.addEventListener("input", () => {
          res.textContent = "";
          for (let l of L.search(q.value)) {
            let b = h("button", null, L.breadcrumb(l).slice(-3).join(" › "));
            b.onclick = () => hooks.pinPlace(l.i), res.appendChild(b);
          }
        }), pin.appendChild(q), pin.appendChild(res), meta.pinned) {
          let u = h("button", "tbc-btn", "Unpin (follow the story again)");
          u.onclick = () => hooks.pinPlace(null), pin.appendChild(u);
        }
        wrap.appendChild(pin);
        let st = h("details");
        st.open = !0, st.appendChild(h("summary", null, "Settings"));
        let lv = lvSettings(), ph = phSettings(), tog = (label, get, set) => {
          let lab = h("label"), c = document.createElement("input");
          c.type = "checkbox", c.checked = !!get(), c.onchange = () => {
            set(c.checked), hooks.refresh(), draw();
          }, lab.appendChild(c), lab.appendChild(h("span", null, label)), st.appendChild(lab);
        };
        return tog("Mini map in the corner of the picture", () => tbcStore.get("mini", !0), (v) => tbcStore.set("mini", v)), tog("Show people who are also in the scene", () => ph.near, (v) => {
          let x = phSettings();
          x.near = v, phSaveSettings(x);
        }), tog("Place and party strip on each story message", () => lv.strip, (v) => {
          let a = lvSettings();
          a.strip = v, lvSaveSettings(a);
          let b = phSettings();
          b.strip = v, phSaveSettings(b);
        }), tog("Guess the place from the story text when a reply has no place line", () => lv.prose, (v) => {
          let a = lvSettings();
          a.prose = v, lvSaveSettings(a);
        }), tog("Use maps as the picture when a place has no other picture", () => lv.maps, (v) => {
          let a = lvSettings();
          a.maps = v, lvSaveSettings(a);
        }), tog("I added my own place pictures named after place IDs (TBL-0004.webp)", () => lv.mine, (v) => {
          let a = lvSettings();
          a.mine = v, lvSaveSettings(a);
        }), tog("Load from the web when a picture is missing (off: everything comes from the extension)", () => TBC_WEB(), (v) => tbcStore.set("web", v)), st.appendChild(h("div", "tbc-note", "Everything is read from the WORLD STATE header in your browser. Nothing is sent to the model and nothing is added to the prompt.")), wrap.appendChild(st), wrap;
      }
      function draw() {
        if (el.textContent = "", el.appendChild(topBar()), collapsed) {
          el.appendChild(compact());
          return;
        }
        el.appendChild(hero());
        let note = placeNote();
        note && el.appendChild(note), el.appendChild(h("div", "tbc-sec", "Party" + (party && party.time ? " · " + phWhen(party) : ""))), el.appendChild(partyBox), showSettings && el.appendChild(settings());
      }
      return draw(), {
        setPlace(v, m) {
          let changed = !place || !v || !place.loc || !v.loc || place.loc.i !== v.loc.i;
          place = v, meta = m || {}, changed && (imgIdx = 0, srcIdx = 0), draw();
        },
        setParty(v) {
          if (party = v, hud.update(v), collapsed) draw();
          else {
            let sec = el.querySelector(".tbc-sec");
            sec && (sec.textContent = "Party" + (v && v.time ? " · " + phWhen(v) : ""));
          }
        },
        setDay(d) {
          d !== day && (day = d, draw());
        },
        redraw: draw
      };
    }
    (function() {
      let ST = () => __B.st && __B.st.getContext ? __B.st.getContext() : null;
      function boot() {
        let c = ST();
        if (!c) {
          setTimeout(boot, 500);
          return;
        }
        let L = createLocator(TBATE_INDEX), R = createPartyReader(TBATE_PORTRAITS), style = document.createElement("style");
        style.id = "tbc-style", style.textContent = PH_CSS + LV_CSS + TBC_CSS + `
#tbc-float{position:fixed;right:12px;top:64px;width:min(350px,94vw);max-height:calc(100dvh - 80px);display:flex;flex-direction:column;overflow:hidden;z-index:3000;border-radius:14px;box-sizing:border-box;
  background:var(--SmartThemeBlurTintColor,#1b1a26ee);backdrop-filter:blur(8px);border:1px solid rgba(124,92,255,.45);box-shadow:0 8px 32px #0007}
#tbc-float.tbc-hidden,#tbc-float.tbc-away{display:none}
#tbc-float .tbc-scroll{overflow:auto;flex:1 1 auto;min-height:0;padding:10px;scrollbar-width:thin}
#tbc-float .tbc-top{touch-action:none;cursor:grab;margin:-10px -10px 0;padding:10px 12px 4px}#tbc-float .tbc-top .tbc-title{cursor:inherit}#tbc-float.lw-moving .tbc-top{cursor:grabbing}
#tbc-float.sized .tbc-hero{aspect-ratio:auto;height:var(--hero);flex:none}
.tlv-ov-card{position:relative}.tlv-ov-head{cursor:grab;touch-action:none}
@media(min-width:701px){.tlv-overlay{background:none!important;backdrop-filter:none!important;pointer-events:none}.tlv-ov-card{pointer-events:auto;box-shadow:0 16px 50px #000a}}
.tbc-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:2px 0 6px}
.tbc-row .tlv-strip,.tbc-row .tph-strip{margin:0}`, document.head.appendChild(style);
        let box = document.createElement("div");
        box.id = "tbc-float", box.className = tbcStore.get("st_open", window.innerWidth >= 900) ? "" : "tbc-hidden", __B.root.appendChild(box);
        let inner = document.createElement("div");
        inner.className = "tbc-scroll", box.appendChild(inner);
        let old = tbcStore.get("st_pos", null);
        old && !tbcStore.get("geo", null) && tbcStore.set("geo", { x: old.x, y: old.y }), tbcStore.set("st_pos", null);
        let win = makeWindow({
          host: box,
          el: () => box,
          drag: ".tbc-top",
          min: [240, 200],
          small: () => !!tbcStore.get("collapsed", !1),
          get: () => tbcStore.get("geo", null),
          set: (g) => tbcStore.set("geo", g),
          changed: (b, g) => {
            g && g.w && b.style.setProperty("--hero", Math.round(Math.max(110, Math.min(g.w * 0.62, (g.h || window.innerHeight * 0.8) * 0.5))) + "px");
          }
        });
        __B.onWindow("resize", win.place);
        let asked = !1, here = () => {
          let x = ST(), ch = x.characters && x.characters[x.characterId];
          return /tbate|beginning after the end/i.test((x.name2 || "") + " " + (ch && ch.name || "")) || /dicathen|alacrya|epheotus|TB-ARC/i.test(String(((x.chat || []).filter((m) => !m.is_user).pop() || {}).mes || "").slice(0, 3e3));
        };
        function away() {
          let mine = here(), was = box.classList.contains("tbc-away");
          box.classList.toggle("tbc-away", !(mine || asked)), was && win.place();
        }
        function toggle(open) {
          open = open ?? (box.classList.contains("tbc-hidden") || box.classList.contains("tbc-away")), asked = !!open, box.classList.toggle("tbc-hidden", !open), tbcStore.set("st_open", open), away(), win.place();
        }
        c.lumi && (c.lumi.menu("Open or close the panel", () => toggle()), c.lumi.menu("TBATE map", () => lvOpenMapOverlay(L, lv.current, "")));
        let menu = document.getElementById("extensionsMenu");
        if (menu) {
          let item = document.createElement("div");
          item.className = "list-group-item flex-container flexGap5 interactable", item.tabIndex = 0, item.innerHTML = '<div class="fa-solid fa-map-location-dot extensionsMenuExtensionButton"></div>TBATE Companion', item.onclick = () => toggle(), menu.appendChild(item);
        }
        let scene = null, lv = lvController(L, (view, meta) => {
          scene && scene.setPlace(view, meta);
        }), ph = phController(R, (v) => {
          scene && scene.setParty(v);
        });
        scene = tbcMountScene(inner, L, {
          pinPlace: (id) => lv.pin(id),
          pinLook: (id, n) => {
            ph.pin(id, n), scanLatest();
          },
          refresh: () => {
            lv.refresh(), restripAll();
          },
          close: () => toggle(!1),
          onCollapse: () => win.place()
        });
        let chatId = () => {
          let x = ST();
          return x.getCurrentChatId && x.getCurrentChatId() || x.chatId || null;
        }, dayKey = () => "day:" + (chatId() || "none");
        function setChat() {
          lv.setChat(chatId()), ph.setChat(chatId()), scene.setDay(tbcStore.get(dayKey(), null));
        }
        let views = /* @__PURE__ */ new Map();
        function decorateBanner(mes, view) {
          let ban = mes.querySelector('.mes_text [data-tbate-hud="place"]');
          if (!ban) return !1;
          if (ban.querySelectorAll(".tlv-hudthumb,.tlv-mapbtn").forEach((e) => e.remove()), !view || !view.loc) return !0;
          let btn = document.createElement("span");
          btn.className = "tlv-mapbtn", btn.textContent = "🗺 Map", btn.title = "Show where you are on the map", ban.insertBefore(btn, ban.firstChild);
          let im = view.pics && view.pics.list[0];
          if (im && lvSettings().strip) {
            let t = document.createElement("img");
            t.className = "tlv-hudthumb", t.alt = "", t.src = im.srcs[0];
            let all = view.pics.list.flatMap((p) => p.srcs), k = 0;
            t.addEventListener("error", () => {
              k++, k < all.length ? t.src = all[k] : t.remove();
            }), ban.insertBefore(t, ban.firstChild);
          }
          return !0;
        }
        function stripFor(i, view, party) {
          let at = c.lumi && c.lumi.slots().find((x) => x.i === i), mes = c.lumi ? null : document.querySelector('#chat .mes[mesid="' + i + '"]');
          if (!mes && !at) return;
          at ? at.put(null) : mes.querySelectorAll(".tbc-row").forEach((e) => e.remove()), view && view.loc && views.set(String(i), view);
          let banner = !at && decorateBanner(mes, view);
          if (!lvSettings().strip || !here()) return;
          let row = document.createElement("div");
          if (row.className = "tbc-row", !banner && view && view.loc) {
            let holder = document.createElement("div");
            holder.innerHTML = lvStripHtml(view, L);
            let w = holder.firstElementChild;
            lvWireStripImage(w, view), row.appendChild(w), w.title = "Open the map", w.addEventListener("click", () => lvOpenMapOverlay(L, view, ""));
          }
          let faces = party && phStripEl(party);
          if (faces && (faces.title = "Open the TBATE Companion", faces.addEventListener("click", () => toggle(!0)), row.appendChild(faces)), !row.childNodes.length) return;
          if (at) {
            at.put(row);
            return;
          }
          let tgt = mes.querySelector(".mes_text");
          tgt && tgt.parentNode.insertBefore(row, tgt);
        }
        function readIndex(i, latest) {
          let x = ST(), m = x.chat && x.chat[i];
          if (!m || m.is_system || m.is_user) return null;
          let v = lv.read(m.mes, { isUser: !1, latest }), p = ph.read(m.mes, { latest });
          if (latest) {
            let d = tbcDayLine(m.mes);
            d && (tbcStore.set(dayKey(), d), scene.setDay(d));
          }
          return stripFor(i, v, p), v || p;
        }
        function scanLatest() {
          let x = ST();
          if (lv.chatId !== chatId() && setChat(), !x.chat) return;
          let from = Math.max(0, x.chat.length - 40), lastWith = -1;
          for (let i = x.chat.length - 1; i >= from; i--) {
            let m = x.chat[i];
            if (m && !m.is_user && !m.is_system && (R.header(m.mes) || L.placeLine(m.mes))) {
              lastWith = i;
              break;
            }
          }
          for (let i = from; i < x.chat.length; i++) readIndex(i, i === lastWith);
          away();
        }
        function restripAll() {
          c.lumi ? c.lumi.slots().forEach((s) => s.node && s.put(null)) : document.querySelectorAll("#chat .tbc-row").forEach((e) => e.remove()), scanLatest();
        }
        if (__B.onDocument("click", (e) => {
          let t = e.target && e.target.closest && e.target.closest('.mes_text [data-tbate-hud="place"]');
          if (!t) return;
          let mes = t.closest(".mes"), i = mes && mes.getAttribute("mesid");
          if (i == null) return;
          let v = views.get(String(i));
          if (!v) {
            let x = ST(), m = x.chat && x.chat[Number(i)];
            if (m) {
              let r = L.locate(m.mes, { proseFallback: !1 });
              v = r ? lvView(L, r, lvSettings()) : null;
            }
          }
          e.preventDefault(), e.stopPropagation(), lvOpenMapOverlay(L, v || lv.current, "");
        }, !0), menu) {
          let item2 = document.createElement("div");
          item2.className = "list-group-item flex-container flexGap5 interactable", item2.tabIndex = 0, item2.innerHTML = '<div class="fa-solid fa-map extensionsMenuExtensionButton"></div>TBATE map', item2.onclick = () => lvOpenMapOverlay(L, lv.current, ""), menu.appendChild(item2);
        }
        let E = c.eventTypes || c.event_types, on = (n, f) => {
          E && E[n] && c.eventSource.on(E[n], f);
        }, last = () => {
          let x = ST();
          return (x.chat ? x.chat.length : 1) - 1;
        };
        on("CHARACTER_MESSAGE_RENDERED", (i) => {
          readIndex(Number(i), Number(i) === last()), away();
        }), on("MESSAGE_SWIPED", (i) => setTimeout(() => readIndex(Number(i), Number(i) === last()), 50)), on("MESSAGE_EDITED", (i) => setTimeout(() => readIndex(Number(i), Number(i) === last()), 50)), on("MESSAGE_UPDATED", (i) => setTimeout(() => readIndex(Number(i), Number(i) === last()), 50)), on("MESSAGE_DELETED", () => setTimeout(scanLatest, 50)), on("CHAT_CHANGED", () => setTimeout(() => {
          setChat(), scanLatest();
        }, 200)), on("MORE_MESSAGES_LOADED", () => setTimeout(scanLatest, 100)), setChat(), scanLatest(), win.place();
      }
      document.readyState === "loading" ? __B.onDocument("DOMContentLoaded", boot) : boot();
    })();
  })();
}

// shared/bridge.js
var EV = {
  APP_INITIALIZED: "app_initialized",
  APP_READY: "app_ready",
  CHAT_CHANGED: "chat_id_changed",
  MESSAGE_SENT: "message_sent",
  MESSAGE_RECEIVED: "message_received",
  USER_MESSAGE_RENDERED: "user_message_rendered",
  CHARACTER_MESSAGE_RENDERED: "character_message_rendered",
  MESSAGE_SWIPED: "message_swiped",
  MESSAGE_DELETED: "message_deleted",
  MESSAGE_EDITED: "message_edited",
  MESSAGE_UPDATED: "message_updated",
  MORE_MESSAGES_LOADED: "more_messages_loaded",
  GENERATION_STARTED: "generation_started",
  GENERATION_AFTER_COMMANDS: "generation_after_commands",
  GENERATION_ENDED: "generation_ended",
  GENERATION_STOPPED: "generation_stopped",
  MESSAGE_SWIPE_DELETED: "message_swipe_deleted",
  WORLD_INFO_ACTIVATED: "world_info_activated",
  WORLDINFO_ENTRIES_LOADED: "worldinfo_entries_loaded",
  CONNECTION_PROFILE_LOADED: "connection_profile_loaded",
  SETTINGS_UPDATED: "settings_updated"
}, PAGE = 200;
function createBridge(L, opt) {
  let dead = !1, undo = [], log = (...a) => console.warn(`[${opt.name}]`, ...a), root = document.documentElement, hooks = /* @__PURE__ */ new Set(), listen = (target) => (type2, fn, o) => {
    target.addEventListener(type2, fn, o), o?.once || hooks.add({ target, type: type2, fn, o });
  }, unlisten = (target) => (type2, fn, o) => {
    target.removeEventListener(type2, fn, o);
    for (let h of hooks) if (h.target === target && h.type === type2 && h.fn === fn) {
      hooks.delete(h);
      break;
    }
  }, every = (fn, ms) => {
    let t = setInterval(fn, ms);
    return undo.push(() => clearInterval(t)), t;
  }, heard = /* @__PURE__ */ new Map(), eventSource = {
    on(e, f) {
      return e && f && (heard.has(e) || heard.set(e, /* @__PURE__ */ new Set()), heard.get(e).add(f)), this;
    },
    once(e, f) {
      let g = (...a) => (this.off(e, g), f(...a));
      return this.on(e, g);
    },
    off(e, f) {
      return heard.get(e)?.delete(f), this;
    },
    removeListener(e, f) {
      return this.off(e, f);
    },
    makeFirst(e, f) {
      let s = heard.get(e);
      return heard.set(e, /* @__PURE__ */ new Set([f, ...s || []])), this;
    },
    makeLast(e, f) {
      return this.off(e, f), this.on(e, f);
    },
    async emit(e, ...a) {
      if (!dead)
        for (let f of [...heard.get(e) || []])
          try {
            await f(...a);
          } catch (x) {
            log(e, x);
          }
    }
  }, chatId = null, charId = null, charName = "", rows = [], chat = [], index = /* @__PURE__ */ new Map(), loading = 0, shown = (m) => {
    let s = Array.isArray(m.swipes) && m.swipes[m.swipe_id];
    return typeof s == "string" && !m.content ? s : String(m.content ?? "");
  }, conv = (m, old) => Object.assign(old || {}, {
    id: m.id,
    mes: shown(m),
    name: m.name,
    is_user: !!m.is_user,
    is_system: !!m.extra?.hidden || m.extra?.spindle_role === "system",
    send_date: m.send_date,
    swipe_id: m.swipe_id || 0,
    swipes: (m.swipes || []).map((x, i) => i === (m.swipe_id || 0) ? shown(m) : x ?? ""),
    extra: old?.extra || {}
  }), byOrder = (a, b) => a.index_in_chat - b.index_in_chat, fresh = null;
  function rebuild() {
    let was = new Map(chat.map((m) => [m.id, m])), saved = meta.lumi_rows || {};
    rows.sort(byOrder), chat.length = 0, index = /* @__PURE__ */ new Map();
    let empty = rows.at(-1);
    for (let r of rows) {
      if (r === empty && !r.is_user && (r.swipes?.length || 0) < 2 && !String(shown(r) || "").trim()) continue;
      let old = was.get(r.id);
      !old && fresh && !r.is_user && shown(r) === fresh.mes && (old = fresh, fresh = null, setTimeout(saveMarks, 0)), index.set(r.id, chat.length), chat.push(conv(r, old || (saved[r.id] ? { ...saved[r.id] } : null)));
    }
  }
  let OWN = /* @__PURE__ */ new Set(["id", "mes", "name", "is_user", "is_system", "send_date", "swipe_id", "swipes", "extra", "swipe_info"]);
  function saveMarks() {
    let all = {};
    for (let m of chat) {
      if (!m.id) continue;
      let o = Object.fromEntries(Object.entries(m).filter(([k]) => !OWN.has(k)));
      Object.keys(o).length && (all[m.id] = o);
    }
    return !Object.keys(all).length && !meta.lumi_rows ? Promise.resolve() : (meta.lumi_rows = all, saveMeta());
  }
  let lastUser = null, lastReply = "", mark = (m) => `${m.id}|${m.swipe_id}|${m.mes.length}`, quiet = () => {
    let u = [...chat].reverse().find((m) => m.is_user), r = chat[chat.length - 1];
    lastUser = u?.id || null, lastReply = r && !r.is_user ? mark(r) : "";
  };
  async function announce(done) {
    let i = chat.length - 1, m = chat[i];
    m && (m.is_user && m.id !== lastUser && (lastUser = m.id, await eventSource.emit(EV.MESSAGE_SENT, i)), done && !m.is_user && mark(m) !== lastReply && (lastReply = mark(m), await eventSource.emit(EV.MESSAGE_RECEIVED, i, "normal")));
  }
  function merge(list, whole) {
    if (!list?.length) return;
    let have = new Map(rows.map((r) => [r.id, r]));
    for (let m of list) {
      if (m.chat_id && m.chat_id !== chatId) continue;
      let o = have.get(m.id);
      o && (o.revision || 0) > (m.revision || 0) || have.set(m.id, m);
    }
    if (rows = [...have.values()], whole) {
      let ids = new Set(list.map((m) => m.id)), from = Math.min(...list.map((m) => m.index_in_chat));
      rows = rows.filter((r) => r.index_in_chat < from || ids.has(r.id));
    }
  }
  let recent = () => {
    try {
      return L.messages.getRecent(PAGE) || [];
    } catch {
      return [];
    }
  };
  function fromStore() {
    let r = recent();
    if (r.length && r[0].chat_id === chatId) merge(r, !0);
    else if (!r.length && !loading)
      try {
        L.messages.listMessageIds().length || (rows = []);
      } catch {
      }
    rebuild();
  }
  async function loadAll(id) {
    loading++;
    try {
      let page = await L.chats.getMessages(id, { limit: PAGE, tail: !0 }), list = page.data || [];
      for (; list.length && list.length < (page.total || 0) && id === chatId; ) {
        let first = [...list].sort(byOrder)[0], r = await fetch(`/api/v1/chats/${encodeURIComponent(id)}/messages?limit=1000&beforeIndex=${first.index_in_chat}&beforeId=${encodeURIComponent(first.id)}`, { credentials: "same-origin" });
        if (!r.ok) break;
        let more2 = (await r.json()).data || [];
        if (!more2.length) break;
        list = [...more2, ...list];
      }
      if (id !== chatId || dead) return;
      rows = list, fromStore();
    } catch (e) {
      log("Could not read the older messages", e), id === chatId && fromStore();
    } finally {
      loading--;
    }
  }
  let asked = /* @__PURE__ */ new Map(), nr = 0, talks = !!opt.backend, send = (m) => {
    try {
      L.sendToBackend(m);
    } catch (e) {
      log(e);
    }
  }, ask = (m, ms = 6e3) => new Promise((ok, no) => {
    let id = `${Date.now()}-${++nr}`, t = setTimeout(() => {
      asked.delete(id), no(new Error("no answer from the extension backend"));
    }, ms);
    asked.set(id, (v) => {
      clearTimeout(t), v?.error ? no(new Error(v.error)) : ok(v);
    }), send({ ...m, id });
  }), prompts = /* @__PURE__ */ new Map(), before = [], notes = () => [...prompts].filter(([, p]) => p.value).map(([key, p]) => ({ key, ...p })), sending = 0, pushNotes = () => {
    talks && (clearTimeout(sending), sending = setTimeout(() => {
      !dead && chatId && send({ t: "notes", chat: chatId, notes: notes() });
    }, 120));
  };
  talks && undo.push(L.onBackendMessage(async (m) => {
    if (!(dead || !m)) {
      if (m.t === "answer") {
        asked.get(m.id)?.(m), asked.delete(m.id);
        return;
      }
      if (m.t === "want") {
        if (m.chat !== chatId) return;
        let stop = !1;
        m.gate && send({ t: "busy", req: m.req });
        try {
          let p = await L.chats.getMessages(chatId, { limit: 20, tail: !0 });
          if (merge(p.data, !0), rebuild(), await announce(), await eventSource.emit(EV.GENERATION_AFTER_COMMANDS, m.type || "normal", {}, !1), m.gate) for (let f of before) await f(m.type || "normal") && (stop = !0);
        } catch (e) {
          log(e);
        }
        send({ t: "notes", chat: chatId, notes: notes(), req: m.req, stop });
      }
    }
  }));
  let meta = {}, metaOf = null, saving = 0, cache = (id) => `${opt.id}:chat:${id}`;
  async function loadMeta(id) {
    let m = null;
    if (talks && id)
      try {
        m = (await ask({ t: "meta.get", chat: id })).data;
      } catch (e) {
        log(e);
      }
    if (!m)
      try {
        m = JSON.parse(localStorage.getItem(cache(id)) || "null");
      } catch {
      }
    id === chatId && (meta = m || {}, metaOf = id);
  }
  let saveMeta = () => {
    if (!metaOf) return Promise.resolve();
    let id = metaOf, data = JSON.parse(JSON.stringify(meta));
    if (!talks) {
      try {
        localStorage.setItem(cache(id), JSON.stringify(data));
      } catch {
      }
      return Promise.resolve();
    }
    return ask({ t: "meta.set", chat: id, data }).catch((e) => {
      log("Could not save", e);
      try {
        localStorage.setItem(cache(id), JSON.stringify(data));
      } catch {
      }
    });
  }, saveMetaSoon = () => {
    clearTimeout(saving);
    let id = metaOf;
    saving = setTimeout(() => {
      id === metaOf && saveMeta();
    }, 300);
  }, lastName = (user) => {
    for (let i = chat.length - 1; i >= 0; i--) if (chat[i].is_user === user && chat[i].name) return chat[i].name;
    return "";
  }, slots = /* @__PURE__ */ new Map(), pic = null, more = document.createElement("div"), dropSlots = () => {
    for (let s of slots.values())
      try {
        L.dom.uninject(s.el);
      } catch {
      }
    slots.clear();
  }, context = {
    host: "lumiverse",
    eventSource,
    eventTypes: EV,
    event_types: EV,
    mainApi: "openai",
    groups: [],
    groupId: null,
    extensionPrompts: {},
    get chat() {
      return chat;
    },
    get chatId() {
      return chatId || "";
    },
    getCurrentChatId: () => chatId || void 0,
    get chatMetadata() {
      return meta;
    },
    saveMetadata: saveMeta,
    saveMetadataDebounced: saveMetaSoon,
    saveChat: () => saveMarks(),
    /** Puts a message that the companion wrote itself into the chat. */
    addOneMessage(m) {
      return fresh = m, ask({ t: "append", chat: chatId, message: { role: "assistant", content: m.mes, name: m.name, ...charId ? { characterId: charId } : {} } }, 15e3).catch((e) => {
        fresh = null, log(e), tell(opt.name, "Could not write into the chat. Give the extension its permissions in the Extensions panel.", 9e3);
      });
    },
    get name1() {
      return lastName(!0) || "You";
    },
    get name2() {
      return charName || lastName(!1);
    },
    get characterId() {
      return charId ? 0 : void 0;
    },
    get characters() {
      return charId ? [{ name: charName, avatar: charId, data: context.card?.data || context.card || {}, ...context.card || {} }] : [];
    },
    card: null,
    setExtensionPrompt(key, value, position = 1, depth = 0, scan = !1, role = 0) {
      let n = { value: String(value || ""), position, depth, scan: !!scan, role: role || 0 }, o = prompts.get(key);
      o && JSON.stringify(o) === JSON.stringify(n) || (prompts.set(key, n), pushNotes());
    },
    ogHost: "lumiverse",
    ogType: (text) => type(text),
    lumi: {
      root,
      ctx: L,
      ask,
      send,
      notes,
      beforePrompt: (f) => before.push(f),
      /** One place above each visible message where the companion may put its strip. */
      slots() {
        let out = [], list = [];
        try {
          list = L.dom.listMessageElements();
        } catch {
          return out;
        }
        let seen = /* @__PURE__ */ new Set();
        for (let { messageId, element } of list) {
          if (seen.has(messageId) || element.parentElement?.closest("[data-message-id]")) continue;
          seen.add(messageId);
          let i = index.get(messageId);
          i != null && out.push({
            i,
            get node() {
              return slots.get(messageId)?.el.querySelector(".lumi-slot")?.firstElementChild || null;
            },
            element,
            put(n) {
              let s = slots.get(messageId);
              if (!n) {
                s && (L.dom.uninject(s.el), slots.delete(messageId));
                return;
              }
              (!s || !s.el.isConnected) && (s && L.dom.uninject(s.el), s = { el: L.dom.inject(element, '<div class="lumi-slot"></div>', opt.below ? "beforeend" : "afterbegin") }, s.el.style.cssText = "position:relative;z-index:2;max-width:100%;pointer-events:auto", slots.set(messageId, s)), s.el.querySelector(".lumi-slot").replaceChildren(n);
            }
          });
        }
        return out;
      },
      /** The player's picture, as Lumiverse shows it beside their messages. */
      userPic() {
        try {
          for (let { messageId, element } of L.dom.listMessageElements()) {
            if (!chat[index.get(messageId)]?.is_user) continue;
            let p = element.querySelector('img[class*="vatar"]');
            if (p?.src) {
              pic = { src: p.src };
              break;
            }
          }
        } catch {
        }
        return pic;
      },
      /** Lumiverse draws a card's own windows in closed-off boxes inside the message; look in there as well. */
      findAll(q) {
        let out = [];
        try {
          for (let { element } of L.dom.listMessageElements()) {
            out.push(...element.querySelectorAll(q));
            for (let e of element.querySelectorAll("*")) e.shadowRoot && out.push(...e.shadowRoot.querySelectorAll(q));
          }
        } catch {
        }
        return out;
      },
      onDocument: listen(document),
      menu: (label, fn) => menu(label, fn),
      more,
      scrollTo(i) {
        let e = chat[i] && L.dom.findMessageElement(chat[i].id);
        return e ? (e.scrollIntoView({ block: "center" }), !0) : !1;
      }
    }
  };
  function type(text) {
    let c = L.composer;
    try {
      let s = c?.getState();
      if (s?.mounted) {
        c.setText(s.text ? `${s.text.replace(/\s+$/, "")} ${text}` : text), c.focus();
        return;
      }
    } catch (e) {
      log(e);
    }
    navigator.clipboard?.writeText(text).then(() => tell("Copied", "Paste it into the message box.")).catch(() => {
    });
  }
  function tell(title, text, ms = 5e3) {
    let d = document.createElement("div");
    d.setAttribute("role", "status"), d.style.cssText = "position:fixed;right:16px;top:16px;z-index:10050;max-width:min(340px,90vw);padding:11px 15px;border-radius:12px;background:#1d1a24;color:#f3eefc;border:1px solid #ffffff33;box-shadow:0 8px 30px #000a;font:14px/1.4 system-ui,sans-serif";
    let b = document.createElement("b");
    b.textContent = title || opt.name, b.style.display = "block", d.append(b, String(text || "").replace(/<[^>]+>/g, "")), root.append(d);
    let t = setTimeout(() => d.remove(), ms);
    d.onclick = () => {
      clearTimeout(t), d.remove();
    }, undo.push(() => d.remove());
  }
  let plain = (s) => {
    let t = document.createElement("textarea");
    return t.innerHTML = String(s ?? "").replace(/<[^>]+>/g, ""), t.value;
  }, toastr = Object.fromEntries(["success", "info", "warning", "error"].map((k) => [k, (text, title) => tell(title && plain(title), plain(text), k === "error" ? 9e3 : 5e3)]));
  toastr.clear = toastr.remove = () => {
  };
  let tab = null, items = [];
  function menu(label, fn) {
    try {
      let a = L.ui.registerInputBarAction({ id: `m${items.length}`, label, iconSvg: opt.icon });
      a.onClick(() => {
        try {
          fn();
        } catch (e) {
          log(e);
        }
      }), undo.push(() => a.destroy());
    } catch (e) {
      log(e);
    }
    if (items.push([label, fn]), !tab)
      try {
        tab = L.ui.registerDrawerTab({ id: "main", title: opt.name, shortName: opt.short, headerTitle: opt.name, description: opt.about, keywords: opt.words || [], iconSvg: opt.icon }), undo.push(() => tab.destroy());
      } catch (e) {
        log(e);
        return;
      }
    let box = document.createElement("div");
    box.style.cssText = "display:flex;flex-direction:column;gap:10px;padding:14px;color:var(--lumiverse-text,#eee);font-size:14px;line-height:1.45";
    let p = document.createElement("p");
    p.style.margin = "0", p.textContent = `${opt.about}. The panel floats over the chat: drag it by its top, pull an edge or a corner to resize it, double-click the top to put it back.`, box.append(p);
    for (let [name, f] of items) {
      let b = document.createElement("button");
      b.type = "button", b.textContent = name, b.style.cssText = "font:inherit;padding:10px 14px;border-radius:10px;border:1px solid var(--lumiverse-border,#ffffff33);background:var(--lumiverse-fill-subtle,#ffffff14);color:inherit;cursor:pointer;text-align:left", b.onclick = () => f(), box.append(b);
    }
    tab.root.replaceChildren(box, more);
  }
  let lastSig = "", timer = 0, sig = () => {
    let m = chat[chat.length - 1];
    return `${chatId}|${chat.length}|${m?.id}|${m?.swipe_id}|${m?.mes.length}`;
  };
  function changed(ev) {
    clearTimeout(timer), timer = setTimeout(async () => {
      if (dead || !chatId || loading) return;
      let n = chat.length;
      fromStore();
      let s = sig(), grew = chat.length - n;
      if (s === lastSig && !ev) return;
      lastSig = s;
      let i = chat.length - 1;
      await announce(ev === EV.CHARACTER_MESSAGE_RENDERED), grew < 0 ? await eventSource.emit(EV.MESSAGE_DELETED, chat.length) : ev ? await eventSource.emit(ev, i) : await eventSource.emit(chat[i]?.is_user ? EV.USER_MESSAGE_RENDERED : EV.CHARACTER_MESSAGE_RENDERED, i);
    }, 90);
  }
  async function open(id, force) {
    if (id = id || null, !(id === chatId && !force)) {
      if (metaOf && saving && (clearTimeout(saving), saving = 0, saveMeta()), dropSlots(), chatId = id, metaOf = null, meta = {}, rows = [], chat = [], index = /* @__PURE__ */ new Map(), charId = null, charName = "", context.card = null, prompts.clear(), fresh = null, id) {
        let c = (() => {
          try {
            return L.getActiveChat();
          } catch {
            return {};
          }
        })();
        charId = c?.chatId === id ? c.characterId : null;
        let card = async () => {
          try {
            if (!charId) {
              let r = await fetch(`/api/v1/chats/${encodeURIComponent(id)}`, { credentials: "include" }), was = r.ok ? await r.json() : null;
              if (id !== chatId) return;
              charId = was?.character_id || null;
            }
            let x = charId ? await L.characters.get(charId) : null;
            id === chatId && x && (context.card = x, charName = x.name || "");
          } catch (e) {
            log(e);
          }
        };
        if (await Promise.all([loadAll(id), loadMeta(id), card()]), id !== chatId || dead) return;
      }
      meta.lumi_rows && (chat = [], rebuild()), quiet(), lastSig = sig(), await eventSource.emit(EV.CHAT_CHANGED, id || void 0);
    }
  }
  let here = () => {
    try {
      return L.getActiveChat()?.chatId || null;
    } catch {
      return null;
    }
  }, on = (e, f) => undo.push(L.events.on(e, (p) => {
    dead || f(p || {});
  })), mine = (p) => p.chatId === chatId, took = (ev) => (p) => {
    mine(p) && (p.message?.id && (merge([p.message]), rebuild()), changed(ev));
  };
  on("CHAT_SWITCHED", () => setTimeout(() => {
    dead || open(here());
  }, 60)), on("MESSAGE_SENT", took()), on("MESSAGE_EDITED", took(EV.MESSAGE_EDITED)), on("MESSAGE_SWIPED", took(EV.MESSAGE_SWIPED)), on("SWIPE_EDITED", took(EV.MESSAGE_SWIPED)), on("MESSAGE_DELETED", (p) => {
    if (!mine(p)) return;
    let n = rows.length;
    rows = rows.filter((r) => r.id !== p.messageId), n !== rows.length && (rebuild(), lastSig = ""), setTimeout(() => {
      !dead && mine(p) && (fromStore(), eventSource.emit(EV.MESSAGE_DELETED, chat.length));
    }, 90);
  }), on("GENERATION_STARTED", (p) => {
    mine(p) && eventSource.emit(EV.GENERATION_STARTED, "normal", {}, !1);
  });
  for (let e of ["GENERATION_ENDED", "GENERATION_STOPPED"]) on(e, (p) => {
    mine(p) && (changed(EV.CHARACTER_MESSAGE_RENDERED), setTimeout(() => {
      dead || eventSource.emit(EV[e], chat.length);
    }, 200));
  });
  for (let e of ["CHARACTER_MESSAGE_RENDERED", "USER_MESSAGE_RENDERED"]) on(e, (p) => {
    mine(p) && changed();
  });
  try {
    undo.push(L.state.subscribe("chat.active", (v) => {
      open(v?.chatId);
    })), undo.push(L.state.subscribe("chat.messageCount", () => changed()));
  } catch {
  }
  let near = "";
  return every(() => {
    if (!chatId || document.hidden || loading) return;
    let ids = "";
    try {
      ids = L.dom.listMessageElements().map((m) => m.messageId).join();
    } catch {
      return;
    }
    if (ids !== near)
      near = ids, eventSource.emit(EV.MORE_MESSAGES_LOADED);
    else if (!recent().length == !chat.length) {
      let m = recent().pop();
      if (m && !dead) {
        let h = chat[chat.length - 1];
        h && (h.id !== m.id || h.mes !== shown(m)) && changed();
      }
    }
  }, 1200), (() => {
    try {
      return L.assets ? null : !1;
    } catch {
      return !1;
    }
  })() === !1 && tell(opt.name, "This Lumiverse is too old to show pictures from an extension. Please update Lumiverse.", 12e3), {
    st: { getContext: () => dead ? void 0 : context },
    context,
    EV,
    L,
    root,
    toastr,
    menu,
    tell,
    log,
    undo,
    every,
    /** Address of a file of this extension; also used as a prefix, so a folder with its slash is fine. */
    url: (path) => {
      if (!L.assets) return path;
      let dir = /\/$/.test(path) || !path, u = L.assets.url(dir ? `${path}_` : path);
      return dir ? u.slice(0, -1) : u;
    },
    onWindow: listen(window),
    onDocument: listen(document),
    offWindow: unlisten(window),
    offDocument: unlisten(document),
    start: () => open(here(), !0),
    stop() {
      if (!dead) {
        clearTimeout(saving), saving && metaOf && saveMeta(), dropSlots(), dead = !0, clearTimeout(timer), clearTimeout(sending);
        for (let f of undo.reverse())
          try {
            f?.();
          } catch {
          }
        undo.length = 0;
        for (let h of hooks) h.target.removeEventListener(h.type, h.fn, h.o);
        hooks.clear(), heard.clear();
      }
    }
  };
}

// shared/entry.js
function setup(L) {
  let B = createBridge(L, __OPT), here = new URL(B.url(""), location.href).href;
  return B.undo.push(L.dom.addStyle(`${__OPT.parts}{font-family:${getComputedStyle(document.body).fontFamily}}
${css_default.replace("__HERE__", here)}`)), B.undo.push(() => {
    for (let e of document.querySelectorAll(__OPT.parts)) e.remove();
  }), app_default(B, here), B.start(), () => B.stop();
}
export {
  setup
};
