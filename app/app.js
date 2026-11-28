// The Deal Ledger — rendering, search, filters, sorting.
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
const $top = document.getElementById("top-list");

const categories = ["All", ...new Set(DEALS.map((d) => d.category))];
const stores = ["All stores", ...[...new Set(DEALS.map((d) => d.store))].sort((a, b) => a.localeCompare(b))];

let activeCat = "All";
for (const c of categories) {
  const b = document.createElement("button");
  b.className = "chip"; b.type = "button"; b.textContent = c;
  b.setAttribute("aria-pressed", c === "All" ? "true" : "false");
  b.addEventListener("click", () => {
    activeCat = c;
    for (const el of $chips.children) el.setAttribute("aria-pressed", el.textContent === c ? "true" : "false");
    render();
  });
  $chips.appendChild(b);
}
for (const s of stores) {
  const o = document.createElement("option");
  o.value = s === "All stores" ? "" : s; o.textContent = s;
  $store.appendChild(o);
}

// Deepest cuts strip: top 3 by discount, always from the full ledger.
const top3 = [...DEALS].sort((a, b) => pctOff(b) - pctOff(a)).slice(0, 3);
$top.innerHTML = top3.map((d, i) => `
  <li>
    <span class="rank">−${pctOff(d)}%</span>
    <p class="t-name">${d.product}</p>
    <p class="t-price"><b>${money(d.sale)}</b><s>${money(d.usual)}</s></p>
    <p class="t-store">${d.store} · checked ${d.checked}</p>
  </li>`).join("");

function dealRow(d) {
  const v = verdict(d);
  return `<article class="deal">
    <div class="main">
      <p class="name"><a href="${d.url}" rel="noopener">${d.product}</a></p>
      <p class="note">${d.evidence}</p>
      <p class="meta">Checked ${d.checked} · price read at ${d.source} · <a href="${d.url}" rel="noopener">view at ${d.store}</a></p>
    </div>
    <div class="store">${d.store}<span class="cat">${d.category}</span></div>
    <div class="sale-wrap"><span class="sale">${money(d.sale)}</span><span class="save">save ${money(saving(d))}</span></div>
    <div class="usual"><s>${money(d.usual)}</s></div>
    <div class="stamp-wrap"><span class="stamp">−${pctOff(d)}%</span></div>
    <div class="verdict ${v.key}">${v.label}<small>${v.why}</small></div>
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

// Initial state from the URL (?q=, ?cat=, ?store=, ?min=, ?sort=) so a view can be linked.
const params = new URLSearchParams(location.search);
if (params.get("q")) $q.value = params.get("q");
if (params.get("store")) $store.value = params.get("store");
if (params.get("min")) $min.value = params.get("min");
if (params.get("sort")) $sort.value = params.get("sort");
if (params.get("cat") && categories.includes(params.get("cat"))) {
  activeCat = params.get("cat");
  for (const el of $chips.children) el.setAttribute("aria-pressed", el.textContent === activeCat ? "true" : "false");
}

$q.addEventListener("input", render);
$store.addEventListener("change", render);
$min.addEventListener("change", render);
$sort.addEventListener("change", render);
render();
