// Product illustrations for deal tiles. Original inline SVG art, one per
// product type, mapped by keyword. Shaded spot illustrations that stand in
// for photos an offline page cannot load: fills, gradients, gloss and a
// soft ground shadow, one consistent style across every type.

const SH = (rx = 37) =>
  `<ellipse cx="60" cy="74" rx="${rx}" ry="4.6" fill="#101828" opacity=".15"/><ellipse cx="60" cy="74" rx="${Math.round(rx * 0.65)}" ry="3" fill="#101828" opacity=".13"/>`;
const A = (defs, inner) => `<svg class="art" viewBox="0 0 120 84" aria-hidden="true"><defs>${defs}</defs>${inner}</svg>`;
const LG = (id, stops, x2 = 0, y2 = 1) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

const earbuds = A(
  LG("a-eb", [[0, "#FFFFFF"], [0.6, "#E9EEF6"], [1, "#C3CFE2"]]),
  SH(34) +
  `<circle cx="27" cy="43" r="8.5" fill="url(#a-eb)"/><rect x="24" y="47" width="6" height="19" rx="3" fill="url(#a-eb)"/><circle cx="27" cy="43" r="3" fill="#8B99B0"/>` +
  `<circle cx="93" cy="43" r="8.5" fill="url(#a-eb)"/><rect x="90" y="47" width="6" height="19" rx="3" fill="url(#a-eb)"/><circle cx="93" cy="43" r="3" fill="#8B99B0"/>` +
  `<rect x="38" y="23" width="44" height="49" rx="13" fill="url(#a-eb)"/>` +
  `<path d="M38 38h44" stroke="#AEBBD2" stroke-width="2"/>` +
  `<path d="M45 30c5-2 12-3 19-2" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".9"/>` +
  `<circle cx="60" cy="54" r="2.6" fill="#12B76A"/>`
);

const laptop = A(
  LG("a-lap-scr", [[0, "#7DD3FC"], [0.5, "#818CF8"], [1, "#C084FC"]], 1, 1) +
  LG("a-lap-deck", [[0, "#E8ECF2"], [1, "#A9B4C6"]]),
  SH(46) +
  `<rect x="23" y="9" width="74" height="51" rx="6" fill="#141B26"/>` +
  `<rect x="27" y="13" width="66" height="43" rx="3" fill="url(#a-lap-scr)"/>` +
  `<circle cx="79" cy="25" r="6" fill="#FDE68A"/>` +
  `<path d="M27 56l17-15 12 9 10-12 27 18z" fill="#312E81" opacity=".55"/>` +
  `<circle cx="60" cy="11.2" r="1.2" fill="#3A465C"/>` +
  `<path d="M15 62h90l7 9a3 3 0 0 1-3 4H11a3 3 0 0 1-3-4z" fill="url(#a-lap-deck)"/>` +
  `<g fill="#43536B" opacity=".5"><rect x="33" y="65.5" width="7" height="3" rx="1"/><rect x="43" y="65.5" width="7" height="3" rx="1"/><rect x="53" y="65.5" width="7" height="3" rx="1"/><rect x="63" y="65.5" width="7" height="3" rx="1"/><rect x="73" y="65.5" width="7" height="3" rx="1"/></g>` +
  `<rect x="52" y="70" width="16" height="3.4" rx="1.7" fill="#8B99B0"/>`
);

const phone = A(
  LG("a-ph", [[0, "#34D399"], [0.5, "#38BDF8"], [1, "#A78BFA"]], 1, 1),
  SH(22) +
  `<rect x="43" y="5" width="34" height="70" rx="9" fill="#10161F"/>` +
  `<rect x="46.5" y="8.5" width="27" height="63" rx="6" fill="url(#a-ph)"/>` +
  `<circle cx="66" cy="30" r="9" fill="#fff" opacity=".22"/><circle cx="54" cy="52" r="12" fill="#fff" opacity=".16"/>` +
  `<rect x="54" y="12" width="12" height="4.5" rx="2.25" fill="#10161F"/>` +
  `<path d="M50 68L69 12h5L55 68z" fill="#fff" opacity=".14"/>` +
  `<rect x="77.5" y="24" width="2.4" height="10" rx="1.2" fill="#2A3446"/>`
);

