/* Chapter g08 – Geologi Struktur. Sumber: Diktat Bagian 1 Bab 8 (+ hukum V, plunge-pitch; koreksi definisi sesar geser). */
(function () {
const ID = 'g08';
CONTENT[ID] = {
  intro: 'Lapisan batuan sedimen awalnya mendatar. Kalau sekarang kamu melihatnya miring, terlipat, atau terpotong, berarti Bumi pernah “meremas” atau “menarik” daerah itu. Geologi struktur adalah ilmu forensik deformasi: dari jejaknya, kita merekonstruksi gayanya.',
  oskNote: 'Di OSK 2025 ada 3 soal: hukum V (no. 13), horst-graben (no. 14), dan plunge = pitch (no. 15). Soal struktur biasanya butuh visualisasi 3D, jadi latih dengan simulasi di bawah.',
  sections: [
  { id: 's1', title: '1. Stress, strain, rapuh vs liat', xp: 15, html: `
<ul><li><b>Kompresi</b> (saling menekan) → pemendekan → lipatan, sesar naik.</li><li><b>Tensi/ekstensi</b> (saling menarik) → pemanjangan → sesar normal, horst-graben.</li><li><b>Geser (shear)</b> (sejajar berlawanan) → sesar geser.</li></ul>
<p>Batuan berperilaku <b>elastis</b> (kembali ke bentuk semula), lalu setelah batas elastis terlampaui, berubah permanen: <b>ductile/liat</b> → <b>lipatan</b>, atau <b>brittle/rapuh</b> → <b>kekar & sesar</b>. Batuan cenderung liat jika suhu & tekanan tinggi (dalam), laju deformasi lambat, dan mengandung banyak fluida.</p>
<p><b>Struktur primer</b> terbentuk bersamaan dengan batuan (perlapisan, cross-bedding). <b>Struktur sekunder</b> terbentuk kemudian oleh tektonik (lipatan, sesar, kekar).</p>`},
  { id: 's2', title: '2. Strike, dip, plunge, pitch', xp: 25, html: `
<ul><li><b>Strike (jurus)</b>: arah garis perpotongan bidang lapisan dengan bidang horizontal (azimut, misal N 30° E).</li>
<li><b>Dip (kemiringan)</b>: sudut terbesar bidang terhadap horizontal, diukur <b>tegak lurus strike</b> (0–90°). Penulisan: N 30° E / 45° SE.</li>
<li><b>Dip semu (apparent dip)</b>: kemiringan pada arah lain selain tegak lurus strike, selalu &lt; dip sebenarnya. tan δ<sub>semu</sub> = tan δ · sin β (β = sudut antara arah penampang dan strike).</li>
<li><b>Plunge</b>: sudut vertikal antara suatu garis (misalnya sumbu lipatan) dan bidang horizontal. <b>Trend</b>: arah horizontal garis itu.</li>
<li><b>Pitch (rake)</b>: sudut antara garis dan <b>strike</b>, diukur <b>pada bidang</b> tempat garis itu berada.</li></ul>
<div class="formula">sin(plunge) = sin(dip) · sin(pitch)</div>
<div class="callout gold">🎯 <b>OSK 2025 no. 15</b>: jika plunge = pitch, maka sin(dip) = 1 → dip = 90° → lapisan <b>vertikal</b>. Logikanya: hanya pada bidang tegak, sudut garis terhadap horizontal sama dengan sudutnya terhadap strike yang horizontal.</div>
<div data-sim="lab" data-cfg="g08-pitch"></div>`},
  { id: 's3', title: '3. Lipatan', xp: 20, html: `
<p>Bagian lipatan: <b>sayap (limb)</b>, <b>hinge</b> (zona lengkungan maksimum), <b>sumbu lipatan</b>, <b>bidang sumbu (axial plane)</b>. Sumbu yang tidak horizontal → <b>lipatan menunjam (plunging)</b>.</p>
<div class="two-col"><div class="card-in"><h4>Antiklin</h4><p>Melengkung ke atas, sayap miring <b>menjauhi</b> sumbu; batuan <b>tertua di inti</b> (jika tidak terbalik). Kubah (dome) = antiklin melingkar. Perangkap minyak bumi yang klasik.</p></div>
<div class="card-in"><h4>Sinklin</h4><p>Melengkung ke bawah, sayap miring <b>mendekati</b> sumbu; batuan <b>termuda di inti</b>. Cekungan (basin) = sinklin melingkar.</p></div></div>
<p>Berdasarkan geometri bidang sumbu: <b>simetris</b> (tegak) → <b>asimetris</b> → <b>overturned</b> (satu sayap terbalik) → <b>rebah/recumbent</b> (bidang sumbu hampir horizontal). <b>Isoklinal</b>: kedua sayap sejajar. <b>Chevron</b>: hinge tajam zig-zag. <b>Monoklin</b>: tekukan lokal pada lapisan datar.</p>
<div class="callout warn"><b>Jebakan.</b> Di peta yang tererosi, antiklin dikenali dari batuan yang <b>makin tua ke arah inti</b>, bukan dari bentuk bukitnya. Antiklin sering justru menjadi lembah karena inti yang retak lebih mudah tererosi (inversi topografi).</div>`},
  { id: 's4', title: '4. Kekar & sesar', xp: 25, html: `
<p><b>Kekar</b> = retakan tanpa pergeseran berarti: kekar tiang (pendinginan basal), lembaran (pelepasan beban karena erosi), tektonik; kekar gerus (berpasangan menyilang), ekstensi, rilis. <b>Sesar</b> = retakan dengan pergeseran.</p>
<p><b>Hanging wall</b> = blok di atas bidang sesar; <b>footwall</b> = blok di bawahnya.</p>
<table class="tbl"><tr><th>Sesar</th><th>Gerak hanging wall</th><th>Stress</th><th>σ₁ (tegasan maks.)</th></tr>
<tr><td><b>Normal (turun)</b></td><td>turun</td><td>tarikan</td><td>vertikal</td></tr>
<tr><td><b>Naik (reverse)</b>; dip &lt; 45° = <b>anjak (thrust)</b></td><td>naik</td><td>kompresi</td><td>horizontal; σ₃ vertikal</td></tr>
<tr><td><b>Geser (strike-slip)</b></td><td>horizontal sejajar strike</td><td>geser</td><td>horizontal; σ₂ vertikal</td></tr>
<tr><td>Oblique</td><td>kombinasi</td><td>—</td><td>—</td></tr></table>
<div class="callout info"><b>Koreksi definisi (di luar diktat).</b> Cara menentukan sesar geser: berdirilah di satu blok dan menghadap ke seberang sesar. Jika blok seberang bergerak <b>ke kanan</b> → <b>dekstral</b> (right-lateral, contohnya Sesar Sumatra, San Andreas). Jika <b>ke kiri</b> → <b>sinistral</b> (left-lateral). Hasilnya sama dari blok mana pun kamu berdiri.</div>
<p><b>Horst</b> = blok terangkat, <b>graben</b> = blok terban di antara dua <b>sesar normal</b> yang berhadapan → khas daerah tarikan (Rift Afrika Timur, Rhine Graben).</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 14</b>: horst & graben terbentuk oleh <b>sesar normal</b> (catatan: opsi B dan C pada soal asli tertulis sama, keduanya “sesar naik”).</div>
<p><b>Penciri sesar di lapangan</b>: lapisan terpotong/berulang/hilang, cermin sesar (slickenside) & gores-garis, breksi sesar, milonit, drag fold, gawir (scarp), <b>triangular facet</b>, mata air berjajar, dan sungai yang berbelok tiba-tiba (offset).</p>
<div data-sim="lab" data-cfg="g08-fault"></div>`},
  { id: 's5', title: '5. Hukum V (rule of V)', xp: 25, html: `
<p>Ketika bidang lapisan memotong lembah sungai, pola singkapannya di peta membentuk huruf <b>V</b>. Arah ujung V memberi tahu arah dan besar kemiringan:</p>
<table class="tbl"><tr><th>Kondisi lapisan</th><th>Ujung V</th></tr>
<tr><td>Horizontal</td><td>ke <b>hulu</b>, sejajar kontur</td></tr>
<tr><td>Miring ke <b>hulu</b></td><td>ke <b>hulu</b> (V lebih tajam dari kontur)</td></tr>
<tr><td>Vertikal</td><td>tidak membentuk V (garis lurus)</td></tr>
<tr><td>Miring ke <b>hilir</b>, dip <b>&gt;</b> kemiringan lembah</td><td>ke <b>hilir</b></td></tr>
<tr><td>Miring ke hilir, dip <b>&lt;</b> kemiringan lembah</td><td>ke <b>hulu</b></td></tr>
<tr><td>Miring ke hilir, dip = kemiringan lembah</td><td>lapisan sejajar dasar lembah, tidak memotong</td></tr></table>
<div class="callout gold">🎯 <b>OSK 2025 no. 13</b>: V mengarah ke hilir → kemiringan lapisan <b>lebih besar</b> dari kemiringan lembah (dan searah hilir).</div>
<div data-sim="lab" data-cfg="g08-v"></div>`}
  ],
  missions: [
    { id: 'm-vert', text: 'Buktikan plunge = pitch hanya terjadi pada bidang vertikal', xp: 15 },
    { id: 'm-faults', text: 'Jalankan keempat jenis sesar', xp: 15 },
    { id: 'm-vdown', text: 'Buat pola V mengarah ke hilir', xp: 15 },
    { id: 'm-vup', text: 'Buat pola V mengarah ke hulu dengan lapisan miring ke hilir', xp: 15 },
    { id: 'm-vq', text: 'Jawab tantangan hukum V', xp: 15 }
  ]
};
const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
SIMCFG['g08-pitch'] = {
  title: 'Plunge vs pitch', sub: 'Garis pada bidang miring', w: 560, h: 240,
  params: [{ k: 'dip', l: 'Dip bidang', min: 5, max: 90, step: 1, v: 40, u: '°', d: 0 }, { k: 'pitch', l: 'Pitch garis', min: 0, max: 90, step: 1, v: 60, u: '°', d: 0 }],
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#0d1016'); const d = rad(P.dip), p = rad(P.pitch);
    // proyeksi isometrik sederhana: strike sumbu x, dip ke arah -y (menjauh), z ke atas
    const pr = (x, y, z) => [200 + x * 1.0 + y * 0.55, 170 - z * 1.0 + y * 0.3];
    const L = 150, D = 110; const c = [[0, 0, 0], [L, 0, 0], [L, D * Math.cos(d), -D * Math.sin(d)], [0, D * Math.cos(d), -D * Math.sin(d)]].map(q => pr(q[0] - 75, q[1], q[2] + 60));
    K.poly([pr(-120, -40, 60), pr(120, -40, 60), pr(120, 140, 60), pr(-120, 140, 60)], '#ffffff08', '#ffffff30', 1);
    K.poly(c, '#338ced40', '#338ced', 1.5);
    K.line(...pr(-75, 0, 60), ...pr(75, 0, 60), K.C.warn, 2); K.text('strike', ...pr(85, -8, 60), { c: K.C.warn, size: 11 });
    const g = [Math.cos(p) * 120, Math.sin(p) * 100 * Math.cos(d), -Math.sin(p) * 100 * Math.sin(d)]; K.arrow(...pr(-75, 0, 60), ...pr(-75 + g[0], g[1], 60 + g[2]), '#e76624', 2.5);
    const plunge = deg(Math.asin(Math.sin(d) * Math.sin(p))); S.pl = plunge;
    K.text(`dip ${P.dip}°  ·  pitch ${P.pitch}°  →  plunge ${K.fmt(plunge, 1)}°`, 20, 22, { al: 'left', b: 1 });
    K.text('sin(plunge) = sin(dip) · sin(pitch)', 20, 42, { al: 'left', c: K.C.mute, size: 11 });
  },
  info(P, S) { const eq = Math.abs(S.pl - P.pitch) < 0.6; return eq ? `<b>Plunge = pitch!</b> ${P.dip >= 89 ? 'Bidangnya vertikal.' : P.pitch === 0 ? 'Kasus khusus: garis berimpit dengan strike (pitch = plunge = 0°).' : ''}` : `Plunge (${K4(S.pl)}°) selalu ≤ pitch (${P.pitch}°) kecuali bidangnya vertikal.`; },
  missions: [{ id: 'm-vert', when: (P, S) => P.dip >= 89 && P.pitch > 10 && Math.abs(S.pl - P.pitch) < 0.6 }]
};
function K4(v) { return v.toFixed(1).replace('.', ','); }
SIMCFG['g08-fault'] = {
  title: 'Laboratorium sesar', sub: 'Pilih jenis sesar → jalankan', w: 560, h: 260, anim: true,
  modes: [['normal', 'Sesar normal'], ['naik', 'Sesar naik'], ['dek', 'Geser dekstral (atas)'], ['sin', 'Geser sinistral (atas)'], ['hg', 'Horst & graben']],
  init(P, S) { S.t = 0; S.ran = new Set(); }, onMode(P, S) { S.t = 0; },
  step(P, S) { if (S.t > 3) S.t = 3; if (S.t > 1) S.ran.add(P.mode); },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#0d1016'); const u = Math.min(S.t, 3) / 3; const cols = ['#a3876a', '#c9a36b', '#7a5a40', '#d8c39a', '#8a6a4a'];
    const lay = (x0, x1, off, ang) => { for (let i = 0; i < 5; i++) { const y = 70 + i * 30 + off; K.rect(x0, y, x1 - x0, 30, cols[i]); } };
    if (P.mode === 'dek' || P.mode === 'sin') { // tampak atas
      const s = (P.mode === 'dek' ? 1 : -1) * u * 70; K.rect(0, 0, W, 128, '#3a5a3a'); K.rect(0, 132, W, 128, '#4a6a3a');
      K.line(0, 130, W, 130, '#fff', 2, [6, 4]);
      for (let x = -80; x < W + 80; x += 60) { K.rect(x - s, 60, 20, 68, '#c9a36b'); K.rect(x + s, 132, 20, 68, '#c9a36b'); }
      K.rect(200 - s, 40, 8, 90, '#338ced'); K.rect(200 + s, 130, 8, 90, '#338ced'); K.text('sungai terpotong', 230, 30, { size: 11 });
      K.arrow(300, 110, 300 - (P.mode === 'dek' ? 60 : -60), 110, '#fff'); K.arrow(300, 150, 300 + (P.mode === 'dek' ? 60 : -60), 150, '#fff');
      K.text('Tampak atas. Berdiri di blok bawah, lihat ke seberang: blok atas bergerak ke ' + (P.mode === 'dek' ? 'KANAN → dekstral' : 'KIRI → sinistral'), 280, 250, { size: 11 });
      return; }
    if (P.mode === 'hg') { const d = u * 40; const xs = [0, 170, 230, 330, 390, W];
      const blocks = [[0, 170, 0, 0], [170, 230, d, 1], [230, 330, -d * 0.6, 0], [330, 390, d, 1], [390, W, 0, 0]];
      blocks.forEach(([a, b, off]) => { ctx.save(); ctx.beginPath(); ctx.rect(a, 0, b - a, H); ctx.clip(); lay(a - 20, b + 20, off); ctx.restore(); });
      [170, 230, 330, 390].forEach(x => K.line(x - 15, 60, x + 15, 230, '#fff', 1.5));
      K.label('graben', 200, 50); K.label('horst', 280, 50); K.label('graben', 360, 50); K.arrow(80, 40, 20, 40, '#fff'); K.arrow(480, 40, 540, 40, '#fff'); return; }
    const sgn = P.mode === 'normal' ? 1 : -1; const d = sgn * u * 45;
    // bidang sesar miring 60°: x = 260 + (y-60)*0.55
    ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(260 - 33, 0); ctx.lineTo(260 + 0.55 * 200, 260); ctx.lineTo(0, 260); ctx.closePath(); ctx.clip(); lay(0, W, 0); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.moveTo(260 - 33, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 260); ctx.lineTo(260 + 0.55 * 200, 260); ctx.closePath(); ctx.clip(); ctx.translate(d * 0.55, d); lay(0, W, 0); ctx.restore();
    K.line(260 - 33, 0, 260 + 0.55 * 200, 260, '#fff', 2);
    K.label('footwall', 90, 50); K.label('hanging wall', 430, 50 + d);
    if (P.mode === 'normal') { K.arrow(60, 30, 10, 30, '#fff'); K.arrow(500, 30, 550, 30, '#fff'); } else { K.arrow(10, 30, 60, 30, '#fff'); K.arrow(550, 30, 500, 30, '#fff'); }
    K.text(P.mode === 'normal' ? 'Tarikan → hanging wall TURUN' : 'Kompresi → hanging wall NAIK', 280, 250, { size: 12, b: 1 });
  },
  missions: [{ id: 'm-faults', when: (P, S) => S.ran && ['normal', 'naik', 'dek', 'sin'].every(k => S.ran.has(k)) }]
};
SIMCFG['g08-v'] = {
  title: 'Hukum V di peta', sub: 'Lembah mengalir ke bawah peta (hilir = bawah)', w: 560, h: 320,
  params: [{ k: 'dip', l: 'Dip lapisan (+ ke hilir, − ke hulu)', min: -60, max: 90, step: 1, v: 30, u: '°', d: 0 }, { k: 'g', l: 'Kemiringan dasar lembah', min: 2, max: 25, step: 1, v: 8, u: '°', d: 0 }],
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#14201a'); const s = 0.35; const g = Math.tan(rad(P.g)); const sc = 2; // px per m
    const z = (x, y) => s * Math.abs(x) - g * y; // x,y dalam meter relatif (y ke bawah = hilir)
    for (let c = -100; c <= 120; c += 10) { ctx.strokeStyle = '#3a5a44'; ctx.lineWidth = 1; ctx.beginPath(); let st = false;
      for (let px = 0; px <= W; px += 3) { const x = (px - W / 2) / sc; const y = (s * Math.abs(x) - c) / g; const py = H / 2 + y * sc; if (py < -5 || py > H + 5) { st = false; continue; } st ? ctx.lineTo(px, py) : ctx.moveTo(px, py); st = true; } ctx.stroke(); }
    K.line(W / 2, 0, W / 2, H, '#338ced', 3); K.text('hulu ↑', W / 2 + 30, 16, { c: '#7cb8ff', size: 11 }); K.text('hilir ↓', W / 2 + 30, H - 8, { c: '#7cb8ff', size: 11 });
    const vert = Math.abs(P.dip) >= 89.5;
    ctx.strokeStyle = '#f5c542'; ctx.lineWidth = 3; ctx.beginPath(); let st = false; const pts = [];
    if (vert) { ctx.moveTo(0, H / 2); ctx.lineTo(W, H / 2); ctx.stroke(); }
    else { const t = Math.tan(rad(P.dip)); for (let px = 0; px <= W; px += 2) { const x = (px - W / 2) / sc; const den = t - g; if (Math.abs(den) < 1e-4) { st = false; continue; } const y = (20 - s * Math.abs(x)) / den; const py = H / 2 + y * sc; pts.push([px, py]); if (py < -20 || py > H + 20) { st = false; continue; } st ? ctx.lineTo(px, py) : ctx.moveTo(px, py); st = true; } ctx.stroke(); }
    let dir = 'garis lurus'; if (!vert) { const t = Math.tan(rad(P.dip)); const den = t - g; if (Math.abs(den) < 1e-3) dir = 'sejajar dasar lembah'; else { const yc = 20 / den, ye = (20 - s * 100) / den; dir = yc > ye ? 'hilir' : 'hulu'; } }
    S.dir = dir; K.label('ujung V → ' + dir.toUpperCase(), 14, 22, 'left');
    K.label('garis kuning = singkapan lapisan · hijau = kontur', 14, H - 10, 'left');
  },
  info(P, S) { return `Dip ${P.dip}° ${P.dip > 0 ? 'ke hilir' : P.dip < 0 ? 'ke hulu' : '(horizontal)'}, lembah ${P.g}°. Pola V mengarah ke <b>${S.dir}</b>. ${P.dip > P.g ? 'Dip ke hilir lebih curam dari lembah → V ke hilir.' : P.dip > 0 ? 'Dip ke hilir tetapi lebih landai dari lembah → V tetap ke hulu.' : P.dip === 0 ? 'Lapisan horizontal mengikuti kontur → V ke hulu.' : 'Dip ke hulu → V ke hulu.'}`; },
  missions: [{ id: 'm-vdown', when: (P, S) => S.dir === 'hilir' }, { id: 'm-vup', when: (P, S) => S.dir === 'hulu' && P.dip > 0 }],
  challenge() { const qs = [
    { q: 'Lapisan miring 40° ke arah hilir memotong lembah dengan kemiringan 5°. Ujung V mengarah ke ...', opts: ['hulu', 'hilir', 'tidak membentuk V'], ans: 1, sol: '40° > 5° dan searah hilir → V ke hilir.' },
    { q: 'Lapisan horizontal yang tersingkap di lembah akan membentuk pola ...', opts: ['V ke hulu, sejajar kontur', 'V ke hilir', 'garis lurus'], ans: 0, sol: 'Lapisan horizontal mengikuti kontur.' },
    { q: 'Lapisan vertikal yang memotong lembah membentuk pola ...', opts: ['V ke hulu', 'V ke hilir', 'garis lurus, tidak dipengaruhi topografi'], ans: 2, sol: 'Bidang vertikal = jejaknya sama dengan strike.' },
    { q: 'Lapisan miring 3° ke hilir pada lembah bergradien 10°. Ujung V ke ...', opts: ['hulu', 'hilir', 'garis lurus'], ans: 0, sol: 'Dip < gradien lembah → V tetap ke hulu.' }]; return qs[Math.floor(Math.random() * qs.length)]; },
  challengeMission: 'm-vq'
};
SIMCFG['g08-fault'].info = P => ({ normal: 'Sesar normal: σ₁ vertikal; kerak memanjang. Lapisan bisa <b>hilang</b> pada sumur bor yang menembus sesar.', naik: 'Sesar naik/anjak: σ₁ horizontal; kerak memendek. Lapisan bisa <b>berulang</b> (tua di atas muda).', dek: 'Sesar geser dekstral, contohnya Sesar Sumatra (Semangko) dan San Andreas.', sin: 'Sesar geser sinistral, contohnya Sesar Palu-Koro (gempa Palu 2018) dan Sesar Lembang.', hg: 'Dua sesar normal berhadapan → graben (terban) & horst (tinggian). Contoh: Rift Afrika Timur.' }[P.mode]);

