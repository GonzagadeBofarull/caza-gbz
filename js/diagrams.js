/* CAZA GBZ · esquemas SVG propios (funcionan sin conexión y sirven de sustituto de las fotos) */
(function (C) {
  'use strict';
  const E = s => C.util.esc(s);
  const P = '#2f4a2b', P2 = '#4e6b3a', P3 = '#dfe7d4', O = '#b7862b', O2 = '#f5e6c4', R = '#a33a2a', R2 = '#f6dcd6', T = '#1f2a1c', T2 = '#55604f', S = '#e9e4d8', N = '#e8641c';
  const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${E(label || '')}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,Segoe UI,Arial" font-size="13">${body}</svg>`;
  const box = (x, y, w, h, fill, stroke, t1, t2, tc) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}"/>` +
    `<text x="${x + w / 2}" y="${y + (t2 ? h / 2 - 3 : h / 2 + 5)}" text-anchor="middle" font-weight="700" fill="${tc || T}">${E(t1)}</text>` +
    (t2 ? `<text x="${x + w / 2}" y="${y + h / 2 + 14}" text-anchor="middle" font-size="11.5" fill="${tc || T2}">${E(t2)}</text>` : '');
  const arrow = (x1, y1, x2, y2, c) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c || T2}" stroke-width="2" marker-end="url(#ah)"/>`;
  // Secuencia de pasos con texto que se ajusta dentro de cada caja
  const steps = (items, hi, label) => svg(640, 160, defs + items.map((s, i) => {
    const x = 6 + i * 127, on = hi.includes(i);
    return `<rect x="${x}" y="22" width="115" height="118" rx="10" fill="${on ? O2 : P3}" stroke="${on ? O : P2}"/><circle cx="${x + 57.5}" cy="44" r="13" fill="${on ? O : P}"/><text x="${x + 57.5}" y="49" text-anchor="middle" fill="#fff" font-weight="800">${i + 1}</text>` +
      `<foreignObject x="${x + 6}" y="62" width="103" height="76"><div xmlns="http://www.w3.org/1999/xhtml" style="font:12px/1.25 system-ui;color:${T};text-align:center">${E(s)}</div></foreignObject>` + (i < items.length - 1 ? arrow(x + 117, 81, x + 129, 81) : '');
  }).join(''), label);
  // Tabla con texto ajustado: head = títulos de columna, rows = filas, ws = anchos (suman 624)
  const table = (head, rows, ws, rh, label, note) => {
    const H = 8 + 34 + rows.length * rh + (note ? 30 : 8);
    const xs = ws.reduce((a, w, i) => (a.push(i ? a[i - 1] + ws[i - 1] : 8), a), []);
    const cell = (x, y, w, h, html, bold, col) => `<foreignObject x="${x + 4}" y="${y + 3}" width="${w - 8}" height="${h - 6}"><div xmlns="http://www.w3.org/1999/xhtml" style="font:${bold ? 700 : 400} 13.5px/1.25 system-ui;color:${col || T}">${html}</div></foreignObject>`;
    return svg(640, H, `<rect width="640" height="${H}" fill="${S}"/><rect x="8" y="8" width="624" height="34" rx="6" fill="${P}"/>` +
      head.map((h, i) => cell(xs[i], 12, ws[i], 30, E(h), true, '#fff')).join('') +
      rows.map((r, j) => `<rect x="8" y="${42 + j * rh}" width="624" height="${rh}" fill="${j % 2 ? '#f4f1e8' : '#fff'}"/>` + r.map((c, i) => cell(xs[i], 42 + j * rh, ws[i], rh, E(c), i === 0)).join('')).join('') +
      (note ? `<text x="10" y="${H - 10}" font-size="12" fill="${T2}">${E(note)}</text>` : ''), label);
  };
  const defs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${T2}"/></marker></defs>`;

  // Siluetas sencillas de especies (vista lateral, mirando a la derecha)
  const sil = {
    ciervo: `<path d="M60 120 C60 95 85 85 120 85 L215 82 C235 80 245 70 252 55 L262 30 C266 24 276 24 282 30 L292 44 C298 52 300 60 292 64 L270 70 C262 85 258 98 250 108 C246 118 242 126 236 128 L236 178 L226 178 L222 132 L140 134 L132 178 L122 178 L118 134 C98 136 84 134 76 128 L72 178 L62 178 Z" fill="${P2}"/><path d="M268 30 L256 6 M262 18 L248 14 M270 30 L286 4 M280 16 L296 12 M276 24 L292 26" stroke="${P}" stroke-width="4" stroke-linecap="round" fill="none"/>`,
    jabali: `<path d="M50 120 C48 92 80 78 120 76 L200 76 C232 78 250 90 262 104 L292 118 C298 122 296 132 288 134 L262 138 C254 146 244 150 234 150 L232 178 L222 178 L218 152 L130 152 L126 178 L116 178 L112 150 C86 150 66 144 58 136 L56 178 L46 178 Z" fill="#5b4a3a"/><path d="M120 76 C140 64 170 62 200 70" stroke="#3b2f25" stroke-width="6" fill="none"/><path d="M280 126 l10 -8" stroke="#f3efe4" stroke-width="3"/>`,
    corzo: `<path d="M90 120 C90 100 110 92 140 92 L210 90 C226 88 234 80 238 66 L244 46 C248 40 256 40 260 46 L268 58 C272 64 272 70 266 72 L252 76 C246 90 242 100 236 108 L232 178 L224 178 L220 116 L150 118 L144 178 L136 178 L132 118 C112 118 100 116 96 112 L94 178 L86 178 Z" fill="${P2}"/><path d="M248 44 L244 22 M246 30 L238 26 M252 44 L258 22" stroke="${P}" stroke-width="3.5" stroke-linecap="round" fill="none"/>`,
    cabra: `<path d="M70 120 C70 96 92 86 124 86 L208 84 C226 84 236 76 242 64 L250 48 C254 42 262 42 266 48 L276 62 C280 70 276 76 268 78 L256 82 C250 96 246 104 240 110 L236 178 L227 178 L222 122 L142 124 L136 178 L127 178 L122 124 C100 124 86 120 80 114 L78 178 L69 178 Z" fill="#7a6a55"/><path d="M252 46 C236 20 212 14 196 24" stroke="#5b4a3a" stroke-width="7" stroke-linecap="round" fill="none"/>`,
  };
  const species = (k, label) => svg(340, 200, `<rect width="340" height="200" fill="${S}"/><line x1="20" y1="179" x2="320" y2="179" stroke="${T2}" stroke-width="1"/>${sil[k]}<text x="14" y="22" font-weight="700" fill="${T}">${E(label)}</text>`, label);

  const D = C.diagrams = {
    foto: alt => svg(400, 200, `<rect width="400" height="200" fill="${S}"/><path d="M0 170 L80 110 L140 150 L220 70 L300 140 L340 115 L400 160 L400 200 L0 200Z" fill="${P3}"/><path d="M0 185 L120 140 L210 175 L300 130 L400 180 L400 200 L0 200Z" fill="${P2}" opacity=".5"/><circle cx="330" cy="50" r="18" fill="${O2}"/><text x="200" y="40" text-anchor="middle" font-weight="700" fill="${T}">Foto no disponible sin conexión</text><foreignObject x="30" y="52" width="340" height="80"><div xmlns="http://www.w3.org/1999/xhtml" style="font:13px system-ui;color:${T2};text-align:center">${E(alt)}</div></foreignObject>`, alt),
    ciervo: () => species('ciervo', 'Ciervo ibérico (silueta)'),
    jabali: () => species('jabali', 'Jabalí (silueta)'),
    corzo: () => species('corzo', 'Corzo (silueta)'),
    cabra: () => species('cabra', 'Macho de cabra montés (silueta)'),

    'marco-legal': () => svg(640, 330, defs +
      box(20, 15, 600, 52, '#eaf0f4', '#cfdbe4', 'Unión Europea', 'Directiva Aves 2009/147/CE · Directiva Hábitats 92/43/CEE · plomo en humedales') + arrow(320, 67, 320, 84) +
      box(20, 86, 600, 62, P3, P2, 'Estado (legislación básica)', 'Constitución art. 148.1.11.ª · Ley 42/2007 Patrimonio Natural · Reglamento de Armas · RD 63/1994 seguro') + arrow(320, 148, 320, 166) +
      box(20, 168, 600, 62, O2, O, 'Comunidad autónoma (Madrid)', 'Ley 4/2026 de Caza y Pesca (en vigor 7-1-2027) · antes, Ley 1/1970 y Reglamento de 1971') + arrow(320, 230, 320, 248) +
      box(20, 250, 290, 62, '#fff', '#d9d3c4', 'Órdenes y vedas', 'periodos, cupos, desarrollo') + box(330, 250, 290, 62, '#fff', '#d9d3c4', 'Plan técnico del coto', 'qué, cuánto y cómo se caza'), 'Jerarquía de normas de caza'),

    'ruta-licencia': () => svg(640, 150, defs +
      [['Curso', 'Federación Madrileña'], ['Examen', 'del cazador'], ['Seguro RC', 'si usas armas de fuego'], ['Licencia', 'Comunidad de Madrid'], ['Interautonómica', '10 CCAA · 70 €']].map((s, i) => box(8 + i * 127, 40, 112, 70, i === 1 ? O2 : P3, i === 1 ? O : P2, s[0], s[1]) + (i < 4 ? arrow(120 + i * 127, 75, 133 + i * 127, 75) : '')).join('') +
      `<text x="320" y="26" text-anchor="middle" font-weight="700" fill="${T}">Camino a cazar en Madrid (y en otras 9 comunidades)</text><text x="320" y="138" text-anchor="middle" font-size="11.5" fill="${T2}">Licencias de armas (D/E) aparte: Guardia Civil, examen teórico y práctico</text>`, 'Ruta para obtener la licencia'),

    documentos: () => svg(640, 220, [['DNI', 'o documento de identidad'], ['Licencia de caza', 'válida en Madrid'], ['Licencia y guía del arma', 'si usas armas'], ['Seguro RC del cazador', 'si usas armas de fuego'], ['Autorización del titular', 'especies, modalidades, cupos, jornadas'], ['Documentos de los perros', 'y autorizaciones especiales']]
      .map((s, i) => box(10 + (i % 3) * 210, 20 + Math.floor(i / 3) * 100, 200, 80, '#fff', '#d9d3c4', '☐ ' + s[0], s[1])).join(''), 'Documentación que debe llevar el cazador'),

    'calendario-madrid': () => {
      const m = ['Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic', 'Ene', 'Feb', 'Mar'];
      const x0 = 150, cw = 40; const xm = (mo, d) => x0 + (mo + (d - 1) / 30) * cw; // mo: índice desde abril
      const bar = (y, a, b, col, txt) => `<rect x="${a}" y="${y}" width="${b - a}" height="22" rx="5" fill="${col}"/><text x="${a + 6}" y="${y + 15}" font-size="11" fill="#fff" font-weight="700">${E(txt)}</text>`;
      return svg(640, 230, m.map((t, i) => `<text x="${x0 + i * cw + cw / 2}" y="22" text-anchor="middle" font-size="11" fill="${T2}">${t}</text><line x1="${x0 + i * cw}" y1="30" x2="${x0 + i * cw}" y2="200" stroke="#e4dfd2"/>`).join('') +
        `<text x="10" y="55" font-size="12" fill="${T}">Media veda</text>` + bar(40, xm(4, 20), xm(5, 22), O, '20 ago–22 sep') +
        `<text x="10" y="90" font-size="12" fill="${T}">Caza menor</text>` + bar(75, xm(6, 8), xm(10, 8), P2, '8 oct–8 feb') +
        `<text x="10" y="125" font-size="12" fill="${T}">Ciervo, gamo, muflón</text>` + bar(110, xm(5, 1), xm(6, 7), '#7a6a55', 'Rececho') + bar(110, xm(6, 8), xm(10, 21), P, '8 oct–21 feb, todas') +
        `<text x="10" y="160" font-size="12" fill="${T}">Caza intensiva</text>` + bar(145, xm(5, 1), xm(11, 31), '#8a8f80', '1 sep–31 mar') +
        `<text x="10" y="200" font-size="11" fill="${T2}">Temporada: 1 de abril–31 de marzo. Corzo, cabra montés y jabalí tienen periodos propios (anexo II). Consulta siempre la orden vigente.</text>`, 'Periodos hábiles en Madrid según el anexo II de la Ley 4/2026');
    },

    'zonas-seguridad': () => svg(640, 300, `<rect width="640" height="300" fill="#f3f0e6"/>` +
      `<circle cx="150" cy="150" r="120" fill="${R2}" stroke="${R}" stroke-dasharray="5 4"/><circle cx="150" cy="150" r="45" fill="${S}" stroke="${T2}"/><text x="150" y="146" text-anchor="middle" font-weight="700">Núcleo</text><text x="150" y="162" text-anchor="middle" font-size="11">de población</text><text x="150" y="258" text-anchor="middle" font-weight="700" fill="${R}">150 m</text>` +
      `<rect x="330" y="20" width="290" height="40" fill="${S}" stroke="${T2}"/><rect x="330" y="0" width="290" height="20" fill="${R2}"/><rect x="330" y="60" width="290" height="20" fill="${R2}"/><text x="475" y="45" text-anchor="middle" font-weight="700">Carretera / vía férrea</text><text x="475" y="96" text-anchor="middle" font-size="12" fill="${R}">50 m a cada lado de la arista exterior</text>` +
      `<rect x="360" y="130" width="40" height="34" fill="${S}" stroke="${T2}"/><circle cx="380" cy="147" r="58" fill="none" stroke="${R}" stroke-dasharray="5 4"/><text x="452" y="140" font-size="12">Casa aislada, parque,</text><text x="452" y="156" font-size="12">camino público: 50 m</text>` +
      `<circle cx="380" cy="250" r="8" fill="${T2}"/><circle cx="395" cy="256" r="8" fill="${T2}"/><circle cx="366" cy="258" r="8" fill="${T2}"/><circle cx="380" cy="252" r="44" fill="none" stroke="${R}" stroke-dasharray="5 4"/><text x="452" y="248" font-size="12">Rebaños, personas, eventos</text><text x="452" y="264" font-size="12">y pruebas deportivas: 100 m</text>`,
      'Distancias en las que no se pueden llevar armas listas: Ley 4/2026 de Madrid, art. 41'),

    colectivas: () => svg(640, 200, box(10, 30, 200, 120, P3, P2, 'Montería', '≥ 500 ha · 1 puesto/10 ha') + box(220, 30, 200, 120, O2, O, 'Gancho', '250–500 ha · 1 puesto/10 ha') + box(430, 30, 200, 120, S, T2, 'Batida', '50–250 ha · 1 puesto/15 ha') +
      `<text x="110" y="125" text-anchor="middle" font-size="11.5" fill="${T2}">1 rehala cada 40 ha</text><text x="320" y="125" text-anchor="middle" font-size="11.5" fill="${T2}">1 rehala cada 40 ha</text><text x="530" y="125" text-anchor="middle" font-size="11.5" fill="${T2}">1 rehala cada 50 ha</text>` +
      `<text x="320" y="185" text-anchor="middle" font-size="12" fill="${T2}">Las tres necesitan autorización de la Comunidad (art. 38) · Rehala: de 18 a 40 perros</text>`, 'Cacerías colectivas de caza mayor en Madrid: anexo III de la Ley 4/2026'),

    'cuatro-reglas': () => svg(640, 220, [['1', 'Toda arma está cargada', 'trátala siempre como tal'], ['2', 'Cañón en dirección segura', 'nunca hacia lo que no quieras destruir'], ['3', 'Dedo fuera del disparador', 'hasta decidir disparar'], ['4', 'Identifica blanco y fondo', 'qué es y qué hay detrás']]
      .map((s, i) => `<circle cx="${80 + i * 160}" cy="60" r="34" fill="${i === 3 ? N : P}"/><text x="${80 + i * 160}" y="70" text-anchor="middle" font-size="28" font-weight="800" fill="#fff">${s[0]}</text><text x="${80 + i * 160}" y="125" text-anchor="middle" font-weight="700" font-size="12.5">${E(s[1])}</text><foreignObject x="${10 + i * 160}" y="135" width="140" height="60"><div xmlns="http://www.w3.org/1999/xhtml" style="font:11.5px system-ui;color:${T2};text-align:center">${E(s[2])}</div></foreignObject>`).join(''), 'Las cuatro reglas universales de seguridad con armas'),

    'sector-30': () => {
      const cx = 320, cy = 110, r = 95, a = d => [cx + r * Math.cos(d * Math.PI / 180), cy + r * Math.sin(d * Math.PI / 180)];
      const wedge = (d1, d2, col) => { const p1 = a(d1), p2 = a(d2); return `<path d="M${cx} ${cy} L${p1[0]} ${p1[1]} A${r} ${r} 0 0 1 ${p2[0]} ${p2[1]} Z" fill="${col}"/>`; };
      return svg(640, 230, `<rect width="640" height="230" fill="#f3f0e6"/><rect x="0" y="0" width="640" height="95" fill="${P3}"/><text x="12" y="20" font-weight="700" fill="${P}">Mancha que se bate</text>` +
        wedge(-30, 30, R2) + wedge(150, 210, R2) + wedge(30, 150, '#cfe6cc') + wedge(210, 330, '#e4e0d3') +
        `<line x1="40" y1="${cy}" x2="600" y2="${cy}" stroke="${O}" stroke-width="3" stroke-dasharray="8 6"/>` +
        [70, 320, 570].map((x, i) => `<circle cx="${x}" cy="${cy}" r="11" fill="${N}"/><text x="${x}" y="${cy + 4}" text-anchor="middle" fill="#fff" font-weight="800" font-size="11">${i + 1}</text>`).join('') +
        `<text x="430" y="${cy - 8}" font-size="11.5" fill="${R}" font-weight="700">30° prohibido</text><text x="140" y="${cy - 8}" font-size="11.5" fill="${R}" font-weight="700">30° prohibido</text><text x="${cx}" y="${cy + 70}" text-anchor="middle" font-weight="700" fill="${P}">Sector de tiro: atrás, a res pasada (120°)</text><text x="${cx}" y="${cy - 55}" text-anchor="middle" font-size="11.5" fill="${T2}">Al frente: no se tira hacia la mancha salvo batidores desenfilados</text><text x="12" y="222" font-size="11" fill="${T2}">Línea de puestos (cortadero). Regla práctica de los 30° respecto a la línea que te une con tus vecinos.</text>`, 'Regla de los 30 grados en montería');
    },

    alcances: () => {
      const rows = [['Perdigón 2,5 mm', 250, O], ['Perdigón 3,5 mm', 350, O], ['Bala de escopeta', 1500, P2], ['Rifle .308 Win', 4500, R]];
      return svg(640, 210, rows.map((r, i) => `<text x="10" y="${40 + i * 40}" font-size="12.5">${r[0]}</text><rect x="150" y="${26 + i * 40}" width="${r[1] / 4500 * 450}" height="20" rx="4" fill="${r[2]}"/><text x="${158 + r[1] / 4500 * 450}" y="${41 + i * 40}" font-size="12" font-weight="700">≈ ${C.util.num(r[1])} m</text>`).join('') +
        `<text x="10" y="200" font-size="11" fill="${T2}">Alcance máximo aproximado con el ángulo más desfavorable (≈ 30–35°). Perdigón: regla práctica ≈ 100 × diámetro en mm.</text>`, 'Alcances máximos aproximados');
    },

    rebote: () => svg(640, 200, defs + `<rect width="640" height="200" fill="#eef1e6"/><rect x="0" y="150" width="640" height="50" fill="#bfae8a"/><ellipse cx="330" cy="152" rx="40" ry="8" fill="#8a8f80"/>` +
      `<path d="M30 110 L320 150" stroke="${T}" stroke-width="2.5"/><path d="M330 148 L620 60" stroke="${R}" stroke-width="2.5" stroke-dasharray="6 5"/><path d="M330 148 L620 110" stroke="${R}" stroke-width="2" stroke-dasharray="6 5"/><path d="M330 148 L600 20" stroke="${R}" stroke-width="2" stroke-dasharray="6 5"/>` +
      `<text x="30" y="100" font-size="12">Disparo rasante</text><text x="300" y="185" font-size="12" fill="#fff" font-weight="700">piedra · agua · suelo helado</text><text x="460" y="40" font-size="12" fill="${R}" font-weight="700">Rebote: dirección imprevisible</text>`, 'Rebotes en ángulos rasantes'),

    pas: () => svg(640, 170, defs + [['P', 'Proteger', 'descarga armas, para la cacería, zona segura'], ['A', 'Avisar', '112 · ubicación exacta · qué ha pasado'], ['S', 'Socorrer', 'hemorragia, vía aérea, abrigo, no mover si no es preciso']]
      .map((s, i) => `<circle cx="${70 + i * 215}" cy="55" r="34" fill="${[N, O, R][i]}"/><text x="${70 + i * 215}" y="66" text-anchor="middle" font-size="30" font-weight="800" fill="#fff">${s[0]}</text><text x="${115 + i * 215}" y="50" font-weight="700">${s[1]}</text><foreignObject x="${110 + i * 215}" y="56" width="100" height="100"><div xmlns="http://www.w3.org/1999/xhtml" style="font:11.5px system-ui;color:${T2}">${E(s[2])}</div></foreignObject>` + (i < 2 ? arrow(205 + i * 215, 55, 228 + i * 215, 55) : '')).join(''), 'Conducta PAS: proteger, avisar, socorrer'),

    'zona-vital': () => svg(340, 210, `<rect width="340" height="210" fill="${S}"/>` + sil.ciervo + `<ellipse cx="214" cy="118" rx="26" ry="20" fill="${R}" opacity=".75"/><circle cx="214" cy="118" r="4" fill="#fff"/><text x="12" y="22" font-weight="700">Zona vital: corazón y pulmones</text><text x="12" y="200" font-size="11.5" fill="${T2}">De través: justo detrás de la pata delantera, en el tercio inferior del cuerpo.</text>`, 'Zona vital del ciervo'),

    huellas: () => {
      const hoof = (x, y, s, dew, lab, sub) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -30 C-20 -10 -18 18 -4 30 L-2 -26 Z" fill="${T}"/><path d="M14 -30 C20 -10 18 18 4 30 L2 -26 Z" fill="${T}"/>${dew ? '<ellipse cx="-18" cy="40" rx="5" ry="8" fill="' + T + '"/><ellipse cx="18" cy="40" rx="5" ry="8" fill="' + T + '"/>' : ''}</g><text x="${x}" y="${y + 80}" text-anchor="middle" font-weight="700">${lab}</text><text x="${x}" y="${y + 96}" text-anchor="middle" font-size="11" fill="${T2}">${sub}</text>`;
      return svg(640, 210, `<rect width="640" height="210" fill="#efe9da"/>` + hoof(110, 70, 1.25, false, 'Ciervo', 'puntas finas, 7–9 cm') + hoof(320, 70, 1.15, true, 'Jabalí', 'pezuñas redondeadas y marca de las laterales') + hoof(530, 70, 0.85, false, 'Corzo', 'pequeña y afilada, 4–5 cm'), 'Huellas de ungulados: ciervo, jabalí y corzo');
    },

    'ciclo-ciervo': () => {
      const cx = 160, cy = 110, r = 85; const seg = [['Desmogue', 1, 3, O], ['Borra (crecimiento)', 3, 7, P2], ['Pelado de la cuerna', 7, 8, '#7a6a55'], ['Berrea', 8, 10, R], ['Partos', 4, 6, '#2f5d7c']];
      const arc = (m1, m2, rr, col) => { const a1 = (m1 / 12) * 2 * Math.PI - Math.PI / 2, a2 = (m2 / 12) * 2 * Math.PI - Math.PI / 2; const p = (a, q) => [cx + q * Math.cos(a), cy + q * Math.sin(a)]; const [x1, y1] = p(a1, rr), [x2, y2] = p(a2, rr); return `<path d="M${x1} ${y1} A${rr} ${rr} 0 ${m2 - m1 > 6 ? 1 : 0} 1 ${x2} ${y2}" stroke="${col}" stroke-width="16" fill="none"/>`; };
      const months = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
      return svg(640, 225, `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${S}" stroke-width="16"/>` + seg.map((s, i) => arc(s[1], s[2], s[0] === 'Partos' ? r - 22 : r, s[3])).join('') +
        months.map((t, i) => { const a = ((i + 0.5) / 12) * 2 * Math.PI - Math.PI / 2; return `<text x="${cx + (r + 20) * Math.cos(a)}" y="${cy + 4 + (r + 20) * Math.sin(a)}" text-anchor="middle" font-size="11" fill="${T2}">${t}</text>`; }).join('') +
        seg.map((s, i) => `<rect x="330" y="${30 + i * 32}" width="16" height="16" rx="3" fill="${s[3]}"/><text x="354" y="${43 + i * 32}">${s[0]}</text>`).join('') + `<text x="330" y="205" font-size="11" fill="${T2}">Fechas orientativas en el centro peninsular; varían con altitud y año.</text>`, 'Ciclo anual del ciervo');
    },

    'cuernas-cuernos': () => svg(640, 180, box(10, 20, 300, 140, P3, P2, 'Cuernas (cérvidos)', '') + `<foreignObject x="20" y="70" width="280" height="90"><div xmlns="http://www.w3.org/1999/xhtml" style="font:12px system-ui;color:${T2};text-align:center">Hueso macizo, solo machos (salvo reno). Se caen cada año (desmogue) y vuelven a crecer cubiertas de borra.<br/>Ciervo, gamo, corzo.</div></foreignObject>` +
      box(330, 20, 300, 140, O2, O, 'Cuernos (bóvidos)', '') + `<foreignObject x="340" y="70" width="280" height="90"><div xmlns="http://www.w3.org/1999/xhtml" style="font:12px system-ui;color:${T2};text-align:center">Estuche de queratina sobre un núcleo óseo. Permanentes: crecen toda la vida y marcan anillos (medrones).<br/>Cabra montés, rebeco, muflón, arruí.</div></foreignObject>`, 'Diferencia entre cuernas y cuernos'),

    termicas: () => svg(640, 200, defs + `<rect width="640" height="200" fill="#eef1e6"/><path d="M0 190 L220 60 L320 40 L420 70 L640 190Z" fill="${P3}" stroke="${P2}"/>` +
      `<text x="120" y="30" font-weight="700" fill="${O}">Mañana, al calentar: el aire sube</text>` + arrow(140, 150, 220, 95, O) + arrow(500, 150, 430, 95, O) +
      `<text x="380" y="190" font-weight="700" fill="#2f5d7c" font-size="12">Tarde y noche, al enfriar: el aire baja</text>` + arrow(260, 70, 190, 120, '#2f5d7c') + arrow(380, 65, 450, 115, '#2f5d7c'), 'Corrientes térmicas en ladera'),

    'tras-disparo': () => steps(['Recarga y vigila', 'Marca el sitio del tiro', 'Espera (15–30 min o fin de la cacería)', 'Busca señales: pelo, sangre', 'Si no aparece: perro de sangre'], [4], 'Qué hacer después del disparo'),

    'armas-licencias': () => svg(640, 200, box(10, 15, 300, 170, P3, P2, 'Licencia D', '') + `<foreignObject x="22" y="55" width="276" height="125"><div xmlns="http://www.w3.org/1999/xhtml" style="font:12.5px system-ui;color:${T}">Armas largas rayadas para caza mayor (rifles, 2.ª categoría, 2.2).<br/>• Hasta 5 armas<br/>• Validez 5 años<br/>• Una sola licencia D por persona<br/>• Cada arma con su guía de pertenencia</div></foreignObject>` +
      box(330, 15, 300, 170, O2, O, 'Licencia E', '') + `<foreignObject x="342" y="55" width="276" height="125"><div xmlns="http://www.w3.org/1999/xhtml" style="font:12.5px system-ui;color:${T}">Escopetas y armas de 3.ª categoría (caza menor, tiro).<br/>• Hasta 6 escopetas (máx. 12 armas en total)<br/>• Validez 5 años<br/>• Una sola licencia E por persona<br/>• Cada arma con su guía de pertenencia</div></foreignObject>`, 'Licencias de armas D y E'),

    // ---------- Módulo 4 · armas, munición y balística ----------
    'escopeta-partes': () => {
      const W = '#8a5a35', ST = '#7d8288', B = '#3b3f44';
      const lab = (x, y, tx, ty, t, a) => `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty + (ty < y ? 4 : -12)}" stroke="${T2}" stroke-width="1"/><text x="${tx}" y="${ty}" text-anchor="${a || 'middle'}" font-size="12" font-weight="600">${E(t)}</text>`;
      return svg(640, 220, `<rect width="640" height="220" fill="${S}"/>` +
        `<path d="M20 100 L150 84 L192 90 L192 112 L150 118 L20 146 Z" fill="${W}"/>` +
        `<rect x="192" y="84" width="58" height="32" rx="4" fill="${ST}"/>` +
        `<rect x="250" y="80" width="365" height="4" fill="${B}"/><rect x="250" y="85" width="365" height="9" fill="${B}"/><rect x="250" y="96" width="365" height="9" fill="${B}"/>` +
        `<rect x="258" y="105" width="125" height="13" rx="5" fill="${W}"/>` +
        `<path d="M198 116 q16 30 42 0" stroke="${T}" stroke-width="3" fill="none"/><line x1="212" y1="116" x2="210" y2="130" stroke="${T}" stroke-width="3"/><line x1="224" y1="116" x2="222" y2="130" stroke="${T}" stroke-width="3"/>` +
        `<rect x="172" y="80" width="14" height="5" rx="2" fill="${N}"/><rect x="196" y="78" width="20" height="6" rx="2" fill="${T}"/>` +
        `<rect x="600" y="85" width="15" height="20" fill="${O}" opacity=".85"/>` +
        lab(70, 120, 70, 185, 'Culata') + lab(165, 101, 140, 40, 'Garganta') + lab(179, 80, 200, 22, 'Seguro') + lab(220, 100, 255, 40, 'Báscula') +
        lab(218, 130, 215, 190, 'Disparadores y guardamonte') + lab(320, 118, 335, 170, 'Guardamanos') + lab(430, 82, 430, 40, 'Banda') + lab(470, 99, 470, 150, 'Cañones') + lab(607, 105, 590, 170, 'Choke (boca)'),
        'Partes de una escopeta de dos cañones');
    },

    'rifle-partes': () => {
      const W = '#8a5a35', ST = '#7d8288', B = '#3b3f44';
      const lab = (x, y, tx, ty, t) => `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty + (ty < y ? 4 : -12)}" stroke="${T2}" stroke-width="1"/><text x="${tx}" y="${ty}" text-anchor="middle" font-size="12" font-weight="600">${E(t)}</text>`;
      return svg(640, 230, `<rect width="640" height="230" fill="${S}"/>` +
        `<path d="M20 108 L170 94 L214 98 L214 124 L170 128 L20 158 Z" fill="${W}"/><path d="M60 104 Q110 86 160 95" stroke="#6b4426" stroke-width="7" fill="none"/>` +
        `<rect x="214" y="96" width="92" height="26" rx="3" fill="${ST}"/>` +
        `<path d="M306 98 L620 102 L620 109 L306 116 Z" fill="${B}"/>` +
        `<rect x="246" y="122" width="34" height="18" rx="2" fill="${T}"/>` +
        `<path d="M222 122 q12 24 36 0" stroke="${T}" stroke-width="3" fill="none"/><line x1="232" y1="122" x2="230" y2="136" stroke="${T}" stroke-width="3"/>` +
        `<line x1="270" y1="108" x2="282" y2="136" stroke="${T}" stroke-width="4"/><circle cx="283" cy="139" r="6" fill="${T}"/>` +
        `<path d="M200 60 L222 66 L330 66 L352 58 L352 80 L330 74 L222 74 L200 82 Z" fill="${P}"/><rect x="262" y="60" width="14" height="8" rx="2" fill="${P}"/><line x1="236" y1="74" x2="236" y2="96" stroke="${T}" stroke-width="5"/><line x1="320" y1="74" x2="320" y2="96" stroke="${T}" stroke-width="5"/>` +
        lab(70, 130, 70, 195, 'Culata') + lab(110, 92, 95, 50, 'Carrillera') + lab(282, 139, 300, 190, 'Manubrio del cerrojo') + lab(263, 140, 230, 205, 'Cargador') +
        lab(231, 134, 180, 175, 'Disparador') + lab(290, 103, 420, 140, 'Cajón y recámara') + lab(470, 106, 480, 165, 'Cañón rayado') + lab(276, 60, 276, 30, 'Visor') + lab(320, 85, 400, 50, 'Monturas') + lab(618, 105, 590, 75, 'Boca'),
        'Partes de un rifle de cerrojo con visor');
    },

    categorias: () => {
      const cats = [['1.ª', 'Armas cortas', 'pistolas y revólveres', R2, R], ['2.ª', 'Armas largas rayadas', '2.2: rifles de caza mayor · licencia D', P3, P2], ['3.ª', 'Escopetas y otras', '3.2: escopetas · licencia E', O2, O], ['4.ª', 'Aire comprimido', 'carabinas y pistolas', S, T2],
        ['5.ª', 'Armas blancas', 'cuchillos y machetes', S, T2], ['6.ª', 'Antiguas e históricas', 'y algunas de avancarga', S, T2], ['7.ª', 'Otras', 'ballestas, de inyección…', S, T2]];
      return svg(640, 250, cats.map((c, i) => { const x = 8 + (i % 4) * 158, y = 14 + Math.floor(i / 4) * 118; return `<rect x="${x}" y="${y}" width="148" height="104" rx="10" fill="${c[3]}" stroke="${c[4]}"/><text x="${x + 74}" y="${y + 34}" text-anchor="middle" font-size="24" font-weight="800" fill="${c[4]}">${c[0]}</text><text x="${x + 74}" y="${y + 58}" text-anchor="middle" font-weight="700" font-size="12.5">${E(c[1])}</text><foreignObject x="${x + 6}" y="${y + 64}" width="136" height="38"><div xmlns="http://www.w3.org/1999/xhtml" style="font:11px system-ui;color:${T2};text-align:center">${E(c[2])}</div></foreignObject>`; }).join('') +
        `<foreignObject x="482" y="140" width="150" height="100"><div xmlns="http://www.w3.org/1999/xhtml" style="font:11.5px system-ui;color:${R};font-weight:700">Prohibidas: automáticas, camufladas en otros objetos, municiones explosivas o perforantes…</div></foreignObject>`, 'Categorías del Reglamento de Armas');
    },

    'calibres-escopeta': () => {
      const c = [['12', 18.5], ['16', 16.8], ['20', 15.6], ['28', 14], ['.410', 10.4]];
      let x = 40;
      const circ = c.map(k => { const r = k[1] * 2.3, cx = x + r; x += r * 2 + 30; return `<circle cx="${cx}" cy="80" r="${r}" fill="${P2}" stroke="${P}"/><text x="${cx}" y="86" text-anchor="middle" fill="#fff" font-weight="800" font-size="15">${k[0]}</text><text x="${cx}" y="${80 + r + 18}" text-anchor="middle" font-size="11.5" fill="${T2}">≈ ${String(k[1]).replace('.', ',')} mm</text>`; }).join('');
      const bars = [['70 mm (2¾") · estándar', 70], ['76 mm (3") · magnum', 76], ['89 mm (3½") · supermagnum', 89]].map((b, i) => `<rect x="40" y="${168 + i * 22}" width="${b[1] * 4}" height="15" rx="3" fill="${[O, R, T][i]}"/><text x="${50 + b[1] * 4}" y="${180 + i * 22}" font-size="12">${E(b[0])}</text>`).join('');
      return svg(640, 240, `<rect width="640" height="240" fill="${S}"/><text x="40" y="22" font-weight="700">Diámetro del ánima (a escala)</text>` + circ + `<text x="40" y="160" font-weight="700" font-size="12.5">Longitud de recámara: el cartucho, abierto, nunca más largo que la recámara</text>` + bars, 'Calibres de escopeta y longitudes de recámara');
    },

    cartucho: () => {
      const pel = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) pel.push(`<circle cx="${178 + i * 17}" cy="${82 + j * 13}" r="6" fill="#8a8f96" stroke="${T}" stroke-width=".6"/>`);
      return svg(640, 220, `<rect width="640" height="220" fill="${S}"/><text x="20" y="24" font-weight="700">Cartucho de escopeta</text><text x="380" y="24" font-weight="700">Cartucho metálico de rifle</text>` +
        `<rect x="20" y="66" width="44" height="66" rx="3" fill="${O}"/><circle cx="32" cy="99" r="7" fill="#d8b55b" stroke="${T}"/>` +
        `<rect x="64" y="70" width="248" height="58" fill="#b8402e" opacity=".25" stroke="#b8402e"/>` +
        `<rect x="66" y="74" width="40" height="50" fill="#3b3f44"/><rect x="108" y="74" width="60" height="50" fill="#e8e3d5" stroke="${T2}"/><path d="M118 74 L118 124 M158 74 L158 124" stroke="${T2}" stroke-dasharray="3 3"/>` + pel.join('') +
        `<path d="M284 74 L310 99 L284 124" stroke="#b8402e" stroke-width="3" fill="none"/>` +
        [[32, 'Pistón'], [86, 'Pólvora'], [138, 'Taco'], [220, 'Perdigones'], [300, 'Cierre']].map(l => `<text x="${l[0]}" y="${l[1] === 'Pólvora' || l[1] === 'Perdigones' ? 158 : 150}" text-anchor="middle" font-size="12" font-weight="600">${l[1]}</text>`).join('') +
        `<text x="20" y="200" font-size="11.5" fill="${T2}">El culote metálico aloja el pistón; el taco separa la pólvora del plomo y amortigua.</text>` +
        `<path d="M380 74 L520 74 L536 82 L556 82 L556 116 L536 116 L520 124 L380 124 Z" fill="${O}"/><path d="M556 84 L590 88 Q622 99 590 110 L556 114 Z" fill="#b56a3a"/><circle cx="388" cy="99" r="6" fill="#d8b55b" stroke="${T}"/>` +
        [[388, 'Pistón'], [462, 'Vaina con pólvora'], [530, 'Gollete'], [592, 'Bala']].map((l, i) => `<text x="${l[0]}" y="${i % 2 ? 172 : 150}" text-anchor="middle" font-size="12" font-weight="600">${l[1]}</text>`).join(''), 'Partes de un cartucho de escopeta y de uno metálico');
    },

    'patron-choke': () => {
      let s = 7, dots = '';
      const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
      for (let i = 0; i < 170; i++) { const a = rnd() * 2 * Math.PI, r = Math.pow(rnd(), 0.75) * 105; dots += `<circle cx="${130 + r * Math.cos(a)}" cy="${120 + r * Math.sin(a)}" r="2" fill="${T}"/>`; }
      const rows = [['*****', 'Cilindro', '0', '≈ 40 %'], ['****', '¼ · cilindro mejorado', '0,25', '≈ 50 %'], ['***', '½ · medio choke', '0,5', '≈ 60 %'], ['**', '¾ choke', '0,75', '≈ 65 %'], ['*', 'Choke completo', '1,0', '≈ 70 %']];
      return svg(640, 245, `<rect width="640" height="245" fill="#f7f4ec"/>` + dots + `<circle cx="130" cy="120" r="75" fill="none" stroke="${R}" stroke-width="2.5"/><text x="130" y="236" text-anchor="middle" font-size="11.5" fill="${T2}">Círculo de 75 cm a 35 m</text>` +
        `<text x="268" y="28" font-weight="700">Estrellas</text><text x="330" y="28" font-weight="700">Estrangulamiento</text><text x="482" y="28" font-weight="700">mm</text><text x="530" y="28" font-weight="700">En el círculo</text>` +
        rows.map((r, i) => `<rect x="262" y="${40 + i * 36}" width="372" height="30" rx="5" fill="${i % 2 ? S : P3}"/><text x="268" y="${60 + i * 36}" fill="${O}" font-weight="800">${r[0]}</text><text x="330" y="${60 + i * 36}">${r[1]}</text><text x="482" y="${60 + i * 36}">${r[2]}</text><text x="530" y="${60 + i * 36}" font-weight="700">${r[3]}</text>`).join('') +
        `<text x="262" y="232" font-size="11" fill="${T2}">Valores orientativos: compruébalo en el papel con tu cartucho.</text>`, 'Patrón de tiro y estrangulamientos');
    },

    puntas: () => {
      const cols = [['Semiblindada', 'punta blanda', '60–80 %', 'm'], ['Polimérica', 'expansión rápida', '40–70 %', 'f'], ['Pegada o partida', 'bonded / partition', '80–95 %', 'b'], ['Monolítica', 'cobre o latón, sin plomo', '95–100 %', 'c']];
      const bullet = (x, k) => `<path d="M${x - 14} 120 L${x - 14} 70 Q${x - 14} 30 ${x} 22 Q${x + 14} 30 ${x + 14} 70 L${x + 14} 120 Z" fill="${k === 'c' ? '#c07a45' : '#c9a24a'}"/>` + (k === 'm' ? `<path d="M${x - 8} 40 Q${x} 18 ${x + 8} 40 Z" fill="#8a8f96"/>` : k === 'f' ? `<path d="M${x - 5} 32 L${x} 16 L${x + 5} 32 Z" fill="${R}"/>` : k === 'b' ? `<line x1="${x - 14}" y1="80" x2="${x + 14}" y2="80" stroke="${T}" stroke-width="2"/>` : `<circle cx="${x}" cy="34" r="3" fill="${T}"/>`);
      const mush = (x, k) => k === 'f' ? `<path d="M${x - 9} 210 L${x - 9} 180 Q${x} 168 ${x + 9} 180 L${x + 9} 210 Z" fill="#c9a24a"/>` + [-30, -18, 22, 32, -8].map((d, i) => `<circle cx="${x + d}" cy="${172 + (i % 3) * 8}" r="2.5" fill="#8a8f96"/>`).join('')
        : k === 'c' ? `<path d="M${x - 10} 212 L${x - 10} 184 L${x - 30} 170 L${x - 16} 168 L${x} 178 L${x + 16} 168 L${x + 30} 170 L${x + 10} 184 L${x + 10} 212 Z" fill="#c07a45"/>`
        : `<path d="M${x - 12} 212 L${x - 12} 188 Q${x - 34} ${k === 'm' ? 178 : 182} ${x - 26} 168 Q${x} 156 ${x + 26} 168 Q${x + 34} ${k === 'm' ? 178 : 182} ${x + 12} 188 L${x + 12} 212 Z" fill="#c9a24a"/>`;
      return svg(640, 260, `<rect width="640" height="260" fill="${S}"/><text x="10" y="140" font-size="11" fill="${T2}">Antes</text><text x="10" y="200" font-size="11" fill="${T2}">Después</text>` +
        cols.map((c, i) => { const x = 110 + i * 150; return bullet(x, c[3]) + mush(x, c[3]) + `<text x="${x}" y="140" text-anchor="middle" font-weight="700" font-size="12.5">${E(c[0])}</text><text x="${x}" y="155" text-anchor="middle" font-size="11" fill="${T2}">${E(c[1])}</text><text x="${x}" y="236" text-anchor="middle" font-size="11.5">conserva ${c[2]}</text>`; }).join('') +
        `<text x="10" y="254" font-size="10.5" fill="${T2}">Peso retenido orientativo tras el impacto; cada modelo comercial se comporta distinto.</text>`, 'Tipos de punta y su expansión');
    },

    'curva-tiro': () => {
      const pts = [[0, -4.5], [25, -1], [50, 1.5], [100, 4], [150, 1.8], [200, -4.5], [250, -16], [300, -33]];
      const X = m => 60 + m * 1.8, Y = cm => 92 - cm * 2.6;
      const path = pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]) + ' ' + Y(p[1])).join(' ');
      return svg(640, 230, `<rect width="640" height="230" fill="#f7f4ec"/>` + [0, 50, 100, 150, 200, 250, 300].map(m => `<line x1="${X(m)}" y1="20" x2="${X(m)}" y2="190" stroke="#ddd6c4"/><text x="${X(m)}" y="206" text-anchor="middle" font-size="11">${m} m</text>`).join('') +
        `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(300)}" y2="${Y(0)}" stroke="${P}" stroke-width="2" stroke-dasharray="7 5"/><text x="${X(300)}" y="${Y(0) - 6}" text-anchor="end" font-size="11.5" fill="${P}">línea de mira</text>` +
        `<path d="${path}" stroke="${R}" stroke-width="3" fill="none"/>` + pts.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3.5" fill="${R}"/><text x="${X(p[0]) + 6}" y="${Y(p[1]) + (p[1] < 0 ? 15 : -7)}" font-size="11" font-weight="700">${p[1] > 0 ? '+' : ''}${String(p[1]).replace('.', ',')}</text>`).join('') +
        `<text x="60" y="224" font-size="11" fill="${T2}">.308 Win, bala de 150 gr, puesto a +4 cm a 100 m: cruza la mira hacia 30 m y 185 m (cm, valores aproximados).</text>`, 'Trayectoria de un rifle respecto a la línea de mira');
    },

    'moa-mrad': () => svg(640, 220, `<rect width="640" height="220" fill="${S}"/>` +
      `<rect x="30" y="30" width="160" height="160" fill="#fff" stroke="${T2}"/>` + [1, 2, 3].map(i => `<line x1="${30 + i * 40}" y1="30" x2="${30 + i * 40}" y2="190" stroke="#e0dccf"/><line x1="30" y1="${30 + i * 40}" x2="190" y2="${30 + i * 40}" stroke="#e0dccf"/>`).join('') +
      `<circle cx="110" cy="110" r="5" fill="${P}"/><circle cx="96" cy="142" r="5" fill="${R}"/><text x="110" y="208" text-anchor="middle" font-size="11" fill="${T2}">Cuadrícula de 10 cm a 100 m</text>` +
      box(220, 30, 195, 80, P3, P2, '1 MRAD = 10 cm a 100 m', 'clic de 0,1 MRAD = 1 cm') + box(430, 30, 195, 80, O2, O, '1 MOA ≈ 2,9 cm a 100 m', 'clic de ¼ MOA ≈ 0,73 cm') +
      `<foreignObject x="220" y="122" width="405" height="90"><div xmlns="http://www.w3.org/1999/xhtml" style="font:12.5px system-ui;color:${T}"><b>Clics = desvío ÷ valor de un clic a esa distancia.</b> Ejemplo: impacto 3 cm a la izquierda y 3 cm bajo a 100 m con clics de 1 cm → 3 clics a la derecha (R) y 3 arriba (UP). A 200 m el valor de cada clic se duplica.</div></foreignObject>`, 'MOA y MRAD a 100 metros'),

    limpieza: () => steps(['Descarga y comprueba recámara y depósito', 'Desmonta lo básico (cerrojo, cañones)', 'Baqueta desde la recámara con disolvente', 'Seca y aceita muy poco', 'Revisa: óxido, holguras, abombamientos'], [0], 'Pasos de limpieza de un arma'),

    // ---------- Módulo 5 · caza menor ----------
    'ciclo-perdiz': () => {
      const M = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'], X = m => 150 + m * 40;
      const bars = [['Bando (grupo familiar)', [[0, 2], [9, 12]], P2], ['Emparejamiento y celo', [[1, 4]], R], ['Puesta e incubación', [[3, 6]], O], ['Polladas', [[5, 9]], '#2f5d7c'], ['Temporada de caza (orientativa)', [[0, 1], [9, 12]], T]];
      return svg(640, 240, `<rect width="640" height="240" fill="${S}"/>` + M.map((m, i) => `<text x="${X(i) + 20}" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="${T2}">${m}</text><line x1="${X(i)}" y1="32" x2="${X(i)}" y2="214" stroke="#dcd6c6"/>`).join('') +
        bars.map((b, j) => `<foreignObject x="4" y="${40 + j * 36}" width="142" height="34"><div xmlns="http://www.w3.org/1999/xhtml" style="font:700 12.5px/1.15 system-ui;color:${T}">${E(b[0])}</div></foreignObject>` + b[1].map(s => `<rect x="${X(s[0]) + 2}" y="${44 + j * 36}" width="${(s[1] - s[0]) * 40 - 4}" height="22" rx="6" fill="${b[2]}"/>`).join('')).join('') +
        `<text x="8" y="232" font-size="12" fill="${T2}">Fechas aproximadas en el centro peninsular: cambian con la altitud, el año y la orden de vedas.</text>`, 'Ciclo anual de la perdiz roja');
    },
    perdices: () => table(['', 'Perdiz roja', 'Perdiz pardilla', 'Perdiz moruna'], [
      ['Dónde', 'Casi toda la península y Baleares', 'Montaña del norte: Cantábrica, Pirineos, Sistema Ibérico', 'Canarias y Gibraltar'],
      ['Garganta', 'Babero blanco con collar negro', 'Cara anaranjada, sin collar negro', 'Gris, con collar castaño punteado de blanco'],
      ['Flancos', 'Barrados de negro, blanco y castaño', 'Barras castañas; mancha en herradura en el vientre', 'Barrados'],
      ['Pico y patas', 'Rojos', 'Pico gris, patas grisáceas', 'Rojos']], [104, 172, 176, 172], 58, 'Perdices de España: cómo distinguirlas'),
    'sexado-perdiz': () => table(['Qué mirar', 'Macho', 'Hembra'], [
      ['Espolón (tarso)', 'Botón o espolón romo marcado', 'Sin espolón o apenas insinuado'],
      ['Tamaño y cabeza', 'Mayor, cabeza ancha y «cuadrada»', 'Menor, cabeza más fina'],
      ['Collar', 'Más ancho y definido', 'Más estrecho'],
      ['Edad (en mano)', 'Joven: primarias exteriores (9.ª y 10.ª) apuntadas con punta clara', 'Adulta: esas primarias redondeadas y sin punta clara']], [150, 237, 237], 54, 'Sexado y edad de la perdiz roja', 'La edad se ve en la pieza abatida: sirve para conocer el éxito reproductor del año.'),
    'conejo-liebre': () => table(['', 'Conejo de monte', 'Liebre ibérica'], [
      ['Peso', '1–1,5 kg', '2–3 kg'],
      ['Orejas', 'Cortas, sin punta negra', 'Largas, con la punta negra'],
      ['Refugio', 'Madrigueras (vivares) en grupo', 'Encame al raso, solitaria; no excava'],
      ['Crías', 'Gazapos ciegos y sin pelo, en la madriguera', 'Lebratos con pelo y ojos abiertos, solos en el suelo'],
      ['Excrementos', 'Bolitas de ~1 cm en letrinas', 'Bolas de ~1,5 cm algo aplanadas, dispersas'],
      ['Carrera', 'Corta, en zigzag, hacia la madriguera', 'Larga y rápida, en campo abierto']], [124, 250, 250], 44, 'Conejo y liebre: diferencias'),
    palomas: () => table(['Especie', 'Tamaño', 'Claves de identificación'], [
      ['Paloma torcaz', 'Grande (~500 g)', 'Mancha blanca en el cuello y banda blanca en el ala, muy visible en vuelo'],
      ['Paloma zurita', 'Mediana', 'Gris uniforme, sin blanco; dos barras negras cortas en el ala'],
      ['Paloma bravía', 'Mediana', 'Obispillo blanco (encima de la cola) y dos barras negras largas en el ala'],
      ['Tórtola europea', 'Pequeña', 'Dorso escamado rojizo y negro; mancha rayada blanco y negro en el cuello'],
      ['Tórtola turca', 'Pequeña', 'Color crema uniforme; medio collar negro en la nuca']], [150, 120, 354], 50, 'Palomas y tórtolas: identificación', 'Tórtola europea: moratoria de caza. Comprueba siempre la orden de vedas.'),
    zorzales: () => table(['Especie', 'Claves de identificación'], [
      ['Zorzal común', 'Pequeño, dorso pardo, pecho moteado de pardo; axilas ocres'],
      ['Zorzal alirrojo', 'Ceja blanca crema muy marcada y flancos rojizos'],
      ['Zorzal charlo', 'El mayor; motas gruesas y redondas; bajo el ala, blanco'],
      ['Zorzal real', 'Cabeza y obispillo grises, dorso castaño; voz «chac-chac»']], [170, 454], 46, 'Zorzales: identificación'),
    'rastros-menor': () => svg(640, 230, `<rect width="640" height="230" fill="#efe9da"/>` +
      `<g>${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${50 + (i % 4) * 16}" cy="${70 + Math.floor(i / 4) * 16}" r="7" fill="#6b5a3e"/>`).join('')}</g><text x="75" y="130" text-anchor="middle" font-weight="700" font-size="14">Conejo</text><foreignObject x="10" y="138" width="140" height="80"><div xmlns="http://www.w3.org/1999/xhtml" style="font:12.5px/1.25 system-ui;color:${T2};text-align:center">Bolitas de ~1 cm, amontonadas en letrinas</div></foreignObject>` +
      `<g>${[0, 1, 2].map(i => `<ellipse cx="${200 + i * 40}" cy="${70 + (i % 2) * 22}" rx="11" ry="9" fill="#8a7a52"/>`).join('')}</g><text x="240" y="130" text-anchor="middle" font-weight="700" font-size="14">Liebre</text><foreignObject x="170" y="138" width="140" height="80"><div xmlns="http://www.w3.org/1999/xhtml" style="font:12.5px/1.25 system-ui;color:${T2};text-align:center">Mayores (~1,5 cm), algo aplanadas y dispersas</div></foreignObject>` +
      `<g>${[0, 1].map(i => `<rect x="${370 + i * 30}" y="${60 + i * 12}" width="10" height="30" rx="5" fill="#5b5a46"/><circle cx="${375 + i * 30}" cy="${60 + i * 12}" r="5" fill="#fff" stroke="#bbb"/>`).join('')}</g><text x="395" y="130" text-anchor="middle" font-weight="700" font-size="14">Perdiz</text><foreignObject x="325" y="138" width="140" height="80"><div xmlns="http://www.w3.org/1999/xhtml" style="font:12.5px/1.25 system-ui;color:${T2};text-align:center">Cilíndricos con un capuchón blanco; bañas de polvo</div></foreignObject>` +
      `<g transform="translate(560 78)">${[-28, 0, 28].map(a => `<line x1="0" y1="0" x2="${22 * Math.sin(a * Math.PI / 180)}" y2="${-24 * Math.cos(a * Math.PI / 180)}" stroke="${T}" stroke-width="5" stroke-linecap="round"/>`).join('')}<line x1="0" y1="0" x2="0" y2="9" stroke="${T}" stroke-width="5" stroke-linecap="round"/></g><text x="560" y="130" text-anchor="middle" font-weight="700" font-size="14">Huella de perdiz</text><foreignObject x="490" y="138" width="140" height="80"><div xmlns="http://www.w3.org/1999/xhtml" style="font:12.5px/1.25 system-ui;color:${T2};text-align:center">Tres dedos delante, unos 4–5 cm</div></foreignObject>`, 'Rastros de la caza menor'),
    confusiones: () => table(['Cazable', 'Protegida que se confunde', 'Cómo distinguirla'], [
      ['Perdiz roja', 'Sisón', 'El sisón es mayor y en vuelo enseña mucho blanco en las alas; el macho silba con las alas'],
      ['Paloma', 'Ganga ibérica y ortega', 'Vuelo rápido de paloma, pero alas apuntadas y vientre blanco (ganga) o negro (ortega); en llanuras'],
      ['Perdiz o becada', 'Alcaraván', 'Ojos grandes amarillos, patas largas amarillas; activo al anochecer'],
      ['Tórtola turca', 'Tórtola europea', 'La europea tiene el dorso escamado y rayas blancas y negras en el cuello'],
      ['Zorzal o paloma', 'Cernícalo, gavilán', 'Rapaces: vuelo con planeos, cola larga; están todas protegidas']], [128, 150, 346], 56, 'Especies protegidas que se confunden con cazables', 'Regla de oro: si no estás seguro de qué especie es, no dispares.'),
    'mosaico-agricola': () => {
      const f = [[10, 10, 200, 90, '#e7d48a', 'Cereal'], [214, 10, 170, 90, '#cdbb8a', 'Rastrojo'], [388, 10, 242, 90, '#b9c79a', 'Barbecho'], [10, 104, 150, 96, '#9fb37a', 'Leguminosa'], [164, 104, 220, 96, '#e7d48a', 'Cereal'], [388, 104, 242, 96, '#7e9a5a', 'Monte y matorral']];
      return svg(640, 260, `<rect width="640" height="260" fill="#6b7f4a"/>` + f.map(r => `<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" fill="${r[4]}"/><text x="${r[0] + r[2] / 2}" y="${r[1] + r[3] / 2 + 5}" text-anchor="middle" font-weight="700" font-size="14" fill="${T}">${r[5]}</text>`).join('') +
        `<circle cx="384" cy="102" r="9" fill="#2f5d7c" stroke="#fff" stroke-width="2"/><text x="398" y="96" font-size="12.5" font-weight="700" fill="#fff">bebedero</text>` +
        `<text x="12" y="222" font-size="13" font-weight="700" fill="#fff">Las lindes verdes entre parcelas son refugio, comida y lugar de cría.</text><text x="12" y="244" font-size="12.5" fill="#f3efe4">Más mosaico (parcelas pequeñas y variadas) = más perdiz, liebre, codorniz y conejo.</text>`, 'Mosaico agrícola favorable a la caza menor');
    },
    migracion: () => svg(640, 250, defs + `<rect width="640" height="250" fill="#eaf0f3"/><path d="M0 200 Q200 180 300 210 T640 205 L640 250 L0 250Z" fill="#d9c79a"/><text x="560" y="238" font-weight="700" font-size="13" fill="${T2}">África</text>` +
      `<path d="M150 90 Q240 60 330 80 L360 150 Q260 170 170 150 Z" fill="#c9d6a8" stroke="${P2}"/><text x="250" y="122" text-anchor="middle" font-weight="700" font-size="14">Península Ibérica</text><text x="430" y="30" font-weight="700" font-size="13" fill="${T2}">Norte y centro de Europa</text>` +
      `<path d="M220 195 L230 160" stroke="${O}" stroke-width="4" marker-end="url(#ah)"/><foreignObject x="250" y="160" width="386" height="44"><div xmlns="http://www.w3.org/1999/xhtml" style="font:700 13px/1.25 system-ui;color:${O}">Codorniz y tórtola: llegan en primavera desde África y se van en otoño</div></foreignObject>` +
      `<path d="M470 40 Q420 60 350 88" stroke="#2f5d7c" stroke-width="4" fill="none" marker-end="url(#ah)"/><foreignObject x="400" y="56" width="236" height="70"><div xmlns="http://www.w3.org/1999/xhtml" style="font:700 13px/1.25 system-ui;color:#2f5d7c">Otoño: la paloma torcaz (por los Pirineos), la becada y los zorzales vienen a invernar</div></foreignObject>`, 'Migraciones de la caza menor'),

    // ---------- Módulo 6 · modalidades ----------
    modalidades: () => table(['Modalidad', 'Tipo', 'Especies', 'Clave'], [
      ['Montería', 'Colectiva, mayor', 'Jabalí, ciervo, gamo, muflón', '≥ 500 ha, rehalas, puestos en armadas'],
      ['Gancho y batida', 'Colectiva, mayor', 'Sobre todo jabalí', 'Menos superficie y menos puestos'],
      ['Rececho', 'Individual, mayor', 'Ciervo, corzo, cabra, rebeco', 'Acercarse a pie y elegir la res'],
      ['Aguardo o espera', 'Individual, mayor', 'Jabalí, corzo', 'Puesto fijo en pasos o comederos'],
      ['Al salto y en mano', 'Individual o grupo, menor', 'Perdiz, conejo, liebre, codorniz', 'Andar el campo, con o sin perro'],
      ['Ojeo', 'Colectiva, menor', 'Perdiz roja', 'Ojeadores llevan las perdices a la línea'],
      ['Puesto fijo', 'Individual, menor', 'Paloma, zorzal, acuáticas', 'Pasos migratorios'],
      ['Tradicionales', 'Varias', 'Perdiz, liebre, conejo', 'Reclamo, galgo, hurón, cetrería, arco']], [128, 140, 166, 190], 46, 'Mapa de modalidades de caza en España'),
    'monteria-dia': () => steps(['Sorteo de puestos y normas en la junta', 'El postor te lleva y te enseña vecinos y sector', 'Cargas en el puesto; suelta de rehalas', 'Tiras solo a res pasada y en tu sector', 'Descargas al aviso, esperas y junta de carnes'], [3], 'El día de la montería'),
    'rececho-aprox': () => svg(640, 230, defs + `<rect width="640" height="230" fill="#e9eef0"/><path d="M0 200 L150 150 L260 92 L330 110 L420 70 L520 96 L640 80 L640 230 L0 230Z" fill="#c9b98f" stroke="#a8946a"/>` +
      `<path d="M30 192 Q120 170 200 150 Q250 140 300 132 Q350 126 392 102" stroke="${P}" stroke-width="3" stroke-dasharray="7 5" fill="none" marker-end="url(#ah)"/><circle cx="30" cy="190" r="7" fill="${N}"/><text x="18" y="214" font-size="13" font-weight="700">Cazador</text>` +
      `<g transform="translate(560 66) scale(.32)">${sil.ciervo}</g><text x="560" y="138" font-size="13" font-weight="700">Res</text>` +
      `<path d="M610 40 L470 40" stroke="#2f5d7c" stroke-width="3" marker-end="url(#ah)"/><text x="630" y="30" text-anchor="end" font-size="13" font-weight="700" fill="#2f5d7c">aire de cara: de la res hacia ti</text>` +
      `<foreignObject x="110" y="10" width="300" height="80"><div xmlns="http://www.w3.org/1999/xhtml" style="font:13px/1.3 system-ui;color:${T}"><b>Ruta oculta:</b> por detrás del lomo y de las vaguadas, sin asomar la silueta en lo alto. Si la res levanta la cabeza, te quedas quieto.</div></foreignObject>`, 'Aproximación de rececho con el viento a favor'),
    'mano-linea': () => {
      const y = 125, xs = [140, 260, 380, 500];
      const cone = (x, d1, d2, col) => { const r = 90, p = d => [x + r * Math.cos(d * Math.PI / 180), y + r * Math.sin(d * Math.PI / 180)], a = p(d1), b = p(d2); return `<path d="M${x} ${y} L${a[0]} ${a[1]} A${r} ${r} 0 0 1 ${b[0]} ${b[1]} Z" fill="${col}"/>`; };
      return svg(640, 250, `<rect width="640" height="250" fill="#efe9da"/>` + xs.map(x => cone(x, -150, -30, '#cfe6cc') + cone(x, 30, 150, '#e4e0d3')).join('') +
        `<line x1="40" y1="${y}" x2="600" y2="${y}" stroke="${R}" stroke-width="4" stroke-dasharray="8 6"/>` + xs.map((x, i) => `<circle cx="${x}" cy="${y}" r="12" fill="${N}"/><text x="${x}" y="${y + 5}" text-anchor="middle" fill="#fff" font-weight="800">${i + 1}</text>`).join('') +
        `<text x="320" y="24" text-anchor="middle" font-weight="700" font-size="14" fill="${P}">Avance ↑ · Tiro delante, fuera de la línea</text><text x="320" y="242" text-anchor="middle" font-size="13" font-weight="700" fill="${T2}">Atrás solo si la pieza ha pasado la línea y te giras con los cañones arriba</text>` +
        `<text x="320" y="${y + 30}" text-anchor="middle" font-size="12.5" fill="${T2}">Separación de unos 20–40 m · la línea avanza recta y a la vez</text><text x="320" y="${y + 54}" text-anchor="middle" font-size="13" font-weight="700" fill="${R}">✕ Nunca se tira a lo largo de la línea</text>`, 'Caza en mano: línea y sectores de tiro');
    },
    ojeo: () => svg(640, 260, defs + `<rect width="640" height="260" fill="#efe9da"/><rect x="0" y="0" width="640" height="150" fill="#dfe7c8"/>` +
      [90, 200, 310, 420, 530].map((x, i) => `<rect x="${x - 22}" y="150" width="44" height="12" rx="3" fill="#7a6a55"/><circle cx="${x}" cy="174" r="10" fill="${N}"/><text x="${x}" y="179" text-anchor="middle" fill="#fff" font-weight="800" font-size="11">${i + 1}</text><circle cx="${x + 18}" cy="182" r="6" fill="${T2}"/>`).join('') +
      [60, 160, 260, 360, 460, 560].map(x => `<circle cx="${x + 10}" cy="26" r="7" fill="${O}"/>`).join('') + `<text x="10" y="54" font-size="13" font-weight="700" fill="${O}">Ojeadores: avanzan hacia la línea con banderas</text>` +
      [120, 300, 470].map(x => arrow(x, 70, x + 10, 130, P2)).join('') + `<text x="330" y="100" font-size="13" fill="${P}" font-weight="700">perdices entrando</text>` +
      `<foreignObject x="10" y="196" width="620" height="60"><div xmlns="http://www.w3.org/1999/xhtml" style="font:13px/1.3 system-ui;color:${T}"><b>Pantallas</b> numeradas con el tirador (naranja) y su <b>secretario</b> (gris), que carga la segunda escopeta. Se tira delante hasta que suena la señal de que llegan los ojeadores; después, solo atrás.</div></foreignObject>`, 'Organización de un ojeo de perdiz'),
    'arco-tipos': () => table(['', 'Compuesto', 'Recurvo', 'Longbow'], [
      ['Cómo es', 'Poleas o levas que reducen el esfuerzo al final de la apertura', 'Palas curvadas hacia delante en las puntas', 'Arco recto y largo, de tradición inglesa'],
      ['Puntería', 'Visor con pines, disparador mecánico', 'Instintiva o con visor', 'Instintiva'],
      ['Velocidad', 'La mayor (unos 80–100 m/s)', 'Media', 'Menor'],
      ['Distancia de caza habitual', 'Hasta unos 30 m', 'Hasta unos 20 m', 'Hasta unos 15–20 m']], [150, 166, 154, 154], 56, 'Tipos de arco de caza', 'Distancias orientativas: la ética la marca lo que agrupas siempre en la diana, nunca más.'),
    'arco-rifle': () => table(['', 'Flecha', 'Bala de rifle'], [
      ['Cómo mata', 'Por corte y hemorragia: la punta secciona vasos y pulmones', 'Por expansión y transmisión de energía'],
      ['Energía', 'Unos 80–120 J', 'Unos 3.000–4.000 J'],
      ['Distancia', '15–30 m', 'Hasta 200–250 m'],
      ['Mejor tiro', 'De través o algo alejándose, a pulmones', 'De través, detrás de la paletilla'],
      ['Espera tras el impacto', '30–60 min en pulmón; muchas horas en hígado o panza', '15–30 min en pulmón']], [150, 237, 237], 52, 'Flecha frente a bala'),
    temporada: () => {
      const M = ['A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D', 'E', 'F', 'M'], X = m => 150 + m * 40;
      const bars = [['Corzo (rececho)*', [[0, 4]], P2], ['Media veda', [[4.6, 5.7]], O], ['Ciervo a rececho', [[5, 6.2]], '#2f5d7c'], ['Monterías y ganchos', [[6.2, 10.7]], R], ['Caza menor', [[6.2, 10.3]], T], ['Aguardo de jabalí*', [[0, 12]], '#7a6a55']];
      return svg(640, 280, `<rect width="640" height="280" fill="${S}"/>` + M.map((m, i) => `<text x="${X(i) + 20}" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="${T2}">${m}</text><line x1="${X(i)}" y1="32" x2="${X(i)}" y2="252" stroke="#dcd6c6"/>`).join('') +
        bars.map((b, j) => `<text x="6" y="${60 + j * 36}" font-size="13" font-weight="700">${E(b[0])}</text>` + b[1].map(s => `<rect x="${X(s[0]) + 2}" y="${44 + j * 36}" width="${(s[1] - s[0]) * 40 - 4}" height="22" rx="6" fill="${b[2]}"/>`).join('')).join('') +
        `<text x="6" y="272" font-size="12" fill="${T2}">Temporada de abril a marzo, con los periodos de Madrid del módulo 1. * Según la orden de vedas y el plan técnico.</text>`, 'Calendario orientativo de una temporada en Madrid');
    },

    // ---------- Módulo 7 · lectura del monte ----------
    relieve: () => svg(640, 250, `<rect width="640" height="250" fill="#eef1e6"/>` +
      `<path d="M0 220 L90 150 L170 95 L230 70 L290 118 L320 150 L350 120 L420 60 L500 40 L560 90 L640 160 L640 250 L0 250Z" fill="${P3}" stroke="${P2}" stroke-width="2"/>` +
      `<path d="M0 220 L90 150 L170 95 L230 70 L230 250 L0 250Z" fill="#e8dcb4" opacity=".7"/><path d="M500 40 L560 90 L640 160 L640 250 L500 250Z" fill="#b9cbb0" opacity=".8"/>` +
      `<text x="60" y="210" font-weight="700" fill="${O}">Solana</text><text x="60" y="226" font-size="12" fill="${T2}">al sur: seca, matorral</text>` +
      `<text x="632" y="200" text-anchor="end" font-weight="700" fill="${P}">Umbría</text><text x="632" y="216" text-anchor="end" font-size="12" fill="${T2}">al norte: fresca, espesa</text>` +
      `<text x="230" y="60" text-anchor="middle" font-weight="700">Cuerda</text><text x="500" y="32" text-anchor="middle" font-weight="700">Cerro</text>` +
      `<text x="320" y="172" text-anchor="middle" font-weight="700" fill="#2f5d7c">Vaguada / barranco</text><text x="320" y="188" text-anchor="middle" font-size="12" fill="${T2}">agua, refugio y paso</text>` +
      `<text x="10" y="18" font-size="12.5" fill="${T2}">Corte de una sierra. El collado es el punto bajo de una cuerda, entre dos cerros.</text>`, 'Relieve del monte: cómo lo usan las reses'),
    armadas: () => svg(640, 300, defs + `<rect width="640" height="300" fill="#efe9da"/><path d="M90 60 Q320 10 560 60 L580 240 Q320 290 70 240 Z" fill="#b9cbb0" stroke="${P2}" stroke-width="2"/><text x="320" y="150" text-anchor="middle" font-weight="800" fill="${P}" font-size="15">MANCHA</text>` +
      `<path d="M120 52 Q320 0 540 52" stroke="${R}" stroke-width="5" fill="none" stroke-dasharray="2 10" stroke-linecap="round"/><text x="320" y="20" text-anchor="middle" font-weight="700" fill="${R}">Cierre (cuerda y collados: por donde intentan escapar)</text>` +
      `<path d="M80 250 Q320 300 570 250" stroke="#2f5d7c" stroke-width="5" fill="none" stroke-dasharray="2 10" stroke-linecap="round"/><text x="320" y="294" text-anchor="middle" font-weight="700" fill="#2f5d7c">Sopié (al pie de la ladera, por el río o el camino)</text>` +
      `<path d="M220 70 L240 230" stroke="${O}" stroke-width="5" stroke-dasharray="2 10" stroke-linecap="round"/><path d="M430 66 L410 232" stroke="${O}" stroke-width="5" stroke-dasharray="2 10" stroke-linecap="round"/><text x="250" y="200" font-weight="700" fill="${O}">Traviesas</text><text x="440" y="200" font-weight="700" fill="${O}">Traviesas</text>` +
      `<path d="M50 150 L95 150" stroke="${T}" stroke-width="4" marker-end="url(#ah)"/><text x="10" y="140" font-size="12.5" font-weight="700">Suelta</text><text x="10" y="172" font-size="12" fill="${T2}">rehalas</text>`, 'Tipos de armadas en una montería (vista en planta)'),
    cortadero: () => svg(640, 260, `<rect width="640" height="260" fill="#b9cbb0"/><rect x="0" y="100" width="640" height="56" fill="#e8dcb4"/>` +
      [30, 110, 190, 270, 350, 430, 510, 590].map(x => `<circle cx="${x}" cy="${60 + (x % 3) * 8}" r="14" fill="${P2}" opacity=".6"/><circle cx="${x + 30}" cy="${200 + (x % 2) * 10}" r="16" fill="${P2}" opacity=".6"/>`).join('') +
      [120, 320, 520].map((x, i) => `<circle cx="${x}" cy="146" r="11" fill="${N}"/><text x="${x}" y="150" text-anchor="middle" fill="#fff" font-weight="800" font-size="11">${i + 1}</text>`).join('') +
      `<text x="320" y="122" text-anchor="middle" font-weight="700">Cortadero: franja abierta de 10–30 m</text>` +
      `<text x="10" y="24" font-weight="700" fill="${P}">Monte que se bate: la res viene de aquí</text><text x="10" y="248" font-size="12.5" fill="${T}">Puestos en el borde, de espaldas a la mancha que no se caza · se tira a res pasada, cuando ya cruza o ha cruzado</text>`, 'Cortadero con puestos'),
    'juzgar-tiradero': () => table(['Qué mirar', 'Bueno', 'Malo'], [
      ['Visibilidad', 'Ves llegar a la res y tienes tiempo de identificarla', 'La res aparece y desaparece en 2 metros'],
      ['Distancia', 'Tiros de 20–60 m que dominas', 'Tiros largos o imposibles de medir'],
      ['Fondo', 'Talud o ladera de tierra que para la bala', 'Horizonte, piedra, agua o un camino'],
      ['Vecinos', 'Sabes dónde están y los ves o los tienes marcados', 'No sabes dónde está el de al lado'],
      ['Aire', 'De la mancha hacia ti', 'De ti hacia la mancha: la res te huele'],
      ['Tu puesto', 'Firme, cubierto, puedes girarte sin ruido', 'Expuesto, inestable o sobre piedras sueltas']], [118, 253, 253], 50, 'Cómo juzgar un tiradero'),
    'marcar-sector': () => steps(['Localiza a tus vecinos con el postor', 'Traza la línea que os une', 'Abre 30° desde esa línea a cada lado', 'Marca los límites con piedras, ramas o árboles', 'Comprueba el fondo dentro del sector'], [3], 'Marcar el sector de tiro'),
    'entradas-salidas': () => svg(640, 250, defs + `<rect width="640" height="250" fill="#efe9da"/><path d="M0 0 L640 0 L640 110 Q320 70 0 110Z" fill="#b9cbb0"/><path d="M300 10 Q330 60 320 110 Q310 160 330 240" stroke="#2f5d7c" stroke-width="10" fill="none" opacity=".35"/>` +
      `<path d="M300 20 Q330 70 322 118 Q316 160 340 210" stroke="${R}" stroke-width="3" fill="none" stroke-dasharray="7 5" marker-end="url(#ah)"/><text x="345" y="40" font-size="12.5" font-weight="700" fill="${R}">Entrada: baja por la vaguada</text>` +
      `<circle cx="220" cy="150" r="11" fill="${N}"/><text x="220" y="154" text-anchor="middle" fill="#fff" font-weight="800" font-size="11">P</text>` +
      `<path d="M220 150 L322 120" stroke="${T2}" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M220 150 L338 196" stroke="${P}" stroke-width="2"/><ellipse cx="335" cy="192" rx="34" ry="20" fill="#cfe6cc" opacity=".8"/><text x="380" y="198" font-size="12.5" font-weight="700" fill="${P}">Mejor tiro: ya pasada, de través</text>` +
      `<text x="10" y="236" font-size="12.5" fill="${T}">La res entra por lo tapado (vaguada, paso). Anticipa dónde estará de través y con fondo.</text>`, 'Entradas y salidas de la res'),
    decision: () => steps(['¿Es la especie, sexo y edad que se puede tirar?', '¿Está dentro de mi sector?', '¿Fondo seguro detrás?', '¿Distancia que domino?', '¿Postura que permite un tiro limpio?'], [0, 1, 2, 3, 4], 'Cinco síes antes de disparar'),
    cartografia: () => table(['Herramienta', 'Para qué te sirve'], [
      ['Mapa topográfico (IGN, 1:25.000)', 'Curvas de nivel: cuerdas, collados, vaguadas y pendientes'],
      ['Ortofoto (PNOA)', 'Ver la vegetación real: claros, cortaderos, cultivos y caminos'],
      ['Visores Iberpix y SIGPAC', 'Consultar mapas y parcelas en línea, medir distancias y superficies'],
      ['GPS o app con mapas descargados', 'Guardar puestos y rastros, y orientarte sin cobertura'],
      ['Collar GPS del perro', 'Saber dónde está la rehala o el perro de sangre'],
      ['Coordenadas para el 112', 'Dar tu posición exacta en una emergencia']], [214, 410], 46, 'Cartografía y GPS para el cazador'),
    'armada-errores': () => svg(640, 260, defs + `<rect width="640" height="260" fill="#efe9da"/><rect x="0" y="0" width="640" height="110" fill="#b9cbb0"/><text x="10" y="22" font-weight="700" fill="${P}">Mancha</text>` +
      `<path d="M30 140 L610 140" stroke="${O}" stroke-width="3" stroke-dasharray="8 6"/>` +
      [[80, 140, 'ok'], [200, 140, 'ok'], [270, 140, 'mal'], [420, 140, 'ok'], [540, 190, 'mal']].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="12" fill="${p[2] === 'ok' ? N : R}" stroke="${p[2] === 'ok' ? 'none' : '#000'}"/><text x="${p[0]}" y="${p[1] + 4}" text-anchor="middle" fill="#fff" font-weight="800" font-size="11">${i + 1}</text>`).join('') +
      `<text x="236" y="172" text-anchor="middle" font-size="12.5" font-weight="700" fill="${R}">2 y 3: a 70 m, casi en línea</text>` +
      `<text x="540" y="222" text-anchor="middle" font-size="12.5" font-weight="700" fill="${R}">5: detrás de la línea</text><text x="540" y="238" text-anchor="middle" font-size="12" fill="${T2}">tiraría hacia los puestos</text>` +
      `<text x="10" y="252" font-size="12.5" fill="${T}">Detecta los puestos peligrosos: demasiado juntos, fuera de la línea o sin fondo.</text>`, 'Armada con errores de colocación'),
    hochsitz: () => svg(640, 230, defs + `<rect width="640" height="230" fill="#eef1e6"/><rect x="0" y="190" width="640" height="40" fill="#bfae8a"/>` +
      `<path d="M120 190 L140 70 M180 190 L160 70" stroke="#7a6a55" stroke-width="6"/><path d="M128 140 L172 140 M132 110 L168 110" stroke="#7a6a55" stroke-width="4"/><rect x="120" y="50" width="60" height="24" fill="#7a6a55"/><circle cx="150" cy="40" r="10" fill="${N}"/>` +
      `<path d="M160 50 L462 150" stroke="${R}" stroke-width="2.5" stroke-dasharray="7 5" marker-end="url(#ah)"/><g transform="translate(430 120) scale(.25)">${sil.jabali}</g>` +
      `<text x="200" y="40" font-weight="700">Puesto elevado (3–4 m)</text><text x="200" y="160" font-size="12.5" font-weight="700" fill="${R}">Tiro hacia abajo:</text><text x="200" y="176" font-size="12.5" fill="${T2}">el propio suelo es el fondo</text>` +
      `<text x="10" y="218" font-size="12.5" fill="#fff" font-weight="700">Además: mejor visión, el olor se dispersa por encima y se ve mejor el sector</text>`, 'Puesto elevado y fondo natural'),

    // ---------- Módulo 8 · historia y ética ----------
    'linea-tiempo': () => table(['Época', 'Cómo se cazaba', 'Huella cultural'], [
      ['Prehistoria', 'Caza de subsistencia con lanzas, arcos y trampas', 'Altamira; arte levantino (Valltorta, Cogul)'],
      ['Edad Media', 'Montería y cetrería de reyes y nobles', 'Libro de la Montería (Alfonso XI); Libro de la caza (don Juan Manuel)'],
      ['Siglos XVI–XVIII', 'Reales cacerías y bosques reales; ballesta y primeras armas de fuego', 'Martínez de Espinar (1644); Velázquez y Goya'],
      ['Siglos XIX–XX', 'Montería moderna con rehalas; Ley de Caza de 1970', 'Ortega y Gasset; Conde de Yebes; Delibes'],
      ['Hoy', 'Caza regulada, gestionada y con fines de conservación', 'Leyes autonómicas; patrimonio cultural; debate social']], [120, 252, 252], 56, 'La caza a lo largo de la historia'),
    'etica-cazador': () => steps(['Cumplir la ley y las normas de la cacería', 'Seguridad: nadie corre riesgo', 'Juego limpio con la pieza', 'Tiro ético o ningún tiro', 'Cobrar, aprovechar y respetar'], [3], 'Los cinco pilares de la ética del cazador'),
    // ---------- Módulo 9 · trofeos ----------
    'cuerna-medidas': () => svg(640, 300, `<rect width="640" height="300" fill="${S}"/>` +
      `<path d="M300 280 C296 220 300 160 318 110 C330 76 344 54 356 30" stroke="#7a6a55" stroke-width="12" fill="none" stroke-linecap="round"/>` +
      `<path d="M298 250 C270 236 250 222 236 200" stroke="#7a6a55" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M300 222 C276 210 262 198 252 184" stroke="#7a6a55" stroke-width="7" fill="none" stroke-linecap="round"/>` +
      `<path d="M304 160 C280 150 268 138 260 124" stroke="#7a6a55" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M340 66 C356 58 368 46 376 30" stroke="#7a6a55" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M330 82 C312 70 302 56 298 40" stroke="#7a6a55" stroke-width="6" fill="none" stroke-linecap="round"/>` +
      `<ellipse cx="300" cy="282" rx="18" ry="7" fill="#5b4a3a"/>` +
      `<text x="120" y="210" font-weight="700">Luchadera</text><path d="M196 206 L236 202" stroke="${T2}"/>` +
      `<text x="120" y="182" font-weight="700">Contraluchadera</text><path d="M232 180 L252 184" stroke="${T2}"/>` +
      `<text x="150" y="126" font-weight="700">Punta media</text><path d="M236 124 L260 124" stroke="${T2}"/>` +
      `<text x="400" y="40" font-weight="700">Corona</text><text x="400" y="56" font-size="12" fill="${T2}">3 o más puntas arriba</text>` +
      `<text x="352" y="290" font-weight="700">Roseta</text><text x="352" y="276" font-size="12" fill="${T2}">base de la cuerna</text>` +
      `<text x="420" y="170" font-weight="700" fill="${R}">Medidas habituales:</text>` +
      `<foreignObject x="420" y="178" width="214" height="110"><div xmlns="http://www.w3.org/1999/xhtml" style="font:12.5px/1.3 system-ui;color:${T}">longitud de cada cuerna y de las luchaderas · perímetros de la roseta y de la cuerna · número de puntas · peso · envergadura · puntos de belleza</div></foreignObject>`, 'Partes y medidas de una cuerna de ciervo'),
    medallas: () => table(['Especie (fórmula CIC)', 'Bronce', 'Plata', 'Oro'], [
      ['Corzo europeo', '105', '115', '130'],
      ['Gamo', '160', '170', '180'],
      ['Jabalí', '110', '115', '120'],
      ['Ciervo ibérico y cabra montés', 'Mínimos propios de la Junta Nacional', '', '']], [250, 124, 125, 125], 40, 'Puntuaciones mínimas de medalla (referencia CIC)', 'Valores de referencia: comprueba siempre las tablas vigentes de la Junta Nacional y del CIC.'),
    medrones: () => svg(640, 220, `<rect width="640" height="220" fill="${S}"/>` +
      `<path d="M90 190 C120 120 200 60 330 50 C430 44 520 70 560 120" stroke="#7a6a55" stroke-width="34" fill="none" stroke-linecap="round"/>` +
      [150, 205, 255, 300, 345, 390, 430, 465].map((x, i) => { const y = [128, 92, 70, 58, 52, 52, 58, 68][i]; return `<line x1="${x - 6}" y1="${y - 18}" x2="${x + 6}" y2="${y + 18}" stroke="#3b2f25" stroke-width="2.5"/>`; }).join('') +
      `<text x="70" y="212" font-weight="700">Base</text><text x="560" y="160" font-weight="700">Punta</text>` +
      `<text x="210" y="160" font-weight="700" fill="${R}">Cada anillo (medrón) = un invierno</text><text x="210" y="178" font-size="12.5" fill="${T2}">Los primeros años, en la punta, apenas se marcan.</text>`, 'Medrones: estimar la edad por los anillos del cuerno'),
    'preparar-trofeo': () => steps(['Cortar el cráneo según el corte de homologación', 'Cocer sin sumergir la cuerna', 'Limpiar y desengrasar', 'Blanquear el hueso sin tocar la cuerna', 'Secar al menos 3 meses antes de medir'], [4], 'Preparar un trofeo'),
    // ---------- Módulo 10 · carne ----------
    'primeros-60': () => steps(['Confirmar la muerte con seguridad', 'Desangrar si hace falta', 'Eviscerar cuanto antes', 'Abrir y ventilar la canal, a la sombra', 'Llevar al frío: ≤ 7 °C'], [2], 'Los primeros 60 minutos tras el abate'),
    'cortes-ciervo': () => svg(640, 260, `<rect width="640" height="260" fill="${S}"/><g transform="translate(160 6) scale(1.1)">${sil.ciervo}</g>` +
      `<ellipse cx="262" cy="148" rx="38" ry="40" fill="${R}" opacity=".45"/><rect x="300" y="100" width="100" height="18" rx="8" fill="${O}" opacity=".75"/><ellipse cx="404" cy="140" rx="26" ry="28" fill="#2f5d7c" opacity=".5"/><rect x="310" y="124" width="70" height="26" rx="8" fill="${P}" opacity=".45"/><ellipse cx="436" cy="100" rx="14" ry="26" fill="#7a6a55" opacity=".55"/>` +
      `<text x="40" y="150" font-weight="700" fill="${R}">Pierna</text><text x="40" y="166" font-size="12" fill="${T2}">asados, filetes</text><path d="M96 150 L226 150" stroke="${T2}"/>` +
      `<text x="300" y="24" font-weight="700" fill="${O}">Lomo</text><text x="300" y="40" font-size="12" fill="${T2}">solomillo debajo</text><path d="M330 46 L340 98" stroke="${T2}"/>` +
      `<text x="500" y="160" font-weight="700" fill="#2f5d7c">Paletilla</text><text x="500" y="176" font-size="12" fill="${T2}">guisos, asado lento</text><path d="M498 156 L430 144" stroke="${T2}"/>` +
      `<text x="300" y="240" font-weight="700" fill="${P}">Costillar y falda</text><text x="300" y="254" font-size="12" fill="${T2}">guisos, picada, embutido</text><path d="M340 226 L344 152" stroke="${T2}"/>` +
      `<text x="500" y="70" font-weight="700" fill="#5b4a3a">Cuello</text><text x="500" y="86" font-size="12" fill="${T2}">guisos y caldereta</text><path d="M498 76 L450 92" stroke="${T2}"/>`, 'Cortes principales del ciervo'),
    'frio-carne': () => table(['Fase', 'Temperatura', 'Tiempo orientativo'], [
      ['Caza mayor en la cámara (canal)', '≤ 7 °C', 'Enfriar cuanto antes tras el abate'],
      ['Caza menor', '≤ 4 °C', 'Enfriar cuanto antes'],
      ['Maduración de ciervo o corzo', '1–4 °C', '5–14 días según tamaño y gusto'],
      ['Maduración de jabalí', '1–4 °C', 'Más corta: 3–7 días'],
      ['Congelación doméstica', '−18 °C', 'Hasta 9–12 meses bien envasada']], [250, 140, 234], 42, 'El frío en la carne de caza', 'Orientativo. La norma (Reglamento 853/2004) fija el límite de 7 °C para canales de caza mayor y 4 °C para la menor.'),
    // ---------- Módulo 11 · gestión ----------
    crecimiento: () => svg(640, 240, defs + `<rect width="640" height="240" fill="${S}"/><line x1="60" y1="200" x2="620" y2="200" stroke="${T2}"/><line x1="60" y1="200" x2="60" y2="20" stroke="${T2}"/>` +
      `<line x1="60" y1="50" x2="620" y2="50" stroke="${R}" stroke-dasharray="7 5" stroke-width="2"/><text x="616" y="42" text-anchor="end" font-weight="700" fill="${R}">Capacidad de carga (K)</text>` +
      `<path d="M60 190 C200 186 250 150 300 120 C350 88 420 58 620 52" stroke="${P}" stroke-width="4" fill="none"/>` +
      `<circle cx="300" cy="120" r="7" fill="${O}"/><text x="314" y="134" font-weight="700" fill="${O}">Máximo crecimiento ≈ K/2</text>` +
      `<text x="70" y="226" font-size="12.5" fill="${T2}">Tiempo →</text><text x="14" y="30" font-size="12.5" fill="${T2}">N.º</text>` +
      `<text x="630" y="94" text-anchor="end" font-size="12.5" fill="${T2}">Cerca de K: menos crías,</text><text x="630" y="110" text-anchor="end" font-size="12.5" fill="${T2}">peor condición y más daños</text>`, 'Crecimiento de una población y capacidad de carga'),
    piramide: () => {
      const ages = ['10+', '7–9', '4–6', '2–3', '1 año', 'Crías'], m = [6, 14, 26, 40, 55, 70], f = [14, 24, 34, 44, 56, 70];
      return svg(640, 250, `<rect width="640" height="250" fill="${S}"/><text x="170" y="20" text-anchor="middle" font-weight="700" fill="#2f5d7c">Machos</text><text x="470" y="20" text-anchor="middle" font-weight="700" fill="${R}">Hembras</text>` +
        ages.map((a, i) => `<rect x="${300 - m[i] * 3}" y="${32 + i * 34}" width="${m[i] * 3}" height="26" fill="#2f5d7c" opacity=".75"/><rect x="340" y="${32 + i * 34}" width="${f[i] * 3}" height="26" fill="${R}" opacity=".7"/><text x="320" y="${50 + i * 34}" text-anchor="middle" font-size="11.5" font-weight="700">${a}</text>`).join(''), 'Pirámide de edades de una población de ciervos');
    },
    censos: () => table(['Método', 'Cómo se hace', 'Útil para'], [
      ['Transecto lineal', 'Recorrer a pie o en coche un itinerario fijo y anotar animales y distancias', 'Ciervo, perdiz, liebre'],
      ['Conteo nocturno con foco', 'Recorrido de noche con foco (con autorización)', 'Ciervo, conejo, liebre'],
      ['Fototrampeo', 'Cámaras en pasos y bebederos', 'Jabalí, corzo, especies esquivas'],
      ['Conteo de excrementos', 'Contar grupos de excrementos en parcelas', 'Corzo y ciervo en monte cerrado'],
      ['Censo en berrea o en celo', 'Contar machos que braman o cantan', 'Ciervo, perdiz (machos)'],
      ['Libro de capturas', 'Registrar lo cazado cada año', 'Tendencias a largo plazo']], [150, 300, 174], 46, 'Métodos de censo'),
    // ---------- Módulo 12 · equipo ----------
    capas: () => table(['Capa', 'Función', 'Materiales'], [
      ['Base', 'Sacar el sudor de la piel', 'Lana merino o sintético; nunca algodón'],
      ['Intermedia', 'Aislar del frío', 'Forro polar, lana, plumón o fibra'],
      ['Exterior', 'Viento y lluvia', 'Membrana transpirable; tejido silencioso para rececho'],
      ['Visibilidad', 'Que te vean', 'Chaleco o gorra naranja o amarilla de alta visibilidad']], [120, 220, 284], 46, 'El sistema de capas'),
    prismaticos: () => table(['Modelo', 'Pupila de salida', 'Para qué'], [
      ['8x32', '4 mm', 'Ligeros: montería, salto, pasear'],
      ['8x42', '5,25 mm', 'Todoterreno: rececho y montería'],
      ['10x42', '4,2 mm', 'Rececho en terreno abierto'],
      ['8x56 / 10x56', '7 / 5,6 mm', 'Aguardo y luz escasa']], [160, 160, 304], 42, 'Elegir prismáticos', 'Pupila de salida = diámetro del objetivo ÷ aumentos.'),
    'visores-modalidad': () => table(['Modalidad', 'Aumentos', 'Retícula y extras'], [
      ['Montería y batida', '1–4x o 1–6x, o punto rojo', 'Retícula iluminada gruesa; campo de visión amplio'],
      ['Rececho', '2,5–15x o 3–18x', 'Retícula fina, torretas o retícula balística'],
      ['Aguardo', '2,5–15x56 o similar', 'Objetivo grande para la poca luz; retícula iluminada'],
      ['Mixto', '2–12x50', 'Compromiso entre campo de visión y aumentos']], [160, 190, 274], 46, 'Visores para cada modalidad'),
    'razas-perros': () => table(['Trabajo', 'Razas', 'Qué hace'], [
      ['Rehala (montería)', 'Podenco, sabueso español, grifón, alano, cruces', 'Levanta y mueve las reses en la mancha'],
      ['Rastro de sangre', 'Sabueso de Hannover, de Baviera, teckel', 'Sigue el rastro de la res herida'],
      ['Muestra', 'Pointer, setter, braco, epagneul bretón, perdiguero de Burgos', 'Se para al oler la pieza'],
      ['Cobro', 'Labrador, golden y otros retrievers', 'Trae la pieza abatida, sobre todo en agua'],
      ['Levantador', 'Spaniels (springer, cocker)', 'Levanta la caza menor cerca del cazador'],
      ['Madriguera', 'Teckel, fox terrier, jagdterrier', 'Entra en las madrigueras (zorro, conejo)']], [140, 250, 234], 50, 'Razas de perros de caza por trabajo'),

    'viaje-armas': () => steps(['Elige país, organizador y permisos', 'Tarjeta Europea (UE) o permiso de importación', 'Comprueba calibre y munición mínimos', 'Maleta rígida y cerrada; munición aparte (máx. 5 kg)', 'Declara las armas a la salida y a la vuelta'], [4], 'Pasos para viajar a cazar con tus armas')
  };
  D.sil = sil; // las escenas 3D reutilizan estas siluetas
})(window.CAZA);
