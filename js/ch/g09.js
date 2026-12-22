/* Chapter g09 – Geomorfologi. Sumber: Diktat Bagian 1 Bab 9 (+ peta topografi; koreksi klasifikasi delta). */
(function () {
const ID = 'g09';
CONTENT[ID] = {
  intro: 'Gunung, lembah, gua kapur, gumuk pasir Parangtritis: setiap bentang alam adalah hasil “tarik tambang” antara tenaga dari dalam Bumi yang membangun dan tenaga dari luar yang meruntuhkan. Geomorfologi mengajarimu membaca bentuk permukaan Bumi, termasuk dari garis-garis kontur di peta.',
  oskNote: 'Di OSK 2025 ada 1 soal pelapukan membola (no. 8), tetapi bentang alam juga muncul tidak langsung di soal sedimen, struktur, dan bencana. Di OSP, membaca peta topografi (kontur, gradien, profil) sangat sering keluar.',
  sections: [
  { id: 's1', title: '1. Tenaga endogen, eksogen, ekstraterestrial', xp: 15, html: `
<ul><li><b>Endogen</b> (dari dalam, <b>konstruktif</b>): tektonik (orogenesa → pegunungan lipatan; epirogenesa → pengangkatan/penurunan luas, pegunungan blok) dan vulkanisme.</li>
<li><b>Eksogen</b> (dari luar, sumber energi utama radiasi Matahari & gravitasi, <b>destruktif</b>): pelapukan → erosi & transportasi → pengendapan. <b>Degradasi</b> (menurunkan elevasi) di satu tempat diimbangi <b>agradasi</b> (menaikkan) di tempat lain.</li>
<li><b>Ekstraterestrial</b>: tumbukan meteorit (Meteor Crater Arizona, Tunguska Siberia).</li></ul>
<p>Agen eksogen: air mengalir (fluvial), air tanah (karst), gelombang & arus (marin), angin (eolian), es (glasial), gravitasi (gerakan massa), organisme & manusia.</p>`},
  { id: 's2', title: '2. Pelapukan', xp: 25, html: `
<div class="two-col"><div class="card-in"><h4>Fisik/mekanik (disintegrasi)</h4><p>Ukuran berkurang, komposisi tetap. Dominan di iklim <b>kering & dingin</b>.</p><ul>
<li><b>Frost wedging</b>: air membeku di retakan dan volumenya naik ±9%.</li><li><b>Pelepasan beban (unloading)</b> → kekar lembaran, <b>eksfoliasi</b> (kubah granit).</li>
<li><b>Termal</b>: memuai-menyusut siang-malam (gurun).</li><li><b>Kristalisasi garam</b> (pantai, gurun), akar tanaman.</li></ul></div>
<div class="card-in"><h4>Kimia (dekomposisi)</h4><p>Mineral berubah menjadi mineral baru. Dominan di iklim <b>panas & lembap</b>, termasuk Indonesia. Tanda di lapangan: warna berubah.</p><ul>
<li><b>Hidrolisis</b>: feldspar + H₂O + H⁺ → <b>kaolinit</b> (lempung) + ion terlarut.</li><li><b>Oksidasi</b>: Fe²⁺ → Fe³⁺ (karat, warna merah-kuning; laterit).</li>
<li><b>Karbonasi/pelarutan</b>: CaCO₃ + H₂CO₃ → Ca²⁺ + 2HCO₃⁻ (karst).</li><li><b>Hidrasi</b>: anhidrit → gipsum.</li></ul></div></div>
<p><b>Pelapukan membola (spheroidal)</b>: air meresap lewat kekar dan bereaksi dengan mineral tidak stabil (feldspar, piroksen, olivin) menjadi lempung. Sudut blok diserang dari tiga sisi sehingga paling cepat lapuk, dan blok menjadi membulat dengan kulit seperti bawang. Khas pada granit, andesit, dan basal di daerah tropis.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 8</b>: pelapukan membola adalah proses <b>kimia</b>, di mana air bereaksi dengan feldspar/piroksen menjadi lempung yang mengembang-menyusut. Bukan pelapukan fisik, tidak khusus batuan sedimen berbutir bundar, dan tidak hanya pada batuan lunak.</div>
<p><b>Laju pelapukan</b> dipengaruhi iklim (suhu & curah hujan), jenis mineral (deret Goldich: olivin paling cepat lapuk, kuarsa paling tahan), kekar (luas permukaan), dan waktu. Pelapukan intensif tropis menghasilkan <b>laterit</b> dan <b>bauksit</b>.</p>`},
  { id: 's3', title: '3. Bentang alam struktural, vulkanik & pola pengaliran', xp: 20, html: `
<ul><li>Lapisan horizontal → dataran, plato, <b>mesa</b> (meja lebar) → <b>butte</b> (sempit).</li>
<li>Lapisan miring → <b>cuesta</b> (asimetris, dip &lt; ±30°) dan <b>hogback</b> (dip &gt; ±30°, punggungan tajam).</li>
<li>Patahan → gawir lurus, <b>triangular facet</b>, mata air berjajar, sungai berbelok tajam.</li>
<li>Vulkanik → kerucut, kubah sumbat, <b>kerucut parasit</b>, kawah (&lt; 1,5 km), <b>kaldera</b> (&gt; 1,5 km), <b>leher vulkanik</b> (sisa sumbat setelah tererosi).</li></ul>
<table class="tbl"><tr><th>Pola pengaliran</th><th>Bentuk</th><th>Kontrol</th></tr>
<tr><td>Dendritik</td><td>seperti cabang pohon</td><td>batuan seragam, tanpa kontrol struktur</td></tr>
<tr><td>Paralel</td><td>sejajar</td><td>lereng miring seragam</td></tr>
<tr><td>Trelis</td><td>anak sungai pendek tegak lurus sungai utama yang sejajar strike</td><td>lapisan miring/terlipat berselang keras-lunak</td></tr>
<tr><td>Rektangular</td><td>belokan siku-siku</td><td>kekar/sesar yang saling tegak lurus</td></tr>
<tr><td>Radial sentrifugal</td><td>menyebar dari pusat</td><td>gunung api, kubah</td></tr>
<tr><td>Radial sentripetal</td><td>memusat</td><td>kawah, cekungan</td></tr>
<tr><td>Anular</td><td>melingkar</td><td>kubah tererosi (dewasa)</td></tr>
<tr><td>Multibasinal</td><td>terputus-putus, masuk ponor</td><td>karst</td></tr></table>`},
  { id: 's4', title: '4. Fluvial: dari hulu ke delta', xp: 25, html: `
<table class="tbl"><tr><th></th><th>Hulu / muda</th><th>Tengah / dewasa</th><th>Hilir / tua</th></tr>
<tr><td>Erosi</td><td><b>vertikal</b> dominan</td><td>lateral mulai dominan</td><td>lateral & pengendapan</td></tr>
<tr><td>Lembah</td><td>berbentuk <b>V</b>, air terjun, jeram</td><td>melebar, dataran banjir sempit</td><td>dataran banjir luas, meander, oxbow</td></tr>
<tr><td>Gradien</td><td>curam</td><td>sedang</td><td>landai</td></tr></table>
<p><b>Muatan sungai</b>: <i>bed load</i> (traksi/menggelinding, saltasi/meloncat), <i>suspended load</i> (melayang, membuat keruh), <i>dissolved load</i> (terlarut).</p>
<p><b>Meander</b>: tepi luar kelokan tererosi (<i>cut bank</i>, arus cepat), tepi dalam terendapkan (<i>point bar</i>). Kelokan makin lebar sampai lehernya terpotong → <b>danau tapal kuda (oxbow lake)</b>. Bentuk lain: <b>sungai teranyam</b> (braided: banyak gosong tengah, beban sedimen tinggi, gradien relatif curam), <b>tanggul alam</b> (levee, endapan saat banjir di tepi alur), <b>kipas aluvial</b> (di kaki pegunungan, kecepatan turun drastis), <b>teras sungai</b> (pengangkatan/penurunan base level).</p>
<div data-sim="lab" data-cfg="g09-meander"></div>
<p><b>Delta</b> terbentuk jika suplai sedimen sungai &gt; kemampuan laut menyebarkannya (laut relatif tenang).</p>
<table class="tbl"><tr><th>Dominasi</th><th>Bentuk</th><th>Contoh</th></tr>
<tr><td>Sungai (fluvial)</td><td>kaki burung (elongate)</td><td>Mississippi</td></tr>
<tr><td>Gelombang</td><td>cuspate / arcuate (runcing atau melengkung)</td><td>São Francisco, Nil (arcuate)</td></tr>
<tr><td>Pasang surut</td><td>estuarin, alur-alur seperti corong</td><td>Gangga-Brahmaputra, Mahakam (campuran)</td></tr></table>
<div class="callout info"><b>Catatan.</b> Diktat menyebut delta lobate didominasi pasang surut. Dalam klasifikasi Galloway (1975) yang dipakai buku teks internasional, delta pasang surut berbentuk estuarin/corong, sedangkan “lobate” biasanya dipakai untuk delta fluvial-gelombang.</div>`},
  { id: 's5', title: '5. Karst, glasial, eolian, pantai', xp: 25, html: `
<div class="two-col"><div class="card-in"><h4>🪨 Karst</h4><p>Batugamping tebal, masif, berkekar, di daerah curah hujan tinggi. Mayor: <b>dolina</b> (depresi pelarutan), <b>uvala</b> (gabungan dolina), <b>polje</b> (depresi besar berlantai datar), <b>ponor</b>/sinkhole, gua, jendela karst, <b>lembah buta</b>, <b>kerucut/menara karst</b> (Gunung Sewu, Maros). Minor: lapies/karren. Dalam gua: stalaktit (atap), stalagmit (lantai), pilar.</p></div>
<div class="card-in"><h4>🧊 Glasial</h4><p>Lembah berbentuk <b>U</b>, <b>lembah gantung</b>, <b>sirk</b> (cirque), <b>arête</b>, <b>horn</b>, <b>fjord</b> (lembah U tenggelam laut), goresan glasial. Endapan: <b>till/moraine</b> (tak terpilah, lempung-bongkah), <b>drumlin</b>, <b>esker</b>, erratic boulder. Di Indonesia: Puncak Jaya (gletser yang menyusut cepat).</p></div>
<div class="card-in"><h4>🏜️ Eolian</h4><p>Erosi: <b>deflasi</b> (pengangkatan butir halus → cekungan deflasi, <i>desert pavement/lag gravel</i>) dan <b>abrasi</b> (sand-blasting → <i>ventifact</i>, batu jamur, yardang). Endapan: gumuk <b>barchan</b> (bulan sabit, tanduk searah angin, pasir terbatas), transversal (tegak lurus angin, pasir melimpah), longitudinal/seif (sejajar angin), parabolik (tanduk melawan angin, bervegetasi), bintang (angin berubah-ubah), <b>loess</b> (debu halus tebal). Di Indonesia: gumuk pasir Parangtritis.</p></div>
<div class="card-in"><h4>🏖️ Pantai</h4><p><b>Tenggelam</b> (garis pantai berliku, ria, fjord, pulau-pulau) vs <b>naik</b> (lurus, teras pantai/undak). Erosi gelombang: <b>tebing (cliff)</b>, notch, gua laut → arch → <b>stack</b> → stump. Endapan: <b>spit</b>, <b>tombolo</b>, barrier island, laguna, beach ridge.</p></div></div>
<div data-sim="sort" data-cfg="g09-agent"></div>`},
  { id: 's6', title: '6. Membaca peta topografi', xp: 25, html: `
<p><b>Kontur</b> = garis yang menghubungkan titik-titik berketinggian sama. <b>Interval kontur (CI)</b> = beda tinggi dua kontur berurutan. Untuk peta skala 1 : n, CI biasanya ±n/2.000 meter.</p>
<ul><li>Kontur <b>rapat</b> = lereng <b>curam</b>; renggang = landai.</li><li>Kontur tidak pernah bercabang atau berpotongan (kecuali tebing menggantung).</li>
<li>Kontur melengkung membentuk V yang <b>menunjuk ke hulu</b> saat melintasi lembah/sungai, dan melengkung menjauhi puncak di punggungan.</li><li>Kontur tertutup = bukit; jika bergerigi ke dalam (hachure) = depresi.</li></ul>
<div class="formula">gradien = Δh / jarak horizontal &nbsp;·&nbsp; sudut lereng = arctan(Δh / d) &nbsp;·&nbsp; jarak sebenarnya = jarak di peta × penyebut skala</div>
<p>Contoh: dua titik berbeda 5 kontur (CI 25 m → Δh = 125 m) berjarak 2 cm pada peta 1 : 25.000 → d = 500 m → gradien 25%, sudut ≈ 14°.</p>
<div data-sim="lab" data-cfg="g09-topo"></div>
<ul class="summary"><li>Endogen membangun, eksogen meruntuhkan.</li><li>Pelapukan kimia dominan di tropis (hidrolisis feldspar → kaolinit); membola = kimia.</li><li>Hulu: lembah V, erosi vertikal. Hilir: meander, oxbow, delta.</li><li>Karst: dolina–uvala–polje; glasial: lembah U; eolian: barchan; kontur rapat = curam.</li></ul>`}
  ],
  missions: [
    { id: 'm-ox', text: 'Saksikan meander terpotong menjadi danau tapal kuda', xp: 15 },
    { id: 'm-agent', text: 'Skor ≥ 80% di permainan agen bentang alam', xp: 20 },
    { id: 'm-topo', text: 'Pindahkan garis penampang melewati sisi bukit yang paling curam', xp: 15 },
    { id: 'm-grad', text: 'Hitung gradien lereng dengan benar', xp: 20 }
  ]
};

SIMCFG['g09-meander'] = {
  title: 'Evolusi meander', sub: 'Erosi tepi luar, endapan tepi dalam, lalu terbentuk oxbow', w: 560, h: 260, anim: true,
  params: [{ k: 'q', l: 'Debit / energi', min: 0.3, max: 2, step: 0.1, v: 1, u: '×', d: 1 }],
  init(P, S) { S.A = 15; S.ox = []; S.cut = 0; }, reset(P, S) { this.init(P, S); },
  step(P, S, dt) { S.A += dt * 6 * P.q; if (S.A > 78) { S.ox.push({ ph: S.ox.length, A: S.A }); S.A = 14; S.cut++; } },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#2a3a24'); const y0 = H / 2, k = 2 * Math.PI / 260;
    // oxbow lama
    S.ox.slice(-2).forEach((o, i) => { ctx.strokeStyle = '#3a6a8a'; ctx.lineWidth = 10; ctx.beginPath(); const cx = 195 + 260 * (i % 2 ? 0 : 0); for (let x = 130; x <= 260; x += 3) { const y = y0 - o.A * Math.sin(k * x) * 1.05 - 6; x === 130 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); K.label('danau tapal kuda', 160, y0 - o.A - 20); });
    // point bar (endapan) & cut bank
    ctx.fillStyle = '#c9b07a'; for (let x = 0; x <= W; x += 6) { const s = Math.sin(k * x); const y = y0 - S.A * s; if (Math.abs(s) > 0.75) { ctx.globalAlpha = 0.8; K.circle(x, y + (s > 0 ? 14 : -14), 6, '#c9b07a'); ctx.globalAlpha = 1; } }
    ctx.strokeStyle = '#338ced'; ctx.lineWidth = 12; ctx.beginPath(); for (let x = 0; x <= W; x += 3) { const y = y0 - S.A * Math.sin(k * x); x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    for (let x = 65; x < W; x += 130) { const s = Math.sin(k * x); const y = y0 - S.A * s; K.text(s > 0 ? '▲ erosi (cut bank)' : '▼ erosi (cut bank)', x, y + (s > 0 ? -16 : 24), { size: 10, c: '#ffb0a0' }); }
    K.text('point bar = endapan (kuning) di tepi dalam', 12, H - 10, { al: 'left', size: 11, c: '#e8dcb0' });
    K.arrow(20, 20, 70, 20, '#fff'); K.text('arah aliran', 110, 24, { size: 11 });
  },
  info(P, S) { return S.cut ? `Sudah ${S.cut}× leher meander terpotong. Saat banjir, air mengambil jalan pintas yang lebih curam; kelokan lama tertinggal sebagai <b>oxbow lake</b> yang lama-lama terisi lumpur.` : 'Arus tercepat ada di tepi luar kelokan → mengikis (cut bank). Di tepi dalam arus lambat → mengendapkan pasir (point bar). Kelokan makin lebar...'; },
  missions: [{ id: 'm-ox', when: (P, S) => S.cut >= 1 }]
};

const hill = (x, y, P) => 600 * Math.exp(-(Math.pow((x - 230) / 110, 2) + Math.pow((y - 130) / 75, 2))) + 400 * Math.exp(-(Math.pow((x - 230 - 45) / 30, 2) + Math.pow((y - 130) / 70, 2))) * 0.6;
SIMCFG['g09-topo'] = {
  title: 'Kontur & penampang', sub: 'Geser garis penampang A–B, amati profil', w: 560, h: 330,
  params: [{ k: 'py', l: 'Posisi garis A–B (utara–selatan)', min: 40, max: 220, step: 2, v: 130, u: 'px', d: 0 }, { k: 'ci', l: 'Interval kontur', min: 50, max: 150, step: 25, v: 100, u: 'm', d: 0 }],
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#f3efe2'); const mapH = 250;
    // kontur via marching sederhana: plot titik yang mendekati level
    for (let x = 0; x < 460; x += 2) for (let y = 0; y < mapH; y += 2) { const z = hill(x, y); const lv = Math.floor(z / P.ci); const z2 = hill(x + 2, y), z3 = hill(x, y + 2); if (Math.floor(z2 / P.ci) !== lv || Math.floor(z3 / P.ci) !== lv) K.rect(x, y, 2, 2, lv % 5 === 4 ? '#6b3e1a' : '#b07a4a'); }
    K.line(10, P.py, 450, P.py, '#dc3c3d', 2); K.text('A', 6, P.py + 4, { c: '#dc3c3d', b: 1 }); K.text('B', 456, P.py + 4, { c: '#dc3c3d', b: 1 });
    // profil di bawah
    K.rect(0, mapH, W, H - mapH, '#0d1016'); let maxS = 0, maxX = 0, prev = null;
    ctx.strokeStyle = '#f5c542'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = 10; x <= 450; x += 2) { const z = hill(x, P.py); const py = H - 6 - z / 800 * (H - mapH - 14); x === 10 ? ctx.moveTo(x, py) : ctx.lineTo(x, py); if (prev != null) { const s = Math.abs(z - prev) / 2; if (s > maxS) { maxS = s; maxX = x; } } prev = z; } ctx.stroke();
    S.maxS = maxS; S.maxX = maxX; K.text('profil A–B (vertikal dibesar-besarkan)', 10, mapH + 14, { al: 'left', size: 10, c: K.C.mute });
    K.text('skala peta 1 px = 10 m', 470, 20, { al: 'left', size: 10, c: '#333' }); K.text('CI ' + P.ci + ' m', 470, 36, { al: 'left', size: 10, c: '#333' }); K.text('kontur indeks', 470, 52, { al: 'left', size: 10, c: '#6b3e1a' });
  },
  info(P, S) { const g = S.maxS / 10; return `Lereng tercuram di penampang ini: gradien ±${(g * 100).toFixed(0)}% (≈ ${(Math.atan(g) * 180 / Math.PI).toFixed(0)}°). Bukit ini lebih curam di sisi <b>timur</b> (kontur lebih rapat). Semakin kecil CI, semakin detail relief tergambar.`; },
  missions: [{ id: 'm-topo', when: (P, S) => S.maxS / 10 > 0.75 }],
  challenge() { const ci = [12.5, 25, 50][Math.floor(Math.random() * 3)], n = 2 + Math.floor(Math.random() * 6), cm = [1, 2, 4][Math.floor(Math.random() * 3)], sk = ci === 12.5 ? 25000 : ci === 25 ? 50000 : 100000; const d = cm * sk / 100; const g = n * ci / d * 100;
    return { q: `Peta skala 1 : ${sk.toLocaleString('id')}, interval kontur ${String(ci).replace('.', ',')} m. Titik P dan Q terpisah ${n} interval kontur dan berjarak ${cm} cm di peta. Berapa gradien lereng (%)?`, ans: g, unit: '%', sol: `Δh = ${n} × ${String(ci).replace('.', ',')} = ${String(n * ci).replace('.', ',')} m; d = ${cm} × ${sk.toLocaleString('id')} cm = ${d} m; gradien = ${g.toFixed(1).replace('.', ',')}%.`, hint: 'Ubah jarak peta ke meter: cm × penyebut skala ÷ 100.' }; },
  challengeMission: 'm-grad'
};