const chipPins = (() => {
  let s = "";
  for (const x of [44, 57, 70]) s += `<rect x="${x}" y="13" width="5" height="8" rx="1.5"/><rect x="${x}" y="63" width="5" height="8" rx="1.5"/>`;
  for (const y of [30, 40, 50]) s += `<rect x="28" y="${y}" width="8" height="5" rx="1.5"/><rect x="84" y="${y}" width="8" height="5" rx="1.5"/>`;
  return `<g fill="#E8B84B">${s}</g>`;
})();
const chip = A(
  LG("a-chip", [[0, "#3E4C63"], [1, "#1C2635"]], 1, 1),
  SH(32) + chipPins +
  `<rect x="35" y="20" width="50" height="44" rx="6" fill="url(#a-chip)"/>` +
  `<path d="M38 20h9l-9 9z" fill="#F5C451"/>` +
  `<rect x="47" y="31" width="26" height="22" rx="3" fill="#0D1420"/>` +
  `<path d="M52 38h16M52 44h16" stroke="#54657F" stroke-width="2.4" stroke-linecap="round"/>` +
  `<path d="M41 27c8-3 19-4 29-2" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none" opacity=".25"/>`
);

const stick = A(
  LG("a-stk", [[0, "#39465C"], [0.5, "#141B26"], [1, "#232E42"]], 1, 0),
  SH(20) +
  `<path d="M45 13a21 21 0 0 1 30 0" stroke="#38BDF8" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55"/>` +
  `<path d="M51 8a12 12 0 0 1 18 0" stroke="#38BDF8" stroke-width="3" stroke-linecap="round" fill="none"/>` +
  `<rect x="49" y="18" width="22" height="54" rx="11" fill="url(#a-stk)"/>` +
  `<circle cx="60" cy="32" r="5.5" fill="none" stroke="#54657F" stroke-width="2.6"/><circle cx="60" cy="32" r="1.8" fill="#38BDF8"/>` +
  `<rect x="53.5" y="23" width="3" height="38" rx="1.5" fill="#fff" opacity=".16"/>` +
  `<circle cx="60" cy="62" r="2" fill="#F97316"/>`
);

const monitor = A(
  LG("a-mon", [[0, "#FDBA74"], [0.55, "#F472B6"], [1, "#7C3AED"]]),
  SH(50) +
  `<rect x="7" y="13" width="106" height="43" rx="6" fill="#10161F"/>` +
  `<rect x="10.5" y="16.5" width="99" height="36" rx="3" fill="url(#a-mon)"/>` +
  `<circle cx="60" cy="38" r="8" fill="#FDE68A"/>` +
  `<path d="M10.5 52.5l22-13 16 8 18-14 20 11 23 8z" fill="#2E1065" opacity=".65"/>` +
  `<path d="M18 50L52 18h10L28 50z" fill="#fff" opacity=".12"/>` +
  `<path d="M55 56h10l3 10H52z" fill="#232E42"/><rect x="42" y="66" width="36" height="4.5" rx="2.25" fill="#39465C"/>`
);

const headphones = A(
  LG("a-hp", [[0, "#4B5B74"], [1, "#1E2939"]]),
  SH(42) +
  `<path d="M28 54V39a32 32 0 0 1 64 0v15" fill="none" stroke="#2A3648" stroke-width="8" stroke-linecap="round"/>` +
  `<path d="M35 32a27 27 0 0 1 26-15" stroke="#7C90AF" stroke-width="3" fill="none" stroke-linecap="round"/>` +
  `<rect x="18" y="44" width="20" height="29" rx="9" fill="url(#a-hp)"/><rect x="82" y="44" width="20" height="29" rx="9" fill="url(#a-hp)"/>` +
  `<rect x="24.5" y="50" width="8" height="17" rx="4" fill="#0E1522"/><rect x="87.5" y="50" width="8" height="17" rx="4" fill="#0E1522"/>` +
  `<circle cx="28" cy="58" r="2" fill="#38BDF8"/><circle cx="92" cy="58" r="2" fill="#38BDF8"/>`
);

const minipc = A(
  LG("a-mp", [[0, "#F2F5FA"], [1, "#B7C2D4"]]),
  SH(40) +
  `<rect x="26" y="34" width="68" height="34" rx="9" fill="url(#a-mp)"/>` +
  `<path d="M26 43a9 9 0 0 1 9-9h50a9 9 0 0 1 9 9v4H26z" fill="#fff" opacity=".55"/>` +
  `<circle cx="60" cy="48" r="4.6" fill="#8B99B0" opacity=".65"/>` +
  `<rect x="36" y="58" width="10" height="4" rx="2" fill="#5B6B82"/><rect x="50" y="58" width="10" height="4" rx="2" fill="#5B6B82"/>` +
  `<circle cx="84" cy="60" r="2.2" fill="#12B76A"/>`
);

