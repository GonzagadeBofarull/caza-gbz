/* CAZA GBZ · motor de lecciones, ejercicios, exámenes y repaso */
(function (C) {
  'use strict';
  const U = C.util, G = () => C.game;
  const L = C.lesson = {};
  const GRADED = ['mc', 'tf', 'ord', 'match', 'num'];
  L.graded = ex => GRADED.includes(ex.t);
  const COLORS = ['#2f5d7c', '#b7862b', '#4e6b3a', '#a33a2a', '#6b4c9a', '#1f7a7a', '#7a6a55', '#c0507a'];

  // ---------- Ejercicios ----------
  // opts: {exam:bool, onDone(ok)}  -> devuelve un elemento
  L.exercise = function (ex, opts) {
    opts = opts || {};
    const root = U.el('<div class="step ex"></div>');
    const q = U.el('<div class="q"></div>'); q.textContent = ex.q; root.appendChild(q);
    const body = U.el('<div></div>'); root.appendChild(body);
    const err = U.el('<div class="err" role="alert"></div>'); root.appendChild(err);
    const fb = U.el('<div></div>'); root.appendChild(fb);
    const bar = U.el('<div class="actions"></div>'); root.appendChild(bar);
    let checked = false, okRes = false;
    const btn = U.el(`<button class="btn primary" type="button">${opts.exam ? 'Siguiente' : 'Comprobar'}</button>`);
    bar.appendChild(btn);
    const showFeedback = (ok, extra) => {
      fb.innerHTML = `<div class="feedback ${ok ? 'ok' : 'ko'}"><b>${ok ? 'Correcto' : 'No es correcto'}</b>${extra ? extra + ' ' : ''}${ex.e || ''}</div>`;
    };
    const finish = ok => {
      okRes = ok; checked = true;
      if (opts.exam) { opts.onDone && opts.onDone(ok); return; }
      showFeedback(ok, finish.extra);
      btn.textContent = 'Continuar'; btn.focus();
      opts.onChecked && opts.onChecked(ok);
    };
    btn.onclick = () => { if (checked) { opts.onDone && opts.onDone(okRes); return; } err.textContent = ''; check(); };
    let check = () => {};

    if (ex.t === 'mc' || ex.t === 'tf') {
      const items = ex.t === 'tf' ? [[true, 'Verdadero'], [false, 'Falso']] : U.shuffle(ex.o.map((t, i) => [i, t]));
      const wrap = U.el(`<div class="${ex.t === 'tf' ? 'tfrow' : 'opts'}"></div>`);
      let sel = null;
      items.forEach(([v, t]) => {
        const b = U.el('<button type="button" class="opt"></button>'); b.textContent = t; b.dataset.v = String(v);
        b.onclick = () => { if (checked) return; wrap.querySelectorAll('.opt').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = v; err.textContent = ''; };
        wrap.appendChild(b);
      });
      body.appendChild(wrap);
      check = () => {
        if (sel === null) { err.textContent = 'Elige una respuesta.'; return; }
        const ok = sel === ex.a;
        if (!opts.exam) wrap.querySelectorAll('.opt').forEach(b => { const v = ex.t === 'tf' ? b.dataset.v === 'true' : +b.dataset.v; if (v === ex.a) b.classList.add('ok'); else if (v === sel) b.classList.add('ko'); });
        finish.extra = !ok ? (ex.t === 'tf' ? 'La respuesta correcta es «' + (ex.a ? 'Verdadero' : 'Falso') + '».' : 'La correcta es «' + ex.o[ex.a] + '».') : '';
        finish(ok);
      };
    } else if (ex.t === 'ord') {
      let order = ex.o.map((t, i) => i);
      for (let k = 0; k < 6 && order.every((v, i) => v === i); k++) order = U.shuffle(order);
      const ul = U.el('<ol class="ord"></ol>');
      const draw = () => {
        ul.innerHTML = '';
        order.forEach((v, i) => {
          const li = U.el('<li><span class="tiny" style="width:18px">' + (i + 1) + '</span><span class="t"></span><button type="button" aria-label="Subir">↑</button><button type="button" aria-label="Bajar">↓</button></li>');
          li.querySelector('.t').textContent = ex.o[v];
          const [up, dn] = li.querySelectorAll('button');
          up.onclick = () => { if (checked || i === 0) return; [order[i - 1], order[i]] = [order[i], order[i - 1]]; draw(); };
          dn.onclick = () => { if (checked || i === order.length - 1) return; [order[i + 1], order[i]] = [order[i], order[i + 1]]; draw(); };
          ul.appendChild(li);
        });
      };
      draw(); body.appendChild(U.el('<p class="tiny">Ordena con las flechas, de primero a último.</p>')); body.appendChild(ul);
      check = () => {
        const ok = order.every((v, i) => v === i);
        if (!opts.exam) ul.querySelectorAll('li').forEach((li, i) => { li.classList.add(order[i] === i ? 'ok' : 'ko'); li.querySelectorAll('button').forEach(b => b.remove()); });
        finish.extra = ok ? '' : 'Orden correcto: ' + ex.o.map((t, i) => (i + 1) + '. ' + t).join(' · ') + '.';
        finish(ok);
      };
    } else if (ex.t === 'match') {
      const left = ex.p.map((p, i) => i), right = U.shuffle(ex.p.map((p, i) => i));
      const pairs = {}; let selL = null;
      const grid = U.el('<div class="match"><div class="col l"></div><div class="col r"></div></div>');
      const cl = grid.querySelector('.l'), cr = grid.querySelector('.r');
      const paint = () => {
        cl.querySelectorAll('.mitem').forEach(b => { const i = +b.dataset.i; b.classList.toggle('sel', selL === i); const tag = b.querySelector('.tag'); if (pairs[i] !== undefined) { const n = Object.keys(pairs).indexOf(String(i)); tag.style.background = COLORS[i % COLORS.length]; tag.textContent = String.fromCharCode(65 + i); } else { tag.style.background = 'transparent'; tag.textContent = ''; } });
        cr.querySelectorAll('.mitem').forEach(b => { const j = +b.dataset.j; const li = Object.keys(pairs).find(k => pairs[k] === j); const tag = b.querySelector('.tag'); if (li !== undefined) { tag.style.background = COLORS[li % COLORS.length]; tag.textContent = String.fromCharCode(65 + +li); } else { tag.style.background = 'transparent'; tag.textContent = ''; } });
      };
      left.forEach(i => { const b = U.el('<button type="button" class="mitem"><span class="tag"></span><span></span></button>'); b.dataset.i = i; b.lastChild.textContent = ex.p[i][0]; b.onclick = () => { if (checked) return; if (pairs[i] !== undefined) delete pairs[i]; selL = i; err.textContent = ''; paint(); }; cl.appendChild(b); });
      right.forEach(j => { const b = U.el('<button type="button" class="mitem"><span class="tag"></span><span></span></button>'); b.dataset.j = j; b.lastChild.textContent = ex.p[j][1]; b.onclick = () => { if (checked) return; if (selL === null) { err.textContent = 'Toca primero un elemento de la columna izquierda.'; return; } Object.keys(pairs).forEach(k => { if (pairs[k] === j) delete pairs[k]; }); pairs[selL] = j; selL = left.find(x => pairs[x] === undefined) ?? null; paint(); }; cr.appendChild(b); });
      body.appendChild(U.el('<p class="tiny">Toca un elemento de la izquierda y luego su pareja de la derecha.</p>')); body.appendChild(grid); paint();
      check = () => {
        if (Object.keys(pairs).length < left.length) { err.textContent = 'Empareja todos los elementos.'; return; }
        const good = i => ex.p[pairs[i]][1] === ex.p[i][1]; // respuestas repetidas («Prohibido») valen en cualquier orden
        const ok = left.every(good);
        if (!opts.exam) { cl.querySelectorAll('.mitem').forEach(b => { const i = +b.dataset.i; b.classList.add(good(i) ? 'ok' : 'ko'); }); }
        finish.extra = ok ? '' : 'Parejas correctas: ' + ex.p.map(p => p[0] + ' → ' + p[1]).join(' · ') + '.';
        finish(ok);
      };
    } else if (ex.t === 'num') {
      const row = U.el('<div class="numrow"><input type="number" step="any" inputmode="decimal" aria-label="Tu respuesta"><span class="muted"></span></div>');
      row.querySelector('span').textContent = ex.u || '';
      const inp = row.querySelector('input');
      inp.oninput = () => { err.textContent = ''; };
      inp.onkeydown = e => { if (e.key === 'Enter') btn.click(); };
      body.appendChild(row);
      if (ex.tol) body.appendChild(U.el('<p class="tiny">Se acepta un margen de ± ' + U.num(ex.tol, 2) + ' ' + U.esc(ex.u || '') + '.</p>'));
      check = () => {
        const raw = inp.value.replace(',', '.');
        if (raw === '' || isNaN(+raw)) { err.textContent = 'Escribe un número.'; return; }
        const v = +raw, ok = Math.abs(v - ex.a) <= (ex.tol || 0) + 1e-9;
        inp.disabled = !opts.exam;
        finish.extra = 'Respuesta de referencia: ' + U.num(ex.a, 2) + ' ' + (ex.u || '') + '.';
        finish(ok);
      };
    } else if (ex.t === 'open') {
      const note = (C.state.notebook[opts.lessonId] || {}).text || '';
      body.appendChild(U.el('<p class="small muted">Tu respuesta se guarda en el Cuaderno de campo. No hay respuesta única: piensa como cazador responsable.' + (ex.h ? ' Pista: ' + U.esc(ex.h) : '') + '</p>'));
      const ta = U.el('<textarea aria-label="Tu reflexión" placeholder="Escribe aquí tu reflexión…"></textarea>'); ta.value = note; body.appendChild(ta);
      ta.oninput = () => { err.textContent = ''; };
      btn.textContent = 'Guardar en el cuaderno';
      const skip = U.el('<button class="btn ghost" type="button">Ahora no</button>');
      bar.insertBefore(skip, btn);
      skip.onclick = () => opts.onDone && opts.onDone(null);
      check = () => {
        const t = ta.value.trim();
        if (t.length < 10) { err.textContent = 'Escribe al menos una frase (10 caracteres) o pulsa «Ahora no».'; return; }
        C.state.notebook[opts.lessonId] = { q: ex.q, text: t, date: C.today() }; C.save();
        C.ui && C.ui.toast('Guardado en tu Cuaderno de campo');
        opts.onDone && opts.onDone(null);
      };
    }
    return root;
  };

  // ---------- Lección ----------
  L.run = function (host, lesson, onExit) {
    const mod = C.content.byId[lesson.moduleId];
    const isRepeat = G().lessonDone(lesson.id);
    const steps = [{ k: 'concept' }];
    if (lesson.caso) steps.push({ k: 'case' });
    lesson.ex.forEach((ex, i) => steps.push({ k: 'ex', ex, i }));
    steps.push({ k: 'summary' });
    let idx = 0, correct = 0, total = lesson.ex.filter(L.graded).length;
    const t0 = Date.now();
    host.innerHTML = '';
    const top = U.el('<div class="lesson-top"><button class="x" type="button" aria-label="Salir de la lección">✕</button><div class="bar"><i style="width:0"></i></div><span class="small hearts"></span></div>');
    const stage = U.el('<div></div>');
    host.appendChild(top); host.appendChild(stage);
    const hearts = () => { const h = G().hearts(); top.querySelector('.hearts').innerHTML = h === Infinity ? '' : '<span style="color:var(--rojo)">♥</span> ' + h; };
    top.querySelector('.x').onclick = () => {
      if (idx > 0 && idx < steps.length - 1 && !confirm('¿Salir de la lección? Perderás el avance de esta lección.')) return;
      G().addSeconds((Date.now() - t0) / 1000); C.save(); onExit();
    };
    const go = () => {
      C.scenes.disposeAll();
      top.querySelector('.bar i').style.width = (idx / (steps.length - 1) * 100) + '%';
      hearts(); stage.innerHTML = ''; window.scrollTo(0, 0);
      const s = steps[idx];
      if (s.k === 'concept') stage.appendChild(concept(lesson, mod, () => { idx++; go(); }));
      else if (s.k === 'case') stage.appendChild(caseStep(lesson, () => { idx++; go(); }));
      else if (s.k === 'ex') {
        const qid = lesson.id + '#' + s.i;
        const head = U.el('<p class="tiny">Ejercicio ' + (lesson.ex.indexOf(s.ex) + 1) + ' de ' + lesson.ex.length + '</p>');
        stage.appendChild(head);
        stage.appendChild(L.exercise(s.ex, {
          lessonId: lesson.id,
          onChecked: ok => {
            if (!L.graded(s.ex)) return;
            G().answer(lesson.moduleId, ok);
            if (ok) correct++;
            else { C.srs.fail(qid, s.ex); if (!isRepeat) G().loseHeart(); }
            C.save(); hearts();
          },
          onDone: () => {
            if (!isRepeat && G().hearts() <= 0) { outOfHearts(); return; }
            idx++; go();
          }
        }));
      } else if (s.k === 'summary') summary();
    };
    function outOfHearts() {
      stage.innerHTML = '';
      stage.appendChild(U.el('<div class="card warn"><h2>Te has quedado sin corazones</h2><p>Los fallos también enseñan: las preguntas que has fallado ya están en tu <b>Repaso</b>. Cada 5 aciertos en el repaso recuperas un corazón, y mañana se rellenan todos.</p><div class="actions"><a class="btn" href="#/hoy">Volver</a><a class="btn primary" href="#/repaso">Ir al repaso</a></div></div>'));
      G().addSeconds((Date.now() - t0) / 1000); C.save();
    }
    function summary() {
      const secs = (Date.now() - t0) / 1000;
      const res = G().finishLesson(lesson, correct, total, secs);
      const pct = total ? Math.round(correct / total * 100) : 100;
      const el = U.el(`<div class="step"><div class="card"><p class="kicker tiny">Lección completada</p><h1>${U.esc(lesson.t)}</h1>
        <div class="grid4"><div class="metric"><div class="v">+${res.xp}</div><div class="l">XP${res.isNew ? '' : ' (repaso de lección)'}</div></div><div class="metric"><div class="v">${correct}/${total}</div><div class="l">aciertos (${pct} %)</div></div><div class="metric"><div class="v">${C.state.streak.count}</div><div class="l">días de racha</div></div></div></div>
        <div class="card summary"><h2>3 ideas clave</h2><ol>${lesson.r.map(x => '<li>' + x + '</li>').join('')}</ol></div>
        <div class="actions"><button class="btn primary" type="button">Terminar</button></div></div>`);
      el.querySelector('button').onclick = onExit;
      stage.appendChild(el);
      top.querySelector('.bar i').style.width = '100%';
    }
    go();
  };

  function concept(lesson, mod, next) {
    const el = U.el(`<div class="step concept"><p class="tiny">Módulo ${mod.num} · ${U.esc(mod.short)} · lección ${lesson.index + 1} · ${lesson.min || 12} min</p><h1>${U.esc(lesson.t)}</h1><p class="muted"><b>Objetivo:</b> ${U.esc(lesson.obj)}</p><div class="body"></div></div>`);
    const body = el.querySelector('.body');
    const vis = (lesson.v || []).slice();
    (lesson.c || []).forEach((sec, i) => {
      body.appendChild(U.el('<div>' + (sec.h ? '<h3>' + U.esc(sec.h) + '</h3>' : '') + sec.p + '</div>'));
      if (vis.length && (i === 0 || i === Math.floor((lesson.c.length - 1) / 2))) body.appendChild(C.media.render(vis.shift()));
    });
    vis.forEach(v => body.appendChild(C.media.render(v)));
    if (lesson.fx) body.appendChild(U.el('<div class="abroad"><b>Fuera de España.</b> ' + lesson.fx + '</div>'));
    if (lesson.src && lesson.src.length) body.appendChild(U.el('<p class="sources"><b>Fuentes:</b> ' + lesson.src.map(s => '<a href="' + U.esc(s[1]) + '" target="_blank" rel="noopener">' + U.esc(s[0]) + '</a>').join(' · ') + '</p>'));
    const bar = U.el('<div class="actions"><button class="btn primary" type="button">Continuar</button></div>');
    bar.querySelector('button').onclick = next; el.appendChild(bar);
    return el;
  }

  function caseStep(lesson, next) {
    const c = lesson.caso;
    const el = U.el(`<div class="step"><p class="kicker tiny">Caso práctico de campo</p><div class="case"><div class="sit"></div><div class="q"></div><div class="opts"></div><div class="err"></div><div class="actions"><button class="btn primary" type="button">Comprobar</button></div></div></div>`);
    el.querySelector('.sit').textContent = c.s;
    el.querySelector('.q').textContent = c.q || '¿Qué harías tú en este lance?';
    const wrap = el.querySelector('.opts'), err = el.querySelector('.err'), btn = el.querySelector('button.primary');
    let sel = null, done = false;
    c.o.forEach((o, i) => { const b = U.el('<button type="button" class="opt"></button>'); b.textContent = o.t; b.onclick = () => { if (done) return; wrap.querySelectorAll('.opt').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = i; err.textContent = ''; }; wrap.appendChild(b); });
    btn.onclick = () => {
      if (done) return next();
      if (sel === null) { err.textContent = 'Elige qué harías.'; return; }
      done = true;
      wrap.querySelectorAll('.opt').forEach((b, i) => { b.classList.add(c.o[i].ok ? 'ok' : (i === sel ? 'ko' : 'dim')); const w = U.el('<span class="why"></span>'); w.textContent = c.o[i].w; b.appendChild(w); });
      if (c.o[sel].ok) { G().addXP(5); C.save(); }
      btn.textContent = 'Continuar';
    };
    return el;
  }

  // ---------- Cuestionario genérico (examen de módulo, simulacro de armas, repaso) ----------
  // items: [{ex, qid, moduleId}] ; mode: 'exam' (sin corrección hasta el final) | 'practice' (corrección inmediata)
  L.quiz = function (host, cfg) {
    const items = cfg.items; let i = 0, ok = 0; const wrong = [];
    const t0 = Date.now();
    host.innerHTML = '';
    const top = U.el('<div class="lesson-top"><button class="x" type="button" aria-label="Salir">✕</button><div class="bar ' + (cfg.mode === 'exam' ? 'ocre' : '') + '"><i style="width:0"></i></div><span class="small cnt"></span></div>');
    const stage = U.el('<div></div>'); host.appendChild(top); host.appendChild(stage);
    top.querySelector('.x').onclick = () => { if (i > 0 && i < items.length && !confirm('¿Salir? Este intento no contará.')) return; G().addSeconds((Date.now() - t0) / 1000); C.save(); cfg.onExit(); };
    const next = () => {
      top.querySelector('.bar i').style.width = (i / items.length * 100) + '%';
      top.querySelector('.cnt').textContent = Math.min(i + 1, items.length) + '/' + items.length;
      stage.innerHTML = ''; window.scrollTo(0, 0);
      if (i >= items.length) return end();
      const it = items[i];
      if (cfg.title) stage.appendChild(U.el('<p class="tiny">' + U.esc(cfg.title) + (it.label ? ' · ' + U.esc(it.label) : '') + '</p>'));
      stage.appendChild(L.exercise(it.ex, {
        exam: cfg.mode === 'exam',
        onChecked: r => { record(it, r); },
        onDone: r => { if (cfg.mode === 'exam') record(it, r); i++; next(); }
      }));
    };
    function record(it, r) {
      if (r) ok++; else wrong.push(it);
      if (it.moduleId) G().answer(it.moduleId, r);
      cfg.onAnswer && cfg.onAnswer(it, r);
      C.save();
    }
    function end() {
      top.querySelector('.bar i').style.width = '100%';
      cfg.onEnd(stage, { ok, total: items.length, wrong, secs: (Date.now() - t0) / 1000 });
    }
    next();
  };

  function examItems(m) {
    const pool = [];
    m.lessons.forEach(l => (l.ex || []).forEach((ex, i) => { if (L.graded(ex)) pool.push({ ex, qid: l.id + '#' + i, moduleId: m.id, label: l.t }); }));
    (m.examExtra || []).forEach((ex, i) => pool.push({ ex, qid: 'x-' + m.id + '#' + i, moduleId: m.id, label: 'Examen' }));
    // preferimos test y verdadero/falso, con algún ejercicio de otro tipo
    const main = U.shuffle(pool.filter(p => p.ex.t === 'mc' || p.ex.t === 'tf'));
    const other = U.shuffle(pool.filter(p => p.ex.t !== 'mc' && p.ex.t !== 'tf'));
    return U.shuffle(main.slice(0, 16).concat(other.slice(0, 20 - Math.min(16, main.length)))).slice(0, 20);
  }
  function wrongList(wrong) {
    if (!wrong.length) return '<p>Sin fallos. Impecable.</p>';
    return '<ol class="small">' + wrong.map(w => '<li><b>' + U.esc(w.ex.q) + '</b><br>' + U.esc(answerText(w.ex)) + (w.ex.e ? '<br><span class="muted">' + w.ex.e + '</span>' : '') + '</li>').join('') + '</ol>';
  }
  function answerText(ex) {
    if (ex.t === 'mc') return 'Correcta: ' + ex.o[ex.a];
    if (ex.t === 'tf') return 'Correcta: ' + (ex.a ? 'Verdadero' : 'Falso');
    if (ex.t === 'num') return 'Correcta: ' + U.num(ex.a, 2) + ' ' + (ex.u || '');
    if (ex.t === 'ord') return 'Orden: ' + ex.o.join(' → ');
    if (ex.t === 'match') return ex.p.map(p => p[0] + ' → ' + p[1]).join(' · ');
    return '';
  }

  L.exam = function (host, m, onExit) {
    const items = examItems(m);
    L.quiz(host, {
      items, mode: 'exam', title: 'Examen del módulo ' + m.num, onExit,
      onAnswer: (it, r) => { if (!r) C.srs.fail(it.qid, it.ex); },
      onEnd: (stage, res) => {
        const r = G().finishExam(m, res.ok, res.total, res.secs);
        const pct = Math.round(r.pct * 100);
        stage.appendChild(U.el(`<div class="card ${r.passed ? '' : 'warn'}"><p class="kicker tiny">Examen del módulo ${m.num}</p><p class="result-big">${pct} %</p>
          <h2>${r.passed ? (r.first ? '¡Aprobado! Insignia conseguida: ' + U.esc(m.badge.name) : 'Aprobado de nuevo') : 'Aún no: necesitas un 70 %'}</h2>
          <p>${res.ok} de ${res.total} correctas. ${r.passed ? (r.first ? 'Se abre el módulo siguiente: su primera lección será tu próxima lección del día.' : '') : 'Las falladas ya están en tu Repaso. Repásalas y vuelve a intentarlo cuando quieras.'}</p></div>`));
        stage.appendChild(U.el('<div class="card"><h2>Revisión de fallos</h2>' + wrongList(res.wrong) + '<div class="actions"><a class="btn primary" href="#/mapa">Volver al mapa</a></div></div>'));
      }
    });
  };

  L.armas = function (host, mode, tema, onExit) {
    const A = C.armas; let idxs = A.pool.map((q, i) => i);
    if (tema) idxs = idxs.filter(i => A.pool[i].tema === tema);
    idxs = U.shuffle(idxs).slice(0, mode === 'exam' ? A.size : 15);
    const items = idxs.map(i => ({ ex: A.pool[i], qid: 'armas#' + i, moduleId: 'armas', label: A.temas[A.pool[i].tema] }));
    L.quiz(host, {
      items, mode: mode === 'exam' ? 'exam' : 'practice', title: mode === 'exam' ? 'Simulacro de examen de armas' : 'Práctica del examen de armas', onExit,
      onAnswer: (it, r) => { if (!r) C.srs.fail(it.qid, it.ex); },
      onEnd: (stage, res) => {
        G().addSeconds(res.secs);
        if (mode === 'exam') {
          const apto = res.ok >= A.pass;
          C.state.armas.attempts.push({ date: C.today(), ok: res.ok, total: res.total });
          C.state.armas.best = Math.max(C.state.armas.best || 0, res.ok);
          G().addXP(apto ? G().XP.armas : res.ok); G().touch(); C.save();
          stage.appendChild(U.el(`<div class="card ${apto ? '' : 'warn'}"><p class="kicker tiny">Simulacro · ${res.total} preguntas</p><p class="result-big">${res.ok}/${res.total}</p><h2>${apto ? 'APTO' : 'NO APTO'}</h2><p>En el examen oficial hay que acertar al menos ${A.pass} de ${A.size}. ${apto ? 'Buen nivel: repite simulacros hasta que salga APTO de forma constante.' : 'Repasa los fallos y practica por temas.'}</p></div>`));
        } else {
          G().addXP(res.ok * 2); G().touch(); C.save();
          stage.appendChild(U.el(`<div class="card"><p class="kicker tiny">Práctica</p><p class="result-big">${res.ok}/${res.total}</p></div>`));
        }
        stage.appendChild(U.el('<div class="card"><h2>Revisión de fallos</h2>' + wrongList(res.wrong) + '<div class="actions"><a class="btn primary" href="#/armas">Volver</a></div></div>'));
      }
    });
  };

  L.review = function (host, onExit) {
    const due = C.srs.due().slice(0, 15);
    const items = due.map(qid => { const q = C.content.question(qid); return { ex: q.ex, qid, moduleId: q.moduleId, label: q.label }; });
    L.quiz(host, {
      items, mode: 'practice', title: 'Repaso', onExit,
      onAnswer: (it, r) => { C.srs.grade(it.qid, r); if (r) { G().addXP(G().XP.review); G().reviewCorrect(); } },
      onEnd: (stage, res) => {
        C.day().reviews += res.total; G().addSeconds(res.secs); G().touch(); C.save();
        const c = C.srs.counts();
        stage.appendChild(U.el(`<div class="card"><p class="kicker tiny">Repaso terminado</p><p class="result-big">${res.ok}/${res.total}</p><p>Las acertadas vuelven más adelante; las falladas, mañana. Pendientes ahora: ${c.hoy}. Mañana: ${c.man}.</p><div class="actions"><a class="btn primary" href="#/hoy">Volver</a></div></div>`));
      }
    });
  };
})(window.CAZA);
