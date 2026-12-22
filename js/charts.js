/* Grafik SVG ringan: bar (identitas per subbab) & garis (satu seri). Hover tooltip + tabel. */
window.Charts = (function () {
  const NS = 'http://www.w3.org/2000/svg';
  function svg(tag, a) { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); return e; }
  function tipLayer(host) { let t = host.querySelector('.ch-tip'); if (!t) { t = document.createElement('div'); t.className = 'ch-tip'; host.appendChild(t); } return t; }
  function showTip(host, t, html, x, y) { t.innerHTML = html; t.style.opacity = 1; const b = host.getBoundingClientRect(); t.style.left = Math.min(x - b.left + 12, b.width - 170) + 'px'; t.style.top = (y - b.top - 10) + 'px'; }
  function table(host, head, rows) {
    const d = document.createElement('details'); d.className = 'ch-table';
    d.innerHTML = `<summary>Tampilkan tabel</summary><table class="tbl"><tr>${head.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
    host.appendChild(d);
  }
  /* data: [{label, value (0..1 atau angka), color, note}] ; opts: {max, fmt} */
  function bar(host, data, opts) {
    opts = opts || {}; host.classList.add('chart'); host.innerHTML = '';
    const W = 560, H = 230, ml = 40, mb = 44, mt = 18, iw = W - ml - 12, ih = H - mt - mb; const max = opts.max || Math.max(1, ...data.map(d => d.value || 0));
    const s = svg('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': opts.title || 'grafik batang' });
    [0, 0.25, 0.5, 0.75, 1].forEach(f => { const y = mt + ih * (1 - f); s.appendChild(svg('line', { x1: ml, x2: W - 12, y1: y, y2: y, class: 'grid' }));
      const t = svg('text', { x: ml - 6, y: y + 4, class: 'axis', 'text-anchor': 'end' }); t.textContent = opts.fmt ? opts.fmt(max * f) : Math.round(max * f); s.appendChild(t); });
    const bw = Math.min(64, iw / data.length * 0.55), gap = iw / data.length; const tip = tipLayer(host);
    data.forEach((d, i) => {
      const x = ml + gap * i + gap / 2 - bw / 2, v = d.value == null ? 0 : d.value, hgt = ih * v / max, y = mt + ih - hgt;
      const r = Math.min(4, hgt / 2);
      const p = svg('path', { d: hgt > 0 ? `M${x},${mt + ih} V${y + r} Q${x},${y} ${x + r},${y} H${x + bw - r} Q${x + bw},${y} ${x + bw},${y + r} V${mt + ih} Z` : '', fill: d.color });
      s.appendChild(p);
      const lab = svg('text', { x: x + bw / 2, y: (d.value == null ? mt + ih - 6 : y - 6), class: 'val', 'text-anchor': 'middle' }); lab.textContent = d.value == null ? 'belum ada' : (opts.fmt ? opts.fmt(v) : v); s.appendChild(lab);
      const xl = svg('text', { x: x + bw / 2, y: H - mb + 18, class: 'axis', 'text-anchor': 'middle' }); xl.textContent = d.label; s.appendChild(xl);
      const hit = svg('rect', { x: ml + gap * i, y: mt, width: gap, height: ih + 24, fill: 'transparent' });
      hit.addEventListener('mousemove', e => showTip(host, tip, `<b>${d.label}</b><br>${d.value == null ? 'belum ada data' : (opts.fmt ? opts.fmt(v) : v)}${d.note ? '<br><span class="mute">' + d.note + '</span>' : ''}`, e.clientX, e.clientY));
      hit.addEventListener('mouseleave', () => tip.style.opacity = 0); s.appendChild(hit);
    });
    s.appendChild(svg('line', { x1: ml, x2: W - 12, y1: mt + ih, y2: mt + ih, class: 'base' }));
    host.insertBefore(s, host.firstChild);
    table(host, opts.head || ['Kategori', 'Nilai'], data.map(d => [d.label, d.value == null ? '–' : (opts.fmt ? opts.fmt(d.value) : d.value)].concat(d.note ? [d.note] : [])));
  }
  /* pts: [{x: label, y: number|null}] ; opts: {max, fmt, ref:{y,label}, color} */
  function line(host, pts, opts) {
    opts = opts || {}; host.classList.add('chart'); host.innerHTML = '';
    const W = 560, H = 220, ml = 40, mb = 30, mt = 16, iw = W - ml - 16, ih = H - mt - mb;
    const max = opts.max || Math.max(10, ...pts.map(p => p.y || 0)) * 1.1; const n = pts.length;
    const X = i => ml + (n <= 1 ? iw / 2 : iw * i / (n - 1)), Y = v => mt + ih * (1 - v / max);
    const s = svg('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': opts.title || 'grafik garis' });
    [0, 0.5, 1].forEach(f => { const y = mt + ih * (1 - f); s.appendChild(svg('line', { x1: ml, x2: W - 16, y1: y, y2: y, class: 'grid' }));
      const t = svg('text', { x: ml - 6, y: y + 4, class: 'axis', 'text-anchor': 'end' }); t.textContent = opts.fmt ? opts.fmt(max * f) : Math.round(max * f); s.appendChild(t); });
    if (opts.ref) { const y = Y(opts.ref.y); s.appendChild(svg('line', { x1: ml, x2: W - 16, y1: y, y2: y, class: 'ref' })); const t = svg('text', { x: W - 18, y: y - 5, class: 'axis', 'text-anchor': 'end' }); t.textContent = opts.ref.label; s.appendChild(t); }
    let d = ''; pts.forEach((p, i) => { if (p.y == null) return; d += (d ? 'L' : 'M') + X(i) + ',' + Y(p.y); });
    s.appendChild(svg('path', { d, fill: 'none', stroke: opts.color || 'var(--s1)', 'stroke-width': 2, 'stroke-linejoin': 'round' }));
    pts.forEach((p, i) => { if (p.y != null && (n < 40)) s.appendChild(svg('circle', { cx: X(i), cy: Y(p.y), r: 4, fill: opts.color || 'var(--s1)', stroke: 'var(--bg2)', 'stroke-width': 2 })); });
    const step = Math.ceil(n / 6); pts.forEach((p, i) => { if (i % step && i !== n - 1) return; const t = svg('text', { x: X(i), y: H - 8, class: 'axis', 'text-anchor': 'middle' }); t.textContent = p.x; s.appendChild(t); });
    s.appendChild(svg('line', { x1: ml, x2: W - 16, y1: mt + ih, y2: mt + ih, class: 'base' }));
    const cross = svg('line', { y1: mt, y2: mt + ih, class: 'cross', x1: -10, x2: -10 }); s.appendChild(cross);
    const tip = tipLayer(host); const hit = svg('rect', { x: ml, y: mt, width: iw, height: ih, fill: 'transparent' });
    hit.addEventListener('mousemove', e => { const b = s.getBoundingClientRect(); const lx = (e.clientX - b.left) * W / b.width; const i = Math.max(0, Math.min(n - 1, Math.round((lx - ml) / (iw / Math.max(1, n - 1))))); cross.setAttribute('x1', X(i)); cross.setAttribute('x2', X(i));
      const p = pts[i]; showTip(host, tip, `<b>${p.full || p.x}</b><br>${p.y == null ? '–' : (opts.fmt ? opts.fmt(p.y) : p.y)}`, e.clientX, e.clientY); });
    hit.addEventListener('mouseleave', () => { tip.style.opacity = 0; cross.setAttribute('x1', -10); cross.setAttribute('x2', -10); }); s.appendChild(hit);
    host.insertBefore(s, host.firstChild);
    table(host, opts.head || ['Waktu', 'Nilai'], pts.map(p => [p.full || p.x, p.y == null ? '–' : (opts.fmt ? opts.fmt(p.y) : p.y)]));
  }
  return { bar, line };
})();