SIMCFG['g09-agent'] = { title: 'Siapa pembentuknya?', sub: 'Tentukan agen/proses utama tiap bentang alam', mission: 'm-agent',
  bins: [{ k: 'flu', l: 'Fluvial' }, { k: 'kar', l: 'Karst' }, { k: 'gla', l: 'Glasial' }, { k: 'eol', l: 'Eolian' }, { k: 'mar', l: 'Marin/pantai' }, { k: 'vul', l: 'Vulkanik' }, { k: 'str', l: 'Struktural' }],
  items: [{ t: 'Danau tapal kuda (oxbow)', b: 'flu' }, { t: 'Dolina & uvala', b: 'kar' }, { t: 'Lembah berbentuk U dengan lembah gantung', b: 'gla' }, { t: 'Gumuk pasir barchan', b: 'eol' },
    { t: 'Tombolo menghubungkan pulau dengan daratan', b: 'mar' }, { t: 'Kaldera berdiameter 5 km', b: 'vul' }, { t: 'Hogback dan cuesta', b: 'str' }, { t: 'Stalaktit & stalagmit', b: 'kar' },
    { t: 'Moraine (till tak terpilah)', b: 'gla' }, { t: 'Kipas aluvial di kaki pegunungan', b: 'flu' }, { t: 'Stack & arch di tebing pantai', b: 'mar' }, { t: 'Triangular facet berjajar lurus', b: 'str', why: 'Penciri gawir sesar.' },
    { t: 'Batu jamur (yardang/ventifact)', b: 'eol' }, { t: 'Leher vulkanik (volcanic neck)', b: 'vul' }, { t: 'Lembah berbentuk V dan air terjun di hulu', b: 'flu' }] };

