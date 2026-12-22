/* Chapter a03 – Astrofisika. Sumber: Diktat Bagian 3 Bab 3 (benda hitam, magnitudo, kelas spektrum) (+ zona laik huni, umur bintang; di luar diktat). */
(function () {
const ID = 'a03';
const MUTE = '#8b95a5', f2 = (v, d) => (+v).toFixed(d == null ? 1 : d).replace('.', ','), lg = Math.log10;
const cls = T => T >= 30000 ? 'O' : T >= 11000 ? 'B' : T >= 7500 ? 'A' : T >= 6000 ? 'F' : T >= 5000 ? 'G' : T >= 3500 ? 'K' : 'M';
function bbRGB(T) { const t = T / 100; let r, g, b;
  r = t <= 66 ? 255 : 329.7 * Math.pow(t - 60, -0.1332); g = t <= 66 ? 99.47 * Math.log(t) - 161.1 : 288.1 * Math.pow(t - 60, -0.0755); b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5 * Math.log(t - 10) - 305;
  const c = v => Math.round(Math.max(0, Math.min(255, v))); return `rgb(${c(r)},${c(g)},${c(b)})`; }
const planck = (lnm, T) => { const l = lnm * 1e-9; return 1 / Math.pow(l, 5) / (Math.exp(0.014388 / (l * T)) - 1); };
CONTENT[ID] = {
  intro: 'Sebuah bintang adalah “surat” cahaya yang ditulis ribuan tahun lalu. Dari warnanya kita membaca suhunya, dari terangnya kita membaca jaraknya, dan dari garis-garis gelap di spektrumnya kita membaca bahan penyusunnya. Di chapter ini kamu belajar membaca surat itu.',
  oskNote: 'OSK 2025 memuat 2 soal di sini (no. 83: hukum Wien & kelas spektrum; no. 93: bintang katai merah dan zona laik huni). Hukum Wien, Stefan-Boltzmann, dan Pogson hampir selalu muncul di OSP.',
  sections: [
  { id: 's1', title: '1. Benda hitam & hukum Wien', xp: 35, html: `
<p><b>Benda hitam</b> adalah penyerap dan pemancar sempurna; dalam kesetimbangan termal, suhunya hanya ditentukan energi yang diserapnya. Ia tidak memancar merata: puncak pancarannya bergeser menurut suhu.</p>
<div class="formula">λ_maks · T = 0,2898 cm·K = 2,898 × 10⁻³ m·K &nbsp;(hukum Wien)</div>
<p>Bintang panas tampak <b>biru</b>, bintang dingin tampak <b>merah</b>. Matahari (±5.800 K) berpuncak di ±500 nm (hijau-kuning), tetapi tampak putih karena memancar di seluruh warna.</p>
<div data-sim="lab" data-cfg="a03-bb"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 83</b>: λ_maks = 450 nm → T = 2,898×10⁻³ / 4,5×10⁻⁷ ≈ <b>6.400 K</b> (kelas F), bukan 10.000 K. Kunci resmi B (kelas A, ±10.000 K) hanya “paling mendekati” di antara pilihan; kelas M (dingin), planet, nebula emisi, dan lubang hitam jelas salah. Garis Ca II (H & K) memang khas bintang F–G–K.</div>`},
  { id: 's2', title: '2. Fluks, luminositas, Stefan-Boltzmann', xp: 30, html: `
<div class="formula">F = σT⁴ &nbsp;·&nbsp; L = 4πR²σT⁴ &nbsp;·&nbsp; E = L / (4πd²)</div>
<p>σ = 5,67 × 10⁻⁸ W m⁻² K⁻⁴. <b>Fluks</b> F = energi per m² permukaan per detik; <b>luminositas</b> L = daya total bintang; <b>fluks yang diterima</b> E turun dengan kuadrat jarak.</p>
<p>Perbandingan cepat: L₁/L₂ = (R₁/R₂)² (T₁/T₂)⁴. Bintang dengan suhu 2× lebih tinggi dan radius sama memancarkan 16× lebih banyak.</p>
<p class="mute">Contoh: konstanta Matahari di Bumi ±1.361 W/m² = L☉ / (4π · (1 SA)²) dengan L☉ = 3,83 × 10²⁶ W.</p>`},
  { id: 's3', title: '3. Sistem magnitudo', xp: 35, html: `
<p>Mata menilai terang secara <b>logaritmik</b>. Bintang magnitudo 1 ternyata 100× lebih terang daripada magnitudo 6 (Herschel), sehingga Pogson mendefinisikan:</p>
<div class="formula">m₁ − m₂ = −2,5 log (E₁/E₂) &nbsp;·&nbsp; M₁ − M₂ = −2,5 log (L₁/L₂) &nbsp;·&nbsp; m − M = 5 log d − 5 (d dalam pc)</div>
<ul><li>Makin <b>besar</b> magnitudo, makin <b>redup</b>. Selisih 1 magnitudo = faktor 100^(1/5) ≈ 2,512.</li>
<li><b>Magnitudo semu (m)</b>: terang yang tampak. <b>Magnitudo mutlak (M)</b>: magnitudo bila bintang berada pada 10 pc (ukuran luminositas).</li>
<li>Batas mata telanjang ±6. Sirius m = −1,46 (bintang malam paling terang); Matahari m = −26,7, M = +4,83.</li></ul>
<div data-sim="lab" data-cfg="a03-mag"></div>`},
  { id: 's4', title: '4. Kelas spektrum', xp: 30, html: `
<table class="tbl"><tr><th>Kelas</th><th>Warna</th><th>Suhu (diktat)</th><th>Contoh</th></tr>
<tr><td>O</td><td>biru</td><td>&gt; 30.000 K</td><td>10 Lacertae</td></tr><tr><td>B</td><td>biru</td><td>11.000–30.000 K</td><td>Rigel, Spica</td></tr>
<tr><td>A</td><td>biru(-putih)</td><td>7.500–11.000 K</td><td>Sirius, Vega</td></tr><tr><td>F</td><td>putih kebiruan</td><td>6.000–7.500 K</td><td>Canopus, Procyon</td></tr>
<tr><td>G</td><td>putih kekuningan</td><td>5.000–6.000 K</td><td>Matahari, Capella</td></tr><tr><td>K</td><td>jingga</td><td>3.500–5.000 K</td><td>Arcturus, Aldebaran</td></tr>
<tr><td>M</td><td>merah</td><td>&lt; 3.500 K</td><td>Betelgeuse, Antares</td></tr></table>
<p class="mute">Catatan: diktat menulis kelas M “2.500–3.000 K”; rentang yang lazim dipakai adalah ±2.400–3.500 K, sehingga ada celah 3.000–3.500 K di diktat. Subkelas 0–9: angka besar = lebih dingin (G2 lebih panas daripada G8). Jembatan keledai: “Oh Be A Fine Girl/Guy, Kiss Me”.</p>
<p>Garis serapan yang dominan bergantung suhu: O (He II), B (He I), <b>A (hidrogen Balmer terkuat)</b>, F–G (logam terionisasi, <b>Ca II</b> menguat), K (logam netral), M (molekul TiO).</p>
<div data-sim="sort" data-cfg="a03-class"></div>`},
  { id: 's5', title: '5. Massa bintang, umur, dan zona laik huni', xp: 30, html: `
<p class="mute">Di luar diktat, tetapi muncul di OSK 2025 no. 93.</p>
<ul><li>Bintang deret utama: L ∝ M^~3,5, sedangkan bahan bakar ∝ M → <b>umur ∝ M^−2,5</b>. Matahari ±10 miliar tahun; bintang 10 M☉ hanya ±30 juta tahun; katai merah 0,2 M☉ lebih dari 1 triliun tahun.</li>
<li><b>Zona laik huni</b> (air cair di permukaan): kira-kira 0,95√L sampai 1,37√L SA (L dalam L☉). Katai merah redup → zona sangat dekat → planet sering <b>terkunci pasut</b> dan terpapar flare.</li></ul>
<div data-sim="lab" data-cfg="a03-hz"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 93</b>: katai merah menjadi target utama karena <b>umurnya sangat panjang</b> (memberi waktu evolusi kehidupan; juga sangat banyak jumlahnya dan planetnya lebih mudah dideteksi). Luminositasnya rendah, flare UV-nya justru sering kuat, dan penguncian pasut justru masalah (sisi siang–malam ekstrem).</div>
<ul class="summary"><li>Wien: λ_maks T = 2,898×10⁻³ m·K.</li><li>L = 4πR²σT⁴; E = L/4πd².</li><li>m₁ − m₂ = −2,5 log(E₁/E₂); m − M = 5 log d − 5.</li><li>OBAFGKM dari panas ke dingin.</li><li>Umur ∝ M^−2,5; zona laik huni ∝ √L.</li></ul>`}
  ],
  missions: [
    { id: 'm-sun', text: 'Atur suhu menjadi bintang seperti Matahari (kelas G)', xp: 10 },
    { id: 'm-bbc', text: 'Selesaikan tantangan Wien / Stefan-Boltzmann', xp: 15 },
    { id: 'm-eye', text: 'Buat bintang berada tepat di batas mata telanjang', xp: 10 },
    { id: 'm-magc', text: 'Selesaikan tantangan magnitudo', xp: 15 },
    { id: 'm-class', text: 'Skor ≥ 80% di permainan kelas spektrum', xp: 10 },
    { id: 'm-hz', text: 'Lihat zona laik huni katai merah', xp: 10 }
  ]
};

SIMCFG['a03-bb'] = {
  title: 'Spektrum benda hitam', sub: 'Kurva Planck (dinormalkan ke puncaknya) dan warna bintang', w: 560, h: 280,
  params: [{ k: 'T', l: 'Suhu permukaan', min: 2500, max: 40000, step: 100, v: 5800, u: 'K', fmt: v => v.toLocaleString('id-ID') }],
  draw(ctx, P, S, W, H, K) {
    const T = P.T, lm = 2.898e6 / T; S.lm = lm; S.c = cls(T);
    const pl = K.plot({ x: 50, y: 20, w: 340, h: 220, x0: 100, x1: 2000, y0: 0, y1: 1.05, nx: 6, ny: 5, xd: 0, yd: 1, xl: 'panjang gelombang (nm)', yl: 'intensitas relatif' });
    for (let l = 380; l < 750; l += 5) { const hue = 270 - (l - 380) / 370 * 270; ctx.fillStyle = `hsla(${hue},90%,55%,0.25)`; ctx.fillRect(pl.X(l), 20, pl.X(l + 5) - pl.X(l) + 0.5, 220); }
    const pm = planck(Math.max(100, Math.min(2000, lm)), T) || 1, norm = lm >= 100 && lm <= 2000 ? planck(lm, T) : Math.max(...Array.from({ length: 50 }, (_, i) => planck(100 + i * 38, T)));
    pl.curve(l => planck(l, T) / norm, '#fff', 2, 300); if (lm >= 100) pl.vline(lm, '#ffd54a'); void pm;
    K.circle(475, 110, 55, bbRGB(T)); K.text(`kelas ${S.c}`, 475, 195, { b: 1, size: 14 }); K.text(`λ_maks = ${Math.round(lm)} nm`, 475, 215, { size: 11, c: '#ffd54a' }); K.text(`F = σT⁴ = ${f2(5.67e-8 * T ** 4 / 1e7, 2)}×10⁷ W/m²`, 475, 235, { size: 10, c: MUTE });
  },
  info(P, S) { return `Suhu ${P.T.toLocaleString('id-ID')} K → λ_maks = 2,898×10⁶ / T ≈ ${Math.round(S.lm)} nm${S.lm < 380 ? ' (ultraviolet: bintang tampak biru-putih)' : S.lm > 750 ? ' (inframerah: bintang tampak merah)' : ' (cahaya tampak)'}. Kelas spektrum ${S.c}. Pita pelangi = rentang cahaya tampak.`; },
  missions: [{ id: 'm-sun', when: (P, S) => S.c === 'G' }],
  challengeMission: 'm-bbc',
  challenge() { const r = Math.random();
    if (r < 0.4) { const l = [300, 450, 500, 650, 900][Math.floor(Math.random() * 5)]; return { q: `Puncak spektrum sebuah bintang berada di ${l} nm. Berapa suhu permukaannya (K)?`, ans: 2.898e6 / l, unit: 'K', tol: 0.02, sol: `T = 2,898×10⁻³ / (${l}×10⁻⁹) ≈ ${Math.round(2.898e6 / l).toLocaleString('id-ID')} K → kelas ${cls(2.898e6 / l)}.`, hint: 'λ_maks T = 2,898×10⁻³ m·K.' }; }
    if (r < 0.7) { const rr = [2, 3, 0.5][Math.floor(Math.random() * 3)], tt = [2, 0.5, 1.5][Math.floor(Math.random() * 3)], L = rr * rr * tt ** 4; return { q: `Bintang A memiliki radius ${f2(rr, 1)}× dan suhu ${f2(tt, 1)}× bintang B. Berapa kali luminositas A dibanding B?`, ans: L, unit: '×', tol: 0.01, sol: `L ∝ R²T⁴ = ${f2(rr * rr, 2)} × ${f2(tt ** 4, 4)} = ${f2(L, 3)}.`, hint: 'L = 4πR²σT⁴.' }; }
    const T = [4000, 6000, 10000][Math.floor(Math.random() * 3)], F = 5.67e-8 * T ** 4; return { q: `Berapa fluks permukaan (W/m²) benda hitam bersuhu ${T.toLocaleString('id-ID')} K? Tulis dalam satuan 10⁶ W/m².`, ans: F / 1e6, unit: '×10⁶ W/m²', tol: 0.02, sol: `F = σT⁴ = 5,67×10⁻⁸ × ${T}⁴ ≈ ${f2(F / 1e6, 1)}×10⁶ W/m².`, hint: 'F = σT⁴.' }; }
};

SIMCFG['a03-mag'] = {
  title: 'Magnitudo & jarak', sub: 'Pilih luminositas dan jarak bintang; lihat magnitudo semu dan mutlaknya', w: 560, h: 240,
  params: [{ k: 'lL', l: 'Luminositas (log L/L☉)', min: -2, max: 5, step: 0.1, v: 0, fmt: v => `${f2(Math.pow(10, v), v < 0 ? 3 : v < 2 ? 1 : 0)} L☉` }, { k: 'ld', l: 'Jarak (log d/pc)', min: 0, max: 4, step: 0.05, v: 1, fmt: v => `${f2(Math.pow(10, v), v < 2 ? 1 : 0)} pc` }],
  draw(ctx, P, S, W, H, K) {
    const M = 4.83 - 2.5 * P.lL, d = Math.pow(10, P.ld), m = M + 5 * P.ld - 5; S.M = M; S.m = m; S.d = d; K.rect(0, 0, W, H, '#05070d');
    const br = Math.max(0, Math.min(1, (7 - m) / 9)); K.circle(140, 110, 4 + 26 * br, `rgba(255,250,230,${(0.15 + 0.85 * br).toFixed(2)})`); if (m > 6) K.text('tak terlihat mata telanjang', 140, 175, { size: 10, c: '#ff8a65' });
    const X = v => 300 + (v + 2) / 20 * 240; K.line(300, 120, 540, 120, '#4a5568', 1); for (let v = -2; v <= 18; v += 2) { K.line(X(v), 116, X(v), 124, '#4a5568', 1); K.text(v, X(v), 138, { size: 9, c: MUTE }); }
    K.rect(X(6), 104, 1.5, 32, '#ffd54a'); K.text('batas mata', X(6), 98, { size: 9, c: '#ffd54a' });
    K.circle(X(Math.max(-2, Math.min(18, m))), 120, 6, '#7cb8ff'); K.circle(X(Math.max(-2, Math.min(18, M))), 120, 4, '#ff8a65');
    K.text(`m = ${f2(m, 2)}`, 300, 170, { al: 'left', c: '#7cb8ff', b: 1 }); K.text(`M = ${f2(M, 2)}`, 300, 192, { al: 'left', c: '#ff8a65', b: 1 }); K.text(`m − M = 5 log d − 5 = ${f2(m - M, 2)}`, 300, 214, { al: 'left', size: 11 });
  },
  info(P, S) { return `M = 4,83 − 2,5 log(L/L☉) = ${f2(S.M, 2)}; pada jarak ${f2(S.d, S.d < 100 ? 1 : 0)} pc, m = M + 5 log d − 5 = ${f2(S.m, 2)}. ${S.d < 10.5 && S.d > 9.5 ? 'Pada 10 pc, m = M (definisi magnitudo mutlak).' : S.m < S.M ? 'Lebih dekat dari 10 pc → tampak lebih terang dari magnitudo mutlaknya.' : 'Lebih jauh dari 10 pc → tampak lebih redup.'}`; },
  missions: [{ id: 'm-eye', when: (P, S) => Math.abs(S.m - 6) < 0.15 }],
  challengeMission: 'm-magc',
  challenge() { const r = Math.random();
    if (r < 0.34) { const dm = [1, 2.5, 5, 7.5, 10][Math.floor(Math.random() * 5)]; return { q: `Bintang A bermagnitudo ${f2(dm + 1, 1)} dan bintang B bermagnitudo 1. Berapa kali B lebih terang daripada A?`, ans: Math.pow(10, 0.4 * dm), unit: '×', tol: 0.02, sol: `E_B/E_A = 10^(0,4 × ${f2(dm, 1)}) ≈ ${f2(Math.pow(10, 0.4 * dm), 1)}.`, hint: 'Selisih 5 magnitudo = 100×.' }; }
    if (r < 0.67) { const M = [-1, 0, 2, 4.8][Math.floor(Math.random() * 4)], d = [5, 20, 100, 1000][Math.floor(Math.random() * 4)]; return { q: `Bintang bermagnitudo mutlak ${f2(M, 1)} berada pada jarak ${d} pc. Berapa magnitudo semunya?`, ans: M + 5 * lg(d) - 5, unit: 'mag', tol: 0, abs: 0.05, sol: `m = M + 5 log d − 5 = ${f2(M, 1)} + ${f2(5 * lg(d), 2)} − 5 = ${f2(M + 5 * lg(d) - 5, 2)}.`, hint: 'm − M = 5 log d − 5.' }; }
    const dm = [1, 2, 5][Math.floor(Math.random() * 3)]; return { q: `Dua bintang memiliki luminositas sama. Magnitudo semu A lebih besar ${dm} magnitudo daripada B. Berapa perbandingan jarak r_A/r_B?`, ans: Math.pow(10, dm / 5), unit: '×', tol: 0.01, sol: `E ∝ 1/r² → r_A/r_B = 10^(Δm/5) = ${f2(Math.pow(10, dm / 5), 3)}.`, hint: 'Δm = 5 log(r_A/r_B).' }; }
};
SIMCFG['a03-class'] = { title: 'Kelas spektrum berapa?', mission: 'm-class',
  bins: ['O', 'B', 'A', 'F', 'G', 'K', 'M'].map(k => ({ k, l: k })),
  items: [{ t: 'Suhu 3.200 K, merah, pita molekul TiO', b: 'M' }, { t: 'Sirius, garis Balmer hidrogen terkuat', b: 'A' }, { t: 'Matahari, 5.800 K', b: 'G' }, { t: 'Suhu 45.000 K, garis helium terionisasi', b: 'O' },
    { t: 'Rigel, biru, 12.000 K', b: 'B' }, { t: 'Arcturus, jingga, 4.300 K', b: 'K' }, { t: 'λ_maks = 450 nm (T ≈ 6.400 K)', b: 'F', why: 'T = 2,898×10⁶/450 ≈ 6.440 K.' }, { t: 'Betelgeuse', b: 'M' }, { t: 'Procyon, 6.500 K', b: 'F' }] };

SIMCFG['a03-hz'] = {
  title: 'Zona laik huni', sub: 'Pilih massa bintang deret utama', w: 560, h: 260,
  params: [{ k: 'M', l: 'Massa bintang', min: 0.1, max: 5, step: 0.05, v: 1, u: 'M☉', d: 2 }],
  draw(ctx, P, S, W, H, K) {
    const L = Math.pow(P.M, 3.5), age = 10 * Math.pow(P.M, -2.5), hi = 0.95 * Math.sqrt(L), ho = 1.37 * Math.sqrt(L), T = 5800 * Math.pow(P.M, 0.5); S.L = L; S.age = age; S.hi = hi; S.ho = ho;
    K.rect(0, 0, W, H, '#05070d'); const X = a => 40 + 480 * Math.log10(a / 0.01) / 4; // 0,01–100 SA
    K.rect(X(hi), 60, X(ho) - X(hi), 120, 'rgba(76,175,80,0.35)'); K.text('zona laik huni', (X(hi) + X(ho)) / 2, 54, { size: 10, c: '#9ccc65' });
    K.circle(30, 120, 8 + 10 * Math.min(1.5, Math.pow(P.M, 0.6)), bbRGB(T)); K.line(40, 200, 520, 200, '#4a5568', 1);
    for (const a of [0.01, 0.1, 1, 10, 100]) { K.line(X(a), 196, X(a), 204, '#4a5568', 1); K.text(String(a).replace('.', ','), X(a), 218, { size: 9, c: MUTE }); } K.text('jarak (SA, skala log)', 280, 236, { size: 10, c: MUTE });
    const lock = 0.4 * Math.pow(P.M, 1 / 3); K.rect(40, 185, Math.max(0, X(lock) - 40), 6, '#ff8a65'); K.text('± zona penguncian pasut', 44, 180, { al: 'left', size: 9, c: '#ff8a65' });
    K.circle(X(1), 120, 4, '#2b6cb0'); K.text('Bumi', X(1), 108, { size: 9 });
    S.locked = ho < lock * 1.2;
  },
  info(P, S) { return `L ≈ M^3,5 = ${f2(S.L, S.L < 1 ? 3 : 1)} L☉; zona laik huni ≈ ${f2(S.hi, 3)}–${f2(S.ho, 3)} SA; umur deret utama ≈ ${S.age > 1000 ? f2(S.age / 1000, 1) + ' triliun' : f2(S.age, S.age < 1 ? 2 : 1) + ' miliar'} tahun. ${P.M < 0.5 ? 'Katai merah: umur sangat panjang (keunggulan utama), tetapi zona laik huni sangat dekat → planet terkunci pasut dan terpapar flare.' : P.M > 2 ? 'Bintang masif: zona luas, tetapi umurnya terlalu pendek untuk evolusi kehidupan kompleks.' : 'Bintang mirip Matahari.'} (Rumus pendekatan, model sederhana.)`; },
  missions: [{ id: 'm-hz', when: (P, S) => P.M <= 0.3 }]
};

BANK[ID] = [
{ id:'a03-01', lv:'e', q:'Menurut hukum Wien, bintang yang lebih panas memiliki λ_maks ...', opts:['lebih panjang','lebih pendek','sama','nol','tak hingga'], ans:1, hints:['λ_maks ∝ 1/T.'], why:['Terbalik.','Benar.','Tidak.','Tidak.','Tidak.'] },
{ id:'a03-02', lv:'m', q:'Bintang bersuhu 9.660 K memiliki λ_maks sekitar ...', opts:['100 nm','300 nm','500 nm','966 nm','3.000 nm'], ans:1, hints:['2,898×10⁶ / 9.660.'], why:['Salah.','Benar.','Itu ±5.800 K.','Salah.','Salah.'] },
{ id:'a03-03', lv:'m', q:'Dua bintang beradius sama; suhu A 2× suhu B. Luminositas A ... luminositas B.', opts:['2×','4×','8×','16×','32×'], ans:3, hints:['L ∝ T⁴.'], why:['Tidak.','Itu T².','Itu T³.','Benar.','Tidak.'] },
{ id:'a03-04', lv:'e', q:'Bintang bermagnitudo 1 dibandingkan bintang bermagnitudo 6 lebih terang ...', opts:['5×','2,5×','100×','6×','1.000×'], ans:2, hints:['Definisi Pogson.'], why:['Skala logaritmik.','Itu per 1 magnitudo.','Benar.','Tidak.','Tidak.'] },
{ id:'a03-05', lv:'m', q:'Bintang dengan M = 0 dan m = 5 berjarak ...', opts:['1 pc','10 pc','50 pc','100 pc','1.000 pc'], ans:3, hints:['m − M = 5 log d − 5.'], why:['Salah.','Itu bila m = M.','Salah.','Benar: 5 log d = 10.','Salah.'] },
{ id:'a03-06', lv:'h', q:'Dua bintang luminositasnya sama; selisih magnitudo semunya 5. Perbandingan jaraknya ...', opts:['5','10','25','100','2,5'], ans:1, hints:['Δm = 5 log(r₁/r₂).'], why:['Tidak.','Benar.','Tidak.','Itu perbandingan fluks.','Tidak.'] },
{ id:'a03-07', lv:'e', q:'Urutan kelas spektrum dari terpanas ke terdingin ...', opts:['MKGFABO','OBAFGKM','ABFGKMO','OBAGFKM','BOAFGKM'], ans:1, hints:['Oh Be A Fine Girl Kiss Me.'], why:['Terbalik.','Benar.','Salah.','Salah.','Salah.'] },
{ id:'a03-08', lv:'m', q:'Matahari termasuk kelas spektrum ...', opts:['O','A','F','G','M'], ans:3, hints:['5.800 K.'], why:['Terlalu panas.','Terlalu panas.','Sedikit lebih panas.','Benar (G2).','Terlalu dingin.'] },
{ id:'a03-09', lv:'h', q:'Bintang bermassa 2 M☉ memiliki umur deret utama kira-kira (Matahari 10 miliar tahun) ...', opts:['20 miliar tahun','10 miliar tahun','5 miliar tahun','1,8 miliar tahun','100 juta tahun'], ans:3, hints:['umur ∝ M^−2,5.'], why:['Terbalik.','Tidak.','Itu ∝ 1/M.','Benar: 10 × 2^−2,5 ≈ 1,8.','Terlalu pendek.'] },
{ id:'a03-10', lv:'m', q:'Bila jarak bintang dijadikan 2×, fluks yang diterima menjadi ...', opts:['2×','½×','¼×','4×','tetap'], ans:2, hints:['E = L/4πd².'], why:['Tidak.','Itu 1/d.','Benar.','Terbalik.','Tidak.'] }
];
GUIDE[ID] = [
 { k:['wien','lambda maks','benda hitam','warna bintang','suhu bintang'], a:'λ_maks T = 2,898×10⁻³ m·K. Panas → biru, dingin → merah. Matahari ±500 nm.', alt:'Besi yang dipanaskan: merah → jingga → putih kebiruan.' },
 { k:['stefan','luminositas','fluks','sigma'], a:'F = σT⁴; L = 4πR²σT⁴; E = L/4πd². Rasio: L₁/L₂ = (R₁/R₂)²(T₁/T₂)⁴.', alt:'Gandakan suhu → 16× daya: suhu “berpangkat empat”.' },
 { k:['magnitudo','pogson','semu','mutlak','modulus jarak'], a:'m₁ − m₂ = −2,5 log(E₁/E₂). 5 mag = 100×. M = magnitudo pada 10 pc. m − M = 5 log d − 5.', alt:'Magnitudo seperti peringkat lomba: angka kecil = juara (terang).' },
 { k:['kelas spektrum','obafgkm','spektrum bintang','garis serapan'], a:'O (>30.000 K) B A F G K M (<3.500 K). A: Balmer terkuat; F–G: Ca II; M: TiO. Subkelas 0–9: angka besar lebih dingin.', alt:'Oh Be A Fine Girl/Guy, Kiss Me.' },
 { k:['laik huni','habitable','katai merah','umur bintang'], a:'Zona laik huni ≈ 0,95–1,37 √L SA. Umur ∝ M^−2,5. Katai merah: umur sangat panjang, tetapi zona sangat dekat (penguncian pasut, flare).', alt:'Katai merah seperti lilin kecil yang menyala sangat lama: hangatnya hanya terasa bila kita duduk sangat dekat.' }
];
OSKEXP[83] = { hints:['Hitung T dengan hukum Wien.','Lalu cari opsi paling mendekati.'], why:['Kelas M: λ_maks > 830 nm.','Kunci resmi. Catatan: perhitungan memberi ±6.400 K (kelas F); B hanya paling mendekati.','Planet tidak memancarkan spektrum benda hitam bersuhu ribuan K.','Nebula emisi menunjukkan garis emisi, bukan absorpsi.','Lubang hitam tidak memancarkan spektrum seperti ini.'] };
OSKEXP[93] = { hints:['Apa keunggulan utama katai merah dibanding bintang lain?'], why:['Luminositas katai merah rendah.','Benar: umur sangat panjang.','Tidak ada kecenderungan seperti itu.','Katai merah justru sering mengeluarkan flare UV kuat.','Penguncian pasut membuat sisi siang–malam ekstrem; itu tantangan, bukan alasan.'] };
})();
