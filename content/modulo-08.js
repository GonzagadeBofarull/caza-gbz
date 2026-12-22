/* CAZA GBZ · Módulo 8 · Historia, ética y cultura cinegética (contenido completo)
   Base: Biblioteca Virtual Miguel de Cervantes y Biblioteca Nacional (tratados clásicos), Museo del Prado, UNESCO,
   Real Federación Española de Caza, Fundación Artemisan, Oficina Nacional de la Caza, FACE y CIC. */
(function (C) {
  'use strict';
  const CERV = ['Biblioteca Virtual Miguel de Cervantes', 'https://www.cervantesvirtual.com/'];
  const BNE = ['Biblioteca Nacional de España · Biblioteca Digital Hispánica', 'https://bdh.bne.es/'];
  const PRADO = ['Museo Nacional del Prado', 'https://www.museodelprado.es/'];
  const UNESCO = ['UNESCO · Patrimonio Mundial y Patrimonio Cultural Inmaterial', 'https://whc.unesco.org/es/'];
  const RFEC = ['Real Federación Española de Caza', 'https://www.fecaza.com/'];
  const ART = ['Fundación Artemisan', 'https://www.fundacionartemisan.com/'];
  const ONC = ['Oficina Nacional de la Caza', 'https://www.oficinanacionaldelacaza.es/'];
  const FACE = ['FACE · Federación de Asociaciones de Caza de la UE', 'https://www.face.eu/'];
  const CIC = ['CIC · Consejo Internacional de la Caza y Conservación', 'https://www.cic-wildlife.org/'];
  const MAPA = ['MITECO · Estadística Anual de Caza (Inventario Español de Caza y Pesca)', 'https://www.miteco.gob.es/es/biodiversidad/temas/inventarios-nacionales/inventario-espanol-caza-pesca.html'];

  C.content.register({
    id: 'm8', num: 8, status: 'full',
    title: 'Historia, ética y cultura cinegética',
    short: 'Historia y ética',
    badge: { name: 'Heredero de Ortega', desc: 'Conoces la tradición venatoria y su ética' },
    intro: 'De la prehistoria a hoy: tratados clásicos, montería española, figuras clave, literatura, arte y ética del cazador.',
    lessons: [
      // 1
      {
        id: 'm8-01', t: 'La caza en la prehistoria y la Antigüedad', min: 11, lvl: 1,
        obj: 'Conocer el papel de la caza en la evolución humana y su reflejo en el arte rupestre.',
        c: [
          { h: 'Cazar para vivir', p: '<p>Durante cientos de miles de años, los humanos fueron <b>cazadores-recolectores</b>. La caza aportaba proteína, grasa, pieles, hueso y tendones, y exigía <b>cooperar</b>, planificar y fabricar herramientas: lanzas, propulsores, arcos y trampas. Muchos antropólogos creen que la caza en grupo ayudó a desarrollar el lenguaje y la organización social.</p>' },
          { h: 'El arte rupestre', p: '<ul><li>En <b>Altamira</b> (Cantabria), los bisontes, ciervos y caballos pintados hace unos 15.000–36.000 años muestran a los animales que se cazaban.</li><li>El <b>arte levantino</b> (del arco mediterráneo, Patrimonio Mundial de la UNESCO desde 1998) pinta <b>escenas de caza</b>: arqueros persiguiendo ciervos y jabalíes, como en la Valltorta (Castellón) o en Cogul (Lleida).</li></ul>' },
          { h: 'Grecia y Roma', p: '<p>En la Antigüedad la caza era ya también <b>ejercicio</b> y <b>prestigio</b>. Jenofonte escribió el <i>Cinegético</i> (siglo IV a. C.), un tratado sobre perros y caza de la liebre; los romanos cazaban jabalíes y ciervos en Hispania, como muestran mosaicos de villas romanas.</p>' }
        ],
        v: [{ k: 'dia', d: 'linea-tiempo', cap: 'La caza a lo largo de la historia.' }, { k: 'foto', w: 'Cueva_de_Altamira', cap: 'Bisonte de la cueva de Altamira.', alt: 'Pintura rupestre de un bisonte', fb: 'linea-tiempo' }],
        fx: 'En <b>Lascaux</b> (Francia) y en <b>Chauvet</b> hay pinturas de caballos, uros y ciervos de la misma época que Altamira. En <b>África austral</b> el arte rupestre san muestra cacerías de antílopes.',
        caso: { s: 'Un amigo que no caza dice que la caza «no tiene nada que ver con la historia de la humanidad, es solo un entretenimiento moderno».', q: '¿Qué le respondes?', o: [
          { t: 'Que tiene razón.', ok: false, w: 'La caza acompañó a la especie humana durante casi toda su historia.' },
          { t: 'Le explico que fuimos cazadores-recolectores durante cientos de miles de años y que el arte rupestre de Altamira o del Levante muestra escenas de caza.', ok: true, w: 'Argumentar con datos y patrimonio.' },
          { t: 'Que no sabe nada y que no hay que discutir.', ok: false, w: 'Mejor explicar con respeto.' }] },
        ex: [
          { t: 'mc', q: '¿Qué muestra el arte levantino?', o: ['Escenas de caza con arqueros', 'Solo animales sueltos', 'Paisajes'], a: 0, e: 'Arqueros persiguiendo ciervos y jabalíes.' },
          { t: 'tf', q: 'El arte rupestre del arco mediterráneo es Patrimonio Mundial de la UNESCO.', a: true, e: 'Desde 1998.' },
          { t: 'mc', q: '¿Quién escribió el Cinegético?', o: ['Jenofonte', 'Ortega y Gasset', 'Alfonso XI'], a: 0, e: 'En el siglo IV a. C.' },
          { t: 'match', q: 'Empareja el lugar con su arte.', p: [['Altamira', 'Bisontes policromados'], ['Valltorta', 'Arqueros cazando ciervos']], e: 'Dos grandes estilos.' },
          { t: 'mc', q: '¿Qué aportaba la caza a los cazadores-recolectores?', o: ['Proteína, pieles, hueso y cooperación', 'Solo diversión', 'Nada'], a: 0, e: 'Era la base de su vida.' },
          { t: 'open', q: '¿Qué crees que queda hoy del cazador prehistórico en el cazador moderno?' }
        ],
        r: ['Fuimos cazadores-recolectores durante cientos de miles de años.', 'Altamira y el arte levantino muestran animales y escenas de caza.', 'En Grecia y Roma la caza ya era ejercicio y prestigio.'],
        src: [UNESCO, CERV]
      },
      // 2
      {
        id: 'm8-02', t: 'La caza en la Edad Media', min: 11, lvl: 1,
        obj: 'Conocer la caza nobiliaria, la cetrería y el Libro de la Montería de Alfonso XI.',
        c: [
          { h: 'Caza y nobleza', p: '<p>En la Edad Media la caza mayor y la cetrería eran sobre todo actividades de <b>reyes y nobles</b>. Se consideraban un entrenamiento para la guerra (caballo, armas, resistencia) y un símbolo de estatus. Los reyes reservaban <b>bosques y cotos</b> para cazar.</p>' },
          { h: 'El Libro de la Montería', p: '<p>Mandado escribir por <b>Alfonso XI de Castilla</b> en el siglo XIV, es uno de los grandes tratados de caza de Europa. Explica la caza del <b>oso</b> y del <b>jabalí</b>, los perros (sabuesos y alanos), las heridas y su cura, y describe con detalle los <b>montes</b> de Castilla y Andalucía: una fuente valiosísima sobre la fauna y el paisaje de la época.</p>' },
          { h: 'La cetrería medieval', p: '<p>La caza con halcones y azores era el arte más prestigioso. <b>Pero López de Ayala</b> escribió el <i>Libro de la caza de las aves</i> (1386), y <b>don Juan Manuel</b> su <i>Libro de la caza</i>. Tener un buen halcón era signo de riqueza.</p>' }
        ],
        v: [{ k: 'dia', d: 'linea-tiempo', cap: 'La Edad Media en la historia de la caza.' }, { k: 'foto', w: 'Alfonso_XI_de_Castilla', cap: 'Alfonso XI de Castilla, impulsor del Libro de la Montería.', alt: 'Retrato medieval de un rey', fb: 'linea-tiempo' }],
        fx: 'En <b>Francia</b>, Gaston Fébus escribió el <i>Livre de la chasse</i> (hacia 1389), con miniaturas célebres. En <b>Sicilia</b>, el emperador Federico II escribió <i>De arte venandi cum avibus</i>, el gran tratado de cetrería.',
        caso: { s: 'Lees que el Libro de la Montería describe osos en montes de Andalucía donde hoy no quedan.', q: '¿Qué valor tiene este dato?', o: [
          { t: 'Ninguno: es literatura.', ok: false, w: 'Es una fuente histórica real.' },
          { t: 'Es una fuente valiosa para conocer la fauna y el paisaje del pasado y su evolución.', ok: true, w: 'Biólogos e historiadores lo usan.' },
          { t: 'Prueba que hoy hay osos allí.', ok: false, w: 'Hoy ya no los hay.' }] },
        ex: [
          { t: 'mc', q: '¿Qué rey mandó escribir el Libro de la Montería?', o: ['Alfonso XI', 'Felipe IV', 'Carlos III'], a: 0, e: 'En el siglo XIV.' },
          { t: 'mc', q: '¿Qué especies protagonizan el Libro de la Montería?', o: ['Oso y jabalí', 'Perdiz y conejo', 'Ciervo y corzo solo'], a: 0, e: 'La gran caza mayor medieval.' },
          { t: 'tf', q: 'En la Edad Media la caza se consideraba un entrenamiento para la guerra.', a: true, e: 'Caballo, armas y resistencia.' },
          { t: 'match', q: 'Empareja autor y obra.', p: [['Pero López de Ayala', 'Libro de la caza de las aves'], ['Alfonso XI', 'Libro de la Montería'], ['Gaston Fébus', 'Livre de la chasse']], e: 'Grandes tratados medievales.' },
          { t: 'mc', q: '¿Qué era el arte más prestigioso de la caza medieval?', o: ['La cetrería', 'La pesca', 'El trampeo'], a: 0, e: 'Halcones y azores.' },
          { t: 'open', q: '¿Por qué crees que un tratado de caza puede servir hoy a los biólogos?' }
        ],
        r: ['La caza mayor y la cetrería eran de reyes y nobles.', 'El Libro de la Montería de Alfonso XI (siglo XIV) describe oso, jabalí, perros y montes.', 'López de Ayala y don Juan Manuel escribieron sobre cetrería.'],
        src: [CERV, BNE]
      },
      // 3
      {
        id: 'm8-03', t: 'Tratados clásicos españoles', min: 11, lvl: 2,
        obj: 'Conocer obras como el Libro de la caza de don Juan Manuel o el Arte de ballestería de Martínez de Espinar.',
        c: [
          { h: 'Un género español', p: '<p>España tiene una de las tradiciones de <b>literatura técnica de caza</b> más ricas de Europa. Estos tratados no son solo historia: explican técnicas, perros y comportamiento animal con una observación muy precisa.</p>' },
          { h: 'Obras clave', p: '<ul><li><b>Libro de la caza</b>, de don Juan Manuel (siglo XIV): cetrería y lugares de caza de Castilla.</li><li><b>Libro de la caza de las aves</b>, de Pero López de Ayala (1386).</li><li><b>Libro de la Montería</b>, de Alfonso XI (siglo XIV).</li><li><b>Arte de ballestería y montería</b>, de <b>Alonso Martínez de Espinar</b> (1644), montero de Felipe IV: ballesta, arcabuz, perros y la vida del montero de la corte.</li><li>En el siglo XX, <b>Veinte años de caza mayor</b> del Conde de Yebes (1943), con el famoso prólogo de Ortega y Gasset.</li></ul>' },
          { h: 'Dónde leerlos', p: '<p>Muchos están digitalizados y se pueden leer gratis en la <b>Biblioteca Virtual Miguel de Cervantes</b> y en la <b>Biblioteca Digital Hispánica</b> de la Biblioteca Nacional.</p>' }
        ],
        v: [{ k: 'dia', d: 'linea-tiempo', cap: 'Los tratados en la historia de la caza.' }, { k: 'link', u: 'https://www.cervantesvirtual.com/', l: 'Buscar los tratados en la Biblioteca Virtual Miguel de Cervantes' }],
        fx: 'En <b>Inglaterra</b> destaca <i>The Master of Game</i> (hacia 1410), adaptación del libro de Gaston Fébus, y en <b>Alemania</b> la abundante literatura forestal y cinegética de los siglos XVIII y XIX.',
        caso: { s: 'Quieres regalar a un amigo cazador un libro clásico de la caza española.', q: '¿Qué le recomiendas?', o: [
          { t: 'Una novela policiaca cualquiera.', ok: false, w: 'Hay clásicos propios de la caza.' },
          { t: 'El Arte de ballestería y montería de Martínez de Espinar, o Veinte años de caza mayor con el prólogo de Ortega.', ok: true, w: 'Dos clásicos imprescindibles.' },
          { t: 'Un catálogo de escopetas.', ok: false, w: 'No es un clásico.' }] },
        ex: [
          { t: 'match', q: 'Empareja la obra con su autor.', p: [['Arte de ballestería y montería', 'Martínez de Espinar'], ['Libro de la caza', 'Don Juan Manuel'], ['Veinte años de caza mayor', 'Conde de Yebes']], e: 'Clásicos españoles.' },
          { t: 'num', q: '¿En qué año se publicó el Arte de ballestería y montería?', a: 1644, tol: 0, u: '', e: 'En 1644, en tiempos de Felipe IV.' },
          { t: 'mc', q: '¿Quién escribió el prólogo de Veinte años de caza mayor?', o: ['José Ortega y Gasset', 'Miguel Delibes', 'Alfonso XI'], a: 0, e: 'Uno de los textos más citados sobre la caza.' },
          { t: 'tf', q: 'Muchos tratados clásicos se pueden leer gratis en bibliotecas digitales.', a: true, e: 'Cervantes Virtual y la Biblioteca Digital Hispánica.' },
          { t: 'mc', q: '¿De qué trata principalmente el Libro de la caza de don Juan Manuel?', o: ['De cetrería', 'De pesca', 'De armas de fuego'], a: 0, e: 'Y de lugares de caza de Castilla.' },
          { t: 'open', q: 'Busca uno de estos tratados en una biblioteca digital y anota una idea que te sorprenda.' }
        ],
        r: ['España tiene una de las tradiciones de tratados de caza más ricas de Europa.', 'Libro de la Montería, Libro de la caza, Arte de ballestería y montería (1644).', 'Muchos se pueden leer gratis en bibliotecas digitales.'],
        src: [CERV, BNE]
      },
      // 4
      {
        id: 'm8-04', t: 'La montería española: origen y evolución', min: 12, lvl: 2,
        obj: 'Seguir la historia de la montería desde las reales cacerías hasta hoy.',
        c: [
          { h: 'De los reyes a los monteros', p: '<p>La palabra <b>montería</b> viene de «monte»: era la caza mayor en el monte con perros. Durante siglos fue una actividad de la <b>Corona</b> y la nobleza, con oficios propios como el <b>montero mayor</b>. Los reales sitios (El Pardo, Aranjuez, Riofrío) fueron grandes cazaderos reales.</p>' },
          { h: 'La montería moderna', p: '<p>En el siglo XIX y, sobre todo, en el XX, la montería se extendió a más cazadores, con las <b>rehalas</b> como protagonistas y los grandes cotos de <b>Sierra Morena</b>, los Montes de Toledo y Extremadura. La <b>Ley de Caza de 1970</b> ordenó los cotos y las cacerías colectivas.</p>' },
          { h: 'Hoy', p: '<p>La montería sigue siendo una modalidad <b>propia de España</b>, con un fuerte componente social (la junta, la comida, el reparto de carne) y económico en el mundo rural. Hoy se regula por las leyes autonómicas, con autorización, organizador y planes técnicos.</p>' }
        ],
        v: [{ k: 'dia', d: 'monteria-dia', cap: 'El día de la montería hoy.' }, { k: 'foto', w: 'Rehala', cap: 'La rehala, alma de la montería.', alt: 'Perros de rehala', fb: 'monteria-dia' }],
        fx: 'En <b>Francia</b> la «vénerie» (caza a caballo con jauría) conserva una tradición ceremonial heredada de la caza real, con trompas y uniformes.',
        caso: { s: 'Un amigo extranjero te pregunta qué tiene de especial la montería española.', q: '¿Qué le destacas?', o: [
          { t: 'Que se matan muchos animales.', ok: false, w: 'No es lo que la define.' },
          { t: 'Que es una modalidad propia de España, con rehalas, armadas y una fuerte tradición social y rural.', ok: true, w: 'Historia, organización y cultura.' },
          { t: 'Que es igual que cualquier batida europea.', ok: false, w: 'Tiene rasgos únicos.' }] },
        ex: [
          { t: 'mc', q: '¿De dónde viene la palabra montería?', o: ['De «monte»', 'De «montar a caballo»', 'De «montón»'], a: 0, e: 'Caza mayor en el monte.' },
          { t: 'mc', q: '¿Qué ley ordenó los cotos y las cacerías colectivas en el siglo XX?', o: ['La Ley de Caza de 1970', 'La Constitución de 1978', 'La Ley de Montes de 1863'], a: 0, e: 'Hoy cada comunidad tiene su ley.' },
          { t: 'match', q: 'Empareja el lugar con su papel.', p: [['El Pardo', 'Cazadero real'], ['Sierra Morena', 'Gran zona de montería moderna']], e: 'Historia y presente.' },
          { t: 'tf', q: 'La montería tiene un componente social y económico importante en el mundo rural.', a: true, e: 'Junta, comida y empleo.' },
          { t: 'mc', q: '¿Qué oficio existía en la corte para la caza?', o: ['Montero mayor', 'Secretario de ojeo', 'Guarda forestal'], a: 0, e: 'Dirigía las cacerías reales.' },
          { t: 'open', q: '¿Qué tradiciones de la montería te gustaría que se conservaran?' }
        ],
        r: ['Montería viene de «monte»: caza mayor con perros.', 'De las reales cacerías a la montería moderna con rehalas.', 'Hoy es propia de España y muy importante en el mundo rural.'],
        src: [RFEC, BNE]
      },
      // 5
      {
        id: 'm8-05', t: 'Ortega y Gasset y el «Prólogo a Veinte años de caza mayor»', min: 12, lvl: 3,
        obj: 'Comprender las ideas de Ortega sobre la caza y su vigencia.',
        c: [
          { h: 'El texto', p: '<p>En 1942 el filósofo <b>José Ortega y Gasset</b> escribió el prólogo del libro del <b>Conde de Yebes</b>, <i>Veinte años de caza mayor</i>. Se convirtió en uno de los textos sobre la caza más leídos del mundo y está traducido a muchos idiomas.</p>' },
          { h: 'Sus ideas principales', p: '<ul><li>La caza es una <b>vuelta a la naturaleza</b>: el cazador se pone en el lugar del animal y recupera una atención total al entorno.</li><li>Lo que importa no es la muerte de la pieza sino <b>la caza en sí</b>; la muerte es el final que da sentido a la búsqueda. Una de sus ideas más conocidas es que no se caza para matar, sino que se mata por haber cazado.</li><li>La caza exige que la pieza tenga <b>oportunidades</b>: si el cazador tiene una ventaja total, deja de ser caza. Es la base del <b>juego limpio</b>.</li><li>El buen cazador siente una cierta <b>inquietud moral</b> ante la muerte del animal.</li></ul>' },
          { h: 'Su vigencia', p: '<p>Las ideas de Ortega sobre el juego limpio y la ética siguen en la base de muchos códigos de conducta de cazadores. También son discutidas: muchos lectores no cazadores las critican. Leer el texto completo ayuda a formarse una opinión propia.</p>' }
        ],
        v: [{ k: 'foto', w: 'José_Ortega_y_Gasset', cap: 'José Ortega y Gasset.', alt: 'Retrato del filósofo', fb: 'etica-cazador' }, { k: 'dia', d: 'etica-cazador', cap: 'Los pilares de la ética del cazador.' }],
        fx: 'En <b>Estados Unidos</b> el texto de Ortega se publicó como <i>Meditations on Hunting</i> y es lectura habitual en cursos de ética de la caza.',
        caso: { s: 'Te ofrecen cazar ciervos en un cercado pequeño donde no tienen escapatoria. «Así es seguro que tiras».', q: '¿Qué diría Ortega?', o: [
          { t: 'Que es la mejor caza: no se falla.', ok: false, w: 'Sin oportunidad para la pieza, deja de ser caza.' },
          { t: 'Que sin oportunidades para la pieza no hay verdadera caza: falta el juego limpio.', ok: true, w: 'Es una de sus ideas centrales.' },
          { t: 'Que da igual cómo se cace.', ok: false, w: 'Ortega insiste en la ética.' }] },
        ex: [
          { t: 'mc', q: '¿De qué libro es prólogo el texto de Ortega?', o: ['Veinte años de caza mayor', 'Diario de un cazador', 'Libro de la Montería'], a: 0, e: 'Del Conde de Yebes.' },
          { t: 'tf', q: 'Para Ortega lo más importante de la caza es la muerte de la pieza.', a: false, e: 'Lo importante es la caza en sí.' },
          { t: 'mc', q: '¿Qué exige la caza según Ortega?', o: ['Que la pieza tenga oportunidades', 'Que el cazador nunca falle', 'Que se cace en grupo'], a: 0, e: 'Juego limpio.' },
          { t: 'num', q: '¿En qué año escribió Ortega el prólogo?', a: 1942, tol: 1, u: '', e: 'En 1942; el libro se publicó en 1943.' },
          { t: 'mc', q: '¿Cómo se tituló el texto en Estados Unidos?', o: ['Meditations on Hunting', 'The Art of Hunting', 'Big Game'], a: 0, e: 'Muy usado en cursos de ética.' },
          { t: 'open', q: '¿Estás de acuerdo con Ortega en que la pieza debe tener oportunidades? Argumenta.' }
        ],
        r: ['Ortega escribió en 1942 el prólogo de Veinte años de caza mayor.', 'Lo importante es la caza, no la muerte; la pieza debe tener oportunidades.', 'Sus ideas sobre el juego limpio siguen en los códigos éticos actuales.'],
        src: [CERV, BNE]
      },
      // 6
      {
        id: 'm8-06', t: 'Figuras de la caza española del siglo XX', min: 11, lvl: 2,
        obj: 'Conocer a cazadores, escritores y gestores que marcaron la caza moderna.',
        c: [
          { h: 'Escritores y pensadores', p: '<ul><li><b>Conde de Yebes</b> (Eduardo Figueroa): montero, autor de <i>Veinte años de caza mayor</i>.</li><li><b>José Ortega y Gasset</b>: el gran texto filosófico sobre la caza.</li><li><b>Miguel Delibes</b>: cazador y escritor, que unió caza, campo y defensa de la naturaleza.</li></ul>' },
          { h: 'Divulgadores y conservacionistas', p: '<ul><li><b>Félix Rodríguez de la Fuente</b>: cetrero y divulgador; ayudó a cambiar la imagen de las rapaces y del lobo en España.</li><li><b>Biólogos y gestores</b> que, desde los años 60 y 70, introdujeron la gestión técnica de la caza: censos, planes técnicos, recuperación de la cabra montés en Gredos y otros espacios.</li></ul>' },
          { h: 'Una lección de esta historia', p: '<p>Muchas especies que hoy cazamos (cabra montés, corzo en algunas zonas, ciervo) se recuperaron gracias a <b>reservas de caza</b>, vedas y gestión. La historia del siglo XX muestra que caza y conservación pueden ir juntas cuando hay <b>reglas y ciencia</b>.</p>' }
        ],
        v: [{ k: 'foto', w: 'Miguel_Delibes', cap: 'Miguel Delibes, cazador y escritor.', alt: 'Retrato del escritor', fb: 'linea-tiempo' }, { k: 'foto', w: 'Félix_Rodríguez_de_la_Fuente', cap: 'Félix Rodríguez de la Fuente.', alt: 'Retrato del divulgador', fb: 'linea-tiempo' }],
        fx: 'En <b>Estados Unidos</b>, <b>Theodore Roosevelt</b> (cazador y presidente) y <b>Aldo Leopold</b> (padre de la gestión de fauna) son figuras parecidas: unieron caza y conservación.',
        caso: { s: 'Te dicen que la cabra montés de Gredos «siempre ha sido abundante».', q: '¿Qué sabes de su historia?', o: [
          { t: 'Que es cierto.', ok: false, w: 'Estuvo a punto de desaparecer a principios del siglo XX.' },
          { t: 'Que estuvo al borde de la extinción y se recuperó gracias a la protección y la gestión, incluida la creación de una reserva de caza.', ok: true, w: 'Caza y conservación juntas.' },
          { t: 'Que llegó de Francia.', ok: false, w: 'Es una especie ibérica.' }] },
        ex: [
          { t: 'match', q: 'Empareja la figura con su aportación.', p: [['Conde de Yebes', 'Veinte años de caza mayor'], ['Félix Rodríguez de la Fuente', 'Divulgación y cetrería'], ['Miguel Delibes', 'Literatura de caza y campo']], e: 'Figuras clave.' },
          { t: 'tf', q: 'La cabra montés de Gredos se recuperó gracias a la protección y la gestión.', a: true, e: 'Es un caso clásico.' },
          { t: 'mc', q: '¿Qué figura estadounidense unió caza y conservación?', o: ['Theodore Roosevelt', 'Abraham Lincoln', 'Walt Disney'], a: 0, e: 'Junto a Aldo Leopold.' },
          { t: 'mc', q: '¿Qué hizo posible la recuperación de especies en el siglo XX?', o: ['Reservas, vedas, gestión y ciencia', 'El azar', 'La prohibición total de la caza'], a: 0, e: 'Reglas y ciencia.' },
          { t: 'tf', q: 'Félix Rodríguez de la Fuente ayudó a cambiar la imagen de las rapaces en España.', a: true, e: 'Y la del lobo.' },
          { t: 'open', q: '¿Qué figura de la caza o de la naturaleza admiras y por qué?' }
        ],
        r: ['Yebes, Ortega y Delibes: la gran tradición escrita.', 'Rodríguez de la Fuente y los gestores modernos unieron caza y conservación.', 'Muchas especies se recuperaron gracias a reservas, vedas y gestión.'],
        src: [RFEC, ART]
      },
      // 7
      {
        id: 'm8-07', t: 'Literatura de caza', min: 11, lvl: 2,
        obj: 'Leer con criterio a Delibes, Ortega, Jaime de Foxá y otros autores.',
        c: [
          { h: 'Miguel Delibes', p: '<p>El gran escritor de la caza en español. Destacan:</p><ul><li><b>Diario de un cazador</b> (1955, Premio Nacional de Literatura): la vida de un bedel cazador en Castilla.</li><li><b>El libro de la caza menor</b> y <b>La caza de la perdiz roja</b>: el campo castellano y su cambio.</li><li><b>Los santos inocentes</b> (1981): el señorito Iván y Azarías muestran la cara más dura de la caza y del poder en el campo. Es una obra crítica.</li></ul>' },
          { h: 'Otros autores', p: '<ul><li><b>Ortega y Gasset</b>, con su prólogo (lección 5).</li><li><b>Jaime de Foxá</b>, montero y escritor de caza mayor.</li><li>Las revistas de caza y la abundante literatura de <b>monterías</b> y recuerdos de cazadores.</li></ul>' },
          { h: 'Leer con criterio', p: '<p>La literatura de caza muestra la ética, el paisaje y la sociedad de cada época. Algunas obras reflejan actitudes que hoy consideramos <b>inaceptables</b> (abusos, capturas desmedidas). Leerlas con criterio ayuda a entender de dónde venimos y por qué la caza ha cambiado.</p>' }
        ],
        v: [{ k: 'foto', w: 'Miguel_Delibes', cap: 'Miguel Delibes.', alt: 'Retrato del escritor', fb: 'linea-tiempo' }],
        fx: 'En inglés destacan <b>Ernest Hemingway</b> (<i>Las verdes colinas de África</i>), <b>Robert Ruark</b> y, en la naturaleza, <b>Aldo Leopold</b> con <i>A Sand County Almanac</i>.',
        caso: { s: 'Lees Los santos inocentes y te incomoda el señorito Iván.', q: '¿Cómo lo interpretas?', o: [
          { t: 'Delibes estaba en contra de la caza.', ok: false, w: 'Delibes era cazador.' },
          { t: 'Delibes, cazador, critica el abuso de poder y una forma de cazar sin respeto, no la caza en sí.', ok: true, w: 'Es una crítica social.' },
          { t: 'Es un ejemplo de buen cazador.', ok: false, w: 'Iván representa lo contrario.' }] },
        ex: [
          { t: 'match', q: 'Empareja la obra con su año.', p: [['Diario de un cazador', '1955'], ['Los santos inocentes', '1981']], e: 'Dos obras de Delibes.' },
          { t: 'mc', q: '¿Qué premio ganó Diario de un cazador?', o: ['Premio Nacional de Literatura', 'Premio Nobel', 'Premio Planeta'], a: 0, e: 'En 1955.' },
          { t: 'tf', q: 'Miguel Delibes era cazador.', a: true, e: 'Y gran defensor de la naturaleza.' },
          { t: 'mc', q: '¿Qué critica Los santos inocentes?', o: ['El abuso de poder en el campo', 'La pesca', 'La montería como modalidad'], a: 0, e: 'Una crítica social.' },
          { t: 'mc', q: '¿Qué autor estadounidense escribió A Sand County Almanac?', o: ['Aldo Leopold', 'Hemingway', 'Ruark'], a: 0, e: 'Un clásico de la ética de la tierra.' },
          { t: 'open', q: 'Elige un libro de caza para leer este mes y anota por qué.' }
        ],
        r: ['Delibes es el gran escritor de la caza en español.', 'Diario de un cazador (1955) y Los santos inocentes (1981), dos caras de la caza.', 'Leer con criterio: cada obra refleja la ética de su época.'],
        src: [CERV, BNE]
      },
      // 8
      {
        id: 'm8-08', t: 'La caza en el arte', min: 11, lvl: 2,
        obj: 'Reconocer la caza en la pintura de Velázquez, Goya y la escultura animalista.',
        c: [
          { h: 'Velázquez', p: '<p>Pintó retratos de caza para la <b>Torre de la Parada</b>, el pabellón de caza de Felipe IV en El Pardo: <b>Felipe IV, cazador</b>, <b>El cardenal-infante don Fernando de Austria, cazador</b> y <b>El príncipe Baltasar Carlos, cazador</b>, todos en el <b>Museo del Prado</b>. También pintó <b>La tela real</b>, una cacería de jabalíes en un recinto de lonas.</p>' },
          { h: 'Goya', p: '<p>En sus <b>cartones para tapices</b> de la Real Fábrica pintó escenas de caza: <b>La caza de la codorniz</b>, <b>Partida de caza</b> o <b>Cazador con sus perros</b>. Retrató también a Carlos III vestido de cazador. Muestran la caza como parte de la vida cotidiana y cortesana.</p>' },
          { h: 'Bodegones y escultura', p: '<p>Los <b>bodegones de caza</b> (perdices, liebres, patos colgados) fueron un género muy popular en los siglos XVII y XVIII. La <b>escultura animalista</b> y los bronces de ciervos, jabalíes y perros decoran palacios, jardines y casas de campo.</p>' }
        ],
        v: [{ k: 'foto', w: 'Felipe_IV,_cazador', cap: 'Felipe IV, cazador, de Velázquez (Museo del Prado).', alt: 'Retrato del rey con escopeta y perro', fb: 'linea-tiempo' }, { k: 'link', u: 'https://www.museodelprado.es/', l: 'Buscar obras de caza en la colección del Museo del Prado' }],
        fx: 'En <b>Flandes</b>, <b>Rubens</b> y <b>Frans Snyders</b> pintaron grandes cacerías de jabalíes y lobos, muchas de ellas también en el Museo del Prado.',
        caso: { s: 'Visitas el Museo del Prado con un amigo extranjero aficionado a la caza.', q: '¿Qué obras le enseñas?', o: [
          { t: 'Solo Las Meninas.', ok: false, w: 'No es de caza.' },
          { t: 'Los retratos de cazadores de Velázquez para la Torre de la Parada, los cartones de Goya y las cacerías de Rubens y Snyders.', ok: true, w: 'Un recorrido por la caza en el Prado.' },
          { t: 'Ninguna: no hay caza en el Prado.', ok: false, w: 'Hay muchas obras.' }] },
        ex: [
          { t: 'mc', q: '¿Para qué pabellón pintó Velázquez sus retratos de cazadores?', o: ['La Torre de la Parada', 'El Escorial', 'La Alhambra'], a: 0, e: 'Pabellón de caza de Felipe IV.' },
          { t: 'match', q: 'Empareja el pintor con su obra.', p: [['Velázquez', 'Felipe IV, cazador'], ['Goya', 'La caza de la codorniz'], ['Snyders', 'Cacería de jabalíes']], e: 'La caza en el Prado.' },
          { t: 'tf', q: 'Goya pintó escenas de caza en sus cartones para tapices.', a: true, e: 'Para la Real Fábrica de Tapices.' },
          { t: 'mc', q: '¿Qué es un bodegón de caza?', o: ['Una pintura de piezas de caza abatidas', 'Un tipo de rehala', 'Un puesto de montería'], a: 0, e: 'Género popular en los siglos XVII y XVIII.' },
          { t: 'mc', q: '¿Qué representa La tela real?', o: ['Una cacería de jabalíes en un recinto de lonas', 'Un retrato de reina', 'Un paisaje marino'], a: 0, e: 'De Velázquez.' },
          { t: 'open', q: 'Busca una obra de caza del Prado en su web y describe qué te dice de la caza de su época.' }
        ],
        r: ['Velázquez pintó los retratos de cazadores de la Torre de la Parada.', 'Goya pintó escenas de caza en sus cartones para tapices.', 'Bodegones de caza y escultura animalista completan el patrimonio.'],
        src: [PRADO]
      },
      // 9
      {
        id: 'm8-09', t: 'Ética del cazador', min: 12, lvl: 2,
        obj: 'Aplicar principios de juego limpio, respeto a la pieza y responsabilidad.',
        c: [
          { h: 'Más allá de la ley', p: '<p>La ley marca el mínimo. La <b>ética</b> es lo que haces cuando nadie te ve. Un cazador ético cumple la ley, pero además se exige más: elige el tiro, respeta la pieza y piensa en los demás.</p>' },
          { h: 'Cinco pilares', p: '<ol><li><b>Legalidad</b>: licencias, vedas, cupos y normas de la cacería.</li><li><b>Seguridad</b>: nadie corre riesgo por tu culpa.</li><li><b>Juego limpio</b>: la pieza tiene oportunidades; no se usan ventajas desleales (cercados pequeños, luces prohibidas, vehículos).</li><li><b>Tiro ético</b>: solo cuando puedes matar limpiamente; si no, no disparas.</li><li><b>Respeto</b>: cobrar la pieza herida, aprovechar la carne, no exhibir la caza de forma ofensiva y respetar a los no cazadores.</li></ol>' },
          { h: 'Las redes sociales', p: '<p>Una foto de caza dice mucho de quien la publica. Fotos <b>respetuosas</b> (pieza limpia, sin sangre, sin poses burlonas) muestran respeto. Las imágenes ofensivas dañan a todos los cazadores.</p>' }
        ],
        v: [{ k: 'dia', d: 'etica-cazador', cap: 'Los cinco pilares de la ética.' }],
        fx: 'En <b>Alemania</b> el concepto de «Waidgerechtigkeit» (caza justa) está incluso en la ley de caza: cazar de acuerdo con las reglas éticas aceptadas.',
        caso: { s: 'Has abatido un buen jabalí. Un compañero quiere hacer una foto con el animal en una postura burlona para subirla a redes.', q: '¿Qué haces?', o: [
          { t: 'Le dejo: es mi pieza y es divertido.', ok: false, w: 'Las imágenes ofensivas dañan a todos los cazadores.' },
          { t: 'Hacemos una foto respetuosa, con la pieza limpia, y pensamos antes de publicarla.', ok: true, w: 'Respeto a la pieza y a la sociedad.' },
          { t: 'Prohíbo cualquier foto.', ok: false, w: 'Una foto respetuosa es legítima.' }] },
        ex: [
          { t: 'ord', q: 'Ordena los cinco pilares de la ética.', o: ['Legalidad', 'Seguridad', 'Juego limpio', 'Tiro ético', 'Respeto'], e: 'Del mínimo legal al respeto.' },
          { t: 'tf', q: 'La ética del cazador va más allá de lo que exige la ley.', a: true, e: 'Es lo que haces cuando nadie te ve.' },
          { t: 'mc', q: '¿Qué es juego limpio?', o: ['Que la pieza tenga oportunidades', 'Cazar muchas piezas', 'Cazar siempre en grupo'], a: 0, e: 'Sin ventajas desleales.' },
          { t: 'mc', q: '¿Qué foto de caza es respetuosa?', o: ['Pieza limpia, sin poses burlonas', 'Con sangre y burla', 'Con muchas piezas amontonadas'], a: 0, e: 'Muestra respeto.' },
          { t: 'match', q: 'Empareja la situación con el pilar.', p: [['No tirar con el vecino en línea', 'Seguridad'], ['Buscar la res herida', 'Respeto'], ['No usar luces prohibidas', 'Juego limpio']], e: 'Aplicar los pilares.' },
          { t: 'open', q: 'Escribe tu propio código ético de cazador en cinco frases.' }
        ],
        r: ['La ley es el mínimo; la ética es lo que haces cuando nadie te ve.', 'Legalidad, seguridad, juego limpio, tiro ético y respeto.', 'Las fotos y redes también son parte de la ética.'],
        src: [RFEC, ART, FACE]
      },
      // 10
      {
        id: 'm8-10', t: 'El lance justo y el disparo ético', min: 12, lvl: 3,
        obj: 'Distinguir entre poder disparar y deber disparar.',
        c: [
          { h: 'Poder no es deber', p: '<p>Que la ley te permita disparar no significa que <b>debas</b> hacerlo. El disparo ético exige además que puedas <b>matar limpiamente</b>: distancia que dominas, pieza quieta o con un movimiento que sabes resolver, postura que deja la zona vital expuesta, y un arma y munición adecuadas.</p>' },
          { h: 'Tiros que no se hacen', p: '<ul><li>A distancias mayores de las que practicas.</li><li>A la pieza <b>de frente</b> o <b>de culo</b> con riesgo de herirla.</li><li>A una res en un grupo, si la bala puede atravesarla y herir a otra.</li><li>Con prisa, sin apoyo o con el corazón a mil.</li><li>Al «bulto» o a lo que no has identificado.</li></ul>' },
          { h: 'Cuando fallas', p: '<p>Todos fallamos. Lo ético es <b>asumirlo</b>: buscar la pieza, avisar, usar el perro de sangre, y después <b>entrenar</b> para que no vuelva a pasar. Esconder un fallo o una res herida es lo contrario de la ética.</p>' }
        ],
        v: [{ k: 'dia', d: 'decision', cap: 'Cinco síes antes de disparar.' }, { k: '3d', s: 'anatomia' }],
        fx: 'En los países nórdicos los cazadores de alce deben aprobar cada año una <b>prueba de tiro</b> sobre silueta de alce antes de la temporada.',
        caso: { s: 'Al final de un día de rececho sin suerte, aparece el macho que buscabas a 350 m. Tú practicas hasta 200 m.', q: '¿Qué haces?', o: [
          { t: 'Tiro: es la última oportunidad.', ok: false, w: 'Fuera de tu distancia, el riesgo de herir es alto.' },
          { t: 'No tiro: está fuera de la distancia que domino. Intento acercarme o lo dejo para otro día.', ok: true, w: 'Poder no es deber.' },
          { t: 'Tiro dos veces seguidas para asegurar.', ok: false, w: 'No arregla un mal tiro.' }] },
        ex: [
          { t: 'tf', q: 'Si la ley lo permite, el disparo siempre es ético.', a: false, e: 'Poder no es deber.' },
          { t: 'mc', q: '¿Qué tiro no se hace?', o: ['A una res en un grupo con riesgo de atravesarla', 'A una res de través, quieta y a 80 m', 'A una res aislada con fondo seguro'], a: 0, e: 'Puede herir a otra.' },
          { t: 'mc', q: '¿Qué es lo ético tras un fallo dudoso?', o: ['Buscar la pieza y avisar', 'Olvidarlo', 'Esconderlo'], a: 0, e: 'Y entrenar.' },
          { t: 'tf', q: 'Entrenar el tiro es parte de la ética del cazador.', a: true, e: 'Reduce las reses heridas.' },
          { t: 'mc', q: '¿Qué prueba hacen los cazadores de alce nórdicos?', o: ['Una prueba anual de tiro', 'Un examen de historia', 'Ninguna'], a: 0, e: 'Sobre silueta de alce.' },
          { t: 'open', q: '¿Cuál es tu distancia máxima ética hoy? ¿Cómo la has decidido?' }
        ],
        r: ['Poder disparar no es deber disparar.', 'Sin distancia, postura, apoyo e identificación seguras, no hay tiro.', 'El fallo se asume: se busca la pieza y se entrena.'],
        src: [RFEC, ART]
      },
      // 11
      {
        id: 'm8-11', t: 'Tradiciones y protocolo', min: 11, lvl: 2,
        obj: 'Conocer el protocolo de la junta de carnes, el último bocado y el respeto a la pieza.',
        c: [
          { h: 'La junta de carnes', p: '<p>Al final de la montería, las reses se reúnen en la <b>junta de carnes</b>. Se colocan con cuidado, se anotan, se pasa el control <b>veterinario</b> y se hace el reparto según las normas: trofeos para quien los abatió, carne para el organizador, los rehaleros o los monteros. Es también el momento de comentar el día.</p>' },
          { h: 'Gestos de respeto', p: '<ul><li><b>El último bocado</b>: tradición de origen centroeuropeo que se ha extendido en algunos cotos: se pone una ramita en la boca de la res como homenaje.</li><li>Colocar las piezas <b>sobre su lado derecho</b>, limpias, y no pisarlas ni pasar por encima de ellas.</li><li>En algunos lugares, la <b>novatada</b> o «bautizo» del montero que abate su primera res. Hoy debe hacerse siempre con respeto y voluntariamente, o no hacerse.</li></ul>' },
          { h: 'Saber estar', p: '<p>Puntualidad, agradecer al organizador, a los rehaleros y a los postores, no presumir y ayudar a cargar. El protocolo es la forma de mostrar respeto por la pieza y por quienes trabajan para que haya caza.</p>' }
        ],
        v: [{ k: 'dia', d: 'monteria-dia', cap: 'La junta de carnes cierra la jornada.' }],
        fx: 'En <b>Alemania</b> y <b>Austria</b> la «Strecke» coloca las piezas en orden por especies y se toca la trompa de caza para cada una. El «Bruch» (ramita) se ofrece al cazador en el sombrero.',
        caso: { s: 'En tu primera montería abates un jabalí y los veteranos quieren hacerte el «bautizo» con la sangre de la res.', q: '¿Qué haces?', o: [
          { t: 'Me niego a hablar con ellos.', ok: false, w: 'Puedes declinarlo con educación.' },
          { t: 'Si me parece respetuoso y quiero, lo acepto; si no, lo declino con educación. Debe ser voluntario.', ok: true, w: 'La tradición nunca debe imponerse.' },
          { t: 'Lo acepto aunque no quiera.', ok: false, w: 'Debe ser voluntario.' }] },
        ex: [
          { t: 'mc', q: '¿Qué se hace en la junta de carnes?', o: ['Reunir, anotar, controlar y repartir las piezas', 'Sortear los puestos', 'Soltar las rehalas'], a: 0, e: 'Cierra la jornada.' },
          { t: 'mc', q: '¿Qué es el último bocado?', o: ['Una ramita en la boca de la res como homenaje', 'El primer plato de la comida', 'Un tipo de cuchillo'], a: 0, e: 'Tradición centroeuropea.' },
          { t: 'tf', q: 'Las tradiciones como el bautizo deben ser voluntarias y respetuosas.', a: true, e: 'Nunca se imponen.' },
          { t: 'mc', q: '¿Cómo se colocan las piezas en la junta?', o: ['Limpias y sobre su lado derecho, sin pisarlas', 'Amontonadas', 'De cualquier manera'], a: 0, e: 'Muestra de respeto.' },
          { t: 'mc', q: '¿Qué se toca en la Strecke alemana?', o: ['La trompa de caza', 'Un silbato', 'Una campana'], a: 0, e: 'Un toque por especie.' },
          { t: 'open', q: '¿Qué tradición de caza te parece más bonita y cuál cambiarías?' }
        ],
        r: ['La junta de carnes reúne, controla y reparte las piezas.', 'Último bocado y colocación cuidadosa: gestos de respeto.', 'Las tradiciones deben ser voluntarias y respetuosas.'],
        src: [RFEC, ART]
      },
      // 12
      {
        id: 'm8-12', t: 'Caza y sociedad hoy', min: 12, lvl: 3,
        obj: 'Analizar la percepción social de la caza y cómo comunicar con datos.',
        c: [
          { h: 'Una sociedad urbana', p: '<p>La mayoría de los españoles vive en ciudades y conoce poco el campo. La caza despierta opiniones muy diversas: desde quien la ve como tradición y gestión hasta quien la rechaza por motivos éticos. Los cazadores son una <b>minoría</b>: unas 700.000–800.000 licencias en España, según la Estadística Anual de Caza.</p>' },
          { h: 'Comunicar bien', p: '<ul><li>Habla con <b>datos</b> y fuentes, no con eslóganes.</li><li>Explica lo que la caza <b>aporta</b>: control de poblaciones y daños, sanidad animal, economía rural, conservación.</li><li><b>Reconoce</b> los problemas (accidentes, furtivismo, malas prácticas) y cómo se combaten.</li><li>Escucha: quien no caza también tiene argumentos.</li><li>El mejor argumento es tu <b>comportamiento</b>: seguridad, respeto y legalidad.</li></ul>' }
        ],
        v: [{ k: 'dia', d: 'etica-cazador', cap: 'El comportamiento es el mejor argumento.' }, { k: 'link', u: 'https://www.miteco.gob.es/es/biodiversidad/temas/inventarios-nacionales/inventario-espanol-caza-pesca.html', l: 'Estadística Anual de Caza (MITECO)' }],
        fx: 'En <b>Reino Unido</b> el debate social llevó a prohibir la caza con perros del zorro en 2004. En <b>Suiza</b> los referendos sobre la caza (como el de Ginebra en 1974) muestran lo variada que es la opinión pública.',
        caso: { s: 'En una cena, alguien dice que «los cazadores solo matan animales por diversión».', q: '¿Cómo respondes?', o: [
          { t: 'Me enfado y discuto a gritos.', ok: false, w: 'No convence a nadie.' },
          { t: 'Escucho, y explico con calma y datos el papel de la caza en el control de poblaciones, los daños, la sanidad y el mundo rural, reconociendo también sus problemas.', ok: true, w: 'Comunicar con datos y respeto.' },
          { t: 'Cambio de tema.', ok: false, w: 'Pierdes la ocasión de explicar.' }] },
        ex: [
          { t: 'mc', q: '¿Cuántas licencias de caza hay aproximadamente en España?', o: ['700.000–800.000', '50.000', '10 millones'], a: 0, e: 'Según la Estadística Anual de Caza.' },
          { t: 'tf', q: 'Reconocer los problemas de la caza ayuda a comunicar mejor.', a: true, e: 'Da credibilidad.' },
          { t: 'mc', q: '¿Cuál es el mejor argumento a favor de la caza?', o: ['El comportamiento del cazador', 'Los gritos', 'Las fotos de muchas piezas'], a: 0, e: 'Seguridad, respeto y legalidad.' },
          { t: 'mc', q: '¿Qué país prohibió la caza del zorro con perros en 2004?', o: ['Reino Unido', 'España', 'Francia'], a: 0, e: 'Con la Hunting Act.' },
          { t: 'tf', q: 'Al comunicar conviene usar datos y fuentes.', a: true, e: 'No eslóganes.' },
          { t: 'open', q: 'Escribe cómo explicarías en un minuto qué aporta la caza a alguien que no caza.' }
        ],
        r: ['Los cazadores son una minoría en una sociedad urbana.', 'Comunica con datos, reconoce problemas y escucha.', 'Tu comportamiento es el mejor argumento.'],
        src: [MAPA, ART, FACE]
      },
      // 13
      {
        id: 'm8-13', t: 'Caza, mundo rural y economía', min: 11, lvl: 2,
        obj: 'Conocer el peso de la caza en el empleo y la economía rural según los estudios disponibles.',
        c: [
          { h: 'Lo que dicen los estudios', p: '<p>El estudio de <b>Deloitte para la Fundación Artemisan (2016)</b> estimó que la caza genera en España un impacto económico de unos <b>6.500 millones de euros</b> al año y en torno a <b>186.000 empleos</b>, buena parte en zonas rurales. Son estimaciones: conviene citarlas con su fuente y su año.</p>' },
          { h: 'Dónde está el dinero', p: '<ul><li><b>Cotos</b>: arrendamientos a propietarios y ayuntamientos, guardería, mejoras.</li><li><b>Turismo</b>: alojamientos, restaurantes y gasolineras en temporada.</li><li><b>Sectores</b>: armerías, ropa, ópticas, veterinarios, rehalas, taxidermistas.</li><li><b>Carne</b>: salas de tratamiento e industria.</li></ul>' },
          { h: 'El reto rural', p: '<p>En muchas comarcas de la <b>España vaciada</b>, la caza es una de las pocas actividades económicas en invierno. Pero también genera conflictos (daños agrícolas, accidentes de tráfico con fauna) que hay que gestionar.</p>' }
        ],
        v: [{ k: 'foto', w: 'Sierra_Morena', cap: 'Sierra Morena: comarcas donde la caza es motor económico.', alt: 'Paisaje de sierra con monte mediterráneo', fb: 'linea-tiempo' }],
        fx: 'En <b>Escocia</b> la caza del ciervo y del lagópodo sostiene empleo en las Highlands. En <b>Namibia</b>, las conservancies comunitarias financian escuelas y vigilancia con la caza.',
        caso: { s: 'Un periodista te pide un dato sobre la importancia económica de la caza.', q: '¿Cómo lo das?', o: [
          { t: '«Muchísimo dinero, todo el mundo lo sabe».', ok: false, w: 'Sin datos no convence.' },
          { t: '«Según el estudio de Deloitte para la Fundación Artemisan de 2016, unos 6.500 millones de euros y unos 186.000 empleos».', ok: true, w: 'Dato, fuente y año.' },
          { t: 'Me invento una cifra redonda.', ok: false, w: 'Nunca inventes datos.' }] },
        ex: [
          { t: 'num', q: '¿Cuántos millones de euros de impacto económico estimó el estudio de 2016? (aproximado)', a: 6500, tol: 300, u: 'M€', e: 'Unos 6.500 millones.' },
          { t: 'mc', q: '¿Quién encargó ese estudio?', o: ['La Fundación Artemisan', 'La UNESCO', 'La Guardia Civil'], a: 0, e: 'Realizado por Deloitte.' },
          { t: 'tf', q: 'Al citar un dato económico hay que dar la fuente y el año.', a: true, e: 'Son estimaciones.' },
          { t: 'mc', q: '¿Qué sectores se benefician de la caza?', o: ['Armerías, hostelería, veterinarios, taxidermia', 'Solo las armerías', 'Ninguno'], a: 0, e: 'Una red amplia.' },
          { t: 'mc', q: '¿Qué conflicto genera también la caza mayor en el mundo rural?', o: ['Daños agrícolas y accidentes de tráfico', 'Ninguno', 'Ruido en las ciudades'], a: 0, e: 'Hay que gestionarlos.' },
          { t: 'open', q: '¿Qué papel tiene la caza en algún pueblo que conozcas?' }
        ],
        r: ['El estudio de 2016 estimó unos 6.500 M€ y unos 186.000 empleos.', 'Cotos, turismo, sectores asociados y carne.', 'En la España vaciada la caza es clave, con conflictos que gestionar.'],
        src: [ART, MAPA]
      },
      // 14
      {
        id: 'm8-14', t: 'Asociaciones y federaciones', min: 11, lvl: 2,
        obj: 'Conocer la RFEC, las federaciones autonómicas, la Fundación Artemisan, la Oficina Nacional de la Caza, FACE y CIC.',
        c: [
          { h: 'En España', p: '<ul><li><b>Real Federación Española de Caza (RFEC)</b>: federación deportiva; organiza campeonatos (como los de caza menor con perro o la Copa del Rey de galgos) y ofrece licencia federativa con <b>seguro</b>.</li><li><b>Federaciones autonómicas</b>: como la Federación Madrileña de Caza; cursos, seguros y defensa del sector en cada comunidad.</li><li><b>Fundación Artemisan</b>: investigación y conservación (estudios de la perdiz, la tórtola, economía de la caza).</li><li><b>Oficina Nacional de la Caza (ONC)</b>: representación del sector ante las administraciones.</li><li>Asociaciones de <b>rehaleros</b>, de <b>cetreros</b>, de arqueros, de propietarios…</li></ul>' },
          { h: 'Fuera de España', p: '<ul><li><b>FACE</b>: federación de asociaciones de caza de la Unión Europea, en Bruselas.</li><li><b>CIC</b>: Consejo Internacional de la Caza y la Conservación de la Fauna; fórmulas de trofeos y conservación.</li></ul>' },
          { h: 'Por qué asociarse', p: '<p>Seguro, formación, información sobre normas, participación en estudios y una voz común ante la administración.</p>' }
        ],
        v: [{ k: 'link', u: 'https://www.fecaza.com/', l: 'Web de la Real Federación Española de Caza' }, { k: 'link', u: 'https://www.fundacionartemisan.com/', l: 'Web de la Fundación Artemisan' }],
        fx: 'La <b>FACE</b> representa a unos 7 millones de cazadores europeos y participa en el debate de las directivas Aves y Hábitats.',
        caso: { s: 'Empiezas a cazar y no sabes si federarte.', q: '¿Qué valoras?', o: [
          { t: 'Nada: no sirve para nada.', ok: false, w: 'Tiene ventajas reales.' },
          { t: 'El seguro, la formación, la información sobre normas y la representación del sector.', ok: true, w: 'Ventajas prácticas.' },
          { t: 'Solo los campeonatos.', ok: false, w: 'Es mucho más.' }] },
        ex: [
          { t: 'match', q: 'Empareja la entidad con su papel.', p: [['RFEC', 'Federación deportiva y seguro'], ['Fundación Artemisan', 'Investigación y conservación'], ['FACE', 'Cazadores de la Unión Europea'], ['CIC', 'Fórmulas de trofeos y conservación internacional']], e: 'El mapa asociativo.' },
          { t: 'tf', q: 'La licencia federativa suele incluir un seguro.', a: true, e: 'Comprueba sus coberturas.' },
          { t: 'mc', q: '¿Dónde tiene su sede la FACE?', o: ['Bruselas', 'Madrid', 'París'], a: 0, e: 'Junto a las instituciones europeas.' },
          { t: 'mc', q: '¿Qué hace la Oficina Nacional de la Caza?', o: ['Representar al sector ante las administraciones', 'Expedir licencias', 'Vender armas'], a: 0, e: 'Representación.' },
          { t: 'tf', q: 'Las licencias de caza las expide la RFEC.', a: false, e: 'Las expiden las comunidades autónomas.' },
          { t: 'open', q: 'Mira la web de tu federación autonómica y anota qué cursos ofrece.' }
        ],
        r: ['RFEC y federaciones autonómicas: deporte, seguro y formación.', 'Artemisan investiga; la ONC representa al sector.', 'FACE en Europa y CIC en el mundo.'],
        src: [RFEC, ART, ONC, FACE, CIC]
      },
      // 15
      {
        id: 'm8-15', t: 'La caza como patrimonio cultural', min: 11, lvl: 2,
        obj: 'Conocer la cetrería y la montería y rehalas como patrimonio inmaterial.',
        c: [
          { h: 'La cetrería, patrimonio de la humanidad', p: '<p>La UNESCO inscribió la <b>cetrería</b> en 2010 en la Lista del Patrimonio Cultural Inmaterial de la Humanidad, en una candidatura multinacional en la que participa <b>España</b>, ampliada después a más países.</p>' },
          { h: 'Montería y rehala', p: '<p>Varias comunidades han iniciado o aprobado la protección de la <b>montería y la rehala</b> como patrimonio cultural inmaterial, por su historia, su vocabulario, sus oficios (rehaleros, postores, perreros) y su papel social. Es un debate vivo: hay quien lo apoya y quien lo rechaza.</p>' },
          { h: 'Un patrimonio vivo', p: '<p>El patrimonio de la caza incluye <b>palabras</b> (lance, tiradero, armada, cortadero), <b>oficios</b>, <b>recetas</b>, <b>razas de perros</b> autóctonas (podenco, sabueso español, alano, perdiguero de Burgos), arte y literatura. Conservarlo depende de que siga practicándose con ética.</p>' }
        ],
        v: [{ k: 'foto', w: 'Cetrería', cap: 'La cetrería, Patrimonio Cultural Inmaterial de la Humanidad.', alt: 'Cetrero con un ave', fb: 'linea-tiempo' }, { k: 'dia', d: 'razas-perros', cap: 'Las razas de perros de caza también son patrimonio.' }],
        fx: 'En <b>Francia</b> se ha pedido el reconocimiento de la «vénerie» y en <b>Alemania</b> la música de trompa de caza está incluida en el inventario nacional de patrimonio inmaterial.',
        caso: { s: 'En clase, un compañero dice que el patrimonio de la caza «son solo trofeos en la pared».', q: '¿Qué le explicas?', o: [
          { t: 'Que tiene razón.', ok: false, w: 'Es mucho más.' },
          { t: 'Que incluye palabras, oficios, razas de perros, recetas, arte, literatura y prácticas como la cetrería, reconocida por la UNESCO.', ok: true, w: 'Un patrimonio vivo.' },
          { t: 'Que solo es patrimonio lo que está en un museo.', ok: false, w: 'El patrimonio inmaterial está vivo.' }] },
        ex: [
          { t: 'num', q: '¿En qué año inscribió la UNESCO la cetrería como patrimonio inmaterial?', a: 2010, tol: 0, u: '', e: 'En 2010.' },
          { t: 'tf', q: 'España participa en la candidatura de la cetrería ante la UNESCO.', a: true, e: 'Junto a muchos otros países.' },
          { t: 'mc', q: '¿Qué raza es autóctona española?', o: ['Perdiguero de Burgos', 'Pointer', 'Labrador'], a: 0, e: 'Junto a podenco, sabueso español y alano.' },
          { t: 'mc', q: '¿Qué forma parte del patrimonio inmaterial de la caza?', o: ['Palabras, oficios, recetas y prácticas', 'Solo los trofeos', 'Solo las armas'], a: 0, e: 'Un patrimonio vivo.' },
          { t: 'tf', q: 'La protección de la montería como patrimonio es un tema sin debate.', a: false, e: 'Es un debate vivo.' },
          { t: 'open', q: 'Elige una palabra de caza que te guste y explica su origen o su significado.' }
        ],
        r: ['La cetrería es Patrimonio Inmaterial de la Humanidad desde 2010.', 'Montería y rehala: protección iniciada en varias comunidades, con debate.', 'Palabras, oficios, razas, recetas y arte: un patrimonio vivo.'],
        src: [UNESCO, RFEC]
      },
      // 16
      {
        id: 'm8-16', t: 'Fuera de España: grandes tradiciones de caza', min: 12, lvl: 3,
        obj: 'Conocer la caza en la cultura alemana, británica, africana y norteamericana.',
        c: [
          { h: 'Alemania y Centroeuropa', p: '<p>La <b>Waidgerechtigkeit</b> (caza justa), el examen del cazador muy exigente (el «grünes Abitur», el «bachillerato verde»), el lenguaje propio, la trompa de caza y la Strecke. El cazador es responsable de la gestión del coto y de los daños.</p>' },
          { h: 'Reino Unido', p: '<p>Los <b>driven shoots</b> de faisán y perdiz, el <b>stalking</b> en las Highlands y el papel del <b>gamekeeper</b> (guarda) en la gestión de los páramos de lagópodo.</p>' },
          { h: 'África', p: '<p>La caza de safari con un cazador profesional (<b>PH</b>), y modelos como las <b>conservancies</b> de Namibia, donde las comunidades locales gestionan la fauna y reciben ingresos de la caza y el turismo.</p>' },
          { h: 'Norteamérica', p: '<p>El <b>modelo norteamericano de conservación</b>: la fauna es un bien público, se gestiona con ciencia y se financia en gran parte con los cazadores (licencias e impuestos a armas y munición desde la ley <b>Pittman-Robertson</b> de 1937). Figuras como <b>Theodore Roosevelt</b> y el Boone and Crockett Club (1887).</p>' }
        ],
        v: [{ k: 'dia', d: 'linea-tiempo', cap: 'Cada país tiene su historia de la caza.' }],
        fx: 'El <b>CIC</b> reúne a cazadores, gobiernos y científicos de más de 80 países para compartir estas tradiciones y promover la caza sostenible.',
        caso: { s: 'Vas a cazar a Alemania y te sorprende que todos se descubran y guarden silencio en la Strecke mientras suena la trompa.', q: '¿Qué haces?', o: [
          { t: 'Me río: es teatro.', ok: false, w: 'Es una tradición de respeto.' },
          { t: 'Me uno con respeto a la tradición del anfitrión.', ok: true, w: 'Respetar las costumbres del país que te recibe.' },
          { t: 'Me voy a recoger el coche.', ok: false, w: 'Sería una falta de respeto.' }] },
        ex: [
          { t: 'match', q: 'Empareja el país con su tradición.', p: [['Alemania', 'Waidgerechtigkeit y Strecke'], ['Reino Unido', 'Driven shoot y gamekeeper'], ['Namibia', 'Conservancies comunitarias'], ['Estados Unidos', 'Modelo norteamericano de conservación']], e: 'Grandes tradiciones.' },
          { t: 'mc', q: '¿Qué ley estadounidense financia la conservación con impuestos a armas y munición?', o: ['Pittman-Robertson (1937)', 'Hunting Act (2004)', 'Ley de Caza de 1970'], a: 0, e: 'Base del modelo norteamericano.' },
          { t: 'tf', q: 'En Alemania el examen del cazador es muy exigente.', a: true, e: 'El «bachillerato verde».' },
          { t: 'mc', q: '¿Quién gestiona la fauna en una conservancy de Namibia?', o: ['Las comunidades locales', 'Solo el Estado', 'Empresas extranjeras'], a: 0, e: 'Y reciben ingresos.' },
          { t: 'mc', q: '¿Qué figura guía el safari africano?', o: ['El cazador profesional (PH)', 'El gamekeeper', 'El postor'], a: 0, e: 'Junto a los rastreadores.' },
          { t: 'open', q: '¿Qué idea de otra tradición de caza te gustaría ver en España?' }
        ],
        r: ['Alemania: caza justa, examen exigente y Strecke.', 'Reino Unido: driven shoots, stalking y gamekeepers; Namibia: conservancies.', 'Norteamérica: fauna pública, ciencia y financiación de los cazadores.'],
        src: [CIC, FACE]
      }
    ],
    examExtra: [
      { t: 'mc', q: '¿Quién mandó escribir el Libro de la Montería?', o: ['Alfonso XI', 'Felipe IV', 'Carlos III'], a: 0, e: 'Siglo XIV.' },
      { t: 'mc', q: '¿Qué idea central defiende Ortega sobre la caza?', o: ['La pieza debe tener oportunidades', 'Lo importante es el número de piezas', 'La caza debe ser rápida'], a: 0, e: 'Juego limpio.' },
      { t: 'tf', q: 'Velázquez pintó retratos de cazadores para la Torre de la Parada.', a: true, e: 'Hoy en el Prado.' },
      { t: 'mc', q: '¿Qué obra de Delibes ganó el Premio Nacional de Literatura?', o: ['Diario de un cazador', 'Los santos inocentes', 'El camino'], a: 0, e: 'En 1955.' }
    ]
  });
})(window.CAZA);
