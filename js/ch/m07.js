/* Chapter m07 – Awan. Sumber: Diktat Bagian 2 Bab 7 (+ proses Bergeron-Findeisen, tumbukan-penggabungan, jenis presipitasi; di luar diktat). */
(function () {
const ID = 'm07';
CONTENT[ID] = {
  intro: 'Awan adalah “tulisan tangan” atmosfer: bentuk, tinggi, dan teksturnya memberi tahu apakah udara stabil atau labil, dan apakah hujan akan turun. Di chapter ini kamu akan belajar membaca tulisan itu dan mengintip rahasia mengapa kristal es “mencuri” uap dari tetes air.',
  oskNote: 'Di OSK 2025 ada 1 soal (no. 51, berbahasa Inggris!) tentang mengapa kristal es tumbuh lebih cepat daripada tetes air di awan badai: proses Bergeron. Klasifikasi awan juga sering muncul lewat chapter Front.',
  sections: [
  { id: 's1', title: '1. Penamaan & klasifikasi awan', xp: 25, html: `
<p>Awan = kumpulan tetes air/kristal es hasil kondensasi atau deposisi uap pada <b>inti kondensasi</b> (aerosol) saat udara jenuh. Empat akar kata Latin: <b>cirrus</b> (serat/rambut), <b>cumulus</b> (tumpukan), <b>stratus</b> (lapisan), <b>nimbus</b> (penghasil hujan); awalan <b>alto</b> = menengah.</p>
<table class="tbl"><tr><th>Kelompok</th><th>Dasar awan (lintang tengah)</th><th>Jenis</th></tr>
<tr><td>Tinggi (cirro-)</td><td>&gt; 6 km, kristal es</td><td><b>Ci</b> (serat; fibratus, uncinus “kail”, spissatus), <b>Cs</b> (selubung tipis → <b>halo</b>), <b>Cc</b> (bintik kecil “sisik ikan”)</td></tr>
<tr><td>Menengah (alto-)</td><td>2–6 km</td><td><b>As</b> (lembaran kelabu, Matahari tampak buram), <b>Ac</b> (gumpalan; lentikularis di atas gunung, kastelanus = tanda labil, undulatus berombak)</td></tr>
<tr><td>Rendah</td><td>&lt; 2 km</td><td><b>St</b> (kelabu seragam, gerimis), <b>Sc</b> (gumpalan/gulungan), <b>Ns</b> (kelabu tebal, hujan merata)</td></tr>
<tr><td>Vertikal</td><td>dasar rendah, puncak bisa &gt; 12 km</td><td><b>Cu</b> (humilis cuaca baik → mediocris → kongestus) → <b>Cb</b> (landasan/anvil, petir, hujan es, <i>mammatus</i>)</td></tr></table>
<p>Berdasarkan pembentukannya: <b>stratiform</b> (pengangkatan luas & lambat, misalnya front atau orografis stabil → hujan kontinu) vs <b>cumuliform</b> (konveksi lokal di udara labil → hujan deras singkat/shower). Ada juga <b>virga</b>: presipitasi yang menguap sebelum mencapai tanah.</p>
<div data-sim="sort" data-cfg="m07-cloud"></div>`},
  { id: 's2', title: '2. Bagaimana tetes awan menjadi hujan?', xp: 30, html: `
<p>Tetes awan (±10 µm) terlalu kecil untuk jatuh. Tetes hujan (±1–2 mm) butuh ±1 juta tetes awan. Ada dua mekanisme:</p>
<div class="two-col"><div class="card-in"><h4>☔ Tumbukan-penggabungan (warm rain)</h4><p>Di awan “hangat” (seluruhnya &gt; 0 °C, umum di tropis): tetes besar jatuh lebih cepat, menumbuk dan menelan tetes kecil. Butuh awan tebal dan tetes beragam ukuran (aerosol garam laut membantu).</p></div>
<div class="card-in"><h4>❄️ Proses Bergeron-Findeisen (es-kristal)</h4><p>Di awan campuran (−10 s.d. −30 °C) terdapat <b>air superdingin</b> dan kristal es bersama-sama. <b>Tekanan uap jenuh di atas es lebih rendah</b> daripada di atas air superdingin. Udara yang jenuh terhadap air menjadi <b>superjenuh terhadap es</b>, sehingga uap mengendap (deposisi) pada kristal es sementara tetes air menguap. Kristal tumbuh cepat, jatuh, lalu meleleh menjadi hujan.</p></div></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 51</b>: kristal es tumbuh jauh lebih cepat karena <b>“the vapor pressure over ice is lower than over supercooled water”</b> (C). Jebakan: (B) salah karena air <b>bisa</b> tetap cair di bawah 0 °C (superdingin); (D) yang dijelaskan adalah tumbukan, bukan alasan pertumbuhan lewat uap.</div>
<div data-sim="lab" data-cfg="m07-berg"></div>
<p><b>Jenis presipitasi</b>: gerimis (&lt; 0,5 mm, dari St), hujan, salju, <b>hujan es (hail)</b> (bola es berlapis dari Cb dengan updraft kuat yang membawa butir naik-turun berkali-kali), <i>graupel</i> (butir es lunak), hujan beku (freezing rain).</p>
<p><b>Modifikasi cuaca</b> (hujan buatan, misalnya TMC BRIN/BMKG): menaburkan NaCl (inti higroskopis untuk awan hangat) atau AgI (inti es untuk awan dingin) pada awan yang sudah potensial hujan.</p>
<ul class="summary"><li>Tinggi (Ci, Cs, Cc) &gt; 6 km; menengah (As, Ac) 2–6 km; rendah (St, Sc, Ns) &lt; 2 km; vertikal (Cu, Cb).</li><li>Stratiform → hujan kontinu; cumuliform → hujan deras singkat.</li><li>Bergeron: e<sub>s</sub>(es) &lt; e<sub>s</sub>(air), sehingga es “mencuri” uap.</li><li>Tropis: hujan hangat lewat tumbukan-penggabungan.</li></ul>`}
  ],
  missions: [
    { id: 'm-cloud', text: 'Skor ≥ 80% di permainan klasifikasi awan', xp: 20 },
    { id: 'm-berg', text: 'Temukan suhu dengan selisih tekanan uap es–air terbesar', xp: 15 },
    { id: 'm-grow', text: 'Tumbuhkan kristal es sampai jatuh sebagai presipitasi', xp: 15 }
  ]
};
const esW = T => 6.112 * Math.exp(17.62 * T / (243.12 + T)), esI = T => 6.112 * Math.exp(22.46 * T / (272.62 + T));
SIMCFG['m07-berg'] = {
  title: 'Proses Bergeron', sub: 'Tekanan uap jenuh di atas air superdingin vs es', w: 560, h: 290, anim: true,
  params: [{ k: 'T', l: 'Suhu awan', min: -40, max: 0, step: 1, v: -12, u: '°C', d: 0 }],
  init(P, S) { S.ice = 4; S.drops = Array.from({ length: 14 }, (_, i) => ({ x: 340 + (i % 7) * 30, y: 60 + Math.floor(i / 7) * 70 + (i % 2) * 20, r: 7 })); S.fell = false; }, reset(P, S) { this.init(P, S); },
  step(P, S, dt) { const d = esW(P.T) - esI(P.T); const rate = d * 8; S.drops.forEach(o => { o.r = Math.max(0, o.r - rate * dt * 0.35); }); if (S.drops.some(o => o.r > 0)) S.ice += rate * dt * 1.2; if (S.ice > 26) S.fell = true; },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#0d1016');
    const pl = K.plot({ x: 50, y: 14, w: 230, h: 230, x0: -40, x1: 0, y0: 0, y1: 0.3, xl: 'suhu (°C)', yl: 'e(air) − e(es) (hPa)', xd: 0, yd: 2, nx: 4, ny: 3 });
    pl.curve(T => esW(T) - esI(T), '#f5c542', 2.5); const d = esW(P.T) - esI(P.T); pl.dot(P.T, d, '#ff6b6b', 6); S.d = d;
    K.text(`e_s(air) = ${K.fmt(esW(P.T), 3)} hPa`, 300, 270, { al: 'left', size: 11 }); K.text(`e_s(es) = ${K.fmt(esI(P.T), 3)} hPa`, 450, 270, { al: 'left', size: 11 });
    K.rect(300, 20, 250, 230, '#1b2533'); S.drops.forEach(o => { if (o.r > 0.3) K.circle(o.x, o.y, o.r, '#5aa8ff'); });
    const iy = S.fell ? 200 : 140; const s = S.ice; ctx.strokeStyle = '#e8f4ff'; ctx.lineWidth = 2; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; K.line(380 + 45, iy, 425 + s * Math.cos(a), iy + s * Math.sin(a), '#e8f4ff', 2); }
    K.text('tetes air superdingin', 425, 40, { size: 10, c: '#7cb8ff' }); K.text(S.fell ? '❄ cukup berat, jatuh!' : 'kristal es', 425, iy + s + 16, { size: 10 });
    for (let i = 0; i < 6; i++) { const o = S.drops[(i * 3) % S.drops.length]; if (o.r > 0.3) K.arrow(o.x, o.y, o.x + (425 - o.x) * 0.3, o.y + (iy - o.y) * 0.3, '#7cb8ff55', 1); }
  },
  info(P, S) { return `Udara yang jenuh terhadap air superjenuh ${((esW(P.T) / esI(P.T) - 1) * 100).toFixed(0)}% terhadap es. Uap berpindah dari tetes (yang menguap) ke kristal es (deposisi). Efek terkuat sekitar −12 °C.`; },
  missions: [{ id: 'm-berg', when: P => P.T >= -14 && P.T <= -10 }, { id: 'm-grow', when: (P, S) => S.fell }]
};
SIMCFG['m07-cloud'] = { title: 'Klasifikasikan awan', mission: 'm-cloud',
  bins: [{ k: 'hi', l: 'Awan tinggi' }, { k: 'mid', l: 'Awan menengah' }, { k: 'lo', l: 'Awan rendah' }, { k: 'v', l: 'Awan vertikal' }],
  items: [{ t: 'Serat putih halus seperti bulu (sirus)', b: 'hi' }, { t: 'Selubung tipis yang membentuk halo', b: 'hi' }, { t: 'Bintik kecil putih “sisik ikan” sangat tinggi', b: 'hi' }, { t: 'Lembaran kelabu, Matahari tampak seperti di balik kaca buram', b: 'mid' },
    { t: 'Awan berbentuk lensa di atas puncak gunung', b: 'mid' }, { t: 'Lapisan kelabu seragam rendah dengan gerimis', b: 'lo' }, { t: 'Kelabu gelap tebal dengan hujan merata berjam-jam', b: 'lo' }, { t: 'Gumpalan-gumpalan rendah tersusun menjadi gulungan', b: 'lo' },
    { t: 'Menara awan dengan puncak landasan (anvil) dan petir', b: 'v' }, { t: 'Gumpalan kembang kol dengan dasar rata di siang hari cerah', b: 'v' }] };

