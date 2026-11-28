// DealDrop. Rendering, search, filters, sorting.
// Shopping app catalog: every deal is a card with a visual tile, a percent
// badge, retail price hierarchy and a computed verdict. Discounts and
// verdicts come from the two prices in data.js, never asserted.
import { DEALS } from "./data.js";

const money = (n) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const pctOff = (d) => Math.round((1 - d.sale / d.usual) * 100);
const saving = (d) => d.usual - d.sale;

function verdict(d) {
  const p = pctOff(d);
  if (p >= 45) return { key: "genuine", label: "Genuine low", why: p + "% under usual" };
  if (p >= 25) return { key: "strong", label: "Strong cut", why: p + "% under usual" };
  return { key: "routine", label: "Routine sale", why: "only " + p + "% under usual" };
}

// Copy cleanup at render time: data.js is never edited, but its evidence
// strings get plain punctuation on screen. Facts stay identical.
function cleanText(s) {
  return s
    .replace(/\s+\u2014\s+/g, ". ")
    .replace(/\.\s+([a-z])/g, (m, c) => ". " + c.toUpperCase())
    .replace(/\s+·\s+/g, ", ");
}

function scoreOf(d) {
  const m = /score (\d+)/i.exec(d.evidence);
  return m ? m[1] : null;
}

// ---- product glyphs: one stroke icon per product type --------------------
// Drawn once, mapped by keyword. Illustrations of the product type, honest
// stand-ins for photos that an offline page cannot load.

