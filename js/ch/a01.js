/* Chapter a01 – Fenomena Geosentrik. Sumber: Diktat Bagian 3 Bab 1 (+ rumus panjang siang & amplitudo terbit; di luar diktat). */
(function () {
const ID = 'a01';
const MUTE = '#8b95a5', f2 = (v, d) => (+v).toFixed(d == null ? 1 : d).replace('.', ','), D2R = Math.PI / 180;
const hm = h => { h = ((h % 24) + 24) % 24; const H = Math.floor(h), M = Math.round((h - H) * 60); return `${String(M === 60 ? H + 1 : H).padStart(2, '0')}.${String(M === 60 ? 0 : M).padStart(2, '0')}`; };
CONTENT[ID] = {
  intro: 'Sebelum Copernicus, semua orang melihat langit dari satu sudut pandang: Bumi diam, langit berputar. Ternyata sudut pandang ini tetap paling praktis untuk menjawab pertanyaan sehari-hari: kapan Bulan terbit, mengapa siang di bulan Juni lebih panjang di Tokyo, dan mengapa Mars kadang “mundur”.',
  oskNote: 'Di OSK 2025 ada 1 soal (no. 77: kapan Bulan kuartir akhir terlihat). Fase Bulan, konfigurasi planet, dan periode sinodis adalah fondasi hampir semua soal Astronomi OSP.',
  sections: [
  { id: 's1', title: '1. Bola langit', xp: 25, html: `
<p>Semua benda langit dianggap menempel pada <b>bola langit</b> berjari-jari sangat besar; yang diperhitungkan hanya <b>arah</b>, bukan jarak. Bagian pentingnya: <b>ekuator langit</b>, <b>Kutub Langit Utara/Selatan</b> (KLU/KLS, perpanjangan kutub Bumi), <b>ekliptika</b> (lintasan tahunan Matahari, miring 23,5° terhadap ekuator), serta <b>titik Aries</b> dan <b>titik Libra</b> (perpotongan keduanya).</p>
<ul><li>Bola langit tampak berputar dari timur ke barat dengan periode <b>23 j 56 m</b> (hari sideris).</li>
<li>Matahari bergeser ±1° per hari ke timur di ekliptika, sehingga perlu tambahan ±4 menit: <b>hari Matahari = 24 jam</b>.</li>
<li>Bagi pengamat di lintang φ, kutub langit terletak <b>φ di atas horizon</b> (KLU naik 30° bagi pengamat di 30° LU). Lintasan harian bintang sejajar ekuator langit.</li>
<li>Tahun <b>sideris</b> (acuan bintang) = 365,25636 hari; tahun <b>tropis</b> (acuan titik Aries) = 365,2422 hari. Selisihnya akibat presesi.</li></ul>`},
  { id: 's2', title: '2. Gerak tahunan Matahari & musim', xp: 35, html: `
<table class="tbl"><tr><th>Titik</th><th>Tanggal</th><th>δ☉</th><th>Akibat</th></tr>
<tr><td>Aries (vernal equinox)</td><td>±21 Mar</td><td>0°</td><td>siang = malam 12 jam di semua tempat; terbit tepat di timur</td></tr>
<tr><td>Cancer (summer solstice)</td><td>±22 Jun</td><td>+23,5°</td><td>siang terpanjang BBU; terbit paling utara (dari ekuator: 23,5° utara dari timur)</td></tr>
<tr><td>Libra (autumnal equinox)</td><td>±23 Sep</td><td>0°</td><td>siang = malam; terbit tepat di timur</td></tr>
<tr><td>Capricornus (winter solstice)</td><td>±22 Des</td><td>−23,5°</td><td>siang terpendek BBU; terbit paling selatan</td></tr></table>
<p class="mute">Di luar diktat (rumus OSP):</p>
<div class="formula">cos H₀ = −tan φ · tan δ &nbsp;→&nbsp; panjang siang = 2H₀/15 jam &nbsp;·&nbsp; sin A = sin δ / cos φ (amplitudo terbit dari titik timur)</div>
<div data-sim="lab" data-cfg="a01-season"></div>`},
  { id: 's3', title: '3. Planet: elongasi, konfigurasi, retrograd', xp: 35, html: `
<p>Planet tidak berkelap-kelip (diameter sudutnya lebih besar daripada bintang) dan selalu dekat ekliptika. Yang terlihat mata telanjang: Merkurius, Venus, Mars, Jupiter, Saturnus. <b>Elongasi</b> = sudut planet–Matahari dilihat dari Bumi.</p>
<div class="two-col"><div class="card-in"><b>Planet inferior</b> (Merkurius, Venus)<br>konjungsi inferior (antara Bumi–Matahari) · <b>elongasi timur maksimum</b> (tampak senja) · konjungsi superior (di balik Matahari) · <b>elongasi barat maksimum</b> (tampak fajar). Pada elongasi maksimum sudut Bumi–planet–Matahari = 90°. Menunjukkan fase sabit.</div>
<div class="card-in"><b>Planet superior</b> (Mars dan seterusnya)<br>konjungsi (elongasi 0°) · kuadratur barat (90°) · <b>oposisi</b> (180°, terdekat, terlihat sepanjang malam) · kuadratur timur (90°).</div></div>
<p><b>Gerak retrograd</b>: biasanya planet bergeser ke timur terhadap bintang (gerak direct). Planet superior tampak mundur (ke barat) di sekitar oposisi karena Bumi yang lebih cepat menyusulnya; planet inferior mundur di sekitar konjungsi inferior.</p>
<div class="formula">1/S = |1/T_A − 1/T_B| &nbsp;(S: periode sinodis; T: periode sideris)</div>
<div data-sim="lab" data-cfg="a01-syn"></div>
<div data-sim="sort" data-cfg="a01-conf"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 78</b> (dibahas di chapter Mekanika): dilihat dari Mars, Bumi adalah planet inferior; saat konjungsi bawah, elongasinya minimum (≈ 0°).</div>`},
  { id: 's4', title: '4. Bulan & fasenya', xp: 35, html: `
<p>Bulan berevolusi dan berotasi dengan periode sama, <b>27,32 hari</b> (sideris), sehingga selalu menampakkan muka yang (hampir) sama. Dari purnama ke purnama: <b>29,53 hari</b> (sinodis). Orbitnya miring ±5° terhadap ekliptika. Bulan terbit ±48–56 menit lebih lambat setiap hari.</p>
<table class="tbl"><tr><th>Fase</th><th>Elongasi</th><th>Terbit</th><th>Transit</th><th>Terbenam</th><th>Terlihat</th></tr>
<tr><td>Bulan baru</td><td>0°</td><td>±06.00</td><td>±12.00</td><td>±18.00</td><td>tidak terlihat</td></tr>
<tr><td>Kuartir awal</td><td>90° T</td><td>±12.00</td><td>±18.00</td><td>±24.00</td><td>sore – tengah malam</td></tr>
<tr><td>Purnama</td><td>180°</td><td>±18.00</td><td>±24.00</td><td>±06.00</td><td>sepanjang malam</td></tr>
<tr><td>Kuartir akhir</td><td>90° B</td><td>±24.00</td><td>±06.00</td><td>±12.00</td><td><b>tengah malam – pagi</b></td></tr></table>
<div data-sim="lab" data-cfg="a01-moon"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 77</b>: kuartir akhir terbit ±tengah malam dan transit saat fajar → paling baik dilihat <b>tengah malam hingga dini hari</b> (D).</div>`},
  { id: 's5', title: '5. Gerhana, transit, okultasi, komet', xp: 30, html: `
<ul><li><b>Gerhana</b> hanya terjadi bila saat konjungsi/oposisi Bulan berada di dekat <b>titik simpul</b> orbitnya (karena orbit miring 5°). Total bila masuk umbra; <b>cincin</b> bila hanya antumbra yang sampai ke Bumi (Bulan di dekat apogee).</li>
<li>Saat gerhana Bulan total, Bulan tampak <b>merah</b> karena cahaya Matahari dibiaskan dan disaring atmosfer Bumi (cahaya biru dihamburkan).</li>
<li><b>Transit</b>: benda kecil lewat di depan benda besar (Merkurius/Venus di depan Matahari, hanya pada konjungsi inferior dekat simpul; inklinasi Venus 3,4°). <b>Okultasi</b>: benda besar menutupi benda kecil (Bulan menutupi Saturnus).</li>
<li><b>Komet</b>: ekor selalu <b>menjauhi Matahari</b> (didorong tekanan radiasi & angin Matahari); paling terang dekat perihelion. Orbit elips lonjong (e → 1) = periodik (Halley ±76 tahun); orbit parabola/hiperbola tidak kembali.</li></ul>
<ul class="summary"><li>Hari sideris 23 j 56 m; hari Matahari 24 j. Tinggi kutub langit = lintang.</li><li>Ekuinoks: siang 12 jam, terbit di timur. Solstis Juni: siang terpanjang di BBU.</li><li>Inferior: elongasi maksimum; superior: oposisi & kuadratur. 1/S = |1/T₁ − 1/T₂|.</li><li>Bulan sideris 27,32 h; sinodis 29,53 h; terbit ±50 menit lebih lambat tiap hari.</li><li>Kuartir akhir terlihat tengah malam – pagi.</li></ul>`}
  ],
  missions: [
    { id: 'm-sol', text: 'Temukan siang terpanjang dan terpendek di lintang tinggi', xp: 15 },
    { id: 'm-amp', text: 'Selesaikan tantangan panjang siang / amplitudo', xp: 10 },
    { id: 'm-syn', text: 'Selesaikan tantangan periode sinodis', xp: 15 },
    { id: 'm-conf', text: 'Skor ≥ 80% di permainan konfigurasi planet', xp: 10 },
    { id: 'm-ph', text: 'Lihat keempat fase utama Bulan', xp: 15 },
    { id: 'm-moonq', text: 'Selesaikan tantangan waktu terlihatnya Bulan', xp: 10 }
  ]
};

const decl = N => 23.44 * Math.sin(2 * Math.PI * (N - 81) / 365);
const dayLen = (phi, d) => { const x = -Math.tan(phi * D2R) * Math.tan(d * D2R); return x <= -1 ? 24 : x >= 1 ? 0 : 2 * Math.acos(x) / D2R / 15; };
const MN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'], CUM = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
const dstr = N => { let m = 11; while (CUM[m] >= N) m--; return `${N - CUM[m]} ${MN[m]}`; };
SIMCFG['a01-season'] = {
  title: 'Panjang siang & titik terbit Matahari', sub: 'Pilih tanggal dan lintang pengamat', w: 560, h: 290,
  params: [{ k: 'N', l: 'Tanggal', min: 1, max: 365, step: 1, v: 172, fmt: v => dstr(v) }, { k: 'phi', l: 'Lintang', min: -70, max: 70, step: 1, v: -7, fmt: v => `${Math.abs(v)}° ${v >= 0 ? 'LU' : 'LS'}` }],
  init(P, S) { S.ext = new Set(); },
  draw(ctx, P, S, W, H, K) {
    const d = decl(P.N), L = dayLen(P.phi, d); S.d = d; S.L = L;
    const pl = K.plot({ x: 50, y: 20, w: 300, h: 220, x0: 0, x1: 365, y0: 0, y1: 24, nx: 12, ny: 6, xd: 0, yd: 0, yl: 'panjang siang (jam)' });
    pl.curve(n => dayLen(P.phi, decl(n)), '#ffd54a', 2, 200); pl.hline(12, MUTE); pl.dot(P.N, L, '#ff7043');
    for (let i = 0; i < 12; i += 2) K.text(MN[i], pl.X(CUM[i] + 15), 268, { size: 9, c: MUTE });
    // kompas titik terbit
    const cx = 460, cy = 130, r = 80; K.circle(cx, cy, r, '#111827', '#4a5568'); K.text('U', cx, cy - r - 6, { size: 11 }); K.text('S', cx, cy + r + 14, { size: 11 }); K.text('T', cx + r + 10, cy + 4, { size: 11 }); K.text('B', cx - r - 10, cy + 4, { size: 11 });
    const sA = Math.sin(d * D2R) / Math.cos(P.phi * D2R); S.amp = Math.abs(sA) <= 1 ? Math.asin(sA) / D2R : null;
    if (S.amp != null && L > 0 && L < 24) { const a = S.amp * D2R; K.arrow(cx, cy, cx + r * Math.cos(a), cy - r * Math.sin(a), '#ffd54a', 3); K.arrow(cx, cy, cx - r * Math.cos(a), cy - r * Math.sin(a), '#ff8a65', 2); K.text('terbit', cx + r * Math.cos(a) - 6, cy - r * Math.sin(a) - 8, { size: 10, c: '#ffd54a', al: 'right' }); K.text('terbenam', cx - r * Math.cos(a) + 6, cy - r * Math.sin(a) - 8, { size: 10, c: '#ff8a65', al: 'left' }); }
    else K.text(L >= 24 ? 'Matahari tidak terbenam' : 'Matahari tidak terbit', cx, cy, { size: 11, b: 1, c: '#ffd54a' });
    if (Math.abs(P.phi) >= 50) { if (L > 15) S.ext.add('long'); if (L < 9) S.ext.add('short'); }
  },
  info(P, S) { const ns = S.d >= 0 ? 'utara' : 'selatan';
    return `${dstr(P.N)}: deklinasi Matahari δ ≈ ${f2(S.d)}°. Panjang siang ≈ ${f2(S.L)} jam${S.amp != null && S.L > 0 && S.L < 24 ? `; Matahari terbit ${f2(Math.abs(S.amp))}° ke ${ns} dari titik timur` : ''}. ${Math.abs(S.d) < 1 ? 'Dekat ekuinoks: siang ≈ 12 jam di mana pun.' : Math.abs(P.phi) < 3 ? 'Di ekuator siang selalu ±12 jam, hanya titik terbitnya yang bergeser.' : (S.d * P.phi > 0 ? 'Matahari berada di belahan langit pengamat → siang lebih panjang dari 12 jam.' : 'Matahari di belahan langit seberang → siang lebih pendek.')}`; },
  missions: [{ id: 'm-sol', when: (P, S) => S.ext.has('long') && S.ext.has('short') }],
  challengeMission: 'm-amp',
  challenge() { const phi = [0, 10, 20, 30, 40, 45, 50, 60][Math.floor(Math.random() * 8)], d = [23.5, -23.5, 15, -10, 20][Math.floor(Math.random() * 5)];
    if (Math.random() < 0.5) { const A = Math.asin(Math.sin(d * D2R) / Math.cos(phi * D2R)) / D2R; return { q: `Pengamat di lintang ${phi}° LU. Saat deklinasi Matahari ${f2(d)}°, berapa jauh (derajat) titik terbit Matahari dari titik timur?`, ans: Math.abs(A), unit: '°', tol: 0.02, abs: 0.2, sol: `sin A = sin δ / cos φ = ${f2(Math.sin(d * D2R), 3)} / ${f2(Math.cos(phi * D2R), 3)} → A ≈ ${f2(Math.abs(A))}° ke ${d > 0 ? 'utara' : 'selatan'}.`, hint: 'sin A = sin δ / cos φ.' }; }
    const L = dayLen(phi, d); return { q: `Berapa panjang siang (jam) di lintang ${phi}° LU saat deklinasi Matahari ${f2(d)}°? (abaikan refraksi)`, ans: L, unit: 'jam', tol: 0.02, abs: 0.1, sol: `cos H₀ = −tan ${phi}° · tan ${f2(d)}° → H₀ = ${f2(L * 7.5)}° → siang = 2H₀/15 = ${f2(L, 2)} jam.`, hint: 'cos H₀ = −tan φ tan δ; siang = 2H₀/15.' }; }
};

const PL = [['Merkurius', 0.241], ['Venus', 0.615], ['Bumi', 1], ['Mars', 1.881], ['Jupiter', 11.86], ['Saturnus', 29.46]];
SIMCFG['a01-syn'] = {
  title: 'Periode sinodis', sub: 'Dua planet mengorbit Matahari; hitung waktu dari satu oposisi/konjungsi ke berikutnya', w: 560, h: 280, anim: true,
  params: [{ k: 'a', l: 'Planet dalam', min: 0, max: 4, step: 1, v: 2, fmt: v => PL[v][0] }, { k: 'b', l: 'Planet luar', min: 1, max: 5, step: 1, v: 3, fmt: v => PL[v][0] }],
  speed() { return 0.4; },
  init(P, S) { S.n = 0; S.last = null; S.prev = 1; },
  reset(P, S) { S.n = 0; S.last = null; },
  draw(ctx, P, S, W, H, K) {
    const b = Math.max(P.b, P.a + 1), Ta = PL[P.a][1], Tb = PL[Math.min(5, b)][1], Sy = 1 / Math.abs(1 / Ta - 1 / Tb); S.Sy = Sy;
    const cx = 160, cy = 140, ra = 45, rb = 110, t = S.t; K.rect(0, 0, W, H, '#0b1020'); K.circle(cx, cy, 10, '#ffcc33');
    ctx.strokeStyle = '#333a4a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, ra, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, rb, 0, 7); ctx.stroke();
    const A = 2 * Math.PI * t / Ta, B = 2 * Math.PI * t / Tb; const ax = cx + ra * Math.cos(A), ay = cy - ra * Math.sin(A), bx = cx + rb * Math.cos(B), by = cy - rb * Math.sin(B);
    K.circle(ax, ay, 6, '#7cb8ff'); K.circle(bx, by, 7, '#ff8a65'); K.text(PL[P.a][0], ax, ay - 10, { size: 10 }); K.text(PL[Math.min(5, b)][0], bx, by - 11, { size: 10 });
    const dd = Math.cos(A - B); if (dd > 0.9995 && S.prev <= 0.9995) S.n++; S.prev = dd; if (dd > 0.995) K.line(cx, cy, bx, by, '#ffd54a', 1, [3, 3]);
    K.text(`t = ${f2(t, 2)} tahun`, 330, 40, { al: 'left', b: 1 }); K.text(`T ${PL[P.a][0]} = ${PL[P.a][1]} th`, 330, 70, { al: 'left', size: 11 }); K.text(`T ${PL[Math.min(5, b)][0]} = ${Tb} th`, 330, 90, { al: 'left', size: 11 });
    K.text(`periode sinodis S = ${f2(Sy, 3)} th (${Math.round(Sy * 365.25)} hari)`, 330, 120, { al: 'left', size: 11, c: '#ffd54a' }); K.text(`segaris ke-${S.n} (garis kuning)`, 330, 145, { al: 'left', size: 11 });
  },
  info(P, S) { return `1/S = |1/T₁ − 1/T₂|. Planet dalam bergerak lebih cepat, jadi ia “menyusul” planet luar setiap S tahun. Bila planet dalam adalah Bumi, momen segaris adalah <b>oposisi</b> planet luar; bila planet luar Bumi, momen segaris adalah <b>konjungsi inferior</b>. ${S.Sy > 5 ? 'Periode sinodis besar karena kedua periode mirip: “balapan” antara dua pelari yang hampir sama cepat.' : ''}`; },
  challengeMission: 'm-syn',
  challenge() { const pairs = [[2, 3], [2, 4], [2, 5], [1, 2], [0, 2], [3, 4]], [i, j] = pairs[Math.floor(Math.random() * pairs.length)], s = 1 / Math.abs(1 / PL[i][1] - 1 / PL[j][1]);
    return { q: `Periode sideris ${PL[i][0]} ${f2(PL[i][1], 3)} tahun dan ${PL[j][0]} ${f2(PL[j][1], 3)} tahun. Berapa periode sinodisnya (tahun)?`, ans: s, unit: 'tahun', tol: 0.02, sol: `1/S = 1/${f2(PL[i][1], 3)} − 1/${f2(PL[j][1], 3)} → S ≈ ${f2(s, 3)} tahun (${Math.round(s * 365.25)} hari).`, hint: '1/S = |1/T₁ − 1/T₂|.' }; }
};
SIMCFG['a01-conf'] = { title: 'Planet inferior, superior, atau keduanya?', mission: 'm-conf',
  bins: [{ k: 'i', l: 'Hanya inferior' }, { k: 's', l: 'Hanya superior' }, { k: 'b', l: 'Keduanya' }],
  items: [{ t: 'Oposisi', b: 's' }, { t: 'Elongasi barat maksimum', b: 'i' }, { t: 'Konjungsi inferior', b: 'i' }, { t: 'Kuadratur timur', b: 's' }, { t: 'Gerak retrograd', b: 'b' },
    { t: 'Dapat terlihat sepanjang malam', b: 's' }, { t: 'Transit di depan Matahari', b: 'i' }, { t: 'Tampak sebagai sabit tipis di teleskop', b: 'i', why: 'Planet superior paling banter tampak benjol (gibbous).' }, { t: 'Konjungsi (di balik Matahari)', b: 'b', why: 'Inferior: konjungsi superior; superior: konjungsi.' }] };

const PHN = ['Bulan baru', 'Sabit awal', 'Kuartir awal', 'Benjol awal', 'Purnama', 'Benjol akhir', 'Kuartir akhir', 'Sabit akhir'];
SIMCFG['a01-moon'] = {
  title: 'Fase & jadwal Bulan', sub: 'Tampak atas (kiri, kutub utara di atas) dan tampilan Bulan dari Bumi (kanan, dilihat dari BBU)', w: 560, h: 280,
  params: [{ k: 'age', l: 'Umur Bulan', min: 0, max: 29.5, step: 0.25, v: 22.1, u: 'hari', d: 2 }],
  init(P, S) { S.ph = new Set(); },
  draw(ctx, P, S, W, H, K) {
    const th = P.age / 29.53 * 2 * Math.PI, cx = 150, cy = 140, R = 95; K.rect(0, 0, W, H, '#0b1020');
    for (let i = 0; i < 4; i++) K.arrow(300, 50 + i * 60, 265, 50 + i * 60, '#ffcc33', 1.5); K.text('cahaya Matahari', 290, 26, { size: 10, c: '#ffcc33' });
    ctx.strokeStyle = '#333a4a'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
    K.circle(cx, cy, 22, '#2b6cb0'); ctx.beginPath(); ctx.arc(cx, cy, 22, Math.PI / 2, -Math.PI / 2); ctx.fillStyle = '#0d2a4a'; ctx.fill(); K.text('Bumi', cx, cy + 36, { size: 10 });
    const mx = cx + R * Math.cos(th), my = cy - R * Math.sin(th); K.circle(mx, my, 10, '#ddd'); ctx.beginPath(); ctx.arc(mx, my, 10, Math.PI / 2, -Math.PI / 2); ctx.fillStyle = '#333'; ctx.fill();
    // tampilan dari Bumi
    const x0 = 430, y0 = 120, r = 60, wax = th <= Math.PI, c = Math.cos(th); K.circle(x0, y0, r, '#2a2a2a');
    const pts = []; for (let s = -90; s <= 90; s += 5) pts.push([x0 + (wax ? 1 : -1) * r * Math.cos(s * D2R), y0 + r * Math.sin(s * D2R)]);
    for (let s = 90; s >= -90; s -= 5) pts.push([x0 + (wax ? 1 : -1) * r * c * Math.cos(s * D2R), y0 + r * Math.sin(s * D2R)]); K.poly(pts, '#f0ead6');
    const k = (1 - c) / 2, idx = Math.round(P.age / 29.53 * 8) % 8; S.phn = PHN[idx]; S.k = k; if ([0, 2, 4, 6].includes(idx)) S.ph.add(idx);
    const tr = 12 + P.age * 24 / 29.53; S.tr = tr; K.text(S.phn, x0, 205, { b: 1 }); K.text(`iluminasi ${Math.round(k * 100)}%`, x0, 222, { size: 10, c: MUTE });
    K.text(`terbit ±${hm(tr - 6)} · transit ±${hm(tr)} · terbenam ±${hm(tr + 6)}`, x0, 250, { size: 11, c: '#ffd54a' });
  },
  info(P, S) { const tr = S.tr; return `Bulan bergerak ±12,2° per hari ke timur, sehingga transitnya terlambat ±49 menit/hari. ${S.phn === 'Bulan baru' ? 'Bulan searah Matahari: terbit dan terbenam bersama Matahari, tak terlihat.' : `Terlihat di langit malam kira-kira dari ${hm(Math.max(tr - 6, 18))} sampai ${hm(Math.min(tr + 6, 30))} (bagian yang tumpang tindih dengan malam 18.00–06.00).`} Di Indonesia (dekat ekuator) sabit tampak lebih “rebah” daripada gambar ini.`; },
  missions: [{ id: 'm-ph', when: (P, S) => S.ph.size >= 4 }],
  challengeMission: 'm-moonq',
  challenge() { const i = Math.floor(Math.random() * 4), ph = ['kuartir awal', 'purnama', 'kuartir akhir', 'sabit tua (umur ±26 hari)'][i], opts = ['sore hingga tengah malam', 'sepanjang malam', 'tengah malam hingga pagi', 'menjelang fajar di ufuk timur', 'tidak terlihat sama sekali'];
    return { q: `Kapan Bulan fase ${ph} paling mungkin diamati di langit malam?`, opts, ans: i, sol: 'Transit ≈ 12.00 + umur × 0,81 jam; Bulan terlihat ±6 jam sebelum dan sesudah transit.' }; }
};

BANK[ID] = [
{ id:'a01-01', lv:'e', q:'Periode rotasi bola langit relatif terhadap bintang (hari sideris) adalah ...', opts:['24 j','23 j 56 m','24 j 50 m','23 j 4 m','12 j'], ans:1, hints:['Lebih pendek ±4 menit dari hari Matahari.'], why:['Hari Matahari.','Benar.','Hari Bulan.','Tidak.','Tidak.'] },
{ id:'a01-02', lv:'e', q:'Bagi pengamat di 30° LU, Kutub Langit Utara berada pada ketinggian ...', opts:['0°','30°','60°','90°','23,5°'], ans:1, hints:['Tinggi kutub langit = lintang.'], why:['Itu di ekuator.','Benar.','Itu jarak zenit KLU.','Itu di kutub utara.','Kemiringan ekliptika.'] },
{ id:'a01-03', lv:'m', q:'Pada 22 Juni, pengamat di ekuator melihat Matahari terbit ...', opts:['tepat di timur','23,5° utara dari titik timur','23,5° selatan dari titik timur','di titik utara','tidak terbit'], ans:1, hints:['δ☉ = +23,5°; di ekuator amplitudo = δ.'], why:['Itu saat ekuinoks.','Benar.','Itu 22 Desember.','Tidak.','Tidak.'] },
{ id:'a01-04', lv:'m', q:'Periode sideris Mars 1,88 tahun. Periode sinodis Mars dilihat dari Bumi kira-kira ...', opts:['0,88 tahun','1,88 tahun','2,14 tahun','2,88 tahun','0,65 tahun'], ans:2, hints:['1/S = 1 − 1/1,88.'], why:['Selisih, bukan rumus.','Sideris.','Benar.','Jumlah.','Tidak.'] },
{ id:'a01-05', lv:'m', q:'Planet superior paling dekat dengan Bumi dan terlihat sepanjang malam saat ...', opts:['konjungsi','kuadratur barat','oposisi','kuadratur timur','elongasi maksimum'], ans:2, hints:['Elongasi 180°.'], why:['Di balik Matahari.','90°.','Benar.','90°.','Khusus planet inferior.'] },
{ id:'a01-06', lv:'e', q:'Selisih periode sideris (27,32 hari) dan sinodis (29,53 hari) Bulan disebabkan oleh ...', opts:['rotasi Bumi','revolusi Bumi mengelilingi Matahari','orbit Bulan yang lonjong','presesi','pasang surut'], ans:1, hints:['Bulan harus “mengejar” Matahari yang bergeser ±1°/hari.'], why:['Tidak menentukan fase.','Benar.','Tidak.','Tidak.','Tidak.'] },
{ id:'a01-07', lv:'h', q:'Mengapa gerhana Matahari tidak terjadi setiap bulan baru?', opts:['Bulan terlalu kecil','orbit Bulan miring ±5° terhadap ekliptika, sehingga Bulan sering lewat di atas/bawah Matahari','Bumi berotasi','jarak Bulan berubah','Matahari terlalu terang'], ans:1, hints:['Syarat: segaris DAN sebidang.'], why:['Diameter sudutnya mirip Matahari.','Benar.','Tidak relevan.','Hanya menentukan total/cincin.','Tidak.'] },
{ id:'a01-08', lv:'m', q:'Gerhana Matahari cincin terjadi bila ...', opts:['Bulan di perigee','hanya antumbra Bulan yang mencapai Bumi (Bulan dekat apogee)','Bumi di perihelion saja','Bulan purnama','Bulan masuk umbra Bumi'], ans:1, hints:['Diameter sudut Bulan lebih kecil dari Matahari.'], why:['Perigee mendukung gerhana total.','Benar.','Tidak cukup.','Itu gerhana Bulan.','Itu gerhana Bulan.'] },
{ id:'a01-09', lv:'e', q:'Ekor komet selalu mengarah ...', opts:['searah gerak komet','menjauhi Matahari','ke Bumi','ke Jupiter','ke belakang lintasan orbit'], ans:1, hints:['Didorong angin Matahari dan tekanan radiasi.'], why:['Tidak selalu.','Benar.','Tidak.','Tidak.','Hanya kadang-kadang (saat menjauh justru di depan).'] },
{ id:'a01-10', lv:'h', q:'Bulan berumur 7 hari transit kira-kira pukul ...', opts:['06.00','12.00','17.40','21.00','24.00'], ans:2, hints:['12.00 + 7 × 0,81 jam.'], why:['Tidak.','Bulan baru.','Benar (≈ kuartir awal ±18.00).','Terlalu lambat.','Purnama.'] }
];
GUIDE[ID] = [
 { k:['bola langit','sideris','hari matahari','kutub langit'], a:'Bola langit berputar timur → barat tiap 23 j 56 m (sideris). Hari Matahari 24 j karena Matahari bergeser ±1°/hari. Tinggi kutub langit = lintang pengamat.', alt:'Bayangkan duduk di dalam payung raksasa berhias bintang yang diputar perlahan.' },
 { k:['ekuinoks','equinox','solstis','solstice','musim','panjang siang'], a:'Ekuinoks (21 Mar, 23 Sep): δ = 0, siang 12 jam, terbit di timur. Solstis Juni δ = +23,5°, Desember −23,5°. cos H₀ = −tan φ tan δ.', alt:'Di ekuator siang selalu ±12 jam; makin ke kutub makin ekstrem.' },
 { k:['elongasi','oposisi','konjungsi','kuadratur','retrograd','inferior','superior'], a:'Inferior: konjungsi inferior/superior & elongasi maksimum. Superior: konjungsi, kuadratur, oposisi (180°). Retrograd terjadi saat planet disusul/menyusul Bumi.', alt:'Retrograd seperti mobil yang kita salip di jalan tol: tampak “mundur” terhadap latar gunung.' },
 { k:['sinodis','periode sinodis'], a:'1/S = |1/T₁ − 1/T₂|. Mars: 2,14 th; Venus: 1,6 th; Bulan: 29,53 hari.', alt:'Seperti dua jarum jam yang bertemu lagi: jarum menit menyusul jarum jam tiap 1 j 5 m.' },
 { k:['bulan','fase','kuartir','purnama','sabit','terbit bulan'], a:'Transit Bulan ≈ 12.00 + umur × 0,81 jam. Kuartir awal: sore – tengah malam; purnama: sepanjang malam; kuartir akhir: tengah malam – pagi.', alt:'Fase Bulan adalah “jam” yang menunjukkan sudut Matahari–Bumi–Bulan.' },
 { k:['gerhana','transit','okultasi','komet','umbra','cincin'], a:'Gerhana perlu segaris + dekat simpul. Total = umbra; cincin = antumbra. Transit: kecil di depan besar; okultasi: besar menutup kecil. Ekor komet menjauhi Matahari.', alt:'Gerhana jarang karena “dua jalan raya” (orbit Bulan & ekliptika) hanya bersilangan di dua titik.' }
];
OSKEXP[77] = { hints:['Kuartir akhir: elongasi 90° barat.','Kapan ia terbit?'], why:['Pagi sebelum Matahari terbit masih terlihat, tetapi rentang terbaiknya dimulai sejak tengah malam (D lebih lengkap).','Siang: langit terang, Bulan dekat terbenam.','Itu kuartir awal.','Benar: terbit ±tengah malam, transit ±06.00.','Posisi Bulan berubah ±12°/hari.'] };
})();
