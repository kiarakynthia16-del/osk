/* Chapter o01 – Pendahuluan Oseanografi & Samudera. Sumber: Diktat Bagian 4 Bab 1 (+ guyot, CCD, ooze; di luar diktat). */
(function () {
const ID = 'o01';
CONTENT[ID] = {
  intro: 'Kalau seluruh air laut dikeringkan, kamu akan melihat pegunungan yang lebih panjang dari Andes, jurang yang lebih dalam dari tinggi Everest, dan dataran yang lebih datar dari lapangan sepak bola. Di chapter ini kamu “menyelam” dari pantai sampai ke tengah samudera.',
  oskNote: 'Di OSK 2025 ada 2 soal (no. 42: dataran abisal; no. 43: ciri paparan benua). Istilah morfologi dasar laut dan jenis sedimen laut sering dipakai sebagai “bahan dasar” soal Oseanografi dan Geologi.',
  sections: [
  { id: 's1', title: '1. Benua, samudera, laut, teluk, estuari', xp: 20, html: `
<p><b>Oseanografi</b> adalah ilmu tentang laut dan fenomenanya yang memakai prinsip fisika, kimia, biologi, dan geologi. Dari angkasa, permukaan Bumi tampak terdiri atas dua bagian: <b>benua</b> (±⅓ permukaan) dan <b>samudera</b> (±⅔).</p>
<table class="tbl"><tr><th>Istilah</th><th>Arti</th><th>Contoh</th></tr>
<tr><td>Benua</td><td>massa daratan sangat besar, <b>termasuk tepinya yang tergenang air dangkal (&lt; 200 m)</b></td><td>Asia, Australia (beserta Paparan Sunda/Sahul)</td></tr>
<tr><td>Samudera</td><td>tubuh air asin sangat besar dan menerus yang dibatasi benua</td><td>Pasifik, Hindia, Atlantik</td></tr>
<tr><td>Laut</td><td>(1) perairan dangkal di tepi benua; (2) massa air yang terkurung dan berhubungan terbatas dengan samudera; (3) kawasan dengan sifat fisik-kimia khas</td><td>Laut Cina Selatan, Laut Arafura; Laut Mediterania; Laut Merah</td></tr>
<tr><td>Teluk</td><td>tubuh air relatif kecil yang <b>tiga sisinya</b> dibatasi daratan (laut setengah tertutup)</td><td>Teluk Bone, Teluk Tomini</td></tr>
<tr><td>Estuari</td><td>perairan muara sungai yang dipengaruhi pasang surut, salinitas antara air tawar dan air laut</td><td>muara Sungai Musi</td></tr></table>
<div class="callout info">Kata “laut” kadang dipakai untuk danau sangat luas, misalnya <b>Laut Kaspia</b>. Jebakan soal: Kaspia secara fisik adalah danau.</div>`},
  { id: 's2', title: '2. Tepi benua: paparan, lereng, tinggian', xp: 35, html: `
<p>Morfologi dasar laut dibagi menjadi <b>tepi benua</b> (continental margin) dan <b>cekungan samudera</b> (ocean basin).</p>
<div class="two-col"><div class="card-in"><b>Tepi benua aktif</b><br>banyak gempa, vulkanisme, sesar; paparan <b>sempit</b>, ada <b>palung</b> dan <b>busur kepulauan vulkanik</b>. Contoh: barat Sumatra, selatan Jawa.</div>
<div class="card-in"><b>Tepi benua pasif</b><br>sedikit gempa dan vulkanisme; paparan <b>lebar</b>, delta luas, atau terumbu karang. Contoh: pantai timur Amerika, Paparan Sunda.</div></div>
<table class="tbl"><tr><th>Bagian</th><th>Ciri utama</th></tr>
<tr><td><b>Paparan benua</b> (shelf)</td><td>bagian benua yang tenggelam; sangat landai (<b>±1 m per 1.000 m</b>); kedalaman sampai ±200 m; cahaya umumnya sampai dasar → biota sangat beragam, banyak batugamping/terumbu. Kenampakannya dibentuk oleh 7 proses: glasiasi, perubahan muka laut, gelombang/sungai/pasang surut, sedimentasi, pengendapan karbonat, pensesaran, vulkanisme.</td></tr>
<tr><td><b>Lereng benua</b> (slope)</td><td>mulai dari tekuk lereng paparan; curam (<b>±4°</b>); banyak longsoran bawah laut dan <b>alur bawah laut</b> (submarine canyon).</td></tr>
<tr><td><b>Tinggian benua</b> (rise)</td><td>transisi ke cekungan samudera; tersusun material tak terkonsolidasi (lumpur, lanau, pasir) yang diturunkan oleh <b>arus turbid</b> dan longsoran.</td></tr></table>
<div data-sim="lab" data-cfg="o01-profile"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 43</b>: yang <b>bukan</b> ciri paparan benua adalah “cahaya tidak dapat mencapai dasar dan jarang tumbuhan air”. Paparan justru dangkal sehingga cahaya mencapai dasar.</div>
<div data-sim="sort" data-cfg="o01-margin"></div>`},
  { id: 's3', title: '3. Cekungan samudera', xp: 30, html: `
<p>Cekungan samudera adalah lantai samudera yang luas di kedalaman &gt; 2.000 m. Kenampakannya:</p>
<ul>
<li><b>Pematang tengah samudera</b> (oceanic ridge): rangkaian gunung bawah laut di batas lempeng <b>divergen</b>; contoh Mid-Atlantic Ridge, Mid-Indian Ridge.</li>
<li><b>Dataran abisal</b> (abyssal plain): luas, hampir datar, kedalaman <b>4.000–5.000 m</b>, tertutup <b>sedimen pelagis halus</b>. Di kaki lereng yang beralur terbentuk <b>kipas bawah laut</b> (deep-sea fan).</li>
<li><b>Palung</b> (trench): terdalam, di zona <b>penunjaman</b> lempeng (Palung Mariana ±11 km; Palung Jawa ±7 km).</li>
<li><b>Gunung laut</b> (seamount): gunung api bawah laut yang sudah mati; bila muncul ke permukaan menjadi pulau. <b>Guyot</b> (di luar diktat) = gunung laut berpuncak <b>datar</b>, karena dulu terpancung gelombang di permukaan lalu ikut tenggelam.</li>
<li><b>Pulau terumbu</b> (coral island) dan <b>rangkaian pulau</b> (island chain, mis. Hawaii di atas hotspot).</li></ul>
<div class="callout gold">🎯 <b>OSK 2025 no. 42</b>: dasar laut dalam yang luas, relatif datar, tertutup sedimen halus = <b>abyssal plain</b>.</div>`},
  { id: 's4', title: '4. Sedimen laut', xp: 30, html: `
<table class="tbl"><tr><th>Jenis (asal)</th><th>Contoh</th></tr>
<tr><td><b>Litogenik</b> (lithogenous): pelapukan batuan di darat</td><td>pasir & lumpur sungai, debu angin, material bawaan gletser</td></tr>
<tr><td><b>Vulkanogenik</b>: material letusan gunung api</td><td>abu vulkanik, batuapung</td></tr>
<tr><td><b>Biogenik</b> (biogenous): tubuh/hasil organisme</td><td>lumpur foraminifera & kokolit (karbonat), radiolaria & diatom (silika), pecahan koral</td></tr>
<tr><td><b>Hidrogenik</b> (hydrogenous): reaksi kimia anorganik unsur terlarut</td><td>nodul mangan, fosforit, evaporit</td></tr>
<tr><td><b>Kosmogenik</b> (cosmogenous): dari luar angkasa</td><td>meteorit, debu kosmik, tektit</td></tr></table>
<div class="callout warn">Di luar diktat (sering di OSP): <b>ooze</b> = sedimen pelagis dengan &gt; 30% cangkang organisme. Cangkang karbonat larut di bawah <b>CCD</b> (carbonate compensation depth, ±4–5 km), sehingga di dasar sangat dalam yang tersisa adalah ooze silika atau lempung merah.</div>
<div class="callout gold">🎯 <b>OSK 2025 no. 49</b> (dibahas di chapter Lingkungan Laut): “Homogenous” <b>bukan</b> jenis sedimen laut.</div>
<div data-sim="sort" data-cfg="o01-sed"></div>`},
  { id: 's5', title: '5. Air: zat yang istimewa', xp: 20, html: `
<ul><li>Air tawar mencapai <b>densitas maksimum pada 4 °C</b>, sehingga danau membeku dari atas dan es mengapung.</li>
<li><b>Kapasitas panas tinggi</b>: suhu laut berubah lambat → laut menjadi penyangga iklim.</li></ul>
<table class="tbl"><tr><th>Jika salinitas naik, maka ...</th><th></th></tr>
<tr><td>kapasitas panas</td><td>↓ turun</td></tr><tr><td>titik didih</td><td>↑ naik</td></tr><tr><td>densitas</td><td>↑ naik</td></tr>
<tr><td>titik beku</td><td>↓ turun (air laut 35‰ membeku ±−1,9 °C)</td></tr><tr><td>tekanan uap</td><td>↓ turun</td></tr><tr><td>viskositas</td><td>↑ naik</td></tr></table>
<ul class="summary"><li>Shelf landai (1:1000, ≤200 m) → slope curam (±4°) → rise → dataran abisal (4–5 km).</li><li>Aktif: paparan sempit + palung + busur vulkanik. Pasif: paparan lebar.</li><li>Sedimen: lito-, vulkano-, bio-, hidro-, kosmo-genik.</li><li>Salinitas naik: titik didih, densitas, viskositas naik; titik beku, tekanan uap, kapasitas panas turun.</li></ul>`}
  ],
  missions: [
    { id: 'm-shelf', text: 'Jelajahi paparan, lereng, dan tinggian benua di tepi pasif', xp: 15 },
    { id: 'm-trench', text: 'Temukan palung di tepi benua aktif', xp: 15 },
    { id: 'm-margin', text: 'Skor ≥ 80% di permainan tepi benua aktif/pasif', xp: 10 },
    { id: 'm-sed', text: 'Skor ≥ 80% di permainan jenis sedimen laut', xp: 15 },
    { id: 'm-calc', text: 'Selesaikan tantangan kedalaman dasar laut', xp: 10 }
  ]
};

function dPas(x) {
  if (x < 200) return x * 1;
  if (x < 240) return 200 + (x - 200) * 70;
  if (x < 420) return 3000 + (x - 240) / 180 * 1500;
  if (x < 820) { const d = 4500 + (x - 420) / 400 * 300; return Math.min(d, 1200 + Math.abs(x - 600) * 110); }
  return 4800 - (x - 820) / 180 * 2300;
}
function dAkt(x) {
  if (x < 40) return x * 3.75;
  if (x < 160) return 150 + (x - 40) / 120 * 7350;
  if (x < 230) return 7500 - (x - 160) / 70 * 2900;
  const d = 4600 + (x - 230) / 770 * 400, g = Math.abs(x - 640); return g < 45 ? Math.min(d, 900 + Math.max(0, g - 15) * 120) : d;
}
function zone(m, x) {
  if (m === 'pas') { if (x < 200) return 'Paparan benua (shelf)'; if (x < 240) return 'Lereng benua (slope)'; if (x < 420) return 'Tinggian benua (rise)'; if (Math.abs(x - 600) < 30) return 'Gunung laut (seamount)'; if (x < 820) return 'Dataran abisal'; return 'Pematang tengah samudera'; }
  if (x < 40) return 'Paparan benua (sempit)'; if (x < 150) return 'Lereng benua (curam)'; if (x < 175) return 'Palung'; if (x < 230) return 'Tinggian luar palung'; if (Math.abs(x - 640) < 45) return 'Guyot (gunung laut berpuncak datar)'; return 'Dataran abisal';
}
SIMCFG['o01-profile'] = {
  title: 'Menyelam dari pantai ke tengah samudera', sub: 'Penampang dasar laut (skala kedalaman akar kuadrat, vertikal sangat dilebihkan)', w: 560, h: 300,
  modes: [['pas', 'Tepi benua pasif'], ['akt', 'Tepi benua aktif']],
  params: [{ k: 'x', l: 'Jarak dari garis pantai', min: 0, max: 1000, step: 5, v: 100, u: 'km', d: 0 }],
  init(P, S) { S.vis = new Set(); },
  draw(ctx, P, S, W, H, K) {
    const f = P.mode === 'pas' ? dPas : dAkt, X = x => 20 + x * 0.52, Y = d => 50 + 230 * Math.sqrt(Math.max(0, d) / 8000);
    K.rect(0, 0, W, 50, '#1a2a44'); K.rect(0, 50, W, H - 50, '#163e6e');
    const pts = [[0, 50]]; for (let x = 0; x <= 1000; x += 5) pts.push([X(x), Y(f(x))]); pts.push([W, Y(f(1000))], [W, H], [0, H]); K.poly(pts, '#6b5a45');
    if (P.mode === 'pas') K.poly([[0, 50], [20, 50], [20, 46], [0, 44]], '#5a7a3a'); else { K.poly([[0, 50], [24, 50], [12, 22]], '#5a4a3a'); K.circle(12, 20, 3, '#ff7043'); }
    K.line(0, 50, W, 50, '#7cb8ff', 1); K.text('muka laut', W - 40, 44, { size: 10, c: '#7cb8ff' });
    for (const d of [200, 1000, 3000, 6000]) { K.line(0, Y(d), 14, Y(d), C_MUTE, 1); K.text(d.toLocaleString('id-ID') + ' m', 16, Y(d) + 4, { al: 'left', size: 9, c: C_MUTE }); }
    const d = f(P.x), g = (f(Math.min(1000, P.x + 1)) - f(Math.max(0, P.x - 1))) / (P.x > 0 && P.x < 1000 ? 2 : 1), ang = Math.atan(Math.abs(g) / 1000) * 180 / Math.PI;
    K.line(X(P.x), 50, X(P.x), Y(d), '#ffd54a', 1.5, [4, 4]); K.circle(X(P.x), Y(d), 5, '#ffd54a', '#000', 1.5);
    const z = zone(P.mode, P.x); S.z = z; S.d = d; S.ang = ang; S.vis.add(P.mode + ':' + z.split(' (')[0]);
    K.label(`${z} · ${K.fmt(d, 0)} m · lereng ${K.fmt(ang, ang < 1 ? 2 : 1)}°`, Math.min(W - 150, Math.max(150, X(P.x))), 30);
    if (d > 6000) K.text('zona hadal (> 6.000 m)', X(P.x) + 8, Y(d) - 10, { al: 'left', size: 10, c: '#ff8a8a' });
  },
  info(P, S) {
    const z = S.z || '';
    if (z.startsWith('Paparan')) return P.mode === 'pas' ? 'Paparan benua lebar dan sangat landai (±1 m per km). Cahaya mencapai dasar sehingga biota melimpah. Paparan Sunda adalah contoh di Indonesia.' : 'Di tepi aktif, paparan sangat sempit; dasar laut cepat menurun ke palung.';
    if (z.startsWith('Lereng')) return 'Lereng benua curam (±4° di tepi pasif, lebih curam di tepi aktif). Longsoran bawah laut dan alur bawah laut (submarine canyon) banyak terjadi.';
    if (z.startsWith('Tinggian benua')) return 'Tinggian benua: tumpukan lumpur, lanau, dan pasir yang dibawa arus turbid dari paparan/lereng. Kemiringannya landai kembali.';
    if (z.startsWith('Palung')) return 'Palung terbentuk di zona penunjaman: lempeng samudera menyusup ke bawah lempeng lain. Busur gunung api ada di sisi darat (perhatikan gunung di kiri).';
    if (z.startsWith('Guyot')) return 'Guyot: puncaknya datar karena dulu terpancung gelombang di muka laut, lalu tenggelam bersama lempeng yang mendingin.';
    if (z.startsWith('Gunung')) return 'Gunung laut: gunung api bawah laut yang sudah mati. Jika muncul ke permukaan, ia menjadi pulau.';
    if (z.startsWith('Pematang')) return 'Pematang tengah samudera di batas divergen: lantai samudera baru terbentuk di sini, sehingga dasar laut lebih dangkal (kerak muda masih panas).';
    return 'Dataran abisal: kedalaman 4.000–5.000 m, sangat datar karena tertutup sedimen pelagis halus yang mengendap perlahan.';
  },
  missions: [{ id: 'm-shelf', when: (P, S) => ['Paparan benua', 'Lereng benua', 'Tinggian benua'].every(z => S.vis.has('pas:' + z)) },
    { id: 'm-trench', when: (P, S) => S.vis.has('akt:Palung') }],
  challengeMission: 'm-calc',
  challenge() {
    if (Math.random() < 0.5) { const x = 50 + Math.round(Math.random() * 13) * 10; return { q: `Sebuah paparan benua memiliki kemiringan 1 m per 1.000 m dan dimulai dari garis pantai (0 m). Berapa kedalaman dasar laut pada jarak ${x} km dari garis pantai?`, ans: x, unit: 'm', sol: `${x} km × 1 m/km = ${x} m.`, hint: '1 m per 1.000 m = 1 m per km.' }; }
    const L = 20 + Math.round(Math.random() * 6) * 5, dz = L * 1000 * Math.tan(4 * Math.PI / 180);
    return { q: `Lereng benua miring 4° dan lebar horizontalnya ${L} km. Berapa beda kedalaman antara puncak dan kaki lereng?`, ans: dz, unit: 'm', sol: `Δz = L·tan 4° = ${L} 000 × 0,0699 ≈ ${K_fmt(dz)} m.`, hint: 'Gunakan tan θ = Δz / L, dengan L dalam meter.' };
  }
};
const C_MUTE = '#8b95a5', K_fmt = v => Math.round(v).toLocaleString('id-ID');
SIMCFG['o01-margin'] = { title: 'Tepi benua aktif atau pasif?', mission: 'm-margin',
  bins: [{ k: 'a', l: 'Aktif' }, { k: 'p', l: 'Pasif' }],
  items: [{ t: 'Paparan benua sempit, langsung curam', b: 'a' }, { t: 'Delta-delta luas dan paparan lebar', b: 'p' }, { t: 'Ada palung laut dalam di dekat pantai', b: 'a', why: 'Palung menandai zona penunjaman.' },
    { t: 'Busur kepulauan vulkanik', b: 'a' }, { t: 'Gempa jarang terjadi', b: 'p' }, { t: 'Pantai timur Amerika Utara', b: 'p', why: 'Berada di tengah lempeng, jauh dari batas lempeng aktif.' },
    { t: 'Pantai barat Sumatra', b: 'a', why: 'Lempeng Indo-Australia menunjam di bawah Eurasia.' }, { t: 'Terumbu karang luas di paparan lebar', b: 'p' }] };
SIMCFG['o01-sed'] = { title: 'Dari mana sedimen ini berasal?', mission: 'm-sed',
  bins: [{ k: 'l', l: 'Litogenik' }, { k: 'v', l: 'Vulkanogenik' }, { k: 'b', l: 'Biogenik' }, { k: 'h', l: 'Hidrogenik' }, { k: 'k', l: 'Kosmogenik' }],
  items: [{ t: 'Pasir kuarsa yang dibawa sungai', b: 'l' }, { t: 'Lapisan abu letusan Krakatau di dasar Selat Sunda', b: 'v' }, { t: 'Lumpur cangkang foraminifera (ooze karbonat)', b: 'b' },
    { t: 'Nodul mangan di dasar Pasifik', b: 'h', why: 'Mengendap langsung dari unsur terlarut secara kimia.' }, { t: 'Bulir besi-nikel mikrometeorit', b: 'k' }, { t: 'Ooze silika dari radiolaria dan diatom', b: 'b' },
    { t: 'Debu gurun Sahara yang terbawa angin ke Atlantik', b: 'l', why: 'Tetap hasil pelapukan batuan darat, walau dibawa angin.' }, { t: 'Batuapung mengapung lalu tenggelam', b: 'v' }, { t: 'Endapan fosforit di paparan', b: 'h' }, { t: 'Tektit (kaca hasil tumbukan meteorit)', b: 'k' }] };

BANK[ID] = [
{ id:'o01-01', lv:'e', q:'Batas kedalaman paparan benua umumnya sekitar ...', opts:['20 m','200 m','2.000 m','4.000 m','6.000 m'], ans:1, hints:['Benua termasuk tepinya yang tergenang air dangkal.'], why:['Terlalu dangkal.','Benar.','Itu batas cekungan samudera.','Dataran abisal.','Batas zona hadal.'] },
{ id:'o01-02', lv:'e', q:'Teluk adalah tubuh air yang ...', opts:['seluruh sisinya dibatasi daratan','tiga sisinya dibatasi daratan','dua sisinya dibatasi daratan','tidak berhubungan dengan laut','berada di muara sungai'], ans:1, hints:['Disebut juga laut setengah tertutup.'], why:['Itu danau.','Benar.','Itu selat.','Tidak.','Itu estuari.'] },
{ id:'o01-03', lv:'m', q:'Ciri yang paling menunjukkan tepi benua aktif adalah ...', opts:['paparan lebar dan delta luas','paparan sempit, palung laut dalam, dan busur gunung api','terumbu karang yang luas','gempa yang sangat jarang','dataran abisal di dekat pantai'], ans:1, hints:['Tepi aktif = batas lempeng konvergen.'], why:['Ciri tepi pasif.','Benar.','Ciri tepi pasif.','Ciri tepi pasif.','Tidak khas.'] },
{ id:'o01-04', lv:'m', q:'Gunung laut yang berpuncak datar karena terpancung gelombang lalu tenggelam disebut ...', opts:['atol','guyot','pematang','palung','kipas bawah laut'], ans:1, hints:['Nama dari ahli geografi Swiss, Arnold Guyot.'], why:['Atol adalah terumbu berbentuk cincin.','Benar.','Pematang adalah rangkaian gunung divergen.','Palung adalah jurang.','Kipas adalah endapan di kaki lereng.'] },
{ id:'o01-05', lv:'m', q:'Nodul mangan di dasar samudera termasuk sedimen ...', opts:['litogenik','vulkanogenik','biogenik','hidrogenik','kosmogenik'], ans:3, hints:['Terbentuk dari reaksi kimia unsur terlarut.'], why:['Bukan dari pelapukan darat.','Bukan dari letusan.','Bukan dari organisme.','Benar.','Bukan dari angkasa.'] },
{ id:'o01-06', lv:'m', q:'Material tak terkonsolidasi (lumpur, lanau, pasir) yang diturunkan oleh arus turbid paling banyak menumpuk di ...', opts:['paparan benua','tinggian benua (continental rise)','pematang tengah samudera','puncak gunung laut','zona pasang surut'], ans:1, hints:['Arus turbid mengalir menuruni lereng lalu melambat.'], why:['Asal materialnya.','Benar.','Jauh dari benua.','Tidak.','Tidak.'] },
{ id:'o01-07', lv:'h', q:'Paparan benua lebarnya 150 km dengan kemiringan 1 m per 1.000 m. Kedalaman di tepi paparan adalah ...', opts:['15 m','150 m','1.500 m','15.000 m','1,5 m'], ans:1, hints:['150 km = 150.000 m.'], why:['Salah faktor 10.','Benar: 150.000 × 1/1.000.','Salah faktor 10.','Tidak.','Tidak.'] },
{ id:'o01-08', lv:'h', q:'Mengapa ooze karbonat (foraminifera) jarang dijumpai di dasar samudera yang lebih dalam dari ±4,5 km?', opts:['tidak ada foraminifera di laut terbuka','cangkang karbonat larut di bawah kedalaman kompensasi karbonat (CCD)','tekanan menghancurkan cangkang secara mekanis','tertutup lava pematang','arus turbid mengikisnya'], ans:1, hints:['Air dalam yang dingin bertekanan tinggi melarutkan lebih banyak CO₂.'], why:['Foraminifera melimpah di permukaan.','Benar.','Pelarutan kimia, bukan mekanis.','Tidak umum.','Arus turbid tidak sampai di semua tempat.'] },
{ id:'o01-09', lv:'m', q:'Bila salinitas air bertambah, maka ...', opts:['titik beku naik','titik didih naik','densitas turun','tekanan uap naik','kapasitas panas naik'], ans:1, hints:['Ingat sifat koligatif larutan.'], why:['Titik beku turun.','Benar.','Densitas naik.','Tekanan uap turun.','Kapasitas panas turun.'] },
{ id:'o01-10', lv:'e', q:'Mid-Atlantic Ridge adalah contoh ...', opts:['palung','pematang tengah samudera','dataran abisal','paparan benua','guyot'], ans:1, hints:['Batas lempeng divergen.'], why:['Palung = konvergen.','Benar.','Datar dan dalam.','Tepi benua.','Gunung tunggal.'] }
];
GUIDE[ID] = [
 { k:['paparan','shelf','lereng','slope','tinggian','rise','tepi benua'], a:'Urutan dari pantai: paparan (landai, ≤200 m) → lereng (curam ±4°, alur bawah laut) → tinggian (endapan arus turbid) → dataran abisal (4–5 km).', alt:'Bayangkan tangga kolam renang: lantai dangkal (paparan), dinding miring (lereng), tumpukan pasir di kaki dinding (tinggian), lalu lantai dalam (abisal).' },
 { k:['aktif','pasif','palung','trench'], a:'Tepi aktif: batas konvergen, paparan sempit, palung, busur vulkanik, banyak gempa. Tepi pasif: tengah lempeng, paparan lebar, delta, terumbu.', alt:'Aktif = “tepi yang sedang bertabrakan”.' },
 { k:['abisal','abyssal','seamount','guyot','pematang','ridge','gunung laut'], a:'Dataran abisal 4–5 km, datar karena sedimen pelagis. Pematang = divergen. Seamount = gunung api mati di bawah laut; guyot = seamount berpuncak datar.', alt:'Guyot seperti gunung yang “kepalanya dipangkas” ombak sebelum tenggelam.' },
 { k:['sedimen','litogenik','biogenik','hidrogenik','kosmogenik','vulkanogenik','ooze','ccd'], a:'Litogenik (darat), vulkanogenik (letusan), biogenik (organisme), hidrogenik (kimia, mis. nodul mangan), kosmogenik (angkasa). Ooze karbonat larut di bawah CCD (±4–5 km).', alt:'Tanya: “siapa pembuatnya?” Batuan darat, gunung api, makhluk hidup, kimia air, atau angkasa.' },
 { k:['estuari','teluk','laut','kaspia'], a:'Teluk: tiga sisi dibatasi daratan. Estuari: muara dengan salinitas campuran dan pengaruh pasang surut. Laut Kaspia sebenarnya danau.', alt:'Estuari = tempat air tawar dan air laut “berkenalan”.' }
];
OSKEXP[42] = { hints:['Kedalaman 4.000–5.000 m.','Kata kunci: luas, datar, sedimen halus.'], why:['Palung sempit dan sangat dalam, tidak luas datar.','Pematang adalah rangkaian gunung, tidak datar.','Guyot adalah gunung laut berpuncak datar, bukan dataran luas.','Seamount adalah gunung, bukan dataran.','Benar: dataran abisal.'] };
OSKEXP[43] = { hints:['Paparan benua dangkal (≤ 200 m).','Apa akibatnya bagi cahaya?'], why:['Benar ciri shelf: banyak pengendapan karbonat (batugamping).','Benar ciri shelf.','Benar ciri shelf: cahaya + nutrien dari darat.','Bukan ciri shelf: di paparan yang dangkal cahaya umumnya mencapai dasar. Ini jawabannya.','Kalimatnya janggal tetapi isinya tetap ciri shelf.'] };
})();