const kbKeys = (() => {
  let s = "";
  const rows = [[31, 8], [40.5, 8], [50, 7]];
  for (const [y, n] of rows)
    for (let i = 0; i < n; i++) {
      const x = 18 + i * 10.5;
      const fill = (y === 31 && i === 0) ? "#F97316" : (y === 40.5 && i === 7) ? "#38BDF8" : "#D7DEE9";
      s += `<rect x="${x}" y="${y}" width="8" height="6" rx="1.5" fill="${fill}"/>`;
    }
  return s;
})();
const keyboard = A(
  LG("a-kb", [[0, "#46536B"], [1, "#232E42"]]),
  SH(48) +
  `<rect x="12" y="24" width="96" height="42" rx="8" fill="url(#a-kb)"/>` + kbKeys +
  `<rect x="42" y="58" width="36" height="5" rx="2" fill="#D7DEE9"/>`
);

const watch = A(
  LG("a-wa", [[0, "#38BDF8"], [1, "#6366F1"]], 1, 1),
  SH(24) +
  `<path d="M50 22l3-16h14l3 16z" fill="#F97316"/><path d="M50 58l3 16h14l3-16z" fill="#F97316"/>` +
  `<circle cx="60" cy="65" r="1.8" fill="#9A3412"/><circle cx="60" cy="70" r="1.8" fill="#9A3412"/>` +
  `<rect x="42" y="18" width="36" height="44" rx="12" fill="#141B26"/>` +
  `<rect x="45.5" y="21.5" width="29" height="37" rx="9" fill="url(#a-wa)"/>` +
  `<path d="M60 40V31M60 40l6 4" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>` +
  `<path d="M60 25v3M60 52v3M49 40h3M68 40h3" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/>` +
  `<rect x="78.5" y="32" width="3.5" height="8" rx="1.75" fill="#39465C"/>` +
  `<path d="M49 55L66 24h5L54 55z" fill="#fff" opacity=".16"/>`
);

const ssdFingers = (() => {
  let s = "";
  for (const y of [33.5, 38.5, 43.5, 48.5]) s += `<rect x="101" y="${y}" width="6" height="3.2" rx="1"/>`;
  return `<g fill="#E8B84B">${s}</g>`;
})();
const ssd = A(
  LG("a-ssd", [[0, "#1F6F4A"], [1, "#0E3B27"]]),
  SH(48) +
  `<rect x="12" y="30" width="96" height="26" rx="5" fill="url(#a-ssd)"/>` +
  `<path d="M18 38h74M18 49h74" stroke="#7BD3A8" stroke-width="1.4" opacity=".35"/>` +
  `<rect x="22" y="36" width="18" height="14" rx="2" fill="#0B1220"/><rect x="44" y="36" width="18" height="14" rx="2" fill="#0B1220"/>` +
  `<path d="M26 40h10M26 45h10M48 40h10M48 45h10" stroke="#39465C" stroke-width="2"/>` +
  `<rect x="66" y="35" width="27" height="16" rx="2" fill="#E8ECF2"/>` +
  `<path d="M70 40h18M70 45h12" stroke="#98A6BC" stroke-width="2.2" stroke-linecap="round"/>` +
  ssdFingers +
  `<circle cx="17" cy="43" r="2.6" fill="#0E3B27" stroke="#7BD3A8" stroke-width="1.4"/>`
);

const mouse = A(
  LG("a-mo", [[0, "#F4F6FA"], [1, "#B9C4D6"]], 1, 1),
  SH(24) +
  `<path d="M60 7c13 0 22 12 22 30v15c0 12-9 20-22 20S38 64 38 52V37C38 19 47 7 60 7z" fill="url(#a-mo)"/>` +
  `<path d="M60 9v25" stroke="#8B99B0" stroke-width="2"/>` +
  `<rect x="57" y="15" width="6" height="12" rx="3" fill="#39465C"/>` +
  `<path d="M73 28c3 7 4 16 2 24" stroke="#8B99B0" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>` +
  `<circle cx="60" cy="57" r="3" fill="#98A6BC"/>` +
  `<path d="M46 21c2-6 6-10 11-12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`
);

