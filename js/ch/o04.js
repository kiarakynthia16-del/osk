/* Chapter o04 – Lingkungan Laut. Sumber: Diktat Bagian 4 Bab 4 (+ morfologi pantai, tipe terumbu & teori Darwin; di luar diktat). */
(function () {
const ID = 'o04';
const MUTE = '#8b95a5';
CONTENT[ID] = {
  intro: 'Laut bukan satu habitat, melainkan puluhan “negara” dengan iklimnya sendiri: dari pantai yang dua kali sehari kering, sampai palung gelap bertekanan 1.000 atm. Di chapter ini kamu memetakan zona-zona laut dan membaca bentuk pantai.',
  oskNote: 'OSK 2025 memuat 4 soal di sini (no. 26 pantai emergence, 27 spit bar, 44 terumbu karang, 49 jenis sedimen laut). Batas kedalaman zona pelagis/bentik adalah hafalan wajib untuk OSP.',
  sections: [
  { id: 's1', title: '1. Laut sebagai lingkungan hidup', xp: 20, html: `
<table class="tbl"><tr><th>Parameter</th><th>Kisaran</th></tr>
<tr><td>Suhu</td><td>−2 °C sampai 40 °C (dasar laut dalam ±1,6 °C)</td></tr>
<tr><td>Salinitas</td><td>≈ 0 di estuari sampai ±40‰ di Laut Merah; samudera terbuka 33–37‰</td></tr>
<tr><td>Tekanan</td><td>1 atm di permukaan, bertambah <b>1 atm tiap 10 m</b> (&gt; 1.000 atm di palung terdalam)</td></tr>
<tr><td>Cahaya</td><td>dapat terdeteksi sampai ±1.000 m</td></tr>
<tr><td>Oksigen</td><td>aerob sampai anaerob</td></tr></table>
<div class="formula">P (atm) ≈ 1 + d/10 &nbsp;(d dalam meter)</div>
<p>Sirkulasi laut penting secara biologis karena (1) membawa O₂ dari permukaan ke dalam, (2) membawa nutrien dari dalam ke permukaan, (3) menyebarkan telur, larva, dan bahan buangan. Kriteria batas zona: salinitas, kedalaman, penetrasi cahaya, suhu; yang paling umum dipakai adalah <b>kedalaman</b>.</p>`},
  { id: 's2', title: '2. Zona pelagis & bentik', xp: 40, html: `
<p>Lingkungan <b>pelagis</b> = kolom air; lingkungan <b>bentik</b> = dasar laut.</p>
<div class="two-col"><div class="card-in"><b>Pelagis (berdasar posisi)</b><br><b>Neritik</b>: air di atas paparan benua (≤ 200 m)<br><b>Oseanik</b>: di atas lereng sampai cekungan (&gt; 200 m):<br>• Epipelagis 0–200 m<br>• Mesopelagis 200–700/1.000 m<br>• Batipelagis 700/1.000–2.000/4.000 m<br>• Abisalpelagis 2.000/4.000–6.000 m<br>• Hadalpelagis &gt; 6.000 m</div>
<div class="card-in"><b>Bentik</b><br><b>Litoral</b> (paparan, ≤ 200 m):<br>• Supralitoral: di atas pasang tertinggi<br>• Eulitoral: antara pasang tinggi & surut rendah (intertidal)<br>• Sublitoral: surut rendah sampai 200 m<br><b>Laut dalam</b>:<br>• Batial 200–2.000/4.000 m<br>• Abisal 2.000/4.000–6.000 m<br>• Hadal &gt; 6.000 m</div></div>
<p><b>Berdasar cahaya</b>: <b>eufotik</b> (sampai 1% cahaya, ±200 m), <b>disfotik</b> (200–1.000 m), <b>afotik</b> (tanpa cahaya; mencakup batipelagis ke bawah).</p>
<div data-sim="lab" data-cfg="o04-zone"></div>`},
  { id: 's3', title: '3. Karakteristik tiap lingkungan', xp: 35, html: `
<ul>
<li><b>Supralitoral</b>: lebih banyak kering; basah oleh cipratan ombak dan badai; permukaan sangat kasar.</li>
<li><b>Eulitoral</b> (zona pasang surut): periodik tersingkap; lebarnya bergantung pada kisaran pasut dan kemiringan; organisme harus tahan hantaman ombak dan kekeringan, tetapi jumlahnya sangat banyak.</li>
<li><b>Sublitoral</b>: batas bawah = kedalaman maksimum alga dapat hidup (≈ batas bawah eufotik dan tepi paparan); terbentuk delta, terumbu, alur bawah laut. Dari eulitoral ke sublitoral, tumbuhan berkurang dan hewan bertambah.</li>
<li><b>Laut dalam</b>: seragam (musim hampir tak berpengaruh), suhu turun perlahan, S konstan; makanan berasal dari material organik yang “jatuh” dari atas (marine snow). Zona hadal: &lt; 1 °C, ±600 atm (diktat), jumlah hewan ±1/10 zona abisal.</li>
<li><b>Neritik</b>: keanekaragaman tinggi bila ada air tawar dari sungai; organisme tahan kisaran salinitas lebar; nutrien dari upwelling dan sungai. <b>Lebih produktif</b> daripada zona eufotik oseanik.</li>
<li><b>Oseanik eufotik</b>: S konstan; perubahan suhu terbesar di termoklin; nutrien rendah di permukaan. <b>Disfotik</b>: &lt; 1% cahaya, batas bawah = oksigen minimum; bakteri mengurai plankton mati menjadi nutrien. <b>Afotik</b>: sangat dingin, tekanan tinggi, gelap.</li>
<li><b>Hidrotermal laut dalam</b>: dekat lubang suhu hingga ±400 °C, pH ±2,8, kaya H₂S dan metana; produsen primernya <b>bakteri kemosintetik</b> (mengoksidasi H₂S), bukan fotosintesis. Sangat produktif.</li>
<li><b>Estuari</b>: transisi sungai–laut berbentuk mirip teluk; salinitas sangat bervariasi (&lt; 5‰ sampai salinitas laut); arus kompleks (pasut + sungai + Coriolis); nutrien dari sungai + cahaya → <b>sangat subur</b>.</li></ul>
<div data-sim="sort" data-cfg="o04-env"></div>`},
  { id: 's4', title: '4. Pantai & morfologi pesisir', xp: 35, html: `
<p class="mute">Bagian ini di luar diktat, tetapi muncul di OSK 2025 (no. 26 & 27).</p>
<p>Pantai dibentuk interaksi <b>proses darat</b> (batuan dasar, sungai) dan <b>proses laut</b> (gelombang, arus, pasut).</p>
<table class="tbl"><tr><th>Klasifikasi</th><th>Ciri</th><th>Contoh</th></tr>
<tr><td><b>Pantai tenggelam</b> (submergence)</td><td>muka laut naik / daratan turun; lembah tergenang; garis pantai berlekuk</td><td><b>Ria</b> (lembah sungai tergenang), <b>fjord</b> (lembah gletser tergenang), estuari</td></tr>
<tr><td><b>Pantai timbul</b> (emergence)</td><td>daratan naik / sedimentasi kuat; garis pantai lurus dan <b>maju ke laut</b></td><td>teras pantai terangkat; pantai lumpur bermangrove yang terus bertambah (pantai utara Jawa, timur Sumatra)</td></tr>
<tr><td>Pantai tebing (cliff)</td><td>batuan keras dihantam gelombang; abrasi; gua & tanjung</td><td>selatan Jawa</td></tr></table>
<div class="callout gold">🎯 <b>OSK 2025 no. 26</b>: pantai lumpur (lempung-lanau), vegetasi mangrove/nipah, garis pantai <b>selalu maju ke laut</b> → <b>pantai emergence</b> (kunci C).</div>
<p><b>Bentukan endapan oleh arus sepanjang pantai (longshore)</b>:</p>
<ul><li><b>Spit</b>: gosong pasir yang menempel di daratan dan <b>menjulur ke laut</b>, sering menutup sebagian muara.</li><li><b>Tombolo</b>: gosong yang menghubungkan pulau dengan daratan.</li><li><b>Barrier bar / barrier island</b>: gosong sejajar pantai yang memisahkan <b>laguna</b> dari laut.</li><li><b>Beting gisik (beach ridge)</b>: punggungan pasir sejajar pantai.</li></ul>
<div class="callout gold">🎯 <b>OSK 2025 no. 27</b>: gosong pasir dari arus longshore yang memanjang dari garis pantai ke laut dan menutup sebagian muara = <b>spit bar</b>.</div>
<div data-sim="sort" data-cfg="o04-coast"></div>`},
  { id: 's5', title: '5. Terumbu karang & sedimen karbonat', xp: 30, html: `
<p><b>Terumbu karang</b> adalah endapan karbonat (CaCO₃) hasil akumulasi kerangka koloni hewan karang (yang bersimbiosis dengan alga zooxanthellae) dan organisme berkapur lain, sering membentuk struktur seperti <b>punggungan bukit</b>. Batuannya kelak menjadi <b>batugamping terumbu</b>.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 44</b>: akumulasi tubuh koloni organisme bercangkang karbonat yang berbentuk punggungan = <b>terumbu karang</b>. Batugamping adalah batuannya secara umum; mutiara bukan endapan; rijang dan tanah diatom bersifat silika.</div>
<p><b>Tipe terumbu</b> (Darwin, teori penurunan/subsidence): <b>terumbu tepi</b> (fringing) → <b>terumbu penghalang</b> (barrier) dengan laguna → <b>atol</b> (cincin terumbu tanpa pulau di tengah). Jika penurunan lebih cepat daripada pertumbuhan karang, terumbu mati tenggelam.</p>
<div data-sim="order" data-cfg="o04-reef"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 49</b>: sedimen laut berdasar sumber: lithogenous, biogenous, hydrogenous, cosmogenous (dan vulkanogenik). “<b>Homogenous</b>” bukan jenis sedimen.</div>
<ul class="summary"><li>Tekanan naik 1 atm tiap 10 m.</li><li>Pelagis: neritik / oseanik (epi 200, meso 1.000, bati 4.000, abisal 6.000, hadal). Bentik: supra-, eu-, sub-litoral, batial, abisal, hadal.</li><li>Eufotik ±200 m, disfotik sampai 1.000 m, afotik di bawahnya.</li><li>Hidrotermal: kemosintesis. Estuari: salinitas bervariasi, sangat subur.</li><li>Pantai emergence maju ke laut; ria & fjord = submergence; spit menjulur dari pantai.</li><li>Terumbu tepi → penghalang → atol (Darwin).</li></ul>`}
  ],
  missions: [
    { id: 'm-zone', text: 'Klik 6 zona laut yang berbeda', xp: 15 },
    { id: 'm-hadal', text: 'Temukan zona hadal', xp: 10 },
    { id: 'm-pres', text: 'Selesaikan tantangan tekanan / zona', xp: 10 },
    { id: 'm-env', text: 'Skor ≥ 80% di permainan karakter lingkungan', xp: 15 },
    { id: 'm-coast', text: 'Skor ≥ 80% di permainan morfologi pantai', xp: 15 },
    { id: 'm-reef', text: 'Urutkan evolusi terumbu Darwin', xp: 10 }
  ]
};

function depthAt(x) { // km → m
  if (x < 150) return 5 + x / 150 * 195;
  if (x < 300) return 200 + (x - 150) / 150 * 3800;
  if (x < 750) return 4000 + (x - 300) / 450 * 1300;
  if (x < 850) return 5300 + (x - 750) / 100 * 5200;
  return 10500 - (x - 850) / 150 * 5000;
}
const YD = d => 40 + 250 * Math.sqrt(Math.max(0, d) / 11000), DY = y => 11000 * ((y - 40) / 250) ** 2, XK = px => (px - 40) / 520 * 1000, KX = x => 40 + x * 0.52;
function zonesAt(x, d, ben) {
  const pel = x < 150 ? 'Neritik' : d < 200 ? 'Epipelagis' : d < 1000 ? 'Mesopelagis' : d < 4000 ? 'Batipelagis' : d < 6000 ? 'Abisalpelagis' : 'Hadalpelagis';
  const lit = d < 200 ? 'Eufotik' : d < 1000 ? 'Disfotik' : 'Afotik';
  const bz = x < 150 ? 'Sublitoral' : d < 4000 ? 'Batial' : d < 6000 ? 'Abisal' : 'Hadal';
  return ben ? { main: bz, kind: 'bentik', lit } : { main: pel, kind: 'pelagis', lit };
}
SIMCFG['o04-zone'] = {
  title: 'Peta zona laut', sub: 'Klik di kolom air (pelagis) atau tepat di dasar laut (bentik). Skala kedalaman akar kuadrat', w: 560, h: 300,
  init(P, S) { S.p = { x: 400, y: 150 }; S.vis = new Set(); },
  click(P, x, y, S) { S.p = { x, y }; },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, 40, '#1a2a44');
    for (let y = 40; y < H; y += 4) { const d = DY(y), I = Math.exp(-d / 45); ctx.fillStyle = `rgb(${Math.round(10 + 30 * I)},${Math.round(30 + 70 * I)},${Math.round(60 + 90 * I)})`; ctx.fillRect(0, y, W, 4); }
    const pts = [[40, 40]]; for (let x = 0; x <= 1000; x += 5) pts.push([KX(x), YD(depthAt(x))]); pts.push([W, H], [40, H], [40, 40]); K.poly(pts, '#6b5a45');
    K.poly([[0, 40], [40, 40], [40, H], [0, H]], '#5a7a3a'); K.poly([[0, 34], [36, 38], [40, 40], [0, 40]], '#c8b27a'); K.text('pantai', 20, 30, { size: 9 });
    for (const d of [200, 1000, 4000, 6000]) { K.line(40, YD(d), W, YD(d), 'rgba(255,255,255,0.15)', 1, [3, 4]); K.text(d.toLocaleString('id-ID') + ' m', W - 4, YD(d) - 3, { al: 'right', size: 9, c: MUTE }); }
    K.line(KX(150), 40, KX(150), YD(200), 'rgba(255,213,74,0.5)', 1, [3, 3]); K.text('tepi paparan', KX(150), 52, { size: 9, c: '#ffd54a' });
    const x = Math.max(0, Math.min(1000, XK(S.p.x))), sea = depthAt(x), ys = YD(sea);
    if (S.p.x < 40) { S.z = { main: S.p.y < 40 ? 'Supralitoral' : 'Eulitoral', kind: 'bentik', lit: 'Eufotik' }; S.d = 0; }
    else { const ben = Math.abs(S.p.y - ys) < 9 || S.p.y > ys; const d = ben ? sea : Math.max(0, DY(Math.max(40, S.p.y))); S.d = d; S.z = zonesAt(x, d, ben); if (ben) S.p.y = ys; }
    S.vis.add(S.z.main); K.circle(S.p.x, S.p.y, 6, '#ffd54a', '#000', 2);
    K.label(`${S.z.main} (${S.z.kind}) · ${S.z.lit} · ${Math.round(S.d).toLocaleString('id-ID')} m · ${(1 + S.d / 10).toLocaleString('id-ID', { maximumFractionDigits: 0 })} atm`, Math.min(W - 170, Math.max(170, S.p.x)), Math.max(16, S.p.y - 14));
  },
  info(P, S) { const z = S.z.main, t = {
      Supralitoral: 'Di atas pasang tertinggi; hanya basah oleh cipratan ombak dan badai.', Eulitoral: 'Zona pasang surut: dua kali sehari terendam lalu kering. Penghuninya tahan hantaman ombak (teritip, kerang).',
      Sublitoral: 'Dasar paparan dari surut terendah sampai ±200 m. Batas bawahnya = batas alga dapat hidup.', Neritik: 'Kolom air di atas paparan: cahaya, nutrien sungai & upwelling, sangat produktif.',
      Epipelagis: 'Lapisan eufotik samudera terbuka: fotosintesis fitoplankton, tetapi nutrien rendah.', Mesopelagis: 'Senja abadi (disfotik); oksigen minimum; banyak ikan bercahaya (bioluminesensi) yang bermigrasi vertikal harian.',
      Batipelagis: 'Gelap total (afotik), dingin, tekanan ratusan atm.', Abisalpelagis: 'Di atas dataran abisal; makanan hanya dari “salju laut” (marine snow).', Hadalpelagis: 'Kolom air di dalam palung, > 6.000 m.',
      Batial: 'Dasar lereng benua.', Abisal: 'Dasar dataran abisal 4–6 km, tertutup sedimen pelagis halus.', Hadal: 'Dasar palung: < 1 °C, ratusan sampai > 1.000 atm, hewan ±1/10 zona abisal.' }[z] || '';
    return `<b>${z}</b>: ${t} Tekanan ≈ 1 + d/10 = ${(1 + S.d / 10).toFixed(0)} atm.`; },
  missions: [{ id: 'm-zone', when: (P, S) => S.vis.size >= 6 }, { id: 'm-hadal', when: (P, S) => S.vis.has('Hadal') || S.vis.has('Hadalpelagis') }],
  challengeMission: 'm-pres',
  challenge() { if (Math.random() < 0.5) { const d = (1 + Math.round(Math.random() * 99)) * 100; return { q: `Sebuah ROV menyelam hingga kedalaman ${d.toLocaleString('id-ID')} m. Berapa tekanan total (atm) yang dialaminya, termasuk tekanan atmosfer?`, ans: 1 + d / 10, unit: 'atm', tol: 0.02, sol: `P ≈ 1 + ${d}/10 = ${1 + d / 10} atm.`, hint: '1 atm di permukaan + 1 atm tiap 10 m.' }; }
    const c = [[150, 'Epipelagis'], [600, 'Mesopelagis'], [2500, 'Batipelagis'], [5000, 'Abisalpelagis'], [8000, 'Hadalpelagis']][Math.floor(Math.random() * 5)], opts = ['Epipelagis', 'Mesopelagis', 'Batipelagis', 'Abisalpelagis', 'Hadalpelagis'];
    return { q: `Seekor ikan berenang di kolom air samudera terbuka pada kedalaman ${c[0].toLocaleString('id-ID')} m. Zona pelagisnya adalah ...`, opts, ans: opts.indexOf(c[1]), sol: 'Batas: 200 – 1.000 – 4.000 – 6.000 m.' }; }
};
SIMCFG['o04-env'] = { title: 'Lingkungan manakah ini?', mission: 'm-env',
  bins: [{ k: 'eu', l: 'Eulitoral' }, { k: 'est', l: 'Estuari' }, { k: 'hyd', l: 'Hidrotermal' }, { k: 'had', l: 'Hadal' }, { k: 'ner', l: 'Neritik' }],
  items: [{ t: 'Produsen primer berupa bakteri pengoksidasi H₂S', b: 'hyd' }, { t: 'Salinitas berubah dari < 5‰ sampai 30‰ dalam jarak beberapa km', b: 'est' }, { t: 'Dua kali sehari tersingkap ke udara', b: 'eu' },
    { t: 'Suhu < 1 °C dan tekanan ratusan atm di palung', b: 'had' }, { t: 'Air dangkal di atas paparan, nutrien dari sungai dan upwelling', b: 'ner' }, { t: 'Air bersuhu ±400 °C dan pH ±2,8 di dekat lubang', b: 'hyd' },
    { t: 'Teritip dan kerang yang tahan pukulan ombak', b: 'eu' }, { t: 'Pertemuan air tawar dan air laut dengan pola arus rumit', b: 'est' }, { t: 'Jumlah hewan ±1/10 dari zona abisal', b: 'had' }] };