const G = (inner) => `<svg class="glyph" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const ICONS = {
  earbuds: G(`<circle cx="21" cy="24" r="7"/><path d="M21 31v13a5 5 0 0 0 10 0"/><circle cx="43" cy="24" r="7"/><path d="M43 31v13a5 5 0 0 1-10 0"/>`),
  laptop: G(`<rect x="13" y="14" width="38" height="26" rx="3"/><path d="M8 47h48l-3 5H11z"/>`),
  phone: G(`<rect x="20" y="8" width="24" height="48" rx="5"/><path d="M28 49h8"/>`),
  chip: G(`<rect x="17" y="17" width="30" height="30" rx="4"/><rect x="26" y="26" width="12" height="12" rx="2"/><path d="M24 17V9M32 17V9M40 17V9M24 55v-8M32 55v-8M40 55v-8M17 24H9M17 32H9M17 40H9M55 24h-8M55 32h-8M55 40h-8"/>`),
  stick: G(`<rect x="25" y="12" width="14" height="38" rx="7"/><circle cx="32" cy="40" r="2.6"/><path d="M18 18a14 14 0 0 1 6-5M46 18a14 14 0 0 0-6-5"/>`),
  monitor: G(`<rect x="6" y="14" width="52" height="28" rx="3"/><path d="M32 42v7M22 53h20"/>`),
  headphones: G(`<path d="M14 40v-6a18 18 0 0 1 36 0v6"/><rect x="9" y="38" width="10" height="16" rx="4"/><rect x="45" y="38" width="10" height="16" rx="4"/>`),
  minipc: G(`<rect x="12" y="18" width="40" height="28" rx="5"/><path d="M20 32h16"/><circle cx="44" cy="32" r="2.4"/><path d="M18 52h28"/>`),
  keyboard: G(`<rect x="7" y="20" width="50" height="24" rx="4"/><path d="M14 28h4M23 28h4M32 28h4M41 28h4M48 28h2M14 36h4M23 36h18M46 36h4"/>`),
  watch: G(`<rect x="20" y="16" width="24" height="32" rx="8"/><path d="M25 16l2-8h10l2 8M25 48l2 8h10l2-8M44 28h4"/><path d="M32 26v6l4 3"/>`),
  ssd: G(`<rect x="8" y="24" width="48" height="16" rx="3"/><path d="M14 24v16M44 24v16"/><rect x="20" y="29" width="16" height="6" rx="1.5"/>`),
  mouse: G(`<rect x="20" y="9" width="24" height="46" rx="12"/><path d="M32 17v9"/>`),
  console: G(`<rect x="16" y="18" width="32" height="28" rx="3"/><path d="M16 18H9a3 3 0 0 0-3 3v22a3 3 0 0 0 3 3h7M48 18h7a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3h-7"/><circle cx="11" cy="28" r="2"/><circle cx="53" cy="28" r="2"/><path d="M9 38h4M51 38h4"/>`),
  gamepad: G(`<path d="M20 20h24a14 14 0 0 1 13 16l-1.6 8a6 6 0 0 1-10.4 2.6L41 40H23l-4 6.6A6 6 0 0 1 8.6 44L7 36a14 14 0 0 1 13-16z"/><path d="M20 28v8M16 32h8"/><circle cx="42" cy="29" r="1.8"/><circle cx="48" cy="35" r="1.8"/>`),
  gamecase: G(`<rect x="17" y="7" width="30" height="50" rx="3"/><path d="M17 17h30"/><circle cx="32" cy="37" r="9"/><circle cx="32" cy="37" r="2.4"/>`),
  styler: G(`<path d="M26 10h14a4 4 0 0 1 4 4v8a10 10 0 0 1-10 10h-2"/><path d="M30 32v16a5 5 0 0 0 10 0V36"/><path d="M20 16h6M20 24h6"/>`),
  display: G(`<rect x="10" y="13" width="44" height="30" rx="3"/><path d="M24 51h16M32 43v8"/><circle cx="32" cy="28" r="4"/>`),
  doorbell: G(`<rect x="21" y="7" width="22" height="50" rx="9"/><circle cx="32" cy="22" r="4"/><circle cx="32" cy="42" r="5"/>`),
  vacuum: G(`<circle cx="32" cy="32" r="22"/><path d="M14 24a22 22 0 0 1 36 0"/><circle cx="32" cy="36" r="4"/><path d="M24 48h16"/>`),
  tv: G(`<rect x="8" y="13" width="48" height="30" rx="3"/><path d="M18 51l4-8M46 51l-4-8"/>`),
  cooker: G(`<path d="M14 26h36v14a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10z"/><path d="M12 26h40M24 18h16M32 18v-4"/><path d="M22 34h.01M32 34h.01M42 34h.01"/>`),
  sneaker: G(`<path d="M7 42c8-1 14-4 19-9l7-7 6 5c5 3 11 5 18 6v7H7z"/><path d="M7 50h50M30 33l4 4M36 29l4 4"/>`),
  house: G(`<path d="M10 30L32 11l22 19"/><path d="M16 27v24h32V27"/><path d="M27 51V39h10v12"/>`),
};

function glyphFor(d) {
  const n = d.product.toLowerCase();
  if (/airpods|earbuds/.test(n)) return ICONS.earbuds;
  if (/macbook|xps|omnibook|laptop/.test(n)) return ICONS.laptop;
  if (/galaxy s26|phone/.test(n)) return ICONS.phone;
  if (/ryzen|processor|cpu/.test(n)) return ICONS.chip;
  if (/fire tv stick/.test(n)) return ICONS.stick;
  if (/odyssey|monitor/.test(n)) return ICONS.monitor;
  if (/wh-1000|headphones/.test(n)) return ICONS.headphones;
  if (/mac mini/.test(n)) return ICONS.minipc;
  if (/keyboard/.test(n)) return ICONS.keyboard;
  if (/watch/.test(n)) return ICONS.watch;
  if (/ssd|nvme/.test(n)) return ICONS.ssd;
  if (/mouse/.test(n)) return ICONS.mouse;
  if (/switch 2 \+|console/.test(n)) return ICONS.console;
  if (/dualsense|controller/.test(n)) return ICONS.gamepad;
  if (/\(ps5\)|\(switch 2\)/.test(n)) return ICONS.gamecase;
  if (/airwrap|flexstyle|styler|dryer/.test(n)) return ICONS.styler;
  if (/echo show|display/.test(n)) return ICONS.display;
  if (/doorbell/.test(n)) return ICONS.doorbell;
  if (/roomba|roborock|vacuum/.test(n)) return ICONS.vacuum;
  if (/frame art tv|television/.test(n)) return ICONS.tv;
  if (/instant pot|cooker/.test(n)) return ICONS.cooker;
  if (/shoes|sneakers|adidas|nike|new balance/.test(n)) return ICONS.sneaker;
  return { Tech: ICONS.chip, Gaming: ICONS.gamepad, Home: ICONS.house, Fashion: ICONS.sneaker }[d.category] || ICONS.chip;
}

const STORE_COLORS = {
  "Amazon": "#FF9900", "Best Buy": "#0046BE", "Walmart": "#0071CE", "Target": "#CC0000",
  "Dell": "#007DB8", "adidas": "#000000", "Nike": "#111111", "New Balance": "#CF0A2C",
  "Dick's Sporting Goods": "#006554",
};
const storeDot = (s) => `<span class="store-dot" style="background:${STORE_COLORS[s] || "#98A2B3"}" aria-hidden="true"></span>`;

const VICON = {
  genuine: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>`,
  strong: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v13M6 12l6 6 6-6"/></svg>`,
  routine: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" aria-hidden="true"><path d="M4 12h16"/></svg>`,
};
const verdictPill = (v) => `<span class="vpill ${v.key}">${VICON[v.key]}${v.label}</span>`;

