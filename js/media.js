/* CAZA GBZ · fotos reales y vídeos enlazados desde internet, con sustitución limpia sin conexión.
   Las fotos se obtienen de la ficha de Wikipedia (imágenes de Wikimedia Commons con licencia libre).
   Sin conexión, o si la foto no carga, se muestra un esquema propio con su descripción. */
(function (C) {
  'use strict';
  const M = C.media = {};
  const U = C.util;
  const CACHE = 'cazagbz_img';
  let cache = {};
  try { cache = JSON.parse(localStorage.getItem(CACHE) || '{}'); } catch (e) { cache = {}; }
  const saveCache = () => { try { localStorage.setItem(CACHE, JSON.stringify(cache)); } catch (e) {} };

  async function resolve(title, lang) {
    const key = (lang || 'es') + ':' + title;
    if (cache[key] && cache[key].src) return cache[key];
    for (const lg of [lang || 'es', 'en']) {
      try {
        const r = await fetch('https://' + lg + '.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(title), { headers: { Accept: 'application/json' } });
        if (!r.ok) continue;
        const j = await r.json();
        const img = j.originalimage && j.originalimage.width <= 2000 ? j.originalimage : (j.thumbnail || j.originalimage);
        if (img && img.source) {
          const src = img.source.replace(/\/(\d+)px-/, (a, n) => '/' + Math.max(+n, 960) + 'px-');
          const val = { src, thumb: j.thumbnail ? j.thumbnail.source : img.source, page: j.content_urls && j.content_urls.desktop ? j.content_urls.desktop.page : '', title: j.title };
          cache[key] = val; saveCache(); return val;
        }
      } catch (e) { /* sin red o bloqueado */ }
    }
    return null;
  }

  function fallback(fig, v, msg) {
    const ph = fig.querySelector('.ph');
    const svg = v.fb && C.diagrams[v.fb] ? C.diagrams[v.fb]() : C.diagrams.foto(v.alt || v.cap || '');
    ph.innerHTML = '<div class="fb">' + svg + '</div>';
    if (msg) { const n = U.el('<div class="offline-note">' + U.esc(msg) + '</div>'); fig.insertBefore(n, ph); }
  }

  M.photo = function (v) {
    const fig = U.el('<figure class="media"><div class="ph"><span class="tiny">Cargando foto…</span></div><figcaption>' + (v.cap || '') +
      '<span class="credit">' + U.esc(v.alt ? 'Descripción: ' + v.alt : '') + '</span></figcaption></figure>');
    if (!navigator.onLine) { fallback(fig, v, 'Sin conexión: se muestra un esquema en lugar de la foto.'); return fig; }
    resolve(v.w, v.lang).then(info => {
      if (!info) return fallback(fig, v, 'No se ha podido cargar la foto: se muestra un esquema.');
      const ph = fig.querySelector('.ph');
      const img = new Image();
      img.alt = v.alt || v.cap || info.title; img.decoding = 'async';
      let settled = false;
      const fail = () => { if (settled) return; settled = true; fallback(fig, v, 'No se ha podido cargar la foto: se muestra un esquema.'); };
      const timer = setTimeout(fail, 15000);
      img.onload = () => { if (settled) return; settled = true; clearTimeout(timer); ph.innerHTML = ''; ph.appendChild(img); };
      img.onerror = () => { if (img.src !== info.thumb) img.src = info.thumb; else { clearTimeout(timer); fail(); } };
      img.src = info.src;
      const cr = fig.querySelector('.credit');
      cr.innerHTML = (v.alt ? U.esc('Descripción: ' + v.alt) + ' · ' : '') + 'Foto: Wikimedia Commons (licencia libre)' + (info.page ? ' · <a href="' + U.esc(info.page) + '" target="_blank" rel="noopener">ver ficha y autoría</a>' : '');
    });
    return fig;
  };

  M.video = function (v) {
    if (v.yt && navigator.onLine) {
      return U.el('<div class="videobox" style="display:block"><iframe src="https://www.youtube-nocookie.com/embed/' + U.esc(v.yt) + '" title="' + U.esc(v.cap || 'Vídeo') + '" allowfullscreen loading="lazy"></iframe><div class="small muted" style="margin-top:6px">' + U.esc(v.cap || '') + '</div></div>');
    }
    const url = v.u || ('https://www.youtube.com/results?search_query=' + encodeURIComponent(v.q || v.cap || 'caza'));
    const off = navigator.onLine ? '' : '<div class="tiny">Sin conexión: el enlace se abrirá cuando vuelvas a tener red.</div>';
    return U.el('<div class="videobox"><div class="play" aria-hidden="true">▶</div><div><b>Referencia en vídeo</b><div class="small">' + U.esc(v.cap || '') +
      '</div><a class="small" href="' + U.esc(url) + '" target="_blank" rel="noopener">' + (v.u ? 'Abrir vídeo' : 'Buscar vídeos formativos: «' + U.esc(v.q) + '»') + '</a>' + off + '</div></div>');
  };

  M.link = function (v) {
    return U.el('<div class="videobox"><div class="play" style="background:var(--pino)" aria-hidden="true">↗</div><div><b>Fuente oficial</b><div class="small"><a href="' + U.esc(v.u) + '" target="_blank" rel="noopener">' + U.esc(v.l) + '</a></div></div></div>');
  };

  M.diagram = function (v) {
    const f = C.diagrams[v.d];
    return U.el('<div class="diagram">' + (f ? f() : '') + (v.cap ? '<div class="cap">' + v.cap + '</div>' : '') + '</div>');
  };

  M.render = function (v) {
    if (v.k === 'foto') return M.photo(v);
    if (v.k === 'video') return M.video(v);
    if (v.k === 'link') return M.link(v);
    if (v.k === 'dia') return M.diagram(v);
    if (v.k === '3d') return C.scenes.mount(v.s, v);
    return U.el('<div></div>');
  };
})(window.CAZA);
