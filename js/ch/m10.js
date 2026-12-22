/* Chapter m10 – El Niño & La Niña. Sumber: Diktat Bagian 2 Bab 10 (+ indeks Niño 3.4/ONI, umpan balik Bjerknes, IOD; di luar diktat). */
(function () {
const ID = 'm10';
CONTENT[ID] = {
  intro: 'Tahun 2015, kebakaran hutan di Kalimantan dan Sumatra menyelimuti Asia Tenggara dengan asap, sementara Peru dilanda banjir. Penyebabnya satu: kolam air hangat raksasa di Pasifik “bergeser” ke timur. Di chapter ini kamu akan mengendalikan angin pasat dan melihat El Niño & La Niña lahir.',
  oskNote: 'Di OSK 2025 ada 1 soal (no. 70: ENSO sebagai variabilitas iklim). ENSO juga penting untuk Oseanografi (upwelling, termoklin) dan untuk menjelaskan kemarau/banjir di Indonesia, jadi sering muncul di OSP.',
  sections: [
  { id: 's1', title: '1. Kondisi normal & sirkulasi Walker', xp: 25, html: `
<p>Normalnya, <b>angin pasat timuran</b> mendorong air permukaan hangat ke Pasifik barat sehingga terbentuk <b>kolam hangat (warm pool)</b> di sekitar Indonesia–Papua (SST &gt; 28–29 °C, muka laut ±40–60 cm lebih tinggi). Di Pasifik timur (Peru), terjadi <b>upwelling</b> air dingin kaya nutrien (perikanan teri Peru), dan <b>termoklin</b> dangkal di timur serta dalam di barat.</p>
<p><b>Sirkulasi Walker</b>: udara naik di Pasifik barat (konveksi, hujan Indonesia) → mengalir ke timur di troposfer atas → turun di Pasifik timur (kering) → kembali ke barat sebagai angin pasat permukaan.</p>`},
  { id: 's2', title: '2. El Niño & La Niña', xp: 30, html: `
<table class="tbl"><tr><th></th><th>El Niño</th><th>La Niña</th></tr>
<tr><td>Angin pasat</td><td>melemah (bahkan berbalik)</td><td>menguat</td></tr>
<tr><td>SST Pasifik tengah-timur</td><td>lebih <b>hangat</b> dari normal</td><td>lebih <b>dingin</b> dari normal</td></tr>
<tr><td>Konveksi/hujan</td><td>bergeser ke Pasifik tengah-timur</td><td>terkonsentrasi di Pasifik barat & Indonesia</td></tr>
<tr><td>Indonesia</td><td><b>kekeringan</b>, kebakaran hutan, kemarau panjang</td><td>curah hujan <b>tinggi</b>, banjir</td></tr>
<tr><td>Peru/Ekuador</td><td>hujan & banjir, upwelling melemah, ikan berkurang</td><td>lebih kering, upwelling kuat</td></tr>
<tr><td>Tekanan</td><td>Darwin naik, Tahiti turun → <b>SOI negatif</b></td><td>Darwin turun, Tahiti naik → <b>SOI positif</b></td></tr></table>
<p><b>ENSO</b> (El Niño–Southern Oscillation) berulang tiap <b>2–7 tahun</b> (rata-rata ±4), sehingga termasuk <b>variabilitas iklim</b> alami. Indikator: <b>SOI</b> (selisih tekanan Tahiti–Darwin) dan <b>anomali SST Niño 3.4</b> (ONI ≥ +0,5 °C selama beberapa bulan = El Niño, ≤ −0,5 °C = La Niña). Umpan balik <b>Bjerknes</b>: pasat lemah → timur makin hangat → gradien tekanan makin lemah → pasat makin lemah.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 70</b>: contoh climate variability adalah <b>ENSO</b>. Pencairan es kutub dan kenaikan suhu abad ke-20 adalah perubahan iklim; bahan bakar fosil adalah penyebab, bukan fenomena; pasang surut bukan fenomena iklim.</div>
<div data-sim="lab" data-cfg="m10-enso"></div>
<p><b>Indian Ocean Dipole (IOD)</b> (di luar diktat): pola SST Samudra Hindia barat vs timur. <b>IOD positif</b> (barat lebih hangat, timur dekat Sumatra-Jawa lebih dingin) → Indonesia barat lebih kering; IOD negatif → lebih basah. IOD dapat memperkuat/melemahkan efek ENSO (2015 & 2019: El Niño/IOD+ → kebakaran hebat).</p>
<div data-sim="sort" data-cfg="m10-imp"></div>
<ul class="summary"><li>Normal: pasat kuat, warm pool di barat, upwelling Peru.</li><li>El Niño: pasat lemah, Pasifik timur hangat, Indonesia kering, SOI negatif.</li><li>La Niña: pasat kuat, Indonesia basah, SOI positif.</li><li>ENSO = variabilitas iklim, periode 2–7 tahun.</li></ul>`}
  ],
  missions: [
    { id: 'm-en', text: 'Picu El Niño dengan melemahkan angin pasat', xp: 15 },
    { id: 'm-ln', text: 'Picu La Niña dengan memperkuat angin pasat', xp: 15 },
    { id: 'm-imp', text: 'Skor ≥ 80% di permainan dampak ENSO', xp: 15 }
  ]
};
SIMCFG['m10-enso'] = {
  title: 'Kendalikan angin pasat', sub: 'Penampang Pasifik ekuatorial: Indonesia (kiri) – Peru (kanan)', w: 560, h: 300, anim: true,
  params: [{ k: 'tw', l: 'Kekuatan angin pasat', min: 0, max: 2, step: 0.05, v: 1, u: '× normal', d: 2 }],
  init(P, S) { S.st = 1; }, step(P, S, dt) { S.st += (P.tw - S.st) * dt * 0.6; },
  draw(ctx, P, S, W, H, K) {
    const s = S.st, an = (1 - s); // anomali: + = El Niño
    K.rect(0, 0, W, 130, '#2a4a7a'); K.poly([[0, 120], [40, 112], [60, 125]], '#5a8a4a'); K.poly([[510, 125], [530, 100], [560, 95], [560, 130]], '#8a6a4a'); K.text('Indonesia', 30, 108, { size: 10 }); K.text('Peru', 535, 90, { size: 10 });
    // laut: lapisan hangat di atas termoklin
    const thW = 130 + 60 + 50 * (s - 1) * 0.8, thE = 130 + 30 - 30 * (s - 1) * 0.9 + an * 25; K.rect(0, 130, W, 170, '#0b2b55');
    K.poly([[0, 130], [W, 130], [W, thE], [0, thW]], '#c8553d'); K.text('termoklin', 280, (thW + thE) / 2 + 14, { size: 10 });
    const wp = Math.max(60, Math.min(480, 120 + an * 260)); const g = ctx.createRadialGradient(wp, 132, 5, wp, 132, 140); g.addColorStop(0, 'rgba(255,80,40,0.9)'); g.addColorStop(1, 'rgba(255,80,40,0)'); ctx.fillStyle = g; ctx.fillRect(0, 130, W, 60); K.text('kolam hangat', wp, 152, { size: 10, b: 1 });
    // awan konveksi di atas warm pool
    K.rect(wp - 45, 30, 90, 70, '#e4e8ee'); K.rect(wp - 70, 26, 140, 10, '#e4e8ee'); for (let i = 0; i < 6; i++) K.line(wp - 30 + i * 12, 102, wp - 34 + i * 12, 126, '#7cb8ff', 1.5);
    // sel Walker
    if (s > 0.35) { K.arrow(wp + 50, 20, 470, 20, '#fff', 2); K.arrow(480, 25, 480, 100, '#fff', 2); for (let i = 0; i < 3; i++) { const x = 470 - ((S.t * 60 * s + i * 120) % 380); K.arrow(x, 116, x - 40 * s, 116, '#fff', 2); } }
    else for (let i = 0; i < 3; i++) { const x = 90 + ((S.t * 40 + i * 120) % 300); K.arrow(x, 116, x + 30, 116, '#ffd54a', 2); }
    if (s > 0.8) for (let i = 0; i < 4; i++) K.arrow(470 + i * 10, 260, 480 + i * 10, 140, '#5aa8ff', 1.5);
    S.state = an > 0.35 ? 'El Niño' : an < -0.35 ? 'La Niña' : 'Normal'; const soi = Math.round(-an * 20);
    K.text(S.state, 280, 280, { b: 1, size: 16, c: S.state === 'El Niño' ? '#ff8a8a' : S.state === 'La Niña' ? '#7cb8ff' : '#fff' }); K.text(`SOI ≈ ${soi > 0 ? '+' : ''}${soi}`, 420, 280, { b: 1 }); K.text(`anomali SST Pasifik timur ≈ ${an > 0 ? '+' : ''}${K.fmt(an * 2.5, 1)} °C`, 20, 280, { al: 'left', size: 11 });
  },
  info(P, S) { return S.state === 'El Niño' ? 'Pasat melemah → air hangat “meluncur” ke timur, termoklin timur menurun, upwelling Peru melemah. Konveksi pindah ke Pasifik tengah sehingga Indonesia kekeringan.' : S.state === 'La Niña' ? 'Pasat menguat → air hangat menumpuk di barat, upwelling Peru kuat, sel Walker kuat. Hujan berlebih di Indonesia.' : 'Kondisi normal: sel Walker aktif, warm pool di Pasifik barat, upwelling di Peru.'; },
  missions: [{ id: 'm-en', when: (P, S) => S.state === 'El Niño' }, { id: 'm-ln', when: (P, S) => S.state === 'La Niña' }]
};
SIMCFG['m10-imp'] = { title: 'El Niño atau La Niña?', mission: 'm-imp',
  bins: [{ k: 'en', l: 'El Niño' }, { k: 'ln', l: 'La Niña' }],
  items: [{ t: 'Kemarau panjang & kebakaran hutan di Kalimantan', b: 'en' }, { t: 'Banjir di Peru & Ekuador', b: 'en' }, { t: 'Angin pasat sangat kuat', b: 'ln' }, { t: 'SOI bernilai positif besar', b: 'ln' },
    { t: 'SST Pasifik timur lebih hangat 2 °C dari normal', b: 'en' }, { t: 'Curah hujan tinggi & banjir di Indonesia', b: 'ln' }, { t: 'Tangkapan ikan teri Peru anjlok', b: 'en' }, { t: 'Upwelling Peru sangat kuat', b: 'ln' }] };

BANK[ID] = [
{ id:'m10-01', lv:'e', q:'Dampak El Niño bagi sebagian besar wilayah Indonesia adalah ...', opts:['banjir','kekeringan','salju','tsunami','gempa'], ans:1, hints:['Konveksi bergeser ke timur.'], why:['La Niña.','Benar.','Tidak.','Tidak.','Tidak.'] },
{ id:'m10-02', lv:'e', q:'Indeks SOI dihitung dari selisih tekanan udara antara ...', opts:['Jakarta–Sydney','Tahiti–Darwin','Lima–Manila','Hawaii–Tokyo','Bali–Fiji'], ans:1, hints:['Pasifik timur vs barat.'], why:['Tidak.','Benar.','Tidak.','Tidak.','Tidak.'] },
{ id:'m10-03', lv:'m', q:'Selama La Niña, angin pasat ...', opts:['melemah','menguat','berbalik ke barat','hilang','tidak berubah'], ans:1, hints:['Kebalikan El Niño.'], why:['El Niño.','Benar.','El Niño kuat.','Tidak.','Berubah.'] },
{ id:'m10-04', lv:'m', q:'SOI negatif yang berkepanjangan menandakan ...', opts:['La Niña','El Niño','IOD negatif','monsun barat kuat','normal'], ans:1, hints:['Tekanan Tahiti di bawah normal.'], why:['SOI positif.','Benar.','Indeks lain.','Tidak.','Tidak.'] },
{ id:'m10-05', lv:'m', q:'Periode berulangnya ENSO umumnya ...', opts:['setiap tahun','2–7 tahun','11 tahun','30 tahun','100 tahun'], ans:1, hints:['Rata-rata ±4 tahun.'], why:['Itu siklus musiman.','Benar.','Siklus Matahari.','Normal iklim.','Tidak.'] },
{ id:'m10-06', lv:'h', q:'Mengapa El Niño menurunkan hasil tangkapan ikan di Peru?', opts:['air laut terlalu asin','upwelling air dingin kaya nutrien melemah karena termoklin di timur menjadi lebih dalam','arus balik membawa predator','angin pasat menguat','laut membeku'], ans:1, hints:['Nutrien berasal dari bawah termoklin.'], why:['Tidak.','Benar.','Tidak utama.','Terbalik.','Tidak.'] },
{ id:'m10-07', lv:'h', q:'IOD positif yang terjadi bersamaan dengan El Niño akan menyebabkan wilayah Indonesia bagian barat ...', opts:['lebih basah','lebih kering (efek saling memperkuat)','tidak berpengaruh','mengalami salju','mengalami siklon tropis'], ans:1, hints:['IOD+: perairan barat Sumatra lebih dingin.'], why:['Terbalik.','Benar.','Berpengaruh.','Tidak.','Tidak langsung.'] }
];
GUIDE[ID] = [
 { k:['el nino','el niño','kekeringan','kemarau'], a:'El Niño: pasat melemah, Pasifik tengah-timur hangat, konveksi bergeser ke timur → Indonesia kering, Peru banjir, SOI negatif.', alt:'Seperti air di bak mandi yang didorong ke satu sisi (pasat): saat dorongan berhenti, air hangat mengalir kembali ke sisi lain.' },
 { k:['la nina','la niña','banjir'], a:'La Niña: pasat menguat, warm pool di barat, Indonesia basah, upwelling Peru kuat, SOI positif.', alt:'La Niña = “normal yang berlebihan”.' },
 { k:['walker','sirkulasi','pasat','termoklin','upwelling'], a:'Sirkulasi Walker: naik di Pasifik barat, ke timur di atas, turun di timur, kembali sebagai pasat. Termoklin dalam di barat, dangkal di timur (upwelling).', alt:'Sel Walker seperti ban berjalan raksasa di atas Pasifik.' },
 { k:['soi','oni','nino 3.4','indeks'], a:'SOI = selisih tekanan Tahiti–Darwin; negatif = El Niño. ONI/Niño 3.4 ≥ +0,5 °C = El Niño; ≤ −0,5 °C = La Niña.', alt:'SOI negatif seperti nilai merah di rapor: tanda El Niño.' },
 { k:['iod','dipole','samudra hindia'], a:'IOD+: Samudra Hindia barat hangat, timur (Sumatra-Jawa) dingin → Indonesia barat kering. IOD− sebaliknya.', alt:'IOD adalah “sepupu” ENSO di Samudra Hindia.' }
];
OSKEXP[70] = { hints:['Mana yang merupakan fluktuasi alami berulang?'], why:['Itu dampak perubahan iklim.','Benar.','Itu perubahan iklim (tren).','Itu penyebab, bukan fenomena iklim.','Pasang surut adalah fenomena astronomis-oseanografis harian, bukan iklim.'] };
})();