const ARROW = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;

function priceHTML(n) {
  const s = money(n).slice(1);
  return `<span class="cur">$</span>${s}`;
}

// Cross-store check: same product read at other stores (d.also, from the
// deal's own evidence). Cheapest store of the set is marked.
function crossCheck(d) {
  if (!d.also || !d.also.length) return "";
  const entries = [{ store: d.store, price: d.sale }, ...d.also];
  const cheapest = Math.min(...entries.map((e) => e.price));
  const list = entries.map((e) => `${e.store} <b>${money(e.price)}</b>`).join(" · ");
  const note = d.also.map((e) => e.note).filter(Boolean)[0];
  return `<p class="cross"><span class="cheapest-chip">Cheapest of ${entries.length} stores</span>${list}${note ? ` <span class="cross-note">(${cleanText(note)})</span>` : ""}</p>`;
}

function cardHTML(d) {
  const v = verdict(d);
  const p = pctOff(d);
  const score = scoreOf(d);
  return `<article class="card">
    <div class="tile cat-${d.category}">
      ${glyphFor(d)}
      <span class="pct-badge">−${p}%</span>
      ${verdictPill(v)}
      ${score ? `<span class="score-chip">Score ${score}</span>` : ""}
    </div>
    <div class="card-body">
      <p class="store-row">${storeDot(d.store)}<span class="store-name">${d.store}</span><span class="cat-name">${d.category}</span></p>
      <h3 class="card-name"><a href="${d.url}" rel="noopener">${d.product}</a></h3>
      <div class="price-block">
        <p class="price-line"><span class="price-now">${priceHTML(d.sale)}</span><s class="price-was">${money(d.usual)}</s><span class="save-chip">Save ${money(saving(d))}</span></p>
        <div class="meter" role="img" aria-label="${p}% under the usual price"><span class="meter-fill ${v.key}" style="--w:${p}%"></span></div>
        <p class="verdict-line">${v.why}. ${v.label}.</p>
        <p class="evidence">${cleanText(d.evidence)}</p>
        ${crossCheck(d)}
        <p class="meta">Checked ${cleanText(d.checked)}. Source: ${d.source}.</p>
        <a class="store-btn" href="${d.url}" rel="noopener">View at ${d.store}${ARROW}</a>
      </div>
    </div>
  </article>`;
}

// Cards and meters settle into their final state when they enter the
// viewport. Without the observer everything still ends correct.
const io = "IntersectionObserver" in window
  ? new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }, { threshold: 0.12 })
  : null;
function watchCards(root) {
  const cards = root.querySelectorAll(".card:not(.in)");
  if (!io) { for (const c of cards) c.classList.add("in"); return; }
  for (const c of cards) io.observe(c);
}

// ---- hero stats, all computed from DEALS ---------------------------------

const genuineCount = DEALS.filter((d) => pctOff(d) >= 45).length;
const totalSavings = DEALS.reduce((s, d) => s + saving(d), 0);
const storeCount = new Set(DEALS.map((d) => d.store)).size;
const avgCut = Math.round(DEALS.reduce((s, d) => s + pctOff(d), 0) / DEALS.length);

document.getElementById("chip-count").textContent = DEALS.length;
document.getElementById("sub-count").textContent = DEALS.length;
document.getElementById("sub-stores").textContent = storeCount;
document.getElementById("stat-chips").innerHTML = [
  `<li><b>${DEALS.length}</b> deals checked</li>`,
  `<li><b>${genuineCount}</b> genuine lows</li>`,
  `<li><b>${money(totalSavings)}</b> total savings</li>`,
  `<li><b>${avgCut}%</b> average cut</li>`,
].join("");

// ---- top drops: five genuine lows, deepest cut first ---------------------

const $drops = document.getElementById("drops");
const topDrops = DEALS
  .filter((d) => pctOff(d) >= 45)
  .sort((a, b) => pctOff(b) - pctOff(a) || saving(b) - saving(a))
  .slice(0, 5);
$drops.innerHTML = topDrops.map(cardHTML).join("");
watchCards($drops);
document.getElementById("drops-prev").addEventListener("click", () => $drops.scrollBy({ left: -316, behavior: "smooth" }));
document.getElementById("drops-next").addEventListener("click", () => $drops.scrollBy({ left: 316, behavior: "smooth" }));

// ---- filters --------------------------------------------------------------

const $q = document.getElementById("q");
const $deals = document.getElementById("deals");
const $empty = document.getElementById("empty");
const $count = document.getElementById("count");

const state = { q: "", cat: "All", store: "", min: 0, sort: "discount" };

