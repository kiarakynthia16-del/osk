/* Chapter m05 – Fenomena Optik di Atmosfer. Sumber: Diktat Bagian 2 Bab 5 (+ sudut pelangi 42°/51°, Rayleigh λ⁻⁴, korona, fatamorgana; di luar diktat). */
(function () {
const ID = 'm05';
CONTENT[ID] = {
  intro: 'Mengapa langit biru tetapi senja jingga? Mengapa pelangi selalu muncul di arah berlawanan dengan Matahari? Atmosfer adalah laboratorium optik raksasa: molekul udara, tetes hujan, dan kristal es masing-masing “mengolah” cahaya dengan caranya sendiri.',
  oskNote: 'Tidak ada soal optik di OSK 2025, tetapi topik ini pernah keluar di OSK/OSP tahun lain (warna langit, halo, pelangi). Bobot jam belajarnya kecil, jadi kuasai konsep intinya saja.',
  sections: [
  { id: 's1', title: '1. Hamburan: langit biru & awan putih', xp: 25, html: `
<ul><li><b>Hamburan Rayleigh</b>: oleh partikel jauh lebih kecil dari panjang gelombang (molekul N₂, O₂). Intensitas ∝ <b>1/λ⁴</b>: biru (450 nm) dihamburkan ±4–5× lebih kuat daripada merah (700 nm) → <b>langit biru</b>. Mata kita lebih peka biru daripada ungu, dan sebagian ungu terserap di atmosfer atas, sehingga langit tampak biru, bukan ungu.</li>
<li><b>Senja/fajar jingga-merah</b>: cahaya menempuh lintasan atmosfer sangat panjang (hingga ±40×), sehingga biru telah terhambur habis dan yang tersisa merah-jingga.</li>
<li><b>Hamburan Mie</b>: partikel seukuran atau lebih besar dari λ (tetes awan, aerosol). Hampir tidak bergantung λ → <b>awan putih</b>, langit berkabut keputihan.</li>
<li><b>Dasar awan tebal gelap</b>: cahaya habis dihamburkan/dipantulkan ke atas sebelum menembus awan.</li>
<li><b>Twilight</b>: langit tetap terang setelah Matahari terbenam karena hamburan cahaya oleh atmosfer atas.</li></ul>
<div data-sim="lab" data-cfg="m05-sky"></div>`},
  { id: 's2', title: '2. Pelangi: refraksi + pantulan dalam tetes air', xp: 25, html: `
<p>Cahaya masuk tetes (dibiaskan dan diurai menjadi warna), <b>dipantulkan sekali</b> di dinding belakang, lalu dibiaskan keluar. Sudut deviasi minimum membuat cahaya terkonsentrasi pada <b>±42°</b> dari <b>titik antisolar</b> (titik tepat berlawanan Matahari).</p>
<ul><li><b>Pelangi primer</b>: 1 pantulan, ±40–42°, merah di luar, ungu di dalam.</li>
<li><b>Pelangi sekunder</b>: 2 pantulan, ±50–53°, lebih redup, urutan warna <b>terbalik</b>. Langit di antara keduanya lebih gelap (<i>pita gelap Alexander</i>).</li>
<li>Syarat: Matahari di belakang pengamat, tetes hujan di depan, dan <b>elevasi Matahari &lt; 42°</b> (karena itu pelangi muncul pagi/sore, bukan siang bolong, kecuali dilihat dari pesawat/gunung).</li></ul>
<div data-sim="lab" data-cfg="m05-bow"></div>`},
  { id: 's3', title: '3. Kristal es, difraksi & refraksi udara', xp: 20, html: `
<ul><li><b>Halo 22°</b>: lingkaran di sekitar Matahari/Bulan akibat <b>refraksi</b> dalam jutaan kristal es heksagonal acak di awan <b>sirostratus</b> (prisma 60°, deviasi minimum 22°). Halo menandakan front hangat mungkin mendekat. <b>Sundog</b> (parhelion): bintik terang di ±22° kiri-kanan Matahari dari kristal pelat yang mendatar. Ada pula pilar cahaya (pantulan pada kristal pelat).</li>
<li><b>Korona</b> (di luar diktat): cincin berwarna kecil (beberapa derajat) di sekitar Bulan akibat <b>difraksi</b> oleh tetes air kecil seragam (awan tipis Ac/As). Berbeda dengan halo yang besar (22°) dan berasal dari es.</li>
<li><b>Glory</b>: cincin warna di sekitar bayangan pesawat di awan (difraksi + hamburan balik).</li>
<li><b>Fatamorgana</b>: refraksi oleh gradien suhu udara (indeks bias berubah). <i>Inferior mirage</i>: “genangan air” di aspal panas. <i>Superior mirage</i>: kapal tampak melayang di atas laut dingin.</li>
<li><b>Bintang berkelip</b> (twinkling): turbulensi udara mengubah-ubah indeks bias.</li></ul>
<div data-sim="sort" data-cfg="m05-proc"></div>
<ul class="summary"><li>Rayleigh ∝ λ⁻⁴ → langit biru; lintasan panjang → senja merah.</li><li>Mie → awan putih.</li><li>Pelangi: tetes air, refraksi + pantulan, 42° dari titik antisolar.</li><li>Halo 22°: kristal es (sirostratus). Korona: difraksi tetes air kecil.</li></ul>`}
  ],
  missions: [
    { id: 'm-sunset', text: 'Buat langit senja jingga dengan menurunkan Matahari', xp: 10 },
    { id: 'm-nobow', text: 'Temukan elevasi Matahari ketika pelangi primer tidak terlihat', xp: 15 },
    { id: 'm-proc', text: 'Skor ≥ 80% di permainan proses optik', xp: 15 }
  ]
};
function skyRGB(el, aer) { // elevasi Matahari (derajat) → warna langit dekat Matahari (perkiraan sederhana)
  const am = 1 / (Math.sin(Math.max(el, 0.5) * Math.PI / 180) + 0.15 * Math.pow(el + 3.885, -1.253)); const lam = [680, 550, 450];
  const tau = l => 0.0088 * Math.pow(l / 1000, -4.05) * 0.85; const tr = lam.map(l => Math.exp(-tau(l) * am) * Math.exp(-aer * am * 0.3));
  const scat = lam.map((l, i) => tau(l) * tr[i] * 6); return { tr, scat, am };
}
SIMCFG['m05-sky'] = {
  title: 'Warna langit', sub: 'Hamburan Rayleigh ∝ λ⁻⁴ dan panjang lintasan cahaya', w: 560, h: 250,
  params: [{ k: 'el', l: 'Elevasi Matahari', min: 0, max: 90, step: 1, v: 60, u: '°', d: 0 }, { k: 'aer', l: 'Aerosol/polusi', min: 0, max: 1, step: 0.05, v: 0.1, u: '', d: 2 }],
  draw(ctx, P, S, W, H, K) {
    const r = skyRGB(P.el, P.aer); S.am = r.am; const mx = Math.max(...r.scat); const c = r.scat.map(v => Math.round(255 * Math.min(1, v / mx * (0.35 + 0.65 * Math.min(1, P.el / 25)))));
    const mie = P.aer * 120; const g = ctx.createLinearGradient(0, 0, 0, 200); g.addColorStop(0, `rgb(${Math.min(255, c[0] * 0.4 + mie)},${Math.min(255, c[1] * 0.6 + mie)},${Math.min(255, c[2] + mie)})`);
    const hz = r.tr.map(v => Math.round(255 * Math.min(1, v * 1.4))); g.addColorStop(1, `rgb(${Math.min(255, hz[0] + mie * 0.5)},${Math.min(255, hz[1] * 0.9 + mie * 0.5)},${Math.min(255, hz[2] * 0.8 + mie * 0.5)})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 200); const sy = 200 - P.el / 90 * 190; K.circle(380, sy, 16, `rgb(255,${Math.round(150 + 105 * r.tr[1])},${Math.round(60 + 195 * r.tr[2])})`);
    K.rect(0, 200, W, 50, '#2a3a22'); S.sunset = P.el < 6;
    ['merah 680 nm', 'hijau 550 nm', 'biru 450 nm'].forEach((n, i) => { K.rect(20, 210 + i * 12, 120 * r.tr[i], 9, ['#e05050', '#50c050', '#5080ff'][i]); K.text(n, 150, 218 + i * 12, { al: 'left', size: 10 }); });
    K.text(`lintasan atmosfer ≈ ${K.fmt(r.am, 1)}× tebal atmosfer`, 360, 230, { al: 'left', size: 11 });
  },
  info(P, S) { return 'Batang berwarna = fraksi cahaya Matahari yang lolos langsung ke matamu. ' + (P.el < 6 ? 'Matahari rendah: lintasan sangat panjang, biru sudah terhambur ke samping sehingga yang tersisa merah-jingga.' : 'Biru paling banyak dihamburkan ke seluruh langit, sehingga langit tampak biru. Aerosol (hamburan Mie) membuat langit keputihan.'); },
  missions: [{ id: 'm-sunset', when: (P, S) => S.sunset }]
};
SIMCFG['m05-bow'] = {
  title: 'Di mana pelangi muncul?', sub: 'Pelangi primer 42° dan sekunder 51° dari titik antisolar', w: 560, h: 260,
  params: [{ k: 'el', l: 'Elevasi Matahari (di belakangmu)', min: 0, max: 70, step: 1, v: 20, u: '°', d: 0 }],
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, 200, '#5a6a7a'); K.rect(0, 200, W, 60, '#2a3a22'); const cx = 280, hy = 200, sc = 4; const ay = hy + P.el * sc; // titik antisolar di bawah horizon
    const cols = ['#ff3b30', '#ff9500', '#ffcc00', '#34c759', '#007aff', '#5856d6']; ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 200); ctx.clip();
    cols.forEach((c, i) => K.circle(cx, ay, (42 - i * 0.4) * sc, null, c, 2.5)); cols.forEach((c, i) => K.circle(cx, ay, (50 + i * 0.5) * sc, null, c + '88', 2)); ctx.restore();
    K.circle(cx, Math.min(ay, 258), 4, '#fff'); K.text('titik antisolar' + (P.el > 15 ? ' (di bawah horizon)' : ''), cx + 8, Math.min(ay, 252), { al: 'left', size: 10 });
    K.text('🧍', cx, 226, { size: 20 }); S.top = 42 - P.el;
    K.text(S.top > 0 ? `puncak pelangi primer ${S.top}° di atas horizon` : 'pelangi primer di bawah horizon (tidak terlihat dari tanah)', 10, 20, { al: 'left', b: 1 });
  },
  info(P, S) { return S.top > 0 ? 'Merah di luar busur primer, ungu di dalam. Busur sekunder (lebih redup) urutannya terbalik. Langit di antara keduanya tampak lebih gelap (pita Alexander).' : 'Matahari terlalu tinggi (> 42°). Dari pesawat atau puncak gunung, pelangi bisa terlihat berupa lingkaran penuh.'; },
  missions: [{ id: 'm-nobow', when: (P, S) => S.top <= 0 }]
};
SIMCFG['m05-proc'] = { title: 'Proses optik apa?', mission: 'm-proc',
  bins: [{ k: 'ray', l: 'Hamburan Rayleigh' }, { k: 'mie', l: 'Hamburan Mie' }, { k: 'rw', l: 'Refraksi + pantulan tetes air' }, { k: 'ice', l: 'Refraksi kristal es' }, { k: 'dif', l: 'Difraksi' }, { k: 'ref', l: 'Refraksi gradien suhu udara' }],
  items: [{ t: 'Langit siang berwarna biru', b: 'ray' }, { t: 'Awan berwarna putih', b: 'mie' }, { t: 'Pelangi', b: 'rw' }, { t: 'Halo 22° di awan sirostratus', b: 'ice' }, { t: 'Sundog (parhelion)', b: 'ice' },
    { t: 'Korona kecil berwarna di sekitar Bulan', b: 'dif' }, { t: '“Genangan air” di jalan aspal panas', b: 'ref' }, { t: 'Matahari terbenam berwarna merah', b: 'ray', why: 'Biru sudah dihamburkan Rayleigh sepanjang lintasan panjang.' }, { t: 'Langit putih berkabut di kota berpolusi', b: 'mie' }, { t: 'Glory di sekitar bayangan pesawat', b: 'dif' }] };

BANK[ID] = [
{ id:'m05-01', lv:'e', q:'Langit cerah berwarna biru karena ...', opts:['hamburan Mie','hamburan Rayleigh','refraksi kristal es','pantulan laut','difraksi'], ans:1, hints:['∝ λ⁻⁴.'], why:['Mie → putih.','Benar.','Halo.','Mitos populer.','Korona.'] },
{ id:'m05-02', lv:'e', q:'Halo 22° terbentuk oleh ...', opts:['tetes hujan','kristal es heksagonal di awan sirostratus','debu gunung api','molekul ozon','petir'], ans:1, hints:['Awan tinggi.'], why:['Pelangi.','Benar.','Tidak khas.','Tidak.','Tidak.'] },
{ id:'m05-03', lv:'e', q:'Pelangi selalu terlihat ...', opts:['menghadap Matahari','membelakangi Matahari','hanya saat tengah hari','hanya malam hari','di bawah awan sirus'], ans:1, hints:['Titik antisolar.'], why:['Terbalik.','Benar.','Elevasi Matahari harus < 42°.','Pelangi Bulan sangat jarang.','Tidak.'] },
{ id:'m05-04', lv:'m', q:'Perbandingan intensitas hamburan Rayleigh biru (450 nm) terhadap merah (675 nm) kira-kira ...', opts:['1,5×','2,25×','3,4×','5,1×','10×'], ans:3, hints:['(675/450)⁴.'], why:['Itu rasio λ.','Itu (λ)².','Itu (λ)³.','Benar. 1,5⁴ ≈ 5,1.','Tidak.'] },
{ id:'m05-05', lv:'m', q:'Pelangi sekunder memiliki ciri ...', opts:['lebih terang, urutan warna sama','lebih redup, urutan warna terbalik, ±51°','lebih kecil (22°)','tidak berwarna','muncul searah Matahari'], ans:1, hints:['Dua pantulan.'], why:['Tidak.','Benar.','Itu halo.','Tidak.','Tidak.'] },
{ id:'m05-06', lv:'m', q:'Matahari terbenam tampak merah karena ...', opts:['Matahari mendingin','lintasan cahaya melalui atmosfer sangat panjang sehingga biru terhambur habis','ozon menyerap biru','refraksi kristal es','pantulan dari laut'], ans:1, hints:['Air mass.'], why:['Tidak.','Benar.','Bukan penyebab utama.','Tidak.','Tidak.'] },
{ id:'m05-07', lv:'h', q:'Ketika elevasi Matahari 50°, pengamat di tanah datar ...', opts:['melihat pelangi primer tinggi','tidak dapat melihat pelangi primer karena busurnya di bawah horizon','melihat pelangi terbalik','melihat halo','melihat pelangi di arah Matahari'], ans:1, hints:['42° − 50° < 0.'], why:['Tidak.','Benar.','Tidak.','Halo tidak terkait elevasi Matahari ini.','Tidak.'] },
{ id:'m05-08', lv:'h', q:'Korona dan halo dapat dibedakan karena ...', opts:['korona lebih besar dan dari es','korona kecil (beberapa derajat) akibat difraksi tetes air; halo 22° akibat refraksi kristal es','keduanya identik','halo hanya muncul di Bulan','korona akibat Rayleigh'], ans:1, hints:['Ukuran & medium.'], why:['Terbalik.','Benar.','Tidak.','Tidak.','Tidak.'] }
];
GUIDE[ID] = [
 { k:['langit biru','rayleigh','hamburan','senja','merah'], a:'Rayleigh (partikel ≪ λ) ∝ λ⁻⁴ → biru dihamburkan → langit biru. Senja: lintasan panjang → biru habis → merah.', alt:'Biru seperti bola pingpong ringan yang mudah terpantul ke mana-mana; merah seperti bola boling yang jalan lurus.' },
 { k:['mie','awan putih','kabut'], a:'Mie: partikel seukuran/lebih besar dari λ, hampir tidak bergantung λ → putih.', alt:'Semua warna dihamburkan sama rata, jadi campurannya putih.' },
 { k:['pelangi','42','antisolar','sekunder'], a:'Pelangi primer 42° dari titik antisolar (1 pantulan, merah di luar). Sekunder 51° (2 pantulan, terbalik, redup). Matahari harus < 42°.', alt:'Setiap orang melihat pelanginya sendiri karena busurnya selalu berpusat di bayangan kepalamu.' },
 { k:['halo','sundog','kristal es','sirostratus','korona'], a:'Halo 22°: refraksi kristal es (Cs). Sundog: kristal pelat mendatar. Korona: difraksi tetes air kecil, berukuran beberapa derajat.', alt:'“Halo besar dari es, korona kecil dari air.”' },
 { k:['fatamorgana','mirage','kelip','twinkle'], a:'Fatamorgana: refraksi oleh gradien suhu (inferior di aspal panas, superior di atas laut dingin). Bintang berkelip karena turbulensi.', alt:'Udara panas di aspal bekerja seperti cermin miring.' }
];
})();
