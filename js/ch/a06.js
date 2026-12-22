/* Chapter a06 – Pengamatan Astronomi. Sumber: Diktat Bagian 3 Bab 6 (+ jendela atmosfer, seeing, teleskop luar angkasa; di luar diktat). */
(function () {
const ID = 'a06';
const MUTE = '#8b95a5', f2 = (v, d) => (+v).toFixed(d == null ? 1 : d).replace('.', ',');
CONTENT[ID] = {
  intro: 'Mata manusia hanya punya “ember cahaya” selebar 7 mm. Teleskop adalah ember raksasa: teleskop 10 m menampung cahaya 2 juta kali lebih banyak. Tetapi ember sebesar apa pun tetap terganggu oleh atmosfer yang bergolak. Di chapter ini kamu merancang teleskop dan memutuskan kapan harus pergi ke luar angkasa.',
  oskNote: 'OSK 2025 memuat 2 soal di sini (no. 79 strategi mengamati inframerah jauh; no. 80 resolusi teleskop untuk kawah Bulan). Rumus daya pisah, perbesaran, dan daya kumpul cahaya rutin muncul di OSP.',
  sections: [
  { id: 's1', title: '1. Jenis teleskop', xp: 25, html: `
<p>Fungsi utama teleskop adalah <b>mengumpulkan cahaya</b> (daya kumpul ∝ D²), baru kemudian memperbesar dan memisahkan detail.</p>
<div class="two-col"><div class="card-in"><b>Refraktor (teleskop bias)</b><br>lensa objektif cembung. Kelemahan: <b>aberasi kromatik</b> (warna berbeda difokuskan berbeda), lensa besar melengkung oleh beratnya sendiri dan hanya bisa ditopang di tepinya. Lensa terbesar ±1 m (Yerkes).</div>
<div class="card-in"><b>Reflektor (teleskop pantul)</b><br>cermin cekung (primer) berlapis aluminium. Bebas aberasi kromatik, cermin bisa ditopang dari belakang → semua teleskop raksasa (8–10 m, kini menuju 39 m) adalah reflektor. Jenis: Newton, Cassegrain, Coudé, dll.</div></div>
<p>Untuk pengamatan visual dipakai <b>lensa okuler (eyepiece)</b> berfokus pendek.</p>
<div data-sim="sort" data-cfg="a06-scope"></div>`},
  { id: 's2', title: '2. Parameter teleskop', xp: 40, html: `
<table class="tbl"><tr><th>Parameter</th><th>Rumus</th></tr>
<tr><td>Perbesaran</td><td>M = f_ob / f_ok</td></tr>
<tr><td>Daya pisah (difraksi)</td><td>α (rad) = 1,22 λ/D; untuk λ = 5.500 Å: α (″) ≈ 140/D (D dalam mm); diktat juga memberi R ≈ 120/D</td></tr>
<tr><td>Panjang refraktor</td><td>mata rileks: d = f_ob + f_ok</td></tr>
<tr><td>Daya kumpul cahaya</td><td>(D / d_pupil)², pupil mata ±7 mm</td></tr>
<tr><td>Magnitudo batas</td><td>pendekatan umum: m_lim ≈ 2,7 + 5 log D(mm)</td></tr>
<tr><td>Medan pandang</td><td>FOV = medan pandang semu okuler (45°–55°) / M</td></tr>
<tr><td>Skala bayangan</td><td>206.265″ / f (″ per satuan panjang f)</td></tr>
<tr><td>Pupil keluaran</td><td>D / M = f_ok / (f/D)</td></tr></table>
<p class="mute">Catatan: rumus magnitudo batas di diktat tidak terbaca pada salinan PDF (berupa gambar). Rumus di atas adalah pendekatan buku teks; cocokkan dengan diktatmu.</p>
<div data-sim="lab" data-cfg="a06-tel"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 80</b>: Hubble (D = 2,4 m, λ = 550 nm): α = 1,22 × 5,5×10⁻⁷ / 2,4 = 2,8×10⁻⁷ rad. Di jarak Bulan: 2,8×10⁻⁷ × 384.400 km ≈ <b>108 m</b>. Kawah 50 m <b>tidak terpisahkan</b>; dari darat lebih buruk karena seeing (±1″ ≈ 1,9 km di Bulan). Jawaban D.</div>`},
  { id: 's3', title: '3. Atmosfer sebagai penghalang', xp: 35, html: `
<p class="mute">Di luar diktat, tetapi muncul di OSK 2025 no. 79.</p>
<ul><li><b>Penyerapan</b>: sinar γ, X, dan sebagian besar UV diserap (ozon menyerap &lt; 300 nm). Inframerah diserap <b>uap air dan CO₂</b>, kecuali beberapa “jendela” sempit. Inframerah jauh (±25–350 μm) hampir tertutup total.</li>
<li><b>Jendela atmosfer</b>: <b>cahaya tampak</b> (dan sebagian IR dekat) serta <b>radio</b> (±1 cm – 20 m). Gelombang radio sangat panjang dipantulkan ionosfer.</li>
<li><b>Seeing</b>: turbulensi udara membuat bintang berkelap-kelip dan citra kabur, biasanya ±0,5–2″, jauh lebih buruk daripada batas difraksi teleskop besar. Solusi: lokasi tinggi & kering (Mauna Kea, Atacama), <b>optik adaptif</b>, atau ke luar angkasa.</li>
<li><b>Polusi cahaya</b> dan hamburan Rayleigh membuat langit terang.</li></ul>
<div data-sim="lab" data-cfg="a06-win"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 79</b>: inframerah jauh tidak menembus atmosfer → harus di luar angkasa, dan detektornya harus sangat dingin. Orbit <b>titik Lagrange L2</b> (seperti JWST) jauh dari panas Bumi dan stabil → <b>D</b>. WISE juga teleskop luar angkasa, tetapi orbit rendah Bumi kalah ideal; teleskop radio, optik di kutub, atau cermin lebih besar tidak menembus penyerapan atmosfer.</div>`},
  { id: 's4', title: '4. Rasi & bintang terang', xp: 20, html: `
<p>Langit dibagi menjadi <b>88 rasi</b> (konvensi IAU, penamaan Yunani-Latin). Matahari melintasi <b>13</b> rasi sepanjang tahun; 12 di antaranya rasi <b>zodiak</b> (Ophiuchus tidak dimasukkan, padahal terletak di antara Scorpius dan Sagittarius). Nama lokal berbeda: Scorpius = “Kelapa Doyong” bagi orang Jawa.</p>
<table class="tbl"><tr><th>Bintang terang</th><th>m</th></tr><tr><td>Sirius</td><td>−1,46</td></tr><tr><td>Canopus</td><td>−0,72</td></tr><tr><td>Rigil Kentaurus (α Cen)</td><td>−0,27</td></tr><tr><td>Arcturus</td><td>−0,04</td></tr><tr><td>Vega</td><td>0,03</td></tr></table>
<ul class="summary"><li>Reflektor untuk teleskop besar; refraktor punya aberasi kromatik.</li><li>M = f_ob/f_ok; α = 1,22λ/D ≈ 140″/D(mm); daya kumpul (D/7 mm)².</li><li>Hubble memisahkan ±100 m di Bulan.</li><li>Jendela atmosfer: tampak & radio. IR jauh, UV, X, γ → luar angkasa.</li><li>88 rasi; 12 zodiak (+ Ophiuchus).</li></ul>`}
  ],
  missions: [
    { id: 'm-scope', text: 'Skor ≥ 80% di permainan refraktor/reflektor', xp: 10 },
    { id: 'm-crater', text: 'Rancang teleskop luar angkasa yang memisahkan kawah 50 m di Bulan', xp: 15 },
    { id: 'm-telc', text: 'Selesaikan tantangan teleskop', xp: 15 },
    { id: 'm-ir', text: 'Temukan panjang gelombang yang wajib diamati dari luar angkasa', xp: 10 }
  ]
};

SIMCFG['a06-scope'] = { title: 'Refraktor atau reflektor?', mission: 'm-scope',
  bins: [{ k: 'f', l: 'Refraktor' }, { k: 'r', l: 'Reflektor' }],
  items: [{ t: 'Mengalami aberasi kromatik', b: 'f' }, { t: 'Semua teleskop optik terbesar di dunia', b: 'r' }, { t: 'Optik utama hanya bisa ditopang di bagian tepinya', b: 'f' }, { t: 'Ada penghalang di tengah berkas oleh cermin sekunder', b: 'r' },
    { t: 'Teleskop Galileo (1609)', b: 'f' }, { t: 'Desain Newton dan Cassegrain', b: 'r' }, { t: 'Cermin berlapis aluminium', b: 'r' }, { t: 'Lensa objektif cembung', b: 'f' }] };

SIMCFG['a06-tel'] = {
  title: 'Rancang teleskopmu', sub: 'Atur diameter, nisbah fokus, okuler, dan panjang gelombang', w: 560, h: 290,
  modes: [['g', 'Di darat (seeing ±1″)'], ['s', 'Di luar angkasa']],
  params: [{ k: 'lD', l: 'Diameter D', min: 1.7, max: 4, step: 0.02, v: 2.3, fmt: v => { const D = Math.pow(10, v); return D >= 1000 ? f2(D / 1000, 2) + ' m' : Math.round(D) + ' mm'; } },
    { k: 'N', l: 'Nisbah fokus f/D', min: 4, max: 15, step: 0.5, v: 9, d: 1 }, { k: 'fok', l: 'Fokus okuler', min: 4, max: 40, step: 1, v: 20, u: 'mm', d: 0 }, { k: 'lam', l: 'Panjang gelombang', min: 300, max: 2000, step: 10, v: 550, u: 'nm', d: 0 }],
  draw(ctx, P, S, W, H, K) {
    const D = Math.pow(10, P.lD), fob = P.N * D, M = fob / P.fok, ad = 1.22 * P.lam * 1e-9 / (D * 1e-3) * 206265, ae = P.mode === 'g' ? Math.max(ad, 1) : ad, crater = ae / 206265 * 384400e3;
    Object.assign(S, { D, fob, M, ad, ae, crater, lg: (D / 7) ** 2, ml: 2.7 + 5 * Math.log10(D), ps: 206265 / fob, ep: D / M });
    K.rect(0, 0, W, H, '#0b1020'); const tl = 60 + 120 * (P.N - 4) / 11, th = 10 + 40 * (P.lD - 1.7) / 2.3; K.rect(30, 70 - th / 2, tl, th, '#3a4a6a', '#7cb8ff'); K.rect(30 + tl, 66, 16, 8, '#999'); K.text(`f_ob = ${fob >= 1000 ? f2(fob / 1000, 2) + ' m' : Math.round(fob) + ' mm'}`, 30 + tl / 2, 70 + th / 2 + 16, { size: 10, c: MUTE });
    const lines = [[`perbesaran M = ${f2(M, 0)}×`, '#fff'], [`daya pisah difraksi = ${f2(ad, ad < 0.1 ? 3 : 2)}″`, '#fff'], [`daya pisah efektif = ${f2(ae, ae < 0.1 ? 3 : 2)}″${P.mode === 'g' && ad < 1 ? ' (dibatasi seeing)' : ''}`, '#ffd54a'],
      [`daya kumpul = ${Math.round(S.lg).toLocaleString('id-ID')}× mata`, '#fff'], [`magnitudo batas ≈ ${f2(S.ml, 1)}`, '#fff'], [`skala bayangan = ${f2(S.ps, 2)}″/mm · pupil keluar ${f2(S.ep, 1)} mm`, MUTE]];
    lines.forEach(([t, c], i) => K.text(t, 290, 30 + i * 22, { al: 'left', size: 11, c }));
    // kawah di Bulan
    K.rect(20, 170, 520, 100, '#2a2a2a'); K.text('kawah di Bulan: terpisahkan (✓) atau kabur (✗)? (ukuran gambar tidak berskala)', 24, 184, { al: 'left', size: 10, c: MUTE });
    [50, 100, 500, 2000, 5000].forEach((c, i) => { const x = 70 + i * 105, r = 4 + 5 * Math.log10(c / 50) * 2, ok = c > crater; K.circle(x, 222, r, ok ? '#777' : '#3a3a3a', ok ? '#ddd' : '#555', 1); K.text(`${c >= 1000 ? c / 1000 + ' km' : c + ' m'} ${ok ? '✓' : '✗'}`, x, 262, { size: 10, c: ok ? '#9ccc65' : '#ff8a65' }); });
  },
  info(P, S) { return `Detail terkecil di Bulan ≈ α × 384.400 km = <b>${S.crater >= 1000 ? f2(S.crater / 1000, 2) + ' km' : Math.round(S.crater) + ' m'}</b>. ${P.mode === 'g' ? 'Di darat seeing (±1″ ≈ 1,9 km di Bulan) membatasi semua teleskop besar, kecuali dibantu optik adaptif.' : 'Di luar angkasa tidak ada seeing: batasnya hanya difraksi 1,22λ/D.'} ${P.M > 2.5 * S.D ? 'Perbesaran > 2,5×D(mm): “perbesaran kosong”, citra hanya makin kabur.' : ''}`; },
  missions: [{ id: 'm-crater', when: (P, S) => P.mode === 's' && S.crater < 50 }],
  challengeMission: 'm-telc',
  challenge() { const r = Math.random();
    if (r < 0.35) { const D = [100, 150, 200, 280][Math.floor(Math.random() * 4)]; return { q: `Berapa daya pisah teleskop berdiameter ${D} mm pada λ = 550 nm (dalam detik busur)?`, ans: 1.22 * 550e-9 / (D / 1000) * 206265, unit: '″', tol: 0.02, sol: `α = 1,22 λ/D = 1,22 × 5,5×10⁻⁷ / ${f2(D / 1000, 2)} rad × 206.265 ≈ ${f2(1.22 * 550e-9 / (D / 1000) * 206265, 2)}″ (≈ 140/D).`, hint: 'α(″) ≈ 140/D(mm) untuk 550 nm.' }; }
    if (r < 0.65) { const fo = [900, 1000, 1200, 2000][Math.floor(Math.random() * 4)], fk = [10, 20, 25, 40][Math.floor(Math.random() * 4)]; return { q: `Teleskop f_ob = ${fo} mm dipakai dengan okuler ${fk} mm. Berapa perbesarannya?`, ans: fo / fk, unit: '×', tol: 0.01, sol: `M = ${fo}/${fk} = ${f2(fo / fk, 1)}×.`, hint: 'M = f_ob/f_ok.' }; }
    const D = [2.4, 6.5, 10][Math.floor(Math.random() * 3)], x = 1.22 * 550e-9 / D * 384400e3; return { q: `Teleskop luar angkasa D = ${f2(D, 1)} m mengamati Bulan (384.400 km) pada 550 nm. Berapa ukuran detail terkecil yang dapat dipisahkan (meter)?`, ans: x, unit: 'm', tol: 0.03, sol: `x = 1,22 λ/D × d = ${f2(1.22 * 550e-9 / D * 1e7, 3)}×10⁻⁷ × 3,844×10⁸ ≈ ${Math.round(x)} m.`, hint: 'Ukuran linear = sudut (rad) × jarak.' }; }
};

function trans(l) { // l = log10(λ meter) → transmisi 0..1 (skematis)
  if (l < -6.5) return 0;
  if (l < -6.3) return (l + 6.5) / 0.2 * 0.8;
  if (l < -5.6) return 0.85 - 0.25 * Math.max(0, l + 6.1);
  if (l < -4.7) { const w = [[-5.95, -5.6], [-5.5, -5.3], [-5.1, -4.9]]; return w.some(([a, b]) => l > a && l < b) ? 0.6 : 0.1; }
  if (l < -3.5) return 0.02;
  if (l < -2.5) return 0.15 + 0.2 * (l + 3.5);
  if (l < 1.3) return 0.95;
  return Math.max(0, 0.95 - (l - 1.3) * 3);
}
const BAND = l => l < -11 ? 'sinar gamma' : l < -8 ? 'sinar-X' : l < -6.4 ? 'ultraviolet' : l < -6.12 ? 'cahaya tampak' : l < -5.4 ? 'inframerah dekat' : l < -4.6 ? 'inframerah menengah' : l < -3.5 ? 'inframerah jauh' : l < -3 ? 'submilimeter' : 'radio';
SIMCFG['a06-win'] = {
  title: 'Jendela atmosfer', sub: 'Seberapa banyak radiasi dari angkasa yang sampai ke permukaan laut? (skematis)', w: 560, h: 260,
  params: [{ k: 'l', l: 'Panjang gelombang', min: -12, max: 2, step: 0.05, v: -6.3, fmt: v => { const m = Math.pow(10, v); return m >= 1 ? f2(m, 1) + ' m' : m >= 1e-3 ? f2(m * 1e3, 1) + ' mm' : m >= 1e-6 ? f2(m * 1e6, 1) + ' μm' : f2(m * 1e9, m < 1e-9 ? 4 : 0) + ' nm'; } }],
  draw(ctx, P, S, W, H, K) {
    const X = l => 30 + (l + 12) / 14 * 500; K.rect(0, 0, W, H, '#0b1020');
    for (let l = -12; l < 2; l += 0.02) { const t = trans(l); K.rect(X(l), 40, X(l + 0.02) - X(l) + 0.5, 140, `rgba(30,40,60,1)`); K.rect(X(l), 40, X(l + 0.02) - X(l) + 0.5, 140 * (1 - t), "#5a6b85"); }
    K.text("abu-abu = diserap atmosfer (dari atas); gelap = tembus sampai permukaan", 530, 32, { al: "right", size: 10, c: MUTE });
    for (const [l, n] of [[-12, '1 pm'], [-9, '1 nm'], [-6, '1 μm'], [-3, '1 mm'], [0, '1 m']]) { K.line(X(l), 180, X(l), 186, MUTE, 1); K.text(n, X(l), 198, { size: 9, c: MUTE }); }
    K.rect(X(-6.42), 182, X(-6.12) - X(-6.42), 4, '#ffd54a'); K.line(X(P.l), 36, X(P.l), 186, '#ff7043', 2); S.t = trans(P.l); S.b = BAND(P.l);
    K.text(`${S.b}: ±${Math.round(S.t * 100)}% sampai ke permukaan`, 280, 225, { b: 1, c: S.t > 0.5 ? '#9ccc65' : '#ff8a65' });
  },
  info(P, S) { const b = S.b; return b === 'cahaya tampak' || b === 'radio' ? `Jendela atmosfer terbuka: ${b} dapat diamati dari darat (radio bahkan siang hari dan saat berawan).` : b === 'inframerah dekat' || b === 'inframerah menengah' ? 'Sebagian lolos lewat jendela sempit; pilih gunung tinggi & sangat kering (uap air menyerap IR), pesawat (SOFIA), atau luar angkasa.' : b === 'submilimeter' ? 'Hampir tertutup; hanya di situs sangat tinggi & kering (Atacama/ALMA) atau di luar angkasa.' : `${b[0].toUpperCase() + b.slice(1)} hampir tidak sampai ke permukaan: wajib teleskop luar angkasa${b === 'inframerah jauh' ? ', dengan detektor didinginkan (contoh Herschel, JWST di titik L2)' : ''}.`; },
  missions: [{ id: 'm-ir', when: (P, S) => S.b === 'inframerah jauh' }]
};

BANK[ID] = [
{ id:'a06-01', lv:'e', q:'Fungsi utama teleskop dalam astronomi adalah ...', opts:['memperbesar bintang','mengumpulkan cahaya lebih banyak daripada mata','mendekatkan bintang','mengukur jarak','memotret saja'], ans:1, hints:['Bintang tetap titik walau diperbesar.'], why:['Bintang tetap titik.','Benar.','Tidak.','Tidak.','Tidak.'] },
{ id:'a06-02', lv:'e', q:'Teleskop f_ob = 1.000 mm dengan okuler 25 mm memiliki perbesaran ...', opts:['25×','40×','1.025×','975×','4×'], ans:1, hints:['M = f_ob/f_ok.'], why:['Tidak.','Benar.','Itu jumlah.','Itu selisih.','Tidak.'] },
{ id:'a06-03', lv:'m', q:'Daya kumpul cahaya teleskop 70 mm dibanding mata (pupil 7 mm) adalah ...', opts:['10×','49×','70×','100×','700×'], ans:3, hints:['(D/d)².'], why:['Itu rasio diameter.','Salah.','Salah.','Benar.','Salah.'] },
{ id:'a06-04', lv:'m', q:'Daya pisah teleskop 140 mm pada cahaya 550 nm sekitar ...', opts:['0,1″','1″','10″','14″','140″'], ans:1, hints:['α ≈ 140/D(mm).'], why:['Salah.','Benar.','Salah.','Salah.','Salah.'] },
{ id:'a06-05', lv:'m', q:'Teleskop optik terbesar menggunakan cermin, bukan lensa, terutama karena ...', opts:['cermin lebih murah dipoles','cermin bebas aberasi kromatik dan bisa ditopang dari belakang','lensa tidak tembus cahaya','cermin memperbesar lebih kuat','lensa tidak bisa dibuat'], ans:1, hints:['Dua kelemahan refraktor besar.'], why:['Bukan alasan utama.','Benar.','Tidak.','Perbesaran bergantung fokus.','Bisa, tetapi terbatas ±1 m.'] },
{ id:'a06-06', lv:'h', q:'Mengapa teleskop sinar-X harus diluncurkan ke luar angkasa?', opts:['sinar-X terlalu terang','atmosfer menyerap sinar-X','seeing terlalu buruk','polusi cahaya','agar lebih dekat ke bintang'], ans:1, hints:['Jendela atmosfer.'], why:['Tidak.','Benar.','Seeing bukan alasan utama untuk sinar-X.','Tidak.','Jarak tidak berubah berarti.'] },
{ id:'a06-07', lv:'h', q:'Teleskop 8 m di darat tanpa optik adaptif biasanya memiliki resolusi efektif ...', opts:['0,017″ (difraksi)','±1″ (dibatasi seeing)','10″','0,001″','sama dengan Hubble'], ans:1, hints:['Turbulensi atmosfer.'], why:['Hanya bila tanpa atmosfer.','Benar.','Terlalu buruk.','Tidak.','Hubble ±0,05″.'] },
{ id:'a06-08', lv:'e', q:'Jumlah rasi bintang resmi IAU adalah ...', opts:['12','13','48','88','110'], ans:3, hints:['Seluruh bola langit.'], why:['Zodiak.','Dilintasi Matahari.','Ptolemaeus.','Benar.','Katalog Messier.'] }
];
GUIDE[ID] = [
 { k:['refraktor','reflektor','teleskop','cermin','lensa','aberasi'], a:'Refraktor: lensa, aberasi kromatik, terbatas ±1 m. Reflektor: cermin, bebas aberasi kromatik, ditopang dari belakang → teleskop raksasa.', alt:'Lensa besar seperti kaca jendela yang melengkung oleh beratnya sendiri.' },
 { k:['perbesaran','daya pisah','resolusi','daya kumpul','magnitudo batas','okuler'], a:'M = f_ob/f_ok; α = 1,22λ/D ≈ 140″/D(mm); daya kumpul (D/7 mm)²; m_lim ≈ 2,7 + 5 log D(mm) (pendekatan).', alt:'Diameter adalah “raja”: menentukan cahaya dan ketajaman sekaligus.' },
 { k:['atmosfer','jendela','seeing','inframerah','luar angkasa','jwst','hubble'], a:'Jendela atmosfer: tampak & radio. γ, X, UV, IR jauh diserap → luar angkasa. Seeing ±1″ membatasi teleskop darat. JWST di L2 untuk IR (dingin & stabil).', alt:'Mengamati dari dasar atmosfer seperti melihat koin di dasar kolam yang beriak.' },
 { k:['rasi','zodiak','ophiuchus','bintang terang','sirius'], a:'88 rasi; Matahari melintasi 13, 12 zodiak (+ Ophiuchus). Bintang malam paling terang: Sirius (−1,46), Canopus, α Centauri.', alt:'Rasi seperti provinsi di peta langit.' }
];
OSKEXP[79] = { hints:['Bisakah IR jauh menembus atmosfer?','Teleskop IR harus sangat dingin.'], why:['Teleskop radio tidak mengamati IR jauh, dan kelembapan justru menyerap IR.','Teleskop optik di darat tetap di bawah atmosfer penyerap.','Teleskop luar angkasa juga, tetapi orbit rendah Bumi lebih panas dan kurang stabil dibanding L2.','Benar: di luar atmosfer, dingin, stabil (JWST di L2).','Cermin besar tidak mengatasi penyerapan atmosfer.'] };
OSKEXP[80] = { hints:['Hitung α = 1,22λ/D untuk Hubble, lalu kalikan jarak Bulan.'], why:['Hubble hanya memisahkan ±108 m.','50 m di bawah batas Rayleigh Hubble.','D Hubble & JWST diberikan dalam soal.','Benar: kawah 50 m di bawah batas resolusi Hubble dan jauh di bawah batas seeing.','JWST dirancang untuk IR (≥ 0,6 μm), sehingga resolusinya ±40–50 m pun berada di batas; jawaban ini terlalu optimistis.'] };
})();
