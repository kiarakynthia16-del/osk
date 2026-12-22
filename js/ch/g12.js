/* Chapter g12 – Geofisika. Sumber: Diktat Bagian 1 Bab 12 & bagian gempa Bab 11 (+ magnitudo-energi, anomali gravitasi; di luar diktat). */
(function () {
const ID = 'g12';
CONTENT[ID] = {
  intro: 'Bagaimana kita “melihat” bijih besi 200 m di bawah tanah, atau menemukan pusat gempa dalam hitungan menit? Geofisika memakai hukum fisika (gravitasi, magnet, listrik, gelombang) untuk memotret bawah permukaan tanpa menggali.',
  oskNote: 'Di OSK 2025 ada 2 soal: metode gravitasi (no. 21) dan fakta gempa (no. 22). Penentuan episenter dari selisih S–P dan hubungan magnitudo–energi sangat sering dihitung di OSP.',
  sections: [
  { id: 's1', title: '1. Metode pasif & aktif', xp: 20, html: `
<table class="tbl"><tr><th>Metode</th><th>Sifat fisik yang diukur</th><th>Kegunaan</th></tr>
<tr><td><b>Gravitasi</b> (pasif)</td><td>densitas</td><td>cekungan sedimen, intrusi, struktur kerak</td></tr>
<tr><td><b>Magnetik</b> (pasif)</td><td>suseptibilitas magnetik</td><td>bijih besi (magnetit), batuan beku, arkeologi</td></tr>
<tr><td>Radiometrik (pasif)</td><td>radioaktivitas (K, U, Th)</td><td>mineral radioaktif, pemetaan granit</td></tr>
<tr><td>Aliran panas, mikroseismik (pasif)</td><td>panas, getaran alami</td><td>panas bumi, pemantauan gempa</td></tr>
<tr><td><b>Seismik refleksi/refraksi</b> (aktif)</td><td>kecepatan & impedansi akustik (ρ·v)</td><td>minyak & gas, kedalaman lapisan</td></tr>
<tr><td><b>Geolistrik/resistivitas</b> (aktif)</td><td>resistivitas</td><td><b>air tanah</b>, intrusi air laut, longsor</td></tr>
<tr><td>Elektromagnetik, GPR (aktif)</td><td>konduktivitas, permitivitas</td><td>bijih logam, pipa, struktur dangkal</td></tr></table>
<div class="callout gold">🎯 <b>OSK 2025 no. 21</b>: pernyataan tidak tepat untuk metode gravitasi adalah “tidak terkait pasang surut”. Data gravitasi harus dikoreksi terhadap <b>pasang surut Bumi padat</b> (efek Bulan & Matahari, hingga ±0,3 mGal), drift alat, lintang, ketinggian (free-air), Bouguer, dan topografi.</div>
<p><b>Koreksi gravitasi</b>: g bertambah ke kutub (Bumi pepat + rotasi), berkurang dengan ketinggian (free-air −0,3086 mGal/m), bertambah oleh massa batuan di bawah titik ukur (Bouguer +0,0419·ρ mGal/m). Sisa setelah koreksi = <b>anomali Bouguer</b> yang mencerminkan variasi densitas.</p>
<div data-sim="lab" data-cfg="g12-grav"></div>`},
  { id: 's2', title: '2. Seismologi gempa: menentukan episenter', xp: 25, html: `
<p>Gelombang badan: <b>P</b> (longitudinal, tercepat, melalui padat/cair/gas) dan <b>S</b> (transversal, ±1,7× lebih lambat, hanya padat). Gelombang permukaan: <b>Love</b> (menyamping) dan <b>Rayleigh</b> (menggulung), paling lambat dan paling merusak.</p>
<div class="formula">d = Δt<sub>S−P</sub> · v<sub>P</sub>v<sub>S</sub> / (v<sub>P</sub> − v<sub>S</sub>) &nbsp;(rumus praktis: d ≈ 8 km × Δt detik)</div>
<p>Dengan <b>3 stasiun</b>, gambar lingkaran berjari-jari d di sekitar masing-masing. Titik potong ketiganya = episenter (<b>triangulasi</b>). Dua stasiun hanya memberi dua kemungkinan titik.</p>
<div data-sim="lab" data-cfg="g12-epi"></div>`},
  { id: 's3', title: '3. Magnitudo & energi', xp: 25, html: `
<ul><li><b>Richter (M<sub>L</sub>, 1935)</b>: dari <b>amplitudo maksimum</b> rekaman seismograf Wood-Anderson pada jarak tertentu: M<sub>L</sub> = log A − log A₀(δ). Tiap +1 → amplitudo ×10.</li>
<li><b>Magnitudo momen M<sub>w</sub></b>: dari momen seismik M₀ = μ·A·D (rigiditas × luas bidang sesar × pergeseran). Tidak “jenuh” untuk gempa besar, sehingga menjadi standar BMKG/USGS.</li>
<li>Energi: log E = 1,5 M + 4,8 (E dalam joule) → tiap +1 magnitudo, energi naik ±<b>31,6×</b>; +2 → <b>1.000×</b>.</li></ul>
<div class="callout gold">🎯 <b>OSK 2025 no. 22</b>: fakta yang salah adalah “skala Richter berdasarkan pengamatan gelombang P”. Richter memakai <b>amplitudo maksimum</b> rekaman (umumnya gelombang S/permukaan), bukan khusus gelombang P. Selisih S–P memang memberi jarak, dan gempa dalam memang khas zona subduksi.</div>
<p><b>Paleomagnetisme & geomagnet</b>: medan magnet Bumi dipol (dihasilkan geodinamo inti luar), berinklinasi 0° di ekuator magnet dan 90° di kutub magnet; deklinasi = sudut antara utara magnet dan utara geografis. Pita anomali magnet simetris di dasar samudera adalah bukti sea-floor spreading (lihat chapter Interior Bumi).</p>`},
  { id: 's4', title: '4. Seismik eksplorasi & geolistrik', xp: 15, html: `
<p><b>Seismik refleksi</b>: gelombang dipantulkan di batas lapisan yang impedansinya berbeda. Kedalaman = v·t/2 (waktu bolak-balik). <b>Refraksi</b>: memakai gelombang yang dibiaskan kritis (hukum Snell, sin i<sub>c</sub> = v₁/v₂, hanya jika v₂ &gt; v₁).</p>
<p><b>Resistivitas</b>: lempung & air asin → resistivitas rendah; pasir jenuh air tawar → sedang; batuan beku kering → tinggi. Konfigurasi Wenner/Schlumberger: makin lebar spasi elektroda → makin dalam penetrasi.</p>
<div data-sim="sort" data-cfg="g12-meth"></div>
<ul class="summary"><li>Gravitasi–densitas; magnetik–suseptibilitas; seismik–kecepatan/impedansi; geolistrik–resistivitas.</li><li>Koreksi gravitasi: lintang, free-air, Bouguer, medan, pasang surut, drift.</li><li>d ≈ 8·Δt(S−P); 3 stasiun untuk episenter.</li><li>+1 magnitudo = amplitudo ×10, energi ×31,6.</li></ul>`}
  ],
  missions: [
    { id: 'm-grav', text: 'Temukan bahwa benda lebih dalam menghasilkan anomali lebih lebar dan lebih lemah', xp: 15 },
    { id: 'm-epi', text: 'Temukan episenter dengan klik yang tepat (≤ 20 km)', xp: 25 },
    { id: 'm-mag', text: 'Jawab tantangan magnitudo-energi', xp: 15 },
    { id: 'm-meth', text: 'Skor ≥ 80% di permainan metode geofisika', xp: 15 }
  ]
};
SIMCFG['g12-grav'] = {
  title: 'Anomali gravitasi benda bulat', sub: 'Δg = G·ΔM·z / (x² + z²)^1,5', w: 560, h: 300,
  params: [{ k: 'z', l: 'Kedalaman pusat', min: 100, max: 1000, step: 20, v: 300, u: 'm', d: 0 }, { k: 'dr', l: 'Kontras densitas Δρ', min: -1, max: 2, step: 0.1, v: 1, u: 'g/cm³', d: 1 }, { k: 'r', l: 'Jari-jari benda', min: 50, max: 250, step: 10, v: 150, u: 'm', d: 0 }],
  init(P, S) { S.seenZ = { min: 1e9, max: 0 }; },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#0d1016'); const G = 6.674e-11; const M = 4 / 3 * Math.PI * Math.pow(P.r, 3) * P.dr * 1000; const g = x => G * M * P.z / Math.pow(x * x + P.z * P.z, 1.5) * 1e5; // mGal
    const pk = g(0); S.pk = pk; S.hw = 0.766 * P.z; S.seenZ.min = Math.min(S.seenZ.min, P.z); S.seenZ.max = Math.max(S.seenZ.max, P.z);
    const pl = K.plot({ x: 60, y: 14, w: 470, h: 120, x0: -1500, x1: 1500, y0: -3, y1: 6, xl: '', yl: 'Δg (mGal)', xd: 0, yd: 0, ny: 3 }); pl.curve(g, '#f5c542', 2.5); pl.hline(0, '#555', []);
    const Y0 = 170, sc = 120 / 1000; K.rect(60, Y0, 470, H - Y0, '#3a2c22'); K.text('jarak (m)', 300, 162, { size: 10, c: K.C.mute });
    K.circle(295, Y0 + P.z * sc, Math.max(3, P.r * sc), P.dr > 0 ? '#5a6b80' : '#c9b07a', '#fff', 1); K.text(P.dr > 0 ? 'massa berlebih (mis. bijih/intrusi)' : 'massa kurang (mis. rongga/garam)', 295, Y0 + P.z * sc - P.r * sc - 6, { size: 10 });
    for (let x = -1400; x <= 1400; x += 200) K.text('▼', pl.X(x), Y0 - 2, { size: 9, c: K.C.mute });
  },
  info(P, S) { return `Puncak anomali ${K5(S.pk)} mGal; setengah-lebar (half-width) ±${S.hw.toFixed(0)} m ≈ 0,77 × kedalaman. Jadi <b>lebar anomali memberi tahu kedalaman</b>, dan tandanya (+/−) memberi tahu apakah benda lebih padat atau lebih ringan dari sekitarnya.`; },
  missions: [{ id: 'm-grav', when: (P, S) => S.seenZ.max - S.seenZ.min >= 500 }]
};
function K5(v) { return v.toFixed(2).replace('.', ','); }
SIMCFG['g12-epi'] = {
  title: 'Triangulasi episenter', sub: 'Klik peta di titik yang kamu kira episenter', w: 560, h: 320,
  init(P, S) { this.newq(S); },
  newq(S) { S.ep = [140 + Math.random() * 280, 80 + Math.random() * 160]; S.st = [[60, 60], [500, 90], [270, 300]]; S.vp = 6.5; S.vs = 3.75; S.dt = S.st.map(s => Math.hypot(s[0] - S.ep[0], s[1] - S.ep[1]) * 2 / (S.vp * S.vs / (S.vp - S.vs))); S.guess = null; S.shown = 0; },
  click(P, x, y, S) { if (S.guess && S.err <= 20) { this.newq(S); return; } S.guess = [x, y]; },
  modes: [['0', 'Tanpa lingkaran'], ['1', '1 lingkaran'], ['2', '2 lingkaran'], ['3', '3 lingkaran']],
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#14201a'); for (let i = 0; i < 12; i++) K.line(0, i * 30, W, i * 30, '#1e2e24', 1); for (let i = 0; i < 20; i++) K.line(i * 30, 0, i * 30, H, '#1e2e24', 1);
    K.text('skala: 1 px = 2 km', 470, H - 8, { size: 10, c: K.C.mute });
    S.st.forEach((s, i) => { const d = S.dt[i] * (S.vp * S.vs / (S.vp - S.vs)) / 2; if (+P.mode > i) K.circle(s[0], s[1], d, null, ['#338ced', '#e76624', '#00a888'][i], 2); K.poly([[s[0], s[1] - 8], [s[0] - 7, s[1] + 5], [s[0] + 7, s[1] + 5]], ['#338ced', '#e76624', '#00a888'][i]); K.label(`St${i + 1}: Δt = ${S.dt[i].toFixed(1).replace('.', ',')} s`, s[0] + 10, s[1] - 6); });
    if (S.guess) { K.circle(S.guess[0], S.guess[1], 6, '#f5c542'); const err = Math.hypot(S.guess[0] - S.ep[0], S.guess[1] - S.ep[1]) * 2; S.err = err; if (err <= 20) { K.circle(S.ep[0], S.ep[1], 9, null, '#fff', 2); K.text('★ episenter', S.ep[0], S.ep[1] - 14, { b: 1 }); } }
  },
  info(P, S) { const k = S.vp * S.vs / (S.vp - S.vs); return `v<sub>P</sub> = ${String(S.vp).replace('.', ',')} km/s, v<sub>S</sub> = ${String(S.vs).replace('.', ',')} km/s → d = Δt × ${k.toFixed(2).replace('.', ',')} km. ` + (S.guess ? (S.err <= 20 ? `<b class="ok">Tepat!</b> Meleset hanya ${S.err.toFixed(0)} km. Klik peta sekali lagi untuk gempa baru.` : `Tebakanmu meleset ±${S.err.toFixed(0)} km. Tampilkan lingkaran untuk membantu.`) : 'Hitung jarak tiap stasiun, lalu klik titik potong lingkarannya.'); },
  missions: [{ id: 'm-epi', when: (P, S) => S.guess && S.err <= 20 }],
  challenge() { const a = 4 + Math.floor(Math.random() * 4), b = a + 1 + Math.floor(Math.random() * 2); const r = Math.pow(10, 1.5 * (b - a));
    return { q: `Berapa kali lebih besar energi gempa M ${b} dibanding gempa M ${a}?`, ans: r, tol: 0.06, unit: 'kali', sol: `10^(1,5 × ${b - a}) ≈ ${r.toFixed(0)}×.`, hint: 'log E = 1,5 M + konstanta.' }; },
  challengeMission: 'm-mag'
};
SIMCFG['g12-meth'] = { title: 'Pilih metode geofisika yang tepat', mission: 'm-meth',
  bins: [{ k: 'grav', l: 'Gravitasi' }, { k: 'mag', l: 'Magnetik' }, { k: 'seis', l: 'Seismik refleksi' }, { k: 'res', l: 'Geolistrik/resistivitas' }, { k: 'gpr', l: 'GPR' }],
  items: [{ t: 'Mencari lapisan akuifer air tawar dangkal di desa', b: 'res' }, { t: 'Mencari endapan bijih magnetit', b: 'mag' }, { t: 'Memetakan perangkap minyak pada kedalaman 3 km', b: 'seis' },
    { t: 'Memetakan cekungan sedimen yang lebih ringan dari batuan dasar', b: 'grav' }, { t: 'Mendeteksi pipa dan fondasi kuno di bawah jalan (< 5 m)', b: 'gpr' }, { t: 'Mendeteksi intrusi air laut di akuifer pantai Jakarta', b: 'res', why: 'Air asin sangat konduktif (resistivitas rendah).' },
    { t: 'Mendeteksi kubah garam (densitas rendah)', b: 'grav' }, { t: 'Pemetaan pita anomali dasar samudera', b: 'mag' }] };

