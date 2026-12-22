/* Router & halaman utama, subbab, chapter, dashboard, pengaturan. */
window.Views = window.Views || {};
(function () {
  const root = () => document.getElementById('view');
  const S = () => Store.s;

  /* ---------- header ---------- */
  function header() {
    const lv = Store.level(); const st = Store.streak();
    document.getElementById('hud').innerHTML = `<span class="hud-lv" title="Level">Lv ${lv.L}</span>
      <span class="hud-xp" title="${S().xp} XP"><span style="width:${Math.round(lv.frac * 100)}%"></span></span><span class="hud-n">${S().xp} XP</span>
      <span class="hud-st" title="Streak belajar">🔥 ${st}</span>`;
  }
  Store.on((t, d) => { if (t === 'xp') { header(); } if (t === 'badge' && d) U.toast(`${d.icon} Lencana baru: <b>${d.name}</b>`, 'gold'); if (t === 'import') { route(); header(); } });

  /* ---------- pelacak waktu ---------- */
  let curCh = null, tickAcc = 0;
  setInterval(() => { if (document.hidden) return; const r = location.hash; if (!/chapter|latihan|simulasi/.test(r)) return; tickAcc += 30;
    if (tickAcc >= 60) { tickAcc = 0; Store.addMinutes(1, curCh); if (S().days[Store.today()].min % 10 === 0) Store.addXP(5, 'Waktu belajar'); } }, 30000);

  /* ---------- HOME ---------- */
  Views.home = function (el) {
    const s = S(); const plan = Plan.build(); const tx = plan.days.find(x => x.k === Store.today());
    const daysLeft = Math.ceil((U.parse(s.schedule.oskDate) - U.parse(Store.today())) / 864e5);
    el.innerHTML = `<section class="page">
      <div class="hero"><div><h1>Persiapan OSN Kebumian 2027</h1><p class="lead">Target: lolos ke OSP. Hanya sebagian kecil peserta yang lolos, jadi latihannya harus konsisten setiap hari.</p></div>
        <div class="countdown"><b>${daysLeft > 0 ? daysLeft : 0}</b><span>hari menuju perkiraan OSK<br>(${U.dateID(s.schedule.oskDate)})</span></div></div>
      ${tx && Plan.describe(tx) == null && tx.mat ? `<a class="today" href="#/jadwal"><b>Hari ini:</b> ${tx.mat.map(c => U.ch(c.id).title).join(' + ') || 'latihan & review'} · ${s.schedule.minPerDay} menit →</a>` : tx ? `<a class="today" href="#/jadwal"><b>Hari ini:</b> ${Plan.describe(tx).t} →</a>` : ''}
      <div class="subgrid">${SUBBAB.map(sb => { const chs = CHAPTERS.filter(c => c.sub === sb.id); const pr = chs.reduce((a, c) => a + (s.chapters[c.id] && s.chapters[c.id].done ? 1 : Store.chapterProgress(c).pct), 0) / chs.length;
        return `<a class="subcard" href="#/subbab/${sb.id}" style="--c:${sb.color}"><div class="si">${sb.icon}</div><h2>${sb.name}</h2><p>${sb.blurb}</p>
          <div class="meter"><span style="width:${Math.round(pr * 100)}%"></span></div><div class="mute">${chs.length} chapter · ${U.pct(pr)} selesai</div></a>`; }).join('')}</div>
      <div class="quick"><a href="#/latihan" class="qk">🎯 Latihan soal</a><a href="#/simulasi" class="qk">⏱️ Simulasi OSK</a><a href="#/dashboard" class="qk">📊 Dashboard</a><a href="#/jadwal" class="qk">🗓️ Jadwal</a><a href="#/peluang" class="qk">📈 Peluang OSP</a></div>
    </section>`;
  };

  /* ---------- SUBBAB ---------- */
  Views.subbab = function (el, id) {
    const sb = U.sub(id); if (!sb) return Views.home(el); const s = S();
    const share = {}; (window.OSK2025 || []).forEach(q => share[q.ch] = (share[q.ch] || 0) + 1);
    el.innerHTML = `<section class="page"><a href="#/" class="back">← Beranda</a><h1 style="--c:${sb.color}" class="subh">${sb.icon} ${sb.name}</h1><p class="lead">${sb.blurb} Semua chapter terbuka, jadi pilih urutan sesukamu.</p>
      <div class="chlist">${CHAPTERS.filter(c => c.sub === id).map(c => { const pr = Store.chapterProgress(c); const cs = s.chapters[c.id] || {}; const ready = !!(window.CONTENT || {})[c.id];
        return `<a class="chcard ${cs.done ? 'done' : ''}" href="#/chapter/${c.id}"><div class="chno">${c.no}</div><div class="chb"><h3>${c.title} ${cs.done ? '✅' : ''}</h3>
          <div class="mute">${c.topics.slice(0, 4).join(' · ')}</div>
          <div class="chtags">${ready ? '<span class="tag ok">Materi interaktif</span>' : '<span class="tag">Materi menyusul</span>'}<span class="tag">±${c.hours} jam materi</span><span class="tag gold">${share[c.id] || 0} soal OSK 2025</span></div>
          <div class="meter sm"><span style="width:${Math.round((cs.done ? 1 : pr.pct) * 100)}%"></span></div></div></a>`; }).join('')}</div></section>`;
  };

  /* ---------- CHAPTER ---------- */
  Views.chapter = function (el, id) {
    const ch = U.ch(id); if (!ch) return Views.home(el); curCh = id; const sb = U.sub(ch.sub); const C = (window.CONTENT || {})[id]; const cs = Store.chap(id); Store.save();
    const nQ = U.allQuestions().filter(q => q.ch === id).length;
    const guideBtn = `<button class="btn guide-btn" onclick="document.body.classList.toggle('guide-open')">🧭 Diskusi dengan guide</button>`;
    if (!C) {
      el.innerHTML = `<section class="page"><a href="#/subbab/${ch.sub}" class="back">← ${sb.name}</a><h1>${sb.icon} ${ch.title}</h1>
        <div class="callout info">Materi interaktif chapter ini <b>belum dibangun</b> (website dikerjakan bertahap per chapter). Chapter tetap terbuka: kamu sudah bisa belajar dari diktat <b>Bagian ${Plan.BAGIAN[ch.sub]} Bab ${ch.no}</b> dan mengerjakan ${nQ} soal yang tersedia.</div>
        <h3>Cakupan topik</h3><ul>${ch.topics.map(t => `<li>${t}</li>`).join('')}</ul><p class="mute">* = topik silabus OSN 2026 yang tipis atau tidak ada di diktat.</p>
        <p><a class="btn" href="#/latihan?ch=${id}">Latihan ${nQ} soal</a> <button class="btn ghost mk">${cs.done ? 'Tandai belum selesai' : 'Tandai sudah kupelajari dari diktat'}</button></p></section>`;
      el.querySelector('.mk').onclick = () => { cs.done = !cs.done; if (cs.done) Store.addXP(100, 'Chapter selesai'); Store.checkBadges(); Store.save(); Views.chapter(el, id); };
      Guide.mount(document.getElementById('guide'), id); return;
    }
    el.innerHTML = `<section class="page chapter"><a href="#/subbab/${ch.sub}" class="back">← ${sb.name}</a>
      <div class="ch-hero" style="--c:${sb.color}"><div><div class="mute">${sb.icon} ${sb.name} · Chapter ${ch.no}</div><h1>${ch.title}</h1><p>${C.intro}</p></div>
        <div class="ch-prog"><div class="ring" style="--p:0"><span></span></div><div class="mute">progres</div></div></div>
      <div class="callout gold">🎯 <b>Seberapa penting?</b> ${C.oskNote}</div>
      <div class="ch-layout"><nav class="toc">${C.sections.map(s => `<a href="#${s.id}" data-s="${s.id}">${s.title}</a>`).join('')}<a href="#misi">🧪 Misi simulasi</a><a href="#latihan-ch">📝 Latihan</a>${guideBtn}</nav>
      <div class="ch-main">${C.sections.map(s => `<article class="sec" id="${s.id}"><h2>${s.title}</h2>${s.html}<button class="btn ghost small rd" data-s="${s.id}"></button></article>`).join('')}
        <article class="sec" id="misi"><h2>🧪 Misi simulasi</h2><ul class="missions">${C.missions.map(m => `<li data-m="${m.id}"><span class="mk"></span>${m.text} <span class="mute">+${m.xp} XP</span></li>`).join('')}</ul></article>
        <article class="sec" id="latihan-ch"><h2>📝 Latihan cepat</h2><p class="mute">${nQ} soal tersedia untuk chapter ini. Kerjakan semuanya di menu <a href="#/latihan?ch=${id}">Latihan</a>.</p><div class="qhost"></div><button class="btn next">Soal lain →</button></article>
        <div class="finish"></div></div></div></section>`;
    // simulasi
    const api = { mission(mid) { if (cs.missions[mid]) return; const m = C.missions.find(x => x.id === mid); cs.missions[mid] = Store.today(); Store.addXP(m ? m.xp : 10, 'Misi'); U.toast('🧪 Misi selesai: ' + (m ? m.text : mid)); if (C.missions.every(x => cs.missions[x.id])) Store.badge('mission'); Store.save(); paint(); } };
    el.querySelectorAll('[data-sim]').forEach(d => { const f = SIMS[d.dataset.sim]; if (f) try { f(d, api); } catch (e) { d.innerHTML = '<div class="callout bad">Simulasi gagal dimuat: ' + U.esc(e.message) + '</div>'; console.error(e); } });
    function paint() {
      const pr = Store.chapterProgress(ch); const ring = el.querySelector('.ring'); ring.style.setProperty('--p', Math.round(pr.pct * 100)); ring.querySelector('span').textContent = U.pct(pr.pct);
      el.querySelectorAll('.rd').forEach(b => { const r = cs.read[b.dataset.s]; b.textContent = r ? '✔ Sudah dibaca' : `Tandai sudah paham (+${C.sections.find(s => s.id === b.dataset.s).xp} XP)`; b.classList.toggle('on', !!r); });
      el.querySelectorAll('.toc a[data-s]').forEach(a => a.classList.toggle('read', !!cs.read[a.dataset.s]));
      el.querySelectorAll('.missions li').forEach(li => li.classList.toggle('ok', !!cs.missions[li.dataset.m]));
      const fin = el.querySelector('.finish');
      if (pr.pct >= 0.99 && !cs.done) { fin.innerHTML = `<div class="callout ok">Semua bagian dan misi tuntas! <button class="btn small">🏁 Selesaikan chapter (+100 XP)</button></div>`; fin.querySelector('button').onclick = () => { cs.done = true; Store.addXP(100, 'Chapter selesai'); Store.checkBadges(); Store.save(); U.toast('📗 Chapter tuntas!', 'gold'); paint(); }; }
      else fin.innerHTML = cs.done ? '<div class="callout ok">✅ Chapter ini sudah kamu selesaikan. Tetap ulangi latihannya secara berkala.</div>' : '';
    }
    el.querySelectorAll('.rd').forEach(b => b.onclick = () => { const sid = b.dataset.s; if (cs.read[sid]) return; cs.read[sid] = Store.today(); Store.addXP(C.sections.find(s => s.id === sid).xp, 'Materi'); Store.save(); paint(); });
    el.querySelectorAll('.toc a[href^="#s"], .toc a[href="#misi"], .toc a[href="#latihan-ch"]').forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.getAttribute('href').slice(1)).scrollIntoView({ behavior: 'smooth' }); });
    const pool = U.shuffle(U.allQuestions().filter(q => q.ch === id)); let qi = 0; const qh = el.querySelector('#latihan-ch .qhost');
    const nextQ = () => { if (pool.length) Quiz.renderPractice(qh, pool[qi++ % pool.length], 'latihan'); }; el.querySelector('#latihan-ch .next').onclick = nextQ; nextQ();
    paint(); Guide.mount(document.getElementById('guide'), id);
  };

  /* ---------- DASHBOARD ---------- */
  Views.dashboard = function (el) {
    const s = S(); const all = U.allQuestions(); const byId = Object.fromEntries(all.map(q => [q.id, q]));
    const tot = Object.values(s.answers).reduce((a, x) => ({ n: a.n + x.n, c: a.c + x.c }), { n: 0, c: 0 });
    const mins = Object.values(s.days).reduce((a, d) => a + d.min, 0); const doneCh = CHAPTERS.filter(c => (s.chapters[c.id] || {}).done).length;
    const subStat = SUBBAB.map(sb => { let n = 0, c = 0, min = 0; Object.entries(s.answers).forEach(([id, a]) => { const q = byId[id]; if (q && q.sub === sb.id) { n += a.n; c += a.c; } });
      CHAPTERS.filter(x => x.sub === sb.id).forEach(x => min += (s.chapters[x.id] || {}).min || 0);
      const chs = CHAPTERS.filter(x => x.sub === sb.id); return { sb, n, c, acc: n ? c / n : null, min, done: chs.filter(x => (s.chapters[x.id] || {}).done).length, total: chs.length }; });
    const weak = CHAPTERS.map(c => { let n = 0, k = 0; Object.entries(s.answers).forEach(([id, a]) => { const q = byId[id]; if (q && q.ch === c.id) { n += a.n; k += a.c; } }); return { c, n, acc: n ? k / n : null }; })
      .filter(x => x.n >= 5 && x.acc < 0.6).sort((a, b) => a.acc - b.acc);
    el.innerHTML = `<section class="page"><h1>📊 Dashboard Progres</h1>
      <div class="grid5">
        <div class="stat"><div class="sv">Lv ${Store.level().L}</div><div class="sl">${s.xp} XP</div></div>
        <div class="stat"><div class="sv">🔥 ${Store.streak()}</div><div class="sl">hari streak</div></div>
        <div class="stat"><div class="sv">${U.num(mins / 60, 1)} jam</div><div class="sl">waktu belajar tercatat</div></div>
        <div class="stat"><div class="sv">${tot.n}</div><div class="sl">jawaban · akurasi ${tot.n ? U.pct(tot.c / tot.n) : '–'}</div></div>
        <div class="stat"><div class="sv">${doneCh}/${CHAPTERS.length}</div><div class="sl">chapter selesai</div></div>
      </div>
      <div class="grid2">
        <div class="card"><h3>Akurasi latihan per subbab</h3><div id="c-acc"></div></div>
        <div class="card"><h3>Menit belajar per hari (30 hari terakhir)</h3><div id="c-min"></div></div>
      </div>
      <div class="card"><h3>Skor simulasi OSK dari waktu ke waktu</h3><div id="c-sim"></div></div>
      <h2>Per subbab</h2><table class="tbl"><tr><th>Subbab</th><th>Chapter selesai</th><th>Waktu</th><th>Jawaban</th><th>Akurasi</th></tr>
        ${subStat.map(x => `<tr><td>${x.sb.icon} ${x.sb.name}</td><td>${x.done}/${x.total}</td><td>${x.min} menit</td><td>${x.n}</td><td>${x.acc == null ? '–' : U.pct(x.acc)}</td></tr>`).join('')}</table>
      <h2>⚠️ Topik yang masih lemah</h2>${weak.length ? `<ul class="weak">${weak.map(w => `<li><a href="#/chapter/${w.c.id}">${U.sub(w.c.sub).icon} ${w.c.title}</a> · akurasi <b class="bad">${U.pct(w.acc)}</b> dari ${w.n} jawaban <a class="btn ghost small" href="#/latihan?ch=${w.c.id}">Latihan lagi</a></li>`).join('')}</ul>` : '<p class="mute">Belum ada topik lemah terdeteksi. Sebuah chapter dianggap lemah kalau akurasinya di bawah 60% dari minimal 5 jawaban.</p>'}
      <h2>🏅 Lencana</h2><div class="badges">${Store.BADGES.map(b => `<div class="badge ${s.badges[b.id] ? 'got' : ''}" title="${b.desc}"><span>${b.icon}</span><b>${b.name}</b><small>${s.badges[b.id] ? U.dateID(s.badges[b.id]) : b.desc}</small></div>`).join('')}</div>
    </section>`;
    Charts.bar(el.querySelector('#c-acc'), subStat.map(x => ({ label: x.sb.name.split(' ')[0], value: x.acc, color: x.sb.color, note: x.n + ' jawaban' })), { max: 1, fmt: v => U.pct(v), head: ['Subbab', 'Akurasi', 'Catatan'], title: 'Akurasi per subbab' });
    const pts = []; for (let i = 29; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = Store.dkey(d); pts.push({ x: d.getDate() + '/' + (d.getMonth() + 1), full: U.dateID(k), y: (s.days[k] || {}).min || 0 }); }
    Charts.line(el.querySelector('#c-min'), pts, { max: Math.max(150, ...pts.map(p => p.y)) , ref: { y: s.schedule.minPerDay, label: 'target ' + s.schedule.minPerDay + ' menit' }, fmt: v => Math.round(v) + ' mnt', head: ['Tanggal', 'Menit'], color: 'var(--s1)' });
    const sp = s.sims.map((x, i) => ({ x: '#' + (i + 1), full: U.dateID(x.date) + ' · ' + x.name, y: x.score / x.max }));
    if (sp.length) Charts.line(el.querySelector('#c-sim'), sp, { max: 1, fmt: v => U.pct(v), ref: { y: (s.settings.cutoff || 50) / 100, label: 'asumsi ambang ' + (s.settings.cutoff || 50) + '%' }, head: ['Simulasi', 'Skor'], color: 'var(--s2)' });
    else el.querySelector('#c-sim').innerHTML = '<p class="mute">Belum ada simulasi. <a href="#/simulasi">Mulai simulasi pertama →</a></p>';
  };

  /* ---------- PENGATURAN ---------- */
  Views.pengaturan = function (el) {
    el.innerHTML = `<section class="page"><h1>⚙️ Data & Pengaturan</h1>
      <p>Penyimpanan: <b>${Store.persistent() ? 'browser (localStorage), tersimpan otomatis' : 'MEMORI SEMENTARA, data hilang saat tab ditutup'}</b>. Progres hanya ada di browser & perangkat ini. Rutin <b>ekspor cadangan</b>, terutama sebelum ganti HP atau menghapus data browser.</p>
      <p><button class="btn ex">⬇️ Ekspor progres (.json)</button> <label class="btn ghost">⬆️ Impor progres<input type="file" accept=".json" hidden class="im"></label></p>
      <p><button class="btn ghost danger rs">Hapus semua progres</button></p></section>`;
    el.querySelector('.ex').onclick = () => { const b = new Blob([Store.exportJSON()], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'progres-osk-kebumian-' + Store.today() + '.json'; a.click(); };
    el.querySelector('.im').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { Store.importJSON(t); U.toast('Progres berhasil diimpor', 'ok'); } catch (err) { alert('Gagal impor: ' + err.message); } }); };
    el.querySelector('.rs').onclick = () => { if (confirm('Yakin menghapus SEMUA progres? Tindakan ini tidak bisa dibatalkan.')) Store.reset(); };
  };

  /* ---------- ROUTER ---------- */
  function route() {
    const h = location.hash.replace(/^#\/?/, ''); const [path, qs] = h.split('?'); const parts = path.split('/'); const params = Object.fromEntries(new URLSearchParams(qs || ''));
    const el = root(); curCh = null; document.body.classList.remove('guide-open'); document.body.classList.toggle('has-guide', parts[0] === 'chapter');
    document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#/' + parts[0]));
    try {
      switch (parts[0]) {
        case 'subbab': Views.subbab(el, parts[1]); break;
        case 'chapter': Views.chapter(el, parts[1]); break;
        case 'latihan': Views.latihan(el, params); break;
        case 'simulasi': Views.simulasi(el); break;
        case 'dashboard': Views.dashboard(el); break;
        case 'jadwal': Views.jadwal(el); break;
        case 'peluang': Views.peluang(el); break;
        case 'pengaturan': Views.pengaturan(el); break;
        default: Views.home(el);
      }
    } catch (e) { console.error(e); el.innerHTML = `<section class="page"><div class="callout bad">Terjadi kesalahan saat memuat halaman: ${U.esc(e.message)}</div></section>`; }
    if (!/^s\d|misi|latihan-ch/.test(parts[0])) window.scrollTo(0, 0);
    header();
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('store-fallback', () => U.toast('⚠ Penyimpanan browser penuh/terblokir, progres disimpan sementara di memori. Ekspor cadangan!', 'bad'));
  document.addEventListener('DOMContentLoaded', () => {
    if (!Store.persistent()) document.getElementById('warn').innerHTML = '⚠ Penyimpanan browser tidak tersedia (mode privat atau diblokir). Progres hanya bertahan selama tab ini terbuka. Gunakan <a href="#/pengaturan">Ekspor</a> untuk menyimpan.';
    Store.checkBadges(); route();
  });
})();
