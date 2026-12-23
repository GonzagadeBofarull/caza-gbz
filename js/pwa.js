/* CAZA GBZ · instalación como app y uso sin conexión.
   Solo actúa cuando la app está publicada en una web; al abrir index.html con doble clic no hace nada. */
(function (C) {
  'use strict';
  let prompt = null;
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  C.pwa = {
    web: /^https?:$/.test(location.protocol),
    standalone,
    canPrompt: () => !!prompt,
    async install() { if (!prompt) return false; const p = prompt; prompt = null; p.prompt(); const r = await p.userChoice; return r.outcome === 'accepted'; }
  };
  if (!C.pwa.web) return;
  const link = document.createElement('link'); link.rel = 'manifest'; link.href = 'manifest.json'; document.head.appendChild(link);
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; document.dispatchEvent(new Event('caza-instalable')); });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(e => console.warn('Sin modo sin conexión', e));
  // Pide al navegador que no borre el progreso si falta espacio
  if (standalone() && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
})(window.CAZA);
