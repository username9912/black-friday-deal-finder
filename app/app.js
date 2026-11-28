// The Deal Ledger — rendering, search, filters, sorting.
// Presentation: an editor's short list of five picks, then the full ledger.
// Discounts and verdicts are computed from the two prices in data.js.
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

const $q = document.getElementById("q");
const $store = document.getElementById("store");
const $min = document.getElementById("min-discount");
const $sort = document.getElementById("sort");
const $chips = document.getElementById("cat-chips");
const $deals = document.getElementById("deals");
const $empty = document.getElementById("empty");
const $count = document.getElementById("count");
const $picks = document.getElementById("picks");
const $statLine = document.getElementById("stat-line");

// ---- shared pieces -------------------------------------------------------

function verdictChip(v) {
  return `<span class="vchip ${v.key}">${v.label}</span>`;
}

// Price-cut meter: how deep the cut is, from the two real prices. No history,
// no invented trend — the fill is exactly the discount percentage.
function meter(d, v) {
  const p = pctOff(d);
  return `<div class="meter" role="img" aria-label="${p}% under the usual price"><span class="meter-fill ${v.key}" style="width:${p}%"></span></div>`;
}

// Cross-store check: the same product's price at another store, as read in the
// named roundup (d.also, from the deal's own evidence). The cheapest store
// of the set carries the CHEAPEST badge.
function crossCheck(d) {
  if (!d.also || !d.also.length) return "";
  const entries = [{ store: d.store, price: d.sale, here: true }, ...d.also];
  const cheapest = Math.min(...entries.map((e) => e.price));
  const parts = entries.map((e) =>
    `<span class="cc-store">${e.store} <b>${money(e.price)}</b>${e.price === cheapest ? ` <span class="cc-cheapest">Cheapest</span>` : ""}${e.note ? ` <span class="cc-note">(${e.note})</span>` : ""}</span>`);
  return `<p class="cross-check"><span class="cc-label">Cross-store</span> ${parts.join(` <span class="cc-vs">vs</span> `)}</p>`;
}

// ---- lede: every figure computed from DEALS ------------------------------

const genuineCount = DEALS.filter((d) => pctOff(d) >= 45).length;
const totalSavings = DEALS.reduce((s, d) => s + saving(d), 0);
const storeCount = new Set(DEALS.map((d) => d.store)).size;
const avgCut = Math.round(DEALS.reduce((s, d) => s + pctOff(d), 0) / DEALS.length);

document.getElementById("sub-count").textContent = DEALS.length;
document.getElementById("sub-stores").textContent = storeCount;
document.getElementById("sub-rest").textContent = DEALS.length - 5;
$statLine.innerHTML = [
  `<b>${DEALS.length}</b> deals checked`,
  `<b>${genuineCount}</b> genuine lows`,
  `<b>${money(totalSavings)}</b> total savings`,
  `<b>${avgCut}%</b> average cut`,
  `<b>${storeCount}</b> stores`,
].join(` <span class="dot" aria-hidden="true">·</span> `);

// ---- the short list: five genuine lows, deepest cut first ----------------

const shortList = DEALS
  .filter((d) => pctOff(d) >= 45)
  .sort((a, b) => pctOff(b) - pctOff(a) || saving(b) - saving(a))
  .slice(0, 5);

function pickCard(d, i) {
  const v = verdict(d);
  const hero = i === 0;
  return `<article class="pick${hero ? " pick-hero" : ""}">
    <div class="pick-text">
      <p class="pick-top"><span class="pick-rank">${String(i + 1).padStart(2, "0")}</span>${verdictChip(v)}<span class="pick-where">${d.store} · ${d.category}</span></p>
      <h3 class="pick-name"><a href="${d.url}" rel="noopener">${d.product}</a></h3>
      <p class="pick-evidence">${d.evidence}</p>
      ${crossCheck(d)}
      <p class="pick-meta">Checked ${d.checked} · price read at ${d.source}</p>
    </div>
    <div class="pick-price">
      ${meter(d, v)}
      <p class="price-row"><span class="price-sale">${money(d.sale)}</span><s class="price-usual">${money(d.usual)}</s></p>
      <p class="price-save">Save ${money(saving(d))} · −${pctOff(d)}%</p>
      <a class="store-btn" href="${d.url}" rel="noopener">View at ${d.store} ↗</a>
    </div>
  </article>`;
}
$picks.innerHTML = shortList.map(pickCard).join("");

