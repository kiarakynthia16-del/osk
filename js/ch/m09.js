/* Chapter m09 – Iklim. Sumber: Diktat Bagian 2 Bab 9. Tabel 2.6–2.10 di diktat berupa gambar yang tidak dapat dibaca otomatis; ambang Schmidt-Ferguson, Oldeman, dan Köppen di sini memakai nilai standar buku teks (ditandai). */
(function () {
const ID = 'm09';
CONTENT[ID] = {
  intro: 'Iklim adalah “karakter” suatu tempat yang terbentuk dari puluhan tahun cuaca. Dengan dua angka saja, suhu dan curah hujan bulanan, ilmuwan bisa menebak apakah tempat itu hutan hujan, gurun, atau tundra. Di chapter ini kamu menjadi mesin klasifikasi iklim.',
  oskNote: 'Ini chapter Meteorologi terberat kedua: <b>5 soal</b> OSK 2025 (no. 57, 58, 63, 69, 71), yaitu Köppen (2 soal), Mohr, climate variability vs change, dan kurva CO₂ Mauna Loa. Hafalkan kriteria klasifikasi!',
  sections: [
  { id: 's1', title: '1. Sistem iklim & pengendalinya', xp: 15, html: `
<p>Sistem iklim = interaksi <b>atmosfer, hidrosfer, kriosfer, litosfer, biosfer</b>. Pendorong eksternal: perubahan tektonik lempeng, orbit Bumi (siklus Milankovitch: eksentrisitas ±100 ribu tahun, kemiringan sumbu ±41 ribu tahun, presesi ±23 ribu tahun), dan keluaran energi Matahari.</p>
<p><b>Pengendali iklim</b>: intensitas radiasi menurut lintang, distribusi daratan-lautan, arus laut, pusat tekanan semi-permanen, ketinggian tempat, penghalang pegunungan, dan angin dominan. Skala: mikro (taman, gua), meso (lembah, kota), makro (provinsi, negara), global.</p>
<p>Klasifikasi tertua: Aristoteles membaginya menjadi <b>torrid</b> (0–23,5°), <b>temperate</b> (23,5–66,5°), dan <b>frigid</b> (66,5–90°).</p>`},
  { id: 's2', title: '2. Klasifikasi berbasis curah hujan (Indonesia)', xp: 30, html: `
<div class="callout info"><b>Catatan sumber.</b> Tabel 2.6–2.10 di diktat berbentuk gambar dan tidak bisa kubaca otomatis. Kriteria bulan di bawah berasal dari teks diktat, sedangkan ambang tipe (Q Schmidt-Ferguson, zona Oldeman) memakai nilai standar buku teks. <b>Cocokkan dengan tabel di diktatmu.</b></div>
<table class="tbl"><tr><th>Klasifikasi</th><th>Bulan basah (BB)</th><th>Bulan lembap (BL)</th><th>Bulan kering (BK)</th><th>Penentu tipe</th></tr>
<tr><td><b>Mohr</b></td><td>&gt; 100 mm</td><td>60–100 mm</td><td>&lt; 60 mm</td><td>jumlah BB & BK rata-rata per tahun (golongan I–V, dari basah ke sangat kering)</td></tr>
<tr><td><b>Schmidt-Ferguson</b></td><td>&gt; 100 mm</td><td>60–100 mm</td><td>&lt; 60 mm</td><td><b>Q = (rata-rata BK / rata-rata BB) × 100%</b></td></tr>
<tr><td><b>Oldeman</b> (untuk padi)</td><td>&gt; 200 mm</td><td>100–200 mm</td><td>&lt; 100 mm</td><td>jumlah BB <b>berturut-turut</b> (zona A–E) & BK berturut-turut (sub 1–4)</td></tr></table>
<p><b>Tipe Schmidt-Ferguson</b> (nilai standar): A Q &lt; 14,3% (sangat basah) · B 14,3–33,3 (basah) · C 33,3–60 (agak basah) · D 60–100 (sedang) · E 100–167 (agak kering) · F 167–300 (kering) · G 300–700 (sangat kering) · H &gt; 700 (luar biasa kering).</p>
<p><b>Zona Oldeman</b> (nilai standar): A &gt; 9 BB berturut-turut · B 7–9 · C 5–6 · D 3–4 · E &lt; 3; subzona 1 (&lt; 2 BK berturut-turut), 2 (2–3), 3 (4–6), 4 (&gt; 6).</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 58</b>: curah hujan 350 mm/bulan menurut Mohr termasuk <b>bulan basah</b> (&gt; 100 mm). Jebakan: opsi “sangat basah” bukan kategori bulan dalam Mohr.</div>
<div data-sim="lab" data-cfg="m09-sf"></div>`},
  { id: 's3', title: '3. Klasifikasi Köppen', xp: 35, html: `
<p>Köppen (1918, ahli botani) memakai suhu & curah hujan bulanan/tahunan untuk mencerminkan <b>vegetasi</b>.</p>
<table class="tbl"><tr><th>Huruf 1</th><th>Kriteria (standar)</th><th>Contoh</th></tr>
<tr><td><b>A</b> tropis</td><td>suhu bulan terdingin ≥ <b>18 °C</b></td><td>Af (hutan hujan, bulan terkering ≥ 60 mm), Am (monsun), Aw (sabana, kemarau jelas)</td></tr>
<tr><td><b>B</b> kering</td><td>presipitasi tahunan &lt; ambang (bergantung suhu): BW (gurun), BS (stepa); h = panas (T tahunan ≥ 18 °C), k = dingin</td><td>Sahara BWh, Gobi BWk</td></tr>
<tr><td><b>C</b> sedang</td><td>bulan terdingin −3 (atau 0) s.d. 18 °C, terpanas ≥ 10 °C</td><td>Cfa (subtropis lembap), Cfb (maritim pantai barat), Cs (Mediterania), Cw</td></tr>
<tr><td><b>D</b> kontinental</td><td>bulan terdingin &lt; −3 °C, terpanas ≥ 10 °C</td><td>Dfa/Dfb (kontinental lembap), Dfc/Dfd (subarktik/taiga)</td></tr>
<tr><td><b>E</b> kutub</td><td>bulan terpanas &lt; 10 °C</td><td>ET (tundra, 0–10 °C), EF (es abadi, &lt; 0 °C)</td></tr>
<tr><td><b>H</b> dataran tinggi</td><td>seperti E, tetapi karena ketinggian (≥ 1.500 m)</td><td>Puncak Jaya</td></tr></table>
<p>Huruf 2: <b>f</b> lembap sepanjang tahun, <b>s</b> musim panas kering, <b>w</b> musim dingin kering, <b>m</b> monsun. Huruf 3 (C/D): <b>a</b> musim panas terik (≥ 22 °C), <b>b</b> hangat, <b>c</b> sejuk, <b>d</b> musim dingin sangat dingin.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 57</b>: semua bulan &gt; 18 °C, hujan bulanan &gt; 60 mm, hutan hujan lebat = <b>iklim A</b> (Af).<br>🎯 <b>No. 63</b>: kelima pernyataan benar (Af tropis basah, BWh gurun panas, Cfb musim dingin ringan dan hujan merata, Dfc subarktik, BSk/BWk kering di lintang menengah) → <b>semua pernyataan benar</b>.</div>
<div data-sim="lab" data-cfg="m09-kop"></div>
<p><b>Thornthwaite</b> (1948): berbasis efisiensi suhu dan efektivitas presipitasi (keseimbangan hujan vs penguapan) untuk pertumbuhan tanaman.</p>`},
  { id: 's4', title: '4. Variabilitas vs perubahan iklim & CO₂', xp: 25, html: `
<ul><li><b>Variabilitas iklim</b>: fluktuasi di sekitar rata-rata pada skala bulan–dekade, umumnya alami dan berulang/siklus: ENSO, IOD, MJO, osilasi dekadal.</li>
<li><b>Perubahan iklim</b>: perubahan rata-rata/statistik iklim yang <b>bertahan lama</b> (dekade atau lebih). Menurut UNFCCC, istilah ini dikaitkan dengan aktivitas manusia; IPCC memakai definisi lebih luas (alami maupun antropogenik). Pemanasan global sejak abad ke-20 terutama disebabkan gas rumah kaca dari pembakaran bahan bakar fosil.</li></ul>
<div class="callout gold">🎯 <b>OSK 2025 no. 69</b>: kunci menyatakan perubahan iklim disebabkan aktivitas manusia, sedangkan variabilitas alami & siklus (definisi UNFCCC). <b>No. 71</b>: kurva Mauna Loa menunjukkan <b>kenaikan jangka panjang + pola musiman yang konsisten</b> (puncak sekitar Mei, terendah sekitar September–Oktober, karena fotosintesis musim panas BBU menyerap CO₂).</div>
<div data-sim="lab" data-cfg="m09-keel"></div>
<div data-sim="sort" data-cfg="m09-var"></div>
<ul class="summary"><li>Mohr & S-F: BB &gt; 100, BK &lt; 60 mm; S-F Q = BK/BB × 100%.</li><li>Oldeman: BB &gt; 200, BK &lt; 100 mm, berturut-turut.</li><li>Köppen: A ≥ 18 °C terdingin; B kering; C; D; E terpanas &lt; 10 °C.</li><li>Variabilitas = fluktuasi (ENSO); perubahan = tren jangka panjang.</li><li>Kurva Keeling: tren naik + siklus musiman.</li></ul>`}
  ],
  missions: [
    { id: 'm-sf', text: 'Hitung nilai Q Schmidt-Ferguson dengan benar', xp: 20 },
    { id: 'm-af', text: 'Buat iklim Af (hutan hujan tropis)', xp: 10 },
    { id: 'm-bwh', text: 'Buat iklim BWh (gurun panas)', xp: 10 },
    { id: 'm-et', text: 'Buat iklim ET (tundra)', xp: 10 },
    { id: 'm-keel', text: 'Pisahkan tren dan siklus musiman kurva CO₂', xp: 10 },
    { id: 'm-var', text: 'Skor ≥ 80% di permainan variabilitas vs perubahan', xp: 15 }
  ]
};
const sfType = Q => Q < 14.3 ? 'A (sangat basah)' : Q < 33.3 ? 'B (basah)' : Q < 60 ? 'C (agak basah)' : Q < 100 ? 'D (sedang)' : Q < 167 ? 'E (agak kering)' : Q < 300 ? 'F (kering)' : Q < 700 ? 'G (sangat kering)' : 'H (luar biasa kering)';
function station(S) { const dry = 1 + Math.floor(Math.random() * 7), peak = Math.random() * 12; S.rain = MONTHS.map((_, i) => { const c = Math.cos((i - peak) / 12 * 2 * Math.PI); return Math.max(5, Math.round(150 + 170 * c * (dry / 4) + (Math.random() - 0.5) * 60)); }); }
const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
SIMCFG['m09-sf'] = {
  title: 'Stasiun hujan Schmidt-Ferguson', sub: 'Klik grafik untuk stasiun baru', w: 560, h: 260,
  init(P, S) { station(S); }, click(P, x, y, S) { station(S); },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#0d1016'); const pl = K.plot({ x: 50, y: 14, w: 380, h: 200, x0: 0, x1: 12, y0: 0, y1: 500, yl: 'mm/bulan', xd: 0, yd: 0, nx: 1, ny: 5 });
    let bb = 0, bk = 0; S.rain.forEach((r, i) => { const c = r > 100 ? '#338ced' : r >= 60 ? '#00a888' : '#e76624'; if (r > 100) bb++; else if (r < 60) bk++; K.rect(pl.X(i) + 4, pl.Y(Math.min(r, 500)), 380 / 12 - 8, pl.Y(0) - pl.Y(Math.min(r, 500)), c); K.text(MONTHS[i], pl.X(i + 0.5), 242, { size: 10, c: K.C.mute }); });
    pl.hline(100, '#338ced'); pl.hline(60, '#e76624'); S.bb = bb; S.bk = bk; S.Q = bb ? bk / bb * 100 : Infinity;
    K.text('■ BB > 100', 445, 40, { al: 'left', size: 11, c: '#338ced' }); K.text('■ BL 60–100', 445, 58, { al: 'left', size: 11, c: '#00a888' }); K.text('■ BK < 60', 445, 76, { al: 'left', size: 11, c: '#e76624' });
    K.text(`BB = ${bb}, BK = ${bk}`, 445, 110, { al: 'left', b: 1 }); K.text(`Q = ${isFinite(S.Q) ? K.fmt(S.Q, 1) + '%' : '∞'}`, 445, 132, { al: 'left', b: 1 }); K.text('Tipe ' + (isFinite(S.Q) ? sfType(S.Q).split(' ')[0] : 'H'), 445, 154, { al: 'left', b: 1, c: '#f5c542' });
  },
  info(P, S) { return `Tipe Schmidt-Ferguson: <b>${isFinite(S.Q) ? sfType(S.Q) : 'H (luar biasa kering)'}</b>. Data sebenarnya memakai rata-rata BB dan BK selama ±30 tahun, bukan satu tahun.`; },
  challenge() { const bb = 3 + Math.floor(Math.random() * 7), bk = 1 + Math.floor(Math.random() * Math.min(6, 12 - bb)); const Q = bk / bb * 100;
    return { q: `Rata-rata 30 tahun suatu stasiun: ${bb} bulan basah dan ${bk} bulan kering per tahun. Berapa nilai Q Schmidt-Ferguson (%)?`, ans: Q, tol: 0.02, unit: '%', sol: `Q = ${bk}/${bb} × 100% = ${Q.toFixed(1).replace('.', ',')}% → tipe ${sfType(Q)}.`, hint: 'Q = BK/BB × 100%.' }; },
  challengeMission: 'm-sf'
};
function koppen(P) { const Tc = P.tc, Tw = Math.max(P.tw, P.tc), Pa = P.pa, Pd = P.pd, Ta = (Tc + Tw) / 2; const add = P.mode === 's' ? 0 : P.mode === 'w' ? 280 : 140; const th = 20 * Ta + add;
  if (Tw < 10) return Tw < 0 ? ['EF', 'es abadi'] : ['ET', 'tundra'];
  if (Pa < th) { const k = (Pa < th / 2 ? 'BW' : 'BS') + (Ta >= 18 ? 'h' : 'k'); return [k, Pa < th / 2 ? 'gurun' : 'stepa/semi-kering']; }
  if (Tc >= 18) { if (Pd >= 60) return ['Af', 'hutan hujan tropis']; if (Pd >= 100 - Pa / 25) return ['Am', 'tropis monsun']; return ['Aw', 'sabana (tropis basah-kering)']; }
  const s2 = P.mode === 's' ? 's' : P.mode === 'w' ? 'w' : 'f'; const s3 = Tc < -38 ? 'd' : Tw >= 22 ? 'a' : Tw >= 16 ? 'b' : 'c';
  const g = Tc > -3 ? 'C' : 'D'; const nm = { C: { s: 'Mediterania', w: 'sedang, musim dingin kering', f: s3 === 'a' ? 'subtropis lembap' : 'maritim pantai barat' }, D: { s: 'kontinental musim panas kering', w: 'kontinental musim dingin kering', f: s3 === 'a' || s3 === 'b' ? 'kontinental lembap' : 'subarktik (taiga)' } };
  return [g + s2 + s3, nm[g][s2]]; }
SIMCFG['m09-kop'] = {
  title: 'Mesin Köppen', sub: 'Atur iklim tempatmu; kriteria standar (disederhanakan)', w: 560, h: 220,
  modes: [['f', 'Hujan merata'], ['w', 'Kering saat musim dingin/kemarau'], ['s', 'Kering saat musim panas']],
  params: [{ k: 'tc', l: 'Suhu bulan terdingin', min: -45, max: 28, step: 1, v: 26, u: '°C', d: 0 }, { k: 'tw', l: 'Suhu bulan terpanas', min: -10, max: 38, step: 1, v: 28, u: '°C', d: 0 }, { k: 'pa', l: 'Hujan tahunan', min: 0, max: 4000, step: 50, v: 2600, u: 'mm', d: 0 }, { k: 'pd', l: 'Hujan bulan terkering', min: 0, max: 250, step: 5, v: 120, u: 'mm', d: 0 }],
  draw(ctx, P, S, W, H, K) {
    const [c, n] = koppen(P); S.k = c; const col = { A: '#1f9e4a', B: '#d9a441', C: '#5fb3e0', D: '#8a6ad1', E: '#d8e4ee' }[c[0]];
    K.rect(0, 0, W, H, '#0d1016'); K.rect(20, 20, 200, 180, col); K.text(c, 120, 115, { b: 1, size: 44, c: '#111' }); K.text(n, 120, 150, { size: 13, c: '#111' });
    const veg = { A: '🌴🌳🌿', B: '🌵🏜️', C: '🌳🍇🌾', D: '🌲🌲❄️', E: '🧊🐧' }[c[0]]; K.text(veg, 390, 100, { size: 40 });
    K.text('Vegetasi khas', 390, 150, { size: 12, c: K.C.mute });
  },
  info(P, S) { return P.tw < P.tc ? 'Suhu terpanas tidak boleh lebih kecil dari suhu terdingin (dianggap sama).' : 'Urutan pengecekan: E (terpanas < 10 °C) → B (hujan < ambang) → A (terdingin ≥ 18 °C) → C/D (terdingin di atas/di bawah −3 °C). Ambang kering B = 20·T̄ + (0/140/280) mm.'; },
  missions: [{ id: 'm-af', when: (P, S) => S.k === 'Af' }, { id: 'm-bwh', when: (P, S) => S.k === 'BWh' }, { id: 'm-et', when: (P, S) => S.k === 'ET' }]
};
SIMCFG['m09-keel'] = {
  title: 'Kurva CO₂ Mauna Loa (model)', sub: 'Tren jangka panjang + siklus musiman', w: 560, h: 260,
  modes: [['all', 'Data lengkap'], ['trend', 'Tren saja'], ['seas', 'Siklus musiman saja']],
  params: [{ k: 'zoom', l: 'Rentang tahun', min: 2, max: 66, step: 1, v: 66, u: 'tahun', d: 0 }],
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#0d1016'); const t0 = 2024 - P.zoom; const tr = t => 315 + 0.75 * (t - 1958) + 0.0128 * Math.pow(t - 1958, 2), se = t => 3.2 * Math.sin(2 * Math.PI * (t - 1958 + 0.15)) + 0.9 * Math.sin(4 * Math.PI * (t - 1958 + 0.3));
    const f = P.mode === 'trend' ? tr : P.mode === 'seas' ? se : t => tr(t) + se(t); const lo = P.mode === 'seas' ? -5 : Math.floor((tr(t0) - 5) / 10) * 10, hi = P.mode === 'seas' ? 5 : Math.ceil((tr(2024) + 5) / 10) * 10;
    const pl = K.plot({ x: 60, y: 14, w: 470, h: 200, x0: t0, x1: 2024, y0: lo, y1: hi, xl: 'tahun', yl: P.mode === 'seas' ? 'anomali (ppm)' : 'CO₂ (ppm)', xd: 0, yd: 0, ny: 4 });
    pl.curve(f, '#f5c542', 1.6, 900); if (P.mode !== 'seas') pl.curve(tr, '#ff6b6b', 1, 200);
  },
  info(P) { return P.mode === 'seas' ? 'Siklus tahunan ±6 ppm: CO₂ turun pada musim panas BBU (fotosintesis hutan belahan utara) dan naik pada musim dingin (respirasi/pembusukan). Polanya berulang konsisten setiap tahun.' : P.mode === 'trend' ? 'Tren naik dan makin cepat: ±0,8 ppm/tahun (1960-an) menjadi ±2,5 ppm/tahun (2020-an), terutama dari pembakaran bahan bakar fosil.' : 'Kurva “gigi gergaji” = tren naik jangka panjang + siklus musiman. (Model ilustratif, bukan data asli.)'; },
  missions: [{ id: 'm-keel', when: (P, S) => S.seen.has('trend') && S.seen.has('seas') }]
};
SIMCFG['m09-var'] = { title: 'Variabilitas atau perubahan iklim?', mission: 'm-var',
  bins: [{ k: 'var', l: 'Variabilitas iklim' }, { k: 'chg', l: 'Perubahan iklim' }, { k: 'no', l: 'Bukan keduanya (cuaca/bukan iklim)' }],
  items: [{ t: 'El Niño 2015 menyebabkan kemarau panjang di Indonesia', b: 'var' }, { t: 'Suhu rata-rata global naik ±1,2 °C sejak era praindustri', b: 'chg' }, { t: 'Dipole Mode Samudra Hindia (IOD)', b: 'var' },
    { t: 'Mencairnya gletser Puncak Jaya dalam beberapa dekade', b: 'chg' }, { t: 'Hujan deras di Bandung sore ini', b: 'no' }, { t: 'Madden-Julian Oscillation (MJO) 30–60 hari', b: 'var' }, { t: 'Kenaikan muka laut rata-rata ±3–4 mm/tahun', b: 'chg' }, { t: 'Pasang surut harian air laut', b: 'no' }] };

