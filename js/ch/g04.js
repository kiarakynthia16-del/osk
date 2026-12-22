/* Chapter g04 – Vulkanisme & Produknya. Sumber: Diktat Bagian 1 Bab 4 (+ VEI & tipe erupsi, di luar diktat). */
(function () {
const ID = 'g04';
CONTENT[ID] = {
  intro: 'Indonesia punya ±127 gunung api aktif, terbanyak di dunia. Kenapa Kilauea di Hawaii “meleleh” dengan tenang, sedangkan Tambora 1815 meledak sampai mengubah iklim dunia? Jawabannya ada di <b>viskositas</b> dan <b>gas</b>. Di chapter ini kamu akan meracik magmamu sendiri dan melihat jenis letusannya.',
  oskNote: 'OSK 2025 tidak memuat soal khusus vulkanisme, tetapi konsep viskositas–silika–gas menjadi dasar soal batuan beku. Di OSP, tipe erupsi, produk piroklastik, dan bahaya vulkanik (awan panas, lahar) sering muncul, apalagi konteks Indonesia.',
  sections: [
  { id: 's1', title: '1. Viskositas: kunci sifat letusan', xp: 20, html: `
<p>Sifat letusan ditentukan oleh <b>komposisi magma (silika)</b>, <b>suhu</b>, dan <b>kandungan gas</b>, karena ketiganya mengatur <b>viskositas</b> (kekentalan).</p>
<table class="tbl"><tr><th></th><th>Basaltik</th><th>Andesitik</th><th>Riolitik</th></tr>
<tr><td>SiO₂</td><td>±50%</td><td>±60%</td><td>±70%</td></tr><tr><td>Suhu</td><td>1.000–1.200 °C</td><td>800–1.000 °C</td><td>650–800 °C</td></tr>
<tr><td>Viskositas</td><td>rendah</td><td>sedang</td><td>tinggi</td></tr><tr><td>Gas</td><td>1–2%</td><td>3–4%</td><td>4–6%</td></tr>
<tr><td>Erupsi</td><td>efusif (lelehan)</td><td>campuran–eksplosif</td><td>sangat eksplosif</td></tr>
<tr><td>Bentuk</td><td>gunung perisai, plato basal</td><td>stratovolkano</td><td>kubah lava, kaldera, aliran piroklastik</td></tr></table>
<p><b>Mengapa silika menambah kekentalan?</b> Tetrahedron SiO₄ membentuk rantai dan jaringan (polimerisasi) di dalam lelehan. Makin banyak silika, makin “kusut” jaringannya, sehingga makin sulit mengalir.</p>
<p><b>Mengapa magma kental lebih eksplosif?</b> Gas (70% uap air, 15% CO₂, N₂, SO₂, dan lain-lain) sulit lolos dari magma kental. Saat magma naik dan tekanan turun, gelembung mengembang cepat seperti soda kocok, lalu magma <b>terfragmentasi</b> menjadi piroklastik.</p>
<div data-sim="lab" data-cfg="g04-volc"></div>`},
  { id: 's2', title: '2. Bentuk gunung api', xp: 20, html: `
<div class="two-col">
<div class="card-in"><h4>🛡️ Gunung perisai (shield)</h4><p>Lava basaltik encer, lereng landai (&lt; 10°), sangat luas. Contoh: Mauna Loa, Kilauea (Hawaii). Terbesar di Tata Surya: Olympus Mons (Mars).</p></div>
<div class="card-in"><h4>🗻 Stratovolkano (komposit)</h4><p>Lapisan lava + piroklastik berselang-seling, kerucut simetris dan curam. Magma andesitik. Contoh: Merapi, Semeru, Fuji. Bisa menghasilkan awan panas & lahar.</p></div>
<div class="card-in"><h4>🔺 Kerucut sinder (cinder cone)</h4><p>Tumpukan skoria/lapili, kecil (&lt; 300 m), curam (30–40°), umur pendek. Contoh: Sunset Crater, Paricutin.</p></div>
<div class="card-in"><h4>🕳️ Kaldera & kubah lava</h4><p><b>Kaldera</b>: depresi besar (&gt; 1 km) karena atap dapur magma runtuh setelah erupsi besar (Toba, Tengger, Batur). <b>Kubah lava</b>: lava kental menumpuk di mulut kawah (Merapi, Kelud 2007).</p></div></div>
<div class="callout info"><b>Di luar diktat: plato basal / erupsi celah (fissure).</b> Lava basaltik sangat encer keluar dari celah panjang dan menutupi wilayah luas (Dekkan, Siberia). Erupsi ini dikaitkan dengan kepunahan massal.</div>`},
  { id: 's3', title: '3. Tipe erupsi & VEI', xp: 20, html: `
<p><b>Di luar diktat (ada di silabus).</b> Dari yang paling lemah ke paling kuat:</p>
<table class="tbl"><tr><th>Tipe</th><th>Ciri</th><th>Contoh</th></tr>
<tr><td><b>Hawaiian</b></td><td>pancuran & aliran lava encer</td><td>Kilauea</td></tr>
<tr><td><b>Strombolian</b></td><td>ledakan kecil berkala, lontaran bom pijar</td><td>Stromboli</td></tr>
<tr><td><b>Vulkanian</b></td><td>ledakan pendek dan kuat, kolom abu beberapa km</td><td>Sakurajima, Semeru</td></tr>
<tr><td><b>Pelean</b></td><td>runtuhnya kubah lava → awan panas guguran</td><td>Mt. Pelée 1902, Merapi</td></tr>
<tr><td><b>Plinian</b></td><td>kolom erupsi &gt; 20 km hingga stratosfer, sangat eksplosif</td><td>Vesuvius 79 M, Pinatubo 1991, Tambora 1815</td></tr></table>
<p><b>Freatik</b> = letusan uap karena air tanah terpanaskan, tanpa magma baru (Dieng, Tangkuban Parahu). <b>Freatomagmatik</b> = magma bertemu air langsung.</p>
<p><b>VEI (Volcanic Explosivity Index)</b> 0–8, berdasarkan volume tefra dan tinggi kolom. Tiap naik 1 skala, volume naik ±10×. Tambora 1815 = VEI 7 (±150 km³); Toba ±74.000 tahun lalu = VEI 8.</p>
<div class="callout warn"><b>Jebakan.</b> Semakin banyak <i>gas</i> belum tentu semakin eksplosif jika magmanya encer, karena gas mudah lolos (pancuran lava Hawaii). Yang menentukan adalah kombinasi gas <b>dan</b> viskositas.</div>`},
  { id: 's4', title: '4. Produk letusan: lava, gas, piroklastik', xp: 20, html: `
<ul><li><b>Lava pahoehoe</b>: permukaan halus bergelombang seperti tali (lebih panas, lebih encer). <b>Lava aa</b>: permukaan kasar, bongkah tajam (lebih dingin dan kental). Lava kental membentuk lava blok.</li>
<li><b>Gas</b>: H₂O (±70%), CO₂ (±15%), N₂, SO₂, H₂S, HCl. SO₂ di stratosfer → aerosol sulfat → <b>mendinginkan</b> Bumi (Tambora → “tahun tanpa musim panas” 1816).</li></ul>
<table class="tbl"><tr><th>Ukuran tefra</th><th>Nama</th><th>Batuan (terkonsolidasi)</th></tr>
<tr><td>&lt; 2 mm</td><td>abu</td><td>tuf</td></tr><tr><td>2–64 mm</td><td>lapili</td><td>batu lapili</td></tr>
<tr><td>&gt; 64 mm, membulat (lontaran plastis)</td><td>bom</td><td>aglomerat</td></tr><tr><td>&gt; 64 mm, menyudut (padat)</td><td>blok</td><td>breksi vulkanik</td></tr></table>
<div class="callout info">Diktat juga mengutip batas Wentworth–Williams (breksi/aglomerat &gt; 32 mm, lapili 4–32 mm, tuf kasar 0,25–4 mm, tuf halus &lt; 0,25 mm). Batas 2/64 mm (Fisher & Schmincke) adalah yang paling umum di buku teks internasional.</div>
<h4>Tiga jenis endapan piroklastik</h4>
<ul><li><b>Jatuhan (fall)</b>: menyelimuti topografi dengan tebal seragam (<i>mantle bedding</i>), terpilah baik, makin halus menjauhi kawah.</li>
<li><b>Aliran (flow)</b>: mengisi lembah, masif, terpilah buruk. Contohnya awan panas (<i>nuée ardente</i>), kecepatan &gt; 100–200 km/jam, suhu ratusan °C.</li>
<li><b>Surge</b>: encer dan turbulen, kurang dikontrol topografi, berlapis silang-siur.</li></ul>
<div data-sim="sort" data-cfg="g04-prod"></div>`},
  { id: 's5', title: '5. Bahaya & mitigasi vulkanik', xp: 15, html: `
<div class="two-col"><div class="card-in"><h4>Bahaya primer</h4><p>Awan panas (paling mematikan), aliran lava, hujan abu & lontaran batu pijar, gas beracun (CO₂ di lembah Dieng, H₂S).</p></div>
<div class="card-in"><h4>Bahaya sekunder</h4><p><b>Lahar</b> (aliran lumpur vulkanik): <i>lahar panas</i> (letusan di danau kawah, contohnya Kelud 1919) dan <i>lahar dingin</i> (hujan mengguyur endapan abu, contohnya pasca-Merapi 2010). Tsunami vulkanik (Krakatau 1883, Anak Krakatau 2018).</p></div></div>
<p><b>Status gunung api PVMBG</b>: Level I Normal → II Waspada → III Siaga → IV Awas. Prekursor letusan: peningkatan gempa vulkanik, deformasi (inflasi tubuh gunung, diukur dengan tiltmeter/GPS), kenaikan emisi SO₂, dan perubahan suhu kawah.</p>
<ul class="summary"><li>Silika ↑ → viskositas ↑ → gas terperangkap → erupsi eksplosif.</li><li>Perisai (basaltik, efusif) · strato (andesitik) · sinder (kecil, curam) · kaldera (runtuhan).</li><li>Abu &lt; 2 mm, lapili 2–64 mm, bom/blok &gt; 64 mm.</li><li>Aliran piroklastik mengisi lembah; jatuhan menyelimuti topografi.</li></ul>`}
  ],
  missions: [
    { id: 'm-eff', text: 'Hasilkan erupsi efusif (Hawaiian)', xp: 10 },
    { id: 'm-plin', text: 'Hasilkan erupsi Plinian', xp: 15 },
    { id: 'm-vq', text: 'Jawab tantangan gunung api dengan benar', xp: 15 },
    { id: 'm-prod', text: 'Skor ≥ 80% di permainan produk vulkanik', xp: 20 }
  ]
};

function style(P) {
  // viskositas log10 (Pa·s) kira-kira: naik dengan silika, turun dengan suhu
  const logV = 1 + (P.si - 48) * 0.33 - (P.T - 1000) * 0.006; const ex = logV * 0.9 + P.gas * 0.8;
  const t = ex < 4 ? 'Hawaiian' : ex < 6.5 ? 'Strombolian' : ex < 9 ? 'Vulkanian' : ex < 11 ? 'Pelean' : 'Plinian';
  const shape = P.si < 54 ? 'perisai' : P.si < 66 ? 'strato' : 'kubah/kaldera';
  return { logV, ex, t, shape, vei: Math.max(0, Math.min(8, Math.round((ex - 2) / 1.4))) };
}
SIMCFG['g04-volc'] = {
  title: 'Racik magmamu', sub: 'Atur silika, suhu, dan gas → lihat letusannya', w: 560, h: 300, anim: true,
  params: [{ k: 'si', l: 'Kadar SiO₂', min: 45, max: 75, step: 1, v: 50, u: '%', d: 0 }, { k: 'T', l: 'Suhu magma', min: 650, max: 1250, step: 10, v: 1150, u: '°C', d: 0 }, { k: 'gas', l: 'Gas terlarut', min: 0.5, max: 6, step: 0.1, v: 1.5, u: '%', d: 1 }],
  init(P, S) { S.parts = []; S.seenT = new Set(); },
  step(P, S, dt) {
    const st = style(P); S.st = st; S.seenT.add(st.t); const top = 300 - (st.shape === 'perisai' ? 70 : st.shape === 'strato' ? 170 : 120);
    const rate = st.t === 'Hawaiian' ? 3 : st.t === 'Strombolian' ? (Math.sin(S.t * 3) > 0.7 ? 8 : 0) : st.t === 'Vulkanian' ? (Math.sin(S.t * 1.3) > 0.85 ? 18 : 0) : st.t === 'Pelean' ? 6 : 22;
    for (let i = 0; i < rate; i++) {
      if (st.t === 'Pelean') S.parts.push({ x: 280 + (Math.random() - 0.2) * 20, y: top, vx: 60 + Math.random() * 60, vy: 10 + Math.random() * 10, life: 3, c: '#8a7f78', r: 5 + Math.random() * 6, flow: 1 });
      else S.parts.push({ x: 280 + (Math.random() - 0.5) * 10, y: top, vx: (Math.random() - 0.5) * (st.t === 'Hawaiian' ? 40 : 80), vy: -(st.t === 'Hawaiian' ? 60 + Math.random() * 60 : st.t === 'Plinian' ? 180 + Math.random() * 80 : 120 + Math.random() * 80), life: 3, c: st.t === 'Hawaiian' ? '#ff7a2a' : Math.random() < 0.3 ? '#ffb347' : '#77706a', r: st.t === 'Hawaiian' ? 3 : 2 + Math.random() * 5 });
    }
    S.parts.forEach(p => { p.life -= dt; if (p.flow) { const slope = 0.6; p.x += p.vx * dt; p.y = Math.min(290, p.y + p.vx * dt * slope); } else { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (st.t === 'Plinian' ? 20 : 120) * dt; if (st.t === 'Plinian' && p.y < 40) { p.vy = 0; p.vx += 30 * dt; } } });
    S.parts = S.parts.filter(p => p.life > 0 && p.y < 300).slice(-600);
  },
  draw(ctx, P, S, W, H, K) {
    const st = S.st || style(P); K.rect(0, 0, W, H, '#10233d'); K.rect(0, 290, W, 10, '#3a2a20');
    const hh = st.shape === 'perisai' ? 70 : st.shape === 'strato' ? 170 : 120, half = st.shape === 'perisai' ? 260 : st.shape === 'strato' ? 150 : 90;
    if (st.shape === 'perisai') K.poly([[280 - half, 290], [280 - 25, 290 - hh], [280 + 25, 290 - hh], [280 + half, 290]], '#3b2e2a');
    else if (st.shape === 'strato') { K.poly([[280 - half, 290], [270, 290 - hh], [290, 290 - hh], [280 + half, 290]], '#5a4a40'); for (let i = 1; i < 6; i++) K.line(280 - half + i * 25, 290 - i * 28 * hh / 170 * 1.05, 280 + half - i * 25, 290 - i * 28 * hh / 170 * 1.05, '#7a675a', 1); }
    else { K.poly([[280 - half, 290], [240, 290 - hh], [320, 290 - hh], [280 + half, 290]], '#4a3e38'); K.poly([[250, 290 - hh], [280, 290 - hh - 25], [310, 290 - hh]], '#6b5a50'); }
    S.parts && S.parts.forEach(p => K.circle(p.x, p.y, p.r, p.c));
    K.text(`Tipe: ${st.t} · VEI ±${st.vei}`, 12, 22, { al: 'left', b: 1, size: 14 });
    K.text(`Bentuk khas: ${st.shape === 'perisai' ? 'gunung perisai' : st.shape === 'strato' ? 'stratovolkano' : 'kubah lava / kaldera'}`, 12, 42, { al: 'left', c: K.C.mute });
    // meter viskositas
    K.text('viskositas', W - 70, 22, { c: K.C.mute, size: 10 }); K.rect(W - 100, 28, 60, 8, '#222'); K.rect(W - 100, 28, Math.max(2, Math.min(60, st.logV / 12 * 60)), 8, K.C.warn);
    K.text('10^' + K.fmt(st.logV, 1) + ' Pa·s', W - 70, 50, { size: 10 });
  },
  info(P) { const st = style(P); return st.t === 'Hawaiian' ? 'Magma encer: gas lolos dengan mudah → pancuran & aliran lava. Bahaya utama: aliran lava (lambat, jarang memakan korban).' :
    st.t === 'Strombolian' ? 'Gelembung gas besar pecah berkala di permukaan magma → lontaran bom pijar & lapili. Membangun kerucut sinder.' :
    st.t === 'Vulkanian' ? 'Sumbat lava kental pecah karena tekanan gas → ledakan pendek, kolom abu beberapa km, blok terlempar.' :
    st.t === 'Pelean' ? 'Kubah lava kental runtuh → <b>awan panas guguran</b> menuruni lembah. Sangat mematikan (khas Merapi).' :
    'Gas melimpah dalam magma sangat kental → magma terfragmentasi total, kolom erupsi menembus stratosfer, lalu kolom runtuh menjadi aliran piroklastik. Bisa membentuk kaldera.'; },
  missions: [{ id: 'm-eff', when: (P, S) => S.seenT && S.seenT.has('Hawaiian') }, { id: 'm-plin', when: (P, S) => S.seenT && S.seenT.has('Plinian') }],
  challenge() { const qs = [
    { q: 'Magma 72% SiO₂, 750 °C, gas 5%. Erupsi yang paling mungkin?', opts: ['Hawaiian', 'Strombolian', 'Plinian'], ans: 2, sol: 'Silika tinggi + suhu rendah → viskositas sangat tinggi; gas banyak → eksplosif.' },
    { q: 'Gunung api berlereng sangat landai dengan luas puluhan km dibentuk oleh magma ...', opts: ['basaltik', 'andesitik', 'riolitik'], ans: 0, sol: 'Lava basaltik encer mengalir jauh → gunung perisai.' },
    { q: 'Merapi sering menghasilkan awan panas karena ...', opts: ['lava basaltik mengalir jauh', 'kubah lava andesitik runtuh', 'air laut masuk ke dapur magma'], ans: 1, sol: 'Tipe Merapi (Pelean): guguran kubah lava kental.' },
    { q: 'Jika suhu magma dinaikkan (komposisi tetap), viskositasnya ...', opts: ['naik', 'turun', 'tetap'], ans: 1, sol: 'Suhu tinggi melemahkan jaringan silikat → lebih encer.' }]; return qs[Math.floor(Math.random() * qs.length)]; },
  challengeMission: 'm-vq'
};

SIMCFG['g04-prod'] = { title: 'Kenali produk vulkanik', mission: 'm-prod',
  bins: [{ k: 'abu', l: 'Abu / tuf' }, { k: 'lap', l: 'Lapili' }, { k: 'bom', l: 'Bom' }, { k: 'blok', l: 'Blok / breksi' }, { k: 'fall', l: 'Endapan jatuhan' }, { k: 'flow', l: 'Endapan aliran' }, { k: 'lahar', l: 'Lahar' }],
  items: [
    { t: 'Fragmen 0,5 mm yang menutupi atap rumah 200 km dari gunung', b: 'abu', why: '< 2 mm = abu.' }, { t: 'Fragmen 20 mm seperti kerikil', b: 'lap', why: '2–64 mm = lapili.' },
    { t: 'Bongkah 30 cm berbentuk gelendong/aerodinamis, permukaan retak seperti kerak roti', b: 'bom', why: 'Bom terlempar dalam keadaan plastis, membulat saat terbang.' },
    { t: 'Bongkah 50 cm bersudut tajam dari pecahan sumbat kawah', b: 'blok', why: 'Blok berasal dari batuan yang sudah padat.' },
    { t: 'Lapisan abu dengan ketebalan seragam di puncak bukit dan di lembah, terpilah baik', b: 'fall', why: 'Mantle bedding = ciri endapan jatuhan.' },
    { t: 'Endapan masif tak terpilah, tebal di lembah dan tipis atau tidak ada di punggungan', b: 'flow', why: 'Aliran piroklastik dikontrol topografi.' },
    { t: 'Campuran air hujan dan abu yang mengalir deras di Kali Putih setelah erupsi', b: 'lahar', why: 'Lahar dingin, bahaya sekunder.' },
    { t: 'Material dari letusan di danau kawah Kelud 1919 yang menewaskan ±5.000 orang', b: 'lahar', why: 'Lahar letusan (panas).' },
    { t: 'Awan panas (nuée ardente) yang mengendap di hulu sungai', b: 'flow', why: 'Awan panas adalah aliran piroklastik.' }
  ] };

BANK[ID] = [
{ id:'g04-01', lv:'e', q:'Faktor yang paling menentukan tingkat kekentalan (viskositas) magma adalah ...', opts:['kandungan besi','kandungan silika','kedalaman dapur magma','umur gunung api','ketinggian gunung'], ans:1, hints:['Polimerisasi tetrahedron.'], why:['Fe tinggi justru biasanya pada magma encer (basaltik).','Benar (bersama suhu).','Tidak langsung.','Tidak.','Tidak.'] },
{ id:'g04-02', lv:'e', q:'Gunung Mauna Loa di Hawaii adalah contoh gunung api ...', opts:['strato','perisai','kerucut sinder','kaldera','maar'], ans:1, hints:['Lava basaltik encer, lereng landai.'], why:['Strato: Merapi, Fuji.','Benar.','Sinder: kecil, curam.','Kaldera: Toba.','Maar: kawah dangkal freatomagmatik.'] },
{ id:'g04-03', lv:'e', q:'Material piroklastik berukuran 2–64 mm disebut ...', opts:['abu','lapili','bom','blok','tuf'], ans:1, hints:['Seukuran kerikil.'], why:['Abu < 2 mm.','Benar.','Bom > 64 mm.','Blok > 64 mm.','Tuf = batuan dari abu.'] },
{ id:'g04-04', lv:'e', q:'Gas yang paling banyak dikeluarkan gunung api adalah ...', opts:['CO₂','SO₂','uap air','H₂S','N₂'], ans:2, hints:['±70%.'], why:['CO₂ ±15%, kedua terbanyak.','SO₂ sedikit, tetapi penting untuk iklim.','Benar.','Sedikit.','Sedikit.'] },
{ id:'g04-05', lv:'m', q:'Aliran lumpur vulkanik akibat hujan deras yang mengguyur endapan abu di lereng gunung api disebut ...', opts:['awan panas','lahar dingin','lava pahoehoe','piroklastik surge','tefra'], ans:1, hints:['Bahaya sekunder.'], why:['Awan panas = aliran gas-piroklastik panas.','Benar.','Itu jenis lava.','Surge = aliran encer turbulen.','Tefra = semua material lontaran.'] },
{ id:'g04-06', lv:'m', q:'Endapan piroklastik yang menyelimuti topografi dengan ketebalan relatif seragam dan terpilah baik adalah ...', opts:['endapan aliran','endapan jatuhan','endapan surge','lahar','lava'], ans:1, hints:['Material jatuh dari udara.'], why:['Aliran mengisi lembah, terpilah buruk.','Benar. Mantle bedding.','Surge berlapis silang, tidak merata.','Lahar mengikuti alur sungai.','Bukan piroklastik.'] },
{ id:'g04-07', lv:'m', q:'Letusan Tambora 1815 menyebabkan “tahun tanpa musim panas” 1816 terutama karena ...', opts:['abu menutupi lautan','aerosol sulfat dari SO₂ di stratosfer memantulkan radiasi Matahari','CO₂ meningkatkan efek rumah kaca','lava menutupi daratan','tsunami global'], ans:1, hints:['Gas mana yang membentuk aerosol reflektif?'], why:['Abu cepat turun dari atmosfer.','Benar. Aerosol sulfat bertahan 1–3 tahun di stratosfer.','CO₂ vulkanik relatif kecil dan efeknya justru menghangatkan.','Lokal saja.','Tidak.'] },
{ id:'g04-08', lv:'m', q:'Letusan freatik berbeda dari letusan magmatik karena ...', opts:['melibatkan magma basaltik','didorong uap air tanah yang terpanaskan tanpa magma baru keluar','selalu menghasilkan lava','terjadi di bawah laut saja','tidak berbahaya'], ans:1, hints:['Freatik dari bahasa Yunani “phreatos” = sumur.'], why:['Tidak khusus.','Benar.','Tanpa lava.','Bisa di darat.','Bisa mematikan (gas, lontaran batu).'] },
{ id:'g04-09', lv:'h', q:'Dua gunung api memiliki magma dengan kandungan gas sama (4%). Gunung X basaltik bersuhu 1.150 °C; gunung Y dasitik bersuhu 850 °C. Pernyataan yang benar adalah ...', opts:['X lebih eksplosif karena lebih panas','Y lebih eksplosif karena gasnya sulit lepas dari magma yang kental','keduanya sama karena gasnya sama','X membentuk kaldera','Y membentuk gunung perisai'], ans:1, hints:['Gas sama, viskositas berbeda.'], why:['Panas menurunkan viskositas, sehingga gas mudah lepas.','Benar.','Viskositas berbeda menentukan nasib gas.','Kaldera lebih terkait magma felsik volume besar.','Perisai dari magma encer.'] },
{ id:'g04-10', lv:'h', q:'Kenaikan kegempaan vulkanik dangkal, inflasi tubuh gunung (terukur tiltmeter), dan kenaikan fluks SO₂ menunjukkan ...', opts:['gunung api memasuki fase istirahat','magma bergerak naik dan meningkatkan tekanan','terjadi gempa tektonik besar','dapur magma mendingin','air tanah berkurang'], ans:1, hints:['Ketiganya adalah prekursor letusan.'], why:['Kebalikannya.','Benar. Dasar kenaikan status (Waspada → Siaga → Awas).','Gempa tektonik tidak menyebabkan inflasi + SO₂.','Pendinginan menurunkan aktivitas.','Tidak terkait.'] },
{ id:'g04-11', lv:'h', q:'Kaldera Toba terbentuk melalui ...', opts:['erosi sungai','runtuhnya atap dapur magma setelah pengosongan pada letusan raksasa','tumbukan meteor','pelarutan batugamping','sesar geser'], ans:1, hints:['VEI 8, ±74.000 tahun lalu.'], why:['Tidak.','Benar. Pulau Samosir adalah kubah kebangkitan (resurgent dome).','Tidak.','Itu karst.','Sesar Sumatra ada di dekatnya, tetapi bukan pembentuk kaldera.'] }
];

GUIDE[ID] = [
 { k:['viskositas','kental','encer','silika'], a:'Viskositas naik jika silika tinggi dan suhu rendah. Magma kental menahan gas → letusan eksplosif. Magma encer melepaskan gas → efusif.', alt:'Tiup sedotan di air (gelembung lepas dengan tenang) vs di madu kental (gelembung tertahan lalu meletup). Itulah beda basaltik dan riolitik.' },
 { k:['perisai','strato','sinder','bentuk gunung','kerucut'], a:'Perisai: basaltik, landai, luas (Mauna Loa). Strato: andesitik, berlapis lava-piroklastik, curam (Merapi). Sinder: kecil, curam, dari skoria.', alt:'Tuang sirup (melebar seperti perisai), tuang adonan kental (menumpuk tinggi seperti strato), atau tumpuk kerikil (kerucut sinder).' },
 { k:['tipe erupsi','hawaiian','strombolian','vulkanian','plinian','pelean'], a:'Lemah ke kuat: Hawaiian → Strombolian → Vulkanian → Pelean → Plinian.', alt:'“Hawa Sejuk Vulkan Pelan Plin”: Hawaiian, Strombolian, Vulkanian, Pelean, Plinian.' },
 { k:['piroklastik','abu','lapili','bom','blok','tefra'], a:'Abu < 2 mm (batuan: tuf), lapili 2–64 mm, bom (membulat) & blok (menyudut) > 64 mm (aglomerat/breksi).', alt:'Abu seperti tepung, lapili seperti kerikil, bom seperti bola kasti yang dilempar dalam keadaan lembek.' },
 { k:['awan panas','aliran piroklastik','nuee','jatuhan','surge'], a:'Jatuhan: menyelimuti, terpilah baik. Aliran (awan panas): mengisi lembah, masif, terpilah buruk. Surge: encer, turbulen, berlapis silang.', alt:'Jatuhan seperti salju turun (merata), aliran seperti banjir (mengikuti lembah).' },
 { k:['lahar','bahaya','mitigasi','status','pvmbg'], a:'Lahar = aliran lumpur vulkanik (panas: dari danau kawah; dingin: dari hujan). Status PVMBG: Normal, Waspada, Siaga, Awas.', alt:'Lahar ibarat adukan semen raksasa yang mengalir: bisa menghanyutkan jembatan puluhan km dari gunung.' },
 { k:['vei','indeks','tambora','toba','krakatau'], a:'VEI 0–8; tiap +1 ≈ volume tefra ×10. Tambora 1815 VEI 7, Krakatau 1883 VEI 6, Toba VEI 8.', alt:'Mirip skala Richter: tiap naik satu angka berarti 10× lebih besar.' },
 { k:['pahoehoe','aa','lava'], a:'Pahoehoe: halus seperti tali, lebih panas/encer. Aa: kasar, bongkah tajam, lebih dingin/kental. Keduanya basaltik.', alt:'“Aa” konon bunyi teriakan orang yang berjalan tanpa alas kaki di atasnya karena tajam.' }
];
})();
