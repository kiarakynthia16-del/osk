/* Chapter a05 – Tata Koordinat Langit & Astronomi Bola. Sumber: Diktat Bagian 3 Bab 5 (+ persamaan waktu, koreksi bujur; di luar diktat). */
(function () {
const ID = 'a05';
const MUTE = '#8b95a5', f2 = (v, d) => (+v).toFixed(d == null ? 1 : d).replace('.', ','), D2R = Math.PI / 180;
const lat = v => `${Math.abs(v)}° ${v >= 0 ? 'LU' : 'LS'}`;
CONTENT[ID] = {
  intro: 'Untuk menunjuk sebuah bintang kepada temanmu, kamu bisa bilang “di atas pohon itu”, tetapi astronom di negara lain butuh alamat yang sama untuk semua orang. Di chapter ini kamu belajar dua “alamat” langit: yang bergantung tempatmu berdiri, dan yang berlaku di seluruh dunia.',
  oskNote: 'OSK 2025 memuat 2 soal di sini (no. 81 deklinasi Matahari saat ekuinoks; no. 82 persamaan waktu). Tinggi kulminasi, bintang sirkumpolar, dan LST = RA + HA hampir pasti muncul di OSP.',
  sections: [
  { id: 's1', title: '1. Tata koordinat horizon', xp: 30, html: `
<p>Acuannya <b>horizon</b> pengamat. Posisi dinyatakan dengan <b>tinggi h</b> (altitude, 0° di horizon sampai 90° di zenit; jarak zenit z = 90° − h) dan <b>azimut A</b> (diukur sepanjang horizon dari titik utara/selatan; arah U–T–S–B searah jarum jam dilihat dari atas).</p>
<ul><li>(+) mudah dibayangkan langsung di langit.</li><li>(−) bergantung <b>tempat</b> (horizon tiap orang berbeda) dan <b>waktu</b> (berubah karena gerak harian).</li></ul>
<p><b>Meridian langit</b> = lingkaran besar melalui KLU, zenit, dan KLS. Benda <b>berkulminasi (transit)</b> saat melewati meridian: kulminasi atas = tertinggi.</p>`},
  { id: 's2', title: '2. Tata koordinat ekuatorial', xp: 35, html: `
<p>Acuannya <b>ekuator langit</b>. <b>Deklinasi δ</b> = jarak sudut dari ekuator langit (+ ke utara, − ke selatan), mirip lintang Bumi.</p>
<table class="tbl"><tr><th></th><th>Ekuatorial I (lokal)</th><th>Ekuatorial II (universal)</th></tr>
<tr><td>Bujur</td><td><b>Sudut jam HA</b>: dari meridian (kulminasi atas) ke arah barat, dalam jam (1 j = 15°)</td><td><b>Asensiorekta RA (α)</b>: dari titik Aries ke arah timur, 0–24 j</td></tr>
<tr><td>Sifat</td><td>berubah dengan waktu</td><td><b>tidak bergantung tempat & waktu</b> → dipakai di katalog bintang</td></tr></table>
<div class="formula">LST = RA + HA &nbsp;(LST: waktu bintang lokal = sudut jam titik Aries)</div>
<p>Saat sebuah bintang transit (HA = 0), LST = RA bintang itu. Waktu sideris 0 j: titik Aries di kulminasi atas. 1 hari sideris = 23 j 56 m 4,1 d.</p>
<p><b>Koordinat ekliptika</b> (bujur & lintang ekliptika) dipakai untuk Matahari dan anggota tata surya. Dalam setahun α☉ berubah 0 → 24 j dan δ☉ berubah antara −23,44° dan +23,44°.</p>
<div data-sim="sort" data-cfg="a05-coord"></div>`},
  { id: 's3', title: '3. Lintasan harian, kulminasi, sirkumpolar', xp: 40, html: `
<p>Setiap benda bergerak pada lingkaran kecil sejajar ekuator langit. Bagi pengamat di lintang φ:</p>
<div class="formula">h_kulminasi atas = 90° − |φ − δ| &nbsp;·&nbsp; cos H₀ = −tan φ · tan δ (lama di atas horizon = 2H₀)</div>
<ul><li><b>Sirkumpolar di atas horizon</b> (tak pernah terbenam): δ ≥ 90° − φ (BBU) atau δ ≤ −(90° − |φ|) (BBS).</li>
<li><b>Sirkumpolar di bawah horizon</b> (tak pernah terbit): δ ≤ φ − 90° (BBU) atau δ ≥ 90° − |φ| (BBS).</li>
<li>Bintang yang terbit tepat di titik timur (δ = 0) selalu terbit di titik timur dan terbenam di titik barat.</li></ul>
<div data-sim="lab" data-cfg="a05-sky"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 81</b>: saat ekuinoks Matahari di ekuator langit, <b>δ = 0°</b>. Cek: di 45° LU, h = 90° − |45° − 0°| = 45°, sesuai pengamatan.</div>`},
  { id: 's4', title: '4. Waktu Matahari & persamaan waktu', xp: 35, html: `
<ul><li><b>Waktu Matahari Menengah (WMM)</b> = sudut jam Matahari menengah + 12 jam (jam 0 saat Matahari menengah di kulminasi bawah).</li>
<li><b>Waktu sideris</b> = sudut jam titik Aries. Hari Matahari 24 j; hari sideris 23 j 56 m 4 d.</li></ul>
<p class="mute">Di luar diktat (sering di OSP):</p>
<p><b>Persamaan waktu (Equation of Time, EoT)</b> = waktu Matahari sejati − waktu Matahari menengah. Penyebabnya (1) <b>eksentrisitas orbit Bumi</b> (Matahari bergeser lebih cepat di ekliptika saat perihelion) dan (2) <b>kemiringan ekliptika</b> terhadap ekuator. Nilainya antara ±−14 menit (pertengahan Februari) dan ±+16 menit (awal November).</p>
<div class="formula">Waktu transit (waktu zona) = 12.00 + 4 menit × (bujur meridian zona − bujur pengamat) − EoT</div>
<p>Meridian zona Indonesia: WIB 105° BT, WITA 120° BT, WIT 135° BT.</p>
<div data-sim="lab" data-cfg="a05-eot"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 82</b>: transit Matahari lebih awal dari 12.00 waktu lokal pada awal November dijelaskan oleh <b>persamaan waktu</b> (kombinasi eksentrisitas orbit dan kemiringan sumbu).</div>
<ul class="summary"><li>Horizon (h, A): bergantung tempat & waktu. Ekuatorial II (α, δ): universal.</li><li>LST = RA + HA; saat transit LST = RA.</li><li>h_kulminasi = 90° − |φ − δ|; sirkumpolar bila δ ≥ 90° − φ (BBU).</li><li>Transit = 12.00 + 4′(λ_zona − λ) − EoT.</li></ul>`}
  ],
  missions: [
    { id: 'm-coord', text: 'Skor ≥ 80% di permainan sistem koordinat', xp: 10 },
    { id: 'm-circ', text: 'Buat bintang sirkumpolar di atas horizon', xp: 15 },
    { id: 'm-zen', text: 'Buat bintang melewati zenit', xp: 10 },
    { id: 'm-skyc', text: 'Selesaikan tantangan bola langit', xp: 15 },
    { id: 'm-eotc', text: 'Selesaikan tantangan waktu transit Matahari', xp: 15 }
  ]
};

SIMCFG['a05-coord'] = { title: 'Sistem koordinat yang mana?', mission: 'm-coord',
  bins: [{ k: 'h', l: 'Horizon' }, { k: 'e1', l: 'Ekuatorial I (HA, δ)' }, { k: 'e2', l: 'Ekuatorial II (α, δ)' }, { k: 'ek', l: 'Ekliptika' }],
  items: [{ t: 'Memakai azimut dan tinggi', b: 'h' }, { t: 'Koordinat di katalog bintang, sama untuk semua pengamat', b: 'e2' }, { t: 'Bujurnya diukur dari meridian ke arah barat dalam jam', b: 'e1' },
    { t: 'Paling cocok untuk posisi planet dan Matahari', b: 'ek' }, { t: 'Bujurnya diukur dari titik Aries ke timur dalam jam', b: 'e2' }, { t: 'Lingkaran dasarnya horizon pengamat', b: 'h' },
    { t: 'Lingkaran dasarnya bidang edar tahunan Matahari', b: 'ek' }, { t: 'Deklinasi tetap, tetapi bujurnya bertambah 15° tiap jam', b: 'e1' }] };

SIMCFG['a05-sky'] = {
  title: 'Bola langit pengamat', sub: 'Penampang meridian: utara di kiri, selatan di kanan. Titik kuning = bintang yang bergerak harian', w: 560, h: 290, anim: true,
  params: [{ k: 'phi', l: 'Lintang pengamat', min: -90, max: 90, step: 1, v: -7, fmt: lat }, { k: 'dec', l: 'Deklinasi bintang', min: -90, max: 90, step: 1, v: 40, fmt: v => (v > 0 ? '+' : '') + v + '°' }],
  speed() { return 0.6; },
  draw(ctx, P, S, W, H, K) {
    const cx = 160, cy = 150, R = 110, phi = P.phi * D2R, d = P.dec * D2R; K.rect(0, 0, W, H, '#0b1020');
    ctx.strokeStyle = '#4a5568'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke(); K.rect(cx - R - 10, cy, 2 * R + 20, H - cy, 'rgba(60,80,50,0.35)'); K.line(cx - R - 10, cy, cx + R + 10, cy, '#9ccc65', 2);
    K.text('U', cx - R - 18, cy + 4, { size: 11 }); K.text('S', cx + R + 18, cy + 4, { size: 11 }); K.text('Zenit', cx, cy - R - 6, { size: 10, c: MUTE });
    // sumbu kutub: arah KLU = sudut φ di atas horizon utara (kiri)
    const pu = [-Math.cos(phi), -Math.sin(phi)], eu = [Math.sin(phi), -Math.cos(phi)]; // eu: arah ekuator ke atas-selatan
    K.line(cx - pu[0] * R, cy - pu[1] * R, cx + pu[0] * R, cy + pu[1] * R, '#7cb8ff', 1, [4, 4]); K.text('KLU', cx + pu[0] * (R + 14), cy + pu[1] * (R + 14) + 4, { size: 10, c: '#7cb8ff' });
    K.line(cx - eu[0] * R, cy - eu[1] * R, cx + eu[0] * R, cy + eu[1] * R, '#ff8a65', 1); K.text("ekuator langit", cx - eu[0] * (R + 4) + 34, cy - eu[1] * (R + 4) + 4, { size: 9, c: '#ff8a65' });
    const P0 = [cx + Math.sin(d) * R * pu[0], cy + Math.sin(d) * R * pu[1]], a1 = [P0[0] + Math.cos(d) * R * eu[0], P0[1] + Math.cos(d) * R * eu[1]], a2 = [P0[0] - Math.cos(d) * R * eu[0], P0[1] - Math.cos(d) * R * eu[1]];
    K.line(a1[0], a1[1], a2[0], a2[1], '#ffd54a', 1.5, [2, 3]);
    const ha = S.t, sx = P0[0] + Math.cos(d) * R * Math.cos(ha) * eu[0], sy = P0[1] + Math.cos(d) * R * Math.cos(ha) * eu[1]; K.circle(sx, sy, 5, sy <= cy ? '#ffd54a' : '#6b5a20');
    const hu = 90 - Math.abs(P.phi - P.dec), x = -Math.tan(phi) * Math.tan(d); S.hu = hu; S.hl = Math.abs(P.phi + P.dec) - 90;
    S.state = S.hl >= 0 ? 'circ' : hu < 0 ? 'never' : 'rs'; const H0 = S.state === "rs" ? Math.acos(Math.max(-1, Math.min(1, x))) / D2R : null; S.H0 = H0;
    K.text(`kulminasi atas: h = ${f2(hu, 1)}°`, 330, 50, { al: 'left', b: 1 }); K.text(`kulminasi bawah: h = ${f2(S.hl, 1)}°`, 330, 75, { al: 'left', size: 11 });
    K.text(S.state === 'circ' ? 'SIRKUMPOLAR: tidak pernah terbenam' : S.state === 'never' ? 'TIDAK PERNAH TERBIT' : `di atas horizon ${f2(2 * H0 / 15, 2)} jam per hari`, 330, 105, { al: 'left', size: 11, c: S.state === 'rs' ? '#fff' : '#ffd54a' });
    K.text(`kulminasi di sebelah ${P.dec > P.phi ? 'utara' : P.dec < P.phi ? 'selatan' : 'zenit'} zenit`, 330, 130, { al: 'left', size: 11, c: MUTE });
  },
  info(P, S) { return `h = 90° − |φ − δ| = 90° − |${P.phi} − ${P.dec}| = ${f2(S.hu, 0)}°. ${S.state === 'circ' ? `Syarat sirkumpolar terpenuhi (|δ| ≥ 90° − |φ| dan sebelahan dengan kutub yang terlihat).` : S.state === 'never' ? 'Bintang berada di sekitar kutub langit yang tersembunyi di bawah horizon.' : Math.abs(P.phi) < 1 ? 'Di ekuator semua bintang terbit dan terbenam, masing-masing 12 jam di atas horizon.' : ''} Garis putus biru = sumbu kutub langit, tingginya = lintang.`; },
  missions: [{ id: 'm-circ', when: (P, S) => S.state === 'circ' && Math.abs(P.phi) < 80 }, { id: 'm-zen', when: (P, S) => Math.abs(S.hu - 90) < 0.5 }],
  challengeMission: 'm-skyc',
  challenge() { const r = Math.random();
    if (r < 0.35) { const phi = [-7, -6, 0, 30, 45, -35][Math.floor(Math.random() * 6)], d = [-60, -23, 0, 20, 38, 60][Math.floor(Math.random() * 6)], h = 90 - Math.abs(phi - d); return { q: `Pengamat di ${lat(phi)}. Bintang berdeklinasi ${d > 0 ? '+' : ''}${d}°. Berapa tinggi kulminasi atasnya?`, ans: h, unit: '°', tol: 0, abs: 0.5, sol: `h = 90° − |φ − δ| = 90° − |${phi} − (${d})| = ${h}°${h < 0 ? ' (negatif: tak pernah terbit)' : ''}.`, hint: 'φ LS dan δ selatan bernilai negatif.' }; }
    if (r < 0.7) { const phi = [-7, 30, 45, 60, -35][Math.floor(Math.random() * 5)], lim = phi >= 0 ? 90 - phi : -(90 + phi); return { q: `Pengamat di ${lat(phi)}. Berapa batas deklinasi agar bintang menjadi sirkumpolar di atas horizon? (jawab dengan tanda, mis. +60 atau −83)`, ans: lim, unit: '°', tol: 0, abs: 0.5, sol: phi >= 0 ? `BBU: δ ≥ 90° − φ = +${lim}°.` : `BBS: δ ≤ −(90° − |φ|) = ${lim}°.`, hint: 'Kutub langit yang terlihat setinggi |φ|.' }; }
    const ra = Math.floor(Math.random() * 24), ha = Math.floor(Math.random() * 12) - 4, lst = ((ra + ha) % 24 + 24) % 24; return { q: `Bintang berasensiorekta ${ra} j. Saat waktu bintang lokal (LST) ${lst} j, berapa sudut jam bintang itu (jam, positif = sudah lewat meridian ke barat)?`, ans: ha, unit: 'jam', tol: 0, abs: 0.05, sol: `HA = LST − RA = ${lst} − ${ra} = ${ha} j.`, hint: 'LST = RA + HA.' }; }
};

const eot = N => { const B = 2 * Math.PI * (N - 81) / 364; return 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B); };
const MN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'], CUM = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
const dstr = N => { let m = 11; while (CUM[m] >= N) m--; return `${N - CUM[m]} ${MN[m]}`; };
const zone = L => L < 112.5 ? [105, 'WIB'] : L < 127.5 ? [120, 'WITA'] : [135, 'WIT'];
const hms = m => { const t = 720 + m, H = Math.floor(t / 60), M = Math.floor(t - H * 60), s = Math.round((t - H * 60 - M) * 60); return `${String(H).padStart(2, '0')}.${String(M).padStart(2, '0')}.${String(s === 60 ? 59 : s).padStart(2, '0')}`; };
SIMCFG['a05-eot'] = {
  title: 'Persamaan waktu & transit Matahari', sub: 'Kapan Matahari tepat di meridian kotamu?', w: 560, h: 280,
  params: [{ k: 'N', l: 'Tanggal', min: 1, max: 365, step: 1, v: 307, fmt: dstr }, { k: 'L', l: 'Bujur pengamat', min: 95, max: 141, step: 0.5, v: 110.4, fmt: v => f2(v, 1) + '° BT' }],
  draw(ctx, P, S, W, H, K) {
    const pl = K.plot({ x: 50, y: 20, w: 300, h: 210, x0: 1, x1: 365, y0: -18, y1: 18, nx: 12, ny: 6, xd: 0, yd: 0, yl: 'EoT (menit)' });
    pl.hline(0, MUTE); pl.curve(eot, '#ffd54a', 2, 300); const E = eot(P.N); pl.dot(P.N, E, '#ff7043'); for (let i = 0; i < 12; i += 2) K.text(MN[i], pl.X(CUM[i] + 15), 262, { size: 9, c: MUTE });
    const [Lz, zn] = zone(P.L), corr = 4 * (Lz - P.L), tr = corr - E; S.E = E; S.corr = corr; S.tr = tr; S.zn = zn; S.Lz = Lz;
    K.text(`EoT = ${E > 0 ? '+' : ''}${f2(E, 1)} menit`, 380, 50, { al: 'left', b: 1 }); K.text(`koreksi bujur = 4′ × (${Lz} − ${f2(P.L, 1)}) = ${corr > 0 ? '+' : ''}${f2(corr, 1)} menit`, 380, 80, { al: 'left', size: 10 });
    K.text(`transit Matahari ≈ ${hms(tr)} ${zn}`, 380, 115, { al: 'left', size: 13, b: 1, c: '#ffd54a' });
  },
  info(P, S) { return `${dstr(P.N)}: Matahari sejati ${S.E > 0 ? 'mendahului' : 'tertinggal dari'} Matahari menengah ${f2(Math.abs(S.E), 1)} menit. ${P.L < S.Lz ? 'Kotamu di barat meridian zona, jadi Matahari transit lebih lambat.' : 'Kotamu di timur meridian zona, jadi Matahari transit lebih cepat.'} Rumus EoT pendekatan (galat ±1 menit).`; },
  challengeMission: 'm-eotc',
  challenge() { const L = [95.3, 106.8, 110.4, 112.7, 119.4, 124.8, 140.7][Math.floor(Math.random() * 7)], E = [-14, -6, 0, 4, 16][Math.floor(Math.random() * 5)], [Lz, zn] = zone(L), m = 4 * (Lz - L) - E;
    return { q: `Kota di ${f2(L, 1)}° BT (zona ${zn}, meridian ${Lz}° BT). Persamaan waktu hari itu ${E > 0 ? '+' : ''}${E} menit. Berapa menit setelah (+) atau sebelum (−) pukul 12.00 ${zn} Matahari transit?`, ans: m, unit: 'menit', tol: 0, abs: 0.3, sol: `Δt = 4′ × (${Lz} − ${f2(L, 1)}) − (${E}) = ${f2(m, 1)} menit → transit ±${hms(m).slice(0, 5)} ${zn}.`, hint: 'Transit = 12.00 + 4′(λ_zona − λ) − EoT.' }; }
};

BANK[ID] = [
{ id:'a05-01', lv:'e', q:'Koordinat yang tidak bergantung pada tempat dan waktu pengamatan adalah ...', opts:['azimut & tinggi','sudut jam & deklinasi','asensiorekta & deklinasi','tinggi & sudut jam','azimut & deklinasi'], ans:2, hints:['Yang dipakai di katalog bintang.'], why:['Horizon: bergantung tempat & waktu.','HA berubah dengan waktu.','Benar.','Campuran.','Campuran.'] },
{ id:'a05-02', lv:'m', q:'Bintang δ = +40° dilihat dari 7° LS berkulminasi atas pada ketinggian ...', opts:['33°','43°','47°','57°','83°'], ans:1, hints:['90° − |−7 − 40|.'], why:['Salah.','Benar.','Itu |φ − δ|.','Salah.','Salah.'] },
{ id:'a05-03', lv:'m', q:'Di 30° LU, bintang sirkumpolar (tak pernah terbenam) harus memiliki deklinasi ...', opts:['δ ≥ +30°','δ ≥ +60°','δ ≤ −60°','δ ≥ 0°','δ ≤ −30°'], ans:1, hints:['δ ≥ 90° − φ.'], why:['Tidak cukup.','Benar.','Itu tak pernah terbit.','Tidak.','Tidak.'] },
{ id:'a05-04', lv:'m', q:'Bintang berasensiorekta 6 j berkulminasi atas saat LST ...', opts:['0 j','6 j','12 j','18 j','24 j'], ans:1, hints:['Saat transit HA = 0.'], why:['Tidak.','Benar.','Tidak.','Tidak.','Tidak.'] },
{ id:'a05-05', lv:'e', q:'Di ekuator Bumi, setiap bintang berada di atas horizon selama ...', opts:['bergantung δ','12 jam','24 jam','6 jam','tidak pernah'], ans:1, hints:['tan φ = 0.'], why:['Di ekuator tidak bergantung δ.','Benar.','Tidak.','Tidak.','Tidak.'] },
{ id:'a05-06', lv:'h', q:'Kota di 110° BT (zona WIB). Bila EoT = +16 menit, Matahari transit sekitar pukul ...', opts:['11.24','11.40','12.00','12.20','12.36'], ans:0, hints:['12.00 + 4(105 − 110) − 16.'], why:['Benar: 12.00 − 20 − 16 menit.','Hanya EoT.','Tidak.','Tanda terbalik.','Tanda terbalik.'] },
{ id:'a05-07', lv:'m', q:'Persamaan waktu disebabkan oleh ...', opts:['rotasi Bumi yang melambat','eksentrisitas orbit Bumi dan kemiringan ekliptika','presesi','refraksi atmosfer','gerak Bulan'], ans:1, hints:['Dua sebab.'], why:['Terlalu kecil.','Benar.','Efek ribuan tahun.','Hanya memengaruhi terbit/terbenam.','Tidak.'] },
{ id:'a05-08', lv:'h', q:'Pengamat melihat Matahari saat ekuinoks berkulminasi 60° di atas horizon selatan. Lintangnya ...', opts:['30° LS','30° LU','60° LU','60° LS','0°'], ans:1, hints:['δ = 0 → h = 90° − |φ|; di selatan zenit → φ di utara.'], why:['Matahari akan di utara zenit.','Benar.','h akan 30°.','Salah.','h akan 90°.'] }
];
GUIDE[ID] = [
 { k:['horizon','azimut','tinggi','altitude','zenit'], a:'Horizon: tinggi h (0–90°) dan azimut A. Bergantung tempat & waktu. z = 90° − h.', alt:'Seperti menunjuk “30° di atas pohon kelapa sebelah timur”.' },
 { k:['ekuatorial','asensiorekta','deklinasi','sudut jam','lst','waktu bintang'], a:'Ekuatorial II: α (dari Aries ke timur) dan δ (universal). Ekuatorial I: HA (dari meridian ke barat). LST = RA + HA.', alt:'α, δ seperti alamat rumah; HA seperti “berapa jam lalu ia lewat depan rumahmu”.' },
 { k:['kulminasi','transit','sirkumpolar','terbit','terbenam'], a:'h = 90° − |φ − δ|. Sirkumpolar atas: δ ≥ 90° − φ (BBU). cos H₀ = −tan φ tan δ.', alt:'Di kutub semua bintang sirkumpolar; di ekuator tak satu pun.' },
 { k:['persamaan waktu','equation of time','eot','transit matahari','zona waktu','bujur'], a:'Transit = 12.00 + 4′(λ_zona − λ) − EoT. EoT −14 menit (Feb) sampai +16 menit (Nov), akibat eksentrisitas & kemiringan sumbu.', alt:'Jam Matahari dan jam tangan tidak pernah sepakat sepanjang tahun.' }
];
OSKEXP[81] = { hints:['Di mana Matahari saat ekuinoks?','Cek dengan h = 90° − |φ − δ|.'], why:['Jika δ = +45°, Matahari tepat di zenit (h = 90°).','Benar: δ = 0°, dan h = 90° − 45° = 45° cocok.','Itu ±solstis Desember.','Itu solstis Juni; ekuinoks bukan solstis.','h akan 0°.'] };
OSKEXP[82] = { hints:['Matahari sejati vs Matahari menengah.'], why:['Matahari sejati memang tidak selalu transit 12.00.','Cuaca tidak mengubah waktu transit.','Benar: persamaan waktu.','Posisi galaksi tidak relevan.','Gangguan gravitasi terhadap Matahari tidak relevan.'] };
})();
