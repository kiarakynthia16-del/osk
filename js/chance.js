/* Estimasi peluang lolos OSK → OSP. Model logistik yang dimulai dari base rate, transparan & konservatif. */
window.Views = window.Views || {};
window.Chance = (function () {
  const BASE = { data: { p: 0.083, label: 'Data 2025: 1.884 lolos dari 22.567 peserta Kebumian (≈8,3%)' }, keras: { p: 0.02, label: 'Skenario keras: 2% (angka yang kamu berikan)' } };
  const logit = p => Math.log(p / (1 - p)), inv = x => 1 / (1 + Math.exp(-x)), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function inputs() {
    const S = Store.s; const all = U.allQuestions(); const byId = Object.fromEntries(all.map(q => [q.id, q]));
    // 1. simulasi: rata-rata ≤3 simulasi terakhir dengan ≥50 soal
    const sims = S.sims.filter(s => s.n >= 50).slice(-3); const sim = sims.length ? sims.reduce((a, s) => a + s.score / s.max, 0) / sims.length : null;
    // 2. akurasi latihan berbobot
    let w = 0, wc = 0, n = 0; Object.entries(S.answers).forEach(([id, a]) => { const q = byId[id]; if (!q) return; const ww = U.LV[q.lv].w; w += ww * a.n; wc += ww * a.c; n += a.n; });
    const acc = n >= 30 ? wc / w : null;
    // 3. konsistensi: hari belajar terencana (bukan cadangan) dalam 28 hari terakhir yang dijalani
    const start = U.parse(S.schedule.start), t = U.parse(Store.today()); let plan = 0, did = 0;
    for (let i = 1; i <= 28; i++) { const d = new Date(t); d.setDate(d.getDate() - i); if (d < start) break; if (d.getDay() === S.schedule.restDay) continue; plan++; const k = Store.dkey(d); if (S.schedule.done[k] || (S.days[k] || {}).min >= 30) did++; }
    const cons = plan >= 5 ? did / plan : null;
    // 4. cakupan berbobot frekuensi OSK
    const share = {}; (window.OSK2025 || []).forEach(q => share[q.ch] = (share[q.ch] || 0) + 1);
    let tw = 0, cw = 0; CHAPTERS.forEach(ch => { const ww = Math.max(1, share[ch.id] || 0); tw += ww; const c = S.chapters[ch.id]; const pct = c && c.done ? 1 : Store.chapterProgress(ch).pct; cw += ww * pct; });
    const cov = cw / tw;
    return { sim, simN: sims.length, acc, accN: n, cons, consPlan: plan, cov, share };
  }
  function compute(baseKey, cutoff) {
    const I = inputs(); const c = cutoff / 100; const p0 = BASE[baseKey].p;
    const F = [
      { k: 'Skor simulasi OSK', v: I.sim, show: I.sim == null ? 'belum ada (butuh simulasi ≥50 soal)' : U.pct(I.sim) + ` (rata-rata ${I.simN} terakhir)`, z: I.sim == null ? 0 : (I.sim - c) / 0.15, b: 1.2, expl: `z = (skor − ambang ${cutoff}%) / 15%` },
      { k: 'Akurasi latihan (berbobot)', v: I.acc, show: I.acc == null ? `belum cukup (${I.accN}/30 jawaban)` : U.pct(I.acc) + ` dari ${I.accN} jawaban`, z: I.acc == null ? 0 : (I.acc - 0.6) / 0.2, b: 0.5, expl: 'z = (akurasi − 60%) / 20%' },
      { k: 'Konsistensi belajar (28 hari)', v: I.cons, show: I.cons == null ? 'belum cukup data' : U.pct(I.cons) + ` hari terencana dijalani`, z: I.cons == null ? 0 : (I.cons - 0.7) / 0.3, b: 0.6, expl: 'z = (konsistensi − 70%) / 30%' },
      { k: 'Cakupan chapter (bobot frekuensi OSK)', v: I.cov, show: U.pct(I.cov), z: (I.cov - 0.6) / 0.3, b: 0.8, expl: 'z = (cakupan − 60%) / 30%' }
    ];
    let L = logit(p0); F.forEach(f => { f.zc = clamp(f.z, -2.5, 2.5); f.c = f.b * f.zc; L += f.c; });
    return { p: clamp(inv(L), 0.002, 0.9), p0, F, I };
  }
  function recommend(I) {
    const S = Store.s; const all = U.allQuestions();
    return CHAPTERS.map(ch => {
      let w = 0, wc = 0; all.filter(q => q.ch === ch.id).forEach(q => { const a = S.answers[q.id]; if (a) { const ww = U.LV[q.lv].w; w += ww * a.n; wc += ww * a.c; } });
      const acc = w >= 5 ? wc / w : null; const pr = (S.chapters[ch.id] || {}).done ? 1 : Store.chapterProgress(ch).pct;
      const mastery = acc == null ? pr * 0.5 : 0.6 * acc + 0.4 * pr; const share = (I.share[ch.id] || 0.5) / 100;
      return { ch, acc, pr, gain: share * (1 - mastery), share, cnt: I.share[ch.id] || 0 };
    }).sort((a, b) => b.gain - a.gain).slice(0, 6);
  }
  return { compute, recommend, BASE };
})();

