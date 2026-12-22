/* CAZA GBZ · Módulo 11 · Conservación, biología aplicada y gestión del coto (contenido completo)
   Base: Ley 42/2007 del Patrimonio Natural y de la Biodiversidad, Directivas Aves y Hábitats (Red Natura 2000),
   Ley 4/2026 de Caza y Pesca de la Comunidad de Madrid, MITECO, MAPA (sanidad animal), Fundación Artemisan,
   IREC (Instituto de Investigación en Recursos Cinegéticos) y FACE. */
(function (C) {
  'use strict';
  const L42 = ['Ley 42/2007 del Patrimonio Natural y de la Biodiversidad (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-21490'];
  const BOE_MAD = ['Ley 4/2026 de Caza y Pesca de la Comunidad de Madrid (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-18282'];
  const N2000 = ['MITECO · Red Natura 2000', 'https://www.miteco.gob.es/es/biodiversidad/temas/espacios-protegidos/red-natura-2000.html'];
  const MITECO = ['MITECO · Inventario Español de Caza y Pesca', 'https://www.miteco.gob.es/es/biodiversidad/temas/inventarios-nacionales/inventario-espanol-caza-pesca.html'];
  const PPA = ['MAPA · peste porcina africana', 'https://www.mapa.gob.es/es/ganaderia/temas/sanidad-animal-higiene-ganadera/sanidad-animal/enfermedades/peste-porcina-africana/'];
  const ART = ['Fundación Artemisan', 'https://www.fundacionartemisan.com/'];
  const IREC = ['IREC · Instituto de Investigación en Recursos Cinegéticos (CSIC-UCLM-JCCM)', 'https://www.irec.es/'];
  const FACE = ['FACE · Federación de Asociaciones de Caza de la UE', 'https://www.face.eu/'];
  const CIC = ['CIC · Consejo Internacional de la Caza y Conservación', 'https://www.cic-wildlife.org/'];

  C.content.register({
    id: 'm11', num: 11, status: 'full',
    title: 'Conservación, biología aplicada y gestión del coto',
    short: 'Gestión del coto',
    badge: { name: 'Guarda Mayor', desc: 'Sabes gestionar un coto con criterios técnicos y de conservación' },
    intro: 'Capacidad de carga, censos, repoblaciones, predadores, mejora de hábitat, agua y alimento, y convivencia con ganadería, agricultura y otros usuarios.',
    lessons: [
      // 1
      {
        id: 'm11-01', t: 'Ecología de poblaciones para cazadores', min: 12, lvl: 2,
        obj: 'Entender natalidad, mortalidad, densidad y crecimiento de una población.',
        c: [
          { h: 'Las cuatro fuerzas', p: '<p>El número de animales de una población cambia por cuatro motivos: <b>nacimientos</b>, <b>muertes</b>, <b>inmigración</b> (llegan de fuera) y <b>emigración</b> (se van). La caza es una forma de mortalidad que el gestor puede <b>controlar</b>.</p>' },
          { h: 'Densidad y crecimiento', p: '<ul><li>La <b>densidad</b> es el número de animales por superficie (por ejemplo, ciervos por 100 ha).</li><li>Con poca densidad y mucho alimento, la población <b>crece</b> rápido.</li><li>Al acercarse al límite que soporta el medio, el crecimiento se <b>frena</b>: menos crías, más enfermedad, peor condición.</li><li>El crecimiento es máximo a densidades <b>intermedias</b>.</li></ul>' },
          { h: 'Mortalidad compensatoria y aditiva', p: '<p>En especies de caza menor muy productivas (perdiz, conejo), parte de los animales cazados habrían muerto igualmente en invierno: la caza <b>compensa</b> otra mortalidad. Pero si se caza demasiado, la mortalidad se <b>suma</b> (aditiva) y la población baja. Saber dónde está el límite es la clave de la gestión.</p>' }
        ],
        v: [{ k: 'dia', d: 'crecimiento', cap: 'Crecimiento de una población.' }],
        fx: 'El modelo de crecimiento logístico se usa en todo el mundo para fijar cupos, desde los alces de <b>Suecia</b> hasta los ciervos de cola blanca de <b>Estados Unidos</b>.',
        caso: { s: 'Tras dos inviernos suaves y buena primavera, las perdices de tu coto se han duplicado.', q: '¿Qué esperas si la próxima primavera es muy seca?', o: [
          { t: 'Que sigan creciendo igual.', ok: false, w: 'Con menos alimento la población se frena o baja.' },
          { t: 'Que la cría sea mala y la población baje: hay que ajustar el cupo.', ok: true, w: 'El clima y el alimento mandan en la caza menor.' },
          { t: 'Nada: la sequía no afecta a la perdiz.', ok: false, w: 'Afecta mucho a la cría.' }] },
        ex: [
          { t: 'match', q: 'Empareja la fuerza con su efecto.', p: [['Natalidad', 'Suma animales'], ['Mortalidad', 'Resta animales'], ['Inmigración', 'Llegan de fuera'], ['Emigración', 'Se van']], e: 'Las cuatro fuerzas.' },
          { t: 'mc', q: '¿Cuándo crece más rápido una población?', o: ['A densidades intermedias', 'Cuando está al límite', 'Nunca'], a: 0, e: 'Hacia la mitad de la capacidad de carga.' },
          { t: 'mc', q: '¿Qué es la mortalidad compensatoria?', o: ['La caza sustituye a muertes que habrían ocurrido igualmente', 'Las muertes por accidente', 'Las muertes por vejez'], a: 0, e: 'Típica de especies productivas.' },
          { t: 'tf', q: 'Si se caza demasiado, la mortalidad se vuelve aditiva y la población baja.', a: true, e: 'Hay un límite.' },
          { t: 'num', q: 'Un coto de 500 ha tiene 60 ciervos. ¿Cuál es la densidad en ciervos por 100 ha?', a: 12, tol: 0, u: 'ciervos/100 ha', e: '60 ÷ 5 = 12.' },
          { t: 'open', q: '¿Qué factores crees que limitan más a la perdiz en tu zona?' }
        ],
        r: ['Natalidad, mortalidad, inmigración y emigración cambian una población.', 'El crecimiento se frena cerca del límite que soporta el medio.', 'La caza puede ser compensatoria o aditiva: el límite es clave.'],
        src: [IREC, ART]
      },
      // 2
      {
        id: 'm11-02', t: 'Capacidad de carga', min: 12, lvl: 3,
        obj: 'Estimar cuántos animales soporta un territorio y qué pasa si se supera.',
        c: [
          { h: 'Qué es', p: '<p>La <b>capacidad de carga</b> (K) es el número de animales que un territorio puede mantener de forma <b>sostenible</b>, sin degradarse. Depende del alimento, el agua, el refugio y la competencia con otras especies (incluido el ganado).</p>' },
          { h: 'Señales de que se ha superado', p: '<ul><li>Animales <b>más pequeños</b> y delgados, y peores trofeos.</li><li><b>Menos crías</b> por hembra.</li><li>Monte <b>ramoneado</b>: encinas y arbustos comidos hasta donde llega el animal (la «línea de ramoneo»), sin regeneración.</li><li>Más <b>enfermedades</b> (tuberculosis, sarna).</li><li>Más <b>daños</b> en cultivos y más accidentes de tráfico.</li></ul>' },
          { h: 'Cifras orientativas', p: '<p>En el monte mediterráneo, para el ciervo se suelen manejar densidades sostenibles de unos <b>10–20 ciervos por 100 ha</b> según la calidad del hábitat. En muchos cotos cercados se ha llegado a más de 40, con graves problemas sanitarios y de hábitat.</p>' }
        ],
        v: [{ k: 'dia', d: 'crecimiento', cap: 'La capacidad de carga es el techo de la población.' }],
        fx: 'En <b>Escocia</b> la sobrepoblación de ciervos impide regenerarse a los bosques de las Highlands; el gobierno promueve reducirla para recuperar el bosque nativo.',
        caso: { s: 'En tu coto ves que las encinas jóvenes no crecen y todos los arbustos están comidos a la misma altura.', q: '¿Qué indica?', o: [
          { t: 'Que hay sequía.', ok: false, w: 'La línea de ramoneo indica herbívoros.' },
          { t: 'Que hay demasiados herbívoros: se ha superado la capacidad de carga y hay que aumentar la extracción, sobre todo de hembras.', ok: true, w: 'Señal clásica de sobrepoblación.' },
          { t: 'Que el monte está sano.', ok: false, w: 'Sin regeneración no lo está.' }] },
        ex: [
          { t: 'mc', q: '¿Qué es la capacidad de carga?', o: ['Los animales que un territorio mantiene sin degradarse', 'El peso que carga un caballo', 'El número de cazadores'], a: 0, e: 'K.' },
          { t: 'mc', q: '¿Qué es la línea de ramoneo?', o: ['La altura hasta la que los herbívoros comen el monte', 'Un tipo de armada', 'Un camino'], a: 0, e: 'Signo de sobrepoblación.' },
          { t: 'tf', q: 'Superar la capacidad de carga aumenta las enfermedades.', a: true, e: 'Tuberculosis, sarna.' },
          { t: 'num', q: 'Un coto de 800 ha con una capacidad de 15 ciervos por 100 ha, ¿cuántos ciervos puede mantener?', a: 120, tol: 0, u: 'ciervos', e: '8 × 15 = 120.' },
          { t: 'mc', q: '¿Qué hay que hacer si se ha superado la capacidad de carga?', o: ['Aumentar la extracción, sobre todo de hembras', 'Soltar más animales', 'Echar más pienso'], a: 0, e: 'Reducir la población.' },
          { t: 'open', q: '¿Qué señales de sobrepoblación buscarías en un coto que conozcas?' }
        ],
        r: ['La capacidad de carga es lo que el territorio mantiene sin degradarse.', 'Señales: animales pequeños, pocas crías, ramoneo, enfermedad y daños.', 'Ciervo mediterráneo: unos 10–20 por 100 ha según el hábitat.'],
        src: [IREC, ART]
      },
      // 3
      {
        id: 'm11-03', t: 'Censos y estimas', min: 12, lvl: 3,
        obj: 'Aplicar métodos de censo: transectos, conteos nocturnos, fototrampeo y excrementos.',
        c: [
          { h: 'Por qué censar', p: '<p>Sin saber cuántos animales hay, no se puede decidir cuántos cazar. Los <b>censos</b> no dan una cifra exacta, sino una <b>estima</b> con un margen. Lo importante es repetirlos <b>igual cada año</b> (mismo método, mismas fechas y recorridos) para ver la <b>tendencia</b>.</p>' },
          { h: 'Los métodos', p: '<ul><li><b>Transectos lineales</b>: recorrer un itinerario fijo anotando animales y su distancia.</li><li><b>Conteo nocturno con foco</b> (con autorización): ciervo, conejo, liebre.</li><li><b>Fototrampeo</b>: especies esquivas como el jabalí.</li><li><b>Conteo de excrementos</b>: en monte cerrado.</li><li><b>Conteo en berrea</b> o de machos de perdiz cantando en primavera.</li><li><b>Libro de capturas</b>: lo cazado cada año también da tendencias.</li></ul>' },
          { h: 'El plan técnico', p: '<p>En Madrid y en el resto de comunidades, el <b>plan técnico de caza</b> del coto debe basarse en estimas de las poblaciones y justificar los cupos.</p>' }
        ],
        v: [{ k: 'dia', d: 'censos', cap: 'Métodos de censo.' }],
        fx: 'En <b>Estados Unidos</b> se usa mucho el censo aéreo con cámaras térmicas desde avioneta o dron, con permisos, para ciervos y alces.',
        caso: { s: 'Este año has censado los ciervos en coche a mediodía; los años anteriores se hacía al amanecer a pie.', q: '¿Puedes comparar los resultados?', o: [
          { t: 'Sí, un censo es un censo.', ok: false, w: 'Con otro método y otra hora los datos no son comparables.' },
          { t: 'No bien: para ver tendencias hay que repetir el mismo método, recorrido y hora.', ok: true, w: 'La constancia es la clave.' },
          { t: 'Sí, y además es más fácil en coche.', ok: false, w: 'La comodidad no compensa la pérdida de comparabilidad.' }] },
        ex: [
          { t: 'tf', q: 'Un censo da una cifra exacta de animales.', a: false, e: 'Da una estima con un margen.' },
          { t: 'match', q: 'Empareja el método con su especie típica.', p: [['Fototrampeo', 'Jabalí'], ['Conteo de excrementos', 'Corzo en monte cerrado'], ['Machos cantando', 'Perdiz en primavera']], e: 'Cada método, su especie.' },
          { t: 'mc', q: '¿Qué es lo más importante para ver tendencias?', o: ['Repetir el mismo método cada año', 'Cambiar de método', 'Censar una sola vez'], a: 0, e: 'Constancia.' },
          { t: 'mc', q: '¿Qué necesita el conteo nocturno con foco?', o: ['Autorización', 'Nada', 'Un perro'], a: 0, e: 'El foco está regulado.' },
          { t: 'tf', q: 'El plan técnico del coto debe basarse en estimas de las poblaciones.', a: true, e: 'Para justificar los cupos.' },
          { t: 'open', q: 'Diseña un transecto de censo de perdiz en un coto imaginario: longitud, fecha y hora.' }
        ],
        r: ['El censo da una estima; lo clave es repetirlo igual cada año.', 'Transectos, foco, fototrampeo, excrementos, berrea y capturas.', 'El plan técnico se basa en las estimas.'],
        src: [IREC, MITECO, BOE_MAD]
      },
      // 4
      {
        id: 'm11-04', t: 'Pirámide de edades y proporción de sexos', min: 12, lvl: 3,
        obj: 'Interpretar la estructura de una población y su efecto en la gestión.',
        c: [
          { h: 'La pirámide', p: '<p>La <b>pirámide de edades</b> muestra cuántos animales hay de cada edad y sexo. Una población sana tiene una base ancha (muchas crías y jóvenes) y se estrecha hacia arriba de forma gradual, con algunos machos <b>viejos</b>.</p>' },
          { h: 'Problemas típicos', p: '<ul><li><b>Pocos machos viejos</b>: se cazan demasiado jóvenes. Los trofeos y la berrea se empobrecen.</li><li><b>Exceso de hembras</b>: muchos nacimientos, crecimiento rápido de la población y sobrepoblación.</li><li>Base estrecha: pocas crías, quizá por falta de alimento o por predación.</li></ul>' },
          { h: 'La proporción de sexos', p: '<p>En el ciervo se suele buscar una proporción cercana a <b>1 macho por cada 1–1,5 hembras</b>. En muchos cotos hay 3 o 4 hembras por macho porque solo se cazan machos. Para corregirlo hay que cazar <b>hembras</b>.</p>' }
        ],
        v: [{ k: 'dia', d: 'piramide', cap: 'Pirámide de edades de una población de ciervos.' }],
        fx: 'En <b>Noruega</b> la gestión del alce y del ciervo fija cada año cuántos terneros, hembras y machos de cada clase se pueden cazar para mantener la pirámide equilibrada.',
        caso: { s: 'El censo de tu coto da 30 venados y 120 ciervas.', q: '¿Qué indica y qué haces?', o: [
          { t: 'Que hay muchos ciervos: está bien.', ok: false, w: 'La proporción está muy desequilibrada.' },
          { t: 'Hay 4 hembras por macho: aumento la caza de hembras y respeto a los machos jóvenes.', ok: true, w: 'Así se corrige la proporción.' },
          { t: 'Cazo más machos.', ok: false, w: 'Empeoraría la proporción.' }] },
        ex: [
          { t: 'num', q: 'Con 30 venados y 120 ciervas, ¿cuántas hembras hay por macho?', a: 4, tol: 0, u: 'hembras', e: '120 ÷ 30 = 4.' },
          { t: 'mc', q: '¿Qué proporción de sexos se suele buscar en el ciervo?', o: ['1 macho por 1–1,5 hembras', '1 macho por 10 hembras', 'Solo machos'], a: 0, e: 'Para una población equilibrada.' },
          { t: 'mc', q: '¿Qué indica una pirámide con pocos machos viejos?', o: ['Que se cazan demasiado jóvenes', 'Que la población está sana', 'Que hay muchos predadores'], a: 0, e: 'Se empobrecen trofeos y berrea.' },
          { t: 'tf', q: 'Una población sana tiene una base ancha de crías y jóvenes.', a: true, e: 'Y se estrecha gradualmente.' },
          { t: 'mc', q: '¿Cómo se corrige un exceso de hembras?', o: ['Cazando hembras', 'Cazando más machos', 'Soltando machos'], a: 0, e: 'Es la medida clave.' },
          { t: 'open', q: 'Dibuja la pirámide de una población con exceso de hembras y explica qué pasará en cinco años.' }
        ],
        r: ['La pirámide de edades muestra la estructura de la población.', 'Problemas: pocos machos viejos, exceso de hembras, base estrecha.', 'Ciervo: 1 macho por 1–1,5 hembras; se corrige cazando hembras.'],
        src: [IREC, ART]
      },
      // 5
      {
        id: 'm11-05', t: 'Planificar la extracción', min: 13, lvl: 3,
        obj: 'Calcular cupos sostenibles a partir del censo y los objetivos.',
        c: [
          { h: 'La idea básica', p: '<p>Si quieres que la población se mantenga <b>estable</b>, cada año debes cazar aproximadamente lo que <b>crece</b> (las crías que sobreviven menos las muertes naturales). Si quieres que <b>baje</b>, cazas más; si quieres que <b>suba</b>, menos.</p>' },
          { h: 'Un cálculo sencillo', p: '<ol><li>Estima la población a principios de temporada (censo).</li><li>Estima el <b>crecimiento anual</b> (en ciervo mediterráneo suele estar en torno a un 20–30 % de la población, según la cría y la mortalidad).</li><li>Decide tu objetivo (mantener, bajar o subir).</li><li>Reparte el cupo por <b>sexo y edad</b> (machos viejos, hembras, jóvenes con defectos).</li><li>Compruébalo al año siguiente con el nuevo censo y <b>ajusta</b>.</li></ol>' },
          { h: 'Ejemplo', p: '<p>Población de 200 ciervos, crecimiento del 25 %: crecen 50 al año. Para mantenerla estable, el cupo es de unos <b>50</b>; si hay sobrepoblación, cazas más (por ejemplo, 70), sobre todo hembras.</p>' }
        ],
        v: [{ k: 'dia', d: 'piramide', cap: 'El cupo se reparte por sexo y edad.' }, { k: 'dia', d: 'crecimiento', cap: 'Cazar lo que crece mantiene la población.' }],
        fx: 'En <b>Escandinavia</b> los cupos del alce se calculan con modelos que incluyen la predación del lobo y los accidentes de tráfico.',
        caso: { s: 'Un coto tiene 300 ciervos y un crecimiento estimado del 20 %. El objetivo es mantener la población.', q: '¿Cuál es el cupo aproximado?', o: [
          { t: '20 ciervos.', ok: false, w: 'El 20 % de 300 es 60.' },
          { t: 'Unos 60 ciervos, repartidos por sexo y edad.', ok: true, w: '300 × 0,20 = 60.' },
          { t: '150 ciervos.', ok: false, w: 'Bajaría mucho la población.' }] },
        ex: [
          { t: 'num', q: 'Población de 200 ciervos y crecimiento del 25 %. ¿Cuántos crecen al año?', a: 50, tol: 0, u: 'ciervos', e: '200 × 0,25 = 50.' },
          { t: 'mc', q: 'Si quieres que la población baje, ¿qué haces con el cupo?', o: ['Lo aumentas', 'Lo reduces', 'Lo dejas igual'], a: 0, e: 'Cazas más de lo que crece.' },
          { t: 'ord', q: 'Ordena la planificación de la extracción.', o: ['Censo', 'Estimar el crecimiento', 'Fijar el objetivo', 'Repartir por sexo y edad', 'Comprobar y ajustar al año siguiente'], e: 'Ciclo de gestión.' },
          { t: 'tf', q: 'El cupo se debe comprobar y ajustar cada año con el censo.', a: true, e: 'Gestión adaptativa.' },
          { t: 'num', q: 'Población de 400 ciervos, crecimiento del 22 %. ¿Cupo para mantenerla estable?', a: 88, tol: 2, u: 'ciervos', e: '400 × 0,22 = 88.' },
          { t: 'open', q: 'Con un coto de 150 ciervos, 1 macho por 3 hembras y sobrepoblación, ¿cómo repartirías el cupo?' }
        ],
        r: ['Cazar lo que crece mantiene la población estable.', 'Censo, crecimiento, objetivo, reparto por sexo y edad, y ajuste.', 'Ejemplo: 200 ciervos al 25 %, unos 50 al año.'],
        src: [IREC, BOE_MAD]
      },
      // 6
      {
        id: 'm11-06', t: 'Mejoras de hábitat para caza menor', min: 12, lvl: 2,
        obj: 'Diseñar siembras, lindes, bebederos y refugios.',
        c: [
          { h: 'Por qué el hábitat', p: '<p>La caza menor (perdiz, conejo, liebre) ha caído sobre todo por la pérdida de <b>hábitat</b>: grandes parcelas sin lindes, menos barbechos, herbicidas que eliminan los insectos que comen los pollos, y cosechas rápidas. Mejorar el hábitat es la medida más eficaz y duradera.</p>' },
          { h: 'Medidas', p: '<ul><li><b>Lindes y ribazos</b> con vegetación: refugio y nidificación.</li><li><b>Siembras</b> para la caza (cereal, leguminosas, girasol) que se dejan sin cosechar o se cosechan tarde.</li><li><b>Barbechos</b> y márgenes sin herbicidas: insectos para los pollos.</li><li><b>Bebederos</b> y comederos en verano (con higiene).</li><li><b>Majanos</b> y vivares para el conejo.</li><li><b>Retrasar</b> la siega o cosechar del centro hacia fuera para que escapen los animales.</li></ul>' },
          { h: 'Con los agricultores', p: '<p>Muchas medidas dependen de <b>acuerdos</b> con los agricultores, a veces con ayudas de la Política Agraria Común (ecorregímenes, barbechos de biodiversidad).</p>' }
        ],
        v: [{ k: 'dia', d: 'mosaico-agricola', cap: 'El mosaico agrícola favorece la caza menor.' }, { k: 'foto', w: 'Rastrojo', cap: 'Rastrojo: alimento en invierno.', alt: 'Campo de rastrojo', fb: 'mosaico-agricola' }],
        fx: 'En el <b>Reino Unido</b> el Game & Wildlife Conservation Trust demostró en granjas experimentales que lindes, márgenes y control de predadores multiplican la perdiz pardilla.',
        caso: { s: 'Tu coto de perdiz está en una gran llanura de cereal sin una sola linde.', q: '¿Qué propones?', o: [
          { t: 'Soltar más perdices de granja.', ok: false, w: 'Sin hábitat, las sueltas no se mantienen.' },
          { t: 'Acordar con los agricultores lindes, márgenes sin herbicida, siembras para la caza y bebederos.', ok: true, w: 'El hábitat es la base.' },
          { t: 'Cazar menos y esperar.', ok: false, w: 'Sin hábitat no se recupera.' }] },
        ex: [
          { t: 'mc', q: '¿Cuál es la principal causa del declive de la caza menor?', o: ['La pérdida de hábitat', 'La caza', 'El frío'], a: 0, e: 'Agricultura intensiva.' },
          { t: 'tf', q: 'Los herbicidas eliminan los insectos que comen los pollos de perdiz.', a: true, e: 'Por eso los márgenes sin herbicida ayudan.' },
          { t: 'match', q: 'Empareja la medida con su beneficio.', p: [['Linde con vegetación', 'Refugio y nido'], ['Majano', 'Vivar para el conejo'], ['Bebedero', 'Agua en verano']], e: 'Mejoras de hábitat.' },
          { t: 'mc', q: '¿Cómo se debe cosechar para que escapen los animales?', o: ['Del centro hacia fuera', 'De fuera hacia el centro', 'De noche'], a: 0, e: 'Les deja una salida.' },
          { t: 'tf', q: 'La PAC puede ayudar con barbechos de biodiversidad.', a: true, e: 'Ecorregímenes.' },
          { t: 'open', q: 'Propón tres mejoras de hábitat para un coto de perdiz que conozcas.' }
        ],
        r: ['La caza menor ha caído sobre todo por la pérdida de hábitat.', 'Lindes, siembras, barbechos, bebederos y majanos.', 'Acuerdos con agricultores y ayudas de la PAC.'],
        src: [ART, IREC]
      },
      // 7
      {
        id: 'm11-07', t: 'Agua y alimento en caza mayor', min: 11, lvl: 2,
        obj: 'Gestionar puntos de agua y alimentación sin generar dependencia ni riesgos sanitarios.',
        c: [
          { h: 'El agua', p: '<p>En el verano mediterráneo el agua es el factor limitante. Los <b>puntos de agua</b> (charcas, bebederos) mantienen a las reses en el coto, pero si son pocos y muy concurridos <b>concentran</b> a los animales y favorecen la transmisión de enfermedades (tuberculosis). Mejor <b>varios</b> puntos repartidos, limpios y con renovación del agua.</p>' },
          { h: 'La alimentación suplementaria', p: '<ul><li>Puede ayudar en momentos <b>críticos</b> (sequía extrema, nevadas).</li><li>Pero dar pienso todo el año <b>sube la densidad</b> por encima de lo que el monte soporta, crea dependencia y concentra animales: más tuberculosis.</li><li>Los <b>comederos fijos</b> son un foco de contagio entre ciervos, jabalíes y ganado.</li><li>Muchas comunidades regulan o limitan los cebaderos y comederos.</li></ul>' },
          { h: 'La mejor comida', p: '<p>La mejor alimentación es un <b>hábitat</b> sano: pastizales, desbroces en mosaico, siembras y un monte con regeneración.</p>' }
        ],
        v: [{ k: 'dia', d: 'crecimiento', cap: 'Alimentar sube la población por encima del límite natural.' }],
        fx: 'En <b>Centroeuropa</b> la alimentación invernal de los ciervos se ha debatido mucho por su efecto en los daños forestales y la densidad; algunos países la han limitado.',
        caso: { s: 'En tu coto hay una sola charca en verano y ves allí ciervos, jabalíes y vacas a la vez.', q: '¿Qué riesgo ves y qué propones?', o: [
          { t: 'Ninguno: el agua es buena.', ok: false, w: 'La concentración favorece el contagio.' },
          { t: 'Riesgo de contagio de tuberculosis: propongo más puntos de agua repartidos y separar el ganado.', ok: true, w: 'Repartir el agua reduce la concentración.' },
          { t: 'Poner un comedero al lado.', ok: false, w: 'Aumentaría el riesgo.' }] },
        ex: [
          { t: 'mc', q: '¿Qué riesgo tienen los puntos de agua muy concurridos?', o: ['Transmisión de enfermedades', 'Ninguno', 'Que se seque el monte'], a: 0, e: 'Concentran animales.' },
          { t: 'tf', q: 'Dar pienso todo el año puede subir la densidad por encima de lo que el monte soporta.', a: true, e: 'Y crear dependencia.' },
          { t: 'mc', q: '¿Cuándo puede estar justificada la alimentación suplementaria?', o: ['En momentos críticos como sequías extremas', 'Todo el año', 'Nunca'], a: 0, e: 'Con control.' },
          { t: 'mc', q: '¿Cuál es la mejor alimentación para la caza mayor?', o: ['Un hábitat sano', 'El pienso', 'El maíz'], a: 0, e: 'Pastizales, mosaico y monte con regeneración.' },
          { t: 'tf', q: 'Es mejor tener varios puntos de agua repartidos que uno solo.', a: true, e: 'Reduce la concentración.' },
          { t: 'open', q: '¿Cómo gestionarías el agua en un coto mediterráneo en un verano muy seco?' }
        ],
        r: ['El agua limita en verano: varios puntos repartidos y limpios.', 'La alimentación permanente sube la densidad y concentra enfermedades.', 'La mejor comida es un hábitat sano.'],
        src: [IREC, ART]
      },
      // 8
      {
        id: 'm11-08', t: 'Repoblaciones y sueltas', min: 12, lvl: 3,
        obj: 'Valorar cuándo tienen sentido y los riesgos genéticos y sanitarios.',
        c: [
          { h: 'Repoblar no es soltar para cazar', p: '<ul><li>Una <b>repoblación</b> busca recuperar una población que ha desaparecido o es muy baja, para que se mantenga sola.</li><li>Una <b>suelta</b> para cazar libera animales de granja poco antes de la caza: es un aprovechamiento intensivo, no conservación.</li></ul>' },
          { h: 'Los riesgos', p: '<ul><li><b>Genéticos</b>: perdices de granja <b>híbridas</b> con perdiz chukar (<i>Alectoris chukar</i>) se mezclan con las silvestres y empobrecen su adaptación. Muchas comunidades exigen certificado genético.</li><li><b>Sanitarios</b>: los animales de granja pueden traer enfermedades y parásitos.</li><li><b>Supervivencia</b> muy baja: la mayoría de perdices de granja mueren en semanas por predadores o porque no saben vivir en el campo.</li><li>Atraen <b>predadores</b> a la zona.</li></ul>' },
          { h: 'Cuándo tiene sentido', p: '<p>Una repoblación funciona si antes se ha corregido la <b>causa</b> del declive (hábitat, exceso de caza), con animales de <b>origen genético adecuado</b>, sanos, en cantidad suficiente, con un periodo de <b>veda</b> y con seguimiento.</p>' }
        ],
        v: [{ k: 'dia', d: 'perdices', cap: 'La perdiz roja silvestre frente a otras perdices.' }],
        fx: 'En el <b>Reino Unido</b> se sueltan cada año decenas de millones de faisanes para la caza; su efecto ambiental es objeto de debate y de nuevas normas.',
        caso: { s: 'Tu coto ha perdido la perdiz por falta de lindes y quieren soltar 500 perdices de granja sin certificado genético.', q: '¿Qué propones?', o: [
          { t: 'Soltarlas: más perdices es mejor.', ok: false, w: 'Sin corregir la causa y sin control genético, fracasará.' },
          { t: 'Primero mejorar el hábitat; si se repuebla, con perdices de origen genético adecuado y certificado, veda y seguimiento.', ok: true, w: 'Corregir la causa primero.' },
          { t: 'Soltar 5.000 en vez de 500.', ok: false, w: 'Más cantidad no arregla el problema.' }] },
        ex: [
          { t: 'mc', q: '¿Qué diferencia hay entre repoblación y suelta?', o: ['La repoblación busca una población que se mantenga sola; la suelta es para cazar', 'Ninguna', 'La suelta es más natural'], a: 0, e: 'Objetivos distintos.' },
          { t: 'mc', q: '¿Con qué especie se hibridan perdices de granja?', o: ['Perdiz chukar', 'Codorniz', 'Faisán'], a: 0, e: 'Alectoris chukar.' },
          { t: 'tf', q: 'La mayoría de perdices de granja sobreviven bien en el campo.', a: false, e: 'Mueren en semanas.' },
          { t: 'ord', q: 'Ordena una repoblación bien hecha.', o: ['Corregir la causa del declive', 'Elegir animales de origen genético adecuado', 'Soltar en cantidad suficiente', 'Mantener una veda', 'Hacer seguimiento'], e: 'Paso a paso.' },
          { t: 'tf', q: 'Muchas comunidades exigen certificado genético a las perdices de granja.', a: true, e: 'Para evitar la hibridación.' },
          { t: 'open', q: '¿Qué opinas de las sueltas de perdiz para cazar el mismo día?' }
        ],
        r: ['Repoblar es recuperar; soltar para cazar es otra cosa.', 'Riesgos genéticos (chukar), sanitarios y de baja supervivencia.', 'Primero corregir la causa; después, animales adecuados, veda y seguimiento.'],
        src: [IREC, ART, L42]
      },
      // 9
      {
        id: 'm11-09', t: 'Control de predadores', min: 12, lvl: 3,
        obj: 'Conocer los métodos legales y selectivos de control y su eficacia real.',
        c: [
          { h: 'Qué se puede controlar', p: '<p>Solo especies <b>cazables</b> o con autorización: sobre todo el <b>zorro</b> y algunos <b>córvidos</b> (urraca, corneja). Las rapaces, el gato montés, el tejón, la gineta y otras especies están <b>protegidas</b>: matarlas es delito.</p>' },
          { h: 'Métodos legales', p: '<ul><li><b>Caza</b> en las modalidades y periodos permitidos (incluidas esperas al zorro).</li><li><b>Jaulas trampa</b> selectivas (por ejemplo, para urracas) con autorización.</li><li>Algunos <b>métodos homologados</b> de captura, solo con autorización y personal acreditado, según la comunidad.</li></ul><p>El <b>veneno</b> está totalmente prohibido y es delito (art. 336 del Código Penal): mata a rapaces, perros y todo lo que come cebos.</p>' },
          { h: 'Eficacia', p: '<p>El control de predadores puede ayudar a la perdiz en la época de cría si se hace de forma <b>intensa, localizada y continuada</b>, junto con mejoras de hábitat. Por sí solo, sin hábitat, apenas sirve: los predadores vuelven a ocupar el territorio.</p>' }
        ],
        v: [{ k: 'foto', w: 'Vulpes_vulpes', cap: 'Zorro, el principal predador controlado.', alt: 'Zorro', fb: 'confusiones' }, { k: 'dia', d: 'confusiones', cap: 'Cuidado con las especies protegidas.' }],
        fx: 'El <b>GWCT</b> británico demostró que en Salisbury Plain el control de predadores junto con mejoras de hábitat multiplicó la perdiz pardilla; sin hábitat, el control solo no bastaba.',
        caso: { s: 'Un socio propone poner cebos con veneno para los zorros «porque es lo más eficaz».', q: '¿Qué le dices?', o: [
          { t: 'Que es buena idea si no se entera nadie.', ok: false, w: 'Es delito y mata a especies protegidas.' },
          { t: 'Que el veneno es delito, mata rapaces y perros, y que hay métodos legales y selectivos junto con mejoras de hábitat.', ok: true, w: 'Art. 336 del Código Penal.' },
          { t: 'Que lo ponga lejos de los caminos.', ok: false, w: 'Sigue siendo delito.' }] },
        ex: [
          { t: 'tf', q: 'Usar veneno contra predadores es delito.', a: true, e: 'Art. 336 del Código Penal.' },
          { t: 'mc', q: '¿Qué predador es cazable?', o: ['Zorro', 'Gato montés', 'Águila real'], a: 0, e: 'Los otros están protegidos.' },
          { t: 'mc', q: '¿Cuándo es más eficaz el control de predadores?', o: ['Intenso, localizado, continuado y con mejoras de hábitat', 'Solo una vez al año', 'Sin hábitat'], a: 0, e: 'Junto al hábitat.' },
          { t: 'tf', q: 'Las jaulas trampa para urracas necesitan autorización.', a: true, e: 'Y deben ser selectivas.' },
          { t: 'mc', q: '¿Qué pasa si solo se controlan predadores sin mejorar el hábitat?', o: ['Vuelven a ocupar el territorio y apenas sirve', 'La perdiz se recupera sola', 'Nada'], a: 0, e: 'El hábitat es la base.' },
          { t: 'open', q: '¿Qué plan de control de predadores harías en un coto de perdiz, dentro de la ley?' }
        ],
        r: ['Solo zorro y córvidos cazables o con autorización; el resto, protegido.', 'Caza, jaulas selectivas y métodos homologados con autorización; veneno, delito.', 'Eficaz solo intenso, localizado y con hábitat.'],
        src: [L42, ART, IREC]
      },
      // 10
      {
        id: 'm11-10', t: 'Sanidad de la fauna', min: 12, lvl: 3,
        obj: 'Prevenir y vigilar tuberculosis, sarna, PPA y otras enfermedades.',
        c: [
          { h: 'Las grandes enfermedades', p: '<ul><li><b>Tuberculosis</b>: en ciervo y jabalí, sobre todo en el centro y sur peninsular. Se transmite entre fauna y ganado.</li><li><b>Sarna sarcóptica</b>: afecta a la cabra montés (Sierra Nevada, Cazorla), al rebeco y al zorro. Puede diezmar poblaciones.</li><li><b>Peste porcina africana (PPA)</b>: no afecta a las personas, pero sí a cerdos y jabalíes, con una mortalidad altísima. Llegó a Europa en 2014; a finales de 2025 se detectaron los primeros casos en jabalíes en Cataluña.</li><li><b>Enfermedad hemorrágica del conejo</b> y <b>mixomatosis</b>, que hundieron las poblaciones de conejo.</li></ul>' },
          { h: 'Qué puede hacer el cazador', p: '<ul><li><b>Avisar</b> de animales muertos o enfermos a los agentes medioambientales o a los servicios veterinarios.</li><li>No mover animales vivos ni muertos entre zonas.</li><li><b>Limpiar</b> botas, ropa, vehículos y perros tras cazar en zonas afectadas.</li><li>Respetar las <b>medidas oficiales</b> (zonas restringidas, prohibiciones de caza o de movimiento).</li><li>Evitar la concentración de animales (comederos, sobrepoblación).</li></ul>' }
        ],
        v: [{ k: 'link', u: 'https://www.mapa.gob.es/es/ganaderia/temas/sanidad-animal-higiene-ganadera/sanidad-animal/enfermedades/peste-porcina-africana/', l: 'MAPA: peste porcina africana' }],
        fx: 'En <b>Alemania</b>, la PPA llegó en 2020 y obligó a vallar zonas y a cazar intensamente el jabalí. La <b>República Checa</b> y <b>Bélgica</b> lograron erradicar sus brotes con medidas muy estrictas.',
        caso: { s: 'Paseando por el coto encuentras un jabalí muerto sin signos de disparo.', q: '¿Qué haces?', o: [
          { t: 'Lo dejo y sigo.', ok: false, w: 'Puede ser un caso de PPA: hay que avisar.' },
          { t: 'No lo toco, marco el lugar y aviso a los agentes o a los servicios veterinarios oficiales.', ok: true, w: 'La detección temprana es clave.' },
          { t: 'Lo llevo a casa para verlo mejor.', ok: false, w: 'Podrías extender una enfermedad.' }] },
        ex: [
          { t: 'match', q: 'Empareja la enfermedad con su especie.', p: [['Sarna sarcóptica', 'Cabra montés'], ['Peste porcina africana', 'Jabalí'], ['Mixomatosis', 'Conejo']], e: 'Enfermedades de la fauna.' },
          { t: 'tf', q: 'La peste porcina africana afecta a las personas.', a: false, e: 'Solo a cerdos y jabalíes.' },
          { t: 'mc', q: '¿Qué haces si encuentras un jabalí muerto sin causa aparente?', o: ['Avisar sin tocarlo', 'Llevarlo a casa', 'Enterrarlo'], a: 0, e: 'Posible PPA.' },
          { t: 'tf', q: 'Limpiar botas, vehículos y perros ayuda a no extender enfermedades.', a: true, e: 'Bioseguridad.' },
          { t: 'mc', q: '¿Qué favorece la transmisión de la tuberculosis?', o: ['La concentración de animales', 'La baja densidad', 'El frío'], a: 0, e: 'Comederos y sobrepoblación.' },
          { t: 'open', q: 'Anota a quién avisarías en tu comunidad si encuentras un animal muerto sospechoso.' }
        ],
        r: ['Tuberculosis, sarna, PPA y enfermedades del conejo.', 'Avisar, no mover animales, limpiar y cumplir las medidas oficiales.', 'Evitar la concentración de animales.'],
        src: [PPA, IREC]
      },
      // 11
      {
        id: 'm11-11', t: 'Caza y ganadería', min: 11, lvl: 2,
        obj: 'Gestionar la convivencia con la ganadería extensiva y sus conflictos.',
        c: [
          { h: 'Compartir el monte', p: '<p>En la dehesa y la sierra, la caza y la ganadería extensiva (vacas, ovejas, cabras, cerdo ibérico) comparten el territorio. Tienen <b>intereses comunes</b> (mantener pastos, el paisaje y la vida rural) y <b>conflictos</b>.</p>' },
          { h: 'Los conflictos', p: '<ul><li><b>Competencia</b> por el pasto y el agua.</li><li><b>Enfermedades</b> compartidas: tuberculosis entre ciervos, jabalíes y vacas; PPA entre jabalíes y cerdos.</li><li><b>Vallados</b>: los cinegéticos pueden molestar al ganado, y viceversa.</li><li>Daños del lobo y de los perros asilvestrados al ganado.</li></ul>' },
          { h: 'Soluciones', p: '<ul><li>Separar los puntos de agua de ganado y fauna.</li><li>Evitar comederos compartidos.</li><li>Ajustar las densidades de caza mayor.</li><li>Acuerdos entre el titular del coto y los ganaderos.</li><li>Respetar puertas y cancelas: déjalas como las encontraste.</li></ul>' }
        ],
        v: [{ k: 'foto', w: 'Dehesa', cap: 'La dehesa: caza y ganadería comparten el territorio.', alt: 'Dehesa con encinas y ganado', fb: 'mosaico-agricola' }],
        fx: 'En <b>Escocia</b> las fincas combinan ciervo, ovejas y lagópodo, y en <b>Sudáfrica</b> muchas granjas ganaderas se han reconvertido en ranchos de fauna.',
        caso: { s: 'Al cruzar una finca con ganado en una jornada de caza, encuentras una cancela cerrada.', q: '¿Qué haces al pasar?', o: [
          { t: 'La dejo abierta para volver.', ok: false, w: 'El ganado podría escaparse.' },
          { t: 'La paso y la dejo cerrada, como estaba.', ok: true, w: 'Respeto al ganadero.' },
          { t: 'Salto la valla.', ok: false, w: 'Puedes dañarla.' }] },
        ex: [
          { t: 'mc', q: '¿Qué enfermedad se comparte entre ciervos, jabalíes y vacas?', o: ['Tuberculosis', 'Mixomatosis', 'Rabia'], a: 0, e: 'Un gran conflicto sanitario.' },
          { t: 'tf', q: 'Caza y ganadería extensiva tienen intereses comunes.', a: true, e: 'Pastos, paisaje y vida rural.' },
          { t: 'mc', q: '¿Qué medida reduce el contagio entre fauna y ganado?', o: ['Separar puntos de agua y evitar comederos compartidos', 'Juntar el agua', 'Soltar más ciervos'], a: 0, e: 'Bioseguridad.' },
          { t: 'tf', q: 'Las puertas y cancelas se dejan como se encontraron.', a: true, e: 'Norma básica.' },
          { t: 'mc', q: '¿Qué enfermedad puede pasar de jabalíes a cerdos?', o: ['Peste porcina africana', 'Sarna de la cabra', 'Tularemia'], a: 0, e: 'Riesgo enorme para el porcino.' },
          { t: 'open', q: '¿Qué acuerdo propondrías entre un coto y los ganaderos de su zona?' }
        ],
        r: ['Caza y ganadería comparten territorio, intereses y conflictos.', 'Competencia, enfermedades compartidas y vallados.', 'Separar agua, evitar comederos comunes, ajustar densidades y respetar cancelas.'],
        src: [IREC, PPA]
      },
      // 12
      {
        id: 'm11-12', t: 'Caza y agricultura: daños y soluciones', min: 11, lvl: 2,
        obj: 'Prevenir y gestionar los daños de la fauna en cultivos.',
        c: [
          { h: 'Los daños', p: '<p>El <b>jabalí</b> (maíz, cereal, viñedo, praderas hozadas), el <b>conejo</b> (cultivos leñosos, viñas jóvenes, cereal) y el <b>ciervo</b> (cereal, frutales) causan daños importantes en muchas comarcas. Son una de las principales fuentes de conflicto entre cazadores y agricultores.</p>' },
          { h: 'Quién responde', p: '<p>Las leyes autonómicas regulan quién responde de los daños de las especies cinegéticas (a menudo el titular del coto del que proceden los animales, con matices). En Madrid lo regula la Ley 4/2026. Consulta siempre la norma vigente.</p>' },
          { h: 'Soluciones', p: '<ul><li><b>Ajustar las poblaciones</b> con caza (batidas de daños, esperas, cupos más altos).</li><li><b>Vallados</b> eléctricos o protectores en cultivos sensibles.</li><li><b>Repelentes</b> y ahuyentadores.</li><li><b>Acuerdos</b> entre cotos y agricultores (aviso rápido de daños, esperas en las fincas afectadas).</li><li>Autorizaciones excepcionales de control fuera de temporada cuando la administración lo permite.</li></ul>' }
        ],
        v: [{ k: 'dia', d: 'mosaico-agricola', cap: 'Caza y agricultura comparten el campo.' }, { k: 'foto', w: 'Sus_scrofa', cap: 'El jabalí, principal causante de daños agrícolas.', alt: 'Jabalí', fb: 'mosaico-agricola' }],
        fx: 'En <b>Francia</b> los cazadores, a través de sus federaciones, pagan las indemnizaciones por los daños del jabalí y el ciervo a los agricultores, varias decenas de millones de euros al año.',
        caso: { s: 'Un agricultor te avisa de que los jabalíes están destrozando su maizal a una semana de la cosecha.', q: '¿Qué propones desde el coto?', o: [
          { t: 'Nada: no es mi problema.', ok: false, w: 'Los daños son un problema compartido y pueden tener responsabilidad.' },
          { t: 'Organizar esperas o una batida de daños autorizada, y valorar un vallado eléctrico para el año siguiente.', ok: true, w: 'Respuesta rápida y prevención.' },
          { t: 'Echar veneno.', ok: false, w: 'Es delito.' }] },
        ex: [
          { t: 'match', q: 'Empareja la especie con su daño típico.', p: [['Jabalí', 'Maíz y praderas hozadas'], ['Conejo', 'Viñas jóvenes y leñosos'], ['Ciervo', 'Cereal y frutales']], e: 'Daños agrícolas.' },
          { t: 'tf', q: 'Quién responde de los daños lo regulan las leyes autonómicas.', a: true, e: 'Consulta tu comunidad.' },
          { t: 'mc', q: '¿Qué protege un cultivo sensible del jabalí?', o: ['Un vallado eléctrico', 'Una bandera', 'Nada'], a: 0, e: 'Muy eficaz si se mantiene.' },
          { t: 'mc', q: '¿Qué es una batida de daños?', o: ['Una batida autorizada para reducir los daños', 'Una montería de trofeo', 'Un ojeo'], a: 0, e: 'Puede autorizarse con condiciones.' },
          { t: 'tf', q: 'Los acuerdos entre cotos y agricultores ayudan a reducir los conflictos.', a: true, e: 'Aviso rápido y esperas.' },
          { t: 'open', q: '¿Cómo mejorarías la relación entre cazadores y agricultores en tu zona?' }
        ],
        r: ['Jabalí, conejo y ciervo causan daños importantes.', 'La responsabilidad la fijan las leyes autonómicas.', 'Ajustar poblaciones, vallados, repelentes y acuerdos.'],
        src: [BOE_MAD, ART]
      },
      // 13
      {
        id: 'm11-13', t: 'Caza y otros usuarios del monte', min: 11, lvl: 2,
        obj: 'Convivir con senderistas, ciclistas y otras actividades con seguridad.',
        c: [
          { h: 'Un monte compartido', p: '<p>Cada vez más gente va al monte: senderistas, ciclistas, corredores, recolectores de setas, fotógrafos. Muchos no saben que hay una cacería. La <b>seguridad</b> de todos depende sobre todo del cazador.</p>' },
          { h: 'Qué hacer', p: '<ul><li><b>Señalizar</b> las cacerías colectivas en los accesos (en Madrid, con 48 horas de antelación).</li><li>Vigilar caminos y sendas que cruzan la mancha; si aparece alguien, <b>no se tira</b> en esa dirección y se avisa.</li><li>No colocar puestos con tiro hacia caminos.</li><li>Ser <b>amable</b>: explicar qué pasa y por dónde es seguro pasar.</li><li>Respetar las zonas de seguridad (caminos públicos, vías pecuarias, núcleos habitados) que fija la ley.</li></ul>' },
          { h: 'El derecho de los demás', p: '<p>Los caminos públicos y las vías pecuarias son de <b>todos</b>. El cazador no puede impedir el paso, pero sí informar y pedir colaboración para la seguridad.</p>' }
        ],
        v: [{ k: 'dia', d: 'zonas-seguridad', cap: 'Las zonas de seguridad.' }],
        fx: 'En <b>Francia</b> muchas federaciones publican un mapa en línea con las batidas del día para que senderistas y ciclistas sepan por dónde evitar pasar.',
        caso: { s: 'En plena batida, un ciclista aparece por un camino que cruza la mancha, junto a tu puesto.', q: '¿Qué haces?', o: [
          { t: 'Le grito que se vaya, que está prohibido.', ok: false, w: 'Los caminos públicos son de todos.' },
          { t: 'No tiro hacia el camino, le saludo, le explico que hay una batida y le indico por dónde es más seguro seguir; aviso por emisora.', ok: true, w: 'Seguridad y amabilidad.' },
          { t: 'Sigo tirando, ya se apartará.', ok: false, w: 'Inaceptable.' }] },
        ex: [
          { t: 'num', q: '¿Con cuántas horas de antelación se señalizan las cacerías colectivas en Madrid?', a: 48, tol: 0, u: 'horas', e: 'Ley 4/2026.' },
          { t: 'tf', q: 'El cazador puede impedir el paso por un camino público.', a: false, e: 'Puede informar, no impedir.' },
          { t: 'mc', q: '¿Qué haces si aparece un senderista en la mancha?', o: ['No tirar en su dirección y avisar', 'Seguir cazando', 'Gritarle'], a: 0, e: 'Seguridad ante todo.' },
          { t: 'mc', q: '¿Qué son las vías pecuarias?', o: ['Caminos públicos tradicionales del ganado', 'Cotos privados', 'Carreteras'], a: 0, e: 'Son de todos.' },
          { t: 'tf', q: 'No deben colocarse puestos con tiro hacia caminos.', a: true, e: 'Norma básica de seguridad.' },
          { t: 'open', q: '¿Qué le dirías a un senderista que se cruza con una montería para que lo entienda?' }
        ],
        r: ['El monte es compartido: la seguridad depende del cazador.', 'Señalizar, vigilar caminos, no tirar hacia ellos y ser amable.', 'Caminos públicos y vías pecuarias son de todos.'],
        src: [BOE_MAD, FACE]
      },
      // 14
      {
        id: 'm11-14', t: 'Especies protegidas y Red Natura 2000', min: 12, lvl: 3,
        obj: 'Gestionar un coto dentro de espacios protegidos.',
        c: [
          { h: 'Red Natura 2000', p: '<p>Es la red europea de espacios protegidos. Incluye las <b>ZEPA</b> (Zonas de Especial Protección para las Aves, por la Directiva Aves) y las <b>ZEC</b> (Zonas Especiales de Conservación, por la Directiva Hábitats). Casi un <b>27 %</b> del territorio español está en la red. La caza <b>no está prohibida</b> en ella, pero debe ser compatible con los objetivos de conservación de cada espacio.</p>' },
          { h: 'Qué implica para un coto', p: '<ul><li>El <b>plan técnico</b> debe tener en cuenta el plan de gestión del espacio.</li><li>Algunas actuaciones (desbroces, pistas, vallados, cacerías en épocas sensibles) pueden requerir <b>evaluación de repercusiones</b>.</li><li>Puede haber limitaciones en fechas o zonas (por ejemplo, cerca de nidos de águila imperial o de buitre negro).</li><li>En los <b>parques nacionales</b> la caza deportiva está prohibida desde la Ley 30/2014; solo hay controles de población.</li></ul>' },
          { h: 'Especies protegidas', p: '<p>El Listado de Especies Silvestres en Régimen de Protección Especial y el Catálogo Español de Especies Amenazadas (Ley 42/2007) incluyen especies que el gestor debe conocer y proteger: lince ibérico, águila imperial, buitre negro, cigüeña negra, sisón, avutarda…</p>' }
        ],
        v: [{ k: 'link', u: 'https://www.miteco.gob.es/es/biodiversidad/temas/espacios-protegidos/red-natura-2000.html', l: 'MITECO: Red Natura 2000' }, { k: 'foto', w: 'Lynx_pardinus', cap: 'Lince ibérico: su recuperación ha contado con la colaboración de muchos cotos.', alt: 'Lince ibérico', fb: 'confusiones' }],
        fx: 'El <b>lince ibérico</b> pasó de menos de 100 ejemplares en 2002 a más de 2.000 en la década de 2020, con la colaboración de fincas de caza que mejoraron el conejo y aceptaron la presencia del lince.',
        caso: { s: 'Tu coto está en una ZEPA y queréis abrir una pista nueva para acceder a los puestos.', q: '¿Qué haces?', o: [
          { t: 'La abro: el coto es nuestro.', ok: false, w: 'En Red Natura puede necesitar evaluación y autorización.' },
          { t: 'Consulto con la administración ambiental si necesita evaluación de repercusiones y autorización.', ok: true, w: 'Compatibilidad con la conservación.' },
          { t: 'La abro de noche para que no se vea.', ok: false, w: 'Sería una infracción.' }] },
        ex: [
          { t: 'match', q: 'Empareja la figura con su directiva.', p: [['ZEPA', 'Directiva Aves'], ['ZEC', 'Directiva Hábitats']], e: 'Red Natura 2000.' },
          { t: 'tf', q: 'La caza está prohibida en todos los espacios Red Natura 2000.', a: false, e: 'Debe ser compatible con su conservación.' },
          { t: 'tf', q: 'En los parques nacionales la caza deportiva está prohibida.', a: true, e: 'Ley 30/2014.' },
          { t: 'mc', q: '¿Qué porcentaje aproximado del territorio español está en Red Natura 2000?', o: ['Casi un 27 %', 'Un 2 %', 'Un 80 %'], a: 0, e: 'Uno de los más altos de la UE.' },
          { t: 'mc', q: '¿Cómo ayudaron muchos cotos al lince ibérico?', o: ['Mejorando el conejo y aceptando su presencia', 'Cazándolo', 'Soltando zorros'], a: 0, e: 'Colaboración clave.' },
          { t: 'open', q: 'Averigua si hay algún espacio Red Natura 2000 cerca de donde cazas y qué especies protege.' }
        ],
        r: ['Red Natura 2000: ZEPA (Aves) y ZEC (Hábitats), casi el 27 % de España.', 'La caza es posible si es compatible; algunas actuaciones necesitan evaluación.', 'En parques nacionales no hay caza deportiva; hay que conocer las especies protegidas.'],
        src: [N2000, L42]
      },
      // 15
      {
        id: 'm11-15', t: 'Economía del coto', min: 12, lvl: 3,
        obj: 'Elaborar un presupuesto, fijar cuotas y valorar el aprovechamiento.',
        c: [
          { h: 'Los gastos', p: '<ul><li><b>Arrendamiento</b> del terreno a los propietarios o al ayuntamiento.</li><li><b>Matrícula</b> del coto y tasas.</li><li><b>Plan técnico</b> (redacción por un técnico).</li><li><b>Guardería</b> (guarda de caza).</li><li><b>Seguros</b> (responsabilidad civil del coto).</li><li><b>Mejoras</b>: siembras, agua, majanos, señalización.</li><li><b>Daños</b> a la agricultura, si corresponden.</li></ul>' },
          { h: 'Los ingresos', p: '<ul><li><b>Cuotas</b> de los socios.</li><li>Venta de <b>puestos</b> o <b>acciones</b> de montería, recechos y jornadas.</li><li>Venta de <b>carne</b> (por el circuito legal).</li><li>Subvenciones o ayudas para mejoras.</li></ul>' },
          { h: 'Equilibrio', p: '<p>Un coto sostenible no caza <b>más de lo que el plan permite</b> para cuadrar las cuentas. Si los números no salen, hay que revisar gastos, cuotas o el número de socios, nunca sobreexplotar la caza.</p>' }
        ],
        v: [{ k: 'dia', d: 'temporada', cap: 'Una temporada genera gastos e ingresos repartidos en el año.' }],
        fx: 'En <b>Alemania</b> los cotos se arriendan por periodos largos (a menudo 9 años o más), lo que anima a invertir en la gestión a largo plazo.',
        caso: { s: 'Tu sociedad de cazadores tiene déficit y un socio propone vender el doble de recechos de lo que permite el plan técnico.', q: '¿Qué haces?', o: [
          { t: 'Lo apruebo: hay que cuadrar las cuentas.', ok: false, w: 'Sobreexplotar arruina el coto y es ilegal.' },
          { t: 'Lo rechazo y propongo revisar gastos, cuotas o socios.', ok: true, w: 'La caza no se sobreexplota para cuadrar cuentas.' },
          { t: 'Vendo los recechos sin decírselo a nadie.', ok: false, w: 'Ilegal y poco ético.' }] },
        ex: [
          { t: 'match', q: 'Clasifica cada concepto.', p: [['Arrendamiento', 'Gasto'], ['Cuotas de socios', 'Ingreso'], ['Guardería', 'Gasto'], ['Venta de puestos', 'Ingreso']], e: 'Presupuesto del coto.' },
          { t: 'num', q: 'Un coto tiene 25.000 € de gastos y 40 socios. ¿Qué cuota anual por socio cubre los gastos?', a: 625, tol: 0, u: '€', e: '25.000 ÷ 40 = 625 €.' },
          { t: 'tf', q: 'Es aceptable cazar más de lo que permite el plan para cuadrar las cuentas.', a: false, e: 'Nunca.' },
          { t: 'mc', q: '¿Qué seguro necesita un coto?', o: ['Responsabilidad civil del coto', 'Ninguno', 'Seguro de coche'], a: 0, e: 'Por daños y accidentes.' },
          { t: 'mc', q: '¿Qué ventaja tienen los arrendamientos largos?', o: ['Animan a invertir en gestión', 'Son más baratos siempre', 'Ninguna'], a: 0, e: 'Visión a largo plazo.' },
          { t: 'open', q: 'Haz un presupuesto sencillo de un coto de caza menor con 20 socios.' }
        ],
        r: ['Gastos: arrendamiento, tasas, plan técnico, guardería, seguros, mejoras y daños.', 'Ingresos: cuotas, puestos, carne y ayudas.', 'Nunca se sobreexplota la caza para cuadrar cuentas.'],
        src: [BOE_MAD, ART]
      },
      // 16
      {
        id: 'm11-16', t: 'Fuera de España: modelos de conservación', min: 12, lvl: 3,
        obj: 'Conocer el modelo norteamericano, las conservancies africanas y la gestión escandinava.',
        c: [
          { h: 'El modelo norteamericano', p: '<p>La fauna es un <b>bien público</b> gestionado por el Estado con ciencia; la caza es abierta a todos con licencia; se prohíbe el comercio de carne silvestre; y los cazadores financian la conservación con licencias e impuestos (ley Pittman-Robertson, 1937). Recuperó especies como el ciervo de cola blanca, el pavo salvaje o el wapití.</p>' },
          { h: 'Las conservancies africanas', p: '<p>En <b>Namibia</b>, desde los años 90, las comunidades locales gestionan la fauna de sus tierras en <b>conservancies</b> y reciben ingresos del turismo y de la caza regulada. Muchas especies (elefante, león, rinoceronte negro) han aumentado en esas zonas.</p>' },
          { h: 'Escandinavia', p: '<p>La gestión del <b>alce</b> en Suecia, Noruega y Finlandia se basa en censos, cupos por sexo y edad, y en la colaboración de miles de cazadores organizados por zonas. Se cazan cada año cientos de miles de alces de forma sostenible.</p>' }
        ],
        v: [{ k: 'dia', d: 'crecimiento', cap: 'Todos los modelos buscan una extracción sostenible.' }],
        fx: 'El <b>CIC</b> y la <b>FACE</b> promueven el principio de «uso sostenible» del Convenio sobre la Diversidad Biológica: la caza como herramienta de conservación cuando está bien regulada.',
        caso: { s: 'Te preguntan qué idea de otros modelos traerías a la gestión de la caza en España.', q: '¿Qué propones?', o: [
          { t: 'Ninguna: lo nuestro es lo mejor.', ok: false, w: 'Siempre se puede aprender.' },
          { t: 'Por ejemplo, la gestión por zonas con censos y cupos compartidos entre cotos, como en Escandinavia, y la reinversión de ingresos en conservación.', ok: true, w: 'Ideas aplicables.' },
          { t: 'Prohibir la caza como en los parques.', ok: false, w: 'Sería otro modelo, no una mejora de gestión.' }] },
        ex: [
          { t: 'match', q: 'Empareja el modelo con su rasgo.', p: [['Norteamericano', 'Fauna pública financiada por los cazadores'], ['Namibia', 'Conservancies comunitarias'], ['Escandinavia', 'Gestión del alce por zonas y cupos']], e: 'Modelos de conservación.' },
          { t: 'tf', q: 'En el modelo norteamericano se permite el comercio de carne silvestre.', a: false, e: 'Está prohibido.' },
          { t: 'mc', q: '¿Qué especie recuperó el modelo norteamericano?', o: ['El pavo salvaje', 'El lince ibérico', 'El rebeco'], a: 0, e: 'Y el ciervo de cola blanca o el wapití.' },
          { t: 'mc', q: '¿Quién gestiona la fauna en una conservancy?', o: ['La comunidad local', 'Una empresa extranjera', 'Nadie'], a: 0, e: 'Y recibe ingresos.' },
          { t: 'tf', q: 'En Escandinavia se cazan cada año cientos de miles de alces de forma sostenible.', a: true, e: 'Con censos y cupos.' },
          { t: 'open', q: '¿Qué modelo te parece más interesante y por qué?' }
        ],
        r: ['Norteamérica: fauna pública, ciencia y financiación de los cazadores.', 'Namibia: conservancies comunitarias.', 'Escandinavia: alce gestionado por zonas con censos y cupos.'],
        src: [CIC, FACE]
      }
    ],
    examExtra: [
      { t: 'num', q: 'Población de 250 ciervos con un crecimiento del 20 %. ¿Cupo para mantenerla estable?', a: 50, tol: 0, u: 'ciervos', e: '250 × 0,20 = 50.' },
      { t: 'tf', q: 'Usar veneno contra los zorros es legal si se hace en el propio coto.', a: false, e: 'Es delito.' },
      { t: 'mc', q: '¿Qué señal indica que se ha superado la capacidad de carga?', o: ['Línea de ramoneo y monte sin regeneración', 'Muchas crías sanas', 'Trofeos cada vez mejores'], a: 0, e: 'Sobrepoblación.' },
      { t: 'mc', q: '¿Qué hay que hacer antes de repoblar?', o: ['Corregir la causa del declive', 'Soltar cuanto antes', 'Nada'], a: 0, e: 'Si no, fracasa.' }
    ]
  });
})(window.CAZA);