BANK[ID] = [
{ id:'g09-01', lv:'e', q:'Pelapukan kimia paling intensif terjadi di daerah beriklim ...', opts:['kering dan dingin','panas dan lembap','gurun','kutub','semi-arid'], ans:1, hints:['Reaksi kimia dipercepat suhu dan butuh air.'], why:['Dominan pelapukan fisik (frost).','Benar. Seperti Indonesia.','Dominan fisik (termal, garam).','Dominan frost wedging.','Masih kurang air.'] },
{ id:'g09-02', lv:'e', q:'Hasil utama pelapukan kimia feldspar melalui hidrolisis adalah ...', opts:['kuarsa','mineral lempung (kaolinit)','kalsit','hematit','olivin'], ans:1, hints:['Feldspar + air + asam.'], why:['Kuarsa tahan lapuk, bukan produk feldspar.','Benar.','Tidak.','Hematit produk oksidasi Fe.','Mineral primer.'] },
{ id:'g09-03', lv:'e', q:'Lembah sungai berbentuk V umumnya terdapat di ...', opts:['hilir','hulu (stadia muda)','delta','dataran banjir','danau'], ans:1, hints:['Erosi vertikal dominan.'], why:['Hilir: lembah lebar.','Benar.','Delta: pengendapan.','Dataran banjir: lateral.','Tidak.'] },
{ id:'g09-04', lv:'e', q:'Depresi tertutup hasil pelarutan batugamping disebut ...', opts:['kaldera','dolina','fjord','graben','polder'], ans:1, hints:['Bentang alam karst.'], why:['Vulkanik.','Benar.','Glasial.','Struktural.','Buatan manusia.'] },
{ id:'g09-05', lv:'m', q:'Pola pengaliran trelis berkembang pada daerah ...', opts:['batuan beku masif yang seragam','lapisan sedimen miring/terlipat yang berselang-seling keras dan lunak','gunung api kerucut','karst','dataran aluvial'], ans:1, hints:['Sungai utama sejajar strike pada batuan lunak.'], why:['Dendritik.','Benar.','Radial.','Multibasinal.','Meander/dendritik.'] },
{ id:'g09-06', lv:'m', q:'Pada meander, endapan point bar terbentuk di ...', opts:['tepi luar kelokan','tepi dalam kelokan','dasar alur di tengah','muara','dataran banjir jauh dari alur'], ans:1, hints:['Arus paling lambat.'], why:['Tepi luar tererosi (cut bank).','Benar.','Bukan tempat point bar.','Itu delta.','Itu endapan banjir (overbank).'] },
{ id:'g09-07', lv:'m', q:'Gumuk pasir berbentuk bulan sabit dengan tanduk mengarah searah angin, terbentuk di daerah dengan suplai pasir terbatas dan angin satu arah, adalah ...', opts:['barchan','parabolik','transversal','longitudinal','bintang'], ans:0, hints:['Bentuk “koma”.'], why:['Benar.','Tanduk parabolik melawan angin (tertambat vegetasi).','Pasir melimpah, memanjang tegak lurus angin.','Sejajar angin.','Angin berubah-ubah.'] },
{ id:'g09-08', lv:'m', q:'Pada peta 1 : 50.000 dengan interval kontur 25 m, dua titik terpisah 4 kontur dan berjarak 2 cm di peta. Gradien lerengnya adalah ...', opts:['5%','10%','20%','25%','50%'], ans:1, hints:['Δh = 100 m; d = 2 × 50.000 cm.'], why:['Tidak.','Benar. 100 m / 1.000 m = 10%.','Tidak.','Tidak.','Tidak.'] },
{ id:'g09-09', lv:'h', q:'Pelapukan membola (spheroidal weathering) pada granit berkekar terjadi karena ...', opts:['pemuaian-penyusutan termal di gurun','air menembus kekar dan menghidrolisis mineral; sudut blok diserang dari banyak sisi sehingga lapuk paling cepat','pembekuan air di kutub','abrasi angin','pelarutan kalsit'], ans:1, hints:['Mengapa bentuknya menjadi bulat?'], why:['Bukan mekanisme utama.','Benar.','Itu frost wedging.','Tidak.','Granit tidak dominan kalsit.'] },
{ id:'g09-10', lv:'h', q:'Garis pantai berliku-liku dengan banyak teluk berbentuk corong (ria) dan pulau-pulau kecil di depannya menunjukkan pantai ...', opts:['naik (emergent)','tenggelam (submergent)','netral','primer delta','terumbu'], ans:1, hints:['Lembah sungai yang tergenang laut.'], why:['Pantai naik relatif lurus dengan teras.','Benar.','Netral relatif lurus.','Delta menjorok halus.','Terumbu dari organisme.'] },
{ id:'g09-11', lv:'h', q:'Kontur yang melintasi sebuah lembah sungai akan membentuk huruf V yang ujungnya ...', opts:['menunjuk ke hilir','menunjuk ke hulu','tegak lurus sungai','sejajar sungai','tidak berbentuk V'], ans:1, hints:['Lembah adalah daerah yang lebih rendah dari kiri-kanannya.'], why:['Itu untuk punggungan.','Benar.','Tidak.','Tidak.','Selalu membentuk lekukan.'] }
];

