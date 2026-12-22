/* Chapter g03 – Batuan Beku. Sumber: Diktat Bagian 1 Bab 3. */
(function () {
const ID = 'g03';
CONTENT[ID] = {
  intro: 'Granit di lantai mal, basal di pantai Lombok, batu apung yang bisa mengapung: semuanya berasal dari batuan cair yang membeku. Bedanya hanya <b>di mana</b> dan <b>seberapa cepat</b> ia membeku, serta <b>apa isinya</b>. Kuasai dua sumbu itu (tekstur × komposisi), maka kamu bisa menamai hampir semua batuan beku.',
  oskNote: 'Di OSK 2025 ada 3 soal (siklus batuan, pasangan batuan dengan magma sama, batuan kuarsa-feldspar). Tabel “tekstur × komposisi” dan seri Bowen adalah materi wajib, dan juga muncul di soal vulkanisme dan pelapukan.',
  sections: [
  { id: 's1', title: '1. Siklus batuan', xp: 15, html: `
<p>Batuan digolongkan menjadi <b>beku</b>, <b>sedimen</b>, dan <b>metamorf</b>. Ketiganya saling berubah dalam <b>siklus batuan</b>: proses transformasi yang terus-menerus dari satu jenis batuan ke jenis lain.</p>
<div class="chain">magma → (kristalisasi) → <b>batuan beku</b> → (pelapukan, erosi, transportasi, deposisi, litifikasi) → <b>batuan sedimen</b> → (panas & tekanan) → <b>batuan metamorf</b> → (pelelehan) → magma</div>
<p>Jalan pintas juga mungkin: batuan beku bisa langsung termetamorfkan, batuan metamorf bisa terangkat dan lapuk menjadi sedimen, dan batuan apa pun bisa meleleh.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 2</b>: definisi paling tepat siklus batuan adalah “proses transformasi jenis batuan yang berkelanjutan dari satu jenis ke jenis lainnya”. Jangan terkecoh opsi yang hanya menggambarkan satu proses (longsor, subduksi, siklus superbenua).</div>
<div data-sim="order" data-cfg="g03-cycle"></div>`},
  { id: 's2', title: '2. Magma: lahir, naik, berubah', xp: 20, html: `
<p><b>Magma</b> = lelehan silikat panas + kristal + gas terlarut, berasal dari <b>pelelehan parsial</b> mantel atas atau kerak. Karena lebih ringan dari batuan sekitarnya, magma naik. Di permukaan ia disebut <b>lava</b>.</p>
<h4>Tiga cara batuan meleleh (penting untuk OSP!)</h4>
<ul><li><b>Dekompresi</b>: tekanan turun saat mantel naik → titik leleh turun (punggungan tengah samudera, hotspot) → magma basaltik.</li>
<li><b>Penambahan air (flux melting)</b>: air dari lempeng yang menunjam menurunkan titik leleh baji mantel (zona subduksi) → magma andesitik.</li>
<li><b>Pemanasan</b>: magma basaltik panas melelehkan kerak benua → magma riolitik/granitik.</li></ul>
<h4>Modifikasi magma induk</h4>
<ul><li><b>Diferensiasi (kristalisasi fraksional)</b>: mineral yang pertama mengkristal (mafik) terpisah → sisa magma makin kaya silika.</li>
<li><b>Asimilasi</b>: magma “memakan” batuan dinding sehingga komposisinya berubah.</li>
<li><b>Pencampuran magma (mixing)</b>: dua magma berbeda bercampur → komposisi di antaranya.</li></ul>`},
  { id: 's3', title: '3. Seri reaksi Bowen', xp: 25, html: `
<p>Saat magma mendingin, mineral mengkristal berurutan dari suhu tinggi ke suhu rendah:</p>
<div class="two-col"><div class="card-in"><h4>Cabang tak menerus (diskontinu)</h4><p>olivin → piroksen → amfibol → biotit. Tiap mineral bereaksi dengan sisa lelehan menjadi mineral baru yang strukturnya lebih kompleks.</p></div>
<div class="card-in"><h4>Cabang menerus (kontinu)</h4><p>plagioklas-Ca (anortit) → … → plagioklas-Na (albit). Strukturnya sama, komposisinya bergeser bertahap.</p></div></div>
<p>Keduanya bertemu di bawah: <b>K-feldspar (ortoklas) → muskovit → kuarsa</b> (±600–700 °C).</p>
<div class="callout info"><b>Akibat penting.</b> (1) Mineral yang membeku <i>pertama</i> adalah yang meleleh <i>terakhir</i>. (2) <b>Deret Goldich</b>: di permukaan Bumi, mineral bersuhu kristalisasi tinggi (olivin) paling cepat lapuk, sedangkan kuarsa paling tahan. (3) Mineral yang jauh di seri Bowen (olivin + kuarsa) hampir tidak pernah muncul bersama dalam satu batuan.</div>
<div data-sim="lab" data-cfg="g03-bowen"></div>`},
  { id: 's4', title: '4. Komposisi: asam sampai ultrabasa', xp: 20, html: `
<table class="tbl"><tr><th>Golongan</th><th>SiO₂</th><th>Mineral khas</th><th>Warna</th></tr>
<tr><td>Asam / felsik (granitik)</td><td>&gt; 66%</td><td>kuarsa, K-feldspar, Na-plagioklas, muskovit, biotit</td><td>cerah</td></tr>
<tr><td>Intermediet (andesitik)</td><td>52–66%</td><td>plagioklas (andesin), amfibol, biotit, piroksen</td><td>abu-abu</td></tr>
<tr><td>Basa / mafik (basaltik)</td><td>45–52%</td><td>Ca-plagioklas, piroksen, olivin</td><td>gelap</td></tr>
<tr><td>Ultrabasa / ultramafik</td><td>&lt; 45%</td><td>olivin, piroksen (mafik &gt; 90%)</td><td>hijau gelap–hitam</td></tr></table>
<p><b>Indeks warna</b> (persen mineral gelap): leukokratik &lt; 30%, mesokratik 30–60%, melanokratik &gt; 60%.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 4</b>: batuan yang hampir seluruhnya kuarsa + feldspar → komposisi <b>granitik</b> (felsik).</div>`},
  { id: 's5', title: '5. Tekstur, nama batuan, dan struktur', xp: 25, html: `
<p><b>Pendinginan lambat (dalam) → kristal besar. Pendinginan cepat (permukaan) → kristal halus atau gelas.</b></p>
<ul><li><b>Faneritik</b>: kristal tampak dengan mata telanjang (plutonik).</li>
<li><b>Afanitik</b>: kristal terlalu halus untuk dilihat (vulkanik).</li>
<li><b>Porfiritik</b>: fenokris besar dalam massa dasar halus, artinya ada <b>dua tahap pendinginan</b> (lambat di dapur magma lalu cepat saat naik).</li>
<li><b>Gelasan</b>: sangat cepat, tanpa kristal (obsidian). <b>Fragmental</b>: tersusun pecahan (piroklastik).</li>
<li><b>Pegmatitik</b> (di luar diktat): kristal sangat besar (&gt; 1 cm) karena banyak air/volatil di tahap akhir.</li></ul>
<table class="tbl"><tr><th></th><th>Asam</th><th>Intermediet</th><th>Basa</th><th>Ultrabasa</th></tr>
<tr><th>Faneritik (plutonik)</th><td>Granit</td><td>Diorit</td><td>Gabro</td><td>Peridotit</td></tr>
<tr><th>Afanitik (vulkanik)</th><td>Riolit</td><td>Andesit</td><td>Basal</td><td>Komatiit</td></tr></table>
<div class="callout gold">🎯 <b>OSK 2025 no. 3</b>: pasangan dengan magma yang sama ada di <b>satu kolom</b> tabel: gabro–basal (basa). Jebakannya: andesit–diorit juga satu kolom! Periksa kunci: di soal tersebut opsi C (andesit dan diorit) juga benar secara komposisi. Kunci resmi memilih <b>E (gabro dan basal)</b>, jadi di ujian pilihlah pasangan yang paling “klasik”.</div>
<p><b>Struktur</b>: masif; vesikuler (lubang gas): <i>pumis</i> (mengapung, felsik) dan <i>skoria</i> (tenggelam, mafik); amigdaloidal (lubang terisi mineral sekunder); kekar tiang (columnar joint); <b>lava bantal</b> (pillow lava) = lava yang membeku di dalam air.</p>
<div data-sim="sort" data-cfg="g03-name"></div>`},
  { id: 's6', title: '6. Bentuk tubuh intrusi', xp: 15, html: `
<table class="tbl"><tr><th>Tubuh</th><th>Ciri</th></tr>
<tr><td><b>Dike (korok)</b></td><td>tabular, <b>memotong</b> perlapisan (diskordan)</td></tr>
<tr><td><b>Sill</b></td><td>tabular, <b>sejajar</b> perlapisan (konkordan)</td></tr>
<tr><td><b>Lakolit</b></td><td>konkordan, atap melengkung ke atas seperti jamur</td></tr>
<tr><td><b>Lopolit</b></td><td>konkordan, cekung seperti mangkuk</td></tr>
<tr><td><b>Fakolit</b></td><td>berbentuk lensa di puncak/lembah lipatan</td></tr>
<tr><td><b>Stok</b></td><td>diskordan, singkapan &lt; 100 km²</td></tr>
<tr><td><b>Batolit</b></td><td>diskordan, singkapan &gt; 100 km², biasanya granitik</td></tr>
<tr><td><b>Vein (urat)</b></td><td>sangat tipis (cm), sering berisi mineral hidrotermal</td></tr></table>
<div class="mnemonic">🧠 <b>D</b>ike = <b>D</b>iagonal (memotong). <b>S</b>ill = <b>S</b>ejajar.</div>
<ul class="summary"><li>Nama batuan beku = tekstur (laju pendinginan) × komposisi (kadar silika).</li><li>Bowen: olivin dulu, kuarsa terakhir; Goldich: urutan ketahanan lapuk terbalik.</li><li>Dekompresi → basaltik; fluks air → andesitik; pemanasan kerak → riolitik.</li></ul>`}
  ],
  missions: [
    { id: 'm-cyc', text: 'Susun siklus batuan dengan benar', xp: 15 },
    { id: 'm-bow', text: 'Turunkan suhu magma sampai kuarsa mengkristal', xp: 15 },
    { id: 'm-tex', text: 'Hasilkan tekstur faneritik dan afanitik di simulasi', xp: 15 },
    { id: 'm-bowq', text: 'Jawab tantangan seri Bowen', xp: 15 },
    { id: 'm-name', text: 'Skor ≥ 80% di permainan menamai batuan beku', xp: 20 }
  ]
};

SIMCFG['g03-cycle'] = { title: 'Siklus batuan', prompt: 'Urutkan perjalanan sebutir mineral, dimulai dari magma.', mission: 'm-cyc', done: 'Inilah jalur utama siklus batuan. Ingat: ada jalan pintas di setiap tahap.',
  items: [{ t: 'Magma di dapur magma' }, { t: 'Kristalisasi → batuan beku (granit)' }, { t: 'Pengangkatan & pelapukan di permukaan' }, { t: 'Erosi & transportasi oleh sungai' }, { t: 'Deposisi di laut' }, { t: 'Kompaksi & sementasi → batupasir' }, { t: 'Terkubur dalam, panas & tekanan → kuarsit' }, { t: 'Pelelehan parsial → magma baru' }] };

const BOW = [ // [mineral, suhu mulai, suhu akhir, cabang, warna]
  ['Olivin', 1250, 1050, 'L', '#5f9c4c'], ['Piroksen', 1150, 950, 'L', '#3c4a3a'], ['Amfibol', 1000, 850, 'L', '#2a332b'], ['Biotit', 900, 750, 'L', '#3a2a22'],
  ['Plagioklas-Ca', 1250, 1000, 'R', '#d9d4c7'], ['Plagioklas-Na', 1000, 750, 'R', '#ece8dc'], ['K-feldspar', 780, 650, 'B', '#e3a99c'], ['Muskovit', 720, 620, 'B', '#d8cf9c'], ['Kuarsa', 700, 580, 'B', '#eef3f6']];
SIMCFG['g03-bowen'] = {
  title: 'Dapur magma: seri Bowen & tekstur', sub: 'Turunkan suhu & atur kecepatan pendinginan', w: 560, h: 300,
  params: [{ k: 'T', l: 'Suhu magma', min: 550, max: 1300, step: 10, v: 1300, u: '°C', d: 0 }, { k: 'r', l: 'Kecepatan pendinginan', min: 0, max: 100, step: 1, v: 20, u: '', fmt: v => v < 25 ? 'lambat (dalam)' : v < 70 ? 'sedang' : v < 95 ? 'cepat (permukaan)' : 'sangat cepat' }],
  init(P, S) { S.seen.tex = new Set(); },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#0d1016');
    // diagram Bowen (kiri)
    const Y = t => 20 + (1300 - t) / 750 * 250;
    K.text('Suhu', 20, 14, { c: K.C.mute, size: 10 });
    [1300, 1100, 900, 700].forEach(t => { K.text(t + '°', 26, Y(t) + 4, { c: K.C.mute, size: 10, al: 'right' }); K.line(30, Y(t), 290, Y(t), K.C.grid, 1); });
    BOW.forEach(([n, a, b, br, c], i) => { const x = br === 'L' ? 60 + i * 30 : br === 'R' ? 210 : 140; const on = P.T <= a; const yy = br === 'B' ? Y(a) : Y(a);
      ctx.globalAlpha = on ? 1 : 0.25; K.rect(x, Y(a), 16, Y(b) - Y(a), c); ctx.globalAlpha = 1;
      K.text(n, br === 'R' ? x + 20 : x + 8, Y(a) - 4, { size: 10, al: br === 'R' ? 'left' : 'center', c: on ? K.C.text : K.C.mute }); });
    K.line(30, Y(P.T), 290, Y(P.T), K.C.warn, 2); K.text(P.T + ' °C', 292, Y(P.T) + 4, { al: 'left', c: K.C.warn, size: 11 });
    // tekstur (kanan)
    const done = BOW.filter(m => P.T <= m[2]); const cr = BOW.filter(m => P.T <= m[1]);
    const bx = 350, by = 30, bw = 190, bh = 190; K.rect(bx, by, bw, bh, P.T > 1250 ? '#e76624' : '#3a1d12', '#555');
    const sz = P.r > 95 ? 0 : 3 + (100 - P.r) / 100 * 22; let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    if (cr.length) { const n = sz ? Math.min(400, Math.floor(bw * bh / (sz * sz) * 0.55)) : 0;
      for (let i = 0; i < n; i++) { const m = cr[Math.floor(rnd() * cr.length)]; const x = bx + rnd() * (bw - sz), y = by + rnd() * (bh - sz); K.rect(x, y, sz * (0.6 + rnd() * 0.6), sz * (0.5 + rnd() * 0.5), m[4]); } }
    if (P.r > 95 && P.T < 1000) K.rect(bx, by, bw, bh, '#151515'), K.text('gelas (obsidian)', bx + bw / 2, by + bh / 2, { c: '#999' });
    let tex = P.T > 1250 ? 'masih cair' : P.r > 95 ? 'gelasan' : sz > 14 ? 'faneritik' : sz > 8 ? 'faneritik halus' : 'afanitik';
    S.tex = tex; if (P.T < 700) S.seen.tex.add(tex);
    K.text('Tekstur: ' + tex, bx + bw / 2, by + bh + 22, { b: 1 }); K.text(`${done.length}/9 mineral selesai mengkristal`, bx + bw / 2, by + bh + 40, { c: K.C.mute, size: 11 });
  },
  info(P, S) { const cr = BOW.filter(m => P.T <= m[1] && P.T > m[2]).map(m => m[0]); const sio = P.T > 1100 ? 'basaltik (mafik)' : P.T > 850 ? 'andesitik' : 'riolitik (kaya silika)';
    return `Sedang mengkristal: <b>${cr.join(', ') || '—'}</b>. Sisa lelehan makin <b>${sio}</b>, karena mineral mafik “mengambil” Fe & Mg lebih dulu (diferensiasi).`; },
  missions: [{ id: 'm-bow', when: P => P.T <= 600 }, { id: 'm-tex', when: (P, S) => S.seen.tex && S.seen.tex.has('faneritik') && S.seen.tex.has('afanitik') }],
  challenge() { const pairs = [['olivin', 'kuarsa', 0], ['biotit', 'piroksen', 1], ['plagioklas-Na', 'plagioklas-Ca', 1], ['amfibol', 'muskovit', 0], ['K-feldspar', 'olivin', 1]]; const p = pairs[Math.floor(Math.random() * pairs.length)];
    return { q: `Mineral mana yang mengkristal <b>lebih dahulu</b> (pada suhu lebih tinggi)?`, opts: [p[0], p[1]], ans: p[2], sol: 'Urutan Bowen: olivin → piroksen → amfibol → biotit (kiri), plagioklas-Ca → plagioklas-Na (kanan), lalu K-feldspar → muskovit → kuarsa.' }; },
  challengeMission: 'm-bowq'
};

SIMCFG['g03-name'] = { title: 'Namai batuan bekunya!', sub: 'Gunakan tabel tekstur × komposisi', mission: 'm-name',
  bins: [{ k: 'granit', l: 'Granit' }, { k: 'riolit', l: 'Riolit' }, { k: 'diorit', l: 'Diorit' }, { k: 'andesit', l: 'Andesit' }, { k: 'gabro', l: 'Gabro' }, { k: 'basal', l: 'Basal' }, { k: 'peridotit', l: 'Peridotit' }, { k: 'obsidian', l: 'Obsidian' }, { k: 'pumis', l: 'Pumis' }],
  items: [
    { t: 'Kristal kasar terlihat jelas: kuarsa, ortoklas merah muda, sedikit biotit', b: 'granit', why: 'Faneritik + felsik.' },
    { t: 'Abu-abu, butir halus, fenokris plagioklas & hornblende, dari gunung api di Jawa', b: 'andesit', why: 'Afanitik (porfiritik) + intermediet. Batuan khas busur vulkanik Indonesia.' },
    { t: 'Hitam, butir halus, berlubang-lubang, dari aliran lava Hawaii', b: 'basal', why: 'Afanitik + mafik.' },
    { t: 'Hijau gelap, kristal kasar, hampir seluruhnya olivin & piroksen', b: 'peridotit', why: 'Faneritik + ultramafik; penyusun mantel atas.' },
    { t: 'Kasar, gelap, piroksen + Ca-plagioklas, tanpa kuarsa', b: 'gabro', why: 'Faneritik + mafik; setara plutonik dari basal.' },
    { t: 'Kaca hitam mengkilap, pecahan konkoidal', b: 'obsidian', why: 'Tekstur gelasan dari lava felsik yang membeku sangat cepat.' },
    { t: 'Sangat ringan, berpori, mengapung di air, warna terang', b: 'pumis', why: 'Struktur vesikuler, felsik. Skoria mirip tetapi gelap dan tenggelam.' },
    { t: 'Terang, butir sangat halus, kadang berstruktur aliran, kaya silika', b: 'riolit', why: 'Afanitik + felsik; setara vulkanik dari granit.' },
    { t: 'Kasar, “garam-merica” (plagioklas putih + hornblende hitam), tanpa kuarsa berarti', b: 'diorit', why: 'Faneritik + intermediet.' },
    { t: 'Batuan dari dasar samudera yang membentuk struktur bantal (pillow)', b: 'basal', why: 'Lava bantal hampir selalu basaltik, karena kerak samudera itu basaltik.' }
  ] };

BANK[ID] = [
{ id:'g03-01', lv:'e', q:'Batuan beku yang terbentuk dari pembekuan magma jauh di bawah permukaan disebut ...', opts:['vulkanik','plutonik','piroklastik','hipabisal','efusif'], ans:1, hints:['Pluto = dewa dunia bawah.'], why:['Vulkanik = di permukaan.','Benar. Plutonik/intrusif dalam, pendinginan lambat, kristal kasar.','Piroklastik = fragmen letusan.','Hipabisal = dangkal (dike, sill).','Efusif = jenis erupsi.'] },
{ id:'g03-02', lv:'e', q:'Mineral yang pertama kali mengkristal menurut seri reaksi Bowen cabang tak menerus adalah ...', opts:['kuarsa','biotit','olivin','amfibol','muskovit'], ans:2, hints:['Paling mafik, suhu tertinggi.'], why:['Kuarsa terakhir.','Biotit di akhir cabang kiri.','Benar. Olivin ±1.200 °C.','Amfibol di tengah.','Muskovit di akhir.'] },
{ id:'g03-03', lv:'e', q:'Tekstur batuan beku dengan kristal besar di dalam massa dasar halus disebut ...', opts:['faneritik','afanitik','porfiritik','gelasan','vesikuler'], ans:2, hints:['Fenokris + groundmass.'], why:['Faneritik: semua kristal kasar.','Afanitik: semua halus.','Benar. Menandakan dua tahap pendinginan.','Gelasan: tanpa kristal.','Vesikuler adalah struktur (lubang gas), bukan tekstur kristal.'] },
{ id:'g03-04', lv:'e', q:'Batuan beku ekstrusif yang memiliki komposisi sama dengan granit adalah ...', opts:['basal','andesit','riolit','diorit','gabro'], ans:2, hints:['Cari kolom felsik, baris afanitik.'], why:['Basal setara gabro.','Andesit setara diorit.','Benar.','Diorit plutonik intermediet.','Gabro plutonik mafik.'] },
{ id:'g03-05', lv:'e', q:'Batu apung (pumis) dapat mengapung di air karena ...', opts:['mengandung mineral ringan saja','banyak rongga bekas gelembung gas','tersusun dari gelas vulkanik padat','berkomposisi ultramafik','terbentuk di dalam air'], ans:1, hints:['Struktur vesikuler.'], why:['Mineralnya sendiri lebih padat dari air.','Benar. Banyaknya vesikel membuat densitas total < 1 g/cm³.','Gelas padat (obsidian) tenggelam.','Pumis felsik.','Pumis terbentuk di udara saat letusan eksplosif.'] },
{ id:'g03-06', lv:'m', q:'Tubuh intrusi tabular yang memotong perlapisan batuan di sekitarnya adalah ...', opts:['sill','lakolit','dike','lopolit','batolit'], ans:2, hints:['Diskordan dan tabular.'], why:['Sill sejajar lapisan.','Lakolit konkordan berbentuk kubah.','Benar.','Lopolit konkordan berbentuk mangkuk.','Batolit diskordan tetapi masif dan sangat besar, bukan tabular.'] },
{ id:'g03-07', lv:'m', q:'Kandungan SiO₂ batuan beku intermediet adalah ...', opts:['< 45%','45–52%','52–66%','> 66%','> 75%'], ans:2, hints:['Andesit/diorit.'], why:['Ultrabasa.','Basa.','Benar.','Asam.','Bukan batas klasifikasi.'] },
{ id:'g03-08', lv:'m', q:'Magma di zona subduksi terbentuk terutama karena ...', opts:['dekompresi mantel yang naik','gesekan antar-lempeng','penambahan air yang menurunkan titik leleh baji mantel','peluruhan radioaktif','tumbukan meteorit'], ans:2, hints:['Lempeng samudera membawa sedimen basah dan mineral berair.'], why:['Dekompresi dominan di punggungan dan hotspot.','Panas gesekan terlalu kecil.','Benar. Flux melting pada kedalaman ±100 km.','Panas radiogenik tidak menjelaskan lokasi busur.','Tidak berkaitan.'] },
{ id:'g03-09', lv:'m', q:'Batuan dengan tekstur faneritik berukuran kristal sangat besar (beberapa cm) yang terbentuk di tahap akhir kristalisasi kaya air disebut ...', opts:['pegmatit','aplit','skoria','tuf','komatiit'], ans:0, hints:['Volatil tinggi → ion mudah bergerak → kristal tumbuh besar.'], why:['Benar.','Aplit justru halus (gula pasir).','Skoria vesikuler mafik.','Tuf = piroklastik halus.','Komatiit = ultramafik afanitik.'] },
{ id:'g03-10', lv:'m', q:'Sebuah batuan mengandung olivin dan kuarsa sebagai mineral utama. Pernyataan yang tepat adalah ...', opts:['mungkin, karena keduanya silikat','tidak lazim, karena keduanya berada di ujung berlawanan seri Bowen','pasti batuan metamorf','batuan tersebut ultrabasa','batuan tersebut intermediet'], ans:1, hints:['Olivin stabil pada lelehan miskin silika.'], why:['Keduanya silikat, tetapi suhu dan komposisi lelehannya tidak cocok.','Benar. Olivin terbentuk dari lelehan mafik bersuhu tinggi; kuarsa dari lelehan kaya silika bersuhu rendah. Pada magma kaya silika, olivin bereaksi menjadi piroksen.','Tidak harus.','Ultrabasa tanpa kuarsa.','Tidak sesuai.'] },
{ id:'g03-11', lv:'h', q:'Di Nusa Tenggara dijumpai batuan berfenokris plagioklas dan piroksen besar dalam massa dasar afanitik. Sejarah pendinginan yang paling mungkin adalah ...', opts:['mendingin cepat seluruhnya di permukaan','mendingin lambat seluruhnya di dalam','mendingin lambat di dapur magma, lalu cepat setelah erupsi','terbentuk dari endapan abu','mengalami metamorfisme kontak'], ans:2, hints:['Dua ukuran kristal = dua laju pendinginan.'], why:['Tidak akan ada fenokris besar.','Massa dasar akan kasar juga.','Benar. Tekstur porfiroafanitik.','Itu batuan piroklastik.','Metamorfisme menghasilkan rekristalisasi, bukan fenokris dalam massa dasar.'] },
{ id:'g03-12', lv:'h', q:'Kristalisasi fraksional magma basaltik akan menghasilkan sisa lelehan yang ...', opts:['makin kaya Mg dan Fe','makin kaya SiO₂, Na, dan K','komposisinya tetap','makin panas','makin kaya olivin'], ans:1, hints:['Mineral yang mengkristal pertama mengambil Mg dan Fe.'], why:['Mg dan Fe justru terambil lebih dulu.','Benar. Lelehan bergeser ke andesitik lalu riolitik.','Komposisinya berubah.','Suhu turun.','Olivin terpisah dari lelehan.'] }
];

GUIDE[ID] = [
 { k:['siklus batuan','siklus'], a:'Siklus batuan = transformasi berkelanjutan antara batuan beku, sedimen, dan metamorf melalui kristalisasi, pelapukan-erosi-litifikasi, metamorfisme, dan pelelehan.', alt:'Seperti daur ulang plastik: dilelehkan, dicetak, dipakai, dihancurkan, dipres, lalu dilelehkan lagi.' },
 { k:['bowen','urutan kristal','reaksi'], a:'Bowen: kiri olivin → piroksen → amfibol → biotit; kanan plagioklas-Ca → plagioklas-Na; bertemu di K-feldspar → muskovit → kuarsa.', alt:'Seperti antrean pembeli: mineral “paling panas” (olivin) membeli bahan Fe-Mg lebih dulu, sehingga yang datang terakhir hanya kebagian Si, K, dan Na (kuarsa, ortoklas).' },
 { k:['tekstur','faneritik','afanitik','porfiritik','gelas'], a:'Tekstur ditentukan laju pendinginan: lambat → faneritik; cepat → afanitik; dua tahap → porfiritik; sangat cepat → gelasan.', alt:'Seperti membuat es batu: dibekukan pelan di freezer menghasilkan kristal besar bening, dicelup nitrogen cair menghasilkan butiran halus.' },
 { k:['komposisi','asam','basa','felsik','mafik','silika'], a:'Asam > 66% SiO₂ (granit/riolit), intermediet 52–66% (diorit/andesit), basa 45–52% (gabro/basal), ultrabasa < 45% (peridotit/komatiit).', alt:'Makin banyak silika, makin cerah dan makin kental magmanya. Felsik itu seperti madu dingin, mafik seperti sirup panas.' },
 { k:['nama','granit','basal','andesit','gabro','diorit','riolit'], a:'Tabel 2×4: faneritik granit-diorit-gabro-peridotit; afanitik riolit-andesit-basal-komatiit.', alt:'Hafalkan pasangannya: GR-RI (granit-riolit), DI-AN (diorit-andesit), GA-BA (gabro-basal).' },
 { k:['dike','sill','lakolit','batolit','intrusi','stok'], a:'Dike memotong lapisan; sill sejajar; lakolit kubah; lopolit mangkuk; stok < 100 km²; batolit > 100 km².', alt:'Dike seperti pisau yang menancap tegak menembus roti lapis; sill seperti selai yang disisipkan di antara lapisan.' },
 { k:['leleh','pelelehan','dekompresi','fluks','magma terbentuk'], a:'Tiga cara: dekompresi (punggungan/hotspot), penambahan air (subduksi), pemanasan oleh magma (melelehkan kerak benua).', alt:'Air menurunkan titik leleh batuan, sama seperti garam menurunkan titik beku es di jalan bersalju.' },
 { k:['pumis','skoria','vesikuler','amigdaloidal','bantal'], a:'Vesikuler = lubang gas. Pumis terang dan mengapung; skoria gelap dan tenggelam. Amigdaloidal: lubang terisi mineral. Lava bantal: membeku di dalam air.', alt:'Pumis seperti busa sabun yang membeku.' }
];

OSKEXP[2] = { hints:['Kata kuncinya “siklus”: berulang dan melibatkan semua jenis batuan.'], why:['Itu gerakan massa (longsor).','Hanya menggambarkan satu jalur (kerak samudera ke subduksi).','Itu siklus superbenua (Wilson), bukan siklus batuan.','Benar. Batuan beku ↔ sedimen ↔ metamorf berubah terus-menerus.','Itu pembentukan perlapisan saja.'] };
OSKEXP[3] = { hints:['Gunakan tabel: satu kolom = satu komposisi magma; baris = tekstur.'], why:['Granit felsik, andesit intermediet.','Diorit intermediet, riolit felsik.','Secara komposisi andesit dan diorit sama-sama intermediet, tetapi kunci resmi memilih E.','Peridotit ultrabasa, andesit intermediet.','Benar (kunci resmi). Gabro (plutonik) dan basal (vulkanik) sama-sama mafik.'], exp:'Catatan: opsi C juga satu kolom (intermediet). Pada ujian sebenarnya hanya satu jawaban yang dinilai benar (E).' };
OSKEXP[4] = { hints:['Kuarsa + feldspar = mineral felsik.'], why:['Benar. Komposisi granitik (felsik).','Ultramafik didominasi olivin & piroksen.','Andesit adalah nama batuan, dan komposisinya intermediet dengan plagioklas dan mineral mafik.','Basaltik kaya piroksen dan Ca-plagioklas.','Intermediet tidak didominasi kuarsa.'] };
})();
