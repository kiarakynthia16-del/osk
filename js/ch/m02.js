/* Chapter m02 – Proses Panas di Atmosfer. Sumber: Diktat Bagian 2 Bab 2 (+ neraca energi model 1 lapis, LCL, stabilitas; di luar diktat). */
(function () {
const ID = 'm02';
CONTENT[ID] = {
  intro: 'Matahari tidak memanaskan udara secara langsung. Udara justru dipanasi dari bawah oleh tanah dan laut. Di chapter ini kamu akan mengatur “selimut” gas rumah kaca Bumi dan menerbangkan parsel udara naik gunung untuk melihat kapan awan lahir.',
  oskNote: 'Di OSK 2025 ada 2 soal: lapse rate (no. 56) dan gas rumah kaca (no. 72). Di OSP, hitungan DALR/SALR, LCL, dan stabilitas atmosfer adalah langganan.',
  sections: [
  { id: 's1', title: '1. Neraca radiasi & efek rumah kaca', xp: 25, html: `
<p>Dari 100 unit radiasi matahari yang masuk: ±30 dipantulkan (<b>albedo planet ≈ 0,3</b>: awan, aerosol, es, permukaan), ±20 diserap atmosfer, ±50 diserap permukaan. Permukaan lalu memancarkan <b>gelombang panjang (inframerah)</b> yang sebagian besar diserap H₂O, CO₂, CH₄, dan dipancarkan kembali ke bawah: inilah <b>efek rumah kaca</b>.</p>
<ul><li>Matahari (±5.800 K) memancarkan gelombang pendek (puncak ±0,5 µm, hukum Wien λ<sub>maks</sub> = 2.898/T µm). Bumi (±288 K) memancarkan gelombang panjang (puncak ±10 µm).</li>
<li>Tanpa atmosfer, suhu efektif Bumi ±255 K (−18 °C). Dengan gas rumah kaca, rata-rata permukaan ±288 K (+15 °C).</li>
<li><b>Neraca lintang</b>: daerah tropis surplus energi, lintang tinggi defisit, sehingga angin & arus laut memindahkan panas ke kutub (dasar sirkulasi umum).</li></ul>
<div class="formula">Model 1 lapis: T<sub>s</sub> = [ S(1−α) / (4σ(1 − ε/2)) ]<sup>1/4</sup> &nbsp;(S = 1361 W/m², σ = 5,67·10⁻⁸)</div>
<div data-sim="lab" data-cfg="m02-gh"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 72</b>: CO₂ jumlahnya jauh lebih kecil dari N₂ dan O₂ (±0,04%), tetapi <b>sangat berpengaruh</b> pada iklim karena menyerap inframerah. Jebakan: metana tidak melebihi argon (CH₄ ±1,9 ppm vs Ar 9.300 ppm), dan O₃ jauh lebih sedikit dari CO₂.</div>`},
  { id: 's2', title: '2. Perpindahan panas & proses adiabatik', xp: 20, html: `
<p><b>Konduksi</b> (antar molekul, tanpa perpindahan medium; penting hanya di lapisan tipis dekat tanah), <b>konveksi</b> (dengan perpindahan fluida; termal, awan kumulus), <b>adveksi</b> (perpindahan horizontal oleh angin), <b>radiasi</b> (gelombang EM, tanpa medium). Ada juga <b>kalor laten</b>: penguapan menyerap panas, kondensasi melepas panas ke atmosfer (bahan bakar badai).</p>
<p><b>Proses adiabatik</b>: tanpa pertukaran panas dengan lingkungan. Parsel udara naik → tekanan turun → <b>memuai</b> → mendingin. Turun → dimampatkan → menghangat.</p>
<table class="tbl"><tr><th>Lapse rate</th><th>Nilai</th><th>Kapan</th></tr>
<tr><td><b>DALR</b> (adiabatik kering)</td><td>9,8 ≈ 10 °C/km</td><td>parsel tak jenuh (belum mengembun)</td></tr>
<tr><td><b>SALR</b> (adiabatik jenuh)</td><td>±4 (tropis hangat) s.d. 9 °C/km; di Indonesia sering dipakai 6,5 °C/km</td><td>parsel jenuh; kondensasi melepas kalor laten sehingga pendinginan lebih lambat</td></tr>
<tr><td><b>ELR</b> (lingkungan)</td><td>rata-rata ±6,5 °C/km (bervariasi)</td><td>profil suhu udara sebenarnya</td></tr></table>
<div class="callout gold">🎯 <b>OSK 2025 no. 56</b>: penurunan 0,8 °C/200 m = 4 °C/km saat mendaki adalah <b>lapse rate normal</b> (penurunan suhu lingkungan terhadap ketinggian). Bukan inversi (yang justru naik), bukan adveksi (horizontal).</div>`},
  { id: 's3', title: '3. Parsel udara, LCL & stabilitas', xp: 30, html: `
<div class="formula">LCL (ketinggian dasar awan) ≈ 125 × (T − T<sub>d</sub>) meter</div>
<p>Titik embun turun ±2 °C/km saat parsel naik, suhu turun 10 °C/km. Selisihnya menyempit 8 °C/km, sehingga jenuh setelah (T−T<sub>d</sub>)/8 km ≈ 125·(T−T<sub>d</sub>) m.</p>
<table class="tbl"><tr><th>Kondisi</th><th>Stabilitas</th></tr>
<tr><td>ELR &gt; DALR</td><td><b>labil mutlak</b>: parsel selalu lebih hangat dari lingkungan, terus naik</td></tr>
<tr><td>SALR &lt; ELR &lt; DALR</td><td><b>labil bersyarat</b>: stabil jika kering, labil setelah jenuh (paling umum di tropis, pemicu awan Cb)</td></tr>
<tr><td>ELR &lt; SALR</td><td><b>stabil mutlak</b>: parsel lebih dingin, kembali turun</td></tr>
<tr><td>Inversi (suhu naik ke atas)</td><td>sangat stabil: polutan terperangkap (kabut asap pagi kota)</td></tr></table>
<div data-sim="lab" data-cfg="m02-parcel"></div>
<ul class="summary"><li>Albedo ≈ 0,3; Bumi tanpa GRK ±−18 °C.</li><li>DALR ≈ 10 °C/km; SALR lebih kecil karena kalor laten.</li><li>LCL ≈ 125(T−Td) m.</li><li>Stabilitas: bandingkan ELR dengan DALR & SALR.</li></ul>`}
  ],
  missions: [
    { id: 'm-snow', text: 'Buat “Bumi bola salju” (suhu < −10 °C) dengan albedo tinggi', xp: 10 },
    { id: 'm-real', text: 'Temukan kombinasi yang memberi suhu Bumi nyata (14–16 °C)', xp: 15 },
    { id: 'm-unst', text: 'Buat atmosfer labil sehingga awan kumulonimbus tumbuh', xp: 15 },
    { id: 'm-lcl', text: 'Hitung LCL dengan benar', xp: 20 }
  ]
};
const SB = 5.67e-8;
SIMCFG['m02-gh'] = {
  title: 'Termostat planet', sub: 'Albedo & emisivitas atmosfer (gas rumah kaca)', w: 560, h: 260,
  params: [{ k: 'a', l: 'Albedo α', min: 0.05, max: 0.8, step: 0.01, v: 0.3, u: '', d: 2 }, { k: 'e', l: 'Serapan inframerah atmosfer ε', min: 0, max: 1, step: 0.01, v: 0.6, u: '', d: 2 }],
  draw(ctx, P, S, W, H, K) {
    const T = Math.pow(1361 * (1 - P.a) / (4 * SB * (1 - P.e / 2)), 0.25); S.T = T - 273.15;
    K.rect(0, 0, W, H, '#0b1220'); K.rect(0, 200, W, 60, S.T < -10 ? '#dfe9f5' : S.T > 30 ? '#a0704a' : '#3a7a4a');
    K.rect(0, 70, W, 60, `rgba(229,102,36,${0.08 + P.e * 0.35})`); K.text('atmosfer (GRK)', 500, 104, { size: 10, c: K.C.mute });
    K.circle(40, 30, 18, '#ffd54a'); for (let i = 0; i < 5; i++) { const x = 90 + i * 40; K.arrow(x, 20, x + 30, 196, '#ffd54a', 2); }
    const nr = Math.round(P.a * 6); for (let i = 0; i < nr; i++) { const x = 120 + i * 30; K.arrow(x + 30, 196, x + 60, 40, '#fff8', 1.5); }
    const ni = 4; for (let i = 0; i < ni; i++) { const x = 330 + i * 45; K.arrow(x, 196, x, 75, '#ff6b6b', 2); if (i / ni < P.e) K.arrow(x + 10, 128, x + 10, 196, '#ff9a6a', 1.5); else K.arrow(x, 72, x, 20, '#ff6b6b', 2); }
    K.text('cahaya matahari (gel. pendek)', 150, 60, { size: 10, c: '#ffd54a' }); K.text('inframerah (gel. panjang)', 400, 150, { size: 10, c: '#ff9a6a' });
    K.text(`Suhu permukaan ≈ ${K.fmt(S.T, 1)} °C`, W / 2, 236, { b: 1, size: 16, c: S.T < -10 ? '#1a3a6a' : '#fff' });
  },
  info(P, S) { return `Albedo memantulkan cahaya masuk; ε menahan inframerah keluar dan memancarkannya kembali ke bawah. ${P.e === 0 ? 'Tanpa gas rumah kaca, suhu ±−18 °C.' : ''} ${S.T > 30 ? 'Terlalu panas: seperti efek rumah kaca “lepas kendali” (Venus ekstrem).' : ''}`; },
  missions: [{ id: 'm-snow', when: (P, S) => S.T < -10 && P.a >= 0.5 }, { id: 'm-real', when: (P, S) => S.T >= 14 && S.T <= 16 }]
};
SIMCFG['m02-parcel'] = {
  title: 'Parsel udara naik', sub: 'DALR 10 °C/km, SALR 6 °C/km, titik embun −2 °C/km', w: 560, h: 320,
  params: [{ k: 'T', l: 'Suhu permukaan T', min: 15, max: 38, step: 0.5, v: 30, u: '°C', d: 1 }, { k: 'Td', l: 'Titik embun Td', min: 5, max: 30, step: 0.5, v: 22, u: '°C', d: 1 }, { k: 'elr', l: 'Lapse rate lingkungan (ELR)', min: -2, max: 11, step: 0.1, v: 5.5, u: '°C/km', d: 1 }],
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#0d1016'); const Td = Math.min(P.Td, P.T); const lcl = (P.T - Td) / 8; S.lcl = lcl;
    const parcel = z => z <= lcl ? P.T - 10 * z : P.T - 10 * lcl - 6 * (z - lcl); const env = z => P.T - P.elr * z;
    const pl = K.plot({ x: 60, y: 14, w: 330, h: 270, x0: -60, x1: 40, y0: 0, y1: 12, xl: 'suhu (°C)', yl: 'ketinggian (km)', xd: 0, yd: 0, ny: 6, nx: 5 });
    const ep = [], pp = []; for (let z = 0; z <= 12; z += 0.1) { ep.push([env(z), z]); pp.push([parcel(z), z]); } pl.pts(ep, '#7cb8ff', 2); pl.pts(pp, '#f5c542', 2.5);
    pl.hline(lcl, '#ffffff88'); K.text('LCL = dasar awan', pl.X(20), pl.Y(lcl) - 4, { size: 10 });
    // puncak awan: tingkat netral (parcel = env) di atas LCL
    let lfc = null; for (let z = lcl; z <= 12; z += 0.05) if (parcel(z) > env(z)) { lfc = z; break; } let top = lcl; if (lfc !== null) { top = 12; for (let z = lfc; z <= 12; z += 0.05) if (parcel(z) < env(z)) { top = z; break; } } S.lfc = lfc; S.top = top; const depth = S.top - lcl;
    const cx = 470; if (depth > 0.1) { K.rect(cx - 40, pl.Y(S.top), 80, pl.Y(lcl) - pl.Y(S.top), '#e8edf3'); if (S.top >= 9) K.rect(cx - 70, pl.Y(S.top), 140, 10, '#e8edf3'); }
    else K.rect(cx - 50, pl.Y(lcl) - 6, 100, 6, '#e8edf3aa');
    K.text(depth > 7 ? 'Kumulonimbus!' : depth > 2.5 ? 'Kumulus kongestus' : depth > 0.1 ? 'Kumulus kecil' : 'stratus tipis / cerah', cx, pl.Y(Math.max(S.top, lcl)) - 10, { b: 1, size: 11 });
    K.text('— parsel', 410, 290, { al: 'left', c: '#f5c542', size: 11 }); K.text('— lingkungan', 470, 290, { al: 'left', c: '#7cb8ff', size: 11 });
    S.cls = P.elr > 10 ? 'labil mutlak' : P.elr > 6 ? 'labil bersyarat' : P.elr >= 0 ? 'stabil mutlak' : 'inversi (sangat stabil)';
  },
  info(P, S) { return `LCL = 125 × (${String(P.T).replace('.', ',')} − ${String(Math.min(P.Td, P.T)).replace('.', ',')}) ≈ <b>${Math.round(S.lcl * 1000)} m</b>. Atmosfer: <b>${S.cls}</b>. Parsel terus naik selama lebih hangat (lebih ringan) daripada lingkungannya.` + (S.lfc != null && S.lfc > S.lcl + 0.1 ? ` Parsel harus diangkat paksa (lereng, front, konvergensi) sampai <b>LFC ≈ ${S.lfc.toFixed(1).replace(".", ",")} km</b>, lalu naik sendiri.` : ""); },
  missions: [{ id: 'm-unst', when: (P, S) => S.top - S.lcl > 7 }],
  challenge() { const T = 24 + Math.floor(Math.random() * 12), d = 2 + Math.floor(Math.random() * 12); return { q: `Udara permukaan bersuhu ${T} °C dengan titik embun ${T - d} °C. Perkirakan tinggi dasar awan konvektif (m).`, ans: 125 * d, tol: 0.05, unit: 'm', sol: `125 × ${d} = ${125 * d} m.`, hint: 'LCL ≈ 125(T − Td).' }; },
  challengeMission: 'm-lcl'
};

BANK[ID] = [
{ id:'m02-01', lv:'e', q:'Perpindahan panas dari permukaan ke udara melalui gerakan naik udara hangat disebut ...', opts:['konduksi','konveksi','radiasi','adveksi','sublimasi'], ans:1, hints:['Medium ikut berpindah, arah vertikal.'], why:['Antar molekul tanpa perpindahan medium.','Benar.','Gelombang EM.','Horizontal.','Perubahan fase.'] },
{ id:'m02-02', lv:'e', q:'Nilai lapse rate adiabatik kering (DALR) adalah sekitar ...', opts:['2 °C/km','4 °C/km','6,5 °C/km','10 °C/km','15 °C/km'], ans:3, hints:['g/cp.'], why:['Itu laju turun titik embun.','Kira-kira SALR tropis.','ELR rata-rata.','Benar (9,8 °C/km).','Terlalu besar.'] },
{ id:'m02-03', lv:'e', q:'Radiasi yang dipancarkan permukaan Bumi terutama berupa ...', opts:['ultraviolet','cahaya tampak','inframerah (gelombang panjang)','sinar-X','gelombang radio'], ans:2, hints:['Hukum Wien untuk 288 K.'], why:['Matahari.','Matahari.','Benar.','Tidak.','Sangat kecil.'] },
{ id:'m02-04', lv:'m', q:'SALR lebih kecil daripada DALR karena ...', opts:['udara jenuh lebih berat','kondensasi melepaskan kalor laten yang menghangatkan parsel','udara jenuh tidak memuai','tekanan uap jenuh tetap','radiasi matahari lebih besar'], ans:1, hints:['Apa yang terjadi saat uap mengembun?'], why:['Tidak relevan.','Benar.','Tetap memuai.','Berubah terhadap suhu.','Proses adiabatik tidak melibatkan radiasi.'] },
{ id:'m02-05', lv:'m', q:'Suhu udara 32 °C dan titik embun 24 °C. Ketinggian dasar awan konvektif sekitar ...', opts:['250 m','500 m','1.000 m','2.000 m','3.000 m'], ans:2, hints:['125 × selisih.'], why:['Tidak.','Tidak.','Benar.','Tidak.','Tidak.'] },
{ id:'m02-06', lv:'m', q:'Atmosfer dengan ELR 7 °C/km (DALR 10, SALR 6) berada dalam kondisi ...', opts:['stabil mutlak','labil mutlak','labil bersyarat','netral kering','inversi'], ans:2, hints:['SALR < ELR < DALR.'], why:['ELR > SALR.','ELR < DALR.','Benar.','Netral kering jika ELR = DALR.','Inversi jika suhu naik ke atas.'] },
{ id:'m02-07', lv:'m', q:'Albedo planet Bumi kira-kira ...', opts:['0,03','0,1','0,3','0,7','0,9'], ans:2, hints:['30% dipantulkan.'], why:['Terlalu kecil.','Seperti laut.','Benar.','Seperti salju.','Salju segar.'] },
{ id:'m02-08', lv:'h', q:'Udara 30 °C naik di lereng gunung. LCL berada di 1.000 m, puncak gunung 3.000 m (DALR 10 °C/km, SALR 6 °C/km). Suhu parsel di puncak adalah ...', opts:['0 °C','8 °C','12 °C','18 °C','20 °C'], ans:1, hints:['30 − 10×1 − 6×2.'], why:['Itu jika DALR semua.','Benar.','Tidak.','Tidak.','Itu suhu di LCL.'] },
{ id:'m02-09', lv:'h', q:'Inversi suhu dekat permukaan pada pagi hari di kota besar berbahaya karena ...', opts:['memicu badai guntur','udara sangat stabil sehingga polutan terperangkap di dekat permukaan','menyebabkan hujan asam','menurunkan tekanan udara drastis','menaikkan kelembapan menjadi 100%'], ans:1, hints:['Udara dingin di bawah, hangat di atas.'], why:['Inversi menghambat konveksi.','Benar.','Tidak langsung.','Tidak.','Tidak selalu.'] }
];
GUIDE[ID] = [
 { k:['neraca','radiasi','albedo','rumah kaca'], a:'Albedo ±0,3. Matahari: gelombang pendek; Bumi: inframerah. GRK (H₂O, CO₂, CH₄) menyerap IR sehingga permukaan ±15 °C (tanpa GRK ±−18 °C).', alt:'Efek rumah kaca seperti selimut: tidak menghasilkan panas, tetapi menahan panas tubuhmu.' },
 { k:['konduksi','konveksi','radiasi','adveksi','kalor laten'], a:'Konduksi (antar molekul), konveksi (fluida naik-turun), adveksi (horizontal oleh angin), radiasi (EM). Kalor laten dilepas saat kondensasi.', alt:'Konduksi = sendok panas di sup; konveksi = air mendidih bergolak; radiasi = hangatnya api unggun di wajah.' },
 { k:['dalr','salr','lapse rate','adiabatik','elr'], a:'DALR ≈ 10 °C/km (kering), SALR ≈ 4–9 °C/km (jenuh, karena kalor laten), ELR rata-rata 6,5 °C/km.', alt:'Parsel kering “pendingin penuh”, parsel jenuh punya “penghangat” dari kondensasi.' },
 { k:['lcl','dasar awan','titik embun'], a:'LCL ≈ 125 × (T − Td) meter.', alt:'Selisih 1 °C = 125 m. Selisih 8 °C = 1 km.' },
 { k:['stabil','labil','stabilitas','bersyarat','inversi'], a:'ELR > DALR: labil mutlak; SALR < ELR < DALR: labil bersyarat; ELR < SALR: stabil mutlak; inversi: sangat stabil.', alt:'Parsel seperti bola: labil = bola di puncak bukit, stabil = bola di dasar mangkuk.' }
];
OSKEXP[56] = { hints:['Hitung laju penurunan suhu per km.','Apa nama laju penurunan suhu lingkungan terhadap ketinggian?'], why:['Radiasi tidak menjelaskan gradien vertikal suhu seperti ini.','Benar. 0,8 °C per 200 m = 4 °C/km, sebuah lapse rate.','Gradien tekanan horizontal tidak terkait suhu vertikal.','Adveksi adalah perpindahan horizontal.','Inversi berarti suhu naik terhadap ketinggian.'] };
OSKEXP[72] = { hints:['Bandingkan konsentrasi CH₄ (ppm) dengan Ar (±0,93%).'], why:['CH₄ ±1,9 ppm jauh di bawah Ar (±9.300 ppm).','Dalam diktat CO₂ memang gas variabel, tetapi alasan “berubah musiman” bukan definisinya. Soal meminta pernyataan paling tepat terkait pemanasan global, dan C lebih tepat.','Benar.','O₃ (rata-rata < 1 ppm) lebih sedikit daripada CO₂ (±420 ppm).','NO₂ adalah gas renik variabel.'] };
})();
