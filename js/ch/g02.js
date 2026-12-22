/* Chapter g02 – Kristal & Mineral. Sumber: Diktat Bagian 1 Bab 2, diperluas sesuai silabus OSN 2026 (struktur silikat). */
(function () {
const ID = 'g02';
window.CONTENT = window.CONTENT || {}; window.BANK = window.BANK || {}; window.GUIDE = window.GUIDE || {}; window.SIMCFG = window.SIMCFG || {};

CONTENT[ID] = {
  intro: 'Semua batuan, dari granit sampai batugamping, tersusun dari <b>mineral</b>. Kalau kamu bisa mengenali mineral dari kekerasan, kilap, belahan, dan ceratnya, kamu sudah memegang “alfabet” geologi. Di chapter ini kamu akan menguji kekerasan mineral dan membongkar struktur silikat.',
  oskNote: 'OSK 2025 memuat 2 soal langsung (polimorf intan, mineral ferromagnesian). Konsep mineral juga dipakai lagi di soal batuan beku, sedimen, dan metamorf. Hafalkan skala Mohs, golongan Dana, dan ciri mineral pembentuk batuan.',
  sections: [
  { id: 's1', title: '1. Apa itu mineral & kristal?', xp: 15, html: `
<p><b>Mineral</b> adalah zat padat, homogen, terbentuk secara alami, anorganik, dengan komposisi kimia tertentu dan umumnya berstruktur <b>kristalin</b> (atom tersusun teratur). <b>Kristal</b> adalah padatan yang atomnya tersusun berulang dan teratur.</p>
<div class="callout warn"><b>Jebakan.</b> Es adalah mineral (alami, anorganik, kristalin). Gula pasir bukan mineral karena dibuat manusia dan organik. <b>Obsidian (kaca vulkanik)</b> bukan mineral karena amorf (disebut <i>mineraloid</i>). Opal juga mineraloid.</div>
<p>Menurut asal pembentukannya, ada <b>mineral primer</b> (dari pembekuan magma, penguapan larutan, sublimasi uap, hidrotermal, metamorfisme) dan <b>mineral sekunder</b> (hasil ubahan mineral lain, misalnya ortoklas yang lapuk menjadi mineral lempung kaolinit).</p>
<div class="callout info"><b>Di luar diktat (koreksi kecil).</b> Andalusit, silimanit, dan kyanit adalah mineral khas <b>metamorfisme</b> (polimorf Al₂SiO₅), sedangkan emas dan tembaga sering terbentuk dari larutan <b>hidrotermal</b>. Di beberapa bagian diktat contohnya tertukar.</div>`},
  { id: 's2', title: '2. Tujuh sistem kristal', xp: 20, html: `
<p>Sistem kristal dibedakan dari jumlah sumbu, panjang relatif sumbu (a, b, c), dan sudut antar-sumbu.</p>
<table class="tbl"><tr><th>Sistem</th><th>Sumbu</th><th>Sudut</th><th>Contoh</th></tr>
<tr><td>Isometrik (kubik)</td><td>a = b = c</td><td>semua 90°</td><td>halit, pirit, galena, intan, garnet, fluorit, magnetit</td></tr>
<tr><td>Tetragonal</td><td>a = b ≠ c</td><td>semua 90°</td><td>zirkon, kasiterit, rutil, kalkopirit</td></tr>
<tr><td>Ortorombik</td><td>a ≠ b ≠ c</td><td>semua 90°</td><td>olivin, topaz, belerang, barit, aragonit</td></tr>
<tr><td>Monoklin</td><td>a ≠ b ≠ c</td><td>dua 90°, satu miring</td><td>ortoklas, gipsum, mika (biotit, muskovit), augit, hornblende</td></tr>
<tr><td>Triklin</td><td>a ≠ b ≠ c</td><td>tidak ada yang 90°</td><td>plagioklas (albit), mikroklin, kyanit, kaolinit</td></tr>
<tr><td>Heksagonal</td><td>4 sumbu: a₁ = a₂ = a₃ ≠ c</td><td>a saling 120°, c ⊥</td><td>beril, apatit, grafit</td></tr>
<tr><td>Trigonal</td><td>seperti heksagonal</td><td>simetri lipat-3</td><td>kuarsa, kalsit, korundum, hematit, dolomit</td></tr></table>
<div class="mnemonic">🧠 Urutan dari paling simetris: <b>I</b>so – <b>T</b>etra – <b>H</b>eksa/Trigo – <b>O</b>rto – <b>M</b>ono – <b>T</b>ri = “<b>I</b>tu <b>T</b>adi <b>H</b>abis <b>O</b>lahraga <b>M</b>alah <b>T</b>idur”.</div>
<div class="callout info"><b>Di luar diktat.</b> Diktat menulis kuarsa di heksagonal. Kuarsa-α (suhu kamar) sebenarnya <b>trigonal</b>, sedangkan kuarsa-β (suhu tinggi) heksagonal. Banyak buku menggabungkan keduanya ke “heksagonal”. Di soal, pilih jawaban yang paling konsisten dengan pilihan lainnya.</div>
<p>Unsur simetri kristal: <b>bidang simetri</b> (cermin), <b>sumbu simetri</b> (rotasi lipat 2, 3, 4, 6), dan <b>pusat simetri</b>.</p>`},
  { id: 's3', title: '3. Sifat fisik: “sidik jari” mineral', xp: 25, html: `
<div class="two-col">
<div class="card-in"><h4>👁️ Warna & cerat</h4><p><b>Warna</b> bisa menipu: <i>idiokromatik</i> (tetap, misalnya malakit hijau) vs <i>allokromatik</i> (berubah karena pengotor, misalnya kuarsa bisa ungu, merah muda, atau bening). <b>Cerat (streak)</b>, yaitu warna bubuk mineral di atas porselen, jauh lebih konsisten: hematit → <b>merah kecoklatan</b>, pirit → <b>hitam kehijauan</b>, emas → kuning.</p></div>
<div class="card-in"><h4>✨ Kilap</h4><p><b>Logam</b> (pirit, galena, emas) vs <b>non-logam</b>: kaca/vitreous (kuarsa, kalsit), intan/adamantine (intan), sutra (gipsum serat, asbes), mutiara (talk, muskovit), lemak (nefelin), damar/resinous (sfalerit), tanah/dull (kaolinit, limonit).</p></div>
</div>
<h4>Kekerasan Mohs (relatif, skala ordinal)</h4>
<table class="tbl"><tr><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr>
<tr><td>Talk</td><td>Gipsum</td><td>Kalsit</td><td>Fluorit</td><td>Apatit</td><td>Ortoklas</td><td>Kuarsa</td><td>Topaz</td><td>Korundum</td><td>Intan</td></tr></table>
<p>Alat uji: kuku ±2,5 · koin tembaga ±3,5 · pisau baja ±5,5 · kaca ±5,5 · pelat baja/kikir ±6,5 · amplas 8–9.</p>
<div class="mnemonic">🧠 “<b>T</b>empe <b>G</b>oreng <b>K</b>ering <b>F</b>avorit <b>A</b>yah, <b>O</b>rang <b>K</b>ampung <b>T</b>ak <b>K</b>enal <b>I</b>ntan”.</div>
<div class="callout warn"><b>Jebakan.</b> Mohs bukan skala linear. Intan (10) jauh lebih keras dari korundum (9): sekitar 4× pada skala kekerasan absolut. Selisih 9→10 jauh lebih besar dari 1→2.</div>
<h4>Belahan, pecahan, tenacity, magnet</h4>
<ul><li><b>Belahan</b> (pecah di bidang rata karena ikatan lemah): 1 arah = mika; 2 arah = feldspar, piroksen (±90°), amfibol (±60°/120°); 3 arah = halit (kubus), kalsit (rombohedral); 4 arah = fluorit (oktahedral).</li>
<li><b>Pecahan</b>: konkoidal seperti kulit kerang (kuarsa, obsidian), berserat (asbes), runcing/hackly (tembaga), tidak rata, tanah (kaolinit).</li>
<li><b>Tenacity</b>: rapuh (kuarsa), sectile/bisa diiris (gipsum), malleable/bisa ditempa (emas), ductile (tembaga), elastis (muskovit), fleksibel (talk, klorit).</li>
<li><b>Kemagnetan</b>: feromagnetik (magnetit, pirhotit), paramagnetik (biotit, garnet), diamagnetik (kuarsa, halit, gipsum).</li>
<li><b>Sifat khusus</b>: halit asin, belerang berbau, kalsit berbuih dengan HCl encer, grafit terasa licin, kalsit bening menunjukkan <b>bias ganda</b>.</li></ul>
<div data-sim="lab" data-cfg="g02-mohs"></div>`},
  { id: 's4', title: '4. Kimia mineral: 8 golongan Dana', xp: 20, html: `
<table class="tbl"><tr><th>Golongan</th><th>Anion/ciri</th><th>Contoh</th></tr>
<tr><td>Unsur murni (native)</td><td>satu unsur</td><td>emas Au, tembaga Cu, belerang S, intan & grafit C</td></tr>
<tr><td>Sulfida</td><td>S²⁻</td><td>pirit FeS₂, galena PbS, sfalerit ZnS, kalkopirit CuFeS₂, sinabar HgS</td></tr>
<tr><td>Oksida & hidroksida</td><td>O²⁻ / OH⁻</td><td>hematit Fe₂O₃, magnetit Fe₃O₄, korundum Al₂O₃, kasiterit SnO₂; goetit, limonit, bauksit</td></tr>
<tr><td>Halida</td><td>Cl⁻, F⁻, Br⁻, I⁻</td><td>halit NaCl, silvit KCl, fluorit CaF₂</td></tr>
<tr><td>Karbonat</td><td>CO₃²⁻</td><td>kalsit & aragonit CaCO₃, dolomit CaMg(CO₃)₂, siderit, malakit</td></tr>
<tr><td>Sulfat</td><td>SO₄²⁻</td><td>gipsum CaSO₄·2H₂O, anhidrit CaSO₄, barit BaSO₄</td></tr>
<tr><td>Fosfat</td><td>PO₄³⁻</td><td>apatit Ca₅(PO₄)₃(F,Cl,OH)</td></tr>
<tr><td>Silikat</td><td>SiO₄⁴⁻</td><td>kuarsa, feldspar, mika, olivin, piroksen, amfibol, garnet</td></tr></table>
<div class="callout warn"><b>Jebakan.</b> Sulfida (S²⁻, tanpa oksigen) ≠ sulfat (SO₄²⁻). Pirit = sulfida, gipsum = sulfat.</div>
<p><b>Polimorf</b>: rumus kimia sama, struktur kristal berbeda. Contoh: <b>intan–grafit</b> (C), <b>kalsit–aragonit</b> (CaCO₃), <b>andalusit–kyanit–silimanit</b> (Al₂SiO₅), kuarsa–kristobalit–tridimit–koesit–stishovit (SiO₂), pirit–markasit (FeS₂).</p>
<p><b>Larutan padat (solid solution)</b>: ion yang ukurannya mirip saling menggantikan, misalnya Mg²⁺ ↔ Fe²⁺ pada olivin (forsterit Mg₂SiO₄ – fayalit Fe₂SiO₄), serta Na⁺Si⁴⁺ ↔ Ca²⁺Al³⁺ pada plagioklas (albit – anortit).</p>
<div data-sim="sort" data-cfg="g02-dana"></div>`},
  { id: 's5', title: '5. Struktur silikat: dari tetrahedron ke kerangka', xp: 25, html: `
<p>Unit dasar silikat adalah <b>tetrahedron SiO₄⁴⁻</b>: satu Si di tengah dikelilingi 4 O. Makin banyak O yang dipakai bersama antar-tetrahedron, makin <b>kompleks</b> strukturnya, rasio Si:O makin besar (mendekati 1:2), dan umumnya makin <b>tahan pelapukan</b>.</p>
<table class="tbl"><tr><th>Kelompok</th><th>Struktur</th><th>Si:O</th><th>Contoh</th></tr>
<tr><td>Nesosilikat</td><td>tetrahedron terisolasi</td><td>1:4</td><td>olivin, garnet, zirkon</td></tr>
<tr><td>Sorosilikat</td><td>pasangan tetrahedron</td><td>2:7</td><td>epidot</td></tr>
<tr><td>Siklosilikat</td><td>cincin</td><td>1:3</td><td>beril, turmalin</td></tr>
<tr><td>Inosilikat rantai tunggal</td><td>rantai</td><td>1:3</td><td>piroksen (augit)</td></tr>
<tr><td>Inosilikat rantai ganda</td><td>rantai ganda</td><td>4:11</td><td>amfibol (hornblende)</td></tr>
<tr><td>Filosilikat</td><td>lembaran</td><td>2:5</td><td>mika, klorit, mineral lempung</td></tr>
<tr><td>Tektosilikat</td><td>kerangka 3D</td><td>1:2</td><td>kuarsa, feldspar</td></tr></table>
<p><b>Ferromagnesian (mafik)</b> = silikat yang mengandung <b>Fe dan Mg</b>: olivin, piroksen, amfibol, biotit. Warnanya gelap dan densitasnya tinggi. <b>Non-ferromagnesian (felsik/sialik)</b>: kuarsa, feldspar, muskovit. Warnanya cerah.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 12</b> menanyakan dasar pembagian ferromagnesian vs non-ferromagnesian, yaitu ada atau tidaknya Fe dan Mg dalam struktur kristal, bukan bentuk struktur tetrahedronnya.</div>
<div data-sim="lab" data-cfg="g02-sil"></div>`},
  { id: 's6', title: '6. Mineral pembentuk batuan', xp: 15, html: `
<div class="two-col">
<div class="card-in"><h4>Feldspar (±50% kerak!)</h4><p>Kekerasan 6, belahan 2 arah. <b>K-feldspar</b>: ortoklas, sanidin, mikroklin (merah muda). <b>Plagioklas</b>: deret albit (Na) → oligoklas → andesin → labradorit → bitownit → anortit (Ca), dengan ciri garis kembar (striasi).</p></div>
<div class="card-in"><h4>Kuarsa</h4><p>SiO₂, kekerasan 7, pecahan konkoidal, tanpa belahan, kilap kaca. Sangat tahan lapuk sehingga mendominasi pasir pantai.</p></div>
<div class="card-in"><h4>Mafik</h4><p><b>Olivin</b>: hijau, konkoidal. <b>Piroksen</b>: prismatik pendek, belahan ±90°. <b>Amfibol</b>: prismatik panjang, belahan ±56°/124°. <b>Biotit</b>: mika hitam, belahan 1 arah.</p></div>
<div class="card-in"><h4>Non-silikat penting</h4><p><b>Kalsit</b> (berbuih dengan HCl, kekerasan 3), <b>dolomit</b> (bereaksi lemah, harus dibubukkan dulu), <b>gipsum</b> (bisa digores kuku), <b>halit</b> (asin, belahan kubus).</p></div>
</div>
<ul class="summary"><li>Mineral esensial menentukan nama batuan; mineral aksesori sedikit jumlahnya (zirkon, apatit, magnetit).</li>
<li>Batuan beku: kuarsa, feldspar, mika, piroksen, amfibol, olivin. Batuan sedimen: kuarsa, lempung, kalsit, dolomit, gipsum, halit. Batuan metamorf: garnet, staurolit, kyanit, silimanit, klorit.</li></ul>`}
  ],
  missions: [
    { id: 'm-mohs', text: 'Identifikasi mineral misterius di laboratorium uji gores', xp: 20 },
    { id: 'm-tools', text: 'Coba semua alat uji gores minimal sekali', xp: 10 },
    { id: 'm-dana', text: 'Skor ≥ 80% di permainan golongan Dana', xp: 20 },
    { id: 'm-sil', text: 'Jelajahi ketujuh struktur silikat', xp: 15 },
    { id: 'm-silq', text: 'Jawab tantangan struktur silikat dengan benar', xp: 15 }
  ]
};

/* ---------- simulasi: laboratorium uji gores ---------- */
const MIN = [
  { n: 'Talk', H: 1, kil: 'mutiara', bel: '1 arah (lembaran)', cer: 'putih', c: '#d9e3d0' },
  { n: 'Gipsum', H: 2, kil: 'kaca–sutra', bel: '1 arah sempurna', cer: 'putih', c: '#f1ece0' },
  { n: 'Kalsit', H: 3, kil: 'kaca', bel: '3 arah (rombohedral)', cer: 'putih', c: '#f6f1d4', acid: true },
  { n: 'Fluorit', H: 4, kil: 'kaca', bel: '4 arah (oktahedral)', cer: 'putih', c: '#9c7fd6' },
  { n: 'Apatit', H: 5, kil: 'kaca', bel: 'buruk', cer: 'putih', c: '#5fa88a' },
  { n: 'Ortoklas', H: 6, kil: 'kaca', bel: '2 arah ±90°', cer: 'putih', c: '#e9a7a0' },
  { n: 'Kuarsa', H: 7, kil: 'kaca', bel: 'tidak ada (konkoidal)', cer: 'putih', c: '#e4eef5' },
  { n: 'Topaz', H: 8, kil: 'kaca', bel: '1 arah', cer: 'putih', c: '#f0c86a' },
  { n: 'Korundum', H: 9, kil: 'adamantin–kaca', bel: 'tidak ada (parting)', cer: 'putih', c: '#b5455a' },
  { n: 'Hematit', H: 5.5, kil: 'logam–tanah', bel: 'tidak ada', cer: 'merah kecoklatan', c: '#5a3536' },
  { n: 'Pirit', H: 6.3, kil: 'logam', bel: 'tidak jelas', cer: 'hitam kehijauan', c: '#c9b14a' },
  { n: 'Galena', H: 2.5, kil: 'logam', bel: '3 arah (kubus)', cer: 'abu-abu timbal', c: '#7d8590' }
];
const TOOLS = [['kuku', 'Kuku', 2.5], ['koin', 'Koin tembaga', 3.5], ['kaca', 'Kaca', 5.5], ['pisau', 'Pisau baja', 5.5], ['kikir', 'Kikir baja', 6.5], ['kuarsa', 'Kristal kuarsa', 7], ['porselen', 'Porselen (cerat)', 6.5], ['hcl', 'HCl encer', 0]];
SIMCFG['g02-mohs'] = {
  title: 'Laboratorium uji gores', sub: 'Pilih alat, lalu klik mineral untuk menguji. Tebak nama mineralnya.', w: 560, h: 230,
  modes: TOOLS.map(t => [t[0], t[1]]),
  init(P, S) { S.m = MIN[Math.floor(Math.random() * MIN.length)]; S.log = []; S.used = new Set(); },
  reset(P, S) { this.init(P, S); },
  click(P, x, y, S) {
    if (Math.hypot(x - 170, y - 115) > 80) return; const t = TOOLS.find(t => t[0] === P.mode); S.used.add(t[0]); const m = S.m; let r;
    if (t[0] === 'porselen') r = 'Cerat: <b>' + m.cer + '</b>' + (m.H > 6.5 ? ' (mineral lebih keras dari porselen, jadi sebenarnya ia menggores porselen dan ceratnya tampak putih/tak berwarna)' : '');
    else if (t[0] === 'hcl') r = m.acid ? '<b>Berbuih!</b> CO₂ terlepas, berarti karbonat.' : 'Tidak bereaksi.';
    else r = m.H < t[2] - 0.2 ? `${t[1]} <b>menggores</b> mineral → H &lt; ${t[2]}` : m.H > t[2] + 0.2 ? `${t[1]} <b>tidak menggores</b>. Mineral justru menggores ${t[1].toLowerCase()} → H &gt; ${t[2]}` : `Hampir sama keras (±${t[2]}): goresan samar di keduanya.`;
    S.log.unshift(r); S.log = S.log.slice(0, 5); S.flash = 1;
  },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#101722'); const m = S.m;
    K.poly([[110, 160], [130, 70], [190, 50], [235, 95], [225, 165], [160, 180]], m.c, '#0008', 2);
    K.poly([[130, 70], [190, 50], [175, 110]], '#ffffff22'); K.text('mineral misterius', 170, 205, { c: K.C.mute, size: 11 });
    K.text('kilap: ' + m.kil, 380, 60, { al: 'left' }); K.text('belahan: ' + m.bel, 380, 82, { al: 'left' });
    const t = TOOLS.find(t => t[0] === P.mode); K.text('alat: ' + t[1] + (t[2] ? ' (H ≈ ' + K.fmt(t[2], 1) + ')' : ''), 380, 115, { al: 'left', c: K.C.warn });
    K.text('Klik mineral untuk menguji →', 380, 140, { al: 'left', c: K.C.mute, size: 11 });
  },
  info(P, S) { return S.log.length ? '<b>Hasil uji:</b><br>' + S.log.join('<br>') : 'Pilih alat di atas, lalu klik batu di kanvas.'; },
  missions: [{ id: 'm-tools', when: (P, S) => S.used && S.used.size >= 6 }],
  challenge() { const m = MIN[Math.floor(Math.random() * MIN.length)]; const others = U.shuffle(MIN.filter(x => x !== m)).slice(0, 3); const opts = U.shuffle([m, ...others]);
    return { q: `Mineral berkilap <b>${m.kil}</b>, belahan <b>${m.bel}</b>, cerat <b>${m.cer}</b>, ${m.H < 2.5 ? 'tergores kuku' : m.H < 3.5 ? 'tidak tergores kuku tetapi tergores koin' : m.H < 5.5 ? 'tergores pisau, tidak tergores koin' : m.H < 6.6 ? 'menggores kaca tetapi tergores kuarsa' : 'menggores kuarsa'}${m.acid ? ', berbuih dengan HCl' : ''}. Mineral apakah ini?`,
      opts: opts.map(x => x.n), ans: opts.indexOf(m), sol: `${m.n}, kekerasan Mohs ${String(m.H).replace('.', ',')}.` }; },
  challengeMission: 'm-mohs'
};

SIMCFG['g02-dana'] = { title: 'Golongan mineral (Dana)', sub: 'Masukkan tiap mineral ke golongannya', mission: 'm-dana',
  bins: [{ k: 'nat', l: 'Unsur murni' }, { k: 'sul', l: 'Sulfida' }, { k: 'oks', l: 'Oksida/hidroksida' }, { k: 'hal', l: 'Halida' }, { k: 'kar', l: 'Karbonat' }, { k: 'sft', l: 'Sulfat' }, { k: 'fos', l: 'Fosfat' }, { k: 'sil', l: 'Silikat' }],
  items: [
    { t: 'Galena (PbS)', b: 'sul', why: 'Logam + S²⁻ tanpa oksigen → sulfida.' }, { t: 'Gipsum (CaSO₄·2H₂O)', b: 'sft', why: 'Mengandung ion SO₄²⁻.' },
    { t: 'Hematit (Fe₂O₃)', b: 'oks', why: 'Logam + O²⁻.' }, { t: 'Fluorit (CaF₂)', b: 'hal', why: 'Ion F⁻ adalah halogen.' },
    { t: 'Dolomit (CaMg(CO₃)₂)', b: 'kar', why: 'Ion CO₃²⁻.' }, { t: 'Grafit (C)', b: 'nat', why: 'Satu unsur saja: unsur murni, polimorf intan.' },
    { t: 'Apatit (Ca₅(PO₄)₃F)', b: 'fos', why: 'Ion PO₄³⁻. Apatit adalah skala 5 Mohs.' }, { t: 'Olivin ((Mg,Fe)₂SiO₄)', b: 'sil', why: 'Tetrahedron SiO₄ terisolasi (nesosilikat).' },
    { t: 'Pirit (FeS₂)', b: 'sul', why: 'Sulfida, “emas palsu”.' }, { t: 'Barit (BaSO₄)', b: 'sft', why: 'Sulfat; densitas tinggi (±4,5).' },
    { t: 'Korundum (Al₂O₃)', b: 'oks', why: 'Oksida; varietas rubi & safir.' }, { t: 'Halit (NaCl)', b: 'hal', why: 'Cl⁻: halida.' },
    { t: 'Kuarsa (SiO₂)', b: 'sil', why: 'Kerangka tetrahedron (tektosilikat). Meski rumusnya mirip oksida, kuarsa digolongkan silikat.' },
    { t: 'Aragonit (CaCO₃)', b: 'kar', why: 'Karbonat, polimorf kalsit.' }, { t: 'Emas (Au)', b: 'nat', why: 'Unsur murni logam.' }, { t: 'Sfalerit (ZnS)', b: 'sul', why: 'Bijih seng utama, sulfida.' }
  ] };

const SIL = {
  neso: { n: 'Nesosilikat', r: '1 : 4', ex: 'olivin, garnet, zirkon', note: 'Tetrahedron berdiri sendiri, diikat kation Mg²⁺/Fe²⁺. Paling awal mengkristal di seri Bowen (olivin) dan paling mudah lapuk.', share: 0 },
  soro: { n: 'Sorosilikat', r: '2 : 7', ex: 'epidot, hemimorfit', note: 'Dua tetrahedron berbagi satu O (Si₂O₇).', share: 1 },
  siklo: { n: 'Siklosilikat', r: '1 : 3', ex: 'beril, turmalin', note: 'Cincin 3, 4, atau 6 tetrahedron; tiap tetrahedron berbagi 2 O.', share: 2 },
  ino1: { n: 'Inosilikat rantai tunggal', r: '1 : 3', ex: 'piroksen (augit, enstatit)', note: 'Rantai tunggal, belahan 2 arah ±90°.', share: 2 },
  ino2: { n: 'Inosilikat rantai ganda', r: '4 : 11', ex: 'amfibol (hornblende)', note: 'Dua rantai bergandeng; belahan ±56°/124°. Mengandung OH.', share: 2.5 },
  filo: { n: 'Filosilikat', r: '2 : 5', ex: 'mika, klorit, kaolinit, talk', note: 'Lembaran; tiap tetrahedron berbagi 3 O → belahan 1 arah sempurna.', share: 3 },
  tekto: { n: 'Tektosilikat', r: '1 : 2', ex: 'kuarsa, feldspar, zeolit', note: 'Kerangka 3D; keempat O dipakai bersama. Kuarsa paling tahan lapuk.', share: 4 }
};
function tet(K, x, y, s, c) { K.poly([[x, y - s], [x - s * 0.87, y + s * 0.5], [x + s * 0.87, y + s * 0.5]], c || '#338ced55', '#7cb8ff', 1.5); K.circle(x, y, 3, '#f5c542'); }
SIMCFG['g02-sil'] = {
  title: 'Penjelajah struktur silikat', sub: 'Pilih kelompok → lihat susunan tetrahedron SiO₄', w: 560, h: 220,
  modes: Object.keys(SIL).map(k => [k, SIL[k].n.replace('Inosilikat ', 'Ino ')]),
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#0d1016'); const m = P.mode, s = 18;
    if (m === 'neso') [[100, 80], [220, 140], [340, 70], [450, 150]].forEach(([x, y]) => tet(K, x, y, s));
    if (m === 'soro') [[120, 100], [330, 120]].forEach(([x, y]) => { tet(K, x, y, s); tet(K, x + 31, y, s); });
    if (m === 'siklo') { const cx = 280, cy = 110; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; tet(K, cx + 55 * Math.cos(a), cy + 55 * Math.sin(a), s); } }
    if (m === 'ino1') for (let i = 0; i < 13; i++) tet(K, 40 + i * 38, 110 + (i % 2 ? 6 : -6), s);
    if (m === 'ino2') for (let i = 0; i < 13; i++) { tet(K, 40 + i * 38, 85, s); tet(K, 40 + i * 38, 140, s, '#00a88855'); }
    if (m === 'filo') for (let r = 0; r < 4; r++) for (let i = 0; i < 13; i++) tet(K, 30 + i * 38 + (r % 2) * 19, 40 + r * 45, s * 0.85);
    if (m === 'tekto') for (let r = 0; r < 4; r++) for (let i = 0; i < 13; i++) tet(K, 30 + i * 38 + (r % 2) * 19, 40 + r * 45, s * 0.85, r % 2 ? '#00a88855' : '#338ced55');
    K.text(SIL[m].n + ' · Si:O = ' + SIL[m].r, 10, 212, { al: 'left', b: 1 });
  },
  info(P) { const x = SIL[P.mode]; return `<b>${x.n}</b> (Si:O ${x.r}). ${x.note}<br>Contoh: ${x.ex}. O dipakai bersama per tetrahedron: <b>${x.share}</b>.`; },
  missions: [{ id: 'm-sil', when: (P, S) => S.seen.size >= 7 }],
  challenge() { const ks = Object.keys(SIL); const k = ks[Math.floor(Math.random() * ks.length)]; const x = SIL[k];
    const opts = U.shuffle(ks.filter(z => z !== k && SIL[z].ex !== x.ex)).slice(0, 3).concat(k); const o2 = U.shuffle(opts);
    return { q: `Mineral <b>${x.ex.split(',')[0]}</b> termasuk struktur silikat apa?`, opts: o2.map(z => SIL[z].n), ans: o2.indexOf(k), sol: x.note }; },
  challengeMission: 'm-silq'
};

