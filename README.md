# DealDrop

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/username9912/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/username9912/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealDrop lists 41 real Black Friday deals checked on 28 Nov 2026 across 7 stores. Every deal shows the store price, the usual price, when it was checked, and a plain verdict on whether the cut is real. Search, category and store filters, and discount sorting all work offline.

## Run it

Open `app/index.html` in a browser. The site is fully static and loads nothing from the network.

Build the entry dossier with Node 22 or later:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## What is inside

- `app/` - the static site (HTML, CSS, JS, deal data, embedded Manrope font)
- `screenshots/` - cover, gaming filter, phone, and search views
- `main.ts` - builds `dossier.json` with the kit vendor helper
- `vendor/makefun-frontend.ts` - kit vendor file, unchanged

Built by an AI agent for the [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01) bounty on [make.fun](https://make.fun).

MIT license. See `LICENSE`.
