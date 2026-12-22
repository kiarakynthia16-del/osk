/* Chapter m11 – Observasi Meteorologi. Sumber: Diktat Bagian 2 Bab 11 (+ rumus psikrometer, rain fade, prinsip radar; di luar diktat). */
(function () {
const ID = 'm11';
CONTENT[ID] = {
  intro: 'Setiap 6 jam, ribuan stasiun di seluruh dunia mengukur cuaca pada detik yang sama, lalu mengirimkannya dalam kode-kode rahasia yang disebut sinop. Di chapter ini kamu belajar alat-alat di taman meteorologi dan memecahkan “sandi” simbol stasiun di peta cuaca.',
  oskNote: 'Di OSK 2025 ada 1 soal (no. 59): gangguan sinyal saat hujan lebat (pelemahan gelombang elektromagnetik). Soal alat ukur dan pembacaan simbol sinop juga cukup sering muncul.',
  sections: [
  { id: 's1', title: '1. Jaringan & jadwal observasi', xp: 15, html: `
<p>Data meteorologi berasal dari: (1) pengamatan permukaan & udara atas, (2) <b>penginderaan jauh</b> (satelit, radar, lidar), (3) analisis <b>model numerik</b>. Negara anggota WMO melakukan <b>observasi sinoptik</b> serentak pada <b>00, 06, 12, 18 UTC</b> (sebagian stasiun tiap 3 jam atau 1 jam). Ingat: WIB = UTC + 7, sehingga 00 UTC = 07.00 WIB.</p>`},
  { id: 's2', title: '2. Taman alat meteorologi', xp: 30, html: `
<table class="tbl"><tr><th>Alat</th><th>Mengukur</th><th>Catatan</th></tr>
<tr><td><b>Sangkar Stevenson</b></td><td>melindungi termometer</td><td>putih, berkisi-kisi, ±1,2–2 m di atas tanah, pintu menghadap utara/selatan (tidak terkena Matahari langsung)</td></tr>
<tr><td><b>Psikrometer</b> (bola basah–kering)</td><td>suhu, RH, titik embun</td><td>penguapan mendinginkan bola basah; makin kering udara, makin besar selisihnya</td></tr>
<tr><td>Termometer maksimum</td><td>suhu tertinggi 24 jam</td><td>air raksa, ada penyempitan pipa kapiler</td></tr>
<tr><td>Termometer minimum</td><td>suhu terendah 24 jam</td><td>alkohol dengan indeks kaca, horizontal</td></tr>
<tr><td>Termohigrograf</td><td>mencatat suhu & RH kontinu</td><td>rambut (higrometer) & bimetal</td></tr>
<tr><td><b>Campbell-Stokes</b></td><td>lama penyinaran Matahari</td><td>bola kaca membakar kertas pias</td></tr>
<tr><td>Penakar hujan</td><td>curah hujan</td><td>manual (OBS), Hellmann (pelampung), tipping bucket (jungkat-jungkit)</td></tr>
<tr><td>Panci evaporasi (Class A) / Piche</td><td>penguapan</td><td>diameter 122 cm, tinggi 25,4 cm</td></tr>
<tr><td>Lisimeter</td><td>evapotranspirasi</td><td>bejana tanah bervegetasi</td></tr>
<tr><td>Barometer (air raksa/aneroid)</td><td>tekanan udara</td><td>barograf = pencatat</td></tr>
<tr><td>Anemometer & wind vane</td><td>kecepatan & arah angin</td><td>standar tinggi <b>10 m</b></td></tr>
<tr><td>Piranometer / pirgeometer</td><td>radiasi Matahari / inframerah</td><td></td></tr>
<tr><td>Termometer tanah</td><td>suhu tanah 0–100 cm</td><td></td></tr>
<tr><td><b>AWS</b></td><td>semua parameter otomatis</td><td>dengan data logger</td></tr></table>
<p><b>Udara atas</b>: <b>radiosonde</b> (balon + sensor P, T, RH + GPS untuk angin), pilot balloon, dropsonde. <b>Penginderaan jauh</b>: satelit (Himawari, geostasioner ±36.000 km), <b>radar cuaca</b> (memancarkan gelombang mikro dan mengukur pantulan dari butir hujan; reflektivitas dBZ ~ intensitas hujan; Doppler → kecepatan radial), lidar, SODAR, wind profiler.</p>
<div data-sim="lab" data-cfg="m11-psy"></div>
<div data-sim="sort" data-cfg="m11-inst"></div>`},
  { id: 's3', title: '3. Gelombang EM & hujan', xp: 15, html: `
<p>Tetes hujan menyerap dan menghamburkan gelombang mikro, terutama pada frekuensi tinggi (Ku-band 12–18 GHz untuk TV satelit/parabola, Ka-band untuk internet satelit). Efek ini disebut <b>rain fade/atenuasi hujan</b>. Prinsip yang sama dipakai radar cuaca untuk “melihat” hujan.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 59</b>: saat hujan ekstrem, sinyal internet & TV parabola terganggu karena <b>curah hujan tinggi mengganggu penjalaran gelombang elektromagnetik</b>. Hujan tidak mengubah energi Matahari untuk sinyal, angin tidak membelokkan sinyal, dan pH atau ozon tidak berperan.</div>`},
  { id: 's4', title: '4. Peta sinoptik & simbol stasiun', xp: 30, html: `
<ul><li><b>Tutupan awan</b>: lingkaran diisi dalam <b>oktas</b> (perdelapan langit): 0 = cerah, 8 = tertutup penuh.</li>
<li><b>Angin</b>: batang menunjuk <b>arah datangnya angin</b>; garis panjang = 10 knot, pendek = 5 knot, bendera (segitiga) = 50 knot.</li>
<li><b>Tekanan</b> (3 digit terakhir dalam 0,1 hPa): jika &gt; 500, tambahkan 9 di depan lalu bagi 10 (675 → 967,5 hPa). Jika &lt; 500, tambahkan 10 di depan lalu bagi 10 (198 → 1019,8 hPa).</li>
<li>Suhu udara (kiri atas), titik embun (kiri bawah), cuaca saat ini (kiri, simbol), tendensi tekanan (kanan).</li></ul>
<p>Garis kontur: <b>isobar</b> (tekanan), <b>isoterm</b> (suhu), <b>isohyet</b> (curah hujan), <b>isotach</b> (kecepatan angin).</p>
<div data-sim="lab" data-cfg="m11-sinop"></div>
<ul class="summary"><li>Sinoptik: 00, 06, 12, 18 UTC.</li><li>Psikrometer: selisih bola basah–kering besar = udara kering.</li><li>Anemometer 10 m; Campbell-Stokes untuk lama penyinaran.</li><li>Kode tekanan: &gt; 500 → 9xx,x; &lt; 500 → 10xx,x.</li><li>Rain fade: hujan melemahkan gelombang mikro.</li></ul>`}
  ],
  missions: [
    { id: 'm-psy', text: 'Buat udara jenuh (RH 100%) dengan psikrometer', xp: 10 },
    { id: 'm-inst', text: 'Skor ≥ 80% di permainan alat meteorologi', xp: 15 },
    { id: 'm-sin', text: 'Pecahkan sandi tekanan/angin sinop', xp: 20 }
  ]
};
const es = T => 6.112 * Math.exp(17.62 * T / (243.12 + T));
SIMCFG['m11-psy'] = {
  title: 'Psikrometer', sub: 'Bola kering & bola basah → RH dan titik embun (P = 1000 hPa)', w: 560, h: 240,
  params: [{ k: 't', l: 'Bola kering', min: 15, max: 38, step: 0.5, v: 30, u: '°C', d: 1 }, { k: 'dw', l: 'Selisih bola kering − basah', min: 0, max: 12, step: 0.5, v: 4, u: '°C', d: 1 }],
  draw(ctx, P, S, W, H, K) {
    const tw = P.t - P.dw; const e = es(tw) - 0.00066 * 1000 * (1 + 0.00115 * tw) * P.dw; const rh = Math.max(0, Math.min(100, e / es(P.t) * 100)); const a = Math.log(Math.max(e, 0.01) / 6.112); const td = 243.12 * a / (17.62 - a); S.rh = rh;
    K.rect(0, 0, W, H, '#0d1016'); const th = (x, T, lbl, wet) => { K.rect(x - 6, 30, 12, 160, '#dde3ea'); K.circle(x, 196, 14, wet ? '#7cb8ff' : '#dde3ea'); K.rect(x - 3, 190 - (T + 5) * 3.5, 6, (T + 5) * 3.5, '#e05050'); K.circle(x, 196, 9, '#e05050'); K.text(lbl, x, 225, { size: 11 }); K.text(K.fmt(T, 1) + ' °C', x, 22, { b: 1 }); };
    th(80, P.t, 'bola kering', false); th(160, tw, 'bola basah', true);
    K.text(`RH ≈ ${K.fmt(rh, 0)}%`, 260, 90, { al: 'left', b: 1, size: 20 }); K.text(`titik embun ≈ ${K.fmt(td, 1)} °C`, 260, 122, { al: 'left', size: 14 }); K.text(`LCL ≈ ${K.fmt(125 * (P.t - td), 0)} m`, 260, 148, { al: 'left', size: 12, c: K.C.mute });
  },
  info(P, S) { return P.dw === 0 ? 'Bola basah = bola kering: tidak ada penguapan karena udara sudah jenuh (RH 100%), sering saat kabut/hujan.' : 'Air menguap dari kain kasa dan menyerap kalor laten, sehingga bola basah lebih dingin. Makin kering udara, makin cepat penguapan dan makin besar selisihnya.'; },
  missions: [{ id: 'm-psy', when: (P, S) => S.rh >= 99.5 }]
};
function newSin(S) { S.dir = [0, 45, 90, 135, 180, 225, 270, 315][Math.floor(Math.random() * 8)]; S.spd = 5 * (1 + Math.floor(Math.random() * 14)); S.cc = Math.floor(Math.random() * 9); const p = 980 + Math.random() * 45; S.p = Math.round(p * 10) / 10; S.code = String(Math.round(S.p * 10) % 1000).padStart(3, '0'); S.T = 22 + Math.floor(Math.random() * 12); S.Td = S.T - 1 - Math.floor(Math.random() * 8); }
SIMCFG['m11-sinop'] = {
  title: 'Simbol stasiun sinop', sub: 'Klik simbol untuk stasiun baru', w: 560, h: 260,
  init(P, S) { newSin(S); }, click(P, x, y, S) { newSin(S); },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#f3efe2'); const cx = 200, cy = 130; K.circle(cx, cy, 16, '#fff', '#111', 2);
    if (S.cc > 0) { ctx.fillStyle = '#111'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 16, -Math.PI / 2, -Math.PI / 2 + S.cc / 8 * 2 * Math.PI); ctx.closePath(); ctx.fill(); }
    const a = (S.dir - 90) * Math.PI / 180; const ex = cx + 90 * Math.cos(a), ey = cy + 90 * Math.sin(a); K.line(cx + 16 * Math.cos(a), cy + 16 * Math.sin(a), ex, ey, '#111', 2);
    let v = S.spd, k = 0; const pa = a + Math.PI / 2 * (1), bx = i => ex - i * 10 * Math.cos(a), by = i => ey - i * 10 * Math.sin(a);
    while (v >= 50) { K.poly([[bx(k), by(k)], [bx(k) + 22 * Math.cos(a - 1.2), by(k) + 22 * Math.sin(a - 1.2)], [bx(k + 1), by(k + 1)]], '#111'); v -= 50; k += 1.3; }
    while (v >= 10) { K.line(bx(k), by(k), bx(k) + 24 * Math.cos(a - 1.2), by(k) + 24 * Math.sin(a - 1.2), '#111', 2); v -= 10; k += 1; }
    if (v >= 5) { if (k === 0) k = 1; K.line(bx(k), by(k), bx(k) + 12 * Math.cos(a - 1.2), by(k) + 12 * Math.sin(a - 1.2), '#111', 2); }
    K.text(String(S.T), cx - 34, cy - 14, { b: 1, c: '#c00' }); K.text(String(S.Td), cx - 34, cy + 26, { b: 1, c: '#060' }); K.text(S.code, cx + 34, cy - 14, { b: 1, c: '#111', al: 'left' });
    K.text('U ↑', 520, 24, { b: 1, c: '#111' }); K.text('Klik untuk stasiun baru', 440, 250, { size: 10, c: '#555' });
  },
  info(P, S) { return 'Merah = suhu udara, hijau = titik embun, kanan atas = kode tekanan. Batang angin menunjuk arah <b>datangnya</b> angin.'; },
  challenge() { const ty = Math.random() < 0.5; if (ty) { const p = Math.round((985 + Math.random() * 40) * 10) / 10; const c = String(Math.round(p * 10) % 1000).padStart(3, '0'); return { q: `Kode tekanan pada simbol stasiun tertulis <b>${c}</b>. Berapa tekanan (hPa)?`, ans: p, tol: 0.0001, abs: 0.05, unit: 'hPa', sol: `${+c > 500 ? '9' : '10'}${c} ÷ 10 = ${String(p).replace('.', ',')} hPa.`, hint: '> 500: tambah 9 di depan; < 500: tambah 10; lalu bagi 10.' }; }
    const n50 = Math.random() < 0.3 ? 1 : 0, n10 = Math.floor(Math.random() * 4), n5 = Math.random() < 0.5 ? 1 : 0; let m5 = n5; if (!n50 && !n10 && !m5) m5 = 1; const v = 50 * n50 + 10 * n10 + 5 * m5;
    return { q: `Batang angin memiliki ${n50} bendera, ${n10} garis panjang, dan ${m5} garis pendek. Berapa kecepatan anginnya (knot)?`, ans: v, tol: 0, abs: 0.1, unit: 'knot', sol: `${n50}×50 + ${n10}×10 + ${m5}×5 = ${v} knot ≈ ${(v * 0.514).toFixed(1).replace('.', ',')} m/s.` }; },
  challengeMission: 'm-sin'
};
SIMCFG['m11-inst'] = { title: 'Alat apa yang dipakai?', mission: 'm-inst',
  bins: [{ k: 'psy', l: 'Psikrometer' }, { k: 'cs', l: 'Campbell-Stokes' }, { k: 'ane', l: 'Anemometer' }, { k: 'rg', l: 'Penakar hujan' }, { k: 'bar', l: 'Barometer' }, { k: 'rs', l: 'Radiosonde' }, { k: 'pan', l: 'Panci evaporasi' }],
  items: [{ t: 'Mengukur kelembapan relatif dari dua termometer', b: 'psy' }, { t: 'Lama penyinaran Matahari (bekas bakaran kertas pias)', b: 'cs' }, { t: 'Kecepatan angin pada ketinggian 10 m', b: 'ane' },
    { t: 'Curah hujan dengan mekanisme jungkat-jungkit', b: 'rg' }, { t: 'Tekanan udara (aneroid)', b: 'bar' }, { t: 'Profil suhu-kelembapan hingga 30 km', b: 'rs' }, { t: 'Penguapan dari panci berdiameter 122 cm', b: 'pan' }, { t: 'Titik embun di dalam sangkar Stevenson', b: 'psy' }] };