BANK[ID] = [
{ id:'g08-01', lv:'e', q:'Sesar dengan hanging wall bergerak turun relatif terhadap footwall disebut ...', opts:['sesar naik','sesar normal','sesar geser','sesar anjak','kekar'], ans:1, hints:['Terjadi pada gaya tarikan.'], why:['Hanging wall naik.','Benar.','Gerak horizontal.','Sesar naik landai.','Kekar tanpa pergeseran.'] },
{ id:'g08-02', lv:'e', q:'Pada antiklin yang belum terbalik, batuan paling tua berada di ...', opts:['sayap','inti (pusat) lipatan','puncak bukit','bagian paling luar','tidak dapat ditentukan'], ans:1, hints:['Lapisan dilengkungkan ke atas, lalu puncaknya tererosi.'], why:['Sayap lebih muda.','Benar.','Bukan soal topografi.','Paling muda.','Bisa ditentukan.'] },
{ id:'g08-03', lv:'e', q:'Arah garis perpotongan bidang lapisan dengan bidang horizontal disebut ...', opts:['dip','strike','plunge','pitch','trend'], ans:1, hints:['Jurus.'], why:['Dip = sudut kemiringan.','Benar.','Plunge = sudut garis terhadap horizontal.','Pitch diukur pada bidang.','Trend = arah garis.'] },
{ id:'g08-04', lv:'e', q:'Kekar tiang (columnar joint) pada basal terbentuk akibat ...', opts:['gaya tektonik','pengerutan saat lava mendingin','pelepasan beban','pelapukan','gempa'], ans:1, hints:['Volume berkurang saat mendingin.'], why:['Itu kekar tektonik.','Benar. Pola heksagonal.','Itu kekar lembaran.','Tidak.','Tidak.'] },
{ id:'g08-05', lv:'m', q:'Horst dan graben terbentuk di daerah dengan rezim tegasan ...', opts:['kompresi','tarikan (ekstensi)','geser','pembebanan sedimen','pendinginan'], ans:1, hints:['Pasangan sesar normal.'], why:['Kompresi menghasilkan sesar naik & lipatan.','Benar.','Geser menghasilkan sesar mendatar (bisa membentuk pull-apart basin).','Tidak.','Tidak.'] },
{ id:'g08-06', lv:'m', q:'Sesar Sumatra menggeser sungai sehingga, dilihat dari blok barat daya, segmen sungai di blok timur laut bergeser ke kanan. Sesar ini adalah ...', opts:['sinistral','dekstral','normal','naik','anjak'], ans:1, hints:['Blok seberang bergerak ke kanan.'], why:['Sinistral = ke kiri.','Benar.','Gerak vertikal.','Gerak vertikal.','Sesar naik landai.'] },
{ id:'g08-07', lv:'m', q:'Sumur bor menembus urutan lapisan A–B–C–B–C–D (dari atas). Struktur yang paling mungkin adalah ...', opts:['sesar normal','sesar naik/anjak','ketidakselarasan','sesar geser vertikal','intrusi sill'], ans:1, hints:['Ada lapisan yang berulang.'], why:['Sesar normal menyebabkan lapisan hilang.','Benar. Pengulangan = pemendekan.','Ketidakselarasan menghilangkan lapisan.','Sesar geser jarang mengulang lapisan secara vertikal.','Sill tidak mengulang urutan sedimen.'] },
{ id:'g08-08', lv:'m', q:'Lapisan berkedudukan N 0° E / 30° E. Kemiringan semu pada penampang berarah timur-barat adalah ...', opts:['0°','15°','30°','45°','60°'], ans:2, hints:['Penampang tegak lurus strike memperlihatkan dip sebenarnya.'], why:['Itu jika penampang sejajar strike.','Tidak.','Benar.','Lebih dari dip mustahil.','Mustahil.'] },
{ id:'g08-09', lv:'h', q:'Sebuah lapisan miring 30°. Sebuah garis gores pada bidang itu memiliki pitch 90°. Plunge garis tersebut adalah ...', opts:['0°','15°','30°','60°','90°'], ans:2, hints:['sin(plunge) = sin(dip)·sin(pitch).'], why:['Itu untuk pitch 0°.','Tidak.','Benar. Pitch 90° = garis searah dip.','Tidak.','Hanya jika bidang vertikal.'] },
{ id:'g08-10', lv:'h', q:'Pola singkapan V mengarah ke hulu, lebih tajam dari pola kontur. Lapisan tersebut ...', opts:['horizontal','miring ke arah hulu','vertikal','miring ke hilir lebih curam dari lembah','sejajar dasar lembah'], ans:1, hints:['Bandingkan dengan lapisan horizontal yang tepat mengikuti kontur.'], why:['Horizontal tepat mengikuti kontur.','Benar.','Vertikal lurus.','V akan ke hilir.','Tidak memotong.'] },
{ id:'g08-11', lv:'h', q:'Lipatan dengan bidang sumbu hampir horizontal sehingga salah satu sayap terbalik disebut lipatan ...', opts:['simetris','asimetris','rebah (recumbent)','monoklin','chevron'], ans:2, hints:['Lebih ekstrem dari overturned.'], why:['Bidang sumbu vertikal.','Bidang sumbu miring, sayap tidak terbalik.','Benar.','Hanya tekukan lokal.','Hinge tajam.'] }
];