/* ---------- bank soal ---------- */
BANK[ID] = [
{ id:'g02-01', lv:'e', q:'Mineral dengan kekerasan 7 pada skala Mohs adalah ...', opts:['ortoklas','kuarsa','topaz','apatit','korundum'], ans:1,
  hints:['Urutkan skala Mohs: talk, gipsum, kalsit, fluorit, apatit, ortoklas, ...'], why:['Ortoklas = 6.','Benar. Kuarsa = 7.','Topaz = 8.','Apatit = 5.','Korundum = 9.'] },
{ id:'g02-02', lv:'e', q:'Warna bubuk mineral yang digoreskan pada lempeng porselen disebut ...', opts:['kilap','cerat','belahan','diafanitas','tenacity'], ans:1,
  hints:['Istilah Inggrisnya streak.'], why:['Kilap = pantulan cahaya permukaan.','Benar. Cerat (streak) lebih konsisten daripada warna.','Belahan = pecah mengikuti bidang rata.','Diafanitas = ketembusan cahaya.','Tenacity = respons terhadap tekanan.'] },
{ id:'g02-03', lv:'e', q:'Mineral berikut yang termasuk golongan sulfat adalah ...', opts:['pirit','galena','gipsum','kalsit','halit'], ans:2,
  hints:['Cari ion SO₄²⁻.'], why:['Pirit FeS₂ = sulfida.','Galena PbS = sulfida.','Benar. Gipsum CaSO₄·2H₂O.','Kalsit = karbonat.','Halit = halida.'] },
{ id:'g02-04', lv:'e', q:'Mineral yang berbuih jika ditetesi HCl encer adalah ...', opts:['kuarsa','kalsit','ortoklas','muskovit','gipsum'], ans:1,
  hints:['Reaksi asam + karbonat menghasilkan gas CO₂.'], why:['Kuarsa tidak bereaksi dengan HCl.','Benar. CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑.','Feldspar tidak berbuih.','Mika tidak berbuih.','Gipsum adalah sulfat, tidak berbuih.'] },
{ id:'g02-05', lv:'e', q:'Mineral dengan belahan satu arah sempurna sehingga dapat dikelupas menjadi lembaran tipis adalah ...', opts:['kuarsa','halit','biotit','olivin','garnet'], ans:2,
  hints:['Struktur filosilikat (lembaran).'], why:['Kuarsa tidak punya belahan.','Halit belahan 3 arah (kubus).','Benar. Mika (biotit/muskovit) belahan 1 arah sempurna.','Olivin pecahan konkoidal.','Garnet tanpa belahan.'] },
{ id:'g02-06', lv:'m', q:'Kristal dengan tiga sumbu tidak sama panjang dan ketiga sudutnya tidak ada yang 90° termasuk sistem ...', opts:['monoklin','ortorombik','triklin','tetragonal','heksagonal'], ans:2,
  hints:['Sistem paling tidak simetris.'], why:['Monoklin: dua sudut 90°.','Ortorombik: semua 90°.','Benar. Triklin (misal plagioklas, kyanit).','Tetragonal: a=b≠c, semua 90°.','Heksagonal: 4 sumbu.'] },
{ id:'g02-07', lv:'m', q:'Pasangan mineral berikut yang merupakan polimorf adalah ...', opts:['kalsit – dolomit','kuarsa – opal','kalsit – aragonit','olivin – piroksen','hematit – magnetit'], ans:2,
  hints:['Polimorf = rumus kimia sama persis, struktur berbeda.'], why:['Dolomit mengandung Mg, rumus berbeda.','Opal SiO₂·nH₂O mengandung air dan amorf (mineraloid).','Benar. Keduanya CaCO₃: kalsit trigonal, aragonit ortorombik.','Rumus berbeda.','Fe₂O₃ vs Fe₃O₄ berbeda rumus.'] },
{ id:'g02-08', lv:'m', q:'Rasio Si : O pada tektosilikat seperti kuarsa adalah ...', opts:['1 : 4','2 : 7','1 : 3','2 : 5','1 : 2'], ans:4,
  hints:['Keempat oksigen dipakai bersama, sehingga tiap O dihitung ½.'], why:['1:4 = nesosilikat.','2:7 = sorosilikat.','1:3 = siklo/inosilikat tunggal.','2:5 = filosilikat.','Benar. Rumus kuarsa SiO₂.'] },
{ id:'g02-09', lv:'m', q:'Sebuah mineral tidak dapat digores pisau baja tetapi dapat digores kuarsa. Kekerasannya kira-kira ...', opts:['2–3','3–4','4–5','6–7','8–9'], ans:3,
  hints:['Pisau ±5,5; kuarsa 7.'], why:['Terlalu lunak: pisau pasti menggoresnya.','Terlalu lunak.','Masih tergores pisau.','Benar. Antara 5,5 dan 7, misalnya ortoklas (6).','Mineral sekeras itu tidak tergores kuarsa.'] },
{ id:'g02-10', lv:'m', q:'Mineral berikut yang merupakan mineral mafik (ferromagnesian) adalah ...', opts:['muskovit','ortoklas','hornblende','kuarsa','albit'], ans:2,
  hints:['Cari yang mengandung Fe dan Mg, warna gelap.'], why:['Muskovit adalah mika putih (K, Al), bukan mafik.','K-feldspar, felsik.','Benar. Amfibol kaya Fe–Mg.','Kuarsa SiO₂ murni.','Plagioklas Na, felsik.'] },
{ id:'g02-11', lv:'m', q:'Pirit sering dikira emas. Uji yang paling meyakinkan untuk membedakannya adalah ...', opts:['warna','kilap','cerat','bentuk kristal','berat di tangan'], ans:2,
  hints:['Warna dan kilap keduanya kuning logam.'], why:['Warna sama-sama kuning.','Kilap sama-sama logam.','Benar. Cerat pirit hitam kehijauan, emas kuning. Pirit juga rapuh, sedangkan emas bisa ditempa.','Bentuk kristal membantu, tetapi tidak selalu terlihat.','Berat jenis memang berbeda (5 vs 19), tetapi sulit dinilai dengan tangan secara kuantitatif.'] },
{ id:'g02-12', lv:'h', q:'Olivin memiliki rumus (Mg,Fe)₂SiO₄. Hal ini menunjukkan ...', opts:['olivin adalah polimorf','terjadi substitusi ionik (larutan padat) Mg²⁺ ↔ Fe²⁺','olivin adalah mineraloid','olivin mengandung dua jenis tetrahedron','olivin tergolong oksida'], ans:1,
  hints:['Mg²⁺ dan Fe²⁺ bermuatan sama dan berjari-jari ionik mirip.'], why:['Polimorf = rumus sama, struktur beda. Ini kebalikannya.','Benar. Deret forsterit (Mg₂SiO₄) – fayalit (Fe₂SiO₄).','Olivin kristalin.','Tetrahedronnya sama, hanya kationnya bervariasi.','Olivin adalah nesosilikat.'] },
{ id:'g02-13', lv:'h', q:'Silikat yang paling tahan terhadap pelapukan kimia di permukaan Bumi umumnya memiliki ...', opts:['tetrahedron terisolasi','struktur rantai tunggal','struktur kerangka 3D tanpa Fe–Mg','banyak Fe²⁺ yang mudah teroksidasi','suhu kristalisasi tertinggi'], ans:2,
  hints:['Bandingkan olivin (mudah lapuk) dengan kuarsa (tahan lapuk).','Prinsip Goldich: urutan ketahanan = kebalikan seri Bowen.'], why:['Nesosilikat (olivin) paling mudah lapuk.','Piroksen masih relatif mudah lapuk.','Benar. Kuarsa (tektosilikat, tanpa Fe–Mg) paling stabil.','Fe²⁺ justru mempercepat pelapukan (oksidasi).','Suhu kristalisasi tinggi berarti makin tidak stabil di permukaan (Goldich).'] },
{ id:'g02-14', lv:'h', q:'Mineral A: kekerasan 3, belahan 3 arah tidak tegak lurus, bereaksi kuat dengan HCl, menunjukkan bias ganda. Mineral A adalah ...', opts:['halit','dolomit','fluorit','kalsit','gipsum'], ans:3,
  hints:['Belahan 3 arah tidak tegak lurus = rombohedral.'], why:['Halit belahan 3 arah tegak lurus (kubus) dan tidak bereaksi dengan HCl.','Dolomit bereaksi lemah (harus dibubukkan dulu), kekerasan 3,5–4.','Fluorit belahan 4 arah, kekerasan 4.','Benar. Kalsit: rombohedral, H=3, berbuih kuat, bias ganda (Iceland spar).','Gipsum H=2, tidak berbuih.'] }
];