SIMCFG['o04-coast'] = { title: 'Morfologi pesisir', mission: 'm-coast',
  bins: [{ k: 'sub', l: 'Pantai tenggelam' }, { k: 'em', l: 'Pantai timbul' }, { k: 'dep', l: 'Bentukan endapan longshore' }],
  items: [{ t: 'Ria: lembah sungai yang tergenang laut', b: 'sub' }, { t: 'Fjord: lembah gletser yang tergenang laut (Norwegia)', b: 'sub' }, { t: 'Pantai lumpur bermangrove yang terus maju ke laut', b: 'em' },
    { t: 'Teras pantai yang terangkat di atas muka laut sekarang', b: 'em' }, { t: 'Spit: gosong pasir menjulur dari pantai ke laut', b: 'dep' }, { t: 'Tombolo: gosong yang menghubungkan pulau ke daratan', b: 'dep' },
    { t: 'Barrier bar yang mengurung laguna', b: 'dep' }, { t: 'Garis pantai berlekuk-lekuk dengan banyak teluk sempit', b: 'sub' }] };
SIMCFG['o04-reef'] = { title: 'Evolusi terumbu (teori Darwin)', mission: 'm-reef', prompt: 'Urutkan dari tahap paling awal.',
  items: [{ t: 'Gunung api muda muncul; karang tumbuh di tepinya (terumbu tepi / fringing)' }, { t: 'Gunung api perlahan turun; terumbu tumbuh ke atas, terpisah dari pulau oleh laguna (terumbu penghalang)' },
    { t: 'Pulau vulkanik tenggelam seluruhnya; tersisa cincin terumbu mengelilingi laguna (atol)' }, { t: 'Penurunan lebih cepat daripada pertumbuhan karang; terumbu mati di bawah zona eufotik' }],
  done: 'Darwin (1842) membuktikan dugaannya lewat pengeboran di atol Enewetak (1952) yang menembus ±1,3 km batugamping terumbu sebelum mencapai basal.' };

