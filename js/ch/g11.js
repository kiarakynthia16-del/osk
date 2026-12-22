/* Chapter g11 – Bencana Kebumian. Sumber: Diktat Bagian 1 Bab 11 (+ faktor keamanan lereng, rumus tsunami, mitigasi; di luar diktat). */
(function () {
const ID = 'g11';
CONTENT[ID] = {
  intro: 'Indonesia duduk di pertemuan tiga lempeng besar: hadiahnya tanah subur dan pemandangan indah, harganya gempa, tsunami, letusan, dan longsor. Memahami mekanismenya adalah langkah pertama mitigasi. Di sini kamu akan “menggoyang” lereng sampai longsor dan melepas tsunami ke pantai.',
  oskNote: 'Di OSK 2025 ada 1 soal gerakan massa di batas konvergen (no. 25). Soal gempa & tsunami juga muncul lewat chapter Geofisika. Di OSP sering ada hitungan kecepatan tsunami v = √(gh).',
  sections: [
  { id: 's1', title: '1. Gerakan massa (longsor)', xp: 25, html: `
<p><b>Gerakan massa</b> = perpindahan material lereng (tanah, batuan, bahan rombakan) ke bawah akibat <b>gravitasi</b>, ketika gaya pendorong melebihi gaya penahan.</p>
<table class="tbl"><tr><th>Jenis</th><th>Mekanisme</th><th>Kecepatan</th></tr>
<tr><td><b>Rayapan (creep)</b></td><td>sangat lambat; tanda: pohon & tiang miring, pagar melengkung</td><td>mm–cm/tahun</td></tr>
<tr><td><b>Jatuhan (fall)</b></td><td>batu jatuh bebas dari tebing terjal</td><td>sangat cepat</td></tr>
<tr><td><b>Robohan (topple)</b></td><td>blok berotasi ke depan</td><td>cepat</td></tr>
<tr><td><b>Gelinciran translasi (slide)</b></td><td>bergerak di bidang gelincir <b>datar/miring lurus</b></td><td>cepat</td></tr>
<tr><td><b>Nendatan (slump)</b></td><td>rotasi pada bidang gelincir <b>melengkung</b></td><td>sedang</td></tr>
<tr><td><b>Aliran (flow)</b></td><td>aliran lumpur, aliran bahan rombakan (debris flow), lahar; kaya air</td><td>cepat–sangat cepat</td></tr>
<tr><td><b>Amblesan (subsidence)</b></td><td>turun vertikal: pemompaan air tanah (Jakarta, Semarang), pelarutan karst, tambang</td><td>lambat atau mendadak</td></tr></table>
<p><b>Faktor pengontrol</b>: kemiringan lereng, jenis & kekuatan material (lempung mengembang, lapisan miring searah lereng, kekar), <b>air</b> (menambah berat & tekanan pori, mengurangi gesekan, sehingga hujan menjadi pemicu utama di Indonesia), vegetasi, dan pemicu (gempa, pemotongan kaki lereng, getaran).</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 25</b>: gerakan massa sering terjadi di batas konvergen karena <b>topografi kasar (lereng curam hasil pengangkatan) dan aktivitas seismik tinggi</b> (gempa sebagai pemicu).</div>
<div class="formula">Faktor keamanan FS = gaya penahan / gaya pendorong = [c + (W cos θ − u) tan φ] / (W sin θ); FS &lt; 1 → longsor</div>
<div data-sim="lab" data-cfg="g11-slope"></div>
<p><b>Tanda awal</b>: retakan lengkung di lereng/bangunan, rembesan air keruh, lereng menggembung, pintu/jendela macet, suara gemuruh, air sungai mendadak keruh dan naik (tanda banjir bandang).</p>`},
  { id: 's2', title: '2. Gempa bumi', xp: 20, html: `
<p><b>Gempa</b> = pelepasan energi tiba-tiba akibat pergeseran sesar (<b>teori elastic rebound</b>: batuan menyimpan regangan elastis sampai patah, lalu kembali ke bentuk semula). Jenis berdasarkan penyebab: tektonik (paling umum), vulkanik, runtuhan, buatan.</p>
<ul><li><b>Hiposenter</b> = titik sumber di bawah permukaan; <b>episenter</b> = proyeksinya di permukaan.</li>
<li>Kedalaman: dangkal &lt; 70 km (paling merusak), menengah 70–300 km, dalam &gt; 300 km (hanya di zona subduksi, di sepanjang zona <b>Wadati–Benioff</b>).</li>
<li><b>Magnitudo</b> = energi di sumber (satu nilai per gempa): Richter M<sub>L</sub>, M<sub>w</sub> (momen, standar modern). <b>Intensitas</b> = guncangan dan kerusakan di suatu lokasi (skala MMI I–XII, berbeda tiap tempat).</li></ul>
<p>Bahaya gempa: guncangan, <b>likuefaksi</b> (pasir jenuh air kehilangan kekuatan seperti di Petobo-Palu 2018), longsor, tsunami, kebakaran.</p>`},
  { id: 's3', title: '3. Tsunami', xp: 25, html: `
<p><b>Tsunami</b> = rangkaian gelombang panjang akibat perpindahan kolom air secara tiba-tiba: gempa sesar naik bawah laut (umumnya M &gt; 7, dangkal), longsor bawah laut (Palu 2018), letusan/runtuhan gunung api (Krakatau 1883, Anak Krakatau 2018), tumbukan meteor.</p>
<p>Tsunami adalah <b>gelombang air dangkal</b> karena panjang gelombangnya (100–500 km) jauh lebih besar dari kedalaman laut:</p>
<div class="formula">v = √(g·h) &nbsp;·&nbsp; h = 4.000 m → v ≈ 198 m/s ≈ 713 km/jam; h = 10 m → v ≈ 10 m/s</div>
<p>Saat mendekati pantai, kecepatan turun, panjang gelombang memendek, dan <b>tinggi gelombang meningkat</b> (hukum Green: A ∝ h<sup>−1/4</sup>). Di tengah laut tingginya hanya puluhan cm sehingga tidak terasa oleh kapal.</p>
<div class="callout warn"><b>Tanda alam</b>: gempa kuat atau lama (&gt; 20 detik), <b>air laut surut mendadak</b> (jika lembah gelombang datang lebih dulu), suara gemuruh. Gelombang pertama sering bukan yang terbesar. Prinsip: “<b>20-20-20</b>”: gempa ≥ 20 detik → evakuasi dalam 20 menit → ke tempat setinggi ≥ 20 m.</div>
<div data-sim="lab" data-cfg="g11-tsu"></div>`},
  { id: 's4', title: '4. Mitigasi & sistem peringatan', xp: 15, html: `
<ul><li><b>Mitigasi struktural</b>: bangunan tahan gempa, tanggul & hutan mangrove/pantai, terasering, dinding penahan, drainase lereng, sabo dam (lahar).</li>
<li><b>Non-struktural</b>: peta rawan bencana, tata ruang, edukasi & latihan evakuasi, sistem peringatan dini (InaTEWS BMKG, status gunung api PVMBG, EWS longsor).</li>
<li>Siklus manajemen bencana: <b>pencegahan & mitigasi → kesiapsiagaan → tanggap darurat → pemulihan</b>.</li></ul>
<div data-sim="sort" data-cfg="g11-mass"></div>
<ul class="summary"><li>Longsor: FS &lt; 1; air adalah musuh utama lereng.</li><li>Magnitudo (energi, satu nilai) ≠ intensitas (dampak, banyak nilai).</li><li>Tsunami v = √(gh); makin dangkal makin lambat dan makin tinggi.</li></ul>`}
  ],
  missions: [
    { id: 'm-slide', text: 'Buat lereng longsor (FS < 1)', xp: 15 },
    { id: 'm-safe', text: 'Stabilkan lereng curam 35° (FS ≥ 1,2) dengan drainase/vegetasi', xp: 15 },
    { id: 'm-tsu', text: 'Saksikan tsunami mencapai pantai', xp: 10 },
    { id: 'm-tsq', text: 'Hitung waktu tiba tsunami dengan benar', xp: 20 },
    { id: 'm-mass', text: 'Skor ≥ 80% di permainan jenis gerakan massa', xp: 15 }
  ]
};
function fs(P) { const th = P.th * Math.PI / 180, z = 6, gam = 19; const W = gam * z * Math.cos(th); const u = 9.81 * z * Math.cos(th) * Math.cos(th) * P.w; const c = 4 + P.veg * 0.25; const phi = 30 * Math.PI / 180;
  return (c + (W * Math.cos(th) - u) * Math.tan(phi)) / (W * Math.sin(th) + (P.eq ? W * 0.15 : 0)); }
SIMCFG['g11-slope'] = {
  title: 'Uji kestabilan lereng', sub: 'Faktor keamanan (FS) model lereng tak hingga', w: 560, h: 260, anim: true,
  params: [{ k: 'th', l: 'Kemiringan lereng', min: 10, max: 50, step: 1, v: 25, u: '°', d: 0 }, { k: 'w', l: 'Kejenuhan air (hujan)', min: 0, max: 1, step: 0.05, v: 0.2, u: '', fmt: v => Math.round(v * 100) + '%' }, { k: 'veg', l: 'Akar vegetasi', min: 0, max: 100, step: 5, v: 40, u: '%', d: 0 }, { k: 'eq', l: 'Guncangan gempa', min: 0, max: 1, step: 1, v: 0, u: '', fmt: v => v ? 'ya (0,15 g)' : 'tidak' }],
  init(P, S) { S.slip = 0; }, reset(P, S) { S.slip = 0; },
  step(P, S, dt) { const f = fs(P); S.f = f; if (f < 1) S.slip = Math.min(S.slip + dt * 60, 160); else S.slip = Math.max(0, S.slip - dt * 200); },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#10233d'); const th = P.th * Math.PI / 180; const x0 = 120, y0 = 40, L = 320; const x1 = x0 + L * Math.cos(th), y1 = y0 + L * Math.sin(th);
    K.poly([[0, y0], [x0, y0], [x1, Math.min(y1, 240)], [W, Math.min(y1, 240)], [W, H], [0, H]], '#5a4434');
    const s = S.slip || 0, dx = s * Math.cos(th), dy = s * Math.sin(th);
    K.poly([[x0 + 30 + dx, y0 + 30 * Math.tan(th) + dy], [x0 + 230 + dx, y0 + 230 * Math.tan(th) + dy], [x0 + 230 + dx + 14 * Math.sin(th), y0 + 230 * Math.tan(th) + dy + 22], [x0 + 30 + dx + 14 * Math.sin(th), y0 + 30 * Math.tan(th) + dy + 22]].map(([x, y]) => [x, Math.min(y, 250)]), P.w > 0.6 ? '#7a6a4a' : '#9a7a4a');
    for (let i = 0; i < P.veg / 10; i++) { const xx = x0 + 40 + i * 20 + dx, yy = y0 + (40 + i * 20) * Math.tan(th) + dy; K.line(xx, yy, xx, yy - 16, '#2f7a3a', 3); K.circle(xx, yy - 18, 6, '#3a9a4a'); }
    if (P.w > 0.05) for (let i = 0; i < 20 * P.w; i++) K.line(30 + i * 27 % 500, (i * 37) % 30, 26 + i * 27 % 500, (i * 37) % 30 + 8, '#7cb8ff', 1);
    const f = S.f || fs(P); K.text('FS = ' + K.fmt(f, 2), 20, 230, { al: 'left', b: 1, size: 16, c: f < 1 ? '#ff8a8a' : f < 1.2 ? '#fbb315' : '#5fd36f' });
    K.text(f < 1 ? 'LONGSOR!' : f < 1.2 ? 'kritis' : 'stabil', 20, 250, { al: 'left', c: K.C.mute });
  },
  info(P) { const f = fs(P); return `Air meningkatkan tekanan pori (u) sehingga mengurangi gaya normal efektif dan gesekan. Akar menambah kohesi. Gempa menambah gaya dorong. Saat ini FS = <b>${f.toFixed(2).replace('.', ',')}</b>${f < 1 ? ' → lereng runtuh.' : '.'}`; },
  missions: [{ id: 'm-slide', when: P => fs(P) < 1 }, { id: 'm-safe', when: P => P.th >= 35 && fs(P) >= 1.2 }]
};
SIMCFG['g11-tsu'] = {
  title: 'Perambatan tsunami', sub: 'v = √(g·h) — kedalaman berkurang menuju pantai', w: 560, h: 260, anim: true,
  params: [{ k: 'h0', l: 'Kedalaman laut lepas', min: 500, max: 6000, step: 100, v: 4000, u: 'm', d: 0 }, { k: 'a0', l: 'Tinggi awal gelombang', min: 0.2, max: 3, step: 0.1, v: 1, u: 'm', d: 1 }],
  init(P, S) { S.x = 0; S.tt = 0; S.arr = false; }, reset(P, S) { this.init(P, S); },
  step(P, S, dt) { const d = this.depth(P, S.x); const v = Math.sqrt(9.81 * Math.max(d, 2)); S.v = v; S.x = Math.min(S.x + v * dt * 400, 500000); S.tt = (S.tt || 0) + (S.x < 500000 ? dt * 400 : 0); if (S.x >= 500000) S.arr = true; },
  depth(P, x) { return x < 380000 ? P.h0 : x < 480000 ? P.h0 - (P.h0 - 50) * (x - 380000) / 100000 : 50 - 45 * (x - 480000) / 20000; },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#0d1016'); const X = x => 20 + x / 500000 * 500, Y = d => 110 + d / 6000 * 130;
    K.poly([[20, 110], [520, 110], [520, 240], [20, 240]], '#14385c');
    const pts = []; for (let x = 0; x <= 500000; x += 5000) pts.push([X(x), Y(this.depth(P, x))]); K.poly([...pts, [520, 250], [20, 250]], '#5a4434');
    K.poly([[520, 108], [540, 90], [560, 90], [560, 250], [520, 250]], '#6a8a4a'); K.text('pantai', 540, 84, { size: 10 });
    const d = this.depth(P, S.x || 0), amp = P.a0 * Math.pow(P.h0 / Math.max(d, 5), 0.25); const xc = X(S.x || 0);
    ctx.fillStyle = '#7cb8ff'; ctx.beginPath(); ctx.moveTo(20, 110); for (let px = 20; px <= 520; px += 2) { const g = Math.exp(-Math.pow((px - xc) / 18, 2)); ctx.lineTo(px, 110 - g * amp * 8); } ctx.lineTo(520, 110); ctx.closePath(); ctx.fill();
    K.text(`kedalaman ${K.fmt(d, 0)} m · v = ${K.fmt(Math.sqrt(9.81 * Math.max(d, 2)) * 3.6, 0)} km/jam · tinggi ≈ ${K.fmt(amp, 1)} m`, 20, 20, { al: 'left', b: 1 });
    K.text(`waktu tempuh: ${K.fmt((S.tt || 0) / 60, 0)} menit · jarak ${K.fmt((S.x || 0) / 1000, 0)} km`, 20, 40, { al: 'left', c: K.C.mute });
  },
  info(P, S) { return S.arr ? '🌊 Tsunami tiba! Di dekat pantai gelombang melambat drastis sehingga air “menumpuk” dan tingginya bertambah. Tinggi run-up nyata bisa jauh lebih besar karena bentuk teluk.' : 'Di laut dalam tsunami melaju secepat pesawat jet, tetapi tingginya hanya puluhan cm.'; },
  missions: [{ id: 'm-tsu', when: (P, S) => S.arr }],
  challenge() { const h = [1000, 2500, 4000, 5000][Math.floor(Math.random() * 4)], d = [100, 200, 300, 500][Math.floor(Math.random() * 4)]; const v = Math.sqrt(9.8 * h); const t = d * 1000 / v / 60;
    return { q: `Tsunami terbentuk ${d} km dari pantai di laut dengan kedalaman rata-rata ${h.toLocaleString('id')} m. Perkirakan waktu tibanya (menit), g = 9,8 m/s².`, ans: t, tol: 0.05, unit: 'menit', sol: `v = √(9,8 × ${h}) ≈ ${v.toFixed(0)} m/s; t = ${d * 1000}/${v.toFixed(0)} ≈ ${t.toFixed(1).replace('.', ',')} menit.`, hint: 'Hitung v = √(gh) dalam m/s, lalu t = jarak/v.' }; },
  challengeMission: 'm-tsq'
};
SIMCFG['g11-mass'] = { title: 'Jenis gerakan massa', mission: 'm-mass',
  bins: [{ k: 'creep', l: 'Rayapan' }, { k: 'fall', l: 'Jatuhan' }, { k: 'slide', l: 'Gelinciran translasi' }, { k: 'slump', l: 'Nendatan (slump)' }, { k: 'flow', l: 'Aliran' }, { k: 'sub', l: 'Amblesan' }],
  items: [{ t: 'Tiang listrik dan pohon di lereng perlahan miring selama bertahun-tahun', b: 'creep' }, { t: 'Bongkah batu lepas dari tebing jalan dan jatuh bebas', b: 'fall' },
    { t: 'Massa tanah berotasi pada bidang gelincir lengkung, membentuk tebing tapal kuda di atasnya', b: 'slump' }, { t: 'Lapisan batuan meluncur di atas bidang lapisan lempung yang miring searah lereng', b: 'slide' },
    { t: 'Lumpur bercampur batu mengalir deras di alur sungai setelah hujan lebat', b: 'flow' }, { t: 'Permukaan tanah Jakarta Utara turun ±10 cm/tahun akibat pengambilan air tanah', b: 'sub' },
    { t: 'Tanah Petobo (Palu) mencair dan mengalir saat gempa 2018 (likuefaksi)', b: 'flow', why: 'Likuefaksi membuat tanah berperilaku seperti fluida, lalu mengalir.' }, { t: 'Runtuhnya atap gua karst sehingga muncul lubang (sinkhole) mendadak', b: 'sub' }] };

