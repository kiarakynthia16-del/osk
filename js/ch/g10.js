/* Chapter g10 – Stratigrafi. Sumber: Diktat Bagian 1 Bab 10 (+ korelasi, hukum Walther, di luar diktat). */
(function () {
const ID = 'g10';
CONTENT[ID] = {
  intro: 'Tebing batuan berlapis ibarat buku sejarah yang halamannya kadang sobek, terbalik, atau ditembus lem. Dengan delapan “aturan membaca” stratigrafi, kamu bisa menyusun ulang urutan kejadian: kapan lapisan diendapkan, kapan dilipat, kapan diterobos magma, dan kapan tererosi.',
  oskNote: 'Di OSK 2025 ada 3 soal: perubahan lingkungan pengendapan dari fosil (no. 16), umur relatif intrusi (no. 19), dan hukum inklusi (no. 20). Soal “urutkan kejadian dari penampang” juga hampir selalu muncul di OSP.',
  sections: [
  { id: 's1', title: '1. Hukum dasar stratigrafi', xp: 25, html: `
<table class="tbl"><tr><th>Hukum</th><th>Isi</th></tr>
<tr><td><b>Uniformitarianisme</b> (Hutton)</td><td>“The present is the key to the past”: proses masa kini juga bekerja di masa lalu.</td></tr>
<tr><td><b>Horizontalitas awal</b> (Steno)</td><td>Sedimen awalnya diendapkan mendatar. Jika miring/terlipat, berarti terdeformasi kemudian.</td></tr>
<tr><td><b>Superposisi</b> (Steno)</td><td>Pada urutan tak terganggu, lapisan bawah lebih tua.</td></tr>
<tr><td><b>Kemenerusan lateral</b></td><td>Lapisan menerus ke samping sampai menipis/membaji di tepi cekungan. Lapisan yang terpisah lembah dulunya menyambung.</td></tr>
<tr><td><b>Potong-memotong</b> (cross-cutting)</td><td>Intrusi/sesar/ketidakselarasan <b>lebih muda</b> dari batuan yang dipotongnya.</td></tr>
<tr><td><b>Inklusi</b></td><td>Fragmen (inklusi) <b>lebih tua</b> daripada batuan yang mengandungnya.</td></tr>
<tr><td><b>Suksesi fauna</b> (W. Smith)</td><td>Fosil berganti secara sistematis dan dapat dikenali, sehingga lapisan dapat dikorelasikan dengan fosil.</td></tr></table>
<div class="callout info"><b>Inklusi pada intrusi vs lava.</b> Jika granit mengandung fragmen batuan dinding (xenolith), granit lebih muda dari batuan dinding. Jika lapisan batupasir di atas granit mengandung kerikil granit, granit lebih tua (sudah tererosi). Inilah cara membedakan intrusi dari nonconformity.</div>
<div class="callout gold">🎯 <b>OSK 2025 no. 20</b>: hubungan batuan D dan B pada gambar, di mana fragmen B terkandung dalam D, dijelaskan oleh <b>Law of Inclusions</b>.</div>`},
  { id: 's2', title: '2. Ketidakselarasan (unconformity)', xp: 20, html: `
<p>Ketidakselarasan = bidang erosi/non-deposisi yang mewakili <b>waktu yang hilang</b> (hiatus) dalam rekaman batuan.</p>
<table class="tbl"><tr><th>Jenis</th><th>Ciri</th></tr>
<tr><td><b>Angular unconformity</b> (menyudut)</td><td>Lapisan bawah miring/terlipat, lalu tererosi, ditutup lapisan mendatar. Ada deformasi + erosi.</td></tr>
<tr><td><b>Disconformity</b></td><td>Lapisan atas & bawah sejajar, ada bidang erosi yang tidak rata (sering ada konglomerat dasar).</td></tr>
<tr><td><b>Paraconformity</b></td><td>Sejajar, bidang kontak rata tanpa tanda erosi, hanya terdeteksi dari loncatan umur fosil.</td></tr>
<tr><td><b>Nonconformity</b></td><td>Sedimen di atas batuan beku intrusif/metamorf yang tererosi.</td></tr></table>
<div data-sim="lab" data-cfg="g10-unc"></div>`},
  { id: 's3', title: '3. Membaca penampang: urutan kejadian', xp: 25, html: `
<p>Langkah: (1) cari lapisan tertua (paling bawah, tanpa terpotong apa pun); (2) naik ke atas dengan superposisi; (3) setiap intrusi/sesar lebih muda dari yang dipotongnya, dan lebih tua dari yang memotongnya atau menutupinya; (4) ketidakselarasan berarti ada pengangkatan + erosi; (5) lipatan lebih muda dari lapisan termuda yang ikut terlipat.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 19</b>: intrusi W memotong lapisan Z dan X sehingga lebih muda dari keduanya. Karena W tidak menyentuh Y, umurnya relatif terhadap Y <b>tidak dapat ditentukan</b>. Jebakan: jangan mengasumsikan sesuatu yang tidak terlihat di gambar.</div>
<div data-sim="lab" data-cfg="g10-sec"></div>
<div data-sim="order" data-cfg="g10-order"></div>`},
  { id: 's4', title: '4. Lingkungan pengendapan & hukum Walther', xp: 20, html: `
<p>Fosil dan litologi menunjukkan lingkungan: fosil daun & tumbuhan darat → <b>darat</b>; batupasir silang-siur → <b>sungai</b>; cangkang kerang tebal, batugamping → <b>pesisir/laut dangkal</b>; fosil ikan air tawar dalam serpih halus → <b>danau</b>.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 16</b>: dari tua ke muda, fosil paku & telur (darat) → batupasir (sungai) → batugamping bercangkang (pesisir) → serpih berfosil ikan air tawar (danau) = <b>darat – sungai – pesisir – danau</b>.</div>
<p><b>Hukum Walther (di luar diktat)</b>: lingkungan yang bersebelahan secara lateral akan tertumpuk secara vertikal dalam urutan tanpa ketidakselarasan. Contoh: saat laut naik (<b>transgresi</b>), urutan vertikal menjadi pasir pantai → lumpur lepas pantai → batugamping (fining upward / menjadi “lebih laut”). Saat laut turun (<b>regresi</b>), urutannya kebalikan (coarsening upward).</p>
<p><b>Korelasi</b>: menghubungkan lapisan setara antar lokasi berdasarkan litologi (lapisan kunci, misalnya tuf), fosil indeks (biostratigrafi), atau umur absolut. <b>Satuan stratigrafi</b>: litostratigrafi (Kelompok → Formasi → Anggota → Lapisan), biostratigrafi (zona), kronostratigrafi (Eonotem → Eratem → Sistem → Seri → Jenjang).</p>
<ul class="summary"><li>Superposisi, horizontalitas, kemenerusan lateral, potong-memotong, inklusi, suksesi fauna.</li><li>Yang memotong lebih muda; inklusi lebih tua.</li><li>Angular (miring vs datar), disconformity (sejajar + erosi), paraconformity (sejajar, rata), nonconformity (sedimen di atas beku/metamorf).</li></ul>`}
  ],
  missions: [
    { id: 'm-unc', text: 'Bangun keempat jenis ketidakselarasan sampai tahap akhir', xp: 15 },
    { id: 'm-secq', text: 'Jawab 1 tantangan umur relatif dengan benar', xp: 15 },
    { id: 'm-ord', text: 'Urutkan sejarah geologi penampang dengan benar', xp: 25 }
  ]
};
const UNC = { ang: 'Angular unconformity', dis: 'Disconformity', para: 'Paraconformity', non: 'Nonconformity' };
SIMCFG['g10-unc'] = {
  title: 'Pembentukan ketidakselarasan', sub: 'Pilih jenis, lalu geser tahapnya', w: 560, h: 250,
  modes: Object.keys(UNC).map(k => [k, UNC[k]]),
  params: [{ k: 'st', l: 'Tahap', min: 1, max: 4, step: 1, v: 1, u: '', fmt: v => ['', '1. pengendapan/pembentukan', '2. deformasi/pengangkatan', '3. erosi', '4. pengendapan baru'][v] }],
  init(P, S) { S.done = new Set(); },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#10233d'); const cols = ['#a3876a', '#c9a36b', '#7a5a40', '#d8c39a', '#8a6a4a', '#b89a6a'];
    const st = P.st, m = P.mode; const eroY = 120, top = st >= 3 ? eroY : 60;
    ctx.save(); ctx.beginPath();
    if (st >= 3) { ctx.moveTo(0, H); for (let x = 0; x <= W; x += 10) ctx.lineTo(x, eroY + (m === 'dis' ? 8 * Math.sin(x / 25) : 0)); ctx.lineTo(W, H); } else ctx.rect(0, st >= 2 ? 40 : 70, W, H);
    ctx.closePath(); ctx.clip();
    if (m === 'non') { K.rect(0, 0, W, H, '#c9b8c8'); for (let i = 0; i < 300; i++) K.rect((i * 97) % W, 40 + (i * 53) % 210, 3, 3, i % 3 ? '#e7a7a0' : '#333'); K.text('granit / genes', W / 2, 200, { b: 1, c: '#222' }); }
    else { const ang = m === 'ang' && st >= 2 ? -0.35 : 0; ctx.translate(W / 2, 160); ctx.rotate(ang); for (let i = 0; i < 8; i++) K.rect(-W, -110 + i * 30, 2 * W, 30, cols[i % 5]); }
    ctx.restore();
    if (st >= 4) { const by = eroY; for (let i = 0; i < 3; i++) K.rect(0, by - 30 * (i + 1) + 4 * 0, W, 30, ['#e6d7a6', '#bfa77a', '#d3c08f'][i]); if (m === 'dis') for (let x = 10; x < W; x += 22) K.circle(x, by - 4, 4, '#8a7a6a'); K.line(0, by, W, by, '#dc3c3d', 2.5, m === 'para' ? [2, 4] : []); }
    K.label(UNC[m], 10, 18, 'left'); if (st >= 4) { S.done.add(m); K.label('bidang ketidakselarasan (garis merah) = waktu yang hilang', 10, H - 8, 'left'); }
  },
  info(P) { return { ang: 'Lapisan lama dimiringkan (tektonik), diangkat, dierosi, lalu tenggelam dan tertutup lapisan baru yang mendatar.', dis: 'Lapisan sejajar; permukaan erosi yang tidak rata dan konglomerat dasar menandai jeda waktu.', para: 'Sejajar dan rata, sulit dikenali di lapangan. Hanya fosil yang menunjukkan ada waktu yang hilang.', non: 'Batuan beku/metamorf yang terbentuk di kedalaman diangkat, tererosi, lalu ditutup sedimen. Kerikil granit di lapisan dasar adalah buktinya (hukum inklusi).' }[P.mode]; },
  missions: [{ id: 'm-unc', when: (P, S) => S.done.size >= 4 }]
};
// Penampang tetap: lapisan A (tertua) – E, intrusi W (memotong A–C), sesar F (memotong A–D dan W), erosi, lapisan G di atas, dike K memotong G.
const EV = [['A', 'Pengendapan lapisan A (paling bawah)'], ['B', 'Pengendapan lapisan B'], ['C', 'Pengendapan lapisan C'], ['W', 'Intrusi W menerobos A–C'], ['D', 'Pengendapan lapisan D'], ['F', 'Sesar F memotong A–D dan W'], ['E', 'Pengangkatan & erosi (ketidakselarasan)'], ['G', 'Pengendapan lapisan G'], ['K', 'Dike K menerobos semua lapisan']];
SIMCFG['g10-sec'] = {
  title: 'Penampang misteri', sub: 'Baca penampang, jawab umur relatif', w: 560, h: 270,
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#10233d'); const L = [['A', '#7a5a40'], ['B', '#c9a36b'], ['C', '#8a6a4a'], ['D', '#d8c39a']];
    const xf = y => 245 + 0.35 * y; const topL = 72, dy = 30;
    K.rect(0, 36, W, 36, '#e6d7a6'); K.text('G', 30, 60, { b: 1, c: '#111' });
    [0, 1].forEach(side => { const d = side ? dy : 0; ctx.save(); ctx.beginPath();
      if (!side) { ctx.moveTo(0, topL); ctx.lineTo(xf(topL), topL); ctx.lineTo(xf(H), H); ctx.lineTo(0, H); }
      else { ctx.moveTo(xf(topL), topL); ctx.lineTo(W, topL); ctx.lineTo(W, H); ctx.lineTo(xf(H), H); }
      ctx.closePath(); ctx.clip();
      L.forEach(([n, c], i) => { const y = 270 - i * 50 + d; K.rect(0, y - (i === 3 ? 120 : 50), W, i === 3 ? 120 : 50, c); K.text(n, side ? 525 : 28, y - 20, { b: 1, c: '#111' }); });
      K.poly([[230, 270], [250, 150], [300, 128], [340, 140], [355, 270]].map(([x, y]) => [x, y + d]), '#c0485a');
      ctx.restore(); });
    K.text('W', 268, 205, { b: 1 });
    K.line(xf(topL), topL, xf(H), H, '#fff', 2); K.text('F', xf(170) + 12, 170, { b: 1 });
    K.line(0, topL, W, topL, '#dc3c3d', 2.5);
    K.rect(470, 36, 14, 234, '#2a2a2a'); K.text('K', 477, 30, { b: 1 });
  },
  info() { return 'Garis merah = ketidakselarasan (bidang erosi). W = intrusi beku, F = sesar, K = dike basal. Gunakan superposisi, potong-memotong, dan ketidakselarasan.'; },
  challenge() { const pairs = [['W', 'C', 0, 'W memotong C → W lebih muda.'], ['W', 'D', 1, 'W tidak memotong D, dan D menutupi W → D lebih muda.'], ['F', 'W', 0, 'F menggeser W → F lebih muda.'], ['F', 'G', 1, 'F terpotong ketidakselarasan, dan G menutupinya tanpa tergeser → G lebih muda.'], ['K', 'G', 0, 'K menerobos G → K lebih muda.'], ['A', 'B', 1, 'Superposisi: B di atas A.']];
    const p = pairs[Math.floor(Math.random() * pairs.length)]; return { q: `Mana yang <b>lebih muda</b>: ${p[0]} atau ${p[1]}?`, opts: [p[0], p[1]], ans: p[2], sol: p[3] }; },
  challengeMission: 'm-secq'
};
SIMCFG['g10-order'] = { title: 'Susun sejarah geologi penampang di atas', prompt: 'Dari kejadian paling tua (atas) ke paling muda (bawah).', mission: 'm-ord', done: 'Hebat! Kamu baru saja menerapkan superposisi, potong-memotong, dan ketidakselarasan sekaligus.', items: EV.map(e => ({ t: e[1] })) };

