(() => {
  'use strict';
  const categories = [
    'Delayed Deliveries',
    'Inaccurate Delivery Statuses',
    'Wrong Parcel Delivered',
    'Returned Parcels',
    'Lost or Missing Parcels',
    'Damaged Parcels'
  ];
  const palette = {
    'Delayed Deliveries': '#f0a95c',
    'Inaccurate Delivery Statuses': '#e84b59',
    'Wrong Parcel Delivered': '#8584d5',
    'Returned Parcels': '#4e89ae',
    'Lost or Missing Parcels': '#57aaa6',
    'Damaged Parcels': '#b4becb'
  };
  const sites = {
    'philtracking.com': 'PhilTracking',
    'trustpilot.com': 'Trustpilot',
    'complaintsboard.com': 'ComplaintsBoard',
    'play.google.com': 'Google Play'
  };
  const siteColors = {
    'philtracking.com': '#e84b59',
    'trustpilot.com': '#f6b460',
    'complaintsboard.com': '#8683d3',
    'play.google.com': '#57aaa6'
  };

  const $ = id => document.getElementById(id);
  const pct = (n, d) => d ? ((n / d) * 100).toFixed(1) + '%' : '0.0%';
  const count = (items, field, value) => items.filter(r => r[field] === value).length;
  const esc = x => String(x ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const filters = ['year', 'category', 'source', 'original'];
  let page = 1;

  // Keep workbook IDs for source matching; calculate display numbers by date.
  const rows = RECORDS.map(r => ({ ...r, year: r.date.slice(0, 4) }))
    .sort((a, b) => b.date.localeCompare(a.date) || a.id - b.id)
    .map((r, index) => ({ ...r, recordNumber: index + 1 }));
  function addOption(sel, value, label) {
    const o = document.createElement('option');
    o.value = value;
    o.textContent = label;
    sel.append(o);
  }

  const years = [...new Set(rows.map(r => r.year))].sort((a, b) => b.localeCompare(a));
  const originals = [...new Set(rows.map(r => r.original))].sort((a, b) => count(rows, 'original', b) - count(rows, 'original', a));
  originals.forEach(x => addOption($('originalFilter'), x, x));
  years.forEach(y => addOption($('yearFilter'), y, y));
  categories.forEach(c => {
    addOption($('categoryFilter'), c, c);
    addOption($('modelCategory'), c, c);
  });
  Object.keys(sites).forEach(s => addOption($('sourceFilter'), s, sites[s]));

  function getFilters() {
    return {
      year: $('yearFilter').value,
      category: $('categoryFilter').value,
      source: $('sourceFilter').value,
      original: $('originalFilter').value
    };
  }

  function filtered() {
    const f = getFilters();
    return rows.filter(r =>
      (f.year === 'all' || r.year === f.year) &&
      (f.category === 'all' || r.category === f.category) &&
      (f.source === 'all' || r.source === f.source) &&
      (f.original === 'all' || r.original === f.original)
    );
  }

  function applyQuery() {
    const p = new URLSearchParams(location.search);
    for (const f of filters) {
      const v = p.get(f);
      if (v && [...$(f + 'Filter').options].some(o => o.value === v)) $(f + 'Filter').value = v;
    }
  }

  function updateUrl() {
    if (!['http:', 'https:'].includes(location.protocol)) return;
    const p = new URLSearchParams();
    const f = getFilters();
    for (const k of filters) if (f[k] !== 'all') p.set(k, f[k]);
    const qs = p.toString();
    history.replaceState({}, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
  }

  function renderKPIs(data) {
    const n = data.length;
    const $set = (id, val) => $(id).textContent = val;
    $set('filterCount', `${n} of ${rows.length} records`);
    const srcCt = new Set(data.map(r => r.source)).size;
    $set('kTotal', n);
    $set('kTotalSub', `Across ${srcCt} review ${srcCt === 1 ? 'site' : 'sites'}`);

    const delayed = count(data, 'category', 'Delayed Deliveries');
    $set('kDelayed', delayed);
    $set('kDelayedSub', `${pct(delayed, n)} of selected records`);

    const status = count(data, 'category', 'Inaccurate Delivery Statuses');
    $set('kStatus', pct(status, n));
    $set('kStatusSub', `${status} of ${n} complaint records`);

    const wrong = count(data, 'category', 'Wrong Parcel Delivered');
    $set('kWrong', wrong);
    $set('kWrongSub', `${pct(wrong, n)} of selected records`);

    const returned = count(data, 'category', 'Returned Parcels');
    $set('kReturned', returned);
    $set('kReturnedSub', `${pct(returned, n)} of selected records`);

    const lost = count(data, 'category', 'Lost or Missing Parcels');
    const damaged = count(data, 'category', 'Damaged Parcels');
    $set('kLostDamaged', lost + damaged);
    $set('kLostDamagedSub', `${lost} lost · ${damaged} damaged (${pct(lost + damaged, n)})`);
  }

  function renderCategoryBars(data) {
    const n = data.length;
    const max = Math.max(1, ...categories.map(c => count(data, 'category', c)));
    $('categoryBars').innerHTML = categories.map(c => {
      const v = count(data, 'category', c);
      return `<button class="bar-row" type="button" data-cat="${esc(c)}" aria-label="Filter to ${esc(c)}: ${v} records" title="Click to filter on this category">
        <span class="name">${esc(c)}</span>
        <span class="bar-base"><span class="bar-fill" style="background:${palette[c]};width:${(v / max) * 100}%"></span></span>
        <span class="figure">${v} <span style="font-size:9px;color:#9aa6b4;font-weight:500">${n ? Math.round(v / n * 100) : 0}%</span></span>
      </button>`;
    }).join('');
    $('categoryBars').querySelectorAll('[data-cat]').forEach(btn => btn.addEventListener('click', () => {
      $('categoryFilter').value = ($('categoryFilter').value === btn.dataset.cat ? 'all' : btn.dataset.cat);
      changed();
    }));
  }

  function renderSource(data) {
    const n = data.length;
    let progress = 0, stops = [];
    for (const site of Object.keys(sites)) {
      const number = count(data, 'source', site);
      const last = progress;
      progress += n ? 100 * number / n : 0;
      stops.push(`${siteColors[site]} ${last.toFixed(4)}% ${progress.toFixed(4)}%`);
    }
    const donut = $('sourceDonut');
    donut.style.background = n ? `conic-gradient(${stops.join(',')})` : '#edf1f5';
    donut.setAttribute('aria-label', Object.keys(sites).map(s => `${sites[s]}: ${count(data, 'source', s)}`).join('; '));
    $('donutTotal').textContent = n;
    $('sourceLegend').innerHTML = Object.keys(sites).map(s => {
      const c = count(data, 'source', s);
      return `<div class="legendrow"><i class="swatch" style="background:${siteColors[s]}"></i><span>${sites[s]}</span><strong>${c} <span style="color:#a0aab7;font-size:9px">${n ? Math.round(c / n * 100) : 0}%</span></strong></div>`;
    }).join('');
  }

  const monthLabel = month => new Date(month + '-01T00:00:00Z').toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

  function renderTrend(data) {
    const months = [];
    const dates = rows.map(r => r.date).sort();
    if (!dates.length) return;
    const f = getFilters();
    const first = f.year === 'all' ? dates[0].slice(0, 7) : f.year + '-01';
    const last = f.year === 'all' ? dates[dates.length - 1].slice(0, 7) : f.year + '-12';
    let d = new Date(first + '-01T00:00:00Z');
    while (d.toISOString().slice(0, 7) <= last) {
      months.push(d.toISOString().slice(0, 7));
      d.setUTCMonth(d.getUTCMonth() + 1);
    }
    const hist = months.map(m => data.filter(r => r.date.slice(0, 7) === m).length);
    const maximum = Math.max(0, ...hist);
    const top = Math.ceil(Math.max(4, maximum + 1) / 4) * 4;
    const W = 680, H = 220, pL = 32, pR = 22, pT = 18, pB = 32, w = W - pL - pR, h = H - pT - pB;
    const xy = i => [pL + i * w / Math.max(1, months.length - 1), pT + h - hist[i] / top * h];
    const points = months.map((m, i) => xy(i));
    const line = points.map(p => p.map(a => a.toFixed(1)).join(',')).join(' ');
    const grid = [0, .25, .5, .75, 1].map(t => {
      const y = pT + h - t * h;
      return `<line x1="${pL}" y1="${y}" x2="${W - pR}" y2="${y}" stroke="#eef1f5"/><text x="${pL - 10}" y="${y + 4}" text-anchor="end" font-size="10" fill="#96a3b2">${Math.round(top * t)}</text>`;
    }).join('');
    const area = `${pL},${pT + h} ${line} ${W - pR},${pT + h}`;
    const step = Math.max(1, Math.ceil(months.length / 7));
    const xlabels = months.map((m, i) => i % step === 0 || i === months.length - 1 ? `<text x="${xy(i)[0]}" y="${H - 9}" fill="#7a8799" font-size="10" text-anchor="middle">${m.slice(5)}/${m.slice(2, 4)}</text>` : '').join('');
    $('trendChart').innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Monthly complaint records. Select a point to see its month and total records."><defs><linearGradient id="trendShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e84b59" stop-opacity=".20"/><stop offset="100%" stop-color="#e84b59" stop-opacity="0"/></linearGradient></defs>${grid}<polygon points="${area}" fill="url(#trendShade)"/><polyline points="${line}" stroke="#e84b59" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${points.map(([x, y], i) => `<g class="trend-point" role="button" tabindex="0" data-month="${months[i]}" aria-controls="trendTooltip" aria-pressed="false" aria-label="${monthLabel(months[i])}: ${hist[i]} records${hist[i] === maximum && maximum ? ', highest month' : ''}. Show month and total."><circle class="point-hit" cx="${x}" cy="${y}" r="${Math.min(11, w / Math.max(1, months.length - 1) / 2)}"/><circle class="point-dot" cx="${x}" cy="${y}" r="${hist[i] === maximum && maximum ? 5 : 3.3}" fill="#fff" stroke="#e84b59" stroke-width="1.8"/></g>`).join('')}${xlabels}</svg><div class="trend-tooltip" id="trendTooltip" role="status" aria-live="polite" hidden></div>`;

    const tooltip = $('trendTooltip');
    const chart = $('trendChart');
    let pinned = null;
    const hideTooltip = () => {
      tooltip.hidden = true;
      chart.querySelectorAll('[data-month]').forEach(point => point.setAttribute('aria-pressed', 'false'));
    };
    const showTooltip = point => {
      const month = point.dataset.month;
      const total = hist[months.indexOf(month)];
      tooltip.innerHTML = `<strong>${monthLabel(month)}</strong><span>${total} ${total === 1 ? 'record' : 'records'}</span>`;
      tooltip.hidden = false;
      chart.querySelectorAll('[data-month]').forEach(p => p.setAttribute('aria-pressed', String(p === pinned)));
      const bounds = chart.getBoundingClientRect();
      const dot = point.querySelector('.point-dot').getBoundingClientRect();
      const left = dot.left + dot.width / 2 - bounds.left - tooltip.offsetWidth / 2;
      tooltip.style.left = Math.max(0, Math.min(bounds.width - tooltip.offsetWidth, left)) + 'px';
      tooltip.style.top = dot.top - bounds.top - tooltip.offsetHeight - 10 + 'px';
    };
    chart.querySelectorAll('[data-month]').forEach(point => {
      point.addEventListener('pointerenter', () => showTooltip(point));
      point.addEventListener('pointerleave', () => pinned ? showTooltip(pinned) : hideTooltip());
      point.addEventListener('focus', () => showTooltip(point));
      point.addEventListener('blur', () => pinned ? showTooltip(pinned) : hideTooltip());
      const selectPoint = () => {
        pinned = pinned === point ? null : point;
        pinned ? showTooltip(point) : hideTooltip();
      };
      point.addEventListener('click', selectPoint);
      point.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectPoint();
        }
      });
    });
    chart.dismissTooltip = () => { pinned = null; hideTooltip(); };
  }

  document.addEventListener('click', event => {
    if (!event.target.closest('.trend-point')) $('trendChart').dismissTooltip?.();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') $('trendChart').dismissTooltip?.();
  });
  window.addEventListener('resize', () => $('trendChart').dismissTooltip?.());

  function renderYearMix(data) {
    const yList = years.slice().sort();
    const byYear = yList.map(y => ({ year: y, items: data.filter(r => r.year === y) }));
    const peak = Math.max(1, ...byYear.map(x => x.items.length));
    $('yearMix').innerHTML = byYear.map(x => `<div class="year-row"><div class="year">${x.year}</div><div class="stack" role="img" aria-label="${x.year}: ${x.items.length} complaints">${categories.map(c => {
      const k = count(x.items, 'category', c);
      return k ? `<span title="${esc(c)}: ${k}" style="background:${palette[c]};width:${(k / peak) * 100}%"></span>` : '';
    }).join('')}</div><div class="sum">${x.items.length}</div></div>`).join('');
    $('categoryLegend').innerHTML = categories.filter(c => count(data, 'category', c) > 0).map(c => `<span><i style="background:${palette[c]}"></i>${esc(c)}</span>`).join('') || '<span>No records in the selection</span>';
  }

  function renderPriorityInsight(data) {
    const n = data.length;
    const delays = count(data, 'category', 'Delayed Deliveries');
    const statuses = count(data, 'category', 'Inaccurate Delivery Statuses');
    const combined = delays + statuses;
    $('sensitivityText').innerHTML = `<strong>${combined} of ${n} (${pct(combined, n)})</strong> selected complaints involve delivery delays (<strong>${delays}</strong>) or inaccurate delivery statuses (<strong>${statuses}</strong>).`;
  }

  function renderScenario(data) {
    const category = $('modelCategory').value;
    const countBefore = count(data, 'category', category);
    const coverage = Number($('coverage').value) / 100;
    const reduction = Number($('reduction').value) / 100;
    const avoided = countBefore * coverage * reduction;
    const after = Math.max(0, countBefore - avoided);
    $('coverageText').textContent = Math.round(coverage * 100) + '%';
    $('reductionText').textContent = Math.round(reduction * 100) + '%';
    $('avoided').textContent = avoided.toFixed(1);
    $('beforeNum').textContent = countBefore;
    $('afterNum').textContent = after.toFixed(1);
    $('beforeBar').style.width = countBefore > 0 ? '100%' : '0%';
    $('afterBar').style.width = countBefore > 0 ? `${(after / countBefore) * 100}%` : '0%';
    $('scenarioDesc').textContent = `Of ${countBefore} observed ${category.toLowerCase()} cases in your filtered sample, assumed ${Math.round(coverage * 100)}% coverage and ${Math.round(reduction * 100)}% reduction yield ${avoided.toFixed(1)} sample-equivalent avoided cases.`;
    const value = $('handlingCost').value;
    $('costValue').textContent = value !== '' && Number(value) >= 0
      ? `Illustrative handling-cost exposure avoided: ₱${(avoided * Number(value)).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (using your ₱${Number(value).toLocaleString('en-PH')} /case assumption).`
      : 'No monetary savings assumed. Supply your own per-case cost to evaluate a hypothetical exposure.';
  }

  function getTableData(data) {
    const q = $('recordSearch').value.trim().toLowerCase();
    return data.filter(r => [String(r.recordNumber), '#' + String(r.recordNumber).padStart(3, '0'), r.date, r.category, r.original, r.source, sites[r.source]].join(' ').toLowerCase().includes(q))
      .sort((a, b) => a.recordNumber - b.recordNumber);
  }

  function renderTable(data) {
    const items = getTableData(data);
    const limit = $('pageSize').value === 'all' ? Math.max(1, items.length) : Number($('pageSize').value);
    const totalPages = Math.max(1, Math.ceil(items.length / limit));
    page = Math.min(page, totalPages);
    const selected = items.slice((page - 1) * limit, page * limit);
    $('tableCount').textContent = `${items.length} de-identified records match your filters`;
    $('pageStatus').textContent = items.length ? `${(page - 1) * limit + 1}–${Math.min(page * limit, items.length)} of ${items.length}` : 'No matching records';
    $('prevPage').disabled = page <= 1;
    $('nextPage').disabled = page >= totalPages;
    $('recordsBody').innerHTML = selected.length ? selected.map(r => `<tr>
      <td>#${String(r.recordNumber).padStart(3, '0')}</td>
      <td>${esc(r.date)}</td>
      <td><span class="categorychip" style="background:${palette[r.category]}19;color:${palette[r.category]}">${esc(r.category)}</span></td>
      <td>${esc(r.original)}</td>
      <td>${esc(sites[r.source] || r.source)}</td>
      <td>${r.url ? `<a class="source-link" href="${esc(r.url)}" title="${esc(r.url)}" target="_blank" rel="noopener noreferrer">View complaint ↗</a>` : 'Not linked'}</td>
    </tr>`).join('') : `<tr><td colspan="6" class="empty">No records match the current selection. Adjust your filters or search.</td></tr>`;
  }

  function changed() { page = 1; updateUrl(); render(); }
  function render() {
    const data = filtered();
    renderKPIs(data);
    renderCategoryBars(data);
    renderSource(data);
    renderTrend(data);
    renderYearMix(data);
    renderPriorityInsight(data);
    renderScenario(data);
    renderTable(data);
  }

  filters.forEach(k => $(k + 'Filter').addEventListener('change', changed));
  $('resetFilters').addEventListener('click', () => {
    filters.forEach(k => $(k + 'Filter').value = 'all');
    $('recordSearch').value = '';
    changed();
  });
  ['modelCategory', 'coverage', 'reduction', 'handlingCost'].forEach(id =>
    $(id).addEventListener(id === 'coverage' || id === 'reduction' ? 'input' : 'change', () => renderScenario(filtered()))
  );
  $('recordSearch').addEventListener('input', () => { page = 1; renderTable(filtered()); });
  $('pageSize').addEventListener('change', () => { page = 1; renderTable(filtered()); });
  $('prevPage').addEventListener('click', () => { page--; renderTable(filtered()); });
  $('nextPage').addEventListener('click', () => { page++; renderTable(filtered()); });

  $('exportCsv').addEventListener('click', () => {
    const data = getTableData(filtered());
    const cols = ['Record Number', 'Workbook Record ID', 'Date', 'Cleaned Category', 'Original Category', 'Review Source', 'Source URL'];
    const quote = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
    const csv = [cols, ...data.map(r => [r.recordNumber, r.id, r.date, r.category, r.original, sites[r.source] || r.source, r.url])].map(row => row.map(quote).join(',')).join('\r\n');
    const blob = new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8' });
    const href = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = href;
    a.download = 'JT_Complaints_617_Filtered.csv';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  });

  $('shareLink').addEventListener('click', async () => {
    const b = $('shareLink'), original = b.textContent;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(location.href);
        b.textContent = '✓ Link copied';
      } else {
        const temp = document.createElement('textarea');
        temp.value = location.href;
        document.body.append(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
        b.textContent = '✓ Link copied';
      }
    } catch (e) { b.textContent = 'Use address bar to copy URL'; }
    setTimeout(() => b.textContent = original, 2300);
  });

  const nav = [...document.querySelectorAll('.navlist a')];
  function updateActiveSection() {
    const section = nav.some(a => a.hash === location.hash) ? location.hash : '#overview';
    nav.forEach(a => {
      const active = a.hash === section;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('hashchange', updateActiveSection);
  updateActiveSection();

  applyQuery();
  render();
})();