BANK[ID] = [
{ id:'g11-01', lv:'e', q:'Gerakan massa yang sangat lambat dengan tanda pohon dan tiang menjadi miring disebut ...', opts:['jatuhan','rayapan','slump','aliran debris','amblesan'], ans:1, hints:['Creep.'], why:['Jatuhan cepat.','Benar.','Rotasi pada bidang lengkung.','Cepat.','Vertikal.'] },
{ id:'g11-02', lv:'e', q:'Titik di permukaan Bumi yang tepat di atas sumber gempa disebut ...', opts:['hiposenter','episenter','fokus','seismograf','isoseismal'], ans:1, hints:['Epi = di atas.'], why:['Hiposenter di dalam.','Benar.','Fokus = hiposenter.','Alat pengukur.','Garis intensitas sama.'] },
{ id:'g11-03', lv:'e', q:'Skala yang mengukur intensitas gempa berdasarkan dampak dan kerusakan adalah ...', opts:['Richter','Mw','MMI','VEI','Mohs'], ans:2, hints:['I–XII.'], why:['Magnitudo.','Magnitudo momen.','Benar.','Letusan gunung api.','Kekerasan mineral.'] },
{ id:'g11-04', lv:'m', q:'Air hujan memicu longsor terutama karena ...', opts:['mengurangi berat tanah','meningkatkan tekanan air pori sehingga gesekan efektif berkurang','mendinginkan tanah','menambah kohesi','mengeringkan lempung'], ans:1, hints:['Lihat rumus FS.'], why:['Justru menambah berat.','Benar.','Tidak relevan.','Air jenuh justru mengurangi kohesi semu.','Tidak.'] },
{ id:'g11-05', lv:'m', q:'Kecepatan tsunami di laut dengan kedalaman 4.000 m (g = 10 m/s²) adalah sekitar ...', opts:['20 m/s','63 m/s','200 m/s','400 m/s','2.000 m/s'], ans:2, hints:['v = √(gh).'], why:['Itu untuk kedalaman 40 m.','Itu untuk ±400 m.','Benar. √40.000 = 200 m/s = 720 km/jam.','Tidak.','Tidak.'] },
{ id:'g11-06', lv:'m', q:'Ketika tsunami mendekati pantai yang dangkal, yang terjadi adalah ...', opts:['kecepatan naik, tinggi turun','kecepatan turun, tinggi naik','kecepatan dan tinggi tetap','panjang gelombang bertambah','periode berubah drastis'], ans:1, hints:['Energi “menumpuk”.'], why:['Terbalik.','Benar.','Berubah.','Panjang gelombang memendek.','Periode relatif tetap.'] },
{ id:'g11-07', lv:'m', q:'Likuefaksi paling mungkin terjadi pada ...', opts:['batuan granit','pasir lepas jenuh air yang terguncang gempa','lempung kering','batugamping masif','lava basal'], ans:1, hints:['Butir kehilangan kontak karena tekanan air pori naik.'], why:['Kompak.','Benar.','Tidak jenuh.','Kompak.','Kompak.'] },
{ id:'g11-08', lv:'h', q:'Tsunami Palu 2018 relatif besar padahal gempanya didominasi sesar geser (Palu-Koro). Penjelasan yang paling diterima adalah ...', opts:['sesar geser selalu menimbulkan tsunami besar','longsoran bawah laut di Teluk Palu dan bentuk teluk yang sempit','letusan gunung api bawah laut','meteorit','pasang naik'], ans:1, hints:['Sesar geser hampir tidak memindahkan kolom air secara vertikal.'], why:['Sesar geser umumnya tidak.','Benar.','Tidak ada gunung api aktif di sana.','Tidak.','Tidak cukup.'] },
{ id:'g11-09', lv:'h', q:'Gempa dalam (> 300 km) hanya terjadi di ...', opts:['punggungan tengah samudera','zona subduksi, di sepanjang lempeng yang menunjam (zona Wadati–Benioff)','sesar transform','hotspot','rift benua'], ans:1, hints:['Butuh batuan dingin dan rapuh pada kedalaman besar.'], why:['Dangkal.','Benar.','Dangkal.','Umumnya dangkal-vulkanik.','Dangkal.'] }
];
GUIDE[ID] = [
 { k:['longsor','gerakan massa','creep','slump','jatuhan','aliran'], a:'Jenis: rayapan, jatuhan, robohan, gelinciran (translasi), nendatan (slump, rotasi), aliran (lumpur/debris/lahar), amblesan.', alt:'Slump seperti kursi yang melorot ke belakang; slide seperti buku yang tergelincir di meja miring.' },
 { k:['faktor keamanan','fs','stabil','lereng'], a:'FS = penahan/pendorong. Air (tekanan pori) menurunkan FS; akar/drainase menaikkan; gempa menambah gaya pendorong. FS < 1 = longsor.', alt:'Seperti istana pasir: pasir lembap kuat, tetapi pasir yang terlalu basah langsung runtuh.' },
 { k:['gempa','episenter','hiposenter','elastic rebound'], a:'Gempa = pelepasan energi saat sesar bergeser (elastic rebound). Hiposenter di dalam, episenter di permukaan. Dangkal < 70 km paling merusak.', alt:'Seperti penggaris plastik yang dibengkokkan pelan-pelan lalu patah dan bergetar.' },
 { k:['magnitudo','intensitas','mmi','richter'], a:'Magnitudo = energi (satu nilai per gempa, Richter/Mw). Intensitas = dampak di suatu lokasi (MMI I–XII, berbeda tiap tempat).', alt:'Magnitudo = watt lampu; intensitas = seberapa terang lampu itu terlihat dari tempatmu.' },
 { k:['tsunami','kecepatan','gelombang','surut'], a:'v = √(gh). Laut dalam: cepat (700+ km/jam), rendah. Dekat pantai: melambat, meninggi. Tanda: gempa kuat/lama, air surut mendadak.', alt:'Seperti antrean mobil di jalan tol yang mendadak menyempit: mobil melambat dan menumpuk.' },
 { k:['mitigasi','evakuasi','peringatan','20-20-20'], a:'Mitigasi struktural (bangunan tahan gempa, tanggul, sabo dam) & non-struktural (peta rawan, edukasi, EWS). Tsunami: 20 detik → 20 menit → 20 m.', alt:'“Bila bumi bergoyang lama, larilah ke tempat tinggi, jangan menunggu sirene.”' },
 { k:['likuefaksi','palu'], a:'Likuefaksi: pasir lepas jenuh air kehilangan kekuatan saat diguncang sehingga berperilaku seperti cairan (Petobo, Balaroa, Palu 2018).', alt:'Seperti pasir pantai basah yang “menelan” kakimu saat kamu menggoyangkannya.' }
];
OSKEXP[25] = { hints:['Apa ciri khas batas konvergen: relief dan kegempaannya?'], why:['Vegetasi dan curah hujan tidak khas batas konvergen.','Tidak khas.','Benar. Pegunungan curam hasil kompresi + gempa sebagai pemicu.','Sedimen kering tidak khas batas konvergen.','Kekar intensif memang membantu, tetapi bukan alasan utama yang khas konvergen.'] };
})();