Views.peluang = function (root) {
  const S = Store.s; const cut = S.settings.cutoff || 50; const R = Chance.compute('data', cut), K = Chance.compute('keras', cut); const rec = Chance.recommend(R.I);
  root.innerHTML = `<section class="page"><h1>📈 Estimasi Peluang Lolos OSP</h1>
    <div class="callout warn"><b>Ini estimasi, bukan jaminan.</b> Model ini sengaja konservatif. Angkanya dihitung dari kondisimu <b>saat ini</b> (seolah-olah OSK besok), jadi wajar kalau di awal persiapan angkanya rendah. Passing grade OSK Kebumian tahun lalu <b>tidak pernah dipublikasikan</b>, sehingga ambang skor di bawah ini adalah asumsi yang bisa kamu ubah.</div>
    <div class="grid2">
      <div class="stat big"><div class="sv">${U.num(R.p * 100, 1)}%</div><div class="sl">estimasi (base rate data 2025: 8,3%)</div></div>
      <div class="stat big"><div class="sv">${U.num(K.p * 100, 1)}%</div><div class="sl">skenario keras (base rate 2%)</div></div>
    </div>
    <label class="cut">Asumsi ambang skor simulasi agar masuk kelompok lolos: <b>${cut}%</b> dari skor maksimum
      <input type="range" min="30" max="75" step="1" value="${cut}"></label>
    <h2>Rumus</h2>
    <div class="formula">logit(p) = logit(p₀) + Σ βᵢ · zᵢ &nbsp;&nbsp; dengan logit(p) = ln(p / (1 − p)), setiap zᵢ dibatasi ±2,5, dan p dibatasi 0,2%–90%</div>
    <table class="tbl"><tr><th>Faktor</th><th>Nilai kamu</th><th>Normalisasi z</th><th>β</th><th>Kontribusi ke logit</th></tr>
      ${R.F.map(f => `<tr><td>${f.k}</td><td>${f.show}</td><td>${U.num(f.zc, 2)} <span class="mute">${f.expl}</span></td><td>${U.num(f.b, 1)}</td><td class="${f.c >= 0 ? 'ok' : 'bad'}">${f.c >= 0 ? '+' : ''}${U.num(f.c, 2)}</td></tr>`).join('')}
      <tr><td colspan="4"><b>logit(p₀)</b> dengan p₀ = 8,3%</td><td>${U.num(Math.log(0.083 / 0.917), 2)}</td></tr></table>
    <h3>Asumsi</h3><ul>
      <li><b>Base rate 8,3%</b>: dari berita pengumuman OSN-K 2025, Kebumian 22.567 peserta dan 1.884 lolos OSN-P. Angka ini rata-rata nasional. Persaingan di kab/kota-mu bisa lebih ketat atau lebih longgar, karena kuota per kab/kota umumnya 10 orang lalu sisanya lewat passing grade provinsi.</li>
      <li><b>Simulasi</b> diberi bobot terbesar (β = 1,2) karena paling mirip ujian sebenarnya. Selisih 15 poin persen dari ambang dianggap satu satuan z.</li>
      <li>Faktor yang <b>belum punya data</b> diberi z = 0. Faktor itu tidak menaikkan maupun menurunkan, tetapi cakupan chapter yang rendah tetap menurunkan estimasi.</li>
      <li>Koefisien β adalah <b>penilaian pelatih</b>, bukan hasil regresi data peserta (data semacam itu tidak tersedia publik).</li>
      <li>Skenario 2% memakai rumus yang sama dengan p₀ = 2%.</li></ul>
    <h2>🎯 Topik yang paling menaikkan peluang</h2>
    <p class="mute">Diurutkan menurut (porsi soal di OSK 2025) × (1 − penguasaan). Penguasaan dihitung dari akurasi soal chapter (60%) dan progres materi (40%).</p>
    <ol class="rec">${rec.map(r => `<li><a href="#/chapter/${r.ch.id}">${U.sub(r.ch.sub).icon} ${r.ch.title}</a> <span class="mute">· ${r.cnt} soal di OSK 2025 · akurasi ${r.acc == null ? 'belum ada' : U.pct(r.acc)} · progres ${U.pct(r.pr)}</span> <a class="btn ghost small" href="#/latihan?ch=${r.ch.id}">Latihan</a></li>`).join('')}</ol>
  </section>`;
  root.querySelector(".cut input").onchange = e => { S.settings.cutoff = +e.target.value; Store.save(); Views.peluang(root); };
};
