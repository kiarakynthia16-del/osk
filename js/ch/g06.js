/* Chapter g06 – Batuan Metamorf. Sumber: Diktat Bagian 1 Bab 6 (+ fasies metamorf, di luar diktat). */
(function () {
const ID = 'g06';
CONTENT[ID] = {
  intro: 'Batuan tidak perlu meleleh untuk berubah. Cukup dipanggang dan diremas selama jutaan tahun, maka lumpur menjadi batusabak, lalu sekis berkilau, lalu genes bergaris. Batuan metamorf adalah “termometer & barometer” yang mencatat seberapa dalam dan seberapa panas ia pernah berada.',
  oskNote: 'Di OSK 2025 ada 2 soal: jenis-jenis metamorfisme (no. 9) dan urutan batuan berfoliasi (no. 10). Hafalkan urutan slate → filit → sekis → genes beserta protolith marmer dan kuarsit.',
  sections: [
  { id: 's1', title: '1. Agen & jenis metamorfisme', xp: 20, html: `
<p><b>Metamorfisme</b> = perubahan mineralogi dan/atau tekstur batuan dalam keadaan <b>padat</b> akibat suhu, tekanan, dan fluida kimia aktif. Batuan asal disebut <b>protolith</b>. Komposisi kimia umumnya tetap (<i>isokimia</i>); jika berubah banyak oleh fluida, disebut <b>metasomatisme</b>.</p>
<table class="tbl"><tr><th>Jenis</th><th>Penyebab utama</th><th>Lokasi</th></tr>
<tr><td><b>Kontak (termal)</b></td><td>panas intrusi magma</td><td>aureole di sekitar tubuh intrusi → hornfels, marmer, skarn</td></tr>
<tr><td><b>Regional (dinamotermal)</b></td><td>suhu + tekanan diferensial, area sangat luas</td><td>zona tumbukan/orogen, subduksi</td></tr>
<tr><td><b>Dinamik (kataklastik)</b></td><td>tekanan geser kuat</td><td>zona sesar → milonit, kataklasit</td></tr>
<tr><td><b>Pemendaman (burial)</b></td><td>beban sedimen tebal, suhu rendah</td><td>dasar cekungan sedimen yang dalam</td></tr>
<tr><td><b>Hidrotermal</b></td><td>air panas kaya ion</td><td>punggungan tengah samudera, sekitar intrusi</td></tr>
<tr><td><b>Kejutan (shock/impak)</b></td><td>tekanan sesaat sangat tinggi</td><td>kawah meteor → koesit, stishovit</td></tr></table>
<div class="callout gold">🎯 <b>OSK 2025 no. 9</b>: pernyataan yang tidak tepat adalah “metamorfisme pemendaman terjadi di daerah <b>delta</b> sungai”. Pemendaman terjadi di <b>dasar</b> tumpukan sedimen sangat tebal (kilometer) pada cekungan, bukan di delta yang dangkal.</div>`},
  { id: 's2', title: '2. Foliasi: urutan derajat metamorfisme', xp: 25, html: `
<p>Tekanan diferensial membuat mineral pipih (mika) dan memanjang (amfibol) tumbuh <b>tegak lurus arah tekanan</b>, sehingga muncul <b>foliasi</b>. Makin tinggi derajat metamorfisme, makin besar kristal dan makin kasar foliasinya.</p>
<table class="tbl"><tr><th>Batuan</th><th>Derajat</th><th>Kristal</th><th>Struktur</th></tr>
<tr><td><b>Slate (batusabak)</b></td><td>rendah</td><td>mikroskopik</td><td>slaty cleavage: membelah rata menjadi lempeng</td></tr>
<tr><td><b>Filit</b></td><td>rendah–menengah</td><td>sangat halus</td><td>kilap sutra (muskovit, klorit), permukaan bergelombang</td></tr>
<tr><td><b>Sekis</b></td><td>menengah–tinggi</td><td>sedang–kasar</td><td>skistositas: mika tampak jelas & berkilau, sering bergarnet</td></tr>
<tr><td><b>Genes (gneiss)</b></td><td>tinggi</td><td>kasar</td><td>gneissic banding: pita terang (kuarsa-feldspar) & gelap (biotit-amfibol)</td></tr></table>
<div class="mnemonic">🧠 “<b>S</b>aya <b>F</b>ikir <b>S</b>emua <b>G</b>ampang” = Slate → Filit → Sekis → Genes. Lebih tinggi lagi → <b>migmatit</b> (sebagian meleleh).</div>
<div class="callout gold">🎯 <b>OSK 2025 no. 10</b>: batuan berfoliasi yang <i>skistositasnya paling jelek</i> adalah <b>genes</b>. Pada genes mineral pipih tidak lagi menerus membentuk bidang belah, melainkan tersegregasi menjadi pita-pita kasar. Batusabak punya belahan (cleavage), bukan skistositas.</div>
<div data-sim="lab" data-cfg="g06-pt"></div>`},
  { id: 's3', title: '3. Tekstur & batuan non-foliasi', xp: 20, html: `
<ul><li><b>Lepidoblastik</b>: didominasi mineral pipih (mika). <b>Nematoblastik</b>: mineral prismatik (amfibol). <b>Granoblastik</b>: butir granular saling mengunci. <b>Porfiroblastik</b>: kristal besar (garnet, staurolit) dalam massa halus.</li></ul>
<table class="tbl"><tr><th>Batuan non-foliasi</th><th>Protolith</th><th>Ciri</th></tr>
<tr><td><b>Marmer</b></td><td>batugamping / dolomit</td><td>kalsit saling mengunci, bereaksi dengan HCl, kekerasan 3</td></tr>
<tr><td><b>Kuarsit</b></td><td>batupasir kuarsa</td><td>sangat keras, pecah <i>menembus</i> butir (bukan di antara butir)</td></tr>
<tr><td><b>Hornfels</b></td><td>serpih/batulempung (metamorfisme kontak)</td><td>halus, keras, sangat kompak</td></tr>
<tr><td><b>Metakonglomerat</b></td><td>konglomerat</td><td>kerakal memanjang (tekstur sisa/palimpsest)</td></tr>
<tr><td><b>Serpentinit</b></td><td>peridotit + air</td><td>hijau, licin; khas ofiolit (kerak samudera di daratan)</td></tr>
<tr><td><b>Antrasit</b></td><td>batubara bituminus</td><td>kadang digolongkan metamorf derajat rendah</td></tr></table>
<div data-sim="sort" data-cfg="g06-proto"></div>`},
  { id: 's4', title: '4. Fasies metamorf & tektonik', xp: 25, html: `
<p><b>Di luar diktat (silabus IGEO).</b> <b>Fasies metamorf</b> = kisaran tekanan–suhu yang ditandai kumpulan mineral tertentu:</p>
<table class="tbl"><tr><th>Fasies</th><th>P–T</th><th>Lingkungan</th></tr>
<tr><td>Zeolit, prehnit-pumpelliit</td><td>rendah</td><td>pemendaman</td></tr>
<tr><td>Hornfels</td><td>T tinggi, P rendah</td><td>kontak</td></tr>
<tr><td>Sekis hijau (klorit)</td><td>T & P sedang-rendah</td><td>regional derajat rendah</td></tr>
<tr><td>Amfibolit</td><td>T & P sedang-tinggi</td><td>regional derajat menengah</td></tr>
<tr><td>Granulit</td><td>T sangat tinggi</td><td>dasar kerak benua</td></tr>
<tr><td><b>Sekis biru (glaukofan)</b></td><td>P tinggi, T rendah</td><td><b>zona subduksi</b> (lempeng dingin tertekan cepat)</td></tr>
<tr><td>Eklogit</td><td>P sangat tinggi</td><td>subduksi dalam</td></tr></table>
<div class="callout info"><b>Mineral indeks Barrow</b> (makin tinggi derajat): klorit → biotit → garnet → staurolit → kyanit → silimanit. Polimorf Al₂SiO₅: <b>andalusit</b> (P rendah), <b>kyanit</b> (P tinggi), <b>silimanit</b> (T tinggi).</div>
<div class="callout info"><b>Di Indonesia:</b> kompleks Luk Ulo (Karangsambung, Kebumen) dan Bantimala (Sulawesi Selatan) memiliki sekis biru, eklogit, dan ofiolit. Keduanya adalah bukti zona subduksi purba Kapur.</div>
<ul class="summary"><li>Metamorfisme = perubahan dalam keadaan padat (suhu, tekanan, fluida).</li><li>Slate → filit → sekis → genes (→ migmatit).</li><li>Batugamping → marmer; batupasir kuarsa → kuarsit; serpih → slate/hornfels.</li><li>Sekis biru = P tinggi, T rendah = subduksi.</li></ul>`}
  ],
  missions: [
    { id: 'm-gn', text: 'Bawa batuan serpih sampai menjadi genes', xp: 15 },
    { id: 'm-bs', text: 'Temukan fasies sekis biru (khas subduksi)', xp: 15 },
    { id: 'm-ptq', text: 'Jawab tantangan derajat metamorfisme', xp: 15 },
    { id: 'm-proto', text: 'Skor ≥ 80% di permainan protolith', xp: 20 }
  ]
};
function facies(T, P) { // T °C, P kbar
  if (T > 750 + (P > 10 ? 50 : 0) && P < 12) return P < 3 ? ['Hornfels piroksen', 'gneiss'] : ['Granulit (→ migmatit)', 'migmatit'];
  if (P > 14 && T > 500) return ['Eklogit', 'eklogit'];
  if (P > 7 && T < 450 + (P - 7) * 15) return ['Sekis biru', 'blueschist'];
  if (P < 2.5 && T > 450) return ['Hornfels', 'hornfels'];
  if (T < 250) return ['Diagenesis (belum metamorf)', 'shale'];
  if (T < 330) return ['Zeolit / prehnit-pumpelliit', 'slate'];
  if (T < 450) return ['Sekis hijau', T < 400 ? 'phyllite' : 'schist'];
  if (T < 700) return ['Amfibolit', T < 600 ? 'schist' : 'gneiss'];
  return ['Granulit', 'gneiss'];
}
const RN = { shale: 'Serpih (protolith)', slate: 'Slate', phyllite: 'Filit', schist: 'Sekis', gneiss: 'Genes', migmatit: 'Migmatit', blueschist: 'Sekis biru (glaukofan)', eklogit: 'Eklogit', hornfels: 'Hornfels' };
SIMCFG['g06-pt'] = {
  title: 'Dapur metamorf: diagram P–T', sub: 'Atur suhu & tekanan untuk batuan serpih', w: 560, h: 300,
  params: [{ k: 'T', l: 'Suhu', min: 150, max: 900, step: 10, v: 200, u: '°C', d: 0 }, { k: 'P', l: 'Tekanan', min: 0.5, max: 18, step: 0.5, v: 1, u: 'kbar', d: 1 }],
  init(P, S) { S.got = new Set(); },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#0d1016');
    const pl = K.plot({ x: 50, y: 12, w: 270, h: 250, x0: 150, x1: 900, y0: 0, y1: 18, xl: 'suhu (°C)', yl: 'tekanan (kbar) ↑ kedalaman', xd: 0, yd: 0, ny: 6 });
    for (let T = 150; T <= 900; T += 15) for (let p = 0; p <= 18; p += 0.4) { const f = facies(T, p)[0]; const c = { 'Sekis biru': '#2f5aa8', 'Eklogit': '#7a2b4a', 'Amfibolit': '#2c5a3a', 'Sekis hijau': '#3d7a3d', 'Hornfels': '#7a5a2a', 'Hornfels piroksen': '#8a4a2a', 'Granulit': '#7a3a3a', 'Granulit (→ migmatit)': '#7a3a3a', 'Zeolit / prehnit-pumpelliit': '#4a4a5a', 'Diagenesis (belum metamorf)': '#25262a' }[f] || '#333';
      ctx.globalAlpha = 0.55; K.rect(pl.X(T), pl.Y(p + 0.4), pl.X(T + 15) - pl.X(T) + 0.5, pl.Y(p) - pl.Y(p + 0.4) + 0.5, c); ctx.globalAlpha = 1; }
    pl.curve(T => (T - 150) / 25, '#ffffff66', 1); K.text('geoterm normal ±25 °C/km', pl.X(560), pl.Y(15.5), { size: 10, c: K.C.mute });
    pl.dot(P.T, P.P, K.C.warn, 7);
    const f = facies(P.T, P.P); S.f = f; S.got.add(f[1]);
    // gambar tekstur
    const bx = 350, by = 30, bw = 190, bh = 190; K.rect(bx, by, bw, bh, '#2b2b30', '#555'); let seed = 3; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const r = f[1];
    if (r === 'shale' || r === 'hornfels') for (let i = 0; i < 500; i++) K.rect(bx + rnd() * bw, by + rnd() * bh, 2, 1.5, r === 'hornfels' ? '#6a6a70' : '#77706a');
    else if (r === 'slate' || r === 'phyllite') for (let y = by + 4; y < by + bh; y += r === 'slate' ? 7 : 6) K.line(bx, y + Math.sin(y) * (r === 'phyllite' ? 2 : 0), bx + bw, y + 3, r === 'phyllite' ? '#b8bcc8' : '#5c6068', 1);
    else if (r === 'schist' || r === 'blueschist') { for (let i = 0; i < 220; i++) { const x = bx + rnd() * (bw - 14), y = by + rnd() * (bh - 4); K.line(x, y, x + 12, y + 2, r === 'blueschist' ? '#5a7ad8' : '#d8d2b8', 2); } for (let i = 0; i < 8; i++) K.circle(bx + 15 + rnd() * (bw - 30), by + 15 + rnd() * (bh - 30), 6, '#a0283a'); }
    else if (r === 'eklogit') { for (let i = 0; i < 180; i++) K.circle(bx + rnd() * bw, by + rnd() * bh, 4, rnd() < 0.5 ? '#a0283a' : '#3d8a4a'); }
    else for (let k = 0; k < 9; k++) { const y0 = by + k * bh / 9; K.rect(bx, y0, bw, bh / 9, k % 2 ? '#2a2a2a' : '#d8cfc4'); if (r === 'migmatit') K.circle(bx + 30 + k * 18, y0 + 8, 10, '#eee'); }
    K.text(RN[r], bx + bw / 2, by + bh + 22, { b: 1 }); K.text('fasies: ' + f[0], bx + bw / 2, by + bh + 40, { c: K.C.mute, size: 11 });
  },
  info(P, S) { const d = (P.P * 3.5).toFixed(0); return `Tekanan ${String(P.P).replace('.', ',')} kbar ≈ kedalaman ±${d} km. ${S.f[1] === 'blueschist' ? 'Tekanan tinggi tetapi suhu rendah: hanya terjadi bila batuan dingin ditarik cepat ke dalam, yaitu di <b>zona subduksi</b>.' : S.f[1] === 'hornfels' ? 'Suhu tinggi pada tekanan rendah = <b>metamorfisme kontak</b> di sekitar intrusi dangkal. Tidak ada foliasi karena tidak ada tekanan diferensial.' : 'Sepanjang geoterm normal, serpih berubah: slate → filit → sekis → genes.'}`; },
  missions: [{ id: 'm-gn', when: (P, S) => S.got.has('gneiss') || S.got.has('migmatit') }, { id: 'm-bs', when: (P, S) => S.got.has('blueschist') }],
  challenge() { const sets = [['slate', 'sekis'], ['filit', 'genes'], ['slate', 'filit'], ['sekis', 'genes']]; const s = sets[Math.floor(Math.random() * sets.length)]; const flip = Math.random() < 0.5; const o = flip ? [s[1], s[0]] : s;
    return { q: 'Batuan manakah yang terbentuk pada derajat metamorfisme <b>lebih tinggi</b>?', opts: o, ans: flip ? 0 : 1, sol: 'Urutan: slate → filit → sekis → genes.' }; },
  challengeMission: 'm-ptq'
};
SIMCFG['g06-proto'] = { title: 'Tebak protolithnya', sub: 'Batuan metamorf ini berasal dari batuan apa?', mission: 'm-proto',
  bins: [{ k: 'gamping', l: 'Batugamping' }, { k: 'pasir', l: 'Batupasir kuarsa' }, { k: 'serpih', l: 'Serpih / batulempung' }, { k: 'basal', l: 'Basal / gabro' }, { k: 'perid', l: 'Peridotit' }, { k: 'kong', l: 'Konglomerat' }, { k: 'granit', l: 'Granit' }],
  items: [{ t: 'Marmer', b: 'gamping', why: 'Kalsit terekristalisasi.' }, { t: 'Kuarsit', b: 'pasir', why: 'Butir kuarsa saling mengunci.' }, { t: 'Batusabak (slate)', b: 'serpih', why: 'Serpih derajat rendah.' },
    { t: 'Amfibolit (hornblende + plagioklas)', b: 'basal', why: 'Batuan mafik derajat menengah.' }, { t: 'Serpentinit', b: 'perid', why: 'Hidrasi olivin/piroksen.' }, { t: 'Metakonglomerat dengan kerakal memanjang', b: 'kong', why: 'Tekstur palimpsest.' },
    { t: 'Hornfels di sekitar intrusi granit', b: 'serpih', why: 'Metamorfisme kontak batulempung.' }, { t: 'Ortogenes (genes dari batuan beku)', b: 'granit', why: 'Awalan orto- = dari batuan beku; para- = dari sedimen.' },
    { t: 'Sekis hijau (klorit + epidot + aktinolit)', b: 'basal', why: 'Batuan mafik derajat rendah: klorit & epidot memberi warna hijau.' }, { t: 'Eklogit (garnet + omfasit)', b: 'basal', why: 'Basal kerak samudera pada tekanan sangat tinggi (subduksi).' }] };

BANK[ID] = [
{ id:'g06-01', lv:'e', q:'Batuan metamorf hasil metamorfisme batugamping adalah ...', opts:['kuarsit','marmer','slate','sekis','hornfels'], ans:1, hints:['Kalsit → kalsit terekristalisasi.'], why:['Dari batupasir.','Benar.','Dari serpih.','Dari serpih/basal, derajat menengah.','Dari batulempung, kontak.'] },
{ id:'g06-02', lv:'e', q:'Urutan batuan metamorf berfoliasi dari derajat rendah ke tinggi adalah ...', opts:['genes–sekis–filit–slate','slate–filit–sekis–genes','filit–slate–genes–sekis','sekis–slate–filit–genes','slate–sekis–filit–genes'], ans:1, hints:['“Saya Fikir Semua Gampang”.'], why:['Terbalik.','Benar.','Salah.','Salah.','Filit sebelum sekis.'] },
{ id:'g06-03', lv:'e', q:'Metamorfisme yang terjadi di sekitar tubuh intrusi magma disebut metamorfisme ...', opts:['regional','kontak','dinamik','pemendaman','impak'], ans:1, hints:['Agen utamanya panas.'], why:['Regional: area luas, orogen.','Benar.','Dinamik: zona sesar.','Burial: dasar cekungan sedimen.','Impak: tumbukan meteor.'] },
{ id:'g06-04', lv:'m', q:'Foliasi terbentuk karena ...', opts:['pelelehan batuan','orientasi mineral pipih tegak lurus arah tekanan diferensial','pengendapan lapisan sedimen','penguapan','pendinginan cepat'], ans:1, hints:['Mineral mika “disejajarkan”.'], why:['Metamorfisme dalam keadaan padat.','Benar.','Itu perlapisan sedimen.','Tidak.','Itu tekstur beku.'] },
{ id:'g06-05', lv:'m', q:'Kuarsit dapat dibedakan dari batupasir kuarsa karena ...', opts:['kuarsit bereaksi dengan HCl','kuarsit pecah menembus butir, bukan di antara butir','kuarsit lebih lunak','kuarsit berfoliasi kuat','kuarsit mengandung fosil'], ans:1, hints:['Butir kuarsa saling mengunci kuat.'], why:['Tidak bereaksi.','Benar.','Lebih keras.','Non-foliasi.','Fosil umumnya hancur.'] },
{ id:'g06-06', lv:'m', q:'Metamorfisme dinamik (kataklastik) menghasilkan batuan ...', opts:['marmer','milonit','genes','hornfels','eklogit'], ans:1, hints:['Terjadi di zona sesar.'], why:['Kontak/regional.','Benar.','Regional derajat tinggi.','Kontak.','Tekanan sangat tinggi.'] },
{ id:'g06-07', lv:'m', q:'Batuan metamorf yang mengalami pelelehan sebagian sehingga tampak campuran beku dan metamorf disebut ...', opts:['migmatit','filit','serpentinit','skarn','kataklasit'], ans:0, hints:['Derajat tertinggi.'], why:['Benar.','Derajat rendah.','Hidrasi peridotit.','Kontak + metasomatisme batugamping.','Hasil penghancuran di sesar.'] },
{ id:'g06-08', lv:'h', q:'Sekis biru (glaukofan) yang ditemukan di Karangsambung menunjukkan kondisi pembentukan ...', opts:['suhu tinggi, tekanan rendah','tekanan tinggi, suhu relatif rendah, khas zona subduksi','dasar kerak benua yang panas','metamorfisme kontak','metamorfisme impak'], ans:1, hints:['Lempung dingin ditarik cepat ke dalam.'], why:['Itu fasies hornfels.','Benar.','Itu granulit.','Kontak bertekanan rendah.','Tidak terkait.'] },
{ id:'g06-09', lv:'h', q:'Dalam suatu urutan Barrow ditemukan zona klorit, biotit, garnet, dan staurolit secara berurutan dari barat ke timur. Kesimpulan yang tepat adalah ...', opts:['derajat metamorfisme menurun ke timur','derajat metamorfisme meningkat ke timur','batuan di timur lebih muda','semua batuan berasal dari granit','tidak ada informasi'], ans:1, hints:['Urutan mineral indeks: klorit → biotit → garnet → staurolit → kyanit → silimanit.'], why:['Terbalik.','Benar.','Mineral indeks menunjukkan derajat, bukan umur.','Zona Barrow klasik berasal dari batuan pelitik (serpih).','Ada.'] },
{ id:'g06-10', lv:'h', q:'Andalusit, kyanit, dan silimanit adalah polimorf Al₂SiO₅. Jika suatu batuan mengandung kyanit, maka batuan itu kemungkinan terbentuk pada ...', opts:['tekanan rendah','tekanan relatif tinggi','suhu sangat tinggi dan tekanan rendah','permukaan Bumi','tanpa pemanasan'], ans:1, hints:['Kyanit memiliki densitas tertinggi di antara ketiganya.'], why:['Itu andalusit.','Benar.','Itu silimanit (suhu tinggi).','Tidak.','Tidak.'] }
];

GUIDE[ID] = [
 { k:['jenis metamorfisme','kontak','regional','dinamik','pemendaman','burial','hidrotermal','impak'], a:'Kontak (panas intrusi), regional (orogen: suhu + tekanan, luas), dinamik (sesar), pemendaman (dasar cekungan sedimen tebal), hidrotermal (air panas), impak (meteor).', alt:'Kontak seperti roti yang hanya gosong di bagian yang menyentuh panci; regional seperti roti yang dipanggang sekaligus dipres di oven raksasa.' },
 { k:['foliasi','slate','filit','sekis','genes','urutan'], a:'Slate → filit → sekis → genes: kristal makin besar, foliasi makin kasar. Genes berpita terang-gelap.', alt:'Seperti rambut kusut yang makin lama makin rapi tersisir menjadi helai lalu kepang (pita).' },
 { k:['marmer','kuarsit','hornfels','non foliasi','protolith'], a:'Marmer ← batugamping; kuarsit ← batupasir kuarsa; hornfels ← batulempung (kontak); serpentinit ← peridotit.', alt:'Mineral berbentuk “butir” (kalsit, kuarsa) tidak bisa disisir menjadi foliasi, sehingga hasilnya non-foliasi.' },
 { k:['fasies','sekis biru','eklogit','amfibolit','granulit','sekis hijau'], a:'Fasies = kisaran P–T: zeolit (rendah), sekis hijau, amfibolit, granulit (T tinggi), hornfels (kontak), sekis biru (P tinggi T rendah, subduksi), eklogit (P sangat tinggi).', alt:'Seperti zona iklim pada peta: tiap “zona” P–T punya “vegetasi” mineral khasnya sendiri.' },
 { k:['barrow','mineral indeks','kyanit','silimanit','andalusit','garnet'], a:'Barrow: klorit → biotit → garnet → staurolit → kyanit → silimanit. Al₂SiO₅: andalusit (P rendah), kyanit (P tinggi), silimanit (T tinggi).', alt:'Mineral indeks adalah “stempel paspor” yang menunjukkan sedalam dan sepanas apa batuan pernah “berkunjung”.' },
 { k:['metasomatisme','skarn','isokimia'], a:'Isokimia: komposisi tetap (kecuali volatil). Metasomatisme: komposisi berubah oleh fluida, misalnya skarn di kontak granit–batugamping.', alt:'Isokimia seperti mengubah bentuk lilin; metasomatisme seperti menambahkan pewarna ke lilin itu.' }
];
OSKEXP[9] = { hints:['Di mana sedimen menumpuk sampai kilometer tebalnya sehingga dasar tumpukannya panas dan bertekanan?'], why:['Pernyataan benar.','Pernyataan benar.','Pernyataan benar.','Benar (pernyataan yang TIDAK tepat). Metamorfisme pemendaman terjadi di dasar tumpukan sedimen yang sangat tebal pada cekungan sedimen, bukan di delta yang merupakan lingkungan pengendapan permukaan.','Pernyataan dapat diterima: metamorfisme kejutan/impak di kawah meteor.'] };
OSKEXP[10] = { hints:['Skistositas = kemampuan membelah sejajar mineral pipih yang menerus.','Pada derajat paling tinggi, mineral pipih tersegregasi menjadi pita.'], why:['Slate punya slaty cleavage yang sangat baik.','Sekis justru memiliki skistositas paling jelas.','Filit memiliki foliasi halus yang baik.','Benar. Genes berstruktur gneissic (berpita), sehingga skistositasnya paling buruk di antara batuan berfoliasi.','Milonit adalah batuan metamorf dinamik, bukan bagian dari urutan derajat.'] };
})();
