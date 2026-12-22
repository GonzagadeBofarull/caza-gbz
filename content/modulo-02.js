/* CAZA GBZ · Módulo 2 · Seguridad en el campo y protocolos ante accidentes (contenido completo)
   Base: Ley 4/2026 de Caza y Pesca de Madrid (arts. 38-41), Reglamento de Caza de 1971 (art. 53),
   Reglamento de Armas (RD 137/1993), temario de armas de la Guardia Civil, recomendaciones de
   seguridad de la RFEC y la Fundación Artemisan, y protocolo PAS de primeros auxilios (112). */
(function (C) {
  'use strict';
  const BOE_MAD = ['Ley 4/2026 de Caza y Pesca de la Comunidad de Madrid (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-18282'];
  const R71 = ['Reglamento de Caza de 1971 (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-1971-444'];
  const RA = ['Reglamento de Armas, RD 137/1993 (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-1993-6202'];
  const GC1 = ['Guardia Civil · temario de armas, tema 1 (funcionamiento y seguridad)', 'https://web.guardiacivil.es/export/sites/guardiaCivil/documentos/iarmas/temarios/tema1_es.pdf'];
  const RFEC = ['Real Federación Española de Caza', 'https://www.fecaza.com/'];
  const ART = ['Fundación Artemisan', 'https://www.fundacionartemisan.com/'];
  const ERC = ['Consejo Europeo de Resucitación · guías de primeros auxilios', 'https://www.erc.edu/'];
  const CRUZ = ['Cruz Roja Española · primeros auxilios', 'https://www2.cruzroja.es/primeros-auxilios'];
  const ALERT = ['AlertCops (Ministerio del Interior)', 'https://alertcops.ses.mir.es/'];

  C.content.register({
    id: 'm2', num: 2, status: 'full',
    title: 'Seguridad en el campo y protocolos ante accidentes',
    short: 'Seguridad',
    badge: { name: 'Ángulo Seguro', desc: 'Manejas el arma con seguridad, respetas los sectores y sabes actuar ante un accidente' },
    intro: 'Manejo seguro del arma, alcances y rebotes, la regla de los 30°, normas de cacerías colectivas y de caza menor, identificación del blanco, comunicación y qué hacer ante un accidente.',
    lessons: [
      // 1
      {
        id: 'm2-01', t: 'Las cuatro reglas de oro', min: 11, lvl: 1,
        obj: 'Interiorizar las cuatro reglas universales de seguridad con armas y aplicarlas sin excepción.',
        c: [
          { h: 'Cuatro reglas que no admiten excepciones', p: '<ol><li><b>Toda arma está cargada</b> hasta que tú mismo compruebes lo contrario. Aunque te la den «descargada».</li><li><b>Nunca apuntes el cañón hacia nada que no quieras destruir.</b> Ni en broma, ni al limpiarla, ni al cruzar una alambrada.</li><li><b>El dedo fuera del disparador</b>, estirado sobre el guardamonte, hasta el momento de disparar.</li><li><b>Identifica el blanco y lo que hay detrás.</b> Si no sabes qué es o qué hay detrás, no disparas.</li></ol>' },
          { h: 'Por qué funcionan', p: '<p>Las reglas son <b>redundantes</b>: para que haya un accidente hay que romper varias a la vez. Si el arma estaba cargada sin saberlo (falla la 1) pero el cañón apuntaba a un sitio seguro (se cumple la 2), no hay víctimas. La mayoría de los accidentes de caza no son fallos del arma, sino <b>errores humanos</b>: confusión del blanco, tiros fuera de sector y manejo descuidado.</p><div class="nota">El <b>seguro</b> del arma es un mecanismo, no una regla. Puede fallar y no sustituye a ninguna de las cuatro.</div>' }
        ],
        v: [{ k: 'dia', d: 'cuatro-reglas', cap: 'Las cuatro reglas de seguridad, siempre a la vez.' }, { k: 'foto', w: 'Escopeta_de_dos_cañones', cap: 'Al portar la escopeta, el cañón siempre en dirección segura y el dedo fuera del disparador.', alt: 'Escopeta de caza', fb: 'cuatro-reglas' }],
        fx: 'Las mismas cuatro reglas se enseñan en los cursos de <b>hunter education</b> de Estados Unidos y Canadá y en el examen de cazador de Alemania. En EE. UU. se resumen con el acrónimo <b>TAB-K</b>: Treat, Always point, Be sure, Keep finger.',
        caso: { s: 'Al llegar al coto, un compañero te pasa su rifle para que lo veas: «tranquilo, está descargado».', q: '¿Qué haces al cogerlo?', o: [
          { t: 'Me lo echo a la cara para ver el visor, si él dice que está descargado.', ok: false, w: 'Rompes la regla 1 y probablemente la 2.' },
          { t: 'Lo cojo con el cañón en dirección segura, abro el cerrojo y compruebo recámara y cargador yo mismo.', ok: true, w: 'Exacto: tú compruebas siempre, sin dar nada por supuesto.' },
          { t: 'Le pido que lo deje en el capó y no lo toco.', ok: false, w: 'Es prudente, pero no resuelve nada: si vas a manejarlo, compruébalo tú.' }] },
        ex: [
          { t: 'ord', q: 'Ordena las cuatro reglas de oro tal como se enseñan.', o: ['Toda arma está cargada', 'Cañón siempre en dirección segura', 'Dedo fuera del disparador hasta disparar', 'Identifica el blanco y lo que hay detrás'], e: 'Las cuatro se cumplen siempre y a la vez.' },
          { t: 'tf', q: 'Con el seguro puesto se puede apuntar a un compañero sin riesgo.', a: false, e: 'El seguro es un mecanismo que puede fallar; la regla 2 se cumple siempre.' },
          { t: 'mc', q: '¿Dónde va el dedo índice mientras no vas a disparar?', o: ['Apoyado en el disparador', 'Estirado sobre el guardamonte, fuera del disparador', 'Dentro del guardamonte, sin presionar'], a: 1, e: 'Fuera del guardamonte o estirado sobre él: así un sobresalto no provoca un disparo.' },
          { t: 'mc', q: '¿Cuál es la causa más frecuente de los accidentes de caza?', o: ['Fallos mecánicos del arma', 'Errores humanos: blanco no identificado, tiros fuera de sector, manejo descuidado', 'Munición defectuosa'], a: 1, e: 'La gran mayoría son errores de conducta, y por tanto evitables.' },
          { t: 'tf', q: 'Si alguien te entrega un arma diciendo que está descargada, debes comprobarlo tú.', a: true, e: 'Regla 1: siempre cargada hasta que tú compruebes lo contrario.' },
          { t: 'open', q: '¿Cuál de las cuatro reglas crees que te costará más cumplir siempre en el campo, y qué hábito te ayudará?' }
        ],
        r: ['Toda arma está cargada hasta que tú compruebes lo contrario.', 'Cañón en dirección segura y dedo fuera del disparador hasta decidir disparar.', 'Si no identificas el blanco y su fondo, no disparas.'],
        src: [GC1, RFEC]
      },
      // 2
      {
        id: 'm2-02', t: 'Manejo seguro: cargar, descargar y portar', min: 12, lvl: 1,
        obj: 'Cargar, descargar, portar y entregar el arma con seguridad en cada momento de la jornada.',
        c: [
          { h: 'Cargar solo en el puesto o en acción de caza', p: '<p>El arma se carga <b>al llegar al puesto</b> (o al empezar a cazar en el salto o la mano) y se descarga <b>al terminar</b>, antes de abandonar el puesto o al acabar la cacería. Nunca se lleva cargada en el coche, en la junta, en las comidas ni al hablar en corro.</p><ul><li><b>Escopeta basculante:</b> se transporta abierta. Abierta se ve a distancia que es segura.</li><li><b>Rifle de cerrojo:</b> con el cerrojo abierto o extraído y el cargador vacío.</li><li><b>Semiautomática:</b> con el cerrojo abierto y la recámara a la vista.</li></ul>' },
          { h: 'Formas de portar', p: '<p>Portar con el cañón hacia arriba o hacia el suelo, nunca horizontal hacia otros. En grupo, cada uno elige la forma que deje el cañón fuera de la dirección de los compañeros: al hombro con el cañón hacia arriba y atrás, en los brazos cruzado, o bajo el brazo con el cañón hacia el suelo si no hay nadie delante.</p>' },
          { h: 'Comprobar el ánima', p: '<p>Antes de cargar, mira por los cañones (con el arma abierta) que no haya <b>obstrucciones</b>: barro, nieve o un taco. Un cañón obstruido puede reventar. Si cae el arma al suelo o tropiezas, revisa el ánima antes de seguir. Y nunca metas un cartucho del 20 en una escopeta del 12: se aloja en el cañón y, si después cargas uno del 12, el cañón revienta.</p>' }
        ],
        v: [{ k: 'foto', w: 'Escopeta_de_dos_cañones', cap: 'La escopeta abierta muestra a todos que está descargada.', alt: 'Escopeta basculante abierta', fb: 'cuatro-reglas' }, { k: 'video', q: 'manejo seguro escopeta caza cargar descargar', cap: 'Busca vídeos de federaciones y escuelas de caza sobre manejo seguro.' }],
        fx: 'En el <b>Reino Unido</b> y en muchas cacerías de Europa se pide llevar la escopeta en <b>funda</b> o abierta entre puestos, y es frecuente el uso de banderines o cintas de recámara vacía (empty chamber indicator) en competiciones y en el transporte.',
        caso: { s: 'Termina el primer ojeo. Tu vecino de puesto camina hacia la siguiente línea con la escopeta cerrada al hombro y dice que «ya la descargará luego».', q: '¿Qué haces?', o: [
          { t: 'Nada, cada uno con su arma.', ok: false, w: 'La seguridad es cosa de todos: un arma cargada en el traslado es un riesgo para el grupo.' },
          { t: 'Le pido con calma que la abra y la descargue ya, y si no lo hace aviso al organizador.', ok: true, w: 'Al terminar cada lance o ojeo, el arma se descarga y se lleva abierta.' },
          { t: 'Me alejo de él y sigo.', ok: false, w: 'Te proteges tú, pero el peligro sigue para los demás.' }] },
        ex: [
          { t: 'mc', q: '¿Cómo se transporta una escopeta basculante entre puestos?', o: ['Cerrada con el seguro', 'Abierta y descargada', 'Cargada pero en la funda'], a: 1, e: 'Abierta: todos ven que no puede disparar.' },
          { t: 'tf', q: 'Si se cae el arma al barro hay que comprobar el ánima antes de volver a cargar.', a: true, e: 'Una obstrucción puede reventar el cañón.' },
          { t: 'ord', q: 'Ordena los pasos al llegar a tu puesto en una montería.', o: ['Comprobar el entorno y los vecinos', 'Marcar referencias del sector de tiro', 'Comprobar el ánima del arma', 'Cargar el arma'], e: 'Primero conocer dónde estás y hacia dónde puedes disparar; después, revisar y cargar.' },
          { t: 'mc', q: '¿Por qué es peligroso llevar cartuchos del 20 en la canana cuando cazas con una escopeta del 12?', o: ['Porque el del 20 puede alojarse en el cañón del 12 y provocar que reviente al cargar otro cartucho', 'Porque el 20 tiene más retroceso', 'No es peligroso'], a: 0, e: 'Es un accidente clásico: el cartucho del 20 se queda en el cañón y obstruye el siguiente disparo.' },
          { t: 'match', q: 'Empareja el arma con su estado seguro para el traslado.', p: [['Escopeta basculante', 'Abierta y sin cartuchos'], ['Rifle de cerrojo', 'Cerrojo abierto y cargador vacío'], ['Semiautomática', 'Cerrojo abierto, recámara a la vista']], e: 'El estado seguro debe verse de lejos.' },
          { t: 'open', q: 'Describe tu rutina personal para cargar y descargar en el puesto. ¿Qué compruebas y en qué orden?' }
        ],
        r: ['Se carga en el puesto o al empezar a cazar y se descarga al terminar.', 'En los traslados, la escopeta abierta y el rifle con el cerrojo abierto.', 'Revisa el ánima antes de cargar y nunca mezcles calibres en la canana.'],
        src: [GC1, RA, RFEC]
      },
      // 3
      {
        id: 'm2-03', t: 'Obstáculos, vehículos y transporte del arma', min: 11, lvl: 1,
        obj: 'Superar obstáculos y transportar armas con seguridad y conforme a la ley.',
        c: [
          { h: 'Alambradas, arroyos y cuestas', p: '<p>Antes de cruzar una alambrada, una pared o un arroyo, o de subir una ladera empinada, <b>descarga el arma</b>. Si vas solo, déjala al otro lado del obstáculo, abierta y con el cañón hacia fuera, cruza tú y recógela por la culata. Si vas con un compañero, uno sostiene las dos armas abiertas mientras el otro pasa.</p><p>La ley madrileña obliga a <b>descargar el arma cuando se cruzan</b> cazadores a menos de 50 m o al moverse entre puestos (art. 40).</p>' },
          { h: 'En el coche', p: '<ul><li>El arma, <b>descargada y en su funda</b> o estuche.</li><li>Munición separada, en su caja.</li><li>Nunca se dispara desde un vehículo ni se caza con él (art. 50).</li><li>No dejes el arma a la vista en un coche aparcado: la custodia es tu responsabilidad.</li></ul>' },
          { h: 'Guía y licencia siempre con el arma', p: '<p>Cada arma viaja con su <b>guía de pertenencia</b> y la licencia de su titular. Si transportas un arma ajena sin autorización y documentos, cometes una infracción.</p>' }
        ],
        v: [{ k: 'foto', w: 'Alambre_de_espino', cap: 'La alambrada, un clásico de los accidentes: se cruza siempre con el arma descargada.', alt: 'Alambrada de espino en el campo', fb: 'cuatro-reglas' }],
        fx: 'En <b>Suecia</b> y <b>Noruega</b> los cazadores de alce suelen moverse en quad o en vehículo por pistas; la norma es la misma: arma descargada y en funda durante el desplazamiento.',
        caso: { s: 'Vas solo al salto y llegas a una alambrada de un metro. La liebre que levantaste se ha ido al otro lado.', q: '¿Cómo cruzas?', o: [
          { t: 'Paso con la escopeta cargada en la mano, con cuidado.', ok: false, w: 'Muchos accidentes ocurren justo así: el arma se engancha o tropiezas.' },
          { t: 'Descargo, dejo la escopeta abierta al otro lado con el cañón hacia fuera, paso y la recojo por la culata.', ok: true, w: 'Es la forma segura de cruzar un obstáculo en solitario.' },
          { t: 'Apoyo la escopeta cerrada en un poste y salto.', ok: false, w: 'Un arma cargada apoyada puede caer y dispararse.' }] },
        ex: [
          { t: 'tf', q: 'Para cruzar una alambrada basta con poner el seguro.', a: false, e: 'Hay que descargar el arma.' },
          { t: 'mc', q: '¿Cómo se lleva el arma en el coche?', o: ['Cargada y a mano por si sale un jabalí', 'Descargada y en su funda, con la munición separada', 'Montada en el salpicadero'], a: 1, e: 'Descargada, enfundada y con la munición aparte.' },
          { t: 'num', q: 'Según la ley madrileña, ¿a menos de cuántos metros entre cazadores que se cruzan hay que descargar el arma?', a: 50, tol: 0, u: 'm', e: 'Art. 40 de la Ley 4/2026.' },
          { t: 'ord', q: 'Ordena cómo cruzar solo una alambrada.', o: ['Descargar el arma', 'Dejarla abierta al otro lado con el cañón hacia fuera', 'Cruzar la alambrada', 'Recogerla por la culata y comprobar el ánima'], e: 'Así el arma nunca apunta hacia ti mientras cruzas.' },
          { t: 'tf', q: 'Cada arma debe viajar con su guía de pertenencia.', a: true, e: 'La guía acompaña siempre al arma.' },
          { t: 'open', q: 'Piensa en el terreno donde cazarás: ¿qué obstáculos te encontrarás y cómo los cruzarás?' }
        ],
        r: ['Antes de cualquier obstáculo, descarga el arma.', 'En el coche, el arma descargada y enfundada y la munición aparte.', 'La guía y la licencia viajan siempre con el arma.'],
        src: [BOE_MAD, RA, GC1]
      },
      // 4
      {
        id: 'm2-04', t: 'Alcance peligroso de perdigones y balas', min: 13, lvl: 2,
        obj: 'Conocer el alcance máximo de cada proyectil y su consecuencia para la seguridad.',
        c: [
          { h: 'Alcance útil y alcance peligroso', p: '<p>El <b>alcance útil</b> es la distancia a la que el disparo es eficaz y ético sobre la pieza (30–40 m para una escopeta, 100–250 m para un rifle de caza mayor). El <b>alcance máximo o peligroso</b> es la distancia a la que el proyectil aún puede herir. Es <b>muchas veces mayor</b>, y es el que manda en seguridad.</p>' },
          { h: 'Órdenes de magnitud', p: '<ul><li><b>Perdigón:</b> regla práctica de unos <b>100 m por cada milímetro</b> de diámetro (la fórmula de Journée da algo menos). Un perdigón del 7 (2,4 mm) llega a más de 200 m; uno de 4 mm, a unos 350–400 m.</li><li><b>Bala de escopeta</b> (Brenneke y similares): más de <b>1.000–1.500 m</b>.</li><li><b>Bala de rifle</b> (.308, .30-06): de <b>3 a 5 km</b> si se dispara con elevación.</li></ul><p>El alcance máximo se consigue con unos <b>30–35° de elevación</b>. Por eso un disparo «al aire» o hacia una ladera que se pierde por encima del horizonte es especialmente peligroso.</p>' },
          { h: 'Consecuencia práctica', p: '<p>Antes de disparar, pregúntate: <b>¿dónde va a caer el proyectil si fallo?</b> El fondo debe ser tierra (una ladera, un talud) que lo detenga. Disparar con rifle hacia el horizonte, a un visera o contra el cielo puede matar a alguien a kilómetros.</p>' }
        ],
        v: [{ k: '3d', s: 'trayectoria' }, { k: 'dia', d: 'alcances', cap: 'Alcance máximo aproximado de cada proyectil.' }],
        fx: 'En <b>Alemania</b> la idea de «Kugelfang» (fondo que detiene la bala) es obligatoria en la práctica: muchos cotos usan puestos elevados precisamente para disparar hacia abajo, con el suelo como fondo.',
        caso: { s: 'Desde tu puesto en una cuerda ves un jabalí cruzar un collado. Detrás del animal solo hay cielo.', q: '¿Disparas?', o: [
          { t: 'Sí, el jabalí está a 80 m y es un tiro fácil.', ok: false, w: 'Si fallas o la bala atraviesa, sigue kilómetros sin un fondo que la pare.' },
          { t: 'No: sin tierra detrás que detenga la bala, no hay disparo.', ok: true, w: 'Un animal en el viso o en el collado, recortado contra el cielo, es un tiro prohibido.' },
          { t: 'Sí, pero apuntando un poco bajo.', ok: false, w: 'El problema no es la puntería, sino lo que hay detrás.' }] },
        ex: [
          { t: 'num', q: 'Con la regla práctica de 100 m por milímetro, ¿qué alcance máximo tiene un perdigón de 3,5 mm?', a: 350, tol: 30, u: 'm', e: '3,5 mm × 100 = unos 350 m.' },
          { t: 'mc', q: '¿Con qué elevación aproximada se consigue el alcance máximo de un proyectil?', o: ['5°', '30–35°', '80°'], a: 1, e: 'Por la resistencia del aire, el máximo está algo por debajo de 45°, en torno a 30–35°.' },
          { t: 'mc', q: '¿Qué alcance peligroso puede tener una bala de rifle del .308?', o: ['Unos 300 m', 'Unos 1.000 m', 'De 3 a 5 km'], a: 2, e: 'Disparada con elevación, una bala de rifle supera varios kilómetros.' },
          { t: 'match', q: 'Empareja cada proyectil con su alcance peligroso aproximado.', p: [['Perdigón del 7 (2,4 mm)', 'Más de 200 m'], ['Bala de escopeta', '1.000–1.500 m'], ['Bala de rifle', '3–5 km']], e: 'Órdenes de magnitud que hay que tener siempre presentes.' },
          { t: 'tf', q: 'Si el animal está a menos de 100 m, no importa lo que haya detrás.', a: false, e: 'Importa siempre: la bala puede fallar, atravesar o rebotar.' },
          { t: 'open', q: 'Mueve el ángulo de elevación en la escena 3D: ¿qué te sorprende del alcance de la bala de rifle?' }
        ],
        r: ['El alcance peligroso es muchas veces mayor que el útil.', 'Perdigón: unos 100 m por mm; bala de escopeta: 1–1,5 km; rifle: 3–5 km.', 'Sin un fondo de tierra que detenga el proyectil, no se dispara.'],
        src: [GC1, ART]
      },
      // 5
      {
        id: 'm2-05', t: 'Rebotes: cuándo y dónde', min: 11, lvl: 2,
        obj: 'Reconocer las superficies y ángulos que provocan rebotes y evitarlos.',
        c: [
          { h: 'Qué es un rebote', p: '<p>Un proyectil rebota cuando llega a una superficie con un <b>ángulo bajo</b> y no penetra. Sale desviado, a veces con mucha energía y en una dirección imprevisible. Las balas de rifle y las de escopeta, y también los perdigones, rebotan.</p>' },
          { h: 'Superficies de riesgo', p: '<ul><li><b>Agua:</b> una lámina de agua actúa casi como una placa: la bala rebota incluso con pocos grados.</li><li><b>Roca, piedra, hormigón</b>, caminos duros y suelos helados.</li><li><b>Ramas y troncos:</b> desvían la bala, que puede salir en cualquier dirección.</li><li>Suelos <b>pedregosos</b> en laderas: típicos de muchas monterías.</li></ul><p>Cuanto <b>más rasante</b> el disparo (paralelo al suelo), más probable el rebote. Disparar hacia abajo, con el suelo blando como fondo, lo reduce.</p>' },
          { h: 'La regla', p: '<p>No dispares a piezas sobre agua, roca o suelo helado, ni a través de vegetación densa. En montería, cuidado especial con los tiros rasantes en llanos y en el fondo de los arroyos.</p>' }
        ],
        v: [{ k: 'dia', d: 'rebote', cap: 'Con ángulo bajo y superficie dura, la bala rebota y se desvía.' }, { k: '3d', s: 'trayectoria' }],
        fx: 'En <b>Escandinavia</b>, con suelos helados buena parte de la temporada, los cursos de cazador insisten en el riesgo de rebote sobre hielo y en disparar siempre con el suelo blando o la nieve profunda como fondo.',
        caso: { s: 'En una espera junto a una charca, un jabalí aparece a 40 m bebiendo en el agua. Tu fondo es la lámina de agua y, detrás, un camino.', q: '¿Qué haces?', o: [
          { t: 'Disparo, el jabalí está quieto y cerca.', ok: false, w: 'Si fallas o atraviesas, la bala puede rebotar en el agua hacia el camino.' },
          { t: 'Espero a que salga del agua y tenga tierra detrás, lejos del camino.', ok: true, w: 'Con un fondo de tierra y en dirección segura el disparo es aceptable.' },
          { t: 'Disparo con perdigones, que no rebotan.', ok: false, w: 'Los perdigones también rebotan; además, en caza mayor no se usan.' }] },
        ex: [
          { t: 'tf', q: 'Una bala puede rebotar en el agua aunque el ángulo de impacto sea de pocos grados.', a: true, e: 'El agua se comporta como una superficie dura a ángulos bajos.' },
          { t: 'mc', q: '¿Qué disparo tiene más riesgo de rebote?', o: ['Hacia abajo sobre tierra blanda', 'Rasante sobre suelo pedregoso', 'Contra un talud de tierra'], a: 1, e: 'Rasante y superficie dura: combinación de riesgo.' },
          { t: 'match', q: 'Empareja superficie y riesgo de rebote.', p: [['Lámina de agua', 'Alto'], ['Talud de tierra blanda', 'Bajo'], ['Roca', 'Alto'], ['Suelo helado', 'Alto']], e: 'La tierra blanda absorbe; el agua, la roca y el hielo reflejan.' },
          { t: 'tf', q: 'Los perdigones no rebotan.', a: false, e: 'Rebotan, sobre todo en agua, roca y troncos.' },
          { t: 'mc', q: '¿Qué hace una rama interpuesta en la trayectoria de una bala?', o: ['Nada, la bala la atraviesa sin desviarse', 'Puede desviarla en cualquier dirección', 'La frena por completo'], a: 1, e: 'Por eso no se dispara a través de vegetación.' },
          { t: 'open', q: '¿Has visto algún tiradero con riesgo de rebote? Describe cómo lo resolverías.' }
        ],
        r: ['Ángulo bajo + superficie dura (agua, roca, hielo) = rebote.', 'Ramas y troncos desvían la bala de forma imprevisible.', 'Dispara con tierra blanda como fondo y evita los tiros rasantes.'],
        src: [GC1, ART]
      },
      // 6
      {
        id: 'm2-06', t: 'La regla de los 30° y los sectores de tiro', min: 14, lvl: 2,
        obj: 'Aplicar el ángulo de seguridad de 30° respecto a los puestos vecinos y definir tu sector de tiro.',
        c: [
          { h: 'El ángulo de seguridad', p: '<p>En una armada, los puestos forman una línea. La regla de seguridad, recogida en muchas normas autonómicas y en los reglamentos de las federaciones, es que <b>nunca se dispara dentro de un ángulo de 30° a cada lado de la línea</b> que te une con los puestos vecinos. El ángulo se cuenta <b>desde ti</b>.</p><p>Así, aunque el vecino esté fuera de la vista, entre la bala y él hay un margen de seguridad suficiente.</p>' },
          { h: 'Sector de tiro: delante, atrás o a res pasada', p: '<ul><li><b>Tiro a res pasada:</b> se dispara cuando el animal ha cruzado la línea de puestos y se aleja. Es la norma en muchas armadas de cierre.</li><li><b>Tiro hacia la mancha:</b> solo si el organizador lo permite y no hay batidores ni perreros dentro. Cuando entran las rehalas, ese tiro queda prohibido.</li><li>Nunca se dispara hacia la <b>mancha batida</b> ni hacia los <b>visos</b> (la ley madrileña lo prohíbe expresamente, art. 40).</li></ul>' },
          { h: 'Marca tus referencias', p: '<p>Al llegar al puesto, localiza a tus vecinos, aunque sea por la voz, y fija <b>referencias físicas</b> (una piedra, una mata, un árbol) que marquen el límite de tu sector. En el momento del lance no hay tiempo para calcular ángulos.</p>' }
        ],
        v: [{ k: '3d', s: 'armada' }, { k: 'dia', d: 'sector-30', cap: 'Verde: sector de tiro. Rojo: 30° a cada lado de la línea de puestos.' }],
        fx: 'En las batidas de <b>Alemania y Austria</b> el organizador entrega a cada cazador una tarjeta con su sector de tiro y es habitual el uso de estacas o cintas de colores para marcarlo. La regla del ángulo de seguridad es la misma, aunque en algunos países se habla de 20° y en otros de 30°.',
        caso: { s: 'En la armada, un ciervo cruza entre tu puesto y el de tu vecino de la derecha, a unos 20 m de la línea, y se aleja hacia atrás.', q: '¿Cuándo puedes disparar?', o: [
          { t: 'En cuanto lo vea, está muy cerca.', ok: false, w: 'Al cruzar la línea, el ciervo está dentro de los 30° de tu vecino.' },
          { t: 'Cuando haya pasado y salga del ángulo de 30°, dentro de mi sector y con tierra detrás.', ok: true, w: 'A res pasada y fuera del ángulo de seguridad.' },
          { t: 'Cuando el vecino diga que dispare.', ok: false, w: 'Tu sector y tu decisión: el ángulo no cambia porque el vecino lo diga.' }] },
        ex: [
          { t: 'num', q: '¿Qué ángulo de seguridad se respeta a cada lado de la línea de puestos?', a: 30, tol: 0, u: '°', e: '30° a cada lado de la línea que te une con los vecinos.' },
          { t: 'mc', q: '¿Qué significa «tirar a res pasada»?', o: ['Disparar cuando el animal se acerca de frente', 'Disparar cuando el animal ha cruzado la línea de puestos y se aleja', 'Disparar a la res que ha pasado otro puesto'], a: 1, e: 'Es la forma más segura en un cierre.' },
          { t: 'tf', q: 'En una montería se puede disparar hacia la mancha si no se ve a nadie dentro.', a: false, e: 'Con rehalas o batidores dentro está prohibido; y la ley madrileña prohíbe disparar hacia la zona batida.' },
          { t: 'ord', q: 'Ordena lo que haces al llegar al puesto.', o: ['Localizar a los vecinos', 'Fijar referencias físicas de los límites del sector', 'Comprobar el fondo de cada zona de tiro', 'Cargar el arma'], e: 'Primero sabes dónde están los demás y hacia dónde puedes tirar; después cargas.' },
          { t: 'mc', q: 'En la escena 3D, un animal dentro de la cuña roja junto a la línea de puestos…', o: ['Se puede disparar si está cerca', 'No se dispara', 'Se dispara solo con escopeta'], a: 1, e: 'Rojo es el ángulo de seguridad: prohibido.' },
          { t: 'open', q: 'Pulsa «Nuevo lance» varias veces en la escena 3D. Anota una situación en la que dudaste y explica la decisión correcta.' }
        ],
        r: ['Nunca dispares dentro de los 30° a cada lado de la línea de puestos.', 'Tiro a res pasada; nunca hacia la mancha batida ni hacia los visos.', 'Fija referencias físicas de tu sector al llegar al puesto.'],
        src: [BOE_MAD, R71, RFEC]
      },
      // 7
      {
        id: 'm2-07', t: 'Normas de seguridad en monterías y ganchos', min: 13, lvl: 2,
        obj: 'Conocer las normas legales de seguridad en las cacerías colectivas de caza mayor.',
        c: [
          { h: 'Lo que exige la ley madrileña (art. 40)', p: '<ul><li>No se celebran cacerías colectivas con <b>visibilidad inferior a 250 m</b> (niebla).</li><li>Los accesos se <b>señalizan 48 horas antes</b> avisando de la cacería.</li><li>Los puestos estarán <b>desenfilados</b> (protegidos por el terreno de los disparos de los otros) o, si no, con <b>contacto visual y verbal</b> entre ellos.</li><li>Todos los participantes llevan <b>prendas de alta visibilidad</b>.</li><li>No se dispara hacia la mancha batida ni hacia los visos.</li><li>Nadie <b>abandona el puesto</b> hasta el final de la cacería, salvo causa justificada y avisando.</li><li>En los <b>puestos doblados</b>, solo dispara uno a la vez.</li><li>Nunca se dispara a un animal <b>agarrado por los perros</b>.</li></ul>' },
          { h: 'El precedente del Reglamento de 1971', p: '<p>El art. 53 del Reglamento de 1971 ya pedía en monterías y batidas que los puestos estuvieran <b>desenfilados o a más de 250 m</b> unos de otros. Esta idea sigue en las normas actuales.</p>' },
          { h: 'Las instrucciones del capitán de montería', p: '<p>Antes de la suelta, el organizador o el capitán explica las <b>normas de la cacería</b>: tiro permitido, especies y sexos, señales de inicio y fin. El postor te deja en tu puesto y te indica los vecinos y el sector. Si no entiendes algo, pregunta antes de cargar.</p>' }
        ],
        v: [{ k: '3d', s: 'armada' }, { k: 'foto', w: 'Rehala', cap: 'Perros de rehala: en la montería todos los participantes, perreros incluidos, deben ir con prendas de alta visibilidad.', alt: 'Perros de rehala en el campo', fb: 'sector-30' }],
        fx: 'En <b>Francia</b> el uso del chaleco naranja de alta visibilidad es obligatorio en las batidas de caza mayor desde 2020, y la Federación Nacional de Cazadores recomienda la regla de los 30° en todas las batidas.',
        caso: { s: 'El día de la montería amanece con una niebla cerrada: apenas ves a 100 m. El organizador dice que «se levanta enseguida» y manda colocar las armadas.', q: '¿Qué haces?', o: [
          { t: 'Me coloco y disparo a lo que vea.', ok: false, w: 'Con niebla no ves ni a los vecinos ni el fondo: el riesgo se dispara.' },
          { t: 'Recuerdo al organizador que con menos de 250 m de visibilidad no se caza, y espero a que levante antes de cargar.', ok: true, w: 'Art. 40 de la Ley 4/2026.' },
          { t: 'Me voy a casa sin decir nada.', ok: false, w: 'Es mejor avisar: la seguridad de todos está en juego.' }] },
        ex: [
          { t: 'num', q: '¿Con qué visibilidad mínima se puede celebrar una cacería colectiva en Madrid?', a: 250, tol: 0, u: 'm', e: 'Art. 40: no con visibilidad inferior a 250 m.' },
          { t: 'mc', q: '¿Qué significa que un puesto esté «desenfilado»?', o: ['Que no está en la línea', 'Que el terreno lo protege de los disparos de los otros puestos', 'Que no tiene número'], a: 1, e: 'Si no lo está, debe haber contacto visual y verbal.' },
          { t: 'tf', q: 'Si un jabalí está agarrado por los perros, se le puede disparar para rematarlo rápido.', a: false, e: 'Está prohibido: el riesgo de herir a perros o perreros es altísimo. Se remata con arma blanca.' },
          { t: 'mc', q: 'En un puesto doblado (dos cazadores en el mismo puesto)…', o: ['Disparan los dos a la vez para asegurar', 'Solo dispara uno a la vez', 'Solo puede llevar arma uno'], a: 1, e: 'Art. 40: no se dispara simultáneamente.' },
          { t: 'match', q: 'Empareja cada norma con su motivo.', p: [['Alta visibilidad', 'Que te vean los demás cazadores'], ['Señalizar accesos 48 h antes', 'Avisar a otros usuarios del monte'], ['No abandonar el puesto', 'Que los vecinos sepan dónde estás'], ['No disparar a los visos', 'No hay fondo que detenga la bala']], e: 'Cada norma tiene un porqué de seguridad.' },
          { t: 'open', q: '¿Qué le preguntarías al postor al dejarte en tu puesto?' }
        ],
        r: ['Sin 250 m de visibilidad no hay cacería colectiva.', 'Puestos desenfilados o con contacto visual y verbal; alta visibilidad para todos.', 'No abandones el puesto, no dispares a los visos ni a animales agarrados por los perros.'],
        src: [BOE_MAD, R71, RFEC]
      },
      // 8
      {
        id: 'm2-08', t: 'En el puesto: leer tu tiradero', min: 13, lvl: 3,
        obj: 'Analizar el tiradero desde el puesto y decidir dónde se puede disparar con seguridad.',
        c: [
          { h: 'Lo primero: dónde estás', p: '<p>En el puesto, antes de cargar, haz un barrido de <b>360°</b>: dónde están tus vecinos, por dónde entrarán los perros y los perreros, dónde hay caminos, casas o carreteras, y desde dónde viene el aire.</p>' },
          { h: 'Las zonas del tiradero', p: '<ul><li><b>Zona de tiro clara:</b> dentro de tu sector, con <b>tierra detrás</b> (una ladera enfrente, un talud) y a una distancia que dominas.</li><li><b>Visos</b> (crestas recortadas contra el cielo): nunca.</li><li><b>Cortaderos</b> y pasos estrechos: el disparo debe ser rápido y seguro; decide antes qué tramo es válido.</li><li>Zonas con <b>vegetación densa</b>: no se ve el fondo ni lo que hay detrás.</li><li><b>Cerca de los vecinos</b>: dentro de los 30°, prohibido.</li></ul>' },
          { h: 'El viento', p: '<p>Si el aire va de ti hacia la mancha, los animales te huelen y evitan tu puesto. Ponte en un lugar que no te delate, sin moverte del puesto asignado, y quédate quieto y callado.</p>' }
        ],
        v: [{ k: '3d', s: 'tiradero' }, { k: 'dia', d: 'termicas', cap: 'Las corrientes térmicas suben de día y bajan al atardecer.' }],
        fx: 'En los <b>puestos elevados</b> (Hochsitz) de Centroeuropa se dispara hacia abajo, con el suelo como fondo, lo que reduce mucho el riesgo. En España se usan en esperas, pero poco en monterías.',
        caso: { s: 'Desde tu puesto, un venado aparece en lo alto de la ladera de enfrente y se para en la cresta, recortado contra el cielo, a 150 m.', q: '¿Disparas?', o: [
          { t: 'Sí, está parado y es un buen tiro.', ok: false, w: 'Está en el viso: si fallas, la bala sigue kilómetros.' },
          { t: 'No: espero a que baje por la ladera y tenga tierra detrás.', ok: true, w: 'El fondo manda; un tiro al viso está prohibido.' },
          { t: 'Sí, pero con la bala más pesada.', ok: false, w: 'No cambia nada: falta el fondo.' }] },
        ex: [
          { t: 'mc', q: '¿Qué es un «viso»?', o: ['Un puesto elevado', 'Una cresta o loma recortada contra el cielo', 'Un tipo de visor'], a: 1, e: 'En el viso no hay tierra detrás que detenga la bala.' },
          { t: 'tf', q: 'En el tiradero, una ladera frente al puesto es un buen fondo para el disparo.', a: true, e: 'La ladera detiene la bala si falla o atraviesa.' },
          { t: 'ord', q: 'Ordena el análisis del tiradero al llegar al puesto.', o: ['Barrido de 360°: vecinos, caminos, casas', 'Localizar visos y zonas sin fondo', 'Marcar el sector de tiro', 'Comprobar el viento'], e: 'De lo general a lo concreto.' },
          { t: 'mc', q: 'En la escena 3D del tiradero, ¿cuándo aparece «No disparo» aunque la res esté cerca?', o: ['Cuando está en el viso o dentro de los 30° de un vecino', 'Cuando la res es un macho', 'Nunca'], a: 0, e: 'El viso y el ángulo de seguridad mandan sobre la distancia.' },
          { t: 'mc', q: 'Si el viento sopla desde tu puesto hacia la mancha…', o: ['Los animales te huelen y es más probable que eviten tu puesto', 'No influye', 'Los animales vienen directos'], a: 0, e: 'El olfato es el sentido principal de las reses.' },
          { t: 'open', q: 'Mueve la res por el tiradero de la escena 3D y cambia el viento. Describe las zonas donde dispararías y por qué.' }
        ],
        r: ['Al llegar al puesto, barrido de 360° antes de cargar.', 'Solo se dispara con tierra detrás, dentro de tu sector y fuera de los 30°.', 'Nunca a un animal en el viso ni a través de vegetación.'],
        src: [BOE_MAD, RFEC, ART]
      },
      // 9
      {
        id: 'm2-09', t: 'Esperas y aguardos: seguridad nocturna', min: 12, lvl: 3,
        obj: 'Conocer los riesgos específicos del aguardo y cómo prevenirlos.',
        c: [
          { h: 'La noche multiplica el riesgo', p: '<p>En el aguardo nocturno de jabalí la luz es escasa, las formas engañan y la tentación de disparar a un bulto o a un ruido es grande. La regla es absoluta: <b>no se dispara sin identificar la pieza</b>. Un bulto oscuro puede ser un perro, una oveja o una persona.</p>' },
          { h: 'Medidas concretas', p: '<ul><li>Conoce de día el entorno del puesto: <b>casas, caminos, ganado, otros puestos</b>.</li><li>Avisa a alguien de <b>dónde estás</b> y a qué hora volverás.</li><li>Usa una <b>luz</b> solo en el momento del disparo y, si usas un térmico, solo para localizar y nunca acoplado al arma (art. 34 de la Ley 4/2026).</li><li>Al volver, el arma <b>no lista para su uso</b> (art. 31).</li><li>Si hay otros cazadores en esperas cercanas, acordad sectores y horarios.</li></ul>' }
        ],
        v: [{ k: 'foto', w: 'Sus_scrofa', cap: 'El jabalí es la pieza más habitual de los aguardos nocturnos.', alt: 'Jabalí en el monte', fb: 'jabali' }],
        fx: 'En <b>Alemania</b> se permitieron en 2020 los visores térmicos y nocturnos para el control del jabalí por la peste porcina africana, con condiciones muy estrictas. En España, la Ley madrileña los prohíbe acoplados al arma.',
        caso: { s: 'Llevas dos horas de espera. Oyes ruido en el maizal y ves moverse un bulto oscuro a 30 m. No distingues la forma.', q: '¿Qué haces?', o: [
          { t: 'Disparo: a estas horas solo pueden ser jabalíes.', ok: false, w: 'Así se producen muchos accidentes graves.' },
          { t: 'No disparo hasta identificar con certeza la especie (y, si hace falta, que no sea una hembra con rayones).', ok: true, w: 'Sin identificación, nunca hay disparo.' },
          { t: 'Enciendo la linterna y disparo en cuanto vea ojos.', ok: false, w: 'Unos ojos brillando no identifican la especie.' }] },
        ex: [
          { t: 'tf', q: 'En un aguardo se puede disparar a un bulto si se oye el gruñido de un jabalí.', a: false, e: 'Hay que ver e identificar la pieza.' },
          { t: 'mc', q: 'Al volver de un aguardo nocturno, el arma debe ir…', o: ['Lista por si sale otro jabalí', 'No lista para su uso', 'Cargada pero con el seguro'], a: 1, e: 'Art. 31 de la Ley 4/2026.' },
          { t: 'mc', q: 'En Madrid, en un aguardo nocturno, un visor térmico…', o: ['Se puede montar en el rifle', 'Se puede usar de mano para localizar, no acoplado al arma', 'Está totalmente prohibido llevarlo'], a: 1, e: 'Art. 34 de la Ley 4/2026.' },
          { t: 'ord', q: 'Ordena la preparación de un aguardo.', o: ['Reconocer el puesto de día', 'Avisar a alguien de dónde estarás', 'Llegar con el arma descargada', 'Cargar ya en el puesto'], e: 'La preparación de día es la mejor seguridad de noche.' },
          { t: 'tf', q: 'Conviene acordar sectores con otros cazadores de esperas cercanas.', a: true, e: 'Evita disparar hacia el puesto de otro.' },
          { t: 'open', q: '¿Qué comprobaciones harías de día antes de tu primer aguardo en un sitio nuevo?' }
        ],
        r: ['De noche, nunca se dispara sin identificar la pieza.', 'Reconoce el puesto de día y avisa de dónde estás.', 'Luz solo al disparar, térmico solo de mano y arma no lista al volver.'],
        src: [BOE_MAD, ART]
      },
      // 10
      {
        id: 'm2-10', t: 'Caza menor: en mano, al salto y en ojeo', min: 13, lvl: 2,
        obj: 'Aplicar las normas de seguridad propias de la caza menor en grupo.',
        c: [
          { h: 'Caza en mano', p: '<p>Los cazadores avanzan en <b>línea</b>, a la misma altura y a una distancia constante. Nunca se dispara <b>a lo largo de la línea</b> ni hacia un compañero: solo hacia delante o hacia atrás, fuera del ángulo de 30° respecto a los vecinos. Si uno se adelanta o se retrasa, la línea se rompe y el riesgo aumenta: avisad y reagrupad.</p>' },
          { h: 'Al salto con perro', p: '<p>Con el perro trabajando delante, atención al tiro bajo: <b>nunca dispares a una pieza que corre a ras de suelo con el perro detrás o cerca</b>. Las liebres y los conejos se tiran solo cuando el perro no está en la línea de tiro.</p>' },
          { h: 'El ojeo', p: '<ul><li>Los puestos (pantallas) están en línea. El Reglamento de 1971 pedía al menos <b>30 m entre puestos</b> y protecciones laterales si estaban a menos de 50 m.</li><li>Al principio se tira hacia delante. Cuando los ojeadores se acercan a tiro (aviso de bocina o cornetín), <b>solo se tira atrás</b>, a pájaro pasado.</li><li>Ningún cazador sale de su pantalla hasta que termina el ojeo.</li></ul>' }
        ],
        v: [{ k: 'foto', w: 'Alectoris_rufa', cap: 'La perdiz roja, protagonista del ojeo y la caza en mano.', alt: 'Perdiz roja', fb: 'sector-30' }],
        fx: 'En los <b>driven shoots</b> británicos de faisán y perdiz, los cazadores (guns) se colocan en «pegs» numerados y la norma es no disparar nunca a aves bajas ni girar la escopeta a lo largo de la línea; los «beaters» (ojeadores) avanzan hacia la línea igual que en el ojeo.',
        caso: { s: 'En una mano de cuatro, una perdiz arranca baja y cruza entre tú y tu compañero de la izquierda.', q: '¿Disparas?', o: [
          { t: 'Sí, mientras cruza.', ok: false, w: 'Girarías el arma a lo largo de la línea, hacia tu compañero.' },
          { t: 'No mientras cruza la línea; solo si sale claramente hacia delante o hacia atrás, fuera del ángulo de seguridad y alta.', ok: true, w: 'Las piezas que cruzan la línea no se tiran.' },
          { t: 'Sí, si el compañero se agacha.', ok: false, w: 'Nunca se dispara confiando en que el otro se aparte.' }] },
        ex: [
          { t: 'tf', q: 'En la caza en mano se puede disparar a lo largo de la línea si el compañero está lejos.', a: false, e: 'Nunca hacia la línea: el perdigón tiene alcance de sobra.' },
          { t: 'mc', q: 'En un ojeo, cuando los ojeadores llegan a tiro…', o: ['Se sigue tirando hacia delante', 'Solo se tira hacia atrás', 'Se puede salir de la pantalla'], a: 1, e: 'Tiro atrás, a pájaro pasado, para no alcanzar a los ojeadores.' },
          { t: 'num', q: '¿Qué distancia mínima entre puestos de ojeo pedía el Reglamento de 1971?', a: 30, tol: 0, u: 'm', e: 'Art. 53: 30 m, con protecciones laterales si estaban a menos de 50 m.' },
          { t: 'mc', q: 'Al salto con perro, una liebre arranca a ras de suelo con el perro a 5 m detrás.', o: ['Disparo bajo a la liebre', 'No disparo hasta que el perro esté fuera de la línea de tiro', 'Disparo por encima del perro'], a: 1, e: 'El perro va primero.' },
          { t: 'match', q: 'Empareja la modalidad con su norma clave.', p: [['Caza en mano', 'Mantener la línea'], ['Ojeo', 'Tiro atrás cuando llegan los ojeadores'], ['Al salto con perro', 'No disparar bajo con el perro cerca']], e: 'Cada modalidad tiene su riesgo principal.' },
          { t: 'open', q: '¿Cómo acordarías con tus compañeros las normas antes de una mano?' }
        ],
        r: ['En mano, línea recta y nunca se dispara a lo largo de ella.', 'En el ojeo, tiro atrás cuando los ojeadores llegan a tiro.', 'Al salto, nunca tiro bajo con el perro cerca.'],
        src: [R71, RFEC]
      },
      // 11
      {
        id: 'm2-11', t: 'Identificar el blanco y el fondo', min: 12, lvl: 2,
        obj: 'Aplicar un proceso de identificación completo antes de cada disparo.',
        c: [
          { h: 'Identificar es más que «ver algo»', p: '<p>Antes de disparar hay que estar seguro de cuatro cosas: <b>qué es</b> (especie), si es <b>cazable</b> en ese momento (sexo y edad si el plan lo exige), <b>dónde está</b> (dentro de tu sector, fuera de los 30°) y <b>qué hay detrás</b> (fondo de tierra, sin personas, caminos ni casas). La Ley 4/2026 prohíbe disparar sin haber identificado especie, edad y sexo cuando se exija (art. 50).</p>' },
          { h: 'Trampas de la percepción', p: '<ul><li>La <b>expectativa</b>: cuando esperas un jabalí, tu cerebro «ve» un jabalí en cualquier bulto.</li><li>El <b>movimiento</b> y el <b>ruido</b> no identifican nada.</li><li>La <b>luz baja</b> del amanecer y el atardecer confunde colores y tamaños.</li><li>La <b>prisa</b>: en una montería, el animal pasa en segundos. Si no te da tiempo a identificar, no hay tiro.</li></ul>' }
        ],
        v: [{ k: 'foto', w: 'Capreolus_capreolus', cap: 'En la penumbra, un corzo, un perro o una persona agachada pueden confundirse.', alt: 'Corzo en el borde de un bosque', fb: 'corzo' }],
        fx: 'Muchos estudios de accidentes de caza en <b>Norteamérica</b> clasifican el error de «víctima confundida con una pieza» como una de las primeras causas de accidentes graves. Por eso allí se generalizó la ropa naranja (blaze orange).',
        caso: { s: 'En una batida de jabalí ves moverse algo pardo entre las jaras a 40 m. Oyes un perro latir cerca.', q: '¿Qué haces?', o: [
          { t: 'Disparo, el perro lo está empujando hacia mí.', ok: false, w: 'Puede ser un perro, un perrero o una pieza no autorizada.' },
          { t: 'Espero a que salga a un claro, identifico especie y fondo y solo entonces decido.', ok: true, w: 'La identificación completa es obligatoria.' },
          { t: 'Disparo a las patas para no matar si me equivoco.', ok: false, w: 'Nunca se dispara a lo que no se ha identificado.' }] },
        ex: [
          { t: 'ord', q: 'Ordena las comprobaciones antes de disparar.', o: ['Qué es: la especie', 'Si es cazable: sexo y edad si se exigen', 'Dónde está: dentro del sector', 'Qué hay detrás: el fondo'], e: 'Las cuatro, siempre.' },
          { t: 'tf', q: 'Si oyes el latido de la rehala, lo que se mueve delante es casi seguro la pieza.', a: false, e: 'Puede ser un perro o un perrero.' },
          { t: 'mc', q: '¿Qué fenómeno hace que «veas» la pieza que esperas en cualquier bulto?', o: ['La expectativa', 'La miopía', 'El viento'], a: 0, e: 'El cerebro completa lo que espera ver.' },
          { t: 'mc', q: 'Según la Ley 4/2026, está prohibido disparar sin identificar…', o: ['Solo la especie', 'La especie y, cuando se exija, la edad y el sexo', 'Solo el sexo'], a: 1, e: 'Art. 50.' },
          { t: 'tf', q: 'Si la pieza pasa demasiado rápido para identificarla, se deja pasar.', a: true, e: 'Siempre habrá otro lance.' },
          { t: 'open', q: 'Piensa en una situación de caza en la que podrías confundir el blanco. ¿Cómo te protegerías de ese error?' }
        ],
        r: ['Identifica especie, si es cazable, dónde está y qué hay detrás.', 'Movimiento, ruido y expectativa no identifican nada.', 'Si no da tiempo a identificar, no hay disparo.'],
        src: [BOE_MAD, ART]
      },
      // 12
      {
        id: 'm2-12', t: 'Alta visibilidad, comunicación y señales', min: 11, lvl: 2,
        obj: 'Hacerte visible y comunicarte bien con el resto de la partida.',
        c: [
          { h: 'Ser visto', p: '<p>En Madrid es obligatorio llevar <b>prendas de alta visibilidad</b> en las cacerías colectivas (art. 40). Lo más eficaz es el <b>naranja fluorescente</b> en la parte superior del cuerpo (chaleco, gorra), visible desde todos los ángulos. Los ungulados ven mal el naranja, pero las personas lo ven muy bien.</p><p>En la caza menor, sobre todo en mano, una gorra o un chaleco naranja ayudan a que los compañeros sepan siempre dónde estás.</p>' },
          { h: 'Comunicarse', p: '<ul><li><b>Emisoras:</b> mensajes cortos y claros. Úsalas para seguridad (heridos, perros, cambios), no para charlar.</li><li><b>Señales acústicas</b> (cuerno, bocina): inicio, fin y aviso de ojeadores a tiro. Pregunta antes cuál es cada una.</li><li>Si alguien se acerca a tu puesto, <b>hazte ver y oír</b> y descarga.</li></ul>' }
        ],
        v: [{ k: 'foto', w: 'Chaleco_reflectante', cap: 'Las prendas de alta visibilidad son obligatorias en las cacerías colectivas de Madrid.', alt: 'Chaleco de alta visibilidad', fb: 'foto' }],
        fx: 'En <b>Estados Unidos</b> la mayoría de estados exige un mínimo de pulgadas cuadradas de blaze orange en la caza del ciervo con arma de fuego. Los estudios de esos estados muestran una gran caída de accidentes por confusión desde su obligación.',
        caso: { s: 'Un perrero se acerca a tu puesto por detrás para recoger un perro. No te ha visto.', q: '¿Qué haces?', o: [
          { t: 'Me quedo quieto para no espantar la caza.', ok: false, w: 'La seguridad va primero: el perrero debe saber dónde estás.' },
          { t: 'Le hablo en voz alta, me hago ver y descargo hasta que se aleje.', ok: true, w: 'Contacto visual y verbal, y arma descargada al cruzarse a menos de 50 m.' },
          { t: 'Le hago una señal con el rifle.', ok: false, w: 'Nunca se apunta ni se señala con el arma.' }] },
        ex: [
          { t: 'tf', q: 'En Madrid son obligatorias las prendas de alta visibilidad en cacerías colectivas.', a: true, e: 'Art. 40 de la Ley 4/2026.' },
          { t: 'mc', q: '¿Qué color es el más eficaz como alta visibilidad para cazadores?', o: ['Verde', 'Naranja fluorescente', 'Marrón'], a: 1, e: 'Muy visible para las personas y poco para los ungulados.' },
          { t: 'mc', q: '¿Para qué se usa sobre todo la emisora en una montería?', o: ['Para contar los lances', 'Para mensajes de seguridad breves', 'Para hablar con los vecinos de puesto'], a: 1, e: 'Mensajes cortos y útiles.' },
          { t: 'tf', q: 'Se puede señalar a un compañero con el cañón del arma si está descargada.', a: false, e: 'Nunca se apunta a nadie (regla 2).' },
          { t: 'match', q: 'Empareja señal y significado (según lo acordado en la cacería).', p: [['Toque al principio', 'Inicio de la cacería'], ['Toque al final', 'Fin: se descarga'], ['Aviso en el ojeo', 'Ojeadores a tiro: solo atrás']], e: 'Pregunta siempre las señales antes de empezar.' },
          { t: 'open', q: '¿Qué prendas de alta visibilidad comprarás y cómo las combinarás con tu ropa de caza?' }
        ],
        r: ['Alta visibilidad obligatoria en cacerías colectivas de Madrid; naranja fluorescente arriba.', 'Emisora para mensajes de seguridad breves; conoce las señales antes de empezar.', 'Si alguien se acerca, hazte ver y oír y descarga.'],
        src: [BOE_MAD, RFEC]
      },
      // 13
      {
        id: 'm2-13', t: 'Primeros auxilios: PAS y hemorragias', min: 14, lvl: 3,
        obj: 'Actuar ante un herido en el campo con el protocolo PAS y controlar una hemorragia grave.',
        c: [
          { h: 'Proteger, Avisar, Socorrer', p: '<ol><li><b>Proteger:</b> que no haya más víctimas. Se para la cacería por emisora, <b>todos descargan</b> y se asegura la zona (perros, tráfico, terreno).</li><li><b>Avisar:</b> llama al <b>112</b>. Di qué ha pasado, cuántos heridos, su estado y la ubicación exacta.</li><li><b>Socorrer:</b> solo lo que sepas hacer. Comprueba si responde y respira.</li></ol>' },
          { h: 'Herida por arma de fuego: la hemorragia mata primero', p: '<ul><li><b>Presión directa</b> y firme sobre la herida con un apósito o tela limpia, sin soltar.</li><li>Si la hemorragia en un brazo o una pierna es masiva y no para, <b>torniquete</b> 5–7 cm por encima de la herida, apretado hasta que cese la hemorragia. Anota la hora.</li><li>Heridas en el tórax: cubrir y vigilar la respiración.</li><li>Abriga al herido (la hipotermia agrava el shock) y no le des de beber.</li><li>No lo muevas si no es necesario, salvo peligro.</li></ul><div class="nota">Llevar un <b>torniquete comercial</b> y un vendaje compresivo en la mochila, y aprender a usarlos en un curso de primeros auxilios, puede salvar una vida en el monte.</div>' },
          { h: 'Otros incidentes del monte', p: '<ul><li><b>Mordedura de víbora:</b> calma, inmovilizar el miembro, retirar anillos, no cortar, no succionar, no torniquete; 112.</li><li><b>Golpe de calor</b> (también en perros): sombra, enfriar, agua si está consciente.</li><li><b>Caídas</b> en laderas: no mover si hay sospecha de lesión en la columna.</li></ul>' }
        ],
        v: [{ k: 'dia', d: 'pas', cap: 'Protocolo PAS: Proteger, Avisar, Socorrer.' }, { k: 'foto', w: 'Tourniquet', lang: 'en', cap: 'Un torniquete comercial ocupa poco y es clave ante una hemorragia masiva en una extremidad.', alt: 'Torniquete de uso médico', fb: 'pas' }],
        fx: 'El programa «<b>Stop the Bleed</b>» de Estados Unidos enseña a ciudadanos a controlar hemorragias graves con presión y torniquete, y muchas asociaciones de cazadores lo han incorporado a su formación.',
        caso: { s: 'En una batida oyes por la emisora que un perrero ha recibido un disparo en el muslo y sangra mucho. Estás a 200 m.', q: '¿Qué haces primero?', o: [
          { t: 'Corro hacia él con el rifle cargado.', ok: false, w: 'Primero, proteger: parar la cacería y descargar.' },
          { t: 'Pido por emisora que se pare la cacería y todos descarguen, descargo, llamo o confirmo que se ha llamado al 112 y voy a ayudar con presión directa o torniquete.', ok: true, w: 'PAS: Proteger, Avisar, Socorrer.' },
          { t: 'Espero a que llegue el organizador.', ok: false, w: 'Cada minuto cuenta en una hemorragia grave.' }] },
        ex: [
          { t: 'ord', q: 'Ordena el protocolo PAS.', o: ['Proteger', 'Avisar', 'Socorrer'], e: 'Primero evitar más víctimas, después pedir ayuda y luego atender.' },
          { t: 'mc', q: '¿Qué es lo primero ante una hemorragia grave?', o: ['Dar agua al herido', 'Presión directa y firme sobre la herida', 'Llevarlo al coche'], a: 1, e: 'Presión directa; si es una extremidad y no para, torniquete.' },
          { t: 'num', q: '¿A qué número se llama en una emergencia en toda la UE?', a: 112, tol: 0, u: '', e: '112, gratuito y con localización automática del móvil.' },
          { t: 'tf', q: 'Ante una mordedura de víbora hay que hacer un corte y succionar el veneno.', a: false, e: 'No se corta, no se succiona ni se pone torniquete: inmovilizar y 112.' },
          { t: 'mc', q: '¿Qué hay que anotar al poner un torniquete?', o: ['La hora', 'El calibre', 'El nombre del tirador'], a: 0, e: 'Los sanitarios necesitan saber cuánto tiempo lleva.' },
          { t: 'open', q: '¿Qué llevarás en tu botiquín de caza? Haz una lista.' }
        ],
        r: ['PAS: Proteger (parar y descargar), Avisar (112), Socorrer.', 'Hemorragia grave: presión directa y, en extremidades, torniquete con la hora anotada.', 'Abriga al herido y no lo muevas sin necesidad.'],
        src: [ERC, CRUZ]
      },
      // 14
      {
        id: 'm2-14', t: 'Llamar al 112 y evacuar desde el monte', min: 12, lvl: 3,
        obj: 'Dar una ubicación precisa y organizar la evacuación de un herido en el campo.',
        c: [
          { h: 'La llamada', p: '<p>Al <b>112</b> se le dice, por este orden: <b>dónde estás</b>, <b>qué ha pasado</b>, cuántos heridos y su estado, y un teléfono de contacto. No cuelgues hasta que te lo digan.</p><p>Desde un móvil, la llamada al 112 envía la <b>ubicación automática</b> del teléfono (sistema AML) en España. Ayuda también dar las <b>coordenadas</b> (GPS del móvil o de la aplicación de mapas) y referencias: nombre de la finca, pista, kilómetro de la carretera.</p>' },
          { h: 'Preparar la evacuación', p: '<ul><li>Envía a alguien a un <b>cruce o carretera</b> para guiar a la ambulancia.</li><li>Si hay helicóptero: una zona despejada y llana, sin cables, y nadie debajo.</li><li>Ten localizados de antemano el <b>acceso por pistas</b> y el centro de salud más cercano.</li><li>Sin cobertura: sube a un alto o envía a alguien a buscarla. Un SMS puede salir cuando una llamada no.</li></ul>' },
          { h: 'Prepararlo antes', p: '<p>El organizador debe tener un <b>plan de emergencia</b>: punto de reunión, acceso para ambulancias y quién llama. Pregunta por él. La app oficial <b>AlertCops</b> permite enviar alertas con tu ubicación a las Fuerzas de Seguridad.</p>' }
        ],
        v: [{ k: 'link', u: 'https://alertcops.ses.mir.es/', l: 'AlertCops, del Ministerio del Interior' }, { k: 'dia', d: 'pas', cap: 'Avisar bien ahorra minutos.' }],
        fx: 'En los <b>safaris africanos</b> es habitual contratar un seguro de evacuación aérea (por ejemplo, con servicios de rescate médico) y el guía profesional lleva un plan de emergencia para cada zona de caza.',
        caso: { s: 'Un compañero se ha caído en un barranco y tiene la pierna deformada. Estáis en una zona sin cobertura, a 3 km de la pista.', q: '¿Qué haces?', o: [
          { t: 'Lo cargamos entre dos y lo subimos a la pista.', ok: false, w: 'Moverlo puede agravar la lesión; mejor pedir ayuda.' },
          { t: 'Lo abrigo y lo inmovilizo, mando a alguien a buscar cobertura con las coordenadas y a guiar a los servicios de emergencia.', ok: true, w: 'Y quien se queda, vigila al herido.' },
          { t: 'Espero a que se le pase el dolor.', ok: false, w: 'Una posible fractura necesita atención.' }] },
        ex: [
          { t: 'ord', q: 'Ordena la información que das al 112.', o: ['Dónde estás', 'Qué ha pasado', 'Cuántos heridos y su estado', 'Un teléfono de contacto'], e: 'La ubicación primero: si se corta la llamada, ya saben dónde ir.' },
          { t: 'tf', q: 'En España, al llamar al 112 desde un móvil se envía la ubicación automática.', a: true, e: 'Sistema AML, aunque conviene dar también las coordenadas.' },
          { t: 'mc', q: 'Sin cobertura para llamar, ¿qué puede funcionar?', o: ['Subir a un alto o enviar un SMS', 'Esperar a que pase alguien', 'Volver todos juntos al coche y dejar solo al herido'], a: 0, e: 'Un SMS a veces sale con poca señal; desde un alto suele haber cobertura. También sirve la emisora si otro compañero tiene señal. Nunca se deja solo al herido.' },
          { t: 'mc', q: '¿Qué hace falta para que aterrice un helicóptero?', o: ['Una zona llana y despejada, sin cables', 'Una pista asfaltada', 'Nada especial'], a: 0, e: 'Y nadie debajo durante la maniobra.' },
          { t: 'tf', q: 'El organizador de una montería debería tener un plan de emergencia.', a: true, e: 'Accesos, punto de reunión y quién llama.' },
          { t: 'open', q: 'En tu próxima cacería, ¿cómo comprobarás dónde está el acceso más cercano para una ambulancia?' }
        ],
        r: ['Al 112: dónde, qué, cuántos y un teléfono.', 'Da coordenadas y referencias; envía a alguien a guiar a la ambulancia.', 'Exige y conoce el plan de emergencia de la cacería.'],
        src: [ALERT, ERC]
      },
      // 15
      {
        id: 'm2-15', t: 'Factores humanos: alcohol, cansancio y prisa', min: 11, lvl: 3,
        obj: 'Reconocer los factores personales que causan accidentes y cómo evitarlos.',
        c: [
          { h: 'Alcohol y caza no se mezclan', p: '<p>El alcohol reduce los reflejos, la percepción y el juicio, y aumenta la temeridad. Portar armas bajo los efectos del alcohol o de drogas está prohibido por la normativa de armas y de seguridad ciudadana, y los agentes pueden hacer pruebas. La práctica segura es la <b>tolerancia cero</b>: nada de alcohol antes ni durante la cacería; la copa, en la comida y con las armas guardadas.</p>' },
          { h: 'Cansancio, frío y prisa', p: '<ul><li>El <b>cansancio</b> y el <b>frío</b> reducen la atención: tras horas en el puesto, los errores aumentan.</li><li>La <b>prisa</b> (por la última pieza, por llegar al coche antes de que anochezca) lleva a saltarse pasos.</li><li>La <b>presión del grupo</b> («¡tírale!») no cambia las normas.</li><li>La <b>medicación</b> que produce somnolencia afecta igual que el alcohol.</li></ul>' },
          { h: 'Cultura de seguridad', p: '<p>Un buen cazador también <b>corrige con educación</b> a otros y acepta que le corrijan. Señalar un arma mal portada no es una ofensa: es lo que evita accidentes.</p>' }
        ],
        v: [{ k: 'dia', d: 'cuatro-reglas', cap: 'El cansancio y la prisa hacen que se olviden las reglas.' }],
        fx: 'En <b>Suecia</b> y <b>Finlandia</b> la tasa de alcohol permitida para cazar es la misma que para conducir, y la policía controla en las grandes cacerías de alce.',
        caso: { s: 'En la comida entre dos ojeos, tus compañeros toman vino y quieren seguir cazando por la tarde.', q: '¿Qué propones?', o: [
          { t: 'Una copa no hace daño.', ok: false, w: 'Cualquier cantidad de alcohol afecta al juicio; con armas no se juega.' },
          { t: 'O se bebe y se acaba la caza, o se sigue cazando sin beber.', ok: true, w: 'Tolerancia cero mientras haya armas.' },
          { t: 'Que beba solo quien no tire.', ok: false, w: 'Todos llevan armas: todos deben estar en plenas facultades.' }] },
        ex: [
          { t: 'tf', q: 'Portar armas bajo los efectos del alcohol está prohibido.', a: true, e: 'Por la normativa de armas y de seguridad ciudadana.' },
          { t: 'mc', q: '¿Qué otra circunstancia afecta como el alcohol?', o: ['Medicación que produce somnolencia', 'Llevar ropa de color naranja', 'Usar una escopeta del 20'], a: 0, e: 'Consulta los prospectos.' },
          { t: 'mc', q: 'Si ves a un compañero con el arma mal portada…', o: ['Se lo dices con educación', 'No dices nada para no molestar', 'Se lo cuentas a otro'], a: 0, e: 'La cultura de seguridad es cosa de todos.' },
          { t: 'tf', q: 'Si los compañeros te gritan «¡tírale!», puedes disparar sin identificar.', a: false, e: 'La presión no cambia las normas.' },
          { t: 'match', q: 'Empareja el factor con su efecto.', p: [['Alcohol', 'Peor juicio y más temeridad'], ['Cansancio', 'Menos atención'], ['Prisa', 'Saltarse pasos']], e: 'Todos aumentan el riesgo.' },
          { t: 'open', q: '¿Qué norma personal te pones para el día de caza (alcohol, descanso, horarios)?' }
        ],
        r: ['Tolerancia cero con el alcohol y las drogas mientras haya armas.', 'Cansancio, frío, prisa y presión del grupo causan errores.', 'Corrige con educación y acepta que te corrijan.'],
        src: [RA, RFEC, ART]
      }
    ],
    examExtra: [
      { t: 'mc', q: 'En una montería, ¿qué distancia mínima entre puestos no desenfilados pedía el Reglamento de 1971?', o: ['50 m', '250 m', '1.000 m'], a: 1, e: 'Art. 53: desenfilados o a más de 250 m.' },
      { t: 'tf', q: 'Un perdigón del 9 (2 mm) puede herir a 150 m.', a: true, e: 'Con la regla de 100 m por mm, puede llegar a unos 200 m.' },
      { t: 'mc', q: 'Al terminar un ojeo, la escopeta se lleva…', o: ['Abierta y descargada', 'Cerrada con el seguro', 'Cargada por si vuela otra perdiz'], a: 0, e: 'Siempre abierta en los traslados.' },
      { t: 'mc', q: 'La pieza está en un claro, a 60 m, en tu sector, pero detrás hay un camino con un ciclista a 400 m.', o: ['Disparo con rifle', 'No disparo', 'Disparo si apunto bien'], a: 1, e: 'Una bala que falla o atraviesa llega de sobra a 400 m.' }
    ]
  });
})(window.CAZA);
