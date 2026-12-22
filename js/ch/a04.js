/* Chapter a04 – Mekanika Benda Langit. Sumber: Diktat Bagian 3 Bab 4 (+ gaya pasang surut, penguncian pasut, jendela peluncuran; di luar diktat). */
(function () {
const ID = 'a04';
const MUTE = '#8b95a5', f2 = (v, d) => (+v).toFixed(d == null ? 1 : d).replace('.', ','), D2R = Math.PI / 180, GM_E = 3.986e14;
CONTENT[ID] = {
  intro: 'Tycho Brahe mencatat posisi Mars selama 20 tahun tanpa teleskop. Kepler menghabiskan bertahun-tahun mencocokkan angka itu dengan lingkaran, lalu menyerah dan mencoba elips, dan berhasil. Newton kemudian menunjukkan bahwa satu hukum gravitasi menjelaskan semuanya, dari apel jatuh sampai gunung api di Io.',
  oskNote: 'OSK 2025 memuat 4 soal di sini (no. 78 elongasi saat konjungsi bawah, 90 vulkanisme Io, 92 penguncian pasut, 99 jendela peluncuran ke Mars & Saturnus). Hukum Kepler III dan periode satelit adalah hitungan wajib OSP.',
  sections: [
  { id: 's1', title: '1. Hukum Kepler', xp: 40, html: `
<ol><li><b>Kepler I</b>: orbit planet berbentuk <b>elips</b> dengan Matahari di salah satu <b>titik fokus</b>. Eksentrisitas 0 ≤ e &lt; 1. Perihelion r_p = a(1 − e), aphelion r_a = a(1 + e).</li>
<li><b>Kepler II</b>: garis Matahari–planet menyapu <b>luas yang sama dalam waktu yang sama</b> → planet tercepat di perihelion, terlambat di aphelion: v_p/v_a = r_a/r_p = (1 + e)/(1 − e).</li>
<li><b>Kepler III</b>: a³/T² = konstan untuk benda yang mengitari pusat yang sama. Untuk planet dengan a dalam SA dan T dalam tahun: <b>a³ = T²</b>.</li></ol>
<p>Copernicus memakai lingkaran berpusat Matahari; Kepler membuktikan elips lebih akurat. Kesalahan Copernicus wajar karena e planet kecil (Bumi 0,0167). Hukum Kepler juga berlaku untuk satelit, asteroid, komet, dan bintang ganda.</p>
<div data-sim="lab" data-cfg="a04-kep"></div>`},
  { id: 's2', title: '2. Gravitasi Newton & orbit', xp: 40, html: `
<div class="formula">F = G m₁m₂ / r² &nbsp;·&nbsp; g = GM / r² &nbsp;·&nbsp; Ep = −GMm / r &nbsp;(G = 6,67 × 10⁻¹¹ N m² kg⁻²)</div>
<p>Bulan tidak jatuh karena gravitasi berperan sebagai gaya sentripetal:</p>
<div class="formula">GMm/r² = mv²/r → v_orbit = √(GM/r) &nbsp;·&nbsp; T = 2π√(r³/GM) &nbsp;→&nbsp; a³/T² = GM/4π²</div>
<p>Itulah bukti Newton atas Kepler III, sekaligus cara menimbang benda langit: dari periode dan jarak satelit kita dapat menghitung massa planet. Untuk planet dengan rapat massa sama, g = (4/3)πGρR → g ∝ ρR. Kecepatan lepas (di luar diktat): v_esc = √(2GM/R) = √2 · v_orbit.</p>
<div data-sim="lab" data-cfg="a04-grav"></div>`},
  { id: 's3', title: '3. Gaya pasang surut', xp: 35, html: `
<p class="mute">Di luar diktat, tetapi muncul di OSK 2025 no. 90 dan 92.</p>
<p>Gaya pasang surut = <b>selisih</b> gravitasi antara sisi dekat dan sisi jauh benda: ΔF ≈ 2GMmR/d³ (∝ 1/d³). Akibatnya:</p>
<ul><li><b>Penguncian pasut (rotasi sinkron)</b>: tonjolan pasut yang tertinggal menghasilkan torsi yang memperlambat rotasi satelit sampai periode rotasi = periode revolusi. Bulan sudah terkunci; hampir semua satelit besar juga.</li>
<li>Rotasi Bumi ikut melambat (hari bertambah ±2 ms per abad) dan Bulan menjauh ±3,8 cm/tahun.</li>
<li><b>Pemanasan pasut</b>: Io terus “diremas” Jupiter karena orbitnya dibuat eksentrik oleh <b>resonansi orbit 1:2:4</b> dengan Europa dan Ganymede → gunung api paling aktif di tata surya. Hal yang sama memanaskan lautan bawah es Europa dan Enceladus.</li>
<li><b>Batas Roche</b>: di dalamnya, gaya pasang merobek satelit (asal cincin planet).</li></ul>
<div class="callout gold">🎯 <b>OSK 2025 no. 90</b>: vulkanisme Io = gaya pasang surut Jupiter + resonansi dengan Europa & Ganymede → <b>A & C</b>. Radiasi Matahari di jarak 5,2 SA terlalu lemah.<br>🎯 <b>No. 92</b>: rotasi satelit yang terus melambat akibat pasut berarti satelit <b>menuju rotasi sinkron</b>.</div>
<div data-sim="sort" data-cfg="a04-tide"></div>`},
  { id: 's4', title: '4. Konfigurasi dari planet lain & jendela peluncuran', xp: 35, html: `
<p>Konfigurasi planet bersifat relatif terhadap pengamat. Dari Mars, Bumi adalah <b>planet inferior</b>: Bumi mengalami konjungsi bawah, konjungsi atas, dan elongasi maksimum. Saat <b>konjungsi bawah</b> Bumi berada di antara Mars dan Matahari, sehingga elongasinya <b>minimum (≈ 0°)</b>.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 78</b>: elongasi minimum (B).</div>
<p>Misi antarplanet hemat bahan bakar memakai <b>orbit transfer Hohmann</b> (elips yang menyinggung orbit Bumi dan orbit tujuan). Peluncuran harus terjadi saat posisi kedua planet pas: untuk Mars, <b>±2–3 bulan sebelum oposisi</b>, berulang tiap <b>periode sinodis (±26 bulan)</b>. Karena orbit Mars eksentrik, oposisi tidak sama dekat: paling dekat saat oposisi perihelik (2018, berikutnya 2033–2035). Saturnus oposisi tiap ±378 hari, tetapi jaraknya hanya berubah sedikit; yang menentukan adalah posisi Saturnus di orbitnya (perihelion ±akhir 2032) dan bantuan gravitasi (gravity assist) Jupiter.</p>
<div data-sim="lab" data-cfg="a04-win"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 99</b>: dari grafik soal, kunci resmi <b>B</b>: Mars 2024 (jendela menjelang oposisi Januari 2025) dan Saturnus 2032 (jarak minimum di grafik, dekat perihelion Saturnus).</div>
<ul class="summary"><li>Kepler: elips; luas sama; a³ = T² (SA, tahun).</li><li>v = √(GM/r); T = 2π√(r³/GM); g = GM/r² ∝ ρR.</li><li>Gaya pasang ∝ 1/d³ → penguncian rotasi, pemanasan pasut (Io), Bulan menjauh.</li><li>Dari Mars, Bumi planet inferior; konjungsi bawah = elongasi 0°.</li><li>Jendela Mars tiap ±26 bulan, sebelum oposisi.</li></ul>`}
  ],
  missions: [
    { id: 'm-ecc', text: 'Bandingkan kecepatan di perihelion dan aphelion pada orbit e ≥ 0,6', xp: 15 },
    { id: 'm-kc', text: 'Selesaikan tantangan Kepler', xp: 15 },
    { id: 'm-gc', text: 'Selesaikan tantangan gravitasi / periode satelit', xp: 15 },
    { id: 'm-tide', text: 'Skor ≥ 80% di permainan efek pasang surut', xp: 10 },
    { id: 'm-win', text: 'Temukan oposisi Mars terdekat antara 2023–2035', xp: 15 }
  ]
};

function kepE(M, e) { let E = M; for (let i = 0; i < 30; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return E; }
SIMCFG['a04-kep'] = {
  title: 'Laboratorium orbit Kepler', sub: 'Sektor berwarna = luas yang disapu dalam selang waktu yang sama', w: 560, h: 290, anim: true,
  params: [{ k: 'a', l: 'Sumbu semi-mayor a', min: 0.4, max: 5.2, step: 0.1, v: 1, u: 'SA', d: 1 }, { k: 'e', l: 'Eksentrisitas e', min: 0, max: 0.9, step: 0.01, v: 0.5, d: 2 }],
  speed(P) { return 0.5 / Math.pow(P.a, 1.5) * Math.pow(P.a, 1.5); },
  init(P, S) { S.seenE = 0; },
  draw(ctx, P, S, W, H, K) {
    const T = Math.pow(P.a, 1.5), e = P.e, sc = 110, A = sc, B = sc * Math.sqrt(1 - e * e), cx = 200, cy = 145, fx = cx + A * e; S.T = T;
    K.rect(0, 0, W, H, '#0b1020'); ctx.strokeStyle = '#4a5568'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(cx, cy, A, B, 0, 0, 7); ctx.stroke();
    K.circle(fx, cy, 9, '#ffcc33'); K.circle(cx - A * e, cy, 2, MUTE);
    const pos = M => { const E = kepE(M, e); return [cx + A * Math.cos(E), cy - B * Math.sin(E)]; };
    const n = 12; for (let i = 0; i < n; i += 2) { const pts = [[fx, cy]]; for (let j = 0; j <= 10; j++) pts.push(pos(2 * Math.PI * (i + j / 10) / n)); K.poly(pts, 'rgba(124,184,255,0.18)'); }
    const M = 2 * Math.PI * ((S.t / 1) % 1), [px, py] = pos(M); K.circle(px, py, 6, '#7cb8ff'); K.line(fx, cy, px, py, '#7cb8ff', 1);
    const r = Math.hypot(px - fx, py - cy) / sc * P.a, v = 29.78 * Math.sqrt(1 / P.a) * Math.sqrt(2 * P.a / r - 1); S.r = r; S.v = v;
    K.text('perihelion', cx + A + 6, cy - 8, { al: 'left', size: 10, c: MUTE }); K.text('aphelion', cx - A - 6, cy - 8, { al: 'right', size: 10, c: MUTE });
    const rp = P.a * (1 - e), ra = P.a * (1 + e), vp = 29.78 * Math.sqrt((1 + e) / (P.a * (1 - e))), va = 29.78 * Math.sqrt((1 - e) / (P.a * (1 + e)));
    K.text(`T = a^1,5 = ${f2(T, 2)} tahun`, 360, 40, { al: 'left', b: 1 }); K.text(`r_p = ${f2(rp, 2)} SA · v_p = ${f2(vp, 1)} km/s`, 360, 70, { al: 'left', size: 11 }); K.text(`r_a = ${f2(ra, 2)} SA · v_a = ${f2(va, 1)} km/s`, 360, 92, { al: 'left', size: 11 });
    K.text(`sekarang: r = ${f2(r, 2)} SA, v = ${f2(v, 1)} km/s`, 360, 124, { al: 'left', size: 11, c: '#7cb8ff' }); K.text(`v_p / v_a = (1+e)/(1−e) = ${f2((1 + e) / (1 - e), 2)}`, 360, 150, { al: 'left', size: 11, c: '#ffd54a' });
    if (e >= 0.6) S.seenE = 1;
  },
  info(P, S) { return `Kepler II: dalam waktu sama, sektor dekat perihelion pendek-lebar dan dekat aphelion panjang-sempit, tetapi luasnya sama. Kecepatan dari persamaan vis-viva v² = GM(2/r − 1/a). ${P.e < 0.05 ? 'Orbit hampir lingkaran, seperti sebagian besar planet.' : P.e > 0.8 ? 'Sangat lonjong, seperti komet.' : ''}`; },
  missions: [{ id: 'm-ecc', when: (P, S) => S.seenE }],
  challengeMission: 'm-kc',
  challenge() { const r = Math.random();
    if (r < 0.35) { const a = [4, 9, 2.5, 1.52, 5.2, 16][Math.floor(Math.random() * 6)]; return { q: `Sebuah asteroid mengorbit Matahari dengan a = ${f2(a, 2)} SA. Berapa periode orbitnya (tahun)?`, ans: Math.pow(a, 1.5), unit: 'tahun', tol: 0.02, sol: `T = a^(3/2) = ${f2(Math.pow(a, 1.5), 2)} tahun.`, hint: 'a³ = T².' }; }
    if (r < 0.7) { const T = [8, 27, 76, 125][Math.floor(Math.random() * 4)]; return { q: `Komet berperiode ${T} tahun. Berapa sumbu semi-mayor orbitnya (SA)?`, ans: Math.pow(T, 2 / 3), unit: 'SA', tol: 0.02, sol: `a = T^(2/3) = ${f2(Math.pow(T, 2 / 3), 2)} SA.`, hint: 'a = T^(2/3).' }; }
    const a = [2, 3, 10, 18][Math.floor(Math.random() * 4)], e = [0.5, 0.6, 0.8, 0.97][Math.floor(Math.random() * 4)]; return { q: `Benda dengan a = ${a} SA dan e = ${f2(e, 2)}. Berapa jarak apheliumnya (SA)?`, ans: a * (1 + e), unit: 'SA', tol: 0.01, sol: `r_a = a(1 + e) = ${f2(a * (1 + e), 2)} SA (perihelion ${f2(a * (1 - e), 2)} SA).`, hint: 'r_a = a(1 + e).' }; }
};

SIMCFG['a04-grav'] = {
  title: 'Gravitasi & satelit', sub: 'Atur ukuran dan kerapatan planet (relatif terhadap Bumi), lalu tinggi orbit satelit', w: 560, h: 260, anim: true,
  params: [{ k: 'R', l: 'Radius planet', min: 0.2, max: 3, step: 0.1, v: 1, u: 'R⊕', d: 1 }, { k: 'rho', l: 'Rapat massa', min: 0.2, max: 2, step: 0.05, v: 1, u: 'ρ⊕', d: 2 }, { k: 'h', l: 'Tinggi orbit satelit', min: 100, max: 36000, step: 100, v: 400, u: 'km', fmt: v => v.toLocaleString('id-ID') }],
  draw(ctx, P, S, W, H, K) {
    const R = P.R * 6371e3, M = 5.972e24 * P.rho * P.R ** 3, GM = 6.674e-11 * M, g = GM / R / R, r = R + P.h * 1e3, T = 2 * Math.PI * Math.sqrt(r ** 3 / GM), v = Math.sqrt(GM / r), ve = Math.sqrt(2 * GM / R);
    S.g = g; S.T = T; S.v = v; S.ve = ve; K.rect(0, 0, W, H, '#0b1020');
    const cx = 150, cy = 130, rp = 30 * Math.sqrt(P.R) + 8, ro = rp + Math.min(95, 12 + 80 * Math.log10(1 + P.h / 1000) / Math.log10(37)); K.circle(cx, cy, rp, '#2b6cb0'); ctx.strokeStyle = '#4a5568'; ctx.beginPath(); ctx.arc(cx, cy, ro, 0, 7); ctx.stroke();
    const ang = S.t * 2 * Math.PI / Math.max(0.6, T / 3600); K.circle(cx + ro * Math.cos(ang), cy - ro * Math.sin(ang), 4, '#ffd54a');
    K.text(`g = ${f2(g, 2)} m/s² (${f2(g / 9.82, 2)} g⊕)`, 300, 50, { al: 'left', b: 1 }); K.text(`periode satelit T = ${T < 7200 ? f2(T / 60, 1) + ' menit' : f2(T / 3600, 2) + ' jam'}`, 300, 80, { al: 'left', size: 11 });
    K.text(`kecepatan orbit = ${f2(v / 1000, 2)} km/s`, 300, 104, { al: 'left', size: 11 }); K.text(`kecepatan lepas = ${f2(ve / 1000, 2)} km/s`, 300, 128, { al: 'left', size: 11 });
    if (P.R === 1 && P.rho === 1 && Math.abs(T / 3600 - 23.93) < 0.3) K.text('orbit geostasioner!', 300, 160, { al: 'left', c: '#9ccc65', b: 1 });
  },
  info(P, S) { return `g = GM/R² = (4/3)πGρR, jadi untuk rapat massa sama g sebanding R. T = 2π√(r³/GM) dengan r = R + h (dari PUSAT planet!). ${P.R === 1 && P.rho === 1 ? 'Coba h ≈ 35.800 km untuk orbit geostasioner (T ≈ 23 j 56 m).' : ''}`; },
  challengeMission: 'm-gc',
  challenge() { const r = Math.random();
    if (r < 0.35) { const k = [2, 3, 0.5][Math.floor(Math.random() * 3)], rr = [1, 2, 0.5][Math.floor(Math.random() * 3)]; return { q: `Sebuah planet memiliki radius ${f2(k, 1)}× Bumi dan rapat massa ${f2(rr, 1)}× Bumi. Berapa percepatan gravitasi di permukaannya? (g Bumi = 9,8 m/s²)`, ans: 9.8 * k * rr, unit: 'm/s²', tol: 0.01, sol: `g ∝ ρR → g = 9,8 × ${f2(k, 1)} × ${f2(rr, 1)} = ${f2(9.8 * k * rr, 2)} m/s².`, hint: 'g = (4/3)πGρR.' }; }
    if (r < 0.7) { const h = [95, 300, 400, 1000, 20200][Math.floor(Math.random() * 5)], rr = (6378 + h) * 1e3, T = 2 * Math.PI * Math.sqrt(rr ** 3 / GM_E) / 60; return { q: `Satelit mengorbit Bumi (R = 6.378 km, GM = 3,986×10¹⁴ m³/s²) pada ketinggian ${h.toLocaleString('id-ID')} km. Berapa periodenya (menit)?`, ans: T, unit: 'menit', tol: 0.02, sol: `r = ${(6378 + h).toLocaleString('id-ID')} km → T = 2π√(r³/GM) ≈ ${f2(T, 1)} menit.`, hint: 'Jangan lupa r = R + h.' }; }
    const T = [1.77, 3.55, 7.15][Math.floor(Math.random() * 3)], a = [421700, 671000, 1070400][[1.77, 3.55, 7.15].indexOf(T)], M = 4 * Math.PI ** 2 * (a * 1e3) ** 3 / (6.674e-11 * (T * 86400) ** 2);
    return { q: `Satelit Jupiter mengorbit pada jarak ${a.toLocaleString('id-ID')} km dengan periode ${f2(T, 2)} hari. Berapa massa Jupiter (dalam 10²⁷ kg)?`, ans: M / 1e27, unit: '×10²⁷ kg', tol: 0.03, sol: `M = 4π²a³/(GT²) ≈ ${f2(M / 1e27, 2)}×10²⁷ kg.`, hint: 'Kepler III versi Newton: a³/T² = GM/4π².' }; }
};
SIMCFG['a04-tide'] = { title: 'Akibat gaya pasang surut?', mission: 'm-tide',
  bins: [{ k: 'y', l: 'Ya, akibat pasang surut' }, { k: 'n', l: 'Bukan' }],
  items: [{ t: 'Bulan selalu menampakkan muka yang sama', b: 'y' }, { t: 'Gunung api aktif di Io', b: 'y' }, { t: 'Bulan menjauh ±3,8 cm per tahun', b: 'y' }, { t: 'Musim di Bumi', b: 'n', why: 'Akibat kemiringan sumbu 23,5°.' },
    { t: 'Hari di Bumi makin panjang perlahan', b: 'y' }, { t: 'Aurora di lintang tinggi', b: 'n', why: 'Partikel angin Matahari & medan magnet Bumi.' }, { t: 'Semburan air di kutub selatan Enceladus', b: 'y', why: 'Pemanasan pasut menjaga lautan bawah es tetap cair.' },
    { t: 'Komet Shoemaker-Levy 9 terpecah dekat Jupiter (1992)', b: 'y', why: 'Masuk batas Roche.' }, { t: 'Gerak retrograd Mars', b: 'n', why: 'Efek perspektif saat Bumi menyusul Mars.' }] };

/* jendela peluncuran: orbit eksentrik sederhana */
const EL = { E: { a: 1, e: 0.0167, w: 102.9, tp: 2024.008, T: 1.00004 }, Ma: { a: 1.5237, e: 0.0934, w: 336.0, tp: 2024.35, T: 1.8809 }, Sa: { a: 9.537, e: 0.0565, w: 92.4, tp: 2032.91, T: 29.457 } };
function hpos(p, t) { const M = 2 * Math.PI * (t - p.tp) / p.T, E = kepE(((M % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), p.e), nu = 2 * Math.atan2(Math.sqrt(1 + p.e) * Math.sin(E / 2), Math.sqrt(1 - p.e) * Math.cos(E / 2)), r = p.a * (1 - p.e * Math.cos(E)), L = p.w * D2R + nu; return [r * Math.cos(L), r * Math.sin(L)]; }
const dist = (k, t) => { const [x1, y1] = hpos(EL.E, t), [x2, y2] = hpos(EL[k], t); return Math.hypot(x2 - x1, y2 - y1); };
SIMCFG['a04-win'] = {
  title: 'Jarak Bumi ke Mars & Saturnus, 2023–2035', sub: 'Model orbit elips sederhana (akurasi ± beberapa hari)', w: 560, h: 300,
  params: [{ k: 't', l: 'Waktu', min: 2023, max: 2035, step: 1 / 24, v: 2025.04, fmt: v => { const y = Math.floor(v), m = Math.floor((v - y) * 12); return ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][m] + ' ' + y; } }],
  draw(ctx, P, S, W, H, K) {
    const p1 = K.plot({ x: 60, y: 14, w: 470, h: 110, x0: 2023, x1: 2035, y0: 0, y1: 2.8, nx: 12, ny: 4, xd: 0, yd: 1, yl: 'Mars (SA)' });
    p1.curve(t => dist('Ma', t), '#ff8a65', 2, 600); p1.vline(P.t, '#ffd54a'); const dm = dist('Ma', P.t); p1.dot(P.t, dm, '#ffd54a');
    const p2 = K.plot({ x: 60, y: 160, w: 470, h: 100, x0: 2023, x1: 2035, y0: 8, y1: 11, nx: 12, ny: 3, xd: 0, yd: 1, yl: 'Saturnus (SA)' });
    p2.curve(t => dist('Sa', t), '#d7a86e', 2, 600); p2.vline(P.t, '#ffd54a'); const ds = dist('Sa', P.t); p2.dot(P.t, ds, '#ffd54a'); S.dm = dm; S.ds = ds;
    let best = 9, bt = 0; for (let t = 2023; t < 2035; t += 0.005) { const d = dist('Ma', t); if (d < best) { best = d; bt = t; } } S.best = best; S.bt = bt;
  },
  info(P, S) { return `Jarak Mars ≈ ${f2(S.dm, 2)} SA (${Math.round(S.dm * 149.6)} juta km), Saturnus ≈ ${f2(S.ds, 2)} SA. Lembah grafik Mars = oposisi, tiap ±2,14 tahun, dan kedalamannya berbeda-beda karena orbit Mars eksentrik. Oposisi terdekat di rentang ini ±${f2(S.bt, 2)} (${Math.round(S.best * 149.6)} juta km). Lembah Saturnus berulang tiap ±1,04 tahun dan makin dalam menjelang perihelion Saturnus (±akhir 2032).`; },
  missions: [{ id: 'm-win', when: (P, S) => Math.abs(P.t - S.bt) < 0.15 }]
};

BANK[ID] = [
{ id:'a04-01', lv:'e', q:'Menurut hukum Kepler II, planet bergerak paling cepat saat berada di ...', opts:['aphelion','perihelion','titik simpul','kuadratur','oposisi'], ans:1, hints:['Luas sama dalam waktu sama.'], why:['Paling lambat.','Benar.','Tidak terkait.','Tidak terkait.','Tidak terkait.'] },
{ id:'a04-02', lv:'e', q:'Planet dengan sumbu semi-mayor 4 SA memiliki periode ...', opts:['2 tahun','4 tahun','8 tahun','16 tahun','64 tahun'], ans:2, hints:['T = a^1,5.'], why:['Tidak.','Tidak.','Benar.','Itu a².','Itu a³.'] },
{ id:'a04-03', lv:'m', q:'Planet dengan rapat massa sama dengan Bumi tetapi radius 2× memiliki g permukaan ...', opts:['4,9 m/s²','9,8 m/s²','19,6 m/s²','39,2 m/s²','78,4 m/s²'], ans:2, hints:['g ∝ ρR.'], why:['Terbalik.','Tidak.','Benar.','Itu ∝ R².','Itu ∝ R³.'] },
{ id:'a04-04', lv:'h', q:'Satelit buatan mengorbit pada ketinggian 95 km di atas Bumi (R = 6.378 km). Periodenya sekitar ...', opts:['24 menit','87 menit','120 menit','24 jam','27 hari'], ans:1, hints:['T = 2π√(r³/GM), r = 6.473 km.'], why:['Terlalu cepat.','Benar.','Terlalu lambat.','Geostasioner.','Bulan.'] },
{ id:'a04-05', lv:'m', q:'Komet dengan a = 18 SA dan e = 0,9 memiliki jarak perihelion ...', opts:['0,9 SA','1,8 SA','16,2 SA','18 SA','34,2 SA'], ans:1, hints:['r_p = a(1 − e).'], why:['Tidak.','Benar.','Tidak.','Itu a.','Itu aphelion.'] },
{ id:'a04-06', lv:'m', q:'Gaya pasang surut sebanding dengan jarak pangkat ...', opts:['−1','−2','−3','−4','+2'], ans:2, hints:['Selisih gravitasi antara dua sisi.'], why:['Potensial.','Gravitasi biasa.','Benar.','Tidak.','Tidak.'] },
{ id:'a04-07', lv:'h', q:'Mengapa Io sangat aktif secara vulkanik sedangkan Callisto tidak?', opts:['Io lebih dekat Matahari','Io dekat Jupiter dan orbitnya dibuat eksentrik oleh resonansi dengan Europa & Ganymede, sehingga terus diremas gaya pasang','Io lebih besar','Callisto terbuat dari es','Io tidak terkunci pasut'], ans:1, hints:['Pemanasan pasut + resonansi orbit.'], why:['Jaraknya ke Matahari hampir sama.','Benar.','Tidak.','Tidak menjelaskan sumber panas Io.','Io terkunci pasut.'] },
{ id:'a04-08', lv:'m', q:'Dilihat dari Mars, Bumi termasuk planet ...', opts:['superior','inferior','Jovian','kerdil','luar'], ans:1, hints:['Orbit Bumi di dalam orbit Mars.'], why:['Terbalik.','Benar.','Tidak.','Tidak.','Tidak.'] },
{ id:'a04-09', lv:'h', q:'Kecepatan lepas dari permukaan planet sama dengan ... kecepatan orbit di permukaannya.', opts:['½×','1×','√2×','2×','4×'], ans:2, hints:['√(2GM/R) vs √(GM/R).'], why:['Tidak.','Tidak.','Benar.','Tidak.','Tidak.'] },
{ id:'a04-10', lv:'m', q:'Perbandingan kecepatan di perihelion dan aphelion untuk e = 0,5 adalah ...', opts:['1','1,5','2','3','4'], ans:3, hints:['(1+e)/(1−e).'], why:['Hanya bila e = 0.','Tidak.','Tidak.','Benar.','Tidak.'] }
];
GUIDE[ID] = [
 { k:['kepler','elips','perihelion','aphelion','eksentrisitas'], a:'I: elips, Matahari di fokus. II: luas sama dalam waktu sama (cepat di perihelion). III: a³ = T² (SA, tahun). r_p = a(1−e), r_a = a(1+e).', alt:'Seperti pemain seluncur es yang berputar lebih cepat saat menarik lengannya (momentum sudut).' },
 { k:['gravitasi','newton','percepatan gravitasi','massa planet'], a:'F = Gm₁m₂/r²; g = GM/r² = (4/3)πGρR. Massa dari satelit: M = 4π²a³/(GT²).', alt:'Satelit adalah timbangan raksasa bagi planet induknya.' },
 { k:['orbit','satelit','periode satelit','kecepatan orbit','lepas','geostasioner'], a:'v = √(GM/r); T = 2π√(r³/GM), r dari pusat. v_lepas = √2 v_orbit. Geostasioner: r ≈ 42.164 km (h ≈ 35.786 km).', alt:'Satelit sebenarnya terus “jatuh”, tetapi bergerak menyamping cukup cepat sehingga selalu meleset dari Bumi.' },
 { k:['pasang surut','pasut','io','penguncian','sinkron','roche','resonansi'], a:'Gaya pasang ∝ 1/d³. Akibat: rotasi sinkron, Bulan menjauh, hari memanjang, pemanasan Io (pasut Jupiter + resonansi 1:2:4), batas Roche.', alt:'Io seperti bola karet yang terus diremas-remas sehingga menjadi panas.' },
 { k:['jendela peluncuran','hohmann','misi','mars','saturnus'], a:'Transfer Hohmann: elips penghubung dua orbit. Jendela Mars tiap periode sinodis (±26 bulan), sebelum oposisi. Saturnus: perlu gravity assist; jarak minimum dekat perihelion Saturnus (±2032).', alt:'Seperti melempar bola ke teman yang berlari: lempar ke tempat ia AKAN berada.' }
];
OSKEXP[78] = { hints:['Dari Mars, Bumi adalah planet inferior.','Konjungsi bawah = Bumi di antara Mars dan Matahari.'], why:['Maksimum terjadi saat elongasi maksimum (Mars–Bumi–Matahari 90°).','Benar: elongasi ≈ 0°.','Elongasi berubah terus.','Tidak ada alasan 60°.','Justru ditentukan revolusi.'] };
OSKEXP[90] = { hints:['Panas di Io berasal dari dalam, bukan dari Matahari.'], why:['Benar sebagian: resonansi menjaga orbit eksentrik.','Benar sebagian: pasut Jupiter meremas Io.','Radiasi Matahari di 5,2 SA terlalu lemah.','Benar: kombinasi A dan C.','B salah.'] };
OSKEXP[92] = { hints:['Rotasi melambat terus akibat pasut → sampai kapan?'], why:['Tidak ada dasar “eksponensial”.','Resonansi tidak tersirat dari data rotasi.','Benar: menuju rotasi sinkron (terkunci pasut).','Model hanya memuat gaya pasut.','Pasut memang mengubah rotasi.'] };
OSKEXP[99] = { hints:['Cari lembah (jarak minimum) pada grafik.','Mars: jendela menjelang oposisi; Saturnus: jarak minimum.'], why:['Saturnus 2026 tidak pada jarak minimum di grafik.','Benar (kunci resmi): Mars 2024, Saturnus 2032.','Mars 2030 tidak pada jendela yang sama dekatnya menurut grafik soal.','Grafik Saturnus berosilasi tahunan, tidak menurun konstan.','Jarak maksimum memboroskan bahan bakar dan waktu.'] };
})();