BANK[ID] = [
{ id:'g10-01', lv:'e', q:'Hukum yang menyatakan bahwa pada urutan lapisan yang tidak terganggu, lapisan di bawah lebih tua adalah hukum ...', opts:['horizontalitas','superposisi','inklusi','potong-memotong','uniformitarianisme'], ans:1, hints:['Steno, 1669.'], why:['Tentang posisi awal mendatar.','Benar.','Fragmen lebih tua.','Yang memotong lebih muda.','Masa kini kunci masa lalu.'] },
{ id:'g10-02', lv:'e', q:'“The present is the key to the past” adalah prinsip ...', opts:['katastrofisme','uniformitarianisme','superposisi','suksesi fauna','kemenerusan lateral'], ans:1, hints:['James Hutton & Charles Lyell.'], why:['Kebalikannya: perubahan oleh bencana besar mendadak.','Benar.','Bukan.','Bukan.','Bukan.'] },
{ id:'g10-03', lv:'e', q:'Ketidakselarasan antara lapisan sedimen dengan batuan beku intrusif di bawahnya disebut ...', opts:['angular unconformity','disconformity','paraconformity','nonconformity','konformitas'], ans:3, hints:['“Non” = bukan sedimen di bawahnya.'], why:['Sedimen miring vs datar.','Sedimen sejajar dengan bidang erosi.','Sedimen sejajar, rata.','Benar.','Selaras.'] },
{ id:'g10-04', lv:'m', q:'Sebuah dike basal memotong lapisan batupasir dan serpih, lalu tertutup lapisan batugamping yang tidak terpotong. Umur dike adalah ...', opts:['lebih tua dari batupasir','lebih muda dari batugamping','lebih muda dari serpih tetapi lebih tua dari batugamping','sama dengan batugamping','tidak dapat ditentukan'], ans:2, hints:['Gunakan potong-memotong dan superposisi.'], why:['Dike memotong batupasir.','Batugamping tidak terpotong.','Benar.','Tidak.','Bisa ditentukan relatif.'] },
{ id:'g10-05', lv:'m', q:'Lapisan batupasir di atas granit mengandung kerikil granit. Kesimpulan yang tepat adalah ...', opts:['granit mengintrusi batupasir','granit lebih tua dan sudah tererosi sebelum batupasir diendapkan','batupasir lebih tua','keduanya seumur','granit adalah inklusi metamorf'], ans:1, hints:['Hukum inklusi.'], why:['Intrusi akan memanggang batupasir dan tidak meninggalkan kerikil.','Benar. Kontaknya nonconformity.','Terbalik.','Tidak.','Tidak.'] },
{ id:'g10-06', lv:'m', q:'Ketidakselarasan yang bidang kontaknya sejajar dan rata, hanya dapat dikenali dari loncatan umur fosil, disebut ...', opts:['angular unconformity','disconformity','paraconformity','nonconformity','sesar'], ans:2, hints:['Paling sulit dikenali di lapangan.'], why:['Ada beda kemiringan.','Ada bidang erosi tak rata.','Benar.','Melibatkan beku/metamorf.','Bukan.'] },
{ id:'g10-07', lv:'m', q:'Prinsip yang memungkinkan William Smith mengkorelasikan lapisan di seluruh Inggris adalah ...', opts:['superposisi','suksesi fauna (strata identified by fossils)','horizontalitas','inklusi','cross-cutting'], ans:1, hints:['Peta geologi pertama (1815).'], why:['Superposisi hanya lokal.','Benar.','Tidak cukup untuk korelasi jarak jauh.','Tidak.','Tidak.'] },
{ id:'g10-08', lv:'h', q:'Dari bawah ke atas ditemukan: batupasir pantai → serpih lepas pantai → batugamping laut dalam. Menurut hukum Walther, ini menunjukkan ...', opts:['regresi (laut mundur)','transgresi (laut maju ke darat)','muka laut tetap','pengangkatan tektonik cepat','erosi'], ans:1, hints:['Lingkungan makin “dalam” ke atas.'], why:['Regresi menghasilkan urutan sebaliknya.','Benar.','Lingkungan berubah.','Pengangkatan menimbulkan regresi.','Tidak tampak bidang erosi.'] },
{ id:'g10-09', lv:'h', q:'Lapisan A–D terlipat menjadi antiklin, lalu tererosi dan tertutup lapisan E yang mendatar. Lipatan tersebut berumur ...', opts:['lebih tua dari A','antara pengendapan D dan E','lebih muda dari E','sama dengan A','tidak dapat ditentukan'], ans:1, hints:['Lipatan lebih muda dari lapisan termuda yang ikut terlipat.'], why:['Tidak mungkin.','Benar.','E tidak terlipat.','Tidak.','Bisa ditentukan.'] }
];

