// Plain SVG charts drawn from the site's own data — no library, no network.
// lineChart(points, opts): points = [{label, value}]; barChart similar.
// Colours are the site palette; text uses currentColor so dark theme works.

export function lineChart(points, { height = 220, color = '#0b5f5a', format = (v) => String(v), yLabel = '' } = {}) {
  const w = 640;
  const h = height;
  const padL = 52, padR = 14, padT = 18, padB = 34;
  const vals = points.map((p) => p.value);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = max - min || 1;
  const lo = min - span * 0.15;
  const hi = max + span * 0.15;
  const x = (i) => padL + (i * (w - padL - padR)) / Math.max(1, points.length - 1);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (h - padT - padB);
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${line} L${x(points.length - 1).toFixed(1)},${y(lo).toFixed(1)} L${x(0).toFixed(1)},${y(lo).toFixed(1)} Z`;
  const dots = points.map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4.5" fill="${color}" stroke="#fff" stroke-width="1.5"><title>${p.label}: ${format(p.value)}</title></circle>`).join('');
  const labels = points.map((p, i) => `<text x="${x(i).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="12" fill="currentColor">${p.label}</text><text x="${x(i).toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${format(p.value)}</text>`).join('');
  const grid = [0.25, 0.5, 0.75].map((f) => {
    const gy = padT + f * (h - padT - padB);
    return `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="currentColor" opacity="0.14"/>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart${yLabel ? ` of ${yLabel}` : ''}">${grid}<path d="${area}" fill="${color}" opacity="0.12"/><path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>${dots}${labels}</svg>`;
}

export function barChart(items, { height = 230, color = '#0b5f5a', format = (v) => String(v) } = {}) {
  const w = 640;
  const h = height;
  const padB = 30;
  const max = Math.max(...items.map((i) => i.value)) || 1;
  const bw = (w - 20) / items.length;
  const bars = items.map((it, i) => {
    const bh = ((h - 60) * it.value) / max;
    const bx = 10 + i * bw + bw * 0.16;
    const by = h - padB - bh;
    return `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${(bw * 0.68).toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="${color}"><title>${it.label}: ${format(it.value)}</title></rect><text x="${(bx + bw * 0.34).toFixed(1)}" y="${(by - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${format(it.value)}</text><text x="${(bx + bw * 0.34).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="currentColor">${it.label}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart">${bars}</svg>`;
}

// Horizontal labelled bars (for shares): pure HTML, easy to read on a phone.
export function shareBars(rows, { valueSuffix = '%' } = {}) {
  const max = Math.max(...rows.map((r) => r.value)) || 1;
  return rows.map((r) => `<div class="bar-row"><span>${r.label}</span><span class="bar-track"><span class="bar-fill${r.accent ? ' amber' : ''}" style="display:block;width:${((r.value / max) * 100).toFixed(1)}%"></span></span><strong>${r.value}${valueSuffix}</strong></div>`).join('');
}
