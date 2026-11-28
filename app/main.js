// Router + controls for the Aurelia statistics site.
// Hash routes: #/ home, #/population, #/economy, #/labour, #/prices,
// #/health, #/regions. window.__shotReady is false while a page renders
// and true once it is on screen, so a screenshot script knows when to capture.
// Working controls: year selector (re-renders every figure), table search,
// region filter, sortable columns (click a header), dark/light theme toggle,
// collapsible mobile nav.

import { YEARS, LATEST_YEAR } from './data.js';
import { home, populationPage, economyPage, labourPage, pricesPage, healthPage, regionsPage, missing } from './views.js';

const app = document.getElementById('app');
const yearSelect = document.getElementById('yearSelect');
const themeToggle = document.getElementById('themeToggle');
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

let year = LATEST_YEAR;
let sortState = { index: -1, dir: 1 };

yearSelect.innerHTML = YEARS.map((y) => `<option value="${y}"${y === year ? ' selected' : ''}>${y}</option>`).join('');
yearSelect.addEventListener('change', () => {
  year = Number(yearSelect.value);
  render();
});

function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeToggle.textContent = dark ? '☀ Light' : '◐ Dark';
  try { localStorage.setItem('aurelia-theme', dark ? 'dark' : 'light'); } catch { /* private mode */ }
}
let savedTheme = 'light';
try { savedTheme = localStorage.getItem('aurelia-theme') || 'light'; } catch { /* ignore */ }
applyTheme(savedTheme === 'dark');
themeToggle.addEventListener('click', () => applyTheme(!document.body.classList.contains('dark')));

navToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});
mainNav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

function route() {
  const hash = location.hash.replace(/^#\/?/, '');
  return hash.split('/')[0] || '';
}

function render() {
  window.__shotReady = false;
  sortState = { index: -1, dir: 1 };
  const r = route();
  const pages = {
    '': () => home(year),
    population: () => populationPage(year),
    economy: () => economyPage(year),
    labour: () => labourPage(year),
    prices: () => pricesPage(year),
    health: () => healthPage(year),
    regions: () => regionsPage(),
  };
  const fn = pages[r];
  document.title = fn ? `${r ? r[0].toUpperCase() + r.slice(1) : 'Home'} — National Statistics of Aurelia` : 'Not found — Aurelia Stats';
  app.innerHTML = fn ? fn() : missing();
  document.querySelectorAll('.main-nav a').forEach((a) => a.classList.toggle('active', a.dataset.route === r));
  wireControls();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function filterRows() {
  const q = (document.getElementById('tableSearch')?.value || '').toLowerCase();
  const region = document.getElementById('regionFilter')?.value || 'All regions';
  let shown = 0;
  let total = 0;
  document.querySelectorAll('table tbody tr').forEach((tr) => {
    total += 1;
    const text = tr.textContent.toLowerCase();
    const ok = (!q || text.includes(q)) && (region === 'All regions' || text.includes(region.toLowerCase()));
    tr.style.display = ok ? '' : 'none';
    if (ok) shown += 1;
  });
  const count = document.getElementById('resultCount');
  if (count) count.textContent = q || region !== 'All regions' ? `Showing ${shown} of ${total} rows.` : '';
}

function sortTable(table, index) {
  const dir = sortState.index === index ? -sortState.dir : 1;
  sortState = { index, dir };
  const rows = [...table.querySelectorAll('tbody tr')];
  rows.sort((a, b) => {
    const av = a.children[index].textContent.trim();
    const bv = b.children[index].textContent.trim();
    const an = parseFloat(av.replace(/[^0-9.\-]/g, ''));
    const bn = parseFloat(bv.replace(/[^0-9.\-]/g, ''));
    if (!Number.isNaN(an) && !Number.isNaN(bn) && av !== bv) return (an - bn) * dir;
    return av.localeCompare(bv) * dir;
  });
  const tbody = table.querySelector('tbody');
  rows.forEach((row) => tbody.appendChild(row));
  table.querySelectorAll('th').forEach((th, i) => {
    th.textContent = th.textContent.replace(/ [▲▼]$/, '');
    if (i === index) th.textContent += dir === 1 ? ' ▲' : ' ▼';
  });
}

function wireControls() {
  const search = document.getElementById('tableSearch');
  if (search) search.addEventListener('input', filterRows);
  const region = document.getElementById('regionFilter');
  if (region) region.addEventListener('change', filterRows);
  document.querySelectorAll('table.sortable').forEach((table) => {
    table.querySelectorAll('th').forEach((th, i) => {
      th.addEventListener('click', () => sortTable(table, i));
    });
  });
}

window.addEventListener('hashchange', render);
render();