GUIDE[ID] = [
 { k:['strike','dip','jurus','kemiringan'], a:'Strike = arah garis perpotongan bidang dengan horizontal. Dip = sudut terbesar terhadap horizontal, tegak lurus strike. Notasi N 30° E / 45° SE.', alt:'Letakkan buku miring di meja: tepi buku yang menyentuh meja = strike; arah air mengalir di sampul = arah dip.' },
 { k:['plunge','pitch','rake','trend'], a:'Plunge = sudut garis terhadap horizontal. Pitch = sudut garis terhadap strike, diukur pada bidangnya. sin(plunge) = sin(dip)·sin(pitch). Plunge = pitch hanya jika bidang vertikal.', alt:'Bayangkan pensil yang tergeletak di papan miring: pitch diukur di permukaan papan, plunge diukur terhadap lantai.' },
 { k:['lipatan','antiklin','sinklin','kubah','rebah'], a:'Antiklin: cembung ke atas, tua di inti. Sinklin: cekung, muda di inti. Simetris → asimetris → overturned → recumbent.', alt:'Antiklin = huruf A (puncak di atas); Sinklin = Sink/wastafel (cekung ke bawah).' },
 { k:['sesar normal','sesar naik','sesar','hanging wall','footwall','anjak'], a:'Normal: hanging wall turun (tarikan). Naik: hanging wall naik (kompresi); dip < 45° = anjak (thrust).', alt:'Hanging wall = blok tempat penambang “menggantung” lampunya (di atas kepala); footwall = blok tempat kakinya berpijak.' },
 { k:['dekstral','sinistral','geser','mendatar'], a:'Berdiri di satu blok, lihat ke seberang: blok seberang ke kanan = dekstral; ke kiri = sinistral. Sesar Sumatra dekstral, Palu-Koro sinistral.', alt:'Dekstral = “dexter” = kanan. Sinistral = “sinister” = kiri.' },
 { k:['horst','graben','terban'], a:'Horst = blok terangkat, graben = blok terban, dibatasi sesar normal. Terbentuk oleh tarikan.', alt:'Graben seperti potongan kue yang ambles di tengah saat kuenya ditarik dari dua sisi.' },
 { k:['hukum v','rule of v','pola v','singkapan'], a:'Horizontal → V ke hulu (ikut kontur); miring ke hulu → V ke hulu; vertikal → lurus; miring ke hilir lebih curam dari lembah → V ke hilir.', alt:'“V menunjuk ke arah lapisan menyelam” berlaku jika dip lebih curam dari lembah.' },
 { k:['kekar','joint','tiang','lembaran'], a:'Kekar = retakan tanpa pergeseran: tiang (pendinginan), lembaran (pelepasan beban), tektonik (gerus, ekstensi, rilis).', alt:'Seperti retakan pada lumpur yang mengering (kekar), berbeda dengan dua potongan yang bergeser (sesar).' }
];
OSKEXP[13] = { hints:['Bayangkan bidang yang menyelam ke hilir lebih curam dari dasar lembah: di mana ia memotong dasar sungai?'], why:['Benar. V ke hilir hanya terjadi bila lapisan miring ke hilir dengan dip lebih besar dari gradien lembah.','Jika lebih kecil, V justru ke hulu.','Lapisan vertikal tidak membentuk V.','Lapisan horizontal membentuk V ke hulu.','Semua lapisan yang tersingkap memang memotong lembah, jadi ini tidak menjelaskan arah V.'] };
OSKEXP[14] = { hints:['Horst-graben = kerak yang ditarik.'], why:['Bukan istilah baku untuk horst-graben.','Sesar naik terbentuk karena kompresi.','Sama dengan B (salah ketik pada soal asli).','Sesar geser menghasilkan pergeseran horizontal.','Benar. Pasangan sesar normal.'] };
OSKEXP[15] = { hints:['Gunakan sin(plunge) = sin(dip)·sin(pitch).'], why:['Bidang horizontal: plunge selalu 0.','Benar. Plunge = pitch ⇒ sin(dip) = 1 ⇒ dip = 90°.','Untuk bidang miring biasa, plunge < pitch.','45° tidak membuat keduanya sama.','Istilah tidak tepat.'] };
})();
