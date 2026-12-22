/* Chapter m01 – Pendahuluan Meteorologi & Atmosfer. Sumber: Diktat Bagian 2 Bab 1 (+ persamaan hidrostatik/skala tinggi, data CO2 terbaru; di luar diktat). */
(function () {
const ID = 'm01';
CONTENT[ID] = {
  intro: 'Kita hidup di dasar “lautan udara” setebal ±1.000 km, tetapi 99% massanya ada di 30 km terbawah, lebih tipis dari kulit apel jika Bumi sebesar apel. Di chapter ini kamu akan naik balon cuaca menembus troposfer sampai termosfer dan melihat mengapa suhu naik-turun seperti zigzag.',
  oskNote: 'Di OSK 2025 ada 4 soal: lapisan ozon/stratosfer (no. 54), gas utama N₂ & O₂ (no. 73), “panas tapi tidak terasa” di termosfer (no. 74), dan termosfer vs eksosfer (no. 75). Konsep dasar ini hampir pasti keluar setiap tahun.',
  sections: [
  { id: 's1', title: '1. Cuaca, iklim & parameter meteorologi', xp: 15, html: `
<p><b>Cuaca</b> = kondisi sesaat atmosfer (menit–bulan). <b>Iklim</b> = statistik cuaca jangka panjang, rata-rata <b>30 tahun</b> (WMO). Meteorologi fokus pada cuaca, klimatologi pada iklim.</p>
<table class="tbl"><tr><th>Parameter</th><th>Satuan & fakta penting</th></tr>
<tr><td>Suhu</td><td>K = °C + 273,15; °F = 9/5·°C + 32; °R = 4/5·°C</td></tr>
<tr><td>Tekanan</td><td>1 mb = 1 hPa = 100 Pa; standar muka laut 1013,25 hPa; berkurang ±0,14 hPa/m (±1 hPa per 8 m) di lapisan bawah</td></tr>
<tr><td>Angin</td><td>arah = dari mana angin <b>datang</b>, diukur searah jarum jam dari utara (angin barat = 270°). 1 knot ≈ 0,514 m/s; 1 m/s = 3,6 km/jam</td></tr>
<tr><td>Kelembapan</td><td>RH = e/e<sub>s</sub> × 100%; mixing ratio (g uap/kg udara kering); kelembapan spesifik (g uap/kg udara total); kelembapan mutlak (g/m³); <b>titik embun</b> = suhu saat udara menjadi jenuh tanpa mengubah kandungan uap</td></tr></table>
<p><b>Skala cuaca</b>: mikro (detik–jam, &lt; 1 km: turbulensi, kabut, kumulus kecil), meso (jam–hari, km–100 km: badai guntur, angin darat-laut, front), sinoptik/makro (hari–minggu, ratusan–ribuan km: siklon, antisiklon).</p>`},
  { id: 's2', title: '2. Komposisi atmosfer', xp: 20, html: `
<div class="two-col"><div class="card-in"><h4>Gas permanen (proporsi hampir tetap)</h4><ul><li><b>N₂ 78,08%</b>: tidak reaktif (inert secara praktis)</li><li><b>O₂ 20,95%</b>: respirasi & pembakaran</li><li>Ar 0,93%, Ne, He, Kr, Xe, H₂</li></ul></div>
<div class="card-in"><h4>Gas variabel</h4><ul><li><b>H₂O</b> 0–4% (waktu tinggal ±10 hari; sumber presipitasi & gas rumah kaca terkuat)</li><li><b>CO₂</b> ±0,04% (diktat: 360 ppm; data terbaru ±425 ppm pada 2024, naik ±2–3 ppm/tahun)</li><li>CH₄ ±1,9 ppm (diktat 1,7 ppm), N₂O, <b>O₃</b>, CFC, aerosol</li></ul></div></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 73</b>: dua gas dominan, yang satu tidak mudah bereaksi dan yang lain untuk respirasi = <b>N₂ dan O₂</b>.</div>
<p><b>Ozon</b> terbentuk saat UV memecah O₂ → 2O, lalu O + O₂ + M → O₃ + M (M = molekul ketiga, N₂/O₂). Konsentrasi maksimum ±20–25 km. Ozon menyerap UV-B/UV-C, sehingga melindungi kehidupan. <b>Lubang ozon</b> (Antarktika, musim semi September–Oktober) dirusak terutama oleh atom Cl dari <b>CFC</b>; satu atom Cl dapat merusak ribuan molekul O₃ (reaksi katalitik). Protokol Montreal (1987) melarang CFC.</p>
<p><b>Aerosol</b> = partikel padat/cair tersuspensi (debu, garam laut, sulfat, asap). Aerosol berperan sebagai <b>inti kondensasi awan</b> dan memantulkan radiasi matahari.</p>
<div data-sim="sort" data-cfg="m01-gas"></div>`},
  { id: 's3', title: '3. Lapisan atmosfer berdasarkan suhu', xp: 30, html: `
<table class="tbl"><tr><th>Lapisan</th><th>Ketinggian</th><th>Profil suhu</th><th>Ciri</th></tr>
<tr><td><b>Troposfer</b></td><td>0 – 8 km (kutub) s.d. 16–18 km (ekuator)</td><td>turun ±6,5 °C/km</td><td>tempat cuaca, ±80% massa atmosfer; dipanasi permukaan Bumi; puncak = tropopause</td></tr>
<tr><td><b>Stratosfer</b></td><td>tropopause – 50 km</td><td><b>naik</b> (inversi)</td><td>lapisan ozon menyerap UV; stabil, sehingga jalur pesawat jet berada di stratosfer bawah</td></tr>
<tr><td><b>Mesosfer</b></td><td>50 – 80/85 km</td><td>turun; terdingin ±−90 °C di mesopause</td><td>meteor terbakar; awan noktilusen</td></tr>
<tr><td><b>Termosfer</b></td><td>80 – 500+ km</td><td>naik tajam (hingga &gt; 1.000–2.000 °C)</td><td>menyerap UV ekstrem & sinar-X; aurora; ISS (±400 km)</td></tr>
<tr><td><b>Eksosfer</b></td><td>&gt; 500 km</td><td>—</td><td>batas dengan ruang angkasa; partikel bisa lolos ke luar angkasa; gravitasi tetap ada</td></tr></table>
<div class="callout gold">🎯 <b>OSK 2025 no. 74</b>: termosfer “bersuhu &gt; 2.000 °C”, tetapi astronaut tidak merasa panas karena <b>kerapatan molekul sangat rendah</b>. Suhu adalah energi kinetik rata-rata per molekul, sedangkan jumlah energi (kalor) yang bisa dipindahkan ke tubuh sangat kecil.<br>🎯 <b>No. 75</b>: termosfer dipanasi UV/sinar-X, eksosfer adalah batas atmosfer–ruang angkasa. (Gravitasi tidak hilang di eksosfer; ionosfer justru berada di termosfer.)<br>🎯 <b>No. 54</b>: puncak ozon 20–30 km dengan suhu naik terhadap ketinggian = <b>stratosfer</b>.</div>
<div data-sim="lab" data-cfg="m01-prof"></div>
<p><b>Pembagian lain</b>: berdasarkan sifat listrik, yaitu <b>netrosfer</b> (&lt; 60 km) dan <b>ionosfer</b> (&gt; 60 km; lapisan D (siang saja, menyerap radio AM), E, F (memantulkan gelombang radio)). Berdasarkan komposisi, yaitu <b>homosfer</b> (0–80 km, tercampur rata) dan <b>heterosfer</b> (&gt; 80 km, gas berlapis menurut massa molekul).</p>`},
  { id: 's4', title: '4. Tekanan berkurang eksponensial', xp: 20, html: `
<p>Udara dapat dimampatkan sehingga lapisan bawah paling rapat. Dari kesetimbangan hidrostatik dp/dz = −ρg dan hukum gas ideal p = ρRT:</p>
<div class="formula">p(z) = p₀ · e<sup>−z/H</sup>, &nbsp; H = RT/g ≈ 8 km (skala tinggi)</div>
<p>Artinya tekanan turun menjadi ±½ setiap ±5,5 km: di puncak Everest (8,8 km) tekanan hanya ±⅓ tekanan muka laut. Di ketinggian 16 km tinggal ±10%, di 30 km ±1% (maka 99% massa atmosfer di bawah 30 km).</p>
<ul class="summary"><li>Iklim = rata-rata 30 tahun.</li><li>N₂ 78%, O₂ 21%, Ar 0,93%; CO₂ & H₂O gas variabel.</li><li>T–S–M–T: turun, naik (ozon), turun, naik (UV/X).</li><li>Panas di termosfer tidak terasa karena udaranya sangat renggang.</li><li>p turun eksponensial, H ≈ 8 km.</li></ul>`}
  ],
  missions: [
    { id: 'm-gas', text: 'Skor ≥ 80% di permainan gas atmosfer', xp: 15 },
    { id: 'm-strat', text: 'Bawa balon ke lapisan dengan suhu naik terhadap ketinggian (stratosfer)', xp: 10 },
    { id: 'm-meso', text: 'Temukan titik terdingin atmosfer (mesopause)', xp: 15 },
    { id: 'm-pres', text: 'Hitung tekanan pada ketinggian tertentu dengan benar', xp: 20 }
  ]
};
// Profil suhu standar sederhana (K) terhadap z (km)
const Tz = z => z <= 11 ? 288 - 6.5 * z : z <= 20 ? 216.5 : z <= 32 ? 216.5 + (z - 20) : z <= 47 ? 228.5 + 2.8 * (z - 32) : z <= 51 ? 270.5 : z <= 71 ? 270.5 - 2.8 * (z - 51) : z <= 86 ? 214.5 - 2 * (z - 71) : z <= 90 ? 184.5 : 184.5 + 12 * (z - 90) * Math.exp(-(z - 90) / 60);
const layer = z => z < 11 ? 'Troposfer' : z < 50 ? 'Stratosfer' : z < 85 ? 'Mesosfer' : 'Termosfer';
SIMCFG['m01-prof'] = {
  title: 'Naik balon cuaca', sub: 'Geser ketinggian, amati suhu, tekanan, dan lapisan', w: 560, h: 320, side: false,
  params: [{ k: 'z', l: 'Ketinggian', min: 0, max: 120, step: 1, v: 5, u: 'km', d: 0 }],
  init(P, S) { S.minSeen = 999; },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#0d1016');
    const pl = K.plot({ x: 60, y: 14, w: 300, h: 270, x0: 150, x1: 400, y0: 0, y1: 120, xl: 'suhu (K)', yl: 'ketinggian (km)', xd: 0, yd: 0, ny: 6 });
    [[0, 11, '#338ced22'], [11, 50, '#00a88822'], [50, 85, '#e7662422'], [85, 120, '#d28e0522']].forEach(([a, b, c]) => K.rect(60, pl.Y(b), 300, pl.Y(a) - pl.Y(b), c));
    const pts = []; for (let z = 0; z <= 120; z += 0.5) pts.push([Tz(z), z]); pl.pts(pts, '#f5c542', 2.5);
    ['Troposfer', 'Stratosfer', 'Mesosfer', 'Termosfer'].forEach((n, i) => K.text(n, 300, pl.Y([5, 30, 67, 105][i]), { size: 11, c: K.C.mute }));
    const T = Tz(P.z); pl.dot(T, P.z, '#ff6b6b', 6); K.text('🎈', pl.X(T) + 14, pl.Y(P.z) + 5, { size: 16 });
    const p = 1013.25 * Math.exp(-P.z / 7.6); S.T = T; S.p = p; if (P.z > 70 && P.z < 100) S.minSeen = Math.min(S.minSeen, T);
    K.rect(380, 30, 170, 150, '#141a24'); K.text(layer(P.z), 465, 54, { b: 1, size: 14 });
    K.text(`T = ${K.fmt(T, 0)} K (${K.fmt(T - 273.15, 0)} °C)`, 465, 82); K.text(`p ≈ ${K.fmt(p, p < 1 ? 3 : 1)} hPa`, 465, 106); K.text(`${K.fmt(p / 1013.25 * 100, p < 10 ? 2 : 1)}% tekanan muka laut`, 465, 130, { size: 11, c: K.C.mute });
    const dTdz = (Tz(P.z + 0.5) - Tz(P.z - 0.5)); K.text(dTdz > 0.05 ? '↑ suhu naik dengan ketinggian' : dTdz < -0.05 ? '↓ suhu turun dengan ketinggian' : '— isotermal', 465, 158, { size: 11, c: dTdz > 0.05 ? '#ff9a6a' : '#7cb8ff' });
  },
  info(P, S) { const z = P.z; return z < 11 ? 'Troposfer: dipanasi dari bawah oleh permukaan Bumi, sehingga makin tinggi makin dingin. Semua cuaca terjadi di sini.' : z < 20 ? 'Tropopause/stratosfer bawah: suhu hampir tetap, lalu mulai naik.' : z < 50 ? 'Stratosfer: ozon menyerap UV sehingga suhu naik (inversi). Udaranya stabil.' : z < 85 ? 'Mesosfer: tidak ada pemanas, sehingga suhu turun lagi. Meteor terbakar di sini.' : 'Termosfer: molekul menyerap UV ekstrem & sinar-X sehingga suhunya sangat tinggi, tetapi kerapatannya hampir nol, jadi tidak “terasa” panas.'; },
  missions: [{ id: 'm-strat', when: P => P.z >= 22 && P.z <= 48 }, { id: 'm-meso', when: P => P.z >= 84 && P.z <= 92 }],
  challenge() { const z = [2, 3, 4, 5, 6, 8, 10, 12][Math.floor(Math.random() * 8)]; const p = 1000 * Math.exp(-z / 8);
    return { q: `Dengan p₀ = 1.000 hPa dan skala tinggi H = 8 km, berapa tekanan pada ketinggian ${z} km (hPa)?`, ans: p, unit: 'hPa', sol: `p = 1000·e^(−${z}/8) ≈ ${p.toFixed(0)} hPa.`, hint: 'p = p₀·e^(−z/H).' }; },
  challengeMission: 'm-pres'
};
SIMCFG['m01-gas'] = { title: 'Gas permanen atau variabel?', mission: 'm-gas',
  bins: [{ k: 'perm', l: 'Gas permanen' }, { k: 'var', l: 'Gas variabel' }],
  items: [{ t: 'Nitrogen (N₂)', b: 'perm' }, { t: 'Oksigen (O₂)', b: 'perm' }, { t: 'Argon (Ar)', b: 'perm' }, { t: 'Neon (Ne)', b: 'perm' }, { t: 'Helium (He)', b: 'perm' },
    { t: 'Uap air (H₂O)', b: 'var' }, { t: 'Karbon dioksida (CO₂)', b: 'var', why: 'Konsentrasinya naik tiap tahun dan berfluktuasi musiman.' }, { t: 'Metana (CH₄)', b: 'var' }, { t: 'Ozon (O₃)', b: 'var' }, { t: 'CFC', b: 'var' }, { t: 'Aerosol/debu', b: 'var' }] };

BANK[ID] = [
{ id:'m01-01', lv:'e', q:'Menurut WMO, iklim adalah rata-rata kondisi cuaca dalam periode minimal ...', opts:['1 tahun','10 tahun','30 tahun','100 tahun','1.000 tahun'], ans:2, hints:['Normal klimatologis.'], why:['Terlalu pendek.','Terlalu pendek.','Benar.','Bukan standar WMO.','Bukan.'] },
{ id:'m01-02', lv:'e', q:'Angin yang bertiup dari arah barat daya memiliki arah ...', opts:['45°','135°','225°','315°','270°'], ans:2, hints:['Diukur dari utara searah jarum jam, ke arah datangnya angin.'], why:['Timur laut.','Tenggara.','Benar.','Barat laut.','Barat.'] },
{ id:'m01-03', lv:'e', q:'Lapisan atmosfer tempat terjadinya hampir semua fenomena cuaca adalah ...', opts:['troposfer','stratosfer','mesosfer','termosfer','eksosfer'], ans:0, hints:['Hampir semua uap air ada di sini.'], why:['Benar.','Stabil, kering.','Tidak.','Tidak.','Tidak.'] },
{ id:'m01-04', lv:'e', q:'Suhu 25 °C setara dengan ...', opts:['248,15 K','298,15 K','77 K','45 °F','20 °R'], ans:1, hints:['K = °C + 273,15.'], why:['Dikurangi, salah.','Benar.','Tidak.','25 °C = 77 °F.','25 °C = 20 °R.'] },
{ id:'m01-05', lv:'m', q:'Inversi suhu di stratosfer disebabkan oleh ...', opts:['pemanasan dari permukaan Bumi','penyerapan UV oleh ozon','konveksi kuat','kondensasi uap air','gesekan meteor'], ans:1, hints:['Gas penyerap UV.'], why:['Itu untuk troposfer.','Benar.','Stratosfer stabil.','Hampir tidak ada uap air.','Terjadi di mesosfer, tidak signifikan.'] },
{ id:'m01-06', lv:'m', q:'Ketebalan troposfer di ekuator lebih besar daripada di kutub terutama karena ...', opts:['gravitasi lebih kuat di ekuator','pemanasan & konveksi kuat di ekuator mengangkat udara lebih tinggi','ozon lebih banyak di ekuator','rotasi Bumi lebih lambat di ekuator','tekanan udara lebih tinggi di ekuator'], ans:1, hints:['Udara panas memuai.'], why:['Gravitasi sedikit lebih lemah di ekuator.','Benar.','Tidak berhubungan.','Kecepatan sudut sama.','Ekuator justru bertekanan rendah.'] },
{ id:'m01-07', lv:'m', q:'Udara bersuhu 30 °C dengan tekanan uap 21 hPa, sedangkan tekanan uap jenuhnya 42 hPa. Kelembapan relatifnya ...', opts:['21%','42%','50%','63%','200%'], ans:2, hints:['RH = e/es × 100%.'], why:['Tidak.','Tidak.','Benar.','Tidak.','Terbalik.'] },
{ id:'m01-08', lv:'m', q:'Lapisan ionosfer yang hanya ada pada siang hari dan menyerap gelombang radio AM adalah lapisan ...', opts:['D','E','F1','F2','Van Allen'], ans:0, hints:['Lapisan terbawah ionosfer.'], why:['Benar.','Memantulkan.','Memantulkan.','Memantulkan, ada siang & malam.','Sabuk radiasi, bukan ionosfer.'] },
{ id:'m01-09', lv:'h', q:'Dengan skala tinggi 8 km, tekanan udara pada ketinggian 16 km kira-kira ... tekanan muka laut.', opts:['50%','25%','13,5%','5%','1%'], ans:2, hints:['e^(−2).'], why:['Itu sekitar 5,5 km.','Itu sekitar 11 km.','Benar. e⁻² ≈ 0,135.','Itu sekitar 24 km.','Itu sekitar 37 km.'] },
{ id:'m01-10', lv:'h', q:'Mengapa CFC dari permukaan mampu merusak ozon dalam jumlah yang jauh lebih besar dari jumlah molekul CFC itu sendiri?', opts:['CFC bereaksi langsung dengan semua O₃','atom Cl yang dilepas UV bertindak sebagai katalis dalam siklus berulang','CFC menyerap seluruh UV','CFC menurunkan suhu stratosfer sehingga O₃ membeku','CFC mengubah O₂ menjadi N₂'], ans:1, hints:['Cl + O₃ → ClO + O₂; ClO + O → Cl + O₂.'], why:['Tidak langsung.','Benar.','Tidak.','Tidak.','Tidak masuk akal kimia.'] }
];
GUIDE[ID] = [
 { k:['cuaca','iklim','30 tahun'], a:'Cuaca = kondisi sesaat (menit–bulan). Iklim = statistik 30 tahun (WMO).', alt:'Cuaca = mood hari ini, iklim = kepribadian.' },
 { k:['komposisi','nitrogen','oksigen','gas','argon'], a:'N₂ 78%, O₂ 21%, Ar 0,93% (gas permanen). H₂O, CO₂, CH₄, O₃, aerosol (gas variabel).', alt:'Dari 100 molekul udara: 78 N₂, 21 O₂, 1 Ar; CO₂ cuma “4 dari 10.000”.' },
 { k:['lapisan','troposfer','stratosfer','mesosfer','termosfer','eksosfer'], a:'Troposfer (T turun, cuaca) → tropopause → stratosfer (T naik, ozon) → mesosfer (T turun, terdingin −90 °C) → termosfer (T naik, UV/X) → eksosfer.', alt:'Ingat “Tolong Sampaikan Mama Tidak Enak”: Troposfer–Stratosfer–Mesosfer–Termosfer–Eksosfer.' },
 { k:['ozon','cfc','lubang ozon','uv'], a:'Ozon maksimum ±20–25 km (stratosfer), menyerap UV. CFC melepas Cl yang merusak O₃ secara katalitik; lubang ozon di Antarktika tiap September–Oktober.', alt:'Ozon = tabir surya planet.' },
 { k:['termosfer','panas','astronaut','kerapatan'], a:'Termosfer bersuhu sangat tinggi, tetapi kerapatannya sangat rendah sehingga hampir tidak ada kalor yang dipindahkan; astronaut tidak merasa panas.', alt:'Percikan kembang api bersuhu ±1.000 °C tidak membakar tanganmu karena massanya sangat kecil.' },
 { k:['tekanan','hpa','skala tinggi','eksponensial'], a:'p = p₀·e^(−z/H), H ≈ 8 km. 1 hPa = 1 mb = 100 Pa; standar 1013,25 hPa.', alt:'Seperti tumpukan kasur: kasur paling bawah paling tertekan.' },
 { k:['kelembapan','rh','titik embun','mixing ratio'], a:'RH = e/es × 100%. Mixing ratio = g uap/kg udara kering. Titik embun = suhu saat udara mulai jenuh.', alt:'RH seperti “isi gelas dibanding kapasitas gelas”; udara hangat = gelas lebih besar.' },
 { k:['ionosfer','radio','lapisan d','netrosfer','homosfer'], a:'Ionosfer > 60 km: D (siang, menyerap AM), E, F (memantulkan radio). Homosfer 0–80 km tercampur rata; heterosfer di atasnya berlapis.', alt:'Ionosfer seperti cermin raksasa bagi gelombang radio jarak jauh.' }
];
OSKEXP[54] = { hints:['Ozon terbanyak di ketinggian berapa?','Lapisan mana yang suhunya naik terhadap ketinggian karena ozon?'], why:['Eksosfer > 500 km, sangat renggang.','Termosfer juga naik suhunya, tetapi karena UV ekstrem/sinar-X, dan berada di atas 80 km.','Mesosfer suhunya turun.','Benar.','Troposfer suhunya turun.'] };
OSKEXP[73] = { hints:['Gas mana yang menyusun ±99% udara kering?'], why:['O₃ dan CO₂ hanya gas renik.','Benar. N₂ inert, O₂ untuk respirasi.','Bukan gas dominan.','Ar inert tetapi bukan untuk respirasi; CO beracun.','Gas variabel, bukan dominan.'] };
OSKEXP[74] = { hints:['Bedakan suhu (energi per molekul) dengan kalor total.'], why:['Ozon berada di bawah termosfer, dan termosfer menyerap UV ekstrem sendiri.','Suhu termosfer tinggi pada siang hari.','Benar.','Juga terdengar benar (konduksi sangat kecil), tetapi akar penyebabnya adalah kerapatan rendah. Jawaban C lebih lengkap.','Suhu diukur dari energi kinetik molekul.'] };
OSKEXP[75] = { hints:['Apa yang memanaskan termosfer? Apa peran eksosfer?'], why:['Termosfer sangat renggang, bukan padat; eksosfer juga tidak sepenuhnya hampa.','Termosfer tidak mendukung kehidupan.','Gravitasi tetap ada di eksosfer.','Benar.','Terbalik: ionosfer sebagian besar berada di termosfer.'] };
})();
