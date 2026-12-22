/* Guide diskusi OFFLINE. Menjawab dari basis pengetahuan chapter (GUIDE[id]) dengan pencocokan kata kunci.
   Tidak memanggil AI eksternal; kalau tidak tahu, guide jujur bilang tidak tahu dan menyarankan topik terdekat. */
window.Guide = (function () {
  const STOP = new Set('apa itu yang dan di ke dari ini adalah dengan untuk pada bagaimana kenapa mengapa jelaskan tolong dong sih kah ya saya aku bisa beri contoh tentang secara lagi atau juga cara'.split(' '));
  function norm(s) { return s.toLowerCase().replace(/<[^>]+>/g, ' ').replace(/[^a-z0-9\u00c0-\u024f–\- ]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function score(entry, q) {
    const nq = ' ' + norm(q) + ' '; let s = 0;
    entry.k.forEach(k => { if (nq.includes(' ' + k + ' ') || nq.includes(k)) s += 3 + k.length / 6; });
    const words = nq.split(' ').filter(w => w.length > 3 && !STOP.has(w));
    const hay = norm(entry.a + ' ' + entry.k.join(' '));
    words.forEach(w => { if (hay.includes(w)) s += 0.6; });
    return s;
  }
  function mount(host, chId) {
    const KB = (window.GUIDE || {})[chId]; const ch = U.ch(chId);
    host.innerHTML = `<div class="guide"><div class="g-head">🧭 <b>Guide ${ch.title}</b><span class="mute">offline · menjawab dari materi chapter ini</span><button class="g-x" aria-label="tutup">×</button></div>
      <div class="g-log"></div>
      <div class="g-quick"><button data-a="alt">🔄 Jelaskan dengan cara lain</button><button data-a="soal">📝 Beri contoh soal</button><button data-a="ring">📌 Ringkas chapter</button><button data-a="osk">🎯 Apa yang sering keluar?</button></div>
      <form class="g-in"><input placeholder="${KB ? 'Tanya, misal: kenapa astenosfer bukan cair?' : 'Guide untuk chapter ini sedang disiapkan'}" ${KB ? '' : 'disabled'}><button class="btn small" ${KB ? '' : 'disabled'}>Kirim</button></form></div>`;
    const log = host.querySelector('.g-log'); let lastEntry = null;
    function say(who, html) { const d = document.createElement('div'); d.className = 'msg ' + who; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
    host.querySelector('.g-x').onclick = () => document.body.classList.remove('guide-open');
    if (!KB) { say('bot', `Halo! Materi interaktif dan guide untuk <b>${ch.title}</b> belum dibangun. Sementara ini, baca diktat lalu kerjakan latihan soal chapter ini di menu Latihan.`); return; }
    say('bot', `Halo! Aku guide untuk <b>${ch.title}</b>. Tanyakan konsep apa pun dari chapter ini, minta penjelasan ulang, atau minta contoh soal. Aku menjawab dari materi chapter (offline), jadi kalau pertanyaanmu di luar cakupan, aku akan bilang terus terang.`);
    function answer(q) {
      const ranked = KB.map(e => ({ e, s: score(e, q) })).sort((a, b) => b.s - a.s);
      if (!ranked.length || ranked[0].s < 2) {
        const sug = KB.slice().sort(() => Math.random() - 0.5).slice(0, 4).map(e => `<button class="g-sug">${e.k[0]}</button>`).join(' ');
        say('bot', `Maaf, aku belum yakin bisa menjawab itu dengan benar dari materi chapter ini, dan aku tidak mau menebak. Coba pakai kata kunci lain, atau pilih topik ini: ${sug}`); return;
      }
      lastEntry = ranked[0].e; say('bot', ranked[0].e.a + `<div class="g-more"><button class="g-alt">Belum paham? Jelaskan dengan cara lain</button></div>`);
      const rel = ranked.slice(1, 3).filter(r => r.s >= 2).map(r => `<button class="g-sug">${r.e.k[0]}</button>`).join(' ');
      if (rel) say('bot', '<span class="mute">Terkait: </span>' + rel);
    }
    function alt() { if (!lastEntry) { say('bot', 'Pilih atau tanyakan satu topik dulu, nanti kujelaskan dengan cara lain.'); return; } say('bot', '🔄 ' + lastEntry.alt); }
    function soal() {
      const pool = U.allQuestions().filter(q => q.ch === chId); if (!pool.length) { say('bot', 'Belum ada soal untuk chapter ini.'); return; }
      const q = pool[Math.floor(Math.random() * pool.length)]; const box = say('bot', '<div class="g-q"></div>'); Quiz.renderPractice(box.firstChild, q, 'guide');
    }
    function ring() { const c = window.CONTENT[chId]; const last = c.sections[c.sections.length - 1].html.match(/<ul class="summary">[\s\S]*?<\/ul>/); say('bot', '📌 Ringkasan:' + (last ? last[0] : '<p>' + c.intro + '</p>')); }
    function osk() { const c = window.CONTENT[chId]; const n = (window.OSK2025 || []).filter(q => q.ch === chId).length; say('bot', `🎯 ${c.oskNote}<br><span class="mute">Jumlah soal OSK 2025 di chapter ini: ${n}.</span>`); }
    host.querySelector('.g-quick').onclick = e => { const a = e.target.dataset.a; if (!a) return; say('me', e.target.textContent); ({ alt, soal, ring, osk })[a](); };
    log.addEventListener('click', e => { if (e.target.classList.contains('g-alt')) { say('me', 'Jelaskan dengan cara lain'); alt(); } if (e.target.classList.contains('g-sug')) { const t = e.target.textContent; say('me', t); answer(t); } });
    host.querySelector('.g-in').onsubmit = e => { e.preventDefault(); const i = e.target.querySelector('input'); const q = i.value.trim(); if (!q) return; i.value = ''; say('me', U.esc(q));
      if (/contoh soal|latihan soal|kasih soal|beri soal/i.test(q)) return soal(); if (/cara lain|belum paham|tidak paham|gak paham|nggak paham|analogi/i.test(q)) return alt(); if (/ringkas|rangkum/i.test(q)) return ring(); answer(q); };
  }
  return { mount };
})();