BANK[ID] = [
{ id:'m07-01', lv:'e', q:'Awan yang menyebabkan halo di sekitar Matahari adalah ...', opts:['kumulus','sirostratus','stratus','kumulonimbus','altokumulus'], ans:1, hints:['Kristal es, selubung tipis.'], why:['Tetes air.','Benar.','Tetes air rendah.','Terlalu tebal.','Biasanya air, bisa korona.'] },
{ id:'m07-02', lv:'e', q:'Awalan “alto” pada nama awan berarti ...', opts:['tinggi','menengah','rendah','hujan','berserat'], ans:1, hints:['Altostratus, altokumulus.'], why:['Cirro.','Benar.','Tanpa awalan.','Nimbus.','Cirrus.'] },
{ id:'m07-03', lv:'e', q:'Awan yang dapat menghasilkan petir, hujan es, dan angin kencang adalah ...', opts:['sirus','stratus','kumulonimbus','altostratus','sirokumulus'], ans:2, hints:['Awan vertikal terbesar.'], why:['Tipis.','Gerimis.','Benar.','Hujan ringan.','Tidak.'] },
{ id:'m07-04', lv:'m', q:'Hujan deras singkat (shower) biasanya berasal dari awan ...', opts:['stratiform','cumuliform','sirus','stratus','altostratus'], ans:1, hints:['Konveksi.'], why:['Hujan kontinu.','Benar.','Tidak berhujan.','Gerimis.','Hujan ringan merata.'] },
{ id:'m07-05', lv:'m', q:'Di awan tropis yang seluruhnya bersuhu di atas 0 °C, hujan terbentuk terutama melalui ...', opts:['proses Bergeron','tumbukan-penggabungan','sublimasi','deposisi','proses fotokimia'], ans:1, hints:['Warm rain.'], why:['Butuh es.','Benar.','Tidak.','Tidak.','Tidak.'] },
{ id:'m07-06', lv:'m', q:'Air dapat tetap cair pada suhu −15 °C di awan karena ...', opts:['mengandung garam','tidak ada inti es yang cukup (air superdingin)','tekanan sangat tinggi','titik bekunya −40 °C dalam segala kondisi','dipanaskan Matahari'], ans:1, hints:['Pembekuan butuh inti.'], why:['Tidak utama.','Benar.','Tidak.','−40 °C adalah batas pembekuan spontan.','Tidak.'] },
{ id:'m07-07', lv:'h', q:'Pada −12 °C, udara jenuh terhadap air memiliki superjenuh terhadap es sekitar ...', opts:['0%','1%','12%','50%','100%'], ans:2, hints:['es(air)/es(es) − 1.'], why:['Tidak.','Terlalu kecil.','Benar (±12%).','Terlalu besar.','Tidak.'] },
{ id:'m07-08', lv:'h', q:'Hujan es (hail) berlapis-lapis terbentuk karena ...', opts:['awan stratus tebal','updraft kuat dalam Cb membawa butir es naik-turun berkali-kali melewati zona air superdingin','front hangat','salju meleleh lalu membeku','kabut beku'], ans:1, hints:['Lapisan seperti bawang.'], why:['Tidak cukup kuat.','Benar.','Tidak.','Itu sleet.','Tidak.'] }
];
GUIDE[ID] = [
 { k:['awan','nama','cirrus','cumulus','stratus','nimbus','alto'], a:'Cirrus = serat, cumulus = tumpukan, stratus = lapisan, nimbus = hujan, alto = menengah. Tinggi: Ci, Cs, Cc; menengah: As, Ac; rendah: St, Sc, Ns; vertikal: Cu, Cb.', alt:'Nama awan seperti nama menu: gabungkan bentuk + ketinggian + “berhujan”.' },
 { k:['bergeron','kristal es','superdingin','tekanan uap'], a:'Tekanan uap jenuh di atas es < di atas air superdingin, sehingga uap mengendap ke es dan tetes menguap. Kristal tumbuh, jatuh, dan meleleh jadi hujan.', alt:'Kristal es seperti spons yang lebih “haus”: ia menyedot uap dari tetes di sekitarnya.' },
 { k:['tumbukan','penggabungan','warm rain','tropis','hujan hangat'], a:'Tumbukan-penggabungan: tetes besar jatuh dan menelan tetes kecil; dominan di awan tropis hangat.', alt:'Seperti bola salju yang menggelinding dan makin besar, tetapi versi air.' },
 { k:['hujan es','hail','presipitasi','gerimis','graupel'], a:'Gerimis < 0,5 mm (St). Hujan es dari Cb dengan updraft kuat. Graupel = butir es lunak.', alt:'Hujan es seperti bawang: tiap lapisan = satu kali “naik lift” di updraft.' },
 { k:['stratiform','cumuliform','virga'], a:'Stratiform: pengangkatan luas → hujan kontinu. Cumuliform: konveksi → hujan deras singkat. Virga: hujan yang menguap sebelum menyentuh tanah.', alt:'Stratiform = keran dibuka sedikit seharian; cumuliform = ember ditumpahkan sekaligus.' }
];
OSKEXP[51] = { hints:['Bandingkan tekanan uap jenuh di atas es dan di atas air superdingin pada suhu yang sama.'], why:['Listrik bukan penyebab utama pertumbuhan via uap.','Salah: uap tetap dapat mengembun menjadi air superdingin di bawah 0 °C.','Benar. Proses Bergeron-Findeisen.','Itu menjelaskan riming/tumbukan, bukan perbedaan laju pertumbuhan lewat uap.','Luas permukaan bukan alasan utama; yang menentukan adalah beda tekanan uap jenuh.'] };
})();
