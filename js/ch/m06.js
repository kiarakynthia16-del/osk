/* Chapter m06 – Gerak Siklonik. Sumber: Diktat Bagian 2 Bab 6 (+ skala Fujita yang diperbarui EF, nama siklon Indonesia, tendensi tekanan; di luar diktat). */
(function () {
const ID = 'm06';
CONTENT[ID] = {
  intro: 'Siklon Seroja (2021) memorakporandakan NTT, padahal Indonesia “katanya” jarang dilewati siklon. Di chapter ini kamu akan meracik siklon tropis sendiri: atur suhu laut, lintang, dan geser angin, lalu lihat apakah gangguan kecil tumbuh menjadi monster bermata.',
  oskNote: 'Di OSK 2025 ada 2 soal: tanda-tanda sistem tekanan rendah mendekat (no. 55) dan tornado (no. 67). Di OSP sering ditanya syarat pembentukan siklon tropis & arah putarnya di BBU/BBS.',
  sections: [
  { id: 's1', title: '1. Siklon & antisiklon', xp: 20, html: `
<table class="tbl"><tr><th></th><th>Siklon (tekanan rendah, L)</th><th>Antisiklon (tekanan tinggi, H)</th></tr>
<tr><td>Aliran permukaan</td><td>berputar <b>masuk</b> (konvergen), udara naik</td><td>berputar <b>keluar</b> (divergen), udara turun</td></tr>
<tr><td>BBU</td><td>berlawanan arah jarum jam</td><td>searah jarum jam</td></tr>
<tr><td>BBS</td><td>searah jarum jam</td><td>berlawanan arah jarum jam</td></tr>
<tr><td>Cuaca</td><td>berawan, hujan, angin kencang</td><td>cerah, kering, angin lemah</td></tr></table>
<p><b>Tendensi tekanan</b> (di luar diktat): tekanan turun cepat (misalnya &gt; 1 hPa/3 jam) disertai kelembapan naik dan awan Cb menandakan sistem tekanan rendah atau siklon mendekat.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 55</b>: tekanan turun 1012 → 998 hPa dalam 12 jam, kelembapan naik, Cb terbentuk, dan konvergensi angin permukaan = <b>didekati sistem tekanan rendah/siklon</b>. Inversi & muson kering identik dengan kestabilan; front hangat tidak memicu Cb dan konvergensi kuat seperti ini.</div>`},
  { id: 's2', title: '2. Siklon tropis', xp: 30, html: `
<p>Sistem tekanan rendah skala sinoptik di atas laut tropis dengan konveksi terorganisasi. Energi utamanya adalah <b>kalor laten</b> dari penguapan laut hangat. Nama: <b>hurricane</b> (Atlantik & Pasifik timur), <b>typhoon</b> (Pasifik barat laut), <b>cyclone</b> (Samudra Hindia & Australia), willy-willy (Australia, istilah lama).</p>
<p><b>Syarat pembentukan</b>: suhu muka laut ≥ <b>26–26,5 °C</b> sampai kedalaman ±50 m; jarak ≥ <b>5°</b> dari ekuator (Coriolis cukup untuk berputar); <b>geser angin vertikal (wind shear) lemah</b>; atmosfer labil & lembap di troposfer tengah; ada gangguan awal.</p>
<table class="tbl"><tr><th>Tahap</th><th>Kecepatan angin</th><th>Ciri</th></tr>
<tr><td>Gangguan tropis</td><td>&lt; 20 knot</td><td>kumpulan badai guntur, belum ada isobar tertutup</td></tr>
<tr><td>Depresi tropis</td><td>20–34 knot</td><td>1 isobar tertutup</td></tr>
<tr><td>Badai tropis</td><td>35–63 knot</td><td>berotasi jelas, <b>diberi nama</b>, belum ada mata</td></tr>
<tr><td>Siklon tropis</td><td>≥ 64 knot</td><td><b>mata</b> siklon (cerah, tenang, udara turun) dikelilingi dinding mata (angin & hujan terkuat)</td></tr></table>
<p><b>Skala Saffir-Simpson</b>: kategori 1 (64–82 kt), 2 (83–95), 3 (96–112), 4 (113–136), 5 (&gt; 136 kt). Bahaya: angin, hujan ekstrem, <b>storm surge</b> (gelombang badai, penyebab kematian terbanyak). Siklon melemah saat masuk daratan (kehilangan sumber uap air) atau melewati laut dingin.</p>
<div data-sim="lab" data-cfg="m06-tc"></div>
<p><b>Indonesia</b> jarang dilalui pusat siklon karena dekat ekuator, tetapi terkena <b>dampak tidak langsung</b> (hujan lebat, gelombang tinggi, angin kencang) dari siklon di Samudra Hindia selatan atau Pasifik barat. Pengecualian langka: Siklon Seroja (2021, NTT) dan Cempaka (2017, Jawa). Siklon di sekitar Indonesia diberi nama oleh TCWC Jakarta.</p>`},
  { id: 's3', title: '3. Tornado & puting beliung', xp: 20, html: `
<p><b>Tornado</b> = kolom udara berputar sangat kencang yang menyentuh tanah, menggantung dari awan <b>kumulonimbus</b> (sering dari <i>supercell</i> dengan mesosiklon berputar). Diameter puluhan–ratusan meter, umur menit, tetapi angin bisa &gt; 300 km/jam. “Tornado Alley” di Amerika Serikat terbentuk saat musim semi, ketika udara mT lembap dari Teluk Meksiko bertemu udara kering-dingin dengan geser angin kuat.</p>
<p><b>Skala Fujita</b> (diktat, mph): F0 40–72, F1 73–112, F2 113–157, F3 158–206, F4 207–260, F5 261–318. Sejak 2007 AS memakai <b>Enhanced Fujita (EF)</b> berdasarkan kerusakan. Di Indonesia, pusaran serupa yang lebih lemah disebut <b>puting beliung</b> (dari Cb lokal, umumnya saat peralihan musim).</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 67</b>: Cb menjulang di musim semi AS, angin kuat, hujan deras, dan <b>pusaran yang menyentuh tanah</b> = <b>tornado</b>. Siklon tropis berskala ratusan km dan terbentuk di atas laut tropis.</div>
<div data-sim="sort" data-cfg="m06-sort"></div>
<ul class="summary"><li>Siklon BBU berlawanan jarum jam, BBS searah jarum jam; antisiklon kebalikannya.</li><li>Siklon tropis: SST ≥ 26,5 °C, ≥ 5° dari ekuator, shear lemah.</li><li>Tahap: gangguan → depresi → badai (diberi nama) → siklon (bermata, ≥ 64 kt).</li><li>Tornado: Cb, menyentuh tanah, skala Fujita.</li></ul>`}
  ],
  missions: [
    { id: 'm-tc', text: 'Racik siklon tropis yang memiliki mata (≥ 64 knot)', xp: 20 },
    { id: 'm-c5', text: 'Capai siklon kategori 5', xp: 15 },
    { id: 'm-sh', text: 'Lihat arah putaran siklon di Belahan Bumi Selatan', xp: 10 },
    { id: 'm-sort', text: 'Skor ≥ 80% di permainan sistem cuaca berputar', xp: 15 }
  ]
};
function tcPot(P) { const sst = Math.max(0, P.sst - 26) / 4.5, lat = Math.abs(P.lat) < 5 ? 0 : Math.min(1, (Math.abs(P.lat) - 4) / 6) * (Math.abs(P.lat) > 25 ? Math.max(0, 1 - (Math.abs(P.lat) - 25) / 10) : 1), sh = Math.max(0, 1 - P.sh / 20); return 20 + 150 * Math.min(1, sst) * lat * sh; }
const stage = v => v < 20 ? 'Gangguan tropis' : v < 35 ? 'Depresi tropis' : v < 64 ? 'Badai tropis (diberi nama)' : v < 83 ? 'Siklon tropis kategori 1' : v < 96 ? 'Kategori 2' : v < 113 ? 'Kategori 3' : v < 137 ? 'Kategori 4' : 'Kategori 5';
SIMCFG['m06-tc'] = {
  title: 'Racik siklon tropis', sub: 'Atur lingkungan, lalu tunggu gangguan berkembang', w: 560, h: 300, anim: true,
  params: [{ k: 'sst', l: 'Suhu muka laut', min: 24, max: 31, step: 0.5, v: 27, u: '°C', d: 1 }, { k: 'lat', l: 'Lintang', min: -25, max: 25, step: 1, v: 12, u: '°', fmt: v => v === 0 ? '0' : Math.abs(v) + (v > 0 ? '° LU' : '° LS') }, { k: 'sh', l: 'Geser angin vertikal', min: 0, max: 25, step: 1, v: 5, u: 'm/s', d: 0 }],
  init(P, S) { S.v = 15; S.rot = 0; S.maxv = 15; }, reset(P, S) { this.init(P, S); },
  step(P, S, dt) { const tgt = tcPot(P); S.v += (tgt - S.v) * dt * 0.25; S.maxv = Math.max(S.maxv, S.v); S.rot += dt * (0.5 + S.v / 40) * (P.lat >= 0 ? -1 : 1); },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#0e2a4a'); const cx = 200, cy = 150, v = S.v; const org = Math.min(1, (v - 15) / 60);
    for (let arm = 0; arm < 4; arm++) { ctx.strokeStyle = `rgba(235,240,245,${0.25 + 0.6 * org})`; ctx.lineWidth = 8 + 10 * org; ctx.beginPath();
      for (let t = 0; t < 3.2; t += 0.05) { const r = 18 + t * 38, a = S.rot + arm * Math.PI / 2 + (P.lat >= 0 ? 1 : -1) * t * 1.1; const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); t ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
    K.circle(cx, cy, 40, `rgba(240,244,248,${0.3 + 0.6 * org})`); if (v >= 64) { K.circle(cx, cy, 10 - Math.min(5, (v - 64) / 20), '#0e2a4a'); K.text('mata', cx, cy - 18, { size: 10, c: '#111' }); }
    K.text(P.lat >= 0 ? '↺ berlawanan jarum jam (BBU)' : '↻ searah jarum jam (BBS)', cx, 290, { size: 11 });
    K.text(stage(v), 390, 60, { al: 'left', b: 1, size: 14 }); K.text(`angin maks ≈ ${K.fmt(v, 0)} knot`, 390, 86, { al: 'left' }); K.text(`(${K.fmt(v * 1.852, 0)} km/jam)`, 390, 104, { al: 'left', c: K.C.mute, size: 11 });
    const lim = []; if (P.sst < 26.5) lim.push('laut kurang hangat'); if (Math.abs(P.lat) < 5) lim.push('terlalu dekat ekuator (Coriolis ≈ 0)'); if (P.sh > 12) lim.push('geser angin terlalu kuat'); if (Math.abs(P.lat) > 25) lim.push('laut lintang tinggi');
    K.text(lim.length ? 'Penghambat: ' + lim.join(', ') : 'Lingkungan mendukung ✔', 390, 140, { al: 'left', size: 11, c: lim.length ? '#ff9a6a' : '#5fd36f' });
  },
  info(P, S) { return 'Kalor laten dari penguapan laut hangat adalah “bahan bakar”. Coriolis memberi putaran, sedangkan geser angin kuat “memenggal” menara awan sehingga siklon tidak bisa tumbuh vertikal.'; },
  missions: [{ id: 'm-tc', when: (P, S) => S.v >= 64 }, { id: 'm-c5', when: (P, S) => S.v >= 137 }, { id: 'm-sh', when: (P, S) => P.lat <= -6 && S.v > 30 }]
};
SIMCFG['m06-sort'] = { title: 'Sistem berputar mana?', mission: 'm-sort',
  bins: [{ k: 'tc', l: 'Siklon tropis' }, { k: 'tor', l: 'Tornado/puting beliung' }, { k: 'ex', l: 'Siklon ekstratropis' }, { k: 'anti', l: 'Antisiklon' }],
  items: [{ t: 'Diameter ±500 km, bermata, di atas laut 28 °C pada lintang 15°', b: 'tc' }, { t: 'Pusaran ratusan meter dari supercell, umur 10 menit', b: 'tor' }, { t: 'Tekanan rendah dengan front hangat & front dingin di lintang 50°', b: 'ex' },
    { t: 'Udara turun, cerah, berputar searah jarum jam di BBU', b: 'anti' }, { t: 'Seroja (2021) di NTT', b: 'tc' }, { t: 'Pusaran angin merusak atap di Sidoarjo saat pancaroba', b: 'tor' },
    { t: 'Typhoon Haiyan (Filipina, 2013)', b: 'tc' }, { t: 'Tekanan tinggi subtropis di atas Australia saat kemarau', b: 'anti' }] };

BANK[ID] = [
{ id:'m06-01', lv:'e', q:'Siklon di Belahan Bumi Utara berputar ...', opts:['searah jarum jam','berlawanan arah jarum jam','tidak berputar','bergantian','ke luar searah jarum jam'], ans:1, hints:['Coriolis ke kanan; udara masuk ke L.'], why:['Itu BBS / antisiklon BBU.','Benar.','Tidak.','Tidak.','Itu antisiklon BBU.'] },
{ id:'m06-02', lv:'e', q:'Siklon tropis di Samudra Pasifik barat laut disebut ...', opts:['hurricane','typhoon','cyclone','tornado','willy-willy'], ans:1, hints:['Jepang, Filipina.'], why:['Atlantik.','Benar.','Hindia.','Bukan siklon tropis.','Australia (lama).'] },
{ id:'m06-03', lv:'e', q:'Suhu muka laut minimum untuk pembentukan siklon tropis sekitar ...', opts:['20 °C','23 °C','26,5 °C','30 °C','35 °C'], ans:2, hints:['Sekitar 26–27.'], why:['Terlalu dingin.','Terlalu dingin.','Benar.','Terlalu tinggi sebagai batas minimum.','Tidak.'] },
{ id:'m06-04', lv:'m', q:'Siklon tropis hampir tidak pernah terbentuk dalam ±5° dari ekuator karena ...', opts:['laut terlalu dingin','gaya Coriolis hampir nol','tekanan terlalu tinggi','angin pasat tidak ada','terlalu banyak daratan'], ans:1, hints:['f = 2Ω sin φ.'], why:['Justru hangat.','Benar.','Tidak.','Ada.','Tidak.'] },
{ id:'m06-05', lv:'m', q:'Badai tropis mulai diberi nama ketika kecepatan anginnya mencapai ...', opts:['20 knot','35 knot','64 knot','100 knot','137 knot'], ans:1, hints:['Badai tropis 35–63 knot.'], why:['Depresi.','Benar.','Itu siklon (bermata).','Kategori 3.','Kategori 5.'] },
{ id:'m06-06', lv:'m', q:'Bagian siklon tropis yang cerah dan relatif tenang adalah ...', opts:['dinding mata','mata siklon','pita hujan','perimeter luar','storm surge'], ans:1, hints:['Udara turun di pusat.'], why:['Terkuat.','Benar.','Hujan.','Tidak.','Gelombang air.'] },
{ id:'m06-07', lv:'m', q:'Penyebab kematian terbesar akibat siklon tropis di wilayah pesisir biasanya adalah ...', opts:['petir','storm surge (gelombang badai)','hujan es','salju','kekeringan'], ans:1, hints:['Air laut naik ke daratan.'], why:['Kecil.','Benar.','Jarang.','Tidak.','Tidak.'] },
{ id:'m06-08', lv:'h', q:'Mengapa siklon tropis cepat melemah setelah mendarat?', opts:['Coriolis hilang di darat','kehilangan pasokan uap air/kalor laten dan gesekan bertambah','tekanan udara di darat lebih rendah','angin pasat berbalik','suhu darat selalu lebih dingin dari 0 °C'], ans:1, hints:['Apa “bahan bakar”-nya?'], why:['Coriolis tetap ada.','Benar.','Tidak.','Tidak.','Tidak.'] },
{ id:'m06-09', lv:'h', q:'Tekanan suatu stasiun turun 14 hPa dalam 12 jam, angin permukaan konvergen, Cb tumbuh. Kondisi ini paling sesuai dengan ...', opts:['antisiklon menguat','sistem tekanan rendah/siklon mendekat','inversi suhu','angin darat','front stasioner kering'], ans:1, hints:['Tendensi tekanan negatif besar.'], why:['Tekanan akan naik.','Benar.','Stabil.','Lokal, kecil.','Tidak.'] }
];
GUIDE[ID] = [
 { k:['siklon','antisiklon','arah','putar','berlawanan'], a:'Siklon (L): masuk & naik; BBU berlawanan jarum jam, BBS searah. Antisiklon (H): keluar & turun; kebalikannya.', alt:'Di BBU, kepalkan tangan kanan dengan jempol ke atas: jari-jari menunjuk putaran siklon (berlawanan jarum jam).' },
 { k:['siklon tropis','syarat','hurricane','typhoon','seroja'], a:'Syarat: SST ≥ 26,5 °C, ≥ 5° dari ekuator, shear lemah, labil-lembap, ada gangguan. Hurricane/typhoon/cyclone hanya beda wilayah.', alt:'Siklon tropis seperti api unggun: butuh bahan bakar (laut hangat), putaran (Coriolis), dan tidak boleh tertiup angin kencang (shear).' },
 { k:['tahap','depresi','badai tropis','mata','saffir'], a:'Gangguan (< 20 kt) → depresi (20–34) → badai tropis (35–63, diberi nama) → siklon (≥ 64, bermata). Saffir-Simpson kategori 1–5.', alt:'Seperti naik pangkat: diberi nama saat menjadi badai tropis.' },
 { k:['tornado','puting beliung','fujita','supercell'], a:'Tornado: pusaran dari Cb yang menyentuh tanah, kecil tetapi sangat kencang. Skala Fujita/EF. Puting beliung = versi lemah di Indonesia.', alt:'Siklon tropis = kipas angin raksasa selebar provinsi; tornado = blender selebar lapangan bola.' },
 { k:['tekanan turun','tendensi','barometer'], a:'Tekanan turun cepat + kelembapan naik + Cb + konvergensi → sistem tekanan rendah mendekat.', alt:'Barometer yang “jatuh” adalah alarm cuaca buruk.' }
];
OSKEXP[55] = { hints:['Apa arti tekanan turun cepat disertai konvergensi & Cb?'], why:['Benar.','Inversi identik dengan stabil, tanpa Cb.','Muson kering identik dengan tekanan tinggi & cerah.','Angin gunung bersifat lokal, tidak menurunkan tekanan 14 hPa.','Front hangat: awan berlapis, tidak khas Cb dan konvergensi kuat.'] };
OSKEXP[67] = { hints:['Pusaran yang menyentuh tanah dari awan Cb.'], why:['Siklon tropis berskala ratusan km di laut tropis.','Konvergensi tidak menjelaskan pusaran yang menyentuh tanah.','Front stasioner tidak membentuk pusaran.','Benar.','Jet stream berada di dekat tropopause.'] };
})();