BANK[ID] = [
{ id:'m09-01', lv:'e', q:'Menurut Köppen, iklim dengan suhu bulan terdingin ≥ 18 °C termasuk iklim ...', opts:['A','B','C','D','E'], ans:0, hints:['Tropis.'], why:['Benar.','Ditentukan curah hujan.','−3 s.d. 18 °C.','< −3 °C.','Terpanas < 10 °C.'] },
{ id:'m09-02', lv:'e', q:'Menurut Mohr, bulan dengan curah hujan 75 mm termasuk ...', opts:['bulan basah','bulan lembap','bulan kering','bulan sangat basah','bulan sangat kering'], ans:1, hints:['60–100 mm.'], why:['> 100 mm.','Benar.','< 60 mm.','Tidak ada kategori.','Tidak ada kategori.'] },
{ id:'m09-03', lv:'e', q:'Klasifikasi iklim yang dibuat untuk kebutuhan tanaman padi adalah ...', opts:['Köppen','Oldeman','Mohr','Thornthwaite','Aristoteles'], ans:1, hints:['BB > 200 mm.'], why:['Vegetasi umum.','Benar.','Penguapan & hujan.','Tanaman umum.','Lintang.'] },
{ id:'m09-04', lv:'m', q:'Suatu daerah memiliki rata-rata 8 bulan basah dan 2 bulan kering. Nilai Q Schmidt-Ferguson dan tipenya ...', opts:['Q = 25%, tipe B','Q = 400%, tipe G','Q = 25%, tipe A','Q = 4%, tipe A','Q = 80%, tipe D'], ans:0, hints:['Q = BK/BB × 100%.'], why:['Benar.','Terbalik.','A jika < 14,3%.','Salah hitung.','Salah.'] },
{ id:'m09-05', lv:'m', q:'Iklim Cs (Mediterania) dicirikan oleh ...', opts:['musim panas kering, musim dingin basah','musim dingin kering','hujan merata','sangat dingin','selalu kering'], ans:0, hints:['s = summer dry.'], why:['Benar.','Itu Cw.','Itu Cf.','D/E.','B.'] },
{ id:'m09-06', lv:'m', q:'Iklim E dan H memiliki kriteria suhu serupa. Perbedaannya, H disebabkan oleh ...', opts:['lintang tinggi','ketinggian tempat (pegunungan tinggi)','arus laut dingin','gurun','monsun'], ans:1, hints:['Puncak Jaya.'], why:['Itu E.','Benar.','Tidak.','Tidak.','Tidak.'] },
{ id:'m09-07', lv:'m', q:'Contoh variabilitas iklim adalah ...', opts:['kenaikan suhu global sejak 1850','ENSO','kenaikan muka laut jangka panjang','pembakaran bahan bakar fosil','mencairnya es Arktik jangka panjang'], ans:1, hints:['Siklus 2–7 tahun.'], why:['Perubahan iklim.','Benar.','Perubahan iklim.','Penyebab, bukan fenomena iklim.','Perubahan iklim.'] },
{ id:'m09-08', lv:'h', q:'Kurva CO₂ Mauna Loa menurun setiap Mei–September terutama karena ...', opts:['berkurangnya kendaraan','fotosintesis vegetasi BBU pada musim panas','letusan gunung api berhenti','lautan melepas CO₂','El Niño'], ans:1, hints:['BBU memiliki daratan bervegetasi lebih luas.'], why:['Tidak signifikan.','Benar.','Tidak.','Laut menyerap, tidak memicu siklus ini.','Bukan musiman.'] },
{ id:'m09-09', lv:'h', q:'Daerah bersuhu bulan terdingin −10 °C, terpanas 15 °C, hujan merata 600 mm/tahun. Menurut Köppen termasuk ...', opts:['Cfb','Dfc','ET','BSk','Af'], ans:1, hints:['Terdingin < −3, terpanas 10–22, f.'], why:['Terdingin harus > −3.','Benar (subarktik/taiga).','Terpanas ≥ 10.','Hujan melebihi ambang kering.','Tidak.'] }
];
GUIDE[ID] = [
 { k:['mohr','bulan basah','bulan kering','bulan lembap'], a:'Mohr: BB > 100 mm, BL 60–100 mm, BK < 60 mm; golongan dari jumlah BB & BK.', alt:'Angka kunci: “60 dan 100”.' },
 { k:['schmidt','ferguson','q'], a:'Q = rata-rata BK / rata-rata BB × 100%. A < 14,3; B < 33,3; C < 60; D < 100; E < 167; F < 300; G < 700; H > 700 (nilai standar).', alt:'Q kecil = sedikit bulan kering = basah.' },
 { k:['oldeman','padi'], a:'Oldeman: BB > 200, BK < 100 mm; zona A–E dari BB berturut-turut, sub 1–4 dari BK berturut-turut.', alt:'Padi butuh 200 mm/bulan, jadi “basah” versi padi lebih ketat.' },
 { k:['koppen','köppen','af','aw','bwh','cfb','dfc','et'], a:'A: terdingin ≥ 18 °C (Af, Am, Aw); B: kering (BW, BS; h/k); C: terdingin −3…18 °C (Cf, Cs, Cw); D: terdingin < −3 °C; E: terpanas < 10 °C (ET, EF); H: pegunungan.', alt:'A–E dari ekuator ke kutub, kecuali B yang “menyelip” karena kering.' },
 { k:['variabilitas','perubahan iklim','climate change','enso','ipcc'], a:'Variabilitas: fluktuasi alami berulang (ENSO, IOD, MJO). Perubahan: tren jangka panjang (≥ dekade); UNFCCC mengaitkannya dengan manusia.', alt:'Variabilitas = naik-turun gelombang; perubahan = pasang naik yang menaikkan seluruh muka air.' },
 { k:['mauna loa','keeling','co2','karbon dioksida'], a:'Kurva Keeling: tren naik (±2,5 ppm/tahun kini) + siklus musiman ±6 ppm (fotosintesis BBU).', alt:'Bumi “bernapas”: menarik CO₂ di musim panas utara, menghembuskan di musim dingin.' },
 { k:['milankovitch','orbit','pengendali iklim'], a:'Milankovitch: eksentrisitas (100 rb th), obliquitas (41 rb th), presesi (23 rb th). Pengendali iklim: lintang, darat-laut, arus, tekanan, ketinggian, pegunungan.', alt:'Orbit Bumi seperti tombol pengatur termostat yang diputar sangat pelan.' }
];
OSKEXP[57] = { hints:['Kriteria iklim A Köppen?'], why:['Benar.','B = kering.','C = sedang.','D = kontinental dingin.','E = kutub.'] };
OSKEXP[58] = { hints:['Kriteria bulan menurut Mohr: > 100, 60–100, < 60 mm.'], why:['Bukan kategori bulan Mohr.','Kering < 60 mm.','Benar.','Bukan kategori bulan Mohr.','Bukan kategori bulan Mohr.'] };
OSKEXP[63] = { hints:['Periksa tiap pernyataan dengan arti huruf Köppen.'], why:['(iii) dan (v) juga benar.','(ii) dan (iv) juga benar.','(i) dan (iii) juga benar.','(i) dan (ii) juga benar.','Benar. Kelima pernyataan sesuai definisi Köppen dan peta.'] };
OSKEXP[69] = { hints:['Variabilitas: fluktuasi berulang. Perubahan: tren jangka panjang.'], why:['Terbalik dan salah skala waktu.','Benar menurut kunci (definisi UNFCCC). Catatan: IPCC menyebut perubahan iklim bisa juga alami.','Keduanya memengaruhi banyak variabel.','Berbeda.','Terbalik.'] };
OSKEXP[71] = { hints:['Perhatikan tren dan gerigi musiman pada grafik.'], why:['Ada variasi musiman.','Tidak tepat.','Variasi musiman teratur, bukan acak.','Benar.','Ada tren naik jelas.'] };
})();
