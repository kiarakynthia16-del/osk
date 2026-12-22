/* Chapter o05 – Kehidupan di Laut. Sumber: Diktat Bagian 4 Bab 5 (+ produktivitas, upwelling musiman Indonesia, ekosistem pesisir; di luar diktat). */
(function () {
const ID = 'o05';
const MUTE = '#8b95a5', MON = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
CONTENT[ID] = {
  intro: 'Lebih dari separuh oksigen yang kamu hirup dibuat oleh makhluk yang terlalu kecil untuk dilihat: fitoplankton. Di chapter ini kamu mengenal cara hidup organisme laut, mencari musim panen ikan di Indonesia, dan mencoba menjaga terumbu karang tetap hidup.',
  oskNote: 'OSK 2025 memuat 4 soal di sini (no. 31 musim kesuburan laut, 32 warna ikan terumbu, 45 organisme bentik, 48 mangrove & terumbu karang). Kunci resmi no. 31 dan 48 layak dipertanyakan; dibahas di bawah.',
  sections: [
  { id: 's1', title: '1. Plankton, bentos, nekton', xp: 30, html: `
<table class="tbl"><tr><th>Cara hidup</th><th>Ciri</th><th>Contoh</th></tr>
<tr><td><b>Plankton</b></td><td>kemampuan berpindah sangat lemah; terbawa arus. Kelompok terbesar organisme laut. Fitoplankton (tumbuhan) & zooplankton (hewan).</td><td>diatom, dinoflagelata, kopepoda, larva ikan, <b>ubur-ubur</b>, ganggang Sargassum</td></tr>
<tr><td><b>Bentos</b></td><td>hidup <b>di atas atau di dalam dasar laut</b>, pada kedalaman berapa pun. Banyak yang fase larvanya planktonik.</td><td>menggali (cacing), merayap (bintang laut), membenamkan diri (teripang, kerang), menambat (koral, teritip)</td></tr>
<tr><td><b>Nekton</b></td><td>berenang bebas melawan arus; aktif mencari makan & menghindari predator; bisa bermigrasi jauh. <b>Tidak ada tumbuhan</b> di kelompok ini.</td><td>ikan, paus, lumba-lumba, cumi-cumi, penyu</td></tr></table>
<div class="callout gold">🎯 <b>OSK 2025 no. 45</b>: organisme bentik = hidup di dasar laut <b>pada kedalaman berapa pun</b> (dari zona pasang surut sampai palung).</div>
<div data-sim="sort" data-cfg="o05-life"></div>`},
  { id: 's2', title: '2. Produktivitas & rantai makanan', xp: 30, html: `
<p class="mute">Sebagian besar bagian ini di luar diktat.</p>
<p><b>Produsen primer</b> laut terutama fitoplankton (fotosintesis di zona eufotik); di hidrotermal: bakteri <b>kemosintetik</b>. Produktivitas dibatasi <b>cahaya</b> dan <b>nutrien</b> (N, P, Si, Fe). Ironinya, cahaya melimpah di atas, sedangkan nutrien menumpuk di bawah termoklin. Itu sebabnya laut tropis terbuka yang berstratifikasi kuat berwarna biru jernih tetapi “gurun”, sedangkan daerah <b>upwelling</b>, pantai, dan estuari subur.</p>
<p>Energi berpindah antar tingkat trofik dengan efisiensi hanya ±<b>10%</b>: fitoplankton → zooplankton → ikan kecil → ikan besar → predator puncak. Material organik mati yang tenggelam (<b>marine snow</b>) memberi makan laut dalam; bakteri di zona disfotik menguraikannya kembali menjadi nutrien.</p>
<div data-sim="order" data-cfg="o05-chain"></div>`},
  { id: 's3', title: '3. Upwelling & musim kesuburan di Indonesia', xp: 35, html: `
<p>Di perairan Indonesia, upwelling dikendalikan <b>monsun</b>:</p>
<ul><li><b>Muson Timur (±Jun–Sep)</b>: angin tenggara dari Australia bertiup ke barat laut. Di belahan bumi selatan, transport Ekman berbelok 90° ke <b>kiri</b> sehingga mengarah ke barat daya, menjauhi pantai selatan Jawa–Nusa Tenggara, dan Laut Banda/Arafura mengalami divergensi. Akibatnya terjadi <b>upwelling kuat</b>, SST turun, klorofil dan tangkapan ikan memuncak (puncak umumnya Jul–Sep).</li>
<li><b>Muson Barat (±Des–Mar)</b>: angin barat laut bertiup ke tenggara, transport Ekman mengarah ke pantai, sehingga terjadi downwelling dan perairan lebih miskin nutrien (tetapi sungai membawa nutrien ke pesisir karena musim hujan).</li></ul>
<div data-sim="lab" data-cfg="o05-up"></div>
<div class="callout warn">🎯 <b>OSK 2025 no. 31</b>: kunci resmi <b>B (Februari–Maret–April)</b>. Berdasarkan mekanisme upwelling monsun di atas, banyak data satelit klorofil perairan selatan Jawa dan Laut Banda justru menunjukkan puncak pada <b>Jul–Sep</b> (opsi E). Website ini memakai kunci resmi, tetapi pahami mekanismenya; di OSP soal sejenis biasanya menanyakan alasannya.</div>`},
  { id: 's4', title: '4. Ekosistem pesisir: terumbu, lamun, mangrove', xp: 35, html: `
<p><b>Syarat hidup karang pembentuk terumbu</b> (standar buku teks):</p>
<table class="tbl"><tr><th>Faktor</th><th>Kisaran baik</th><th>Alasan</th></tr>
<tr><td>Suhu</td><td>±23–29 °C (toleransi ±18–32 °C)</td><td>terlalu panas → <b>pemutihan (bleaching)</b>: zooxanthellae keluar</td></tr>
<tr><td>Cahaya / kedalaman</td><td>air jernih, umumnya &lt; 30–50 m</td><td>zooxanthellae berfotosintesis</td></tr>
<tr><td>Salinitas</td><td>±32–36‰</td><td>muara sungai besar tak bisa ditumbuhi karang</td></tr>
<tr><td>Sedimen</td><td>rendah</td><td>lumpur menutup polip dan menghalangi cahaya</td></tr></table>
<div data-sim="lab" data-cfg="o05-coral"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 32</b>: kunci resmi <b>E</b> (temperatur sedang dan cahaya mencapai dasar). Air hangat yang stabil (tidak ekstrem) dan jernih membuat cahaya sampai ke dasar sehingga ekosistem sangat beragam; warna cerah ikan berguna untuk kamuflase, peringatan, dan pengenalan pasangan di lingkungan yang terang dan berwarna-warni.</div>
<p><b>Konektivitas</b> mangrove – lamun – terumbu: <b>mangrove</b> memerangkap sedimen dan menyerap nutrien dari darat, <b>lamun</b> menstabilkan dasar dan menyaring partikel, sehingga air yang sampai ke terumbu <b>lebih jernih dan rendah nutrien</b> (terumbu justru butuh air oligotrofik). Mangrove dan lamun juga tempat asuhan (nursery) ikan karang.</p>
<div class="callout warn">🎯 <b>OSK 2025 no. 48</b>: kunci resmi E (“meningkatkan kejernihan dan meningkatkan beban nutrisi”). Secara ilmiah, mangrove <b>mengurangi</b> beban nutrien ke terumbu (opsi C). Di website ini C dan E sama-sama diberi skor.</div>`},
  { id: 's5', title: '5. Ancaman bagi kehidupan laut', xp: 20, html: `
<ul><li><b>Pemanasan laut</b> → pemutihan karang massal (1998, 2010, 2016, 2023–2024).</li><li><b>Pengasaman laut</b> (CO₂ naik → pH dan CO₃²⁻ turun) → cangkang dan kerangka karang sulit terbentuk.</li>
<li><b>Eutrofikasi</b> (pupuk, limbah) → blooming alga / red tide → zona mati rendah oksigen.</li><li><b>Sedimentasi</b> dari pembukaan lahan, <b>penangkapan berlebih</b>, bom dan sianida, sampah plastik.</li></ul>
<ul class="summary"><li>Plankton terbawa arus; bentos di dasar (kedalaman berapa pun); nekton berenang bebas (tanpa tumbuhan).</li><li>Produktivitas = cahaya × nutrien; efisiensi trofik ±10%.</li><li>Indonesia: Muson Timur → transport Ekman menjauhi pantai selatan Jawa → upwelling → laut subur.</li><li>Karang: hangat stabil, jernih, dangkal, salinitas normal; terlalu panas → bleaching.</li><li>Mangrove menjernihkan air dan mengurangi nutrien ke terumbu.</li></ul>`}
  ],
  missions: [
    { id: 'm-life', text: 'Skor ≥ 80% di permainan plankton/bentos/nekton', xp: 15 },
    { id: 'm-chain', text: 'Susun rantai makanan laut', xp: 10 },
    { id: 'm-up', text: 'Temukan bulan dengan upwelling terkuat', xp: 15 },
    { id: 'm-troph', text: 'Selesaikan tantangan efisiensi trofik', xp: 10 },
    { id: 'm-reef', text: 'Bangun terumbu karang yang sehat', xp: 15 },
    { id: 'm-bleach', text: 'Amati pemutihan karang', xp: 10 }
  ]
};

SIMCFG['o05-life'] = { title: 'Plankton, bentos, atau nekton?', mission: 'm-life',
  bins: [{ k: 'pl', l: 'Plankton' }, { k: 'be', l: 'Bentos' }, { k: 'ne', l: 'Nekton' }],
  items: [{ t: 'Diatom', b: 'pl' }, { t: 'Ubur-ubur besar', b: 'pl', why: 'Walau besar, ubur-ubur tidak mampu melawan arus.' }, { t: 'Bintang laut', b: 'be' }, { t: 'Paus biru', b: 'ne' }, { t: 'Teripang', b: 'be' },
    { t: 'Kopepoda', b: 'pl' }, { t: 'Cumi-cumi', b: 'ne' }, { t: 'Koral (polip karang dewasa)', b: 'be', why: 'Menambatkan diri di dasar; larvanya planktonik.' }, { t: 'Cacing tabung di hidrotermal 2.500 m', b: 'be', why: 'Bentos ada pada kedalaman berapa pun.' }, { t: 'Penyu hijau', b: 'ne' }, { t: 'Rumput laut Sargassum yang mengapung', b: 'pl' }] };
SIMCFG['o05-chain'] = { title: 'Rantai makanan laut', mission: 'm-chain', prompt: 'Urutkan dari produsen ke predator puncak.',
  items: [{ t: 'Fitoplankton (diatom)' }, { t: 'Zooplankton (kopepoda, krill)' }, { t: 'Ikan kecil (teri, sardin)' }, { t: 'Ikan besar (tongkol, tuna)' }, { t: 'Predator puncak (hiu)' }],
  done: 'Dengan efisiensi ±10%, 10.000 kg fitoplankton hanya menghidupi ±1 kg hiu. Karena itu predator puncak selalu sedikit.' };

/* model upwelling selatan Jawa: angin bulanan (azimut arah tiupan, kecepatan) */
function wind(m) { // m 0..11
  const e = Math.max(0, Math.cos((m - 7) / 12 * 2 * Math.PI)), w = Math.max(0, Math.cos((m - 0.5) / 12 * 2 * Math.PI));
  return e > w ? { az: 300, sp: 3 + 6 * e, nm: 'tenggara (Muson Timur)' } : { az: 120, sp: 2 + 5 * w, nm: 'barat laut (Muson Barat)' };
}
SIMCFG['o05-up'] = {
  title: 'Musim panen ikan di selatan Jawa', sub: 'Model sederhana: angin muson → transport Ekman (BBS: 90° ke kiri) → upwelling → klorofil', w: 560, h: 300,
  params: [{ k: 'm', l: 'Bulan', min: 0, max: 11, step: 1, v: 0, fmt: v => MON[v] }],
  draw(ctx, P, S, W, H, K) {
    // peta skematik: Jawa di atas, Samudra Hindia di bawah
    K.rect(0, 0, 300, 170, '#163e6e'); K.poly([[20, 30], [280, 50], [270, 70], [30, 55]], '#5a7a3a'); K.text('Jawa', 150, 52, { b: 1, size: 11 }); K.text('Samudra Hindia', 150, 160, { size: 10, c: MUTE }); K.text('U ↑', 285, 16, { size: 10 });
    const w = wind(P.m), rad = b => (90 - b) * Math.PI / 180, cx = 150, cy = 110;
    K.arrow(cx, cy, cx + 50 * Math.cos(rad(w.az)) * w.sp / 9, cy - 50 * Math.sin(rad(w.az)) * w.sp / 9, '#fff', 3); K.text('angin', cx - 50, cy - 20, { size: 10 });
    const tb = w.az - 90, tl = 40 * w.sp / 9; K.arrow(cx, cy, cx + tl * Math.cos(rad(tb)), cy - tl * Math.sin(rad(tb)), '#ffd54a', 3); K.text('Ekman', cx + 40, cy + 40, { size: 10, c: '#ffd54a' });
    const off = -Math.cos(tb * Math.PI / 180) * w.sp / 9; // komponen selatan = menjauhi pantai
    S.up = Math.max(0, off); const chl = c => 0.15 + 1.2 * Math.max(0, -Math.cos((wind(c).az - 90) * Math.PI / 180) * wind(c).sp / 9) ** 1.5;
    const ci = chl(P.m); S.chl = ci; const gcol = `rgb(${Math.round(30 + 40 * ci)},${Math.round(90 + 110 * Math.min(1, ci))},${Math.round(120 - 40 * Math.min(1, ci))})`;
    K.poly([[30, 58], [270, 72], [270, 90], [30, 78]], gcol); if (S.up > 0.3) K.text('air dingin naik', 150, 88, { size: 9, c: '#e0f7fa' });
    // grafik klorofil tahunan
    const pl = K.plot({ x: 345, y: 20, w: 200, h: 200, x0: 0, x1: 11, y0: 0, y1: 1.5, nx: 11, ny: 3, xd: 0, yd: 1, yl: 'klorofil-a (mg/m³, model)' });
    const pts = []; for (let i = 0; i < 12; i++) pts.push([i, chl(i)]); pl.pts(pts, '#9ccc65', 2); pl.dot(P.m, ci, '#ffd54a');
    for (let i = 0; i < 12; i += 2) K.text(MON[i], pl.X(i), 248, { size: 9, c: MUTE });
    K.text(`Angin dari ${w.nm}`, 150, 195, { size: 11, b: 1 }); K.text(S.up > 0.3 ? 'UPWELLING → perairan subur' : off < -0.2 ? 'downwelling → perairan miskin nutrien' : 'transisi', 150, 215, { size: 11, c: S.up > 0.3 ? '#9ccc65' : '#ff8a65' });
  },
  info(P, S) { return `${MON[P.m]}: klorofil model ≈ ${S.chl.toFixed(2).replace('.', ',')} mg/m³. ${S.up > 0.3 ? 'Angin tenggara bertiup ke barat laut; di BBS transport Ekman 90° ke kiri → ke barat daya, menjauhi pantai. Air dalam yang dingin & kaya nutrien naik, fitoplankton meledak, ikan berkumpul.' : 'Angin barat laut bertiup ke tenggara; transport Ekman mengarah ke pantai (downwelling). Nutrien dari bawah termoklin tidak naik.'} (Angka model hanya ilustrasi pola, bukan data satelit.)`; },
  missions: [{ id: 'm-up', when: (P, S) => P.m >= 6 && P.m <= 8 && S.up > 0.5 }],
  challengeMission: 'm-troph',
  challenge() { const n = 2 + Math.floor(Math.random() * 3), E0 = (1 + Math.round(Math.random() * 9)) * 10000, E = E0 * Math.pow(0.1, n - 1), lv = ['', '', 'zooplankton (tingkat 2)', 'ikan kecil (tingkat 3)', 'ikan besar (tingkat 4)'][n];
    return { q: `Fitoplankton di suatu perairan menghasilkan ${E0.toLocaleString('id-ID')} kJ energi. Dengan efisiensi transfer 10%, berapa energi yang sampai ke ${lv}?`, ans: E, unit: 'kJ', tol: 0.01, sol: `${E0.toLocaleString('id-ID')} × 0,1^${n - 1} = ${E.toLocaleString('id-ID')} kJ.`, hint: 'Setiap naik satu tingkat trofik, energi dikali 0,1.' }; }
};

SIMCFG['o05-coral'] = {
  title: 'Jaga terumbu karang', sub: 'Atur kondisi lingkungan dan lihat kesehatan karang', w: 560, h: 280,
  params: [{ k: 'T', l: 'Suhu laut', min: 18, max: 34, step: 0.5, v: 28, u: '°C', d: 1 }, { k: 'z', l: 'Kedalaman', min: 1, max: 60, step: 1, v: 10, u: 'm', d: 0 },
    { k: 'tu', l: 'Kekeruhan / sedimen', min: 0, max: 1, step: 0.05, v: 0.1, d: 2 }, { k: 'S', l: 'Salinitas', min: 20, max: 40, step: 0.5, v: 34, u: '‰', d: 1 }],
  draw(ctx, P, S, W, H, K) {
    const fT = P.T < 18 ? 0 : P.T < 23 ? (P.T - 18) / 5 : P.T <= 29 ? 1 : P.T <= 32 ? 1 - (P.T - 29) / 3 : 0;
    const kk = 0.06 + 0.5 * P.tu, I = Math.exp(-kk * P.z), fL = Math.min(1, I / 0.25);
    const fS = P.S < 27 || P.S > 40 ? 0 : P.S < 32 ? (P.S - 27) / 5 : P.S <= 36 ? 1 : 1 - (P.S - 36) / 4;
    const fSed = 1 - Math.max(0, P.tu - 0.3) / 0.7; const hth = Math.max(0, Math.min(1, Math.min(fT, fL, fS) * fSed)); S.h = hth; S.bleach = P.T > 30.5; S.I = I; S.f = { fT, fL, fS, fSed };
    const wl = 30 + Math.round(60 * I); K.rect(0, 0, W, H, `rgb(${Math.round(20 + 60 * P.tu)},${Math.round(60 + 60 * I)},${wl + 60})`);
    K.rect(0, 240, W, 40, '#c8b27a');
    const cols = S.bleach ? ['#f4f4f4', '#e8e8e8', '#ffffff'] : hth > 0.6 ? ['#ff7043', '#ab47bc', '#ffca28', '#26c6da'] : hth > 0.25 ? ['#a1887f', '#bcaaa4', '#d7ccc8'] : ['#6d6d6d', '#5a5a5a'];
    for (let i = 0; i < 9; i++) { const x = 40 + i * 60, c = cols[i % cols.length], hh = 30 + 40 * (S.bleach ? 0.8 : Math.max(0.3, hth)) * (0.7 + 0.3 * Math.sin(i * 2.3));
      K.line(x, 240, x, 240 - hh, c, 6); K.line(x, 240 - hh * 0.6, x - 14, 240 - hh * 0.9, c, 5); K.line(x, 240 - hh * 0.5, x + 16, 240 - hh * 0.85, c, 5); K.circle(x + 30, 236, 9, c); }
    const nf = Math.round((S.bleach ? 0.3 : hth) * 12); for (let i = 0; i < nf; i++) { const x = 50 + (i * 97) % 470, y = 60 + (i * 53) % 120, c = ['#ffeb3b', '#ff5722', '#03a9f4', '#e91e63'][i % 4]; K.poly([[x, y], [x + 14, y - 5], [x + 14, y + 5]], c); K.poly([[x + 14, y], [x + 20, y - 5], [x + 20, y + 5]], c); }
    K.label(S.bleach ? 'PEMUTIHAN: zooxanthellae keluar' : hth > 0.6 ? 'Terumbu sehat' : hth > 0.25 ? 'Karang tertekan' : 'Karang sekarat', W / 2, 20);
    K.text(`cahaya di dasar: ${Math.round(I * 100)}%`, W - 10, 268, { al: 'right', size: 10, c: '#3a2a1a', b: 1 });
  },
  info(P, S) { const f = S.f, lim = [['suhu', f.fT], ['cahaya', f.fL], ['salinitas', f.fS], ['sedimen', f.fSed]].sort((a, b) => a[1] - b[1])[0];
    return S.bleach ? 'Suhu > 30 °C bertahan lama membuat karang mengusir alga simbionnya (zooxanthellae). Karang memutih; jika suhu tidak segera turun, karang mati kelaparan.' : S.h > 0.6 ? 'Hangat stabil, jernih, dangkal, salinitas normal: zooxanthellae berfotosintesis maksimal, terumbu dan ikan berwarna cerah melimpah.' : `Faktor pembatas utama: <b>${lim[0]}</b>. ${lim[0] === 'cahaya' ? 'Terlalu dalam atau keruh: fotosintesis zooxanthellae tidak cukup.' : lim[0] === 'salinitas' ? 'Dekat muara sungai besar salinitas terlalu rendah.' : lim[0] === 'sedimen' ? 'Lumpur menutupi polip.' : 'Suhu di luar kisaran nyaman karang.'}`; },
  missions: [{ id: 'm-reef', when: (P, S) => S.h > 0.85 && !S.bleach }, { id: 'm-bleach', when: (P, S) => S.bleach }]
};

BANK[ID] = [
{ id:'o05-01', lv:'e', q:'Organisme yang berpindah tempat terutama karena terbawa arus disebut ...', opts:['nekton','bentos','plankton','neuston','perifiton'], ans:2, hints:['Dari bahasa Yunani “pengembara”.'], why:['Berenang bebas.','Di dasar.','Benar.','Khusus di lapisan permukaan.','Menempel di substrat air tawar.'] },
{ id:'o05-02', lv:'e', q:'Contoh nekton adalah ...', opts:['diatom','bintang laut','lumba-lumba','teritip','ubur-ubur'], ans:2, hints:['Mampu melawan arus.'], why:['Plankton.','Bentos.','Benar.','Bentos.','Plankton.'] },
{ id:'o05-03', lv:'m', q:'Mengapa tumbuhan tidak termasuk nekton?', opts:['tumbuhan tidak dapat berenang aktif melawan arus','tumbuhan hidup di darat','tumbuhan terlalu kecil','tumbuhan tidak berfotosintesis di laut','tumbuhan selalu bentos'], ans:0, hints:['Definisi nekton.'], why:['Benar.','Banyak tumbuhan laut.','Lamun dan alga besar ada.','Berfotosintesis.','Fitoplankton bukan bentos.'] },
{ id:'o05-04', lv:'m', q:'Perairan tropis samudera terbuka yang sangat jernih umumnya miskin kehidupan karena ...', opts:['cahaya kurang','nutrien terperangkap di bawah termoklin yang stabil','salinitas terlalu rendah','suhu terlalu dingin','tekanan terlalu tinggi'], ans:1, hints:['Jernih = sedikit plankton.'], why:['Cahaya melimpah.','Benar.','Tidak.','Hangat.','Tidak di permukaan.'] },
{ id:'o05-05', lv:'h', q:'Di selatan Jawa (BBS), angin Muson Timur bertiup dari tenggara ke barat laut. Transport Ekman mengarah ke ...', opts:['timur laut, menuju pantai','barat daya, menjauhi pantai','barat laut, sejajar angin','tenggara, berlawanan angin','utara'], ans:1, hints:['BBS: 90° ke kiri dari arah tiupan.'], why:['Itu 90° ke kanan (BBU).','Benar → upwelling.','Itu arah angin.','Tidak.','Tidak.'] },
{ id:'o05-06', lv:'m', q:'Pemutihan karang (coral bleaching) terutama dipicu oleh ...', opts:['suhu laut yang terlalu tinggi dalam waktu lama','salinitas naik sedikit','air terlalu jernih','gelombang besar','bulan purnama'], ans:0, hints:['Simbion zooxanthellae keluar.'], why:['Benar.','Bukan pemicu utama.','Justru baik.','Kerusakan fisik, bukan bleaching.','Tidak.'] },
{ id:'o05-07', lv:'h', q:'Dengan efisiensi transfer 10%, produksi 50.000 kJ fitoplankton menyediakan berapa energi untuk ikan kecil (tingkat trofik 3)?', opts:['5.000 kJ','500 kJ','50 kJ','5 kJ','45.000 kJ'], ans:1, hints:['Dua kali transfer.'], why:['Itu tingkat 2.','Benar: 50.000 × 0,1 × 0,1.','Itu tingkat 4.','Itu tingkat 5.','Tidak.'] },
{ id:'o05-08', lv:'m', q:'Hubungan mangrove dengan terumbu karang di dekatnya adalah ...', opts:['mangrove menambah lumpur ke terumbu','mangrove memerangkap sedimen dan nutrien sehingga air ke terumbu lebih jernih','mangrove menurunkan suhu laut 10 °C','tidak ada hubungan','mangrove memangsa karang'], ans:1, hints:['Konektivitas ekosistem pesisir.'], why:['Terbalik.','Benar.','Tidak.','Ada (juga nursery ikan).','Tidak.'] },
{ id:'o05-09', lv:'e', q:'Teripang yang membenamkan diri di sedimen dasar laut termasuk ...', opts:['plankton','nekton','bentos','neuston','fitoplankton'], ans:2, hints:['Hidup di dasar.'], why:['Tidak.','Tidak.','Benar.','Tidak.','Tidak.'] }
];
GUIDE[ID] = [
 { k:['plankton','bentos','bentik','nekton','cara hidup'], a:'Plankton: terbawa arus (termasuk ubur-ubur besar). Bentos: di atas/dalam dasar laut pada kedalaman berapa pun. Nekton: berenang bebas, hanya hewan.', alt:'Plankton = penumpang, nekton = pengemudi, bentos = penghuni lantai.' },
 { k:['produktivitas','rantai makanan','trofik','10%','fitoplankton'], a:'Produsen primer: fitoplankton (dan bakteri kemosintetik). Dibatasi cahaya & nutrien. Efisiensi trofik ±10%.', alt:'Setiap naik satu “anak tangga” makanan, 90% energi hilang sebagai panas.' },
 { k:['upwelling','musim','monsun','kesuburan','ikan','klorofil'], a:'Selatan Jawa & Laut Banda: Muson Timur (Jun–Sep) → transport Ekman menjauhi pantai → upwelling → klorofil & ikan maksimum. Kunci OSK 2025 no. 31 resmi B (Feb–Apr), tetapi mekanisme menunjuk ke Jul–Sep.', alt:'Angin musim kemarau adalah “pompa” nutrien bagi laut selatan Jawa.' },
 { k:['terumbu','karang','bleaching','pemutihan','zooxanthellae'], a:'Karang butuh air hangat stabil (±23–29 °C), jernih, dangkal, salinitas 32–36‰, sedimen rendah. Terlalu panas → bleaching.', alt:'Karang seperti rumah kos bagi alga: saat kepanasan, “anak kos” diusir dan rumahnya pucat.' },
 { k:['mangrove','lamun','konektivitas'], a:'Mangrove & lamun memerangkap sedimen dan nutrien, menjadi nursery ikan, dan melindungi pantai, sehingga terumbu mendapat air jernih rendah nutrien.', alt:'Mangrove = saringan air raksasa di depan rumah terumbu.' }
];
OSKEXP[31] = { hints:['Kunci resmi B.','Pikirkan kapan angin menghasilkan transport Ekman menjauhi pantai.'], why:['Nov–Jan: Muson Barat, upwelling lemah.','Kunci resmi. Catatan: secara mekanisme, upwelling monsun Indonesia memuncak saat Muson Timur.','Awal Muson Timur; upwelling mulai menguat.','Peralihan; di beberapa perairan masih subur.','Puncak Muson Timur; banyak data klorofil menunjuk periode ini.'] };
OSKEXP[32] = { hints:['Kunci resmi E.'], why:['Salinitas sangat tinggi menekan karang.','Salinitas sangat rendah mematikan karang.','“Tinggi” bisa berarti ekstrem (bleaching).','Suhu sangat rendah tidak cocok untuk karang.','Benar (kunci resmi): suhu hangat yang tidak ekstrem + cahaya sampai dasar.'] };
OSKEXP[45] = { hints:['Bentik = dasar, tanpa batas kedalaman.'], why:['Benar.','Terlalu sempit (hanya laut dalam).','Terlalu sempit (hanya intertidal).','Mesopelagis adalah zona kolom air, bukan dasar.','Terlalu sempit (“saja”).'] };
OSKEXP[48] = { hints:['Mangrove memerangkap lumpur dan menyerap nutrien.'], why:['Kurang tepat: beban nutrien diturunkan, bukan sekadar distabilkan.','Terbalik.','Secara ilmiah ini yang benar (juga diberi skor di website).','Kejernihan justru naik.','Kunci resmi. Catatan: nutrien berlebih justru merusak terumbu.'] };
})();
