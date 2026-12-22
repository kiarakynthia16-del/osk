/* Jadwal belajar adaptif. Rencana ke depan selalu dihitung ulang dari HARI INI berdasarkan sisa materi,
   jadi hari yang terlewat otomatis menggeser rencana (bukan menumpuk). */
window.Views = window.Views || {};
window.Plan = (function () {
  // Urutan rekomendasi: fondasi dulu, lalu topik dengan frekuensi OSK tinggi, diselang-seling antarsubbab.
  const ORDER = ['g01', 'm01', 'o01', 'a01', 'g03', 'o02', 'm03', 'a05', 'g05', 'o03', 'm02', 'a04', 'g02', 'm09', 'a07',
    'g07', 'g10', 'o04', 'm07', 'g08', 'a03', 'o05', 'm04', 'm06', 'g12', 'g06', 'a06', 'g09', 'm10', 'g13', 'm08', 'g11', 'm11', 'a02', 'g04', 'm05'];
  const BAGIAN = { geo: 1, met: 2, ast: 3, ose: 4 };
  const CORE = ['g01', 'g02', 'g03', 'm01', 'm03', 'o02', 'o03', 'a01', 'a05']; // fondasi
  function oskShare() { const c = {}; (window.OSK2025 || []).forEach(q => c[q.ch] = (c[q.ch] || 0) + 1); return c; }
  function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function build() {
    const S = Store.s, P = S.schedule; const start = U.parse(P.start), osk = U.parse(P.oskDate), end = U.parse(P.end);
    const todayD = U.parse(Store.today()); const mpd = P.minPerDay; const mMat = Math.round(mpd * 0.5), mLat = Math.round(mpd * 0.35), mRev = mpd - mMat - mLat;
    const simStart = addDays(osk, -42), twice = addDays(osk, -14);
    // jenis hari
    const days = []; let week = 0;
    for (let d = new Date(start); d <= end; d = addDays(d, 1)) {
      const k = Store.dkey(d); if (d > start && d.getDay() === 1) week++;
      let type = 'study';
      if (d > osk) type = 'post'; else if (+d === +osk) type = 'osk'; else if (+d === +addDays(osk, -1)) type = 'taper';
      else if (d.getDay() === P.restDay) type = 'rest';
      else if (d >= simStart && (d.getDay() === (P.restDay + 6) % 7 || (d >= twice && d.getDay() === (P.restDay + 3) % 7))) type = 'sim';
      else if (d < simStart && week % 4 === 3 && d.getDay() === (P.restDay + 6) % 7) type = 'test';
      days.push({ k, d: new Date(d), type, week });
    }
    // sisa materi per chapter (jam) dari progres
    const share = oskShare();
    const remain = ORDER.map(id => { const ch = U.ch(id); const pr = Store.chapterProgress(ch); return { id, h: ch.hours * (1 - (Store.s.chapters[id] && Store.s.chapters[id].done ? 1 : pr.pct)), share: share[id] || 0 }; }).filter(x => x.h > 0.05);
    const futureStudy = days.filter(x => x.d >= todayD && x.type === 'study').length;
    const capH = futureStudy * mMat / 60, needH = remain.reduce((a, x) => a + x.h, 0);
    let queue = remain.slice(), dropped = [];
    // menit/hari yang dibutuhkan agar semua materi masuk (materi = 50% sesi)
    const needMin = futureStudy ? Math.ceil(needH * 60 / futureStudy / 0.5 / 5) * 5 : P.minPerDay;
    if (needH > capH) {
      // Prioritas = (soal OSK 2025 + 2 sebagai bobot dasar silabus) per jam; chapter fondasi tidak pernah digeser.
      const pv = x => CORE.includes(x.id) ? 1e9 : (x.share + 2) / x.h;
      const pri = remain.slice().sort((a, b) => pv(b) - pv(a)); let acc = 0; const keep = new Set();
      pri.forEach(x => { if (acc + x.h <= capH) { acc += x.h; keep.add(x.id); } else dropped.push(x.id); });
      queue = remain.filter(x => keep.has(x.id));
    }
    // isi hari belajar
    let qi = 0, left = queue.length ? queue[0].h * 60 : 0; const seenSoFar = [];
    days.forEach(x => {
      x.done = !!P.done[x.k] || ((S.days[x.k] || {}).min >= mpd * 0.75);
      if (x.d < todayD) { x.past = true; return; }
      if (x.type !== 'study') { x.chs = seenSoFar.slice(-4); return; }
      const chs = []; let m = mMat;
      while (m > 0 && qi < queue.length) { const take = Math.min(m, left); chs.push({ id: queue[qi].id, min: Math.round(take) }); m -= take; left -= take; if (left <= 0.5) { seenSoFar.push(queue[qi].id); qi++; left = qi < queue.length ? queue[qi].h * 60 : 0; } }
      x.mat = chs; x.min = { mat: mMat, lat: mLat, rev: mRev };
    });
    return { days, capH, needH, dropped, mMat, mLat, mRev, futureStudy, needMin };
  }
  function describe(x) {
    const P = Store.s.schedule;
    switch (x.type) {
      case 'rest': return { t: '🛋️ Hari cadangan / ringan', d: 'Istirahat, atau kejar ketertinggalan. Opsional: 20–30 menit membaca ulang catatan.' };
      case 'osk': return { t: '🏁 Perkiraan hari OSK', d: 'Tanggal asumsi. Ubah di pengaturan begitu jadwal resmi 2027 keluar.' };
      case 'taper': return { t: '🧘 H-1: tenang & ringan', d: 'Baca ringkasan + rumus, tidur cukup. Jangan belajar materi baru.' };
      case 'post': return { t: '✅ Setelah OSK', d: 'Rehat, lalu siapkan OSP (uraian & analisis data).' };
      case 'sim': return { t: '⏱️ Simulasi OSK penuh', d: `100 soal, 120 menit, waktu nyata (jam 07.30–09.30 seperti aslinya), lalu ${Math.max(0, P.minPerDay - 120)} menit review kesalahan.`, link: '#/simulasi' };
      case 'test': return { t: '🧩 Ulangan gabungan', d: `Latihan campuran 50 soal dari chapter yang sudah dipelajari (60 menit), lalu ${P.minPerDay - 60} menit membahas semua kesalahan.`, link: '#/simulasi' };
      default: return null;
    }
  }
  return { build, describe, ORDER, BAGIAN };
})();

