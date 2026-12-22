/* Chapter o03 – Gerakan Air Laut. Sumber: Diktat Bagian 4 Bab 3 (+ rumus dispersi, skala Beaufort, ADCP, penjumlahan vektor arus; di luar diktat). */
(function () {
const ID = 'o03';
const MUTE = '#8b95a5', g = 9.8, f2 = (v, d) => (+v).toFixed(d == null ? 1 : d).replace('.', ',');
CONTENT[ID] = {
  intro: 'Selancar di Bali, pasang purnama yang membanjiri pesisir utara Jawa, ikan melimpah di Peru: semuanya digerakkan tiga mesin laut, yaitu gelombang, pasang surut, dan arus. Di chapter ini kamu mengatur periode gelombang, memutar Bulan, dan meniup angin di atas samudera.',
  oskNote: 'OSK 2025 memuat 7 soal di sini (no. 29 ADCP, 34 resultan vektor arus, 35 posisi alat pasut, 36 panjang gelombang, 37 skala Beaufort, 39 gelombang pecah plunging, 41 panjang gelombang laut dalam). Ini chapter Oseanografi dengan bobot hitungan terbesar.',
  sections: [
  { id: 's1', title: '1. Anatomi & kecepatan gelombang', xp: 35, html: `
<p>Gelombang laut muncul dari interaksi dua massa berbeda densitas (udara–air). Besaran pokok: <b>periode T</b> (waktu antar-puncak melewati titik tetap), <b>panjang gelombang L</b> (jarak antar-puncak), <b>tinggi H</b> (lembah ke puncak), <b>kedalaman d</b>. Kecepatan rambat <b>C = L / T</b>.</p>
<table class="tbl"><tr><th>Jenis</th><th>Syarat</th><th>Rumus</th></tr>
<tr><td><b>Laut dalam</b></td><td>d &gt; L/2</td><td>L₀ = gT²/(2π) ≈ 1,56 T² ; C₀ = gT/(2π)</td></tr>
<tr><td>Transisi</td><td>L/20 &lt; d &lt; L/2</td><td>L = (gT²/2π)·tanh(2πd/L)</td></tr>
<tr><td><b>Laut dangkal</b></td><td>d &lt; L/20</td><td>C = √(g d) ; L = T√(g d)</td></tr></table>
<p>Perhatikan: di laut dalam L <b>sebanding dengan T²</b>; di laut dangkal L <b>sebanding dengan T</b>. Keduanya “berbanding lurus” dalam arti L naik bila T naik.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 41</b>: T = 8 s → L₀ = 9,8 × 64 / (2π) = <b>99,8 m</b>. Data H₀ = 2 m, d = 8 m, dan ρ adalah pengecoh. (Tertulis ρ = 1,025 kg/m³; seharusnya 1.025 kg/m³.)<br>🎯 <b>No. 36</b>: panjang gelombang <b>berbanding lurus dengan periode</b> (kunci A).</div>
<div data-sim="lab" data-cfg="o03-wave"></div>
<p>Gelombang kehilangan energi karena viskositas, penyebaran arah, angin berlawanan, dan interaksi dengan gelombang lain. Saat masuk perairan dangkal (mulai terasa di d = L/2, tegas di d = L/4): <b>C dan L berkurang, H bertambah, T tetap</b>, puncak meruncing, lalu pecah.</p>`},
  { id: 's2', title: '2. Gelombang pecah & jenis gelombang', xp: 30, html: `
<table class="tbl"><tr><th>Tipe pecah</th><th>Lereng pantai</th><th>Ciri</th></tr>
<tr><td><b>Spilling</b></td><td>sangat landai</td><td>puncak runtuh perlahan sebagai buih putih (“white water”)</td></tr>
<tr><td><b>Plunging</b></td><td>miring sedang</td><td>muka gelombang tegak, puncak <b>menggulung ke depan</b> membentuk “tabung”, lalu menghujam (favorit peselancar)</td></tr>
<tr><td><b>Surging</b></td><td>sangat curam</td><td>puncak seolah mau menghujam, tetapi dasar gelombang naik ke pantai dan gelombang “meluncur” tanpa pecah sempurna</td></tr>
<tr><td><b>Collapsing</b></td><td>antara plunging & surging</td><td>bagian bawah muka gelombang runtuh</td></tr></table>
<div class="callout gold">🎯 <b>OSK 2025 no. 39</b>: plunging = gambar dengan puncak yang menggulung membentuk tabung (gambar A).</div>
<div data-sim="sort" data-cfg="o03-break"></div>
<p><b>Menurut penyebab</b>: (1) angin: riak muncul pada angin ±0,5 knot, lalu tumbuh sesuai kecepatan angin, lama tiupan, dan <b>fetch</b> (panjang lintasan); di luar daerah angin menjadi <b>alun (swell)</b>; (2) gelombang internal (antar-lapisan densitas, tak terlihat di permukaan); (3) <b>gelombang badai (storm surge)</b>; (4) <b>seiche</b> = gelombang <b>stasioner</b> di danau/teluk; (5) longsoran; (6) <b>tsunami</b> (gempa sesar vertikal, longsor bawah laut, letusan), panjang sampai ±240 km, ±760 km/jam, 3–4 gelombang berselang ±15 menit, dan gelombang pertama belum tentu terbesar. Tanda alam: air laut surut tiba-tiba.</p>
<table class="tbl"><tr><th>Skala Beaufort (di luar diktat)</th><th>knot</th><th>m/s</th></tr>
<tr><td>3 Gentle breeze</td><td>7–10</td><td>3,4–5,4</td></tr><tr><td><b>4 Moderate breeze</b></td><td><b>11–16</b></td><td><b>5,5–7,9</b></td></tr>
<tr><td>5 Fresh breeze</td><td>17–21</td><td>8,0–10,7</td></tr><tr><td>6 Strong breeze</td><td>22–27</td><td>10,8–13,8</td></tr></table>
<div class="callout gold">🎯 <b>OSK 2025 no. 37</b>: moderate breeze = 11–16 knot (5,5–7,9 m/s). Opsi A dan E identik.</div>`},
  { id: 's3', title: '3. Pasang surut', xp: 35, html: `
<p>Pasang surut = naik turunnya muka laut karena gravitasi <b>Bulan</b> dan <b>Matahari</b>. Pengaruh Bulan ±<b>2,2×</b> Matahari karena gaya pasang bergantung pada M/r³, sehingga jarak lebih menentukan daripada massa. Bumi–Bulan berputar mengelilingi <b>barycenter</b> (±1.718 km di bawah permukaan Bumi, menurut diktat). Ada dua tonjolan: di sisi menghadap Bulan (tarikan gravitasi) dan di sisi sebaliknya (efek inersia/“sentrifugal”).</p>
<div data-sim="lab" data-cfg="o03-tide"></div>
<table class="tbl"><tr><th>Tipe</th><th>Ciri dalam 1 hari bulan (24 j 50 m)</th></tr>
<tr><td>Harian tunggal (diurnal)</td><td>1× pasang, 1× surut</td></tr><tr><td>Harian ganda (semidiurnal)</td><td>2× pasang, 2× surut, tinggi hampir sama</td></tr>
<tr><td>Campuran dominan ganda</td><td>2× pasang, 2× surut, tinggi & periode berbeda</td></tr><tr><td>Campuran dominan tunggal</td><td>umumnya 1×, kadang 2× dengan tinggi sangat berbeda</td></tr></table>
<ul><li><b>Variasi harian</b>: pasang terlambat ±50 menit tiap hari.</li><li><b>Variasi bulanan</b>: purnama & bulan baru (Matahari–Bumi–Bulan segaris) → <b>pasang purnama (spring tide)</b>; kuartir (tanggal 7 & 21 Qamariah, siku-siku) → <b>pasang perbani (neap tide)</b>.</li>
<li><b>Variasi tahunan</b>: ekuinoks → equinoctial spring tide (tinggi); solstis → lebih rendah; perihelion (Bumi terdekat Matahari, ±3 Januari) → pasang tertinggi.</li>
<li>Kisaran: <b>mikrotidal</b> &lt; 2 m, <b>mesotidal</b> 2–4 m, <b>makrotidal</b> &gt; 4 m (lokal di teluk).</li></ul>
<div class="callout gold">🎯 <b>OSK 2025 no. 35</b>: alat pasut harus di posisi tetap: bujur (X), lintang (Y), dan elevasi (Z) tetap. Kunci B. Opsi C dan D berisi tiga koordinat yang sama dengan urutan berbeda, jadi soal ini lemah.</div>`},
  { id: 's4', title: '4. Arus permukaan & Ekman', xp: 35, html: `
<p>Sirkulasi laut terdiri atas <b>arus permukaan</b> (didorong angin) dan <b>sirkulasi laut dalam</b> (didorong densitas). Arus permukaan membentuk <b>gir (gyre)</b> raksasa: <b>searah jarum jam di BBU</b>, berlawanan di BBS. Kecepatan arus akibat angin hanya ±<b>3%</b> kecepatan angin.</p>
<p><b>Spiral Ekman</b>: angin menyeret air permukaan, lalu Coriolis membelokkannya. Arus permukaan ±<b>45°</b> dari arah angin (kanan di BBU, kiri di BBS). Tiap lapisan di bawahnya makin berbelok dan melemah. <b>Transport Ekman</b> netto = <b>90°</b> dari arah angin.</p>
<div data-sim="lab" data-cfg="o03-ekman"></div>
<p><b>Upwelling pantai</b>: angin sejajar pantai dengan transport Ekman menjauhi pantai. Contoh: angin ke selatan di pantai barat Amerika (BBU), atau angin ke utara di Peru (BBS). Air dalam yang dingin dan kaya nutrien naik, sehingga perikanan subur. <b>Upwelling ekuator</b>: pasat timuran → transport ke utara di BBU dan ke selatan di BBS → divergensi di ekuator. Kebalikannya: <b>downwelling</b>.</p>
<p><b>Mengukur arus</b> (di luar diktat): <b>ADCP</b> (Acoustic Doppler Current Profiler) memancarkan suara dan memakai pergeseran Doppler gema dari partikel di air untuk mengukur <b>kecepatan dan arah arus</b> di banyak kedalaman sekaligus; currentmeter mengukur di satu titik.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 29</b>: ADCP mengukur <b>speed and direction of currents</b> (E).</div>
<p>Arus adalah <b>vektor</b>: arus total = jumlah vektor semua arus. Uraikan ke komponen timur (x) dan utara (y).</p>
<div data-sim="lab" data-cfg="o03-vec"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 34</b>: ke barat Q + ke barat daya Q + ke barat laut 0,5Q. x = −Q − 0,707Q − 0,354Q = −2,06Q; y = −0,707Q + 0,354Q = −0,354Q → arah <b>barat dengan sedikit penyimpangan ke selatan</b> (±10°).</div>`},
  { id: 's5', title: '5. Termohalin & arus lokal', xp: 25, html: `
<p><b>Sirkulasi termohalin</b>: air permukaan menjadi lebih rapat karena didinginkan atau karena garam tertinggal saat es laut terbentuk (diktat menyebutnya “pencairan es melepaskan garam”; lebih tepatnya <b>pembekuan</b> es laut menolak garam, brine rejection). Air rapat tenggelam di lintang tinggi (Atlantik Utara, sekitar Antartika), lalu mengalir pelan ke ekuator. Bersama-sama ini membentuk <b>Global Ocean Conveyor Belt</b>, satu putaran ±1.000 tahun.</p>
<div data-sim="sort" data-cfg="o03-cur"></div>
<ul class="summary"><li>C = L/T; laut dalam L₀ = gT²/2π ≈ 1,56T²; dangkal C = √(gd).</li><li>Masuk dangkal: C, L turun; H naik; T tetap. Spilling (landai), plunging (sedang, menggulung), surging (curam).</li><li>Spring tide saat purnama/bulan baru; neap saat kuartir. Bulan 2,2× Matahari.</li><li>Ekman: permukaan 45°, transport 90° (kanan BBU). Transport menjauhi pantai → upwelling.</li><li>Arus = vektor; ADCP mengukur kecepatan & arah arus.</li></ul>`}
  ],
  missions: [
    { id: 'm-deep', text: 'Buat gelombang laut dalam dan laut dangkal', xp: 15 },
    { id: 'm-wavec', text: 'Selesaikan tantangan panjang gelombang', xp: 15 },
    { id: 'm-brk', text: 'Skor ≥ 80% di permainan gelombang pecah', xp: 10 },
    { id: 'm-tide', text: 'Temukan pasang purnama dan pasang perbani', xp: 15 },
    { id: 'm-up', text: 'Ciptakan upwelling di belahan bumi utara dan selatan', xp: 15 },
    { id: 'm-vec', text: 'Selesaikan tantangan resultan arus', xp: 15 },
    { id: 'm-cur', text: 'Skor ≥ 80% di permainan arus lokal', xp: 10 }
  ]
};

/* dispersi: L dari T, d (iterasi) */
function waveL(T, d) { const L0 = g * T * T / (2 * Math.PI); let L = L0; for (let i = 0; i < 60; i++) L = L0 * Math.tanh(2 * Math.PI * d / L); return L; }
SIMCFG['o03-wave'] = {
  title: 'Laboratorium gelombang', sub: 'Ubah periode dan kedalaman; panjang gelombang dihitung dari rumus dispersi', w: 560, h: 280, anim: true,
  params: [{ k: 'T', l: 'Periode T', min: 2, max: 16, step: 0.5, v: 8, u: 's', d: 1 }, { k: 'd', l: 'Kedalaman d', min: 1, max: 200, step: 1, v: 100, u: 'm', d: 0 }, { k: 'H', l: 'Tinggi H', min: 0.5, max: 4, step: 0.5, v: 1.5, u: 'm', d: 1 }],
  init(P, S) { S.kinds = new Set(); },
  draw(ctx, P, S, W, H, K) {
    const L = waveL(P.T, P.d), L0 = g * P.T * P.T / (2 * Math.PI), C = L / P.T, r = P.d / L; S.L = L; S.L0 = L0; S.C = C;
    S.kind = r > 0.5 ? 'laut dalam' : r < 0.05 ? 'laut dangkal' : 'transisi'; S.kinds.add(S.kind);
    const sy = 110, span = 400, sx = W / span; // 400 m tampilan
    K.rect(0, 0, W, sy - 30, '#1a2a44'); K.rect(0, sy - 30, W, H - sy + 30, '#163e6e');
    const by = Math.min(H - 10, sy + P.d * 0.8); K.rect(0, by, W, H - by, '#6b5a45');
    const k = 2 * Math.PI / L, w = 2 * Math.PI / P.T, a = P.H / 2 * 8;
    const pts = [[0, H]]; for (let x = 0; x <= W; x += 3) pts.push([x, sy - a * Math.cos(k * x / sx - w * S.t)]); pts.push([W, H]);
    ctx.save(); ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fillStyle = '#2b6cb0'; ctx.fill(); ctx.restore();
    K.rect(0, by, W, H - by, '#6b5a45');
    // orbit partikel
    for (const zx of [140, 400]) for (const z of [0, 0.15, 0.35]) { const zm = z * L, yy = sy + zm * 0.8; if (yy > by - 4) continue;
      const av = a * Math.sinh(k * (P.d - zm)) / Math.sinh(k * P.d), ahh = a * Math.cosh(k * (P.d - zm)) / Math.sinh(k * P.d);
      ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(zx, yy, Math.max(0.5, Math.min(60, ahh)), Math.max(0.5, av), 0, 0, Math.PI * 2); ctx.stroke();
      const ph = k * zx / sx - w * S.t; K.circle(zx + Math.min(60, ahh) * Math.sin(ph), yy - av * Math.cos(ph), 3, '#ffd54a'); }
    // penanda L
    const xL = Math.min(W - 20, 20 + L * sx); if (L < span) { K.line(20, 26, xL, 26, '#ffd54a', 1.5); K.line(20, 20, 20, 32, '#ffd54a', 1.5); K.line(xL, 20, xL, 32, '#ffd54a', 1.5); K.text(`L = ${f2(L)} m`, (20 + xL) / 2, 20, { size: 11, c: '#ffd54a', b: 1 }); }
    else K.text(`L = ${f2(L, 0)} m (lebih lebar dari layar 400 m)`, W / 2, 20, { size: 11, c: '#ffd54a', b: 1 });
    K.text(`d = ${P.d} m`, 10, Math.min(by - 6, H - 6), { al: 'left', size: 10, c: '#e0c9a0' });
  },
  info(P, S) { return `<b>${S.kind[0].toUpperCase() + S.kind.slice(1)}</b> (d/L = ${f2(P.d / S.L, 2)}). L = ${f2(S.L)} m, C = ${f2(S.C)} m/s. Bandingkan: L₀ laut dalam = gT²/2π = ${f2(S.L0)} m; √(gd) = ${f2(Math.sqrt(g * P.d))} m/s. Lingkaran putih = orbit partikel air: ${S.kind === 'laut dalam' ? 'lingkaran mengecil cepat ke bawah, dasar laut tidak “terasa”.' : 'orbit memipih menjadi elips; gelombang “merasakan” dasar, sehingga melambat dan memendek.'}`; },
  missions: [{ id: 'm-deep', when: (P, S) => S.kinds.has('laut dalam') && S.kinds.has('laut dangkal') }],
  challengeMission: 'm-wavec',
  challenge() { if (Math.random() < 0.55) { const T = 4 + Math.round(Math.random() * 10), L = g * T * T / (2 * Math.PI); return { q: `Gelombang laut dalam memiliki periode ${T} s. Berapa panjang gelombangnya? (g = 9,8 m/s²)`, ans: L, unit: 'm', sol: `L₀ = gT²/2π = 9,8 × ${T * T} / 6,283 ≈ ${f2(L)} m.`, hint: 'L₀ = gT²/(2π).' }; }
    const d = 2 + Math.round(Math.random() * 18), T = 10 + Math.round(Math.random() * 6) * 2; return { q: `Gelombang periode ${T} s merambat di perairan dangkal sedalam ${d} m (d < L/20). Berapa kecepatan rambatnya?`, ans: Math.sqrt(g * d), unit: 'm/s', sol: `C = √(gd) = √(9,8 × ${d}) ≈ ${f2(Math.sqrt(g * d), 2)} m/s. Periode tidak dipakai!`, hint: 'Di laut dangkal C hanya bergantung pada kedalaman.' }; }
};

SIMCFG['o03-tide'] = {
  title: 'Bulan, Matahari, dan tonjolan pasang', sub: 'Geser umur Bulan; Matahari jauh di kanan', w: 560, h: 290,
  params: [{ k: 'age', l: 'Umur Bulan (hari sejak bulan baru)', min: 0, max: 29.5, step: 0.5, v: 0, u: 'hari', d: 1 }],
  init(P, S) { S.found = new Set(); },
  draw(ctx, P, S, W, H, K) {
    const cx = 220, cy = 150, ph = P.age / 29.53 * 2 * Math.PI, am = 1, as = 0.46;
    K.rect(0, 0, W, H, '#0b1020'); K.circle(W - 20, cy, 40, '#ffcc33'); K.text('ke Matahari →', W - 80, 30, { size: 10, c: '#ffcc33' });
    // tonjolan gabungan: r(θ) = R + am cos 2(θ-θm) + as cos 2θ
    const thm = ph; ctx.beginPath(); for (let i = 0; i <= 120; i++) { const t = i / 120 * 2 * Math.PI, r = 70 + 9 * (am * Math.cos(2 * (t - thm)) + as * Math.cos(2 * t)); const x = cx + r * Math.cos(t), y = cy - r * Math.sin(t); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); ctx.fillStyle = '#2b6cb0'; ctx.fill();
    K.circle(cx, cy, 62, '#3a7a3a'); K.text('Bumi', cx, cy + 4, { b: 1 });
    const mx = cx + 150 * Math.cos(thm), my = cy - 150 * Math.sin(thm); K.circle(mx, my, 12, '#ccc'); ctx.beginPath(); ctx.arc(mx, my, 12, -Math.PI / 2, Math.PI / 2, true); ctx.fillStyle = '#333'; ctx.fill(); K.text('Bulan', mx, my - 18, { size: 10 });
    ctx.strokeStyle = '#333a4a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, 150, 0, Math.PI * 2); ctx.stroke();
    const rng = Math.sqrt(am * am + as * as + 2 * am * as * Math.cos(2 * thm)); S.rng = rng / (am + as); const ang = ((P.age / 29.53) * 360) % 180, sp = ang < 25 || ang > 155, np = Math.abs(ang - 90) < 25;
    S.type = sp ? 'spring' : np ? 'neap' : ''; if (S.type) S.found.add(S.type);
    const bx = 420, by0 = 250; K.text('kisaran pasut', bx + 40, 150, { size: 10, c: MUTE }); K.rect(bx + 30, by0 - 90 * S.rng, 20, 90 * S.rng, '#7cb8ff'); K.rect(bx + 30, by0 - 90, 20, 90, null, '#4a5568');
    K.text(S.type === 'spring' ? 'PASANG PURNAMA' : S.type === 'neap' ? 'PASANG PERBANI' : '', bx + 40, by0 + 18, { b: 1, c: S.type === 'spring' ? '#ffd54a' : '#9ccc65' });
  },
  info(P, S) { const a = P.age; const nm = a < 1.5 || a > 28 ? 'bulan baru' : Math.abs(a - 7.4) < 1.5 ? 'kuartir pertama' : Math.abs(a - 14.8) < 1.5 ? 'purnama' : Math.abs(a - 22.1) < 1.5 ? 'kuartir akhir' : 'fase antara';
    return `Fase: <b>${nm}</b>. Kisaran pasut ≈ ${Math.round(S.rng * 100)}% dari maksimum. ${S.type === 'spring' ? 'Matahari–Bumi–Bulan segaris: tonjolan Bulan dan Matahari saling menguatkan → pasang tertinggi, surut terendah.' : S.type === 'neap' ? 'Bulan membentuk sudut siku-siku dengan Matahari: tonjolan Matahari “mengisi” surut Bulan → kisaran kecil.' : 'Tonjolan (biru) selalu dua: menghadap Bulan dan membelakanginya.'}`; },
  missions: [{ id: 'm-tide', when: (P, S) => S.found.has('spring') && S.found.has('neap') }]
};

SIMCFG['o03-ekman'] = {
  title: 'Spiral Ekman & upwelling', sub: 'Tampak atas: pantai di kiri. Atur arah angin (ke mana angin bertiup) dan belahan bumi', w: 560, h: 300,
  modes: [['N', 'Belahan Bumi Utara'], ['S', 'Belahan Bumi Selatan']],
  params: [{ k: 'wd', l: 'Angin bertiup ke arah', min: 0, max: 345, step: 15, v: 180, u: '', fmt: v => ['utara', 'utara-timur laut', 'timur laut', 'timur-timur laut', 'timur', 'timur-tenggara', 'tenggara', 'selatan-tenggara', 'selatan', 'selatan-barat daya', 'barat daya', 'barat-barat daya', 'barat', 'barat-barat laut', 'barat laut', 'utara-barat laut'][Math.round(v / 22.5) % 16] + ` (${v}°)` }],
  init(P, S) { S.up = new Set(); },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#163e6e'); K.poly([[0, 0], [70, 0], [70, H], [0, H]], '#6b5a45'); K.text('DARAT', 35, H / 2, { b: 1, size: 11 }); K.text('U ↑', W - 20, 18, { size: 11 });
    const cx = 300, cy = 150, sgn = P.mode === 'N' ? 1 : -1, rad = d => (90 - d) * Math.PI / 180; // bearing → sudut layar
    const vec = (b, len, c, w) => { const a = rad(b); K.arrow(cx, cy, cx + len * Math.cos(a), cy - len * Math.sin(a), c, w); };
    vec(P.wd, 110, '#ffffff', 3); K.text('angin', cx + 122 * Math.cos(rad(P.wd)), cy - 122 * Math.sin(rad(P.wd)), { size: 10 });
    for (let i = 0; i < 7; i++) vec(P.wd + sgn * (45 + i * 25), 85 * Math.exp(-i * 0.35), `rgba(124,220,255,${(1 - i * 0.12).toFixed(2)})`, 2);
    const tb = P.wd + sgn * 90; vec(tb, 95, '#ffd54a', 4); K.text('transport Ekman', cx + 112 * Math.cos(rad(tb)), cy - 112 * Math.sin(rad(tb)) + 12, { size: 10, c: '#ffd54a', b: 1 });
    const ex = Math.sin(tb * Math.PI / 180); S.ex = ex; // komponen timur (menjauhi pantai di kiri)
    S.state = ex > 0.5 ? 'upwelling' : ex < -0.5 ? 'downwelling' : 'lemah'; if (S.state === 'upwelling') S.up.add(P.mode);
    const col = S.state === 'upwelling' ? '#4dd0e1' : S.state === 'downwelling' ? '#8a4a2a' : '#2b5a8a'; K.rect(70, 0, 40, H, col);
    for (let i = 0; i < 5; i++) { const y = 40 + i * 55; if (S.state === 'upwelling') K.circle(90, y, 4, '#e0f7fa'); }
    K.label(S.state === 'upwelling' ? 'UPWELLING: air dingin kaya nutrien naik' : S.state === 'downwelling' ? 'DOWNWELLING: air menumpuk di pantai & tenggelam' : 'tidak ada upwelling/downwelling kuat', 300, H - 12);
  },
  info(P, S) { return `Arus permukaan ${P.mode === 'N' ? 'berbelok ke kanan' : 'berbelok ke kiri'} ±45° dari angin, lapisan di bawahnya makin berbelok dan melemah (spiral biru). Transport bersih (kuning) tegak lurus angin, ${P.mode === 'N' ? 'ke kanan' : 'ke kiri'}. ${S.state === 'upwelling' ? 'Air terdorong menjauhi pantai, diganti air dalam.' : S.state === 'downwelling' ? 'Air didorong ke pantai sehingga muka laut naik dan air tenggelam.' : 'Coba angin yang sejajar pantai (ke utara atau ke selatan).'}`; },
  missions: [{ id: 'm-up', when: (P, S) => S.up.has('N') && S.up.has('S') }]
};

const DIRS = ['timur', 'timur laut', 'utara', 'barat laut', 'barat', 'barat daya', 'selatan', 'tenggara'];
SIMCFG['o03-vec'] = {
  title: 'Penjumlahan vektor arus', sub: 'Tiga arus di titik A; arah = ke mana arus mengalir', w: 560, h: 280,
  params: [{ k: 'a1', l: 'Arus 1 (Q = 1) ke', min: 0, max: 7, step: 1, v: 4, fmt: v => DIRS[v] }, { k: 'a2', l: 'Arus 2 (Q = 1) ke', min: 0, max: 7, step: 1, v: 5, fmt: v => DIRS[v] },
    { k: 'a3', l: 'Arus 3 ke', min: 0, max: 7, step: 1, v: 3, fmt: v => DIRS[v] }, { k: 'q3', l: 'Kecepatan arus 3', min: 0, max: 2, step: 0.25, v: 0.5, u: 'Q', d: 2 }],
  draw(ctx, P, S, W, H, K) {
    const cx = 200, cy = 140, sc = 55; K.rect(0, 0, W, H, '#10233d'); K.line(cx - 130, cy, cx + 130, cy, '#2a3a55', 1); K.line(cx, cy - 130, cx, cy + 130, '#2a3a55', 1); K.text('U', cx, 14, { size: 10, c: MUTE }); K.text('T', cx + 135, cy + 4, { size: 10, c: MUTE });
    const v = [[P.a1, 1, '#7cb8ff'], [P.a2, 1, '#9ccc65'], [P.a3, P.q3, '#ff8a65']]; let x = 0, y = 0, px = cx, py = cy;
    v.forEach(([a, m, c]) => { const t = a * Math.PI / 4, dx = m * Math.cos(t), dy = m * Math.sin(t); K.arrow(cx, cy, cx + dx * sc, cy - dy * sc, c, 2); x += dx; y += dy; const nx = cx + x * sc, ny = cy - y * sc; K.line(px, py, nx, ny, c, 1, [3, 3]); px = nx; py = ny; });
    if (Math.hypot(x, y) > 0.01) K.arrow(cx, cy, cx + x * sc, cy - y * sc, '#ffd54a', 4);
    S.x = x; S.y = y; S.m = Math.hypot(x, y); let b = (90 - Math.atan2(y, x) * 180 / Math.PI + 360) % 360; S.b = b;
    K.text('Resultan', 420, 60, { b: 1, c: '#ffd54a' }); K.text(`komponen timur  x = ${f2(x, 2)} Q`, 420, 90, { size: 11 }); K.text(`komponen utara  y = ${f2(y, 2)} Q`, 420, 110, { size: 11 }); K.text(`besar = ${f2(S.m, 2)} Q`, 420, 140, { size: 11 }); K.text(`arah (azimut) = ${Math.round(b)}°`, 420, 160, { size: 11 });
  },
  info(P, S) { const b = S.b; const nm = ['utara', 'timur laut', 'timur', 'tenggara', 'selatan', 'barat daya', 'barat', 'barat laut'][Math.round(b / 45) % 8]; return S.m < 0.01 ? 'Arus saling meniadakan.' : `Resultan ke arah <b>${nm}</b> (azimut ${Math.round(b)}°; ${Math.abs(b - Math.round(b / 45) * 45) > 3 ? 'menyimpang ' + Math.round(Math.abs(b - Math.round(b / 45) * 45)) + '° dari arah ' + nm : 'tepat ' + nm}). Uraikan: x = Σ v·cos θ, y = Σ v·sin θ; komponen diagonal = v × 0,707.`; },
  challengeMission: 'm-vec',
  challenge() {
    const r = () => Math.floor(Math.random() * 8); let a1, a2, a3, x, y, b; const m3 = [0.5, 1, 1.5][Math.floor(Math.random() * 3)];
    do { a1 = r(); a2 = (a1 + [1, 7][Math.floor(Math.random() * 2)]) % 8; a3 = (a1 + [2, 6, 3, 5][Math.floor(Math.random() * 4)]) % 8; x = Math.cos(a1 * Math.PI / 4) + Math.cos(a2 * Math.PI / 4) + m3 * Math.cos(a3 * Math.PI / 4); y = Math.sin(a1 * Math.PI / 4) + Math.sin(a2 * Math.PI / 4) + m3 * Math.sin(a3 * Math.PI / 4); b = (90 - Math.atan2(y, x) * 180 / Math.PI + 360) % 360; } while (Math.hypot(x, y) < 0.3);
    const opts = ['utara', 'timur laut', 'timur', 'tenggara', 'selatan', 'barat daya', 'barat', 'barat laut'], ans = Math.round(b / 45) % 8;
    return { q: `Di titik A ada arus ke ${DIRS[a1]} (Q), arus ke ${DIRS[a2]} (Q), dan arus ke ${DIRS[a3]} (${f2(m3, 1)}Q). Arah dominan arus total paling dekat ke ...`, opts, ans, sol: `x = ${f2(x, 2)}Q, y = ${f2(y, 2)}Q → azimut ≈ ${Math.round(b)}°.` };
  }
};
SIMCFG['o03-break'] = { title: 'Tipe gelombang pecah', mission: 'm-brk',
  bins: [{ k: 'sp', l: 'Spilling' }, { k: 'pl', l: 'Plunging' }, { k: 'su', l: 'Surging' }],
  items: [{ t: 'Pantai pasir sangat landai, buih putih bergulir panjang', b: 'sp' }, { t: 'Puncak menggulung membentuk tabung lalu menghujam', b: 'pl' }, { t: 'Pantai berbatu sangat curam, air meluncur naik tanpa pecah sempurna', b: 'su' },
    { t: 'Ombak “barrel” favorit peselancar di karang Uluwatu', b: 'pl' }, { t: 'Energi dilepas sedikit demi sedikit di zona selancar yang lebar', b: 'sp' }, { t: 'Banyak energi dipantulkan kembali ke laut', b: 'su', why: 'Lereng curam memantulkan gelombang.' }, { t: 'Lereng pantai sedang; muka gelombang menjadi tegak', b: 'pl' }] };
SIMCFG['o03-cur'] = { title: 'Arus apakah ini?', mission: 'm-cur',
  bins: [{ k: 'ls', l: 'Sepanjang pantai' }, { k: 'rip', l: 'Rip' }, { k: 'tur', l: 'Turbid' }, { k: 'tid', l: 'Pasang surut' }, { k: 'th', l: 'Termohalin' }],
  items: [{ t: 'Gelombang datang miring, pasir bergeser sejajar pantai', b: 'ls' }, { t: 'Jalur air keruh tenang yang menembus barisan ombak ke arah laut; perenang terseret menjauh', b: 'rip' },
    { t: 'Aliran dasar laut penuh sedimen yang dipicu gempa, menuruni lereng benua', b: 'tur' }, { t: 'Aliran bolak-balik di muara mengikuti naik turunnya air', b: 'tid' }, { t: 'Air dingin asin tenggelam di Laut Labrador', b: 'th' },
    { t: 'Memutus kabel bawah laut Grand Banks 1929', b: 'tur' }, { t: 'Arus balik sempit tegak lurus pantai, bagian dari sel sirkulasi', b: 'rip' }, { t: 'Conveyor belt global yang lambat', b: 'th' }] };

BANK[ID] = [
{ id:'o03-01', lv:'e', q:'Saat gelombang memasuki perairan dangkal, besaran yang TETAP adalah ...', opts:['kecepatan','panjang gelombang','tinggi gelombang','periode','kecuraman'], ans:3, hints:['Frekuensi ditentukan sumber.'], why:['Berkurang.','Berkurang.','Bertambah.','Benar.','Bertambah.'] },
{ id:'o03-02', lv:'m', q:'Gelombang laut dalam dengan periode 10 s memiliki panjang gelombang sekitar ...', opts:['15,6 m','56 m','156 m','98 m','1.560 m'], ans:2, hints:['L₀ ≈ 1,56 T².'], why:['Salah faktor 10.','Salah.','Benar.','Itu g × T.','Salah faktor 10.'] },
{ id:'o03-03', lv:'m', q:'Tsunami di laut sedalam 4.000 m merambat dengan kecepatan sekitar ...', opts:['20 m/s','63 m/s','198 m/s','400 m/s','2.000 m/s'], ans:2, hints:['Tsunami selalu gelombang laut dangkal: C = √(gd).'], why:['Terlalu lambat.','√4000.','Benar: √(9,8×4000) ≈ 198 m/s ≈ 713 km/jam.','Salah.','Salah.'] },
{ id:'o03-04', lv:'e', q:'Pasang perbani (neap tide) terjadi saat ...', opts:['bulan baru','purnama','kuartir pertama dan terakhir','gerhana','perigee'], ans:2, hints:['Matahari dan Bulan membentuk sudut siku-siku.'], why:['Spring.','Spring.','Benar.','Gerhana terjadi saat segaris (spring).','Perigee memperbesar pasang.'] },
{ id:'o03-05', lv:'m', q:'Di BBU, angin bertiup ke arah utara. Transport Ekman netto mengarah ke ...', opts:['utara','timur','barat','selatan','timur laut'], ans:1, hints:['90° ke kanan di BBU.'], why:['Itu arah angin.','Benar.','Itu BBS.','Berlawanan.','Itu arus permukaan (45°).'] },
{ id:'o03-06', lv:'h', q:'Upwelling kuat di pantai Peru (BBS, pantai di sisi timur laut Pasifik) terjadi bila angin bertiup ...', opts:['ke selatan sejajar pantai','ke utara sejajar pantai','ke timur menuju pantai','ke barat menjauhi pantai','tidak ada angin'], ans:1, hints:['BBS: transport 90° ke kiri dari arah angin.'], why:['Transport ke pantai → downwelling.','Benar: kiri dari utara = barat, menjauhi pantai.','Tidak menghasilkan transport menjauhi pantai.','Tidak sejajar pantai.','Tidak.'] },
{ id:'o03-07', lv:'m', q:'Gelombang stasioner di danau atau teluk akibat badai atau perubahan tekanan cepat disebut ...', opts:['swell','seiche','storm surge','tsunami','rip'], ans:1, hints:['Ada titik yang diam (simpul).'], why:['Swell merambat.','Benar.','Kenaikan muka laut oleh badai.','Gelombang panjang merambat.','Arus.'] },
{ id:'o03-08', lv:'h', q:'Gaya pasang Bulan lebih besar daripada Matahari walau massa Matahari jauh lebih besar, karena gaya pasang sebanding dengan ...', opts:['M/r','M/r²','M/r³','M·r','M²/r'], ans:2, hints:['Gaya pasang = selisih gravitasi antara dua sisi Bumi.'], why:['Tidak.','Itu gravitasi biasa (Matahari lebih kuat).','Benar.','Tidak.','Tidak.'] },
{ id:'o03-09', lv:'m', q:'Tipe gelombang pecah pada pantai sangat landai adalah ...', opts:['plunging','surging','spilling','collapsing','seiche'], ans:2, hints:['Buih putih bergulir panjang.'], why:['Lereng sedang.','Lereng sangat curam.','Benar.','Antara plunging & surging.','Bukan gelombang pecah.'] },
{ id:'o03-10', lv:'h', q:'Arus ke timur 3 m/s dan arus ke utara 4 m/s bekerja bersamaan. Kecepatan resultannya ...', opts:['1 m/s','5 m/s','7 m/s','12 m/s','3,5 m/s'], ans:1, hints:['Pythagoras.'], why:['Selisih.','Benar.','Jumlah skalar.','Hasil kali.','Rata-rata.'] },
{ id:'o03-11', lv:'e', q:'Kisaran pasang surut 3 m termasuk ...', opts:['mikrotidal','mesotidal','makrotidal','diurnal','neap'], ans:1, hints:['2–4 m.'], why:['< 2 m.','Benar.','> 4 m.','Itu tipe harian.','Itu fase bulanan.'] }
];
GUIDE[ID] = [
 { k:['gelombang','panjang gelombang','periode','dispersi','laut dalam','dangkal'], a:'C = L/T. Laut dalam (d > L/2): L₀ = gT²/2π ≈ 1,56T². Laut dangkal (d < L/20): C = √(gd). Masuk dangkal: C, L turun; H naik; T tetap.', alt:'Tsunami selalu “laut dangkal” karena L-nya ratusan km, lebih panjang dari kedalaman samudera.' },
 { k:['pecah','plunging','spilling','surging','breaker'], a:'Spilling = pantai landai (buih). Plunging = sedang (menggulung jadi tabung). Surging = curam (meluncur tanpa pecah). Collapsing = antara plunging & surging.', alt:'Makin curam pantai: spilling → plunging → collapsing → surging.' },
 { k:['pasang','surut','pasut','spring','neap','purnama','perbani'], a:'Spring (purnama/bulan baru, segaris) = kisaran besar. Neap (kuartir, siku-siku) = kecil. Bulan 2,2× Matahari (M/r³). Pasang terlambat ±50 menit/hari.', alt:'Spring tide bukan “musim semi”: dari kata springen (melompat).' },
 { k:['ekman','coriolis','upwelling','downwelling','transport'], a:'Arus permukaan 45°, transport netto 90° dari angin (kanan BBU, kiri BBS). Transport menjauhi pantai → upwelling.', alt:'Bayangkan setumpuk kartu yang didorong dari atas: tiap kartu berbelok sedikit lebih jauh.' },
 { k:['vektor','resultan','arah arus','adcp','currentmeter'], a:'Jumlahkan komponen: x = Σv cos θ (timur), y = Σv sin θ (utara). Diagonal: × 0,707. ADCP mengukur kecepatan & arah arus memakai efek Doppler.', alt:'Arus seperti tarik tambang ke banyak arah: yang menang adalah jumlah vektornya.' },
 { k:['termohalin','conveyor','rip','turbid','longshore','tsunami'], a:'Termohalin: air dingin & asin tenggelam di lintang tinggi. Arus lokal: longshore (sejajar pantai), rip (ke laut), turbid (sedimen di dasar), pasut (bolak-balik di muara).', alt:'Terseret arus rip? Berenang sejajar pantai dulu, jangan melawan.' }
];
OSKEXP[29] = { hints:['Kepanjangan ADCP: Acoustic Doppler Current Profiler.'], why:['Tinggi gelombang tidak diukur oleh “current profiler”.','Suhu diukur termometer/CTD.','Pasut diukur tide gauge.','Arah & kecepatan gelombang diukur wave buoy/radar.','Benar: profil kecepatan dan arah arus.'] };
OSKEXP[34] = { hints:['Uraikan ke komponen x (timur) dan y (utara).','Barat daya = (−0,707; −0,707); barat laut = (−0,707; +0,707).'], why:['Komponen utara-selatan tidak nol (−0,35Q).','Barat daya hanya salah satu arus; komponen barat jauh dominan.','Arus barat laut hanya 0,5Q, kalah dari komponen selatan arus barat daya.','Benar: x = −2,06Q, y = −0,35Q → barat, menyimpang ±10° ke selatan.','Komponen netto ke selatan, bukan utara.'] };
OSKEXP[35] = { hints:['Alat pasut harus diam di satu titik.'], why:['Kurang bujur.','Kunci resmi: X, Y, Z tetap.','Isinya sama dengan B (urutan berbeda); soal kurang baik.','Isinya sama dengan B (urutan berbeda); soal kurang baik.','Bujur ditulis dua kali, lintang tidak ada.'] };
OSKEXP[36] = { hints:['L₀ = gT²/2π; laut dangkal L = T√(gd).'], why:['Benar: L naik bila T naik (L ∝ T² di laut dalam, ∝ T di laut dangkal).','Terbalik.','Di laut dalam L tidak bergantung pada d.','Angin memperbesar gelombang, bukan sebaliknya.','L sebanding dengan g.'] };
OSKEXP[37] = { hints:['Beaufort 4.'], why:['Benar (identik dengan E).','Itu light breeze (Beaufort 2).','Itu gentle breeze (Beaufort 3).','Itu fresh breeze (Beaufort 5).','Benar juga: isinya sama persis dengan A.'] };
OSKEXP[39] = { hints:['Plunging = puncak menggulung membentuk tabung.'], why:['Benar: puncak menggulung ke depan.','Bukan plunging.','Bukan plunging.','Bukan plunging.','Bukan plunging.'] };
OSKEXP[41] = { hints:['“Laut dalam” → pakai L₀ = gT²/2π.','H₀, d, dan ρ tidak dipakai.'], why:['Salah faktor 10.','Salah rumus.','Tidak.','Benar: 9,8×64/6,283 ≈ 99,8 m.','Salah faktor 10.'] };
})();
