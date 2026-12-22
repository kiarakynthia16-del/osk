/* Penyimpanan progres: localStorage, fallback ke memori (mis. mode privat / file:// diblokir). */
(function () {
  const KEY = 'osk-kebumian-v1';
  let persistent = true, mem = null;
  function test() { try { const k = '__t'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return true; } catch (e) { return false; } }
  persistent = test();
  const today = () => dkey(new Date());
  function dkey(d) { const z = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); }
  function fresh() {
    return { v: 1, created: today(), xp: 0, badges: {}, days: {}, chapters: {}, answers: {}, sims: [], mistakes: {},
      schedule: { start: '2026-12-15', oskDate: '2027-06-18', end: '2027-06-20', restDay: 0, minPerDay: 120, done: {} },
      settings: { base: 'data', cutoff: 50 } };
  }
  function load() {
    if (!persistent) return mem || (mem = fresh());
    try { const s = JSON.parse(localStorage.getItem(KEY)); return s && s.v ? Object.assign(fresh(), s) : fresh(); } catch (e) { return fresh(); }
  }
  let S = load();
  function save() { if (!persistent) { mem = S; return; } try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { persistent = false; mem = S; window.dispatchEvent(new Event('store-fallback')); } }
  const listeners = [];
  function emit(type, data) { listeners.forEach(f => f(type, data)); }

  const BADGES = [
    { id: 'start', icon: '🚀', name: 'Langkah Pertama', desc: 'Dapatkan XP pertamamu' },
    { id: 'streak3', icon: '🔥', name: 'Membara', desc: 'Streak belajar 3 hari' },
    { id: 'streak7', icon: '🌋', name: 'Erupsi Seminggu', desc: 'Streak belajar 7 hari' },
    { id: 'streak30', icon: '🏔️', name: 'Pegunungan Konsisten', desc: 'Streak belajar 30 hari' },
    { id: 'ch1', icon: '📗', name: 'Chapter Tuntas', desc: 'Selesaikan 1 chapter' },
    { id: 'ch10', icon: '📚', name: 'Kolektor Chapter', desc: 'Selesaikan 10 chapter' },
    { id: 'q50', icon: '🎯', name: '50 Soal', desc: 'Jawab 50 soal' },
    { id: 'q300', icon: '🏹', name: '300 Soal', desc: 'Jawab 300 soal' },
    { id: 'hard10', icon: '💎', name: 'Penakluk Soal Sulit', desc: '10 soal [h] benar tanpa petunjuk' },
    { id: 'sim1', icon: '⏱️', name: 'Gladi Resik', desc: 'Selesaikan 1 simulasi OSK penuh' },
    { id: 'sim50', icon: '🥈', name: 'Setengah Jalan', desc: 'Skor simulasi ≥ 50%' },
    { id: 'sim70', icon: '🥇', name: 'Zona OSP', desc: 'Skor simulasi ≥ 70%' },
    { id: 'mission', icon: '🧪', name: 'Ilmuwan Lab', desc: 'Selesaikan semua misi simulasi di 1 chapter' },
    { id: 'review', icon: '🔁', name: 'Belajar dari Salah', desc: 'Jawab benar 10 soal dari daftar kesalahan' }
  ];

  function streak() {
    let n = 0; const d = new Date(); if (!(S.days[dkey(d)] && S.days[dkey(d)].xp > 0)) d.setDate(d.getDate() - 1);
    for (;;) { const k = dkey(d); if (S.days[k] && (S.days[k].xp > 0 || S.days[k].min >= 10)) { n++; d.setDate(d.getDate() - 1); } else break; }
    return n;
  }
  function day(k) { k = k || today(); return S.days[k] || (S.days[k] = { min: 0, xp: 0, q: 0, ok: 0 }); }
  function chap(id) { return S.chapters[id] || (S.chapters[id] = { read: {}, missions: {}, done: false, min: 0 }); }
  function badge(id) { if (S.badges[id]) return; S.badges[id] = today(); const b = BADGES.find(x => x.id === id); emit('badge', b); }
  function checkBadges() {
    if (S.xp > 0) badge('start');
    const st = streak(); if (st >= 3) badge('streak3'); if (st >= 7) badge('streak7'); if (st >= 30) badge('streak30');
    const nd = Object.values(S.chapters).filter(c => c.done).length; if (nd >= 1) badge('ch1'); if (nd >= 10) badge('ch10');
    const na = Object.values(S.answers).reduce((a, x) => a + x.n, 0); if (na >= 50) badge('q50'); if (na >= 300) badge('q300');
    if ((S.hardClean || 0) >= 10) badge('hard10'); if ((S.reviewFixed || 0) >= 10) badge('review');
    if (S.sims.length) badge('sim1'); const best = Math.max(0, ...S.sims.map(s => s.score / s.max));
    if (best >= 0.5) badge('sim50'); if (best >= 0.7) badge('sim70');
  }
  function addXP(n, why) { if (!n) return; S.xp += n; day().xp += n; checkBadges(); save(); emit('xp', { n, why }); }
  function level(xp) { xp = xp == null ? S.xp : xp; const L = Math.floor(Math.sqrt(xp / 100)) + 1; const cur = 100 * (L - 1) ** 2, nxt = 100 * L ** 2; return { L, cur, nxt, frac: (xp - cur) / (nxt - cur) }; }
  function addMinutes(min, chId) { day().min += min; if (chId) chap(chId).min += min; save(); }
  function recordAnswer(q, correct, hintsUsed, ctx) {
    const a = S.answers[q.id] || (S.answers[q.id] = { n: 0, c: 0, last: null, ch: q.ch });
    a.n++; if (correct) a.c++; a.last = correct; a.ch = q.ch; const d = day(); d.q++; if (correct) d.ok++;
    if (!correct) S.mistakes[q.id] = today();
    else if (S.mistakes[q.id] && ctx === 'review') { delete S.mistakes[q.id]; S.reviewFixed = (S.reviewFixed || 0) + 1; }
    if (correct && q.lv === 'h' && !hintsUsed) S.hardClean = (S.hardClean || 0) + 1;
    const w = { e: 1, m: 3, h: 5 }[q.lv] || 1; const xp = correct ? Math.max(2, Math.round(w * 10 * (1 - 0.3 * hintsUsed))) : 1;
    addXP(xp, correct ? 'Jawaban benar' : 'Tetap semangat');
    return xp;
  }
  function chapterProgress(ch) {
    const content = window.CONTENT && window.CONTENT[ch.id]; const c = chap(ch.id);
    if (!content) return { pct: c.done ? 1 : 0, ready: false };
    const parts = content.sections.length + content.missions.length;
    const got = content.sections.filter(s => c.read[s.id]).length + content.missions.filter(m => c.missions[m.id]).length;
    return { pct: parts ? got / parts : 0, ready: true, read: content.sections.filter(s => c.read[s.id]).length, sec: content.sections.length };
  }
  function exportJSON() { return JSON.stringify(S, null, 1); }
  function importJSON(txt) { const o = JSON.parse(txt); if (!o || !o.v) throw new Error('Format tidak dikenal'); S = Object.assign(fresh(), o); save(); emit('import'); }
  function reset() { S = fresh(); save(); emit('import'); }

  window.Store = {
    get s() { return S; }, save, on: f => listeners.push(f), emit, persistent: () => persistent,
    today, dkey, streak, day, chap, addXP, level, addMinutes, recordAnswer, chapterProgress, badge, checkBadges, BADGES,
    exportJSON, importJSON, reset
  };
})();
