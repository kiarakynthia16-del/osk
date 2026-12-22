/* Chapter g13 – Hidrogeologi. Sumber: Diktat Bagian 1 Bab 13 (+ porositas/permeabilitas, Darcy, artesis, intrusi air laut; di luar diktat). */
(function () {
const ID = 'g13';
CONTENT[ID] = {
  intro: 'Air yang kamu minum dari sumur mungkin turun sebagai hujan puluhan tahun lalu, lalu merayap pelan menembus pasir dan kerikil. Hidrogeologi mempelajari di mana air tanah tersimpan, bagaimana ia mengalir, dan mengapa Jakarta terus amblas.',
  oskNote: 'Di OSK 2025 ada 2 soal: arah aliran air tanah (no. 23) dan sifat lapisan lempung (no. 24). Membedakan porositas vs permeabilitas serta jenis akuifer adalah pertanyaan wajib; di OSP ditambah hukum Darcy.',
  sections: [
  { id: 's1', title: '1. Porositas vs permeabilitas', xp: 20, html: `
<div class="two-col"><div class="card-in"><h4>Porositas (n)</h4><p>Persentase volume rongga terhadap volume total batuan → kemampuan <b>menyimpan</b> air. Lempung justru porositasnya tinggi (40–70%), tetapi pori-porinya sangat kecil.</p></div>
<div class="card-in"><h4>Permeabilitas (k)</h4><p>Kemampuan <b>meloloskan/mengalirkan</b> fluida, tergantung ukuran & keterhubungan pori. Kerikil & pasir: tinggi. Lempung: sangat rendah (air terikat kuat di permukaan butir).</p></div></div>
<table class="tbl"><tr><th>Material</th><th>Porositas</th><th>Permeabilitas</th></tr>
<tr><td>Kerikil</td><td>25–40%</td><td>sangat tinggi</td></tr><tr><td>Pasir</td><td>25–50%</td><td>tinggi</td></tr><tr><td>Lempung</td><td>40–70%</td><td><b>sangat rendah</b></td></tr>
<tr><td>Batugamping berkarst/basal berkekar</td><td>bervariasi</td><td>tinggi (rekahan)</td></tr><tr><td>Granit tak berkekar</td><td>&lt; 1%</td><td>sangat rendah</td></tr></table>
<div class="callout gold">🎯 <b>OSK 2025 no. 24</b>: lapisan kaya lempung mencegah air masuk ke bawah karena <b>sangat berpori tetapi tidak terlalu permeabel</b>. Jebakan: “tidak berpori” salah, karena lempung berporositas tinggi.</div>
<p><b>Specific yield</b> = air yang bisa keluar karena gravitasi; <b>specific retention</b> = air yang tertahan (tinggi pada lempung). n = S<sub>y</sub> + S<sub>r</sub>.</p>`},
  { id: 's2', title: '2. Zona air tanah & jenis akuifer', xp: 25, html: `
<p>Dari atas: <b>zona aerasi/tak jenuh</b> (vadose; pori berisi udara + air) → <b>muka air tanah (water table)</b> → <b>zona jenuh</b> (semua pori terisi air = air tanah). Tepat di atas water table ada <i>capillary fringe</i>.</p>
<table class="tbl"><tr><th>Lapisan</th><th>Menyimpan?</th><th>Mengalirkan?</th><th>Contoh</th></tr>
<tr><td><b>Akuifer</b></td><td>ya</td><td>ya (banyak)</td><td>pasir, kerikil, batugamping berkarst</td></tr>
<tr><td><b>Akuitard</b></td><td>ya</td><td>terbatas (semi-permeabel)</td><td>lanau, pasir lempungan</td></tr>
<tr><td><b>Akuiklud</b></td><td>ya</td><td>tidak berarti</td><td>lempung, serpih</td></tr>
<tr><td><b>Akuifug</b></td><td>tidak</td><td>tidak</td><td>granit/kuarsit masif tak berkekar</td></tr></table>
<ul><li><b>Akuifer bebas (unconfined)</b>: batas atasnya water table; diisi langsung dari permukaan; rawan tercemar.</li>
<li><b>Akuifer tertekan (confined)</b>: diapit dua lapisan kedap; air bertekanan. Tinggi muka air di sumur naik ke <b>permukaan pisometrik</b>. Jika permukaan pisometrik di atas tanah → <b>sumur artesis mengalir sendiri</b>.</li>
<li><b>Akuifer menggantung (perched)</b>: di atas lensa lempung tak menerus, di atas water table utama.</li>
<li><b>Akuifer bocor (leaky)</b>: dibatasi lapisan semi-permeabel (akuitard).</li></ul>
<div data-sim="lab" data-cfg="g13-aq"></div>`},
  { id: 's3', title: '3. Aliran air tanah: hukum Darcy', xp: 25, html: `
<p>Air tanah mengalir dari <b>tinggi hidrolik (head) tinggi ke head rendah</b>. Head = elevasi + tekanan/(ρg). Biasanya mengikuti topografi (dari bukit ke lembah/sungai), tetapi yang menentukan adalah head, bukan semata ketinggian tanah.</p>
<div class="formula">Q = K · A · (Δh / L) &nbsp;·&nbsp; v<sub>Darcy</sub> = K·i &nbsp;·&nbsp; kecepatan rata-rata nyata v = K·i / n<sub>e</sub></div>
<p>K = konduktivitas hidrolik (m/hari), i = Δh/L = gradien hidrolik. Pasir: K ≈ 1–100 m/hari, lempung: 10⁻⁷–10⁻⁴ m/hari, sehingga air tanah bergerak sangat lambat (cm–m per hari) dibanding air sungai.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 23</b>: air tanah mengalir dari <b>tekanan hidrolik (head) tinggi ke rendah</b>. Bukan dari dataran rendah ke tinggi, bukan dari zona jenuh ke aerasi, dan tidak menuju akuifug (yang tidak bisa dialiri).</div>
<p><b>Daerah resapan (recharge)</b>: hulu, lereng gunung api, tempat air hujan meresap; <b>daerah luahan (discharge)</b>: mata air, sungai, danau, laut. Mata air muncul di tempat water table memotong permukaan, misalnya pada kontak akuifer–akuiklud, sesar, atau kaki gunung api (<i>spring belt</i>).</p>
<div data-sim="lab" data-cfg="g13-well"></div>`},
  { id: 's4', title: '4. Masalah air tanah', xp: 15, html: `
<ul><li><b>Kerucut depresi (cone of depression)</b>: pemompaan menurunkan water table di sekitar sumur. Banyak sumur → water table regional turun.</li>
<li><b>Amblesan tanah</b>: pengambilan air tanah tertekan membuat lempung terkompaksi (Jakarta Utara hingga 10–25 cm/tahun, Semarang, Pekalongan), sehingga banjir rob meluas.</li>
<li><b>Intrusi air laut</b>: di pantai, air tawar “mengapung” di atas air asin (ρ lebih kecil). Menurut pendekatan <b>Ghyben–Herzberg</b>, z ≈ 40·h (setiap 1 m water table di atas muka laut menahan ±40 m air tawar di bawah muka laut). Turunnya h 1 m → bidang air asin naik ±40 m.</li>
<li><b>Pencemaran</b>: septic tank, sampah, pupuk; paling rawan akuifer bebas dangkal.</li></ul>
<div data-sim="sort" data-cfg="g13-layer"></div>
<ul class="summary"><li>Porositas = simpan; permeabilitas = alir. Lempung: porositas tinggi, permeabilitas rendah.</li><li>Akuifer, akuitard, akuiklud, akuifug.</li><li>Air tanah mengalir dari head tinggi ke rendah; Q = KA·Δh/L.</li><li>Ghyben–Herzberg: z ≈ 40h.</li></ul>`}
  ],
  missions: [
    { id: 'm-art', text: 'Buat sumur artesis yang mengalir sendiri', xp: 15 },
    { id: 'm-dry', text: 'Pompa sampai sumur dangkal tetangga kering', xp: 15 },
    { id: 'm-darcy', text: 'Hitung debit Darcy dengan benar', xp: 20 },
    { id: 'm-layer', text: 'Skor ≥ 80% di permainan jenis lapisan', xp: 15 }
  ]
};
SIMCFG['g13-aq'] = {
  title: 'Penampang akuifer', sub: 'Akuifer bebas di atas, akuifer tertekan di bawah', w: 560, h: 290,
  params: [{ k: 'rh', l: 'Ketinggian daerah resapan', min: 0, max: 80, step: 2, v: 0, u: 'px', d: 0 }, { k: 'wx', l: 'Posisi sumur', min: 150, max: 520, step: 5, v: 420, u: '', d: 0 }],
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#10233d'); const gnd = x => 90 - 50 * Math.exp(-Math.pow(x / 90, 2)) + 0 * x; const ql = x => 150 + 0.12 * x, qb = x => 190 + 0.12 * x;
    // tanah
    const top = []; for (let x = 0; x <= W; x += 10) top.push([x, gnd(x)]); K.poly([...top, [W, H], [0, H]], '#8a6a4a');
    // akuifer tertekan & lapisan kedap
    const band = (f1, f2, c) => { const a = [], b = []; for (let x = 0; x <= W; x += 10) { a.push([x, f1(x)]); b.unshift([x, f2(x)]); } K.poly([...a, ...b], c); };
    band(x => ql(x) - 22, ql, '#5a4a5a'); band(ql, qb, '#d8c39a'); band(qb, x => qb(x) + 25, '#5a4a5a');
    K.text('akuiklud (lempung)', 300, ql(300) - 8, { size: 10 }); K.text('akuifer tertekan (pasir)', 300, ql(300) + 24, { size: 10, c: '#111' });
    // water table akuifer bebas
    const wt = x => gnd(x) + 18 + x * 0.03; ctx.setLineDash([6, 4]); K.line(0, wt(0), W, wt(W), '#7cb8ff', 2); ctx.setLineDash([]); K.text('muka air tanah bebas', 470, wt(470) + 12, { size: 10, c: '#7cb8ff' });
    // permukaan pisometrik
    const pz0 = gnd(0) - P.rh * 0.6 + 20; const pz = x => pz0 + (x / W) * 40; K.line(0, pz(0), W, pz(W), '#f5c542', 2, [3, 3]); K.text('permukaan pisometrik', 120, pz(120) - 6, { size: 10, c: '#f5c542' });
    // sumur
    const x = P.wx; K.rect(x - 4, gnd(x) - 10, 8, qb(x) - gnd(x) + 10, '#ccc'); const flow = pz(x) < gnd(x) - 2; S.flow = flow;
    K.rect(x - 2, Math.max(pz(x), gnd(x) - 40), 4, qb(x) - Math.max(pz(x), gnd(x) - 40), '#338ced');
    if (flow) { for (let i = 0; i < 6; i++) K.circle(x + (i - 2.5) * 5, gnd(x) - 14 - (i % 3) * 6, 3, '#7cb8ff'); K.text('💦 mengalir sendiri!', x, gnd(x) - 36, { b: 1 }); }
    K.text('resapan ↓', 40, 20, { size: 10 }); K.arrow(60, 28, 60, 44, '#7cb8ff');
  },
  info(P, S) { return S.flow ? 'Permukaan pisometrik berada <b>di atas</b> permukaan tanah di lokasi sumur → <b>sumur artesis mengalir</b> (flowing artesian).' : 'Air naik di pipa sampai permukaan pisometrik, tetapi belum melewati permukaan tanah (artesis tidak mengalir). Coba naikkan daerah resapan atau pindahkan sumur ke dataran rendah.'; },
  missions: [{ id: 'm-art', when: (P, S) => S.flow }]
};
SIMCFG['g13-well'] = {
  title: 'Kerucut depresi', sub: 'Pemompaan sumur dalam vs sumur dangkal tetangga', w: 560, h: 260,
  params: [{ k: 'q', l: 'Laju pemompaan', min: 0, max: 100, step: 5, v: 20, u: 'L/s', d: 0 }, { k: 'K', l: 'Konduktivitas akuifer K', min: 1, max: 50, step: 1, v: 10, u: 'm/hari', d: 0 }],
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#10233d'); K.rect(0, 50, W, H - 50, '#c9a36b'); K.rect(0, 230, W, 30, '#5a4a5a');
    const wx = 280, wt0 = 100; const s = P.q / P.K * 6; // drawdown px
    const wt = x => Math.min(226, wt0 + s * Math.exp(-Math.abs(x - wx) / (40 + P.K * 3)));
    const pts = []; for (let x = 0; x <= W; x += 4) pts.push([x, wt(x)]); K.poly([...pts, [W, 230], [0, 230]], 'rgba(51,140,237,0.45)');
    ctx.strokeStyle = '#7cb8ff'; ctx.lineWidth = 2; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    K.rect(wx - 5, 40, 10, 190, '#ddd'); K.text('sumur pompa', wx, 34, { size: 10 });
    const nx = 380, ndepth = 150; K.rect(nx - 4, 40, 8, ndepth - 40, '#aaa'); const dry = wt(nx) > ndepth; S.dry = dry; K.text(dry ? 'sumur tetangga KERING' : 'sumur dangkal tetangga', nx + 60, 34, { size: 10, c: dry ? '#ff8a8a' : K.C.text });
    K.line(nx - 10, ndepth, nx + 10, ndepth, '#fff', 2);
    K.text('kerucut depresi', wx - 120, wt(wx - 60) + 14, { size: 10, c: '#7cb8ff' });
  },
  info(P, S) { return `Makin besar pemompaan dan makin kecil K, kerucut depresi makin dalam. Akuifer ber-K kecil tidak cepat terisi kembali. ${S.dry ? '<b class="bad">Sumur dangkal tetangga kini di atas muka air tanah, sehingga kering.</b> Inilah konflik air tanah di kota besar.' : ''}`; },
  missions: [{ id: 'm-dry', when: (P, S) => S.dry }],
  challenge() { const K = [5, 10, 20, 40][Math.floor(Math.random() * 4)], A = [20, 50, 100][Math.floor(Math.random() * 3)], dh = [2, 4, 5, 8][Math.floor(Math.random() * 4)], L = [100, 200, 400, 500][Math.floor(Math.random() * 4)]; const Q = K * A * dh / L;
    return { q: `Akuifer dengan K = ${K} m/hari, luas penampang ${A} m², beda head ${dh} m sepanjang ${L} m. Berapa debit Q (m³/hari)?`, ans: Q, unit: 'm³/hari', sol: `Q = K·A·Δh/L = ${K}·${A}·${dh}/${L} = ${String(+Q.toFixed(2)).replace('.', ',')} m³/hari.`, hint: 'Gradien hidrolik i = Δh/L.' }; },
  challengeMission: 'm-darcy'
};
SIMCFG['g13-layer'] = { title: 'Akuifer, akuitard, akuiklud, atau akuifug?', mission: 'm-layer',
  bins: [{ k: 'aq', l: 'Akuifer' }, { k: 'at', l: 'Akuitard' }, { k: 'ak', l: 'Akuiklud' }, { k: 'af', l: 'Akuifug' }],
  items: [{ t: 'Pasir kasar lepas jenuh air', b: 'aq' }, { t: 'Kerikil sungai purba', b: 'aq' }, { t: 'Batugamping berkarst dengan gua & rekahan', b: 'aq' }, { t: 'Lempung tebal', b: 'ak', why: 'Menyimpan banyak air tetapi hampir tidak mengalirkannya.' },
    { t: 'Serpih', b: 'ak' }, { t: 'Lanau pasiran (semi-permeabel)', b: 'at' }, { t: 'Granit masif tak berkekar', b: 'af', why: 'Hampir tanpa pori, sehingga tidak menyimpan maupun mengalirkan air.' }, { t: 'Kuarsit masif', b: 'af' }, { t: 'Basal berkekar kolom', b: 'aq', why: 'Rekahan memberi permeabilitas sekunder.' }, { t: 'Pasir lempungan', b: 'at' }] };

