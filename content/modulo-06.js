/* CAZA GBZ · Módulo 6 · Modalidades y estrategias de caza (contenido completo)
   Base: Ley 4/2026 de Caza y Pesca de la Comunidad de Madrid (anexos II y III, arts. 31, 33, 34, 38 y 50),
   Real Federación Española de Caza, Fundación Artemisan, UNESCO (cetrería), IBEP (formación de cazadores con arco),
   CIC y FACE. Las normas de seguridad de cada modalidad se desarrollan en el módulo 2. */
(function (C) {
  'use strict';
  const BOE_MAD = ['Ley 4/2026 de Caza y Pesca de la Comunidad de Madrid (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-18282'];
  const RFEC = ['Real Federación Española de Caza', 'https://www.fecaza.com/'];
  const ART = ['Fundación Artemisan', 'https://www.fundacionartemisan.com/'];
  const FACE = ['FACE · Federación de Asociaciones de Caza de la UE', 'https://www.face.eu/'];
  const CIC = ['CIC · Consejo Internacional de la Caza y Conservación', 'https://www.cic-wildlife.org/'];
  const UNESCO = ['UNESCO · Patrimonio Cultural Inmaterial (la cetrería)', 'https://ich.unesco.org/es/listas'];
  const IBEP = ['IBEP · programa internacional de formación de cazadores con arco', 'https://www.ibep.org/'];
  const ARCO = ['Real Federación Española de Tiro con Arco', 'https://www.federarco.es/'];

  C.content.register({
    id: 'm6', num: 6, status: 'full',
    title: 'Modalidades y estrategias de caza',
    short: 'Modalidades',
    badge: { name: 'Lance Perfecto', desc: 'Sabes preparar y practicar cada modalidad de caza mayor y menor' },
    intro: 'Montería, gancho, batida, rececho, aguardo, salto, en mano, ojeo, puesto fijo, cetrería y caza con arco: preparación, lectura del terreno y táctica.',
    lessons: [
      // 1
      {
        id: 'm6-01', t: 'Mapa de modalidades en España', min: 11, lvl: 1,
        obj: 'Clasificar las modalidades de caza mayor y menor según el anexo III y la tradición.',
        c: [
          { h: 'Dos grandes familias', p: '<p>Las modalidades se agrupan por la <b>especie</b> (mayor o menor) y por la <b>forma</b>: <b>colectivas</b> (muchos cazadores organizados) o <b>individuales</b> (uno o pocos cazadores).</p><ul><li><b>Mayor colectiva</b>: montería, gancho y batida.</li><li><b>Mayor individual</b>: rececho y aguardo o espera.</li><li><b>Menor</b>: al salto, en mano, ojeo y puesto fijo.</li><li><b>Tradicionales</b>: perdiz con reclamo, galgo, hurón, cetrería y arco.</li></ul>' },
          { h: 'Lo que dice la ley', p: '<p>En Madrid, el <b>anexo III</b> de la Ley 4/2026 define las modalidades y las condiciones de las cacerías colectivas (superficie, puestos y rehalas). Cada <b>plan técnico</b> dice qué modalidades se pueden practicar en cada coto. No toda modalidad está permitida en todos los terrenos.</p>' },
          { h: 'Elegir modalidad', p: '<p>La modalidad depende de la <b>especie</b>, del <b>terreno</b> (monte cerrado o campo abierto), de la <b>época</b> y de lo que busques: la emoción compartida de la montería, la paciencia del aguardo o el reto personal del rececho.</p>' }
        ],
        v: [{ k: 'dia', d: 'modalidades', cap: 'Mapa de modalidades.' }, { k: 'foto', w: 'Rehala', cap: 'La rehala, alma de la montería.', alt: 'Perros de rehala', fb: 'modalidades' }],
        fx: 'Muchas modalidades españolas no existen fuera: la <b>montería</b> con rehalas es única en el mundo. En cambio, en <b>Centroeuropa</b> domina la caza desde puestos elevados y en <b>Norteamérica</b>, la caza individual con licencias por especie.',
        caso: { s: 'Te ofrecen elegir para tu primera temporada entre una montería de jabalí, un rececho de corzo o unos aguardos.', q: '¿Cómo eliges?', o: [
          { t: 'La que tenga más piezas.', ok: false, w: 'El número no es el criterio para empezar.' },
          { t: 'Empiezo por la que me permita aprender acompañado y con seguridad, y compruebo que esté permitida en el plan técnico del coto.', ok: true, w: 'Una montería bien organizada o un rececho con guía son buenos comienzos.' },
          { t: 'Las tres el mismo día.', ok: false, w: 'Cada modalidad necesita su preparación.' }] },
        ex: [
          { t: 'match', q: 'Clasifica cada modalidad.', p: [['Montería', 'Mayor colectiva'], ['Rececho', 'Mayor individual'], ['Ojeo', 'Menor colectiva'], ['Puesto fijo de paloma', 'Menor individual']], e: 'Especie y forma de cazar.' },
          { t: 'mc', q: '¿Qué documento dice qué modalidades se pueden practicar en un coto?', o: ['El plan técnico', 'La licencia de armas', 'El seguro'], a: 0, e: 'Además de la ley y la orden de vedas.' },
          { t: 'tf', q: 'La montería con rehalas es una modalidad propia de España.', a: true, e: 'No existe igual en otros países.' },
          { t: 'mc', q: '¿Cuál es una modalidad tradicional de caza menor?', o: ['Perdiz con reclamo', 'Montería', 'Rececho'], a: 0, e: 'Junto al galgo, el hurón y la cetrería.' },
          { t: 'mc', q: '¿Qué define el anexo III de la ley madrileña?', o: ['Las modalidades y las condiciones de las cacerías colectivas', 'Las tasas', 'Las especies protegidas'], a: 0, e: 'Superficies, puestos y rehalas.' },
          { t: 'open', q: '¿Qué modalidad te atrae más y por qué?' }
        ],
        r: ['Mayor colectiva (montería, gancho, batida) e individual (rececho, aguardo).', 'Menor: salto, mano, ojeo y puesto fijo; tradicionales: reclamo, galgo, hurón, cetrería y arco.', 'El anexo III y el plan técnico dicen qué se puede practicar y dónde.'],
        src: [BOE_MAD, RFEC]
      },
      // 2
      {
        id: 'm6-02', t: 'La montería española: organización', min: 13, lvl: 2,
        obj: 'Conocer el papel del organizador, los postores, las armadas, las rehalas y el desarrollo de la jornada.',
        c: [
          { h: 'Las personas', p: '<ul><li><b>Organizador</b>: pide la autorización, hace la lista de participantes y es responsable de la cacería (art. 38).</li><li><b>Postores</b>: conocen el monte y colocan a cada montero en su puesto.</li><li><b>Rehaleros y perreros</b>: llevan las <b>rehalas</b> (de 18 a 40 perros) por la mancha. No llevan armas de fuego.</li><li><b>Monteros</b>: los cazadores de los puestos.</li><li><b>Guardas y secretarios</b>, y el <b>veterinario</b> en la junta de carnes.</li></ul>' },
          { h: 'El terreno', p: '<p>La <b>mancha</b> es el monte que se bate. Los puestos se agrupan en <b>armadas</b> que la rodean: las de <b>cierre</b> (en los collados y los cortaderos, por donde escapan las reses), las de <b>traviesa</b> y las del <b>sopié</b> (al pie de la ladera). En Madrid, una montería necesita al menos <b>500 ha</b>, con un puesto cada 10 ha y una rehala cada 40 ha.</p>' },
          { h: 'La jornada', p: '<p>Se reúnen los monteros, se <b>sortean</b> los puestos, se dan las <b>normas</b> (qué se puede tirar, horarios, señales), se colocan las armadas, se <b>sueltan</b> las rehalas y, al final, se hace la <b>junta de carnes</b> con las piezas abatidas, su control sanitario y el reparto.</p>' }
        ],
        v: [{ k: '3d', s: 'armada' }, { k: 'dia', d: 'colectivas', cap: 'Superficies, puestos y rehalas en Madrid.' }],
        fx: 'En <b>Portugal</b> la «montaria» es muy parecida a la española. En <b>Alemania</b> la batida (Drückjagd) es más corta, con perros de corto alcance y puestos elevados.',
        caso: { s: 'Eres el organizador de una montería y el día antes te faltan dos rehalas de las previstas.', q: '¿Qué haces?', o: [
          { t: 'La hago igual, con menos perros.', ok: false, w: 'La autorización y las condiciones del anexo III fijan el número de rehalas.' },
          { t: 'Compruebo si sigo cumpliendo la autorización y el anexo III; si no, busco sustitutas o ajusto la cacería con la administración.', ok: true, w: 'El organizador responde de que se cumplan las condiciones.' },
          { t: 'Meto más monteros para compensar.', ok: false, w: 'Más puestos no sustituyen a las rehalas y puede incumplir la densidad.' }] },
        ex: [
          { t: 'match', q: 'Empareja cada persona con su papel.', p: [['Organizador', 'Responsable y titular de la autorización'], ['Postor', 'Coloca a los monteros'], ['Rehalero', 'Lleva los perros por la mancha'], ['Veterinario', 'Control sanitario en la junta de carnes']], e: 'Cada uno tiene su función.' },
          { t: 'num', q: 'Una montería en Madrid de 600 ha: ¿cuántas rehalas como mínimo, a una cada 40 ha?', a: 15, tol: 0, u: 'rehalas', e: '600 ÷ 40 = 15 rehalas.' },
          { t: 'mc', q: '¿Dónde se ponen las armadas de cierre?', o: ['En los collados y cortaderos por donde escapan las reses', 'En medio de la mancha', 'En el aparcamiento'], a: 0, e: 'Cierran las salidas de la mancha.' },
          { t: 'ord', q: 'Ordena la jornada de montería.', o: ['Reunión y sorteo de puestos', 'Normas de la cacería', 'Colocación de las armadas', 'Suelta de las rehalas', 'Junta de carnes'], e: 'Del sorteo a la junta.' },
          { t: 'tf', q: 'Los rehaleros pueden llevar rifle para defender a los perros.', a: false, e: 'No pueden llevar armas de fuego ni arcos; sí armas blancas para rematar.' },
          { t: 'open', q: 'Si organizaras una montería, ¿qué tres cosas revisarías la víspera?' }
        ],
        r: ['Organizador, postores, rehaleros, monteros y veterinario.', 'Mancha y armadas: cierres, traviesas y sopié; en Madrid, ≥ 500 ha.', 'Sorteo, normas, colocación, suelta y junta de carnes.'],
        src: [BOE_MAD, RFEC]
      },
      // 3
      {
        id: 'm6-03', t: 'La montería: el día del montero', min: 12, lvl: 2,
        obj: 'Saber comportarse desde el sorteo hasta la junta de carnes: puntualidad, puesto, tiro y cobro.',
        c: [
          { h: 'Antes', p: '<ul><li>Llega <b>puntual</b>, con la documentación, el arma <b>enfundada y descargada</b>, ropa de alta visibilidad y la munición justa.</li><li>Escucha las <b>normas</b>: qué se puede tirar (por ejemplo, solo venados de cierta edad), señales y horarios.</li></ul>' },
          { h: 'En el puesto', p: '<ul><li>El postor te enseña a tus <b>vecinos</b> y tu <b>sector</b>. Señalízalo si hace falta (piedras, ramas).</li><li><b>Carga solo en el puesto</b>, cuando te lo indiquen, y no te muevas de él.</li><li><b>Silencio e inmovilidad</b>: la res oye y ve el movimiento.</li><li>Tira solo <b>a res pasada</b>, dentro de tu sector, con fondo seguro y la pieza identificada.</li><li>Anota o recuerda <b>dónde</b> tiraste y por dónde se fue la res.</li></ul>' },
          { h: 'Después', p: '<p>Al aviso de final, <b>descarga</b> y espera a que te recojan. No vayas a buscar una res herida por tu cuenta: avisa para que vaya el <b>perro de sangre</b>. En la <b>junta de carnes</b>, las piezas se identifican, se pasan al control sanitario y se reparten.</p>' }
        ],
        v: [{ k: 'dia', d: 'monteria-dia', cap: 'El día de la montería, paso a paso.' }, { k: '3d', s: 'tiradero' }],
        fx: 'En las batidas de <b>Alemania</b> y <b>Austria</b> es habitual que cada cazador entregue una tarjeta con sus disparos y la dirección de huida de cada res herida, para organizar la búsqueda.',
        caso: { s: 'En tu puesto entra un jabalí a la carrera, lo tiras y se mete herido en un barranco. Quedan dos horas de montería.', q: '¿Qué haces?', o: [
          { t: 'Dejo el puesto y lo sigo.', ok: false, w: 'Abandonar el puesto en plena cacería es muy peligroso.' },
          { t: 'Marco el lugar y la dirección, sigo en mi puesto y aviso al final para que lo busque el perro de sangre.', ok: true, w: 'Es lo seguro y lo eficaz.' },
          { t: 'Lo doy por perdido.', ok: false, w: 'Hay que buscarlo, pero de forma organizada.' }] },
        ex: [
          { t: 'ord', q: 'Ordena lo que haces en el puesto.', o: ['Ver vecinos y sector con el postor', 'Cargar cuando lo indiquen', 'Esperar en silencio', 'Tirar a res pasada en tu sector', 'Descargar al aviso de final'], e: 'Del puesto a la descarga.' },
          { t: 'tf', q: 'Se puede cargar el arma en el camino hacia el puesto para ganar tiempo.', a: false, e: 'Solo en el puesto y cuando se indique.' },
          { t: 'mc', q: '¿Qué haces si hieres una res y se va?', o: ['Marcar el sitio y avisar al final para el perro de sangre', 'Seguirla enseguida', 'Olvidarla'], a: 0, e: 'Se busca de forma organizada.' },
          { t: 'mc', q: '¿Qué te enseña el postor al colocarte?', o: ['Tus vecinos y tu sector de tiro', 'El menú de la comida', 'Dónde están las rehalas'], a: 0, e: 'Es la base de la seguridad.' },
          { t: 'tf', q: 'La inmovilidad en el puesto es tan importante como el silencio.', a: true, e: 'La res detecta el movimiento.' },
          { t: 'open', q: 'Haz tu lista de equipo para un día de montería.' }
        ],
        r: ['Puntualidad, arma enfundada y descargada y atención a las normas.', 'En el puesto: vecinos y sector, cargar solo allí, silencio y tiro a res pasada.', 'Al final: descargar, esperar y avisar de las reses heridas.'],
        src: [RFEC, BOE_MAD, ART]
      },
      // 4
      {
        id: 'm6-04', t: 'Gancho y batida', min: 11, lvl: 2,
        obj: 'Diferenciar gancho y batida de la montería y adaptar el puesto y el tiro.',
        c: [
          { h: 'Qué los distingue', p: '<ul><li><b>Gancho</b>: en Madrid, entre <b>250 y menos de 500 ha</b>, un puesto cada 10 ha y una rehala cada 40 ha. Es una «montería pequeña».</li><li><b>Batida</b>: entre <b>50 y menos de 250 ha</b>, un puesto cada 15 ha y una rehala cada 50 ha; a menudo con batidores a pie. Muy usada para el <b>jabalí</b> y el control de daños.</li></ul><p>Las dos necesitan <b>autorización</b>, organizador y lista de participantes, como la montería.</p>' },
          { h: 'Cómo se cazan', p: '<p>Son cacerías más <b>rápidas</b> y de manchas más pequeñas: las reses salen antes y más cerca. Los puestos están más juntos, así que la disciplina del <b>sector de tiro</b> es aún más importante. Se suele tirar a <b>distancias cortas</b>, con visores de pocos aumentos o puntos rojos.</p>' },
          { h: 'Las batidas de daños', p: '<p>Muchos ayuntamientos y agricultores piden batidas cuando el jabalí causa daños en los cultivos. La administración puede autorizarlas incluso fuera de los periodos habituales, con condiciones.</p>' }
        ],
        v: [{ k: 'dia', d: 'colectivas', cap: 'Montería, gancho y batida en Madrid.' }, { k: 'foto', w: 'Sus_scrofa', cap: 'El jabalí, especie principal de ganchos y batidas.', alt: 'Jabalí en el monte', fb: 'colectivas' }],
        fx: 'En <b>Italia</b> la «braccata» de jabalí con perros es muy parecida a la batida española. En <b>Francia</b> la «battue» es la modalidad más común de caza mayor.',
        caso: { s: 'En una batida, los puestos están a unos 60 m entre sí. Un jabalí cruza entre tú y tu vecino.', q: '¿Qué haces?', o: [
          { t: 'Lo tiro en cuanto lo veo.', ok: false, w: 'Con los puestos tan cerca, podrías tirar hacia el vecino.' },
          { t: 'Lo dejo pasar y solo lo tiro cuando esté fuera del ángulo de seguridad, a res pasada.', ok: true, w: 'La disciplina del sector es aún más estricta con los puestos juntos.' },
          { t: 'Aviso al vecino a gritos para que tire él.', ok: false, w: 'Los gritos descolocan la cacería y no mejoran la seguridad.' }] },
        ex: [
          { t: 'match', q: 'Empareja la modalidad con su superficie en Madrid.', p: [['Montería', '500 ha o más'], ['Gancho', '250 a menos de 500 ha'], ['Batida', '50 a menos de 250 ha']], e: 'Anexo III.' },
          { t: 'num', q: 'Una batida de 150 ha, con un puesto cada 15 ha: ¿cuántos puestos como máximo?', a: 10, tol: 0, u: 'puestos', e: '150 ÷ 15 = 10.' },
          { t: 'tf', q: 'Ganchos y batidas necesitan autorización como las monterías.', a: true, e: 'Art. 38.' },
          { t: 'mc', q: '¿Qué cambia en el tiro en un gancho o batida?', o: ['Tiros más cortos y puestos más juntos: más disciplina de sector', 'Tiros más largos', 'Nada'], a: 0, e: 'Más cerca, más cuidado.' },
          { t: 'mc', q: '¿Para qué se usan a menudo las batidas de jabalí?', o: ['Para controlar daños en cultivos', 'Para cazar perdices', 'Para homologar trofeos'], a: 0, e: 'Pueden autorizarse con condiciones.' },
          { t: 'open', q: '¿Qué diferencias notas entre el ambiente de una montería y el de una batida?' }
        ],
        r: ['Gancho: 250–500 ha; batida: 50–250 ha; las dos con autorización.', 'Manchas más pequeñas, tiros más cortos y puestos más juntos.', 'Las batidas son clave para controlar los daños del jabalí.'],
        src: [BOE_MAD, RFEC]
      },
      // 5
      {
        id: 'm6-05', t: 'Rececho: planificación', min: 13, lvl: 2,
        obj: 'Preparar un rececho: viento, horarios, rutas, óptica y selección de la res.',
        c: [
          { h: 'Qué es el rececho', p: '<p>Es buscar la res <b>a pie</b>, localizarla con la <b>óptica</b>, acercarse sin ser detectado y <b>elegir</b> qué animal se abate. Es la modalidad más <b>selectiva</b>: se caza un ejemplar concreto, a menudo un macho viejo o un animal de gestión. Se practica con <b>ciervo</b> (en Madrid, del 1 de septiembre al 7 de octubre solo a rececho), <b>corzo</b>, <b>cabra montés</b>, <b>rebeco</b> y <b>muflón</b>.</p>' },
          { h: 'La preparación', p: '<ul><li><b>Horario</b>: las primeras y las últimas horas del día, cuando las reses se mueven entre comederos y encames.</li><li><b>Viento y térmicas</b>: planifica la ruta para tener el <b>aire de cara</b>. Recuerda: por la mañana el aire sube por la ladera y al atardecer baja.</li><li><b>Ruta</b>: por detrás de los lomos, por las vaguadas, evitando las crestas.</li><li><b>Óptica</b>: prismáticos (8x42 o 10x42) para buscar, telescopio terrestre para juzgar el trofeo y la edad, y <b>telémetro</b> para medir la distancia.</li><li><b>Guía o guarda</b>: en reservas y fincas, el guarda elige contigo la res según el plan.</li></ul>' }
        ],
        v: [{ k: 'dia', d: 'rececho-aprox', cap: 'Aproximación con el viento a favor.' }, { k: 'dia', d: 'termicas', cap: 'Las térmicas mandan en la montaña.' }, { k: 'foto', w: 'Prismáticos', cap: 'Los prismáticos son la herramienta principal del rececho.', alt: 'Prismáticos', fb: 'rececho-aprox' }],
        fx: 'En <b>Escocia</b> el «deer stalking» se hace con un «stalker» profesional que elige la res y guía la aproximación en el páramo abierto, a menudo arrastrándose por los brezos.',
        caso: { s: 'Quieres recechar un corzo que sale al amanecer en un prado al pie de una ladera. Tienes dos rutas: bajar por la ladera desde arriba o subir desde el arroyo.', q: '¿Qué ruta eliges?', o: [
          { t: 'Bajar desde arriba, que se ve mejor.', ok: false, w: 'Al amanecer, antes de que el sol caliente la ladera, el aire todavía baja: tu olor llegaría al prado antes que tú.' },
          { t: 'Compruebo el viento y las térmicas en el momento y elijo la ruta que me deje el aire de cara, sin asomar la silueta.', ok: true, w: 'La ruta la decide el aire, no la comodidad.' },
          { t: 'La que sea más corta.', ok: false, w: 'El atajo con el viento en contra arruina el rececho.' }] },
        ex: [
          { t: 'mc', q: '¿Qué distingue al rececho de otras modalidades?', o: ['Es la más selectiva: se elige la res', 'Se caza con rehalas', 'Se espera en un puesto fijo'], a: 0, e: 'Buscas, juzgas y decides.' },
          { t: 'match', q: 'Empareja el equipo con su uso.', p: [['Prismáticos', 'Buscar y localizar'], ['Telescopio terrestre', 'Juzgar la edad y el trofeo'], ['Telémetro', 'Medir la distancia']], e: 'La óptica es la base del rececho.' },
          { t: 'mc', q: 'En Madrid, ¿cómo se puede cazar el ciervo del 1 de septiembre al 7 de octubre?', o: ['Solo a rececho', 'En montería', 'De ninguna forma'], a: 0, e: 'Anexo II de la Ley 4/2026.' },
          { t: 'tf', q: 'Por la mañana, en una ladera, el aire suele subir.', a: true, e: 'Al calentarse el suelo.' },
          { t: 'mc', q: '¿Por dónde conviene ir en un rececho?', o: ['Por detrás de los lomos y por las vaguadas', 'Por las crestas, a la vista', 'Por el camino principal'], a: 0, e: 'Sin asomar la silueta.' },
          { t: 'open', q: 'Planifica un rececho de corzo en una zona que conozcas: horario, ruta y viento.' }
        ],
        r: ['El rececho es la modalidad más selectiva: buscas, juzgas y eliges la res.', 'Primeras y últimas horas, con el aire de cara y una ruta oculta.', 'Prismáticos, telescopio y telémetro; y, a menudo, un guía.'],
        src: [BOE_MAD, ART, CIC]
      },
      // 6
      {
        id: 'm6-06', t: 'Rececho: aproximación y disparo', min: 13, lvl: 3,
        obj: 'Aproximarse al animal sin ser detectado y decidir el disparo apoyado.',
        c: [
          { h: 'La aproximación', p: '<ul><li>Avanza <b>despacio</b>, parando a menudo a mirar: ves antes de que te vean.</li><li>Muévete cuando la res <b>come</b> con la cabeza baja; quédate <b>inmóvil</b> cuando la levante.</li><li>Pisa con cuidado: ramas secas y piedras sueltas delatan.</li><li>Ojo con otros animales (ciervas, arrendajos, perdices) que pueden dar la alarma.</li><li>Comprueba el viento a menudo (con un frasco de talco o un hilo).</li></ul>' },
          { h: 'El disparo', p: '<ul><li>Busca un <b>apoyo firme</b>: bípode, palos de rececho, una mochila o una piedra.</li><li>Mide la distancia con el telémetro y no tires más allá de lo que has <b>practicado</b>.</li><li>Confirma la res elegida y el <b>fondo seguro</b>.</li><li>Espera a que esté <b>de través</b> y parada; dispara al final de la espiración.</li><li>Recarga, vigila y espera antes de ir a por ella.</li></ul>' },
          { h: 'Saber renunciar', p: '<p>Muchos recechos acaban sin disparo. Si la res te descubre, el viento cambia o no tienes un tiro claro, <b>renunciar</b> es parte de cazar bien. Mañana habrá otra oportunidad.</p>' }
        ],
        v: [{ k: '3d', s: 'anatomia' }, { k: 'foto', w: 'Capreolus_capreolus', cap: 'Corzo, la especie de rececho más popular.', alt: 'Corzo macho', fb: 'rececho-aprox' }],
        fx: 'En los <b>Alpes</b> la caza de rebeco y de íbice exige aproximaciones de horas en la montaña. En <b>Norteamérica</b>, el «spot and stalk» del ciervo mulo y del borrego cimarrón es la versión americana del rececho.',
        caso: { s: 'Llevas una hora acercándote a un macho montés. A 180 m, la res levanta la cabeza y te mira fijamente.', q: '¿Qué haces?', o: [
          { t: 'Tiro rápido antes de que se vaya.', ok: false, w: 'Sin apoyo y con prisa, el tiro es de riesgo.' },
          { t: 'Me quedo inmóvil hasta que se tranquilice, y solo tiro si consigo un apoyo firme y un tiro claro.', ok: true, w: 'La paciencia salva muchos recechos.' },
          { t: 'Me acerco corriendo.', ok: false, w: 'La res huirá.' }] },
        ex: [
          { t: 'mc', q: '¿Cuándo te mueves en la aproximación?', o: ['Cuando la res come con la cabeza baja', 'Cuando te mira', 'Siempre, rápido'], a: 0, e: 'Inmóvil cuando levanta la cabeza.' },
          { t: 'ord', q: 'Ordena los pasos del disparo al rececho.', o: ['Buscar un apoyo firme', 'Medir la distancia', 'Confirmar la res y el fondo', 'Disparar con la res de través', 'Recargar y vigilar'], e: 'Método antes que prisa.' },
          { t: 'tf', q: 'Renunciar a un tiro dudoso es parte de cazar bien.', a: true, e: 'Muchos recechos acaban sin disparo.' },
          { t: 'mc', q: '¿Qué otros animales pueden delatarte?', o: ['Ciervas, arrendajos o perdices que dan la alarma', 'Ninguno', 'Solo los perros'], a: 0, e: 'La alarma de otros animales espanta a la res.' },
          { t: 'mc', q: '¿Cómo compruebas el viento en el rececho?', o: ['Con un frasco de talco o un hilo', 'Con el telémetro', 'Con el visor'], a: 0, e: 'Compruébalo a menudo.' },
          { t: 'open', q: '¿Qué te costaría más del rececho: la paciencia, la forma física o el tiro? ¿Cómo lo entrenarías?' }
        ],
        r: ['Avanza despacio y muévete solo cuando la res no mira.', 'Apoyo firme, distancia medida, res de través y fondo seguro.', 'Renunciar a un tiro dudoso es cazar bien.'],
        src: [ART, CIC]
      },
      // 7
      {
        id: 'm6-07', t: 'Aguardo y espera de jabalí', min: 13, lvl: 3,
        obj: 'Elegir el puesto, el viento, la luz y la seguridad en el aguardo nocturno, dentro de la ley.',
        c: [
          { h: 'Qué es el aguardo', p: '<p>Es esperar a la res en un <b>puesto fijo</b> en sus pasos, comederos, bañas o bebederos. Es la modalidad típica del <b>jabalí</b>, que es sobre todo nocturno, y también se usa con el corzo al amanecer o al atardecer. En Madrid el horario general no se aplica a los aguardos de caza mayor (art. 31).</p>' },
          { h: 'Elegir el puesto', p: '<ul><li>Busca los <b>rastros</b> recientes: hozaduras, bañas, pasos en las alambradas.</li><li>Ponte con el <b>aire de cara</b> respecto al lugar por donde entrarán.</li><li>Llega con tiempo, en silencio, y sin dejar olor en el paso.</li><li>Las noches de <b>luna</b> dan más luz para identificar.</li><li>Ten un <b>fondo seguro</b> (una ladera o un talud) en la dirección del tiro.</li></ul>' },
          { h: 'Lo que dice la ley en Madrid', p: '<ul><li>Se puede usar una <b>luz visible</b> solo en el momento del disparo.</li><li>Los dispositivos <b>térmicos o nocturnos</b> sirven para <b>localizar</b>, pero <b>nunca acoplados al arma</b> (art. 34).</li><li>Al volver del aguardo se pueden portar armas, pero <b>no listas para su uso</b>.</li><li>Los cebaderos y comederos artificiales están regulados: consulta la norma y el plan técnico.</li></ul><p>De noche, la regla de identificar la pieza y el fondo es <b>absoluta</b>: no se dispara a bultos ni a ruidos.</p>' }
        ],
        v: [{ k: '3d', s: 'tiradero' }, { k: 'foto', w: 'Sus_scrofa', cap: 'Jabalí, el protagonista del aguardo.', alt: 'Jabalí de noche', fb: 'modalidades' }],
        fx: 'En <b>Alemania</b> la espera desde puestos elevados (Hochsitz) es la modalidad más común: el tiro hacia abajo da un fondo seguro natural, el propio suelo.',
        caso: { s: 'En un aguardo nocturno oyes ruido en el maíz y ves moverse una sombra, pero no distingues bien qué es.', q: '¿Qué haces?', o: [
          { t: 'Tiro: a esta hora solo puede ser un jabalí.', ok: false, w: 'Podría ser una persona, un perro o un agricultor revisando el riego.' },
          { t: 'No tiro hasta identificar con seguridad la pieza y el fondo; la luz solo la enciendo para disparar.', ok: true, w: 'De noche no se dispara a bultos ni a ruidos.' },
          { t: 'Enciendo un foco y lo sigo.', ok: false, w: 'Los focos para buscar la caza están prohibidos.' }] },
        ex: [
          { t: 'tf', q: 'En Madrid se puede llevar una cámara térmica acoplada al rifle en un aguardo.', a: false, e: 'Solo para localizar, nunca acoplada al arma (art. 34).' },
          { t: 'mc', q: '¿Cuándo se puede encender una luz visible en un aguardo de caza mayor en Madrid?', o: ['Solo en el momento del disparo', 'Para buscar los jabalíes', 'Nunca'], a: 0, e: 'Art. 34.' },
          { t: 'mc', q: '¿Qué buscas para elegir el puesto?', o: ['Rastros recientes y el aire de cara', 'El sitio más cómodo', 'Cerca del coche'], a: 0, e: 'Hozaduras, bañas y pasos.' },
          { t: 'tf', q: 'Al volver de un aguardo puedes llevar el arma, pero no lista para su uso.', a: true, e: 'Descargada.' },
          { t: 'mc', q: '¿Qué fondo es seguro en un aguardo?', o: ['Una ladera o un talud detrás de la pieza', 'Un camino', 'El horizonte'], a: 0, e: 'El fondo debe parar la bala.' },
          { t: 'open', q: '¿Qué normas personales te pondrías para un aguardo nocturno seguro?' }
        ],
        r: ['El aguardo espera a la res en sus pasos, comederos o bañas; típico del jabalí.', 'Aire de cara, rastros recientes, silencio y fondo seguro.', 'En Madrid: luz solo para disparar; térmicos para localizar, nunca en el arma.'],
        src: [BOE_MAD, ART]
      },
      // 8
      {
        id: 'm6-08', t: 'Caza al salto', min: 11, lvl: 2,
        obj: 'Cazar solo o con perro, leer el terreno y manejar el arma con seguridad al andar.',
        c: [
          { h: 'Qué es', p: '<p>Es recorrer el campo, solo o con pocos compañeros, para <b>levantar</b> la caza menor (perdiz, conejo, liebre, codorniz) y tirarla al arrancar. Con <b>perro de muestra</b> (pointer, setter, braco), el perro se para al oler la pieza y avisa; con <b>perro levantador</b> (spaniel, podenco), la levanta directamente.</p>' },
          { h: 'Leer el terreno', p: '<ul><li>De madrugada, la caza está en los <b>comederos</b> (rastrojos, siembras).</li><li>Con el calor, se refugia en las <b>lindes</b>, los <b>barrancos</b> y el monte bajo.</li><li>Camina con el <b>viento de cara</b> para que el perro ventee las piezas.</li><li>Las perdices bravas arrancan lejos: acércate en silencio y cambiando de dirección.</li></ul>' },
          { h: 'El arma al andar', p: '<ul><li>Lleva el arma con los cañones hacia arriba o hacia el suelo, <b>nunca</b> apuntando a compañeros o perros.</li><li><b>Ábrela o descárgala</b> para saltar una alambrada, cruzar un arroyo o subir una pendiente fuerte.</li><li>No dispares a ras de suelo si el perro está cerca o si no ves el fondo.</li></ul>' }
        ],
        v: [{ k: 'foto', w: 'Pointer_inglés', cap: 'Pointer inglés, perro de muestra clásico.', alt: 'Pointer inglés', fb: 'modalidades' }, { k: 'foto', w: 'Alectoris_rufa', cap: 'Perdiz roja, pieza reina del salto.', alt: 'Perdiz roja', fb: 'perdices' }],
        fx: 'En <b>Estados Unidos</b> la caza del «bobwhite» (colín de Virginia) con perros de muestra en el sur es una tradición muy parecida a nuestra perdiz al salto.',
        caso: { s: 'Al salto con tu perro, tienes que pasar una alambrada para seguir a una pollada de perdices.', q: '¿Qué haces?', o: [
          { t: 'Paso con la escopeta cargada, con cuidado.', ok: false, w: 'Un tropiezo con la escopeta cargada es una causa clásica de accidentes.' },
          { t: 'Abro la escopeta, la paso al otro lado y luego paso yo.', ok: true, w: 'Abierta o descargada en cada obstáculo.' },
          { t: 'Le doy la escopeta cargada a mi compañero.', ok: false, w: 'Pasar un arma cargada es igual de peligroso.' }] },
        ex: [
          { t: 'match', q: 'Empareja el perro con su forma de trabajar.', p: [['Pointer', 'Muestra: se para y avisa'], ['Spaniel', 'Levanta la pieza'], ['Podenco', 'Levanta y persigue, sobre todo el conejo']], e: 'Muestra frente a levantador.' },
          { t: 'mc', q: '¿Dónde está la perdiz a mediodía con calor?', o: ['En lindes, barrancos y monte bajo', 'En medio del rastrojo', 'En el camino'], a: 0, e: 'Busca sombra y refugio.' },
          { t: 'tf', q: 'Para saltar una alambrada hay que abrir o descargar el arma.', a: true, e: 'Siempre.' },
          { t: 'mc', q: '¿Cómo conviene caminar respecto al viento con perro de muestra?', o: ['Con el viento de cara', 'Con el viento a la espalda', 'Da igual'], a: 0, e: 'Así el perro ventea las piezas.' },
          { t: 'tf', q: 'Se puede tirar a ras de suelo a un conejo con el perro cerca.', a: false, e: 'Riesgo de herir al perro.' },
          { t: 'open', q: '¿Cómo organizarías una mañana de perdiz al salto en noviembre?' }
        ],
        r: ['Al salto: levantar la caza andando, solo o con perro de muestra o levantador.', 'Comederos de madrugada, refugios con calor y viento de cara.', 'Arma abierta en cada obstáculo y nunca hacia compañeros o perros.'],
        src: [RFEC, ART]
      },
      // 9
      {
        id: 'm6-09', t: 'Caza en mano', min: 11, lvl: 2,
        obj: 'Mantener la línea, las distancias y la comunicación en una mano de dos a seis cazadores.',
        c: [
          { h: 'La línea', p: '<p>En la mano, varios cazadores (normalmente de 2 a 6) avanzan <b>en línea</b>, separados unos <b>20–40 m</b>, batiendo un terreno para levantar la caza menor. La línea debe ir <b>recta</b> y avanzar <b>a la vez</b>: si alguien se adelanta o se retrasa, queda en la línea de tiro de los demás.</p>' },
          { h: 'Cómo se tira', p: '<ul><li>Se tira <b>delante</b>, fuera del ángulo de la línea.</li><li><b>Nunca</b> a lo largo de la línea ni hacia un compañero.</li><li>Si una pieza pasa la línea, solo se tira <b>atrás</b> después de girarse con los <b>cañones hacia arriba</b>.</li><li>Cada cazador tira a lo que sale <b>en su frente</b>.</li></ul>' },
          { h: 'Comunicación', p: '<p>Antes de empezar, se acuerda quién <b>manda</b> la mano, cómo se avisa de las paradas y de los giros, y qué se puede tirar. Con <b>ropa de alta visibilidad</b> todos se ven. Si la línea pierde la forma, se para y se rehace.</p>' }
        ],
        v: [{ k: 'dia', d: 'mano-linea', cap: 'Caza en mano: línea y sectores.' }],
        fx: 'En el <b>Reino Unido</b> la «walked-up shooting» de perdiz y lagópodo es la versión de la caza en mano, con normas estrictas sobre la línea.',
        caso: { s: 'En una mano de cuatro, tu compañero de la derecha se ha quedado atrás buscando una perdiz caída. Arranca un conejo hacia su lado.', q: '¿Qué haces?', o: [
          { t: 'Lo tiro, va por delante de mí.', ok: false, w: 'Tu compañero está fuera de la línea: el tiro iría hacia él.' },
          { t: 'No tiro y pido que la línea se pare y se rehaga.', ok: true, w: 'Con la línea rota, no se tira hacia ese lado.' },
          { t: 'Grito para que se agache y tiro.', ok: false, w: 'Nunca se tira hacia donde hay una persona.' }] },
        ex: [
          { t: 'num', q: '¿Cuántos metros de separación aproximada hay entre cazadores en una mano? (valor medio)', a: 30, tol: 10, u: 'm', e: 'Unos 20–40 m.' },
          { t: 'tf', q: 'En la mano se puede tirar a lo largo de la línea si la pieza va baja.', a: false, e: 'Nunca a lo largo de la línea.' },
          { t: 'mc', q: '¿Cómo te giras para tirar atrás?', o: ['Con los cañones hacia arriba', 'Con los cañones horizontales', 'Agachado'], a: 0, e: 'Para no barrer a los compañeros.' },
          { t: 'mc', q: '¿Qué haces si la línea pierde la forma?', o: ['Parar y rehacerla', 'Seguir', 'Correr para alcanzar'], a: 0, e: 'Con la línea rota no se tira.' },
          { t: 'mc', q: '¿A qué piezas tira cada cazador?', o: ['A las que salen en su frente', 'A todas', 'Solo a las que van hacia el vecino'], a: 0, e: 'Así no se cruzan los tiros.' },
          { t: 'open', q: '¿Qué normas acordarías con tus compañeros antes de una mano?' }
        ],
        r: ['Línea recta, 20–40 m entre cazadores, avanzando a la vez.', 'Se tira delante; nunca a lo largo de la línea; atrás solo girándose con los cañones arriba.', 'Alguien manda la mano y la línea se rehace si se rompe.'],
        src: [RFEC, ART]
      },
      // 10
      {
        id: 'm6-10', t: 'El ojeo de perdiz', min: 12, lvl: 3,
        obj: 'Conocer la organización del ojeo, los secretarios, las pantallas y el tiro de frente y atrás.',
        c: [
          { h: 'La caza menor más organizada', p: '<p>En el ojeo, una línea de <b>ojeadores</b> con banderas avanza por el campo y lleva las perdices hacia una línea de <b>pantallas</b> (puestos con un parapeto), donde esperan los tiradores. Cada tirador suele tener un <b>secretario</b> que le carga la segunda escopeta (<b>tirar con pareja</b>) y marca dónde caen las perdices.</p>' },
          { h: 'El tiro', p: '<ul><li>Se tira a las perdices que <b>entran de frente</b>, alto, hasta que suena la señal de que llegan los ojeadores.</li><li>Después de la señal, solo se tira <b>atrás</b>, a las que han pasado la línea, girándose con los <b>cañones hacia arriba</b>.</li><li>Nunca se tira a lo largo de la línea de pantallas ni hacia los ojeadores.</li><li>Las perdices caídas las cobran los <b>perros</b> al final de cada ojeo.</li></ul>' },
          { h: 'La retranca', p: '<p>Está prohibido cazar en <b>retranca</b>: ponerse detrás de la línea de escopetas para tirar a las que escapan. En Madrid, a menos de <b>250 m</b> de la línea en los ojeos de caza menor (art. 50).</p>' }
        ],
        v: [{ k: 'dia', d: 'ojeo', cap: 'Organización de un ojeo.' }, { k: 'foto', w: 'Ojeo', cap: 'Ojeo de perdiz roja.', alt: 'Tirador en un ojeo de perdiz', fb: 'ojeo' }],
        fx: 'En el <b>Reino Unido</b> el ojeo (driven shooting) de perdiz, faisán y lagópodo es la modalidad más prestigiosa. El ojeo español de perdiz roja brava es considerado por muchos el más difícil del mundo.',
        caso: { s: 'Suena la señal de final de ojeo. Una perdiz entra alta de frente, justo a tiro.', q: '¿Qué haces?', o: [
          { t: 'La tiro, es la última.', ok: false, w: 'Tras la señal los ojeadores están cerca: solo se tira atrás.' },
          { t: 'No la tiro de frente; si pasa la línea, me giro con los cañones arriba y la tiro atrás.', ok: true, w: 'Es la norma básica del ojeo.' },
          { t: 'La tiro agachado.', ok: false, w: 'Sigue siendo tirar hacia los ojeadores.' }] },
        ex: [
          { t: 'match', q: 'Empareja cada figura del ojeo con su papel.', p: [['Ojeador', 'Lleva las perdices hacia la línea'], ['Secretario', 'Carga la segunda escopeta'], ['Pantalla', 'Puesto con parapeto del tirador']], e: 'La organización del ojeo.' },
          { t: 'tf', q: 'Después de la señal de final, solo se tira atrás.', a: true, e: 'Los ojeadores ya están cerca.' },
          { t: 'num', q: '¿A menos de cuántos metros de la línea está prohibido ponerse en retranca en un ojeo de caza menor en Madrid?', a: 250, tol: 0, u: 'm', e: 'Art. 50 de la Ley 4/2026.' },
          { t: 'mc', q: '¿Qué significa tirar con pareja?', o: ['Con dos escopetas iguales que carga el secretario', 'Tirar con otro cazador', 'Tirar a dos perdices a la vez'], a: 0, e: 'Así no se pierde tiempo cargando.' },
          { t: 'mc', q: '¿Cuándo se cobran las perdices?', o: ['Al final de cada ojeo, con perros', 'Durante el ojeo, saliendo de la pantalla', 'Al día siguiente'], a: 0, e: 'Nadie sale de la pantalla durante el ojeo.' },
          { t: 'open', q: '¿Qué crees que hace tan difícil el tiro en un ojeo de perdiz roja?' }
        ],
        r: ['Ojeadores, pantallas y secretarios: la caza menor más organizada.', 'De frente hasta la señal; después, solo atrás y con los cañones arriba.', 'La retranca está prohibida (en Madrid, a menos de 250 m).'],
        src: [BOE_MAD, RFEC]
      },
      // 11
      {
        id: 'm6-11', t: 'Puesto fijo: paloma y zorzal', min: 11, lvl: 2,
        obj: 'Montar un puesto, usar cimbel o reclamo y cazar los pasos migratorios.',
        c: [
          { h: 'El puesto', p: '<p>Es un escondite fijo, de ramas, piedras o red de camuflaje, en un <b>paso</b> de las aves (un collado, un claro del encinar, la linde de un olivar) o junto a sus comederos y bebederos. En Madrid el horario general no se aplica a los puestos fijos de caza menor (art. 31). Muchos cotos tienen puestos <b>numerados</b> y adjudicados.</p>' },
          { h: 'Atraer las aves', p: '<ul><li><b>Cimbeles</b>: palomas (vivas o artificiales, según permita la comunidad) en un posadero que se mueve para atraer al bando.</li><li><b>Señuelos</b> de plástico en los árboles o en el suelo.</li><li>Para los zorzales, el <b>tiro a la pasa</b> al amanecer y al atardecer.</li><li>Los reclamos <b>electrónicos</b> están prohibidos.</li></ul>' },
          { h: 'El tiro', p: '<p>Las palomas entran <b>rápidas</b> y altas. Aprende a juzgar la distancia: si el ave está más alta que un árbol grande, probablemente esté fuera de alcance. No tires a las que pasan altísimas, y cuida de no tirar hacia otros puestos.</p>' }
        ],
        v: [{ k: 'foto', w: 'Columba_palumbus', cap: 'Paloma torcaz en paso.', alt: 'Paloma torcaz en vuelo', fb: 'palomas' }, { k: 'dia', d: 'palomas', cap: 'Identificar las palomas desde el puesto.' }],
        fx: 'En el <b>País Vasco francés</b> y en <b>Navarra</b> hay palomeras tradicionales con puestos en lo alto de los árboles en los pasos pirenaicos, con siglos de historia.',
        caso: { s: 'En tu puesto de paloma, un bando entra hacia el puesto de tu vecino, que está a 150 m.', q: '¿Qué haces?', o: [
          { t: 'Tiro a las que van hacia él antes de que lleguen.', ok: false, w: 'Podrías tirar hacia el otro puesto.' },
          { t: 'Solo tiro a las que estén en mi zona, sin tirar en la dirección de su puesto.', ok: true, w: 'Seguridad y cortesía entre puestos.' },
          { t: 'Grito para que se den la vuelta.', ok: false, w: 'Espantas las palomas.' }] },
        ex: [
          { t: 'mc', q: '¿Dónde se pone un puesto fijo de paloma?', o: ['En un paso, junto a comederos o bebederos', 'En medio del pueblo', 'En cualquier sitio'], a: 0, e: 'Donde pasan las aves.' },
          { t: 'tf', q: 'Los reclamos electrónicos están permitidos en los puestos de zorzal.', a: false, e: 'Están prohibidos.' },
          { t: 'mc', q: '¿Qué es un cimbel?', o: ['Una paloma o señuelo en un posadero que atrae al bando', 'Un tipo de puesto elevado', 'Una escopeta'], a: 0, e: 'Vivo o artificial, según la comunidad.' },
          { t: 'tf', q: 'En Madrid el horario general no se aplica a los puestos fijos de caza menor.', a: true, e: 'Art. 31.' },
          { t: 'mc', q: '¿Cuándo se tira a los zorzales a la pasa?', o: ['Al amanecer y al atardecer', 'A mediodía', 'De noche'], a: 0, e: 'Entre dormideros y comederos.' },
          { t: 'open', q: '¿Cómo construirías un puesto de paloma que se vea poco?' }
        ],
        r: ['Puesto fijo en pasos, comederos o bebederos.', 'Cimbeles y señuelos; reclamos electrónicos prohibidos.', 'Juzga bien la distancia y no tires hacia otros puestos.'],
        src: [BOE_MAD, RFEC]
      },
      // 12
      {
        id: 'm6-12', t: 'Perdiz con reclamo', min: 12, lvl: 3,
        obj: 'Conocer esta modalidad tradicional, su ética y su regulación.',
        c: [
          { h: 'Qué es', p: '<p>Es una modalidad muy antigua, sobre todo en Andalucía, Castilla-La Mancha y Extremadura. Un <b>macho de perdiz</b> enjaulado (el <b>reclamo</b>) se coloca en el campo a finales de invierno, en pleno <b>celo</b>. Su canto provoca a los machos silvestres, que acuden a defender su territorio. El cazador espera oculto en un <b>puesto</b> (tollo o aguardo) a pocos metros y dispara al macho que entra en la «plaza».</p>' },
          { h: 'Su cultura', p: '<p>Tiene un vocabulario propio y una gran afición: la cría y el cuidado del reclamo durante años, su «canto», el «campo». Hay asociaciones dedicadas a conservarla como patrimonio cultural.</p>' },
          { h: 'Ética y ley', p: '<p>Es una modalidad <b>debatida</b>: se caza en el celo, cuando las parejas ya se han formado. Por eso está muy <b>regulada</b> y no se permite en todas las comunidades: fechas limitadas (normalmente de enero a marzo), solo machos, número de puestos y de reclamos, y distancias mínimas entre puestos. Consulta siempre la normativa de tu comunidad y la orden de vedas.</p>' }
        ],
        v: [{ k: 'foto', w: 'Alectoris_rufa', cap: 'Macho de perdiz roja.', alt: 'Perdiz roja macho', fb: 'ciclo-perdiz' }, { k: 'dia', d: 'ciclo-perdiz', cap: 'El reclamo se caza en el celo, a finales de invierno.' }],
        fx: 'Fuera de España apenas existe: en <b>Portugal</b> hay una tradición parecida. Muchos países prohíben cazar aves durante la reproducción por la Directiva Aves, que permite excepciones muy concretas.',
        caso: { s: 'En un puesto de reclamo entran a la plaza un macho y una hembra juntos.', q: '¿Qué haces?', o: [
          { t: 'Tiro a los dos.', ok: false, w: 'Solo se cazan machos.' },
          { t: 'Solo tiro al macho, si estoy seguro de cuál es; si dudo, no tiro.', ok: true, w: 'La modalidad solo permite abatir machos.' },
          { t: 'Tiro a la hembra, que es más tranquila.', ok: false, w: 'Está prohibido y es contrario a la ética de la modalidad.' }] },
        ex: [
          { t: 'mc', q: '¿Cuándo se caza la perdiz con reclamo?', o: ['En el celo, a finales de invierno', 'En la media veda', 'En octubre'], a: 0, e: 'Normalmente de enero a marzo.' },
          { t: 'mc', q: '¿Qué es el reclamo?', o: ['Un macho de perdiz enjaulado que canta', 'Un aparato electrónico', 'Un perro'], a: 0, e: 'Su canto atrae a los machos silvestres.' },
          { t: 'tf', q: 'En la caza con reclamo se pueden abatir hembras.', a: false, e: 'Solo machos.' },
          { t: 'tf', q: 'La perdiz con reclamo está permitida en todas las comunidades de la misma forma.', a: false, e: 'Cada comunidad la regula o la prohíbe.' },
          { t: 'mc', q: '¿Por qué es una modalidad debatida?', o: ['Porque se caza en el celo, con las parejas formadas', 'Porque es muy cara', 'Porque usa rifle'], a: 0, e: 'Por eso está tan regulada.' },
          { t: 'open', q: '¿Qué opinas de la perdiz con reclamo? Argumenta a favor y en contra.' }
        ],
        r: ['Un macho enjaulado canta en el celo y atrae a los machos silvestres.', 'Es una tradición con cultura propia, sobre todo en el sur.', 'Muy regulada: fechas, solo machos y distintas normas por comunidad.'],
        src: [RFEC, ART]
      },
      // 13
      {
        id: 'm6-13', t: 'Liebre con galgo y conejo con hurón', min: 11, lvl: 2,
        obj: 'Conocer la caza con galgo y con hurón y sus normas específicas.',
        c: [
          { h: 'La liebre con galgo', p: '<p>Es una de las modalidades más antiguas de España, sobre todo en las llanuras de Castilla. Los <b>galgos</b> persiguen la liebre a la vista, sin armas: lo que importa es la <b>carrera</b>. Hay <b>campeonatos</b> oficiales (la Copa del Rey de galgos en campo). Las comunidades regulan las fechas, el número de galgos por collera y los terrenos, y hay un fuerte debate social sobre el bienestar de los galgos: el cazador responsable los cuida, identifica y nunca los abandona.</p>' },
          { h: 'El conejo con hurón', p: '<p>El <b>hurón</b> (una forma doméstica del turón) entra en la madriguera y hace salir a los conejos, que se capturan con <b>redes</b> (capillos) en las bocas o se tiran con escopeta. Es muy útil para el <b>control de daños</b> del conejo. En muchas comunidades necesita <b>autorización</b> específica, y el hurón debe estar identificado y controlado.</p>' }
        ],
        v: [{ k: 'foto', w: 'Galgo_español', cap: 'Galgo español.', alt: 'Galgo español', fb: 'conejo-liebre' }, { k: 'foto', w: 'Mustela_putorius_furo', cap: 'Hurones.', alt: 'Hurones', fb: 'conejo-liebre' }],
        fx: 'En el <b>Reino Unido</b> el «ferreting» (hurón) sigue siendo legal, pero la caza con galgos (hare coursing) se prohibió en 2004. En <b>Irlanda</b> se mantiene con normas especiales.',
        caso: { s: 'En una campiña con muchos daños de conejo, el agricultor te pide ayuda con tu hurón.', q: '¿Qué haces?', o: [
          { t: 'Voy esa misma tarde con el hurón.', ok: false, w: 'El hurón requiere autorización en muchas comunidades.' },
          { t: 'Compruebo si necesito autorización (o si hay un permiso de control de daños) y voy con el hurón identificado y en las condiciones que fije.', ok: true, w: 'Así se ayuda dentro de la ley.' },
          { t: 'Le digo que ponga lazos.', ok: false, w: 'Los lazos no selectivos están prohibidos.' }] },
        ex: [
          { t: 'mc', q: '¿Qué importa en la caza de la liebre con galgo?', o: ['La carrera a la vista, sin armas', 'El número de liebres', 'El tiro'], a: 0, e: 'Es una caza de persecución.' },
          { t: 'mc', q: '¿Para qué es muy útil el hurón?', o: ['Para el control de daños del conejo', 'Para cazar perdices', 'Para la montería'], a: 0, e: 'Hace salir a los conejos de la madriguera.' },
          { t: 'tf', q: 'El hurón puede necesitar autorización específica.', a: true, e: 'En muchas comunidades.' },
          { t: 'match', q: 'Empareja la modalidad con su pieza.', p: [['Galgo', 'Liebre'], ['Hurón', 'Conejo']], e: 'Dos modalidades tradicionales.' },
          { t: 'tf', q: 'Abandonar a un galgo cuando deja de correr es legal y aceptable.', a: false, e: 'Es maltrato y abandono, castigados por la ley.' },
          { t: 'open', q: '¿Qué crees que debería cambiar para mejorar la imagen y el bienestar en la caza con galgo?' }
        ],
        r: ['Liebre con galgo: persecución a la vista, sin armas, muy regulada.', 'Conejo con hurón: útil contra los daños, a menudo con autorización.', 'El bienestar del perro es una obligación ética y legal.'],
        src: [RFEC, ART]
      },
      // 14
      {
        id: 'm6-14', t: 'Cetrería', min: 11, lvl: 2,
        obj: 'Conocer la cetrería como modalidad, sus aves y su reconocimiento como patrimonio cultural.',
        c: [
          { h: 'Cazar con aves', p: '<p>La cetrería es la caza con <b>aves de presa</b> adiestradas. Es una de las artes de caza más antiguas, y la <b>UNESCO</b> la reconoce desde 2010 como <b>Patrimonio Cultural Inmaterial de la Humanidad</b>, en una candidatura en la que participa España. Félix Rodríguez de la Fuente fue uno de sus grandes divulgadores.</p>' },
          { h: 'Las aves y los estilos', p: '<ul><li><b>Altanería</b>: halcones (peregrino, híbridos) que remontan alto y caen en picado sobre perdices, palomas o córvidos.</li><li><b>Bajo vuelo</b>: azor, gavilán o águila de Harris, que persiguen a ras de suelo a conejos, liebres o perdices.</li></ul>' },
          { h: 'Las normas', p: '<p>Las aves de cetrería deben proceder de <b>cría en cautividad</b> legal, estar <b>identificadas</b> (anilla o microchip) y registradas, y muchas especies están en el <b>convenio CITES</b>. La cetrería tiene sus propias normas de licencia y periodos según la comunidad. Además de cazar, los cetreros trabajan en el <b>control de aves</b> en aeropuertos y ciudades.</p>' }
        ],
        v: [{ k: 'foto', w: 'Falco_peregrinus', cap: 'Halcón peregrino, el ave de la altanería.', alt: 'Halcón peregrino', fb: 'modalidades' }, { k: 'foto', w: 'Accipiter_gentilis', cap: 'Azor, el ave clásica del bajo vuelo.', alt: 'Azor', fb: 'modalidades' }, { k: 'foto', w: 'Cetrería', cap: 'Cetrería con águila real en Asia central.', alt: 'Cetrero con un águila', fb: 'modalidades' }],
        fx: 'En <b>Asia central</b> (Kazajistán, Mongolia) se caza el zorro con <b>águila real</b>. En los <b>Emiratos Árabes</b> la cetrería es un símbolo nacional, con hospitales especializados para halcones.',
        caso: { s: 'Te ofrecen comprar un pollo de azor sacado de un nido del monte «para iniciarte en la cetrería».', q: '¿Qué haces?', o: [
          { t: 'Lo compro, es más barato.', ok: false, w: 'Expoliar nidos de rapaces es delito.' },
          { t: 'Lo rechazo: las aves de cetrería deben ser de cría en cautividad legal, identificadas y registradas.', ok: true, w: 'Así se protege a las poblaciones silvestres.' },
          { t: 'Lo compro y luego lo registro.', ok: false, w: 'No se puede legalizar un ave expoliada.' }] },
        ex: [
          { t: 'match', q: 'Empareja el ave con su estilo.', p: [['Halcón peregrino', 'Altanería'], ['Azor', 'Bajo vuelo'], ['Águila de Harris', 'Bajo vuelo']], e: 'Dos estilos de cetrería.' },
          { t: 'mc', q: '¿Desde cuándo reconoce la UNESCO la cetrería como Patrimonio Cultural Inmaterial?', o: ['2010', '1990', '2022'], a: 0, e: 'España participa en la candidatura.' },
          { t: 'tf', q: 'Se puede cazar con un ave sacada de un nido silvestre si se registra después.', a: false, e: 'Debe proceder de cría en cautividad legal.' },
          { t: 'mc', q: '¿Qué divulgador español fue un gran impulsor de la cetrería?', o: ['Félix Rodríguez de la Fuente', 'Miguel Delibes', 'Ortega y Gasset'], a: 0, e: 'Con sus programas y libros.' },
          { t: 'mc', q: 'Además de cazar, ¿en qué trabajan muchos cetreros?', o: ['En el control de aves en aeropuertos y ciudades', 'En la montería', 'En la pesca'], a: 0, e: 'Ahuyentan aves de forma natural.' },
          { t: 'open', q: '¿Qué te atrae de la cetrería y qué compromiso exige tener un ave de presa?' }
        ],
        r: ['La cetrería caza con aves de presa; es Patrimonio Inmaterial de la UNESCO desde 2010.', 'Altanería con halcones; bajo vuelo con azor, gavilán o águila de Harris.', 'Aves de cría en cautividad legal, identificadas y registradas.'],
        src: [UNESCO, RFEC]
      },
      // 15
      {
        id: 'm6-15', t: 'Caza con arco: equipo y balística de la flecha', min: 13, lvl: 2,
        obj: 'Conocer arcos compuestos, recurvos y longbow, la potencia (libras), las flechas y las puntas de caza, y cómo mata una flecha.',
        c: [
          { h: 'Los arcos', p: '<ul><li><b>Compuesto</b>: poleas o levas que reducen el esfuerzo al final de la apertura (el «let-off»), visor con pines y disparador mecánico. Es el más usado para cazar.</li><li><b>Recurvo</b>: palas curvadas hacia delante en las puntas.</li><li><b>Longbow</b>: el arco largo y recto, de tiro instintivo.</li></ul><p>La <b>potencia</b> se mide en <b>libras</b> (lb) a la apertura del arquero. Para caza mayor se suelen usar <b>50–70 lb</b> en compuesto; algunos países fijan mínimos legales (por ejemplo, Francia exige unas 50 lb para la caza mayor).</p>' },
          { h: 'Flechas y puntas', p: '<p>Las flechas de caza son de <b>carbono</b> o aluminio, más pesadas que las de tiro. La punta de caza (<b>broadhead</b>) lleva <b>cuchillas</b>: <b>fijas</b> o <b>mecánicas</b> (se abren al impactar). Deben estar siempre <b>afiladas</b>, y su diámetro de corte suele ser de 25 mm o más.</p>' },
          { h: 'Cómo mata una flecha', p: '<p>Una flecha lleva solo unos <b>80–120 julios</b>, frente a los 3.000–4.000 de una bala. No mata por energía, sino por <b>corte</b>: secciona vasos y pulmones y causa una <b>hemorragia</b> rápida. Por eso el tiro tiene que ser corto y muy preciso.</p>' }
        ],
        v: [{ k: 'dia', d: 'arco-tipos', cap: 'Tipos de arco de caza.' }, { k: 'dia', d: 'arco-rifle', cap: 'Flecha frente a bala.' }, { k: 'foto', w: 'Tiro_con_arco', cap: 'Tiro con arco: la base del arquero cazador es el entrenamiento en la diana.', alt: 'Arquero apuntando', fb: 'arco-tipos' }],
        fx: 'En <b>Estados Unidos</b> hay temporadas propias de arco en casi todos los estados, a menudo más largas que las de rifle. En el <b>Reino Unido</b> y en <b>Alemania</b> la caza con arco está prohibida.',
        caso: { s: 'Vas a empezar a cazar con arco y te ofrecen un recurvo de 35 lb «porque es más fácil de tensar» para recechar jabalí.', q: '¿Qué haces?', o: [
          { t: 'Lo compro, cuanto más suave mejor.', ok: false, w: 'Con tan poca potencia, la flecha puede no penetrar y herir.' },
          { t: 'Busco un arco con potencia adecuada para caza mayor, que pueda tensar bien, y entreno hasta agrupar siempre a mi distancia.', ok: true, w: 'Potencia suficiente y precisión, juntas.' },
          { t: 'Uso el de 35 lb y tiro más cerca.', ok: false, w: 'La distancia no compensa la falta de penetración.' }] },
        ex: [
          { t: 'match', q: 'Empareja el arco con su rasgo.', p: [['Compuesto', 'Poleas y visor con pines'], ['Recurvo', 'Palas curvadas en las puntas'], ['Longbow', 'Arco largo y recto, tiro instintivo']], e: 'Tres tipos de arco.' },
          { t: 'num', q: '¿Cuántos julios lleva una flecha de 30 g a 85 m/s? (E = ½ · m · v²)', a: 108, tol: 3, u: 'J', e: '0,5 × 0,030 × 7.225 ≈ 108 J.' },
          { t: 'mc', q: '¿Cómo mata una flecha de caza?', o: ['Por corte y hemorragia', 'Por la energía del impacto', 'Por el veneno'], a: 0, e: 'Por eso las cuchillas deben estar afiladas.' },
          { t: 'mc', q: '¿En qué unidad se mide la potencia de un arco?', o: ['En libras', 'En julios', 'En milímetros'], a: 0, e: 'Libras a la apertura del arquero.' },
          { t: 'tf', q: 'Una punta de caza mecánica abre sus cuchillas al impactar.', a: true, e: 'Frente a las fijas.' },
          { t: 'open', q: '¿Qué te atrae de la caza con arco y qué entrenamiento crees que necesitarías?' }
        ],
        r: ['Compuesto, recurvo y longbow; potencia en libras (50–70 lb habitual en caza mayor).', 'Flechas pesadas y puntas de caza afiladas, fijas o mecánicas.', 'La flecha mata por corte y hemorragia: tiro corto y muy preciso.'],
        src: [IBEP, ARCO, FACE]
      },
      // 16
      {
        id: 'm6-16', t: 'Caza con arco: normativa, distancias y lance', min: 13, lvl: 3,
        obj: 'Saber qué exigen las comunidades para cazar con arco, a qué distancia tirar, dónde colocar la flecha y cómo rastrear la pieza.',
        c: [
          { h: 'La ley', p: '<p>El arco <b>no es un arma de fuego</b>, así que no necesita licencia de armas. Sí necesitas la <b>licencia de caza</b> y el <b>seguro</b>. En Madrid la Ley 4/2026 incluye el arco entre los medios permitidos (art. 33). Cada comunidad decide en qué modalidades y especies se permite y si exige una <b>acreditación</b> o un curso específico. Consulta siempre tu comunidad, la orden de vedas y el plan técnico del coto. La <b>ballesta</b> es otra cosa: es un arma de la 7.ª categoría con su propio régimen.</p>' },
          { h: 'Distancia y colocación', p: '<ul><li>Tira solo a la distancia a la que <b>agrupas siempre</b> en la diana: para la mayoría, <b>15–30 m</b>. Mide con <b>telémetro</b>.</li><li>La pieza debe estar <b>tranquila</b> y <b>de través</b> o algo alejándose, para atravesar los <b>dos pulmones</b>.</li><li><b>No tires</b> de frente, de culo ni a un animal alerta: puede «saltar la cuerda» (agacharse al oír el disparo).</li><li>Las mejores modalidades son el <b>aguardo</b> desde un puesto (en altura o un escondite) y el <b>rececho</b> muy cercano.</li></ul>' },
          { h: 'Tras el flechazo', p: '<p>Mira dónde entró y cómo se fue la res, y busca la <b>flecha</b>: su sangre te dice mucho (espumosa: pulmón; oscura: hígado; con contenido: panza). <b>Espera</b> de 30 a 60 minutos en un tiro de pulmón y muchas horas en hígado o panza. Si no aparece, <b>perro de sangre</b>.</p>' }
        ],
        v: [{ k: 'dia', d: 'arco-rifle', cap: 'La espera tras el flechazo es más larga que tras la bala.' }, { k: '3d', s: 'anatomia' }],
        fx: 'En <b>Norteamérica</b> casi todos los estados exigen un curso de cazador con arco (IBEP) antes de la primera licencia. <b>Francia</b> permite la caza con arco desde 1995, con un curso obligatorio.',
        caso: { s: 'En un aguardo con arco, un jabalí se para a 35 m, de frente. Tu distancia de agrupación segura es de 25 m.', q: '¿Qué haces?', o: [
          { t: 'Tiro: es solo un poco más lejos.', ok: false, w: 'Fuera de tu distancia y de frente: alto riesgo de herir.' },
          { t: 'No tiro: espero a que se acerque y se ponga de través dentro de mi distancia.', ok: true, w: 'La caza con arco exige paciencia y renuncia.' },
          { t: 'Tiro dos flechas seguidas.', ok: false, w: 'Más flechas no arreglan un mal tiro.' }] },
        ex: [
          { t: 'tf', q: 'Para cazar con arco hace falta licencia de armas.', a: false, e: 'No es un arma de fuego; sí licencia de caza y seguro.' },
          { t: 'mc', q: '¿A qué distancia tira con arco la mayoría de cazadores?', o: ['15–30 m', '80–100 m', '200 m'], a: 0, e: 'La que agrupas siempre en la diana.' },
          { t: 'mc', q: '¿Cuál es la mejor posición de la pieza para el flechazo?', o: ['De través o algo alejándose', 'De frente', 'De culo'], a: 0, e: 'Para atravesar los dos pulmones.' },
          { t: 'match', q: 'Empareja la sangre de la flecha con la zona.', p: [['Espumosa y clara', 'Pulmón'], ['Oscura', 'Hígado'], ['Con contenido gástrico', 'Panza']], e: 'Guía la espera.' },
          { t: 'num', q: 'Tras un flechazo de pulmón, ¿cuántos minutos esperas como mínimo antes de seguir el rastro?', a: 30, tol: 0, u: 'min', e: 'De 30 a 60 minutos.' },
          { t: 'mc', q: '¿Qué es la ballesta según el Reglamento de Armas?', o: ['Un arma de la 7.ª categoría con régimen propio', 'Lo mismo que un arco', 'Un arma de fuego'], a: 0, e: 'No se rige como el arco.' },
          { t: 'open', q: '¿Qué normas personales te pondrías para cazar con arco de forma ética?' }
        ],
        r: ['Arco: licencia de caza y seguro; cada comunidad fija modalidades, especies y acreditación.', 'Tira solo a tu distancia de agrupación (15–30 m), de través, a pulmones.', 'Mira la flecha, espera de 30 a 60 minutos o más, y perro de sangre si no aparece.'],
        src: [BOE_MAD, IBEP, ARCO]
      },
      // 17
      {
        id: 'm6-17', t: 'Planificar una temporada', min: 11, lvl: 2,
        obj: 'Combinar modalidades a lo largo del año según el calendario, el coto y tus objetivos.',
        c: [
          { h: 'Un año de caza', p: '<p>La temporada en Madrid va del <b>1 de abril al 31 de marzo</b>. Un año típico puede ser:</p><ul><li><b>Primavera y verano</b>: rececho de corzo (según la orden), aguardos de jabalí.</li><li><b>Del 20 de agosto al 22 de septiembre</b>: media veda (codorniz, paloma, córvidos).</li><li><b>Del 1 de septiembre al 7 de octubre</b>: rececho de ciervo en la berrea.</li><li><b>Del 8 de octubre a febrero</b>: caza menor (jueves, sábados, domingos y festivos) y monterías y ganchos.</li><li><b>Febrero y marzo</b>: últimas cacerías, y en algunas comunidades, reclamo.</li></ul>' },
          { h: 'Tu plan', p: '<ul><li>Define tus <b>objetivos</b>: aprender una modalidad, un trofeo, carne para casa…</li><li>Comprueba la <b>orden de vedas</b> y el <b>plan técnico</b> de tus cotos cada año.</li><li>Pon a tiro el rifle y practica con la escopeta <b>antes</b> de cada temporada.</li><li>Revisa la documentación: licencias, seguro y permisos.</li><li>Deja <b>descanso</b> al coto: no se puede cazar todo, todos los días.</li></ul>' }
        ],
        v: [{ k: 'dia', d: 'temporada', cap: 'Calendario orientativo de una temporada en Madrid.' }, { k: 'dia', d: 'calendario-madrid', cap: 'Periodos del anexo II de la Ley 4/2026.' }],
        fx: 'En <b>Escandinavia</b> la temporada gira en torno a la gran batida del alce en otoño. En <b>Estados Unidos</b> muchos cazadores solicitan cada primavera sus permisos por sorteo para la temporada de otoño.',
        caso: { s: 'En septiembre quieres hacer media veda, rececho de ciervo en la berrea y preparar la primera montería. Tienes pocos días libres.', q: '¿Cómo te organizas?', o: [
          { t: 'Lo intento todo cada fin de semana.', ok: false, w: 'Sin preparación, todo sale a medias.' },
          { t: 'Priorizo: la berrea es corta, así que reservo esos días para el rececho y dejo la media veda para algún día suelto; antes, pongo a tiro el rifle.', ok: true, w: 'Planificar según el calendario y los objetivos.' },
          { t: 'Dejo la preparación del rifle para el día de la montería.', ok: false, w: 'La puesta a tiro se hace antes.' }] },
        ex: [
          { t: 'mc', q: '¿Cuándo empieza y termina la temporada de caza en Madrid?', o: ['Del 1 de abril al 31 de marzo', 'Del 1 de enero al 31 de diciembre', 'Del 1 de octubre al 31 de enero'], a: 0, e: 'Módulo 1.' },
          { t: 'ord', q: 'Ordena estas cacerías según el calendario, empezando en agosto.', o: ['Media veda', 'Rececho de ciervo en la berrea', 'Monterías y caza menor', 'Últimas cacerías de febrero'], e: 'De agosto a febrero.' },
          { t: 'tf', q: 'Conviene poner a tiro el rifle antes de la temporada.', a: true, e: 'Y tras cualquier golpe.' },
          { t: 'mc', q: '¿Qué documento debes revisar cada año antes de cazar?', o: ['La orden de vedas y el plan técnico', 'El libro de familia', 'Ninguno'], a: 0, e: 'Los periodos y cupos cambian.' },
          { t: 'mc', q: '¿Qué días se caza la caza menor en Madrid?', o: ['Jueves, sábados, domingos y festivos', 'Todos los días', 'Solo domingos'], a: 0, e: 'Anexo II.' },
          { t: 'open', q: 'Diseña tu temporada ideal: qué modalidades, en qué meses y con qué objetivos.' }
        ],
        r: ['La temporada en Madrid va del 1 de abril al 31 de marzo.', 'Media veda, berrea, monterías y caza menor se reparten de agosto a febrero.', 'Objetivos, orden de vedas, puesta a tiro y descanso del coto.'],
        src: [BOE_MAD, RFEC]
      },
      // 18
      {
        id: 'm6-18', t: 'Fuera de España: modalidades del mundo', min: 12, lvl: 3,
        obj: 'Conocer la Drückjagd alemana, el stalking escocés, el safari africano, la caza en Norteamérica y la caza con arco en el mundo.',
        c: [
          { h: 'Europa', p: '<ul><li><b>Drückjagd</b> (Alemania, Austria, Polonia): batidas cortas, con perros de corto alcance que mueven a las reses despacio, y tiradores en <b>puestos elevados</b>. Exige practicar el tiro en movimiento.</li><li><b>Deer stalking</b> (Escocia): rececho de ciervo en el páramo con un <b>stalker</b> profesional.</li><li><b>Escandinavia</b>: la gran batida del <b>alce</b>, con perros de rastro (elkhound).</li></ul>' },
          { h: 'África y América', p: '<ul><li><b>Safari</b>: con un cazador profesional (<b>PH</b>) y rastreadores, en concesiones de caza. Para la caza peligrosa se exigen calibres mínimos (a menudo .375 H&H). Los trofeos de muchas especies necesitan permisos <b>CITES</b>.</li><li><b>Norteamérica</b>: licencias por especie, a menudo por <b>sorteo</b>, temporadas separadas para <b>arco</b>, avancarga y rifle, y cursos obligatorios de formación.</li><li><b>Sudamérica</b>: paloma y patos en Argentina; ciervo colorado introducido en la Patagonia.</li></ul>' },
          { h: 'El arco en el mundo', p: '<p>El arco es muy popular en <b>Estados Unidos</b>, <b>Canadá</b>, <b>Sudáfrica</b> y <b>Francia</b>, y está <b>prohibido</b> en el <b>Reino Unido</b> y en <b>Alemania</b>. Antes de un viaje con arco, comprueba que el país lo permite y qué potencia y puntas exige.</p>' }
        ],
        v: [{ k: 'foto', w: 'Safari', cap: 'Safari en África.', alt: 'Elefante africano en la sabana', fb: 'modalidades' }, { k: 'dia', d: 'viaje-armas', cap: 'Pasos para viajar a cazar.' }],
        fx: 'El <b>CIC</b> y la <b>FACE</b> promueven en todo el mundo una caza sostenible. Un buen cazador viajero respeta las normas, la cultura y las comunidades locales del país que lo recibe.',
        caso: { s: 'Te invitan a una Drückjagd en Alemania y te piden un certificado de tiro en movimiento reciente.', q: '¿Qué haces?', o: [
          { t: 'Voy sin él: en España no se pide.', ok: false, w: 'Cada país y cada cacería tiene sus normas.' },
          { t: 'Practico tiro en movimiento en una galería, consigo el certificado y compruebo los requisitos de munición (en muchos montes públicos, sin plomo).', ok: true, w: 'Cumplir las normas del anfitrión es parte de cazar fuera.' },
          { t: 'Llevo un arco, que no necesita certificado.', ok: false, w: 'En Alemania la caza con arco está prohibida.' }] },
        ex: [
          { t: 'match', q: 'Empareja la modalidad con su país.', p: [['Drückjagd', 'Alemania'], ['Deer stalking', 'Escocia'], ['Batida del alce', 'Escandinavia'], ['Safari', 'África']], e: 'Modalidades del mundo.' },
          { t: 'mc', q: '¿Qué figura guía un safari?', o: ['El cazador profesional (PH)', 'El postor', 'El secretario'], a: 0, e: 'Junto a los rastreadores.' },
          { t: 'tf', q: 'La caza con arco está permitida en el Reino Unido.', a: false, e: 'Está prohibida, como en Alemania.' },
          { t: 'mc', q: '¿Qué permiso necesitan los trofeos de muchas especies africanas?', o: ['CITES', 'La licencia D', 'Ninguno'], a: 0, e: 'Convenio sobre comercio de especies amenazadas.' },
          { t: 'mc', q: '¿Cómo se asignan muchas licencias en Norteamérica?', o: ['Por sorteo', 'Por antigüedad', 'Libremente en el coto'], a: 0, e: 'Por especie y zona.' },
          { t: 'open', q: '¿Qué modalidad del mundo te gustaría practicar algún día y cómo te prepararías?' }
        ],
        r: ['Drückjagd, deer stalking y batida del alce en Europa.', 'Safari con PH y CITES; Norteamérica con sorteos y temporadas por arma.', 'El arco es popular en EE. UU., Francia o Sudáfrica, y está prohibido en Reino Unido y Alemania.'],
        src: [CIC, FACE, IBEP]
      }
    ],
    examExtra: [
      { t: 'mc', q: '¿Qué modalidad es la más selectiva?', o: ['Rececho', 'Montería', 'Ojeo'], a: 0, e: 'Se elige la res.' },
      { t: 'tf', q: 'En un ojeo, tras la señal de final, se puede seguir tirando de frente.', a: false, e: 'Solo atrás.' },
      { t: 'mc', q: '¿A qué distancia se suele tirar con arco a caza mayor?', o: ['15–30 m', '100 m', '200 m'], a: 0, e: 'La que agrupas siempre.' },
      { t: 'num', q: 'Una montería de 800 ha en Madrid: ¿cuántos puestos como máximo, a uno cada 10 ha?', a: 80, tol: 0, u: 'puestos', e: '800 ÷ 10 = 80.' }
    ]
  });
})(window.CAZA);
