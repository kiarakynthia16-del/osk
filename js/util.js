/* Utilitas kecil bersama. */
window.U = {
  html(s) { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstElementChild; },
  esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); },
  pct(x) { return isFinite(x) ? Math.round(x * 100) + '%' : '–'; },
  num(x, d) { return (+x).toFixed(d == null ? 1 : d).replace('.', ','); },
  shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  sub(id) { return SUBBAB.find(s => s.id === id); },
  ch(id) { return CHAPTERS.find(c => c.id === id); },
  LV: { e: { n: 'Mudah', w: 1, cls: 'lv-e' }, m: { n: 'Sedang', w: 3, cls: 'lv-m' }, h: { n: 'Sulit', w: 5, cls: 'lv-h' } },
  toast(msg, kind) {
    let box = document.getElementById('toasts'); const t = document.createElement('div'); t.className = 'toast ' + (kind || '');
    t.innerHTML = msg; box.appendChild(t); setTimeout(() => t.classList.add('out'), 2600); setTimeout(() => t.remove(), 3200);
  },
  dateID(k) { const [y, m, d] = k.split('-').map(Number); const M = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']; return d + ' ' + M[m - 1] + ' ' + y; },
  parse(k) { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); },
  /* Semua soal (bank original + OSK 2025) dalam format seragam */
  allQuestions() {
    if (U._all) return U._all;
    const out = [];
    Object.entries(window.BANK || {}).forEach(([ch, arr]) => arr.forEach(q => out.push(Object.assign({ ch, src: 'bank' }, q))));
    (window.OSK2025 || []).forEach(q => {
      const ex = (window.OSKEXP || {})[q.no];
      out.push({ id: 'osk25-' + q.no, no: q.no, ch: q.ch, lv: q.lv, q: q.q, opts: q.opts, optImgs: q.optImgs, img: q.img, ans: q.ans, alsoAns: q.alsoAns,
        note: q.note, src: 'osk2025', hints: ex ? ex.hints : null, exp: ex ? ex.exp : null, why: ex ? ex.why : null });
    });
    out.forEach(q => q.sub = (U.ch(q.ch) || {}).sub);
    return (U._all = out);
  },
  isCorrect(q, i) { return i === q.ans || (q.alsoAns || []).includes(i); }
};
