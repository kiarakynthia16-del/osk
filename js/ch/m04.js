/* Chapter m04 – Massa Udara & Front. Sumber: Diktat Bagian 2 Bab 4 (+ simbol peta front; di luar diktat). */
(function () {
const ID = 'm04';
CONTENT[ID] = {
  intro: 'Bayangkan dua “tim” udara raksasa, satu dingin-kering dari Siberia dan satu hangat-lembap dari Pasifik, bertemu di garis depan (front). Cara mereka bertabrakan menentukan apakah besok gerimis seharian atau badai petir singkat.',
  oskNote: 'Di OSK 2025 ada 1 soal awan di depan front hangat (no. 52). Front jarang memengaruhi cuaca Indonesia secara langsung, tetapi sangat sering keluar di olimpiade karena urutan awannya khas.',
  sections: [
  { id: 's1', title: '1. Massa udara', xp: 20, html: `
<p><b>Massa udara</b> = badan udara berukuran ratusan–ribuan km dengan suhu, kelembapan, dan lapse rate yang relatif seragam. Sifatnya ditentukan oleh daerah sumber (biasanya wilayah luas yang datar dan seragam, dengan udara yang lama diam di sana).</p>
<table class="tbl"><tr><th>Kode</th><th>Arti</th><th>Sifat</th></tr>
<tr><td><b>c</b> (continental)</td><td>sumber daratan</td><td>kering</td></tr><tr><td><b>m</b> (maritime)</td><td>sumber lautan</td><td>lembap</td></tr>
<tr><td><b>T</b> (tropical)</td><td>lintang rendah</td><td>hangat</td></tr><tr><td><b>P</b> (polar)</td><td>lintang tinggi</td><td>dingin</td></tr><tr><td><b>A</b> (arctic/antarctic)</td><td>kutub</td><td>sangat dingin</td></tr></table>
<p>Kombinasi: <b>cT</b> (gurun: panas kering), <b>mT</b> (laut tropis: hangat lembap), <b>cP</b> (Siberia/Kanada: dingin kering), <b>mP</b> (laut lintang tinggi: sejuk lembap), <b>cA</b>, <b>mA</b>. Massa udara dapat <b>termodifikasi</b> saat bergerak (misalnya cP melewati laut hangat menjadi lebih lembap & labil).</p>
<div data-sim="sort" data-cfg="m04-mass"></div>`},
  { id: 's2', title: '2. Empat jenis front', xp: 30, html: `
<p><b>Front</b> = zona transisi selebar ±100–200 km antara dua massa udara dengan gradien suhu dan kelembapan horizontal yang besar. Front dominan di lintang menengah dan berasosiasi dengan siklon ekstratropis.</p>
<div class="two-col"><div class="card-in"><h4>🔴 Front hangat</h4><p>Udara hangat naik perlahan di atas udara dingin. Kemiringan landai (±1:100–1:200, diktat: 0,5–1°). Urutan awan saat front mendekat: <b>Ci → Cs (halo) → As → Ns</b>. Hujan merata, lama, ringan–sedang, terjadi <b>di depan</b> front. Setelah lewat: suhu naik, lebih lembap.</p></div>
<div class="card-in"><h4>🔵 Front dingin</h4><p>Udara dingin (rapat) mendesak di bawah udara hangat dan mengangkatnya tajam. Kemiringan curam (±1:50–1:100, diktat ±2°). Awan konvektif <b>Cu – Cb</b>, hujan lebat singkat di pita sempit, kadang badai petir/hujan es. Setelah lewat: langit cepat cerah, suhu & kelembapan turun, tekanan naik, angin berbelok.</p></div>
<div class="card-in"><h4>🟣 Front oklusi</h4><p>Front dingin bergerak lebih cepat dan menyusul front hangat, sehingga udara hangat terangkat dari permukaan. <b>Oklusi dingin</b>: udara di belakang front dingin lebih dingin dari udara di depan front hangat. <b>Oklusi hangat</b>: sebaliknya.</p></div>
<div class="card-in"><h4>🔴🔵 Front stasioner</h4><p>Batas yang hampir diam: kedua massa udara tetap bergerak sejajar front. Cuaca mendung/hujan dapat bertahan berhari-hari (contoh: Meiyu/Baiu di Asia Timur).</p></div></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 52</b>: awan yang paling umum di depan front hangat adalah <b>nimbostratus</b> (pembawa hujan merata). Awan sirus tampak paling awal dan paling jauh, tetapi Ns adalah awan hujan utama front hangat. Kumulonimbus khas front dingin.</div>
<div data-sim="lab" data-cfg="m04-front"></div>`},
  { id: 's3', title: '3. Front di peta cuaca & siklon lintang menengah', xp: 15, html: `
<p>Simbol: front dingin = garis biru dengan <b>segitiga</b> menunjuk arah gerak; front hangat = garis merah dengan <b>setengah lingkaran</b>; oklusi = ungu dengan keduanya selang-seling; stasioner = merah-biru berlawanan sisi.</p>
<p><b>Siklus siklon ekstratropis</b> (teori front kutub Norwegia): gelombang kecil pada front stasioner → sektor hangat terbentuk antara front hangat (depan) dan front dingin (belakang) → front dingin menyusul → oklusi → siklon melemah. Di BBU sistem bergerak dari barat ke timur mengikuti angin baratan.</p>
<div data-sim="order" data-cfg="m04-seq"></div>
<ul class="summary"><li>c/m = darat/laut; T/P/A = tropis/polar/arktik.</li><li>Front hangat: landai, Ci→Cs→As→Ns, hujan lama.</li><li>Front dingin: curam, Cb, hujan lebat singkat, lalu cerah & dingin.</li><li>Oklusi: front dingin menyusul front hangat.</li></ul>`}
  ],
  missions: [
    { id: 'm-mass', text: 'Skor ≥ 80% di permainan massa udara', xp: 15 },
    { id: 'm-wf', text: 'Biarkan front hangat melewati kota sampai tuntas', xp: 15 },
    { id: 'm-cf', text: 'Biarkan front dingin melewati kota sampai tuntas', xp: 15 },
    { id: 'm-seq', text: 'Urutkan awan saat front hangat mendekat', xp: 15 }
  ]
};
SIMCFG['m04-front'] = {
  title: 'Penampang front', sub: 'Geser posisi front terhadap kota (pengamat di tengah)', w: 560, h: 270,
  modes: [['w', 'Front hangat'], ['c', 'Front dingin']],
  params: [{ k: 'x', l: 'Jarak front dari kota', min: -300, max: 900, step: 10, v: 900, u: 'km', fmt: v => v > 0 ? v + ' km (belum tiba)' : v === 0 ? 'tepat di kota' : -v + ' km (sudah lewat)' }],
  init(P, S) { S.wDone = S.cDone = false; }, onMode(P, S) {},
  draw(ctx, P, S, W, H, K) {
    const town = 280, sc = 0.25; const fx = town + P.x * sc; K.rect(0, 0, W, H, '#1a2a44');
    const warm = P.mode === 'w'; const sl = 0.85;
    const cl = (x0, x1, y, h, c) => { const a = Math.max(0, Math.min(x0, x1)), b = Math.min(W, Math.max(x0, x1)); if (b > a) K.rect(a, y, b - a, h, c); };
    if (warm) { K.rect(0, 0, W, 240, '#8a4a2a55'); K.poly([[fx, 240], [fx - 260, 240 - 260 * sl], [fx - 900, 240 - 260 * sl], [fx - 900, 240]], '#2d5a9a');
      K.text('udara dingin', Math.max(50, fx - 120), 232, { size: 11 }); K.text('udara hangat (naik perlahan di atas udara dingin)', Math.min(W - 150, fx + 150), 60, { size: 11 });
      cl(fx - 55, fx, 240 - 70, 66, '#9aa3ad'); cl(fx - 100, fx - 55, 240 - 105, 40, '#c3c9d1'); cl(fx - 150, fx - 100, 240 - 145, 16, '#e6eaef'); cl(fx - 225, fx - 150, 240 - 205, 6, '#ffffffcc');
      K.text('Ns', fx - 27, 210, { b: 1, c: '#111' }); K.text('As', fx - 77, 160, { b: 1, c: '#111' }); K.text('Cs', fx - 125, 90, { b: 1 }); K.text('Ci', fx - 187, 30, { b: 1 });
      for (let i = 0; i < 6; i++) K.line(fx - 50 + i * 9, 236, fx - 53 + i * 9, 240, '#7cb8ff', 1); }
    else { K.rect(0, 0, W, 240, '#8a4a2a55'); K.poly([[W, 240], [fx, 240], [fx + 25, 200], [fx + 90, 120], [fx + 200, 80], [W, 75]], '#2d5a9a');
      K.text('udara dingin (mendorong)', Math.min(W - 70, fx + 150), 232, { size: 11 }); K.text('udara hangat lembap', Math.max(70, fx - 150), 120, { size: 11 });
      K.rect(fx - 35, 30, 70, 205, '#d0d5dc'); K.rect(fx - 80, 26, 150, 12, '#d0d5dc'); K.text('Cb', fx, 140, { b: 1, c: '#111' }); for (let i = 0; i < 6; i++) K.line(fx - 30 + i * 11, 236, fx - 35 + i * 11, 240, '#7cb8ff', 2); }

    K.line(0, 240, W, 240, '#556', 2); K.rect(0, 240, W, 30, '#3a4a2a');
    K.poly([[town - 8, 240], [town, 226], [town + 8, 240]], '#fff'); K.text('kota', town, 258, { size: 11 });
    // cuaca di kota
    const d = P.x; let wx; if (warm) wx = d > 600 ? 'cerah, mulai ada sirus tipis' : d > 400 ? 'sirostratus: halo di sekitar Matahari' : d > 220 ? 'altostratus: Matahari buram' : d > 0 ? 'nimbostratus: hujan merata berjam-jam' : 'sektor hangat: hangat & lembap, hujan berhenti';
    else wx = d > 60 ? 'hangat & lembap, awan kumulus tumbuh' : d > -30 ? 'kumulonimbus: hujan lebat, petir, angin kencang' : 'cerah, udara lebih dingin & kering, tekanan naik';
    S.wx = wx; if (warm && d < -50) S.wDone = true; if (!warm && d < -100) S.cDone = true;
    K.text('Cuaca di kota: ' + wx, 10, 18, { al: 'left', b: 1, size: 12 });
  },
  info(P) { return P.mode === 'w' ? 'Front hangat bergerak ke kiri menuju kota (geser jarak ke 0). Kemiringan landai membuat awan tampak ±1.000 km sebelum front tiba.' : 'Front dingin: udara dingin seperti “sekop” yang mendongkrak udara hangat ke atas secara tajam → awan Cb di pita sempit.'; },
  missions: [{ id: 'm-wf', when: (P, S) => S.wDone }, { id: 'm-cf', when: (P, S) => S.cDone }]
};
SIMCFG['m04-mass'] = { title: 'Kenali massa udara', mission: 'm-mass',
  bins: [{ k: 'cT', l: 'cT' }, { k: 'mT', l: 'mT' }, { k: 'cP', l: 'cP' }, { k: 'mP', l: 'mP' }],
  items: [{ t: 'Udara panas kering dari Gurun Sahara', b: 'cT' }, { t: 'Udara hangat lembap dari Teluk Meksiko', b: 'mT' }, { t: 'Udara dingin kering dari Siberia pada musim dingin', b: 'cP' }, { t: 'Udara sejuk lembap dari Pasifik Utara', b: 'mP' },
    { t: 'Udara dari gurun Australia tengah', b: 'cT' }, { t: 'Udara dari Samudra Pasifik tropis', b: 'mT' }, { t: 'Udara dingin dari pedalaman Kanada', b: 'cP' }, { t: 'Udara dari Atlantik Utara yang mencapai Inggris', b: 'mP' }] };
SIMCFG['m04-seq'] = { title: 'Urutan awan saat front hangat mendekat', prompt: 'Dari yang pertama terlihat (paling jauh dari front) hingga yang terakhir.', mission: 'm-seq', done: 'Tepat! Ci → Cs → As → Ns: dasar awan makin rendah dan makin tebal.', items: [{ t: 'Sirus (Ci)' }, { t: 'Sirostratus (Cs), halo' }, { t: 'Altostratus (As)' }, { t: 'Nimbostratus (Ns), hujan' }] };

BANK[ID] = [
{ id:'m04-01', lv:'e', q:'Massa udara dengan kode mT memiliki sifat ...', opts:['dingin kering','hangat lembap','hangat kering','dingin lembap','sangat dingin'], ans:1, hints:['m = maritime, T = tropical.'], why:['cP.','Benar.','cT.','mP.','A.'] },
{ id:'m04-02', lv:'e', q:'Front yang terbentuk saat udara dingin mendesak udara hangat disebut front ...', opts:['hangat','dingin','oklusi','stasioner','tropis'], ans:1, hints:['Yang mendesak menentukan nama.'], why:['Udara hangat yang mendesak.','Benar.','Gabungan.','Diam.','Tidak ada istilah.'] },
{ id:'m04-03', lv:'e', q:'Simbol front dingin pada peta cuaca adalah garis ...', opts:['merah dengan setengah lingkaran','biru dengan segitiga','ungu','merah-biru berselang','hitam putus-putus'], ans:1, hints:['Segitiga “tajam” seperti es.'], why:['Front hangat.','Benar.','Oklusi.','Stasioner.','Bukan.'] },
{ id:'m04-04', lv:'m', q:'Hujan yang merata, ringan–sedang, dan berlangsung lama berasosiasi dengan ...', opts:['front dingin','front hangat','badai guntur lokal','angin darat','tekanan tinggi'], ans:1, hints:['Pengangkatan landai.'], why:['Front dingin: hujan lebat singkat.','Benar.','Konvektif singkat.','Tidak.','Cerah.'] },
{ id:'m04-05', lv:'m', q:'Setelah front dingin lewat, biasanya ...', opts:['suhu naik dan lembap','suhu turun, langit cepat cerah, tekanan naik','hujan merata berhari-hari','muncul halo','kabut tebal'], ans:1, hints:['Udara dingin kering di belakang.'], why:['Itu setelah front hangat.','Benar.','Front stasioner/hangat.','Tanda front hangat mendekat.','Tidak khas.'] },
{ id:'m04-06', lv:'m', q:'Front oklusi terbentuk karena ...', opts:['front hangat bergerak lebih cepat dari front dingin','front dingin bergerak lebih cepat dan menyusul front hangat','dua massa udara diam','pemanasan siang hari','angin laut'], ans:1, hints:['Udara dingin lebih rapat dan cepat.'], why:['Terbalik.','Benar.','Itu stasioner.','Tidak.','Tidak.'] },
{ id:'m04-07', lv:'h', q:'Seorang pengamat melihat sirus, lalu sirostratus dengan halo, lalu langit makin kelabu dalam 24 jam. Prakiraan yang paling tepat adalah ...', opts:['badai petir segera','front hangat mendekat; hujan merata akan turun','tekanan tinggi menetap','angin Foehn','cuaca cerah berkepanjangan'], ans:1, hints:['Urutan awan front hangat.'], why:['Itu front dingin.','Benar.','Tidak.','Tidak.','Tidak.'] },
{ id:'m04-08', lv:'h', q:'Massa udara cP dari Siberia bergerak melintasi Laut Jepang yang lebih hangat. Perubahan yang paling mungkin adalah ...', opts:['menjadi lebih kering dan stabil','menjadi lebih lembap dan labil di lapisan bawah sehingga muncul awan konvektif & salju','tidak berubah','menjadi cT','tekanan turun menjadi siklon tropis'], ans:1, hints:['Dipanasi dan dilembapkan dari bawah.'], why:['Terbalik.','Benar (salju efek laut).','Massa udara termodifikasi.','Tidak.','Tidak.'] }
];
GUIDE[ID] = [
 { k:['massa udara','ct','mt','cp','mp','continental','maritime'], a:'c = daratan (kering), m = laut (lembap); T = tropis (hangat), P = polar (dingin), A = arktik. Contoh: cT Sahara, mT Pasifik tropis, cP Siberia, mP Atlantik Utara.', alt:'Kode massa udara seperti KTP: asal daratan/laut + asal lintang.' },
 { k:['front hangat','sirus','nimbostratus','halo'], a:'Front hangat: landai, Ci → Cs (halo) → As → Ns, hujan merata lama di depan front, lalu hangat.', alt:'Front hangat seperti tamu yang mengirim kabar jauh hari (sirus) sebelum datang.' },
 { k:['front dingin','kumulonimbus','badai'], a:'Front dingin: curam, Cb, hujan lebat singkat, petir; setelahnya cerah, dingin, tekanan naik.', alt:'Front dingin seperti buldoser yang mendongkrak udara hangat.' },
 { k:['oklusi','stasioner','siklon lintang menengah','ekstratropis'], a:'Oklusi: front dingin menyusul front hangat. Stasioner: front diam. Siklon ekstratropis: gelombang → sektor hangat → oklusi → luruh.', alt:'Seperti pelari cepat (front dingin) yang menyusul pelari lambat (front hangat).' }
];
OSKEXP[52] = { hints:['Awan hujan utama front hangat adalah awan berlapis, bukan konvektif.'], why:['Stratus rendah bisa muncul, tetapi bukan awan khas pembawa hujan front hangat.','Benar.','Kumulus khas konveksi/front dingin.','Sirokumulus bukan ciri utama.','Khas front dingin.'] };
})();
