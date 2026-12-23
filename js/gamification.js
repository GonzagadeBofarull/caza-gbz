/* CAZA GBZ · gamificación: XP, niveles, racha con protector, corazones, desbloqueo diario e insignias */
(function (C) {
  'use strict';
  const G = C.game = {};
  const U = C.util;
  const S = () => C.state;

  G.LEVELS = [
    { name: 'Novato de Montería', xp: 0 },
    { name: 'Monaguillo', xp: 150 },
    { name: 'Ojeador', xp: 400 },
    { name: 'Cazador de Campo', xp: 800 },
    { name: 'Rehalero', xp: 1400 },
    { name: 'Montaraz', xp: 2200 },
    { name: 'Mayorazgo del Coto', xp: 3300 },
    { name: 'Maestro de Caza', xp: 4800 }
  ];
  G.XP = { lesson: 15, correct: 5, perfect: 10, repeatFactor: 0.4, review: 2, exam: 50, armas: 30 };
  G.HEARTS = 5;
  G.EXAM_PASS = 0.7;

  G.level = function (xp = S().xp) {
    let i = 0; G.LEVELS.forEach((l, k) => { if (xp >= l.xp) i = k; });
    const cur = G.LEVELS[i], nxt = G.LEVELS[i + 1];
    return { i, n: i + 1, name: cur.name, next: nxt ? nxt.name : null, pct: nxt ? (xp - cur.xp) / (nxt.xp - cur.xp) : 1, toNext: nxt ? nxt.xp - xp : 0 };
  };

  G.addXP = function (n) {
    const before = G.level().i;
    S().xp += Math.round(n); C.day().xp += Math.round(n);
    const after = G.level().i;
    if (after > before) C.ui && C.ui.toast('¡Nuevo nivel: ' + G.LEVELS[after].name + '!');
  };

  // ---- Racha ----
  // Estado mostrado sin modificar nada (al abrir la app)
  G.streakView = function () {
    const st = S().streak, t = C.today();
    if (!st.last) return { count: 0, risk: false, lost: false, shields: st.shields, best: st.best, doneToday: false };
    const gap = U.diff(st.last, t);
    if (gap <= 0) return { count: st.count, doneToday: true, shields: st.shields, best: st.best };
    if (gap === 1) return { count: st.count, doneToday: false, shields: st.shields, best: st.best };
    const missed = gap - 1;
    if (missed <= st.shields) return { count: st.count, doneToday: false, risk: true, shields: st.shields, best: st.best };
    return { count: 0, doneToday: false, lost: true, shields: st.shields, best: st.best };
  };
  // Se llama al terminar cualquier actividad (lección, repaso, examen)
  G.touch = function () {
    const st = S().streak, t = C.today();
    if (st.last === t) return;
    if (!st.last) st.count = 1;
    else {
      const gap = U.diff(st.last, t);
      if (gap === 1) st.count++;
      else if (gap > 1) {
        const missed = gap - 1;
        if (missed <= st.shields) { st.shields -= missed; st.used += missed; st.count++; C.ui && C.ui.toast('Protector de racha usado: tu racha sigue viva'); }
        else st.count = 1;
      }
    }
    st.last = t;
    if (st.count > st.best) st.best = st.count;
    if (st.count > 0 && st.count % 7 === 0 && st.shields < 1) { st.shields = 1; C.ui && C.ui.toast('Has ganado un protector de racha (7 días seguidos)'); }
  };

  // ---- Corazones ----
  G.hearts = function () {
    const h = S().hearts, t = C.today();
    if (h.date !== t) { h.count = G.HEARTS; h.date = t; }
    return S().settings.hearts ? h.count : Infinity;
  };
  G.loseHeart = function () { if (!S().settings.hearts) return; G.hearts(); S().hearts.count = Math.max(0, S().hearts.count - 1); };
  G.reviewCorrect = function () { // cada 5 aciertos en el repaso recuperas un corazón
    if (!S().settings.hearts) return;
    G.hearts(); S().reviewHearts = (S().reviewHearts || 0) + 1;
    if (S().reviewHearts >= 5) { S().reviewHearts = 0; if (S().hearts.count < G.HEARTS) { S().hearts.count++; C.ui && C.ui.toast('Recuperas un corazón por tu repaso'); } }
  };

  // ---- Progresión y desbloqueo diario ----
  G.moduleUnlocked = function (m) {
    const mods = C.content.modules; const i = mods.indexOf(m);
    if (i <= 0) return true;
    const prev = mods[i - 1];
    return !!(S().exams[prev.id] && S().exams[prev.id].passed);
  };
  G.lessonDone = id => !!S().lessons[id];
  G.moduleProgress = function (m) {
    const ls = m.lessons || []; const done = ls.filter(l => G.lessonDone(l.id)).length;
    return { done, total: ls.length, pct: ls.length ? done / ls.length : 0, allDone: ls.length > 0 && done === ls.length && m.status === 'full' };
  };
  // Lecciones nuevas por día: ajuste newPerDay (0 = sin límite). Se cuentan por la fecha en que se hicieron por primera vez.
  G.newLimit = () => { const n = S().settings.newPerDay; return n === 0 ? Infinity : (n > 0 ? n : 3); };
  G.newCountToday = () => { const t = C.today(); return Object.values(S().lessons).filter(r => r.first === t && !r.test).length; };
  G.newDoneToday = () => G.newCountToday() >= G.newLimit();
  // Siguiente paso del camino: {type:'lesson'|'exam'|'pending'|'end', lesson, module}
  G.nextStep = function () {
    for (const m of C.content.modules) {
      if (!G.moduleUnlocked(m)) return { type: 'locked', module: m };
      if (m.status !== 'full') return { type: 'pending', module: m };
      const l = m.lessons.find(x => !G.lessonDone(x.id));
      if (l) return { type: 'lesson', lesson: l, module: m };
      if (!(S().exams[m.id] && S().exams[m.id].passed)) return { type: 'exam', module: m };
    }
    return { type: 'end' };
  };
  // ¿Se puede abrir esta lección?
  G.lessonAccess = function (l) {
    const m = C.content.byId[l.moduleId];
    if (!C.content.isFull(l)) return { ok: false, why: 'Contenido pendiente de generar.' };
    if (G.lessonDone(l.id)) return { ok: true, review: true };
    if (!G.moduleUnlocked(m)) return { ok: false, why: 'Aprueba el examen del módulo anterior para abrir este.' };
    const nx = G.nextStep();
    if (!nx.lesson || nx.lesson.id !== l.id) return { ok: false, why: 'Las lecciones se abren en orden: completa antes la anterior.' };
    if (G.newDoneToday()) return { ok: false, why: 'Hoy ya has completado tus lecciones nuevas (' + G.newLimit() + '). Mañana se abre la siguiente; mientras, repasa. Puedes cambiar el ritmo en Ajustes.' };
    if (G.hearts() <= 0) return { ok: false, why: 'Te has quedado sin corazones. Haz un repaso para recuperar uno o vuelve mañana.' };
    return { ok: true };
  };

  // ---- Registro de resultados ----
  G.answer = function (moduleId, ok) {
    const a = S().acc[moduleId] || (S().acc[moduleId] = { c: 0, t: 0 });
    a.t++; if (ok) a.c++;
    const d = C.day(); d.answers++; if (ok) d.correct++;
  };
  G.finishLesson = function (l, correct, total, secs) {
    const t = C.today(); const prev = S().lessons[l.id];
    const isNew = !prev;
    let xp = G.XP.lesson + correct * G.XP.correct + (correct === total && total > 0 ? G.XP.perfect : 0);
    if (!isNew) xp = Math.round(xp * G.XP.repeatFactor);
    const rec = prev || { first: t, best: 0, total, attempts: 0 };
    rec.last = t; rec.attempts++; rec.total = total; rec.best = Math.max(rec.best, correct);
    S().lessons[l.id] = rec;
    if (isNew) S().newByDate[t] = l.id;
    const d = C.day(); d.lessons++; d.secs += Math.min(secs, 3600);
    G.addXP(xp); G.touch(); C.save();
    return { xp, isNew };
  };
  G.finishExam = function (m, correct, total, secs) {
    const pct = total ? correct / total : 0, passed = pct >= G.EXAM_PASS;
    const e = S().exams[m.id] || { best: 0, passed: false, attempts: 0 };
    const first = passed && !e.passed;
    e.attempts++; e.best = Math.max(e.best, pct); e.date = C.today(); if (passed) e.passed = true;
    S().exams[m.id] = e;
    if (first) S().badges[m.id] = C.today();
    C.day().secs += Math.min(secs, 3600);
    G.addXP(first ? G.XP.exam : Math.round(correct * 1)); G.touch(); C.save();
    return { pct, passed, first };
  };
  G.addSeconds = function (s) { C.day().secs += Math.min(s, 3600); };

  G.studyHours = function () { return Object.values(S().days).reduce((a, d) => a + (d.secs || 0), 0) / 3600; };
  G.activeDays = function () { return Object.values(S().days).filter(d => d.xp > 0 || d.lessons || d.reviews).length; };
})(window.CAZA);
