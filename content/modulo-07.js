/* CAZA GBZ · Módulo 7 · Tiraderos, armadas, puestos y lectura del monte (contenido completo)
   Base: Ley 4/2026 de Caza y Pesca de la Comunidad de Madrid (arts. 38 y 50, anexo III), Real Federación Española de Caza,
   Fundación Artemisan, Instituto Geográfico Nacional (mapas y PNOA), 112 Comunidad de Madrid y DJV (Alemania).
   Amplía la seguridad del módulo 2 y la biología del módulo 3. */
(function (C) {
  'use strict';
  const BOE_MAD = ['Ley 4/2026 de Caza y Pesca de la Comunidad de Madrid (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-18282'];
  const RFEC = ['Real Federación Española de Caza', 'https://www.fecaza.com/'];
  const ART = ['Fundación Artemisan', 'https://www.fundacionartemisan.com/'];
  const IGN = ['Instituto Geográfico Nacional · Centro de Descargas e Iberpix', 'https://www.ign.es/iberpix/visor/'];
  const PNOA = ['Plan Nacional de Ortofotografía Aérea (PNOA)', 'https://pnoa.ign.es/'];
  const SIGPAC = ['Visor SIGPAC · Ministerio de Agricultura', 'https://sigpac.mapa.gob.es/fega/visor/'];
  const M112 = ['112 Comunidad de Madrid', 'https://www.comunidad.madrid/servicios/asuntos-sociales/112-comunidad-madrid'];
  const DJV = ['DJV · Federación Alemana de Caza', 'https://www.jagdverband.de/'];
  const FACE = ['FACE · Federación de Asociaciones de Caza de la UE', 'https://www.face.eu/'];

  C.content.register({
    id: 'm7', num: 7, status: 'full',
    title: 'Tiraderos, armadas, puestos y lectura del monte',
    short: 'Lectura del monte',
    badge: { name: 'Postor de Ley', desc: 'Lees el monte y sabes juzgar un tiradero y colocar una armada' },
    intro: 'Cómo se mueven las reses por el monte y cómo se colocan los puestos: cortaderos, traviesas, barrancos, aire, entradas y salidas, y la decisión de disparar.',
    lessons: [
      // 1
      {
        id: 'm7-01', t: 'Leer el monte: relieve y vegetación', min: 12, lvl: 1,
        obj: 'Interpretar laderas, umbrías, solanas, collados y vaguadas como caminos de la caza.',
        c: [
          { h: 'El vocabulario del relieve', p: '<ul><li><b>Cuerda</b>: la línea más alta de una sierra o loma.</li><li><b>Collado</b> (o puerto): el punto bajo de una cuerda, por donde es más fácil pasar de un valle a otro.</li><li><b>Vaguada, barranco o arroyo</b>: la línea más baja, por donde corre el agua.</li><li><b>Ladera</b>: la pendiente entre la cuerda y la vaguada.</li><li><b>Solana</b>: la ladera orientada al sur, más seca y con más sol. <b>Umbría</b>: la orientada al norte, más fresca y con monte más espeso.</li></ul>' },
          { h: 'Cómo lo usan las reses', p: '<ul><li>Para pasar de un valle a otro, usan los <b>collados</b>: gastan menos energía y no se exponen en lo alto.</li><li>Las <b>vaguadas</b> les dan agua, sombra y un camino tapado.</li><li>En verano y con calor buscan las <b>umbrías</b>; en invierno, las <b>solanas</b> al sol de la mañana.</li><li>El <b>monte espeso</b> (jaras, coscojas, madroñales) es su encame; los <b>claros</b>, prados y cultivos, su comedero.</li></ul><p>Saber esto es la base para colocar un puesto o planificar un rececho.</p>' }
        ],
        v: [{ k: 'dia', d: 'relieve', cap: 'Relieve del monte y uso por las reses.' }, { k: 'foto', w: 'Sierra_de_Guadarrama', cap: 'La Sierra de Guadarrama: cuerdas, collados y laderas.', alt: 'Paisaje de sierra', fb: 'relieve' }],
        fx: 'En los <b>Alpes</b> los cazadores hablan de «Wechsel» (pasos tradicionales) que las reses usan generación tras generación, casi siempre por collados y vaguadas, como aquí.',
        caso: { s: 'Miras un mapa de tu coto y ves dos laderas: una mira al sur, con jara rala, y otra al norte, con encinar espeso. Es agosto.', q: '¿Dónde esperas encontrar las reses encamadas durante el día?', o: [
          { t: 'En la solana, que tiene más sol.', ok: false, w: 'En agosto la solana es un horno.' },
          { t: 'En la umbría con monte espeso: fresca y tapada.', ok: true, w: 'En verano las reses buscan sombra y frescor.' },
          { t: 'En la cuerda, para vigilar.', ok: false, w: 'Las reses no encaman expuestas en lo alto.' }] },
        ex: [
          { t: 'match', q: 'Empareja cada término con su definición.', p: [['Collado', 'Punto bajo de una cuerda'], ['Umbría', 'Ladera orientada al norte'], ['Solana', 'Ladera orientada al sur'], ['Vaguada', 'Línea por donde corre el agua']], e: 'El vocabulario básico del monte.' },
          { t: 'mc', q: '¿Por dónde suelen cruzar las reses de un valle a otro?', o: ['Por los collados', 'Por lo más alto de los cerros', 'Por las carreteras'], a: 0, e: 'Es el paso más fácil y tapado.' },
          { t: 'tf', q: 'En invierno las reses aprovechan las solanas al sol de la mañana.', a: true, e: 'Buscan calor.' },
          { t: 'mc', q: '¿Qué ofrecen las vaguadas a la caza?', o: ['Agua, sombra y un camino tapado', 'Solo peligro', 'Nada'], a: 0, e: 'Son pasos y refugios.' },
          { t: 'mc', q: '¿Dónde comen las reses al amanecer y al atardecer?', o: ['En claros, prados y cultivos', 'En el monte más espeso', 'En las cuerdas peladas'], a: 0, e: 'Comen en lo abierto y encaman en lo cerrado.' },
          { t: 'open', q: 'Piensa en un monte que conozcas: ¿dónde están sus collados, umbrías y vaguadas?' }
        ],
        r: ['Cuerda, collado, vaguada, ladera, solana y umbría: el vocabulario del monte.', 'Las reses cruzan por collados y vaguadas.', 'Encaman en lo espeso (umbrías en verano) y comen en lo abierto.'],
        src: [RFEC, ART, IGN]
      },
      // 2
      {
        id: 'm7-02', t: 'Querencias, pasos y encames', min: 12, lvl: 2,
        obj: 'Localizar dónde descansan y por dónde se mueven las reses según la época.',
        c: [
          { h: 'Las querencias', p: '<p>La <b>querencia</b> es el lugar al que una res vuelve una y otra vez porque le da lo que necesita: comida, agua, refugio o tranquilidad. Las reses son animales de <b>costumbres</b>: siguen los mismos <b>pasos</b> (veredas marcadas en el suelo, roturas en las alambradas) entre el encame y el comedero.</p>' },
          { h: 'Lo que cambia con la época', p: '<ul><li><b>Otoño</b>: bellota en encinares y alcornocales; el ciervo, en la <b>berrea</b>, ocupa sus territorios.</li><li><b>Invierno</b>: solanas, sembrados y los comederos que haya en el coto.</li><li><b>Primavera</b>: brotes tiernos en prados y cultivos.</li><li><b>Verano</b>: <b>agua</b> y sombra; los bebederos y las bañas del jabalí se vuelven decisivos.</li></ul>' },
          { h: 'Cómo encontrarlas', p: '<p>Busca rastros recientes (módulo 3): huellas frescas, excrementos, hozaduras, pelos en las alambradas, encames con la hierba aplastada. Una <b>cámara de fototrampeo</b> en un paso te dice qué pasa, a qué hora y con qué frecuencia.</p>' }
        ],
        v: [{ k: 'dia', d: 'huellas', cap: 'Las huellas en los pasos te dicen qué especie los usa.' }, { k: 'foto', w: 'Quercus_ilex', cap: 'El encinar y su bellota, gran querencia de otoño.', alt: 'Encina', fb: 'relieve' }],
        fx: 'En <b>Escandinavia</b> los alces tienen rutas migratorias estacionales entre el bosque de verano y los valles de invierno, y las batidas se organizan en función de ellas.',
        caso: { s: 'En septiembre, preparas un aguardo de jabalí. Hay un maizal, un arroyo con bañas y un encinar sin bellota todavía.', q: '¿Dónde pones el aguardo?', o: [
          { t: 'En el encinar.', ok: false, w: 'Sin bellota no es querencia todavía.' },
          { t: 'Cerca de las bañas o del paso entre el arroyo y el maizal, con el aire a favor.', ok: true, w: 'En verano y principios de otoño, agua y cultivo mandan.' },
          { t: 'En medio del maizal.', ok: false, w: 'Sin visibilidad ni fondo, y con mucho riesgo de no identificar.' }] },
        ex: [
          { t: 'mc', q: '¿Qué es una querencia?', o: ['Un lugar al que la res vuelve porque le da lo que necesita', 'Un tipo de armada', 'Una enfermedad'], a: 0, e: 'Comida, agua, refugio o tranquilidad.' },
          { t: 'match', q: 'Empareja la época con su gran querencia.', p: [['Otoño', 'Bellota'], ['Verano', 'Agua y sombra'], ['Primavera', 'Brotes tiernos']], e: 'Cambia con el año.' },
          { t: 'tf', q: 'Las reses suelen usar los mismos pasos entre el encame y el comedero.', a: true, e: 'Son animales de costumbres.' },
          { t: 'mc', q: '¿Qué herramienta te dice qué especie pasa por un paso y a qué hora?', o: ['Una cámara de fototrampeo', 'El telémetro', 'La emisora'], a: 0, e: 'Muy útil para preparar puestos.' },
          { t: 'mc', q: '¿Qué indica un pelo enganchado en una alambrada?', o: ['Un paso habitual', 'Que no hay caza', 'Nada'], a: 0, e: 'Las reses cruzan por el mismo sitio.' },
          { t: 'open', q: 'Diseña un pequeño plan de fototrampeo: dónde pondrías dos cámaras y por qué.' }
        ],
        r: ['La querencia es el lugar al que la res vuelve; los pasos la unen con el encame.', 'Otoño, bellota; invierno, solanas; primavera, brotes; verano, agua.', 'Rastros recientes y fototrampeo te dicen dónde y cuándo.'],
        src: [ART, RFEC]
      },
      // 3
      {
        id: 'm7-03', t: 'El aire y las térmicas', min: 12, lvl: 2,
        obj: 'Prever el viento y las corrientes térmicas para colocar puestos y recechar.',
        c: [
          { h: 'El olfato manda', p: '<p>El olfato es el sentido más fino del ciervo y del jabalí. Si tu olor les llega, se van, aunque no te hayan visto. Por eso el <b>aire</b> decide dónde se coloca un puesto y por dónde se rececha: siempre <b>de la res hacia ti</b>.</p>' },
          { h: 'Viento general y térmicas', p: '<ul><li>El <b>viento general</b> viene del tiempo (borrascas, anticiclones) y lo da el parte meteorológico.</li><li>Las <b>térmicas</b> son corrientes locales que dependen del sol: por la <b>mañana</b>, al calentarse el suelo, el aire <b>sube</b> por las laderas; al <b>atardecer y de noche</b>, al enfriarse, <b>baja</b> hacia las vaguadas.</li><li>En los <b>barrancos</b> y collados el aire se encauza y a veces «revoca» (gira) de forma imprevisible.</li></ul>' },
          { h: 'Cómo leerlo', p: '<p>Usa un frasco de <b>talco</b>, polvo de ceniza o una pluma atada a un hilo. Compruébalo a menudo, sobre todo en los cambios de hora (la térmica se invierte a media mañana y al caer la tarde). En montería, el organizador tiene en cuenta el viento para decidir por dónde se suelta y dónde se ponen las armadas.</p>' }
        ],
        v: [{ k: 'dia', d: 'termicas', cap: 'Las térmicas suben por la mañana y bajan por la tarde.' }, { k: 'dia', d: 'rececho-aprox', cap: 'Con el aire de cara.' }],
        fx: 'En <b>Escocia</b> los stalkers dicen que «el viento es el que caza»: un rececho de horas se abandona en cuanto el aire cambia.',
        caso: { s: 'Has elegido un aguardo de tarde en la parte alta de una ladera, encima de un paso del barranco. Al caer el sol notas el aire frío en la nuca, bajando.', q: '¿Qué pasa y qué haces?', o: [
          { t: 'No pasa nada; el jabalí vendrá igual.', ok: false, w: 'Tu olor baja hacia el paso.' },
          { t: 'La térmica ha empezado a bajar y lleva mi olor al paso: la próxima vez me pongo más abajo o a un lado, con el aire de cara.', ok: true, w: 'Prevé la térmica de la hora a la que cazas.' },
          { t: 'Me echo colonia para tapar el olor.', ok: false, w: 'Las fragancias también delatan.' }] },
        ex: [
          { t: 'tf', q: 'Por la mañana, al calentarse el suelo, el aire sube por las laderas.', a: true, e: 'Térmica ascendente.' },
          { t: 'mc', q: '¿Hacia dónde baja el aire al atardecer?', o: ['Hacia las vaguadas', 'Hacia las cuerdas', 'No se mueve'], a: 0, e: 'Al enfriarse.' },
          { t: 'mc', q: '¿Cómo compruebas el aire en el campo?', o: ['Con talco o una pluma en un hilo', 'Con el telémetro', 'Por el ruido'], a: 0, e: 'Y a menudo.' },
          { t: 'mc', q: '¿Dónde es más imprevisible el aire?', o: ['En barrancos y collados', 'En el llano', 'En el coche'], a: 0, e: 'Se encauza y revoca.' },
          { t: 'tf', q: 'El aire debe ir de ti hacia la res.', a: false, e: 'Al revés: de la res hacia ti.' },
          { t: 'open', q: 'Anota cómo cambiaría tu puesto en una misma ladera entre un aguardo de mañana y uno de tarde.' }
        ],
        r: ['El aire debe ir de la res hacia ti: el olfato manda.', 'Térmicas: suben por la mañana, bajan al atardecer y de noche.', 'Compruébalo a menudo; en barrancos el aire revoca.'],
        src: [ART, RFEC]
      },
      // 4
      {
        id: 'm7-04', t: 'Tipos de armadas: cierre, traviesa, sopié y cuerda', min: 13, lvl: 2,
        obj: 'Conocer las armadas de una montería y su función en el plan de la mancha.',
        c: [
          { h: 'Qué es una armada', p: '<p>Una <b>armada</b> es un grupo de puestos que coloca un mismo postor siguiendo una línea del terreno. Varias armadas <b>rodean</b> la mancha para que las reses que mueven las rehalas encuentren un puesto al intentar salir.</p>' },
          { h: 'Los tipos', p: '<ul><li><b>Cierre</b>: cierra la mancha por donde las reses intentarán escapar, normalmente lejos de la suelta, en la <b>cuerda</b> y en los <b>collados</b>. Suele ser la de más tiro.</li><li><b>Traviesa</b>: cruza la mancha o la corta por dentro, por una vaguada o un cortadero, para frenar a las reses que van de un lado a otro.</li><li><b>Sopié</b>: al <b>pie</b> de la ladera, en el río, el camino o el arroyo.</li><li><b>Cuerda</b>: a lo largo de la cuerda, por arriba.</li><li><b>Puestos de suelta o atrás</b>: algunos puestos acompañan a las rehalas en la zona por donde entran.</li></ul>' },
          { h: 'Cómo se diseña', p: '<p>El organizador estudia el mapa, las querencias, el <b>viento</b> y los pasos. Se colocan primero las armadas más lejanas (cierres), en silencio, antes de la suelta. Recuerda: en Madrid está prohibido cazar en <b>retranca</b>, a menos de <b>500 m</b> de la línea de puestos en las cacerías colectivas de caza mayor (art. 50).</p>' }
        ],
        v: [{ k: 'dia', d: 'armadas', cap: 'Tipos de armadas en planta.' }, { k: '3d', s: 'armada' }],
        fx: 'En <b>Portugal</b> las «portas» de la montaria se organizan igual, en «armadas» y «portas de batida», con un vocabulario casi idéntico.',
        caso: { s: 'Te sortean un puesto en la armada de cierre, en un collado. El postor te deja a las 9:00 y la suelta es a las 10:30.', q: '¿Qué haces mientras tanto?', o: [
          { t: 'Hablar por teléfono y fumar para pasar el rato.', ok: false, w: 'Las reses ya se mueven al oír a las armadas: el silencio empieza al llegar.' },
          { t: 'Me instalo en silencio, marco mi sector y vigilo: en el cierre las reses pueden salir antes de la suelta.', ok: true, w: 'El cierre se coloca primero y a veces tira antes que nadie.' },
          { t: 'Me acerco a ver al vecino.', ok: false, w: 'No se abandona el puesto.' }] },
        ex: [
          { t: 'match', q: 'Empareja cada armada con su lugar.', p: [['Cierre', 'Cuerda y collados de salida'], ['Traviesa', 'Cruza la mancha por dentro'], ['Sopié', 'Al pie de la ladera, en el río o el camino']], e: 'Cada una tiene su función.' },
          { t: 'mc', q: '¿Qué armadas se colocan primero?', o: ['Las más lejanas, los cierres', 'Las de la suelta', 'Da igual'], a: 0, e: 'Antes de que se muevan las reses.' },
          { t: 'num', q: '¿A menos de cuántos metros de la línea de puestos está prohibido cazar en retranca en las colectivas de caza mayor en Madrid?', a: 500, tol: 0, u: 'm', e: 'Art. 50 de la Ley 4/2026.' },
          { t: 'tf', q: 'El viento influye en el diseño de las armadas.', a: true, e: 'Decide por dónde se suelta y dónde se cierra.' },
          { t: 'mc', q: '¿Qué es una armada?', o: ['Un grupo de puestos que coloca un postor siguiendo una línea del terreno', 'Un tipo de rifle', 'Una rehala'], a: 0, e: 'Rodean la mancha.' },
          { t: 'open', q: 'Dibuja en un papel una mancha imaginaria y sitúa un cierre, dos traviesas y un sopié.' }
        ],
        r: ['La armada es un grupo de puestos que sigue una línea del terreno.', 'Cierre (cuerda y collados), traviesas (por dentro) y sopié (al pie).', 'Los cierres se colocan primero y en silencio; la retranca está prohibida.'],
        src: [RFEC, BOE_MAD]
      },
      // 5
      {
        id: 'm7-05', t: 'El cortadero', min: 11, lvl: 2,
        obj: 'Entender cómo se abre y se usa un cortadero, y su seguridad.',
        c: [
          { h: 'Qué es', p: '<p>Un <b>cortadero</b> es una franja abierta en el monte (de unos 10 a 30 m de ancho) que se desbroza para colocar puestos y ver cruzar a las reses. También sirve como <b>cortafuegos</b> y como camino. Abrirlo o desbrozarlo puede necesitar <b>autorización forestal</b>, según el terreno.</p>' },
          { h: 'Cómo se tira', p: '<ul><li>Los puestos se colocan en el <b>borde</b>, a lo largo de la franja.</li><li>La res sale del monte y cruza el cortadero en pocos segundos: hay que estar <b>preparado</b> y haber pensado el tiro.</li><li>Se tira <b>a res pasada</b>, cuando ya ha entrado o cruzado, <b>nunca a lo largo</b> del cortadero, donde están los otros puestos.</li><li>Aplica la <b>regla de los 30°</b> respecto a la línea que te une con los vecinos (módulo 2).</li></ul>' },
          { h: 'Sus riesgos', p: '<p>En un cortadero recto se ve muy lejos: es tentador tirar a lo largo. Las balas de rifle alcanzan varios kilómetros, así que <b>nunca</b> se tira por la franja. Si el cortadero hace curva, revisa dónde quedan los vecinos.</p>' }
        ],
        v: [{ k: 'dia', d: 'cortadero', cap: 'Cortadero con puestos.' }, { k: 'dia', d: 'sector-30', cap: 'La regla de los 30°.' }],
        fx: 'En <b>Alemania</b> las «Schneisen» (franjas forestales) cumplen un papel parecido: los puestos de batida se colocan en ellas, muchas veces elevados.',
        caso: { s: 'Estás en un cortadero largo y recto. Un jabalí sale 80 m más allá, en el propio cortadero, y corre por él alejándose de ti.', q: '¿Qué haces?', o: [
          { t: 'Tiro: lo veo perfectamente.', ok: false, w: 'Tirarías a lo largo de la línea de puestos.' },
          { t: 'No tiro: va por el cortadero, donde están los otros puestos.', ok: true, w: 'Nunca se tira a lo largo del cortadero.' },
          { t: 'Tiro alto para asustarlo.', ok: false, w: 'Un disparo al aire puede caer a kilómetros.' }] },
        ex: [
          { t: 'mc', q: '¿Qué ancho suele tener un cortadero?', o: ['10–30 m', '1–2 m', '200 m'], a: 0, e: 'Una franja desbrozada.' },
          { t: 'tf', q: 'En un cortadero se puede tirar a lo largo si la res está lejos.', a: false, e: 'Nunca: ahí están los otros puestos.' },
          { t: 'mc', q: '¿Cuándo se tira en el cortadero?', o: ['A res pasada, cuando ya entra o ha cruzado', 'Antes de que salga del monte', 'Al ruido'], a: 0, e: 'Con la regla de los 30°.' },
          { t: 'mc', q: 'Abrir un cortadero…', o: ['Puede necesitar autorización forestal', 'Es libre siempre', 'Está prohibido siempre'], a: 0, e: 'Depende del terreno.' },
          { t: 'tf', q: 'El cortadero también puede servir como cortafuegos.', a: true, e: 'Tiene varios usos.' },
          { t: 'open', q: '¿Qué harías antes de la suelta para tener claro tu tiro en un cortadero?' }
        ],
        r: ['El cortadero es una franja desbrozada para ver cruzar a las reses.', 'Se tira a res pasada y nunca a lo largo de la franja.', 'Regla de los 30° y atención a las curvas del cortadero.'],
        src: [RFEC, ART]
      },
      // 6
      {
        id: 'm7-06', t: 'Peladeros, claros y barrancos', min: 11, lvl: 2,
        obj: 'Juzgar tiraderos abiertos y cerrados y sus riesgos.',
        c: [
          { h: 'Tiraderos abiertos', p: '<p>Un <b>peladero</b> es una zona sin vegetación (por suelo pobre, piedra o pastoreo); un <b>claro</b>, una zona abierta dentro del monte. Te dan <b>visibilidad</b> y tiempo para identificar, pero:</p><ul><li>La res cruza <b>rápido</b>, a la carrera, y a más distancia.</li><li>Puede haber <b>piedra</b> en el suelo: riesgo de <b>rebote</b>.</li><li>Si el claro está en lo alto, el fondo puede ser el <b>horizonte</b>.</li></ul>' },
          { h: 'Tiraderos cerrados', p: '<p>En el monte espeso el tiro es <b>corto</b> (10–30 m) y apenas ves la res unos segundos. La identificación es más difícil y las ramas pueden <b>desviar</b> la bala. Conviene un visor de pocos aumentos o un punto rojo.</p>' },
          { h: 'Barrancos', p: '<p>En un barranco la res suele ir <b>por el fondo</b> o por la ladera de enfrente. Tienes un <b>fondo de tierra</b> natural (la otra ladera), pero cuidado con los <b>rebotes</b> en las piedras del arroyo y con los puestos de la otra ladera, que pueden estar en tu línea de tiro.</p>' }
        ],
        v: [{ k: 'dia', d: 'rebote', cap: 'Piedra, agua y suelo helado: riesgo de rebote.' }, { k: 'dia', d: 'relieve', cap: 'Barrancos y vaguadas.' }],
        fx: 'En <b>Escocia</b> el stalking se hace en el páramo abierto (open hill), donde el problema no es la visibilidad sino acercarse sin ser visto.',
        caso: { s: 'Tu puesto mira a un barranco. Al otro lado, a 150 m, hay otro puesto en la ladera de enfrente. Un ciervo baja por el fondo del barranco.', q: '¿Qué tienes en cuenta antes de tirar?', o: [
          { t: 'Nada: el ciervo está en el fondo, la bala irá al suelo.', ok: false, w: 'Si fallas o rebota, la bala sube hacia la otra ladera, donde hay un puesto.' },
          { t: 'Que el otro puesto no quede en mi línea de tiro ni de rebote, y que el fondo no sea piedra.', ok: true, w: 'En barrancos manda la geometría de los puestos.' },
          { t: 'Solo la distancia.', ok: false, w: 'La seguridad va primero.' }] },
        ex: [
          { t: 'mc', q: '¿Qué riesgo tiene un peladero con piedra?', o: ['Rebotes', 'Ninguno', 'Que la res no pase'], a: 0, e: 'La piedra desvía la bala.' },
          { t: 'mc', q: '¿Qué óptica conviene en un tiradero cerrado?', o: ['Visor de pocos aumentos o punto rojo', 'Visor de 6–24 aumentos', 'Prismáticos'], a: 0, e: 'Tiros cortos y rápidos.' },
          { t: 'tf', q: 'Las ramas pueden desviar una bala.', a: true, e: 'Busca huecos limpios.' },
          { t: 'mc', q: 'En un barranco, ¿qué es un buen fondo?', o: ['La ladera de tierra de enfrente', 'El arroyo con piedras', 'El cielo'], a: 0, e: 'Si no hay un puesto en ella.' },
          { t: 'match', q: 'Empareja el tiradero con su característica.', p: [['Peladero', 'Mucha visibilidad, tiros a la carrera'], ['Monte espeso', 'Tiros cortos y poca visibilidad'], ['Barranco', 'Fondo natural, ojo a la otra ladera']], e: 'Cada uno tiene su riesgo.' },
          { t: 'open', q: '¿Prefieres un tiradero abierto o uno cerrado? ¿Por qué?' }
        ],
        r: ['Abiertos: visibilidad, pero tiros a la carrera, más distancia y piedra.', 'Cerrados: tiros cortos, poca visibilidad y ramas.', 'Barrancos: fondo natural, ojo a los rebotes y a la otra ladera.'],
        src: [RFEC, ART]
      },
      // 7
      {
        id: 'm7-07', t: 'Cómo juzgar un tiradero', min: 12, lvl: 3,
        obj: 'Valorar visibilidad, distancias, fondos de tierra y vecinos antes de la suelta.',
        c: [
          { h: 'Seis preguntas', p: '<p>En cuanto llegas al puesto, antes de la suelta, haz una revisión rápida:</p><ol><li><b>Visibilidad</b>: ¿por dónde veré llegar a la res y cuánto tiempo?</li><li><b>Distancias</b>: ¿a cuánto está esa mata, esa piedra, ese pino? Mídelo con el telémetro.</li><li><b>Fondo</b>: ¿qué hay detrás de cada zona donde tiraría?</li><li><b>Vecinos</b>: ¿dónde están? ¿Los veo?</li><li><b>Aire</b>: ¿hacia dónde va?</li><li><b>Mi puesto</b>: ¿es firme? ¿Puedo girarme sin ruido?</li></ol>' },
          { h: 'Prepararlo', p: '<p>Quita en silencio las <b>ramitas</b> que te molesten (sin desbrozar). Prepara un <b>apoyo</b>. Ensaya el gesto de encarar hacia las zonas de tiro. Decide <b>de antemano</b> dónde <b>no</b> tirarás: así, cuando llegue la res, solo tendrás que confirmar.</p>' }
        ],
        v: [{ k: 'dia', d: 'juzgar-tiradero', cap: 'Lo que hace bueno o malo un tiradero.' }, { k: '3d', s: 'tiradero' }],
        fx: 'En <b>Alemania</b> muchos puestos de batida llevan una tarjeta con un esquema del sector, las distancias y las zonas prohibidas, que el cazador repasa al llegar.',
        caso: { s: 'Llegas a tu puesto y ves que tu zona de tiro natural es un claro con el horizonte detrás, en lo alto de una loma.', q: '¿Qué haces?', o: [
          { t: 'Tiro igual; las balas caen enseguida.', ok: false, w: 'Una bala de rifle recorre kilómetros detrás del horizonte.' },
          { t: 'Me prohíbo tirar a esa zona y solo tiro donde tenga fondo de tierra.', ok: true, w: 'Decide antes de la suelta dónde no tirarás.' },
          { t: 'Pido al postor otro puesto mejor.', ok: false, w: 'Puede consultarse, pero lo primero es tu disciplina en el puesto que tienes.' }] },
        ex: [
          { t: 'ord', q: 'Ordena una revisión rápida del tiradero.', o: ['Ver por dónde llegará la res', 'Medir distancias de referencia', 'Comprobar los fondos', 'Localizar a los vecinos', 'Mirar el aire'], e: 'Antes de la suelta.' },
          { t: 'tf', q: 'Conviene decidir antes de la suelta dónde no vas a tirar.', a: true, e: 'Así solo confirmas.' },
          { t: 'mc', q: '¿Qué puedes hacer para preparar el puesto?', o: ['Quitar ramitas en silencio y preparar un apoyo', 'Desbrozar con machete', 'Encender una hoguera'], a: 0, e: 'Sin hacer ruido ni dañar el monte.' },
          { t: 'mc', q: '¿Qué fondo es malo?', o: ['El horizonte', 'Un talud de tierra', 'Una ladera'], a: 0, e: 'No para la bala.' },
          { t: 'num', q: 'Con el telémetro mides 45 m hasta una encina y 90 m hasta una piedra. Si la res pasa justo a medio camino entre ambas, ¿a cuántos metros está? (valor aproximado)', a: 67.5, tol: 3, u: 'm', e: '(45 + 90) ÷ 2 ≈ 67 m.' },
          { t: 'open', q: 'Haz tu lista personal de comprobación al llegar a un puesto.' }
        ],
        r: ['Seis preguntas: visibilidad, distancias, fondo, vecinos, aire y puesto.', 'Mide referencias con el telémetro.', 'Decide de antemano dónde no tirarás.'],
        src: [RFEC, ART]
      },
      // 8
      {
        id: 'm7-08', t: 'Marcar el sector de tiro', min: 11, lvl: 2,
        obj: 'Fijar referencias físicas de los límites de tiro y la regla de los 30°.',
        c: [
          { h: 'Por qué marcarlo', p: '<p>Con la res delante, la adrenalina hace que el cazador «siga» al animal con el arma y entre en zonas peligrosas sin darse cuenta. Por eso el sector se marca <b>antes</b>, con <b>referencias físicas</b> que se vean sin pensar.</p>' },
          { h: 'Cómo se hace', p: '<ol><li>Con el postor, localiza a tus <b>vecinos</b> de izquierda y derecha.</li><li>Imagina la <b>línea</b> que os une.</li><li>Abre <b>30°</b> desde esa línea a cada lado: ese ángulo es <b>prohibido</b> (módulo 2).</li><li>Marca los límites con algo visible: una <b>piedra</b>, una <b>rama</b> clavada, un tronco, una cinta si la organización lo permite.</li><li>Comprueba que dentro del sector hay <b>fondo</b>.</li></ol>' },
          { h: 'Si no ves a tus vecinos', p: '<p>Pregunta al postor dónde quedan y márcalo igual. Si llevas emisora, confirma con ellos. Nunca supongas que «estará lejos».</p>' }
        ],
        v: [{ k: 'dia', d: 'marcar-sector', cap: 'Marcar el sector paso a paso.' }, { k: 'dia', d: 'sector-30', cap: 'La regla de los 30°.' }],
        fx: 'En <b>Suecia</b> y <b>Noruega</b> los puestos de batida del alce se marcan con estacas de colores que indican los límites del sector de tiro.',
        caso: { s: 'Has marcado tus límites con dos piedras. Entra un jabalí y lo sigues con el rifle; está a punto de cruzar tu piedra de la derecha.', q: '¿Qué haces?', o: [
          { t: 'Aprovecho y tiro justo al cruzar, que es un buen tiro.', ok: false, w: 'Al pasar la marca, entras en el ángulo prohibido.' },
          { t: 'Si cruza la marca, bajo el arma y lo dejo ir.', ok: true, w: 'La marca existe para no cruzarla con el cañón.' },
          { t: 'Muevo la piedra un poco.', ok: false, w: 'El ángulo depende del vecino, no de la piedra.' }] },
        ex: [
          { t: 'ord', q: 'Ordena cómo marcar el sector.', o: ['Localizar a los vecinos', 'Trazar la línea que os une', 'Abrir 30° a cada lado', 'Poner referencias físicas', 'Comprobar el fondo'], e: 'Antes de la suelta.' },
          { t: 'num', q: '¿Cuántos grados de ángulo prohibido hay a cada lado de la línea con los vecinos?', a: 30, tol: 0, u: '°', e: 'Regla de los 30°.' },
          { t: 'tf', q: 'Si no ves a tu vecino, puedes suponer que está lejos.', a: false, e: 'Pregunta al postor y márcalo igual.' },
          { t: 'mc', q: '¿Por qué se marca el sector con referencias físicas?', o: ['Porque con la res delante se «sigue» al animal sin pensar', 'Por estética', 'Porque lo exige el seguro'], a: 0, e: 'La adrenalina engaña.' },
          { t: 'mc', q: '¿Qué usas como referencia?', o: ['Piedras, ramas o troncos visibles', 'El sol', 'El ruido de los perros'], a: 0, e: 'Algo que veas sin pensar.' },
          { t: 'open', q: '¿Cómo practicarías el gesto de bajar el arma al llegar a la marca?' }
        ],
        r: ['El sector se marca antes de la suelta con referencias físicas.', 'Vecinos, línea, 30° a cada lado, marcas y fondo.', 'Si la res cruza la marca, se baja el arma.'],
        src: [RFEC, BOE_MAD]
      },
      // 9
      {
        id: 'm7-09', t: 'Entradas y salidas de la res', min: 12, lvl: 3,
        obj: 'Prever por dónde llegará la res y dónde estará el mejor tiro.',
        c: [
          { h: 'Por dónde entra', p: '<p>La res que mueven los perros busca <b>escapar por lo tapado</b>: vaguadas, regueros de monte, pasos conocidos y collados. Rara vez cruza un claro si tiene una alternativa cubierta. Mira tu tiradero y busca esas <b>entradas</b>: ahí la verás primero.</p>' },
          { h: 'Dónde estará el mejor tiro', p: '<ul><li>No en la entrada, donde llega <b>de frente</b> (tiro peligroso para los vecinos y malo para la res).</li><li>Sino un poco después, cuando ya ha <b>pasado</b>, de <b>través</b> o algo alejándose, en un hueco con <b>fondo</b>.</li><li>Prepara mentalmente ese punto y el gesto para llegar a él.</li></ul>' },
          { h: 'Leer a la res', p: '<p>Una res que viene <b>despacio</b>, «al paso», se puede parar con un silbido corto y tirar parada. Una que viene <b>a la carrera</b> exige adelantar el tiro (módulo 4) o, si no hay tiro claro, <b>dejarla ir</b>. Un venado que llega con <b>la cabeza baja</b> y las orejas atrás va muy acosado y no se parará.</p>' }
        ],
        v: [{ k: 'dia', d: 'entradas-salidas', cap: 'Entrada por la vaguada y mejor tiro ya pasada.' }, { k: '3d', s: 'tiradero' }],
        fx: 'En la <b>Drückjagd</b> alemana se usan perros de corto alcance para que las reses lleguen <b>despacio</b>, precisamente para que los tiradores puedan tirar a animales parados o al paso.',
        caso: { s: 'Ves venir una cierva al paso por la vaguada, hacia ti. Va a pasar a 30 m, de través, delante de un talud.', q: '¿Qué haces?', o: [
          { t: 'Le tiro ahora, de frente, antes de que me vea.', ok: false, w: 'El tiro de frente es peligroso y malo para la res.' },
          { t: 'Espero a que pase de través delante del talud y, si se para o va al paso, tiro allí (si su caza está autorizada).', ok: true, w: 'Anticipas el punto con mejor tiro y fondo.' },
          { t: 'Grito para que se pare.', ok: false, w: 'Un grito la espanta; como mucho, un silbido corto.' }] },
        ex: [
          { t: 'mc', q: '¿Por dónde escapa la res acosada?', o: ['Por lo tapado: vaguadas, pasos y collados', 'Por el centro del claro', 'Por la carretera'], a: 0, e: 'Busca cobertura.' },
          { t: 'mc', q: '¿Dónde está el mejor tiro?', o: ['Ya pasada, de través, con fondo', 'En la entrada, de frente', 'A la carrera y lejos'], a: 0, e: 'Seguro y eficaz.' },
          { t: 'tf', q: 'Un silbido corto puede parar a una res que viene al paso.', a: true, e: 'A veces da un tiro parado.' },
          { t: 'mc', q: 'Un venado llega con la cabeza baja y las orejas atrás. ¿Qué indica?', o: ['Que va muy acosado y no se parará', 'Que está tranquilo', 'Que está herido'], a: 0, e: 'Prepárate para tiro a la carrera o renuncia.' },
          { t: 'tf', q: 'Tirar de frente a una res que llega es el tiro más seguro.', a: false, e: 'Suele apuntar a la línea de puestos.' },
          { t: 'open', q: 'En tu último puesto (real o imaginado), ¿dónde estaba la entrada y dónde el mejor tiro?' }
        ],
        r: ['La res entra por lo tapado: vaguadas, pasos y collados.', 'El mejor tiro es ya pasada, de través y con fondo.', 'Lee su ritmo: al paso se puede parar; acosada, renuncia si no hay tiro claro.'],
        src: [RFEC, DJV]
      },
      // 10
      {
        id: 'm7-10', t: 'Colocar puestos: el oficio del postor', min: 12, lvl: 3,
        obj: 'Conocer los criterios de colocación de puestos seguros y eficaces.',
        c: [
          { h: 'El postor', p: '<p>El <b>postor</b> es quien conoce el monte, diseña con el organizador la armada y coloca a cada montero. Es un oficio de <b>experiencia</b>: de su trabajo dependen la seguridad y el éxito de la montería.</p>' },
          { h: 'Criterios de un buen puesto', p: '<ul><li><b>Seguro</b>: con fondo, sin vecinos en la línea de tiro y con el ángulo prohibido claro.</li><li><b>Visibilidad</b> suficiente para identificar, pero <b>tapado</b> para que la res no vea al montero.</li><li><b>Distancia</b> entre puestos adecuada al terreno: más separados en lo abierto, nunca tan juntos que los sectores se crucen.</li><li><b>Aire</b> favorable respecto a la entrada.</li><li><b>Acceso</b> silencioso y, si hace falta, numerado y señalizado.</li></ul>' },
          { h: 'Al colocar al montero', p: '<p>El postor le indica sus <b>vecinos</b>, su <b>sector</b> y las zonas prohibidas, la hora de inicio y final, y las señales. Un buen postor <b>no deja</b> a nadie en un puesto que no ha explicado.</p>' }
        ],
        v: [{ k: 'dia', d: 'armadas', cap: 'El postor coloca cada armada.' }, { k: '3d', s: 'armada' }],
        fx: 'En <b>Alemania</b> el organizador de la batida (Jagdleiter) entrega a cada tirador un plano con su puesto numerado y las zonas de tiro prohibidas.',
        caso: { s: 'Eres el postor. Al colocar un puesto ves que su única zona de tiro despejada apunta al puesto vecino, a 120 m.', q: '¿Qué haces?', o: [
          { t: 'Lo dejo y le digo al montero que tenga cuidado.', ok: false, w: 'Un puesto mal diseñado es un accidente esperando.' },
          { t: 'Muevo el puesto o anulo esa zona de tiro, y explico al montero dónde puede y dónde no puede tirar.', ok: true, w: 'El postor es responsable de la seguridad de su armada.' },
          { t: 'Pongo dos monteros juntos.', ok: false, w: 'No arregla el problema.' }] },
        ex: [
          { t: 'mc', q: '¿Qué es lo primero que debe cumplir un puesto?', o: ['Ser seguro', 'Tener mucho tiro', 'Estar cerca del coche'], a: 0, e: 'Seguridad ante todo.' },
          { t: 'tf', q: 'El puesto debe permitir identificar la res pero tapar al montero.', a: true, e: 'Visibilidad y cobertura.' },
          { t: 'mc', q: '¿Qué indica el postor al montero?', o: ['Vecinos, sector, zonas prohibidas, horarios y señales', 'Solo la hora de la comida', 'Nada'], a: 0, e: 'Nadie se queda sin explicación.' },
          { t: 'mc', q: '¿Cómo se ajusta la distancia entre puestos?', o: ['Al terreno: más separados en lo abierto', 'Siempre 50 m', 'Lo más juntos posible'], a: 0, e: 'Que los sectores no se crucen.' },
          { t: 'tf', q: 'El postor puede dejar un montero sin explicarle el puesto si tiene experiencia.', a: false, e: 'Siempre se explica.' },
          { t: 'open', q: '¿Qué cualidades crees que necesita un buen postor?' }
        ],
        r: ['El postor diseña y coloca las armadas: un oficio de experiencia.', 'Puesto seguro, con visibilidad, tapado, separado y con aire favorable.', 'Siempre explica vecinos, sector, zonas prohibidas y señales.'],
        src: [RFEC, ART]
      },
      // 11
      {
        id: 'm7-11', t: 'El puesto en aguardo', min: 11, lvl: 2,
        obj: 'Elegir árbol, piedra o puesto elevado, y la luz y el aire en la espera.',
        c: [
          { h: 'Tipos de puesto', p: '<ul><li><b>A ras de suelo</b>: detrás de una piedra, un tronco o un escondite de ramas. Fácil de montar, pero tu olor queda a la altura de la res y el fondo hay que buscarlo.</li><li><b>En un árbol</b> o <b>puesto elevado</b> (3–4 m): tu olor se dispersa por encima, ves mejor y el tiro es <b>hacia abajo</b>, con el propio suelo como fondo. Debe ser <b>seguro</b>: escalera firme, arnés si es un árbol, y revisado.</li><li><b>Caseta</b> o puesto cerrado: tapa los movimientos y el frío en las esperas largas.</li></ul>' },
          { h: 'Luz y aire', p: '<ul><li>Ponte con la <b>luna</b> o la última luz <b>detrás de la res</b>, no de cara a ti.</li><li>Elige el lado del paso con el <b>aire de cara</b> según la térmica de la hora (lección 3).</li><li>Llega <b>pronto</b> y en silencio; no pises el paso ni toques las ramas por donde vendrá.</li></ul>' }
        ],
        v: [{ k: 'dia', d: 'hochsitz', cap: 'Puesto elevado y fondo natural.' }, { k: 'dia', d: 'termicas', cap: 'La térmica de la hora decide el lado del paso.' }],
        fx: 'En <b>Centroeuropa</b> casi todos los cotos tienen puestos elevados fijos (Hochsitz) y casetas (Kanzel) revisados cada año: es parte de la gestión del coto.',
        caso: { s: 'Quieres hacer un aguardo de jabalí en un paso junto a un sembrado llano, sin taludes. Tienes una encina cerca.', q: '¿Dónde te pones?', o: [
          { t: 'En el suelo, en medio del sembrado.', ok: false, w: 'Sin fondo: la bala puede seguir lejos.' },
          { t: 'Arriba, en un puesto seguro en la encina, para tirar hacia abajo con el suelo como fondo y con el aire a favor.', ok: true, w: 'En terreno llano, la altura te da el fondo.' },
          { t: 'Detrás de un coche.', ok: false, w: 'Ni seguro ni legal cazar desde vehículos.' }] },
        ex: [
          { t: 'mc', q: '¿Qué ventaja tiene un puesto elevado?', o: ['El tiro hacia abajo tiene el suelo como fondo', 'Se oye mejor', 'No necesita licencia'], a: 0, e: 'Además, el olor se dispersa por encima.' },
          { t: 'tf', q: 'Un puesto en árbol debe ser seguro, con escalera firme y arnés si hace falta.', a: true, e: 'Las caídas son un accidente frecuente.' },
          { t: 'mc', q: '¿Dónde debe estar la luna en un aguardo?', o: ['Detrás de la res', 'De cara a ti', 'Da igual'], a: 0, e: 'Para verla recortada.' },
          { t: 'mc', q: '¿Qué no debes hacer al llegar al aguardo?', o: ['Pisar el paso por donde vendrá la res', 'Llegar pronto', 'Comprobar el aire'], a: 0, e: 'Dejas olor.' },
          { t: 'match', q: 'Empareja el puesto con su ventaja.', p: [['A ras de suelo', 'Fácil de montar'], ['Elevado', 'Fondo natural y mejor visión'], ['Caseta', 'Tapa movimientos y frío']], e: 'Cada uno tiene su uso.' },
          { t: 'open', q: '¿Cómo montarías un aguardo seguro en un terreno llano?' }
        ],
        r: ['Ras de suelo, elevado o caseta: cada uno con su ventaja.', 'El puesto elevado da fondo natural; debe ser seguro.', 'Luna detrás de la res, aire de cara y llegar pronto sin pisar el paso.'],
        src: [ART, DJV]
      },
      // 12
      {
        id: 'm7-12', t: 'Decidir el disparo', min: 12, lvl: 3,
        obj: 'Integrar identificación, sector, fondo, distancia y ángulo en una decisión en segundos.',
        c: [
          { h: 'Cinco síes', p: '<p>Todo lo del módulo se resume en cinco preguntas que deben tener un <b>sí</b> antes de disparar:</p><ol><li>¿Es la <b>especie</b>, el <b>sexo</b> y la <b>edad</b> que se puede tirar en esta cacería?</li><li>¿Está dentro de mi <b>sector</b>?</li><li>¿Hay un <b>fondo seguro</b> detrás?</li><li>¿Está a una <b>distancia</b> que domino?</li><li>¿Su <b>postura</b> permite un tiro limpio a la zona vital?</li></ol><p>Basta un <b>no</b> para no disparar.</p>' },
          { h: 'Entrenar la decisión', p: '<p>Se decide en dos o tres segundos. Por eso hay que llevar <b>pensado</b> el tiradero (lección 7), el sector <b>marcado</b> (lección 8) y practicar en la <b>galería</b> o con el jabalí corredor. Con la práctica, las cinco preguntas se hacen solas.</p>' },
          { h: 'La renuncia', p: '<p>Dejar pasar una res sin disparar no es un fracaso: es <b>cazar bien</b>. Los accidentes y las reses heridas vienen casi siempre de un «seguro que sí».</p>' }
        ],
        v: [{ k: 'dia', d: 'decision', cap: 'Cinco síes antes de disparar.' }, { k: '3d', s: 'anatomia' }],
        fx: 'En <b>Alemania</b> se usa la regla «Ansprechen» (identificar y valorar) antes de cada disparo: sin «Ansprechen» completo, no hay tiro.',
        caso: { s: 'En una montería donde solo se pueden tirar venados de más de 8 puntas, entra un venado a 40 m, de través, en tu sector y con talud detrás. No consigues contarle las puntas.', q: '¿Qué haces?', o: [
          { t: 'Tiro: tiene buena cuerna.', ok: false, w: 'Falla el primer «sí»: no sabes si se puede tirar.' },
          { t: 'No tiro: no he podido confirmar que cumpla la norma de la cacería.', ok: true, w: 'Basta un no para no disparar.' },
          { t: 'Tiro y luego lo explico.', ok: false, w: 'Tirar una res no permitida tiene sanción en la cacería y es mala gestión.' }] },
        ex: [
          { t: 'ord', q: 'Ordena las cinco preguntas antes de disparar.', o: ['¿Especie, sexo y edad permitidos?', '¿En mi sector?', '¿Fondo seguro?', '¿Distancia que domino?', '¿Postura para un tiro limpio?'], e: 'Cinco síes.' },
          { t: 'tf', q: 'Si cuatro de las cinco preguntas tienen un sí, se puede disparar.', a: false, e: 'Basta un no para no disparar.' },
          { t: 'mc', q: '¿Cuánto tiempo suele haber para decidir?', o: ['Dos o tres segundos', 'Un minuto', 'Diez minutos'], a: 0, e: 'Por eso hay que llevarlo pensado.' },
          { t: 'mc', q: '¿Dónde se entrena la decisión de disparar?', o: ['En la galería o con el jabalí corredor', 'Solo en el monte', 'No se entrena'], a: 0, e: 'La práctica la automatiza.' },
          { t: 'tf', q: 'Dejar pasar una res por no tener tiro claro es cazar bien.', a: true, e: 'La renuncia es parte de la caza.' },
          { t: 'open', q: 'Recuerda (o imagina) un lance en el que no disparaste. ¿Cuál de las cinco preguntas tuvo un no?' }
        ],
        r: ['Cinco síes: especie/sexo/edad, sector, fondo, distancia y postura.', 'Basta un no para no disparar.', 'La decisión se entrena y la renuncia es cazar bien.'],
        src: [RFEC, ART, DJV]
      },
      // 13
      {
        id: 'm7-13', t: 'Rastros en el monte tras la montería', min: 12, lvl: 3,
        obj: 'Seguir rastros, cobrar piezas y organizar la búsqueda.',
        c: [
          { h: 'Antes de moverse', p: '<p>Al terminar la montería, <b>descarga</b> y espera a que te recojan. Informa al postor o al organizador de cada disparo: <b>dónde</b> estaba la res, <b>reacción</b> al tiro (si cojeó, se encogió, salió de estampida) y <b>dirección</b> de huida. Así se organiza el cobro.</p>' },
          { h: 'El cobro', p: '<ul><li>Se va primero al <b>anschuss</b> (lugar del impacto) y se buscan señales: pelo, sangre, hueso.</li><li>Si la res no está a la vista, se avisa al <b>perro de sangre</b> y a su conductor. No se pisa el rastro.</li><li>La búsqueda se hace <b>descargado</b> o con el arma solo en manos del conductor o de quien él indique, para el remate.</li><li>Una res herida que no se cobra es una pérdida ética y de gestión.</li></ul>' },
          { h: 'La junta de carnes', p: '<p>Las piezas cobradas se llevan a la <b>junta de carnes</b>, donde se identifican, se pasan al control <b>veterinario</b> (triquina en el jabalí) y se reparten según las normas de la cacería.</p>' }
        ],
        v: [{ k: 'dia', d: 'tras-disparo', cap: 'Qué hacer después del disparo.' }, { k: 'foto', w: 'Sus_scrofa', cap: 'Jabalí: cobrar cada res herida es una obligación ética.', alt: 'Jabalí', fb: 'tras-disparo' }],
        fx: 'En <b>Alemania</b> el perro de sangre (Schweißhund, como el Hannover o el Bávaro) es obligatorio en muchas batidas, y su conductor tiene preferencia para buscar al día siguiente.',
        caso: { s: 'Al final de la montería, tu vecino te dice que va a seguir él solo el rastro de un jabalí herido, con el rifle cargado.', q: '¿Qué le dices?', o: [
          { t: 'Que vaya rápido antes de que se haga de noche.', ok: false, w: 'Solo y cargado, entre puestos y perros, es peligroso.' },
          { t: 'Que avise al organizador y al perro de sangre, y que no pise el rastro.', ok: true, w: 'El cobro se organiza, no se improvisa.' },
          { t: 'Que lo deje: un jabalí más o menos da igual.', ok: false, w: 'Hay que cobrar la res herida.' }] },
        ex: [
          { t: 'mc', q: '¿Qué informas al organizador tras un disparo?', o: ['Dónde, reacción al tiro y dirección de huida', 'Solo que has tirado', 'Nada'], a: 0, e: 'Para organizar el cobro.' },
          { t: 'tf', q: 'Si la res no aparece, se avisa al perro de sangre y no se pisa el rastro.', a: true, e: 'El perro necesita el rastro limpio.' },
          { t: 'mc', q: '¿Cómo se hace la búsqueda?', o: ['Descargado, o con el arma solo en quien indique el conductor', 'Todos con el arma cargada', 'Corriendo'], a: 0, e: 'Para el remate seguro.' },
          { t: 'mc', q: '¿Qué control se hace en la junta de carnes al jabalí?', o: ['Triquina', 'Ninguno', 'Medición de trofeo'], a: 0, e: 'Control veterinario obligatorio.' },
          { t: 'ord', q: 'Ordena el cobro de una res.', o: ['Descargar al final', 'Informar del disparo', 'Ir al lugar del impacto', 'Buscar señales', 'Avisar al perro de sangre si no aparece'], e: 'Organizado y seguro.' },
          { t: 'open', q: '¿Por qué crees que es tan importante no pisar el rastro?' }
        ],
        r: ['Al terminar, descarga e informa de dónde, cómo reaccionó y hacia dónde huyó.', 'El cobro empieza en el lugar del impacto y sigue con el perro de sangre.', 'Junta de carnes con control veterinario (triquina en el jabalí).'],
        src: [RFEC, ART]
      },
      // 14
      {
        id: 'm7-14', t: 'Cartografía y GPS para el cazador', min: 12, lvl: 2,
        obj: 'Usar mapas, ortofotos y GPS para preparar la mancha y orientarse.',
        c: [
          { h: 'Leer un mapa', p: '<p>En un <b>mapa topográfico</b> (como el del IGN a escala 1:25.000) las <b>curvas de nivel</b> dibujan el relieve: si están <b>juntas</b>, la pendiente es fuerte; si forman una «<b>V</b>» que apunta hacia arriba, es una vaguada; si apunta hacia abajo, una cuerda o espolón. Un <b>collado</b> aparece como un «paso» entre dos cerros.</p>' },
          { h: 'Ortofotos y visores', p: '<ul><li>La <b>ortofoto</b> del PNOA es una foto aérea: muestra claros, cortaderos, cultivos y caminos tal como son.</li><li>En el visor <b>Iberpix</b> del IGN o en el <b>SIGPAC</b> puedes medir distancias y superficies (por ejemplo, las hectáreas de una mancha).</li></ul>' },
          { h: 'GPS en el campo', p: '<ul><li>Lleva el mapa <b>descargado</b> en el móvil o en el GPS: en el monte no suele haber cobertura.</li><li>Guarda tus puestos, el coche y los rastros como <b>puntos</b>.</li><li>Los <b>collares GPS</b> permiten saber dónde está la rehala o el perro de sangre.</li><li>En una emergencia, da al <b>112</b> tus <b>coordenadas</b>: el móvil las muestra en la app de mapas o en la brújula.</li></ul>' }
        ],
        v: [{ k: 'dia', d: 'cartografia', cap: 'Herramientas de cartografía para el cazador.' }, { k: 'link', u: 'https://www.ign.es/iberpix/visor/', l: 'Abrir el visor Iberpix del IGN' }],
        fx: 'En <b>Estados Unidos</b> las apps de mapas para cazadores muestran los límites de propiedad y las zonas de caza pública, porque entrar en terreno ajeno es delito.',
        caso: { s: 'Te pierdes al salir del puesto después de una montería, sin cobertura y con la luz bajando.', q: '¿Qué haces?', o: [
          { t: 'Camino hacia donde creo que está el coche.', ok: false, w: 'Sin referencia, puedes alejarte más.' },
          { t: 'Uso el mapa descargado o el punto del coche que guardé; si no tengo, me quedo cerca del puesto y aviso por emisora o espero a que me recojan.', ok: true, w: 'Preparar el mapa antes evita el problema.' },
          { t: 'Disparo al aire varias veces.', ok: false, w: 'Peligroso y confuso en plena montería.' }] },
        ex: [
          { t: 'mc', q: 'En un mapa topográfico, ¿qué indican las curvas de nivel muy juntas?', o: ['Pendiente fuerte', 'Llano', 'Agua'], a: 0, e: 'Más juntas, más pendiente.' },
          { t: 'mc', q: '¿Qué muestra una ortofoto del PNOA?', o: ['La vegetación y los caminos tal como son', 'Solo las curvas de nivel', 'Las especies'], a: 0, e: 'Es una foto aérea.' },
          { t: 'tf', q: 'Conviene llevar el mapa descargado porque en el monte no suele haber cobertura.', a: true, e: 'Y el punto del coche guardado.' },
          { t: 'mc', q: '¿Qué das al 112 en una emergencia en el monte?', o: ['Tus coordenadas', 'El nombre del coto', 'Tu número de licencia'], a: 0, e: 'Es la forma más rápida de encontrarte.' },
          { t: 'num', q: 'En el visor mides una mancha de 1,2 km por 4 km (forma aproximadamente rectangular). ¿Cuántas hectáreas tiene? (1 km² = 100 ha)', a: 480, tol: 5, u: 'ha', e: '1,2 × 4 = 4,8 km² = 480 ha: no llega a las 500 ha de una montería en Madrid.' },
          { t: 'open', q: 'Abre el visor Iberpix y busca un collado y una vaguada en una sierra que conozcas.' }
        ],
        r: ['Curvas de nivel juntas, pendiente fuerte; las «V» marcan vaguadas y cuerdas.', 'Ortofotos y visores (Iberpix, SIGPAC) para ver y medir el terreno.', 'Mapas descargados, puntos guardados y coordenadas para el 112.'],
        src: [IGN, PNOA, SIGPAC, M112]
      },
      // 15
      {
        id: 'm7-15', t: 'Casos prácticos de armadas', min: 13, lvl: 3,
        obj: 'Analizar armadas reales y detectar puestos peligrosos o mal colocados.',
        c: [
          { h: 'Errores típicos', p: '<ul><li><b>Puestos demasiado juntos</b> o casi en línea recta, de modo que el ángulo prohibido de uno cubre el tiradero del otro.</li><li><b>Puestos fuera de la línea</b>: uno adelantado o retrasado queda delante del cañón de los demás.</li><li><b>Puestos sin fondo</b>: en lo alto de una loma, con el horizonte detrás.</li><li><b>Armadas enfrentadas</b> a ambos lados de un barranco, cada una tirando hacia la otra.</li><li><b>Puestos en retranca</b>, prohibidos.</li><li>Puestos <b>no explicados</b>: el montero no sabe dónde están sus vecinos.</li></ul>' },
          { h: 'Cómo analizarlos', p: '<p>Sobre un mapa o un esquema, traza para cada puesto la línea con sus vecinos y el ángulo de 30°. Mira qué hay <b>detrás</b> de cada zona de tiro. Si dos sectores se cruzan o un puesto queda en el sector de otro, hay que <b>mover</b> un puesto o <b>prohibir</b> una zona de tiro.</p>' }
        ],
        v: [{ k: 'dia', d: 'armada-errores', cap: 'Armada con errores.' }, { k: '3d', s: 'armada' }],
        fx: 'La federación europea <b>FACE</b> y las federaciones nacionales difunden estudios de accidentes de caza: la mayoría ocurren en batidas por puestos mal colocados o tiros fuera del sector.',
        caso: { s: 'Analizas un esquema: los puestos 2 y 3 están a 70 m, casi en línea, y el 5 está 50 m por detrás de la línea, más cerca del coche.', q: '¿Qué propones?', o: [
          { t: 'Nada: los monteros ya tendrán cuidado.', ok: false, w: 'El diseño de la armada debe ser seguro por sí mismo.' },
          { t: 'Separar o desplazar el 3 para que los sectores no se crucen, y llevar el 5 a la línea o anularlo.', ok: true, w: 'Así cada puesto tiene su sector y nadie queda delante de otro.' },
          { t: 'Poner un puesto más entre 2 y 3.', ok: false, w: 'Lo empeora.' }] },
        ex: [
          { t: 'mc', q: '¿Por qué es peligroso un puesto retrasado respecto a la línea?', o: ['Porque tira hacia los otros puestos', 'Porque ve menos', 'No lo es'], a: 0, e: 'Queda detrás de los demás.' },
          { t: 'tf', q: 'Dos armadas enfrentadas a ambos lados de un barranco pueden tirarse entre sí.', a: true, e: 'Hay que prohibir esa dirección de tiro.' },
          { t: 'mc', q: '¿Qué haces si dos sectores se cruzan?', o: ['Mover un puesto o prohibir una zona de tiro', 'Nada', 'Añadir otro puesto'], a: 0, e: 'Así se elimina el riesgo.' },
          { t: 'mc', q: '¿Qué puesto es peligroso por su fondo?', o: ['Uno en lo alto de una loma con el horizonte detrás', 'Uno con un talud detrás', 'Uno en un barranco con tierra detrás'], a: 0, e: 'El horizonte no para la bala.' },
          { t: 'tf', q: 'La mayoría de accidentes en batidas se relacionan con puestos mal colocados o tiros fuera del sector.', a: true, e: 'Según los estudios de accidentes de caza.' },
          { t: 'open', q: 'Dibuja una armada de cinco puestos con un error y cómo lo corregirías.' }
        ],
        r: ['Errores típicos: puestos juntos, fuera de línea, sin fondo o enfrentados.', 'Analiza cada puesto con la línea de vecinos, los 30° y el fondo.', 'Si los sectores se cruzan: mover el puesto o prohibir la zona.'],
        src: [RFEC, FACE, BOE_MAD]
      },
      // 16
      {
        id: 'm7-16', t: 'Fuera de España: puestos elevados y batidas centroeuropeas', min: 12, lvl: 3,
        obj: 'Conocer el uso de puestos elevados (Hochsitz) y la organización de batidas en Europa.',
        c: [
          { h: 'El Hochsitz', p: '<p>En <b>Alemania</b>, <b>Austria</b> y buena parte de Centroeuropa, la caza se hace sobre todo desde <b>puestos elevados</b>: el <b>Hochsitz</b> (abierto) y la <b>Kanzel</b> (cerrada, como una caseta). Se colocan en los bordes de los prados y los claros del bosque. El tiro hacia abajo da <b>fondo natural</b> y la altura mejora la visión y dispersa el olor.</p>' },
          { h: 'La Drückjagd', p: '<ul><li>Batida de 2–3 horas en bosque, con <b>perros de corto alcance</b> y batidores que mueven a las reses <b>despacio</b>.</li><li>Puestos elevados bajos (<b>Drückjagdbock</b>) numerados, con un plano del sector.</li><li>Normas estrictas: a menudo solo se tira a reses <b>paradas o al paso</b>, se exige <b>certificado de tiro</b> (Schießnachweis) y munición <b>sin plomo</b> en montes públicos.</li><li>Al final, la <b>Strecke</b>: las piezas se colocan en orden y se rinde homenaje con toques de trompa.</li></ul>' },
          { h: 'Lo que podemos aprender', p: '<p>Las ideas de los puestos elevados, el plano del sector y las reses que llegan despacio <b>reducen los accidentes</b> y los tiros dudosos. Algunos cotos españoles ya usan torretas en aguardos y en monterías.</p>' }
        ],
        v: [{ k: 'dia', d: 'hochsitz', cap: 'El puesto elevado da fondo natural.' }, { k: 'foto', w: 'Capreolus_capreolus', cap: 'El corzo, la especie más cazada desde puestos elevados en Centroeuropa.', alt: 'Corzo en el borde de un prado', fb: 'hochsitz' }],
        fx: 'En <b>Suecia</b> y <b>Finlandia</b> la batida del alce se hace con perros de rastro que «paran» al alce a ladrido, y los cazadores se acercan al perro para tirar.',
        caso: { s: 'En una Drückjagd en Alemania te dicen que solo se puede tirar a reses paradas o al paso. Entra un jabalí a toda carrera a 25 m.', q: '¿Qué haces?', o: [
          { t: 'Tiro: en España lo haría.', ok: false, w: 'Las normas de la cacería anfitriona mandan.' },
          { t: 'No tiro: la norma de esta cacería es solo paradas o al paso.', ok: true, w: 'Respetar la norma del anfitrión.' },
          { t: 'Le silbo y tiro igual aunque no se pare.', ok: false, w: 'Sigue sin cumplir la norma.' }] },
        ex: [
          { t: 'match', q: 'Empareja el término alemán con su significado.', p: [['Hochsitz', 'Puesto elevado abierto'], ['Kanzel', 'Puesto elevado cerrado'], ['Strecke', 'Homenaje a las piezas abatidas']], e: 'Vocabulario de la caza centroeuropea.' },
          { t: 'mc', q: '¿Cómo mueven las reses los perros en la Drückjagd?', o: ['Despacio, con perros de corto alcance', 'A gran velocidad', 'No hay perros'], a: 0, e: 'Para que lleguen paradas o al paso.' },
          { t: 'tf', q: 'En muchas Drückjagd se exige un certificado de tiro.', a: true, e: 'Schießnachweis.' },
          { t: 'mc', q: '¿Qué ventaja de seguridad tiene el puesto elevado?', o: ['El tiro hacia abajo tiene el suelo como fondo', 'Se oye mejor a los perros', 'Ninguna'], a: 0, e: 'Fondo natural.' },
          { t: 'mc', q: 'En una cacería en el extranjero, ¿qué normas mandan?', o: ['Las del anfitrión y del país', 'Las de España', 'Ninguna'], a: 0, e: 'Respeto al anfitrión.' },
          { t: 'open', q: '¿Qué idea de la caza centroeuropea traerías a una montería española?' }
        ],
        r: ['Centroeuropa caza desde puestos elevados (Hochsitz y Kanzel).', 'Drückjagd: perros de corto alcance, reses despacio, certificado de tiro y sin plomo.', 'Sus ideas reducen accidentes y tiros dudosos.'],
        src: [DJV, FACE]
      }
    ],
    examExtra: [
      { t: 'mc', q: '¿Por dónde suele escapar una res acosada?', o: ['Por vaguadas, pasos y collados', 'Por los claros', 'Por los caminos'], a: 0, e: 'Busca lo tapado.' },
      { t: 'tf', q: 'En un cortadero se puede tirar a lo largo si no se ve a nadie.', a: false, e: 'Nunca: ahí están los otros puestos.' },
      { t: 'mc', q: '¿Qué armada se coloca en la cuerda y los collados de salida?', o: ['Cierre', 'Sopié', 'Traviesa'], a: 0, e: 'La de más tiro.' },
      { t: 'mc', q: 'Al atardecer, en una ladera, el aire…', o: ['Baja hacia la vaguada', 'Sube hacia la cuerda', 'No se mueve'], a: 0, e: 'Térmica descendente.' }
    ]
  });
})(window.CAZA);
