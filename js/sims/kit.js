/* Mesin simulasi umum yang dipakai chapter g02 dst.
   Konfigurasi didaftarkan di window.SIMCFG[id]; elemen: <div data-sim="lab|sort|order" data-cfg="id">.
   lab  : slider + mode + kanvas (opsional animasi/klik) + info + tantangan hitung/pilihan.
   sort : permainan klasifikasi (pilih kotak yang tepat untuk tiap kartu).
   order: susun urutan yang benar (proses, umur, lapisan). */
window.SIMS = window.SIMS || {}; window.SIMCFG = window.SIMCFG || {};
window.CONTENT = window.CONTENT || {}; window.BANK = window.BANK || {}; window.GUIDE = window.GUIDE || {}; window.OSKEXP = window.OSKEXP || {};
(function () {
  const C = { p: '#338ced', s: '#e76624', a: '#00a888', y: '#d28e05', ok: '#0aac23', warn: '#fbb315', bad: '#dc3c3d', text: '#e8ecf3', mute: '#9aa4b5', grid: '#2a3140', bg: '#0d1016',
    sea: '#14385c', rock: '#7a3b25', crust: '#a3876a', sky: '#10233d', sun: '#f5c542' };
  function h(tag, attrs, html) { const e = document.createElement(tag); Object.assign(e, attrs || {}); if (html != null) e.innerHTML = html; return e; }
  function box(el, title, sub) {
    el.classList.add('sim'); el.innerHTML = `<div class="sim-head"><span class="sim-badge">SIMULASI</span><b>${title}</b><span class="sim-sub">${sub || ''}</span></div><div class="sim-body"></div>`;
    return el.querySelector('.sim-body');
  }
  function canvas(el, w, hh) {
    const c = document.createElement('canvas'); const r = window.devicePixelRatio || 1;
    c.width = w * r; c.height = hh * r; c.style.width = '100%'; c.style.maxWidth = w + 'px'; c.style.aspectRatio = w + '/' + hh;
    const ctx = c.getContext('2d'); ctx.scale(r, r); el.appendChild(c); return { c, ctx, w, h: hh };
  }
  const fmt = (v, d) => { v = +v; if (!isFinite(v)) return "–"; if (d == null) d = Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : 2; const s = v.toFixed(d); return (/^-0(\.0*)?$/.test(s) ? s.slice(1) : s).replace(".", ","); };
  /* Alat gambar yang diberikan ke cfg.draw sebagai K */
  function kit(ctx) {
    const K = {
      C, fmt,
      text(s, x, y, o) { o = o || {}; ctx.font = (o.b ? '700 ' : '') + (o.size || 12) + 'px system-ui'; ctx.fillStyle = o.c || C.text; ctx.textAlign = o.al || 'center'; ctx.textBaseline = o.bl || 'alphabetic'; ctx.fillText(s, x, y); ctx.textBaseline = 'alphabetic'; },
      label(s, x, y, al) { ctx.font = '11px system-ui'; const w = ctx.measureText(s).width; const x0 = al === 'left' ? x : al === 'right' ? x - w : x - w / 2; ctx.fillStyle = '#0b0e13d0'; ctx.fillRect(x0 - 3, y - 11, w + 6, 15); ctx.fillStyle = C.text; ctx.textAlign = 'left'; ctx.fillText(s, x0, y); },
      line(x1, y1, x2, y2, c, w, dash) { ctx.strokeStyle = c || C.text; ctx.lineWidth = w || 1.5; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); },
      poly(pts, fill, stroke, w) { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); if (fill) { ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = w || 1.5; ctx.stroke(); } },
      circle(x, y, r, fill, stroke, w) { ctx.beginPath(); ctx.arc(x, y, Math.max(r, 0), 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = w || 1.5; ctx.stroke(); } },
      rect(x, y, w, hh, fill, stroke) { if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, hh); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, hh); } },
      arrow(x1, y1, x2, y2, c, w) { c = c || C.text; K.line(x1, y1, x2, y2, c, w || 2); const a = Math.atan2(y2 - y1, x2 - x1), L = 8; K.poly([[x2, y2], [x2 - L * Math.cos(a - 0.45), y2 - L * Math.sin(a - 0.45)], [x2 - L * Math.cos(a + 0.45), y2 - L * Math.sin(a + 0.45)]], c); },
      /* Grafik: K.plot({x,y,w,h, x0,x1,y0,y1, xl,yl, xt, yt}) → {X(v), Y(v), curve(f,c), pts(arr,c), dot(x,y,c), vline, hline} */
      plot(o) {
        const X = v => o.x + (v - o.x0) / (o.x1 - o.x0) * o.w, Y = v => o.y + o.h - (v - o.y0) / (o.y1 - o.y0) * o.h;
        ctx.strokeStyle = C.grid; ctx.lineWidth = 1; const nt = o.ny || 5, nx = o.nx || 5;
        for (let i = 0; i <= nt; i++) { const yy = o.y + o.h * i / nt; ctx.beginPath(); ctx.moveTo(o.x, yy); ctx.lineTo(o.x + o.w, yy); ctx.stroke();
          K.text(fmt(o.y1 - (o.y1 - o.y0) * i / nt, o.yd), o.x - 5, yy + 4, { al: 'right', c: C.mute, size: 10 }); }
        for (let i = 0; i <= nx; i++) { const xx = o.x + o.w * i / nx; K.text(fmt(o.x0 + (o.x1 - o.x0) * i / nx, o.xd), xx, o.y + o.h + 14, { c: C.mute, size: 10 }); }
        K.line(o.x, o.y + o.h, o.x + o.w, o.y + o.h, '#4a5568', 1);
        if (o.xl) K.text(o.xl, o.x + o.w / 2, o.y + o.h + 30, { c: C.mute, size: 11 });
        if (o.yl) { ctx.save(); ctx.translate(o.x - 38, o.y + o.h / 2); ctx.rotate(-Math.PI / 2); K.text(o.yl, 0, 0, { c: C.mute, size: 11 }); ctx.restore(); }
        const api = { X, Y,
          curve(f, c, w, n) { ctx.strokeStyle = c || C.p; ctx.lineWidth = w || 2; ctx.beginPath(); let st = false; n = n || 200;
            for (let i = 0; i <= n; i++) { const xv = o.x0 + (o.x1 - o.x0) * i / n, yv = f(xv); if (!isFinite(yv)) { st = false; continue; } const py = Math.max(o.y - 2, Math.min(o.y + o.h + 2, Y(yv))); st ? ctx.lineTo(X(xv), py) : ctx.moveTo(X(xv), py); st = true; } ctx.stroke(); },
          pts(arr, c, w) { ctx.strokeStyle = c || C.p; ctx.lineWidth = w || 2; ctx.beginPath(); arr.forEach(([a, b], i) => i ? ctx.lineTo(X(a), Y(b)) : ctx.moveTo(X(a), Y(b))); ctx.stroke(); },
          dot(a, b, c, r) { K.circle(X(a), Y(b), r || 5, c || C.warn, C.bg, 2); },
          vline(a, c, dash) { K.line(X(a), o.y, X(a), o.y + o.h, c || C.mute, 1, dash || [4, 4]); },
          hline(b, c, dash) { K.line(o.x, Y(b), o.x + o.w, Y(b), c || C.mute, 1, dash || [4, 4]); } };
        return api;
      }
    };
    return K;
  }

  /* ---------- tantangan (hitung atau pilihan ganda) ---------- */
  function challenge(body, gen, api, mid) {
    const box2 = h('div', { className: 'sim-calc' }); body.appendChild(box2);
    function nw() {
      const pr = gen(); const mc = !!pr.opts;
      box2.innerHTML = `<b>🎯 Tantangan</b><p>${pr.q}</p>` + (mc ? `<div class="seg">${pr.opts.map((o, i) => `<button class="chip" data-i="${i}">${o}</button>`).join('')}</div>` :
        `<div class="row"><input type="number" step="any" class="inp" placeholder="${pr.unit || 'jawaban'}"><button class="btn small ck">Cek</button></div>`) + `<div class="row"><button class="btn ghost small nx">Soal baru</button></div><div class="fb"></div>`;
      const fb = box2.querySelector('.fb');
      const done = ok => { fb.innerHTML = ok ? `<span class="ok">✔ Benar!</span> ${pr.sol || ''}` : `<span class="bad">✘ Belum tepat.</span> ${pr.hint || ''}`; if (ok && mid) api.mission(mid); };
      if (mc) box2.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const ok = +b.dataset.i === pr.ans; b.classList.add('on'); done(ok); if (!ok) fb.innerHTML += ` <span class="mute">Jawaban: ${pr.opts[pr.ans]}. ${pr.sol || ''}</span>`; });
      else box2.querySelector('.ck').onclick = () => { const x = parseFloat(String(box2.querySelector('input').value).replace(',', '.')); if (isNaN(x)) return; const tol = pr.tol == null ? 0.03 : pr.tol;
        done(Math.abs(x - pr.ans) <= Math.abs(pr.ans) * tol + (pr.abs || 0)); };
      box2.querySelector('.nx').onclick = nw;
    }
    nw();
  }

  /* ---------- LAB ---------- */
  SIMS.lab = function (el, api) {
    const cfg = SIMCFG[el.dataset.cfg]; if (!cfg) throw new Error('konfigurasi simulasi ' + el.dataset.cfg + ' tidak ada');
    const body = box(el, cfg.title, cfg.sub); const P = {}; const state = { t: 0, clicks: [], seen: new Set() };
    if (cfg.modes) { const seg = h('div', { className: 'seg' }); P.mode = cfg.modes[0][0];
      cfg.modes.forEach(([k, n]) => { const b = h('button', { className: 'chip' + (k === P.mode ? ' on' : '') }, n); b.onclick = () => { P.mode = k; seg.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === b)); state.seen.add(k); if (cfg.onMode) cfg.onMode(P, state); upd(); }; seg.appendChild(b); });
      state.seen.add(P.mode); body.appendChild(seg); }
    let playing = !!cfg.anim, bPlay;
    if (cfg.params && cfg.params.length) { const ctl = h('div', { className: 'sim-ctl' });
      cfg.params.forEach(p => { P[p.k] = p.v; const lb = h('label', {}, `${p.l}: <b></b> ${p.u || ''}<input type="range" min="${p.min}" max="${p.max}" step="${p.step}" value="${p.v}">`);
        const inp = lb.querySelector('input'), bv = lb.querySelector('b'); const show = () => bv.textContent = p.fmt ? p.fmt(P[p.k]) : fmt(P[p.k], p.d);
        inp.oninput = () => { P[p.k] = +inp.value; show(); upd(); }; show(); ctl.appendChild(lb); });
      body.appendChild(ctl); }
    if (cfg.anim) { bPlay = h('button', { className: 'btn small' }, '⏸ Jeda'); bPlay.onclick = () => { playing = !playing; bPlay.innerHTML = playing ? '⏸ Jeda' : '▶ Jalankan'; };
      const rs = h('button', { className: 'btn ghost small' }, '↺ Ulang'); rs.onclick = () => { state.t = 0; if (cfg.reset) cfg.reset(P, state); upd(); };
      const r = h('div', { className: 'row' }); r.append(bPlay, rs); body.appendChild(r); }
    const wrap = h('div', { className: cfg.side ? 'sim-row' : 'sim-col' }); body.appendChild(wrap);
    const W = cfg.w || 560, H = cfg.h || 300; const cv = canvas(wrap, W, H); const info = h('div', { className: 'sim-info' }); wrap.appendChild(info);
    const K = kit(cv.ctx);
    if (cfg.click) cv.c.addEventListener('click', e => { const b = cv.c.getBoundingClientRect(); cfg.click(P, (e.clientX - b.left) * W / b.width, (e.clientY - b.top) * H / b.height, state); upd(); });
    function upd() {
      cv.ctx.clearRect(0, 0, W, H); try { cfg.draw(cv.ctx, P, state, W, H, K); } catch (e) { console.error(e); }
      if (cfg.info) info.innerHTML = cfg.info(P, state);
      (cfg.missions || []).forEach(m => { if (m.when(P, state)) api.mission(m.id); });
    }
    if (cfg.init) cfg.init(P, state);
    upd();
    if (cfg.anim) { let last = null; const loop = now => { if (!el.isConnected) return; const dt = last ? Math.min((now - last) / 1000, 0.05) : 0; last = now; if (playing) { state.t += dt * (cfg.speed ? cfg.speed(P) : 1); if (cfg.step) cfg.step(P, state, dt); upd(); } requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
    if (cfg.challenge) challenge(body, cfg.challenge, api, cfg.challengeMission);
  };

  /* ---------- SORT ---------- */
  SIMS.sort = function (el, api) {
    const cfg = SIMCFG[el.dataset.cfg]; const body = box(el, cfg.title, cfg.sub || 'Pilih kelompok yang tepat untuk setiap kartu');
    let items, i, score;
    const stage = h('div'); body.appendChild(stage);
    function start() { items = (window.U ? U.shuffle(cfg.items.slice()) : cfg.items.slice()); i = 0; score = 0; next(); }
    function next() {
      if (i >= items.length) { const ok = score / items.length >= (cfg.pass || 0.8);
        stage.innerHTML = `<div class="sim-info"><b>Skor ${score}/${items.length}</b>. ${ok ? '🎉 Misi tercapai!' : 'Butuh ≥' + Math.round((cfg.pass || 0.8) * 100) + '% untuk menuntaskan misi.'}</div><button class="btn small">Main lagi</button>`;
        stage.querySelector('button').onclick = start; if (ok && cfg.mission) api.mission(cfg.mission); return; }
      const it = items[i];
      stage.innerHTML = `<div class="mute">Kartu ${i + 1}/${items.length} · skor ${score}</div><div class="sort-card">${it.t}</div><div class="seg sort-bins">${cfg.bins.map(b => `<button class="chip" data-b="${b.k}">${b.l}</button>`).join('')}</div><div class="fb"></div>`;
      stage.querySelectorAll('[data-b]').forEach(bt => bt.onclick = () => {
        const ok = bt.dataset.b === it.b; if (ok) score++;
        stage.querySelectorAll('[data-b]').forEach(x => { x.disabled = true; if (x.dataset.b === it.b) x.classList.add('on'); });
        stage.querySelector('.fb').innerHTML = `<div class="sim-info">${ok ? '<span class="ok">✔ Tepat.</span>' : `<span class="bad">✘ Seharusnya: ${cfg.bins.find(b => b.k === it.b).l}.</span>`} ${it.why || ''}</div><button class="btn small">Lanjut →</button>`;
        stage.querySelector('.fb button').onclick = () => { i++; next(); };
      });
    }
    start();
  };

  /* ---------- ORDER ---------- */
  SIMS.order = function (el, api) {
    const cfg = SIMCFG[el.dataset.cfg]; const body = box(el, cfg.title, cfg.sub || 'Susun urutan dengan tombol ▲▼, lalu periksa');
    const lst = h('ol', { className: 'order-list' }); const fb = h('div'); const bar = h('div', { className: 'row' });
    const bc = h('button', { className: 'btn small' }, 'Periksa urutan'), bs = h('button', { className: 'btn ghost small' }, 'Acak lagi'); bar.append(bc, bs);
    if (cfg.prompt) body.appendChild(h('p', { className: 'mute' }, cfg.prompt)); body.append(lst, bar, fb);
    let cur;
    function shuffle() { do { cur = (window.U ? U.shuffle(cfg.items.map((_, i) => i)) : cfg.items.map((_, i) => i).reverse()); } while (cur.every((v, i) => v === i)); fb.innerHTML = ''; render(); }
    function render(mark) {
      lst.innerHTML = cur.map((k, i) => `<li class="${mark ? (k === i ? 'ok' : 'bad') : ''}"><span>${cfg.items[k].t}</span><span class="ob"><button class="chip" data-u="${i}" ${i ? '' : 'disabled'}>▲</button><button class="chip" data-d="${i}" ${i < cur.length - 1 ? '' : 'disabled'}>▼</button></span></li>`).join('');
      lst.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { const i = +b.dataset.u; [cur[i - 1], cur[i]] = [cur[i], cur[i - 1]]; render(); });
      lst.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const i = +b.dataset.d; [cur[i + 1], cur[i]] = [cur[i], cur[i + 1]]; render(); });
    }
    bc.onclick = () => { const n = cur.filter((k, i) => k === i).length; render(true);
      fb.innerHTML = `<div class="sim-info">${n === cur.length ? '<span class="ok">✔ Urutan benar semua!</span> ' + (cfg.done || '') : `<span class="bad">${n}/${cur.length} posisi benar.</span> Yang merah masih salah tempat.`}</div>`;
      if (n === cur.length && cfg.mission) api.mission(cfg.mission); };
    bs.onclick = shuffle; shuffle();
  };
  SIMS._kit = { C, h, box, canvas, kit, fmt, challenge };
})();
