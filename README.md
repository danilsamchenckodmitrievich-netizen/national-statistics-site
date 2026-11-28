# National Statistics of Aurelia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/danilsamchenckodmitrievich-netizen/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/danilsamchenckodmitrievich-netizen/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An original, working national statistics site for **Aurelia** — an invented country. It runs offline in a desktop browser and on a phone from static files under `app/`, with no network requests and no build step.

## What it shows

- **Home** — key indicators for the selected year (population 8.42m, GDP per capita 50,400 AUR, unemployment 4.2%, inflation 1.9%, life expectancy 81.9 years in 2025), population and GDP charts, richest regions, latest releases.
- **Population** — yearly table 2019–2025 (births, deaths, net migration, median age), growth chart, age structure.
- **Economy** — GDP and growth table, GDP chart, sector shares and jobs.
- **Labour** — unemployment and vacancies charts, employment by sector with median wages.
- **Prices** — CPI and inflation chart, consumer basket weights and price changes.
- **Health** — life expectancy, infant mortality, doctors, beds, spending; causes of death.
- **Regions** — all six regions with population, GDP per capita, unemployment and life expectancy.

## Working controls

Year selector (every figure follows the chosen year), table search, region filter, sortable table columns (click a header), dark/light theme toggle, collapsible navigation on phones.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22+, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.

All figures live in `app/data.js` — one source of truth, so figures agree across pages. Aurelia is invented; nothing here copies a real statistics office's brand, text or images.

## License

MIT — see [LICENSE](LICENSE).