BANK[ID] = [
{ id:'o04-01', lv:'e', q:'Tekanan total pada kedalaman 2.000 m kira-kira ...', opts:['20 atm','200 atm','201 atm','2.000 atm','21 atm'], ans:2, hints:['1 atm + 1 atm per 10 m.'], why:['Salah faktor 10.','Lupa tekanan atmosfer (mendekati).','Benar.','Salah faktor 10.','Salah.'] },
{ id:'o04-02', lv:'e', q:'Zona dasar laut antara pasang tertinggi dan surut terendah disebut ...', opts:['supralitoral','eulitoral','sublitoral','batial','neritik'], ans:1, hints:['Disebut juga intertidal.'], why:['Di atas pasang tinggi.','Benar.','Di bawah surut rendah.','Lereng benua.','Itu zona pelagis.'] },
{ id:'o04-03', lv:'m', q:'Ikan yang hidup di kolom air samudera terbuka pada kedalaman 600 m berada di zona ...', opts:['epipelagis','mesopelagis','batipelagis','neritik','sublitoral'], ans:1, hints:['200–1.000 m.'], why:['0–200 m.','Benar.','> 1.000 m.','Hanya di atas paparan.','Itu zona bentik.'] },
{ id:'o04-04', lv:'m', q:'Ekosistem hidrotermal laut dalam dapat sangat produktif tanpa cahaya karena ...', opts:['fotosintesis alga merah','bakteri kemosintetik memanfaatkan energi kimia H₂S','plankton dari permukaan','ikan pemangsa dari zona epipelagis','panas langsung dimakan organisme'], ans:1, hints:['Produsen primernya bukan tumbuhan.'], why:['Tidak ada cahaya.','Benar.','Terlalu sedikit.','Bukan produsen.','Panas bukan makanan.'] },
{ id:'o04-05', lv:'m', q:'Pantai dengan lembah sungai yang tergenang laut sehingga garis pantai berlekuk disebut pantai ...', opts:['emergence','ria','atol','cliff','tombolo'], ans:1, hints:['Termasuk pantai tenggelam.'], why:['Pantai timbul lurus.','Benar.','Itu terumbu.','Tebing.','Bentukan endapan.'] },
{ id:'o04-06', lv:'h', q:'Mengapa zona neritik umumnya lebih produktif daripada zona eufotik oseanik?', opts:['lebih dingin','mendapat nutrien dari sungai dan upwelling, serta cahaya sampai dasar','salinitas lebih konstan','tekanan lebih tinggi','tidak ada predator'], ans:1, hints:['Produktivitas = cahaya × nutrien.'], why:['Tidak selalu.','Benar.','Justru salinitas neritik lebih bervariasi.','Tekanan tidak menentukan.','Tidak.'] },
{ id:'o04-07', lv:'m', q:'Gosong pasir yang menghubungkan sebuah pulau dengan daratan utama disebut ...', opts:['spit','tombolo','barrier island','laguna','delta'], ans:1, hints:['Kedua ujung gosong menempel pada daratan.'], why:['Spit ujungnya bebas di laut.','Benar.','Sejajar pantai.','Badan air.','Endapan sungai.'] },
{ id:'o04-08', lv:'h', q:'Urutan evolusi terumbu menurut teori subsidence Darwin adalah ...', opts:['atol → penghalang → tepi','tepi → penghalang → atol','penghalang → tepi → atol','tepi → atol → penghalang','atol → tepi → penghalang'], ans:1, hints:['Pulau vulkanik makin tenggelam.'], why:['Terbalik.','Benar.','Salah urutan.','Salah urutan.','Salah urutan.'] },
{ id:'o04-09', lv:'e', q:'Zona afotik mulai sekitar kedalaman ...', opts:['20 m','200 m','1.000 m','6.000 m','11.000 m'], ans:2, hints:['Di bawah disfotik.'], why:['Masih terang.','Batas eufotik.','Benar.','Batas hadal.','Dasar palung terdalam.'] },
{ id:'o04-10', lv:'m', q:'Estuari sangat subur terutama karena ...', opts:['salinitas sangat tinggi','suplai nutrien dari sungai ditambah cahaya yang cukup','suhunya sangat rendah','tidak ada arus','berada di laut dalam'], ans:1, hints:['Lihat diktat.'], why:['Salinitas bervariasi, justru menekan.','Benar.','Tidak.','Arusnya kompleks.','Dangkal.'] }
];
GUIDE[ID] = [
 { k:['zona','pelagis','epipelagis','mesopelagis','batipelagis','abisal','hadal','neritik','oseanik'], a:'Pelagis: neritik (di atas paparan) / oseanik: epi (0–200), meso (–1.000), bati (–4.000), abisal (–6.000), hadal (> 6.000 m).', alt:'Jembatan keledai: “Elang Merah Bisa Ambil Hiu” = Epi-Meso-Bati-Abisal-Hadal.' },
 { k:['bentik','litoral','supralitoral','eulitoral','sublitoral','batial','intertidal'], a:'Bentik: supralitoral (di atas pasang tinggi), eulitoral (intertidal), sublitoral (–200 m), batial (–4.000), abisal (–6.000), hadal.', alt:'Supra = di atas, eu = sungguh-sungguh pasut, sub = di bawah.' },
 { k:['tekanan','atm','kedalaman'], a:'P ≈ 1 + d/10 atm. Di 11 km ±1.100 atm.', alt:'Setiap turun setinggi gedung 3 lantai (10 m), satu atmosfer lagi menekanmu.' },
 { k:['hidrotermal','kemosintesis','estuari'], a:'Hidrotermal: ±400 °C, pH 2,8, H₂S; produsen = bakteri kemosintetik. Estuari: salinitas bervariasi, nutrien sungai + cahaya → sangat subur.', alt:'Hidrotermal adalah “oasis” di gurun laut dalam.' },
 { k:['pantai','emergence','submergence','ria','fjord','spit','tombolo','mangrove'], a:'Tenggelam: ria, fjord, estuari (berlekuk). Timbul: garis pantai maju ke laut, teras terangkat, pantai lumpur mangrove. Spit menjulur dari pantai; tombolo menghubungkan pulau; barrier mengurung laguna.', alt:'Emergence = pantai yang “menang” melawan laut.' },
 { k:['terumbu','karang','atol','fringing','barrier','darwin'], a:'Terumbu = endapan CaCO₃ dari koloni karang. Darwin: tepi → penghalang (laguna) → atol, karena pulau vulkanik turun.', alt:'Atol seperti donat: pulau di tengahnya sudah tenggelam.' }
];
OSKEXP[26] = { hints:['Garis pantai “selalu maju ke arah laut”.'], why:['Fjord: lembah gletser tergenang (tenggelam), dinding curam.','Cliff: tebing batuan, tererosi.','Benar: pantai timbul (emergence), progradasi lumpur bermangrove.','Ria: lembah sungai tergenang (tenggelam).','Atol: terumbu cincin, bukan tipe pantai lumpur.'] };
OSKEXP[27] = { hints:['Gosong yang menempel di darat, ujungnya bebas di laut.'], why:['Bukan istilah baku untuk bentuk ini.','Benar: spit.','Beach bar sejajar pantai di zona gelombang.','Bukan istilah baku.','Terlalu umum.'] };
OSKEXP[44] = { hints:['Kata kunci: koloni organisme, punggungan.'], why:['Batugamping adalah batuannya secara umum, tidak harus berbentuk punggungan dari koloni.','Benar: terumbu karang.','Mutiara bukan endapan sedimen.','Rijang = silika.','Tanah diatom = silika dari diatom.'] };
OSKEXP[49] = { hints:['Ingat 4–5 jenis sedimen laut berdasarkan sumber.'], why:['Jenis sedimen (dari darat).','Jenis sedimen (organisme).','Jenis sedimen (kimia).','Benar: “homogenous” bukan jenis sedimen.','Jenis sedimen (angkasa).'] };
})();
