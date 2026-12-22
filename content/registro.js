/* CAZA GBZ · registro de contenido.
   Cada archivo content/modulo-XX.js llama a CAZA.content.register({...}).
   Si un módulo se registra dos veces con el mismo id, gana el último (así se sustituye un temario por el módulo completo).

   Esquema de un módulo:
   { id:'m1', num:1, title, short, color, badge:{name, desc}, status:'full'|'syllabus', intro, objectives:[...],
     lessons:[ lección ] , examExtra:[ ejercicios adicionales para el examen de módulo ] }

   Esquema de una lección completa:
   { id:'m1-01', t:'Título', min:12, lvl:1..3, obj:'Objetivo',
     c:[{h:'Subtítulo', p:'HTML'}],                 // concepto clave
     v:[ {k:'foto', w:'Título_Wikipedia', lang:'es', cap, alt, fb:'clave-diagrama'},
         {k:'dia', d:'clave-diagrama', cap}, {k:'3d', s:'armada|tiradero|trayectoria|anatomia'},
         {k:'video', q:'búsqueda', cap} | {k:'video', yt:'ID', cap}, {k:'link', u, l} ],
     fx:'HTML Fuera de España',
     caso:{ s:'situación', q:'¿Qué harías tú?', o:[{t, ok, w:'por qué'}] },
     ex:[ {t:'mc', q, o:[...], a:índice, e}, {t:'tf', q, a:true|false, e}, {t:'ord', q, o:[orden correcto], e},
          {t:'match', q, p:[[a,b],...], e}, {t:'num', q, a:número, tol, u:'unidad', e}, {t:'open', q, h} ],
     r:['idea 1','idea 2','idea 3'], src:[['Etiqueta','https://...']] }
   En un temario (status 'syllabus') cada lección solo lleva { id, t, obj }.
*/
(function (C) {
  'use strict';
  const K = C.content = { modules: [], byId: {}, lessons: {}, order: [] };
  K.register = function (mod) {
    const i = K.modules.findIndex(m => m.id === mod.id);
    if (i >= 0) K.modules.splice(i, 1);
    K.modules.push(mod);
    K.modules.sort((a, b) => a.num - b.num);
    K.reindex();
  };
  K.reindex = function () {
    K.byId = {}; K.lessons = {}; K.order = [];
    K.modules.forEach(m => {
      K.byId[m.id] = m;
      (m.lessons || []).forEach((l, i) => { l.moduleId = m.id; l.index = i; K.lessons[l.id] = l; K.order.push(l.id); });
    });
  };
  K.isFull = l => !!(l && l.ex && l.ex.length);
  // Identificador estable de una pregunta para el repaso espaciado
  K.question = function (qid) {
    const [src, idx] = qid.split('#');
    if (src === 'armas') return C.armas && C.armas.pool[+idx] ? { ex: C.armas.pool[+idx], moduleId: 'armas', label: 'Examen de armas' } : null;
    if (src.startsWith('x-')) { const m = K.byId[src.slice(2)]; return m && m.examExtra && m.examExtra[+idx] ? { ex: m.examExtra[+idx], moduleId: m.id, label: 'Examen ' + m.short } : null; }
    const l = K.lessons[src];
    return l && l.ex && l.ex[+idx] ? { ex: l.ex[+idx], moduleId: l.moduleId, label: l.t } : null;
  };
})(window.CAZA);