const console_ = A(
  LG("a-co", [[0, "#34D399"], [1, "#0EA5E9"]], 1, 1) +
  LG("a-coL", [[0, "#38BDF8"], [1, "#0284C7"]]) +
  LG("a-coR", [[0, "#FB7185"], [1, "#E11D48"]]),
  SH(46) +
  `<rect x="17" y="19" width="18" height="40" rx="8" fill="url(#a-coL)"/>` +
  `<rect x="85" y="19" width="18" height="40" rx="8" fill="url(#a-coR)"/>` +
  `<rect x="33" y="17" width="54" height="44" rx="4" fill="#141B26"/>` +
  `<rect x="36.5" y="20.5" width="47" height="37" rx="2" fill="url(#a-co)"/>` +
  `<circle cx="72" cy="30" r="4.5" fill="#FDE68A"/><path d="M36.5 57.5l14-10 9 6 10-9 14 13z" fill="#064E3B" opacity=".6"/>` +
  `<circle cx="26" cy="31" r="3.8" fill="#0B1220"/><path d="M26 44v6M23 47h6" stroke="#0B1220" stroke-width="2.4" stroke-linecap="round"/>` +
  `<circle cx="94" cy="45" r="3.8" fill="#0B1220"/>` +
  `<g fill="#fff" opacity=".9"><circle cx="94" cy="27" r="1.9"/><circle cx="98.5" cy="31.5" r="1.9"/><circle cx="94" cy="36" r="1.9"/><circle cx="89.5" cy="31.5" r="1.9"/></g>`
);

const gamepad = A(
  LG("a-gp", [[0, "#FFFFFF"], [1, "#CBD5E4"]]),
  SH(46) +
  `<path d="M38 23h44c10 0 18 7 20 17l3 16c1 6-3 11-9 11-4 0-7-2-9-5l-5-7H38l-5 7c-2 3-5 5-9 5-6 0-10-5-9-11l3-16c2-10 10-17 20-17z" fill="url(#a-gp)"/>` +
  `<rect x="50" y="27" width="20" height="12" rx="3" fill="#141B26"/>` +
  `<path d="M30 33h4v-4h4v4h4v4h-4v4h-4v-4h-4z" fill="#39465C"/>` +
  `<circle cx="46" cy="50" r="5.2" fill="#232E42"/><circle cx="46" cy="50" r="2.2" fill="#54657F"/>` +
  `<circle cx="74" cy="50" r="5.2" fill="#232E42"/><circle cx="74" cy="50" r="2.2" fill="#54657F"/>` +
  `<circle cx="88" cy="31" r="2.7" fill="#22C55E"/><circle cx="94.5" cy="37.5" r="2.7" fill="#EF4444"/><circle cx="88" cy="44" r="2.7" fill="#EC4899"/><circle cx="81.5" cy="37.5" r="2.7" fill="#3B82F6"/>`
);

