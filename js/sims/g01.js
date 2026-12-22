/* Simulasi interaktif chapter g01. Setiap simulasi: SIMS.nama(el, api) ; api.mission(id) menandai misi selesai. */
window.SIMS = window.SIMS || {};
(function () {
  const C = { p: '#338ced', s: '#e76624', ok: '#0aac23', warn: '#fbb315', bad: '#dc3c3d', text: '#e8ecf3', mute: '#9aa4b5', grid: '#2a3140' };
  function canvas(el, w, h) {
    const c = document.createElement('canvas'); const r = window.devicePixelRatio || 1;
    c.width = w * r; c.height = h * r; c.style.width = '100%'; c.style.maxWidth = w + 'px'; c.style.aspectRatio = w + '/' + h;
    const ctx = c.getContext('2d'); ctx.scale(r, r); el.appendChild(c); return { c, ctx, w, h };
  }
  function evPos(cv, e) { const b = cv.c.getBoundingClientRect(); return { x: (e.clientX - b.left) * cv.w / b.width, y: (e.clientY - b.top) * cv.h / b.height }; }
  function box(el, title, sub) {
    el.classList.add('sim'); el.innerHTML = `<div class="sim-head"><span class="sim-badge">SIMULASI</span><b>${title}</b><span class="sim-sub">${sub || ''}</span></div><div class="sim-body"></div>`;
    return el.querySelector('.sim-body');
  }
  function h(tag, attrs, html) { const e = document.createElement(tag); Object.assign(e, attrs || {}); if (html != null) e.innerHTML = html; return e; }

  /* ================= 1. PENAMPANG LAPISAN ================= */
  SIMS.layers = function (el, api) {
    const body = box(el, 'Penampang Bumi', 'Klik tiap lapisan · ganti mode komposisi/fisik');
    const bar = h('div', { className: 'seg' });
    const bChem = h('button', { className: 'chip' }, 'Komposisi'), bPhys = h('button', { className: 'chip on' }, 'Sifat fisik');
    bar.append(bChem, bPhys); body.appendChild(bar);
    const wrap = h('div', { className: 'sim-row' }); body.appendChild(wrap);
    const cv = canvas(wrap, 420, 250); const info = h("div", { className: "sim-info" }, "Klik sebuah lapisan untuk melihat detailnya."); wrap.appendChild(info);
    const R = 6371;
    const phys = [
      { n: 'Litosfer', r0: 6271, r1: 6371, col: '#8a6b4f', d: '0–±100 km · rapuh (brittle), relatif dingin · pecah menjadi lempeng' },
      { n: 'Astenosfer', r0: 5711, r1: 6271, col: '#c0623a', d: '±100–660 km · padat tetapi plastis, “mengalir” sangat lambat' },
      { n: 'Mesosfer', r0: 3486, r1: 5711, col: '#9c4a2f', d: '660–2.885 km · padat & panas' },
      { n: 'Inti luar', r0: 1216, r1: 3486, col: '#e0a030', d: '2.885–5.155 km · CAIR (Fe–Ni) · geodinamo · S tidak lewat' },
      { n: 'Inti dalam', r0: 0, r1: 1216, col: '#f3d27a', d: 'jari-jari ±1.216 km · PADAT karena tekanan sangat tinggi' }];
    const chem = [
      { n: 'Kerak', r0: 6321, r1: 6371, col: '#a3876a', d: 'benua 35–70 km (SiAl, 2,7 g/cm³) · samudera 7–10 km (SiMa, 3,0 g/cm³) · tebal digambar dibesar-besarkan' },
      { n: 'Mantel', r0: 3486, r1: 6321, col: '#b2553a', d: '±82% volume Bumi · ultrabasa (peridotit) · batas atas = Moho' },
      { n: 'Inti', r0: 0, r1: 3486, col: '#e6b04a', d: 'Fe–Ni · batas atas = Gutenberg (±2.900 km)' }];
    let mode = 'phys', sel = null; const seen = new Set();
    function draw() {
      const { ctx, w } = cv; ctx.clearRect(0, 0, w, 250); const cx = w / 2, cy = 214, sc = (w / 2 - 14) / R;
      const L = mode === 'phys' ? phys : chem;
      L.forEach(l => { ctx.beginPath(); ctx.arc(cx, cy, l.r1 * sc, Math.PI, 0); ctx.closePath(); ctx.fillStyle = l.col; ctx.globalAlpha = sel && sel !== l ? 0.45 : 1; ctx.fill(); });
      ctx.globalAlpha = 1; ctx.strokeStyle = '#11151c'; ctx.lineWidth = 2;
      L.forEach(l => { ctx.beginPath(); ctx.arc(cx, cy, l.r1 * sc, Math.PI, 0); ctx.stroke(); });
      ctx.fillStyle = C.text; ctx.font = '12px system-ui'; ctx.textAlign = 'left';
      L.forEach((l, i) => { const rm = (l.r0 + l.r1) / 2 * sc; const ang = Math.PI + 0.25 + i * 0.36; const x = cx + rm * Math.cos(ang), y = cy + rm * Math.sin(ang);
        ctx.fillStyle = '#0d1016'; ctx.fillRect(x - 3, y - 11, ctx.measureText(l.n).width + 6, 15); ctx.fillStyle = C.text; ctx.fillText(l.n, x, y); });
      // depth axis
      ctx.fillStyle = C.mute; ctx.font = '11px system-ui'; ctx.textAlign = 'center';
      [0, 2900, 5150, 6371].forEach((d, i) => { const x = cx + (R - d) * sc; ctx.fillRect(x - 0.5, cy, 1, 6); ctx.textAlign = i === 3 ? "right" : i === 2 ? "left" : "center"; ctx.fillText(d + " km", x + (i === 2 ? 2 : 0), cy + 18); }); ctx.textAlign = "center";
      ctx.fillText('kedalaman →', cx + R * sc * 0.5, cy + 34);
    }
    cv.c.addEventListener('click', e => {
      const p = evPos(cv, e), cx = cv.w / 2, cy = 214, sc = (cv.w / 2 - 14) / R; const d = Math.hypot(p.x - cx, p.y - cy) / sc; if (p.y > cy + 2) return;
      const L = mode === 'phys' ? phys : chem; sel = L.find(l => d >= l.r0 && d <= l.r1) || null;
      if (sel) { info.innerHTML = `<b>${sel.n}</b><br>${sel.d}`; if (mode === 'phys') { seen.add(sel.n); if (seen.size >= 5) api.mission('m-layers'); info.innerHTML += `<div class="mute">Lapisan fisik dijelajahi: ${seen.size}/5</div>`; } }
      draw();
    });
    bChem.onclick = () => { mode = 'chem'; sel = null; bChem.classList.add('on'); bPhys.classList.remove('on'); draw(); };
    bPhys.onclick = () => { mode = 'phys'; sel = null; bPhys.classList.add('on'); bChem.classList.remove('on'); draw(); };
    draw();
  };

  /* ================= 2. GELOMBANG SEISMIK (ray tracing) ================= */
  const RE = 6371, RC = 3480, RI = 1220;
  const R670 = RE - 670;
  function vP(r) { if (r > R670) return 10.3 - 2.3 * (r - R670) / (RE - R670); if (r > RC) return 13.7 - 2.95 * Math.pow((r - RC) / (R670 - RC), 1.5); if (r > RI) return 10.3 - 2.3 * (r - RI) / (RC - RI); return 11.3 - 0.3 * r / RI; }
  function vS(r) { if (r > R670) return 5.6 - 1.1 * (r - R670) / (RE - R670); if (r > RC) return 7.3 - 1.35 * Math.pow((r - RC) / (R670 - RC), 1.5); return 0; }
  function trace(i0, wave) {
    const v = wave === 'P' ? vP : vS; let r = RE - 1, th = 0, dir = -1, t = 0; const p = r * Math.sin(i0) / v(r);
    const pts = [[r, th, 0]]; const ds = 12; let stopped = false;
    for (let k = 0; k < 4000; k++) {
      const vv = v(r); const s = Math.min(p * vv / r, 0.999999); const i = Math.asin(s);
      let r2 = r + dir * Math.cos(i) * ds;
      if (wave === 'S' && r2 <= RC) { pts.push([RC, th, t]); stopped = true; break; }
      const v2 = v(r2); const s2 = p * v2 / r2;
      if (s2 >= 1) { dir = -dir; r2 = r; }
      th += Math.sin(i) * ds / r; t += ds / vv; r = r2; pts.push([r, th, t]);
      if (dir === 1 && r >= RE) break;
    }
    return { pts, dist: th * 180 / Math.PI, stopped };
  }
  SIMS._trace = trace;
  SIMS.seismic = function (el, api) {
    const body = box(el, 'Gelombang seismik & zona bayangan', 'Ray tracing di model Bumi berlapis (disederhanakan)');
    const ctl = h('div', { className: 'seg' });
    const bP = h('button', { className: 'chip on' }, '<span class="dot" style="background:' + C.p + '"></span>P'),
      bS = h('button', { className: 'chip on' }, '<span class="dot" style="background:' + C.s + '"></span>S'),
      bGo = h('button', { className: 'btn small' }, '▶ Ledakkan gempa');
    ctl.append(bP, bS, bGo); body.appendChild(ctl);
    const wrap = h('div', { className: 'sim-row' }); body.appendChild(wrap);
    const cv = canvas(wrap, 440, 440);
    const info = h('div', { className: 'sim-info' }, 'Tekan <b>Ledakkan gempa</b>, lalu <b>klik permukaan Bumi</b> untuk memasang stasiun seismik. Episenter ada di puncak lingkaran.'); wrap.appendChild(info);
    let showP = true, showS = true, t0 = null, raf = null; const stations = [];
    const rays = { P: [], S: [] };
    for (let a = 1.5; a <= 89; a += 2.5) { const i = a * Math.PI / 180; rays.P.push(trace(i, 'P')); rays.S.push(trace(i, 'S')); }
    const tmax = Math.max(...rays.P.map(r => r.pts[r.pts.length - 1][2])) + 60;
    const cx = 220, cy = 220, sc = 200 / RE;
    function xy(r, th, side) { return [cx + side * r * sc * Math.sin(th), cy - r * sc * Math.cos(th)]; }
    function draw(t) {
      const { ctx } = cv; ctx.clearRect(0, 0, 440, 440);
      [[RE, '#5a3a2c'], [RC, '#b07a2a'], [RI, '#e7c46a']].forEach(([r, c]) => { ctx.beginPath(); ctx.arc(cx, cy, r * sc, 0, 7); ctx.fillStyle = c; ctx.fill(); });
      // shadow zone arcs (observed values)
      function arc(a0, a1, col, rr) { ctx.beginPath(); ctx.strokeStyle = col; ctx.lineWidth = 5; [-1, 1].forEach(sd => { ctx.beginPath(); for (let a = a0; a <= a1; a += 1) { const [x, y] = xy(rr, a * Math.PI / 180, sd); a === a0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }); }
      if (t >= tmax * 0.6) { if (showS) arc(103, 180, C.s, RE + 220); if (showP) arc(103, 142, C.p, RE + 520); }
      ctx.lineWidth = 1.4;
      [['P', showP, C.p], ['S', showS, C.s]].forEach(([w, on, col]) => {
        if (!on) return; ctx.strokeStyle = col; ctx.globalAlpha = 0.85;
        rays[w].forEach(ray => { [-1, 1].forEach(sd => { ctx.beginPath(); let started = false;
          for (const [r, th, tt] of ray.pts) { if (tt > t) break; const [x, y] = xy(r, th, sd); if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y); }
          ctx.stroke(); }); });
      });
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy - RE * sc, 5, 0, 7); ctx.fill();
      ctx.font = '11px system-ui'; ctx.fillStyle = C.text; ctx.textAlign = 'center'; ctx.fillText('episenter', cx, cy - RE * sc - 9);
      ctx.fillStyle = '#0d1016'; ctx.fillText('inti luar (cair)', cx, cy + 2 - RC * sc * 0.55); ctx.fillText('inti dalam', cx, cy + 4);
      stations.forEach(st => { const [x, y] = xy(RE, st.a * Math.PI / 180, st.side); ctx.fillStyle = '#fff'; ctx.fillRect(x - 4, y - 4, 8, 8); ctx.fillStyle = C.text; ctx.fillText(Math.round(st.a) + '°', x, y + (y > cy ? 18 : -8)); });
      if (t >= tmax * 0.6) { ctx.textAlign = 'left'; ctx.fillStyle = C.mute; ctx.fillText('busur luar: bayangan S (>103°)', 6, 14); ctx.fillText('busur dalam: bayangan P (103°–142°)', 6, 28); }
    }
    function run() { cancelAnimationFrame(raf); t0 = performance.now(); const step = now => { const t = (now - t0) / 1000 * 260; draw(Math.min(t, tmax)); if (t < tmax) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); }
    bGo.onclick = run;
    bP.onclick = () => { showP = !showP; bP.classList.toggle('on', showP); draw(tmax); };
    bS.onclick = () => { showS = !showS; bS.classList.toggle('on', showS); draw(tmax); };
    cv.c.addEventListener('click', e => {
      const p = evPos(cv, e); const dx = p.x - cx, dy = cy - p.y; const rr = Math.hypot(dx, dy) / sc; if (Math.abs(rr - RE) > 900) return;
      const a = Math.acos(Math.max(-1, Math.min(1, dy / Math.hypot(dx, dy)))) * 180 / Math.PI; const side = dx >= 0 ? 1 : -1;
      stations.push({ a, side }); if (stations.length > 6) stations.shift();
      const gotS = a < 103, gotP = a < 103 || a > 142;
      info.innerHTML = `<b>Stasiun di ${a.toFixed(0)}° dari episenter</b><br>` +
        `<span style="color:${C.p}">●</span> P langsung: ${gotP ? '<b>terekam</b>' : '<b>TIDAK</b> (zona bayangan P)'}<br>` +
        `<span style="color:${C.s}">●</span> S langsung: ${gotS ? '<b>terekam</b>' : '<b>TIDAK</b>, karena S tidak bisa melewati inti luar yang cair'}<br>` +
        `<span class="mute">${a > 103 && a < 142 ? 'Kadang terekam P lemah hasil pantulan/biasan inti dalam, bukti inti dalam padat (Lehmann).' : a >= 142 ? 'P yang terekam di sini sudah menembus inti (fase PKP), terlambat dibanding prediksi tanpa inti.' : 'Selisih tiba S–P di sini dapat dipakai untuk menghitung jarak.'}</span>`;
      if (a > 103) api.mission('m-shadow'); draw(tmax);
    });
    draw(0);
    // ---- kalkulator S-P ----
    const calc = h('div', { className: 'sim-calc' }); body.appendChild(calc);
    function newProb() {
      const vp = [5.8, 6, 6.2, 8][Math.floor(Math.random() * 4)], vs = +(vp / 1.73).toFixed(1), dt = 5 + Math.floor(Math.random() * 40);
      const d = dt * vp * vs / (vp - vs);
      calc.innerHTML = `<b>🎯 Tantangan S–P</b><p>Selisih tiba S–P = <b>${dt} s</b>, V<sub>P</sub> = ${vp} km/s, V<sub>S</sub> = ${vs} km/s. Berapa jarak hiposenter (km)?</p>
      <div class="row"><input type="number" step="any" class="inp" placeholder="jarak (km)"><button class="btn small">Cek</button><button class="btn ghost small">Soal baru</button></div><div class="fb"></div>`;
      const [inp] = calc.getElementsByTagName('input'); const [bc, bn] = calc.getElementsByTagName('button'); const fb = calc.querySelector('.fb');
      bc.onclick = () => { const x = parseFloat(inp.value); if (isNaN(x)) return; const ok = Math.abs(x - d) / d < 0.03;
        fb.innerHTML = ok ? `<span class="ok">✔ Benar! d = ${dt} × ${vp}×${vs}/(${vp}−${vs}) ≈ ${d.toFixed(1)} km</span>` : `<span class="bad">✘ Belum tepat. Ingat d = Δt·V<sub>P</sub>V<sub>S</sub>/(V<sub>P</sub>−V<sub>S</sub>). Coba lagi.</span>`;
        if (ok) api.mission('m-sp'); };
      bn.onclick = newProb;
    }
    newProb();
  };

  /* ================= 3. BATAS LEMPENG ================= */
  SIMS.plates = function (el, api) {
    const start = el.dataset.mode || 'div';
    const body = box(el, 'Laboratorium batas lempeng', 'Penampang skematis (skala vertikal dibesar-besarkan)');
    const modes = start === 'div'
      ? [['div', 'Punggungan samudera'], ['rift', 'Rift benua'], ['tf', 'Transform (tampak atas)']]
      : [['oc', 'Samudera–benua'], ['oo', 'Samudera–samudera'], ['cc', 'Benua–benua']];
    const seg = h('div', { className: 'seg' }); const btns = {};
    modes.forEach(([k, n]) => { const b = h('button', { className: 'chip' }, n); b.onclick = () => setMode(k); btns[k] = b; seg.appendChild(b); });
    const bPlay = h('button', { className: 'btn small' }, '⏸ Jeda'); seg.appendChild(bPlay); body.appendChild(seg);
    const ctrl = h('div', { className: 'row' }); ctrl.innerHTML = `<label>Laju (satu sisi): <b class="v">2,5</b> cm/th <input type="range" min="1" max="10" step="0.5" value="2.5"></label><span class="mute tm"></span>`;
    body.appendChild(ctrl); const rng = ctrl.querySelector('input'), vlab = ctrl.querySelector('.v'), tlab = ctrl.querySelector('.tm');
    const wrap = h('div', { className: 'sim-col' }); body.appendChild(wrap);
    const cv = canvas(wrap, 640, 300); const info = h('div', { className: 'sim-info' }); wrap.appendChild(info);
    let mode, t = 0, playing = true, last = null, rate = 2.5; const tried = new Set();
    let stripes = [], pol = 1, nextFlip = 0.7;
    const TXT = {
      div: '<b>Punggungan tengah samudera.</b> Mantel naik → <b>dekompresi</b> → magma basaltik → kerak baru. Batuan yang membeku merekam polaritas magnet (biru = normal, abu = terbalik) lalu terbawa menjauh ke dua sisi, sehingga polanya <b>simetris</b>. Umur kerak makin tua menjauhi sumbu.',
      rift: '<b>Rift benua.</b> Tarikan → litosfer menipis → dekompresi → magma naik, kerak melengkung lalu retak → sesar normal membentuk <b>graben</b> (rift valley). Jika berlanjut, laut sempit (seperti Laut Merah) lalu samudera baru.',
      tf: '<b>Batas transform (tampak atas).</b> Sesar transform menghubungkan dua segmen punggungan. Gempa dangkal hanya terjadi di bagian <b>antar-segmen</b>, tempat kedua lempeng bergerak berlawanan arah. Kerak tidak dibuat maupun dimusnahkan.',
      oc: '<b>Subduksi samudera–benua.</b> Lempeng samudera (lebih padat) menunjam → pada ±100 km air dilepas → <b>flux melting</b> baji mantel → busur pegunungan vulkanik di benua (Andes, Sumatra–Jawa). Titik kuning = hiposenter gempa (zona Wadati–Benioff).',
      oo: '<b>Subduksi samudera–samudera.</b> Lempeng yang lebih tua dan dingin menunjam → busur <b>kepulauan</b> vulkanik sejajar palung (Mariana, Jepang; diktat: Nusa Tenggara).',
      cc: '<b>Kolisi benua–benua.</b> Kerak benua terlalu ringan untuk menunjam dalam → kerak menebal, terlipat, dan tersesar naik → pegunungan tektonik tinggi nyaris tanpa gunung api (Himalaya).'
    };
    function setMode(k) { mode = k; t = 0; stripes = []; pol = 1; nextFlip = 0.7; Object.values(btns).forEach(b => b.classList.remove('on')); btns[k].classList.add('on'); info.innerHTML = TXT[k];
      ctrl.style.display = (k === 'div' || k === 'rift') ? '' : 'none'; tried.add(k); if (['oc', 'oo', 'cc'].every(x => tried.has(x))) api.mission('m-con'); }
    rng.oninput = () => { rate = +rng.value; vlab.textContent = String(rate).replace('.', ','); };
    bPlay.onclick = () => { playing = !playing; bPlay.textContent = playing ? '⏸ Jeda' : '▶ Lanjut'; };
    const W = 640, H = 300, SEA = 70;
    function arrow(ctx, x, y, dx) { ctx.strokeStyle = '#fff'; ctx.fillStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx, y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + dx, y); ctx.lineTo(x + dx - Math.sign(dx) * 8, y - 5); ctx.lineTo(x + dx - Math.sign(dx) * 8, y + 5); ctx.fill(); }
    function label(ctx, s, x, y, al) { ctx.font = '12px system-ui'; ctx.textAlign = al || 'center'; ctx.fillStyle = '#0d1016cc'; const w = ctx.measureText(s).width; const x0 = al === 'left' ? x - 3 : al === 'right' ? x - w - 3 : x - w / 2 - 3; ctx.fillRect(x0, y - 12, w + 6, 16); ctx.fillStyle = C.text; ctx.fillText(s, x, y); }
    function drawDiv(ctx, dt) {
      // time: 1 sec real = 1 juta tahun; px per km scale: half-width 320px = 600 km
      const kmPerPx = 600 / 320; const myr = t; tlab.textContent = `waktu: ${myr.toFixed(1)} juta tahun`;
      nextFlip -= dt; if (nextFlip <= 0) { pol = -pol; nextFlip = 0.4 + Math.random() * 0.9; }
      stripes.push({ born: myr, pol }); // record continuously
      ctx.fillStyle = '#123a5c'; ctx.fillRect(0, 0, W, SEA + 20);
      ctx.fillStyle = '#7a3b25'; ctx.fillRect(0, SEA + 50, W, H); // astenosfer
      // crust stripes
      const cx = W / 2; const halfKm = 600;
      for (let i = stripes.length - 1; i >= 0; i--) { const s = stripes[i]; const distKm = (myr - s.born) * rate * 10; // cm/th *10 = km/juta th
        if (distKm > halfKm) { stripes.splice(0, i + 1); break; }
        const px = distKm / kmPerPx; ctx.fillStyle = s.pol > 0 ? '#338ced' : '#8b95a7'; ctx.fillRect(cx + px, SEA + 20, 3, 30); ctx.fillRect(cx - px - 3, SEA + 20, 3, 30); }
      // ridge & magma
      ctx.fillStyle = '#e76624'; ctx.beginPath(); ctx.moveTo(cx - 40, H); ctx.quadraticCurveTo(cx, SEA + 60, cx, SEA + 20); ctx.quadraticCurveTo(cx, SEA + 60, cx + 40, H); ctx.fill();
      for (let k = 0; k < 6; k++) { const yy = H - ((t * 80 + k * 40) % (H - SEA - 20)); ctx.fillStyle = '#fbb315'; ctx.beginPath(); ctx.arc(cx + Math.sin(k * 2 + t) * 8, yy, 3, 0, 7); ctx.fill(); }
      arrow(ctx, cx + 60, SEA + 8, 60); arrow(ctx, cx - 60, SEA + 8, -60);
      label(ctx, 'punggungan', cx, SEA - 8); label(ctx, 'astenosfer (dekompresi → magma)', cx + 120, H - 40);
      label(ctx, 'kerak samudera (pita magnet)', 120, SEA + 40);
      // count stripe pairs by polarity changes
      let ch = 0; for (let i = 1; i < stripes.length; i++) if (stripes[i].pol !== stripes[i - 1].pol) ch++;
      if (ch >= 5) api.mission('m-div');
      ctx.fillStyle = C.mute; ctx.font = '11px system-ui'; ctx.textAlign = 'left'; ctx.fillText(`skala: lebar layar = 1.200 km · 1 detik = 1 juta tahun · laju total = ${(rate * 2).toFixed(1).replace('.', ',')} cm/th`, 8, H - 4);
    }
    function drawRift(ctx) {
      const k = Math.min(t / 12, 1); tlab.textContent = `tahap: ${k < 0.3 ? 'pelengkungan' : k < 0.7 ? 'rift valley' : 'laut sempit'}`;
      const cx = W / 2; const top = 90; const sag = 70 * k; const gap = 80 * Math.max(0, k - 0.6);
      ctx.fillStyle = '#7a3b25'; ctx.fillRect(0, 180 - 40 * k, W, H);
      ctx.fillStyle = '#a3876a'; // two continental blocks
      ctx.beginPath(); ctx.moveTo(0, top); ctx.lineTo(cx - 70 - gap, top - 20 * k * (1 - k)); ctx.lineTo(cx - 20 - gap, top + sag); ctx.lineTo(cx - 20 - gap, 200 - 40 * k); ctx.lineTo(0, 200 - 40 * k); ctx.fill();
      ctx.beginPath(); ctx.moveTo(W, top); ctx.lineTo(cx + 70 + gap, top - 20 * k * (1 - k)); ctx.lineTo(cx + 20 + gap, top + sag); ctx.lineTo(cx + 20 + gap, 200 - 40 * k); ctx.lineTo(W, 200 - 40 * k); ctx.fill();
      if (k > 0.6) { ctx.fillStyle = '#123a5c'; ctx.fillRect(cx - 20 - gap, top + sag - 10, 40 + 2 * gap, 14); label(ctx, 'laut baru', cx, top + sag - 18); }
      ctx.fillStyle = '#e76624'; ctx.beginPath(); ctx.arc(cx, 200 - 40 * k + 10, 40 + 30 * k, Math.PI, 0); ctx.fill();
      arrow(ctx, cx + 120, top - 30, 70); arrow(ctx, cx - 120, top - 30, -70);
      label(ctx, k < 0.3 ? 'kerak melengkung ke atas' : 'graben / rift valley', cx, top - 30); label(ctx, 'magma dari dekompresi', cx, H - 14);
      if (t > 16) t = 0;
    }
    function drawTf(ctx) {
      ctx.fillStyle = '#123a5c'; ctx.fillRect(0, 0, W, H);
      const yF = 150, x1 = 220, x2 = 420; const off = (t * 30) % 40;
      for (let i = -2; i < 18; i++) { ctx.fillStyle = '#1f557f'; ctx.fillRect(0, i * 40 + off - 40, x2, 2); ctx.fillRect(x1, i * 40 - off, W, 2); }
      ctx.strokeStyle = '#e76624'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x1, 0); ctx.lineTo(x1, yF); ctx.moveTo(x2, yF); ctx.lineTo(x2, H); ctx.stroke();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(0, yF); ctx.lineTo(W, yF); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = '#fbb315'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x1, yF); ctx.lineTo(x2, yF); ctx.stroke();
      for (let k = 0; k < 5; k++) if (Math.sin(t * 3 + k * 1.7) > 0.7) { ctx.fillStyle = '#fbb315'; ctx.beginPath(); ctx.arc(x1 + 20 + k * 40, yF, 5, 0, 7); ctx.fill(); }
      label(ctx, 'segmen punggungan', x1, 20); label(ctx, 'segmen punggungan', x2, H - 10);
      label(ctx, 'sesar transform aktif (gempa)', W / 2, yF - 10); label(ctx, 'zona rekahan (tidak aktif)', 90, yF + 22); label(ctx, 'zona rekahan (tidak aktif)', 550, yF + 22);
      arrow(ctx, (x1 + x2) / 2 - 40, yF - 40, -50); arrow(ctx, (x1 + x2) / 2 + 40, yF + 40, 50);
    }
    function drawCon(ctx) {
      const k = (t % 10) / 10; const tx = mode === 'cc' ? W / 2 : 260;
      ctx.fillStyle = '#123a5c'; ctx.fillRect(0, 0, W, SEA + 18);
      ctx.fillStyle = '#7a3b25'; ctx.fillRect(0, SEA + 40, W, H);
      if (mode === 'cc') {
        const mh = Math.min(t / 8, 1) * 70;
        ctx.fillStyle = '#a3876a'; ctx.beginPath(); ctx.moveTo(0, SEA); ctx.lineTo(tx - 120, SEA); ctx.quadraticCurveTo(tx, SEA - mh * 1.6, tx + 120, SEA); ctx.lineTo(W, SEA); ctx.lineTo(W, SEA + 40 + mh); ctx.quadraticCurveTo(tx, SEA + 60 + mh * 1.4, 0, SEA + 40 + mh * 0.2); ctx.fill();
        ctx.strokeStyle = '#6d5844'; ctx.lineWidth = 1.5; for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.moveTo(tx - 110, SEA + 8 + j * 8); ctx.quadraticCurveTo(tx, SEA - mh * 1.2 + j * 10, tx + 110, SEA + 8 + j * 8); ctx.stroke(); }
        arrow(ctx, 70, SEA - 20, 60); arrow(ctx, W - 70, SEA - 20, -60);
        label(ctx, 'pegunungan lipatan (Himalaya)', tx, SEA - mh * 1.6 - 14); label(ctx, 'kerak menebal → akar pegunungan dalam', tx, SEA + 90 + mh);
        label(ctx, 'benua (India)', 90, SEA + 30); label(ctx, 'benua (Eurasia)', W - 90, SEA + 30); return;
      }
      // overriding plate
      const over = mode === 'oc' ? '#a3876a' : '#4d5f73';
      ctx.fillStyle = over; ctx.beginPath(); ctx.moveTo(tx, SEA + 16); ctx.lineTo(W, mode === 'oc' ? SEA - 20 : SEA + 16); ctx.lineTo(W, SEA + 60); ctx.lineTo(tx + 60, SEA + 50); ctx.closePath(); ctx.fill();
      // subducting slab path
      ctx.strokeStyle = '#3d4b5c'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(0, SEA + 28); ctx.lineTo(tx - 10, SEA + 28); ctx.quadraticCurveTo(tx + 60, SEA + 34, tx + 220, H + 20); ctx.stroke();
      // moving tick marks along slab
      for (let j = 0; j < 12; j++) { const u = ((j / 12) + k) % 1; let x, y; if (u < 0.5) { x = u * 2 * (tx - 10); y = SEA + 28; } else { const s = (u - 0.5) * 2; x = (1 - s) * (1 - s) * (tx - 10) + 2 * (1 - s) * s * (tx + 60) + s * s * (tx + 220); y = (1 - s) * (1 - s) * (SEA + 28) + 2 * (1 - s) * s * (SEA + 34) + s * s * (H + 20); }
        ctx.fillStyle = '#8b95a7'; ctx.fillRect(x - 2, y - 2, 4, 4); }
      // water release & magma at ~100 km
      const vx = tx + 140; for (let j = 0; j < 5; j++) { const yy = 210 - ((t * 40 + j * 30) % 130); ctx.fillStyle = yy > 150 ? '#6ac3ff' : '#fbb315'; ctx.beginPath(); ctx.arc(vx + Math.sin(j + t) * 6, yy, 3.5, 0, 7); ctx.fill(); }
      const peak = mode === 'oc' ? Math.max(SEA - 70, 8) : SEA - 30, base = mode === 'oc' ? SEA - 18 : SEA + 18;
      ctx.fillStyle = mode === 'oc' ? '#8c7155' : '#5a6b80'; ctx.beginPath(); ctx.moveTo(vx - 45, base); ctx.lineTo(vx - 6, peak); ctx.lineTo(vx + 6, peak); ctx.lineTo(vx + 45, base); ctx.fill();
      if (Math.sin(t * 4) > 0) { ctx.fillStyle = '#e76624'; ctx.beginPath(); ctx.arc(vx, peak - 6, 6, 0, 7); ctx.fill(); }
      // Benioff quakes
      [[tx + 20, SEA + 34], [tx + 70, SEA + 60], [tx + 120, SEA + 110], [tx + 160, SEA + 160], [tx + 195, SEA + 205]].forEach(([x, y], j) => { if (Math.sin(t * 2.3 + j * 1.9) > 0.6) { ctx.fillStyle = '#fbb315'; ctx.beginPath(); ctx.arc(x - 12, y - 16, 4, 0, 7); ctx.fill(); } });
      arrow(ctx, 60, SEA + 6, 70); label(ctx, 'palung', tx - 4, SEA + 2);
      label(ctx, mode === 'oc' ? 'busur vulkanik benua' : 'busur kepulauan vulkanik', vx + 110, Math.max(peak + 4, 14));
      label(ctx, 'air dilepas ±100 km → flux melting', vx + 30, 232, 'left');
      label(ctx, mode === 'oc' ? 'lempeng samudera' : 'samudera TUA (lebih padat)', 110, SEA + 56);
      label(ctx, mode === 'oc' ? 'lempeng benua' : 'samudera muda', W - 80, SEA + 80);
    }
    function loop(now) {
      if (!el.isConnected) return; const dt = last ? Math.min((now - last) / 1000, 0.05) : 0; last = now; if (playing) t += dt;
      const ctx = cv.ctx; ctx.clearRect(0, 0, W, H);
      if (mode === 'div') drawDiv(ctx, playing ? dt : 0); else if (mode === 'rift') drawRift(ctx); else if (mode === 'tf') drawTf(ctx); else drawCon(ctx);
      requestAnimationFrame(loop);
    }
    setMode(start === 'div' ? 'div' : 'oc'); requestAnimationFrame(loop);
  };

  /* ================= 4. ISOSTASI ================= */
  SIMS.isostasy = function (el, api) {
    const body = box(el, 'Isostasi (model Airy)', 'Ubah tinggi gunung & densitas, lihat akarnya');
    const ctl = h('div', { className: 'sim-ctl' });
    ctl.innerHTML = `<label>Tinggi gunung h: <b class="vh"></b> km <input type="range" min="0" max="9" step="0.5" value="5" class="ih"></label>
      <label>ρ kerak: <b class="vk"></b> g/cm³ <input type="range" min="2.6" max="3.0" step="0.05" value="2.7" class="ik"></label>
      <label>ρ mantel: <b class="vm"></b> g/cm³ <input type="range" min="3.1" max="3.5" step="0.05" value="3.3" class="im"></label>`;
    body.appendChild(ctl); const cv = canvas(body, 560, 280); const out = h('div', { className: 'sim-info' }); body.appendChild(out);
    const q = s => ctl.querySelector(s);
    function draw() {
      const hh = +q('.ih').value, rk = +q('.ik').value, rm = +q('.im').value; const root = hh * rk / (rm - rk);
      q('.vh').textContent = hh; q('.vk').textContent = rk.toFixed(2); q('.vm').textContent = rm.toFixed(2);
      const { ctx } = cv; ctx.clearRect(0, 0, 560, 280); const s = 3.2, y0 = 80, T = 35; // km->px
      ctx.fillStyle = '#7a3b25'; ctx.fillRect(0, y0 + T * s * 0.5, 560, 280);
      ctx.fillStyle = '#a3876a'; ctx.fillRect(0, y0, 560, T * s * 0.5);
      ctx.beginPath(); ctx.moveTo(200, y0); ctx.lineTo(280, y0 - hh * s * 2); ctx.lineTo(360, y0); ctx.lineTo(360, y0 + T * s * 0.5 + root * s * 0.5); ctx.lineTo(200, y0 + T * s * 0.5 + root * s * 0.5); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(380, y0 + T * s * 0.5); ctx.lineTo(380, y0 + T * s * 0.5 + root * s * 0.5); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = C.text; ctx.font = '12px system-ui'; ctx.textAlign = 'left'; ctx.fillText('akar ' + root.toFixed(1) + ' km', 388, y0 + T * s * 0.5 + root * s * 0.25 + 4);
      ctx.fillText('h = ' + hh + ' km', 290, y0 - hh * s * 2 - 6); ctx.fillText('kerak normal', 20, y0 + 20); ctx.fillText('mantel (astenosfer)', 20, 260);
      ctx.fillStyle = C.mute; ctx.fillText('(skala vertikal gunung dibesar-besarkan 4×, akar 0,5×)', 20, 20);
      out.innerHTML = `r = h·ρ<sub>k</sub>/(ρ<sub>m</sub>−ρ<sub>k</sub>) = ${hh}×${rk.toFixed(2)}/(${rm.toFixed(2)}−${rk.toFixed(2)}) = <b>${root.toFixed(1)} km</b>. Makin kecil beda densitas, makin dalam akarnya.`;
    }
    ctl.addEventListener('input', draw); draw();
    const ch = h('div', { className: 'sim-calc' }); body.appendChild(ch);
    function prob() { const hh = 2 + Math.floor(Math.random() * 6), rk = [2.7, 2.75, 2.8][Math.floor(Math.random() * 3)], rm = [3.2, 3.3, 3.35][Math.floor(Math.random() * 3)]; const r = hh * rk / (rm - rk);
      ch.innerHTML = `<b>🎯 Tantangan</b><p>Dataran tinggi ${hh} km, ρ<sub>kerak</sub> = ${rk}, ρ<sub>mantel</sub> = ${rm} g/cm³. Berapa kedalaman akarnya (km)?</p><div class="row"><input type="number" step="any" class="inp"><button class="btn small">Cek</button><button class="btn ghost small">Soal baru</button></div><div class="fb"></div>`;
      const [inp] = ch.getElementsByTagName('input'); const [b1, b2] = ch.getElementsByTagName('button'); const fb = ch.querySelector('.fb');
      b1.onclick = () => { const x = parseFloat(inp.value); if (isNaN(x)) return; const ok = Math.abs(x - r) / r < 0.03; fb.innerHTML = ok ? `<span class="ok">✔ Tepat: ${r.toFixed(1)} km</span>` : '<span class="bad">✘ Belum tepat. Cek pembaginya: (ρ<sub>m</sub> − ρ<sub>k</sub>).</span>'; if (ok) api.mission('m-iso'); };
      b2.onclick = prob; }
    prob();
  };
})();
