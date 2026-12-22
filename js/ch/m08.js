/* Chapter m08 – Monsun. Sumber: Diktat Bagian 2 Bab 8 (+ pola hujan monsunal/ekuatorial/lokal Indonesia; di luar diktat). */
(function () {
const ID = 'm08';
CONTENT[ID] = {
  intro: 'Musim hujan dan kemarau di Indonesia tidak diatur kalender, melainkan oleh “napas” raksasa benua Asia dan Australia. Setiap setengah tahun, angin berbalik arah membawa uap air dari samudra atau udara kering dari gurun. Di chapter ini kamu akan memutar kalender dan melihat napas itu terjadi.',
  oskNote: 'Di OSK 2025 ada 1 soal monsun Asia Selatan (no. 53). Monsun juga menjadi dasar soal pola hujan Indonesia, ENSO, dan klasifikasi iklim, jadi pahami mekanismenya.',
  sections: [
  { id: 's1', title: '1. Mekanisme monsun', xp: 25, html: `
<p><b>Monsun</b> = sistem angin yang berbalik arah secara musiman akibat <b>perbedaan sifat termal (kapasitas panas) daratan dan lautan</b>, mirip angin darat-laut tetapi berskala benua dan setengah tahunan.</p>
<ul><li><b>Musim panas</b> belahan bumi: benua lebih panas → tekanan rendah di benua → angin dari laut ke darat membawa uap air → <b>hujan</b>.</li>
<li><b>Musim dingin</b>: benua lebih dingin → tekanan tinggi di benua (misalnya tekanan tinggi Siberia) → angin dari darat ke laut, kering → <b>kemarau</b> di tempat asal angin.</li>
<li>Pergeseran <b>ITCZ</b> mengikuti Matahari memperkuat pola ini, dan Coriolis membelokkan angin ketika melintasi ekuator.</li></ul>
<div class="callout gold">🎯 <b>OSK 2025 no. 53</b>: monsun Asia Selatan (hujan Juni–Agustus, kering Desember–Februari) terutama dipicu oleh <b>perbedaan kapasitas panas antara daratan dan lautan</b>.</div>
<p><b>Kriteria daerah monsun</b>: Khromov, yaitu arah angin dominan bulan Januari vs Juli berbeda ≥ 120°. Ramage menambahkan kecepatan angin prevailing &gt; 3 m/s, dan lainnya. Daerah monsun utama: Afrika Barat, Afrika Timur, Asia Selatan (India), Asia Timur & Tenggara, Australia Utara.</p>`},
  { id: 's2', title: '2. Monsun di Indonesia', xp: 30, html: `
<table class="tbl"><tr><th>Periode</th><th>Nama (Jawa–Nusa Tenggara)</th><th>Asal & sifat</th><th>Musim</th></tr>
<tr><td><b>Des–Feb</b></td><td>Monsun Barat (di Sumatra-Kalimantan barat: Monsun Timur Laut)</td><td>dari tekanan tinggi Asia, melewati Laut Cina Selatan → lembap; berbelok di ekuator</td><td><b>Hujan</b></td></tr>
<tr><td>Mar–Mei</td><td>Pancaroba I</td><td>angin lemah, berubah-ubah</td><td>peralihan, Cb lokal, puting beliung</td></tr>
<tr><td><b>Jun–Agu</b></td><td>Monsun Timur (di Sumatra-Kalimantan barat: Monsun Barat Daya)</td><td>dari tekanan tinggi Australia, melewati laut sempit → <b>kering</b></td><td><b>Kemarau</b></td></tr>
<tr><td>Sep–Nov</td><td>Pancaroba II</td><td>peralihan</td><td>awal musim hujan</td></tr></table>
<p>Pola hujan Indonesia (BMKG, di luar diktat): <b>monsunal</b> (satu puncak sekitar Des–Feb; Jawa, Bali, NTT, Sumatra bagian selatan), <b>ekuatorial</b> (dua puncak sekitar Maret & Oktober saat ekuinoks; Sumatra bagian tengah-utara, Kalimantan), <b>lokal</b> (kebalikan monsunal, puncak Juni–Juli; Maluku, Sulawesi bagian timur).</p>
<div data-sim="lab" data-cfg="m08-mon"></div>
<ul class="summary"><li>Penyebab monsun: beda kapasitas panas darat–laut.</li><li>Des–Feb: Monsun Barat/Asia → hujan (Jawa).</li><li>Jun–Agu: Monsun Timur/Australia → kemarau.</li><li>Pola hujan: monsunal, ekuatorial, lokal.</li></ul>`}
  ],
  missions: [
    { id: 'm-wet', text: 'Temukan puncak Monsun Barat (hujan di Jawa)', xp: 10 },
    { id: 'm-dry', text: 'Temukan puncak Monsun Timur (kemarau di Jawa)', xp: 10 },
    { id: 'm-kh', text: 'Jawab tantangan kriteria Khromov', xp: 15 }
  ]
};
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
SIMCFG['m08-mon'] = {
  title: 'Kalender monsun', sub: 'Geser bulan dan amati tekanan, ITCZ, angin & hujan di Jawa', w: 560, h: 320,
  params: [{ k: 'm', l: 'Bulan', min: 1, max: 12, step: 1, v: 1, u: '', fmt: v => MON[v - 1] }],
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#14385c'); const ph = Math.cos((P.m - 1) / 12 * 2 * Math.PI); // +1 = Januari (musim dingin BBU), -1 = Juli
    const asia = [[60, 0], [500, 0], [500, 70], [380, 90], [300, 70], [230, 100], [150, 80], [60, 90]], aus = [[300, 250], [470, 240], [520, 280], [500, 320], [280, 320], [260, 290]];
    const hot = v => v > 0 ? `rgba(230,100,40,${0.25 + 0.5 * v})` : `rgba(80,140,230,${0.25 - 0.5 * v})`;
    K.poly(asia, hot(-ph)); K.poly(aus, hot(ph)); K.poly([[110, 150], [190, 175], [260, 160], [300, 185], [200, 195], [120, 180]], '#5a8a4a'); K.text('Indonesia', 200, 214, { size: 10 });
    K.text(ph > 0.3 ? 'H' : ph < -0.3 ? 'L' : '', 300, 40, { b: 1, size: 22, c: ph > 0 ? '#7cb8ff' : '#ff8a8a' }); K.text(ph > 0.3 ? 'L' : ph < -0.3 ? 'H' : '', 390, 290, { b: 1, size: 22, c: ph > 0 ? '#ff8a8a' : '#7cb8ff' });
    K.text('Asia', 120, 30, { b: 1 }); K.text('Australia', 360, 270, { b: 1 });
    const itcz = 170 + ph * 60; ctx.setLineDash([8, 5]); K.line(0, itcz, W, itcz - 10, '#f5c542', 2); ctx.setLineDash([]); K.text('ITCZ', 520, itcz - 16, { b: 1, c: '#f5c542', size: 11 });
    K.line(0, 170, W, 170, '#ffffff33', 1); K.text('ekuator', 10, 166, { al: 'left', size: 9, c: K.C.mute });
    const s = Math.abs(ph); if (s > 0.25) for (let i = 0; i < 5; i++) { const x = 90 + i * 75; if (ph > 0) { K.arrow(x + 30, 100, x, 165, '#fff', 2); K.arrow(x, 175, x + 35, 215, '#fff', 2); } else { K.arrow(x, 235, x - 30, 175, '#fff', 2); K.arrow(x - 30, 165, x, 110, '#fff', 2); } }
    S.wet = ph > 0.7; S.dry = ph < -0.7; const rain = Math.max(0, 60 + 260 * (ph + 0.15)); S.rain = rain;
    K.text(`${MON[P.m - 1]}: ${ph > 0.5 ? 'Monsun Barat (Asia), basah' : ph < -0.5 ? 'Monsun Timur (Australia), kering' : 'Pancaroba (peralihan)'}`, 10, 300, { al: 'left', b: 1 });
    K.rect(10, 230, 16, 50, '#0b1220'); K.rect(10, 280 - Math.min(50, rain / 8), 16, Math.min(50, rain / 8), '#5aa8ff'); K.text(`hujan Jawa ±${K.fmt(rain, 0)} mm`, 32, 250, { al: 'left', size: 10 });
  },
  info(P, S) { return S.wet ? 'Benua Asia dingin (tekanan tinggi), Australia panas (tekanan rendah). Angin dari Asia menyeberangi ekuator, dibelokkan Coriolis menjadi angin baratan, dan membawa uap air dari Laut Cina Selatan → musim hujan di Jawa.' : S.dry ? 'Australia dingin (tekanan tinggi), Asia panas (tekanan rendah). Angin timuran dari Australia melintasi laut yang sempit sehingga tetap kering → kemarau di Jawa-NTT, sementara India hujan deras.' : 'Peralihan: perbedaan tekanan Asia-Australia lemah, angin berubah-ubah, dan konveksi lokal (Cb, puting beliung) sering terjadi.'; },
  missions: [{ id: 'm-wet', when: (P, S) => S.wet }, { id: 'm-dry', when: (P, S) => S.dry }],
  challenge() { const a = Math.floor(Math.random() * 8) * 45; const d = [60, 90, 135, 150, 180][Math.floor(Math.random() * 5)]; const b = (a + d) % 360; const ok = d >= 120;
    return { q: `Arah angin dominan suatu daerah pada Januari ${a}° dan pada Juli ${b}°. Menurut kriteria Khromov, apakah daerah ini termasuk daerah monsun?`, opts: ['Ya', 'Tidak'], ans: ok ? 0 : 1, sol: `Perubahan arah = ${d}° ${ok ? '≥' : '<'} 120°.` }; },
  challengeMission: 'm-kh'
};

BANK[ID] = [
{ id:'m08-01', lv:'e', q:'Penyebab utama terjadinya angin monsun adalah ...', opts:['rotasi Bumi','perbedaan pemanasan (kapasitas panas) daratan dan lautan','gempa bumi','arus laut dingin','gravitasi Bulan'], ans:1, hints:['Mirip angin darat-laut.'], why:['Hanya membelokkan.','Benar.','Tidak.','Tidak.','Tidak.'] },
{ id:'m08-02', lv:'e', q:'Musim hujan di Pulau Jawa umumnya terjadi pada bulan ...', opts:['Juni–Agustus','Desember–Februari','Maret–Mei','September–Oktober saja','sepanjang tahun merata'], ans:1, hints:['Monsun Barat.'], why:['Kemarau.','Benar.','Pancaroba.','Awal musim hujan.','Tidak.'] },
{ id:'m08-03', lv:'m', q:'Pada bulan Juli, Australia mengalami musim dingin sehingga ...', opts:['terbentuk tekanan rendah di Australia','terbentuk tekanan tinggi di Australia dan angin bertiup ke arah Asia melalui Indonesia','ITCZ berada di selatan ekuator','angin bertiup dari Asia ke Australia','Jawa mengalami musim hujan'], ans:1, hints:['Benua dingin → tekanan tinggi.'], why:['Terbalik.','Benar.','ITCZ di utara.','Itu Januari.','Jawa kemarau.'] },
{ id:'m08-04', lv:'m', q:'Monsun Timur membawa sedikit uap air ke Jawa karena ...', opts:['bertiup dari Samudra Pasifik','berasal dari benua Australia yang kering dan hanya melewati laut sempit','bertiup di malam hari','dibelokkan ke kutub','suhu terlalu rendah'], ans:1, hints:['Asal & lintasan.'], why:['Tidak.','Benar.','Tidak.','Tidak.','Tidak.'] },
{ id:'m08-05', lv:'m', q:'Pola hujan dengan dua puncak (sekitar Maret dan Oktober) di Indonesia disebut pola ...', opts:['monsunal','ekuatorial','lokal','sabana','gurun'], ans:1, hints:['Mengikuti Matahari melintasi ekuator.'], why:['Satu puncak Des–Feb.','Benar.','Kebalikan monsunal.','Iklim, bukan pola hujan.','Tidak.'] },
{ id:'m08-06', lv:'h', q:'Mengapa angin monsun dari Asia berbelok menjadi angin baratan setelah melintasi ekuator menuju Jawa?', opts:['efek Foehn','gaya Coriolis berubah arah pembelokan (kanan di BBU, kiri di BBS)','pengaruh gunung api','arus Kuroshio','gaya sentripetal'], ans:1, hints:['Pembelokan berubah setelah menyeberang ekuator.'], why:['Tidak.','Benar.','Tidak.','Tidak.','Tidak utama.'] }
];
GUIDE[ID] = [
 { k:['monsun','muson','penyebab','kapasitas panas'], a:'Monsun = angin berbalik musiman karena beda pemanasan darat–laut. Benua panas → L → angin dari laut (hujan); benua dingin → H → angin ke laut (kering).', alt:'Seperti angin darat-laut, tetapi “siang”-nya 6 bulan dan “malam”-nya 6 bulan.' },
 { k:['monsun barat','monsun timur','indonesia','musim hujan','kemarau'], a:'Des–Feb: Monsun Barat (dari Asia, lembap) → hujan di Jawa. Jun–Agu: Monsun Timur (dari Australia, kering) → kemarau.', alt:'“Barat basah, Timur tandus.”' },
 { k:['pola hujan','monsunal','ekuatorial','lokal'], a:'Monsunal (1 puncak Des–Feb), ekuatorial (2 puncak Mar & Okt), lokal (puncak Jun–Jul, Maluku).', alt:'Ekuatorial dua puncak karena Matahari melewati ekuator dua kali setahun.' },
 { k:['khromov','ramage','kriteria'], a:'Khromov: arah angin Januari vs Juli berbeda ≥ 120°. Ramage: ditambah kecepatan angin > 3 m/s, dll.', alt:'Daerah monsun = daerah yang anginnya “putar balik”.' }
];
OSKEXP[53] = { hints:['Apa yang berbeda antara India dan Samudra Hindia saat musim panas?'], why:['Rotasi Bumi hanya membelokkan angin, bukan pemicu.','Benar.','Skala waktu lempeng jutaan tahun.','Arus laut dingin tidak memicu pembalikan angin musiman.','Gempa tidak berhubungan.'] };
})();