BANK[ID] = [
{ id:'g12-01', lv:'e', q:'Metode geofisika yang mengukur variasi densitas batuan bawah permukaan adalah ...', opts:['magnetik','gravitasi','resistivitas','GPR','radiometrik'], ans:1, hints:['Massa → gaya tarik.'], why:['Suseptibilitas.','Benar.','Resistivitas listrik.','Gelombang radar.','Radioaktivitas.'] },
{ id:'g12-02', lv:'e', q:'Gelombang seismik yang tidak dapat merambat melalui zat cair adalah ...', opts:['P','S','Rayleigh','tsunami','suara'], ans:1, hints:['Gelombang geser.'], why:['P bisa.','Benar.','Gelombang permukaan, masih memerlukan medium padat di permukaan; tetapi yang klasik ditanyakan adalah S.','Bukan gelombang seismik badan.','Bukan.'] },
{ id:'g12-03', lv:'e', q:'Minimal jumlah stasiun seismik yang diperlukan untuk menentukan episenter dengan triangulasi adalah ...', opts:['1','2','3','4','5'], ans:2, hints:['Dua lingkaran berpotongan di dua titik.'], why:['Hanya jarak.','Dua kemungkinan.','Benar.','Lebih baik, tetapi minimum 3.','Tidak perlu.'] },
{ id:'g12-04', lv:'m', q:'Selisih waktu tiba S–P di sebuah stasiun 20 s, v_P = 8 km/s, v_S = 4,5 km/s. Jarak hiposenter ±', opts:['90 km','160 km','206 km','360 km','500 km'], ans:2, hints:['d = Δt·vP·vS/(vP − vS).'], why:['Tidak.','Itu 8 × 20 (rumus praktis untuk vP/vS berbeda).','Benar. 20 × 36/3,5 ≈ 206 km.','Tidak.','Tidak.'] },
{ id:'g12-05', lv:'m', q:'Gempa M 7 melepaskan energi sekitar berapa kali gempa M 5?', opts:['2×','20×','100×','1.000×','10.000×'], ans:3, hints:['+1 magnitudo ≈ 31,6× energi.'], why:['Tidak.','Tidak.','Itu perbandingan amplitudo (10²).','Benar. 31,6² ≈ 1.000.','Tidak.'] },
{ id:'g12-06', lv:'m', q:'Koreksi free-air pada metode gravitasi diperlukan karena ...', opts:['pengaruh pasang surut','perbedaan ketinggian titik ukur dari datum','massa batuan di bawah titik ukur','perbedaan lintang','drift alat'], ans:1, hints:['g berkurang dengan ketinggian.'], why:['Koreksi pasang surut terpisah.','Benar (−0,3086 mGal/m).','Itu koreksi Bouguer.','Itu koreksi lintang.','Itu koreksi drift.'] },
{ id:'g12-07', lv:'m', q:'Air tanah asin di akuifer pantai akan terdeteksi metode geolistrik sebagai zona ...', opts:['resistivitas sangat tinggi','resistivitas rendah','densitas tinggi','anomali magnet positif','kecepatan seismik tinggi'], ans:1, hints:['Ion terlarut menghantarkan listrik.'], why:['Kebalikannya.','Benar.','Bukan diukur geolistrik.','Tidak.','Tidak.'] },
{ id:'g12-08', lv:'h', q:'Anomali gravitasi dari benda bulat memiliki setengah-lebar (half-width) 380 m. Kedalaman pusat benda kira-kira ...', opts:['190 m','290 m','500 m','760 m','1.000 m'], ans:2, hints:['x½ ≈ 0,766 z.'], why:['Tidak.','Tidak.','Benar. z ≈ 380/0,766.','Tidak.','Tidak.'] },
{ id:'g12-09', lv:'h', q:'Dalam seismik refleksi, gelombang dari permukaan terpantul dari batas lapisan dan kembali setelah 1,2 s. Jika v = 2.500 m/s, kedalaman batas lapisan adalah ...', opts:['750 m','1.500 m','2.083 m','3.000 m','6.000 m'], ans:1, hints:['Waktu bolak-balik.'], why:['Tidak.','Benar. 2.500 × 1,2 / 2.','Tidak.','Itu v·t tanpa dibagi 2.','Tidak.'] },
{ id:'g12-10', lv:'h', q:'Mengapa Mw lebih disukai daripada M_L untuk gempa sangat besar (M > 8)?', opts:['M_L tidak memakai seismograf','M_L “jenuh” (saturasi), sehingga tidak bertambah walau gempa makin besar','Mw hanya untuk gempa kecil','Mw dihitung dari kerusakan','M_L memakai gelombang P'], ans:1, hints:['Amplitudo pada periode tertentu mencapai batas.'], why:['Memakai seismograf Wood-Anderson.','Benar. Mw dari momen seismik μAD tidak jenuh.','Untuk semua ukuran.','Itu intensitas.','Bukan alasan utama.'] }
];
GUIDE[ID] = [
 { k:['metode','gravitasi','magnetik','resistivitas','seismik','geolistrik','gpr'], a:'Gravitasi–densitas; magnetik–suseptibilitas; seismik–kecepatan/impedansi; geolistrik–resistivitas; GPR–sifat dielektrik. Pasif: gravitasi, magnetik, radiometrik, panas. Aktif: seismik buatan, geolistrik, EM, GPR.', alt:'Geofisikawan seperti dokter: gravitasi = timbangan, seismik = USG, geolistrik = tes kelistrikan tubuh.' },
 { k:['koreksi','free air','bouguer','pasang surut','lintang'], a:'Koreksi gravitasi: lintang, free-air (ketinggian), Bouguer (massa di bawah titik), medan, pasang surut Bumi, drift alat.', alt:'Sebelum membandingkan berat badan dua orang, kamu harus memastikan timbangannya dikalibrasi dan diletakkan di lantai yang sama.' },
 { k:['episenter','triangulasi','s-p','selisih'], a:'d = Δt·vP·vS/(vP−vS) ≈ 8 km × Δt. Gambar lingkaran dari 3 stasiun; titik potongnya episenter.', alt:'Seperti mendengar petir: makin lama jeda antara kilat dan guntur, makin jauh petirnya.' },
 { k:['magnitudo','energi','richter','mw','momen'], a:'Richter M_L dari amplitudo maksimum (log, +1 = ×10 amplitudo). Mw dari momen seismik μAD. Energi +1 M = ×31,6; +2 M = ×1.000.', alt:'Skala logaritmik seperti skala desibel suara.' },
 { k:['gelombang p','gelombang s','love','rayleigh'], a:'P: longitudinal, tercepat, padat/cair/gas. S: transversal, hanya padat. Love: menyamping; Rayleigh: menggulung; keduanya gelombang permukaan, paling merusak.', alt:'P seperti slinki yang didorong-tarik, S seperti tali yang digoyang ke samping.' },
 { k:['refleksi','refraksi','kedalaman','snell'], a:'Refleksi: kedalaman = v·t/2. Refraksi: sudut kritis sin ic = v1/v2 (v2 > v1).', alt:'Seperti gema: suara kembali setelah memantul dari tebing, jadi jaraknya setengah dari jarak total yang ditempuh.' }
];
OSKEXP[21] = { hints:['Apa saja yang memengaruhi bacaan gravimeter selain densitas batuan?'], why:['Benar (pernyataan tepat).','Benar: koreksi lintang.','Benar: inilah tujuan metode gravitasi.','Benar (pernyataan TIDAK tepat). Gaya pasang surut Bulan-Matahari mengubah g hingga ±0,3 mGal sehingga wajib dikoreksi.','Benar: metode non-invasif (tidak merusak/menggali).'] };
OSKEXP[22] = { hints:['Richter memakai amplitudo maksimum rekaman. Apakah itu selalu gelombang P?'], why:['Pernyataan dapat diterima (gempa dirasakan karena gelombang seismik merambat melalui batuan).','Benar (pernyataan SALAH). Richter (M_L) dihitung dari amplitudo maksimum pada seismograf Wood-Anderson, yang umumnya berasal dari gelombang S atau permukaan, bukan khusus gelombang P.','Pernyataan benar.','Pernyataan benar.','Pernyataan benar.'] };
})();