BANK[ID] = [
{ id:'g13-01', lv:'e', q:'Kemampuan batuan untuk meloloskan air disebut ...', opts:['porositas','permeabilitas','kapilaritas','densitas','salinitas'], ans:1, hints:['Lolos = alir.'], why:['Porositas = menyimpan.','Benar.','Gaya naik air di pori kecil.','Massa jenis.','Kadar garam.'] },
{ id:'g13-02', lv:'e', q:'Lapisan yang dapat menyimpan dan mengalirkan air tanah dalam jumlah besar disebut ...', opts:['akuifer','akuiklud','akuifug','akuitard','zona aerasi'], ans:0, hints:['Pasir, kerikil.'], why:['Benar.','Menyimpan tetapi tidak mengalirkan.','Tidak keduanya.','Mengalirkan terbatas.','Bukan lapisan, melainkan zona tak jenuh.'] },
{ id:'g13-03', lv:'e', q:'Batas atas zona jenuh air disebut ...', opts:['permukaan pisometrik','muka air tanah (water table)','zona vadose','capillary fringe','akuiklud'], ans:1, hints:['Batas atas akuifer bebas.'], why:['Untuk akuifer tertekan.','Benar.','Zona di atasnya.','Lapisan tipis tepat di atasnya.','Lapisan kedap.'] },
{ id:'g13-04', lv:'m', q:'Sumur artesis yang airnya memancar sendiri terjadi jika ...', opts:['sumur menembus akuifer bebas','permukaan pisometrik akuifer tertekan berada di atas permukaan tanah','water table sangat dalam','sumur di puncak bukit','akuifer tanpa lapisan kedap'], ans:1, hints:['Akuifer tertekan.'], why:['Akuifer bebas tidak bertekanan.','Benar.','Tidak.','Biasanya di dataran rendah.','Butuh lapisan kedap.'] },
{ id:'g13-05', lv:'m', q:'Air tanah di suatu akuifer pasir (K = 20 m/hari) memiliki gradien hidrolik 0,01. Kecepatan Darcy-nya adalah ...', opts:['0,02 m/hari','0,2 m/hari','2 m/hari','20 m/hari','200 m/hari'], ans:1, hints:['v = K·i.'], why:['Tidak.','Benar.','Tidak.','Itu K.','Tidak.'] },
{ id:'g13-06', lv:'m', q:'Lempung memiliki porositas lebih besar daripada pasir, tetapi permeabilitasnya jauh lebih kecil karena ...', opts:['butirnya lebih besar','pori-porinya sangat kecil dan air terikat kuat pada permukaan butir','lempung tidak berpori','lempung selalu kering','lempung mengandung kuarsa'], ans:1, hints:['Ukuran pori.'], why:['Butir lempung justru sangat halus.','Benar.','Lempung sangat berpori.','Tidak.','Tidak relevan.'] },
{ id:'g13-07', lv:'h', q:'Menurut Ghyben–Herzberg, jika muka air tanah tawar di pulau kecil berada 0,5 m di atas muka laut, kedalaman batas air tawar–asin di bawah muka laut sekitar ...', opts:['0,5 m','2 m','20 m','40 m','200 m'], ans:2, hints:['z ≈ 40·h.'], why:['Tidak.','Tidak.','Benar.','Itu untuk h = 1 m.','Tidak.'] },
{ id:'g13-08', lv:'h', q:'Penyebab utama amblesan tanah di Jakarta Utara adalah ...', opts:['gempa bumi','pengambilan air tanah berlebih yang memampatkan lapisan lempung','pelarutan batugamping','aktivitas gunung api','pasang surut'], ans:1, hints:['Konsolidasi.'], why:['Tidak dominan.','Benar.','Bukan daerah karst.','Tidak ada.','Tidak.'] },
{ id:'g13-09', lv:'h', q:'Di suatu lereng, sumur A (elevasi tanah 120 m) muka airnya di 100 m, sumur B (elevasi tanah 90 m) muka airnya di 105 m. Arah aliran air tanah adalah ...', opts:['A ke B, karena tanah A lebih tinggi','B ke A, karena head B lebih tinggi','tidak mengalir','A ke B, karena sumur A lebih dalam','tidak dapat ditentukan'], ans:1, hints:['Bandingkan head (muka air), bukan elevasi tanah.'], why:['Jebakan topografi.','Benar.','Ada beda head.','Kedalaman sumur tidak relevan.','Dapat ditentukan.'] }
];
GUIDE[ID] = [
 { k:['porositas','permeabilitas','pori'], a:'Porositas = persen rongga (menyimpan). Permeabilitas = kemampuan meloloskan. Lempung: porositas tinggi, permeabilitas rendah; pasir/kerikil: keduanya tinggi.', alt:'Spons punya banyak lubang (porositas), tetapi kalau lubangnya tidak tersambung, air tidak bisa lewat (permeabilitas rendah).' },
 { k:['akuifer','akuiklud','akuitard','akuifug'], a:'Akuifer: simpan + alir. Akuitard: simpan, alir terbatas. Akuiklud: simpan, tidak alir. Akuifug: tidak keduanya.', alt:'Akui-FUG = “fugitive”: air lari menjauh, tidak mau masuk sama sekali.' },
 { k:['bebas','tertekan','artesis','pisometrik','perched','menggantung'], a:'Akuifer bebas: dibatasi water table. Tertekan: diapit lapisan kedap, bertekanan; permukaan pisometrik di atas tanah → artesis mengalir. Menggantung: di atas lensa lempung.', alt:'Akuifer tertekan seperti selang air yang ujungnya di bukit: air memancar di ujung bawah.' },
 { k:['aliran','darcy','head','gradien hidrolik'], a:'Air tanah mengalir dari head tinggi ke rendah. Q = K·A·Δh/L; v = K·i/n_e.', alt:'Seperti bola yang menggelinding dari bukit energi tinggi ke lembah energi rendah, dan yang dihitung adalah head, bukan ketinggian tanah.' },
 { k:['intrusi','air laut','ghyben','herzberg'], a:'Ghyben–Herzberg: z ≈ 40h. Pompa berlebih di pantai → h turun → bidang air asin naik 40× lebih banyak.', alt:'Air tawar “mengapung” di atas air asin seperti minyak di atas air.' },
 { k:['amblesan','kerucut depresi','pemompaan'], a:'Pemompaan → kerucut depresi; berlebih → water table regional turun, lempung terkompaksi → amblesan (Jakarta, Semarang).', alt:'Seperti spons basah yang diperas: volumenya menyusut.' }
];
OSKEXP[23] = { hints:['Apa yang “mendorong” air tanah: ketinggian tanah, porositas, atau energi (head)?'], why:['Keliru: air tidak mengalir naik melawan energi.','Air bergerak ke bawah dari aerasi ke jenuh, bukan sebaliknya.','Akuifug tidak dapat dialiri air.','Aliran ditentukan head dan permeabilitas, bukan porositas.','Benar. Air tanah mengalir dari head (tekanan hidrolik) tinggi ke rendah.'] };
OSKEXP[24] = { hints:['Lempung menyimpan banyak air atau sedikit?','Bisakah air itu mengalir keluar?'], why:['Lempung justru sangat berpori.','Kalau sangat permeabel, air akan lolos.','Benar. Porositas tinggi tetapi pori sangat kecil sehingga permeabilitas rendah.','Terbalik.','Lempung sangat berpori.'] };
})();
