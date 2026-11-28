// DealDrop. Rendering, search, filters, sorting.
// Shopping app catalog: every deal is a card with a visual tile, a percent
// badge, retail price hierarchy and a computed verdict. Discounts and
// verdicts come from the two prices in data.js, never asserted.
import { DEALS } from "./data.js";
import { artFor } from "./art.js";

const money = (n) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const pctOff = (d) => Math.round((1 - d.sale / d.usual) * 100);
const saving = (d) => d.usual - d.sale;

function verdict(d) {
  const p = pctOff(d);
  if (p >= 45) return { key: "genuine", label: "Genuine low", why: p + "% under usual", band: "45% or more" };
  if (p >= 25) return { key: "strong", label: "Strong cut", why: p + "% under usual", band: "25% or more" };
  return { key: "routine", label: "Routine sale", why: "only " + p + "% under usual", band: "under 25%" };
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
  if (!m) return null;
  return (/techspot/i.test(d.evidence) ? "TechSpot score " : "Source score ") + m[1];
}

const STAR = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`;

// Product illustrations live in art.js: one shaded SVG per product type,
// mapped by keyword. Honest stand-ins for photos an offline page cannot load.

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
// deal's own evidence). Shown as a mini price list, cheapest first, with
// the dollar gap to the cheapest read on the pricier rows.
function crossCheck(d) {
  if (!d.also || !d.also.length) return "";
  const entries = [{ store: d.store, price: d.sale }, ...d.also].sort((a, b) => a.price - b.price);
  const cheapest = entries[0].price;
  const rows = entries.map((e) => {
    const best = e.price === cheapest;
    const diff = e.price - cheapest;
    return `<li${best ? ` class="best"` : ""}>${storeDot(e.store)}<span class="cx-store">${e.store}</span>${best ? `<span class="cx-tag">Cheapest here</span>` : ""}<span class="cx-price">${money(e.price)}${diff > 0 ? `<span class="cx-diff">+${money(diff)}</span>` : ""}</span></li>`;
  }).join("");
  const note = d.also.map((e) => e.note).filter(Boolean)[0];
  return `<div class="cross"><p class="cross-head">Same product, ${entries.length} stores checked</p><ul class="cross-list">${rows}</ul>${note ? `<p class="cross-note">Other price source: ${cleanText(note)}.</p>` : ""}</div>`;
}

// Two dated price reads, only when the deal's own evidence cites an earlier
// price with a date ("down from $378 on Nov 7 per ...") and the matching
// cross-store read is in d.also. Two honest points, never a drawn history.
function datedTrack(d) {
  const m = /down from \$([\d,]+(?:\.\d+)?) on ([A-Z][a-z]{2} \d{1,2}) per (.+?) check/.exec(d.evidence);
  if (!m) return "";
  const oldPrice = Number(m[1].replace(/,/g, ""));
  const old = (d.also || []).find((e) => e.price === oldPrice);
  if (!old) return "";
  const nowDate = d.checked.split(" · ")[0].replace(/ \d{4}$/, "");
  return `<div class="track"><p class="track-head">Two dated price reads</p><div class="track-line"><span class="track-point"><b>${money(oldPrice)}</b><small>${old.store} · ${m[2]}</small></span><span class="track-bar" aria-hidden="true"></span><span class="track-point now"><b>${money(d.sale)}</b><small>${d.store} · ${nowDate}</small></span></div><p class="track-note">Earlier price per ${m[3]} check.</p></div>`;
}

// Derived rank: biggest cuts within each category, computed from all 41
// deals. Only the top five per category carry the chip, so it stays a signal.
const rankByDeal = new Map();
for (const cat of new Set(DEALS.map((d) => d.category))) {
  DEALS.filter((d) => d.category === cat)
    .sort((a, b) => pctOff(b) - pctOff(a) || saving(b) - saving(a))
    .slice(0, 5)
    .forEach((d, i) => rankByDeal.set(d, i + 1));
}

function cardHTML(d) {
  const v = verdict(d);
  const p = pctOff(d);
  const score = scoreOf(d);
  const rank = rankByDeal.get(d);
  return `<article class="card">
    <div class="tile cat-${d.category}">
      ${artFor(d)}
      <span class="pct-badge">−${p}%</span>
      ${verdictPill(v)}
      ${score ? `<span class="score-chip">${STAR}${score}</span>` : ""}
    </div>
    <div class="card-body">
      <p class="store-row">${storeDot(d.store)}<span class="store-name">${d.store}</span><span class="cat-name">${d.category}</span></p>
      <h3 class="card-name"><a href="${d.url}" rel="noopener">${d.product}</a></h3>
      <div class="price-block">
        <p class="price-line"><span class="price-now">${priceHTML(d.sale)}</span><span class="price-was-wrap">was <s class="price-was">${money(d.usual)}</s></span><span class="save-chip">Save ${money(saving(d))} · ${p}%</span></p>
        <div class="meter" role="img" aria-label="${p}% under the usual price. 25% is a strong cut, 45% is a genuine low."><span class="meter-fill ${v.key}" style="--w:${p}%"><span class="meter-dot" aria-hidden="true"></span></span><span class="meter-tick" style="left:25%"></span><span class="meter-tick" style="left:45%"></span></div>
        <div class="meter-scale" aria-hidden="true"><span style="left:25%">25%<i> strong</i></span><span style="left:45%">45%<i> genuine</i></span><span class="meter-max">100%</span></div>
        <p class="verdict-line">${v.why}. ${v.label} (${v.band}).</p>
        ${rank ? `<p class="rank-row"><span class="rank-chip"><b>#${rank}</b> biggest cut in ${d.category}</span></p>` : ""}
        <p class="evidence">${cleanText(d.evidence)}</p>
        ${datedTrack(d) || crossCheck(d)}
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
