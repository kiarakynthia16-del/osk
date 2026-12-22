/* Latihan soal (dengan petunjuk bertahap + pembahasan) dan Simulasi OSK penuh (waktu nyata). */
window.Views = window.Views || {};
(function () {
  const L = 'ABCDE';
  function qBody(q, n) {
    const lv = U.LV[q.lv]; const ch = U.ch(q.ch);
    return `<div class="q-meta"><span class="lv ${lv.cls}">${lv.n} · bobot ${lv.w}</span>
      <span class="tag">${ch ? U.sub(ch.sub).icon + ' ' + ch.title : ''}</span>
      ${q.src === 'osk2025' ? `<span class="tag gold">OSK 2025 no. ${q.no}</span>` : '<span class="tag">Soal latihan</span>'}</div>
      <div class="q-text">${n != null ? '<b>' + n + '.</b> ' : ''}${q.q}</div>
      ${q.img ? `<img class="q-img" src="${q.img}" alt="Gambar soal" loading="lazy">` : ''}`;
  }
  function optList(q) {
    return `<div class="opts">${q.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="ol">${L[i]}</span><span class="ot">${o}${q.optImgs ? `<img src="${q.optImgs[i]}" alt="opsi ${L[i]}" loading="lazy">` : ''}</span></button>`).join('')}</div>`;
  }
  function explain(q, picked) {
    const right = U.isCorrect(q, picked);
    let s = `<div class="exp ${right ? 'ok' : 'bad'}"><div class="exp-h">${right ? '✔ Benar!' : '✘ Belum tepat.'} Jawaban: <b>${L[q.ans]}</b>${q.alsoAns ? ' (juga diterima: ' + q.alsoAns.map(i => L[i]).join(', ') + ')' : ''}</div>`;
    if (q.note) s += `<div class="callout info">${q.note}</div>`;
    if (q.why) s += '<ul class="why">' + q.why.map((w, i) => `<li class="${i === q.ans ? 'ok' : (i === picked ? 'bad' : '')}"><b>${L[i]}.</b> ${w}</li>`).join('') + '</ul>';
    if (q.exp) s += `<p>${q.exp}</p>`;
    if (!q.why && !q.exp) { const ch = U.ch(q.ch); s += `<p class="mute">Pembahasan lengkap soal ini ditambahkan saat chapter <b>${ch ? ch.title : ''}</b> dibangun. Sementara itu, buka materinya: <a href="#/chapter/${q.ch}">${ch ? ch.title : ''}</a>.</p>`; }
    return s + '</div>';
  }
  /* Satu soal interaktif. onDone(correct, hintsUsed) */
  function renderPractice(host, q, ctx, onDone) {
    let hints = 0, answered = false;
    const card = U.html(`<div class="qcard">${qBody(q)}${optList(q)}
      <div class="q-actions"><button class="btn ghost small hint">💡 Petunjuk</button><span class="hints"></span></div><div class="q-exp"></div></div>`);
    host.innerHTML = ''; host.appendChild(card);
    const hb = card.querySelector('.hint'), hs = card.querySelector('.hints');
    hb.onclick = () => {
      if (answered) return; const H = q.hints && q.hints.length ? q.hints : null;
      if (!H) { hs.innerHTML = '<div class="hintbox">Petunjuk khusus belum tersedia untuk soal ini. Strategi umum: garis bawahi kata kunci, eliminasi opsi yang jelas salah, lalu cek satuan.</div>'; hb.disabled = true; hints = 1; return; }
      if (hints < H.length) { hs.insertAdjacentHTML('beforeend', `<div class="hintbox">Petunjuk ${hints + 1}: ${H[hints]}</div>`); hints++; }
      if (hints >= H.length) hb.disabled = true; else hb.textContent = '💡 Petunjuk berikutnya';
    };
    card.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (answered) return; answered = true; const i = +b.dataset.i; const ok = U.isCorrect(q, i);
      card.querySelectorAll('.opt').forEach(o => { const j = +o.dataset.i; o.classList.add(U.isCorrect(q, j) ? 'right' : (j === i ? 'wrong' : 'dim')); });
      const xp = Store.recordAnswer(q, ok, hints, ctx);
      card.querySelector('.q-exp').innerHTML = explain(q, i) + `<div class="xp-gain">+${xp} XP${hints ? ' (petunjuk dipakai: ' + hints + ')' : ''}</div>`;
      hb.disabled = true; onDone && onDone(ok, hints);
    });
  }
  window.Quiz = { renderPractice, explain };

  /* ---------------- LATIHAN ---------------- */
  Views.latihan = function (root, params) {
    const all = U.allQuestions(); const f = Object.assign({ sub: '', ch: '', lv: '', src: '', mode: 'acak' }, params);
    root.innerHTML = `<section class="page"><h1>🎯 Latihan Soal</h1>
      <p class="lead">Kerjakan satu per satu. Petunjuk bertahap tersedia, tetapi memakainya mengurangi XP. Setelah menjawab, kamu mendapat pembahasan kenapa jawaban benar dan kenapa opsi lain salah.</p>
      <div class="filters">
        <select data-k="sub"><option value="">Semua subbab</option>${SUBBAB.map(s => `<option value="${s.id}">${s.icon} ${s.name}</option>`).join('')}</select>
        <select data-k="ch"><option value="">Semua chapter</option></select>
        <select data-k="lv"><option value="">Semua tingkat</option><option value="e">Mudah</option><option value="m">Sedang</option><option value="h">Sulit</option></select>
        <select data-k="src"><option value="">Semua sumber</option><option value="bank">Soal latihan</option><option value="osk2025">OSK 2025 asli</option></select>
        <select data-k="mode"><option value="acak">Urutan acak</option><option value="baru">Belum pernah dijawab dulu</option><option value="salah">Review kesalahan</option></select>
      </div><div class="pool mute"></div><div class="qhost"></div><div class="nav-q"><button class="btn next">Soal berikutnya →</button></div></section>`;
    const sel = k => root.querySelector(`[data-k="${k}"]`);
    function fillCh() { const s = sel('ch'); s.innerHTML = '<option value="">Semua chapter</option>' + CHAPTERS.filter(c => !f.sub || c.sub === f.sub).map(c => `<option value="${c.id}">${U.sub(c.sub).icon} ${c.title}</option>`).join(''); s.value = f.ch; }
    ['sub', 'lv', 'src', 'mode'].forEach(k => sel(k).value = f[k]); fillCh();
    let queue = [], idx = 0;
    function build() {
      let pool = all.filter(q => (!f.sub || q.sub === f.sub) && (!f.ch || q.ch === f.ch) && (!f.lv || q.lv === f.lv) && (!f.src || q.src === f.src));
      if (f.mode === 'salah') pool = pool.filter(q => Store.s.mistakes[q.id]);
      queue = U.shuffle(pool); if (f.mode === 'baru') queue.sort((a, b) => ((Store.s.answers[a.id] || {}).n || 0) - ((Store.s.answers[b.id] || {}).n || 0));
      idx = 0; root.querySelector('.pool').textContent = `${pool.length} soal cocok dengan filter.` + (f.mode === 'salah' ? ' Jawab benar untuk menghapusnya dari daftar kesalahan.' : '');
      show();
    }
    function show() {
      const host = root.querySelector('.qhost');
      if (!queue.length) { host.innerHTML = `<div class="empty">${f.mode === 'salah' ? '🎉 Tidak ada kesalahan yang perlu direview untuk filter ini.' : 'Belum ada soal untuk filter ini.'}</div>`; return; }
      const q = queue[idx % queue.length]; renderPractice(host, q, f.mode === 'salah' ? 'review' : 'latihan');
    }
    root.querySelector('.filters').addEventListener('change', e => { const k = e.target.dataset.k; f[k] = e.target.value; if (k === 'sub') { f.ch = ''; fillCh(); } build(); });
    root.querySelector('.next').onclick = () => { idx++; show(); window.scrollTo({ top: root.querySelector('.qhost').offsetTop - 80, behavior: 'smooth' }); };
    build();
  };

  /* ---------------- SIMULASI OSK ---------------- */
  function fmtT(s) { s = Math.max(0, Math.round(s)); const hh = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60; return (hh ? hh + ':' : '') + String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0'); }
  Views.simulasi = function (root) {
    const S = Store.s;
    if (S.activeSim) return runSim(root);
    const nBank = U.allQuestions().filter(q => q.src === 'bank').length;
    const hist = S.sims.slice().reverse();
    root.innerHTML = `<section class="page"><h1>⏱️ Simulasi OSK</h1>
      <p class="lead">Format OSN-K Kebumian 2026: <b>100 soal pilihan ganda, 120 menit</b>. Bobot e/m/h = 1/3/5, salah atau kosong = 0 (tanpa minus), jadi <b>jangan ada soal yang dikosongkan</b>. Pembahasan baru muncul setelah kamu mengumpulkan jawaban.</p>
      <div class="grid2">
        <div class="card"><h3>📄 Paket OSK 2025 asli</h3><p>100 soal resmi OSN-K 2025 Kebumian (Puspresnas), 120 menit, urutan asli. Skor maksimum 260.</p><button class="btn" data-p="osk2025">Mulai (120 menit)</button></div>
        <div class="card"><h3>🎲 Paket campuran</h3><p>Soal acak dari bank latihan dan OSK 2025, proporsional per subbab, 72 detik per soal. Bank latihan original saat ini: ${nBank} soal (bertambah tiap chapter).</p>
          <label>Jumlah soal: <select class="nmix"><option>25</option><option>50</option><option selected>100</option></select></label> <button class="btn" data-p="mix">Mulai</button></div>
      </div>
      <h2>Riwayat</h2>${hist.length ? `<table class="tbl"><tr><th>Tanggal</th><th>Paket</th><th>Skor</th><th>%</th><th>Waktu</th></tr>${hist.map(s => `<tr><td>${U.dateID(s.date)}</td><td>${s.name}</td><td>${s.score}/${s.max}</td><td>${U.pct(s.score / s.max)}</td><td>${fmtT(s.dur)}</td></tr>`).join('')}</table>` : '<p class="mute">Belum ada simulasi.</p>'}
    </section>`;
    root.querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
      let qs, name, dur;
      if (b.dataset.p === 'osk2025') { qs = U.allQuestions().filter(q => q.src === 'osk2025').sort((a, c) => a.no - c.no); name = 'OSK 2025 asli'; dur = 7200; }
      else { const n = +root.querySelector('.nmix').value; const per = n / 4; qs = [];
        SUBBAB.forEach(s => qs.push(...U.shuffle(U.allQuestions().filter(q => q.sub === s.id)).slice(0, per)));
        qs.sort((a, c) => SUBBAB.findIndex(s => s.id === a.sub) - SUBBAB.findIndex(s => s.id === c.sub)); name = `Campuran ${qs.length} soal`; dur = qs.length * 72; }
      if (!confirm(`Mulai "${name}" dengan waktu ${Math.round(dur / 60)} menit? Timer tetap berjalan walau halaman ditutup.`)) return;
      S.activeSim = { name, ids: qs.map(q => q.id), ans: {}, flag: {}, start: Date.now(), dur, cur: 0 }; Store.save(); runSim(root);
    });
  };
  let simTimer = null;
  function runSim(root) {
    const S = Store.s, A = S.activeSim; const byId = Object.fromEntries(U.allQuestions().map(q => [q.id, q])); const qs = A.ids.map(id => byId[id]).filter(Boolean);
    root.innerHTML = `<section class="page sim-run"><div class="sim-top"><b>${A.name}</b><span class="timer"></span><span class="answered"></span><button class="btn small submit">Kumpulkan</button></div>
      <div class="sim-grid"></div><div class="sim-q"></div>
      <div class="nav-q"><button class="btn ghost prev">← Sebelumnya</button><button class="btn ghost flag">🚩 Tandai</button><button class="btn next">Berikutnya →</button></div></section>`;
    const grid = root.querySelector('.sim-grid'), host = root.querySelector('.sim-q');
    function left() { return A.dur - (Date.now() - A.start) / 1000; }
    function paintGrid() { grid.innerHTML = qs.map((q, i) => `<button class="gi ${A.ans[q.id] != null ? 'done' : ''} ${A.flag[q.id] ? 'flag' : ''} ${i === A.cur ? 'cur' : ''}" data-i="${i}">${i + 1}</button>`).join('');
      root.querySelector('.answered').textContent = `${Object.keys(A.ans).length}/${qs.length} terjawab`; }
    function show() { const q = qs[A.cur]; host.innerHTML = `<div class="qcard">${qBody(q, A.cur + 1)}${optList(q)}</div>`;
      host.querySelectorAll('.opt').forEach(b => { if (+b.dataset.i === A.ans[q.id]) b.classList.add('picked');
        b.onclick = () => { A.ans[q.id] = +b.dataset.i; Store.save(); host.querySelectorAll('.opt').forEach(o => o.classList.toggle('picked', o === b)); paintGrid(); }; });
      root.querySelector('.flag').textContent = A.flag[q.id] ? '🚩 Hapus tanda' : '🚩 Tandai'; paintGrid(); }
    grid.onclick = e => { const b = e.target.closest('.gi'); if (b) { A.cur = +b.dataset.i; show(); } };
    root.querySelector('.prev').onclick = () => { A.cur = Math.max(0, A.cur - 1); show(); };
    root.querySelector('.next').onclick = () => { A.cur = Math.min(qs.length - 1, A.cur + 1); show(); };
    root.querySelector('.flag').onclick = () => { const id = qs[A.cur].id; A.flag[id] = !A.flag[id]; Store.save(); show(); };
    root.querySelector('.submit').onclick = () => { const kosong = qs.length - Object.keys(A.ans).length; if (confirm(kosong ? `Masih ada ${kosong} soal kosong. Ingat: tidak ada minus, jadi lebih baik dijawab. Tetap kumpulkan?` : 'Kumpulkan jawaban?')) finish(); };
    function tick() { const l = left(); const t = root.querySelector('.timer'); if (!t) { clearInterval(simTimer); return; } t.textContent = '⏳ ' + fmtT(l); t.classList.toggle('low', l < 600); if (l <= 0) { clearInterval(simTimer); alert('Waktu habis! Jawaban dikumpulkan otomatis.'); finish(); } }
    function finish() {
      clearInterval(simTimer); let score = 0, max = 0; const bySub = {};
      qs.forEach(q => { const w = U.LV[q.lv].w; max += w; const a = A.ans[q.id]; const ok = a != null && U.isCorrect(q, a); if (ok) score += w;
        const b = bySub[q.sub] || (bySub[q.sub] = { s: 0, m: 0, n: 0, c: 0 }); b.m += w; b.n++; if (ok) { b.s += w; b.c++; }
        if (a != null) { const x = S.answers[q.id] || (S.answers[q.id] = { n: 0, c: 0, ch: q.ch }); x.n++; if (ok) x.c++; x.last = ok; if (!ok) S.mistakes[q.id] = Store.today(); } else S.mistakes[q.id] = Store.today(); });
      const dur = Math.min(A.dur, (Date.now() - A.start) / 1000);
      const rec = { date: Store.today(), name: A.name, score, max, bySub, dur, n: qs.length, ans: A.ans, ids: A.ids };
      S.sims.push(rec); delete S.activeSim; Store.addXP(Math.round(score / max * 300) + 50, 'Simulasi selesai'); Store.checkBadges(); Store.save();
      showResult(root, rec, qs);
    }
    show(); tick(); clearInterval(simTimer); simTimer = setInterval(tick, 1000);
  }
  function showResult(root, rec, qs) {
    root.innerHTML = `<section class="page"><h1>📊 Hasil: ${rec.name}</h1>
      <div class="hero-num"><span>${rec.score}</span>/ ${rec.max} <small>(${U.pct(rec.score / rec.max)})</small></div>
      <table class="tbl"><tr><th>Subbab</th><th>Benar</th><th>Skor berbobot</th><th>%</th></tr>${SUBBAB.map(s => { const b = rec.bySub[s.id]; return b ? `<tr><td>${s.icon} ${s.name}</td><td>${b.c}/${b.n}</td><td>${b.s}/${b.m}</td><td>${U.pct(b.s / b.m)}</td></tr>` : ''; }).join('')}</table>
      <p><a class="btn" href="#/peluang">Lihat dampaknya ke estimasi peluang →</a> <a class="btn ghost" href="#/latihan?mode=salah">Review kesalahan</a></p>
      <h2>Pembahasan</h2><div class="review"></div></section>`;
    const rv = root.querySelector('.review');
    qs.forEach((q, i) => { const a = rec.ans[q.id]; const d = U.html(`<details class="rv ${a == null ? 'blank' : (U.isCorrect(q, a) ? 'ok' : 'bad')}"><summary>${i + 1}. ${a == null ? '— kosong' : (U.isCorrect(q, a) ? '✔' : '✘')} <span class="mute">${U.LV[q.lv].n} · ${(U.ch(q.ch) || {}).title || ''}</span></summary><div></div></details>`);
      d.addEventListener('toggle', () => { if (d.open && !d.dataset.r) { d.dataset.r = 1; d.lastElementChild.innerHTML = qBody(q) + `<div class="opts">${q.opts.map((o, j) => `<div class="opt ${U.isCorrect(q, j) ? 'right' : (j === a ? 'wrong' : 'dim')}"><span class="ol">${L[j]}</span><span class="ot">${o}${q.optImgs ? `<img src="${q.optImgs[j]}" alt="">` : ''}</span></div>`).join('')}</div>` + explain(q, a == null ? -1 : a); } });
      rv.appendChild(d); });
  }
})();
