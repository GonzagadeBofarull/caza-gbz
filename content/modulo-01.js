/* CAZA GBZ · Módulo 1 · Legislación, licencias y permisos (contenido completo)
   Base: Ley 4/2026 de Caza y Pesca de la Comunidad de Madrid (BOE-A-2026-18282, en vigor el 7-1-2027),
   Ley 1/1970 y Reglamento de 1971 (régimen anterior), convenio de licencia interautonómica (BOE-A-2026-5597),
   RD 63/1994 (seguro), Reglamento de Armas (RD 137/1993), Ley 42/2007 y Código Penal. */
(function (C) {
  'use strict';
  const BOE_MAD = ['Ley 4/2026 de Caza y Pesca de la Comunidad de Madrid (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-18282'];
  const MAD = ['Comunidad de Madrid · Caza y pesca', 'https://www.comunidad.madrid/medio-ambiente/caza-pesca'];
  const R71 = ['Reglamento de Caza de 1971 (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-1971-444'];
  const L70 = ['Ley 1/1970 de Caza (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-1970-369'];
  const INTER = ['Convenio de licencia interautonómica (BOE 10-3-2026)', 'https://boe.es/boe/dias/2026/03/10/pdfs/BOE-A-2026-5597.pdf'];
  const MAPA = ['MAPA · licencia interautonómica con 10 comunidades', 'https://www.mapa.gob.es/es/prensa/ultimas-noticias/detalle_noticias/el-ministerio-de-agricultura--pesca-y-alimentaci-n-acuerda-con-10-comunidades-la-implantaci-n-de-una-licencia-interauton-mica-de-caza-y-pesca-en-aguas-interiores/719b4d63-35b5-410a-b526-c1a1d373811d'];
  const SEG = ['RD 63/1994, seguro de responsabilidad civil del cazador (BOE)', 'https://www.boe.es/eli/es/rd/1994/01/21/63'];
  const ARM = ['Ministerio del Interior · licencias de armas', 'https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/seguridad/armas-y-explosivos/licencias-y-pruebas-de-capacitacion/'];
  const L42 = ['Ley 42/2007 del Patrimonio Natural y de la Biodiversidad (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-21490'];
  const EXAM = ['Comunidad de Madrid · prueba de aptitud para la licencia de caza', 'https://sede.comunidad.madrid/autorizaciones-licencias-permisos-carnes/prueba-aptitud-licencia-caza'];
  const RFEC = ['Real Federación Española de Caza', 'https://www.fecaza.com/'];

  C.content.register({
    id: 'm1', num: 1, status: 'full',
    title: 'Legislación, licencias y permisos',
    short: 'Legislación',
    badge: { name: 'Guardián de la Ley', desc: 'Dominas el marco legal para cazar en Madrid y en el resto de España' },
    intro: 'Quién manda en la caza, qué necesitas para cazar en Madrid y en otras comunidades, qué papeles llevar, cuándo y dónde se puede cazar, y qué pasa si no se cumple.',
    lessons: [
      // 1
      {
        id: 'm1-01', t: 'El mapa legal de la caza en España', min: 12, lvl: 1,
        obj: 'Saber qué administración regula cada aspecto de la caza y en qué orden se aplican las normas.',
        c: [
          { h: 'La caza es competencia autonómica', p: '<p>La Constitución permite a las comunidades autónomas asumir la caza (art. 148.1.11.ª) y todas lo han hecho. Por eso <b>no hay una única ley de caza en España</b>: cada comunidad tiene la suya, con su licencia, su examen, sus vedas y sus sanciones.</p><p>El Estado conserva la <b>legislación básica</b> que todas deben respetar: la <b>Ley 42/2007 del Patrimonio Natural y de la Biodiversidad</b> (qué especies se pueden cazar, métodos prohibidos, protección de especies), el <b>Reglamento de Armas</b> (licencias D y E, guías, transporte) y el <b>seguro obligatorio del cazador</b> (RD 63/1994).</p>' },
          { h: 'Europa, por encima', p: '<p>La <b>Directiva Aves</b> y la <b>Directiva Hábitats</b> fijan qué especies pueden cazarse en la UE y prohíben métodos no selectivos. El Reglamento (UE) 2021/57 prohíbe disparar perdigones de plomo en humedales y a menos de 100 m de ellos.</p>' },
          { h: 'Y en el día a día: órdenes y planes', p: '<p>Debajo de las leyes están las <b>órdenes anuales</b> (periodos, cupos, especies) y el <b>plan técnico de caza</b> de cada coto, que concreta qué, cuánto y cómo se caza en ese terreno. Un cazador debe conocer las tres capas: ley de su comunidad, orden vigente y plan técnico del coto donde caza.</p><div class="nota"><b>Madrid, en transición.</b> Hasta el 6 de enero de 2027 Madrid aplica la estatal Ley 1/1970 y su Reglamento de 1971, porque nunca tuvo ley propia. Desde el <b>7 de enero de 2027</b> rige la <b>Ley 4/2026 de Caza y Pesca de la Comunidad de Madrid</b>.</div>' }
        ],
        v: [{ k: 'dia', d: 'marco-legal', cap: 'Las cuatro capas que se aplican cuando cazas en Madrid.' }, { k: 'foto', w: 'Sierra_de_Guadarrama', cap: 'Sierra de Guadarrama: buena parte del terreno cinegético de Madrid está en sierra.', alt: 'Paisaje de la sierra madrileña con monte de pino y roquedo', fb: 'foto' }],
        fx: 'En <b>Francia</b> el permiso de caza es nacional (lo otorga la Oficina Francesa de la Biodiversidad tras un examen) y se valida cada temporada. En <b>Alemania</b> la ley federal convive con leyes de cada estado, y el examen de cazador (Jägerprüfung) es famoso por su dureza. En la UE, la Directiva Aves es común a todos.',
        caso: { s: 'Un amigo de Cuenca te invita a cazar perdices en su coto. Tú sacarás la licencia en Madrid y das por hecho que las normas son las mismas que en tu comunidad.', q: '¿Qué harías tú?', o: [
          { t: 'Voy sin más: la caza es igual en toda España.', ok: false, w: 'Falso: cada comunidad tiene sus periodos, días hábiles, cupos y requisitos.' },
          { t: 'Compruebo que mi licencia vale allí, consulto la orden de vedas de Castilla-La Mancha y pido al titular las normas del plan técnico.', ok: true, w: 'Exacto: licencia válida en la comunidad, orden vigente allí y condiciones del coto.' },
          { t: 'Solo miro el reglamento de armas, que es lo único común.', ok: false, w: 'El reglamento de armas es estatal, pero la caza en sí la regula la comunidad.' }] },
        ex: [
          { t: 'mc', q: '¿Quién tiene la competencia principal para regular la caza en España?', o: ['El Estado', 'Las comunidades autónomas', 'Los ayuntamientos'], a: 1, e: 'La caza es competencia autonómica; el Estado fija solo la legislación básica (biodiversidad, armas, seguro).' },
          { t: 'tf', q: 'Las licencias de armas D y E las regula cada comunidad autónoma.', a: false, e: 'Las armas son competencia del Estado: Reglamento de Armas y Guardia Civil.' },
          { t: 'match', q: 'Empareja cada norma con lo que regula.', p: [['Ley 42/2007', 'Especies cazables y métodos prohibidos'], ['Reglamento de Armas', 'Licencias D y E y guías'], ['RD 63/1994', 'Seguro obligatorio del cazador'], ['Ley 4/2026 de Madrid', 'Licencia, vedas y cotos en Madrid']], e: 'Cada capa tiene su ámbito: biodiversidad, armas y seguro son estatales; la caza en sí, autonómica.' },
          { t: 'ord', q: 'Ordena de mayor a menor rango las normas que se aplican al cazar en un coto de Madrid.', o: ['Directivas de la Unión Europea', 'Legislación básica del Estado', 'Ley de caza de la Comunidad de Madrid', 'Plan técnico del coto'], e: 'Europa marca el marco común; el Estado, lo básico; la comunidad, la ley de caza; y el plan técnico concreta cada coto.' },
          { t: 'mc', q: '¿Desde qué fecha rige en Madrid la nueva Ley 4/2026 de Caza y Pesca?', o: ['1 de enero de 2026', '7 de enero de 2027', 'Ya regía desde 1970'], a: 1, e: 'Se publicó el 7 de julio de 2026 y entra en vigor a los seis meses: el 7 de enero de 2027.' },
          { t: 'open', q: '¿Por qué crees que tiene sentido que la caza la regule cada comunidad y no el Estado? ¿Qué inconvenientes ves?', h: 'Piensa en especies, clima, terreno y en el cazador que caza en varias comunidades.' }
        ],
        r: ['La caza es competencia autonómica: cada comunidad tiene su ley, su licencia y sus vedas.', 'El Estado fija lo básico: biodiversidad (Ley 42/2007), armas y seguro obligatorio.', 'Madrid estrena la Ley 4/2026 el 7 de enero de 2027; antes aplicaba la Ley 1/1970.'],
        src: [L42, BOE_MAD, L70]
      },
      // 2
      {
        id: 'm1-02', t: 'Madrid estrena ley: la Ley 4/2026 de Caza y Pesca', min: 12, lvl: 1,
        obj: 'Conocer la estructura y las novedades principales de la nueva ley madrileña.',
        c: [
          { h: 'Una ley para caza y pesca', p: '<p>La <b>Ley 4/2026, de 2 de julio</b>, se publicó en el BOCM el 7 de julio de 2026 y entra en vigor el <b>7 de enero de 2027</b>. Une en un solo texto la caza y la pesca y sustituye en la práctica a la Ley de Caza de 1970 y a la Ley de Pesca de 1942.</p><ul><li><b>Libro I:</b> caza (arts. 1–81).</li><li><b>Libro II:</b> pesca.</li><li><b>Libro III:</b> régimen sancionador y fondo de mejoras.</li><li><b>Anexos:</b> especies, periodos hábiles (anexo II) y modalidades (anexo III).</li></ul>' },
          { h: 'Lo que más te afecta como cazador', p: '<ul><li><b>Examen del cazador</b> obligatorio salvo exenciones (art. 28).</li><li><b>Documentación</b> que debes llevar (art. 26).</li><li><b>Periodos y horario</b> fijados en la propia ley (art. 30, 31 y anexo II).</li><li><b>Seguridad</b> en cacerías y zonas de seguridad con distancias concretas (arts. 40 y 41).</li><li><b>Medios prohibidos</b>, incluidos drones sin autorización y visores nocturnos acoplados al arma (art. 34).</li><li>Tramitación <b>electrónica</b> para titulares de cotos.</li></ul>' },
          { h: 'Periodo de transición', p: '<p>Los cotos ya constituidos mantienen su condición. Los cotos de caza de menos de 250 ha (o de pelo de menos de 50 ha) pueden seguir así hasta el <b>31 de marzo de 2030</b>. Las órdenes vigentes siguen valiendo mientras no contradigan la ley y hasta que se aprueben los reglamentos de desarrollo.</p><div class="nota">Algunos detalles (tipos de licencia, contenido del examen, precintos) los fijará un reglamento posterior. Consulta siempre la web de la Comunidad de Madrid.</div>' }
        ],
        v: [{ k: 'link', u: 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-18282', l: 'Texto de la Ley 4/2026 en el BOE' }, { k: 'foto', w: 'Rehala', cap: 'Perros de rehala: la montería, modalidad tradicional de caza mayor, está regulada en el anexo III de la ley.', alt: 'Perros de rehala en el campo', fb: 'colectivas' }],
        fx: 'En <b>Portugal</b> la caza se regula a nivel nacional (Ley de Bases de la Caza) con zonas de caza asociativas, turísticas y municipales, un modelo parecido al de los cotos españoles.',
        caso: { s: 'Es 15 de diciembre de 2026. En la tertulia del bar dicen que «con la ley nueva ya se puede cazar desde el coche».', q: '¿Qué contestas?', o: [
          { t: 'Que es verdad, lo ha dicho alguien del coto.', ok: false, w: 'Un rumor no es una norma. La Ley 4/2026 sigue prohibiendo cazar desde vehículos (art. 50).' },
          { t: 'Que lo compruebo en el texto de la ley: además, aún no está en vigor y la prohibición se mantiene.', ok: true, w: 'Correcto: hasta el 7 de enero de 2027 rige el régimen anterior, y la nueva ley mantiene la prohibición.' },
          { t: 'Que da igual, nadie controla.', ok: false, w: 'Además de ilegal, es peligroso y desacredita a todos los cazadores.' }] },
        ex: [
          { t: 'mc', q: '¿Qué normas sustituye en la práctica la Ley 4/2026 en Madrid?', o: ['La Ley de Caza de 1970 y la Ley de Pesca de 1942', 'El Reglamento de Armas', 'La Ley 42/2007'], a: 0, e: 'Madrid aplicaba las leyes estatales de caza (1970) y pesca (1942); la nueva ley integra ambas.' },
          { t: 'num', q: '¿Cuántos meses pasan entre la publicación de la ley en el BOCM y su entrada en vigor?', a: 6, tol: 0, u: 'meses', e: 'La disposición final tercera fija la entrada en vigor a los seis meses de su publicación.' },
          { t: 'tf', q: 'Un coto de caza de 180 ha ya constituido en Madrid pierde su condición el mismo día en que entra en vigor la ley.', a: false, e: 'Mantiene su condición hasta el 31 de marzo de 2030 (disposición transitoria primera).' },
          { t: 'match', q: 'Empareja cada parte de la ley con su contenido.', p: [['Libro I', 'Caza'], ['Libro II', 'Pesca'], ['Libro III', 'Sanciones y fondo de mejoras'], ['Anexo III', 'Modalidades de caza']], e: 'La ley se organiza en tres libros y cinco anexos.' },
          { t: 'mc', q: 'Mientras no se aprueben los reglamentos de desarrollo, las órdenes de caza vigentes…', o: ['Quedan anuladas', 'Siguen aplicándose en lo que no contradigan la ley', 'Solo valen para la pesca'], a: 1, e: 'Disposición transitoria cuarta: mantienen sus efectos en lo que no contradigan la ley.' },
          { t: 'open', q: 'De las novedades de la ley, ¿cuál te parece más importante para la seguridad y por qué?' }
        ],
        r: ['La Ley 4/2026 une caza y pesca y entra en vigor el 7 de enero de 2027.', 'Fija en la propia ley el examen, la documentación, los periodos y la seguridad.', 'Hay transición: cotos pequeños hasta 2030 y órdenes vigentes hasta los reglamentos.'],
        src: [BOE_MAD, MAD]
      },
      // 3
      {
        id: 'm1-03', t: 'Quién puede cazar: requisitos, edad y menores', min: 11, lvl: 1,
        obj: 'Conocer los requisitos personales para cazar y las condiciones de los menores.',
        c: [
          { h: 'Requisitos para cazar en Madrid', p: '<p>Para cazar necesitas, en esencia: <b>licencia de caza</b> válida en Madrid, haber superado el <b>examen del cazador</b> (o estar exento), no estar <b>inhabilitado</b> por sentencia o sanción firme, el <b>seguro de responsabilidad civil</b> si usas armas de fuego, las <b>licencias y guías de armas</b> si las llevas y la <b>autorización del titular</b> del terreno.</p>' },
          { h: 'Edad mínima y menores', p: '<ul><li>La licencia de caza se expide a partir de los <b>14 años cumplidos</b> (art. 27.2 de la Ley 4/2026).</li><li>Un <b>menor no emancipado</b> necesita autorización escrita de sus padres o tutores para presentarse al examen.</li><li>El cazador menor de edad debe ir <b>acompañado de un cazador mayor de edad</b> que controle su actividad y se responsabilice de ella (art. 26.2).</li><li>Para usar armas de fuego, un menor necesita además la autorización especial de armas para menores de la Guardia Civil.</li></ul><div class="nota">El Reglamento de 1971 concretaba que el adulto debía estar a <b>no más de 120 m</b> del menor. La nueva ley habla de «controlar su actividad»: en la práctica, a la vista y al alcance de la voz.</div>' },
          { h: 'El cazador tutelado', p: '<p>La ley crea la figura del <b>cazador tutelado</b>, que practica bajo la supervisión de otro cazador con un documento que sustituye a la licencia. Sus condiciones las fijará el reglamento.</p>' }
        ],
        v: [{ k: 'dia', d: 'ruta-licencia', cap: 'Pasos para poder cazar en Madrid.' }],
        fx: 'En <b>Estados Unidos</b> la mayoría de estados exige un curso de educación del cazador (hunter education) a quienes nacieron después de una fecha, y muchos tienen programas de «mentored hunting» parecidos al cazador tutelado.',
        caso: { s: 'Tu sobrino de 15 años ha aprobado el examen y tiene licencia. Quiere ir con su escopeta a una tirada al salto con sus amigos de 16 y 17 años, sin adultos.', q: '¿Qué le dices?', o: [
          { t: 'Que vaya, ya tiene licencia.', ok: false, w: 'Un menor debe ir acompañado de un cazador mayor de edad que controle su actividad.' },
          { t: 'Que solo puede ir acompañado por un cazador adulto que lo vigile y se responsabilice, y con la autorización de armas para menores.', ok: true, w: 'Correcto: licencia + acompañamiento adulto + autorización especial de armas.' },
          { t: 'Que puede ir si lleva el seguro.', ok: false, w: 'El seguro no sustituye la obligación de ir acompañado.' }] },
        ex: [
          { t: 'num', q: '¿Desde qué edad se puede obtener la licencia de caza en Madrid?', a: 14, tol: 0, u: 'años', e: 'Art. 27.2: catorce años cumplidos.' },
          { t: 'tf', q: 'Un cazador de 16 años con licencia puede cazar solo si no usa armas de fuego.', a: false, e: 'La ley madrileña exige que el menor vaya siempre acompañado de un cazador mayor de edad.' },
          { t: 'mc', q: '¿Qué necesita un menor no emancipado para presentarse al examen del cazador?', o: ['Autorización escrita de padres o tutores', 'Haber cumplido 16 años', 'Un aval del coto'], a: 0, e: 'Art. 28.4 de la Ley 4/2026.' },
          { t: 'mc', q: 'Según el Reglamento de 1971, ¿a qué distancia máxima del menor debía estar el adulto que lo vigilaba?', o: ['50 m', '120 m', '250 m'], a: 1, e: 'Art. 3.3 del Reglamento de 1971: nunca más de 120 metros.' },
          { t: 'ord', q: 'Ordena los pasos de un nuevo cazador en Madrid.', o: ['Hacer el curso de cazador', 'Aprobar el examen del cazador', 'Contratar el seguro de responsabilidad civil', 'Pedir la licencia de caza'], e: 'Curso y examen primero; con el seguro (si usarás armas) se solicita la licencia.' },
          { t: 'open', q: 'Si llevaras a un menor a cazar, ¿qué normas de seguridad le pondrías tú, más allá de la ley?' }
        ],
        r: ['Licencia, examen, no estar inhabilitado, seguro si usas armas y permiso del titular.', 'Licencia desde los 14 años; el menor siempre acompañado de un adulto responsable.', 'La ley crea el cazador tutelado, a desarrollar por reglamento.'],
        src: [BOE_MAD, R71]
      },
      // 4
      {
        id: 'm1-04', t: 'El examen del cazador en Madrid', min: 12, lvl: 1,
        obj: 'Saber cómo es el examen, qué contenidos tiene y quién está exento.',
        c: [
          { h: 'Obligatorio para cazar', p: '<p>Para cazar en Madrid hay que haber superado el <b>examen del cazador</b> o un sistema equivalente (art. 28). Su contenido mínimo, por ley: <b>normativa de caza</b>, <b>identificación de especies</b> cinegéticas y protegidas, <b>uso correcto de armas</b> y medios, y <b>medidas de seguridad y sanitarias</b>.</p>' },
          { h: 'Cómo ha sido hasta ahora', p: '<ul><li>Se prepara con un <b>curso</b> impartido por la <b>Federación Madrileña de Caza</b>, entidad homologada (unas 5 h 30 min, incluida la prueba final, según la convocatoria de 2022).</li><li>La prueba: un <b>test de 30 preguntas</b> con tres opciones, con un tiempo máximo de <b>1 h 30 min</b>.</li><li>Hay convocatorias anuales; quien no aprueba puede repetir.</li></ul><div class="nota">Número de preguntas, método de evaluación y fechas se fijan en cada convocatoria (art. 28.3): con la nueva ley pueden cambiar.</div>' },
          { h: 'Exenciones', p: '<p>No tienen que examinarse (art. 28.5):</p><ul><li>Quien tenía <b>licencia expedida antes del 25 de abril de 2015</b>.</li><li>Quien acredite haber aprobado el examen en <b>otra comunidad autónoma o en otro Estado</b>.</li></ul>' }
        ],
        v: [{ k: 'link', u: 'https://sede.comunidad.madrid/autorizaciones-licencias-permisos-carnes/prueba-aptitud-licencia-caza', l: 'Sede electrónica: prueba de aptitud para la licencia de caza' }, { k: 'foto', w: 'Alectoris_rufa', cap: 'Perdiz roja: identificar especies cinegéticas y protegidas es parte obligatoria del examen.', alt: 'Perdiz roja en un campo de cereal', fb: 'foto' }],
        fx: 'El <b>Jägerprüfung</b> alemán combina examen escrito, oral y de tiro, y suele requerir más de 100 horas de curso. En <b>Suecia</b> el examen incluye pruebas de tiro con rifle a figuras de alce.',
        caso: { s: 'Te mudas a Madrid desde Extremadura, donde aprobaste el examen del cazador en 2019.', q: '¿Tienes que volver a examinarte en Madrid?', o: [
          { t: 'Sí, cada comunidad exige su examen.', ok: false, w: 'La Ley 4/2026 exime a quien acredite haber superado el examen en otra comunidad.' },
          { t: 'No, si acredito que aprobé el examen en Extremadura.', ok: true, w: 'Exacto: art. 28.5.b. Guarda el certificado de aptitud.' },
          { t: 'Solo si quiero cazar caza mayor.', ok: false, w: 'El examen es único para cazar, sin distinguir mayor y menor.' }] },
        ex: [
          { t: 'num', q: '¿Cuántas preguntas tenía el test del examen del cazador en la convocatoria madrileña de 2022?', a: 30, tol: 0, u: 'preguntas', e: '30 preguntas con tres opciones y 1 h 30 min de tiempo máximo.' },
          { t: 'mc', q: '¿Qué entidad imparte el curso homologado para el examen en Madrid?', o: ['La Guardia Civil', 'La Federación Madrileña de Caza', 'El Ayuntamiento de Madrid'], a: 1, e: 'La Federación Madrileña de Caza es la entidad homologada.' },
          { t: 'tf', q: 'Quien tenía licencia de caza expedida antes del 25 de abril de 2015 está exento del examen.', a: true, e: 'Art. 28.5.a de la Ley 4/2026.' },
          { t: 'match', q: 'Empareja cada bloque obligatorio del examen con un ejemplo.', p: [['Normativa', 'Periodos hábiles y documentación'], ['Especies', 'Distinguir una codorniz de una perdiz pardilla'], ['Armas y medios', 'Munición permitida en caza mayor'], ['Seguridad y sanidad', 'Distancias de seguridad y triquina']], e: 'El art. 28.2 fija esos cuatro bloques mínimos.' },
          { t: 'mc', q: 'Un cazador que aprobó el examen en Francia y se instala en Madrid…', o: ['Debe examinarse de nuevo', 'Está exento si lo acredita', 'No puede cazar en España'], a: 1, e: 'La exención alcanza al examen superado «en otro Estado».' },
          { t: 'open', q: '¿Qué parte del examen crees que te costará más y cómo vas a prepararla?' }
        ],
        r: ['El examen es obligatorio en Madrid salvo exenciones.', 'Contenido mínimo: normativa, especies, armas y medios, seguridad y sanidad.', 'Exentos: licencias anteriores al 25-4-2015 y quien aprobó en otra comunidad u otro país.'],
        src: [BOE_MAD, EXAM]
      },
      // 5
      {
        id: 'm1-05', t: 'La licencia de caza y la licencia interautonómica', min: 12, lvl: 1,
        obj: 'Entender qué acredita la licencia, dónde vale y cómo funciona la interautonómica.',
        c: [
          { h: 'Qué es la licencia', p: '<p>La licencia de caza es el documento que acredita que <b>cumples los requisitos</b>, has superado el examen (o estás exento) y has <b>pagado las tasas</b>. La expide la consejería competente. Tipos, validez y procedimiento los fijará el reglamento (art. 27.3).</p><p>Una licencia autonómica <b>solo vale en su comunidad</b>, salvo acuerdos de reciprocidad (art. 27.4).</p>' },
          { h: 'La licencia interautonómica', p: '<p>Desde el convenio publicado en el <b>BOE del 10 de marzo de 2026</b>, una sola licencia permite cazar en <b>10 comunidades</b>: Andalucía, Aragón, Castilla-La Mancha, Castilla y León, Comunitat Valenciana, Extremadura, Galicia, Madrid, Principado de Asturias y Región de Murcia.</p><ul><li><b>Tasa:</b> 70 € (caza).</li><li><b>Validez:</b> un año desde su expedición.</li><li><b>Requisito:</b> tener una licencia de caza en vigor de alguna de esas comunidades y no estar inhabilitado en ninguna.</li></ul><div class="nota">Si cazas fuera de esas 10 (Cataluña, País Vasco, Navarra, Cantabria, La Rioja, Baleares, Canarias), necesitas la licencia de esa comunidad.</div>' }
        ],
        v: [{ k: 'dia', d: 'ruta-licencia', cap: 'La interautonómica se pide sobre una licencia autonómica vigente.' }, { k: 'link', u: 'https://boe.es/boe/dias/2026/03/10/pdfs/BOE-A-2026-5597.pdf', l: 'Convenio de licencia interautonómica (BOE 10-3-2026)' }],
        fx: 'En la <b>UE</b> no existe una licencia de caza europea: cada país exige la suya o un permiso de visitante. Lo que sí es europeo es la <b>Tarjeta Europea de Armas de Fuego</b>, para viajar con las armas.',
        caso: { s: 'Cazas en Madrid y Guadalajara, y este año te invitan a una montería en Huesca y a una batida de jabalí en Navarra.', q: '¿Qué licencias necesitas?', o: [
          { t: 'Solo la de Madrid.', ok: false, w: 'La de Madrid no vale en Castilla-La Mancha, Aragón ni Navarra sin acuerdo.' },
          { t: 'La interautonómica (que cubre Madrid, Castilla-La Mancha y Aragón) y la licencia de Navarra.', ok: true, w: 'Navarra no está en el convenio: allí necesitas su licencia.' },
          { t: 'La interautonómica, que vale en toda España.', ok: false, w: 'Solo vale en las 10 comunidades firmantes.' }] },
        ex: [
          { t: 'num', q: '¿Cuántas comunidades autónomas cubre la licencia interautonómica de caza desde 2026?', a: 10, tol: 0, u: 'comunidades', e: 'Diez, con Andalucía y Castilla-La Mancha incorporadas por primera vez.' },
          { t: 'num', q: '¿Cuál es la tasa de la licencia interautonómica de caza?', a: 70, tol: 0, u: '€', e: '70 € para la caza y 25 € para la pesca continental.' },
          { t: 'tf', q: 'La licencia interautonómica de caza permite cazar en Navarra.', a: false, e: 'Navarra no forma parte del convenio.' },
          { t: 'mc', q: 'Para pedir la interautonómica hace falta…', o: ['Tener licencia de caza vigente de una comunidad firmante', 'Haber cazado 5 años', 'Ser socio de una federación'], a: 0, e: 'Y no estar inhabilitado para cazar en ninguna de las comunidades firmantes.' },
          { t: 'mc', q: '¿Cuánto dura la licencia interautonómica?', o: ['Un año desde su expedición', 'Hasta el 31 de diciembre', 'Cinco años'], a: 0, e: 'Un año contado desde la fecha de expedición.' },
          { t: 'open', q: '¿Te compensa la interautonómica según dónde piensas cazar? Haz la cuenta con tus comunidades.' }
        ],
        r: ['La licencia autonómica solo vale en su comunidad, salvo reciprocidad.', 'La interautonómica (70 €, un año) cubre 10 comunidades, Madrid incluida.', 'Fuera de esas 10 necesitas la licencia de cada comunidad.'],
        src: [INTER, MAPA, BOE_MAD]
      },
      // 6
      {
        id: 'm1-06', t: 'El seguro obligatorio y la responsabilidad por daños', min: 11, lvl: 1,
        obj: 'Saber qué cubre el seguro obligatorio y quién responde de los daños en una cacería.',
        c: [
          { h: 'Seguro obligatorio', p: '<p>Todo cazador que usa <b>armas de fuego</b> debe tener un <b>seguro de responsabilidad civil</b> (RD 63/1994; art. 26.1.g de la Ley 4/2026). Cubre los <b>daños corporales a terceros</b> con un límite legal de <b>90.151,82 € por víctima</b>. Sin seguro no puedes cazar con armas.</p><p>Casi todos los cazadores añaden un <b>seguro voluntario</b>: amplía ese límite y cubre daños materiales, accidentes propios, perros o defensa jurídica.</p>' },
          { h: 'Quién paga los daños', p: '<p>El cazador <b>indemniza los daños</b> que cause, salvo culpa o negligencia del perjudicado (art. 29). Si no se puede identificar al autor entre los miembros de una partida, <b>responden todos solidariamente</b>.</p><div class="nota">Por eso importa saber quién disparó, respetar los sectores y que el organizador conozca la lista de cazadores.</div>' }
        ],
        v: [{ k: 'link', u: 'https://www.boe.es/eli/es/rd/1994/01/21/63', l: 'Real Decreto 63/1994 (BOE)' }],
        fx: 'En <b>Alemania</b> el seguro de responsabilidad del cazador (Jagdhaftpflicht) es requisito para el permiso anual, con mínimos de cobertura más altos. En muchos países africanos los cotos piden un seguro de viaje con evacuación médica.',
        caso: { s: 'En una batida, un perdigón rebota y hiere en la mano a un batidor. Nadie sabe con seguridad de qué puesto salió.', q: '¿Qué ocurre con la responsabilidad?', o: [
          { t: 'Nadie paga porque no se sabe quién fue.', ok: false, w: 'La ley prevé la responsabilidad solidaria de los miembros de la partida.' },
          { t: 'Responden solidariamente los miembros de la partida, y sus seguros.', ok: true, w: 'Art. 29 de la Ley 4/2026: responsabilidad solidaria cuando no se identifica al autor.' },
          { t: 'Paga solo el organizador.', ok: false, w: 'El organizador tiene obligaciones de seguridad, pero la ley habla de la responsabilidad de los participantes.' }] },
        ex: [
          { t: 'mc', q: '¿Cuál es el límite de cobertura por víctima del seguro obligatorio del cazador?', o: ['30.000 €', '90.151,82 €', '1.000.000 €'], a: 1, e: '90.151,82 € por víctima en daños corporales (RD 63/1994). El seguro voluntario puede ampliarlo.' },
          { t: 'mc', q: '¿Qué daños cubre el seguro obligatorio?', o: ['Daños corporales a terceros', 'Daños a tu propio perro', 'Robo de tu escopeta'], a: 0, e: 'El obligatorio cubre daños a personas; lo demás, el voluntario.' },
          { t: 'tf', q: 'En Madrid, el seguro de responsabilidad civil es obligatorio cuando se usan armas de fuego.', a: true, e: 'Art. 26.1.g de la Ley 4/2026.' },
          { t: 'tf', q: 'Si en una partida no se identifica al autor del daño, no responde nadie.', a: false, e: 'Responden solidariamente los miembros de la partida.' },
          { t: 'match', q: 'Empareja cada situación con el seguro que la cubriría.', p: [['Herida a un batidor', 'Obligatorio de responsabilidad civil'], ['Jabalí que destroza tu perro', 'Voluntario (perros)'], ['Te tuerces el tobillo', 'Voluntario (accidentes)']], e: 'El obligatorio solo cubre daños corporales a terceros.' },
          { t: 'open', q: 'Revisa qué cubre tu seguro (o el que vas a contratar): ¿qué coberturas voluntarias te parecen imprescindibles?' }
        ],
        r: ['El seguro de responsabilidad civil es obligatorio para cazar con armas de fuego.', 'Cubre daños corporales a terceros hasta 90.151,82 € por víctima; el voluntario amplía.', 'Si no se identifica al autor, responde solidariamente toda la partida.'],
        src: [SEG, BOE_MAD]
      },
      // 7
      {
        id: 'm1-07', t: 'La documentación que llevas encima', min: 10, lvl: 1,
        obj: 'Saber qué documentos debes llevar al cazar y cómo mostrarlos.',
        c: [
          { h: 'Lista del art. 26.1', p: '<ol><li><b>DNI</b> o documento de identidad.</li><li><b>Licencia de caza</b> válida en Madrid.</li><li>Si usas armas: <b>licencias y guías</b> exigidas por la legislación de armas.</li><li>Si usas medios especiales: su <b>autorización</b>.</li><li><b>Autorización escrita del titular</b> del coto o arrendatario, con al menos especies, modalidades, cupos diarios y número de jornadas. No hace falta si el titular, el arrendatario o el organizador de la cacería están presentes.</li><li><b>Autorizaciones especiales</b> si las necesitas.</li><li><b>Seguro de responsabilidad civil</b> si usas armas de fuego.</li><li><b>Documentación de los perros</b> y demás animales auxiliares.</li></ol>' },
          { h: 'Formato digital', p: '<p>Debes mostrarla a los agentes cuando te la pidan, <b>en cualquier formato o soporte oficial</b> (art. 26.3): sirve la versión digital oficial. Lleva el móvil cargado y copias accesibles sin cobertura.</p>' }
        ],
        v: [{ k: 'dia', d: 'documentos', cap: 'Lista de comprobación antes de salir de casa.' }],
        fx: 'En <b>Reino Unido</b> se lleva el certificado de escopeta (Shotgun Certificate) o de arma de fuego (Firearm Certificate) de la policía; para caza de aves se necesita además el permiso del dueño del terreno.',
        caso: { s: 'En un control, un agente forestal te pide la documentación. Llevas licencia, DNI, licencia E y guía, pero el seguro está en un correo electrónico y no tienes cobertura.', q: '¿Qué te habría evitado el problema?', o: [
          { t: 'Nada, el seguro no hay que llevarlo.', ok: false, w: 'Es documentación obligatoria si usas armas de fuego.' },
          { t: 'Llevar el justificante del seguro descargado en el móvil o en papel.', ok: true, w: 'Vale cualquier soporte oficial, pero tiene que poder mostrarse en el campo.' },
          { t: 'Decir que lo envío después y seguir cazando.', ok: false, w: 'No llevar la documentación obligatoria encima es infracción.' }] },
        ex: [
          { t: 'mc', q: '¿Cuándo no hace falta la autorización escrita del titular del coto?', o: ['Nunca hace falta', 'Cuando el titular, el arrendatario o el organizador de la cacería están presentes', 'Cuando cazas solo caza menor'], a: 1, e: 'Art. 26.1.e: su presencia sustituye a la autorización escrita.' },
          { t: 'tf', q: 'La versión digital oficial de tu licencia sirve para mostrarla a los agentes.', a: true, e: 'Art. 26.3: cualquier formato o soporte oficial.' },
          { t: 'mc', q: '¿Qué debe indicar como mínimo la autorización del titular?', o: ['Especies, modalidades, cupos diarios y número de jornadas', 'Solo tu nombre', 'El calibre de tu arma'], a: 0, e: 'Es el contenido mínimo que exige la ley.' },
          { t: 'ord', q: 'Ordena la comprobación antes de salir de casa (de lo personal a lo del coto).', o: ['DNI y licencia de caza', 'Licencia de armas y guías', 'Seguro de responsabilidad civil', 'Autorización del titular del coto'], e: 'Identidad y licencia, armas, seguro y, por último, el permiso del terreno.' },
          { t: 'match', q: 'Empareja documento y emisor.', p: [['Licencia de caza', 'Comunidad de Madrid'], ['Licencia E', 'Guardia Civil'], ['Autorización para cazar', 'Titular del coto'], ['Póliza de seguro', 'Aseguradora']], e: 'Cada papel lo emite un responsable distinto.' },
          { t: 'open', q: 'Prepara tu propia lista de comprobación para el día de caza: documentos, material y seguridad.' }
        ],
        r: ['DNI, licencia de caza, licencia y guías de armas, seguro y permiso del titular.', 'El permiso del titular debe fijar especies, modalidades, cupos y jornadas.', 'Vale el formato digital oficial, pero tiene que poder mostrarse en el campo.'],
        src: [BOE_MAD]
      },
      // 8
      {
        id: 'm1-08', t: 'Licencias de armas D y E: lo esencial', min: 13, lvl: 2,
        obj: 'Conocer qué ampara cada licencia de armas y sus condiciones básicas.',
        c: [
          { h: 'Dos licencias, dos tipos de arma', p: '<ul><li><b>Licencia D:</b> armas largas rayadas para caza mayor (rifles, categoría 2.ª, 2.2). Hasta <b>5 armas</b>. Validez <b>5 años</b>. Exige mayoría de edad.</li><li><b>Licencia E:</b> escopetas y otras armas de 3.ª categoría. Hasta <b>6 escopetas</b> (o 6 rifles de tiro deportivo) y <b>12 armas</b> en total. Validez <b>5 años</b>.</li><li>Solo puedes tener <b>una licencia D y una E</b>.</li><li>Cada arma tiene su <b>guía de pertenencia</b>, que la acompaña siempre.</li><li>Mayores de 67 años: la licencia se <b>visa a los 3 años</b> de su expedición.</li></ul>' },
          { h: 'Cómo se consigue', p: '<p>La tramita la <b>Intervención de Armas de la Guardia Civil</b>. Necesitas un <b>informe de aptitudes psicofísicas</b> (en un centro de reconocimiento autorizado), no tener antecedentes penales y aprobar las <b>pruebas</b>: un examen teórico de <b>20 preguntas tipo test</b> (apto con <b>16 aciertos</b>) y una prueba práctica de manejo.</p><div class="nota">Prepáralo en la sección <b>Examen de armas</b> de la app, con simulacros y práctica por temas.</div>' },
          { h: 'Caza y armas: dos permisos distintos', p: '<p>La licencia de caza (de la comunidad) te permite cazar; la licencia de armas (de la Guardia Civil), tener y usar el arma. Hacen falta las dos.</p>' }
        ],
        v: [{ k: 'dia', d: 'armas-licencias', cap: 'Licencias D y E de un vistazo.' }, { k: 'foto', w: 'Escopeta_de_dos_cañones', cap: 'Escopeta de dos cañones, el arma más común en caza menor (licencia E).', alt: 'Báscula de una escopeta de dos cañones', fb: 'armas-licencias' }],
        fx: 'Para cazar en otro país de la UE con tus armas necesitas la <b>Tarjeta Europea de Armas de Fuego</b>; muchos países exigen además una invitación del coto o un permiso de importación temporal. Fuera de la UE (por ejemplo, en Sudáfrica o Argentina) se tramita un permiso de importación temporal propio de cada país.',
        caso: { s: 'Ya tienes licencia E y tres escopetas. Te ofrecen un rifle del .30-06 para montería, «que con la E también vale».', q: '¿Qué haces?', o: [
          { t: 'Lo acepto: la E ampara armas de caza.', ok: false, w: 'Los rifles de caza mayor (2.2) requieren licencia D.' },
          { t: 'Saco antes la licencia D y hago la transferencia ante la Intervención de Armas.', ok: true, w: 'Correcto: licencia D y transferencia oficial con nueva guía a tu nombre.' },
          { t: 'Me lo quedo y lo uso solo en el coto.', ok: false, w: 'Tener un arma sin la licencia que la ampara es una infracción grave.' }] },
        ex: [
          { t: 'num', q: '¿Cuántos rifles de caza mayor ampara como máximo la licencia D?', a: 5, tol: 0, u: 'armas', e: 'Cinco armas de la categoría 2.2.' },
          { t: 'num', q: '¿Cuántos años es válida la licencia E?', a: 5, tol: 0, u: 'años', e: 'Cinco años (las de mayores de 67, visado a los tres).' },
          { t: 'mc', q: 'Un rifle de cerrojo del .308 para caza mayor se ampara con…', o: ['Licencia E', 'Licencia D', 'Licencia de caza'], a: 1, e: 'Las armas largas rayadas de caza mayor son 2.2: licencia D.' },
          { t: 'num', q: 'En el examen teórico de armas, ¿cuántas preguntas hay que acertar de 20 para ser apto?', a: 16, tol: 0, u: 'aciertos', e: 'Al menos 16 de 20.' },
          { t: 'match', q: 'Empareja cada arma con su licencia.', p: [['Escopeta superpuesta', 'Licencia E'], ['Rifle del .30-06', 'Licencia D'], ['Escopeta semiautomática', 'Licencia E'], ['Rifle de palanca del .45-70', 'Licencia D']], e: 'Ánima lisa: E. Rayada de caza mayor: D.' },
          { t: 'open', q: '¿Qué arma crees que necesitarás primero según la caza que quieres practicar, y por qué?' }
        ],
        r: ['Licencia D: rifles de caza mayor, hasta 5. Licencia E: escopetas, hasta 6 (12 armas en total).', 'Ambas valen 5 años y solo se puede tener una de cada; cada arma lleva su guía.', 'Examen teórico de 20 preguntas (apto con 16) más prueba práctica.'],
        src: [ARM, ['Guardia Civil · temarios del examen de armas', 'https://web.guardiacivil.es/export/sites/guardiaCivil/documentos/iarmas/temarios/tema4_es.pdf']]
      },
      // 9
      {
        id: 'm1-09', t: 'Terrenos cinegéticos: reservas, zonas de caza controlada y cotos', min: 12, lvl: 2,
        obj: 'Distinguir los tipos de terreno y saber dónde se puede cazar.',
        c: [
          { h: 'Cinegéticos y no cinegéticos', p: '<p>En Madrid (art. 11) los terrenos son:</p><ul><li><b>Cinegéticos:</b> reservas regionales de caza, zonas de caza controlada y cotos de caza.</li><li><b>No cinegéticos:</b> suelo urbano, zonas de seguridad y vedados.</li></ul><p>Solo se caza en terrenos cinegéticos, con permiso de su titular y según su plan técnico.</p>' },
          { h: 'Cada figura', p: '<ul><li><b>Reserva regional de caza:</b> se declara por decreto; el derecho de caza es de la Comunidad (por ejemplo, la Reserva Regional de Caza de Sonsaz, en la Sierra Norte).</li><li><b>Zona de caza controlada:</b> se declara por orden sobre terrenos donde la Comunidad tiene el derecho de caza; más de 250 ha.</li><li><b>Coto de caza:</b> superficie continua de terreno no urbano. Mínimo <b>250 ha</b> (coto de pelo: <b>50 ha</b>, para conejo, liebre y zorro). El titular debe tener el derecho de caza de al menos el <b>75 %</b> de la superficie.</li></ul><p>Los caminos, carreteras, vías pecuarias, cauces y vías férreas <b>no rompen la continuidad</b> de un coto.</p>' },
          { h: 'Señalización', p: '<p>Los cotos se señalizan en su perímetro. Entrar con armas listas en un terreno de régimen especial señalizado sin permiso es infracción.</p>' }
        ],
        v: [{ k: 'foto', w: 'Hayedo_de_Montejo', cap: 'Hayedo de Montejo, en la Sierra Norte de Madrid, la comarca de la Reserva Regional de Caza de Sonsaz.', alt: 'Bosque de hayas de la Sierra Norte madrileña', fb: 'foto' }],
        fx: 'En <b>Estados Unidos</b> se caza mucho en terreno público (bosques nacionales) con licencia estatal y precintos (tags); en el <b>Reino Unido</b> el derecho de caza va con la tierra y se arrienda por fincas, sin licencia de caza general.',
        caso: { s: 'Ves una finca de 200 ha sin carteles. El dueño, conocido tuyo, te dice que cazar en ella «es como un coto».', q: '¿Puedes cazar allí?', o: [
          { t: 'Sí, con permiso del dueño basta.', ok: false, w: 'Sin estar constituida como coto u otro terreno cinegético, no es terreno donde se pueda cazar.' },
          { t: 'No, salvo que esté constituida como terreno cinegético, con su plan técnico y señalización.', ok: true, w: 'Un terreno sin acotar es vedado: no se caza en él.' },
          { t: 'Sí, pero solo caza menor.', ok: false, w: 'Ni mayor ni menor: es vedado.' }] },
        ex: [
          { t: 'num', q: '¿Cuál es la superficie mínima de un coto de caza en Madrid con la Ley 4/2026?', a: 250, tol: 0, u: 'ha', e: 'Art. 16.1: 250 ha (coto de pelo, 50 ha).' },
          { t: 'mc', q: '¿Qué especies se cazan en un coto de pelo?', o: ['Conejo, liebre y zorro', 'Ciervo y jabalí', 'Perdiz y codorniz'], a: 0, e: 'Art. 16.6: cotos de pelo para conejo, liebre y zorro.' },
          { t: 'tf', q: 'Una carretera que atraviesa una finca rompe la continuidad del coto.', a: false, e: 'Art. 15.b: cauces, vías pecuarias, carreteras y vías férreas no interrumpen la continuidad.' },
          { t: 'match', q: 'Empareja cada terreno con su tipo.', p: [['Reserva regional', 'Cinegético'], ['Coto de caza', 'Cinegético'], ['Zona de seguridad', 'No cinegético'], ['Vedado', 'No cinegético']], e: 'Art. 11 de la Ley 4/2026.' },
          { t: 'num', q: '¿Qué porcentaje mínimo de la superficie debe tener en derechos de caza el titular de un coto?', a: 75, tol: 0, u: '%', e: 'Art. 16.2.a: al menos el 75 %.' },
          { t: 'open', q: '¿Qué ventajas e inconvenientes ves en cazar en una reserva regional frente a un coto privado?' }
        ],
        r: ['Solo se caza en terrenos cinegéticos: reservas regionales, zonas de caza controlada y cotos.', 'Coto mínimo de 250 ha (pelo, 50 ha); el titular controla al menos el 75 %.', 'Suelo urbano, zonas de seguridad y vedados son no cinegéticos.'],
        src: [BOE_MAD]
      },
      // 10
      {
        id: 'm1-10', t: 'El plan técnico de caza', min: 12, lvl: 2,
        obj: 'Entender qué es el plan técnico y por qué condiciona todo lo que se caza en un coto.',
        c: [
          { h: 'Sin plan técnico no se caza', p: '<p>Un <b>plan técnico de caza aprobado</b> y en vigor es condición necesaria para cazar en un coto (art. 47.2). Es el documento de gestión: dice <b>qué especies, cuántas, cuándo y cómo</b>.</p><p>Contenido mínimo: <b>inventario</b> de especies validado por personal formado, <b>zonificación</b>, temporadas, periodos y días hábiles, y <b>modalidades, especies y cupos</b>.</p>' },
          { h: 'Quién y cuánto dura', p: '<ul><li>Lo elabora el titular y lo firma un <b>técnico competente</b> (titulación forestal universitaria u otras que fije el reglamento).</li><li>Vigencia de <b>5 temporadas</b> en cotos; 10 en reservas y zonas de caza controlada.</li><li>Cada temporada, una <b>memoria anual</b> con los resultados, en el mes siguiente al fin de temporada.</li><li>Los cotos deben reservar al menos un <b>10 %</b> de su superficie como zona de reserva.</li></ul><div class="nota">Si una cacería no está en el plan técnico, no se puede hacer. Si se abate algo que el plan no prevé, es infracción grave.</div>' }
        ],
        v: [{ k: 'foto', w: 'Cervus_elaphus', cap: 'Los cupos de ciervo de un coto salen del inventario y del plan técnico.', alt: 'Ciervo macho en un claro de monte', fb: 'ciervo' }],
        fx: 'En <b>Escocia</b> la gestión del ciervo se coordina por grupos de fincas (Deer Management Groups) con censos y planes de extracción conjuntos. En <b>Suecia</b> los cupos de alce se fijan por áreas de gestión con datos de censo y daños forestales.',
        caso: { s: 'Eres socio de un coto. A mitad de temporada hay muchos jabalíes dañando cultivos y el presidente propone «hacer un gancho más, aunque no esté en el plan, y ya se apunta en la memoria».', q: '¿Qué propones?', o: [
          { t: 'Hacerlo y apuntarlo después.', ok: false, w: 'Las modalidades y cacerías colectivas deben estar en el plan y autorizadas antes.' },
          { t: 'Pedir la modificación del plan o una autorización de control por daños a la consejería antes de cazar.', ok: true, w: 'Existen vías legales: modificar el plan o pedir una autorización excepcional por daños.' },
          { t: 'Hacerlo de noche para que no se note.', ok: false, w: 'Ilegal y peligroso.' }] },
        ex: [
          { t: 'num', q: '¿Cuántas temporadas dura en general el plan técnico de un coto en Madrid?', a: 5, tol: 0, u: 'temporadas', e: 'Art. 44.2 y 47.4.d: cinco temporadas (diez en reservas y zonas de caza controlada).' },
          { t: 'mc', q: '¿Qué contiene como mínimo un plan técnico?', o: ['Inventario, zonificación, periodos y modalidades con cupos', 'Solo la lista de socios', 'Las tasas pagadas'], a: 0, e: 'Art. 47.4.a.' },
          { t: 'tf', q: 'Se puede cazar en un coto aunque su plan técnico no esté aprobado, si se pagan las tasas.', a: false, e: 'El plan técnico aprobado es condición necesaria para cazar en un coto.' },
          { t: 'num', q: '¿Qué porcentaje mínimo del coto debe quedar como zona de reserva?', a: 10, tol: 0, u: '%', e: 'Art. 56.1: al menos el 10 % de lo acotado.' },
          { t: 'ord', q: 'Ordena el ciclo de gestión de un coto.', o: ['Inventario de especies', 'Redacción del plan técnico por un técnico competente', 'Aprobación por orden', 'Cacerías según el plan', 'Memoria anual de resultados'], e: 'Se conoce lo que hay, se planifica, se aprueba, se caza y se rinden cuentas.' },
          { t: 'open', q: 'Si fueras presidente de un coto, ¿qué datos recogerías cada temporada para que el siguiente plan sea mejor?' }
        ],
        r: ['Sin plan técnico aprobado no se caza en un coto.', 'Fija inventario, zonas, periodos, modalidades y cupos; lo firma un técnico competente.', 'Dura 5 temporadas en cotos, con memoria anual y un 10 % de zona de reserva.'],
        src: [BOE_MAD]
      },
      // 11
      {
        id: 'm1-11', t: 'Periodos hábiles, días y horario', min: 13, lvl: 2,
        obj: 'Conocer los periodos, días y horario de caza en Madrid y sus excepciones.',
        c: [
          { h: 'La temporada', p: '<p>La temporada va del <b>1 de abril al 31 de marzo</b>. Los periodos generales están en el <b>anexo II</b> de la Ley 4/2026 y pueden ajustarse por orden o por los planes técnicos con justificación.</p><ul><li><b>Media veda:</b> del 20 de agosto al 22 de septiembre (codorniz, tórtola, urraca, corneja, paloma bravía, paloma torcaz, conejo y zorro).</li><li><b>Caza menor:</b> del 8 de octubre al 8 de febrero. Días hábiles: <b>jueves, sábados, domingos y festivos</b>.</li><li><b>Ciervo, gamo y muflón:</b> rececho del 1 de septiembre al 7 de octubre; del 8 de octubre al 21 de febrero, en todas las modalidades.</li><li>Corzo, cabra montés y jabalí tienen periodos propios. La caza mayor se practica <b>todos los días</b> hábiles.</li><li><b>Caza intensiva:</b> del 1 de septiembre al 31 de marzo.</li></ul>' },
          { h: 'El horario', p: '<p>Se caza desde <b>una hora antes de la salida del sol hasta una hora después de su puesta</b>, según las tablas oficiales (art. 31). No se aplica a los <b>aguardos o esperas</b> de caza mayor ni a los <b>puestos fijos</b> de caza menor. Al volver de un aguardo se pueden portar armas, pero <b>no listas para su uso</b>.</p>' },
          { h: 'Días en que no se caza', p: '<p>No se caza en <b>días de fortuna</b> (incendios, inundaciones…), en caza menor con la <b>nieve</b> cubriendo el suelo de forma continua, ni en caza mayor con más de <b>15 cm de nieve</b> de media en la mancha (salvo cacerías colectivas de jabalí).</p>' }
        ],
        v: [{ k: 'dia', d: 'calendario-madrid', cap: 'Periodos principales del anexo II de la Ley 4/2026.' }],
        fx: 'En <b>Francia</b> la apertura general de la caza la fija cada departamento por orden del prefecto. En <b>Estados Unidos</b> cada estado publica cada año su «hunting regulations digest» con temporadas por especie, zona y arma.',
        caso: { s: 'Es martes 12 de noviembre, temporada de caza menor en Madrid. Tienes el día libre y quieres salir a por perdices.', q: '¿Puedes?', o: [
          { t: 'Sí, estamos en temporada.', ok: false, w: 'En caza menor solo son hábiles jueves, sábados, domingos y festivos.' },
          { t: 'No, salvo que sea festivo: el martes no es día hábil de caza menor.', ok: true, w: 'Cazar en día inhábil dentro del periodo hábil es infracción leve.' },
          { t: 'Sí, si es en un coto privado.', ok: false, w: 'Los días hábiles se aplican también en cotos, salvo que el plan técnico justifique otros.' }] },
        ex: [
          { t: 'mc', q: '¿Qué días son hábiles para la caza menor en Madrid?', o: ['Todos los días', 'Jueves, sábados, domingos y festivos', 'Solo fines de semana'], a: 1, e: 'Anexo II de la Ley 4/2026.' },
          { t: 'mc', q: '¿Cuándo es la media veda en Madrid?', o: ['Del 20 de agosto al 22 de septiembre', 'Del 1 al 31 de julio', 'Del 8 de octubre al 8 de febrero'], a: 0, e: 'Media veda: 20 de agosto–22 de septiembre.' },
          { t: 'tf', q: 'El horario general de una hora antes del orto a una hora después del ocaso no se aplica a los aguardos de caza mayor.', a: true, e: 'Art. 31.2.' },
          { t: 'num', q: 'Cazas al salto. El sol se pone a las 17:50 y desde donde estás tardas 40 minutos en volver al coche. ¿Cuántos minutos te sobran antes de que acabe el horario hábil?', a: 20, tol: 0, u: 'min', e: 'El horario termina una hora después de la puesta (18:50). Si sales a las 17:50 llegas a las 18:30: te sobran 20 minutos.' },
          { t: 'num', q: '¿A partir de cuántos centímetros de nieve media en la mancha no se puede cazar caza mayor (salvo cacerías colectivas de jabalí)?', a: 15, tol: 0, u: 'cm', e: 'Art. 50.2.a: más de 15 cm.' },
          { t: 'open', q: 'Mira la orden de vedas o la web de la Comunidad de Madrid y anota los periodos de corzo, jabalí y cabra montés.' }
        ],
        r: ['Temporada del 1 de abril al 31 de marzo; menor del 8 de octubre al 8 de febrero; media veda del 20 de agosto al 22 de septiembre.', 'Caza menor: jueves, sábados, domingos y festivos; caza mayor, todos los días.', 'Horario: de una hora antes del orto a una hora después del ocaso, salvo aguardos y puestos fijos.'],
        src: [BOE_MAD, MAD]
      },
      // 12
      {
        id: 'm1-12', t: 'Medios y métodos prohibidos', min: 13, lvl: 2,
        obj: 'Saber qué armas, munición, aparatos y prácticas están prohibidos al cazar.',
        c: [
          { h: 'Armas y munición', p: '<ul><li>Permitidas: rifles para caza mayor, escopetas, armas blancas y arcos (art. 33).</li><li>Prohibidas para cazar: <b>semiautomáticas con cargador de más de dos cartuchos</b>, armas de aire comprimido, el <b>.22 de percusión anular</b> y calibres menores, y las que disparan proyectiles paralizantes.</li><li>Prohibidos los <b>cartuchos de postas</b>: dos o más proyectiles de 2,5 g o más, o de 4,5 mm o más de diámetro.</li><li>En caza mayor no se permiten <b>cartuchos de perdigones</b> (art. 38.6).</li><li><b>Munición sin plomo</b> obligatoria a menos de 100 m de embalses y humedales catalogados.</li></ul>' },
          { h: 'Aparatos', p: '<ul><li>Prohibidas las fuentes de luz para iluminar el blanco y los visores <b>nocturnos o térmicos</b> para cazar o localizar (art. 34).</li><li>Excepciones en aguardos nocturnos de caza mayor: una luz del espectro visible solo en el momento del disparo, y dispositivos térmicos o nocturnos para <b>localizar</b>, siempre que <b>no vayan acoplados al arma</b>.</li><li>Prohibidos los <b>silenciadores</b>; los <b>drones</b> como ayuda a la caza, salvo autorización.</li></ul>' },
          { h: 'Prácticas', p: '<p>Entre otras (art. 50): disparar <b>sin reconocer la especie</b> (o su edad y sexo cuando se exija), cazar desde <b>vehículos</b>, aeronaves o embarcaciones, <b>abandonar vainas</b>, cazar en <b>retranca</b> (a menos de 250 m de la línea de escopetas en ojeos de menor, 500 m en colectivas de mayor) o atraer caza de terrenos ajenos. La Ley 42/2007 prohíbe en toda España los métodos masivos o no selectivos: lazos, cepos, venenos, explosivos o liga.</p>' }
        ],
        v: [{ k: 'foto', w: 'Anas_platyrhynchos', cap: 'Ánade real: en humedales está prohibido el plomo (y a menos de 100 m).', alt: 'Ánade real macho nadando', fb: 'foto' }],
        fx: 'El <b>Reglamento (UE) 2021/57</b> prohíbe, desde febrero de 2023, disparar o llevar perdigones de plomo en humedales y a menos de 100 m de ellos en toda la UE. En <b>Dinamarca</b> el plomo está prohibido en todos los cartuchos de escopeta desde 1996.',
        caso: { s: 'En un aguardo nocturno de jabalí, un compañero ha montado un visor térmico en su rifle «porque así es más seguro identificar».', q: '¿Qué le dices?', o: [
          { t: 'Que es legal porque ayuda a identificar.', ok: false, w: 'La ley permite el térmico para localizar, pero no acoplado al arma.' },
          { t: 'Que debe desmontarlo: puede usar un térmico de mano para localizar, no uno acoplado al rifle.', ok: true, w: 'Art. 34.5 de la Ley 4/2026.' },
          { t: 'Que solo es ilegal si dispara.', ok: false, w: 'Usarlo acoplado al arma para cazar ya es ilegal.' }] },
        ex: [
          { t: 'mc', q: 'Una escopeta semiautomática es legal para cazar en Madrid si…', o: ['Su cargador admite como máximo dos cartuchos', 'Es del calibre 20', 'Lleva silenciador'], a: 0, e: 'Art. 33.1: se excluyen las semiautomáticas con cargador de más de dos cartuchos.' },
          { t: 'tf', q: 'En un aguardo nocturno de jabalí en Madrid se puede usar una cámara térmica de mano para localizar.', a: true, e: 'Siempre que no vaya acoplada al arma (art. 34.5).' },
          { t: 'num', q: '¿A qué distancia mínima de un humedal catalogado ya no es obligatoria la munición sin plomo según la ley madrileña?', a: 100, tol: 0, u: 'm', e: 'Art. 33.5: obligatoria a menos de 100 m de embalses y humedales catalogados.' },
          { t: 'match', q: 'Empareja cada práctica con su situación legal.', p: [['Rececho con rifle del .270', 'Permitido'], ['Cartucho de postas para jabalí', 'Prohibido'], ['Lazo para conejos', 'Prohibido'], ['Térmico acoplado al rifle', 'Prohibido']], e: 'Las postas, los lazos y los visores acoplados están prohibidos.' },
          { t: 'num', q: '¿A partir de qué peso por proyectil un cartucho de dos o más proyectiles se considera de postas?', a: 2.5, tol: 0, u: 'g', e: 'Art. 33.2: 2,5 g o más, o diámetro de 4,5 mm o más.' },
          { t: 'open', q: '¿Por qué crees que la ley prohíbe disparar sin reconocer la especie, incluso si «seguro que es un jabalí»?' }
        ],
        r: ['Prohibidas las postas, el aire comprimido, el .22 anular y las semiautomáticas de más de dos cartuchos.', 'Prohibidos luces, silenciadores, drones sin permiso y visores nocturnos acoplados al arma.', 'Nunca se dispara sin identificar la pieza; nada de cazar desde vehículos ni dejar vainas.'],
        src: [BOE_MAD, L42]
      },
      // 13
      {
        id: 'm1-13', t: 'Cacerías colectivas: autorización y organización', min: 13, lvl: 3,
        obj: 'Conocer los requisitos legales de monterías, ganchos y batidas.',
        c: [
          { h: 'Tres modalidades colectivas de caza mayor', p: '<ul><li><b>Montería:</b> con perros y/o batidores; mínimo <b>500 ha</b>; un puesto cada 10 ha y una rehala cada 40 ha.</li><li><b>Gancho:</b> entre 250 y menos de 500 ha; un puesto cada 10 ha y una rehala cada 40 ha.</li><li><b>Batida:</b> entre 50 y menos de 250 ha; un puesto cada 15 ha y una rehala cada 50 ha.</li></ul><p>Una <b>rehala</b> tiene entre <b>18 y 40 perros</b>.</p>' },
          { h: 'Autorización y organizador', p: '<ul><li>Monterías, ganchos y batidas requieren <b>autorización</b> de la Comunidad (art. 38.1).</li><li>Se designa un <b>organizador</b>, cuya presencia es obligatoria, con el <b>listado</b> de todos los participantes (cazadores, rehaleros, perreros), que debe entregar a los agentes si lo piden.</li><li>Las vías de acceso se señalizan <b>48 horas antes</b> avisando de la cacería.</li><li>Rehaleros y perreros no pueden llevar armas de fuego ni arcos; sí armas blancas para rematar.</li><li>Los resultados se comunican por vía telemática en <b>15 días</b>.</li><li>Celebrar una cacería colectiva sin autorización es infracción <b>muy grave</b>.</li></ul>' }
        ],
        v: [{ k: 'dia', d: 'colectivas', cap: 'Superficies y densidad de puestos y rehalas (anexo III).' }, { k: 'foto', w: 'Rehala', cap: 'La rehala, protagonista de la montería española.', alt: 'Perros de rehala en el monte', fb: 'foto' }],
        fx: 'Las <b>batidas</b> (Drückjagd) alemanas y centroeuropeas se organizan con puestos elevados, perros de corto alcance y normas de tiro muy estrictas, a menudo con munición sin plomo obligatoria en montes públicos.',
        caso: { s: 'El día de la montería, un amigo del organizador llega tarde y quiere ocupar un puesto libre sin estar en la lista.', q: '¿Qué debería hacer el organizador?', o: [
          { t: 'Dejarle un puesto, hay sitio.', ok: false, w: 'Todos los participantes deben figurar en el listado, que es parte del control y la seguridad.' },
          { t: 'Incluirlo en el listado, comprobar su documentación y explicarle las normas antes de colocarlo; si no es posible, no participa.', ok: true, w: 'El organizador responde de la lista y de comunicar las medidas de seguridad.' },
          { t: 'Que vaya con un rehalero y lleve el rifle.', ok: false, w: 'Los rehaleros no pueden ir armados con armas de fuego, y él tampoco puede ir sin puesto.' }] },
        ex: [
          { t: 'num', q: '¿Cuál es la superficie mínima de una montería en Madrid?', a: 500, tol: 0, u: 'ha', e: 'Anexo III de la Ley 4/2026.' },
          { t: 'match', q: 'Empareja modalidad y superficie.', p: [['Montería', '500 ha o más'], ['Gancho', '250 a menos de 500 ha'], ['Batida', '50 a menos de 250 ha']], e: 'Anexo III.' },
          { t: 'num', q: '¿Cuántos puestos como máximo tendría un gancho de 300 ha (un puesto cada 10 ha)?', a: 30, tol: 0, u: 'puestos', e: '300 ha ÷ 10 ha por puesto = 30 puestos.' },
          { t: 'mc', q: '¿Con cuánta antelación se señalizan las vías de acceso a una montería?', o: ['24 horas', '48 horas', '7 días'], a: 1, e: 'Art. 40.2.a: 48 horas antes.' },
          { t: 'tf', q: 'Un perrero puede llevar escopeta para rematar jabalíes agarrados por los perros.', a: false, e: 'Solo arma blanca; además, está prohibido disparar sobre piezas sujetas por los perros.' },
          { t: 'open', q: '¿Qué le pedirías tú a un organizador antes de apuntarte a una montería?' }
        ],
        r: ['Montería ≥ 500 ha, gancho 250–500 ha, batida 50–250 ha; rehala de 18 a 40 perros.', 'Todas requieren autorización, organizador presente y listado de participantes.', 'Accesos señalizados 48 h antes y resultados comunicados en 15 días.'],
        src: [BOE_MAD]
      },
      // 14
      {
        id: 'm1-14', t: 'Zonas de seguridad y distancias', min: 13, lvl: 3,
        obj: 'Saber dónde no se pueden llevar armas listas y hacia dónde no se puede disparar.',
        c: [
          { h: 'Qué son las zonas de seguridad', p: '<p>Son terrenos donde deben extremarse las precauciones (art. 24): autopistas, autovías, carreteras, caminos de uso público y vías férreas; el dominio público hidráulico cuando está vallado; jardines, parques, áreas recreativas, campamentos y recintos deportivos; vías pecuarias; aeropuertos y helipuertos; y los lugares declarados por orden.</p>' },
          { h: 'Distancias: sin armas listas para su uso (art. 41)', p: '<ul><li><b>50 m</b> a cada lado de la arista exterior de autopistas, autovías, carreteras y vías férreas en explotación.</li><li><b>50 m</b> de casas aisladas, parques públicos y caminos públicos.</li><li><b>150 m</b> alrededor de núcleos de población.</li><li><b>100 m</b> de rebaños con personas y de eventos, excursiones o pruebas deportivas.</li></ul><p>Además, está prohibido <b>disparar hacia</b> zonas de seguridad, núcleos o edificaciones si pueden ser alcanzados; cerca de un núcleo, se dispara <b>siempre de espaldas</b> a él. En caminos públicos y vías pecuarias se puede llevar el arma abierta o con seguro si no hay personas o vehículos ajenos a la vista.</p><div class="nota">El Reglamento de 1971 fijaba franjas de 50 m en carreteras y 25 m en caminos, vías férreas y canales, y ampliaba 100 m alrededor de núcleos. Con la nueva ley, la de núcleos sube a 150 m.</div>' }
        ],
        v: [{ k: 'dia', d: 'zonas-seguridad', cap: 'Distancias del art. 41 de la Ley 4/2026.' }, { k: '3d', s: 'trayectoria' }],
        fx: 'En <b>Francia</b> está prohibido disparar en dirección a carreteras, caminos y vías férreas desde cualquier distancia a la que puedan ser alcanzados, y alrededor de viviendas rige una franja de 150 m. En <b>Alemania</b> la regla de oro es el «Kugelfang»: solo se dispara con un fondo natural que detenga la bala.',
        caso: { s: 'Cazas al salto y una liebre arranca hacia un camino público por el que, a 300 m, viene una pareja con un perro.', q: '¿Disparas?', o: [
          { t: 'Sí, el perdigón no llega a 300 m.', ok: false, w: 'El perdigón grueso puede llegar a más de 300 m, y además la liebre va hacia el camino: tiro hacia zona de seguridad con personas.' },
          { t: 'No: disparar hacia el camino con personas a la vista está prohibido y es peligroso.', ok: true, w: 'Art. 41.2: no se dispara hacia zonas de seguridad si pueden ser alcanzadas.' },
          { t: 'Sí, si apunto alto.', ok: false, w: 'Apuntar alto aumenta el alcance del plomeo.' }] },
        ex: [
          { t: 'num', q: '¿A qué distancia alrededor de un núcleo de población no se pueden llevar armas listas en Madrid?', a: 150, tol: 0, u: 'm', e: 'Art. 41.1.c.' },
          { t: 'num', q: '¿Cuántos metros a cada lado de una carretera no se pueden llevar armas listas?', a: 50, tol: 0, u: 'm', e: 'Art. 41.1.a: 50 m desde la arista exterior.' },
          { t: 'match', q: 'Empareja cada lugar con su distancia.', p: [['Núcleo de población', '150 m'], ['Rebaño con pastor', '100 m'], ['Casa aislada', '50 m'], ['Autovía', '50 m a cada lado']], e: 'Art. 41.1.' },
          { t: 'tf', q: 'Cerca de un núcleo de población hay que disparar siempre de espaldas a él.', a: true, e: 'Art. 41.2.' },
          { t: 'mc', q: 'Por un camino público sin nadie a la vista, en horario hábil, puedes llevar tu escopeta…', o: ['Cargada y cerrada', 'Abierta o con el seguro puesto', 'Solo enfundada'], a: 1, e: 'Art. 41.3.' },
          { t: 'open', q: 'Piensa en tu zona de caza: ¿qué zonas de seguridad hay cerca y cómo condicionan por dónde cazar?' }
        ],
        r: ['50 m de carreteras, vías férreas, casas aisladas y caminos; 100 m de rebaños y eventos; 150 m de núcleos.', 'Nunca se dispara hacia zonas de seguridad o edificaciones que puedan ser alcanzadas.', 'Por caminos públicos, arma abierta o con seguro y nadie ajeno a la vista.'],
        src: [BOE_MAD, R71]
      },
      // 15
      {
        id: 'm1-15', t: 'Transporte de piezas, precintos y control sanitario', min: 12, lvl: 3,
        obj: 'Saber cómo transportar las piezas y qué controles sanitarios aplicar.',
        c: [
          { h: 'Transporte en veda', p: '<p>Está prohibido <b>transportar y comercializar piezas muertas durante la veda</b> (art. 76), salvo que procedan de granjas cinegéticas, de controles poblacionales o actividades autorizadas, o de otras comunidades donde no estén vedadas, con documentación de procedencia. Las condiciones de traslado (precintos, marcas, sistemas de control) se fijan por orden.</p>' },
          { h: 'Precintos', p: '<p>En caza mayor, las piezas abatidas suelen identificarse con un <b>precinto</b> que entrega el titular según los cupos autorizados. En monterías y ganchos, el organizador debe evitar abatir más piezas que las autorizadas o que los precintos disponibles. No devolver precintos o matrices es infracción grave.</p>' },
          { h: 'Sanidad: la triquina', p: '<p>La carne de <b>jabalí</b> (y de otros omnívoros) puede contener <b>Trichinella</b>, un parásito que causa la <b>triquinosis</b>. La congelación doméstica no es fiable. Por eso <b>toda canal de jabalí debe analizarse</b> antes de consumirse: para comercializarla es obligatorio el análisis en un laboratorio autorizado, y para autoconsumo lo exige la normativa sanitaria y es imprescindible por salud. Comunica cualquier síntoma de enfermedad en la fauna (art. 58).</p><div class="nota">La peste porcina africana (PPA), detectada en jabalíes en Cataluña en 2025, obliga a extremar la higiene y a comunicar jabalíes muertos o enfermos.</div>' }
        ],
        v: [{ k: 'foto', w: 'Trichinella_spiralis', cap: 'Larvas de Trichinella enquistadas en músculo, vistas al microscopio.', alt: 'Microfotografía de larvas de triquina en tejido muscular', fb: 'foto' }],
        fx: 'En la <b>UE</b> el Reglamento (UE) 2015/1375 regula el análisis de triquina en la carne. En <b>Estados Unidos y Canadá</b> se exige registrar cada pieza mayor (tag y check-in) en las 24–72 horas siguientes al abate.',
        caso: { s: 'Tras una batida, un compañero quiere llevarse medio jabalí a casa sin esperar al análisis: «este jabalí estaba sano, se nota».', q: '¿Qué haces?', o: [
          { t: 'Que se lo lleve y lo congele bien.', ok: false, w: 'La congelación doméstica no garantiza matar todas las triquinas.' },
          { t: 'Que espere al resultado del análisis de triquina antes de consumirlo.', ok: true, w: 'El aspecto externo no dice nada de la triquina.' },
          { t: 'Que lo cocine muy hecho y listo.', ok: false, w: 'Reduce el riesgo, pero no sustituye el análisis obligatorio.' }] },
        ex: [
          { t: 'tf', q: 'La congelación doméstica de la carne de jabalí sustituye al análisis de triquina.', a: false, e: 'No es fiable; el análisis es la única garantía.' },
          { t: 'mc', q: '¿Qué parásito se busca en el análisis de la carne de jabalí?', o: ['Trichinella', 'Toxoplasma', 'Garrapata'], a: 0, e: 'Trichinella, causante de la triquinosis.' },
          { t: 'mc', q: 'En veda, transportar una perdiz muerta en Madrid…', o: ['Está prohibido salvo excepciones con documentación (granja, control autorizado, otra comunidad)', 'Está permitido si es para consumo propio', 'Solo requiere el DNI'], a: 0, e: 'Art. 76.1.' },
          { t: 'ord', q: 'Ordena lo que hay que hacer con un jabalí abatido para consumo.', o: ['Precintar la pieza según los cupos', 'Eviscerar cuanto antes y con higiene', 'Tomar la muestra para el análisis de triquina', 'Esperar el resultado antes de consumir'], e: 'Identificación, higiene, muestra y espera del resultado.' },
          { t: 'tf', q: 'No devolver los precintos o matrices sobrantes al titular es infracción.', a: true, e: 'Es infracción grave en el régimen sancionador de la Ley 4/2026.' },
          { t: 'open', q: '¿Cómo organizarías el reparto de la carne en una cacería para que nadie la consuma sin análisis?' }
        ],
        r: ['En veda no se transportan piezas muertas salvo excepciones documentadas.', 'Los precintos identifican las piezas y controlan los cupos.', 'Todo jabalí se analiza de triquina antes de consumirse; la congelación no basta.'],
        src: [BOE_MAD, ['Reglamento (UE) 2015/1375 sobre la triquina (EUR-Lex)', 'https://eur-lex.europa.eu/eli/reg_impl/2015/1375/oj']]
      },
      // 16
      {
        id: 'm1-16', t: 'Infracciones, sanciones y delitos contra la fauna', min: 13, lvl: 3,
        obj: 'Conocer las consecuencias de incumplir la ley de caza y cuándo es delito.',
        c: [
          { h: 'Infracciones administrativas (Ley 4/2026)', p: '<ul><li><b>Leves:</b> multa de 200 a 1.000 €, y posible retirada de la licencia hasta un año. Ejemplos: no mostrar la documentación siendo titular, cazar en día inhábil dentro del periodo hábil, cruzar zonas de seguridad con armas listas sin usarlas.</li><li><b>Graves:</b> de 1.001 a 10.000 €, e inhabilitación de más de un año hasta tres. Ejemplos: cazar sin los documentos obligatorios, en zonas de seguridad o vedados, disparar hacia zonas de seguridad, cazar desde vehículos, incumplir la seguridad en colectivas.</li><li><b>Muy graves:</b> de 10.001 a 80.000 €, e inhabilitación de más de tres años hasta cinco. Ejemplos: cacería colectiva sin autorización, armas de guerra, capturas ilegales de 5.000 € o más.</li></ul><p>Prescriben a los 1, 3 y 5 años respectivamente. Se pueden decomisar armas, medios y piezas.</p>' },
          { h: 'Cuando es delito (Código Penal)', p: '<ul><li><b>Art. 334:</b> cazar especies protegidas o amenazadas.</li><li><b>Art. 335:</b> cazar especies no cazables, o en terrenos ajenos sin permiso del titular.</li><li><b>Art. 336:</b> cazar con veneno, explosivos u otros medios de eficacia destructiva o no selectiva.</li></ul><p>Los <b>agentes forestales</b> y la <b>Guardia Civil (SEPRONA)</b> son autoridad en el campo; sus actas tienen valor probatorio.</p>' }
        ],
        v: [{ k: 'foto', w: 'Aquila_adalberti', cap: 'Águila imperial ibérica, especie protegida: su muerte por veneno es delito.', alt: 'Águila imperial ibérica posada', fb: 'foto' }],
        fx: 'En el <b>Reino Unido</b> el furtivismo de ciervo se castiga con multas, decomiso del vehículo y prisión. En <b>Kenia</b> o <b>Tanzania</b> la caza sin permiso de especies protegidas puede suponer años de cárcel.',
        caso: { s: 'Un vecino te cuenta que pone cebos envenenados «solo para zorros», porque le matan las gallinas.', q: '¿Qué le dices?', o: [
          { t: 'Que lo haga lejos del camino.', ok: false, w: 'El veneno es no selectivo: mata rapaces, perros y otras especies. Es delito.' },
          { t: 'Que es un delito del art. 336 del Código Penal y que hay vías legales para controlar daños: pedir una autorización de control y proteger el gallinero.', ok: true, w: 'Además, podrías avisar a los agentes forestales o al SEPRONA si ves veneno.' },
          { t: 'Que solo es multa leve.', ok: false, w: 'Es delito, no una simple infracción administrativa.' }] },
        ex: [
          { t: 'mc', q: '¿Cuál es la multa de una infracción grave de caza en Madrid?', o: ['200 a 1.000 €', '1.001 a 10.000 €', '10.001 a 80.000 €'], a: 1, e: 'Art. 185.1 de la Ley 4/2026.' },
          { t: 'match', q: 'Empareja cada conducta con su gravedad.', p: [['Cazar en día inhábil dentro del periodo hábil', 'Leve'], ['Disparar hacia una zona de seguridad', 'Grave'], ['Montería sin autorización', 'Muy grave'], ['Cazar con veneno', 'Delito']], e: 'Régimen sancionador de la Ley 4/2026 y art. 336 del Código Penal.' },
          { t: 'mc', q: 'Cazar en un coto ajeno sin permiso del titular puede ser…', o: ['Solo una falta leve', 'Delito del art. 335 del Código Penal', 'Legal si no se abate nada'], a: 1, e: 'El art. 335 castiga cazar en terrenos ajenos sin permiso del titular.' },
          { t: 'num', q: '¿En cuántos años prescriben las infracciones muy graves?', a: 5, tol: 0, u: 'años', e: 'Muy graves, 5 años; graves, 3; leves, 1 (art. 179).' },
          { t: 'tf', q: 'Las actas de los agentes forestales tienen valor probatorio.', a: true, e: 'Art. 175 de la Ley 4/2026.' },
          { t: 'open', q: '¿Qué harías si encuentras un cebo envenenado o un animal muerto sospechoso en el monte?', h: 'No lo toques; anota la ubicación y avisa al 112, a los agentes forestales o al SEPRONA.' }
        ],
        r: ['Leves 200–1.000 €, graves 1.001–10.000 €, muy graves 10.001–80.000 €, con inhabilitación.', 'Cazar protegidas, en terreno ajeno sin permiso o con veneno o explosivos es delito.', 'Agentes forestales y SEPRONA son autoridad; sus actas hacen prueba.'],
        src: [BOE_MAD, ['Código Penal, arts. 334-336 (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444'], RFEC]
      }
    ],
    examExtra: [
      { t: 'mc', q: '¿Qué ley aplicaba Madrid en materia de caza antes de la Ley 4/2026?', o: ['La Ley estatal 1/1970 y su Reglamento de 1971', 'La ley de caza de Castilla-La Mancha', 'Ninguna'], a: 0, e: 'Madrid no tenía ley propia de caza.' },
      { t: 'tf', q: 'La licencia interautonómica vale en Cataluña.', a: false, e: 'Cataluña no está entre las 10 comunidades firmantes.' },
      { t: 'mc', q: 'Una zona de caza controlada en Madrid debe tener más de…', o: ['50 ha', '250 ha', '1.000 ha'], a: 1, e: 'Art. 14.2.' },
      { t: 'mc', q: 'Los perros de una rehala deben ser…', o: ['Entre 18 y 40', 'Más de 50', 'Un máximo de 10'], a: 0, e: 'Art. 35.3.' }
    ]
  });
})(window.CAZA);
