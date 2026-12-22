/* CAZA GBZ · Módulo 3 · Fauna cinegética de caza mayor (contenido completo)
   Base: Inventario Español del Patrimonio Natural (MITECO), Enciclopedia Virtual de los Vertebrados
   Españoles (MNCN-CSIC), Ley 4/2026 de Madrid, Ley 42/2007, Fundación Artemisan y RFEC. */
(function (C) {
  'use strict';
  const VV = ['Enciclopedia Virtual de los Vertebrados Españoles (MNCN-CSIC)', 'http://www.vertebradosibericos.org/'];
  const MITECO = ['MITECO · Inventario Español de Caza y Pesca', 'https://www.miteco.gob.es/es/biodiversidad/temas/inventarios-nacionales/inventario-espanol-caza-pesca.html'];
  const BOE_MAD = ['Ley 4/2026 de Caza y Pesca de la Comunidad de Madrid (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-18282'];
  const L42 = ['Ley 42/2007 del Patrimonio Natural y de la Biodiversidad (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-21490'];
  const ART = ['Fundación Artemisan', 'https://www.fundacionartemisan.com/'];
  const PPA = ['MAPA · peste porcina africana', 'https://www.mapa.gob.es/es/ganaderia/temas/sanidad-animal-higiene-ganadera/sanidad-animal/enfermedades/peste-porcina-africana/'];
  const LOBO = ['MITECO · el lobo en España', 'https://www.miteco.gob.es/es/biodiversidad/temas/conservacion-de-especies/especies-proteccion-especial/ce-proteccion-lobo.html'];
  const CIC = ['CIC · Consejo Internacional de la Caza y Conservación', 'https://www.cic-wildlife.org/'];

  C.content.register({
    id: 'm3', num: 3, status: 'full',
    title: 'Fauna cinegética de caza mayor',
    short: 'Caza mayor',
    badge: { name: 'Señor del Monte', desc: 'Conoces la biología, los rastros y el comportamiento de la caza mayor española' },
    intro: 'Ciervo, jabalí, corzo, gamo, cabra montés, rebeco, muflón, arruí y lobo: biología, ciclo anual, rastros, encames, querencias, cómo juzgar edad y sexo, y dónde y cómo disparar.',
    lessons: [
      // 1
      {
        id: 'm3-01', t: 'Panorama de la caza mayor en España', min: 11, lvl: 1,
        obj: 'Conocer las especies de caza mayor, su origen y su distribución en España.',
        c: [
          { h: 'Las especies', p: '<ul><li><b>Autóctonas:</b> ciervo, jabalí, corzo, cabra montés y rebeco.</li><li><b>Introducidas hace siglos o décadas:</b> gamo (desde la Antigüedad), muflón (años cincuenta del siglo XX, en Cazorla) y arruí (1970, en Sierra Espuña, Murcia).</li><li><b>Lobo:</b> especie con un régimen legal propio y cambiante (lección 11).</li></ul><p>El <b>jabalí</b> y el <b>ciervo</b> son, con diferencia, las especies con más capturas. Las poblaciones de ungulados han crecido mucho en las últimas décadas por el abandono rural, el aumento de la superficie forestal y la falta de grandes predadores.</p>' },
          { h: 'Qué es caza mayor', p: '<p>Se consideran caza mayor los ungulados silvestres y el lobo donde es cazable. Su caza tiene armas propias (rifle o bala, nunca perdigón) y modalidades propias: montería, gancho, batida, rececho y aguardo.</p>' },
          { h: 'En Madrid', p: '<p>En la Comunidad de Madrid se cazan sobre todo <b>jabalí</b>, <b>ciervo</b>, <b>corzo</b>, <b>gamo</b>, <b>muflón</b> y <b>cabra montés</b>, esta última muy abundante en la Sierra de Guadarrama tras su reintroducción en La Pedriza en los años noventa. Las especies y los periodos están en el anexo de la Ley 4/2026.</p>' }
        ],
        v: [{ k: 'foto', w: 'Cervus_elaphus_hispanicus', cap: 'Ciervo ibérico, la especie emblemática de la montería española.', alt: 'Ciervo ibérico macho', fb: 'ciervo' }],
        fx: 'En <b>Europa</b> el número de ungulados silvestres ha crecido de forma generalizada en el último medio siglo. En <b>Norteamérica</b> el ciervo de cola blanca supera los 30 millones de ejemplares; en <b>Escandinavia</b>, el alce es la especie de caza mayor por excelencia.',
        caso: { s: 'Un amigo de fuera te dice que en España «no hay casi caza mayor, todo es perdiz».', q: '¿Qué le contestas?', o: [
          { t: 'Que tiene razón.', ok: false, w: 'Las poblaciones de ungulados están en máximos históricos.' },
          { t: 'Que la caza mayor ha crecido mucho, con el jabalí y el ciervo en cabeza, y que el problema es a menudo el exceso de densidad.', ok: true, w: 'En muchas zonas se caza para controlar daños y densidades.' },
          { t: 'Que solo hay caza mayor en cotos cerrados.', ok: false, w: 'Hay poblaciones silvestres en abierto en casi toda la península.' }] },
        ex: [
          { t: 'match', q: 'Empareja cada especie con su origen en España.', p: [['Ciervo', 'Autóctona'], ['Muflón', 'Introducida en el siglo XX'], ['Arruí', 'Introducida en 1970 en Murcia'], ['Cabra montés', 'Autóctona']], e: 'Gamo, muflón y arruí no son autóctonos.' },
          { t: 'mc', q: '¿Qué especies de caza mayor tienen más capturas en España?', o: ['Muflón y arruí', 'Jabalí y ciervo', 'Rebeco y gamo'], a: 1, e: 'Jabalí y ciervo concentran la gran mayoría.' },
          { t: 'tf', q: 'La caza mayor se puede practicar con cartuchos de perdigones.', a: false, e: 'Se usa bala; en Madrid se prohíben los perdigones en caza mayor.' },
          { t: 'mc', q: '¿Dónde se reintrodujo la cabra montés en la Comunidad de Madrid?', o: ['En La Pedriza (Guadarrama)', 'En Aranjuez', 'En la Casa de Campo'], a: 0, e: 'Con ejemplares de Gredos, en los años noventa.' },
          { t: 'mc', q: '¿Qué factor ha favorecido el aumento de los ungulados?', o: ['El abandono rural y el aumento del bosque', 'El aumento de los lobos', 'Las sequías'], a: 0, e: 'Más refugio y alimento y menos presión.' },
          { t: 'open', q: '¿Qué especie de caza mayor te gustaría cazar primero y por qué?' }
        ],
        r: ['Autóctonas: ciervo, jabalí, corzo, cabra montés y rebeco; introducidas: gamo, muflón y arruí.', 'Jabalí y ciervo lideran las capturas; los ungulados están en máximos.', 'La caza mayor se practica con bala y tiene modalidades propias.'],
        src: [MITECO, VV, BOE_MAD]
      },
      // 2
      {
        id: 'm3-02', t: 'El ciervo: biología y ciclo anual', min: 13, lvl: 1,
        obj: 'Conocer la biología del ciervo ibérico y su ciclo anual: berrea, desmogue y paridera.',
        c: [
          { h: 'El ciervo ibérico', p: '<p>El ciervo de la península es la subespecie <i>Cervus elaphus hispanicus</i>, algo más pequeño que el centroeuropeo. Un macho adulto pesa en torno a 100–160 kg y una cierva, 60–90 kg. Vive en grupos separados por sexos la mayor parte del año: <b>ciervas con crías</b> y <b>machos</b> en pequeños grupos.</p>' },
          { h: 'El ciclo de la cuerna', p: '<ul><li><b>Desmogue</b> (caída de la cuerna): a finales de invierno y en primavera, antes los machos más viejos.</li><li><b>Crecimiento</b> en primavera y verano, cubierta por la <b>borra</b> (piel con pelo y vasos sanguíneos).</li><li><b>Limpia</b> a finales de verano: el macho se frota contra arbustos y árboles (escodaderos) y la cuerna queda limpia y dura.</li></ul>' },
          { h: 'Berrea y paridera', p: '<p>La <b>berrea</b> (celo) es en septiembre y octubre: los machos bramitan, luchan y reúnen harenes. La gestación dura unos <b>ocho meses</b>; los <b>cervatos</b> (gabatos) nacen en mayo y junio, con pintas blancas que pierden en unos meses.</p>' }
        ],
        v: [{ k: 'dia', d: 'ciclo-ciervo', cap: 'Ciclo anual del ciervo.' }, { k: 'foto', w: 'Cervus_elaphus', cap: 'Ciervo macho con la cuerna limpia.', alt: 'Ciervo macho con cuerna', fb: 'ciervo' }, { k: 'video', q: 'berrea ciervo ibérico', cap: 'Busca grabaciones de la berrea: oírla ayuda a reconocerla en el campo.' }],
        fx: 'En <b>Escocia</b> el ciervo vive en montaña abierta y se caza al rececho (stalking) en otoño. El <b>wapití</b> norteamericano, pariente cercano, también tiene una «berrea» (bugling) muy conocida.',
        caso: { s: 'Es abril y encuentras en el monte una cuerna caída de un macho grande.', q: '¿Qué te dice el hallazgo?', o: [
          { t: 'Que alguien ha cazado el ciervo.', ok: false, w: 'La cuerna se cae de forma natural cada año.' },
          { t: 'Que estamos en la época del desmogue y que por la zona campea un macho adulto.', ok: true, w: 'La cuerna caída indica presencia de machos y su calidad.' },
          { t: 'Que el ciervo está enfermo.', ok: false, w: 'El desmogue es natural en todos los machos.' }] },
        ex: [
          { t: 'mc', q: '¿Cuándo es la berrea del ciervo?', o: ['Septiembre y octubre', 'Marzo y abril', 'Julio y agosto'], a: 0, e: 'El celo del ciervo es a principios de otoño.' },
          { t: 'ord', q: 'Ordena el ciclo anual de la cuerna.', o: ['Desmogue', 'Crecimiento con borra', 'Limpia', 'Berrea con la cuerna dura'], e: 'La cuerna se renueva cada año.' },
          { t: 'num', q: '¿Cuántos meses dura aproximadamente la gestación de la cierva?', a: 8, tol: 0.5, u: 'meses', e: 'Unos ocho meses (alrededor de 235 días).' },
          { t: 'tf', q: 'Los cervatos nacen con pintas blancas.', a: true, e: 'Les sirven de camuflaje las primeras semanas.' },
          { t: 'mc', q: '¿Qué es la borra?', o: ['La piel con pelo que cubre la cuerna mientras crece', 'El pelo de invierno', 'Un tipo de excremento'], a: 0, e: 'Se desprende en la limpia.' },
          { t: 'open', q: 'Si pudieras observar ciervos un día del año, ¿qué día elegirías y qué querrías ver?' }
        ],
        r: ['El ciervo ibérico vive en grupos separados por sexos casi todo el año.', 'Desmogue a finales de invierno, crecimiento con borra y limpia a finales de verano.', 'Berrea en septiembre-octubre y partos en mayo-junio.'],
        src: [VV, ART]
      },
      // 3
      {
        id: 'm3-03', t: 'El ciervo: rastros y señales', min: 12, lvl: 2,
        obj: 'Reconocer los rastros del ciervo y deducir qué indican.',
        c: [
          { h: 'Huellas', p: '<p>Huella <b>bisulca</b> (dos pezuñas), en forma de corazón alargado. La de un macho adulto mide unos <b>8–9 cm</b> de largo; la de la cierva, algo menos y más estrecha. Las pesuñas (dedos traseros) solo se marcan en suelo blando o a la carrera.</p>' },
          { h: 'Otras señales', p: '<ul><li><b>Excrementos:</b> bolitas cilíndricas con una punta, agrupadas en montones.</li><li><b>Escodaderos:</b> arbustos y árboles jóvenes descortezados por el frote de la cuerna, a la altura de la cabeza.</li><li><b>Bañas o revolcaderos:</b> charcas embarradas donde se revuelcan, sobre todo en la berrea.</li><li><b>Ramoneo:</b> brotes comidos y cortezas roídas.</li><li><b>Encames:</b> zonas de vegetación aplastada, en sitios tranquilos y abrigados.</li><li><b>Trochas:</b> caminos marcados por el paso habitual.</li></ul>' }
        ],
        v: [{ k: 'dia', d: 'huellas', cap: 'Huellas comparadas de ciervo, jabalí y corzo.' }, { k: 'foto', w: 'Cervus_elaphus', cap: 'Los rastros revelan por dónde se mueven los ciervos.', alt: 'Ciervos en el monte', fb: 'huellas' }],
        fx: 'En <b>Alemania</b> y <b>Austria</b> la lectura de rastros (Fährtenkunde) es parte del examen de cazador, y hay toda una tradición de interpretar la huella para juzgar el sexo y la edad.',
        caso: { s: 'En septiembre encuentras una charca con barro removido, olor fuerte y pelos pegados, y cerca varios arbustos descortezados.', q: '¿Qué deduces?', o: [
          { t: 'Que ha pasado una piara de jabalíes.', ok: false, w: 'El jabalí también se revuelca, pero el descortezado a la altura de la cabeza y la época indican ciervo.' },
          { t: 'Que es una baña de ciervo en plena berrea y que hay un macho en la zona.', ok: true, w: 'Bañas y escodaderos son señales típicas del macho en celo.' },
          { t: 'Que hay ganado cerca.', ok: false, w: 'El ganado no descorteza arbustos con la cabeza.' }] },
        ex: [
          { t: 'match', q: 'Empareja cada señal con lo que indica.', p: [['Escodadero', 'Frote de la cuerna'], ['Baña', 'Revolcadero de barro'], ['Encame', 'Lugar de descanso'], ['Trocha', 'Camino de paso habitual']], e: 'Cada señal tiene su significado.' },
          { t: 'num', q: '¿Cuánto mide aproximadamente la huella de un ciervo macho adulto?', a: 8.5, tol: 1, u: 'cm', e: 'Unos 8–9 cm.' },
          { t: 'tf', q: 'La huella del ciervo es bisulca, con dos pezuñas.', a: true, e: 'Como en todos los ungulados de pezuña hendida.' },
          { t: 'mc', q: '¿Cuándo son más frecuentes las bañas activas del ciervo?', o: ['En la berrea', 'En pleno invierno', 'Durante el desmogue'], a: 0, e: 'El macho en celo se revuelca a menudo.' },
          { t: 'mc', q: 'Arbustos jóvenes descortezados a 1–1,5 m de altura suelen indicar…', o: ['Escodaderos de ciervo', 'Hozaduras de jabalí', 'Daños de conejo'], a: 0, e: 'El conejo roe a ras de suelo; el jabalí hoza.' },
          { t: 'open', q: 'Sal al campo y anota tres rastros que encuentres. ¿Qué crees que te dicen?' }
        ],
        r: ['Huella bisulca de 8–9 cm en machos adultos.', 'Escodaderos, bañas, encames y trochas delatan su presencia.', 'Las bañas y escodaderos activos indican un macho en celo.'],
        src: [VV, ART]
      },
      // 4
      {
        id: 'm3-04', t: 'El jabalí: biología', min: 12, lvl: 1,
        obj: 'Conocer la biología, la estructura social y la reproducción del jabalí.',
        c: [
          { h: 'Un omnívoro de éxito', p: '<p>El jabalí (<i>Sus scrofa</i>) come casi de todo: bellotas, raíces, tubérculos, cereal, invertebrados y carroña. Es <b>muy adaptable</b> y ha colonizado incluso las afueras de las ciudades. Un macho adulto ibérico suele pesar entre 60 y 100 kg, y puede superar los 120.</p>' },
          { h: 'Estructura social', p: '<ul><li><b>Piaras</b> de hembras emparentadas con sus crías.</li><li><b>Rayones:</b> crías con rayas claras hasta los 4–6 meses.</li><li><b>Bermejos:</b> jóvenes de pelo rojizo, hasta el año.</li><li>Los <b>machos adultos</b> viven solitarios (los viejos se llaman a veces «navajeros» por sus colmillos).</li></ul>' },
          { h: 'Reproducción', p: '<p>El celo principal es de <b>noviembre a enero</b>. La gestación dura unos <b>cuatro meses</b> (tres meses, tres semanas y tres días, según la regla de los monteros) y las camadas son de <b>3 a 8</b> rayones. Con mucho alimento, las hembras pueden criar antes del año y tener partos fuera de época.</p>' },
          { h: 'Los colmillos', p: '<p>En el macho, los colmillos inferiores (<b>navajas</b>) se afilan contra los superiores (<b>amoladeras</b>). Son su trofeo y su arma.</p>' }
        ],
        v: [{ k: 'foto', w: 'Sus_scrofa', cap: 'Jabalí adulto.', alt: 'Jabalí adulto en el monte', fb: 'jabali' }, { k: 'dia', d: 'jabali', cap: 'Silueta del jabalí.' }],
        fx: 'El jabalí es una de las especies con mayor expansión en <b>Europa</b>. En <b>Estados Unidos</b> los cerdos asilvestrados (feral hogs) son una plaga que se controla todo el año.',
        caso: { s: 'En una espera aparece una jabalina grande seguida de cinco rayones.', q: '¿Qué haces?', o: [
          { t: 'Disparo a la hembra, que es la pieza más grande.', ok: false, w: 'Las crías quedarían desamparadas; la mayoría de planes y códigos éticos lo prohíben o lo desaconsejan.' },
          { t: 'No disparo a la hembra que va seguida de rayones.', ok: true, w: 'Respeta a las hembras con crías pequeñas.' },
          { t: 'Disparo a un rayón.', ok: false, w: 'Ni ético ni, en general, el objetivo de la gestión.' }] },
        ex: [
          { t: 'match', q: 'Empareja cada término con su significado.', p: [['Rayón', 'Cría con rayas'], ['Bermejo', 'Joven de pelo rojizo'], ['Navajas', 'Colmillos inferiores'], ['Amoladeras', 'Colmillos superiores']], e: 'Vocabulario básico del jabalí.' },
          { t: 'mc', q: '¿Cuándo es el celo principal del jabalí?', o: ['Noviembre a enero', 'Mayo a julio', 'Agosto'], a: 0, e: 'En pleno invierno.' },
          { t: 'num', q: '¿Cuántos meses dura aproximadamente la gestación de la jabalina?', a: 4, tol: 0, u: 'meses', e: 'Unos 115 días: casi cuatro meses.' },
          { t: 'tf', q: 'Los machos adultos de jabalí suelen vivir en solitario.', a: true, e: 'Solo se unen a las piaras en el celo.' },
          { t: 'mc', q: '¿Qué come el jabalí?', o: ['Solo bellota', 'Casi de todo: es omnívoro', 'Solo hierba'], a: 1, e: 'Su dieta variada explica su éxito.' },
          { t: 'open', q: '¿Por qué crees que el jabalí se ha expandido tanto en las últimas décadas?' }
        ],
        r: ['El jabalí es omnívoro y muy adaptable.', 'Piaras de hembras y crías; machos adultos solitarios.', 'Celo de noviembre a enero, gestación de unos 4 meses y camadas de 3 a 8.'],
        src: [VV, ART]
      },
      // 5
      {
        id: 'm3-05', t: 'El jabalí: rastros, daños y sanidad', min: 13, lvl: 2,
        obj: 'Reconocer los rastros del jabalí, sus daños y sus riesgos sanitarios.',
        c: [
          { h: 'Rastros', p: '<ul><li><b>Hozaduras:</b> tierra levantada al buscar raíces e invertebrados.</li><li><b>Huella:</b> más redondeada que la del ciervo, con las <b>pesuñas</b> marcadas casi siempre a los lados.</li><li><b>Bañas</b> y <b>rascaderos:</b> troncos con barro seco a la altura del lomo.</li><li><b>Encames:</b> camas en el matorral, a veces con ramas.</li><li><b>Pasos:</b> agujeros bajo las alambradas.</li></ul>' },
          { h: 'Daños', p: '<p>El jabalí causa daños en cultivos (maíz, cereal, viñedo), praderas y jardines, y es una de las primeras causas de <b>accidentes de tráfico</b> con fauna. En muchas zonas su caza se plantea como <b>control</b> de poblaciones.</p>' },
          { h: 'Sanidad', p: '<ul><li><b>Triquina:</b> toda canal debe analizarse antes de consumirla.</li><li><b>Tuberculosis:</b> se transmite al ganado; las lesiones se ven en ganglios y vísceras.</li><li><b>Peste porcina africana (PPA):</b> no afecta a las personas, pero es mortal para cerdos y jabalíes y amenaza al sector porcino. En noviembre de 2025 se detectó en jabalíes en Cataluña. Comunica cualquier jabalí muerto sin causa aparente y extrema la higiene (botas, vehículos, restos).</li></ul>' }
        ],
        v: [{ k: 'dia', d: 'huellas', cap: 'La huella del jabalí marca las pesuñas.' }, { k: 'link', u: 'https://www.mapa.gob.es/es/ganaderia/temas/sanidad-animal-higiene-ganadera/sanidad-animal/enfermedades/peste-porcina-africana/', l: 'MAPA: información sobre la peste porcina africana' }],
        fx: 'La <b>PPA</b> se extendió por el este de Europa y llegó a Alemania e Italia. En <b>Alemania</b> se vallaron cientos de kilómetros y se crearon zonas de caza intensiva para frenarla.',
        caso: { s: 'Paseando por el coto encuentras un jabalí muerto, sin heridas de disparo, junto a un arroyo.', q: '¿Qué haces?', o: [
          { t: 'Lo entierro para que no huela.', ok: false, w: 'Podrías propagar una enfermedad y se perdería la información.' },
          { t: 'No lo toco, anoto la ubicación y aviso a los agentes forestales o a la administración.', ok: true, w: 'Es el protocolo de vigilancia de la PPA y otras enfermedades.' },
          { t: 'Me llevo los colmillos.', ok: false, w: 'Además de antihigiénico, puede propagar enfermedades.' }] },
        ex: [
          { t: 'match', q: 'Empareja rastro y descripción.', p: [['Hozadura', 'Tierra levantada'], ['Rascadero', 'Tronco con barro a la altura del lomo'], ['Baña', 'Charca de barro'], ['Paso', 'Agujero bajo la alambrada']], e: 'Rastros típicos del jabalí.' },
          { t: 'tf', q: 'La peste porcina africana se transmite a las personas.', a: false, e: 'No afecta a las personas, pero es devastadora para el porcino.' },
          { t: 'mc', q: '¿Qué distingue la huella del jabalí de la del ciervo?', o: ['Es más redondeada y marca las pesuñas', 'Es más larga y puntiaguda', 'No tiene pezuñas'], a: 0, e: 'Las pesuñas suelen marcarse a los lados.' },
          { t: 'tf', q: 'Toda canal de jabalí debe analizarse de triquina antes de consumirse.', a: true, e: 'Obligatorio por salud.' },
          { t: 'mc', q: '¿Qué hacer con un jabalí muerto sin causa aparente?', o: ['Avisar a las autoridades sin tocarlo', 'Llevarlo a casa', 'Dejarlo y no decir nada'], a: 0, e: 'Es clave para detectar la PPA a tiempo.' },
          { t: 'open', q: '¿Qué medidas de higiene tomarías en tu coto si hubiera un brote de PPA en la comarca?' }
        ],
        r: ['Hozaduras, rascaderos, bañas y pasos delatan al jabalí.', 'Causa daños en cultivos y accidentes de tráfico.', 'Triquina, tuberculosis y PPA: análisis, higiene y aviso de animales muertos.'],
        src: [PPA, VV, ART]
      },
      // 6
      {
        id: 'm3-06', t: 'El corzo', min: 12, lvl: 2,
        obj: 'Conocer la biología del corzo, su ciclo anual y cómo distinguir sexos.',
        c: [
          { h: 'El cérvido más pequeño', p: '<p>El corzo (<i>Capreolus capreolus</i>) pesa entre <b>20 y 30 kg</b>. Vive en bosques con claros, sotos y campiñas con setos. Es territorial y bastante solitario. Cuando se alarma, emite un <b>ladrido</b> ronco.</p>' },
          { h: 'Un ciclo distinto', p: '<ul><li><b>Desmogue</b> en otoño (octubre-diciembre). La cuerna crece en invierno, con borra, y se limpia en primavera.</li><li><b>Celo</b> en julio y agosto.</li><li><b>Implantación diferida:</b> el embrión no se implanta hasta el invierno, así que los partos son en mayo y junio, normalmente dos crías.</li></ul>' },
          { h: 'Machos y hembras', p: '<p>El macho tiene cuerna de hasta <b>tres puntas por vara</b> en los adultos. En invierno, la mancha blanca del trasero (<b>espejo</b>) tiene forma arriñonada en el macho y de corazón invertido en la hembra, que además tiene un mechón de pelo (<b>falda</b>) que cuelga.</p>' }
        ],
        v: [{ k: 'foto', w: 'Capreolus_capreolus', cap: 'Corzo macho.', alt: 'Corzo macho con cuerna', fb: 'corzo' }, { k: 'dia', d: 'corzo', cap: 'Silueta del corzo.' }],
        fx: 'El corzo es la especie de caza mayor más abundante en buena parte de <b>Europa central</b>: en Alemania se cazan cada año más de un millón de ejemplares, sobre todo al rececho y desde puestos elevados.',
        caso: { s: 'Es diciembre y ves un corzo sin cuerna en un claro.', q: '¿Es una hembra?', o: [
          { t: 'Sí, si no tiene cuerna es hembra.', ok: false, w: 'En diciembre los machos han desmogado o tienen la cuerna en borra.' },
          { t: 'No necesariamente: miro el espejo y si tiene falda para distinguir el sexo.', ok: true, w: 'En invierno, el espejo y la falda son la clave.' },
          { t: 'Es un macho joven seguro.', ok: false, w: 'No puedes saberlo sin fijarte en otras señales.' }] },
        ex: [
          { t: 'mc', q: '¿Cuándo es el celo del corzo?', o: ['Julio y agosto', 'Septiembre y octubre', 'Enero'], a: 0, e: 'En pleno verano.' },
          { t: 'tf', q: 'La hembra de corzo tiene implantación diferida del embrión.', a: true, e: 'Por eso los partos son en mayo-junio pese al celo de verano.' },
          { t: 'mc', q: '¿Cuántas puntas por vara tiene un corzo adulto típico?', o: ['Tres', 'Seis', 'Diez'], a: 0, e: 'Seis puntas en total.' },
          { t: 'match', q: 'Empareja época y momento del ciclo del corzo.', p: [['Octubre-diciembre', 'Desmogue'], ['Invierno', 'Cuerna en borra'], ['Primavera', 'Limpia'], ['Julio-agosto', 'Celo']], e: 'El ciclo del corzo va «a contrapié» del ciervo.' },
          { t: 'num', q: '¿Cuántos kilos pesa como máximo, aproximadamente, un corzo adulto?', a: 30, tol: 5, u: 'kg', e: 'Entre 20 y 30 kg.' },
          { t: 'open', q: '¿Qué te parece más difícil del corzo para cazarlo al rececho?' }
        ],
        r: ['El corzo es pequeño (20–30 kg), territorial y ladra al alarmarse.', 'Desmogue en otoño, celo en julio-agosto y partos en mayo-junio por implantación diferida.', 'En invierno, el espejo y la falda distinguen a la hembra.'],
        src: [VV, ART]
      },
      // 7
      {
        id: 'm3-07', t: 'El gamo', min: 11, lvl: 2,
        obj: 'Conocer la biología del gamo y distinguirlo del ciervo.',
        c: [
          { h: 'Un cérvido introducido hace siglos', p: '<p>El gamo (<i>Dama dama</i>) es originario del Mediterráneo oriental y fue introducido en la península en la Antigüedad. Hoy vive en fincas y montes de casi toda España, a menudo junto al ciervo.</p>' },
          { h: 'Cómo reconocerlo', p: '<ul><li>Más pequeño que el ciervo: el macho pesa unos <b>60–90 kg</b>.</li><li>Pelaje con <b>manchas blancas</b> en verano (hay variedades oscuras y blancas).</li><li>Cola larga, negra por encima, y espejo blanco con un ribete negro.</li><li>El macho adulto tiene cuerna en <b>pala</b>.</li></ul>' },
          { h: 'La ronca', p: '<p>El celo del gamo, la <b>ronca</b>, es en octubre, algo después de la berrea. El macho emite un ronquido gutural y marca una zona de celo donde reúne a las hembras.</p>' }
        ],
        v: [{ k: 'foto', w: 'Dama_dama', cap: 'Gamo macho con las palas.', alt: 'Gamo macho con cuerna en pala', fb: 'ciervo' }],
        fx: 'El gamo se ha introducido en medio mundo: <b>Reino Unido</b> (desde la época normanda), <b>Argentina</b>, <b>Nueva Zelanda</b> o <b>Estados Unidos</b>. En Inglaterra es la especie clásica de los parques de ciervos.',
        caso: { s: 'En octubre oyes en el monte un ronquido grave y repetido, distinto al bramido del ciervo.', q: '¿Qué está pasando?', o: [
          { t: 'Es un jabalí herido.', ok: false, w: 'El jabalí gruñe, pero no de esa forma repetida en celo.' },
          { t: 'Es la ronca del gamo, su celo.', ok: true, w: 'La ronca llega en octubre, tras la berrea del ciervo.' },
          { t: 'Es un ciervo joven.', ok: false, w: 'El ciervo brama, más largo y agudo.' }] },
        ex: [
          { t: 'mc', q: '¿Cómo se llama el celo del gamo?', o: ['Berrea', 'Ronca', 'Brama'], a: 1, e: 'La ronca, en octubre.' },
          { t: 'tf', q: 'El gamo es una especie autóctona de la península.', a: false, e: 'Fue introducido en la Antigüedad.' },
          { t: 'mc', q: '¿Qué forma tiene la cuerna del gamo adulto?', o: ['En pala', 'Recta con tres puntas', 'En espiral'], a: 0, e: 'Las palas son su rasgo más característico.' },
          { t: 'match', q: 'Empareja la especie con su rasgo.', p: [['Gamo', 'Manchas blancas y palas'], ['Ciervo', 'Cuerna con muchas puntas'], ['Corzo', 'Espejo blanco y tamaño pequeño']], e: 'Rasgos para identificarlos en el campo.' },
          { t: 'num', q: '¿Cuánto pesa como máximo, aproximadamente, un gamo macho?', a: 90, tol: 15, u: 'kg', e: 'Unos 60–90 kg.' },
          { t: 'open', q: '¿Qué rasgos usarías para distinguir a 200 m un gamo de una cierva?' }
        ],
        r: ['El gamo fue introducido en la Antigüedad y hoy vive en casi toda España.', 'Manchas blancas, cola larga y cuerna en pala.', 'Su celo, la ronca, es en octubre.'],
        src: [VV]
      },
      // 8
      {
        id: 'm3-08', t: 'La cabra montés', min: 12, lvl: 2,
        obj: 'Conocer la cabra montés, sus subespecies y cómo estimar la edad de los machos.',
        c: [
          { h: 'Un endemismo ibérico', p: '<p>La cabra montés (<i>Capra pyrenaica</i>) solo vive en la península. Dos subespecies sobreviven: la de <b>Gredos</b> (<i>victoriae</i>) y la del <b>sur y el este</b> (<i>hispanica</i>). El bucardo de los Pirineos se extinguió en el año 2000 y la portuguesa, en el siglo XIX.</p>' },
          { h: 'Machos y hembras', p: '<ul><li>El <b>macho</b> (macho montés) tiene cuernos gruesos y largos, en forma de lira (Gredos) o más cerrados (sur).</li><li>La <b>hembra</b> tiene cuernos cortos y finos.</li><li>Los cuernos crecen toda la vida y forman cada invierno un anillo, el <b>medrón</b>. Contándolos se estima la edad.</li></ul>' },
          { h: 'Celo y hábitat', p: '<p>El <b>celo</b> es en noviembre y diciembre. Vive en roquedos y sierras, de la alta montaña al nivel del mar. Una enfermedad frecuente es la <b>sarna sarcóptica</b>, que causa grandes mortalidades.</p>' }
        ],
        v: [{ k: 'foto', w: 'Capra_pyrenaica', cap: 'Macho montés en un roquedo.', alt: 'Macho de cabra montés en la roca', fb: 'cabra' }, { k: 'dia', d: 'cuernas-cuernos', cap: 'Cuernas y cuernos: diferencias.' }],
        fx: 'Parientes de la cabra montés son el <b>íbice de los Alpes</b> (<i>Capra ibex</i>), salvado de la extinción en el siglo XIX, y los íbices de Asia, muy buscados por los cazadores de montaña.',
        caso: { s: 'Al rececho, observas a un macho montés y cuentas unos once medrones en sus cuernos.', q: '¿Qué te indica?', o: [
          { t: 'Que es un macho joven.', ok: false, w: 'Once anillos de crecimiento son muchos.' },
          { t: 'Que es un macho viejo, de unos once años, probablemente maduro para la caza selectiva o de trofeo.', ok: true, w: 'Contar medrones es la base para estimar la edad.' },
          { t: 'Que está enfermo.', ok: false, w: 'Los medrones son normales.' }] },
        ex: [
          { t: 'mc', q: '¿Qué indica cada medrón del cuerno?', o: ['Un año de vida', 'Una cría', 'Una herida'], a: 0, e: 'Se forma uno cada invierno.' },
          { t: 'tf', q: 'Los cuernos de la cabra montés se caen cada año.', a: false, e: 'Son permanentes y crecen toda la vida; lo que se cae cada año son las cuernas de los cérvidos.' },
          { t: 'mc', q: '¿Cuándo es el celo de la cabra montés?', o: ['Noviembre y diciembre', 'Julio', 'Marzo'], a: 0, e: 'A principios del invierno.' },
          { t: 'match', q: 'Empareja subespecie y situación.', p: [['victoriae', 'Gredos'], ['hispanica', 'Sur y este'], ['pyrenaica (bucardo)', 'Extinta en 2000']], e: 'Dos subespecies sobreviven.' },
          { t: 'mc', q: '¿Qué enfermedad causa grandes mortalidades en la cabra montés?', o: ['Sarna sarcóptica', 'Rabia', 'Mixomatosis'], a: 0, e: 'Se vigila en todas sus poblaciones.' },
          { t: 'open', q: '¿Por qué crees que es importante estimar bien la edad antes de cazar un macho montés?' }
        ],
        r: ['La cabra montés es un endemismo ibérico con dos subespecies vivas.', 'Los cuernos son permanentes y cada medrón marca un año.', 'Celo en noviembre-diciembre; la sarna es su principal amenaza sanitaria.'],
        src: [VV, MITECO]
      },
      // 9
      {
        id: 'm3-09', t: 'El rebeco', min: 11, lvl: 2,
        obj: 'Conocer el rebeco, dónde vive y cómo distinguir los sexos.',
        c: [
          { h: 'El ungulado de la alta montaña', p: '<p>El rebeco o sarrio (<i>Rupicapra pyrenaica</i>) vive en los <b>Pirineos</b> (sarrio) y la <b>cordillera Cantábrica</b> (rebeco cantábrico). Pesa unos 25–40 kg y se mueve con gran agilidad por roquedos y pastos alpinos.</p>' },
          { h: 'Machos y hembras', p: '<p>Los dos sexos tienen <b>cuernos en forma de gancho</b>, permanentes. Los del macho son más gruesos y con el gancho más cerrado. La cara tiene un antifaz oscuro sobre fondo claro. El <b>celo</b> es en noviembre.</p>' },
          { h: 'Su caza', p: '<p>Se caza al <b>rececho</b> en alta montaña, a menudo en reservas regionales con cupos estrictos. Los recechos de rebeco son exigentes físicamente y obligan a juzgar sexo y edad a distancia.</p>' }
        ],
        v: [{ k: 'foto', w: 'Rupicapra_pyrenaica', cap: 'Rebeco en la alta montaña.', alt: 'Rebeco en un pastizal de montaña', fb: 'cabra' }],
        fx: 'El <b>rebeco alpino</b> (<i>Rupicapra rupicapra</i>) es muy cazado en los Alpes. En Nueva Zelanda fue introducido a principios del siglo XX y hoy se caza sin apenas límites.',
        caso: { s: 'Al rececho, a 250 m, ves un rebeco con cuernos de gancho y no estás seguro de si es macho o hembra.', q: '¿Qué haces?', o: [
          { t: 'Disparo, ambos sexos tienen cuernos.', ok: false, w: 'Si tu permiso es para un macho, debes estar seguro.' },
          { t: 'Me acerco o lo observo con el telescopio hasta estar seguro del sexo antes de decidir.', ok: true, w: 'El rececho de rebeco exige paciencia y buena óptica.' },
          { t: 'Me voy.', ok: false, w: 'No hace falta: puedes observar más.' }] },
        ex: [
          { t: 'tf', q: 'En el rebeco, tanto machos como hembras tienen cuernos.', a: true, e: 'Los del macho son más gruesos y cerrados.' },
          { t: 'mc', q: '¿Dónde vive el rebeco en España?', o: ['Pirineos y cordillera Cantábrica', 'Sierra Morena', 'Sistema Central'], a: 0, e: 'Sarrio en Pirineos y rebeco en la Cantábrica.' },
          { t: 'mc', q: '¿Con qué modalidad se caza el rebeco?', o: ['Montería', 'Rececho', 'Ojeo'], a: 1, e: 'Al rececho en alta montaña.' },
          { t: 'mc', q: '¿Cuándo es el celo del rebeco?', o: ['Noviembre', 'Mayo', 'Agosto'], a: 0, e: 'Al comienzo del invierno, como la cabra montés.' },
          { t: 'num', q: '¿Cuántos kilos pesa como máximo, aproximadamente, un rebeco?', a: 40, tol: 5, u: 'kg', e: 'Entre 25 y 40 kg.' },
          { t: 'open', q: '¿Qué preparación física y de equipo crees que necesitarías para un rececho de rebeco?' }
        ],
        r: ['El rebeco vive en los Pirineos y la cordillera Cantábrica.', 'Los dos sexos tienen cuernos de gancho; el macho, más gruesos.', 'Se caza al rececho y exige juzgar el sexo a distancia.'],
        src: [VV, MITECO]
      },
      // 10
      {
        id: 'm3-10', t: 'Muflón y arruí', min: 11, lvl: 2,
        obj: 'Conocer el muflón y el arruí, su origen y los debates de su gestión.',
        c: [
          { h: 'El muflón', p: '<p>El muflón (<i>Ovis aries musimon</i>) procede de Córcega y Cerdeña. Se introdujo en España en los años cincuenta (en la Sierra de Cazorla) y hoy vive en sierras y fincas de muchas comunidades. El macho tiene <b>cuernos enrollados en espiral</b> y una mancha clara en el costado (silla). El celo es en noviembre.</p>' },
          { h: 'El arruí', p: '<p>El arruí (<i>Ammotragus lervia</i>) es originario del norte de África. Se soltó en 1970 en <b>Sierra Espuña</b> (Murcia) y se ha extendido por el sureste. Los dos sexos tienen cuernos curvados hacia atrás; el macho tiene una gran <b>barba</b> y faldones de pelo en el pecho y las patas.</p>' },
          { h: 'El debate', p: '<p>Son especies <b>exóticas</b>: compiten con la cabra montés y pueden dañar la vegetación. Su régimen legal ha cambiado con el tiempo y varía por comunidad (catálogos de especies exóticas, Ley 42/2007). Antes de cazarlas, comprueba su situación en tu comunidad.</p>' }
        ],
        v: [{ k: 'foto', w: 'Ammotragus_lervia', cap: 'Arruí macho, con su barba y faldones.', alt: 'Arruí macho en una ladera rocosa', fb: 'cabra' }, { k: 'foto', w: 'Muflón', cap: 'Muflón macho con los cuernos en espiral.', alt: 'Muflón macho', fb: 'cabra' }],
        fx: 'El arruí también se introdujo en <b>Texas</b> y Nuevo México (Estados Unidos), donde se caza como «aoudad» y compite con el borrego cimarrón. El muflón se caza en toda <b>Europa central</b>.',
        caso: { s: 'En un coto del sureste ves arruís en la misma sierra que las cabras monteses.', q: '¿Qué implicaciones tiene para la gestión?', o: [
          { t: 'Ninguna, conviven sin problema.', ok: false, w: 'Compiten por el alimento y el espacio.' },
          { t: 'Hay que controlar la población de arruí para que no desplace a la cabra montés, según la normativa vigente.', ok: true, w: 'La gestión de exóticas busca limitar su impacto sobre la fauna autóctona.' },
          { t: 'Hay que reducir las cabras.', ok: false, w: 'La autóctona es la que se protege.' }] },
        ex: [
          { t: 'match', q: 'Empareja especie y origen.', p: [['Muflón', 'Córcega y Cerdeña'], ['Arruí', 'Norte de África']], e: 'Ambas son exóticas en España.' },
          { t: 'mc', q: '¿Dónde se soltó el arruí en España?', o: ['Sierra Espuña (Murcia)', 'Gredos', 'Doñana'], a: 0, e: 'En 1970.' },
          { t: 'mc', q: '¿Qué rasgo tiene el muflón macho?', o: ['Cuernos en espiral y silla clara', 'Palas', 'Barba larga'], a: 0, e: 'La barba es del arruí.' },
          { t: 'tf', q: 'El arruí compite con la cabra montés.', a: true, e: 'Por eso su expansión preocupa.' },
          { t: 'tf', q: 'El régimen legal del muflón y del arruí es el mismo en todas las comunidades.', a: false, e: 'Varía según la comunidad y ha cambiado con el tiempo.' },
          { t: 'open', q: '¿Qué opinas de la caza de especies exóticas como herramienta de gestión?' }
        ],
        r: ['Muflón (de Córcega y Cerdeña) y arruí (del norte de África) son exóticos.', 'El arruí compite con la cabra montés en el sureste.', 'Su régimen legal varía: compruébalo en tu comunidad.'],
        src: [VV, L42]
      },
      // 11
      {
        id: 'm3-11', t: 'El lobo: biología y situación legal', min: 12, lvl: 3,
        obj: 'Conocer la biología del lobo ibérico y su régimen legal actual.',
        c: [
          { h: 'El lobo ibérico', p: '<p>El lobo ibérico (<i>Canis lupus signatus</i>) vive sobre todo en el noroeste peninsular, con poblaciones al sur del Duero y en la Sierra de Madrid y Guadalajara. Vive en <b>manadas</b> familiares con una pareja reproductora. Se alimenta de ungulados silvestres y, a veces, de ganado.</p>' },
          { h: 'Un régimen legal cambiante', p: '<ul><li>En 2021 se incluyó en todo el territorio en el <b>Listado de Especies Silvestres en Régimen de Protección Especial</b> (LESRPE), lo que impedía su caza.</li><li>En 2025, una modificación de la Ley 42/2007 permitió sacarlo del listado en las zonas donde su estado de conservación sea favorable.</li><li>Desde entonces, algunas comunidades del norte han planteado controles o la vuelta a la caza, y varias decisiones han pasado por los tribunales.</li></ul><div class="nota">La situación cambia rápido. Antes de cualquier actuación, consulta la normativa vigente de la comunidad. Matar un lobo sin autorización puede ser <b>delito</b>.</div>' }
        ],
        v: [{ k: 'foto', w: 'Canis_lupus_signatus', cap: 'Lobo ibérico.', alt: 'Lobo ibérico en el monte', fb: 'foto' }, { k: 'link', u: 'https://www.miteco.gob.es/es/biodiversidad/temas/conservacion-de-especies/especies-proteccion-especial/ce-proteccion-lobo.html', l: 'MITECO: el lobo en España' }],
        fx: 'En la <b>UE</b>, el Convenio de Berna rebajó en 2024 la protección del lobo de «estrictamente protegido» a «protegido», y la Directiva Hábitats se modificó en 2025 en el mismo sentido. En <b>Suecia</b> y <b>Finlandia</b> hay cupos anuales de caza de lobo muy debatidos.',
        caso: { s: 'Un ganadero te pide que «le quites de en medio» al lobo que le mata ovejas, aprovechando que vas al monte con el rifle.', q: '¿Qué le dices?', o: [
          { t: 'Que lo haré si lo veo.', ok: false, w: 'Sin autorización expresa, puede ser delito.' },
          { t: 'Que debe denunciar los daños a la administración, que puede indemnizar y autorizar controles si procede.', ok: true, w: 'Es la vía legal.' },
          { t: 'Que use veneno.', ok: false, w: 'El veneno es delito y mata a muchas otras especies.' }] },
        ex: [
          { t: 'mc', q: '¿Cómo se organiza socialmente el lobo?', o: ['En manadas familiares', 'En solitario', 'En grandes rebaños'], a: 0, e: 'Una pareja reproductora con sus crías de varios años.' },
          { t: 'tf', q: 'El régimen legal del lobo es igual en toda España y no ha cambiado en los últimos años.', a: false, e: 'Ha cambiado mucho desde 2021 y depende de la comunidad.' },
          { t: 'mc', q: '¿Qué hacer ante daños del lobo al ganado?', o: ['Denunciarlos a la administración', 'Cazarlo por tu cuenta', 'Poner veneno'], a: 0, e: 'La administración decide indemnizaciones y controles.' },
          { t: 'tf', q: 'Matar un lobo sin autorización puede ser delito.', a: true, e: 'Según su protección en la zona.' },
          { t: 'mc', q: '¿Dónde está la mayor población de lobo ibérico?', o: ['En el noroeste', 'En Andalucía', 'En Baleares'], a: 0, e: 'Galicia, Asturias, Castilla y León, Cantabria.' },
          { t: 'open', q: '¿Cómo crees que se puede compatibilizar la presencia del lobo con la ganadería y la caza?' }
        ],
        r: ['El lobo ibérico vive en manadas, sobre todo en el noroeste.', 'Su protección legal ha cambiado mucho desde 2021 y depende de la comunidad.', 'Ante daños, se denuncia a la administración: actuar por libre puede ser delito.'],
        src: [LOBO, L42]
      },
      // 12
      {
        id: 'm3-12', t: 'Juzgar edad y sexo en el campo', min: 13, lvl: 3,
        obj: 'Estimar la edad y el sexo de ciervos y jabalíes antes del disparo.',
        c: [
          { h: 'Por qué importa', p: '<p>Los planes técnicos fijan cupos por sexo y, a veces, por edad o calidad. Disparar sin juzgar bien es una <b>infracción</b> (art. 50 de la Ley 4/2026) y un error de gestión: abatir machos jóvenes prometedores empobrece la población.</p>' },
          { h: 'El ciervo', p: '<ul><li><b>Joven (2–4 años):</b> cuerpo esbelto, cuello fino, cabeza grande respecto al cuerpo, cuerna fina.</li><li><b>Adulto (5–8):</b> cuerpo y cuello más fuertes, cuerna más gruesa y ramificada.</li><li><b>Viejo (9 o más):</b> pecho y tripa caídos, cuello muy grueso, cabeza «corta», cuerna que puede retroceder.</li></ul>' },
          { h: 'El jabalí', p: '<ul><li><b>Macho:</b> silueta más «pesada» delante, mechón del pene visible en la tripa, testículos visibles desde atrás, colmillos que asoman.</li><li><b>Hembra:</b> silueta más uniforme, a menudo seguida de rayones o bermejos.</li><li>Un jabalí que va <b>solo</b> suele ser un macho; uno que encabeza la piara suele ser una hembra.</li></ul>' }
        ],
        v: [{ k: 'dia', d: 'ciervo', cap: 'Silueta del ciervo: fíjate en el cuello y el pecho.' }, { k: 'dia', d: 'jabali', cap: 'Silueta del jabalí.' }],
        fx: 'En <b>Escocia</b> el «deer stalker» profesional juzga la edad del ciervo por el cuerpo y la cara, y hay cursos (Deer Stalking Certificate) que enseñan esta habilidad.',
        caso: { s: 'En una montería pasa un venado con la cuerna fina pero larga, el cuello delgado y el cuerpo esbelto.', q: '¿Qué haces?', o: [
          { t: 'Disparo, es un buen trofeo.', ok: false, w: 'Por la silueta parece un macho joven con futuro.' },
          { t: 'Lo dejo pasar si las normas de la montería piden respetar los machos jóvenes.', ok: true, w: 'Juzga la edad antes de decidir.' },
          { t: 'Disparo porque es un macho.', ok: false, w: 'El sexo no basta si hay criterios de edad o calidad.' }] },
        ex: [
          { t: 'match', q: 'Empareja el rasgo con la edad del ciervo.', p: [['Cuello fino y cuerpo esbelto', 'Joven'], ['Pecho y tripa caídos', 'Viejo'], ['Cuerpo y cuello fuertes, cuerna gruesa', 'Adulto']], e: 'El cuerpo dice más que la cuerna.' },
          { t: 'tf', q: 'Un jabalí que va solo suele ser un macho.', a: true, e: 'Los machos adultos son solitarios.' },
          { t: 'mc', q: '¿Qué indica un jabalí que encabeza una piara con rayones?', o: ['Que es probablemente una hembra', 'Que es un macho viejo', 'Nada'], a: 0, e: 'Las piaras las guían hembras.' },
          { t: 'mc', q: '¿Qué rasgo indica un ciervo viejo?', o: ['Cuello fino', 'Pecho y tripa caídos', 'Pintas blancas'], a: 1, e: 'Con la edad, el cuerpo «se descuelga».' },
          { t: 'tf', q: 'Disparar sin identificar edad y sexo cuando se exige es infracción.', a: true, e: 'Art. 50 de la Ley 4/2026.' },
          { t: 'open', q: 'Busca fotos de ciervos y clasifícalos por edad. ¿Qué rasgo te ha resultado más útil?' }
        ],
        r: ['Juzgar edad y sexo es obligatorio cuando el plan lo exige.', 'En el ciervo, el cuerpo y el cuello dicen más que la cuerna.', 'Jabalí solitario: probable macho; el que guía la piara: probable hembra.'],
        src: [BOE_MAD, ART, CIC]
      },
      // 13
      {
        id: 'm3-13', t: 'Anatomía y colocación del disparo', min: 14, lvl: 3,
        obj: 'Conocer la zona vital de la caza mayor y elegir el disparo según la posición del animal.',
        c: [
          { h: 'La zona vital', p: '<p>El disparo ético busca el <b>corazón y los pulmones</b>, una zona grande que produce una muerte rápida. En el ciervo, de través, está <b>justo detrás de la paletilla</b>, en el tercio inferior del cuerpo. En el jabalí, el corazón está más <b>adelantado y bajo</b>: el tiro va a la altura del codillo, sobre la pata delantera.</p>' },
          { h: 'La posición manda', p: '<ul><li><b>De través:</b> el mejor tiro.</li><li><b>Tres cuartos de frente:</b> al pecho, por delante de la paletilla del lado cercano.</li><li><b>Tres cuartos alejándose:</b> apuntando al codillo del lado contrario. Solo si dominas el tiro.</li><li><b>De frente:</b> al centro del pecho, a corta distancia.</li><li><b>De culo:</b> no se dispara: hiere y estropea la carne.</li></ul>' },
          { h: 'Lo que hay que evitar', p: '<p>Los disparos a la <b>cabeza</b> y al <b>cuello</b> tienen poco margen y dejan muchos animales heridos. Los de <b>panza</b> causan una muerte lenta. Si no tienes un tiro claro a la zona vital, no disparas.</p>' }
        ],
        v: [{ k: '3d', s: 'anatomia' }, { k: 'dia', d: 'zona-vital', cap: 'Zona vital del ciervo de través.' }],
        fx: 'En <b>Norteamérica</b> los cursos de cazador usan siluetas de tiro con la zona vital para practicar. En <b>Alemania</b> la prueba de tiro del examen se hace sobre figuras de corzo y jabalí en movimiento.',
        caso: { s: 'Un venado está a 120 m, en tres cuartos alejándose, y tienes un apoyo firme.', q: '¿Dónde apuntas?', o: [
          { t: 'Al centro del cuerpo.', ok: false, w: 'La bala entraría por la panza.' },
          { t: 'Hacia el codillo del lado contrario, para que la bala atraviese la zona vital.', ok: true, w: 'Solo si dominas el tiro; si no, espera a que se ponga de través.' },
          { t: 'A la cabeza.', ok: false, w: 'Poco margen y riesgo de herir.' }] },
        ex: [
          { t: 'mc', q: '¿Dónde está la zona vital del ciervo de través?', o: ['Justo detrás de la paletilla, tercio inferior', 'En el centro de la panza', 'En el cuello'], a: 0, e: 'Corazón y pulmones.' },
          { t: 'mc', q: 'En el jabalí, el corazón está…', o: ['Más adelantado y bajo que en el ciervo', 'En el centro del cuerpo', 'Detrás de las costillas'], a: 0, e: 'A la altura del codillo.' },
          { t: 'tf', q: 'A un animal que se aleja de culo se le puede disparar si está cerca.', a: false, e: 'Hiere y estropea la carne: no se dispara.' },
          { t: 'match', q: 'Empareja la posición con la decisión.', p: [['De través', 'Mejor tiro, detrás de la paletilla'], ['De frente', 'Centro del pecho, corta distancia'], ['De culo', 'No se dispara'], ['Tres cuartos alejándose', 'Hacia el codillo contrario, solo si dominas el tiro']], e: 'La posición manda.' },
          { t: 'mc', q: 'En la escena 3D, gira el animal a «tres cuartos de frente». ¿Dónde está el tiro?', o: ['Al pecho, por delante de la paletilla cercana', 'A la panza', 'A la cadera'], a: 0, e: 'La bala debe cruzar la zona vital.' },
          { t: 'open', q: 'Gira el ciervo y el jabalí en la escena 3D. ¿En qué posiciones no dispararías nunca y por qué?' }
        ],
        r: ['Se busca el corazón y los pulmones: muerte rápida y ética.', 'En el jabalí el corazón está más adelantado y bajo que en el ciervo.', 'De través es el mejor tiro; de culo, nunca.'],
        src: [ART, CIC]
      },
      // 14
      {
        id: 'm3-14', t: 'Tras el disparo: reacciones, rastro y perro de sangre', min: 13, lvl: 3,
        obj: 'Interpretar la reacción al disparo y organizar la búsqueda de una pieza herida.',
        c: [
          { h: 'La reacción del animal', p: '<ul><li><b>Salto y carrera rápida:</b> a menudo un disparo al corazón o los pulmones. Cae a poca distancia.</li><li><b>Caída fulminante:</b> impacto en la columna o la cabeza; puede levantarse. Vigila.</li><li><b>Encogerse o cocear y alejarse despacio:</b> disparo a la panza o el hígado.</li><li><b>Sin reacción visible:</b> no significa que hayas fallado.</li></ul>' },
          { h: 'Las señales', p: '<ul><li><b>Sangre espumosa y clara:</b> pulmón.</li><li><b>Sangre oscura:</b> hígado.</li><li><b>Sangre con contenido gástrico:</b> panza.</li><li><b>Pelo y trozos de hueso:</b> ayudan a saber dónde entró la bala.</li></ul>' },
          { h: 'Esperar y buscar', p: '<p>Marca el lugar del disparo y por dónde se fue. <b>Espera</b> antes de seguir el rastro: unos 30 minutos si es pulmón, varias horas si es hígado o panza. En una montería, espera al final. Si la pieza no aparece, avisa al organizador y pide un <b>perro de sangre</b>. La ley madrileña permite seguir con el perro de rastro hasta el día siguiente (art. 35).</p>' }
        ],
        v: [{ k: 'dia', d: 'tras-disparo', cap: 'Qué hacer tras el disparo.' }],
        fx: 'En <b>Alemania</b> la búsqueda con perro de sangre (Nachsuche) es obligatoria por ley si una pieza queda herida, y hay perreros certificados con razas especializadas como el sabueso de Hannover o el de Baviera.',
        caso: { s: 'Disparas a un jabalí que se encoge y se aleja despacio. En el sitio del tiro ves sangre oscura con restos de contenido gástrico.', q: '¿Qué haces?', o: [
          { t: 'Lo sigo enseguida antes de que se vaya lejos.', ok: false, w: 'Un jabalí herido en la panza se encama y se aleja si se le presiona; puede ser peligroso.' },
          { t: 'Marco el sitio, espero varias horas (o al final de la cacería) y pido un perro de sangre.', ok: true, w: 'El tiempo y el perro aumentan mucho la probabilidad de cobro.' },
          { t: 'Lo doy por fallado.', ok: false, w: 'La sangre indica que está herido: hay que buscarlo.' }] },
        ex: [
          { t: 'match', q: 'Empareja la señal con la zona del impacto.', p: [['Sangre espumosa y clara', 'Pulmón'], ['Sangre oscura', 'Hígado'], ['Contenido gástrico', 'Panza']], e: 'Las señales orientan la espera y la búsqueda.' },
          { t: 'mc', q: '¿Qué reacción indica a menudo un disparo al corazón o los pulmones?', o: ['Salto y carrera rápida', 'Encogerse y alejarse despacio', 'Ninguna'], a: 0, e: 'Suele caer a poca distancia.' },
          { t: 'num', q: '¿Cuántos minutos conviene esperar como mínimo antes de seguir un rastro de pulmón?', a: 30, tol: 10, u: 'min', e: 'En torno a media hora.' },
          { t: 'ord', q: 'Ordena lo que haces tras el disparo.', o: ['Recargar y vigilar', 'Marcar el sitio del tiro', 'Esperar', 'Buscar señales', 'Avisar para el perro de sangre si no aparece'], e: 'Paciencia y método.' },
          { t: 'tf', q: 'Si el animal no reacciona al disparo, seguro que has fallado.', a: false, e: 'Muchos animales heridos no muestran reacción.' },
          { t: 'open', q: '¿Cómo te comprometes a no dejar piezas heridas en el monte?' }
        ],
        r: ['La reacción y las señales indican dónde impactó la bala.', 'Marca el sitio y espera antes de seguir el rastro.', 'Si no aparece, perro de sangre: es una obligación ética.'],
        src: [BOE_MAD, ART]
      },
      // 15
      {
        id: 'm3-15', t: 'Querencias, encames, viento y térmicas', min: 12, lvl: 3,
        obj: 'Prever dónde y cuándo se mueve la caza mayor según el terreno, el alimento y el aire.',
        c: [
          { h: 'Querencias', p: '<p>Una <b>querencia</b> es el lugar al que el animal vuelve: zona de comida, de agua, de refugio o de celo. La caza mayor se mueve entre <b>encames</b> (de día, en zonas tranquilas y espesas) y <b>comederos</b> (de noche y al amanecer y atardecer). En la berrea, el ciervo frecuenta las zonas de celo; en otoño, el jabalí busca la bellota.</p>' },
          { h: 'El viento y las térmicas', p: '<p>Los ungulados confían sobre todo en el <b>olfato</b>. Por eso se caza con el <b>aire de cara</b> (que va del animal hacia ti). Además del viento general, en la montaña hay <b>corrientes térmicas</b>:</p><ul><li>Por la <b>mañana</b>, al calentarse, el aire <b>sube</b> por las laderas.</li><li>Al <b>atardecer</b>, al enfriarse, el aire <b>baja</b>.</li></ul><p>En el rececho y el aguardo esto decide por dónde acercarse y dónde ponerse.</p>' },
          { h: 'Leer el monte', p: '<p>Las <b>umbrías</b> son más frescas y espesas (encames de verano); las <b>solanas</b>, más cálidas (encames de invierno). Collados, vaguadas y arroyos canalizan el paso de los animales.</p>' }
        ],
        v: [{ k: 'dia', d: 'termicas', cap: 'Corrientes térmicas: suben por la mañana y bajan al atardecer.' }, { k: '3d', s: 'tiradero' }],
        fx: 'En el <b>stalking</b> escocés y en la caza de montaña de los <b>Alpes</b>, la lectura de las térmicas es la base de la aproximación. Muchos recechistas usan polvo o un frasco de talco para ver la dirección del aire.',
        caso: { s: 'Quieres hacer una espera al atardecer en un comedero situado al pie de una ladera. Puedes ponerte arriba o abajo.', q: '¿Dónde te pones?', o: [
          { t: 'Arriba, para ver mejor.', ok: false, w: 'Al atardecer el aire baja: tu olor llegaría al comedero.' },
          { t: 'Abajo o a un lado del comedero, teniendo en cuenta que al atardecer el aire baja por la ladera.', ok: true, w: 'Así tu olor no baja hacia los animales.' },
          { t: 'Me da igual, en la espera no influye.', ok: false, w: 'El olfato es el sentido principal de la caza mayor.' }] },
        ex: [
          { t: 'mc', q: '¿Hacia dónde van las corrientes térmicas por la mañana?', o: ['Suben por la ladera', 'Bajan por la ladera', 'No hay'], a: 0, e: 'El aire caliente sube.' },
          { t: 'tf', q: 'Se caza mejor con el aire de cara, del animal hacia ti.', a: true, e: 'Así no te huele.' },
          { t: 'match', q: 'Empareja el lugar con su uso.', p: [['Umbría', 'Encame fresco en verano'], ['Solana', 'Encame cálido en invierno'], ['Comedero', 'Zona de alimentación']], e: 'El terreno marca los movimientos.' },
          { t: 'mc', q: '¿Qué es una querencia?', o: ['Un lugar al que el animal vuelve con frecuencia', 'Un tipo de puesto', 'Una huella'], a: 0, e: 'Comida, agua, refugio o celo.' },
          { t: 'mc', q: 'Al atardecer, en una ladera, el aire…', o: ['Baja', 'Sube', 'No se mueve'], a: 0, e: 'Al enfriarse, el aire desciende.' },
          { t: 'open', q: 'Elige una ladera que conozcas: ¿dónde pondrías una espera por la mañana y dónde al atardecer?' }
        ],
        r: ['La caza mayor se mueve entre encames y comederos según la hora y la época.', 'Se caza con el aire de cara; las térmicas suben de mañana y bajan al atardecer.', 'Umbrías, solanas, collados y vaguadas canalizan los movimientos.'],
        src: [ART, VV]
      }
    ],
    examExtra: [
      { t: 'mc', q: '¿Qué especie tiene cuernos permanentes y no cuernas que se caen?', o: ['Cabra montés', 'Ciervo', 'Corzo'], a: 0, e: 'Los bóvidos tienen cuernos; los cérvidos, cuernas.' },
      { t: 'mc', q: '¿En qué época está el corzo con la cuerna en borra?', o: ['Invierno', 'Verano', 'Otoño temprano'], a: 0, e: 'Su ciclo va desfasado respecto al ciervo.' },
      { t: 'tf', q: 'El jabalí es una de las principales causas de accidentes de tráfico con fauna.', a: true, e: 'Junto con el corzo en el norte.' },
      { t: 'mc', q: '¿Cuál es el celo del gamo?', o: ['La ronca', 'La berrea', 'El rececho'], a: 0, e: 'En octubre.' }
    ]
  });
})(window.CAZA);
