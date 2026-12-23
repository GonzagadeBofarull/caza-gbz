/* CAZA GBZ · aplicación: rutas y pantallas */
(function (C) {
  'use strict';
  const U = C.util, G = C.game, K = C.content;
  const app = document.getElementById('app');
  const esc = U.esc;

  C.ui = {
    toast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 3200); }
  };

  function hud() {
    const s = G.streakView(), lv = G.level(), h = G.hearts();
    document.getElementById('hud').innerHTML =
      `<span class="fire" title="Racha de días">🔥 ${s.count}</span>` +
      (C.state.streak.shields ? `<span title="Protector de racha">🛡 ${C.state.streak.shields}</span>` : '') +
      (h === Infinity ? '' : `<span class="heart" title="Corazones">♥ ${h}</span>`) +
      `<span class="xp" title="${esc(lv.name)}">★ ${C.state.xp} XP</span>`;
  }
  C.onSave = hud;
  function tabs(name) { document.querySelectorAll('#tabbar a').forEach(a => a.classList.toggle('on', a.dataset.tab === name)); }
  function view(html) { app.innerHTML = html; app.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  const testBanner = () => C.state.settings.dayOffset ? `<div class="card warn small"><b>Modo prueba activo.</b> Fecha simulada: ${esc(U.fmt(C.today()))} (${C.state.settings.dayOffset > 0 ? '+' : ''}${C.state.settings.dayOffset} días). <a href="#/ajustes">Ajustes</a></div>` : '';

  // ---------- HOY ----------
  function vHoy() {
    tabs('hoy');
    const lv = G.level(), s = G.streakView(), nx = G.nextStep(), c = C.srs.counts();
    let today = '';
    if (nx.type === 'lesson') {
      const done = G.newDoneToday(), hechas = G.newCountToday(), lim = G.newLimit();
      const ritmo = lim === Infinity ? (hechas ? 'Hoy llevas ' + hechas : 'Sin límite diario') : lim === 1 ? 'Lección del día' : 'Lección ' + (hechas + 1) + ' de ' + lim + ' de hoy';
      const acc = G.lessonAccess(nx.lesson);
      if (done) {
        const l = K.lessons[C.state.newByDate[C.today()]];
        today = `<div class="card today"><div class="kicker">${hechas === 1 ? 'Lección del día' : 'Lecciones de hoy: ' + hechas}</div><h2>${hechas === 1 ? 'Hecha: ' + esc(l ? l.t : '') : 'Hechas. Buen trabajo.'}</h2><p class="muted">Mañana se abre: <b>${esc(nx.lesson.t)}</b> (módulo ${nx.module.num}). Hoy aprovecha para repasar o practicar el examen de armas.</p><div class="row"><a class="btn primary" href="#/repaso">Repasar</a><a class="btn" href="#/mapa">Ver el mapa</a></div></div>`;
      } else {
        today = `<div class="card today"><div class="kicker">${ritmo} · módulo ${nx.module.num} · ${esc(nx.module.short)}</div><h2>${esc(nx.lesson.t)}</h2><p class="muted">${esc(nx.lesson.obj)}</p><p class="tiny">≈ ${nx.lesson.min || 12} minutos · lección ${nx.lesson.index + 1} de ${nx.module.lessons.length}</p>` +
          (acc.ok ? `<a class="btn primary block" href="#/leccion/${nx.lesson.id}">Empezar</a>` : `<p class="err">${esc(acc.why)}</p><a class="btn block" href="#/repaso">Ir al repaso</a>`) + `</div>`;
      }
    } else if (nx.type === 'exam') {
      today = `<div class="card today"><div class="kicker">Examen de módulo</div><h2>Examen del módulo ${nx.module.num}: ${esc(nx.module.title)}</h2><p class="muted">20 preguntas de todo el módulo. Necesitas un 70 % para ganar la insignia «${esc(nx.module.badge.name)}» y abrir el módulo siguiente.</p><a class="btn ocre block" href="#/examen/${nx.module.id}">Hacer el examen</a></div>`;
    } else if (nx.type === 'pending') {
      today = `<div class="card warn"><div class="kicker">Contenido pendiente</div><h2>Has llegado al módulo ${nx.module.num}: ${esc(nx.module.title)}</h2><p>El temario está preparado pero las lecciones aún no se han generado. Pídeselo a Claude con: <b>«genera el módulo ${nx.module.num}»</b>. Mientras, repasa y practica el examen de armas.</p></div>`;
    } else today = `<div class="card"><h2>Has completado todo el programa</h2><p>Enhorabuena, Maestro. Sigue con el repaso para no perder lo aprendido.</p></div>`;

    const streakTxt = s.lost ? 'Has perdido la racha: haz hoy cualquier actividad para empezar otra.' : s.risk ? 'Te saltaste un día: si haces hoy una actividad, tu protector salvará la racha.' : s.doneToday ? 'Racha de hoy asegurada.' : 'Haz una lección, un repaso o un examen hoy para mantenerla.';
    view(testBanner() + `<div class="hero">
      <p class="muted" style="margin:0">${esc(U.fmt(C.today()))}</p>
      <div class="card"><div class="levelbox"><div class="badge">${lv.n}</div><div style="flex:1"><b>${esc(lv.name)}</b><div class="bar ocre" style="margin:6px 0"><i style="width:${Math.round(lv.pct * 100)}%"></i></div><div class="tiny">${lv.next ? 'Faltan ' + lv.toNext + ' XP para ' + esc(lv.next) : 'Nivel máximo'}</div></div></div></div>
      ${today}
      <div class="grid2">
        <div class="card"><h3>🔥 Racha: ${s.count} ${s.count === 1 ? 'día' : 'días'}</h3><p class="small muted">${streakTxt}</p><p class="tiny">Récord: ${s.best} · Protectores: ${C.state.streak.shields}/1 (se gana uno cada 7 días seguidos)</p></div>
        <div class="card"><h3>↻ Repaso</h3><p class="small muted">${c.hoy ? c.hoy + ' preguntas pendientes hoy.' : 'Nada pendiente hoy.'} Mañana: ${c.man} · esta semana: ${c.sem}.</p>${c.hoy ? '<a class="btn" href="#/repaso">Repasar ahora</a>' : ''}</div>
        <div class="card"><h3>◎ Examen de armas</h3><p class="small muted">Simulacro tipo Guardia Civil (licencias D y E). Mejor resultado: ${C.state.armas.best || 0}/${C.armas.size}.</p><a class="btn" href="#/armas">Practicar</a></div>
      </div></div>` + (C.storageOK ? '' : '<div class="card warn">Tu navegador no permite guardar datos en este modo: el progreso no se conservará. Usa Ajustes → Exportar para guardar una copia.</div>'));
  }

  // ---------- MAPA ----------
  function vMapa() {
    tabs('mapa');
    const nx = G.nextStep();
    const html = K.modules.map(m => {
      const unlocked = G.moduleUnlocked(m), pr = G.moduleProgress(m), ex = C.state.exams[m.id];
      const cls = m.status !== 'full' ? 'syllabus' : unlocked ? '' : 'locked';
      let nodes = '';
      if (m.status === 'full') {
        nodes = '<div class="path">' + m.lessons.map((l, i) => {
          const done = G.lessonDone(l.id), isNext = nx.lesson && nx.lesson.id === l.id;
          const c = done ? 'done' : isNext ? 'next' : '';
          return (done || isNext) ? `<a class="node ${c}" href="#/leccion/${l.id}" title="${esc(l.t)}">${i + 1}</a>` : `<span class="node" title="${esc(l.t)} (bloqueada)">${i + 1}</span>`;
        }).join('') + (pr.allDone ? `<a class="node exam ${ex && ex.passed ? 'passed' : 'next'}" href="#/examen/${m.id}">Examen${ex ? ' · ' + Math.round(ex.best * 100) + ' %' : ''}</a>` : `<span class="node exam" title="Completa todas las lecciones">Examen</span>`) + '</div>';
      }
      const syl = `<details ${m.status !== 'full' ? '' : ''}><summary>${m.status === 'full' ? 'Ver lecciones y objetivos' : 'Ver temario (' + m.lessons.length + ' lecciones)'}</summary><ol class="syl">${m.lessons.map(l => `<li><b>${esc(l.t)}</b><br><span>${esc(l.obj)}</span></li>`).join('')}</ol>${m.status !== 'full' ? `<p class="small">Para generar este módulo, pide a Claude: <b>«genera el módulo ${m.num}»</b>.</p>` : ''}</details>`;
      return `<div class="card module ${cls}"><div class="module-head"><div class="module-num">${m.num}</div><div style="flex:1"><h2 style="margin:0">${esc(m.title)}</h2><div class="row small" style="margin-top:4px">${m.status === 'full' ? `<span class="pill">${pr.done}/${pr.total} lecciones</span>` : '<span class="pill ocre">Temario · contenido por generar</span>'}${!unlocked && m.status === 'full' ? '<span class="pill gris">Bloqueado</span>' : ''}${ex && ex.passed ? `<span class="pill ocre">Insignia: ${esc(m.badge.name)}</span>` : ''}</div></div></div>
        <p class="small muted" style="margin-top:10px">${esc(m.intro || '')}</p>${nodes}${syl}</div>`;
    }).join('');
    view(testBanner() + `<h1>Mapa de progreso</h1><p class="muted">Programa de 12 módulos. ${G.newLimit() === Infinity ? 'Sin límite de lecciones nuevas al día' : G.newLimit() === 1 ? 'Cada día se abre una lección nueva' : 'Cada día se abren hasta ' + G.newLimit() + ' lecciones nuevas'}; las ya hechas puedes repetirlas cuando quieras. Al terminar cada módulo, aprueba su examen (70 %) para abrir el siguiente.</p>` + html);
  }

  // ---------- LECCIÓN / EXAMEN ----------
  function vLeccion(id) {
    tabs('mapa');
    const l = K.lessons[id];
    if (!l) return view('<div class="card"><h2>Lección no encontrada</h2><a class="btn" href="#/mapa">Volver al mapa</a></div>');
    const acc = G.lessonAccess(l);
    if (!acc.ok) return view(`<div class="card warn"><h2>${esc(l.t)}</h2><p>${esc(acc.why)}</p><div class="row"><a class="btn" href="#/mapa">Volver al mapa</a><a class="btn primary" href="#/repaso">Repasar</a></div></div>`);
    app.innerHTML = '';
    C.lesson.run(app, l, () => { hud(); location.hash = '#/hoy'; });
  }
  function vExamen(mid) {
    tabs('mapa');
    const m = K.byId[mid];
    if (!m || !G.moduleProgress(m).allDone) return view('<div class="card warn"><h2>Examen no disponible</h2><p>Completa antes todas las lecciones del módulo.</p><a class="btn" href="#/mapa">Volver al mapa</a></div>');
    const ex = C.state.exams[mid];
    view(`<div class="card"><p class="kicker tiny">Examen del módulo ${m.num}</p><h1>${esc(m.title)}</h1><p>20 preguntas de todo el módulo, sin corrección hasta el final. Aprobado: 70 % o más. Premio: insignia <b>«${esc(m.badge.name)}»</b> (${esc(m.badge.desc)}) y apertura del módulo siguiente.</p>${ex ? `<p class="small muted">Intentos: ${ex.attempts} · mejor nota: ${Math.round(ex.best * 100)} %</p>` : ''}<div class="actions"><a class="btn" href="#/mapa">Ahora no</a><button class="btn ocre" id="go">Empezar el examen</button></div></div>`);
    document.getElementById('go').onclick = () => { app.innerHTML = ''; C.lesson.exam(app, m, () => { hud(); location.hash = '#/mapa'; }); };
  }

  // ---------- REPASO ----------
  function vRepaso() {
    tabs('repaso');
    const c = C.srs.counts();
    view(testBanner() + `<h1>Repaso</h1><p class="muted">Aquí vuelven las preguntas que fallas, en días cada vez más espaciados (método de repetición espaciada tipo SM-2). Cada 5 aciertos recuperas un corazón.</p>
      <div class="grid4"><div class="metric"><div class="v">${c.hoy}</div><div class="l">para hoy</div></div><div class="metric"><div class="v">${c.man}</div><div class="l">mañana</div></div><div class="metric"><div class="v">${c.sem}</div><div class="l">próximos 7 días</div></div><div class="metric"><div class="v">${c.total}</div><div class="l">en seguimiento</div></div></div>
      <div class="card" style="margin-top:14px">${c.hoy ? `<h2>${Math.min(15, c.hoy)} preguntas listas</h2><p class="small muted">Sesiones de hasta 15 preguntas, con corrección inmediata.</p><button class="btn primary block" id="go">Empezar repaso</button>` : '<h2>Nada pendiente hoy</h2><p class="small muted">Cuando falles una pregunta aparecerá aquí al día siguiente. Puedes repetir lecciones ya hechas desde el mapa.</p><a class="btn" href="#/mapa">Ir al mapa</a>'}</div>`);
    const b = document.getElementById('go');
    if (b) b.onclick = () => { app.innerHTML = ''; C.lesson.review(app, () => { hud(); location.hash = '#/repaso'; }); };
  }

  // ---------- EXAMEN DE ARMAS ----------
  function vArmas() {
    tabs('armas');
    const A = C.armas, at = C.state.armas.attempts.slice(-8).reverse();
    view(testBanner() + `<h1>Examen de armas (licencias D y E)</h1>
      <div class="card soft"><p>La prueba teórica de la Guardia Civil para las licencias D y E son <b>${A.size} preguntas tipo test</b> con una sola respuesta correcta; para ser <b>apto</b> hay que acertar <b>al menos ${A.pass}</b>. Hay además una prueba práctica de manejo del arma.</p>
      <p class="small">Las preguntas de este simulador están redactadas a partir del Reglamento de Armas y de los seis temas oficiales; no son el banco oficial. Consulta siempre los temarios originales:</p>
      <p class="small">${A.temasLinks.map((u, i) => `<a href="${u}" target="_blank" rel="noopener">Tema ${i + 1}: ${esc(A.temas[i + 1])}</a>`).join(' · ')}</p></div>
      <div class="grid2"><div class="card"><h2>Simulacro</h2><p class="small muted">${A.size} preguntas al azar, sin corrección hasta el final. Apto con ${A.pass}.</p><button class="btn primary block" id="sim">Empezar simulacro</button></div>
      <div class="card"><h2>Practicar por tema</h2><p class="small muted">15 preguntas con corrección inmediata.</p><div class="row">${Object.keys(A.temas).map(k => `<button class="btn" data-t="${k}">Tema ${k}</button>`).join('')}</div></div></div>
      <div class="card"><h2>Tus simulacros</h2>${at.length ? '<ul class="small">' + at.map(a => `<li>${esc(U.fmt(a.date, { day: 'numeric', month: 'short' }))}: ${a.ok}/${a.total} · ${a.ok >= A.pass ? '<b style="color:var(--verde-ok)">APTO</b>' : '<b style="color:var(--rojo)">NO APTO</b>'}</li>`).join('') + '</ul>' : '<p class="small muted">Aún no has hecho ninguno.</p>'}</div>`);
    document.getElementById('sim').onclick = () => { app.innerHTML = ''; C.lesson.armas(app, 'exam', null, () => { hud(); location.hash = '#/armas'; }); };
    app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { app.innerHTML = ''; C.lesson.armas(app, 'practice', +b.dataset.t, () => { hud(); location.hash = '#/armas'; }); });
  }

  // ---------- MÁS ----------
  function vMas() {
    tabs('mas');
    view(`<h1>Más</h1><div class="grid2">
      <a class="card" style="text-decoration:none;color:inherit" href="#/estadisticas"><h2>📊 Estadísticas</h2><p class="small muted">Días activos, precisión por módulo, horas y calendario.</p></a>
      <a class="card" style="text-decoration:none;color:inherit" href="#/cuaderno"><h2>📓 Cuaderno de campo</h2><p class="small muted">Tus reflexiones (${Object.keys(C.state.notebook).length}).</p></a>
      <a class="card" style="text-decoration:none;color:inherit" href="#/insignias"><h2>🏅 Insignias y niveles</h2><p class="small muted">${Object.keys(C.state.badges).length} de ${K.modules.length} insignias.</p></a>
      <a class="card" style="text-decoration:none;color:inherit" href="#/ajustes"><h2>⚙ Ajustes y copia de seguridad</h2><p class="small muted">Corazones, exportar e importar el progreso.</p></a>
      <a class="card" style="text-decoration:none;color:inherit" href="#/fuentes"><h2>📚 Fuentes y créditos</h2><p class="small muted">Normativa, organismos y asociaciones consultadas.</p></a></div>`);
  }

  function vStats() {
    tabs('mas');
    const S = C.state, days = S.days;
    const totalLessons = Object.keys(S.lessons).length;
    const accAll = Object.values(S.acc).reduce((a, x) => ({ c: a.c + x.c, t: a.t + x.t }), { c: 0, t: 0 });
    // calendario: 18 semanas hasta hoy, filas lunes..domingo
    const t = C.today(); const end = U.addDays(t, 6 - U.weekday(t)); const start = U.addDays(end, -18 * 7 + 1);
    let cal = '';
    for (let i = 0; i < 18 * 7; i++) {
      const d = U.addDays(start, i), x = days[d]; let lv = 0;
      if (x && (x.xp || x.lessons || x.reviews)) lv = x.xp >= 80 ? 4 : x.xp >= 45 ? 3 : x.xp >= 20 ? 2 : 1;
      cal += `<i class="l${lv}${d === t ? ' today' : ''}" title="${d}${x ? ': ' + x.xp + ' XP' : ''}"></i>`;
    }
    const rows = K.modules.filter(m => S.acc[m.id]).map(m => { const a = S.acc[m.id]; const p = a.t ? a.c / a.t : 0; return `<div class="acc-row"><span>M${m.num} · ${esc(m.short)}</span><div class="bar"><i style="width:${Math.round(p * 100)}%"></i></div><b>${Math.round(p * 100)} %</b></div>`; }).join('') +
      (S.acc.armas ? (() => { const a = S.acc.armas, p = a.t ? a.c / a.t : 0; return `<div class="acc-row"><span>Examen de armas</span><div class="bar ocre"><i style="width:${Math.round(p * 100)}%"></i></div><b>${Math.round(p * 100)} %</b></div>`; })() : '');
    const exams = K.modules.filter(m => S.exams[m.id]).map(m => `<li>Módulo ${m.num}: mejor ${Math.round(S.exams[m.id].best * 100)} % · ${S.exams[m.id].passed ? 'aprobado' : 'pendiente'} (${S.exams[m.id].attempts} intentos)</li>`).join('');
    view(`<h1>Estadísticas</h1><div class="grid4">
      <div class="metric"><div class="v">${G.activeDays()}</div><div class="l">días activos</div></div>
      <div class="metric"><div class="v">${S.streak.best}</div><div class="l">racha récord</div></div>
      <div class="metric"><div class="v">${U.num(G.studyHours(), 1)} h</div><div class="l">horas de estudio (medidas)</div></div>
      <div class="metric"><div class="v">${totalLessons}</div><div class="l">lecciones completadas</div></div>
      <div class="metric"><div class="v">${S.xp}</div><div class="l">XP total</div></div>
      <div class="metric"><div class="v">${accAll.t ? Math.round(accAll.c / accAll.t * 100) : 0} %</div><div class="l">precisión global</div></div>
      <div class="metric"><div class="v">${S.streak.used || 0}</div><div class="l">protectores usados</div></div>
      <div class="metric"><div class="v">${Object.keys(S.badges).length}</div><div class="l">insignias</div></div></div>
      <div class="card" style="margin-top:14px"><h2>Calendario de actividad</h2><p class="tiny">Últimas 18 semanas (filas de lunes a domingo). Más oscuro = más XP ese día.</p><div class="cal">${cal}</div></div>
      <div class="card"><h2>Precisión por módulo</h2>${rows || '<p class="small muted">Aún no hay respuestas registradas.</p>'}</div>
      <div class="card"><h2>Exámenes</h2>${exams ? '<ul class="small">' + exams + '</ul>' : '<p class="small muted">Aún no has hecho ningún examen de módulo.</p>'}<p class="small">Simulacros de armas: ${S.armas.attempts.length} · mejor ${S.armas.best || 0}/${C.armas.size}</p></div>
      <p class="tiny">Las horas se miden con el tiempo real dentro de lecciones, repasos y exámenes.</p>`);
  }

  function vCuaderno() {
    tabs('mas');
    const N = C.state.notebook; const ids = Object.keys(N).sort((a, b) => (K.order.indexOf(a) - K.order.indexOf(b)));
    view(`<h1>Cuaderno de campo</h1><p class="muted">Tus reflexiones de cada lección. Puedes editarlas o descargarlas como texto.</p>
      <div class="row" style="margin-bottom:12px"><button class="btn" id="dl">Descargar cuaderno (.txt)</button></div>
      <div class="card">${ids.length ? ids.map(id => { const n = N[id], l = K.lessons[id]; return `<div class="note" data-id="${id}"><div class="tiny">${l ? 'M' + K.byId[l.moduleId].num + ' · ' + esc(l.t) : esc(id)} · ${esc(U.fmt(n.date, { day: 'numeric', month: 'short', year: 'numeric' }))}</div><div class="qq">${esc(n.q)}</div><div class="tt">${esc(n.text)}</div><div class="row" style="margin-top:6px"><button class="btn ghost ed">Editar</button><button class="btn ghost danger del">Borrar</button></div></div>`; }).join('') : '<p class="small muted">Aún no hay notas. Cada lección termina con una pregunta de reflexión que puedes guardar aquí.</p>'}</div>`);
    document.getElementById('dl').onclick = () => {
      const txt = ids.map(id => { const n = N[id], l = K.lessons[id]; return (l ? l.t : id) + ' (' + n.date + ')\n' + n.q + '\n' + n.text + '\n'; }).join('\n---\n\n');
      download('cuaderno-de-campo-cazagbz.txt', 'CAZA GBZ · Cuaderno de campo\n\n' + txt, 'text/plain');
    };
    app.querySelectorAll('.note').forEach(el => {
      const id = el.dataset.id;
      el.querySelector('.del').onclick = () => { if (confirm('¿Borrar esta nota del cuaderno?')) { delete N[id]; C.save(); vCuaderno(); } };
      el.querySelector('.ed').onclick = () => {
        const tt = el.querySelector('.tt'); const ta = document.createElement('textarea'); ta.value = N[id].text; tt.replaceWith(ta);
        const b = el.querySelector('.ed'); b.textContent = 'Guardar'; b.onclick = () => { if (ta.value.trim().length < 3) { C.ui.toast('La nota está vacía'); return; } N[id].text = ta.value.trim(); C.save(); vCuaderno(); };
      };
    });
  }

  function vInsignias() {
    tabs('mas');
    const lv = G.level();
    view(`<h1>Insignias y niveles</h1><div class="card"><h2>Insignias de módulo</h2><div class="badges">${K.modules.map(m => `<div class="medal ${C.state.badges[m.id] ? 'on' : ''}" title="${esc(m.badge.desc)}"><div class="m">${m.num}</div>${esc(m.badge.name)}</div>`).join('')}</div></div>
      <div class="card"><h2>Niveles</h2><ol>${G.LEVELS.map((l, i) => `<li ${i === lv.i ? 'style="font-weight:700;color:var(--pino)"' : ''}>${esc(l.name)} <span class="tiny">desde ${l.xp} XP</span>${i === lv.i ? ' ← estás aquí' : ''}</li>`).join('')}</ol>
      <p class="small muted">XP: ${G.XP.lesson} por lección + ${G.XP.correct} por acierto + ${G.XP.perfect} si la haces perfecta; ${G.XP.review} por acierto en repaso; ${G.XP.exam} por aprobar un examen de módulo; ${G.XP.armas} por un simulacro apto. Repetir una lección da el ${Math.round(G.XP.repeatFactor * 100)} %.</p></div>`);
  }

  function download(name, text, type) {
    const blob = new Blob([text], { type: type || 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  // Tarjeta «Instalar como app»: solo en la versión web y si aún no está instalada
  function instalar() {
    const box = document.getElementById('instalar');
    if (!box || !C.pwa || !C.pwa.web || C.pwa.standalone()) return;
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
    box.innerHTML = `<div class="card"><h2>Instalar como app</h2><p class="small muted">Se abre a pantalla completa, sin la barra del navegador, y funciona sin conexión.</p>` +
      (C.pwa.canPrompt() ? '<button class="btn primary" id="inst">Instalar CAZA GBZ</button>' : `<p class="small">${ios ? 'En Safari: <b>Compartir → Añadir a pantalla de inicio</b>.' : 'En Chrome: menú <b>⋮ → Añadir a pantalla de inicio → Instalar</b>.'}</p>`) + '</div>';
    const b = document.getElementById('inst');
    if (b) b.onclick = async () => { if (await C.pwa.install()) { C.ui.toast('App instalada: ábrela desde su icono'); box.innerHTML = ''; } else instalar(); };
  }
  document.addEventListener('caza-instalable', instalar);

  let verTaps = 0;
  function vAjustes() {
    tabs('mas');
    const S = C.state;
    const realToday = U.ymd(new Date());
    view(`<h1>Ajustes</h1>
      <div class="card"><div class="setrow"><div><label for="npd"><b>Lecciones nuevas al día</b></label><div class="small muted">Tu ritmo. La racha cuenta por días, y para pasar de módulo sigue haciendo falta aprobar el examen.</div></div><select id="npd">${[[1, '1'], [2, '2'], [3, '3'], [0, 'Sin límite']].map(([v, t]) => `<option value="${v}" ${(G.newLimit() === Infinity ? 0 : G.newLimit()) === v ? 'selected' : ''}>${t}</option>`).join('')}</select></div><div class="setrow"><div><b>Corazones</b><div class="small muted">5 al día; un fallo en una lección nueva resta uno. Desactívalos si prefieres estudiar sin límite.</div></div><label class="switch"><input type="checkbox" id="hearts" ${S.settings.hearts ? 'checked' : ''}><span></span></label></div></div>
      <div id="instalar"></div>
      <div class="card"><h2>Copia de seguridad</h2><p class="small muted">El progreso se guarda en este navegador. Exporta una copia de vez en cuando (o para pasarla a otro equipo) e impórtala cuando la necesites.</p>
        <div class="row"><button class="btn primary" id="exp">Exportar progreso (.json)</button><label class="btn" for="imp">Importar copia</label><input type="file" id="imp" accept=".json,application/json" class="sr"></div><div class="err" id="imperr"></div></div>
      <div class="card"><h2>Empezar de cero</h2><p class="small muted">Borra todo el progreso de este navegador. Exporta antes una copia si quieres conservarla.</p><button class="btn danger" id="reset">Borrar todo el progreso</button></div>
      <p class="tiny ver" id="ver">CAZA GBZ · versión ${C.VERSION}</p>
      <div id="test"></div>`);
    instalar();
    document.getElementById('npd').onchange = e => { S.settings.newPerDay = +e.target.value; C.save(); C.ui.toast(S.settings.newPerDay ? 'Lecciones nuevas al día: ' + S.settings.newPerDay : 'Sin límite de lecciones nuevas'); };
    document.getElementById('hearts').onchange = e => { S.settings.hearts = e.target.checked; C.save(); hud(); C.ui.toast(e.target.checked ? 'Corazones activados' : 'Corazones desactivados'); };
    document.getElementById('exp').onclick = () => { download('cazagbz-progreso-' + C.today() + '.json', C.exportJSON()); C.ui.toast('Copia exportada'); };
    document.getElementById('imp').onchange = e => {
      const f = e.target.files[0]; if (!f) return; const err = document.getElementById('imperr'); err.textContent = '';
      const r = new FileReader();
      r.onload = () => { try { if (!confirm('Esto sustituirá tu progreso actual por el de la copia. ¿Continuar?')) return; C.importJSON(r.result); hud(); C.ui.toast('Progreso importado'); vAjustes(); } catch (x) { err.textContent = 'No se pudo importar: ' + x.message; } };
      r.readAsText(f);
    };
    document.getElementById('reset').onclick = () => { if (confirm('¿Borrar TODO el progreso? No se puede deshacer.') && confirm('Confirma otra vez: se borrarán XP, racha, lecciones, cuaderno y repaso.')) { C.reset(); hud(); C.ui.toast('Progreso borrado'); vAjustes(); } };
    const ver = document.getElementById('ver');
    ver.onclick = () => { verTaps++; if (verTaps >= 5) { S.settings.testUnlocked = true; C.save(); verTaps = 0; testPanel(); C.ui.toast('Modo prueba desbloqueado'); } };
    if (S.settings.testUnlocked) testPanel();
    function testPanel() {
      const box = document.getElementById('test');
      box.innerHTML = `<div class="card testpanel"><h2>Modo prueba (oculto)</h2><p class="small">Simula el paso de los días para comprobar la racha, el protector, los corazones, el repaso y el desbloqueo diario. Fecha real: <b>${realToday}</b> · fecha simulada: <b>${C.today()}</b> (${S.settings.dayOffset >= 0 ? '+' : ''}${S.settings.dayOffset}).</p>
        <div class="row"><button class="btn" data-d="1">+1 día</button><button class="btn" data-d="2">+2 días (te saltas uno)</button><button class="btn" data-d="3">+3 días (te saltas dos)</button><button class="btn" data-d="7">+7 días</button><button class="btn" data-r="1">Volver a la fecha real</button></div>
        <div class="row" style="margin-top:10px"><button class="btn" id="fill">Marcar como hechas las lecciones del módulo en curso</button><button class="btn ghost" id="hide">Ocultar modo prueba</button></div>
        <p class="tiny">Las lecciones marcadas aquí no suman XP. Úsalo solo para probar.</p></div>`;
      box.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { S.settings.dayOffset += +b.dataset.d; C.save(); hud(); C.ui.toast('Fecha simulada: ' + C.today()); testPanel(); });
      box.querySelector('[data-r]').onclick = () => { S.settings.dayOffset = 0; C.save(); hud(); testPanel(); };
      box.querySelector('#fill').onclick = () => { const nx = G.nextStep(); if (!nx.module || nx.module.status !== 'full') { C.ui.toast('No hay módulo en curso con contenido'); return; } nx.module.lessons.forEach(l => { if (!S.lessons[l.id]) S.lessons[l.id] = { first: C.today(), last: C.today(), best: 0, total: 0, attempts: 0, test: true }; }); C.save(); C.ui.toast('Lecciones marcadas: el examen ya está disponible'); };
      box.querySelector('#hide').onclick = () => { S.settings.testUnlocked = false; C.save(); box.innerHTML = ''; };
    }
  }

  function vFuentes() {
    tabs('mas');
    const src = {};
    K.modules.forEach(m => (m.lessons || []).forEach(l => (l.src || []).forEach(s => { src[s[1]] = s[0]; })));
    (C.armas.temasLinks || []).forEach((u, i) => { src[u] = 'Guardia Civil · temario de armas, tema ' + (i + 1); });
    view(`<h1>Fuentes y créditos</h1><div class="card soft small"><p>El contenido se ha redactado a partir de normativa oficial (BOE, BOCM, Guardia Civil, Ministerio del Interior, Ministerio de Agricultura, Comunidad de Madrid) y de organismos y asociaciones cinegéticas de España y de fuera. La normativa cambia: antes de cazar, comprueba siempre la orden de vedas y las normas vigentes de tu comunidad.</p>
      <p><b>Aviso:</b> la Ley 4/2026 de Caza y Pesca de la Comunidad de Madrid entra en vigor el 7 de enero de 2027. Sus reglamentos de desarrollo (tipos de licencia, examen, precintos) pueden cambiar detalles.</p>
      <p>Fotos: Wikimedia Commons, a través de las fichas de Wikipedia, con sus licencias libres (autoría en el enlace de cada foto). Escenas 3D: motor GL3D de paneles en WebGL2. Esquemas: propios.</p></div>
      <div class="card"><h2>Fuentes citadas en las lecciones</h2><ul class="small">${Object.keys(src).map(u => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(src[u])}</a></li>`).join('')}</ul></div>`);
  }

  // ---------- Router ----------
  function route() {
    C.scenes && C.scenes.disposeAll();
    const h = (location.hash || '#/hoy').slice(2).split('/');
    try {
      switch (h[0]) {
        case 'hoy': case '': vHoy(); break;
        case 'mapa': vMapa(); break;
        case 'leccion': vLeccion(h[1]); break;
        case 'examen': vExamen(h[1]); break;
        case 'repaso': vRepaso(); break;
        case 'armas': vArmas(); break;
        case 'mas': vMas(); break;
        case 'estadisticas': vStats(); break;
        case 'cuaderno': vCuaderno(); break;
        case 'insignias': vInsignias(); break;
        case 'ajustes': vAjustes(); break;
        case 'fuentes': vFuentes(); break;
        default: vHoy();
      }
    } catch (e) { console.error(e); view('<div class="card warn"><h2>Algo ha fallado</h2><p class="small">' + esc(e.message) + '</p><a class="btn" href="#/hoy">Volver al inicio</a></div>'); }
    hud();
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('online', () => C.ui.toast('Conexión recuperada: se cargarán las fotos'));
  window.addEventListener('offline', () => C.ui.toast('Sin conexión: verás esquemas en lugar de fotos'));
  route();
})(window.CAZA);