GUIDE[ID] = [
 { k:['endogen','eksogen','tenaga'], a:'Endogen (dari dalam): tektonik & vulkanisme, membangun relief. Eksogen (dari luar, Matahari & gravitasi): pelapukan, erosi, pengendapan, meratakan relief.', alt:'Endogen seperti tukang yang menumpuk pasir menjadi istana, eksogen seperti ombak yang meruntuhkannya.' },
 { k:['pelapukan','fisik','kimia','hidrolisis','oksidasi','membola','spheroidal'], a:'Fisik: frost wedging, unloading/eksfoliasi, termal, garam (iklim kering/dingin). Kimia: hidrolisis (feldspar → kaolinit), oksidasi, karbonasi, hidrasi (iklim panas lembap). Membola = kimia lewat kekar.', alt:'Fisik = memecah biskuit (masih biskuit). Kimia = mencelupkan biskuit ke teh (berubah menjadi bubur).' },
 { k:['pola pengaliran','dendritik','trelis','radial','rektangular','anular'], a:'Dendritik (batuan seragam), trelis (lapisan miring/terlipat), rektangular (kekar/sesar siku), radial (gunung api), anular (kubah), multibasinal (karst).', alt:'Pola sungai adalah sidik jari geologi di bawahnya.' },
 { k:['meander','oxbow','tapal kuda','point bar','fluvial','sungai'], a:'Meander: tepi luar tererosi, tepi dalam diendapkan (point bar). Leher terpotong → oxbow lake. Hulu: lembah V; hilir: dataran banjir, meander, delta.', alt:'Seperti mobil di tikungan: penumpang terlempar ke sisi luar. Air juga “menabrak” tepi luar sehingga mengikisnya.' },
 { k:['delta','muara'], a:'Delta: suplai sedimen > penyebaran laut. Dominasi sungai → kaki burung (Mississippi); gelombang → cuspate/arcuate; pasang surut → estuarin/corong.', alt:'Delta seperti tumpahan pasir dari selang: kalau tidak ada ombak, bentuknya bercabang-cabang panjang; kalau berombak, tumpukannya dirapikan menjadi lengkung.' },
 { k:['karst','dolina','uvala','polje','gua','stalaktit','batugamping'], a:'Karst: dolina → uvala → polje; ponor, gua, menara/kerucut karst. Stalaktit di atap, stalagmit di lantai.', alt:'Stalak-TIT “Tergantung di aTas”; stalag-MIT “Muncul dari bawah (Mat/lantai)”.' },
 { k:['glasial','gletser','lembah u','moraine','fjord'], a:'Glasial: lembah U, lembah gantung, sirk, arête, horn, fjord; endapan till/moraine tak terpilah, drumlin, esker.', alt:'Sungai mengukir dengan “pisau” (V), gletser dengan “sendok raksasa” (U).' },
 { k:['eolian','angin','barchan','gumuk','deflasi','loess'], a:'Eolian: deflasi (lag gravel), abrasi (ventifact, batu jamur). Gumuk: barchan, transversal, longitudinal/seif, parabolik, bintang. Loess = debu halus tebal.', alt:'Barchan seperti kue croissant yang “berlari” searah angin dengan ujung tanduknya di depan.' },
 { k:['kontur','topografi','gradien','peta','interval'], a:'Kontur rapat = curam. Gradien = Δh/d. Jarak sebenarnya = jarak peta × penyebut skala. Kontur di lembah membentuk V menunjuk ke hulu.', alt:'Kontur seperti irisan tipis bukit dari jelly yang ditumpuk dan dilihat dari atas.' },
 { k:['pantai','tombolo','spit','stack','cliff'], a:'Pantai tenggelam: berliku (ria, fjord). Pantai naik: lurus, teras. Erosi: cliff, gua laut, arch, stack. Endapan: spit, tombolo, barrier island.', alt:'Stack adalah “tiang sisa” setelah lengkungan (arch) runtuh.' }
];
OSKEXP[8] = { hints:['Spheroidal weathering adalah pelapukan fisik atau kimia?','Mineral apa yang paling cepat lapuk menurut Goldich?'], why:['Keliru: spheroidal adalah pelapukan kimia, dan biasanya pada batuan beku berkekar, bukan sedimen berbutir bundar.','Benar. Air menghidrolisis feldspar/piroksen menjadi lempung yang mengembang-menyusut sehingga kulit batuan mengelupas konsentris.','Kekar memang jalan masuk air, tetapi penyebab membolanya adalah reaksi kimia, bukan banyaknya kekar semata.','Justru sering pada batuan keras (granit, basal, andesit).','Bisa terjadi dari skala cm hingga bongkah besar beberapa meter.'] };
})();
