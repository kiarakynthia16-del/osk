/* Chapter g05 – Batuan Sedimen. Sumber: Diktat Bagian 1 Bab 5 (+ diagram Hjulström, di luar diktat). */
(function () {
const ID = 'g05';
CONTENT[ID] = {
  intro: 'Batuan sedimen hanya ±5% volume kerak, tetapi menutupi ±75% permukaan daratan, dan merupakan “buku harian” Bumi: jejak sungai purba, gurun, terumbu, bahkan fosil. Belajar membaca butir, lapisan, dan strukturnya berarti belajar merekonstruksi masa lalu.',
  oskNote: 'Di OSK 2025 ada 3 soal: urutan proses pembentukan (no. 5), batuan dari presipitasi kimia non-biologis (no. 6), dan kebundaran butir vs jarak transportasi (no. 7). Topik ini juga terkait lingkungan pengendapan (stratigrafi) dan pelapukan (geomorfologi).',
  sections: [
  { id: 's1', title: '1. Dari batuan lama ke batuan sedimen', xp: 15, html: `
<div class="chain"><b>pelapukan</b> → <b>erosi</b> → <b>transportasi</b> → <b>deposisi</b> → <b>diagenesis/litifikasi</b> (kompaksi + sementasi)</div>
<ul><li><b>Pelapukan</b>: penghancuran batuan di tempat (fisik/mekanik dan kimia).</li><li><b>Erosi</b>: pengikisan dan pemindahan material oleh air, angin, es, atau gravitasi.</li>
<li><b>Deposisi</b>: pengendapan saat energi media berkurang.</li><li><b>Kompaksi</b> (fisik): beban menekan butiran, air keluar, porositas berkurang. <b>Sementasi</b> (kimia): mineral (kalsit, silika, oksida besi) mengendap di pori dan merekatkan butir.</li></ul>
<div class="callout gold">🎯 <b>OSK 2025 no. 5</b>: urutan yang benar adalah <i>weathering, erosion, deposition, compaction, cementation</i>.</div>
<div data-sim="order" data-cfg="g05-proc"></div>`},
  { id: 's2', title: '2. Ukuran butir & batuan klastik', xp: 20, html: `
<table class="tbl"><tr><th>Ukuran (mm)</th><th>Butir (Wentworth)</th><th>Batuan</th></tr>
<tr><td>&gt; 256</td><td>bongkah (boulder)</td><td rowspan="4">konglomerat (membulat) / breksi (menyudut)</td></tr><tr><td>64–256</td><td>berangkal (cobble)</td></tr><tr><td>4–64</td><td>kerakal (pebble)</td></tr><tr><td>2–4</td><td>kerikil (granule)</td></tr>
<tr><td>1/16–2</td><td>pasir</td><td>batupasir</td></tr><tr><td>1/256–1/16</td><td>lanau</td><td>batulanau</td></tr><tr><td>&lt; 1/256</td><td>lempung</td><td>batulempung; serpih (shale) bila menyerpih/fisil</td></tr></table>
<p>Batulumpur dan serpih ±60% batuan sedimen; batupasir ±20%. Batupasir kaya kuarsa disebut <b>kuarsa arenit</b>; kaya feldspar disebut <b>arkose</b>; banyak matriks lempung disebut <b>greywacke</b>.</p>
<h4>Tekstur: sortasi, kebundaran, kemas</h4>
<ul><li><b>Sortasi</b> (pemilahan): baik = ukuran seragam (pasir pantai, gumuk); buruk = campur aduk (endapan glasial/till, longsor).</li>
<li><b>Kebulatan (roundness)</b> = tingkat ketajaman sudut butir; <b>kebolaan (sphericity)</b> = kedekatan dengan bentuk bola. Makin jauh/lama ditransportasi, butir makin <b>membundar</b> dan sortasinya makin baik.</li>
<li><b>Kemas</b>: <i>grain-supported</i> (butir saling bersentuhan) vs <i>matrix-supported</i> (butir “mengambang” di matriks).</li>
<li><b>Kematangan (maturity)</b>: sedimen matang = kaya kuarsa, membundar, terpilah baik, sehingga jauh dari sumber.</li></ul>
<div class="callout gold">🎯 <b>OSK 2025 no. 7</b>: butir paling membundar (E) = paling jauh ditransportasi.</div>
<div data-sim="lab" data-cfg="g05-hj"></div>`},
  { id: 's3', title: '3. Sedimen kimia, biokimia, dan organik', xp: 20, html: `
<div class="two-col">
<div class="card-in"><h4>Kimia (anorganik)</h4><p>Presipitasi dari larutan tanpa peran organisme: <b>evaporit</b> (halit/batugaram, gipsum, anhidrit) akibat penguapan; <b>travertin</b> dan stalaktit (CaCO₃ dari air gua/mata air panas); batugamping oolitik (sebagian).</p></div>
<div class="card-in"><h4>Biokimia</h4><p>Dari cangkang/kerangka organisme: <b>batugamping koral</b>, <b>coquina</b> (pecahan cangkang), <b>kapur/chalk</b> (kokolit), <b>rijang</b> (chert) dari radiolaria/diatom (silika). Diatomit.</p></div>
<div class="card-in"><h4>Organik</h4><p><b>Batubara</b> dari gambut tumbuhan: gambut → lignit → sub-bituminus → bituminus → antrasit. Makin tinggi peringkat, karbon makin tinggi dan air makin rendah.</p></div></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 6</b>: yang <i>hanya</i> terbentuk melalui presipitasi kimia non-biologis adalah <b>halit</b>. Batugamping dan rijang bisa biogenik; batubara organik; batulempung klastik.</div>
<p><b>Dolomit</b> (batuan) terbentuk ketika Mg menggantikan sebagian Ca pada batugamping (dolomitisasi).</p>
<div data-sim="sort" data-cfg="g05-rock"></div>`},
  { id: 's4', title: '4. Struktur sedimen: petunjuk arus & lingkungan', xp: 25, html: `
<table class="tbl"><tr><th>Struktur</th><th>Arti</th></tr>
<tr><td><b>Perlapisan</b> (&gt; 1 cm) / <b>laminasi</b> (&lt; 1 cm)</td><td>pengendapan berlapis; ciri utama batuan sedimen</td></tr>
<tr><td><b>Silang-siur (cross-bedding)</b></td><td>migrasi riak/gumuk; arah kemiringan lamina = arah arus. Skala besar → gumuk eolian; skala sedang → sungai</td></tr>
<tr><td><b>Ripple mark</b></td><td>asimetris: arus satu arah (sungai, angin); simetris: gelombang bolak-balik (pantai)</td></tr>
<tr><td><b>Gradasi normal</b> (fining upward)</td><td>arus melemah; khas <b>turbidit</b> (arus keruh di lereng benua)</td></tr>
<tr><td><b>Imbrikasi</b></td><td>kerakal pipih miring searah hulu, berguna menentukan arah arus purba</td></tr>
<tr><td><b>Mud crack</b> (retakan lumpur)</td><td>kering-basah bergantian (danau dangkal, dataran pasang surut)</td></tr>
<tr><td><b>Jejak hujan</b></td><td>permukaan terbuka ke udara</td></tr>
<tr><td><b>Load & flame structure</b></td><td>pasir berat menekan lumpur basah</td></tr>
<tr><td><b>Slump, convolute</b></td><td>deformasi di lereng saat sedimen masih lunak</td></tr>
<tr><td><b>Fosil jejak, bioturbasi</b></td><td>aktivitas organisme</td></tr></table>
<div class="callout info"><b>Penunjuk atas-bawah (way-up).</b> Gradasi normal, retakan lumpur (membuka ke atas), jejak hujan, dan cross-bedding (lamina menyinggung di bawah, terpotong di atas) dipakai untuk mengetahui apakah lapisan terbalik oleh lipatan.</div>`},
  { id: 's5', title: '5. Lingkungan pengendapan', xp: 15, html: `
<table class="tbl"><tr><th>Kelompok</th><th>Lingkungan</th><th>Penciri</th></tr>
<tr><td>Darat</td><td>sungai (fluvial), danau, gurun (eolian), glasial, kipas aluvial</td><td>cross-bedding, red beds, fosil tumbuhan & air tawar, till tak terpilah</td></tr>
<tr><td>Transisi</td><td>delta, pantai, dataran pasang surut, laguna, estuari</td><td>ripple simetris, mud crack, pasir terpilah baik, fosil campuran</td></tr>
<tr><td>Laut</td><td>paparan, terumbu, lereng (turbidit), laut dalam (lumpur pelagik, rijang radiolaria)</td><td>fosil laut, batugamping, gradasi turbidit</td></tr></table>
<ul class="summary"><li>Pelapukan → erosi → transportasi → deposisi → kompaksi → sementasi.</li><li>Konglomerat (membulat) vs breksi (menyudut): gravel &gt; 2 mm.</li><li>Jauh ditransportasi → bundar, terpilah baik, kaya kuarsa.</li><li>Evaporit = kimia murni; koral, coquina, chalk, rijang = biokimia; batubara = organik.</li></ul>`}
  ],
  missions: [
    { id: 'm-proc', text: 'Urutkan proses pembentukan batuan sedimen', xp: 15 },
    { id: 'm-hj1', text: 'Temukan kondisi pasir halus tererosi di diagram Hjulström', xp: 15 },
    { id: 'm-hj2', text: 'Temukan bahwa lempung butuh kecepatan lebih tinggi dari pasir untuk tererosi', xp: 15 },
    { id: 'm-hjq', text: 'Jawab tantangan transportasi sedimen', xp: 15 },
    { id: 'm-rock', text: 'Skor ≥ 80% di permainan klasifikasi batuan sedimen', xp: 20 }
  ]
};
SIMCFG['g05-proc'] = { title: 'Urutan pembentukan batuan sedimen', mission: 'm-proc', done: 'Pelapukan dulu, sementasi terakhir.',
  items: [{ t: 'Pelapukan (weathering)' }, { t: 'Erosi (erosion)' }, { t: 'Transportasi' }, { t: 'Deposisi (deposition)' }, { t: 'Kompaksi (compaction)' }, { t: 'Sementasi (cementation)' }] };

// Kurva Hjulström (pendekatan): kecepatan (cm/s) vs diameter (mm), skala log.
const ero = d => { const x = Math.log10(d); return Math.pow(10, 1.3 + (x < -0.7 ? 0.265 : 0.144) * Math.pow(x + 0.7, 2)); };
const dep = d => { const x = Math.log10(d); return Math.pow(10, x > -1.5 ? -0.5 + 0.75 * (x + 1.5) : -0.5 + 1.0 * (x + 1.5)); };
const nm = d => d < 0.0039 ? 'lempung' : d < 0.0625 ? 'lanau' : d < 2 ? 'pasir' : d < 64 ? 'kerikil–kerakal' : 'berangkal';
SIMCFG['g05-hj'] = {
  title: 'Diagram Hjulström: kapan butir terkikis?', sub: 'Atur ukuran butir & kecepatan arus', w: 560, h: 300,
  params: [{ k: 'ld', l: 'Diameter butir', min: -3, max: 2.3, step: 0.05, v: -0.6, u: '', fmt: v => { const d = Math.pow(10, v); return (d < 0.1 ? d.toFixed(4) : d < 10 ? d.toFixed(2) : d.toFixed(0)).replace('.', ',') + ' mm (' + nm(d) + ')'; } },
           { k: 'lv', l: 'Kecepatan arus', min: -1, max: 3, step: 0.05, v: 1, u: '', fmt: v => (Math.pow(10, v) < 10 ? Math.pow(10, v).toFixed(1) : Math.pow(10, v).toFixed(0)).replace('.', ',') + ' cm/s' }],
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#0d1016');
    const pl = K.plot({ x: 60, y: 14, w: 470, h: 230, x0: -3, x1: 2.3, y0: -1, y1: 3, xl: 'log₁₀ diameter (mm)', yl: 'log₁₀ v (cm/s)', xd: 1, yd: 0, ny: 4 });
    pl.curve(x => Math.log10(ero(Math.pow(10, x))), '#e76624', 2.5); pl.curve(x => Math.log10(dep(Math.pow(10, x))), '#338ced', 2.5);
    K.text('EROSI', pl.X(-0.5), pl.Y(2.6), { c: '#e76624', b: 1 }); K.text('TRANSPORTASI', pl.X(-2.1), pl.Y(0.9), { c: K.C.text, b: 1, size: 11 }); K.text('DEPOSISI', pl.X(1.3), pl.Y(-0.4), { c: '#338ced', b: 1 });
    [[-2.41, 'lempung|lanau'], [-1.2, 'lanau|pasir'], [0.3, 'pasir|kerikil']].forEach(([x]) => pl.vline(x, '#555'));
    pl.dot(P.ld, P.lv, K.C.warn, 7);
  },
  info(P, S) { const d = Math.pow(10, P.ld), v = Math.pow(10, P.lv); const z = v > ero(d) ? 'erosi' : v > dep(d) ? 'transportasi' : 'deposisi'; S.z = z;
    return `Butir <b>${nm(d)}</b> pada arus ${K2(v)} cm/s → <b>${z.toUpperCase()}</b>. Kecepatan minimum untuk mengikis butir ini ±${K2(ero(d))} cm/s; ia akan mengendap jika arus &lt; ${K2(dep(d))} cm/s.` +
      (d < 0.06 ? '<br><span class="mute">Lempung & lanau sulit dikikis karena kohesif (saling lengket) dan permukaannya halus, tetapi sekali terangkat, ia tetap melayang (suspensi) walau arus sangat lemah.</span>' : ''); },
  missions: [{ id: 'm-hj1', when: (P, S) => { const d = Math.pow(10, P.ld); return d > 0.1 && d < 0.6 && S.z === 'erosi'; } }, { id: 'm-hj2', when: (P, S) => Math.pow(10, P.ld) < 0.004 && S.z === 'erosi' }],
  challenge() { const qs = [
    { q: 'Ukuran butir yang paling mudah dikikis (kecepatan erosi minimum terendah) adalah ...', opts: ['lempung', 'pasir halus–sedang', 'kerakal'], ans: 1, sol: 'Titik terendah kurva erosi ±0,1–0,5 mm. Lempung kohesif, kerakal berat.' },
    { q: 'Sungai melambat dari 50 cm/s menjadi 5 cm/s. Butir yang lebih dulu mengendap adalah ...', opts: ['kerikil', 'lanau', 'lempung'], ans: 0, sol: 'Butir kasar mengendap lebih dulu → sortasi menurut ukuran (gradasi normal).' },
    { q: 'Mengapa lempung bisa terbawa hingga jauh ke laut lepas?', opts: ['karena sangat berat', 'karena tetap melayang walau arus lemah', 'karena terbawa angin'], ans: 1, sol: 'Kecepatan pengendapan lempung sangat kecil (hukum Stokes, v ∝ d²).' }];
    return qs[Math.floor(Math.random() * qs.length)]; },
  challengeMission: 'm-hjq'
};
function K2(v) { return (v < 10 ? v.toFixed(1) : v.toFixed(0)).replace('.', ','); }

SIMCFG['g05-rock'] = { title: 'Klasifikasi batuan sedimen', mission: 'm-rock',
  bins: [{ k: 'kon', l: 'Konglomerat' }, { k: 'bre', l: 'Breksi' }, { k: 'bp', l: 'Batupasir' }, { k: 'srp', l: 'Serpih/batulempung' }, { k: 'evp', l: 'Evaporit' }, { k: 'bg', l: 'Batugamping' }, { k: 'rij', l: 'Rijang' }, { k: 'bb', l: 'Batubara' }],
  items: [
    { t: 'Kerakal membundar 2–5 cm dalam matriks pasir, dari dasar sungai purba', b: 'kon', why: 'Gravel membundar.' }, { t: 'Fragmen bersudut tajam 3 cm di kaki tebing (talus)', b: 'bre', why: 'Gravel menyudut = transportasi pendek.' },
    { t: 'Butir kuarsa 0,3 mm, terpilah baik, berlapis silang-siur', b: 'bp', why: 'Ukuran pasir.' }, { t: 'Butir sangat halus, mudah terbelah menjadi lembaran tipis', b: 'srp', why: 'Fisil = serpih.' },
    { t: 'Kristal NaCl berlapis dari bekas danau garam yang menguap', b: 'evp', why: 'Batugaram, evaporit.' }, { t: 'Berbuih kuat dengan HCl, penuh fosil koral', b: 'bg', why: 'Batugamping terumbu (biokimia).' },
    { t: 'Sangat keras (menggores kaca), pecahan konkoidal, silika mikrokristalin dari radiolaria', b: 'rij', why: 'Chert.' }, { t: 'Hitam, ringan, terbakar, berasal dari gambut rawa', b: 'bb', why: 'Sedimen organik.' },
    { t: 'Gipsum berlapis dengan anhidrit', b: 'evp', why: 'Evaporit sulfat.' }, { t: 'Coquina: pecahan cangkang kerang yang terekat lemah', b: 'bg', why: 'Batugamping biokimia.' }
  ] };

BANK[ID] = [
{ id:'g05-01', lv:'e', q:'Proses perekatan butir-butir sedimen oleh mineral yang mengendap di pori disebut ...', opts:['kompaksi','sementasi','rekristalisasi','deposisi','erosi'], ans:1, hints:['Proses kimia dalam litifikasi.'], why:['Kompaksi = pemampatan (fisik).','Benar.','Rekristalisasi = pertumbuhan ulang kristal.','Deposisi = pengendapan.','Erosi = pengikisan.'] },
{ id:'g05-02', lv:'e', q:'Batuan sedimen klastik berbutir 1/16–2 mm disebut ...', opts:['batulanau','batupasir','konglomerat','serpih','breksi'], ans:1, hints:['Skala Wentworth.'], why:['Lanau 1/256–1/16 mm.','Benar.','Gravel > 2 mm, membundar.','Lempung, fisil.','Gravel menyudut.'] },
{ id:'g05-03', lv:'e', q:'Perbedaan utama breksi dan konglomerat terletak pada ...', opts:['ukuran butir','bentuk butir (menyudut vs membundar)','komposisi semen','warna','umur'], ans:1, hints:['Keduanya gravel > 2 mm.'], why:['Ukurannya sama-sama gravel.','Benar.','Bukan pembeda utama.','Tidak.','Tidak.'] },
{ id:'g05-04', lv:'e', q:'Urutan peringkat batubara dari rendah ke tinggi adalah ...', opts:['antrasit–bituminus–lignit','gambut–lignit–sub-bituminus–bituminus–antrasit','lignit–gambut–antrasit','bituminus–lignit–antrasit','gambut–antrasit–lignit'], ans:1, hints:['Karbon naik, air turun.'], why:['Terbalik.','Benar.','Salah urutan.','Salah urutan.','Salah urutan.'] },
{ id:'g05-05', lv:'m', q:'Ripple mark simetris menunjukkan pengendapan oleh ...', opts:['arus sungai satu arah','angin','gelombang bolak-balik','arus turbidit','gletser'], ans:2, hints:['Simetris = gaya dari dua arah.'], why:['Arus satu arah → asimetris.','Angin → asimetris.','Benar. Lingkungan pantai/laut dangkal.','Turbidit menghasilkan gradasi.','Gletser menghasilkan till tak terpilah.'] },
{ id:'g05-06', lv:'m', q:'Struktur gradasi normal (fining upward) dalam satu lapisan menunjukkan ...', opts:['kecepatan arus makin besar','arus yang berangsur melemah','lingkungan gurun','perlapisan terbalik','evaporasi'], ans:1, hints:['Butir besar mengendap lebih dulu.'], why:['Kebalikannya.','Benar. Khas turbidit.','Tidak khas.','Gradasi normal justru menunjukkan posisi tegak (bukan terbalik).','Tidak terkait.'] },
{ id:'g05-07', lv:'m', q:'Retakan lumpur (mud crack) terbentuk di lingkungan yang ...', opts:['selalu tergenang air dalam','mengalami basah dan kering bergantian','laut dalam','glasial','berarus kuat'], ans:1, hints:['Lumpur mengering lalu menyusut.'], why:['Tidak pernah kering.','Benar.','Selalu tergenang.','Tidak khas.','Lumpur tidak mengendap pada arus kuat.'] },
{ id:'g05-08', lv:'m', q:'Batupasir yang terpilah baik, butirnya membundar, dan hampir 100% kuarsa menunjukkan ...', opts:['dekat sumber, transportasi pendek','sedimen matang, transportasi jauh atau berulang','lingkungan glasial','pengendapan cepat oleh longsor','asal vulkanik'], ans:1, hints:['Mineral tak stabil (feldspar) sudah hancur.'], why:['Dekat sumber → menyudut, banyak feldspar.','Benar.','Till terpilah buruk.','Longsor terpilah buruk.','Vulkanik kaya fragmen batuan & feldspar.'] },
{ id:'g05-09', lv:'h', q:'Menurut diagram Hjulström, butir lempung sulit tererosi meskipun ringan karena ...', opts:['lempung lebih padat dari pasir','sifat kohesif antar-partikel dan permukaan yang halus','lempung selalu tersemen','lempung bermuatan magnet','lempung tidak larut'], ans:1, hints:['Butir halus saling “menempel”.'], why:['Densitasnya mirip.','Benar.','Tidak selalu.','Tidak.','Tidak relevan.'] },
{ id:'g05-10', lv:'h', q:'Serangkaian lapisan menunjukkan dari bawah ke atas: konglomerat → batupasir → batulanau → serpih, berulang beberapa kali. Interpretasi terbaik adalah ...', opts:['siklus penghalusan ke atas (fining upward), misalnya endapan sungai bermeander atau transgresi','pengasaran ke atas karena delta maju','evaporasi berulang','letusan gunung api berulang','metamorfisme progresif'], ans:0, hints:['Energi pengendapan menurun ke atas.'], why:['Benar.','Delta prograding menghasilkan coarsening upward.','Evaporit tidak terbentuk dari klastik.','Tidak terlihat produk vulkanik.','Bukan metamorf.'] },
{ id:'g05-11', lv:'h', q:'Batuan yang dapat terbentuk secara kimia maupun biokimia adalah ...', opts:['halit','batugamping','batubara','batulempung','konglomerat'], ans:1, hints:['Ingat travertin vs batugamping koral.'], why:['Halit hanya presipitasi kimia (evaporasi).','Benar. Travertin (kimia) dan batugamping koral (biokimia).','Organik.','Klastik.','Klastik.'] }
];

GUIDE[ID] = [
 { k:['urutan','proses','litifikasi','diagenesis'], a:'Pelapukan → erosi → transportasi → deposisi → kompaksi → sementasi (litifikasi/diagenesis).', alt:'Seperti membuat bakwan: bahan dipotong (pelapukan), dibawa (transportasi), dimasukkan ke cetakan (deposisi), ditekan (kompaksi), lalu tepung perekatnya mengeras (sementasi).' },
 { k:['wentworth','ukuran butir','pasir','lanau','lempung','gravel'], a:'Gravel > 2 mm, pasir 1/16–2, lanau 1/256–1/16, lempung < 1/256 mm.', alt:'Angka kuncinya “2, 1/16, 1/256”: tiap batas membagi 16 dari batas sebelumnya.' },
 { k:['breksi','konglomerat'], a:'Keduanya gravel > 2 mm. Breksi menyudut (dekat sumber), konglomerat membundar (jauh/lama ditransportasi).', alt:'Ingat: Breksi = Bersudut, Konglomerat = seperti Kelereng (bulat).' },
 { k:['sortasi','kebundaran','roundness','kematangan','transportasi jauh'], a:'Makin jauh ditransportasi: makin bundar, terpilah baik, dan kaya kuarsa (matang).', alt:'Batu di hulu sungai bersudut seperti pecahan genteng; di hilir licin seperti telur karena terus saling bertumbukan.' },
 { k:['hjulstrom','erosi','kecepatan arus','deposisi'], a:'Diagram Hjulström: pasir halus paling mudah tererosi; lempung butuh arus kuat karena kohesif, tetapi sekali terangkat tetap melayang.', alt:'Tepung yang sudah memadat di meja sulit ditiup, tetapi kalau sudah terbang, lama sekali turunnya.' },
 { k:['kimia','evaporit','halit','gipsum','travertin','biokimia','koral','rijang','chert'], a:'Kimia: evaporit (halit, gipsum), travertin. Biokimia: batugamping koral, coquina, chalk, rijang radiolaria. Organik: batubara.', alt:'Tanyakan “siapa pembuatnya?”: penguapan air (kimia), makhluk hidup bercangkang (biokimia), atau tumbuhan mati (organik).' },
 { k:['struktur sedimen','silang siur','ripple','gradasi','mud crack','imbrikasi'], a:'Cross-bedding & ripple asimetris → arah arus; ripple simetris → gelombang; gradasi normal → arus melemah (turbidit); mud crack → basah-kering; imbrikasi → arah arus purba.', alt:'Struktur sedimen adalah “CCTV” masa lalu: merekam arah arus, kedalaman, dan cuaca saat pengendapan.' },
 { k:['batubara','gambut','lignit','antrasit'], a:'Gambut → lignit → sub-bituminus → bituminus → antrasit. Karbon makin tinggi, air makin rendah, nilai kalor naik.', alt:'Seperti singkong yang dijemur makin lama: makin kering dan “padat energi”.' }
];

OSKEXP[5] = { hints:['Apa yang harus terjadi pertama kali agar ada material sedimen?','Litifikasi = kompaksi dulu, lalu sementasi.'], why:['Erosi tidak bisa mendahului pelapukan.','Kompaksi tidak mungkin sebelum ada endapan.','Deposisi tidak mungkin di awal.','Benar. Weathering → erosion → deposition → compaction → cementation.','Urutannya acak.'] };
OSKEXP[6] = { hints:['Coret batuan yang bisa terbentuk oleh organisme atau dari butir klastik.'], why:['Benar. Halit hanya terbentuk melalui penguapan air garam (evaporit).','Batugamping sering biokimia (koral, cangkang).','Rijang bisa dari radiolaria/diatom (biogenik).','Batubara dari sisa tumbuhan (organik).','Batulempung klastik.'] };
OSKEXP[7] = { hints:['Selama transportasi butir saling bertumbukan, sehingga sudut-sudutnya terkikis.'], why:['A paling menyudut = paling dekat sumber.','B masih bersudut.','C menengah.','D cukup membundar.','Benar. E paling membundar = transportasi terjauh.'] };
})();