const gamecaseArt = [
  // sunset ridge
  { g: LG("a-gc0", [[0, "#F59E0B"], [0.55, "#EF4444"], [1, "#7C3AED"]]),
    art: `<circle cx="62" cy="40" r="9" fill="#FDE68A"/><path d="M41 74l16-20 9 10 8-14 7 24z" fill="#1E1B4B" opacity=".8"/>` },
  // deep sea moon
  { g: LG("a-gc1", [[0, "#38BDF8"], [1, "#1E3A8A"]]),
    art: `<circle cx="68" cy="30" r="7" fill="#F8FAFC"/><circle cx="65" cy="28" r="6" fill="#38BDF8" opacity=".55"/><path d="M41 58c7-5 13-5 20 0s13 5 20 0v16H41z" fill="#0B2447" opacity=".75"/><path d="M41 66c7-5 13-5 20 0s13 5 20 0v8H41z" fill="#082F49"/>` },
  // crimson city
  { g: LG("a-gc2", [[0, "#991B1B"], [1, "#111827"]]),
    art: `<rect x="45" y="40" width="9" height="34" fill="#030712"/><rect x="57" y="30" width="10" height="44" fill="#030712"/><rect x="70" y="46" width="8" height="28" fill="#030712"/><g fill="#FDE68A"><rect x="48" y="45" width="3" height="3"/><rect x="60" y="36" width="3" height="3"/><rect x="60" y="44" width="3" height="3"/><rect x="72" y="52" width="3" height="3"/><rect x="48" y="55" width="3" height="3"/></g><circle cx="52" cy="24" r="4" fill="#FCA5A5"/>` },
  // forest gold
  { g: LG("a-gc3", [[0, "#059669"], [1, "#022C22"]]),
    art: `<circle cx="70" cy="26" r="6" fill="#FCD34D"/><path d="M48 74l8-24 8 24z" fill="#022C22"/><path d="M60 74l9-30 9 30z" fill="#011F18"/><path d="M42 74l6-16 6 16z" fill="#064E3B"/>` },
];
const gamecase = (v) => A(
  gamecaseArt[v].g,
  SH(24) +
  `<clipPath id="a-gcc${v}"><rect x="41" y="6" width="40" height="68" rx="4"/></clipPath>` +
  `<rect x="41" y="6" width="40" height="68" rx="4" fill="url(#a-gc${v})"/>` +
  `<g clip-path="url(#a-gcc${v})">${gamecaseArt[v].art}</g>` +
  `<rect x="41" y="6" width="40" height="9" rx="4" fill="#fff" opacity=".94"/><rect x="41" y="11" width="40" height="4" fill="#fff" opacity=".94"/>` +
  `<rect x="47" y="8.6" width="13" height="3.8" rx="1.9" fill="#141B26"/>` +
  `<rect x="41" y="6" width="5" height="68" fill="#000" opacity=".22"/>` +
  `<path d="M49 72L71 17h4L53 72z" fill="#fff" opacity=".13"/>` +
  `<rect x="68" y="61" width="9" height="10" rx="1.5" fill="#fff" opacity=".92"/><path d="M70 64.5h5M70 67.5h5" stroke="#39465C" stroke-width="1.4"/>`
);

const styler = A(
  LG("a-sty", [[0, "#EFC3B2"], [1, "#B0725C"]]),
  SH(44) +
  `<path d="M8 28h7M6 34h9M8 40h7" stroke="#7DD3FC" stroke-width="2.6" stroke-linecap="round"/>` +
  `<path d="M36 23L18 29v8l18 6z" fill="#9A6350"/>` +
  `<rect x="34" y="19" width="54" height="28" rx="14" fill="url(#a-sty)"/>` +
  `<circle cx="79" cy="33" r="7.5" fill="#7C4A3A"/><circle cx="79" cy="33" r="3.6" fill="#5B3427"/>` +
  `<path d="M64 45l5 25a5.5 5.5 0 0 1-11 1l-3-24z" fill="url(#a-sty)"/>` +
  `<circle cx="62" cy="55" r="2" fill="#5B3427"/><circle cx="63.5" cy="62" r="2" fill="#5B3427"/>` +
  `<path d="M44 25c8-2 18-2 26 0" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".5"/>` +
  `<path d="M68 72c8 4 16 2 20-3" stroke="#7C4A3A" stroke-width="3" fill="none" stroke-linecap="round"/>`
);

const display = A(
  LG("a-di", [[0, "#FBBF24"], [1, "#F472B6"]], 1, 1),
  SH(44) +
  `<path d="M38 60h44l7 12H31z" fill="#39465C"/>` +
  `<rect x="24" y="13" width="72" height="49" rx="6" fill="#141B26"/>` +
  `<rect x="27.5" y="16.5" width="65" height="42" rx="3" fill="url(#a-di)"/>` +
  `<circle cx="47" cy="37" r="10.5" fill="none" stroke="#fff" stroke-width="3" opacity=".92"/>` +
  `<path d="M47 37V30M47 37l5 3" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>` +
  `<circle cx="74" cy="28" r="4" fill="#fff" opacity=".85"/><path d="M66 42h16M66 48h11" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".75"/>` +
  `<circle cx="60" cy="15.2" r="1.1" fill="#54657F"/>`
);