GUIDE[ID] = [
 { k:['superposisi','horizontal','lateral','hukum','steno'], a:'Superposisi (bawah lebih tua), horizontalitas awal, kemenerusan lateral (Steno); uniformitarianisme (Hutton); suksesi fauna (Smith).', alt:'Seperti tumpukan koran di gudang: koran paling bawah adalah yang paling lama.' },
 { k:['potong','cross cutting','intrusi','sesar','umur relatif'], a:'Yang memotong selalu lebih muda dari yang dipotong: intrusi, sesar, dike, ketidakselarasan.', alt:'Kue harus ada dulu sebelum bisa dipotong pisau.' },
 { k:['inklusi','xenolith','fragmen'], a:'Inklusi lebih tua dari batuan yang mengandungnya. Xenolith di granit → granit lebih muda; kerikil granit di batupasir → granit lebih tua.', alt:'Kismis di roti pasti sudah ada sebelum rotinya dipanggang.' },
 { k:['ketidakselarasan','unconformity','angular','disconformity','paraconformity','nonconformity'], a:'Angular: lapisan bawah miring, atas datar. Disconformity: sejajar dengan erosi. Paraconformity: sejajar dan rata. Nonconformity: sedimen di atas beku/metamorf.', alt:'Ketidakselarasan seperti halaman buku yang hilang: ceritanya melompat.' },
 { k:['walther','transgresi','regresi','lingkungan'], a:'Hukum Walther: lingkungan yang bersebelahan secara lateral akan tertumpuk vertikal. Transgresi → makin “laut” ke atas; regresi → makin “darat” ke atas.', alt:'Saat air pasang naik pelan-pelan, pasir pantai tertimbun lumpur yang tadinya ada di laut.' },
 { k:['korelasi','formasi','satuan','litostratigrafi','biostratigrafi'], a:'Korelasi: litologi/lapisan kunci, fosil indeks, umur absolut. Litostratigrafi: Kelompok → Formasi → Anggota → Lapisan.', alt:'Korelasi seperti mencocokkan pola sidik jari lapisan di dua tebing berbeda.' }
];
OSKEXP[16] = { hints:['Tentukan lingkungan tiap lapisan dari bawah (tertua).','Paku & telur = darat; batupasir = sungai; kerang tebal = pesisir; ikan air tawar = danau.'], why:['Urutan dimulai dari sungai, padahal lapisan tertua menunjukkan darat.','Benar. Darat → sungai → pesisir → danau.','Danau dan sungai tertukar.','Lapisan tertua bukan pantai.','Lapisan tertua bukan pesisir.'] };
OSKEXP[19] = { hints:['Lapisan mana yang benar-benar dipotong W pada gambar?','Jika W tidak bersentuhan dengan suatu lapisan, apakah umurnya bisa dibandingkan?'], why:['Benar. W memotong Z dan X sehingga lebih muda; hubungannya dengan Y tidak terlihat.','Tidak ada bukti W memotong Y.','Terbalik: yang memotong lebih muda.','Terbalik.','Tidak ada bukti urutan Y terhadap W.'] };
OSKEXP[20] = { hints:['Perhatikan fragmen batuan B di dalam D.'], why:['Fosil tidak berperan pada gambar.','Tidak ada yang memotong di antara D dan B.','Benar. Fragmen B di dalam D → B lebih tua (hukum inklusi).','Superposisi membahas urutan atas-bawah, bukan fragmen.','Bukan hukum dasar yang menjelaskan inklusi.'] };
})();
