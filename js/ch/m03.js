/* Chapter m03 – Sirkulasi Atmosfer. Sumber: Diktat Bagian 2 Bab 3 (+ lapisan Ekman, adveksi, hukum Buys-Ballot; di luar diktat). */
(function () {
const ID = 'm03';
CONTENT[ID] = {
  intro: 'Angin adalah usaha atmosfer meratakan perbedaan tekanan, tetapi Bumi yang berputar “membelokkan” usaha itu. Di chapter ini kamu akan melepas parsel udara di antara isobar dan melihat bagaimana tiga gaya (gradien tekanan, Coriolis, gesekan) bermain tarik tambang, dari sel Hadley sampai angin Bohorok.',
  oskNote: 'Ini chapter Meteorologi terpenting: <b>7 soal</b> OSK 2025 (no. 60, 61, 62, 64, 65, 66, 68), yaitu gradien tekanan & isobar, Coriolis vs lintang, Foehn, adveksi suhu, angin baratan, lapisan Ekman, serta tekanan tinggi & subsidensi.',
  sections: [
  { id: 's1', title: '1. Tekanan & sabuk tekanan global', xp: 15, html: `
<p><b>Tekanan udara</b> = berat kolom udara per satuan luas (diukur dengan barometer). Sabuk tekanan global: <b>doldrum/ekuator</b> (rendah, ITCZ) → <b>subtropis</b> 25–35° (tinggi, “horse latitude”) → <b>subpolar</b> 60–70° (rendah) → <b>kutub</b> (tinggi).</p>
<ul><li><b>Tekanan rendah (L)</b>: udara konvergen di permukaan dan <b>naik</b> → mendingin → awan & hujan.</li>
<li><b>Tekanan tinggi (H)</b>: udara <b>turun (subsidensi)</b> & divergen di permukaan → menghangat adiabatik → cerah, kering. Karena itu gurun besar berada di ±30°.</li></ul>
<div class="callout gold">🎯 <b>OSK 2025 no. 68</b>: wilayah yang didominasi sistem tekanan tinggi mengalami <b>subsidensi</b> sehingga pembentukan awan terhambat. Jebakan: tekanan tinggi = divergensi permukaan = <b>kering</b> (bukan basah).</div>`},
  { id: 's2', title: '2. Tiga gaya penggerak angin', xp: 30, html: `
<div class="formula">Gaya gradien tekanan F<sub>p</sub> = −(1/ρ)·ΔP/Δx &nbsp;·&nbsp; Coriolis F<sub>c</sub> = 2Ω·sin φ·v (Ω = 7,29·10⁻⁵ rad/s) &nbsp;·&nbsp; Angin geostropik v<sub>g</sub> = (1/ρf)·ΔP/Δx</div>
<ul><li><b>Gaya gradien tekanan</b> mengarah dari H ke L, tegak lurus isobar. <b>Isobar rapat = gradien besar = angin kencang</b>.</li>
<li><b>Coriolis</b> (gaya semu akibat rotasi) membelokkan ke <b>kanan di BBU</b> dan <b>kiri di BBS</b>. Besarnya ∝ sin φ, sehingga <b>nol di ekuator</b> dan maksimum di kutub. Coriolis hanya mengubah arah, tidak mengubah laju.</li>
<li><b>Gesekan</b> memperlambat angin di dekat permukaan (lapisan batas, ±1 km). Angin melambat → Coriolis melemah → angin permukaan <b>memotong isobar</b> menuju tekanan rendah (±10–20° di atas laut, 30–45° di atas daratan kasar).</li></ul>
<p><b>Angin geostropik</b> (atmosfer bebas, isobar lurus): F<sub>p</sub> = F<sub>c</sub>, angin sejajar isobar. <b>Angin gradien</b>: isobar melengkung, ditambah gaya sentripetal. <b>Hukum Buys-Ballot</b>: di BBU, jika membelakangi angin, tekanan rendah ada di kiri.</p>
<div data-sim="lab" data-cfg="m03-force"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 60</b>: benar (i) gradien besar → angin kencang dan (iii) angin tidak selalu langsung dari H ke L (dibelokkan Coriolis). Salah: (ii) angin <b>permukaan</b> tidak sejajar isobar karena gesekan; (iv) geostropik justru <b>tidak</b> terjadi di ekuator (f = 0); (v) isobar renggang = angin lemah.<br>🎯 <b>No. 61</b>: Coriolis <b>nol di ekuator dan meningkat menjauhi ekuator</b>.</div>
<p><b>Lapisan Ekman</b> (di luar diktat): lapisan batas atmosfer (atau lapisan atas laut) tempat gaya gradien tekanan, <b>Coriolis, dan gesekan</b> seimbang. Arah angin berputar terhadap ketinggian membentuk <i>spiral Ekman</i>: di permukaan memotong isobar, di puncak lapisan mendekati geostropik.</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 66</b>: lapisan Ekman = <b>lapisan fluida yang dipengaruhi Coriolis dan gesekan</b>.</div>`},
  { id: 's3', title: '3. Sirkulasi umum: tiga sel', xp: 25, html: `
<p>Jika Bumi tidak berotasi, akan ada satu sel per belahan. Rotasi memecahnya menjadi tiga sel:</p>
<table class="tbl"><tr><th>Sel</th><th>Lintang</th><th>Angin permukaan</th></tr>
<tr><td><b>Hadley</b> (termal langsung)</td><td>0–30°</td><td><b>angin pasat</b> timur laut (BBU) / tenggara (BBS), konvergen di ITCZ</td></tr>
<tr><td><b>Ferrel</b> (tidak langsung)</td><td>30–60°</td><td><b>angin baratan (westerlies)</b></td></tr>
<tr><td><b>Polar</b></td><td>60–90°</td><td>angin timuran kutub (polar easterlies)</td></tr></table>
<p><b>ITCZ</b> (Inter-Tropical Convergence Zone/DKAT) bergeser mengikuti posisi Matahari: ke utara saat musim panas BBU (Juni–Agustus), ke selatan saat Desember–Februari. Itulah sebab musim hujan Indonesia bagian selatan terjadi pada Desember–Februari. <b>Jet stream</b> (subtropis & front kutub) adalah angin baratan sangat kencang di dekat tropopause, di batas sel.</p>
<div data-sim="lab" data-cfg="m03-cells"></div>
<div class="callout gold">🎯 <b>OSK 2025 no. 65</b>: angin baratan dominan pada lintang <b>30°–60°</b> (sel Ferrel).</div>`},
  { id: 's4', title: '4. Angin lokal, adveksi & Foehn', xp: 30, html: `
<ul><li><b>Angin laut</b> (siang): darat lebih cepat panas (kapasitas kalor kecil) → tekanan rendah di darat → angin dari laut. <b>Angin darat</b> (malam): kebalikannya. Nelayan berangkat malam dengan angin darat dan pulang siang dengan angin laut.</li>
<li><b>Angin lembah</b> (siang, naik lereng) & <b>angin gunung</b> (malam, udara dingin turun lereng).</li>
<li><b>Adveksi suhu</b> (di luar diktat): perubahan suhu di suatu tempat karena angin membawa massa udara dari tempat lain. Adveksi dingin = angin dari daerah lebih dingin.</li></ul>
<div class="callout gold">🎯 <b>OSK 2025 no. 64</b>: suhu pagi Semarang turun 4 °C karena angin darat kuat dari Dieng membawa massa udara dingin = <b>adveksi suhu oleh angin</b>, bukan inversi atau radiasi balik.</div>
<div data-sim="lab" data-cfg="m03-local"></div>
<p><b>Efek Foehn</b>: sisi atas angin (windward) parsel naik dengan DALR sampai LCL, lalu SALR (hujan orografis). Di sisi bawah angin (leeward), udara yang telah kehilangan uap air turun dengan DALR sehingga tiba <b>lebih hangat dan kering</b> (daerah bayangan hujan). Nama lokal: Foehn (Alpen), Chinook (Rocky), <b>Bohorok</b> (Deli Serdang), <b>Kumbang</b> (Cirebon/Tegal), <b>Gending</b> (Probolinggo), <b>Brubu</b> (Makassar), <b>Wambraw</b> (Biak).</p>
<div class="callout gold">🎯 <b>OSK 2025 no. 62</b>: udara lembap naik pegunungan, hujan, lalu turun lebih hangat & kering = <b>efek Foehn</b>.</div>
<div data-sim="lab" data-cfg="m03-foehn"></div>
<ul class="summary"><li>Isobar rapat → angin kencang.</li><li>Coriolis: kanan BBU, kiri BBS, nol di ekuator, ∝ sin φ.</li><li>Geostropik di atmosfer bebas; angin permukaan memotong isobar (gesekan).</li><li>Hadley–Ferrel–Polar: pasat, baratan (30–60°), timuran kutub.</li><li>H = subsidensi = cerah; L = konvergensi = hujan.</li><li>Foehn: naik DALR+SALR, turun DALR → lebih hangat.</li></ul>`}
  ],
  missions: [
    { id: 'm-geo', text: 'Capai angin geostropik (sejajar isobar) di atmosfer bebas', xp: 20 },
    { id: 'm-eq', text: 'Lepaskan parsel di ekuator dan lihat Coriolis menghilang', xp: 10 },
    { id: 'm-fric', text: 'Buat angin permukaan memotong isobar 20–45° (gesekan)', xp: 15 },
    { id: 'm-west', text: 'Temukan sabuk angin baratan', xp: 10 },
    { id: 'm-local', text: 'Lihat keempat angin lokal (laut, darat, lembah, gunung)', xp: 10 },
    { id: 'm-foehn', text: 'Hitung suhu angin Foehn di sisi bawah angin', xp: 20 }
  ]
};
const OM = 7.29e-5;
SIMCFG['m03-force'] = {
  title: 'Tarik tambang tiga gaya', sub: 'Isobar lurus: tekanan tinggi di utara (atas), rendah di selatan (bawah)', w: 560, h: 320, anim: true,
  modes: [['free', 'Atmosfer bebas (tanpa gesekan)'], ['sfc', 'Permukaan (dengan gesekan)']],
  params: [{ k: 'lat', l: 'Lintang', min: -80, max: 80, step: 1, v: 40, u: '°', fmt: v => v === 0 ? '0 (ekuator)' : Math.abs(v) + (v > 0 ? '° LU' : '° LS') }, { k: 'g', l: 'Kerapatan isobar (gradien)', min: 0.5, max: 2.5, step: 0.1, v: 1, u: '×', d: 1 }],
  init(P, S) { S.x = 280; S.y = 40; S.u = 0; S.v = 0; S.tr = []; S.time = 0; }, reset(P, S) { this.init(P, S); }, onMode(P, S) { this.init(P, S); },
  step(P, S, dt) { const f = 2 * OM * Math.sin(P.lat * Math.PI / 180), G = 1e-3 * P.g, kf = P.mode === 'sfc' ? 3e-5 : 3e-6; const h = 120;
    for (let i = 0; i < 20; i++) { const ax = f * S.v - kf * S.u, ay = -G - f * S.u - kf * S.v; S.u += ax * h; S.v += ay * h; S.x += S.u * h / 5000; S.y -= S.v * h / 5000; S.time += h; }
    if (S.x < 0) S.x += 560; if (S.x > 560) S.x -= 560; if (S.y > 300 || S.y < 10) { S.y = Math.min(Math.max(S.y, 10), 300); if (Math.abs(P.lat) < 3 || S.y >= 300) { S.tr = []; S.y = 40; S.u = 0; S.v = 0; S.eqDone = Math.abs(P.lat) < 1; } }
    S.tr.push([S.x, S.y]); if (S.tr.length > 400) S.tr.shift(); S.spd = Math.hypot(S.u, S.v); S.ang = S.spd > 0.2 ? Math.abs(Math.atan2(-S.v, Math.abs(S.u))) * 180 / Math.PI : 90; },
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#0d1016'); const n = Math.round(5 * P.g) + 2; for (let i = 0; i <= n; i++) { const y = 10 + i * 300 / n; K.line(0, y, W, y, '#2d3a4f', 1.5); K.text(String(1020 - i * 4), 8, y - 3, { al: 'left', size: 9, c: K.C.mute }); }
    K.text('H', W - 20, 24, { b: 1, size: 16, c: '#7cb8ff' }); K.text('L', W - 20, 310, { b: 1, size: 16, c: '#ff8a8a' });
    ctx.strokeStyle = '#f5c54288'; ctx.lineWidth = 2; ctx.beginPath(); S.tr.forEach(([x, y], i) => { if (i && Math.abs(x - S.tr[i - 1][0]) > 100) ctx.moveTo(x, y); else i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
    const f = 2 * OM * Math.sin(P.lat * Math.PI / 180), sc = 30000; const x = S.x, y = S.y;
    K.arrow(x, y, x, y + 1e-3 * P.g * sc, '#ff6b6b', 2.5);
    if (S.spd > 0.3) { K.arrow(x, y, x + f * S.v * sc, y + f * S.u * sc, '#5aa8ff', 2.5); K.arrow(x, y, x + S.u * 3, y - S.v * 3, '#f5c542', 2.5); if (P.mode === 'sfc') K.arrow(x, y, x - 3e-5 * S.u * sc, y + 3e-5 * S.v * sc, '#aaa', 2); }
    K.circle(x, y, 5, '#fff');
    K.text('■ gradien tekanan', 330, 300, { al: 'left', size: 10, c: '#ff6b6b' }); K.text('■ Coriolis', 440, 300, { al: 'left', size: 10, c: '#5aa8ff' }); K.text('■ kecepatan', 330, 314, { al: 'left', size: 10, c: '#f5c542' }); if (P.mode === 'sfc') K.text('■ gesekan', 440, 314, { al: 'left', size: 10, c: '#aaa' });
  },
  info(P, S) { if (Math.abs(P.lat) < 1) return 'Di ekuator sin 0° = 0 sehingga <b>tidak ada Coriolis</b>: udara mengalir langsung dari H ke L. Karena itu siklon tidak bisa terbentuk di ±5° dari ekuator.';
    const f = 2 * OM * Math.sin(Math.abs(P.lat) * Math.PI / 180), vg = 1e-3 * P.g / f; return `Laju ${(S.spd || 0).toFixed(1).replace('.', ',')} m/s, sudut terhadap isobar ${S.ang != null ? S.ang.toFixed(0) : '–'}°. Angin geostropik teoretis v<sub>g</sub> = ${vg.toFixed(1).replace('.', ',')} m/s. Parsel dibelokkan ke ${P.lat > 0 ? 'kanan (BBU)' : 'kiri (BBS)'}. ${P.mode === 'free' ? 'Tanpa gesekan, parsel berosilasi (osilasi inersial) lalu perlahan menetap sejajar isobar: angin geostropik.' : 'Gesekan meredam laju, sehingga angin akhirnya memotong isobar menuju L.'}`; },
  missions: [{ id: 'm-geo', when: (P, S) => P.mode === 'free' && Math.abs(P.lat) >= 15 && S.time > 4e4 && S.ang < 8 && S.spd > 3 }, { id: 'm-eq', when: (P, S) => Math.abs(P.lat) < 1 && S.time > 5000 }, { id: 'm-fric', when: (P, S) => P.mode === 'sfc' && S.time > 2e5 && S.ang >= 20 && S.ang <= 45 }]
};
const BELT = [[0, 5, 'Doldrum/ITCZ (tekanan rendah, angin lemah, hujan konvektif)'], [5, 30, 'Angin pasat (sel Hadley)'], [30, 35, 'Horse latitude: tekanan tinggi subtropis, gurun'], [35, 60, 'Angin baratan (sel Ferrel)'], [60, 70, 'Tekanan rendah subpolar (front kutub)'], [70, 91, 'Angin timuran kutub (sel polar)']];
SIMCFG['m03-cells'] = {
  title: 'Tiga sel sirkulasi', sub: 'Geser lintang dan amati angin permukaan', w: 560, h: 300,
  params: [{ k: 'lat', l: 'Lintang', min: -90, max: 90, step: 1, v: 15, u: '°', fmt: v => v === 0 ? '0' : Math.abs(v) + (v > 0 ? '° LU' : '° LS') }],
  draw(ctx, P, S, W, H, K) {
    K.rect(0, 0, W, H, '#0b1220'); const cx = 150, cy = 150, R = 130;
    K.circle(cx, cy, R, '#1d4f7a'); ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    [30, 60].forEach(l => { const y = cy - R * Math.sin(l * Math.PI / 180), y2 = cy + R * Math.sin(l * Math.PI / 180); K.line(0, y, 300, y, '#ffffff44', 1, [3, 3]); K.line(0, y2, 300, y2, '#ffffff44', 1, [3, 3]); }); K.line(0, cy, 300, cy, '#ffd54a', 1.5);
    const arr = lat => { const y = cy - R * Math.sin(lat * Math.PI / 180); const a = Math.abs(lat), nh = lat > 0; const east = a > 30 && a < 60 ? 1 : -1; const dy = (nh ? 1 : -1) * (east > 0 ? -1 : 1) * 10; K.arrow(cx - east * 28, y - dy / 2, cx + east * 28, y + dy / 2, '#fff', 2); };
    [15, 45, 75, -15, -45, -75].forEach(arr); ctx.restore();
    const yl = cy - R * Math.sin(P.lat * Math.PI / 180); K.line(cx - R * Math.cos(P.lat * Math.PI / 180), yl, cx + R * Math.cos(P.lat * Math.PI / 180), yl, '#ff6b6b', 2.5);
    const a = Math.abs(P.lat); const b = BELT.find(x => a >= x[0] && a < x[1]); S.belt = b[2];
    let dir = a < 5 ? 'lemah/variabel' : a < 30 ? (P.lat > 0 ? 'dari timur laut' : 'dari tenggara') : a < 35 ? 'lemah, udara turun' : a < 60 ? (P.lat > 0 ? 'dari barat daya' : 'dari barat laut') : a < 70 ? 'konvergen, naik' : (P.lat > 0 ? 'dari timur laut' : 'dari tenggara');
    K.text(b[2], 300, 120, { al: 'left', b: 1, size: 12 }); K.text('Angin permukaan: ' + dir, 300, 146, { al: 'left', size: 12 }); K.text('Contoh: ' + (a < 10 ? 'Indonesia' : a < 30 ? 'Hawaii, India selatan' : a < 35 ? 'Sahara, Australia tengah' : a < 60 ? 'Eropa Barat, Selandia Baru' : a < 70 ? 'Islandia' : 'Antarktika, Greenland'), 300, 172, { al: 'left', size: 11, c: K.C.mute });
  },
  info(P, S) { return 'Udara naik di ekuator (ITCZ) dan ±60°, turun di ±30° dan di kutub. Coriolis membelokkan aliran kembali ke ekuator menjadi pasat timuran, dan aliran ke kutub menjadi baratan.'; },
  missions: [{ id: 'm-west', when: P => Math.abs(P.lat) >= 35 && Math.abs(P.lat) < 60 }]
};
SIMCFG['m03-local'] = {
  title: 'Angin lokal', sub: 'Pilih skenario', w: 560, h: 240, anim: true,
  modes: [['laut', 'Siang: angin laut'], ['darat', 'Malam: angin darat'], ['lembah', 'Siang: angin lembah'], ['gunung', 'Malam: angin gunung']],
  draw(ctx, P, S, W, H, K) {
    const day = P.mode === 'laut' || P.mode === 'lembah'; K.rect(0, 0, W, H, day ? '#2a5a8a' : '#0b1430'); K.circle(500, 36, 18, day ? '#ffd54a' : '#e8e8f0');
    const t = S.t, coast = P.mode === 'laut' || P.mode === 'darat';
    if (coast) { K.rect(0, 180, 280, 60, '#1d5a8a'); K.rect(280, 170, 280, 70, '#6a8a4a'); K.text('LAUT', 140, 215, { b: 1 }); K.text('DARAT', 420, 210, { b: 1 }); K.text(day ? 'panas → L' : 'dingin → H', 420, 160, { size: 11 }); K.text(day ? 'sejuk → H' : 'lebih hangat → L', 140, 170, { size: 11 }); }
    else { K.poly([[0, 230], [150, 230], [330, 60], [400, 40], [560, 230]], '#5a6a4a'); K.text(day ? 'lereng terpanasi' : 'lereng mendingin cepat', 360, 120, { size: 11 }); K.text('lembah', 80, 222, { b: 1 }); }
    for (let i = 0; i < 8; i++) { const ph = ((t * 0.25 + i / 8) % 1); let x, y;
      if (coast) { const dirx = day ? 1 : -1; x = 280 + dirx * (-200 + 400 * ph); y = 150; } else { const up = day ? ph : 1 - ph; x = 150 + 200 * up; y = 220 - 165 * up - 10; }
      K.circle(x, y, 4, '#fff'); }
    K.text(coast ? (day ? '→ angin laut (laut ke darat)' : '← angin darat (darat ke laut)') : (day ? '↗ angin lembah (naik lereng)' : '↙ angin gunung (turun lereng)'), 20, 24, { al: 'left', b: 1 });
  },
  info(P) { return { laut: 'Daratan berkapasitas panas kecil sehingga siang lebih panas, udara naik, dan tekanan rendah. Udara laut yang lebih sejuk mengalir ke darat.', darat: 'Malam: daratan cepat dingin sehingga tekanan tinggi; angin bertiup ke laut. Nelayan tradisional berangkat dengan angin ini.', lembah: 'Siang: udara di dekat lereng lebih panas daripada udara bebas di atas lembah pada ketinggian sama, sehingga naik lereng (awan sering muncul di puncak siang hari).', gunung: 'Malam: lereng mendingin, udara dingin yang rapat mengalir turun ke lembah (bisa memicu kabut lembah & embun beku).' }[P.mode]; },
  missions: [{ id: 'm-local', when: (P, S) => S.seen.size >= 4 }]
};
function foehn(T0, Td, Hm) { const lcl = Math.min((T0 - Td) / 8, Hm); const Ttop = T0 - 10 * lcl - 6 * (Hm - lcl); const Tlee = Ttop + 10 * Hm; return { lcl, Ttop, Tlee }; }
SIMCFG['m03-foehn'] = {
  title: 'Efek Foehn', sub: 'Naik: DALR 10 lalu SALR 6 °C/km; turun: DALR 10 °C/km', w: 560, h: 280,
  params: [{ k: 'T', l: 'Suhu di kaki windward', min: 18, max: 34, step: 0.5, v: 28, u: '°C', d: 1 }, { k: 'Td', l: 'Titik embun', min: 10, max: 30, step: 0.5, v: 20, u: '°C', d: 1 }, { k: 'h', l: 'Tinggi gunung', min: 1, max: 4, step: 0.1, v: 3, u: 'km', d: 1 }],
  draw(ctx, P, S, W, H, K) {
    const r = foehn(P.T, Math.min(P.Td, P.T), P.h); S.r = r; K.rect(0, 0, W, H, '#0d1a2a'); const base = 250, sc = 50, top = base - P.h * sc;
    K.poly([[40, base], [280, top], [520, base]], '#5a6a4a'); K.rect(0, base, W, 30, '#3a4a2a');
    const yl = base - r.lcl * sc; if (r.lcl < P.h) { const xs = y => 40 + (base - y) / (base - top) * 240; const xl = xs(yl); K.poly([[xl, yl], [280, top], [292, top - 18], [xl - 14, yl - 26]], '#d8dde3dd'); for (let i = 0; i < 6; i++) { const x = xl - 30 + i * 12; K.line(x, yl + 2 - i * 0, x - 5, yl + 20, '#7cb8ff', 1.5); } K.text('hujan orografis', xl - 20, yl + 34, { size: 10, c: '#7cb8ff' }); }
    K.text(`${K.fmt(P.T, 1)} °C`, 50, base - 8, { b: 1, al: 'left' }); K.text(`LCL ${K.fmt(r.lcl * 1000, 0)} m`, 20, yl, { size: 10, al: 'left' }); K.text(`${K.fmt(r.Ttop, 1)} °C`, 280, top - 8, { b: 1 }); K.text(`${K.fmt(r.Tlee, 1)} °C`, 510, base - 8, { b: 1, al: 'right', c: '#ff9a6a' });
    K.text('windward (basah)', 120, 22, { size: 11 }); K.text('leeward (bayangan hujan, kering)', 420, 22, { size: 11 }); K.arrow(60, 40, 120, 40, '#fff'); K.arrow(440, 40, 500, 40, '#ff9a6a');
  },
  info(P, S) { const d = S.r.Tlee - P.T; return `Angin yang turun ${d >= 0 ? '<b>' + d.toFixed(1).replace('.', ',') + ' °C lebih hangat</b>' : 'sama/lebih dingin'} dari udara asal, karena saat naik kalor laten dilepas (SALR) dan uap air hilang sebagai hujan, sedangkan saat turun seluruhnya DALR.`; },
  challenge() { const T = 24 + Math.floor(Math.random() * 8), lclkm = [0.5, 1, 1.5][Math.floor(Math.random() * 3)], h = [2, 2.5, 3][Math.floor(Math.random() * 3)]; const r = foehn(T, T - lclkm * 8, h);
    return { q: `Udara ${T} °C naik lereng gunung setinggi ${String(h).replace('.', ',')} km. Kondensasi mulai pada ${lclkm * 1000} m. Gunakan DALR 10 °C/km & SALR 6 °C/km. Berapa suhunya setelah turun ke kaki sisi bawah angin (0 m)?`, ans: r.Tlee, tol: 0.02, abs: 0.2, unit: '°C', sol: `Puncak: ${T} − 10·${lclkm} − 6·(${h} − ${lclkm}) = ${r.Ttop.toFixed(1).replace('.', ',')} °C; turun: +10·${h} = <b>${r.Tlee.toFixed(1).replace('.', ',')} °C</b>.`, hint: 'Hitung suhu di puncak dulu, lalu turun dengan DALR sepenuhnya.' }; },
  challengeMission: 'm-foehn'
};

BANK[ID] = [
{ id:'m03-01', lv:'e', q:'Gaya Coriolis di Belahan Bumi Selatan membelokkan arah angin ke ...', opts:['kanan','kiri','atas','tidak berbelok','ekuator selalu'], ans:1, hints:['Kebalikan BBU.'], why:['BBU.','Benar.','Tidak.','Hanya di ekuator.','Tidak.'] },
{ id:'m03-02', lv:'e', q:'Isobar yang rapat pada peta cuaca menunjukkan ...', opts:['angin lemah','angin kencang','suhu tinggi','hujan pasti turun','tekanan seragam'], ans:1, hints:['Gradien tekanan besar.'], why:['Isobar renggang.','Benar.','Itu isoterm.','Tidak pasti.','Sebaliknya.'] },
{ id:'m03-03', lv:'e', q:'Angin pasat bertiup dari ...', opts:['subtropis ke ekuator','ekuator ke subtropis','kutub ke subpolar','subtropis ke subpolar','laut ke darat'], ans:0, hints:['Sel Hadley di permukaan.'], why:['Benar.','Itu aliran atas sel Hadley.','Itu timuran kutub.','Itu baratan.','Itu angin laut.'] },
{ id:'m03-04', lv:'e', q:'Angin Bohorok yang panas dan kering terjadi di ...', opts:['Probolinggo','Deli Serdang (Sumatera Utara)','Cirebon','Makassar','Biak'], ans:1, hints:['Sumatera.'], why:['Gending.','Benar.','Kumbang.','Brubu.','Wambraw.'] },
{ id:'m03-05', lv:'m', q:'Angin geostropik terjadi apabila terdapat kesetimbangan antara ...', opts:['gaya gradien tekanan dan gesekan','gaya gradien tekanan dan Coriolis','Coriolis dan gesekan','gravitasi dan gaya apung','gaya sentripetal dan gesekan'], ans:1, hints:['Atmosfer bebas, isobar lurus.'], why:['Tanpa Coriolis tidak sejajar isobar.','Benar.','Tidak.','Itu kesetimbangan hidrostatik.','Tidak.'] },
{ id:'m03-06', lv:'m', q:'Angin di permukaan memotong isobar menuju tekanan rendah karena ...', opts:['Coriolis lebih besar di permukaan','gesekan memperlambat angin sehingga Coriolis melemah dan gaya gradien tekanan dominan','gravitasi menarik angin','suhu permukaan lebih tinggi','isobar di permukaan melengkung'], ans:1, hints:['Coriolis ∝ v.'], why:['Coriolis justru lebih kecil.','Benar.','Gravitasi vertikal.','Bukan penyebab utama.','Bukan syarat.'] },
{ id:'m03-07', lv:'m', q:'Besar parameter Coriolis f = 2Ω sin φ pada lintang 30° adalah sekitar ...', opts:['0','3,6 × 10⁻⁵ s⁻¹','7,3 × 10⁻⁵ s⁻¹','1,46 × 10⁻⁴ s⁻¹','7,3 × 10⁻⁴ s⁻¹'], ans:2, hints:['sin 30° = 0,5.'], why:['Di ekuator.','Itu Ω sin φ.','Benar. 2 × 7,29·10⁻⁵ × 0,5.','Itu di kutub.','Terlalu besar.'] },
{ id:'m03-08', lv:'m', q:'Daerah gurun besar dunia (Sahara, Arab, Australia) banyak terletak di sekitar lintang 30° karena ...', opts:['angin baratan membawa uap air','udara turun (subsidensi) di tekanan tinggi subtropis sehingga kering','ITCZ menetap di sana','arus laut hangat','ketinggian tempat'], ans:1, hints:['Cabang turun sel Hadley.'], why:['Baratan di 30–60°.','Benar.','ITCZ di dekat ekuator.','Justru arus dingin sering memperparah.','Tidak.'] },
{ id:'m03-09', lv:'h', q:'Di BBU, seorang pengamat membelakangi angin. Menurut hukum Buys-Ballot, tekanan rendah berada di ...', opts:['kanan depan','kiri','kanan','belakang','tepat di depan'], ans:1, hints:['Coriolis ke kanan.'], why:['Tidak.','Benar.','Itu tekanan tinggi.','Tidak.','Tidak.'] },
{ id:'m03-10', lv:'h', q:'Udara 30 °C dengan titik embun 22 °C melintasi gunung 2.500 m (DALR 10, SALR 6 °C/km). Suhu di kaki sisi bawah angin (0 m) adalah ...', opts:['24 °C','30 °C','36 °C','38 °C','20 °C'], ans:2, hints:['LCL = 1 km.'], why:['Tidak.','Itu jika tidak ada kondensasi.','Benar. Puncak: 30 − 10 − 9 = 11 °C, turun +25 → 36 °C.','Tidak.','Tidak.'] },
{ id:'m03-11', lv:'h', q:'Kecepatan angin geostropik jika gradien tekanan 2 hPa per 100 km, ρ = 1,2 kg/m³, f = 10⁻⁴ s⁻¹ adalah ...', opts:['1,7 m/s','8,3 m/s','16,7 m/s','33 m/s','167 m/s'], ans:2, hints:['vg = ΔP/(ρ f Δx).'], why:['Tidak.','Tidak.','Benar. 200 Pa/(1,2·10⁻⁴·10⁵ m).','Tidak.','Tidak.'] }
];
GUIDE[ID] = [
 { k:['tekanan','sabuk','doldrum','subtropis','horse'], a:'Ekuator (rendah, ITCZ) → 30° (tinggi subtropis) → 60° (rendah subpolar) → kutub (tinggi). H: subsidensi, cerah; L: konvergensi, hujan.', alt:'Tekanan rendah = udara “disedot” ke atas → awan; tekanan tinggi = udara “ditekan” ke bawah → cerah.' },
 { k:['coriolis','belok','rotasi','lintang'], a:'F = 2Ω sin φ v. Kanan BBU, kiri BBS, nol di ekuator, maksimum di kutub. Mengubah arah, bukan laju.', alt:'Seperti melempar bola di komidi putar: dari sudut pandangmu bola tampak berbelok.' },
 { k:['geostropik','gradien','gesekan','isobar','buys'], a:'Geostropik: PGF = Coriolis, sejajar isobar (atmosfer bebas). Gesekan → angin permukaan memotong isobar menuju L. Buys-Ballot (BBU): membelakangi angin, L di kiri.', alt:'Gesekan seperti rem: saat melambat, “belokan” Coriolis berkurang sehingga angin lebih lurus menuju L.' },
 { k:['ekman','lapisan batas','spiral'], a:'Lapisan Ekman = lapisan batas yang dipengaruhi gesekan + Coriolis; arah angin berputar terhadap ketinggian (spiral Ekman).', alt:'Seperti tumpukan kartu yang didorong: tiap kartu berputar sedikit dari kartu di bawahnya.' },
 { k:['hadley','ferrel','polar','sel','pasat','baratan','itcz'], a:'Hadley (0–30°, pasat), Ferrel (30–60°, baratan), Polar (60–90°, timuran). ITCZ bergeser mengikuti Matahari.', alt:'“Pasat ke ekuator, baratan ke kutub, timuran di kutub”.' },
 { k:['angin laut','angin darat','lembah','gunung','lokal'], a:'Siang: angin laut & angin lembah. Malam: angin darat & angin gunung. Penyebab: perbedaan pemanasan (kapasitas panas).', alt:'Siang angin “menuju” yang panas (darat, lereng); malam angin “kabur dari” yang dingin.' },
 { k:['foehn','fohn','bohorok','kumbang','gending','chinook','bayangan hujan'], a:'Naik: DALR → LCL → SALR (hujan). Turun: DALR penuh → lebih hangat & kering. Lokal: Bohorok, Kumbang, Gending, Brubu, Wambraw.', alt:'Udara “mencuci diri” (hujan) di sisi atas angin, lalu turun dan “dikeringkan” oleh pemampatan.' },
 { k:['adveksi','massa udara','dingin'], a:'Adveksi suhu = perubahan suhu karena angin membawa udara dari tempat lain (adveksi dingin/hangat).', alt:'Seperti kipas yang membawa udara AC dari ruangan sebelah.' }
];
OSKEXP[60] = { hints:['Uji satu per satu: angin permukaan sejajar isobar atau memotong?','Di mana f = 0?'], why:['(ii) salah: angin permukaan memotong isobar karena gesekan.','Benar. (i) dan (iii) benar.','(ii) dan (v) salah.','(iv) salah: geostropik tidak terjadi di ekuator.','Keduanya salah.'] };
OSKEXP[61] = { hints:['f = 2Ω sin φ. Berapa sin 0°?'], why:['Benar.','Terbalik.','Lintang sangat berpengaruh.','Bergantung lintang.','Bergantung lintang melalui sin φ.'] };
OSKEXP[62] = { hints:['Udara turun di sisi bawah angin lebih hangat dan kering. Apa namanya?'], why:['Konvergensi adalah pertemuan aliran.','Jet stream adalah angin kencang di dekat tropopause.','Adveksi adalah perpindahan horizontal.','Benar.','Evaporasi tidak menghangatkan.'] };
OSKEXP[64] = { hints:['Penyebab: angin membawa udara dingin dari Dieng.'], why:['Radiasi balik tidak membawa massa udara.','Inversi adalah profil vertikal, bukan perpindahan massa udara.','Konduksi ke permukaan efeknya kecil.','Benar.','Tidak relevan.'] };
OSKEXP[65] = { hints:['Sel Ferrel.'], why:['Itu angin pasat.','Terlalu sempit.','Benar.','Tidak tepat.','Itu timuran kutub.'] };
OSKEXP[66] = { hints:['Ekman = gesekan + Coriolis.'], why:['Tidak.','Benar.','Justru ada gesekan.','Tidak.','Lapisan batas justru turbulen.'] };
OSKEXP[68] = { hints:['Pada gambar, sistem apa yang mendominasi Selandia Baru bagian selatan?','Apa yang terjadi pada udara di pusat tekanan tinggi?'], why:['Divergensi permukaan justru membuat cuaca kering.','Konvergensi terjadi di tekanan rendah, bukan di wilayah yang didominasi H.','Jet stream tidak langsung menaikkan suhu permukaan secara tiba-tiba.','Benar. Wilayah didominasi tekanan tinggi: udara turun (subsidensi), menghangat adiabatik, awan sulit terbentuk.','Tidak sesuai pola tekanan pada gambar.'] };
})();
