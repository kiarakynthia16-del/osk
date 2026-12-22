/* Chapter o02 – Sifat Air Laut. Sumber: Diktat Bagian 4 Bab 2 (+ sistem karbonat & pengasaman laut, SOFAR, hidrofon; di luar diktat). */
(function () {
const ID = 'o02';
const MUTE = '#8b95a5';
CONTENT[ID] = {
  intro: 'Air laut bukan sekadar “air asin”. Ia berlapis-lapis seperti kue lapis: hangat di atas, dingin dan berat di bawah, dengan batas tajam yang bisa memantulkan suara kapal selam. Di chapter ini kamu membongkar suhu, salinitas, densitas, cahaya, suara, dan kimia air laut.',
  oskNote: 'Ini chapter Oseanografi paling “padat soal”: OSK 2025 memuat 8 soal (no. 28, 30, 33, 38, 40, 46, 47, 50) tentang pembiasan, hidrofon, profil suhu-salinitas, kalor laten, ion bikarbonat, hitungan salinitas, dan pengasaman laut. Perhatikan: kunci resmi no. 33 dan 50 bermasalah (dibahas di bawah).',
  sections: [
  { id: 's1', title: '1. Suhu air laut', xp: 30, html: `
<p>Permukaan laut <b>mendapat panas</b> dari (1) radiasi Matahari, (2) konduksi dari atmosfer, (3) kondensasi uap air; dan <b>kehilangan panas</b> lewat (1) radiasi balik, (2) konduksi ke atmosfer, (3) <b>evaporasi</b>. Insolasi terbesar di ekuator dan berkurang ke kutub, sehingga suhu permukaan laut (SST) naik ke arah lintang rendah. Variasi harian disebabkan rotasi, variasi musiman disebabkan revolusi + kemiringan sumbu 23,5°.</p>
<table class="tbl"><tr><th>Zona vertikal suhu</th><th>Kedalaman (diktat)</th><th>Ciri</th></tr>
<tr><td><b>Lapisan campuran</b> (mixed layer)</td><td>50–200 m</td><td>homogen, diaduk angin & gelombang</td></tr>
<tr><td><b>Termoklin</b></td><td>200–1.000 m</td><td>suhu turun cepat terhadap kedalaman</td></tr>
<tr><td><b>Lapisan dalam</b></td><td>&gt; 1.000 m</td><td>dingin (±1–4 °C), hampir seragam</td></tr></table>
<p>Di lintang tinggi (kutub) permukaan sudah dingin sehingga <b>hampir tidak ada termoklin</b>. Di lintang sedang ada <b>termoklin musiman</b> saat musim panas.</p>
<div data-sim="lab" data-cfg="o02-prof"></div>
<div class="callout warn">🎯 <b>OSK 2025 no. 33</b>: kunci resmi A (“lapisan tercampur lintang rendah 10–15 °C”). Secara ilmiah ini <b>tidak tepat</b>: lapisan tercampur tropis umumnya <b>25–29 °C</b>. Pahami nilai yang benar; website ini tetap mencatat kunci resmi untuk simulasi skor.</div>
<div class="callout gold">🎯 <b>OSK 2025 no. 38</b>: profil dengan suhu permukaan tinggi (±25 °C), termoklin tajam di ratusan meter atas, dan salinitas maksimum di bawah permukaan (±100 m) adalah ciri <b>daerah tropis</b>.</div>`},
  { id: 's2', title: '2. Salinitas', xp: 30, html: `
<p>Salinitas = gram garam terlarut dalam 1.000 g air laut, dalam <b>‰ (permil)</b>. Ion utamanya Cl⁻, Na⁺, Mg²⁺, SO₄²⁻, Ca²⁺, K⁺. Proporsinya <b>konstan</b> di seluruh lautan (<b>ion konservatif</b>, prinsip Marcet-Dittmar) dan menyusun &gt; 99,8% zat terlarut; Na + Cl saja ±86%.</p>
<div class="formula">massa garam = (S / 1000) × massa air laut</div>
<p>99% air laut bersalinitas <b>33–37‰</b>, rata-rata <b>35‰</b>. Salinitas permukaan ditentukan oleh <b>evaporasi − presipitasi (E − P)</b>: maksimum di <b>subtropis</b> (±25° LU/LS, kering), lebih rendah di ekuator (hujan) dan kutub (es mencair). Faktor lain: pembekuan es (menaikkan S), pencairan es dan air sungai (menurunkan S).</p>
<p>Profil vertikal: <b>lapisan campuran</b> (seragam, 50–100 m) → <b>haloklin</b> (berubah cepat) → <b>lapisan dalam</b> (relatif seragam).</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 47</b>: 29‰ dalam 2.900 g → 29/1000 × 2.900 = <b>84,1 g</b>.</div>`},
  { id: 's3', title: '3. Densitas & kalor', xp: 30, html: `
<p>Densitas dikontrol <b>suhu, salinitas, tekanan</b>: naik bila S naik, tekanan naik, dan T turun. Profil densitas: lapisan permukaan (±100 m, densitas rendah seragam) → <b>piknoklin</b> (densitas naik cepat; biasanya berimpit dengan termoklin di lintang rendah) → lapisan dalam.</p>
<p>Stratifikasi <b>menghambat percampuran vertikal</b>. Di Atlantik utara dan sekitar Antartika, air permukaan menjadi lebih rapat dari air di bawahnya (didinginkan + garam tersisa saat es terbentuk), lalu tenggelam: inilah awal <b>sirkulasi termohalin</b>.</p>
<p><b>Perubahan fase</b> (data standar): kalor jenis es ±0,5 kal/g°C, air 1 kal/g°C; kalor lebur <b>80 kal/g</b>; kalor uap ±<b>540 kal/g</b>.</p>
<div class="formula">Q = m·c·ΔT (pemanasan) &nbsp;·&nbsp; Q = m·L (perubahan fase)</div>
<div data-sim="lab" data-cfg="o02-heat"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 40</b>: 1 g es −40 °C harus dipanaskan dulu ke 0 °C (0,5 × 40 = 20 kal), baru dilebur (80 kal). Total meleleh seluruhnya = 100 kal, jadi <b>membutuhkan lebih dari 80 kalori</b> (opsi D).</div>`},
  { id: 's4', title: '4. Suara & cahaya', xp: 30, html: `
<p><b>Suara</b> di laut merambat <b>1.400–1.570 m/s</b> (±4–5× di udara), makin cepat bila T, S, dan tekanan naik. Di luar diktat: kecepatan minimum di ±1.000 m (T sudah dingin, tekanan belum besar) membentuk <b>kanal SOFAR</b>; suara di kanal ini bisa merambat ribuan km.</p>
<table class="tbl"><tr><th>Alat</th><th>Fungsi</th></tr>
<tr><td><b>Hidrofon</b></td><td>“mikrofon bawah air”: mendeteksi/merekam gelombang suara di laut</td></tr>
<tr><td>Echo sounder / sonar</td><td>memancarkan pulsa suara, mengukur waktu pantul → kedalaman d = v·t/2</td></tr>
<tr><td>Hidrometer</td><td>mengukur densitas cairan</td></tr>
<tr><td>Currentmeter / ADCP</td><td>mengukur arus</td></tr></table>
<div class="callout gold">🎯 <b>OSK 2025 no. 30</b>: alat mendeteksi gelombang suara di laut = <b>hydrophone</b>.</div>
<p><b>Cahaya</b> hanya menembus lapisan atas. <b>Zona eufotik</b> = dari permukaan sampai kedalaman tersisa <b>1%</b> cahaya (tempat fotosintesis). Penetrasi bergantung pada (1) tutupan awan, (2) sudut datang sinar, (3) material tersuspensi, (4) kepadatan plankton.</p>
<p>Saat melihat dasar laut dari atas, cahaya dari dasar <b>dibiaskan</b> menjauhi garis normal ketika keluar dari air (n ≈ 1,33) ke udara, sehingga dasar tampak lebih dangkal: d′ ≈ d/n (untuk pandangan hampir tegak lurus).</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 28</b>: dasar laut tampak lebih dangkal → pembiasan → <b>Hukum Snellius</b>.</div>
<div data-sim="lab" data-cfg="o02-light"></div>
<p><b>Warna laut</b>: biru karena cahaya biru (λ pendek) paling mudah dihamburkan. Laut Hitam (sedimen dasar gelap), Laut Kuning (lumpur sungai), Laut Merah (alga merah), Laut Putih (membeku &gt; 200 hari/tahun). Biru gelap = dalam & jernih; coklat = banyak suspensi; biru muda jernih = dangkal (terumbu); merah/hijau/jingga = <b>blooming fitoplankton (red tide)</b>.</p>`},
  { id: 's5', title: '5. Kimia air laut', xp: 35, html: `
<table class="tbl"><tr><th>Kelompok</th><th>Konsentrasi</th><th>Unsur</th></tr>
<tr><td><b>Mayor</b></td><td>&gt; 100 ppm</td><td>Cl, Na, SO₄, Mg, Ca, K</td></tr>
<tr><td><b>Minor</b></td><td>1–100 ppm</td><td>Br, C, Sr, B, Si, F</td></tr>
<tr><td><b>Jejak</b> (trace)</td><td>&lt; 1 ppm</td><td>N, Li, Rb, P, I, Fe, Zn, Mo</td></tr></table>
<p>Garam laut terutama NaCl, MgCl₂, MgSO₄, CaSO₄, K₂SO₄. <b>Nutrien</b> = N dan P (sebagai nitrat NO₃⁻ dan fosfat PO₄³⁻) yang dibutuhkan fitoplankton; Si juga penting untuk diatom.</p>
<p><b>Gas terlarut</b>: N₂, O₂, CO₂ (+ He, Ne, Ar, Kr, Xe). Kelarutan gas <b>naik</b> bila suhu turun dan tekanan parsial naik, dan <b>turun</b> bila salinitas naik. Itulah sebabnya laut dingin kutub kaya O₂ dan CO₂.</p>
<p><b>Sistem karbonat</b> (di luar diktat, sering di OSN):</p>
<div class="formula">CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ ⇌ 2H⁺ + CO₃²⁻</div>
<p>Pada pH laut ±8,1, ±90% karbon anorganik terlarut berbentuk <b>bikarbonat HCO₃⁻</b>, ion utama <b>penyangga (buffer)</b> pH laut. CO₂ atmosfer naik → lebih banyak H₂CO₃ dan H⁺ → <b>pH turun</b> (pengasaman laut, sudah turun ±0,1 sejak era industri) → CO₃²⁻ berkurang → organisme bercangkang karbonat (koral, kerang, pteropoda) kesulitan membentuk cangkang.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 46</b>: ion penyangga utama sistem karbonat laut = <b>HCO₃⁻</b>.</div>
<div class="callout warn">🎯 <b>OSK 2025 no. 50</b>: kunci resmi A (“mengurangi asam karbonat dan mengurangi pH”) <b>keliru secara kimia</b>. Yang benar: CO₂ naik → <b>asam karbonat meningkat, pH turun</b> (opsi C). Di website ini A dan C sama-sama diberi skor.</div>
<div data-sim="sort" data-cfg="o02-chem"></div>
<ul class="summary"><li>Suhu: mixed layer → termoklin → lapisan dalam; kutub hampir tanpa termoklin.</li><li>S rata-rata 35‰; maksimum di subtropis (E − P besar); garam = S/1000 × massa.</li><li>Densitas naik bila T turun, S naik, tekanan naik → piknoklin menghambat percampuran.</li><li>Es −40 °C → cair: 20 + 80 = 100 kal/g.</li><li>Suara 1.400–1.570 m/s, dideteksi hidrofon. Dasar tampak dangkal karena pembiasan (Snellius).</li><li>HCO₃⁻ = buffer utama; CO₂ naik → pH turun.</li></ul>`}
  ],
  missions: [
    { id: 'm-lat', text: 'Bandingkan profil suhu-salinitas tropis, subtropis, dan kutub', xp: 15 },
    { id: 'm-sal', text: 'Hitung massa garam di tantangan profil', xp: 10 },
    { id: 'm-heat', text: 'Panaskan es sampai menjadi uap', xp: 15 },
    { id: 'm-heatc', text: 'Selesaikan tantangan kalor', xp: 10 },
    { id: 'm-light', text: 'Selesaikan tantangan cahaya/suara', xp: 10 },
    { id: 'm-chem', text: 'Skor ≥ 80% di permainan kimia air laut', xp: 15 }
  ]
};

/* profil T, S terhadap kedalaman z (m) per lintang */
function prof(m, z, ml) {
  const sig = (a, b, z0, w) => b + (a - b) / (1 + Math.exp((z - z0) / w));
  let T, S;
  if (m === 'tro') { T = z < ml ? 28 : 3 + 25 * Math.exp(-(z - ml) / 230); S = z < ml ? 34.6 : 34.6 + 0.9 * Math.exp(-(((z - ml - 60) / 70) ** 2)) - 0.4 * Math.exp(-(((z - 800) / 250) ** 2)); }
  else if (m === 'sub') { T = z < ml ? 23 : 3.5 + 19.5 * Math.exp(-(z - ml) / 320); S = z < ml ? 36.5 : 34.5 + 2 * Math.exp(-(z - ml) / 350); }
  else { T = z < ml ? -1.5 : -1.5 + 2 * (1 - Math.exp(-(z - ml) / 300)); S = z < ml ? 32.8 : sig(32.8, 34.7, ml + 80, 40); }
  T = Math.max(-1.8, T);
  const rho = 1000 + 26.9 + 0.78 * (S - 35) - 0.13 * (T - 10) - 0.004 * (T - 10) ** 2;
  return { T, S, rho };
}
SIMCFG['o02-prof'] = {
  title: 'Profil vertikal laut', sub: 'Pilih lintang dan kekuatan angin (tebal lapisan campuran)', w: 560, h: 320,
  modes: [['tro', 'Tropis'], ['sub', 'Subtropis'], ['kut', 'Kutub']],
  params: [{ k: 'ml', l: 'Tebal lapisan campuran (angin)', min: 20, max: 200, step: 10, v: 70, u: 'm', d: 0 }],
  draw(ctx, P, S, W, H, K) {
    const top = 34, bot = 300, zmax = 1500, Y = z => top + z / zmax * (bot - top);
    const pan = [{ k: 'T', l: 'Suhu (°C)', a: -2, b: 30, x: 50, c: '#ff8a65' }, { k: 'S', l: 'Salinitas (‰)', a: 32.5, b: 37, x: 220, c: '#7cb8ff' }, { k: 'rho', l: 'Densitas (kg/m³)', a: 1021, b: 1028.5, x: 390, c: '#9ccc65' }];
    for (const z of [0, 250, 500, 750, 1000, 1250, 1500]) { K.line(40, Y(z), W - 10, Y(z), '#222a36', 1); K.text(z, 36, Y(z) + 4, { al: 'right', size: 9, c: MUTE }); }
    K.text('kedalaman (m)', 6, 20, { al: 'left', size: 10, c: MUTE });
    for (const p of pan) {
      const X = v => p.x + (v - p.a) / (p.b - p.a) * 150; K.line(p.x, top, p.x, bot, '#4a5568', 1); K.text(p.l, p.x + 75, 20, { size: 11, b: 1, c: p.c });
      K.text(K.fmt(p.a, p.k === 'rho' ? 0 : 1), p.x + 2, bot + 14, { al: 'left', size: 9, c: MUTE }); K.text(K.fmt(p.b, p.k === 'rho' ? 0 : 1), p.x + 140, bot + 14, { al: 'right', size: 9, c: MUTE });
      ctx.strokeStyle = p.c; ctx.lineWidth = 2; ctx.beginPath(); for (let z = 0; z <= zmax; z += 10) { const v = prof(P.mode, z, P.ml)[p.k]; z ? ctx.lineTo(X(v), Y(z)) : ctx.moveTo(X(v), Y(z)); } ctx.stroke();
    }
    K.rect(40, top, W - 50, Y(P.ml) - top, 'rgba(124,184,255,0.08)'); K.text('lapisan campuran', W - 14, Y(P.ml) - 4, { al: 'right', size: 9, c: MUTE });
    let zt = 0, gm = 0; for (let z = 0; z < 1400; z += 10) { const g = prof(P.mode, z, P.ml).T - prof(P.mode, z + 10, P.ml).T; if (g > gm) { gm = g; zt = z; } }
    S.grad = gm * 100; S.zt = zt; if (gm > 0.05) { K.line(40, Y(zt), W - 10, Y(zt), '#ffd54a', 1, [4, 4]); K.text('termoklin (gradien terbesar)', W - 14, Y(zt) - 4, { al: 'right', size: 9, c: '#ffd54a' }); }
    const s0 = prof(P.mode, 0, P.ml); S.s0 = s0;
  },
  info(P, S) {
    const s0 = S.s0, f = (v, d) => v.toFixed(d).replace('.', ',');
    const base = `Permukaan: T ≈ ${f(s0.T, 1)} °C, S ≈ ${f(s0.S, 1)}‰, ρ ≈ ${f(s0.rho, 1)} kg/m³. `;
    if (P.mode === 'tro') return base + `Termoklin tajam (±${f(S.grad, 1)} °C per 100 m) di sekitar ${S.zt} m. Salinitas maksimum di bawah permukaan: air asin dari subtropis yang menyusup ke bawah air hujan tropis. Pola inilah yang ada di soal OSK no. 38.`;
    if (P.mode === 'sub') return base + 'Salinitas permukaan tertinggi (E − P besar, langit cerah, angin kering). Termoklin lebih dalam dan lebih landai daripada di tropis.';
    return base + 'Hampir tanpa termoklin: permukaan sudah sedingin air dalam. Densitas dikendalikan salinitas → yang tampak adalah haloklin (air permukaan tawar karena es mencair).';
  },
  missions: [{ id: 'm-lat', when: (P, S) => S.seen.size >= 3 }],
  challengeMission: 'm-sal',
  challenge() { const s = 28 + Math.round(Math.random() * 9), m = (5 + Math.round(Math.random() * 45)) * 100, g = s / 1000 * m;
    return { q: `Salinitas air laut di suatu tempat ${s}‰. Berapa gram garam terlarut dalam ${m.toLocaleString('id-ID')} g air laut?`, ans: g, unit: 'gram', tol: 0.01, sol: `${s}/1000 × ${m} = ${g.toFixed(1).replace('.', ',')} g.`, hint: '‰ berarti per seribu.' }; }
};

/* kurva pemanasan 1 g es */
function heatAt(Q, T0, m) {
  const q1 = m * 0.5 * (0 - T0), q2 = q1 + 80 * m, q3 = q2 + 100 * m, q4 = q3 + 540 * m;
  if (Q <= q1) return { T: T0 + Q / (0.5 * m), ph: 'es dipanaskan' };
  if (Q <= q2) return { T: 0, ph: 'es melebur (suhu tetap 0 °C)', fr: (Q - q1) / (80 * m) };
  if (Q <= q3) return { T: (Q - q2) / m, ph: 'air dipanaskan' };
  if (Q <= q4) return { T: 100, ph: 'air menguap (suhu tetap 100 °C)', fr: (Q - q3) / (540 * m) };
  return { T: 100 + (Q - q4) / (0.48 * m), ph: 'uap dipanaskan' };
}
SIMCFG['o02-heat'] = {
  title: 'Kurva pemanasan es', sub: 'Tambahkan kalor dan lihat suhu tertahan saat perubahan fase', w: 560, h: 290,
  params: [{ k: 'T0', l: 'Suhu awal es', min: -40, max: 0, step: 5, v: -40, u: '°C', d: 0 }, { k: 'Q', l: 'Kalor ditambahkan (1 g)', min: 0, max: 800, step: 5, v: 60, u: 'kal', d: 0 }],
  draw(ctx, P, S, W, H, K) {
    const pl = K.plot({ x: 60, y: 20, w: 470, h: 220, x0: 0, x1: 800, y0: -40, y1: 120, nx: 8, ny: 8, xd: 0, yd: 0, xl: 'kalor yang diberikan (kal)', yl: 'suhu (°C)' });
    pl.curve(q => heatAt(q, P.T0, 1).T, '#7cb8ff', 2, 400); pl.hline(0, MUTE); pl.hline(100, MUTE);
    const r = heatAt(P.Q, P.T0, 1); S.r = r; pl.dot(P.Q, Math.min(120, r.T), '#ffd54a');
    const q1 = 0.5 * -P.T0; K.text(`es: ${K.fmt(q1, 0)} kal`, pl.X(q1 / 2) + 4, pl.Y(-30), { size: 9, al: 'left', c: MUTE }); K.text('lebur 80 kal', pl.X(q1 + 40), pl.Y(0) - 6, { size: 9, c: MUTE }); K.text('uap 540 kal', pl.X(q1 + 180 + 270), pl.Y(100) - 6, { size: 9, c: MUTE });
  },
  info(P, S) { const r = S.r; return `<b>${r.ph}</b>. Suhu ≈ ${r.T.toFixed(1).replace('.', ',')} °C${r.fr != null ? ` · ${Math.round(r.fr * 100)}% sudah berubah fase` : ''}. Saat melebur/menguap, kalor dipakai memutus ikatan antarmolekul (kalor laten), bukan menaikkan suhu.`; },
  missions: [{ id: 'm-heat', when: (P, S) => S.r && S.r.T > 100 }],
  challengeMission: 'm-heatc',
  challenge() { const m = 1 + Math.round(Math.random() * 9), T0 = -5 * (1 + Math.round(Math.random() * 7)), T1 = 10 * Math.round(Math.random() * 6), Q = m * (0.5 * -T0 + 80 + T1);
    return { q: `Berapa kalor yang dibutuhkan untuk mengubah ${m} g es bersuhu ${T0} °C menjadi air bersuhu ${T1} °C? (c_es = 0,5; c_air = 1 kal/g°C; L_lebur = 80 kal/g)`, ans: Q, unit: 'kal', tol: 0.01, sol: `${m}×0,5×${-T0} + ${m}×80 + ${m}×1×${T1} = ${Q.toString().replace('.', ',')} kal.`, hint: 'Tiga tahap: panaskan es ke 0 °C, lebur, panaskan air.' }; }
};

SIMCFG['o02-light'] = {
  title: 'Cahaya & suara di laut', sub: 'Kedalaman semu akibat pembiasan dan zona eufotik', w: 560, h: 290,
  params: [{ k: 'd', l: 'Kedalaman sebenarnya', min: 2, max: 20, step: 1, v: 8, u: 'm', d: 0 }, { k: 'k', l: 'Kekeruhan (koef. atenuasi k)', min: 0.03, max: 0.6, step: 0.01, v: 0.06, u: '/m', d: 2 }],
  draw(ctx, P, S, W, H, K) {
    const n = 1.33, sy = 60, sc = 200 / 20, Y = d => sy + d * sc, da = P.d / n; S.da = da; S.ze = 4.6 / P.k;
    K.rect(0, 0, 280, sy, '#1a2a44'); K.rect(0, sy, 280, H - sy, '#165a8a'); K.rect(0, Y(P.d), 280, H - Y(P.d), '#c8b27a');
    K.poly([[60, sy - 18], [170, sy - 18], [155, sy + 2], [75, sy + 2]], '#8a5a3a'); K.rect(100, sy - 4, 30, 6, '#bde3ff'); K.circle(115, sy - 34, 8, '#ffcc80');
    const xr = 160, xe = 115; // sinar dari dasar ke mata
    const yS = sy; const xs = 125; K.line(xr, Y(P.d), xs, yS, '#ffd54a', 2); K.line(xs, yS, xe, sy - 30, '#ffd54a', 2);
    const tx = xs + (xe - xs) / (sy - 30 - yS) * (Y(da) - yS); K.line(xs, yS, tx, Y(da), '#ffd54a', 1, [4, 4]);
    K.circle(xr, Y(P.d), 4, '#ff7043'); K.circle(tx, Y(da), 4, 'none', '#ffd54a', 2);
    K.line(20, Y(da), 270, Y(da), '#ffd54a', 1, [2, 4]); K.text(`tampak ${K.fmt(da, 1)} m`, 270, Y(da) - 4, { al: 'right', size: 10, c: '#ffd54a' }); K.text(`sebenarnya ${P.d} m`, 270, Y(P.d) + 14, { al: 'right', size: 10, c: '#3a2a1a', b: 1 });
    // atenuasi cahaya
    const x0 = 330, top = 30, bot = 270, zmax = 120, Yz = z => top + z / zmax * (bot - top);
    for (let z = 0; z < zmax; z += 2) { const I = Math.exp(-P.k * z); K.rect(x0, Yz(z), 60, Yz(z + 2) - Yz(z) + 0.5, `rgba(255,230,120,${I.toFixed(3)})`); }
    K.rect(x0, top, 60, bot - top, null, '#4a5568');
    for (const z of [0, 30, 60, 90, 120]) K.text(z + ' m', x0 - 4, Yz(z) + 4, { al: 'right', size: 9, c: MUTE });
    const ze = Math.min(zmax, S.ze); K.line(x0 - 6, Yz(ze), x0 + 70, Yz(ze), '#9ccc65', 2); K.text(S.ze > zmax ? `1% cahaya di ${Math.round(S.ze)} m (di bawah grafik)` : `1% cahaya: ${Math.round(S.ze)} m`, x0 + 76, Yz(ze) + 4, { al: 'left', size: 10, c: '#9ccc65' });
    K.text('intensitas cahaya', x0 + 30, 20, { size: 10, c: MUTE }); K.text('zona eufotik', x0 + 76, Yz(ze / 2), { al: 'left', size: 10, c: '#ffe082' });
  },
  info(P, S) { return `Cahaya dari dasar dibiaskan menjauhi normal saat keluar dari air ke udara (Hukum Snellius), sehingga mata “menelusuri balik” sinar lurus dan dasar tampak di ${S.da.toFixed(1).replace('.', ',')} m (≈ d/1,33). Zona eufotik (sampai 1% cahaya) ≈ 4,6/k = ${Math.round(S.ze)} m: ${P.k < 0.1 ? 'perairan samudera jernih' : P.k < 0.3 ? 'perairan pantai' : 'perairan keruh (muara/plankton bloom)'}.`; },
  challengeMission: 'm-light',
  challenge() { const r = Math.random();
    if (r < 0.34) { const d = 3 + Math.round(Math.random() * 12); return { q: `Dasar laut sedalam ${d} m dilihat tegak lurus dari perahu kaca. Jika indeks bias air 1,33, berapa kedalaman yang tampak?`, ans: d / 1.33, unit: 'm', sol: `d′ = ${d}/1,33 ≈ ${(d / 1.33).toFixed(2).replace('.', ',')} m.`, hint: 'd′ = d/n.' }; }
    if (r < 0.67) { const t = (2 + Math.round(Math.random() * 60)) / 10, v = 1500; return { q: `Pulsa echo sounder kembali setelah ${t.toString().replace('.', ',')} s. Dengan kecepatan suara 1.500 m/s, berapa kedalaman laut?`, ans: v * t / 2, unit: 'm', sol: `d = v·t/2 = 1500 × ${t.toString().replace('.', ',')} / 2 = ${v * t / 2} m.`, hint: 'Suara menempuh jarak bolak-balik.' }; }
    const k = [0.04, 0.05, 0.1, 0.2, 0.46][Math.floor(Math.random() * 5)]; return { q: `Koefisien atenuasi cahaya suatu perairan k = ${k.toString().replace('.', ',')} /m. Perkirakan tebal zona eufotik (sampai 1% cahaya).`, ans: 4.6 / k, unit: 'm', tol: 0.05, sol: `I/I₀ = e^(−kz) = 0,01 → z = ln 100 / k ≈ 4,6/${k.toString().replace('.', ',')} ≈ ${Math.round(4.6 / k)} m.`, hint: 'ln 100 ≈ 4,6.' }; }
};
SIMCFG['o02-chem'] = { title: 'Mayor, minor, atau jejak?', mission: 'm-chem',
  bins: [{ k: 'ma', l: 'Mayor (>100 ppm)' }, { k: 'mi', l: 'Minor (1–100 ppm)' }, { k: 'tr', l: 'Jejak (<1 ppm)' }],
  items: [{ t: 'Klor (Cl)', b: 'ma' }, { t: 'Magnesium (Mg)', b: 'ma' }, { t: 'Sulfat (SO₄)', b: 'ma' }, { t: 'Kalium (K)', b: 'ma' }, { t: 'Brom (Br)', b: 'mi' }, { t: 'Stronsium (Sr)', b: 'mi' },
    { t: 'Boron (B)', b: 'mi' }, { t: 'Fluor (F)', b: 'mi' }, { t: 'Besi (Fe)', b: 'tr', why: 'Fe sangat sedikit sehingga sering membatasi pertumbuhan fitoplankton di laut terbuka.' }, { t: 'Fosfor (P)', b: 'tr' }, { t: 'Iodium (I)', b: 'tr' }, { t: 'Seng (Zn)', b: 'tr' }] };

BANK[ID] = [
{ id:'o02-01', lv:'e', q:'Salinitas rata-rata air laut adalah sekitar ...', opts:['3,5‰','25‰','35‰','45‰','350‰'], ans:2, hints:['99% air laut 33–37‰.'], why:['Itu 3,5 per seribu, terlalu kecil (3,5% = 35‰).','Terlalu kecil.','Benar.','Terlalu besar (Laut Merah ±40‰).','Tidak.'] },
{ id:'o02-02', lv:'e', q:'Lapisan air laut tempat suhu turun drastis terhadap kedalaman disebut ...', opts:['haloklin','termoklin','piknoklin','lapisan campuran','lapisan dalam'], ans:1, hints:['thermo = suhu.'], why:['Haloklin = salinitas.','Benar.','Piknoklin = densitas.','Homogen.','Hampir seragam.'] },
{ id:'o02-03', lv:'m', q:'Salinitas permukaan laut tertinggi di samudera terbuka dijumpai di sekitar ...', opts:['ekuator','lintang 20–30° (subtropis)','lintang 60°','kutub','muara sungai besar'], ans:1, hints:['Lihat E − P.'], why:['Hujan tinggi menurunkan S.','Benar: evaporasi > presipitasi.','Hujan & lebih dingin.','Es mencair.','Air tawar masuk.'] },
{ id:'o02-04', lv:'m', q:'Kelarutan gas O₂ di air laut akan meningkat apabila ...', opts:['suhu naik','salinitas naik','suhu turun','tekanan parsial turun','air makin keruh'], ans:2, hints:['Minuman bersoda dingin lebih “bergas”.'], why:['Terbalik.','Salinitas naik menurunkan kelarutan.','Benar.','Terbalik.','Tidak berhubungan langsung.'] },
{ id:'o02-05', lv:'m', q:'Echo sounder menerima pantulan setelah 4 s. Jika v = 1.500 m/s, kedalaman laut adalah ...', opts:['375 m','1.500 m','3.000 m','6.000 m','12.000 m'], ans:2, hints:['Jarak bolak-balik.'], why:['Salah.','Itu v × 1 s.','Benar: 1500×4/2.','Lupa dibagi 2.','Salah.'] },
{ id:'o02-06', lv:'m', q:'Ion yang proporsinya konstan di seluruh lautan disebut ion ...', opts:['nutrien','konservatif','non-konservatif','radioaktif','jejak'], ans:1, hints:['Prinsip proporsi konstan.'], why:['Nutrien berubah karena biologi.','Benar.','Kebalikannya.','Tidak.','Konsentrasi kecil, bukan soal proporsi.'] },
{ id:'o02-07', lv:'h', q:'Berapa kalor untuk melebur seluruh 5 g es bersuhu −20 °C menjadi air 0 °C? (c_es = 0,5 kal/g°C; L = 80 kal/g)', opts:['50 kal','400 kal','450 kal','500 kal','900 kal'], ans:2, hints:['5×0,5×20 + 5×80.'], why:['Hanya tahap pemanasan.','Hanya tahap lebur.','Benar: 50 + 400.','Salah hitung.','Salah.'] },
{ id:'o02-08', lv:'h', q:'Mengapa di perairan kutub hampir tidak dijumpai termoklin permanen?', opts:['air kutub sangat asin','suhu permukaan sudah hampir sama dinginnya dengan air dalam','tidak ada angin','ada arus panas dari dasar','cahaya Matahari 24 jam'], ans:1, hints:['Termoklin = beda suhu besar dalam jarak vertikal pendek.'], why:['Justru tawar di permukaan.','Benar.','Angin kuat.','Tidak.','Hanya musiman, tidak membuat termoklin permanen.'] },
{ id:'o02-09', lv:'h', q:'Kenaikan CO₂ atmosfer menyebabkan ion karbonat (CO₃²⁻) di laut ...', opts:['bertambah sehingga koral tumbuh cepat','berkurang karena H⁺ bereaksi dengan CO₃²⁻ membentuk HCO₃⁻','tetap','berubah menjadi CO','menguap'], ans:1, hints:['CO₂ + H₂O + CO₃²⁻ → 2HCO₃⁻.'], why:['Terbalik.','Benar: inilah ancaman bagi organisme bercangkang.','Berubah.','Tidak.','Tidak.'] },
{ id:'o02-10', lv:'e', q:'Zona eufotik adalah zona dari permukaan sampai kedalaman dengan cahaya tersisa ...', opts:['50%','10%','1%','0,1%','0%'], ans:2, hints:['Batas fotosintesis bersih.'], why:['Terlalu dangkal.','Terlalu dangkal.','Benar.','Masuk disfotik.','Afotik.'] },
{ id:'o02-11', lv:'m', q:'Laut tampak berwarna merah atau jingga yang muncul tiba-tiba biasanya menandakan ...', opts:['endapan besi','blooming fitoplankton (red tide)','air sangat dalam','pantulan langit senja saja','minyak tumpah'], ans:1, hints:['Ledakan populasi dalam waktu singkat.'], why:['Tidak tiba-tiba.','Benar.','Dalam = biru gelap.','Bukan fenomena laut.','Minyak berwarna pelangi/hitam.'] }
];
GUIDE[ID] = [
 { k:['termoklin','mixed layer','lapisan campuran','suhu','profil'], a:'Profil suhu: lapisan campuran (50–200 m, homogen karena angin) → termoklin (200–1.000 m, turun cepat) → lapisan dalam (±1–4 °C). Kutub hampir tanpa termoklin; tropis termoklin paling tajam.', alt:'Seperti minyak di atas air: lapisan hangat “mengapung” di atas air dingin, dan batasnya adalah termoklin.' },
 { k:['salinitas','permil','garam','haloklin'], a:'S = gram garam per 1.000 g air laut. Rata-rata 35‰. Naik oleh evaporasi dan pembekuan es; turun oleh hujan, sungai, dan es mencair. Massa garam = S/1000 × massa.', alt:'35‰ = 35 g garam dalam 1 liter-an air laut, kira-kira 7 sendok teh.' },
 { k:['densitas','piknoklin','massa jenis'], a:'Densitas naik bila T turun, S naik, tekanan naik. Piknoklin menghambat percampuran vertikal. Air rapat di kutub tenggelam → sirkulasi termohalin.', alt:'Air dingin & asin = “berat”, ia selalu ingin turun ke bawah.' },
 { k:['kalor','laten','lebur','es','uap'], a:'Q = mcΔT untuk pemanasan; Q = mL untuk fase. c_es 0,5, c_air 1 kal/g°C; L lebur 80, L uap 540 kal/g. Es −40 °C → cair perlu 20 + 80 = 100 kal/g.', alt:'Saat melebur, kalor “dibelanjakan” untuk memutus ikatan, jadi termometer tidak naik.' },
 { k:['suara','sonar','hidrofon','hydrophone','echo','sofar'], a:'Suara di laut 1.400–1.570 m/s, makin cepat bila T, S, P naik. Hidrofon mendeteksi suara; echo sounder d = v·t/2. Kanal SOFAR ±1.000 m.', alt:'Hidrofon = telinga di bawah air; echo sounder = berteriak lalu menunggu gema.' },
 { k:['cahaya','eufotik','snellius','bias','warna'], a:'Zona eufotik sampai 1% cahaya. Dasar tampak lebih dangkal karena pembiasan (Snellius): d′ ≈ d/1,33. Laut biru karena hamburan cahaya biru.', alt:'Seperti sedotan yang tampak “patah” di gelas air.' },
 { k:['karbonat','bikarbonat','ph','asam','co2','pengasaman','buffer'], a:'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ ⇌ 2H⁺ + CO₃²⁻. HCO₃⁻ (±90%) adalah buffer utama. CO₂ naik → H₂CO₃ naik → pH turun → CO₃²⁻ berkurang.', alt:'Laut seperti spons asam yang makin jenuh: makin banyak CO₂ diserap, makin asam.' }
];
OSKEXP[28] = { hints:['Dasar tampak dangkal = cahaya berbelok saat pindah medium.'], why:['Archimedes tentang gaya apung.','Gravitasi tidak berkaitan dengan penglihatan.','Pascal tentang tekanan dalam fluida tertutup.','Benar: pembiasan (Snellius), n₁ sin θ₁ = n₂ sin θ₂.','Darcy tentang aliran air tanah.'] };
OSKEXP[30] = { hints:['Alat “mendengar” di dalam air.'], why:['Soundmeter mengukur kebisingan di udara.','Hidrometer mengukur densitas.','Benar: hidrofon adalah mikrofon bawah air.','Hidrograf adalah grafik debit sungai.','Currentmeter mengukur arus.'] };
OSKEXP[33] = { hints:['Kunci resmi A. Ingat suhu permukaan tropis yang sebenarnya.'], why:['Kunci resmi. Catatan: secara ilmiah lapisan tercampur tropis ±25–29 °C, bukan 10–15 °C.','Lapisan tercampur lintang tinggi lebih dingin (±−2 sampai 5 °C).','Termoklin lintang sedang mencakup rentang lebih lebar (±20 → 5 °C).','Termoklin tropis mencakup ±25 → 5 °C, bukan hanya 5–10 °C.','1–5 °C adalah air dalam, bukan termoklin.'] };
OSKEXP[38] = { hints:['Perhatikan suhu permukaan (garis putus-putus) dan salinitas maksimum di bawah permukaan.'], why:['Di kutub suhu permukaan ±0 °C, bukan ±25 °C.','Ciri samudera tidak spesifik; yang menentukan adalah lintangnya.','Sama, bukan nama lintang.','Benar: suhu permukaan tinggi, termoklin tajam, S maksimum di bawah permukaan.','Subtropis: S maksimum tepat di permukaan, bukan di bawahnya.'] };
OSKEXP[40] = { hints:['Es −40 °C belum bisa langsung melebur.','Hitung: 0,5 × 40 + 80.'], why:['Mengabaikan kalor pemanasan dari −40 °C ke 0 °C.','Melebur menyerap, bukan melepas kalor.','Melebur menyerap, bukan melepas kalor.','Benar: perlu 20 + 80 = 100 kal > 80 kal.','“Mulai meleleh” hanya perlu 20 kal (sampai 0 °C); pernyataan ini tidak setepat D.'] };
OSKEXP[46] = { hints:['Bentuk karbon anorganik terlarut yang paling melimpah pada pH 8.'], why:['Sulfat ion mayor, tetapi bukan penyangga karbonat.','Benar: ±90% DIC berupa bikarbonat.','Mg²⁺ tidak membentuk sistem penyangga utama.','Fosfat adalah nutrien.','CO₃²⁻ bagian dari sistem, tetapi jauh lebih sedikit (±10%).'] };
OSKEXP[47] = { hints:['29 g per 1.000 g.'], why:['Salah hitung.','Salah hitung.','Salah hitung.','Benar: 29/1000 × 2.900 = 84,1 g.','Salah hitung.'] };
OSKEXP[50] = { hints:['Tulis reaksinya: CO₂ + H₂O → ?'], why:['Kunci resmi, tetapi keliru: asam karbonat justru bertambah.','Keliru dua-duanya.','Secara kimia ini yang benar: H₂CO₃ naik, pH turun (juga diberi skor di website).','pH tidak naik.','Ada dampak nyata (pengasaman laut).'] };
})();