Views.jadwal = function (root) {
  const S = Store.s, P = S.schedule; const plan = Plan.build(); const tk = Store.today();
  const todayX = plan.days.find(x => x.k === tk);
  const missed = plan.days.filter(x => x.past && !x.done && ['study', 'sim', 'test'].includes(x.type)).length;
  function dayCard(x, big) {
    const ds = Plan.describe(x);
    const body = x.past ? '' : ds ? `<div><b>${ds.t}</b><div class="mute">${ds.d}</div>${ds.link ? `<a href="${ds.link}" class="btn small">Buka</a>` : ''}</div>` :
      `<div class="split"><div><span class="pill p1">Materi ${x.min.mat}′</span> ${x.mat.length ? x.mat.map(c => { const ch = U.ch(c.id); const ready = window.CONTENT && window.CONTENT[c.id];
          return `<a href="#/chapter/${c.id}">${U.sub(ch.sub).icon} ${ch.title}</a> <span class="mute">(${c.min}′${ready ? '' : ' · baca diktat Bagian ' + Plan.BAGIAN[ch.sub] + ' Bab ' + ch.no})</span>`; }).join('<br>') : '<span class="mute">materi selesai, perdalam lewat latihan</span>'}</div>
        <div><span class="pill p2">Latihan ${x.min.lat}′</span> soal chapter yang sedang dipelajari ${x.mat.length ? `<a href="#/latihan?ch=${x.mat[0].id}">→ latihan</a>` : ''}</div>
        <div><span class="pill p3">Review ${x.min.rev}′</span> <a href="#/latihan?mode=salah">daftar kesalahan</a></div></div>`;
    return `<div class="day ${x.type} ${x.done ? 'done' : ''} ${x.past ? 'past' : ''} ${big ? 'big' : ''}"><div class="dh"><b>${['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'][x.d.getDay()]}, ${U.dateID(x.k)}</b>
      ${x.past ? (x.done ? '<span class="ok">✔ dijalani</span>' : (['rest', 'post'].includes(x.type) ? '' : '<span class="bad">terlewat</span>')) : ''}
      ${!x.past || x.k === tk ? '' : ''}<button class="btn ghost small tg" data-day="${x.k}">${x.done ? 'Batalkan' : 'Tandai selesai'}</button></div>${x.past ? '' : body}</div>`;
  }
  const months = {}; plan.days.forEach(x => { const m = x.k.slice(0, 7); (months[m] = months[m] || []).push(x); });
  const short = plan.capH < plan.needH;
  root.innerHTML = `<section class="page"><h1>🗓️ Jadwal Belajar</h1>
    <p class="lead">Rekomendasi urutan, bukan kewajiban: semua chapter tetap terbuka. Setiap hari belajar dibagi <b>materi 50% · latihan 35% · review 15%</b> dari ${P.minPerDay} menit. Satu hari per minggu jadi hari cadangan. Hari yang terlewat tidak menumpuk: rencana ke depan otomatis disusun ulang dari sisa materi.</p>
    <div class="grid3">
      <div class="stat"><div class="sv">${U.num(plan.capH, 0)} jam</div><div class="sl">kapasitas materi tersisa (${plan.futureStudy} hari belajar)</div></div>
      <div class="stat"><div class="sv">${U.num(plan.needH, 0)} jam</div><div class="sl">sisa materi yang dibutuhkan</div></div>
      <div class="stat"><div class="sv">${missed}</div><div class="sl">hari belajar terlewat</div></div>
    </div>
    ${short ? `<div class="callout bad"><b>⚠ Waktu tidak cukup untuk semua chapter.</b> Kurang ±${U.num(plan.needH - plan.capH, 0)} jam. Jadwal memprioritaskan chapter yang paling sering keluar di OSK per jam belajar. Chapter yang tergeser: ${plan.dropped.map(id => U.ch(id).title).join(', ')}. Agar <b>semua</b> chapter masuk, kamu butuh ±<b>${plan.needMin} menit/hari</b> (atau kurangi hari yang terlewat). Ubah di pengaturan di bawah.</div>` : `<div class="callout info">Waktu cukup untuk semua chapter dengan durasi ${P.minPerDay} menit/hari. Marginnya tipis (±${U.num(plan.capH - plan.needH, 0)} jam), jadi jangan terlalu sering melewatkan hari.</div>`}
    <details class="card"><summary><b>⚙️ Pengaturan jadwal</b></summary><div class="form">
      <label>Mulai <input type="date" data-k="start" value="${P.start}"></label>
      <label>Perkiraan hari OSK <input type="date" data-k="oskDate" value="${P.oskDate}"></label>
      <label>Akhir persiapan <input type="date" data-k="end" value="${P.end}"></label>
      <label>Hari cadangan <select data-k="restDay">${['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'].map((n, i) => `<option value="${i}" ${i === P.restDay ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label>Menit per hari <input type="number" min="120" step="10" data-k="minPerDay" value="${P.minPerDay}"></label>
      <p class="mute">Tanggal OSK default <b>18 Juni 2027</b> adalah asumsi (2025: 24–25 Juni; 2026: 18–19 Juni, Kebumian 19 Juni). Ganti begitu panduan OSN 2027 terbit.</p></div></details>
    <h2>Hari ini</h2>${todayX ? dayCard(todayX, true) : '<p class="mute">Hari ini di luar periode jadwal.</p>'}
    <h2>Seluruh periode</h2>
    <div class="legend"><span class="lg study"></span>belajar <span class="lg test"></span>ulangan gabungan <span class="lg sim"></span>simulasi penuh <span class="lg rest"></span>cadangan</div>
    ${Object.entries(months).map(([m, arr]) => `<details class="month" ${m === tk.slice(0, 7) ? 'open' : ''}><summary>${U.dateID(m + '-01').replace(/^1 /, '')} · ${arr.filter(x => x.done).length} hari dijalani</summary>${arr.map(x => dayCard(x)).join('')}</details>`).join('')}
  </section>`;
  root.querySelectorAll('[data-k]').forEach(i => i.onchange = () => { const k = i.dataset.k; P[k] = ['restDay', 'minPerDay'].includes(k) ? Math.max(k === 'minPerDay' ? 120 : 0, +i.value) : i.value; Store.save(); Views.jadwal(root); });
  root.querySelectorAll('.tg').forEach(b => b.onclick = () => { const k = b.dataset.day; if (P.done[k]) delete P.done[k]; else { P.done[k] = true; Store.addXP(20, 'Hari dijalani'); } Store.save(); Views.jadwal(root); });
};
