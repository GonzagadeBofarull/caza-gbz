/* CAZA GBZ · repaso espaciado (SM-2 simplificado)
   - Una pregunta fallada entra en el repaso para mañana.
   - En el repaso: acierto -> el intervalo crece (1, 3, luego intervalo x facilidad); fallo -> vuelve a 1 día.
   - La facilidad (ef) baja con los fallos (mín. 1,3) y sube un poco con los aciertos fáciles. */
(function (C) {
  'use strict';
  const S = C.srs = {};
  const st = () => C.state.srs;
  const gradable = ex => ex && ['mc', 'tf', 'ord', 'match', 'num'].includes(ex.t);

  // Fallo en lección o examen: entra (o vuelve) al repaso
  S.fail = function (qid, ex) {
    if (!gradable(ex)) return;
    const it = st()[qid] || { ef: 2.5, int: 0, reps: 0, lapses: 0 };
    it.reps = 0; it.int = 1; it.lapses++; it.ef = Math.max(1.3, it.ef - 0.2);
    it.due = C.util.addDays(C.today(), 1); it.last = C.today();
    st()[qid] = it;
  };
  // Respuesta dentro de la sesión de repaso. q: 5 fácil, 4 bien, 2 fallo
  S.grade = function (qid, ok, q) {
    const it = st()[qid]; if (!it) return;
    q = ok ? (q || 4) : 2;
    if (!ok) { it.reps = 0; it.int = 1; it.lapses++; }
    else { it.reps++; it.int = it.reps === 1 ? 1 : it.reps === 2 ? 3 : Math.round(it.int * it.ef); }
    it.ef = Math.max(1.3, it.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
    it.due = C.util.addDays(C.today(), Math.max(1, it.int)); it.last = C.today();
    if (ok && it.int > 120) delete st()[qid]; // dominada: sale del repaso
  };
  S.due = function () {
    const t = C.today();
    return Object.keys(st()).filter(k => st()[k].due <= t && C.content.question(k)).sort((a, b) => st()[a].due.localeCompare(st()[b].due));
  };
  S.counts = function () {
    const t = C.today(), t1 = C.util.addDays(t, 1), t7 = C.util.addDays(t, 7);
    let hoy = 0, man = 0, sem = 0;
    Object.keys(st()).forEach(k => { const d = st()[k].due; if (!C.content.question(k)) return; if (d <= t) hoy++; else if (d <= t1) man++; else if (d <= t7) sem++; });
    return { hoy, man, sem, total: Object.keys(st()).length };
  };
})(window.CAZA);
