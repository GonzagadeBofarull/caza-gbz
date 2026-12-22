/* CAZA GBZ · escenas 3D interactivas (motor GL3D de paneles en WebGL2).
   armada     – línea de puestos en montería, sector de tiro y regla de los 30°
   tiradero   – vista desde el puesto: distancia, vecinos, viso y viento
   trayectoria– alcance de perdigón, bala de escopeta y rifle según el ángulo; rebotes
   anatomia   – zona vital de ciervo y jabalí según el ángulo en que se presenta la res
   Sin WebGL2 se muestra el esquema equivalente. Los símbolos no están a escala. */
(function (C) {
  'use strict';
  const U = C.util;
  const W = 1200, H = 700;
  const DEG = Math.PI / 180;
  const active = [];
  const hasGL = (function () { try { return !!document.createElement('canvas').getContext('webgl2'); } catch (e) { return false; } })();

  // ---------- utilidades ----------
  const cnv = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; if (draw) draw(c.getContext('2d'), w, h); return c; };
  const orbit = (t, yaw, pitch, d) => [t[0] + d * Math.cos(pitch) * Math.sin(yaw), t[1] + d * Math.sin(pitch), t[2] + d * Math.cos(pitch) * Math.cos(yaw)];
  const face = (p, e) => [0, Math.atan2(e[0] - p[0], e[2] - p[2]), 0];
  function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function silPaths(key) {
    const src = (C.diagrams.sil || {})[key] || ''; const out = [];
    src.replace(/<path d="([^"]+)"([^>]*)\/>/g, (m, d, attrs) => {
      const g = n => { const r = new RegExp(n + '="([^"]+)"').exec(attrs); return r ? r[1] : null; };
      out.push({ d, fill: g('fill'), stroke: g('stroke'), sw: +(g('stroke-width') || 0) });
    });
    return out;
  }
  function drawSil(g, key, x, y, s, flip, color) {
    g.save(); g.translate(x, y); g.scale(flip ? -s : s, s);
    silPaths(key).forEach(p => {
      const path = new Path2D(p.d);
      if (p.fill && p.fill !== 'none') { g.fillStyle = color || p.fill; g.fill(path); }
      if (p.stroke) { g.strokeStyle = color || p.stroke; g.lineWidth = p.sw; g.lineCap = 'round'; g.stroke(path); }
    });
    g.restore();
  }
  function personTex(num, sel) {
    return cnv(128, 192, (g) => {
      g.fillStyle = sel ? '#e8641c' : '#f08a3c'; g.beginPath(); g.arc(64, 40, 22, 0, 7); g.fill();
      g.fillStyle = sel ? '#e8641c' : '#f08a3c'; g.beginPath(); g.moveTo(30, 70); g.lineTo(98, 70); g.lineTo(90, 150); g.lineTo(38, 150); g.closePath(); g.fill();
      g.fillStyle = '#3b3b3b'; g.fillRect(40, 150, 18, 40); g.fillRect(70, 150, 18, 40);
      g.fillStyle = '#fffdf8'; g.strokeStyle = '#1f2a1c'; g.lineWidth = 4; g.beginPath(); g.roundRect ? g.roundRect(34, 88, 60, 44, 8) : g.rect(34, 88, 60, 44); g.fill(); g.stroke();
      g.fillStyle = '#1f2a1c'; g.font = 'bold 34px system-ui'; g.textAlign = 'center'; g.fillText(String(num), 64, 122);
    });
  }
  function treeTex(seed) {
    const r = rng(seed);
    return cnv(128, 128, (g) => {
      g.fillStyle = '#5b4a3a'; g.fillRect(58, 80, 12, 48);
      for (let i = 0; i < 9; i++) { g.fillStyle = ['#3f5a32', '#4e6b3a', '#5f7a45'][i % 3]; g.beginPath(); g.arc(30 + r() * 68, 28 + r() * 48, 20 + r() * 14, 0, 7); g.fill(); }
    });
  }
  function shell(title, help) {
    const root = U.el(`<div class="scene"><div class="scene-head"><b>${U.esc(title)}</b><span class="tiny">Escena 3D interactiva · arrastra para girar · símbolos no a escala</span></div>
      <div class="stage"><div class="lbls"></div><div class="hint">${U.esc(help || '')}</div></div><div class="ctrl"></div><div class="scene-info" aria-live="polite"></div></div>`);
    return { root, stage: root.querySelector('.stage'), lbls: root.querySelector('.lbls'), ctrl: root.querySelector('.ctrl'), info: root.querySelector('.scene-info') };
  }
  function setInfo(sh, html, kind) { sh.info.innerHTML = html; sh.info.className = 'scene-info' + (kind ? ' ' + kind : ''); }
  function seg(sh, label, opts, val, on) {
    const wrap = U.el(`<div><div class="small muted" style="margin-bottom:4px">${U.esc(label)}</div><div class="seg"></div></div>`);
    const box = wrap.querySelector('.seg');
    opts.forEach(([v, t]) => { const b = U.el(`<button type="button">${U.esc(t)}</button>`); if (v === val) b.classList.add('on'); b.onclick = () => { box.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on'); on(v); }; box.appendChild(b); });
    sh.ctrl.appendChild(wrap); return wrap;
  }
  function slider(sh, label, min, max, val, step, on) {
    const l = U.el(`<label><span>${U.esc(label)}</span><input type="range" min="${min}" max="${max}" step="${step || 1}" value="${val}"><output class="small" style="min-width:48px"></output></label>`);
    const inp = l.querySelector('input'), out = l.querySelector('output');
    const upd = () => { out.textContent = inp.value + (label.includes('ángulo') || label.includes('Giro') || label.includes('Elevación') || label.includes('Mirar') ? '°' : ''); on(+inp.value); };
    inp.oninput = upd; out.textContent = inp.value + ''; sh.ctrl.appendChild(l); return inp;
  }
  function makeStage(sh) {
    const S3 = GL3D.create(W, H);
    sh.stage.insertBefore(S3.canvas, sh.stage.firstChild);
    active.push(S3);
    let pending = false, drawFn = null;
    const req = () => { if (pending) return; pending = true; requestAnimationFrame(() => { pending = false; drawFn && drawFn(); }); };
    return { S3, setDraw(f) { drawFn = f; req(); }, req };
  }
  function labels(sh, S3, opts, items) {
    const fwd = (() => { const d = [opts.target[0] - opts.eye[0], opts.target[1] - opts.eye[1], opts.target[2] - opts.eye[2]]; return d; })();
    sh.lbls.innerHTML = items.map(it => {
      const v = [it.p[0] - opts.eye[0], it.p[1] - opts.eye[1], it.p[2] - opts.eye[2]];
      if (v[0] * fwd[0] + v[1] * fwd[1] + v[2] * fwd[2] <= 0) return '';
      const [x, y] = S3.project(it.p, opts);
      if (x < -50 || x > W + 50 || y < -50 || y > H + 50) return '';
      return `<span class="lbl ${it.c || ''}" style="left:${(x / W * 100).toFixed(2)}%;top:${(y / H * 100).toFixed(2)}%">${U.esc(it.t)}</span>`;
    }).join('');
  }
  function dragYaw(canvas, get, set) {
    let x0 = null, y0 = 0;
    canvas.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = get(); canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => { if (x0 === null) return; set(y0 - (e.clientX - x0) * 0.4); });
    const end = () => { x0 = null; };
    canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
  }

  // ---------- 1. ARMADA DE MONTERÍA ----------
  function armada(sh) {
    const { S3, setDraw, req } = makeStage(sh);
    const GX = 600, GZ = 400, PX = 2; // metros y píxeles por metro
    const xs = [-200, -100, 0, 100, 200];
    const r = rng(7);
    const base = cnv(GX * PX, GZ * PX, (g, w, h) => {
      g.fillStyle = '#cdc59c'; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(120,100,60,.25)'; g.lineWidth = 2;
      for (let i = 0; i < 8; i++) { g.beginPath(); for (let x = 0; x <= w; x += 20) { const y = h * 0.55 + i * 45 + Math.sin(x / 140 + i) * 18; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
      g.fillStyle = '#5f7a45'; g.fillRect(0, 0, w, (200 - 12) * PX);
      for (let i = 0; i < 1400; i++) { g.fillStyle = ['#3f5a32', '#4e6b3a', '#6d8a50', '#556f3e'][i % 4]; g.beginPath(); g.arc(r() * w, r() * (188 * PX), 4 + r() * 10, 0, 7); g.fill(); }
      g.fillStyle = '#ddd3b0'; g.fillRect(0, (200 - 12) * PX, w, 24 * PX);
      g.fillStyle = 'rgba(255,255,255,.55)'; g.font = 'bold 60px system-ui'; g.textAlign = 'center'; g.fillText('MANCHA QUE SE BATE', w / 2, 120);
      g.fillStyle = 'rgba(31,42,28,.55)'; g.font = 'bold 26px system-ui'; g.fillText('Cortadero: línea de puestos', w / 2, 200 * PX + 34);
    });
    const groundCv = cnv(GX * PX, GZ * PX);
    const groundTex = S3.texture(groundCv);
    const ground = { tex: groundTex, w: GX, h: GZ, pos: [0, 0, 0], rot: [-Math.PI / 2, 0, 0] };
    const trees = [];
    const r2 = rng(11);
    for (let i = 0; i < 46; i++) { const t = S3.texture(treeTex(i + 3)); trees.push({ tex: t, w: 16, h: 16, pos: [-280 + r2() * 560, 8, -190 + r2() * 165], rot: [0, 0, 0] }); }
    for (let i = 0; i < 10; i++) { const t = S3.texture(treeTex(i + 90)); trees.push({ tex: t, w: 14, h: 14, pos: [-280 + r2() * 560, 7, 40 + r2() * 150], rot: [0, 0, 0] }); }
    const ptex = xs.map((x, i) => [S3.texture(personTex(i + 1, false)), S3.texture(personTex(i + 1, true))]);
    const deerTex = S3.texture(cnv(340, 200, g => drawSil(g, 'ciervo', 0, 0, 1, false)));
    const deerTexL = S3.texture(cnv(340, 200, g => drawSil(g, 'ciervo', 340, 0, 1, true)));
    const st = { sel: 2, front: false, yaw: 0, pitch: 38, deer: null, answered: false };

    function paintGround() {
      const g = groundCv.getContext('2d'); g.clearRect(0, 0, groundCv.width, groundCv.height); g.drawImage(base, 0, 0);
      const cx = (xs[st.sel] + GX / 2) * PX, cy = (GZ / 2) * PX, rad = 150 * PX;
      const wedge = (a1, a2, col) => { g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, rad, a1 * DEG, a2 * DEG); g.closePath(); g.fillStyle = col; g.fill(); };
      wedge(30, 150, 'rgba(46,125,50,.45)');
      wedge(-30, 30, 'rgba(163,58,42,.55)'); wedge(150, 210, 'rgba(163,58,42,.55)');
      wedge(210, 330, st.front ? 'rgba(46,125,50,.35)' : 'rgba(80,80,80,.35)');
      g.setLineDash([16, 12]); g.strokeStyle = '#b7862b'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, cy); g.lineTo(groundCv.width, cy); g.stroke(); g.setLineDash([]);
      groundTex.update();
    }
    function verdict(d) {
      const ang = ((Math.atan2(d.z, d.x - xs[st.sel]) / DEG) + 360) % 360; // 0 = este, 90 = sur (atrás)
      const nearLine = ang < 30 || ang > 330 || (ang > 150 && ang < 210);
      const rear = ang >= 30 && ang <= 150;
      const front = ang >= 210 && ang <= 330;
      if (nearLine) return { ok: false, why: 'La res está a menos de 30° de la línea que te une con tu vecino: la bala o un rebote pueden alcanzar su puesto.' };
      if (front && !st.front) return { ok: false, why: 'Está en la mancha que se bate: hay batidores y perros. No se tira hacia la zona batida salvo que el postor lo haya autorizado con los batidores desenfilados.' };
      if (rear) return { ok: true, why: 'Res pasada, en tu sector de atrás y lejos de la línea de puestos: disparo correcto si la identificas y tienes tierra detrás.' };
      return { ok: true, why: 'Al frente con tiro autorizado (batidores desenfilados) y fuera de los 30°: correcto, siempre que identifiques la res y el fondo.' };
    }
    function newDeer() {
      const a = Math.random() * 360, dist = 45 + Math.random() * 95;
      const x = U.clamp(xs[st.sel] + Math.cos(a * DEG) * dist, -280, 280), z = U.clamp(Math.sin(a * DEG) * dist, -180, 180);
      st.deer = { x, z, left: Math.random() < 0.5 }; st.answered = false;
      setInfo(sh, '<b>Lance:</b> entra una res. ¿Disparas desde el puesto ' + (st.sel + 1) + '? Usa los botones de abajo.');
      req();
    }
    function answer(shoot) {
      if (!st.deer) { newDeer(); return; }
      const v = verdict(st.deer); st.answered = true;
      const right = shoot === v.ok;
      setInfo(sh, (right ? '<b>Bien decidido.</b> ' : '<b>Error de criterio.</b> ') + (v.ok ? 'Se podía disparar. ' : 'No se debía disparar. ') + v.why, right ? 'good' : 'bad');
      req();
    }
    seg(sh, 'Tu puesto', xs.map((x, i) => [i, 'Puesto ' + (i + 1)]), st.sel, v => { st.sel = v; st.deer = null; paintGround(); setInfo(sh, 'Has cambiado de puesto. Pulsa «Nuevo lance».'); req(); });
    const ck = U.el('<label><input type="checkbox"> Batidores desenfilados: el postor autoriza tirar al frente</label>');
    ck.querySelector('input').onchange = e => { st.front = e.target.checked; paintGround(); req(); };
    sh.ctrl.appendChild(ck);
    const yawIn = slider(sh, 'Giro de la vista', -180, 180, 0, 1, v => { st.yaw = v; req(); });
    slider(sh, 'Altura de la vista (ángulo)', 12, 80, st.pitch, 1, v => { st.pitch = v; req(); });
    const btns = U.el('<div class="row"><button class="btn" type="button">Nuevo lance</button><button class="btn primary" type="button">Disparo</button><button class="btn" type="button">No disparo</button></div>');
    const [bn, bs, bns] = btns.querySelectorAll('button'); bn.onclick = newDeer; bs.onclick = () => answer(true); bns.onclick = () => answer(false);
    sh.ctrl.appendChild(btns);
    dragYaw(S3.canvas, () => st.yaw, v => { st.yaw = ((v + 540) % 360) - 180; yawIn.value = Math.round(st.yaw); yawIn.nextElementSibling.textContent = Math.round(st.yaw) + '°'; req(); });
    paintGround();
    setInfo(sh, 'Verde: tu sector de tiro (atrás, a res pasada). Rojo: 30° a cada lado de la línea de puestos. Gris: la mancha que se bate. Pulsa «Nuevo lance» y decide.');
    setDraw(() => {
      const target = [0, 0, 20];
      const eye = orbit(target, st.yaw * DEG, st.pitch * DEG, 560);
      const opts = { eye, target, fov: 40, fog: { near: 500, far: 1400, color: [0.9, 0.92, 0.88] }, ground: [ground] };
      const panels = trees.map(t => Object.assign(t, { rot: face(t.pos, eye) }));
      xs.forEach((x, i) => { const p = [x, 10, 0]; panels.push({ tex: ptex[i][i === st.sel ? 1 : 0], w: 13, h: 20, pos: p, rot: face(p, eye), bias: 5 }); });
      const lbl = [{ p: [xs[st.sel], 24, 0], t: 'Tu puesto', c: 'g' }];
      if (st.deer) {
        const p = [st.deer.x, 7, st.deer.z];
        panels.push({ tex: st.deer.left ? deerTexL : deerTex, w: 22, h: 13, pos: p, rot: face(p, eye), bias: 3 });
        const v = verdict(st.deer);
        lbl.push({ p: [st.deer.x, 18, st.deer.z], t: st.answered ? (v.ok ? 'Se podía' : 'No se debía') : '¿Disparas?', c: st.answered ? (v.ok ? 'g' : 'r') : '' });
      }
      S3.render(panels, opts); labels(sh, S3, opts, lbl);
    });
  }

  // ---------- 2. TIRADERO DESDE EL PUESTO ----------
  function tiradero(sh) {
    const { S3, setDraw, req } = makeStage(sh);
    const hillTop = x => 70 + 25 * Math.sin(x / 160) + 12 * Math.sin(x / 47);
    const groundCv = cnv(1024, 1024, (g, w, h) => {
      g.fillStyle = '#b9b48a'; g.fillRect(0, 0, w, h);
      const r = rng(3); for (let i = 0; i < 2600; i++) { g.fillStyle = ['#a7a37a', '#c6bf95', '#8f9a64', '#6d8a50'][i % 4]; g.fillRect(r() * w, r() * h, 3 + r() * 5, 2 + r() * 3); }
      // cortadero entre z=-60 y z=-100 (el suelo cubre z de -1500 a +100 => 1600 m, 0.64 px/m)
      const zpx = z => (z + 1500) * 1024 / 1600;
      g.fillStyle = '#ddd3b0'; g.fillRect(0, zpx(-100), w, zpx(-60) - zpx(-100));
    });
    const ground = { tex: S3.texture(groundCv), w: 1600, h: 1600, pos: [0, 0, -700], rot: [-Math.PI / 2, 0, 0] };
    const ladera = S3.texture(cnv(1400, 260, (g, w, h) => {
      g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 10) g.lineTo(x, h - (hillTop((x / w - 0.5) * 1400) + 10)); g.lineTo(w, h); g.closePath();
      g.fillStyle = '#6d8a50'; g.fill();
      const r = rng(5); g.save(); g.clip(); for (let i = 0; i < 900; i++) { g.fillStyle = ['#3f5a32', '#4e6b3a', '#5f7a45'][i % 3]; g.beginPath(); g.arc(r() * w, r() * h, 3 + r() * 7, 0, 7); g.fill(); } g.restore();
    }));
    const lejos = S3.texture(cnv(1600, 200, (g, w, h) => { g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 10) g.lineTo(x, h * 0.55 - 40 * Math.sin(x / 210) - 20 * Math.sin(x / 90)); g.lineTo(w, h); g.closePath(); g.fillStyle = '#9fae9a'; g.fill(); }));
    const monteCerca = S3.texture(cnv(1000, 80, (g, w, h) => { const r = rng(9); for (let i = 0; i < 260; i++) { g.fillStyle = ['#3f5a32', '#4e6b3a', '#5f7a45'][i % 3]; g.beginPath(); g.arc(r() * w, h - r() * 40, 8 + r() * 16, 0, 7); g.fill(); } }));
    // res con contorno claro para que se distinga sobre el monte oscuro
    const halo = (flip) => cnv(360, 220, g => {
      for (let a = 0; a < 16; a++) { const dx = Math.cos(a / 16 * Math.PI * 2) * 7, dy = Math.sin(a / 16 * Math.PI * 2) * 7; drawSil(g, 'ciervo', (flip ? 350 : 10) + dx, 10 + dy, 1, flip, '#f4ecd6'); }
      drawSil(g, 'ciervo', flip ? 350 : 10, 10, 1, flip, '#6b4a2c');
    });
    const deerR = S3.texture(halo(false));
    const deerL = S3.texture(halo(true));
    const vecinos = [S3.texture(personTex(3, false)), S3.texture(personTex(5, false))];
    const nb = [[-110, -77], [110, -77]]; // vecinos a unos 55° a cada lado, en la misma línea de puestos
    const st = { t: 0.15, yaw: 0, wind: 'cara' };
    // recorrido de la res
    function deerAt(t) {
      const pts = [[-150, 0, -82], [30, 0, -84], [100, 0, -40], [60, 0, -240], [40, null, -244]];
      const segs = [0, 0.35, 0.55, 0.8, 1];
      let i = 0; while (i < 3 && t > segs[i + 1]) i++;
      const k = (t - segs[i]) / (segs[i + 1] - segs[i]);
      const a = pts[i], b = pts[i + 1];
      const x = a[0] + (b[0] - a[0]) * k, z = a[2] + (b[2] - a[2]) * k;
      let y = 0;
      if (i === 2) y = 0 + k * 35; else if (i === 3) y = 35 + (hillTop(x) - 35) * k;
      return { x, y, z, left: b[0] < a[0], phase: i };
    }
    function verdict(d) {
      const dist = Math.hypot(d.x, d.z);
      for (const [nx, nz] of nb) {
        const a1 = Math.atan2(nz, nx), a2 = Math.atan2(d.z, d.x);
        let df = Math.abs(a1 - a2) / DEG; if (df > 180) df = 360 - df;
        if (df < 30) return { ok: false, dist, why: 'Está a menos de 30° de la línea hacia tu vecino (' + Math.round(df) + '°). No se tira.' };
      }
      if (d.phase === 3 && d.y > hillTop(d.x) - 6) return { ok: false, dist, why: 'Está en el viso, recortada contra el cielo: si fallas o atraviesas, la bala no tiene tierra detrás. Prohibido.' };
      if (dist > 200) return { ok: false, dist, warn: true, why: 'A más de 200 m y moviéndose: disparo poco ético salvo tirador muy experto y apoyado. Mejor no.' };
      return { ok: true, dist, why: 'Dentro de tu tiradero, con tierra detrás y lejos de los vecinos. Disparo correcto si la has identificado.' };
    }
    slider(sh, 'Recorrido de la res', 0, 100, st.t * 100, 1, v => { st.t = v / 100; req(); });
    const yawIn = slider(sh, 'Mirar a izquierda o derecha (ángulo)', -75, 75, 0, 1, v => { st.yaw = v; req(); });
    seg(sh, 'Viento', [['cara', 'De cara'], ['espalda', 'De espaldas'], ['izq', 'De la izquierda'], ['der', 'De la derecha']], st.wind, v => { st.wind = v; req(); });
    dragYaw(S3.canvas, () => st.yaw, v => { st.yaw = U.clamp(v, -75, 75); yawIn.value = Math.round(st.yaw); yawIn.nextElementSibling.textContent = Math.round(st.yaw) + '°'; req(); });
    const windTxt = { cara: 'Viento de cara: te favorece, la caza no te ventea.', espalda: 'Viento de espaldas: tu olor va hacia el tiradero. Las reses te ventearán y cambiarán la salida.', izq: 'Viento cruzado de izquierda: lo que entre por la derecha te ventea antes.', der: 'Viento cruzado de derecha: lo que entre por la izquierda te ventea antes.' };
    setDraw(() => {
      const eye = [0, 1.7, 0];
      const target = [Math.sin(st.yaw * DEG) * 100, 1.2 + 6, -Math.cos(st.yaw * DEG) * 100];
      const opts = { eye, target, fov: 60, near: 0.5, far: 6000, fog: { near: 300, far: 1500, color: [0.86, 0.9, 0.9] }, ground: [ground] };
      const d = deerAt(st.t);
      const panels = [
        { tex: lejos, w: 2600, h: 330, pos: [0, 130, -1300], rot: [0, 0, 0] },
        { tex: ladera, w: 1400, h: 260, pos: [0, 130 - 10, -250], rot: [0, 0, 0] },
        { tex: monteCerca, w: 1400, h: 48, pos: [0, 20, -112], rot: [0, 0, 0] }
      ];
      // símbolos ampliados (no a escala) para que se distingan a 100–250 m
      nb.forEach(([x, z], i) => { const p = [x, 5.2, z]; panels.push({ tex: vecinos[i], w: 7, h: 10.5, pos: p, rot: face(p, eye), bias: 150 }); });
      const dp = [d.x, d.y + 3.6, d.z];
      panels.push({ tex: d.left ? deerL : deerR, w: 12, h: 7.3, pos: dp, rot: face(dp, eye), bias: 400 }); // siempre por delante de los paneles de monte y ladera
      S3.render(panels, opts);
      const v = verdict(d);
      labels(sh, S3, opts, [{ p: [d.x, d.y + 9, d.z], t: Math.round(v.dist) + ' m', c: v.ok ? 'g' : 'r' }, { p: [nb[0][0], 13, nb[0][1]], t: 'Vecino' }, { p: [nb[1][0], 13, nb[1][1]], t: 'Vecino' }]);
      setInfo(sh, '<b>' + (v.ok ? 'Puedes disparar.' : v.warn ? 'Mejor no.' : 'No dispares.') + '</b> ' + v.why + '<br><span class="small">' + windTxt[st.wind] + '</span>', v.ok ? 'good' : 'bad');
    });
  }

  // ---------- 3. TRAYECTORIA Y REBOTE ----------
  function trayectoria(sh) {
    const { S3, setDraw, req } = makeStage(sh);
    const P = { p25: { n: 'Perdigón 2,5 mm', max: 250, r0: 70, col: '#b7862b' }, p35: { n: 'Perdigón 3,5 mm', max: 350, r0: 80, col: '#b7862b' }, slug: { n: 'Bala de escopeta', max: 1500, r0: 150, col: '#4e6b3a' }, rifle: { n: 'Rifle .308 Win', max: 4500, r0: 400, col: '#a33a2a' } };
    const st = { p: 'rifle', ang: 3, yaw: 0, reb: false };
    const L = 5400, HH = 1800, TPX = 1800, TPY = 600;
    const range = (k, a) => { const pr = P[k]; const f = a <= 32 ? Math.sqrt(Math.sin(Math.PI / 2 * a / 32)) : Math.cos(Math.PI / 2 * (a - 32) / 58); return Math.max(pr.r0, pr.max * f); };
    const groundCv = cnv(1800, 400, (g, w, h) => {
      g.fillStyle = '#c9c39a'; g.fillRect(0, 0, w, h);
      const r = rng(4); for (let i = 0; i < 1500; i++) { g.fillStyle = ['#b7b088', '#8f9a64', '#d8d0a8'][i % 3]; g.fillRect(r() * w, r() * h, 4, 3); }
      g.fillStyle = '#1f2a1c'; g.font = 'bold 22px system-ui'; g.textAlign = 'center';
      for (let m = 0; m <= 5000; m += 500) { const x = (m + 200) / L * w; g.fillRect(x - 1, 0, 3, h); g.fillText(m >= 1000 ? (m / 1000).toLocaleString('es-ES') + ' km' : m + ' m', x, h / 2); }
    });
    const ground = { tex: S3.texture(groundCv), w: L, h: 1200, pos: [L / 2 - 200, 0, 0], rot: [-Math.PI / 2, 0, 0] };
    const trajCv = cnv(TPX, TPY), trajTex = S3.texture(trajCv);
    const tx = m => (m + 200) / L * TPX, ty = y => TPY - y / HH * TPY;
    function paint() {
      const g = trajCv.getContext('2d'); g.clearRect(0, 0, TPX, TPY);
      const pr = P[st.p], R = range(st.p, st.ang);
      // curva fantasma con el alcance máximo
      const curve = (Rr, a, col, dash, w) => {
        const xa = 0.6 * Rr, Ha = Rr * Math.tan(a * DEG) * 0.32 + 1.5;
        g.beginPath(); for (let i = 0; i <= 80; i++) { const x = Rr * i / 80; const y = x <= xa ? Ha * (1 - Math.pow((xa - x) / xa, 2)) : Ha * (1 - Math.pow((x - xa) / (Rr - xa), 2)); i ? g.lineTo(tx(x), ty(Math.max(0, y) + 1.5 * (1 - i / 80))) : g.moveTo(tx(0), ty(1.5)); }
        g.setLineDash(dash || []); g.strokeStyle = col; g.lineWidth = w || 5; g.stroke(); g.setLineDash([]);
      };
      curve(pr.max, 32, 'rgba(31,42,28,.25)', [14, 10], 3);
      if (st.reb) {
        const hit = Math.min(R, 120 + st.ang * 20);
        g.strokeStyle = pr.col; g.lineWidth = 5; g.beginPath(); g.moveTo(tx(0), ty(1.5)); g.lineTo(tx(hit), ty(0)); g.stroke();
        g.setLineDash([12, 10]); g.strokeStyle = '#a33a2a'; g.lineWidth = 3;
        [[0.25, 160], [0.45, 420], [0.7, 260]].forEach(([fr, up]) => { g.beginPath(); g.moveTo(tx(hit), ty(0)); g.quadraticCurveTo(tx(hit + pr.max * fr * 0.4), ty(up), tx(hit + pr.max * fr), ty(0)); g.stroke(); });
        g.setLineDash([]);
      } else curve(R, st.ang, pr.col, null, 6);
      trajTex.update();
    }
    seg(sh, 'Proyectil', Object.keys(P).map(k => [k, P[k].n]), st.p, v => { st.p = v; paint(); req(); });
    slider(sh, 'Elevación del cañón (ángulo)', 0, 45, st.ang, 1, v => { st.ang = v; paint(); req(); });
    const yawIn = slider(sh, 'Giro de la vista', -70, 70, 0, 1, v => { st.yaw = v; req(); });
    const ck = U.el('<label><input type="checkbox"> Mostrar rebote en disparo rasante (piedra, agua, suelo helado)</label>');
    ck.querySelector('input').onchange = e => { st.reb = e.target.checked; paint(); req(); };
    sh.ctrl.appendChild(ck);
    dragYaw(S3.canvas, () => st.yaw, v => { st.yaw = U.clamp(v, -70, 70); yawIn.value = Math.round(st.yaw); yawIn.nextElementSibling.textContent = Math.round(st.yaw) + '°'; req(); });
    const marks = [[300, 'Camino 300 m'], [1200, 'Cortijo 1,2 km'], [4000, 'Pueblo 4 km']];
    const pole = S3.texture(cnv(32, 256, g => { g.fillStyle = '#1f2a1c'; g.fillRect(12, 0, 8, 256); g.fillStyle = '#e8641c'; g.fillRect(0, 0, 32, 40); }));
    paint();
    setDraw(() => {
      const target = [2000, 300, 0];
      const eye = orbit(target, st.yaw * DEG, 6 * DEG, 4700);
      const opts = { eye, target, fov: 40, ground: [ground] };
      const panels = [{ tex: trajTex, w: L, h: HH, pos: [L / 2 - 200, HH / 2, 0], rot: [0, 0, 0], bias: 0 }];
      marks.forEach(([m]) => panels.push({ tex: pole, w: 40, h: 320, pos: [m, 160, 0], rot: face([m, 160, 0], eye), bias: 10 }));
      S3.render(panels, opts);
      const R = st.reb ? null : range(st.p, st.ang), pr = P[st.p];
      labels(sh, S3, opts, [{ p: [0, 60, 0], t: 'Tirador' }].concat(marks.map(([m, t]) => ({ p: [m, 340, 0], t, c: (R && m <= R) || (st.reb && m <= pr.max) ? 'r' : '' }))));
      if (st.reb) setInfo(sh, '<b>Rebote:</b> con ángulos rasantes la bala o el perdigón pueden rebotar en piedras, agua o suelo helado y salir en cualquier dirección, a menudo con mucha energía. Por eso nunca se dispara rasante sin un fondo de tierra blanda que lo detenga.', 'bad');
      else setInfo(sh, '<b>' + pr.n + ' a ' + st.ang + '°:</b> llega a unos ' + U.num(Math.round(R / 10) * 10) + ' m. Su alcance máximo ronda los ' + U.num(pr.max) + ' m, con unos 30–35° de elevación. Los puntos en rojo estarían a su alcance.<br><span class="small">Esquema didáctico con valores aproximados: el alcance real depende del calibre, la carga, la punta y la altitud.</span>', R > 1000 ? 'bad' : '');
    });
  }

  // ---------- 4. ANATOMÍA Y COLOCACIÓN DEL DISPARO ----------
  function anatomia(sh) {
    const { S3, setDraw, req } = makeStage(sh);
    const SP = {
      ciervo: { key: 'ciervo', vital: [214, 118], chest: 200, w: 2.2, col: '#4e6b3a', bodyY: [82, 134], depth: 0.42 },
      jabali: { key: 'jabali', vital: [222, 124], chest: 214, w: 1.7, col: '#5b4a3a', bodyY: [76, 152], depth: 0.5 }
    };
    const st = { sp: 'ciervo', yaw: 0 };
    const tex = {};
    Object.keys(SP).forEach(k => {
      const s = SP[k];
      tex[k] = {
        side: S3.texture(cnv(680, 400, g => { g.scale(2, 2); drawSil(g, s.key, 0, 0, 1, false); g.globalAlpha = 0.35; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(s.vital[0], s.vital[1], 30, 22, 0, 0, 7); g.fill(); })),
        front: S3.texture(cnv(200, 400, g => {
          const y0 = s.bodyY[0] * 2, y1 = s.bodyY[1] * 2;
          g.fillStyle = s.col; g.beginPath(); g.ellipse(100, (y0 + y1) / 2, 70, (y1 - y0) / 2, 0, 0, 7); g.fill();
          g.fillRect(70, y1 - 10, 18, 360 - y1); g.fillRect(112, y1 - 10, 18, 360 - y1);
          if (k === 'ciervo') { g.fillRect(84, 60, 32, y0 - 40); g.beginPath(); g.ellipse(100, 70, 22, 30, 0, 0, 7); g.fill(); }
        })),
        vital: S3.texture(cnv(128, 128, g => { g.fillStyle = 'rgba(163,58,42,.85)'; g.beginPath(); g.arc(64, 64, 58, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.moveTo(64, 30); g.lineTo(64, 98); g.moveTo(30, 64); g.lineTo(98, 64); g.stroke(); }))
      };
    });
    const groundT = S3.texture(cnv(512, 512, (g, w, h) => { g.fillStyle = '#c9c39a'; g.fillRect(0, 0, w, h); const r = rng(2); for (let i = 0; i < 900; i++) { g.fillStyle = ['#b7b088', '#8f9a64', '#d8d0a8'][i % 3]; g.fillRect(r() * w, r() * h, 5, 3); } const gr = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, 60); gr.addColorStop(0, 'rgba(0,0,0,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }));
    const ground = { tex: groundT, w: 8, h: 8, pos: [0, 0, 0], rot: [-Math.PI / 2, 0, 0] };
    function category(yaw) {
      const A = Math.acos(U.clamp(Math.sin(yaw * DEG), -1, 1)) / DEG; // 0 = la res te mira, 180 = de culo
      if (A < 25) return ['De frente (encarada)', 'Solo a corta distancia, al centro del pecho bajo el cuello. Margen pequeño: lo prudente es esperar a que se cruce.', 'warn'];
      if (A < 65) return ['Tres cuartos de frente', 'Apunta de modo que la bala atraviese la zona vital y salga por la paleta contraria: el punto de mira se adelanta hacia la paleta cercana.', 'ok'];
      if (A <= 115) return ['De través', 'La mejor presentación: justo detrás de la pata delantera, en el tercio inferior del cuerpo. Mayor zona vital y mínimo riesgo.', 'ok'];
      if (A <= 155) return ['Tres cuartos alejándose', 'La bala debe entrar por detrás de las costillas y dirigirse hacia la paleta contraria: atraviesa vísceras y estropea carne. Solo con experiencia; mejor esperar.', 'warn'];
      return ['De culo', 'No se dispara: no hay acceso limpio a la zona vital y el riesgo de herir y perder la res es alto.', 'bad'];
    }
    seg(sh, 'Especie', [['ciervo', 'Ciervo'], ['jabali', 'Jabalí']], st.sp, v => { st.sp = v; req(); });
    const yawIn = slider(sh, 'Giro de la res (ángulo)', 0, 359, st.yaw, 1, v => { st.yaw = v; req(); });
    dragYaw(S3.canvas, () => st.yaw, v => { st.yaw = ((Math.round(v) % 360) + 360) % 360; yawIn.value = st.yaw; yawIn.nextElementSibling.textContent = st.yaw + '°'; req(); });
    setDraw(() => {
      const s = SP[st.sp], t = tex[st.sp];
      const hgt = s.w * 200 / 340;
      const wx = px => (px / 340 - 0.5) * s.w, wy = py => hgt * (1 - py / 200);
      const target = [0, hgt * 0.42, 0];
      const eye = orbit(target, st.yaw * DEG, 7 * DEG, s.w * 1.75);
      const opts = { eye, target, fov: 38, near: 0.1, far: 200, ground: [ground] };
      const vp = [wx(s.vital[0]), wy(s.vital[1]), 0];
      const panels = [
        { tex: t.side, w: s.w, h: hgt, pos: [0, hgt / 2, 0], rot: [0, 0, 0] },
        { tex: t.front, w: s.depth, h: hgt, pos: [wx(s.chest), hgt / 2, 0], rot: [0, Math.PI / 2, 0], alpha: 0.92 },
        { tex: t.vital, w: 0.2, h: 0.2, pos: vp, rot: face(vp, eye), bias: 1000, alpha: 0.9 }
      ];
      S3.render(panels, opts);
      const [name, txt, k] = category(st.yaw);
      labels(sh, S3, opts, [{ p: [vp[0], vp[1] + 0.22, 0], t: 'Zona vital', c: k === 'bad' ? 'r' : 'g' }]);
      setInfo(sh, '<b>' + name + '.</b> ' + txt, k === 'bad' ? 'bad' : k === 'ok' ? 'good' : '');
    });
  }

  const DEFS = {
    armada: { title: 'Armada de montería: sector de tiro y regla de los 30°', help: 'Elige puesto, genera lances y decide', fb: 'sector-30', build: armada },
    tiradero: { title: 'El tiradero visto desde el puesto', help: 'Mueve la res con «Recorrido» · gira la vista para ver a tus vecinos', fb: 'sector-30', build: tiradero },
    trayectoria: { title: 'Trayectoria, alcance peligroso y rebote', help: 'Cambia proyectil y elevación', fb: 'alcances', build: trayectoria },
    anatomia: { title: 'Zona vital y ángulo de la res', help: 'Gira la res y observa dónde queda la zona vital', fb: 'zona-vital', build: anatomia }
  };

  function mount(key) {
    const def = DEFS[key];
    if (!def) return U.el('<div></div>');
    const sh = shell(def.title, def.help);
    const fb = (msg) => { sh.stage.innerHTML = '<div style="padding:12px;background:#fffdf8">' + C.diagrams[def.fb]() + '</div>'; sh.stage.style.aspectRatio = 'auto'; sh.ctrl.remove(); setInfo(sh, msg); };
    if (!hasGL || !window.GL3D) { fb('Tu navegador no admite WebGL2, así que se muestra el esquema equivalente.'); return sh.root; }
    try { def.build(sh); } catch (e) { console.error('Escena 3D', key, e); fb('No se pudo iniciar la escena 3D en este equipo; se muestra el esquema equivalente.'); }
    return sh.root;
  }
  function disposeAll() {
    while (active.length) { const s = active.pop(); try { const ext = s.gl.getExtension('WEBGL_lose_context'); ext && ext.loseContext(); } catch (e) {} }
  }
  C.scenes = { mount, disposeAll, hasGL, keys: Object.keys(DEFS) };
})(window.CAZA);