/* ---------- guide ---------- */
GUIDE[ID] = [
 { k:['mineral','definisi','pengertian','mineraloid'], a:'Mineral: padat, alami, anorganik, homogen, komposisi kimia tertentu, kristalin. Yang amorf seperti obsidian dan opal disebut <b>mineraloid</b>.', alt:'Ingat 5 syarat “PAAKK”: Padat, Alami, Anorganik, Komposisi tertentu, Kristalin.' },
 { k:['mohs','kekerasan','gores','hardness'], a:'Mohs 1–10: talk, gipsum, kalsit, fluorit, apatit, ortoklas, kuarsa, topaz, korundum, intan. Mineral yang lebih keras menggores yang lebih lunak. Kuku ±2,5, koin ±3,5, kaca/pisau ±5,5.', alt:'Mohs itu peringkat, bukan ukuran. Seperti juara 1–10 lomba lari: juara 1 dan 2 bisa berbeda jauh waktunya.' },
 { k:['cerat','streak','warna'], a:'Cerat = warna bubuk mineral di porselen. Lebih konsisten dari warna. Hematit merah kecoklatan, pirit hitam kehijauan, emas kuning.', alt:'Warna ibarat baju (bisa ganti), cerat ibarat golongan darah (tetap).' },
 { k:['belahan','cleavage','pecahan','fracture','konkoidal'], a:'Belahan = pecah mengikuti bidang lemah yang rata (mika 1 arah, feldspar 2, halit/kalsit 3, fluorit 4). Pecahan = pecah tidak beraturan (kuarsa konkoidal).', alt:'Belahan seperti cokelat batangan yang patah rapi di alurnya; pecahan seperti kaca yang dibanting.' },
 { k:['kilap','luster'], a:'Kilap logam (pirit, galena) vs non-logam: kaca, intan, sutra, mutiara, lemak, damar, tanah.', alt:'Bayangkan memotret mineral dengan lampu flash: seperti kaca jendela, seperti cermin logam, atau buram seperti tanah liat?' },
 { k:['sistem kristal','kristal','isometrik','monoklin','triklin','heksagonal'], a:'7 sistem: isometrik (a=b=c, 90°), tetragonal (a=b≠c), ortorombik (a≠b≠c, 90°), monoklin (satu sudut miring), triklin (tidak ada 90°), heksagonal & trigonal (4 sumbu, 120°).', alt:'Mulai dari kubus (isometrik), tarik satu sisinya (tetragonal), tarik semua sisi berbeda (ortorombik), miringkan satu (monoklin), miringkan semua (triklin).' },
 { k:['dana','golongan','sulfida','sulfat','oksida','karbonat','halida'], a:'8 golongan Dana: unsur murni, sulfida, oksida/hidroksida, halida, karbonat, sulfat, fosfat, silikat. Bedakan sulfida (S²⁻) dari sulfat (SO₄²⁻).', alt:'Lihat “ekor” rumus kimianya: S saja → sulfida, SO₄ → sulfat, CO₃ → karbonat, Cl/F → halida, SiO₄ → silikat.' },
 { k:['polimorf','intan','grafit','aragonit'], a:'Polimorf: rumus sama, struktur kristal berbeda. Intan–grafit (C), kalsit–aragonit (CaCO₃), andalusit–kyanit–silimanit (Al₂SiO₅).', alt:'Seperti balok LEGO yang sama, disusun menjadi rumah atau mobil.' },
 { k:['silikat','tetrahedron','tektosilikat','filosilikat','inosilikat','nesosilikat'], a:'Silikat disusun dari tetrahedron SiO₄. Neso (terisolasi, olivin) → soro → siklo (cincin, beril) → ino (rantai, piroksen/amfibol) → filo (lembaran, mika) → tekto (kerangka, kuarsa/feldspar).', alt:'Seperti anak-anak bergandengan tangan: sendirian, berdua, membentuk lingkaran, berbaris, berbaris ganda, membentuk karpet, lalu jaring 3D.' },
 { k:['ferromagnesian','mafik','felsik','sialik'], a:'Ferromagnesian/mafik = mengandung Fe & Mg (olivin, piroksen, amfibol, biotit): gelap dan berat. Non-ferromagnesian/felsik: kuarsa, feldspar, muskovit: cerah.', alt:'“Mafik” dari MAgnesium + Ferum. “Felsik” dari FELdspar + SIlika.' },
 { k:['feldspar','plagioklas','ortoklas'], a:'Feldspar ±50% kerak. K-feldspar (ortoklas, sanidin, mikroklin) dan plagioklas (albit Na ↔ anortit Ca). Kekerasan 6, belahan 2 arah.', alt:'Plagioklas seperti gradasi warna: ujung Na (albit) dan ujung Ca (anortit), dengan campuran di tengah.' }
];

/* ---------- pembahasan soal OSK 2025 chapter ini ---------- */
window.OSKEXP = window.OSKEXP || {};
OSKEXP[11] = { hints:['Polimorf = rumus kimia sama. Intan tersusun dari unsur apa?'], why:['Kalsit = CaCO₃, rumus berbeda.','Goetit = FeOOH.','Benar. Grafit dan intan sama-sama karbon murni (C); grafit berlembar (heksagonal), intan kerangka 3D (isometrik).','Leusit = KAlSi₂O₆ (feldspatoid).','Pirit = FeS₂.'] };
OSKEXP[12] = { hints:['Arti kata: ferro = besi, magnesian = magnesium.'], why:['Lokasi keberadaan tidak menentukan golongan.','Benar. Ferromagnesian mengandung Fe dan/atau Mg dalam strukturnya (olivin, piroksen, amfibol, biotit).','Kelimpahan tidak terkait.','Ini dasar klasifikasi struktur silikat (neso…tekto), bukan ferromagnesian.','Kedua kelompok sama-sama bisa menjadi mineral utama.'] };
})();