// ---- filters -------------------------------------------------------------

const categories = ["All", ...new Set(DEALS.map((d) => d.category))];
const stores = ["All stores", ...[...new Set(DEALS.map((d) => d.store))].sort((a, b) => a.localeCompare(b))];

let activeCat = "All";
for (const c of categories) {
  const n = c === "All" ? DEALS.length : DEALS.filter((d) => d.category === c).length;
  const b = document.createElement("button");
  b.className = "chip"; b.type = "button"; b.textContent = `${c} (${n})`;
  b.dataset.cat = c;
  b.setAttribute("aria-pressed", c === "All" ? "true" : "false");
  b.addEventListener("click", () => {
    activeCat = c;
    for (const el of $chips.children) el.setAttribute("aria-pressed", el.dataset.cat === c ? "true" : "false");
    render();
  });
  $chips.appendChild(b);
}
for (const s of stores) {
  const o = document.createElement("option");
  o.value = s === "All stores" ? "" : s; o.textContent = s;
  $store.appendChild(o);
}

// ---- the full ledger -----------------------------------------------------

function dealRow(d) {
  const v = verdict(d);
  return `<article class="deal">
    <div class="d-main">
      <p class="d-name"><a href="${d.url}" rel="noopener">${d.product}</a></p>
      <p class="d-evidence">${d.evidence}</p>
      ${crossCheck(d)}
      <p class="d-meta">Checked ${d.checked} · price read at ${d.source} · <a href="${d.url}" rel="noopener">view at ${d.store}</a></p>
    </div>
    <div class="d-store">${d.store}<span class="d-cat">${d.category}</span></div>
    <div class="d-price"><span class="d-sale">${money(d.sale)}</span><s class="d-usual">${money(d.usual)}</s><span class="d-save">save ${money(saving(d))}</span></div>
    <div class="d-verdict">${meter(d, v)}<p class="d-vrow">${verdictChip(v)}<span class="d-why">${v.why}</span></p></div>
  </article>`;
}

function render() {
  const q = $q.value.trim().toLowerCase();
  const store = $store.value;
  const min = Number($min.value);
  let list = DEALS.filter((d) =>
    (activeCat === "All" || d.category === activeCat) &&
    (!store || d.store === store) &&
    pctOff(d) >= min &&
    (!q || (d.product + " " + d.store + " " + d.category).toLowerCase().includes(q)));
  const by = {
    "discount": (a, b) => pctOff(b) - pctOff(a),
    "saving": (a, b) => saving(b) - saving(a),
    "price-low": (a, b) => a.sale - b.sale,
    "price-high": (a, b) => b.sale - a.sale,
    "name": (a, b) => a.product.localeCompare(b.product),
  }[$sort.value];
  list.sort(by);
  $deals.innerHTML = list.map(dealRow).join("");
  $empty.hidden = list.length > 0;
  $count.textContent = list.length + " of " + DEALS.length + " deals shown";
}

document.getElementById("reset").addEventListener("click", () => {
  $q.value = ""; $store.value = ""; $min.value = "0"; $sort.value = "discount";
  activeCat = "All";
  for (const el of $chips.children) el.setAttribute("aria-pressed", el.dataset.cat === "All" ? "true" : "false");
  render();
});

// Initial state from the URL (?q=, ?cat=, ?store=, ?min=, ?sort=) so a view can be linked.
const params = new URLSearchParams(location.search);
if (params.get("q")) $q.value = params.get("q");
if (params.get("store")) $store.value = params.get("store");
if (params.get("min")) $min.value = params.get("min");
if (params.get("sort")) $sort.value = params.get("sort");
if (params.get("cat") && categories.includes(params.get("cat"))) {
  activeCat = params.get("cat");
  for (const el of $chips.children) el.setAttribute("aria-pressed", el.dataset.cat === activeCat ? "true" : "false");
}

$q.addEventListener("input", render);
$store.addEventListener("change", render);
$min.addEventListener("change", render);
$sort.addEventListener("change", render);
render();