function chipGroup(el, items, get, set) {
  for (const it of items) {
    const b = document.createElement("button");
    b.className = "chip"; b.type = "button";
    b.innerHTML = it.html;
    b.dataset.value = it.value;
    b.setAttribute("aria-pressed", get() === it.value ? "true" : "false");
    b.addEventListener("click", () => {
      set(it.value);
      for (const c of el.children) c.setAttribute("aria-pressed", c.dataset.value === String(it.value) ? "true" : "false");
      render();
    });
    el.appendChild(b);
  }
}

const categories = ["All", ...new Set(DEALS.map((d) => d.category))];
chipGroup(document.getElementById("cat-chips"),
  categories.map((c) => ({
    value: c,
    html: `${c} <span class="chip-n">${c === "All" ? DEALS.length : DEALS.filter((d) => d.category === c).length}</span>`,
  })),
  () => state.cat, (v) => { state.cat = v; });

const storeNames = [...new Set(DEALS.map((d) => d.store))].sort((a, b) => a.localeCompare(b));
chipGroup(document.getElementById("store-chips"),
  [{ value: "", html: `All stores` }, ...storeNames.map((s) => ({ value: s, html: `${storeDot(s)}${s}` }))],
  () => state.store, (v) => { state.store = v; });

chipGroup(document.getElementById("disc-chips"),
  [{ value: 0, html: "Any cut" }, { value: 25, html: "25%+" }, { value: 40, html: "40%+" }, { value: 55, html: "55%+" }],
  () => state.min, (v) => { state.min = Number(v); });

const SORTS = [
  { value: "discount", label: "Discount" },
  { value: "saving", label: "Saving" },
  { value: "price-low", label: "Low price" },
  { value: "price-high", label: "High price" },
  { value: "name", label: "Name" },
];
const $seg = document.getElementById("sort-seg");
for (const s of SORTS) {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = s.label; b.dataset.value = s.value;
  b.setAttribute("aria-pressed", state.sort === s.value ? "true" : "false");
  b.addEventListener("click", () => {
    state.sort = s.value;
    for (const c of $seg.children) c.setAttribute("aria-pressed", c.dataset.value === s.value ? "true" : "false");
    render();
  });
  $seg.appendChild(b);
}

// ---- catalog --------------------------------------------------------------

function render() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) =>
    (state.cat === "All" || d.category === state.cat) &&
    (!state.store || d.store === state.store) &&
    pctOff(d) >= state.min &&
    (!q || (d.product + " " + d.store + " " + d.category).toLowerCase().includes(q)));
  const by = {
    "discount": (a, b) => pctOff(b) - pctOff(a),
    "saving": (a, b) => saving(b) - saving(a),
    "price-low": (a, b) => a.sale - b.sale,
    "price-high": (a, b) => b.sale - a.sale,
    "name": (a, b) => a.product.localeCompare(b.product),
  }[state.sort];
  list.sort(by);
  $deals.innerHTML = list.map(cardHTML).join("");
  $empty.hidden = list.length > 0;
  $count.textContent = list.length + " of " + DEALS.length;
  watchCards($deals);
}

document.getElementById("reset").addEventListener("click", () => {
  state.q = ""; state.cat = "All"; state.store = ""; state.min = 0; state.sort = "discount";
  $q.value = "";
  for (const id of ["cat-chips", "store-chips", "disc-chips", "sort-seg"]) {
    const el = document.getElementById(id);
    const want = id === "cat-chips" ? "All" : id === "sort-seg" ? "discount" : id === "disc-chips" ? "0" : "";
    for (const c of el.children) c.setAttribute("aria-pressed", c.dataset.value === want ? "true" : "false");
  }
  render();
});

// Initial state from the URL (?q=, ?cat=, ?store=, ?min=, ?sort=) so a view can be linked.
const params = new URLSearchParams(location.search);
if (params.get("q")) { state.q = params.get("q"); $q.value = state.q; }
if (params.get("cat") && categories.includes(params.get("cat"))) state.cat = params.get("cat");
if (params.get("store") && storeNames.includes(params.get("store"))) state.store = params.get("store");
if (params.get("min")) state.min = Number(params.get("min")) || 0;
if (params.get("sort") && SORTS.some((s) => s.value === params.get("sort"))) state.sort = params.get("sort");
for (const [id, val] of [["cat-chips", state.cat], ["store-chips", state.store], ["disc-chips", String(state.min)], ["sort-seg", state.sort]]) {
  const el = document.getElementById(id);
  for (const c of el.children) c.setAttribute("aria-pressed", c.dataset.value === val ? "true" : "false");
}

$q.addEventListener("input", () => { state.q = $q.value; render(); });
render();