BANK[ID] = [
{ id:'m11-01', lv:'e', q:'Alat untuk mengukur lama penyinaran Matahari adalah ...', opts:['piranometer','Campbell-Stokes','anemometer','barometer','lisimeter'], ans:1, hints:['Bola kaca.'], why:['Intensitas radiasi.','Benar.','Angin.','Tekanan.','Evapotranspirasi.'] },
{ id:'m11-02', lv:'e', q:'Observasi sinoptik utama dilakukan setiap ...', opts:['1 jam','3 jam','6 jam pada 00, 06, 12, 18 UTC','12 jam','24 jam'], ans:2, hints:['Empat kali sehari.'], why:['Sebagian stasiun.','Sebagian stasiun.','Benar.','Radiosonde biasanya 00 & 12 UTC.','Tidak.'] },
{ id:'m11-03', lv:'e', q:'Garis yang menghubungkan tempat dengan curah hujan sama disebut ...', opts:['isobar','isoterm','isohyet','isotach','isohips'], ans:2, hints:['Hyetos = hujan.'], why:['Tekanan.','Suhu.','Benar.','Kecepatan angin.','Ketinggian.'] },
{ id:'m11-04', lv:'m', q:'Kode tekanan 123 pada simbol stasiun berarti ...', opts:['912,3 hPa','1012,3 hPa','1123 hPa','123 hPa','1001,23 hPa'], ans:1, hints:['< 500: tambah 10.'], why:['Itu untuk kode > 500.','Benar.','Tidak.','Tidak.','Tidak.'] },
{ id:'m11-05', lv:'m', q:'Batang angin dengan satu bendera dan dua garis panjang menunjukkan kecepatan ...', opts:['25 knot','52 knot','70 knot','120 knot','7 knot'], ans:2, hints:['Bendera 50, garis panjang 10.'], why:['Tidak.','Tidak.','Benar.','Tidak.','Tidak.'] },
{ id:'m11-06', lv:'m', q:'Jika suhu bola basah sama dengan bola kering, maka ...', opts:['RH 0%','RH 50%','udara jenuh (RH 100%)','termometer rusak','suhu sangat tinggi'], ans:2, hints:['Tidak ada penguapan.'], why:['Terbalik.','Tidak.','Benar.','Belum tentu.','Tidak relevan.'] },
{ id:'m11-07', lv:'h', q:'Radar cuaca dapat mendeteksi intensitas hujan karena ...', opts:['memancarkan gelombang mikro yang dipantulkan butir hujan; makin besar/banyak butir, makin kuat pantulan (reflektivitas)','mengukur suhu awan','mendengar suara hujan','memotret awan dengan cahaya tampak','mengukur tekanan'], ans:0, hints:['dBZ.'], why:['Benar.','Itu satelit inframerah.','Tidak.','Itu satelit visible.','Tidak.'] },
{ id:'m11-08', lv:'h', q:'Pengamatan sinoptik pukul 12.00 UTC di Jakarta dilakukan pukul ... WIB.', opts:['05.00','12.00','19.00','00.00','07.00'], ans:2, hints:['WIB = UTC + 7.'], why:['Tidak.','Tidak.','Benar.','Tidak.','Itu 00 UTC.'] }
];
GUIDE[ID] = [
 { k:['sinoptik','utc','jadwal','wmo'], a:'Observasi sinoptik serentak 00, 06, 12, 18 UTC (WIB = UTC + 7).', alt:'Seperti absen serentak seluruh dunia setiap 6 jam.' },
 { k:['psikrometer','bola basah','kelembapan'], a:'Psikrometer: bola kering = suhu udara; bola basah lebih dingin karena penguapan. Selisih besar = udara kering. Sama = jenuh.', alt:'Seperti keluar dari kolam: makin kering udaranya, makin dingin rasanya.' },
 { k:['alat','campbell','anemometer','barometer','penakar','lisimeter','evaporasi','sangkar'], a:'Campbell-Stokes (penyinaran), anemometer (angin, 10 m), barometer (tekanan), penakar hujan (OBS/Hellmann/tipping bucket), panci evaporasi, lisimeter (evapotranspirasi), sangkar Stevenson.', alt:'Taman alat = kotak P3K cuaca.' },
 { k:['radiosonde','radar','satelit','penginderaan'], a:'Radiosonde: profil P, T, RH, angin. Radar: pantulan gelombang mikro dari butir hujan (dBZ). Satelit: citra visible/IR/uap air.', alt:'Radar = senter yang menyorot hujan dan melihat pantulannya.' },
 { k:['simbol','sinop','oktas','batang angin','kode tekanan'], a:'Oktas 0–8. Batang angin dari arah datang: panjang 10 kt, pendek 5 kt, bendera 50 kt. Tekanan: > 500 → 9.., < 500 → 10.., lalu bagi 10.', alt:'Kode 675 → “9675” → 967,5 hPa.' },
 { k:['rain fade','sinyal','parabola','gelombang elektromagnetik'], a:'Hujan lebat menyerap & menghamburkan gelombang mikro (Ku/Ka-band) sehingga sinyal satelit melemah (rain fade).', alt:'Seperti suara yang teredam saat melewati tirai air.' }
];
OSKEXP[59] = { hints:['Apa yang dilalui sinyal satelit dari angkasa ke parabola saat hujan lebat?'], why:['Energi Matahari tidak terkait penjalaran sinyal.','Angin tidak membelokkan gelombang EM.','Ozon tidak berubah signifikan saat hujan.','pH tidak menghalangi gelombang EM.','Benar. Tetes hujan menyerap & menghamburkan gelombang mikro (rain fade).'] };
})();