const doorbell = A(
  LG("a-db", [[0, "#DCE4EF"], [0.5, "#F8FAFC"], [1, "#B9C4D6"]], 1, 0) +
  `<radialGradient id="a-dbl" cx=".35" cy=".35" r=".85"><stop offset="0" stop-color="#7DD3FC"/><stop offset=".5" stop-color="#1E3A5F"/><stop offset="1" stop-color="#0B1220"/></radialGradient>`,
  SH(20) +
  `<rect x="45" y="6" width="30" height="68" rx="13" fill="url(#a-db)"/>` +
  `<circle cx="60" cy="24" r="8.5" fill="url(#a-dbl)"/><circle cx="57" cy="21" r="2" fill="#fff" opacity=".85"/>` +
  `<circle cx="60" cy="52" r="8.5" fill="none" stroke="#8B99B0" stroke-width="3"/><circle cx="60" cy="52" r="3.2" fill="#39465C"/>` +
  `<rect x="50" y="12" width="3.5" height="48" rx="1.75" fill="#fff" opacity=".5"/>`
);

const vacuum = A(
  LG("a-vac", [[0, "#FFFFFF"], [1, "#C9D2E0"]]),
  SH(34) +
  `<circle cx="60" cy="43" r="29" fill="url(#a-vac)"/>` +
  `<circle cx="60" cy="43" r="29" fill="none" stroke="#A9B7CC" stroke-width="2"/>` +
  `<path d="M37 59a29 29 0 0 0 46 0" fill="none" stroke="#39465C" stroke-width="5" stroke-linecap="round"/>` +
  `<circle cx="60" cy="33" r="9" fill="#232E42"/><circle cx="60" cy="33" r="3" fill="#22D3EE"/>` +
  `<circle cx="60" cy="52" r="4" fill="#39465C"/>` +
  `<path d="M41 29a24 24 0 0 1 13-9" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".75"/>`
);

const tv = A(
  LG("a-tv", [[0, "#7DD3FC"], [0.6, "#38BDF8"], [1, "#1D4ED8"]]),
  SH(50) +
  `<rect x="10" y="9" width="100" height="55" rx="5" fill="#0B1220"/>` +
  `<rect x="13" y="12" width="94" height="49" rx="3" fill="url(#a-tv)"/>` +
  `<circle cx="85" cy="24" r="6" fill="#FDE68A"/>` +
  `<path d="M13 47l18-14 12 8 14-16 16 12 12-8 22 18v14H13z" fill="#14532D" opacity=".85"/>` +
  `<rect x="13" y="52" width="94" height="9" fill="#0EA5E9" opacity=".5"/>` +
  `<path d="M22 58L52 13h9L31 58z" fill="#fff" opacity=".12"/>` +
  `<path d="M28 64l-3 8h7l2-8zM92 64l3 8h-7l-2-8z" fill="#232E42"/>`
);

const cooker = A(
  LG("a-ck", [[0, "#D7DEE9"], [0.5, "#F4F6FA"], [1, "#A9B4C6"]], 1, 0),
  SH(40) +
  `<path d="M50 9c-3 4 3 6 0 10M63 7c-3 4 3 6 0 10" stroke="#94A3B8" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".85"/>` +
  `<rect x="55" y="15" width="10" height="6" rx="3" fill="#232E42"/>` +
  `<path d="M32 30a28 12 0 0 1 56 0z" fill="#39465C"/>` +
  `<path d="M30 30h60v24a14 14 0 0 1-14 14H44a14 14 0 0 1-14-14z" fill="url(#a-ck)"/>` +
  `<rect x="28" y="28" width="64" height="6" rx="3" fill="#5B6B82"/>` +
  `<path d="M30 41H22M90 41h8" stroke="#39465C" stroke-width="5" stroke-linecap="round"/>` +
  `<rect x="46" y="42" width="28" height="18" rx="4" fill="#141B26"/>` +
  `<rect x="51" y="46" width="18" height="6" rx="2" fill="#22D3EE"/>` +
  `<circle cx="54" cy="56.5" r="1.8" fill="#94A3B8"/><circle cx="60" cy="56.5" r="1.8" fill="#94A3B8"/><circle cx="66" cy="56.5" r="1.8" fill="#94A3B8"/>`
);

