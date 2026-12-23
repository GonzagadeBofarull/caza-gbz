/* CAZA GBZ · núcleo: utilidades, fechas y estado persistente (localStorage) */
window.CAZA = window.CAZA || {};
(function (C) {
  'use strict';
  C.VERSION = '1.2';
  const KEY = 'cazagbz_v1';
  const pad = n => String(n).padStart(2, '0');
  const parts = s => { const [y, m, d] = s.split('-').map(Number); return [y, m - 1, d]; };

  const U = C.util = {
    esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); },
    shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); },
    addDays(s, n) { const [y, m, d] = parts(s); return U.ymd(new Date(y, m, d + n)); },
    diff(a, b) { return Math.round((Date.UTC(...parts(b)) - Date.UTC(...parts(a))) / 864e5); }, // días de a hasta b
    fmt(s, opt) { const [y, m, d] = parts(s); return new Date(y, m, d).toLocaleDateString('es-ES', opt || { weekday: 'long', day: 'numeric', month: 'long' }); },
    weekday(s) { const [y, m, d] = parts(s); return (new Date(y, m, d).getDay() + 6) % 7; }, // 0 = lunes
    el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; },
    clamp(v, a, b) { return Math.max(a, Math.min(b, v)); },
    round(v, n = 0) { const k = Math.pow(10, n); return Math.round(v * k) / k; },
    num(v, n = 0) { return Number(v).toLocaleString('es-ES', { maximumFractionDigits: n, minimumFractionDigits: 0 }); }
  };

  function defaults() {
    return {
      app: 'CAZA GBZ', schema: 1, created: U.ymd(new Date()),
      settings: { hearts: true, newPerDay: 3 /* 0 = sin límite */, dayOffset: 0, testUnlocked: false },
      xp: 0,
      streak: { count: 0, best: 0, last: null, shields: 0, used: 0 },
      hearts: { count: 5, date: null },
      lessons: {},      // id -> {first, last, best, total, attempts}
      newByDate: {},    // fecha -> id de la última lección nueva completada ese día
      exams: {},        // moduleId -> {best, passed, date, attempts}
      armas: { attempts: [], best: 0 },
      srs: {},          // qid -> {ef, int, reps, due, lapses, last}
      notebook: {},     // lessonId -> {q, text, date}
      days: {},         // fecha -> {xp, lessons, reviews, secs, answers, correct}
      acc: {},          // moduleId -> {c, t}
      badges: {},       // moduleId -> fecha
      reviewHearts: 0
    };
  }
  function merge(base, saved) {
    if (!saved || typeof saved !== 'object') return base;
    for (const k of Object.keys(base)) {
      if (saved[k] === undefined) continue;
      if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) base[k] = Object.assign(base[k], saved[k]);
      else base[k] = saved[k];
    }
    return base;
  }

  C.load = function () {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { console.warn('Progreso ilegible, se empieza de cero', e); }
    C.state = merge(defaults(), saved);
    C.storageOK = (function () { try { localStorage.setItem(KEY + '_t', '1'); localStorage.removeItem(KEY + '_t'); return true; } catch (e) { return false; } })();
  };
  C.save = function () {
    try { localStorage.setItem(KEY, JSON.stringify(C.state)); } catch (e) { console.warn('No se pudo guardar', e); }
    if (typeof C.onSave === 'function') { try { C.onSave(); } catch (e) { /* el marcador no debe romper el guardado */ } }
  };
  C.reset = function () { C.state = defaults(); C.save(); };
  C.today = () => U.addDays(U.ymd(new Date()), C.state.settings.dayOffset || 0);

  C.exportJSON = function () {
    return JSON.stringify({ app: 'CAZA GBZ', version: C.VERSION, exportedAt: new Date().toISOString(), state: C.state }, null, 2);
  };
  C.importJSON = function (text) {
    const data = JSON.parse(text);
    if (!data || data.app !== 'CAZA GBZ' || !data.state) throw new Error('El archivo no es una copia de CAZA GBZ.');
    C.state = merge(defaults(), data.state); C.save();
  };
  C.day = function (d) { d = d || C.today(); return C.state.days[d] || (C.state.days[d] = { xp: 0, lessons: 0, reviews: 0, secs: 0, answers: 0, correct: 0 }); };

  C.load();
})(window.CAZA);
