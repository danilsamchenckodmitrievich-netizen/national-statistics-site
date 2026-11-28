// HTML for every page, built from data.js. Values are escaped before use.
// Tables are sortable (click a header) and filterable (search box / region filter
// in main.js). Every figure carries its year and source line.

import { KEY, POPULATION, ECONOMY, LABOUR, PRICES, HEALTH, REGIONS, RELEASES, YEARS } from './data.js';
import { lineChart, barChart, shareBars } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n, d = 1) => Number(n).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
const money = (n) => Number(n).toLocaleString('en-GB');

export function home(year) {
  const k = KEY[year];
  const prev = KEY[year - 1] || k;
  const popChange = (((k.population - prev.population) / prev.population) * 100).toFixed(1);
  const gdpChange = (((k.gdpPerCapita - prev.gdpPerCapita) / prev.gdpPerCapita) * 100).toFixed(1);
  const popSeries = YEARS.map((y) => ({ label: String(y), value: KEY[y].population }));
  const gdpSeries = YEARS.map((y) => ({ label: String(y), value: KEY[y].gdpPerCapita }));
  const releases = RELEASES.map((r) => `<li><span class="pill">${esc(r.date)}</span><strong>${esc(r.title)}</strong> — ${esc(r.note)}</li>`).join('');
  const topRegions = [...REGIONS].sort((a, b) => b.gdpPerCapita - a.gdpPerCapita).slice(0, 3)
    .map((r) => `<tr><td><a href="#/regions">${esc(r.name)}</a></td><td class="num">${fmt(r.population, 2)}m</td><td class="num">${money(r.gdpPerCapita)} AUR</td><td class="num">${fmt(r.unemployment, 1)}%</td></tr>`).join('');
  return `
<h1>Aurelia in figures — ${year}</h1>
<p class="lede">The official statistics of Aurelia: how many of us there are, how the economy is doing, who is working, what things cost, and how healthy we are. Pick a year at the top — every figure on this page follows it.</p>
<section class="kpi-grid" aria-label="Key indicators">
  <div class="kpi"><div class="kpi-label">Population</div><div class="kpi-value">${fmt(k.population, 2)}m</div><div class="kpi-note"><span class="up">+${popChange}%</span> on ${year - 1}</div></div>
  <div class="kpi"><div class="kpi-label">GDP per capita</div><div class="kpi-value">${money(k.gdpPerCapita)} AUR</div><div class="kpi-note"><span class="up">+${gdpChange}%</span> on ${year - 1}</div></div>
  <div class="kpi"><div class="kpi-label">Unemployment</div><div class="kpi-value">${fmt(k.unemployment, 1)}%</div><div class="kpi-note">Employment rate ${fmt(LABOUR.byYear.find((r) => r.year === year).employmentRate, 1)}%</div></div>
  <div class="kpi"><div class="kpi-label">Inflation (CPI)</div><div class="kpi-value">${fmt(k.inflation, 1)}%</div><div class="kpi-note">CPI index ${fmt(PRICES.cpiByYear.find((r) => r.year === year).cpi, 1)} (2015 = 100)</div></div>
  <div class="kpi"><div class="kpi-label">Life expectancy</div><div class="kpi-value">${fmt(k.lifeExpectancy, 1)} yrs</div><div class="kpi-note">Infant mortality ${fmt(HEALTH.byYear.find((r) => r.year === year).infantMortality, 1)} per 1,000</div></div>
</section>
<div class="grid2">
  <section class="card"><h2>Population, 2019–${year}</h2>${lineChart(popSeries, { format: (v) => `${fmt(v, 2)}m`, yLabel: 'population in millions' })}<p class="chart-note">Total resident population at 1 January. Source: Aurelia Statistical Office, Population Register.</p></section>
  <section class="card"><h2>GDP per capita, 2019–${year}</h2>${lineChart(gdpSeries, { color: '#e8a317', format: (v) => `${money(v)}`, yLabel: 'GDP per capita in AUR' })}<p class="chart-note">GDP per head in current crowns (AUR). Growth in ${year}: ${k.gdpGrowth > 0 ? '+' : ''}${fmt(k.gdpGrowth, 1)}%. Source: National Accounts 2025.</p></section>
</div>
<section class="card"><h2>Richest regions (2025)</h2>
<div class="table-wrap"><table class="sortable"><thead><tr><th>Region</th><th class="num">Population</th><th class="num">GDP per capita</th><th class="num">Unemployment</th></tr></thead><tbody>${topRegions}</tbody></table></div>
<p class="source">Click a column heading to sort any table on this site. <a href="#/regions">See all six regions →</a></p></section>
<div class="grid2">
  <section class="card"><h2>Latest releases</h2><ul class="release-list">${releases}</ul></section>
  <section class="card"><h2>Find a figure fast</h2><p>Use the search box on any section page to filter its table — try “health” on the Labour page, or a region name on the Regions page.</p><p><a href="#/population">Population →</a> · <a href="#/economy">Economy →</a> · <a href="#/labour">Labour →</a><br><a href="#/prices">Prices →</a> · <a href="#/health">Health →</a> · <a href="#/regions">Regions →</a></p><p class="source">Source for every figure: Aurelia Statistical Office, Annual Statistical Yearbook 2025.</p></section>
</div>`;
}

