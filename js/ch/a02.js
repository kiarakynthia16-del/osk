/* Chapter a02 – Pengukuran Sudut & Paralaks. Sumber: Diktat Bagian 3 Bab 2 (bagian awal). */
(function () {
const ID = 'a02';
const MUTE = '#8b95a5', f2 = (v, d) => (+v).toFixed(d == null ? 1 : d).replace('.', ',');
CONTENT[ID] = {
  intro: 'Bagaimana orang mengukur jarak ke bintang tanpa pernah pergi ke sana? Caranya sama dengan saat kamu mengedipkan mata kiri lalu kanan dan melihat jempolmu “melompat”. Bedanya, “dua mata” para astronom adalah posisi Bumi di bulan Januari dan Juli.',
  oskNote: 'OSK 2025 tidak memuat soal langsung dari chapter ini, tetapi konversi radian–detik busur, paralaks, dan diameter sudut dipakai di soal resolusi teleskop (no. 80) dan muncul rutin di OSP/OSN.',
  sections: [
  { id: 's1', title: '1. Satuan sudut', xp: 25, html: `
<p><b>1 radian</b> = sudut yang dibentuk busur sepanjang jari-jari lingkaran; satu lingkaran = 2π rad = 360°. 1° = 60′ (menit busur), 1′ = 60″ (detik busur).</p>
<div class="formula">1 rad = 360°/2π ≈ 57,2958° ≈ 3.437,75′ ≈ 206.265″</div>
<p>Untuk sudut kecil, <b>θ (rad) ≈ ukuran / jarak</b>, sehingga</p>
<div class="formula">δ (″) = 206.265 × D / d &nbsp;(D diameter, d jarak; satuan sama)</div>
<p>Bulan dan Matahari sama-sama berdiameter sudut ±<b>30′</b> (½°). Itulah yang memungkinkan gerhana total: D_Matahari/D_Bulan ≈ d_Matahari/d_Bulan ≈ 400.</p>
<div data-sim="lab" data-cfg="a02-ang"></div>`},
  { id: 's2', title: '2. Paralaks bintang & parsec', xp: 40, html: `
<p>Saat Bumi mengorbit, bintang dekat tampak bergeser terhadap bintang jauh di latar belakang. <b>Sudut paralaks p</b> = setengah pergeseran total = sudut yang dibentuk jari-jari orbit Bumi (1 SA) dilihat dari bintang.</p>
<div class="formula">p (rad) = r / d &nbsp;→&nbsp; p (″) = 206.265 × r/d</div>
<p>Bintang berjarak 206.265 SA memiliki p = 1″. Jarak ini didefinisikan sebagai <b>1 parsec</b> (parallax second): 1 pc = 206.265 SA ≈ 3,26 tahun cahaya ≈ 3,086 × 10¹⁶ m.</p>
<div class="formula">d (pc) = 1 / p (″) &nbsp;·&nbsp; bila diamati dari jarak r SA dari Matahari: p (″) = r / d (pc)</div>
<p>Bintang terdekat (Proxima Centauri) memiliki p ≈ 0,77″, jadi d ≈ 1,3 pc. Atmosfer Bumi membatasi pengukuran dari darat; satelit <b>Hipparcos</b> dan <b>Gaia</b> (di luar diktat) mengukur paralaks sampai mikro-detik busur.</p>
<div data-sim="lab" data-cfg="a02-par"></div>`},
  { id: 's3', title: '3. Spektrum gelombang elektromagnetik', xp: 30, html: `
<p>Informasi dari benda langit sampai ke kita sebagai gelombang elektromagnetik. Dari pancaran itu kita mempelajari <b>arah</b> (letak & gerak), <b>kuantitas</b> (kecerahan), dan <b>kualitas</b> (warna, spektrum, polarisasi).</p>
<table class="tbl"><tr><th>Jenis</th><th>Panjang gelombang (diktat)</th></tr>
<tr><td>Radio</td><td>beberapa mm – 20 m (dan lebih panjang)</td></tr><tr><td>Inframerah</td><td>±7.500 Å – 1 mm</td></tr>
<tr><td>Cahaya tampak</td><td>3.800 – 7.500 Å (ungu 3.800–4.200 … merah 6.300–7.500)</td></tr><tr><td>Ultraviolet, sinar-X, sinar γ</td><td>&lt; 3.800 Å, makin pendek</td></tr></table>
<p>1 Å = 10⁻¹⁰ m = 0,1 nm. Makin pendek λ, makin besar energi foton (E = hc/λ).</p>
<div data-sim="order" data-cfg="a02-em"></div>
<ul class="summary"><li>1 rad = 206.265″. Sudut kecil: θ = D/d.</li><li>p (″) = 1/d (pc); dari jarak r SA: p = r/d.</li><li>1 pc = 206.265 SA = 3,26 tahun cahaya.</li><li>Urutan λ: radio &gt; IR &gt; tampak &gt; UV &gt; X &gt; γ.</li></ul>`}
  ],
  missions: [
    { id: 'm-ang', text: 'Buat diameter sudut Bulan sama dengan Matahari', xp: 15 },
    { id: 'm-angc', text: 'Selesaikan tantangan diameter sudut', xp: 10 },
    { id: 'm-par', text: 'Ukur paralaks dari orbit Jupiter', xp: 15 },
    { id: 'm-parc', text: 'Selesaikan tantangan paralaks', xp: 15 },
    { id: 'm-em', text: 'Urutkan spektrum elektromagnetik', xp: 10 }
  ]
};

SIMCFG['a02-ang'] = {
  title: 'Diameter sudut', sub: 'Atur jarak Bulan; bandingkan dengan Matahari (D = 1,39 juta km, d = 1 SA)', w: 560, h: 240,
  params: [{ k: 'd', l: 'Jarak Bulan', min: 200000, max: 600000, step: 2000, v: 384400, u: 'km', fmt: v => v.toLocaleString('id-ID') }],
  draw(ctx, P, S, W, H, K) {
    const dM = 206265 * 3474 / P.d / 60, dS = 206265 * 1.392e6 / 1.496e8 / 60; S.dM = dM; S.dS = dS; K.rect(0, 0, W, H, '#0b1020');
    const sc = 4.4, cx = 160, cy = 120; K.circle(cx, cy, dS * sc, '#ffcc33'); K.circle(cx, cy, dM * sc, 'rgba(40,40,40,0.92)');
    K.text(dM > dS * 1.005 ? 'gerhana TOTAL' : dM < dS * 0.995 ? 'gerhana CINCIN' : 'hampir tepat sama', cx, 225, { b: 1, c: '#ffd54a' });
    K.text(`Bulan: ${f2(dM)}′`, 340, 90, { al: 'left' }); K.text(`Matahari: ${f2(dS)}′`, 340, 115, { al: 'left' }); K.text(`δ = 206.265″ × D/d`, 340, 150, { al: 'left', size: 11, c: MUTE });
  },
  info(P, S) { return `Diameter sudut Bulan = 206.265 × 3.474/${P.d.toLocaleString('id-ID')} ≈ ${f2(S.dM * 60, 0)}″ ≈ ${f2(S.dM)}′. Jarak Bulan berubah antara ±363.000 km (perigee) dan ±405.000 km (apogee), sehingga ada gerhana total dan cincin.`; },
  missions: [{ id: 'm-ang', when: (P, S) => Math.abs(S.dM - S.dS) < 0.15 }],
  challengeMission: 'm-angc',
  challenge() { const r = Math.random();
    if (r < 0.5) { const a = [20, 25, 30, 31, 33][Math.floor(Math.random() * 5)], D = 3500, d = D / (a / 60 * Math.PI / 180); return { q: `Bulan berdiameter 3.500 km tampak dengan diameter sudut ${a}′. Berapa jarak Bulan (km)?`, ans: d, unit: 'km', tol: 0.02, sol: `θ = ${a}′ = ${f2(a / 60 * Math.PI / 180 * 1e4, 2)}×10⁻⁴ rad → d = D/θ ≈ ${Math.round(d).toLocaleString('id-ID')} km.`, hint: 'Ubah menit busur ke radian: × (1/60) × (π/180).' }; }
    const ds = [[3500, 1400000], [3474, 1392000]][Math.floor(Math.random() * 2)]; return { q: `Diameter Bulan ${ds[0].toLocaleString('id-ID')} km dan Matahari ${ds[1].toLocaleString('id-ID')} km. Jika keduanya tampak sama besar, berapa perbandingan jarak Bumi–Matahari terhadap Bumi–Bulan?`, ans: ds[1] / ds[0], unit: 'kali', tol: 0.01, sol: `Diameter sudut sama → d☉/d☾ = D☉/D☾ = ${f2(ds[1] / ds[0], 0)}.`, hint: 'θ = D/d sama untuk keduanya.' }; }
};

SIMCFG['a02-par'] = {
  title: 'Paralaks bintang', sub: 'Bintang dekat bergeser terhadap latar bintang jauh saat pengamat mengorbit Matahari', w: 560, h: 290, anim: true,
  modes: [['E', 'Dari Bumi (r = 1 SA)'], ['J', 'Dari Jupiter (r = 5,2 SA)']],
  params: [{ k: 'd', l: 'Jarak bintang', min: 1, max: 20, step: 0.5, v: 4, u: 'pc', d: 1 }],
  draw(ctx, P, S, W, H, K) {
    const r = P.mode === 'E' ? 1 : 5.2, p = r / P.d; S.p = p; K.rect(0, 0, W, H, '#0b1020');
    const cx = 140, cy = 220, R = P.mode === 'E' ? 40 : 90; ctx.strokeStyle = '#333a4a'; ctx.beginPath(); ctx.ellipse(cx, cy, R, R * 0.3, 0, 0, 7); ctx.stroke(); K.circle(cx, cy, 7, '#ffcc33');
    const a = S.t * 1.2, ox = cx + R * Math.cos(a), oy = cy + R * 0.3 * Math.sin(a); K.circle(ox, oy, 5, P.mode === 'E' ? '#2b6cb0' : '#d7a86e');
    const sx = cx, sy = 40; K.circle(sx, sy, 4, '#fff'); K.line(ox, oy, sx, sy, 'rgba(255,255,255,0.25)', 1);
    // tampilan langit (kanan): bintang latar + bintang dekat bergeser
    K.rect(300, 20, 240, 160, '#05070d', '#333a4a'); for (let i = 0; i < 30; i++) K.circle(310 + (i * 71) % 220, 30 + (i * 37) % 140, 1, '#888');
    const sh = Math.min(100, p * 60) * Math.cos(a); K.circle(420 - sh, 100, 4, '#fff'); K.line(420 - Math.min(100, p * 60), 150, 420 + Math.min(100, p * 60), 150, '#ffd54a', 1); K.text(`2p = ${f2(2 * p, 3)}″ (diperbesar)`, 420, 170, { size: 10, c: '#ffd54a' });
    K.text(`p = ${f2(p, 3)}″`, 320, 210, { al: 'left', b: 1 }); K.text(`d = ${f2(P.d, 1)} pc = ${Math.round(P.d * 206265).toLocaleString('id-ID')} SA = ${f2(P.d * 3.26, 1)} tc`, 320, 232, { al: 'left', size: 11 });
  },
  info(P, S) { return `p (″) = r/d (pc) = ${P.mode === 'E' ? '1' : '5,2'} / ${f2(P.d)} = ${f2(S.p, 3)}″. ${P.mode === 'J' ? 'Dari Jupiter garis dasar 5,2× lebih panjang, jadi paralaks 5,2× lebih besar dan bintang lebih jauh dapat diukur.' : 'Makin jauh bintang, makin kecil paralaksnya; d = 1/p.'}`; },
  missions: [{ id: 'm-par', when: (P, S) => P.mode === 'J' }],
  challengeMission: 'm-parc',
  challenge() { const r = Math.random();
    if (r < 0.34) { const p = [0.1, 0.2, 0.25, 0.5, 0.05, 0.77][Math.floor(Math.random() * 6)]; return { q: `Paralaks sebuah bintang ${f2(p, 2)}″. Berapa jaraknya dalam parsec?`, ans: 1 / p, unit: 'pc', tol: 0.01, sol: `d = 1/p = ${f2(1 / p, 2)} pc.`, hint: 'd = 1/p.' }; }
    if (r < 0.67) { const p = [0.1, 0.2, 0.5][Math.floor(Math.random() * 3)]; return { q: `Paralaks bintang dari Bumi ${f2(p, 1)}″. Berapa paralaksnya (″) bila diukur dari Jupiter (5,2 SA)?`, ans: 5.2 * p, unit: '″', tol: 0.01, sol: `p ∝ r → p_J = 5,2 × ${f2(p, 1)} = ${f2(5.2 * p, 2)}″.`, hint: 'Paralaks sebanding dengan garis dasar r.' }; }
    const d = [2, 4, 5, 10][Math.floor(Math.random() * 4)]; return { q: `Bintang berjarak ${d} pc. Berapa jaraknya dalam tahun cahaya?`, ans: d * 3.26, unit: 'tc', tol: 0.01, sol: `1 pc = 3,26 tc → ${f2(d * 3.26, 2)} tc.`, hint: '1 pc ≈ 3,26 tahun cahaya.' }; }
};
SIMCFG['a02-em'] = { title: 'Spektrum elektromagnetik', mission: 'm-em', prompt: 'Urutkan dari panjang gelombang TERPANJANG ke terpendek.',
  items: [{ t: 'Gelombang radio' }, { t: 'Inframerah' }, { t: 'Cahaya merah' }, { t: 'Cahaya biru' }, { t: 'Ultraviolet' }, { t: 'Sinar-X' }, { t: 'Sinar gamma' }],
  done: 'Energi foton E = hc/λ: sinar gamma paling berenergi, gelombang radio paling lemah.' };

BANK[ID] = [
{ id:'a02-01', lv:'e', q:'1 radian setara dengan ...', opts:['57,3″','206.265″','3.600″','60′','1°'], ans:1, hints:['1 rad ≈ 57,3° ≈ 3.438′.'], why:['Satuan salah.','Benar.','Itu 1°.','Itu 1°.','Tidak.'] },
{ id:'a02-02', lv:'e', q:'Bintang dengan paralaks 0,25″ berjarak ...', opts:['0,25 pc','2,5 pc','4 pc','25 pc','40 pc'], ans:2, hints:['d = 1/p.'], why:['Tidak.','Tidak.','Benar.','Tidak.','Tidak.'] },
{ id:'a02-03', lv:'m', q:'Bila paralaks bintang diukur dari Mars (1,52 SA), nilainya dibandingkan dari Bumi akan ...', opts:['sama','1,52× lebih besar','1,52× lebih kecil','2,3× lebih besar','tidak terukur'], ans:1, hints:['p ∝ garis dasar r.'], why:['Garis dasar berbeda.','Benar.','Terbalik.','Itu r².','Tidak.'] },
{ id:'a02-04', lv:'m', q:'Bulan berdiameter 3.500 km tampak dengan diameter sudut 30′. Jaraknya kira-kira ...', opts:['40.000 km','200.000 km','400.000 km','4.000.000 km','1.000.000 km'], ans:2, hints:['30′ = 8,7×10⁻³ rad.'], why:['Salah.','Salah.','Benar: 3500/0,0087 ≈ 401.000 km.','Salah faktor 10.','Salah.'] },
{ id:'a02-05', lv:'m', q:'1 parsec setara dengan ...', opts:['1 SA','206.265 SA','3,26 SA','63.240 SA','1 tahun cahaya'], ans:1, hints:['Jarak dengan p = 1″.'], why:['Tidak.','Benar.','1 pc = 3,26 tc, bukan SA.','Itu 1 tahun cahaya dalam SA.','Tidak.'] },
{ id:'a02-06', lv:'h', q:'Diameter Matahari 1,4 juta km dan Bulan 3.500 km tampak sama besar. Perbandingan jarak Bumi–Matahari terhadap Bumi–Bulan adalah ...', opts:['4','40','400','4.000','40.000'], ans:2, hints:['D/d sama.'], why:['Salah.','Salah.','Benar.','Salah.','Salah.'] },
{ id:'a02-07', lv:'e', q:'Urutan panjang gelombang dari terpendek adalah ...', opts:['radio, IR, tampak','gamma, X, UV','UV, X, gamma','tampak, UV, IR','IR, radio, X'], ans:1, hints:['Gamma paling pendek.'], why:['Dari terpanjang.','Benar.','Terbalik.','Acak.','Acak.'] },
{ id:'a02-08', lv:'h', q:'Sebuah bintang tampak bergeser total 0,4″ dalam setengah tahun (posisi Januari vs Juli). Jaraknya ...', opts:['2,5 pc','5 pc','0,4 pc','10 pc','1,25 pc'], ans:1, hints:['Pergeseran total = 2p.'], why:['Lupa membagi 2.','Benar: p = 0,2″.','Tidak.','Tidak.','Tidak.'] }
];
GUIDE[ID] = [
 { k:['radian','detik busur','menit busur','sudut'], a:'1 rad = 57,2958° = 3.437,75′ = 206.265″. Sudut kecil: θ (rad) = D/d.', alt:'Jempol pada lengan lurus ≈ 2°; Bulan purnama ≈ 0,5°.' },
 { k:['paralaks','parsec','jarak bintang'], a:'p (″) = 1/d (pc). Dari jarak r SA: p = r/d. 1 pc = 206.265 SA = 3,26 tc. Pergeseran total = 2p.', alt:'Kedipkan mata bergantian sambil melihat jempol: itulah paralaks.' },
 { k:['diameter sudut','gerhana total','cincin'], a:'δ = 206.265″ × D/d. Bulan & Matahari ±30′. Perbandingan jarak Matahari/Bulan ≈ 400 = perbandingan diameternya.', alt:'Uang logam di depan mata bisa menutupi lampu jalan yang jauh lebih besar.' },
 { k:['elektromagnetik','spektrum','panjang gelombang','angstrom'], a:'Radio > IR (7.500 Å–1 mm) > tampak (3.800–7.500 Å) > UV > X > γ. 1 Å = 0,1 nm.', alt:'“Raja Iblis Tampak Ungu Xenon Gila” = Radio-IR-Tampak-UV-X-Gamma.' }
];
})();