const sneakerArt = [
  { g: LG("a-sn0", [[0, "#FFFFFF"], [1, "#D8DEE9"]]), stripe: "#DC2626", sole: "#F8FAFC", lace: "#94A3B8" },
  { g: LG("a-sn1", [[0, "#3A465C"], [1, "#141B26"]]), stripe: "#A3E635", sole: "#E8ECF2", lace: "#54657F" },
  { g: LG("a-sn2", [[0, "#CBD5E4"], [1, "#8B99B0"]]), stripe: "#2563EB", sole: "#F8FAFC", lace: "#64748B" },
  { g: LG("a-sn3", [[0, "#F5EBDD"], [1, "#DEC9A8"]]), stripe: "#16A34A", sole: "#FFF7ED", lace: "#A98F6D" },
];
const sneaker = (v) => {
  const s = sneakerArt[v];
  return A(
    s.g,
    SH(48) +
    `<path d="M13 62h94a5 5 0 0 1 0 10H19a6 6 0 0 1-6-6z" fill="${s.sole}"/>` +
    `<path d="M13 67h99" stroke="#C3CFE2" stroke-width="2"/>` +
    `<path d="M13 62c2-10 8-16 18-20l16-12c3-2 7-2 10 1l6 6c8 7 18 11 30 13 7 1 12 5 12 12z" fill="url(#a-sn${v})"/>` +
    `<path d="M13 62c1-6 4-10 8-14l10 6c-3 3-5 6-6 8z" fill="#000" opacity=".12"/>` +
    `<path d="M40 59c10-2 22-8 30-16l6 5c-9 9-22 15-34 17z" fill="${s.stripe}"/>` +
    `<ellipse cx="55" cy="31" rx="9" ry="4" fill="#141B26" opacity=".85"/>` +
    `<path d="M50 38l7 4M56 34l7 4M62 31l7 4" stroke="${s.lace}" stroke-width="2.6" stroke-linecap="round"/>`
  );
};

const house = A(
  LG("a-ho", [[0, "#FFF7ED"], [1, "#FDEBD3"]]),
  SH(42) +
  `<rect x="76" y="19" width="8" height="15" fill="#9A3412"/>` +
  `<rect x="34" y="38" width="52" height="32" fill="url(#a-ho)"/>` +
  `<path d="M27 40L60 15l33 25z" fill="#C2410C"/>` +
  `<path d="M60 15l33 25h-8L60 21z" fill="#9A3412"/>` +
  `<rect x="54" y="50" width="12" height="20" rx="2" fill="#7C2D12"/><circle cx="63" cy="60" r="1.4" fill="#FDE68A"/>` +
  `<rect x="40" y="46" width="10" height="10" rx="2" fill="#FDE68A"/><rect x="70" y="46" width="10" height="10" rx="2" fill="#FDE68A"/>` +
  `<path d="M45 46v10M40 51h10M75 46v10M70 51h10" stroke="#B45309" stroke-width="1.6"/>` +
  `<circle cx="33" cy="68" r="6" fill="#16A34A"/><circle cx="89" cy="68" r="7" fill="#15803D"/>` +
  `<path d="M56 70h8l3 6H53z" fill="#D6C7B2"/>`
);

export function artFor(d) {
  const n = d.product.toLowerCase();
  if (/airpods|earbuds/.test(n)) return earbuds;
  if (/macbook|xps|omnibook|laptop/.test(n)) return laptop;
  if (/galaxy s26|phone/.test(n)) return phone;
  if (/ryzen|processor|cpu/.test(n)) return chip;
  if (/fire tv stick/.test(n)) return stick;
  if (/odyssey|monitor/.test(n)) return monitor;
  if (/wh-1000|headphones/.test(n)) return headphones;
  if (/mac mini/.test(n)) return minipc;
  if (/keyboard/.test(n)) return keyboard;
  if (/watch/.test(n)) return watch;
  if (/ssd|nvme/.test(n)) return ssd;
  if (/mouse/.test(n)) return mouse;
  if (/switch 2 \+|console/.test(n)) return console_;
  if (/dualsense|controller/.test(n)) return gamepad;
  if (/\(ps5\)|\(switch 2\)/.test(n)) return gamecase(hash(d.product) % 4);
  if (/airwrap|flexstyle|styler|dryer/.test(n)) return styler;
  if (/echo show|display/.test(n)) return display;
  if (/doorbell/.test(n)) return doorbell;
  if (/roomba|roborock|vacuum/.test(n)) return vacuum;
  if (/frame art tv|television/.test(n)) return tv;
  if (/instant pot|cooker/.test(n)) return cooker;
  if (/shoes|sneakers|adidas|nike|new balance/.test(n)) return sneaker(hash(d.product) % 4);
  return { Tech: chip, Gaming: gamepad, Home: house, Fashion: sneaker(0) }[d.category] || chip;
}