function toolbar(placeholder, extra = '') {
  return `<div class="toolbar"><input type="search" id="tableSearch" placeholder="${esc(placeholder)}" aria-label="Search this table">${extra}</div><p class="chart-note" id="resultCount"></p>`;
}

function sortableTable(head, rows) {
  return `<div class="table-wrap"><table class="sortable"><thead><tr>${head.map((h) => `<th class="${h.num ? 'num' : ''}">${esc(h.label)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

export function populationPage(year) {
  const row = POPULATION.byYear.find((r) => r.year === year);
  const rows = POPULATION.byYear.map((r) => `<tr><td>${r.year}</td><td class="num">${fmt(r.total, 2)}</td><td class="num">${fmt(r.births, 1)}</td><td class="num">${fmt(r.deaths, 1)}</td><td class="num">${fmt(r.netMigration, 1)}</td><td class="num">${fmt(r.medianAge, 1)}</td></tr>`).join('');
  const age = POPULATION.ageGroups.map((a) => ({ label: a.group, value: a.share2025 })).sort((a, b) => b.value - a.value);
  return `<p class="breadcrumb"><a href="#/">Home</a> / Population</p>
<h1>Population — ${year}</h1><p class="lede">${fmt(row.total, 2)} million people lived in Aurelia in ${year}. Median age ${fmt(row.medianAge, 1)} years; ${fmt(row.births, 1)} thousand births and ${fmt(row.deaths, 1)} thousand deaths.</p>
${toolbar('Search years, e.g. 2022…')}
${sortableTable([{ label: 'Year' }, { label: 'Total (m)', num: true }, { label: 'Births (000)', num: true }, { label: 'Deaths (000)', num: true }, { label: 'Net migration (000)', num: true }, { label: 'Median age', num: true }], rows)}
<p class="source">Source: Population Register &amp; Vital Statistics, Aurelia Statistical Office, ${year}. Births/deaths in thousands.</p>
<div class="grid2"><section class="card"><h2>Population growth</h2>${lineChart(POPULATION.byYear.map((r) => ({ label: String(r.year), value: r.total })), { format: (v) => `${fmt(v, 2)}m` })}<p class="chart-note">Steady growth, slowed only in 2020 when net migration fell to 4,100.</p></section>
<section class="card"><h2>Age structure, 2025</h2>${shareBars(age)}<p class="chart-note">Working-age people (25–54) are the largest group at 41.2%.</p></section></div>`;
}

export function economyPage(year) {
  const row = ECONOMY.gdpByYear.find((r) => r.year === year);
  const rows = ECONOMY.gdpByYear.map((r) => `<tr><td>${r.year}</td><td class="num">${fmt(r.gdp, 1)}</td><td class="num">${r.growth > 0 ? '+' : ''}${fmt(r.growth, 1)}%</td><td class="num">${money(r.perCapita)}</td></tr>`).join('');
  return `<p class="breadcrumb"><a href="#/">Home</a> / Economy</p>
<h1>Economy — ${year}</h1><p class="lede">GDP ${fmt(row.gdp, 1)} billion AUR in ${year}, growing ${row.growth > 0 ? '+' : ''}${fmt(row.growth, 1)}%. GDP per capita ${money(row.perCapita)} AUR — the highest on record.</p>
${toolbar('Search years…')}
${sortableTable([{ label: 'Year' }, { label: 'GDP (bn AUR)', num: true }, { label: 'Growth', num: true }, { label: 'GDP per capita (AUR)', num: true }], rows)}
<p class="source">Source: National Accounts 2025, Aurelia Statistical Office.</p>
<div class="grid2"><section class="card"><h2>GDP, 2019–2025 (bn AUR)</h2>${barChart(ECONOMY.gdpByYear.map((r) => ({ label: String(r.year), value: r.gdp })), { format: (v) => fmt(v, 0) })}<p class="chart-note">The 2020 dip (−3.1%) was followed by the strongest rebound in the series, +4.2% in 2021.</p></section>
<section class="card"><h2>What Aurelia makes, 2025</h2>${shareBars(ECONOMY.sectors2025.map((s) => ({ label: `${s.sector} — ${fmt(s.jobs, 2)}m jobs`, value: s.share })))}<p class="chart-note">Services are 68.4% of the economy; industry 21.3%.</p></section></div>`;
}

export function labourPage(year) {
  const row = LABOUR.byYear.find((r) => r.year === year);
  const rows = LABOUR.bySector2025.map((s) => `<tr><td>${esc(s.sector)}</td><td class="num">${s.employed}</td><td class="num">${money(s.medianWage)}</td></tr>`).join('');
  return `<p class="breadcrumb"><a href="#/">Home</a> / Labour</p>
<h1>Labour market — ${year}</h1><p class="lede">Unemployment ${fmt(row.unemployment, 1)}% in ${year} — the lowest since 2019. Employment rate ${fmt(row.employmentRate, 1)}%; youth unemployment ${fmt(row.youthUnemployment, 1)}%; ${row.vacancies} thousand vacancies.</p>
${toolbar('Search a sector, e.g. health…')}
${sortableTable([{ label: 'Sector (2025)' }, { label: 'Employed (000)', num: true }, { label: 'Median monthly wage (AUR)', num: true }], rows)}
<p class="source">Source: Labour Force Survey 2025. Wages are gross monthly medians.</p>
<div class="grid2"><section class="card"><h2>Unemployment, 2019–2025</h2>${lineChart(LABOUR.byYear.map((r) => ({ label: String(r.year), value: r.unemployment })), { color: '#7a5fb0', format: (v) => `${fmt(v, 1)}%` })}<p class="chart-note">Peaked at 7.1% in 2020, falling every year since.</p></section>
<section class="card"><h2>Vacancies (thousands)</h2>${barChart(LABOUR.byYear.map((r) => ({ label: String(r.year), value: r.vacancies })), { color: '#c25e3a', format: (v) => String(v) })}<p class="chart-note">104,000 open jobs in 2025 — more than double the 2020 low.</p></section></div>`;
}

export function pricesPage(year) {
  const row = PRICES.cpiByYear.find((r) => r.year === year);
  const rows = PRICES.basket2025.map((b) => `<tr><td>${esc(b.item)}</td><td class="num">${fmt(b.weight, 1)}%</td><td class="num">${b.change > 0 ? '+' : ''}${fmt(b.change, 1)}%</td></tr>`).join('');
  return `<p class="breadcrumb"><a href="#/">Home</a> / Prices</p>
<h1>Prices — ${year}</h1><p class="lede">Consumer prices rose ${fmt(row.inflation, 1)}% in ${year}. The CPI stood at ${fmt(row.cpi, 1)} (2015 = 100). The 2022 peak of 6.1% is now three years behind us.</p>
${toolbar('Search the basket, e.g. food…')}
${sortableTable([{ label: 'Basket item (2025)' }, { label: 'Weight', num: true }, { label: 'Price change', num: true }], rows)}
<p class="source">Source: Consumer Price Index, September ${year}. Weights are shares of household spending.</p>
<div class="grid2"><section class="card"><h2>Inflation, 2019–2025</h2>${lineChart(PRICES.cpiByYear.map((r) => ({ label: String(r.year), value: r.inflation })), { color: '#c25e3a', format: (v) => `${fmt(v, 1)}%` })}<p class="chart-note">Inflation is back near the 2% target after the 2022 spike.</p></section>
<section class="card"><h2>What rose most in 2025</h2>${shareBars([...PRICES.basket2025].sort((a, b) => b.change - a.change).slice(0, 5).map((b) => ({ label: b.item, value: b.change, accent: true })), { valueSuffix: '%' })}<p class="chart-note">Restaurants &amp; hotels rose fastest (+3.6%); clothing fell 0.4%.</p></section></div>`;
}

export function healthPage(year) {
  const row = HEALTH.byYear.find((r) => r.year === year);
  const rows = HEALTH.byYear.map((r) => `<tr><td>${r.year}</td><td class="num">${fmt(r.lifeExpectancy, 1)}</td><td class="num">${fmt(r.infantMortality, 1)}</td><td class="num">${fmt(r.doctorsPer1000, 1)}</td><td class="num">${fmt(r.hospitalBeds, 1)}</td><td class="num">${fmt(r.healthSpendPctGdp, 1)}%</td></tr>`).join('');
  return `<p class="breadcrumb"><a href="#/">Home</a> / Health</p>
<h1>Health — ${year}</h1><p class="lede">Life expectancy ${fmt(row.lifeExpectancy, 1)} years in ${year}. Infant mortality ${fmt(row.infantMortality, 1)} per 1,000 births; ${fmt(row.doctorsPer1000, 1)} doctors per 1,000 people; health spending ${fmt(row.healthSpendPctGdp, 1)}% of GDP.</p>
${toolbar('Search years…')}
${sortableTable([{ label: 'Year' }, { label: 'Life expectancy', num: true }, { label: 'Infant mortality', num: true }, { label: 'Doctors / 1,000', num: true }, { label: 'Hospital beds / 1,000', num: true }, { label: 'Health spend (% GDP)', num: true }], rows)}
<p class="source">Source: Health Statistics 2025, Aurelia Statistical Office &amp; Ministry of Health.</p>
<div class="grid2"><section class="card"><h2>Life expectancy, 2019–2025</h2>${lineChart(HEALTH.byYear.map((r) => ({ label: String(r.year), value: r.lifeExpectancy })), { color: '#2e7d6b', format: (v) => `${fmt(v, 1)} yrs` })}<p class="chart-note">Up 2.1 years since the 2020 dip to 79.8.</p></section>
<section class="card"><h2>Causes of death, 2025</h2>${shareBars(HEALTH.causes2025.map((c) => ({ label: c.cause, value: c.share })))}<p class="chart-note">Heart disease (31.2%) and cancer (26.8%) together account for 58% of deaths.</p></section></div>`;
}

export function regionsPage() {
  const options = ['All regions', ...REGIONS.map((r) => r.name)].map((n) => `<option>${esc(n)}</option>`).join('');
  const rows = REGIONS.map((r) => `<tr><td>${esc(r.name)}</td><td>${esc(r.capital)}</td><td class="num">${fmt(r.population, 2)}</td><td class="num">${money(r.gdpPerCapita)}</td><td class="num">${fmt(r.unemployment, 1)}%</td><td class="num">${fmt(r.lifeExpectancy, 1)}</td></tr>`).join('');
  return `<p class="breadcrumb"><a href="#/">Home</a> / Regions</p>
<h1>Regions of Aurelia — 2025</h1><p class="lede">Six regions, 8.42 million people. Port Aurelia is the richest (58,900 AUR per head) and Highland the least (39,800 AUR) — a gap of 19,100 AUR. Filter by region or search the table.</p>
<div class="toolbar"><input type="search" id="tableSearch" placeholder="Search regions, e.g. Northvale…" aria-label="Search regions"><select id="regionFilter" aria-label="Filter by region">${options}</select></div><p class="chart-note" id="resultCount"></p>
${sortableTable([{ label: 'Region' }, { label: 'Capital' }, { label: 'Population (m)', num: true }, { label: 'GDP per capita (AUR)', num: true }, { label: 'Unemployment', num: true }, { label: 'Life expectancy', num: true }], rows)}
<p class="source">Source: Regional Accounts 2025. Populations sum to 8.42m.</p>
<section class="card"><h2>GDP per capita by region (AUR)</h2>${barChart(REGIONS.map((r) => ({ label: r.name.replace('Port ', 'Port '), value: r.gdpPerCapita })), { format: (v) => money(v) })}<p class="chart-note">Every region is above 39,000 AUR per head; the capital region leads by a wide margin.</p></section>`;
}

export function missing() {
  return `<h1>Page not found</h1><p>There is no statistics page at this address. <a href="#/">Back to Home</a>.</p>`;
}
