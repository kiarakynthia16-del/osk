/* Materi chapter g01. Sumber utama: Diktat OSN Kebumian (M. Hanif Affan Yusron) Bab 1,
   ditulis ulang + diperluas sesuai silabus OSN 2026. Bagian bertanda "Di luar diktat" adalah tambahan. */
window.CONTENT = window.CONTENT || {};
window.CONTENT.g01 = {
  intro: 'Kenapa Indonesia penuh gunung api dan gempa, sementara Australia relatif tenang? Jawabannya ada 100 km di bawah kakimu: lempeng litosfer yang terus bergerak di atas astenosfer yang “liat”. Di chapter ini kamu akan membongkar Bumi lapis demi lapis, lalu melihat bagaimana lempeng-lempengnya saling menjauh, bertabrakan, dan bergesekan.',
  oskNote: 'Di OSK 2025 tidak ada soal khusus tektonik lempeng, tetapi konsep chapter ini menjadi dasar soal geofisika (gempa, gelombang seismik), batuan beku, vulkanisme, dan geologi struktur. Di OSP dan OSN topik ini hampir selalu keluar.',
  sections: [
    { id: 's1', title: '1. Membelah Bumi: dua cara membagi lapisan', xp: 20, html: `
<p>Bumi (jari-jari ±6.371 km) bisa “diiris” dengan dua sudut pandang berbeda. Ini sumber jebakan soal yang paling sering: <b>kerak ≠ litosfer</b>, dan <b>mantel ≠ astenosfer</b>.</p>
<div class="two-col">
 <div class="card-in"><h4>🧪 Berdasarkan sifat KIMIA (komposisi)</h4>
  <ol>
   <li><b>Kerak</b>
     <ul><li><b>Kerak benua</b>: tebal 35–70 km, kaya Si–Al (<i>SiAl</i>, granitik), densitas ±2,7 g/cm³.</li>
         <li><b>Kerak samudera</b>: tebal 7–10 km, kaya Si–Mg (<i>SiMa</i>, basaltik), densitas ±3,0 g/cm³.</li></ul></li>
   <li><b>Mantel</b>: ±82% volume Bumi, silika rendah (ultrabasa/ultramafik, peridotit).</li>
   <li><b>Inti</b>: dominan besi (Fe) dan nikel (Ni).</li>
  </ol></div>
 <div class="card-in"><h4>🧲 Berdasarkan sifat FISIK (reologi)</h4>
  <ol>
   <li><b>Litosfer</b> (±0–100 km): kerak + mantel paling atas, <b>rapuh (brittle)</b> karena relatif dingin. Inilah yang pecah menjadi lempeng.</li>
   <li><b>Astenosfer</b> (±100–660 km menurut diktat): <b>liat/plastis (ductile)</b>, bisa “mengalir” sangat lambat walau padat. Lempeng meluncur di atasnya.</li>
   <li><b>Mesosfer</b> (660–2.885 km): padat dan panas.</li>
   <li><b>Inti luar</b> (2.885–5.155 km): <b>cair</b>. Arus konveksinya membangkitkan medan magnet Bumi (geodinamo).</li>
   <li><b>Inti dalam</b> (jari-jari ±1.216 km): <b>padat</b> karena tekanannya sangat tinggi, walau suhunya ±5.000 °C lebih.</li>
  </ol></div>
</div>
<div class="callout warn"><b>Jebakan klasik.</b> “Astenosfer itu cair” → SALAH. Astenosfer padat, tetapi bersifat plastis (sebagian kecil meleleh parsial). Lapisan cair satu-satunya adalah <b>inti luar</b>.</div>
<div class="callout info"><b>Di luar diktat.</b> Banyak buku (termasuk Tarbuck) menempatkan dasar astenosfer di ±350 km, lalu menyebut 350–660 km sebagai mantel atas bagian bawah. Angka yang ada di diktat (660 km) adalah batas zona transisi mantel. Di soal, ikuti konteks yang diberikan.</div>
<p><b>Bidang diskontinuitas</b> (batas tempat kecepatan gelombang seismik berubah tajam):</p>
<ul>
 <li><b>Moho (Mohorovičić)</b>: batas kerak–mantel. Kecepatan P melonjak dari ±6–7 menjadi ±8 km/s.</li>
 <li><b>Gutenberg</b>: batas mantel–inti (±2.900 km). Gelombang S lenyap, P melambat drastis.</li>
 <li><b>Lehmann</b>: batas inti luar–inti dalam (±5.150 km). P kembali lebih cepat.</li>
</ul>
<p class="mnemonic">🧠 Jembatan keledai: <b>M</b>oho – <b>G</b>utenberg – <b>L</b>ehmann = “<b>M</b>akan <b>G</b>orengan <b>L</b>agi” (dari luar ke dalam).</p>
<div data-sim="layers"></div>` },

    { id: 's2', title: '2. Gelombang seismik: “sinar-X” untuk Bumi', xp: 25, html: `
<p>Kita tidak pernah mengebor lebih dari ±12 km (Kola Superdeep). Struktur dalam Bumi diketahui dari cara <b>gelombang gempa</b> merambat, dibiaskan, dan dipantulkan.</p>
<table class="tbl">
 <tr><th></th><th>Gelombang P (primer)</th><th>Gelombang S (sekunder)</th></tr>
 <tr><td>Jenis gerak</td><td>Longitudinal (rapat–renggang, searah rambat)</td><td>Transversal (tegak lurus arah rambat)</td></tr>
 <tr><td>Kecepatan</td><td>Paling cepat, tiba pertama (±6 km/s di kerak, ±8 km/s di mantel atas)</td><td>±0,58× P, tiba kedua</td></tr>
 <tr><td>Medium</td><td>Padat, cair, gas</td><td><b>Hanya padat</b> (fluida tidak punya kekakuan geser)</td></tr>
</table>
<p>Gelombang permukaan (Love & Rayleigh) datang paling akhir, amplitudonya besar, dan paling merusak.</p>
<h4>Zona bayangan (shadow zone)</h4>
<ul>
 <li><b>S tidak terdeteksi pada jarak sudut &gt; ±103°</b> dari episenter → bukti <b>inti luar cair</b>.</li>
 <li><b>P tidak terdeteksi langsung pada ±103°–142°</b>, karena P dibiaskan tajam saat masuk inti (kecepatannya turun dari ±13,7 ke ±8 km/s).</li>
 <li>P lemah yang muncul di dalam zona bayangan P → bukti adanya <b>inti dalam padat</b> (temuan Inge Lehmann, 1936).</li>
</ul>
<h4>Menentukan jarak episenter dari selisih S–P</h4>
<p>Kedua gelombang menempuh jarak <i>d</i> yang sama, tetapi S tiba lebih lambat:</p>
<div class="formula">Δt = d/V<sub>S</sub> − d/V<sub>P</sub> &nbsp;⇒&nbsp; d = Δt · V<sub>P</sub>V<sub>S</sub> / (V<sub>P</sub> − V<sub>S</sub>)</div>
<p>Untuk V<sub>P</sub> = 6 km/s dan V<sub>S</sub> = 3,5 km/s: d ≈ 8,4 km × Δt (dalam sekon). Jarak dari <b>3 stasiun</b> → episenter ditentukan dengan <b>triangulasi</b>.</p>
<div class="callout warn"><b>Jebakan OSK 2025 no. 22.</b> Skala Richter (M<sub>L</sub>) diukur dari amplitudo maksimum pada seismograf Wood-Anderson. Ia tidak didefinisikan dari gelombang P saja. Selisih tiba P–S memberi <i>jarak</i>, bukan magnitudo.</div>
<div data-sim="seismic"></div>` },

    { id: 's3', title: '3. Dari benua yang hanyut ke tektonik lempeng', xp: 20, html: `
<p><b>Alfred Wegener (1912)</b> mengusulkan <b>apungan benua (continental drift)</b>: semua benua dulunya satu, yaitu <b>Pangea</b>. Buktinya:</p>
<ul>
 <li><b>Kecocokan garis pantai</b>: Amerika Selatan dan Afrika seperti kepingan puzzle (paling pas di tepi paparan benua).</li>
 <li><b>Fosil sama di benua terpisah</b>: <i>Mesosaurus</i> (reptil air tawar), <i>Glossopteris</i> (tumbuhan).</li>
 <li><b>Kesamaan batuan dan pegunungan</b>: Appalachia nyambung dengan pegunungan di Skotlandia–Skandinavia.</li>
 <li><b>Bukti paleoiklim</b>: endapan glasial (tillit) di India dan Afrika yang kini tropis.</li>
</ul>
<p>Kelemahannya: Wegener tidak bisa menjelaskan <b>gaya penggeraknya</b>. Teori baru diterima setelah tahun 1960-an berkat pemetaan dasar laut dan <b>paleomagnetisme</b> → lahirlah <b>Teori Tektonik Lempeng</b>.</p>
<h4>Apa yang menggerakkan lempeng? <span class="tag">Di luar diktat</span></h4>
<ul>
 <li><b>Slab pull</b>: lempeng samudera tua yang dingin dan padat “menarik” dirinya ke zona subduksi. Ini gaya <b>terbesar</b>.</li>
 <li><b>Ridge push</b>: litosfer di punggungan tengah samudera lebih tinggi, lalu “meluncur” menjauh.</li>
 <li><b>Konveksi mantel</b>: aliran panas di mantel ikut menyeret lempeng.</li>
</ul>
<p>Interaksi antarlempeng paling banyak terjadi di <b>tepi lempeng</b>. Karena itu sebaran gempa, gunung api, dan pegunungan membentuk sabuk-sabuk yang menandai batas lempeng, misalnya <b>Cincin Api Pasifik</b>.</p>` },

    { id: 's4', title: '4. Batas divergen: lempeng saling menjauh', xp: 25, html: `
<p>Ketika dua lempeng menjauh, celah di antaranya diisi magma dari mantel yang naik, membeku, dan menjadi <b>kerak samudera baru</b>.</p>
<ul>
 <li><b>Di dasar laut</b> → <b>pematang tengah samudera (mid-oceanic ridge)</b>, contohnya Mid-Atlantic Ridge. Mekanismenya disebut <b>sea-floor spreading</b>, dan telah membentuk lantai Samudera Atlantik sejak ±160 juta tahun lalu.</li>
 <li><b>Di daratan</b> → <b>continental rifting</b> → <b>lembah retakan (rift valley)</b>, contohnya East African Rift.</li>
</ul>
<h4>Urutan continental rifting (hafalkan rantainya!)</h4>
<div class="chain">gaya tarik (extension) → litosfer menipis → <b>dekompresi</b> astenosfer atas → <b>pelelehan parsial</b> → magma naik, kerak melengkung → retak → rift valley → laut sempit memanjang (seperti Laut Merah) → samudera (seperti Atlantik)</div>
<div class="callout info"><b>Kenapa dekompresi menghasilkan magma?</b> Titik leleh batuan naik seiring tekanan. Saat tekanan turun sementara suhu hampir tetap, batuan panas melewati titik lelehnya dan meleleh sebagian. Jenis pelelehan ini disebut <b>decompression melting</b>, dan menghasilkan magma <b>basaltik</b>.</div>
<h4>Bukti sea-floor spreading</h4>
<ul>
 <li><b>Umur lantai samudera</b> makin tua makin jauh dari punggungan. Kerak samudera tertua hanya ±180 juta tahun, karena kerak tua “didaur ulang” di zona subduksi.</li>
 <li><b>Pita anomali magnetik simetris</b> <span class="tag">Di luar diktat</span>: saat lava membeku, mineral magnetit merekam arah medan magnet Bumi. Medan Bumi berbalik arah berkala, sehingga terbentuk pita normal–terbalik yang <b>simetris</b> di kedua sisi punggungan (Vine–Matthews–Morley, 1963).</li>
 <li>Sedimen di atas kerak makin tebal menjauhi punggungan.</li>
</ul>
<div class="formula">laju pemekaran (satu sisi) = jarak dari sumbu punggungan ÷ umur batuan<br>laju total (full rate) = 2 × laju satu sisi</div>
<p>Contoh: batuan berumur 2 juta tahun berada 40 km dari sumbu → 40 km / 2 juta th = 2 cm/th (satu sisi), atau 4 cm/th total.</p>
<div class="callout warn"><b>Satuan yang sering bikin salah.</b> 1 km/juta tahun = 10⁵ cm / 10⁶ th = <b>0,1 cm/th</b>. Jadi 20 km/juta tahun = 2 cm/th.</div>
<div data-sim="plates" data-mode="div"></div>` },

    { id: 's5', title: '5. Batas konvergen: subduksi & kolisi', xp: 30, html: `
<table class="tbl">
 <tr><th>Tipe</th><th>Yang terjadi</th><th>Bentukan khas</th><th>Contoh</th></tr>
 <tr><td><b>Samudera–benua</b> (subduksi)</td><td>Lempeng samudera yang lebih padat menunjam</td><td>Palung + <b>busur pegunungan vulkanik benua</b></td><td>Andes; Sumatra–Jawa</td></tr>
 <tr><td><b>Samudera–samudera</b> (subduksi)</td><td>Lempeng yang lebih tua, dingin, dan padat menunjam</td><td>Palung + <b>busur kepulauan vulkanik</b>, sejajar palung</td><td>Mariana, Jepang; diktat: Nusa Tenggara</td></tr>
 <tr><td><b>Benua–benua</b> (kolisi)</td><td>Tidak ada yang bisa menunjam dalam, kerak menebal</td><td><b>Pegunungan tektonik</b> (lipatan + sesar naik), nyaris tanpa vulkanisme</td><td>Himalaya</td></tr>
</table>
<h4>Kenapa ada gunung api di atas zona subduksi?</h4>
<p>Saat lempeng samudera mencapai kedalaman <b>±100 km</b>, mineral hidrat di dalamnya melepaskan <b>air</b> ke astenosfer di atasnya (baji mantel). Air <b>menurunkan titik leleh</b> batuan, sehingga baji mantel meleleh sebagian pada suhu yang sama. Pelelehan ini disebut <b>flux melting</b>. Magma naik dan membentuk gunung api berjarak ±100–200 km dari palung.</p>
<div class="callout info"><b>Siapa yang menunjam?</b> Yang <b>lebih padat</b>. Lempeng samudera tua lebih dingin sehingga lebih padat daripada yang muda. Lempeng benua (2,7 g/cm³) selalu “terapung” dan tidak bisa menunjam dalam, karena lebih ringan daripada astenosfer.</div>
<h4>Zona Wadati–Benioff <span class="tag">Di luar diktat</span></h4>
<p>Hiposenter gempa di zona subduksi makin <b>dalam</b> ke arah lempeng atas: dangkal di palung, menengah di bawah busur gunung api, lalu dalam (hingga ±700 km). Di Jawa, gempa makin dalam ke arah <b>utara</b>, karena Lempeng Indo-Australia menunjam ke utara di bawah Eurasia.</p>
<p>Urutan bentang dari laut ke darat di subduksi: <b>palung → prisma akresi/punggungan busur luar → cekungan busur muka → busur vulkanik → cekungan busur belakang</b>. Di Sumatra, Kepulauan Mentawai adalah punggungan busur luar.</p>
<div data-sim="plates" data-mode="con"></div>` },

    { id: 's6', title: '6. Batas transform, hotspot & isostasi', xp: 25, html: `
<h4>Batas transform</h4>
<p>Dua lempeng bergerak sejajar dan saling berpapasan → <b>sesar transform (sesar geser)</b>. Kerak tidak diciptakan maupun dimusnahkan, jadi tidak ada vulkanisme, tetapi gempa dangkal sering terjadi. Sesar transform banyak memotong <b>punggungan tengah samudera</b> menjadi segmen-segmen. Contoh di daratan: <b>Sesar San Andreas</b> (California).</p>
<h4>Hotspot (titik panas) <span class="tag">Di luar diktat</span></h4>
<p>Gumpalan mantel panas (<i>mantle plume</i>) yang relatif diam menembus lempeng yang bergerak di atasnya, sehingga terbentuk <b>rantai gunung api</b> yang umurnya makin tua menjauhi hotspot. Contohnya Hawaii–Emperor. Rantai ini bisa dipakai untuk menghitung kecepatan dan arah gerak lempeng:</p>
<div class="formula">v<sub>lempeng</sub> = jarak antarpulau ÷ selisih umur</div>
<h4>Isostasi <span class="tag">Di luar diktat</span></h4>
<p>Litosfer “mengapung” di atas astenosfer seperti balok es di air. Gunung tinggi punya <b>akar</b> kerak yang dalam (model <b>Airy</b>):</p>
<div class="formula">akar r = h · ρ<sub>kerak</sub> / (ρ<sub>mantel</sub> − ρ<sub>kerak</sub>)</div>
<p>Dengan ρ<sub>k</sub> = 2,7 dan ρ<sub>m</sub> = 3,3 g/cm³, r ≈ 4,5 h. Gunung setinggi 5 km punya akar ±22,5 km. Jika es tebal mencair (deglasiasi), kerak naik perlahan (<i>isostatic rebound</i>), seperti yang terjadi di Skandinavia.</p>
<div data-sim="isostasy"></div>` },

    { id: 's7', title: '7. Indonesia: laboratorium tektonik dunia', xp: 20, html: `
<p>Indonesia terletak di pertemuan <b>tiga lempeng besar</b>: <b>Eurasia</b> (termasuk Sundaland), <b>Indo-Australia</b>, dan <b>Pasifik</b> (bersama Lempeng Laut Filipina).</p>
<ul>
 <li><b>Subduksi Sunda</b>: Indo-Australia menunjam ke utara–timur laut di bawah Eurasia dengan kecepatan ±5–7 cm/th. Hasilnya Palung Sunda (Jawa), busur gunung api Sumatra–Jawa–Bali–Nusa Tenggara, dan gempa megathrust (Aceh 2004, M9,1).</li>
 <li><b>Sesar Sumatra (Semangko)</b>: sesar geser <b>menganan (dekstral)</b> sepanjang ±1.900 km. Sesar ini terbentuk karena subduksi di barat Sumatra bersifat <b>miring (oblik)</b>, sehingga komponen geser “disalurkan” ke sesar ini. <span class="tag">Di luar diktat</span></li>
 <li><b>Busur Banda</b>: lempeng benua Australia mulai bertabrakan (kolisi busur–benua), sehingga busur melengkung dan ada pulau non-vulkanik (Timor).</li>
 <li><b>Papua</b>: kolisi dengan pegunungan tinggi (Puncak Jaya ±4.884 m), dan sesar-sesar geser besar.</li>
</ul>
<div class="callout info"><b>Sering ditanyakan:</b> Kalimantan relatif aman dari gempa dan tidak bergunung api aktif karena berada di tengah Lempeng Eurasia (Sundaland), jauh dari batas lempeng.</div>
<h4>Ringkasan 1 menit</h4>
<ul class="summary">
 <li>Kerak/mantel/inti = komposisi. Litosfer/astenosfer/mesosfer/inti luar/inti dalam = sifat fisik.</li>
 <li>Inti luar satu-satunya lapisan cair → zona bayangan S &gt; 103°.</li>
 <li>Divergen = kerak baru (punggungan, rift). Konvergen = kerak dimusnahkan atau menebal. Transform = geser.</li>
 <li>Magma divergen: dekompresi. Magma subduksi: air (flux melting) pada kedalaman ±100 km.</li>
 <li>Laju pemekaran = jarak/umur; hati-hati satu sisi vs total.</li>
</ul>` }
  ],
  // misi simulasi: dicentang otomatis oleh simulasi
  missions: [
    { id: 'm-layers', text: 'Klik semua 5 lapisan fisik di penampang Bumi', xp: 15 },
    { id: 'm-shadow', text: 'Temukan zona bayangan S (stasiun > 103°) di simulasi seismik', xp: 20 },
    { id: 'm-sp', text: 'Hitung jarak episenter dengan benar di kalkulator S–P', xp: 20 },
    { id: 'm-div', text: 'Jalankan simulasi divergen sampai muncul ≥ 3 pasang pita magnet', xp: 15 },
    { id: 'm-con', text: 'Coba ketiga tipe batas konvergen', xp: 20 },
    { id: 'm-iso', text: 'Jawab tantangan isostasi dengan benar', xp: 20 }
  ]
};
