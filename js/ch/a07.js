/* Chapter a07 – Matahari & Anggota Tata Surya. Sumber: Diktat Bagian 3 Bab 7 (+ ilmu keplanetan, skala ketinggian, statistik data, eksoplanet; di luar diktat). */
(function () {
const ID = 'a07';
const MUTE = '#8b95a5', f2 = (v, d) => (+v).toFixed(d == null ? 1 : d).replace('.', ',');
CONTENT[ID] = {
  intro: 'Tata surya adalah laboratorium geologi raksasa: gunung api es di Ceres, geyser di Enceladus, lembah sungai purba di Mars, dan rumah kaca neraka di Venus. Sebagai calon olimpian Kebumian, kamu akan memakai ilmu Bumi untuk membaca planet lain, seperti yang dituntut 13 soal OSK 2025 dari chapter ini.',
  oskNote: 'Chapter dengan soal terbanyak di blok Astronomi OSK 2025: 13 soal (no. 76, 84–89, 91, 94–98, 100). Kebanyakan soal penalaran ilmu keplanetan (bukan hafalan), plus statistik data, skala ketinggian atmosfer, dan pembentukan tata surya. Perhatikan: kunci no. 89 bermasalah (dibahas).',
  sections: [
  { id: 's1', title: '1. Matahari', xp: 35, html: `
<p>Energi Matahari berasal dari <b>fusi nuklir</b>: 4 inti hidrogen → 1 inti helium, defek massanya menjadi energi (E = mc²). Sebelum fusi menyala, protobintang bersinar dari <b>pengerutan gravitasi</b>.</p>
<table class="tbl"><tr><th>Lapisan</th><th>Ciri</th></tr>
<tr><td><b>Inti</b> (0–0,25 R☉)</td><td>fusi nuklir, ±15 juta K</td></tr><tr><td><b>Zona radiatif</b> (sampai 0,71 R☉)</td><td>energi merambat lewat radiasi</td></tr>
<tr><td><b>Zona konvektif</b></td><td>energi dibawa konveksi; tampak sebagai granulasi</td></tr><tr><td><b>Fotosfer</b></td><td>“permukaan” tampak, tebal ±400 km, ±5.800 K; tempat bintik Matahari</td></tr>
<tr><td><b>Kromosfer</b></td><td>±10.000 K, spikula; tampak saat gerhana total</td></tr><tr><td><b>Korona</b></td><td>jutaan K, sangat renggang, membentang jutaan km → <b>angin Matahari</b></td></tr></table>
<p><b>Aktivitas Matahari</b>: <b>bintik Matahari</b> (1.000–1.500 K lebih dingin, tampak gelap; jumlahnya bersiklus ±<b>11 tahun</b>; geraknya menunjukkan rotasi <b>diferensial</b>), busur korona, filamen/prominensa, plage, <b>flare</b>, dan <b>CME</b> (lontaran massa korona, sampai ke Bumi dalam beberapa hari dan memicu badai geomagnet & aurora).</p>
<div data-sim="lab" data-cfg="a07-sun"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 86</b>: saat aktivitas maksimum, UV dan partikel bermuatan meningkatkan <b>ionisasi di ionosfer</b> (gangguan komunikasi radio & GPS).</div>`},
  { id: 's2', title: '2. Statistik data pengamatan', xp: 25, html: `
<p class="mute">Di luar diktat, tetapi muncul di OSK 2025 no. 76 dan 84.</p>
<p>Untuk data berdistribusi normal: ±68% data dalam 1σ, ±95% dalam 2σ, ±99,7% dalam 3σ dari rata-rata. Nilai baku <b>z = (x − x̄)/σ</b>. Nilai dengan |z| &gt; 3 biasanya disebut <b>outlier</b>; ilmuwan memeriksanya (galat alat? peristiwa nyata?) sebelum memutuskan.</p>
<div data-sim="lab" data-cfg="a07-stat"></div>
<div class="callout warn">🎯 <b>OSK 2025 no. 76</b>: z = (1.330 − 1.361)/7 ≈ <b>−4,4</b>. Kunci resmi <b>A</b> (outlier, dihapus). Opsi C (“lebih dari 2σ di bawah rata-rata, tetapi masih mungkin valid”) juga benar secara faktual dan lebih hati-hati secara ilmiah. Untuk skor OSK ikuti kunci; untuk OSP, jelaskan alasanmu.</div>
<div class="callout gold">🎯 <b>OSK 2025 no. 84</b>: korelasi log(massa)–log(jarak) kuat untuk planet dalam tetapi tidak untuk planet luar → ada <b>perbedaan mekanisme pembentukan dominan</b> (akresi batuan di dalam garis salju vs akresi inti es + penangkapan gas di luar).</div>`},
  { id: 's3', title: '3. Pembentukan tata surya', xp: 30, html: `
<p><b>Hipotesis nebula</b> (Kant 1755, Laplace 1796; diktat menulis “1976”, itu salah ketik): awan gas-debu runtuh karena gravitasi, berputar makin cepat (kekekalan momentum sudut), memipih menjadi <b>cakram protoplanet</b>, dan pusatnya menjadi Matahari.</p>
<p>Model modern (di luar diktat): debu → <b>planetesimal</b> → <b>protoplanet</b>. Di dalam <b>garis salju</b> (±3–5 SA) hanya batuan & logam yang memadat → planet <b>terestrial</b> kecil. Di luarnya es ikut memadat → inti besar yang menangkap gas → planet <b>Jovian</b>.</p>
<div data-sim="order" data-cfg="a07-form"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 85</b>: <b>Hot Jupiter</b> dijelaskan dengan <b>migrasi planet</b>: raksasa gas terbentuk jauh lalu bergeser mendekati bintang lewat interaksi dengan cakram dan gaya pasang surut (opsi A paling rasional).</div>`},
  { id: 's4', title: '4. Planet-planet', xp: 40, html: `
<p>8 planet: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus. <b>Planet kerdil</b> (IAU 2006): resmi Ceres, Pluto, Eris, Haumea, Makemake. Diktat juga menyebut Sedna; Sedna kandidat, belum diakui resmi. Pluto kadang lebih dekat ke Matahari daripada Neptunus karena orbitnya bersilangan.</p>
<table class="tbl"><tr><th>Pengelompokan</th><th>Anggota</th></tr>
<tr><td>Planet dalam / luar (terhadap sabuk asteroid)</td><td>Me, V, B, Ma / J, S, U, N</td></tr>
<tr><td>Inferior / superior (terhadap orbit Bumi)</td><td>Me, V / Ma – N</td></tr>
<tr><td>Terestrial (batuan) / Jovian (gas & es)</td><td>Me, V, B, Ma / J, S, U, N</td></tr></table>
<ul><li><b>Merkurius</b>: e &gt; 0,2; siang ±430 °C (diktat 500 °C), malam −180 °C karena hampir tanpa atmosfer.</li>
<li><b>Venus</b>: “bintang Kejora”; atmosfer 96% CO₂, tekanan ±92 bar, ±465 °C (rumah kaca ekstrem); rotasi 243 hari, <b>retrograd</b>. Rotasi sangat lambat → dinamo lemah → <b>medan magnet sangat lemah</b>.</li>
<li><b>Bumi</b>: e = 0,0167; perihelion 147,1 juta km, aphelion 152,1 juta km; albedo ±0,30 (diktat 0,35, nilai lama); pepat (R_ekuator 6.378, R_kutub 6.356 km).</li>
<li><b>Mars</b>: merah oleh oksida besi; tudung es kutub (es air + CO₂); Olympus Mons; satelit Phobos & Deimos (tidak bulat karena kecil).</li>
<li><b>Jupiter</b>: terbesar; H 90%, He 10%; Bintik Merah Besar; rotasi ±10 jam; 4 satelit Galileo (Io, Europa, Ganymede, Callisto).</li>
<li><b>Saturnus</b>: ρ = 0,7 g/cm³ (bisa mengapung di air); cincin batu & es; Titan beratmosfer tebal.</li>
<li><b>Uranus</b>: biru karena metana menyerap merah; sumbu miring ±98° (“menggelinding”); <b>rotasinya</b> retrograd, orbitnya tidak (diktat menulis “bergerak secara retrograde”).</li>
<li><b>Neptunus</b>: Bintik Gelap Besar; Triton (orbit retrograd).</li></ul>
<div data-sim="sort" data-cfg="a07-planet"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 88</b>: medan magnet Venus lemah karena <b>rotasinya sangat lambat</b> (D).</div>`},
  { id: 's5', title: '5. Atmosfer planet & skala ketinggian', xp: 35, html: `
<p class="mute">Di luar diktat.</p>
<div class="formula">H = RT / (M g) &nbsp;·&nbsp; p(z) = p₀ e^(−z/H) &nbsp;·&nbsp; laju susut adiabatik kering Γ = g / c_p</div>
<p>R = 8,314 J/mol·K; M dalam kg/mol. Atmosfer Bumi H ≈ 8 km.</p>
<div data-sim="lab" data-cfg="a07-H"></div>
<div class="callout warn">🎯 <b>OSK 2025 no. 89</b>: H = 8,314 × 210 / (0,044 × 3,7) ≈ <b>10,7 km ≈ 11 km (B)</b>. Kunci resmi tertulis A (6 km), yang tidak sesuai rumus. Di website ini A dan B sama-sama diberi skor.</div>
<div class="callout gold">🎯 <b>OSK 2025 no. 87</b>: Venus: tekanan permukaan ±92 bar; Γ = g/c_p ≈ 8,9/1.100 ≈ 8 K/km, lebih kecil daripada Bumi (9,8 K/km) karena c_p CO₂ besar → opsi A.</div>`},
  { id: 's6', title: '6. Benda kecil & geologi keplanetan', xp: 40, html: `
<ul><li><b>Komet</b>: e 0,5 sampai ±1; inti ±10 km dikelilingi koma; ekor menjauhi Matahari. Periode pendek (&lt; 200 th, mis. Halley 76 th) dan panjang (&gt; 200 th).</li>
<li><b>Meteoroid → meteor</b> (pijaran di ketinggian 80–110 km) → <b>meteorit</b> bila sampai ke tanah. <b>Hujan meteor</b> (Perseid, Leonid, Geminid, Quadrantid) terjadi saat Bumi melintasi jalur sisa komet.</li></ul>
<table class="tbl"><tr><th>Fenomena</th><th>Penjelasan</th><th>OSK 2025</th></tr>
<tr><td>Permukaan es CO₂ mencapai suhu sublimasi</td><td>gas tersembur → <b>fitur kriovulkanik / geyser gas</b> (seperti di tudung kutub Mars)</td><td>no. 91</td></tr>
<tr><td>O₂ bebas + CH₄ stabil bersamaan</td><td>keduanya saling bereaksi, jadi harus terus diisi ulang → <b>indikasi aktivitas biologis</b> (ketidakseimbangan kimia)</td><td>no. 94</td></tr>
<tr><td>Ahuna Mons di Ceres (kriovulkanisme)</td><td>model harus memuat <b>peluruhan radioaktif, konduktivitas panas, viskositas larutan garam</b></td><td>no. 95</td></tr>
<tr><td>Utopia Planitia & Kawah Gusev (Mars)</td><td>Utopia: es di bawah permukaan; Gusev: jejak sungai/danau purba</td><td>no. 96</td></tr>
<tr><td>Dataran rendah Mars sebagai target</td><td>menjadi <b>tangkapan aliran air & sedimen</b> → lingkungan mikroba</td><td>no. 97</td></tr>
<tr><td>Semburan Enceladus</td><td>sampling di <b>“tiger stripes”</b> kutub selatan: aktif & es tipis</td><td>no. 98</td></tr>
<tr><td>Batuan berlapis Yellowknife Bay (Gale)</td><td>prinsip geologi (Bab Stratigrafi!): lapisan halus berulang → <b>sedimentasi di danau purba</b></td><td>no. 100</td></tr></table>
<div data-sim="sort" data-cfg="a07-energy"></div>
<ul class="summary"><li>Fusi H → He; inti → radiatif → konvektif → fotosfer → kromosfer → korona.</li><li>Bintik Matahari siklus 11 tahun; aktivitas maksimum → ionisasi ionosfer naik.</li><li>z = (x − x̄)/σ; |z| &gt; 3 = outlier (periksa, jangan langsung hapus).</li><li>Garis salju memisahkan terestrial & Jovian; Hot Jupiter = migrasi.</li><li>H = RT/(Mg); Mars H ≈ 11 km.</li><li>Pakai prinsip geologi Bumi untuk planet lain.</li></ul>`}
  ],
  missions: [
    { id: 'm-sun', text: 'Jelajahi semua lapisan Matahari', xp: 15 },
    { id: 'm-z', text: 'Selesaikan tantangan statistik', xp: 10 },
    { id: 'm-form', text: 'Urutkan pembentukan tata surya', xp: 10 },
    { id: 'm-pl', text: 'Skor ≥ 80% di permainan klasifikasi benda tata surya', xp: 10 },
    { id: 'm-H', text: 'Bandingkan skala ketinggian 4 atmosfer', xp: 15 },
    { id: 'm-Hc', text: 'Selesaikan tantangan skala ketinggian', xp: 15 },
    { id: 'm-en', text: 'Skor ≥ 80% di permainan sumber energi geologi', xp: 15 }
  ]
};

const LAY = [[0.25, 'Inti', '±15 juta K · fusi 4H → He', '#fff59d'], [0.71, 'Zona radiatif', '±7 → 2 juta K · energi merambat lewat radiasi (ratusan ribu tahun)', '#ffcc80'], [1, 'Zona konvektif', '±2 juta → 5.800 K · gelembung gas panas naik-turun', '#ffa726'],
  [1.0006, 'Fotosfer', '±5.800 K · tebal ±400 km · bintik Matahari', '#ff9800'], [1.003, 'Kromosfer', '±10.000 K · spikula, tampak merah saat gerhana total', '#ef5350'], [4, 'Korona', '1–3 juta K · sangat renggang → angin Matahari', '#b0bec5']];
SIMCFG['a07-sun'] = {
  title: 'Menyelam ke Matahari', sub: 'Geser jarak dari pusat (radius Matahari R☉; skala tidak linear di dekat permukaan)', w: 560, h: 260,
  params: [{ k: 'x', l: 'Posisi', min: 0, max: 100, step: 1, v: 10, fmt: v => { const r = v <= 80 ? v / 80 : 1 + (v - 80) / 20 * 3; return f2(r, r < 1.01 ? 3 : 2) + ' R☉'; } }],
  init(P, S) { S.vis = new Set(); },
  draw(ctx, P, S, W, H, K) {
    const r = P.x <= 80 ? P.x / 80 : 1 + (P.x - 80) / 20 * 3, R = 100, cx = 150, cy = 130; K.rect(0, 0, W, H, '#05070d');
    K.circle(cx, cy, R * 1.8, 'rgba(176,190,197,0.12)'); K.circle(cx, cy, R * 1.05, 'rgba(239,83,80,0.4)'); K.circle(cx, cy, R, '#ffa726'); K.circle(cx, cy, R * 0.71, '#ffcc80'); K.circle(cx, cy, R * 0.25, '#fff59d');
    for (let i = 0; i < 5; i++) { const a = i * 1.3; K.circle(cx + R * 0.86 * Math.cos(a), cy + R * 0.86 * Math.sin(a), 6, 'rgba(255,255,255,0.15)'); }
    const pr = r <= 1 ? r * R : R + (r - 1) / 3 * 80; K.circle(cx + pr, cy, 5, '#7cb8ff', '#000'); K.line(cx, cy, cx + pr, cy, '#7cb8ff', 1, [3, 3]);
    let L = LAY.find(l => r <= l[0]) || LAY[5]; if (r > 1 && r <= 1.0006) L = LAY[3]; S.L = L; S.vis.add(L[1]);
    K.text(L[1], 300, 80, { al: 'left', b: 1, size: 16, c: L[3] }); K.text(L[2], 300, 108, { al: 'left', size: 11 });
  },
  info(P, S) { return S.L[1] === 'Korona' ? 'Mengapa korona (jutaan K) lebih panas daripada fotosfer (5.800 K)? Itu masih menjadi misteri pemanasan korona; diduga energi medan magnet dilepaskan lewat gelombang dan “nanoflare”.' : S.L[1] === 'Inti' ? 'Tekanan dan suhu cukup tinggi untuk mengalahkan tolakan listrik antarproton sehingga fusi terjadi.' : 'Klik/geser terus ke luar sampai korona.'; },
  missions: [{ id: 'm-sun', when: (P, S) => S.vis.size >= 6 }]
};

SIMCFG['a07-stat'] = {
  title: 'Apakah data ini aneh?', sub: 'Distribusi normal intensitas Matahari harian (rata-rata 1.361 W/m²)', w: 560, h: 250,
  params: [{ k: 's', l: 'Simpangan baku σ', min: 2, max: 20, step: 1, v: 7, u: 'W/m²', d: 0 }, { k: 'x', l: 'Nilai terukur', min: 1300, max: 1420, step: 1, v: 1330, u: 'W/m²', d: 0 }],
  draw(ctx, P, S, W, H, K) {
    const m = 1361, z = (P.x - m) / P.s; S.z = z; const pl = K.plot({ x: 50, y: 20, w: 470, h: 180, x0: 1300, x1: 1420, y0: 0, y1: 1.05, nx: 6, ny: 2, xd: 0, yd: 1 });
    for (const [k, c] of [[3, 'rgba(124,184,255,0.10)'], [2, 'rgba(124,184,255,0.18)'], [1, 'rgba(124,184,255,0.28)']]) K.rect(pl.X(m - k * P.s), 20, pl.X(m + k * P.s) - pl.X(m - k * P.s), 180, c);
    pl.curve(x => Math.exp(-0.5 * ((x - m) / P.s) ** 2), '#7cb8ff', 2, 300); pl.vline(P.x, Math.abs(z) > 3 ? '#ff7043' : '#ffd54a'); K.text(`z = ${f2(z, 2)}`, pl.X(P.x), 16, { b: 1, c: Math.abs(z) > 3 ? '#ff7043' : '#ffd54a' });
    K.text('pita: ±1σ (68%), ±2σ (95%), ±3σ (99,7%)', 285, 238, { size: 10, c: MUTE });
  },
  info(P, S) { const a = Math.abs(S.z); return `z = (${P.x} − 1.361)/${P.s} = ${f2(S.z, 2)}. ${a < 1 ? 'Sangat biasa.' : a < 2 ? 'Masih wajar (±1–2σ).' : a < 3 ? 'Jarang (di luar 2σ, ±5% data), tetapi belum tentu aneh.' : 'Outlier (> 3σ, peluang < 0,3%). Periksa dulu: awan? alat rusak? Jangan langsung dihapus tanpa alasan.'}`; },
  challengeMission: 'm-z',
  challenge() { const s = [5, 7, 10][Math.floor(Math.random() * 3)], d = [-35, -18, 12, 25, 6][Math.floor(Math.random() * 5)], x = 1361 + d; return { q: `Rata-rata 1.361 W/m², σ = ${s} W/m². Nilai baku (z) pengukuran ${x} W/m² adalah ...`, ans: d / s, unit: 'z', tol: 0, abs: 0.05, sol: `z = (${x} − 1.361)/${s} = ${f2(d / s, 2)} → ${Math.abs(d / s) > 3 ? 'outlier' : 'masih dalam 3σ'}.`, hint: 'z = (x − x̄)/σ.' }; }
};

SIMCFG['a07-form'] = { title: 'Pembentukan tata surya', mission: 'm-form', prompt: 'Urutkan dari tahap paling awal.',
  items: [{ t: 'Awan gas-debu antarbintang runtuh karena gravitasi (dipicu gangguan, mis. supernova)' }, { t: 'Awan berputar makin cepat dan memipih menjadi cakram protoplanet; pusatnya menjadi protomatahari' },
    { t: 'Debu menggumpal menjadi planetesimal berukuran km' }, { t: 'Planetesimal bertabrakan dan tumbuh menjadi protoplanet; di luar garis salju inti es menangkap gas' }, { t: 'Fusi menyala di Matahari; angin Matahari menyapu sisa gas dari tata surya dalam' }],
  done: 'Karena itu planet dalam berbatu dan kecil, sedangkan planet luar raksasa gas/es.' };
SIMCFG['a07-planet'] = { title: 'Klasifikasikan benda tata surya', mission: 'm-pl',
  bins: [{ k: 't', l: 'Planet terestrial' }, { k: 'j', l: 'Planet Jovian' }, { k: 'd', l: 'Planet kerdil' }, { k: 's', l: 'Satelit' }],
  items: [{ t: 'Venus', b: 't' }, { t: 'Uranus', b: 'j' }, { t: 'Ceres', b: 'd' }, { t: 'Titan', b: 's', why: 'Satelit Saturnus, lebih besar dari Merkurius tetapi tetap satelit.' }, { t: 'Pluto', b: 'd' },
    { t: 'Mars', b: 't' }, { t: 'Ganymede', b: 's' }, { t: 'Eris', b: 'd' }, { t: 'Neptunus', b: 'j' }, { t: 'Enceladus', b: 's' }] };
SIMCFG['a07-energy'] = { title: 'Apa sumber energinya?', mission: 'm-en',
  bins: [{ k: 'p', l: 'Pemanasan pasut' }, { k: 'r', l: 'Panas internal (radioaktif/sisa)' }, { k: 's', l: 'Energi Matahari' }, { k: 'b', l: 'Kandidat biologis' }],
  items: [{ t: 'Gunung api belerang di Io', b: 'p' }, { t: 'Semburan air di tiger stripes Enceladus', b: 'p' }, { t: 'Kriovulkanisme Ahuna Mons di Ceres (jauh dari planet raksasa)', b: 'r' },
    { t: 'Tektonik lempeng Bumi', b: 'r' }, { t: 'Geyser CO₂ di tudung kutub Mars saat musim semi', b: 's' }, { t: 'O₂ dan CH₄ bersamaan dan stabil di atmosfer eksoplanet', b: 'b' }, { t: 'Badai debu global Mars', b: 's' }, { t: 'Lautan bawah es Europa', b: 'p' }] };

const ATM = { B: ['Bumi', 288, 0.029, 9.81, 1013], Ma: ['Mars', 210, 0.044, 3.71, 6.1], V: ['Venus', 737, 0.044, 8.87, 92000], T: ['Titan', 94, 0.028, 1.35, 1467] };
SIMCFG['a07-H'] = {
  title: 'Skala ketinggian atmosfer', sub: 'H = RT/(Mg); profil tekanan p = p₀e^(−z/H)', w: 560, h: 270,
  modes: [['B', 'Bumi'], ['Ma', 'Mars'], ['V', 'Venus'], ['T', 'Titan']],
  params: [{ k: 'dT', l: 'Ubah suhu', min: 0.5, max: 1.5, step: 0.05, v: 1, u: '× nilai rata-rata', d: 2 }],
  draw(ctx, P, S, W, H, K) {
    const a = ATM[P.mode], T = a[1] * P.dT, Hs = 8.314 * T / (a[2] * a[3]) / 1000; S.H = Hs; S.T = T;
    const pl = K.plot({ x: 60, y: 20, w: 300, h: 210, x0: 0, x1: 1, y0: 0, y1: 100, nx: 4, ny: 5, xd: 2, yd: 0, xl: 'p / p₀', yl: 'ketinggian (km)' });
    for (const k of Object.keys(ATM)) { const b = ATM[k], h = 8.314 * b[1] * (k === P.mode ? P.dT : 1) / (b[2] * b[3]) / 1000, c = { B: '#7cb8ff', Ma: '#ff8a65', V: '#ffd54a', T: '#9ccc65' }[k];
      ctx.strokeStyle = c; ctx.lineWidth = k === P.mode ? 3 : 1; ctx.beginPath(); for (let z = 0; z <= 100; z += 1) { const x = pl.X(Math.exp(-z / h)), y = pl.Y(z); z ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
    pl.hline(Hs, '#fff'); K.text(`H = ${f2(Hs, 1)} km`, 380, 50, { al: 'left', b: 1, size: 14 }); K.text(`T = ${Math.round(T)} K, M = ${a[2] * 1000} g/mol, g = ${f2(a[3], 2)} m/s²`, 380, 76, { al: 'left', size: 10 });
    K.text(`p₀ = ${a[4] >= 1000 ? f2(a[4] / 1000, 1) + ' bar' : f2(a[4], 1) + ' hPa'}`, 380, 98, { al: 'left', size: 10 }); [['B', 'Bumi'], ['Ma', 'Mars'], ['V', 'Venus'], ['T', 'Titan']].forEach(([k, n], i) => K.text('— ' + n, 380, 140 + i * 18, { al: 'left', size: 11, c: { B: '#7cb8ff', Ma: '#ff8a65', V: '#ffd54a', T: '#9ccc65' }[k] }));
  },
  info(P, S) { return `H = 8,314 × ${Math.round(S.T)} / (${f2(ATM[P.mode][2], 3)} × ${f2(ATM[P.mode][3], 2)}) ≈ ${f2(S.H, 1)} km: setiap naik H, tekanan turun menjadi 1/e (±37%). ${P.mode === 'Ma' ? 'Mars: gravitasi kecil mengimbangi massa molar CO₂ yang besar → H ≈ 11 km (soal OSK no. 89).' : P.mode === 'T' ? 'Titan: gravitasi sangat kecil → atmosfer “tinggi”, H ≈ 20 km.' : ''}`; },
  missions: [{ id: 'm-H', when: (P, S) => S.seen.size >= 4 }],
  challengeMission: 'm-Hc',
  challenge() { const k = ['B', 'Ma', 'V', 'T'][Math.floor(Math.random() * 4)], a = ATM[k], h = 8.314 * a[1] / (a[2] * a[3]) / 1000; return { q: `Atmosfer ${a[0]}: T = ${a[1]} K, massa molar ${a[2] * 1000} g/mol, g = ${f2(a[3], 2)} m/s². Berapa skala ketinggiannya (km)?`, ans: h, unit: 'km', tol: 0.03, sol: `H = RT/(Mg) = 8,314 × ${a[1]} / (${f2(a[2], 3)} × ${f2(a[3], 2)}) ≈ ${f2(h, 1)} km.`, hint: 'Ubah g/mol ke kg/mol!' }; }
};

BANK[ID] = [
{ id:'a07-01', lv:'e', q:'Sumber energi Matahari saat ini adalah ...', opts:['pembakaran kimia','fusi hidrogen menjadi helium','fisi uranium','pengerutan gravitasi','reaksi magnetik'], ans:1, hints:['E = mc².'], why:['Terlalu lemah.','Benar.','Itu reaktor nuklir di Bumi.','Hanya di fase protobintang.','Tidak.'] },
{ id:'a07-02', lv:'e', q:'Bintik Matahari tampak gelap karena ...', opts:['berlubang','lebih dingin 1.000–1.500 K dari sekitarnya','tertutup awan','merupakan planet transit','tidak memancar'], ans:1, hints:['F = σT⁴.'], why:['Tidak.','Benar.','Tidak ada awan.','Tidak.','Tetap memancar, hanya kurang.'] },
{ id:'a07-03', lv:'m', q:'Siklus jumlah bintik Matahari berperiode sekitar ...', opts:['1 tahun','5 tahun','11 tahun','27 hari','76 tahun'], ans:2, hints:['Siklus aktivitas.'], why:['Tidak.','Tidak.','Benar.','Itu rotasi Matahari.','Periode Halley.'] },
{ id:'a07-04', lv:'m', q:'Planet yang rotasinya retrograd dan sangat lambat (243 hari) adalah ...', opts:['Merkurius','Venus','Mars','Uranus','Neptunus'], ans:1, hints:['Bintang Kejora.'], why:['59 hari, prograd.','Benar.','24,6 jam.','Retrograd, tetapi ±17 jam.','16 jam.'] },
{ id:'a07-05', lv:'h', q:'Skala ketinggian atmosfer Titan (T = 94 K, M = 28 g/mol, g = 1,35 m/s²) sekitar ...', opts:['2 km','8 km','11 km','21 km','50 km'], ans:3, hints:['H = RT/(Mg).'], why:['Salah.','Bumi.','Mars.','Benar.','Salah.'] },
{ id:'a07-06', lv:'m', q:'Planet Jovian berukuran besar karena terbentuk ...', opts:['lebih dekat ke Matahari','di luar garis salju sehingga es memperbesar inti yang lalu menangkap gas','lebih awal dari Matahari','dari tabrakan planet terestrial','dari pecahan Matahari'], ans:1, hints:['Garis salju.'], why:['Terbalik.','Benar.','Tidak.','Tidak.','Teori lama yang ditolak.'] },
{ id:'a07-07', lv:'h', q:'Data dengan z = −4,4 sebaiknya ...', opts:['langsung dihapus tanpa pemeriksaan','dianggap normal','diperiksa penyebabnya (alat, cuaca, atau fenomena nyata) sebelum diputuskan','dianggap bukti badai Matahari','digandakan'], ans:2, hints:['Outlier bukan otomatis kesalahan.'], why:['Praktik buruk (walau kunci OSK no. 76 memilih “hapus”).','|z| > 3 jelas tidak biasa.','Benar.','Tidak ada bukti.','Tidak.'] },
{ id:'a07-08', lv:'m', q:'Batuan berlapis halus berulang di Kawah Gale, Mars, paling mungkin menunjukkan ...', opts:['aliran lava','sedimentasi di danau purba','es purba','dampak meteorit','tektonik aktif'], ans:1, hints:['Gunakan prinsip stratigrafi.'], why:['Lava tidak membentuk laminasi halus teratur.','Benar.','Es tidak membentuk batuan berlapis.','Tumbukan menghasilkan breksi.','Mars tidak punya tektonik lempeng aktif.'] },
{ id:'a07-09', lv:'e', q:'Meteor adalah ...', opts:['batuan yang sampai ke tanah','pijaran meteoroid di atmosfer (80–110 km)','asteroid besar','ekor komet','satelit kecil'], ans:1, hints:['Bedakan meteoroid–meteor–meteorit.'], why:['Itu meteorit.','Benar.','Tidak.','Tidak.','Tidak.'] },
{ id:'a07-10', lv:'m', q:'Uranus tampak biru karena ...', opts:['lautan air','awan metana menyerap cahaya merah','hamburan oleh es','pantulan Neptunus','suhunya tinggi'], ans:1, hints:['Diktat Bab 7.'], why:['Tidak ada lautan permukaan.','Benar.','Bukan alasan utama.','Tidak.','Sangat dingin.'] }
];
GUIDE[ID] = [
 { k:['matahari','fusi','inti','fotosfer','kromosfer','korona','bintik','flare','cme'], a:'Inti (fusi) → radiatif (0,71 R☉) → konvektif → fotosfer (5.800 K) → kromosfer (10.000 K) → korona (jutaan K). Bintik: siklus 11 tahun. Flare & CME → badai geomagnet, aurora, ionisasi ionosfer.', alt:'Matahari seperti bawang berlapis: makin keluar makin renggang, tetapi korona justru sangat panas.' },
 { k:['statistik','simpangan baku','outlier','z','regresi','korelasi'], a:'z = (x − x̄)/σ. ±1σ 68%, ±2σ 95%, ±3σ 99,7%. |z| > 3: outlier, diperiksa dulu. Korelasi berbeda antar-kelompok → mekanisme berbeda.', alt:'Outlier seperti siswa yang tiba-tiba dapat nilai 0: cek dulu, sakit atau lupa menulis nama?' },
 { k:['pembentukan','nebula','garis salju','planetesimal','hot jupiter','migrasi'], a:'Nebula runtuh → cakram → planetesimal → protoplanet. Garis salju memisahkan terestrial/Jovian. Hot Jupiter = migrasi planet.', alt:'Garis salju adalah “batas kulkas” di tata surya muda.' },
 { k:['planet','venus','mars','jupiter','saturnus','uranus','neptunus','merkurius','kerdil','pluto'], a:'Terestrial: Me, V, B, Ma. Jovian: J, S, U, N. Planet kerdil resmi: Ceres, Pluto, Eris, Haumea, Makemake. Venus rotasi retrograd 243 hari & medan magnet lemah.', alt:'“Mengapa Venus Bisa Menjadi Sangat Unik Nan” = urutan planet.' },
 { k:['skala ketinggian','scale height','atmosfer planet','tekanan','adiabatik'], a:'H = RT/(Mg); p = p₀e^(−z/H). Bumi 8 km, Mars ±11 km, Titan ±20 km. Γ = g/c_p.', alt:'H adalah “tebal efektif” atmosfer bila kerapatannya seragam.' },
 { k:['kriovulkanisme','enceladus','ceres','gusev','utopia','gale','biosignature','metana','oksigen'], a:'Pakai ilmu Bumi: pasut (Io, Enceladus), radioaktif (Ceres), sedimentasi (Gale, Gusev), es bawah permukaan (Utopia). O₂ + CH₄ stabil = ketidakseimbangan kimia → kandidat biologis.', alt:'Planet lain adalah soal geologi dengan “gravitasi dan suhu” yang berbeda.' }
];
OSKEXP[76] = { hints:['Hitung z = (1330 − 1361)/7.'], why:['Kunci resmi: z ≈ −4,4 → outlier. Catatan: menghapus tanpa memeriksa bukan praktik terbaik.','Jauh dari tengah distribusi.','Benar secara faktual (lebih dari 2σ, bisa valid), tetapi bukan kunci resmi.','Satu data tidak membuktikan perubahan permanen.','Badai Matahari tidak menurunkan iradiansi sebesar itu; tidak ada bukti.'] };
OSKEXP[84] = { hints:['Korelasi berbeda di dua kelompok.'], why:['Benar: mekanisme dominan berbeda (akresi batuan vs inti es + gas).','Tidak tersirat dari data korelasi.','Tidak ada data waktu.','Korelasi kuat bukan acak.','Planet luar tetap dari cakram yang sama.'] };
OSKEXP[85] = { hints:['Bagaimana raksasa gas bisa sangat dekat bintang?'], why:['Benar (paling rasional): migrasi akibat interaksi cakram & pasut.','Tidak didukung data.','Bukan ilusi optik.','Tata Surya bukan satu-satunya sistem.','Banyak faktor eksternal berperan.'] };
OSKEXP[86] = { hints:['UV & partikel bermuatan menyerang atmosfer atas.'], why:['Tidak langsung.','Troposfer tidak terpengaruh langsung.','Benar.','Pengaruhnya kecil dan tidak langsung.','Tidak.'] };
OSKEXP[87] = { hints:['Γ = g/c_p; tekanan Venus ±92 bar.'], why:['Benar: c_p CO₂ besar → Γ lebih kecil, tekanan sangat tinggi.','Gradiennya justru lebih kecil.','“Gradien suhu isotermal” bertentangan dengan dirinya sendiri; tekanannya tinggi, bukan rendah.','Atmosfer bawah Venus berkonveksi.','Atmosfer tipis tidak menahan panas.'] };
OSKEXP[88] = { hints:['Dinamo butuh konveksi + rotasi.'], why:['Inti Venus berukuran mirip inti Bumi.','Tidak ada bukti kekurangan besi.','Tektonik bukan syarat langsung medan magnet.','Benar: rotasi sangat lambat.','Angin Matahari tidak “menyapu” medan magnet intrinsik.'] };
OSKEXP[89] = { hints:['H = RT/(Mg) dengan M dalam kg/mol.'], why:['Kunci resmi, tetapi perhitungan memberi ±10,7 km.','Secara fisika ini yang benar (juga diberi skor di website).','Terlalu besar.','Terlalu besar.','Terlalu besar.'] };
OSKEXP[91] = { hints:['Sublimasi = padat → gas langsung.'], why:['Es CO₂ tidak menjadi lava.','Kehilangan massa sekecil itu tidak mengubah orbit.','Benar: semburan gas (geyser) kriovulkanik.','Sebaliknya, gas dilepaskan.','Tidak ada mekanisme cincin.'] };
OSKEXP[94] = { hints:['O₂ dan CH₄ saling bereaksi. Siapa yang terus mengisinya?'], why:['Peluruhan radioaktif tidak menghasilkan keduanya.','Tidak cukup untuk menjaga keduanya stabil bersamaan.','Pasut tidak menghasilkan gas.','Benar: ketidakseimbangan kimia → indikasi biologis.','Pembakaran justru menghabiskan O₂ dan CH₄.'] };
OSKEXP[95] = { hints:['Apa yang membuat material asin naik ke permukaan Ceres?'], why:['Ceres hampir tanpa atmosfer.','Tidak relevan.','Benar: sumber panas, perpindahan panas, dan sifat alir larutan.','Ceres jauh dari planet gas; pasut kecil.','Ceres tanpa atmosfer berarti.'] };
OSKEXP[96] = { hints:['Bedakan dataran rendah (es) dan kawah (sedimen sungai/danau).'], why:['Tidak ada bukti waktu bersamaan.','Tidak ada data umur di soal.','Bertentangan dengan informasi soal.','Benar.','Tidak sesuai bukti air.'] };
OSKEXP[97] = { hints:['Air mengalir ke tempat rendah.'], why:['Bukan alasan utama.','Benar: tangkapan air & sedimen.','Efeknya kecil.','Bukan alasan utama.','Tidak.'] };
OSKEXP[98] = { hints:['Di mana semburan teramati?'], why:['Tidak ada semburan di ekuator.','Kutub utara tidak aktif.','Tidak relevan.','Benar: tiger stripes, aktif & es tipis.','Justru target utama.'] };
OSKEXP[100] = { hints:['Gunakan prinsip stratigrafi dari Geologi.'], why:['Lava eksplosif tidak menghasilkan laminasi halus teratur.','Tumbukan menghasilkan breksi, bukan lapisan teratur.','Benar: sedimentasi di danau purba (dikonfirmasi Curiosity).','Es tidak menjadi batuan berlapis.','Mars tidak memiliki tektonik aktif masa kini.'] };
})();
