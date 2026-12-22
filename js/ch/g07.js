/* Chapter g07 – Geologi Sejarah & Paleontologi. Sumber: Diktat Bagian 1 Bab 7 (+ penanggalan radiometrik & kepunahan massal, di luar diktat). */
(function () {
const ID = 'g07';
CONTENT[ID] = {
  intro: 'Jika sejarah Bumi 4,6 miliar tahun dipadatkan menjadi satu hari, dinosaurus baru muncul pukul 22.48 dan manusia hanya hadir di 4 detik terakhir. Bagaimana geolog bisa tahu angka-angka itu? Dengan “jam atom” di dalam mineral dan fosil yang terkubur di lapisan batuan.',
  oskNote: 'Di OSK 2025 ada 3 soal: umur Bumi dari penanggalan meteorit (no. 1), hierarki satuan waktu (no. 17), dan dasar umur absolut, yaitu peluruhan radioaktif (no. 18). Konsep waktu paruh hampir pasti muncul dalam hitungan di OSP.',
  sections: [
  { id: 's1', title: '1. Umur relatif vs umur absolut', xp: 15, html: `
<div class="two-col"><div class="card-in"><h4>Umur relatif</h4><p>Urutan kejadian tanpa angka tahun: superposisi, potong-memotong, inklusi, dan fosil (lihat chapter Stratigrafi).</p></div>
<div class="card-in"><h4>Umur absolut (numerik)</h4><p>Umur dalam tahun, terutama dari <b>peluruhan isotop radioaktif</b> dalam mineral. Metode lain: lapisan tahunan (varve, inti es), lingkar pohon (dendrokronologi).</p></div></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 18</b>: skala waktu absolut diperoleh dari perhitungan waktu peluruhan radioaktif unsur dalam mineral. Opsi “jumlah lapisan sedimen” adalah metode relatif dan tidak akurat karena laju pengendapan berbeda-beda dan ada ketidakselarasan.</div>`},
  { id: 's2', title: '2. Jam radioaktif: waktu paruh', xp: 25, html: `
<p>Isotop <b>induk</b> (P) meluruh menjadi isotop <b>anak</b> (D) dengan laju tetap. <b>Waktu paruh (t½)</b> = waktu sampai separuh induk meluruh.</p>
<div class="formula">N = N₀ (½)<sup>t / t½</sup> &nbsp;⇔&nbsp; t = t½ · log₂(N₀/N) = (t½ / ln 2) · ln(1 + D/P)</div>
<p>Setelah 1 t½ tersisa 50%, 2 t½ → 25%, 3 t½ → 12,5%, dan seterusnya.</p>
<table class="tbl"><tr><th>Induk → anak</th><th>t½</th><th>Dipakai untuk</th></tr>
<tr><td>U-238 → Pb-206</td><td>4,47 miliar th</td><td>batuan tertua, zirkon, meteorit</td></tr><tr><td>U-235 → Pb-207</td><td>704 juta th</td><td>batuan tua</td></tr>
<tr><td>K-40 → Ar-40</td><td>1,25 miliar th</td><td>batuan vulkanik (mika, feldspar)</td></tr><tr><td>Rb-87 → Sr-87</td><td>48,8 miliar th</td><td>batuan sangat tua</td></tr>
<tr><td><b>C-14 → N-14</b></td><td>5.730 th</td><td>sisa organik &lt; ±50.000 tahun</td></tr></table>
<div class="callout warn"><b>Jebakan.</b> C-14 <b>tidak</b> bisa menentukan umur batuan tertua atau Bumi, karena waktu paruhnya terlalu pendek dan hanya untuk bahan organik. Batuan sedimen sulit ditanggali langsung karena butirnya berasal dari batuan lebih tua; yang ditanggali adalah lapisan abu vulkanik atau intrusi di atas/bawahnya.</div>
<div data-sim="lab" data-cfg="g07-decay"></div>`},
  { id: 's3', title: '3. Umur Bumi & skala waktu geologi', xp: 25, html: `
<p><b>Umur Bumi ±4,54–4,6 miliar tahun</b> diperoleh dari <b>penanggalan meteorit</b> (kondrit, U–Pb, Pb–Pb). Meteorit terbentuk bersamaan dengan Tata Surya dan tidak mengalami daur ulang tektonik. Mineral Bumi tertua: zirkon Jack Hills, Australia (±4,4 miliar th); batuan tertua: Acasta Gneiss, Kanada (±4,0 miliar th).</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 1</b>: bukti umur Bumi &gt; 4,5 miliar tahun berasal dari <b>penanggalan meteorit</b>. Batuan tertua di Bumi “hanya” ±4 miliar tahun karena kerak terus didaur ulang.</div>
<p><b>Hierarki satuan</b> (geokronologi): <b>Kurun/Eon → Masa/Era → Zaman/Periode → Kala/Epoch → Umur/Age</b>.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 17</b>: satuan tepat di bawah periode (lebih pendek dari periode) adalah <b>kala (epoch)</b>.</div>
<table class="tbl"><tr><th>Eon</th><th>Era</th><th>Periode (juta tahun lalu)</th><th>Peristiwa penting</th></tr>
<tr><td>Hadean</td><td>–</td><td>4.600–4.000</td><td>Bumi terbentuk, Bulan terbentuk dari tumbukan</td></tr>
<tr><td>Arkean</td><td>–</td><td>4.000–2.500</td><td>kehidupan pertama (stromatolit ±3,5 miliar th)</td></tr>
<tr><td>Proterozoikum</td><td>–</td><td>2.500–541</td><td>Peristiwa Oksidasi Besar (±2,4 miliar th), BIF, Snowball Earth, fauna Ediacara</td></tr>
<tr><td rowspan="6">Fanerozoikum</td><td rowspan="6">Paleozoikum</td><td>Kambrium 541–485</td><td>“ledakan Kambrium”, trilobit</td></tr>
<tr><td>Ordovisium 485–444</td><td>kepunahan akhir Ordovisium</td></tr><tr><td>Silur 444–419</td><td>tumbuhan darat</td></tr><tr><td>Devon 419–359</td><td>“zaman ikan”, tetrapoda</td></tr><tr><td>Karbon 359–299</td><td>hutan rawa → batubara, reptil</td></tr><tr><td>Perm 299–252</td><td>Pangea; <b>kepunahan terbesar</b> (±90% spesies laut)</td></tr>
<tr><td rowspan="5"></td><td rowspan="3">Mesozoikum</td><td>Trias 252–201</td><td>dinosaurus & mamalia awal</td></tr><tr><td>Jura 201–145</td><td>dinosaurus raksasa, burung</td></tr><tr><td>Kapur 145–66</td><td>tumbuhan berbunga; tumbukan Chicxulub → dinosaurus non-unggas punah</td></tr>
<tr><td rowspan="2">Kenozoikum</td><td>Paleogen 66–23, Neogen 23–2,6</td><td>radiasi mamalia; Kala: Paleosen–Eosen–Oligosen–Miosen–Pliosen</td></tr><tr><td>Kuarter 2,6–kini</td><td>zaman es; Kala Plistosen & Holosen (sejak 11.700 th lalu); manusia</td></tr></table>
<div class="mnemonic">🧠 Periode Fanerozoikum: “<b>K</b>ami <b>O</b>lahraga <b>S</b>elalu <b>D</b>i <b>K</b>ampung <b>P</b>ak <b>T</b>ono <b>J</b>am <b>K</b>elima <b>P</b>agi <b>N</b>anti <b>K</b>umpul” (Kambrium, Ordovisium, Silur, Devon, Karbon, Perm, Trias, Jura, Kapur, Paleogen, Neogen, Kuarter).</div>
<div data-sim="order" data-cfg="g07-time"></div>`},
  { id: 's4', title: '4. Fosil & syarat pemfosilan', xp: 20, html: `
<p><b>Fosil</b> = sisa atau jejak organisme masa lalu geologis (lebih tua dari Holosen, &gt; ±11.000 tahun) yang terawetkan secara alami di batuan, umumnya sedimen.</p>
<ul><li><b>Fosil tubuh</b>: cangkang/tulang asli, <i>mold</i> (cetakan), <i>cast</i> (cetakan dari cetakan, isi rongga).</li>
<li><b>Fosil jejak</b>: track (tapak), trail (seretan), burrow (lubang di sedimen lunak), boring (lubang di substrat keras), koprolit.</li>
<li><b>Fosil kimia</b>: biomarker, senyawa organik penciri organisme.</li></ul>
<p><b>Syarat pemfosilan</b>: memiliki bagian keras, jumlahnya banyak, cepat terkubur oleh sedimen kedap air, dan terhindar dari proses tafonomi yang merusak (dimangsa, membusuk, hancur oleh transportasi atau metamorfisme).</p>
<p><b>Cara pengawetan</b>: bagian lunak utuh (amber/getah, permafrost, aspal); bagian keras asli (karbonat, fosfat, silika, kitin); <b>karbonisasi</b> (tinggal lapisan tipis karbon, khas daun); <b>permineralisasi/petrifikasi</b> (mineral mengisi pori, misalnya kayu terkersikkan); <b>penggantian</b> (mineral menggantikan bahan asli).</p>
<div data-sim="sort" data-cfg="g07-fos"></div>`},
  { id: 's5', title: '5. Fosil indeks & kepunahan massal', xp: 20, html: `
<p><b>Fosil indeks</b> ideal: <b>rentang hidup pendek</b>, <b>persebaran geografis luas</b>, jumlah melimpah, dan mudah dikenali. Contoh: trilobit (Paleozoikum), graptolit (Ordovisium–Silur), amonit (Mesozoikum), foraminifera planktonik (Kenozoikum, sangat penting untuk eksplorasi minyak di Indonesia).</p>
<p>Filum invertebrata penting: Coelenterata/Cnidaria (koral), Brachiopoda (dua cangkang tidak simetris antar-cangkang, tetapi simetris bilateral), Moluska (Gastropoda, Pelecypoda/Bivalvia, Cephalopoda seperti amonit), Echinodermata (crinoid, echinoid), Arthropoda (trilobit).</p>
<div class="callout info"><b>Brachiopoda vs Pelecypoda.</b> Brachiopoda: tiap cangkang simetris pada dirinya, dengan kedua cangkang berbeda ukuran. Pelecypoda (kerang): kedua cangkang mirip (cermin), tetapi tiap cangkang tidak simetris.</div>
<table class="tbl"><tr><th>Kepunahan “Big Five”</th><th>Juta th lalu</th><th>Dugaan penyebab</th></tr>
<tr><td>Akhir Ordovisium</td><td>±444</td><td>glasiasi, penurunan muka laut</td></tr><tr><td>Akhir Devon</td><td>±372</td><td>anoksia laut</td></tr>
<tr><td><b>Akhir Perm</b> (terbesar)</td><td>±252</td><td>vulkanisme Siberian Traps → pemanasan, pengasaman laut</td></tr><tr><td>Akhir Trias</td><td>±201</td><td>vulkanisme CAMP</td></tr>
<tr><td><b>Akhir Kapur (K–Pg)</b></td><td>66</td><td>tumbukan asteroid Chicxulub (lapisan iridium) + Deccan Traps</td></tr></table>
<ul class="summary"><li>Umur absolut = peluruhan radioaktif; umur Bumi dari meteorit (±4,6 miliar th).</li><li>Eon → Era → Periode → Kala → Umur.</li><li>N = N₀(½)^(t/t½).</li><li>Fosil indeks: rentang pendek, sebaran luas.</li></ul>`}
  ],
  missions: [
    { id: 'm-hl', text: 'Jalankan peluruhan sampai 3 waktu paruh', xp: 15 },
    { id: 'm-age', text: 'Hitung umur sampel dengan benar di tantangan', xp: 20 },
    { id: 'm-time', text: 'Urutkan periode Fanerozoikum', xp: 15 },
    { id: 'm-fos', text: 'Skor ≥ 80% di permainan jenis fosil', xp: 15 }
  ]
};
const ISO = { u: ['U-238 → Pb-206', 4470, 'juta th'], k: ['K-40 → Ar-40', 1250, 'juta th'], c: ['C-14 → N-14', 5730, 'th'] };
SIMCFG['g07-decay'] = {
  title: 'Jam radioaktif', sub: 'Jalankan waktu dan lihat atom induk meluruh', w: 560, h: 280, anim: true,
  modes: [['c', 'C-14'], ['k', 'K-40'], ['u', 'U-238']],
  init(P, S) { S.atoms = Array.from({ length: 400 }, (_, i) => ({ d: false, r: Math.random() })); S.t = 0; },
  reset(P, S) { this.init(P, S); },
  onMode(P, S) { this.init(P, S); },
  speed() { return 0.6; },
  step(P, S) { const n = S.t; S.atoms.forEach(a => { if (!a.d && a.r > Math.pow(0.5, n)) a.d = true; }); if (S.t > 5) S.t = 5; },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#0d1016'); const iso = ISO[P.mode]; const nh = S.t; const left = Math.pow(0.5, nh);
    S.atoms.forEach((a, i) => { const x = 14 + (i % 20) * 11, y = 20 + Math.floor(i / 20) * 11; K.circle(x, y, 4, a.d ? '#00a888' : '#e76624'); });
    K.text('● induk', 20, 258, { al: 'left', c: '#e76624', size: 11 }); K.text('● anak', 80, 258, { al: 'left', c: '#00a888', size: 11 });
    const pl = K.plot({ x: 290, y: 16, w: 250, h: 200, x0: 0, x1: 5, y0: 0, y1: 100, xl: 'jumlah waktu paruh', yl: '% induk tersisa', xd: 0, yd: 0 });
    pl.curve(x => 100 * Math.pow(0.5, x), '#e76624'); pl.curve(x => 100 - 100 * Math.pow(0.5, x), '#00a888'); pl.dot(nh, left * 100, K.C.warn, 6);
    K.text(`t = ${K.fmt(nh, 2)} t½ = ${K.fmt(nh * iso[1], 0)} ${iso[2]}`, 300, 268, { al: 'left', b: 1 });
  },
  info(P, S) { const iso = ISO[P.mode]; const left = Math.pow(0.5, S.t); const dead = S.atoms.filter(a => a.d).length;
    return `<b>${iso[0]}</b>, t½ = ${iso[1].toLocaleString('id')} ${iso[2]}. Induk tersisa (teori) <b>${(left * 100).toFixed(1).replace('.', ',')}%</b>; di simulasi ${400 - dead}/400 atom. Rasio anak/induk D/P = ${K3((1 - left) / left)}. Peluruhan bersifat acak per atom, tetapi tepat secara statistik.`; },
  missions: [{ id: 'm-hl', when: (P, S) => S.t >= 3 }],
  challenge() { const k = ['c', 'k', 'u'][Math.floor(Math.random() * 3)]; const iso = ISO[k]; const n = [1, 2, 3, 4][Math.floor(Math.random() * 4)]; const pct = 100 / Math.pow(2, n);
    return { q: `Sampel mengandung ${String(pct).replace('.', ',')}% isotop induk ${iso[0].split(' ')[0]} dari jumlah awal (t½ = ${iso[1].toLocaleString('id')} ${iso[2]}). Berapa umurnya (${iso[2]})?`, ans: n * iso[1], unit: iso[2], sol: `${String(pct).replace('.', ',')}% = (½)^${n} → ${n} waktu paruh = ${(n * iso[1]).toLocaleString('id')} ${iso[2]}.`, hint: 'Hitung berapa kali 100% harus dibagi dua untuk mencapai persentase itu.' }; },
  challengeMission: 'm-age'
};
function K3(v) { return isFinite(v) ? v.toFixed(2).replace('.', ',') : '∞'; }
SIMCFG['g07-time'] = { title: 'Urutkan periode Fanerozoikum', prompt: 'Dari yang paling tua (atas) ke paling muda (bawah).', mission: 'm-time', done: 'Paleozoikum (6), Mesozoikum (3), Kenozoikum (3).',
  items: ['Kambrium', 'Ordovisium', 'Silur', 'Devon', 'Karbon', 'Perm', 'Trias', 'Jura', 'Kapur', 'Paleogen', 'Neogen', 'Kuarter'].map(t => ({ t })) };
SIMCFG['g07-fos'] = { title: 'Jenis fosil & pengawetan', mission: 'm-fos',
  bins: [{ k: 'tubuh', l: 'Fosil tubuh asli' }, { k: 'mold', l: 'Mold / cast' }, { k: 'jejak', l: 'Fosil jejak' }, { k: 'karb', l: 'Karbonisasi' }, { k: 'perm', l: 'Permineralisasi' }, { k: 'lunak', l: 'Bagian lunak terawetkan' }],
  items: [{ t: 'Serangga dalam amber (getah pohon)', b: 'lunak', why: 'Getah mencegah pembusukan.' }, { t: 'Mammoth beku di permafrost Siberia', b: 'lunak', why: 'Pembekuan.' },
    { t: 'Jejak kaki dinosaurus di batupasir', b: 'jejak', why: 'Track.' }, { t: 'Lubang galian cacing di batulumpur', b: 'jejak', why: 'Burrow.' },
    { t: 'Kesan daun pakis berupa lapisan tipis hitam di serpih', b: 'karb', why: 'Hanya karbon yang tersisa.' }, { t: 'Kayu terkersikkan (petrified wood)', b: 'perm', why: 'Silika mengisi pori sel kayu.' },
    { t: 'Rongga cetakan bekas cangkang kerang yang larut', b: 'mold', why: 'Mold eksternal.' }, { t: 'Gigi hiu megalodon (fosfat asli)', b: 'tubuh', why: 'Bagian keras asli terawetkan.' },
    { t: 'Isi rongga cetakan amonit yang terisi kalsit', b: 'mold', why: 'Cast.' }, { t: 'Koprolit (kotoran yang membatu)', b: 'jejak', why: 'Rekaman aktivitas organisme.' }] };

BANK[ID] = [
{ id:'g07-01', lv:'e', q:'Satuan waktu geologi dari yang terpanjang ke terpendek adalah ...', opts:['era–eon–periode–kala','eon–era–periode–kala','periode–era–eon–kala','eon–periode–era–kala','kala–periode–era–eon'], ans:1, hints:['Kurun → masa → zaman → kala.'], why:['Eon lebih panjang dari era.','Benar.','Terbalik sebagian.','Era lebih panjang dari periode.','Terbalik.'] },
{ id:'g07-02', lv:'e', q:'Dinosaurus non-unggas punah pada akhir periode ...', opts:['Perm','Trias','Jura','Kapur','Neogen'], ans:3, hints:['Batas K–Pg, 66 juta tahun lalu.'], why:['Akhir Perm memusnahkan trilobit, bukan dinosaurus.','Dinosaurus baru muncul di Trias.','Jura adalah puncak dinosaurus.','Benar.','Terlalu muda.'] },
{ id:'g07-03', lv:'e', q:'Fosil yang baik untuk menentukan umur relatif batuan (fosil indeks) memiliki ciri ...', opts:['hidup lama dan sebarannya sempit','hidup singkat dan sebarannya luas','hanya ditemukan di satu tempat','berukuran sangat besar','hidup di darat saja'], ans:1, hints:['Agar bisa mengkorelasikan lapisan di banyak tempat dengan presisi tinggi.'], why:['Kebalikannya.','Benar.','Tidak bisa dikorelasikan.','Ukuran tidak menentukan.','Tidak.'] },
{ id:'g07-04', lv:'e', q:'Proses pemfosilan saat mineral dari air tanah mengisi pori-pori tulang atau kayu disebut ...', opts:['karbonisasi','permineralisasi','mold','amber','bioturbasi'], ans:1, hints:['Petrified wood.'], why:['Karbonisasi menyisakan lapisan karbon.','Benar.','Mold = cetakan.','Amber = getah.','Bioturbasi = gangguan sedimen oleh organisme.'] },
{ id:'g07-05', lv:'m', q:'Sebuah sampel batuan vulkanik memiliki 25% K-40 tersisa (t½ = 1,25 miliar tahun). Umurnya adalah ...', opts:['0,625 miliar th','1,25 miliar th','2,5 miliar th','3,75 miliar th','5 miliar th'], ans:2, hints:['25% = ¼ = (½)².'], why:['Itu setengah waktu paruh.','Itu 1 t½ (sisa 50%).','Benar. 2 × 1,25.','Itu 3 t½ (sisa 12,5%).','Itu 4 t½.'] },
{ id:'g07-06', lv:'m', q:'Metode C-14 tidak cocok untuk menentukan umur granit Kapur karena ...', opts:['granit tidak radioaktif','C-14 hanya untuk sisa organik dan waktu paruhnya terlalu pendek','C-14 terlalu stabil','granit terlalu muda','granit mengandung terlalu banyak karbon'], ans:1, hints:['t½ C-14 = 5.730 tahun.'], why:['Granit mengandung U, K, Rb.','Benar. Setelah ±50.000 th, C-14 hampir habis.','C-14 justru cepat meluruh.','Kapur ±100 juta th.','Tidak.'] },
{ id:'g07-07', lv:'m', q:'Peristiwa yang menandai batas Proterozoikum–Fanerozoikum adalah ...', opts:['munculnya dinosaurus','ledakan Kambrium: munculnya beragam hewan bercangkang','kepunahan Perm','zaman es Kuarter','terbentuknya Bulan'], ans:1, hints:['Fanero = tampak, zoikum = kehidupan.'], why:['Trias.','Benar (±541 juta th lalu).','Batas Paleozoikum–Mesozoikum.','Kenozoikum akhir.','Hadean.'] },
{ id:'g07-08', lv:'m', q:'Lapisan tipis kaya iridium di seluruh dunia pada batas Kapur–Paleogen merupakan bukti ...', opts:['letusan supervolkano Toba','tumbukan asteroid','zaman es','pembalikan medan magnet','transgresi laut'], ans:1, hints:['Iridium langka di kerak tetapi melimpah di meteorit.'], why:['Toba jauh lebih muda (74 ribu th).','Benar (Alvarez, 1980; kawah Chicxulub).','Tidak terkait.','Tidak menghasilkan iridium.','Tidak.'] },
{ id:'g07-09', lv:'h', q:'Rasio isotop anak/induk (D/P) pada zirkon adalah 3. Berapa waktu paruh yang telah berlalu?', opts:['1','1,5','2','3','4'], ans:2, hints:['D/P = 3 → P = ¼ dari total awal.'], why:['D/P = 1 untuk 1 t½.','Tidak.','Benar. P/(P+D) = 1/4 = (½)².','D/P = 7 untuk 3 t½.','D/P = 15 untuk 4 t½.'] },
{ id:'g07-10', lv:'h', q:'Mengapa batuan tertua di Bumi (±4,0 miliar th) lebih muda daripada umur Bumi (±4,56 miliar th)?', opts:['penanggalan radiometrik salah','kerak awal terus didaur ulang oleh tektonik, erosi, dan tumbukan besar','Bumi lebih muda dari meteorit','semua batuan tua tertutup laut','C-14 tidak cukup tua'], ans:1, hints:['Apa yang terjadi pada kerak lama di zona subduksi?'], why:['Metodenya konsisten.','Benar.','Bumi dan meteorit terbentuk hampir bersamaan.','Bukan alasan utama.','Tidak relevan.'] }
];

GUIDE[ID] = [
 { k:['relatif','absolut','umur'], a:'Relatif = urutan (superposisi, potong-memotong, fosil). Absolut = angka tahun (radiometrik, varve, lingkar pohon).', alt:'Relatif: “kakak lebih tua dari adik”. Absolut: “kakak berumur 17 tahun”.' },
 { k:['waktu paruh','radiometrik','peluruhan','isotop','half'], a:'N = N₀(½)^(t/t½). Sisa 50% = 1 t½, 25% = 2 t½, 12,5% = 3 t½. U-238 (4,47 miliar th), K-40 (1,25 miliar th), C-14 (5.730 th).', alt:'Seperti es krim yang setiap jam tinggal separuh: setelah 3 jam tinggal 1/8.' },
 { k:['umur bumi','meteorit','4,6','tertua'], a:'Umur Bumi ±4,54–4,6 miliar tahun dari penanggalan meteorit (U–Pb). Mineral tertua: zirkon Jack Hills ±4,4 miliar th.', alt:'Meteorit adalah “saudara kembar” Bumi yang tidak ikut didaur ulang, sehingga akta kelahirannya masih utuh.' },
 { k:['skala waktu','eon','era','periode','kala','zaman','masa','kurun'], a:'Eon (kurun) → Era (masa) → Periode (zaman) → Epoch (kala) → Age (umur). Fanerozoikum: Paleozoikum, Mesozoikum, Kenozoikum.', alt:'Seperti abad → dekade → tahun → bulan.' },
 { k:['fosil indeks','indeks','korelasi'], a:'Fosil indeks: rentang hidup pendek, sebaran luas, melimpah, mudah dikenali (trilobit, amonit, graptolit, foraminifera).', alt:'Seperti mode pakaian tahun tertentu: kalau ada foto dengan model baju khas 1990-an, kamu langsung tahu kapan fotonya diambil.' },
 { k:['fosil','pemfosilan','syarat','mold','cast','jejak'], a:'Syarat: bagian keras, cepat terkubur, sedimen kedap air, terhindar dari perusakan. Jenis: tubuh, mold/cast, jejak, kimia.', alt:'Mold seperti cetakan agar-agar; cast seperti agar-agar yang dicetak di dalamnya.' },
 { k:['kepunahan','dinosaurus','perm','chicxulub','iridium'], a:'Big Five: akhir Ordovisium, Devon, Perm (terbesar), Trias, Kapur (asteroid Chicxulub).', alt:'Perm = “Pembunuh terbesar” (±90% spesies laut).' }
];
OSKEXP[1] = { hints:['Batuan Bumi tertua hanya ±4 miliar th. Lalu dari mana angka 4,5+ miliar?'], why:['Benar. Meteorit (kondrit) terbentuk bersama Tata Surya dan memberi umur ±4,56 miliar th.','C-14 hanya untuk umur < ±50.000 th, dan tidak ada C-14 pada batuan tertua.','Kelvin (abad ke-19) mendapat ±20–400 juta th, karena tidak memperhitungkan panas radioaktif dan konveksi.','Ketebalan sedimen tidak bisa diandalkan (laju bervariasi, ada erosi).','Fosil tertua ±3,5 miliar th dan tidak menunjukkan umur Bumi.'] };
OSKEXP[17] = { hints:['Hierarki: eon → era → periode → kala.'], why:['Benar. Kala (epoch) lebih pendek dari periode/zaman.','Masa (era) lebih panjang dari periode.','Kurun (eon) paling panjang.','Zaman = periode itu sendiri.','Tahun bukan satuan skala waktu geologi formal.'], exp:'Catatan: kalimat soal agak membingungkan (“lebih pendek dari periode dan lebih panjang dari zaman”), karena zaman = periode. Maksud soal adalah satuan tepat di bawah periode, yaitu kala.' };
OSKEXP[18] = { hints:['Metode mana yang memberi angka tahun yang pasti?'], why:['Benar. Penanggalan radiometrik.','Kedalaman fosil tidak memberi umur numerik.','CO₂ purba adalah data iklim, bukan jam.','Gerak lempeng hanya perkiraan kasar.','Jumlah lapisan adalah metode relatif; laju pengendapan tidak konstan.'] };
})();
