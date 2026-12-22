/* CAZA GBZ · Módulo 5 · Fauna de caza menor (contenido completo)
   Base: Inventario Español de Caza (MITECO), Enciclopedia Virtual de los Vertebrados Españoles (MNCN-CSIC),
   Directiva Aves 2009/147/CE, Ley 42/2007, Ley 4/2026 de Madrid, seguimiento de aves de SEO/BirdLife,
   Fundación Artemisan, RFEC, FACE y GWCT (Reino Unido). */
(function (C) {
  'use strict';
  const VV = ['Enciclopedia Virtual de los Vertebrados Españoles (MNCN-CSIC)', 'http://www.vertebradosibericos.org/'];
  const MITECO = ['MITECO · Inventario Español de Caza y Pesca', 'https://www.miteco.gob.es/es/biodiversidad/temas/inventarios-nacionales/inventario-espanol-caza-pesca.html'];
  const AVES = ['Directiva 2009/147/CE de Aves (EUR-Lex)', 'https://eur-lex.europa.eu/eli/dir/2009/147/oj'];
  const L42 = ['Ley 42/2007 del Patrimonio Natural y de la Biodiversidad (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2007-21490'];
  const BOE_MAD = ['Ley 4/2026 de Caza y Pesca de la Comunidad de Madrid (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-18282'];
  const SEO = ['SEO/BirdLife · programas de seguimiento de aves', 'https://seo.org/'];
  const ART = ['Fundación Artemisan', 'https://www.fundacionartemisan.com/'];
  const RFEC = ['Real Federación Española de Caza', 'https://www.fecaza.com/'];
  const FACE = ['FACE · Federación de Asociaciones de Caza de la UE', 'https://www.face.eu/'];
  const UICN = ['Lista Roja de la UICN', 'https://www.iucnredlist.org/'];
  const CP = ['Código Penal, art. 336 (uso de veneno) (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444'];
  const GWCT = ['Game & Wildlife Conservation Trust (Reino Unido)', 'https://www.gwct.org.uk/'];

  C.content.register({
    id: 'm5', num: 5, status: 'full',
    title: 'Fauna de caza menor',
    short: 'Caza menor',
    badge: { name: 'Ojo de Halcón', desc: 'Identificas la caza menor por su vuelo, su carrera y sus rastros' },
    intro: 'Perdiz roja, conejo, liebre, codorniz, palomas, tórtola, zorzales, becada, acuáticas y predadores: identificación, vuelo, hábitat, rastros y modalidades.',
    lessons: [
      // 1
      {
        id: 'm5-01', t: 'La caza menor en España: especies y situación', min: 11, lvl: 1,
        obj: 'Conocer las especies de caza menor, su tendencia poblacional y los factores que las afectan.',
        c: [
          { h: 'Qué es caza menor', p: '<p>Son las aves y los pequeños mamíferos que se cazan con <b>escopeta</b> (o con perros, aves de cetrería, galgos o hurón, según la modalidad y la comunidad):</p><ul><li><b>Sedentarias:</b> perdiz roja, conejo y liebre.</li><li><b>Migratorias:</b> codorniz, tórtola, palomas, zorzales, becada y acuáticas.</li><li><b>Predadores:</b> zorro y córvidos (urraca, corneja), a menudo como control.</li></ul>' },
          { h: 'Una situación difícil', p: '<p>Muchas especies de caza menor llevan décadas <b>a la baja</b>. Los seguimientos muestran un descenso importante de la perdiz roja, la tórtola europea y el conejo en muchas zonas. Las causas son varias:</p><ul><li>La <b>agricultura intensiva</b>: menos lindes, barbechos y alimento.</li><li>Los <b>fitosanitarios</b> y las semillas tratadas.</li><li>Las <b>enfermedades</b> del conejo.</li><li>La <b>predación</b>, el <b>abandono rural</b> y una presión de caza a veces excesiva.</li></ul><p>El conejo, en cambio, es <b>plaga</b> en algunas zonas agrícolas.</p>' },
          { h: 'Qué puedes hacer tú', p: '<p>Cazar con <b>cupos</b> ajustados a lo que hay, respetar los periodos y cuidar el hábitat. En la caza menor, el buen gestor <b>siembra, deja lindes y pone bebederos</b> antes de pensar en soltar perdices.</p>' }
        ],
        v: [{ k: 'foto', w: 'Alectoris_rufa', cap: 'Perdiz roja, la reina de la caza menor española.', alt: 'Perdiz roja en el campo', fb: 'perdices' }, { k: 'dia', d: 'migracion', cap: 'Las migraciones marcan la temporada de muchas especies.' }],
        fx: 'En <b>Europa</b> la perdiz gris ha caído más del 80 % en medio siglo. En el <b>Reino Unido</b> el GWCT demostró, con décadas de estudios, que el hábitat y el control de predadores pueden recuperar poblaciones.',
        caso: { s: 'En tu coto la perdiz ha bajado mucho. Un socio propone soltar 500 perdices de granja antes de la apertura y cazar como siempre.', q: '¿Qué propones tú?', o: [
          { t: 'Que se suelten, así habrá perdices para todos.', ok: false, w: 'Las sueltas de granja sobreviven poco y no corrigen la causa.' },
          { t: 'Que primero se mejoren el hábitat, el agua y los cupos, y que cualquier suelta cumpla la normativa y tenga pureza genética.', ok: true, w: 'Se ataca la causa y se protege la perdiz silvestre.' },
          { t: 'Que se cierre el coto para siempre.', ok: false, w: 'Sin gestión, el problema del hábitat sigue.' }] },
        ex: [
          { t: 'match', q: 'Empareja cada especie con su grupo.', p: [['Perdiz roja', 'Sedentaria'], ['Codorniz', 'Migratoria'], ['Zorro', 'Predador']], e: 'Cada grupo tiene su gestión.' },
          { t: 'mc', q: '¿Cuál es una de las causas principales del descenso de la caza menor?', o: ['La agricultura intensiva y la pérdida de hábitat', 'El aumento de las lluvias', 'Que haya pocos cazadores'], a: 0, e: 'Menos lindes, barbechos y alimento.' },
          { t: 'tf', q: 'En algunas zonas agrícolas el conejo es plaga.', a: true, e: 'Mientras escasea en el monte, en algunas campiñas causa grandes daños.' },
          { t: 'mc', q: '¿Qué es lo primero en un coto de caza menor que va a menos?', o: ['Mejorar el hábitat y ajustar los cupos', 'Soltar perdices de granja', 'Cazar más días'], a: 0, e: 'La suelta no corrige la causa.' },
          { t: 'tf', q: 'La tórtola europea es una de las especies de caza menor en declive.', a: true, e: 'Lo veremos en la lección 7.' },
          { t: 'open', q: '¿Qué especie de caza menor te interesa más y qué crees que la amenaza en tu zona?' }
        ],
        r: ['Caza menor: sedentarias, migratorias y predadores.', 'Muchas especies están en declive por la agricultura intensiva, las enfermedades y la predación.', 'Primero hábitat y cupos; las sueltas no corrigen la causa.'],
        src: [MITECO, SEO, ART]
      },
      // 2
      {
        id: 'm5-02', t: 'Perdiz roja: biología y ciclo anual', min: 12, lvl: 1,
        obj: 'Comprender la vida de la perdiz roja: bando, celo, puesta, polladas y hábitat agrícola.',
        c: [
          { h: 'Una especie ibérica', p: '<p>La perdiz roja (<i>Alectoris rufa</i>) vive en el suroeste de Europa, y España tiene la mayor parte de la población mundial. Pesa unos <b>400–550 g</b>. Vive en campiñas de cereal con lindes, viñedos, olivares y monte bajo. La UICN la considera «casi amenazada» por su declive.</p>' },
          { h: 'El ciclo anual', p: '<ul><li><b>Otoño e invierno:</b> vive en <b>bandos</b> (familias y grupos).</li><li><b>Finales de invierno:</b> los bandos se rompen y las parejas se forman. El macho canta y defiende su territorio: es el <b>celo</b>.</li><li><b>Primavera:</b> la hembra pone en el suelo unos <b>10–16 huevos</b> y los incuba unos <b>23–24 días</b>. A veces hace dos puestas y el macho incuba una.</li><li><b>Verano:</b> las <b>polladas</b>. Los pollos comen sobre todo <b>insectos</b> las primeras semanas: sin insectos, mueren.</li></ul>' },
          { h: 'La perdiz de granja', p: '<p>Muchas perdices de granja tienen genes de la perdiz <b>chucar</b> (<i>Alectoris chukar</i>). Por eso, las sueltas exigen en muchas comunidades un <b>certificado de pureza genética</b>.</p>' }
        ],
        v: [{ k: 'dia', d: 'ciclo-perdiz', cap: 'Ciclo anual de la perdiz roja.' }, { k: 'foto', w: 'Alectoris_rufa', cap: 'Perdiz roja.', alt: 'Perdiz roja', fb: 'perdices' }, { k: 'video', q: 'perdiz roja canto celo', cap: 'Busca grabaciones del canto de la perdiz en celo.' }],
        fx: 'La perdiz roja se introdujo en el <b>Reino Unido</b> en el siglo XVIII, donde se llama «French partridge». Allí convive con la perdiz gris y se suelta en grandes cantidades para el ojeo.',
        caso: { s: 'En marzo ves perdices sueltas por parejas en tu coto y alguien propone una tirada de perdiz con reclamo.', q: '¿Qué piensas?', o: [
          { t: 'Es buena época, se ven muchas.', ok: false, w: 'Están emparejadas para criar.' },
          { t: 'Que la caza con reclamo solo es legal donde y cuando lo permita la orden de vedas, y que la presión en celo debe ser muy prudente.', ok: true, w: 'Las parejas son el capital del año siguiente.' },
          { t: 'Que hay que cazar las hembras.', ok: false, w: 'Sin hembras, no hay polladas.' }] },
        ex: [
          { t: 'ord', q: 'Ordena el ciclo anual de la perdiz roja empezando en otoño.', o: ['Bando', 'Emparejamiento y celo', 'Puesta e incubación', 'Polladas'], e: 'Del bando de invierno a las polladas de verano.' },
          { t: 'num', q: '¿Cuántos días dura aproximadamente la incubación de la perdiz roja?', a: 23, tol: 2, u: 'días', e: 'Unos 23–24 días.' },
          { t: 'mc', q: '¿Qué comen los pollos de perdiz las primeras semanas?', o: ['Sobre todo insectos', 'Solo grano', 'Hierba seca'], a: 0, e: 'Por eso los insecticidas les afectan tanto.' },
          { t: 'tf', q: 'Muchas perdices de granja tienen genes de perdiz chucar.', a: true, e: 'Por eso se exige pureza genética en las sueltas.' },
          { t: 'mc', q: '¿Cuántos huevos pone aproximadamente una perdiz roja?', o: ['10–16', '2–3', '30–40'], a: 0, e: 'Una puesta grande, en el suelo.' },
          { t: 'open', q: '¿Qué harías en tu coto para que las polladas de perdiz salgan adelante?' }
        ],
        r: ['La perdiz roja es ibérica y está en declive.', 'Bando en invierno, celo a finales de invierno, puesta en primavera y polladas en verano.', 'Los pollos necesitan insectos; las sueltas exigen pureza genética.'],
        src: [VV, ART, UICN]
      },
      // 3
      {
        id: 'm5-03', t: 'Perdiz roja: identificación, vuelo y sexado', min: 12, lvl: 2,
        obj: 'Distinguir perdiz roja de pardilla y moruna, reconocer el vuelo y diferenciar macho y hembra.',
        c: [
          { h: 'Tres perdices', p: '<ul><li><b>Roja</b>: babero blanco con collar negro, flancos barrados, pico y patas rojos. Casi toda la península.</li><li><b>Pardilla</b> (<i>Perdix perdix</i>): cara anaranjada y mancha oscura en herradura en el vientre. Vive en las montañas del norte y su caza está muy restringida.</li><li><b>Moruna</b> (<i>Alectoris barbara</i>): collar castaño con puntos blancos. Solo en Canarias y Gibraltar.</li></ul>' },
          { h: 'El vuelo', p: '<p>Arranca con un <b>ruido fuerte</b> de alas, vuela <b>bajo y recto</b> alternando aleteos y planeos con las alas curvadas, y suele posarse a unos cientos de metros para seguir <b>corriendo</b>. En invierno arranca más lejos y más rápido.</p>' },
          { h: 'Macho, hembra y edad', p: '<p>El <b>macho</b> es mayor, de cabeza más ancha, y tiene un <b>espolón</b> romo en el tarso; la <b>hembra</b> no lo tiene o lo tiene apenas insinuado. En la pieza abatida, la <b>edad</b> se ve en las dos primarias exteriores: en el <b>joven</b> son <b>apuntadas con la punta clara</b>; en el adulto, redondeadas. Contar jóvenes y adultos en el morral dice cómo ha ido la cría.</p>' }
        ],
        v: [{ k: 'dia', d: 'perdices', cap: 'Perdices de España.' }, { k: 'dia', d: 'sexado-perdiz', cap: 'Sexado y edad de la perdiz roja.' }, { k: 'foto', w: 'Perdix_perdix', cap: 'Perdiz pardilla.', alt: 'Perdiz pardilla', fb: 'perdices' }],
        fx: 'En <b>Francia</b> y el <b>Reino Unido</b> se cuentan las alas de las perdices abatidas para calcular la relación de jóvenes por adulto. Es la misma idea que usan muchos cotos españoles para ajustar los cupos.',
        caso: { s: 'Al final de la jornada, de 12 perdices abatidas solo 2 son jóvenes.', q: '¿Qué conclusión sacas?', o: [
          { t: 'Que hay muchas perdices.', ok: false, w: 'Pocas jóvenes indican mala cría.' },
          { t: 'Que la cría ha sido mala y conviene bajar el cupo y la presión esta temporada.', ok: true, w: 'Pocos jóvenes por adulto: el año no da para mucho.' },
          { t: 'Que hay que cazar más para equilibrar.', ok: false, w: 'Así se agrava el problema.' }] },
        ex: [
          { t: 'match', q: 'Empareja la perdiz con su rasgo.', p: [['Roja', 'Babero blanco con collar negro'], ['Pardilla', 'Herradura oscura en el vientre'], ['Moruna', 'Collar castaño con puntos blancos']], e: 'Tres perdices en España.' },
          { t: 'mc', q: '¿Cómo se reconoce a una perdiz roja joven en mano?', o: ['Por las primarias exteriores apuntadas con punta clara', 'Por el pico negro', 'Por la cola larga'], a: 0, e: 'En el adulto esas plumas son redondeadas.' },
          { t: 'tf', q: 'El macho de perdiz roja suele tener un espolón romo en el tarso.', a: true, e: 'La hembra no lo tiene o lo tiene apenas insinuado.' },
          { t: 'mc', q: '¿Dónde vive la perdiz moruna en España?', o: ['Canarias y Gibraltar', 'Pirineos', 'Doñana'], a: 0, e: 'Es norteafricana.' },
          { t: 'num', q: 'Si en el morral hay 6 jóvenes y 4 adultas, ¿cuántos jóvenes hay por adulto?', a: 1.5, tol: 0.05, u: 'jóvenes/adulto', e: '6 ÷ 4 = 1,5.' },
          { t: 'open', q: 'Describe con tus palabras el vuelo de la perdiz para reconocerlo en el campo.' }
        ],
        r: ['Roja: babero blanco y collar negro; pardilla en la montaña del norte; moruna en Canarias.', 'Vuelo ruidoso, bajo y recto, y después corre.', 'Macho con espolón; joven con primarias apuntadas y punta clara.'],
        src: [VV, ART]
      },
      // 4
      {
        id: 'm5-04', t: 'Conejo de monte: biología y enfermedades', min: 12, lvl: 1,
        obj: 'Conocer la biología del conejo, las madrigueras y el impacto de la mixomatosis y la enfermedad hemorrágica.',
        c: [
          { h: 'La especie clave', p: '<p>El conejo de monte (<i>Oryctolagus cuniculus</i>) es <b>originario de la península</b>. Es la base de la dieta del <b>lince ibérico</b>, del <b>águila imperial</b> y de muchos otros predadores: por eso se le llama especie clave. Pesa entre 1 y 1,5 kg.</p>' },
          { h: 'Su vida', p: '<p>Vive en grupos en <b>madrigueras</b> (vivares) que excava en suelos blandos, junto a matorral y pastos. Es más activo al anochecer y al amanecer. Su reproducción es muy rápida: gestación de unos <b>30 días</b> y varias camadas al año de 3–6 gazapos.</p>' },
          { h: 'Las enfermedades', p: '<ul><li><b>Mixomatosis</b>: llegó a España en los años cincuenta. Hincha los ojos y la cabeza.</li><li><b>Enfermedad hemorrágica vírica</b> (EHV o RHD): llegó en 1988, y una nueva variante (RHDV2), hacia 2011. Mata rápido y sin síntomas visibles.</li></ul><p>Entre ambas hundieron las poblaciones del monte. Hoy el conejo es <b>escaso</b> en muchos montes y <b>plaga</b> en algunas campiñas, donde las comunidades declaran a veces <b>emergencias cinegéticas</b> para controlarlo.</p>' }
        ],
        v: [{ k: 'foto', w: 'Oryctolagus_cuniculus', cap: 'Conejo de monte.', alt: 'Conejo de monte', fb: 'conejo-liebre' }, { k: 'dia', d: 'conejo-liebre', cap: 'Conejo y liebre: diferencias.' }],
        fx: 'El conejo europeo se introdujo en <b>Australia</b> en 1859 y se convirtió en una plaga histórica. Allí se soltó a propósito el virus de la mixomatosis en los años cincuenta para controlarlo.',
        caso: { s: 'En tu coto encuentras varios conejos muertos sin heridas, en buen estado de carnes.', q: '¿Qué haces?', o: [
          { t: 'Me los llevo para comer.', ok: false, w: 'No se deben consumir animales muertos por causa desconocida.' },
          { t: 'Aviso a la guardería o a la administración: puede ser un brote de enfermedad hemorrágica.', ok: true, w: 'La vigilancia ayuda a gestionar la población.' },
          { t: 'Los entierro y no digo nada.', ok: false, w: 'Se pierde información valiosa.' }] },
        ex: [
          { t: 'tf', q: 'El conejo de monte es originario de la península ibérica.', a: true, e: 'Desde aquí se extendió por el mundo.' },
          { t: 'mc', q: '¿Por qué se dice que el conejo es una especie clave?', o: ['Porque alimenta a muchos predadores, como el lince ibérico', 'Porque es el más cazado', 'Porque es grande'], a: 0, e: 'Sostiene a medio ecosistema mediterráneo.' },
          { t: 'match', q: 'Empareja la enfermedad con su llegada a España.', p: [['Mixomatosis', 'Años cincuenta'], ['Enfermedad hemorrágica (EHV)', '1988'], ['RHDV2', 'Hacia 2011']], e: 'Las tres han hundido las poblaciones.' },
          { t: 'num', q: '¿Cuántos días dura aproximadamente la gestación de la coneja?', a: 30, tol: 2, u: 'días', e: 'Unos 28–31 días.' },
          { t: 'mc', q: '¿Qué es una emergencia cinegética?', o: ['Una medida para controlar una especie que causa daños graves', 'El cierre de un coto', 'Una cacería urgente de jabalí'], a: 0, e: 'Se usa, por ejemplo, contra plagas de conejo.' },
          { t: 'open', q: '¿Cómo ayudarías a recuperar el conejo en un monte donde casi ha desaparecido?' }
        ],
        r: ['El conejo es ibérico y especie clave del monte mediterráneo.', 'Mixomatosis y enfermedad hemorrágica lo han hundido en muchos montes.', 'En algunas campiñas es plaga y se controla con medidas especiales.'],
        src: [VV, MITECO, ART]
      },
      // 5
      {
        id: 'm5-05', t: 'Liebre ibérica y europea', min: 11, lvl: 2,
        obj: 'Identificar las liebres de España, su encame, su carrera y su gestión.',
        c: [
          { h: 'Tres liebres', p: '<ul><li><b>Liebre ibérica</b> (<i>Lepus granatensis</i>): casi toda la península y Mallorca. Pesa 2–3 kg; vientre y flancos muy blancos.</li><li><b>Liebre europea</b> (<i>Lepus europaeus</i>): mayor, en el norte (Cantábrico, Pirineos, valle del Ebro).</li><li><b>Liebre de piornal</b> (<i>Lepus castroviejoi</i>): endemismo de la cordillera Cantábrica, con caza muy restringida o prohibida.</li></ul>' },
          { h: 'Su vida', p: '<p>La liebre <b>no excava</b>: descansa de día en un <b>encame</b> (cama), una pequeña depresión en el suelo, y confía en su camuflaje hasta el último momento. Las crías, los <b>lebratos</b>, nacen con pelo y los ojos abiertos y se quedan solas en el suelo: la madre solo las visita para darles de mamar. No las cojas si las encuentras.</p>' },
          { h: 'Su caza', p: '<p>Se caza <b>al salto</b>, <b>en mano</b> y, en algunas comunidades, con <b>galgos</b> (modalidad muy regulada). Su carrera es larga y rápida. La gestión exige <b>cupos</b> bajos, porque las poblaciones fluctúan mucho.</p>' }
        ],
        v: [{ k: 'foto', w: 'Lepus_granatensis', cap: 'Liebre ibérica.', alt: 'Liebre ibérica en el campo', fb: 'conejo-liebre' }, { k: 'foto', w: 'Galgo_español', cap: 'Galgo español, perro tradicional de la caza de la liebre.', alt: 'Galgo español', fb: 'conejo-liebre' }],
        fx: 'En el <b>Reino Unido</b> la caza con galgos (hare coursing) está prohibida desde 2004. En <b>Centroeuropa</b> la liebre europea se caza en grandes batidas otoñales.',
        caso: { s: 'Paseando en primavera, tu perro encuentra un lebrato solo, quieto, en medio de un rastrojo.', q: '¿Qué haces?', o: [
          { t: 'Lo recojo, que está abandonado.', ok: false, w: 'La madre lo visita para darle de mamar: no está abandonado.' },
          { t: 'Retiro al perro y lo dejo donde está, sin tocarlo.', ok: true, w: 'Es el comportamiento normal de la liebre.' },
          { t: 'Lo llevo a un centro de recuperación.', ok: false, w: 'Solo si está herido.' }] },
        ex: [
          { t: 'match', q: 'Empareja liebre y zona.', p: [['Ibérica', 'Casi toda la península'], ['Europea', 'Norte peninsular'], ['De piornal', 'Cordillera Cantábrica']], e: 'Tres especies en España.' },
          { t: 'tf', q: 'La liebre excava madrigueras como el conejo.', a: false, e: 'Descansa en un encame al raso.' },
          { t: 'mc', q: '¿Cómo nacen los lebratos?', o: ['Con pelo y los ojos abiertos', 'Ciegos y sin pelo', 'En una madriguera'], a: 0, e: 'Son precoces y se quedan solos en el suelo.' },
          { t: 'mc', q: '¿Qué rasgo diferencia a la liebre del conejo?', o: ['Orejas largas con la punta negra', 'Cola blanca', 'Tamaño menor'], a: 0, e: 'Además, es más grande.' },
          { t: 'tf', q: 'La caza de la liebre con galgos está regulada por cada comunidad.', a: true, e: 'Es una modalidad con normas propias.' },
          { t: 'open', q: '¿Por qué crees que la liebre necesita cupos bajos?' }
        ],
        r: ['Liebre ibérica, europea y de piornal.', 'No excava: usa encames; los lebratos se quedan solos y no se tocan.', 'Al salto, en mano o con galgos, con cupos bajos.'],
        src: [VV, ART]
      },
      // 6
      {
        id: 'm5-06', t: 'Codorniz y media veda', min: 11, lvl: 2,
        obj: 'Conocer la migración de la codorniz, el reclamo y la caza en rastrojeras.',
        c: [
          { h: 'Una pequeña viajera', p: '<p>La codorniz (<i>Coturnix coturnix</i>) pesa unos <b>100 g</b>. Llega de África en <b>primavera</b>, cría en los cereales y los prados, y vuelve al sur a finales del verano y en otoño. Es difícil de ver: se oye mucho más. El macho canta un trisílabo muy característico.</p>' },
          { h: 'La media veda', p: '<p>Es la temporada de verano (normalmente de mediados de agosto a mediados de septiembre) en la que se cazan la <b>codorniz</b>, la <b>paloma</b>, los <b>córvidos</b> y, cuando se permite, la tórtola. Se caza en <b>rastrojeras</b> tras la cosecha, con perro de muestra, a primera hora y al atardecer por el calor.</p>' },
          { h: 'Normas que importan', p: '<ul><li>Los <b>reclamos electrónicos</b> que emiten cantos están prohibidos como medio de caza.</li><li>Las <b>sueltas</b> de codorniz de granja (a menudo híbridos con la japonesa) están prohibidas o muy limitadas por el riesgo genético.</li><li>Con calor, cuida al perro: agua, sombra y jornadas cortas.</li></ul>' }
        ],
        v: [{ k: 'foto', w: 'Coturnix_coturnix', cap: 'Codorniz común.', alt: 'Codorniz común', fb: 'migracion' }, { k: 'foto', w: 'Rastrojo', cap: 'Rastrojo de cereal, el escenario de la media veda.', alt: 'Campo de rastrojo tras la cosecha', fb: 'mosaico-agricola' }, { k: 'video', q: 'canto codorniz macho', cap: 'Busca el canto de la codorniz para reconocerlo.' }],
        fx: 'La codorniz cruza el Mediterráneo y el Sáhara. En <b>Egipto</b> y otros países del norte de África se capturaban tradicionalmente con redes en la costa, una práctica que hoy preocupa por su volumen.',
        caso: { s: 'Un compañero te ofrece un aparato que imita el canto de la hembra «para que entren más machos» en la media veda.', q: '¿Qué haces?', o: [
          { t: 'Lo uso, así se caza más.', ok: false, w: 'Los reclamos electrónicos están prohibidos como medio de caza.' },
          { t: 'Lo rechazo: es un medio prohibido.', ok: true, w: 'Además, altera la cría de una especie migratoria.' },
          { t: 'Lo uso solo un rato.', ok: false, w: 'Sigue siendo una infracción.' }] },
        ex: [
          { t: 'mc', q: '¿Cuándo llega la codorniz a España?', o: ['En primavera, desde África', 'En invierno, desde el norte', 'No migra'], a: 0, e: 'Cría aquí y vuelve al sur a finales del verano.' },
          { t: 'match', q: 'Empareja la especie con la temporada en que se caza habitualmente.', p: [['Codorniz', 'Media veda'], ['Becada', 'Invierno'], ['Perdiz roja', 'Otoño e invierno']], e: 'Cada especie tiene su época.' },
          { t: 'tf', q: 'Los reclamos electrónicos que emiten cantos están permitidos para la codorniz.', a: false, e: 'Son un medio prohibido.' },
          { t: 'num', q: '¿Cuántos gramos pesa aproximadamente una codorniz?', a: 100, tol: 20, u: 'g', e: 'Unos 100 g.' },
          { t: 'mc', q: '¿Por qué se limitan las sueltas de codorniz de granja?', o: ['Por el riesgo de hibridación con la codorniz japonesa', 'Porque son muy caras', 'Porque vuelan demasiado'], a: 0, e: 'Protege la genética de la codorniz silvestre.' },
          { t: 'open', q: '¿Cómo organizarías una jornada de media veda para cuidar al perro con el calor?' }
        ],
        r: ['La codorniz llega en primavera desde África y cría en cereales.', 'La media veda es en verano, en rastrojeras.', 'Reclamos electrónicos prohibidos y sueltas limitadas.'],
        src: [VV, AVES, BOE_MAD]
      },
      // 7
      {
        id: 'm5-07', t: 'Tórtola europea: una especie en declive', min: 11, lvl: 2,
        obj: 'Entender la moratoria y la gestión adaptativa de la tórtola y por qué importa a la caza.',
        c: [
          { h: 'Un declive fuerte', p: '<p>La tórtola europea (<i>Streptopelia turtur</i>) llega en primavera desde África para criar. Sus poblaciones han caído mucho en Europa en las últimas décadas, y la <b>UICN</b> la clasifica como <b>vulnerable</b> desde 2015. Las causas: pérdida de hábitat (setos, sotos, árboles aislados), menos semillas en el campo, la caza en la ruta migratoria y problemas en África.</p>' },
          { h: 'Gestión adaptativa', p: '<p>La UE y los países de la ruta occidental (España, Portugal, Francia) aplican un <b>plan de gestión adaptativa</b>: cada año se estima la población y se decide si se puede cazar y con qué cupo. Desde 2021, España aplica una <b>moratoria</b> (cupo cero) que se revisa cada temporada. <b>Comprueba siempre la orden de vedas</b>.</p>' },
          { h: 'Por qué importa', p: '<p>Respetar la moratoria demuestra que la caza puede <b>autorregularse</b> con datos, y es la forma de que la tórtola vuelva a ser cazable algún día. El cazador también puede ayudar: <b>bebederos</b>, sembrar girasol o cereal y conservar setos y árboles.</p>' }
        ],
        v: [{ k: 'foto', w: 'Streptopelia_turtur', cap: 'Tórtola europea.', alt: 'Tórtola europea posada', fb: 'palomas' }, { k: 'foto', w: 'Streptopelia_decaocto', cap: 'Tórtola turca: no la confundas con la europea.', alt: 'Tórtola turca', fb: 'palomas' }],
        fx: 'En <b>Francia</b> la caza de la tórtola europea también se suspendió en 2021. El modelo de gestión adaptativa se inspira en el que usa <b>Estados Unidos</b> desde 1995 para las aves acuáticas.',
        caso: { s: 'En la media veda, con la tórtola en moratoria, pasa una tórtola a tiro y tu compañero dice «es turca, tira».', q: '¿Qué haces?', o: [
          { t: 'Tiro: si él lo dice, será turca.', ok: false, w: 'Si no estás seguro de la especie, no se dispara.' },
          { t: 'No tiro si no estoy seguro de que sea una especie cazable en esa orden de vedas.', ok: true, w: 'La duda, en una especie en moratoria, es un «no».' },
          { t: 'Tiro y luego miro qué era.', ok: false, w: 'Podrías abatir una especie con moratoria.' }] },
        ex: [
          { t: 'mc', q: '¿Cómo clasifica la UICN a la tórtola europea?', o: ['Vulnerable', 'Preocupación menor', 'Extinta'], a: 0, e: 'Desde 2015.' },
          { t: 'tf', q: 'La gestión adaptativa decide cada año si se puede cazar la tórtola y con qué cupo.', a: true, e: 'Con datos de la población.' },
          { t: 'mc', q: '¿Qué distingue a la tórtola europea de la turca?', o: ['Dorso escamado rojizo y rayas en el cuello', 'Medio collar negro en la nuca', 'Color crema uniforme'], a: 0, e: 'El medio collar y el color crema son de la turca.' },
          { t: 'match', q: 'Empareja la causa del declive con un ejemplo.', p: [['Pérdida de hábitat', 'Desaparición de setos y sotos'], ['Menos alimento', 'Menos semillas en el campo'], ['Ruta migratoria', 'Caza y problemas en África']], e: 'Un problema con muchas causas.' },
          { t: 'tf', q: 'Desde 2021, España aplica una moratoria (cupo cero) a la tórtola europea que se revisa cada temporada.', a: true, e: 'Compruébalo siempre en la orden de vedas.' },
          { t: 'open', q: '¿Qué podría hacer tu coto para ayudar a la tórtola europea?' }
        ],
        r: ['La tórtola europea es vulnerable y está en declive.', 'Gestión adaptativa europea: moratoria desde 2021, revisada cada año.', 'Si dudas entre europea y turca, no disparas.'],
        src: [UICN, AVES, FACE]
      },
      // 8
      {
        id: 'm5-08', t: 'Paloma torcaz, zurita y bravía', min: 12, lvl: 2,
        obj: 'Identificar las palomas, sus pasos migratorios y la caza en puesto fijo y con cimbel.',
        c: [
          { h: 'Tres palomas', p: '<ul><li><b>Torcaz</b> (<i>Columba palumbus</i>): la mayor, de unos 500 g; mancha <b>blanca en el cuello</b> y <b>banda blanca en el ala</b>, muy visible en vuelo.</li><li><b>Zurita</b> (<i>Columba oenas</i>): más pequeña, gris, <b>sin blanco</b>.</li><li><b>Bravía</b> (<i>Columba livia</i>): <b>obispillo blanco</b> y dos barras negras en el ala. Las domésticas y las de ciudad descienden de ella.</li></ul>' },
          { h: 'Los pasos', p: '<p>Además de las torcaces que viven aquí todo el año, en <b>octubre y noviembre</b> entran por los <b>Pirineos</b> enormes bandos del norte de Europa para invernar en los encinares. En los pasos pirenaicos hay tradiciones centenarias, como las <b>palomeras</b> con redes de Echalar (Navarra).</p>' },
          { h: 'Su caza', p: '<p>Se caza en <b>puesto fijo</b> en los pasos, en los comederos y los bebederos, y con <b>cimbeles</b> (señuelos que atraen a las palomas al posadero), vivos o artificiales según permita la comunidad. Es una caza de <b>tiro difícil</b>: palomas rápidas y altas. Ojo con el alcance y con no tirar a lo que pasa demasiado alto.</p>' }
        ],
        v: [{ k: 'dia', d: 'palomas', cap: 'Palomas y tórtolas: identificación.' }, { k: 'foto', w: 'Columba_palumbus', cap: 'Paloma torcaz.', alt: 'Paloma torcaz', fb: 'palomas' }, { k: 'foto', w: 'Columba_oenas', cap: 'Paloma zurita.', alt: 'Paloma zurita', fb: 'palomas' }],
        fx: 'En <b>Argentina</b> (Córdoba) la paloma torcaza local (<i>Zenaida auriculata</i>) es plaga agrícola y se caza sin apenas límite: atrae a tiradores de todo el mundo. En el <b>Reino Unido</b> la torcaz se caza todo el año como especie dañina.',
        caso: { s: 'En un puesto de paloma en octubre, entra un bando muy alto, a unos 60 m.', q: '¿Qué haces?', o: [
          { t: 'Tiro con el choke más cerrado: alguna caerá.', ok: false, w: 'A esa altura el perdigón no tiene energía: solo hieres.' },
          { t: 'Lo dejo pasar y espero palomas a una distancia razonable.', ok: true, w: 'Tirar dentro del alcance útil evita piezas heridas.' },
          { t: 'Disparo los dos cañones a la vez.', ok: false, w: 'No cambia la distancia.' }] },
        ex: [
          { t: 'match', q: 'Empareja la paloma con su rasgo clave.', p: [['Torcaz', 'Mancha blanca en el cuello'], ['Zurita', 'Gris, sin blanco'], ['Bravía', 'Obispillo blanco']], e: 'Fíjate en el blanco.' },
          { t: 'mc', q: '¿Cuándo entran los grandes bandos de torcaz por los Pirineos?', o: ['Octubre y noviembre', 'Abril', 'Julio'], a: 0, e: 'Vienen a invernar a los encinares.' },
          { t: 'mc', q: '¿Qué es un cimbel?', o: ['Un señuelo que atrae a las palomas', 'Un tipo de escopeta', 'Un cartucho especial'], a: 0, e: 'Vivo o artificial, según la comunidad.' },
          { t: 'tf', q: 'La paloma torcaz es la mayor de las palomas españolas.', a: true, e: 'Unos 500 g.' },
          { t: 'num', q: '¿Cuántos gramos pesa aproximadamente una paloma torcaz?', a: 500, tol: 60, u: 'g', e: 'Unos 450–550 g.' },
          { t: 'open', q: '¿Cómo prepararías un puesto de paloma en un comedero de encinar?' }
        ],
        r: ['Torcaz (blanco en cuello y ala), zurita (sin blanco) y bravía (obispillo blanco).', 'Pasos de torcaz por los Pirineos en octubre y noviembre.', 'Puesto fijo y cimbeles, sin tirar fuera de alcance.'],
        src: [VV, AVES, RFEC]
      },
      // 9
      {
        id: 'm5-09', t: 'Zorzales y estorninos', min: 11, lvl: 2,
        obj: 'Distinguir zorzal común, alirrojo, charlo y real, y conocer su caza en puesto.',
        c: [
          { h: 'Cuatro zorzales', p: '<ul><li><b>Común</b> (<i>Turdus philomelos</i>): el más cazado. Pequeño, pardo y moteado.</li><li><b>Alirrojo</b> (<i>Turdus iliacus</i>): ceja crema muy marcada y flancos rojizos.</li><li><b>Charlo</b> (<i>Turdus viscivorus</i>): el mayor, con motas gruesas y el envés de las alas blanco.</li><li><b>Real</b> (<i>Turdus pilaris</i>): cabeza y obispillo grises, dorso castaño.</li></ul><p>Llegan en otoño desde el norte y el centro de Europa a invernar en los <b>olivares</b> y los <b>encinares</b>.</p>' },
          { h: 'Su caza', p: '<p>Se cazan en <b>puesto</b>, «a la pasa», al amanecer y al atardecer, cuando van y vienen de los dormideros a los comederos. Perdigón fino (8–9) y tiros cortos. Es una caza popular en Andalucía, Extremadura y Castilla-La Mancha.</p>' },
          { h: 'Los estorninos', p: '<p>El <b>estornino pinto</b> (<i>Sturnus vulgaris</i>), migrador invernante, es cazable en algunas comunidades por los daños que causa en el olivar. El <b>estornino negro</b> (<i>Sturnus unicolor</i>), sedentario e ibérico, está <b>protegido</b>. Se parecen mucho: el pinto tiene en invierno el plumaje lleno de motas blancas.</p>' }
        ],
        v: [{ k: 'dia', d: 'zorzales', cap: 'Zorzales: identificación.' }, { k: 'foto', w: 'Turdus_philomelos', cap: 'Zorzal común.', alt: 'Zorzal común', fb: 'zorzales' }, { k: 'foto', w: 'Turdus_iliacus', cap: 'Zorzal alirrojo.', alt: 'Zorzal alirrojo', fb: 'zorzales' }],
        fx: 'En <b>Francia</b> y en <b>Italia</b> la caza de zorzales («grives», «tordi») es muy tradicional. En el norte de Europa son especies protegidas o poco cazadas: los zorzales que cazamos aquí crían allí.',
        caso: { s: 'Al amanecer en un olivar ves un bando de estorninos negros, sin motas, posados en las ramas.', q: '¿Qué haces?', o: [
          { t: 'Tiro, que todos los estorninos son cazables.', ok: false, w: 'El estornino negro está protegido.' },
          { t: 'No tiro: el estornino negro está protegido y solo es cazable el pinto donde la orden lo permite.', ok: true, w: 'Identificar la especie es obligatorio.' },
          { t: 'Tiro solo a uno.', ok: false, w: 'Sigue siendo una especie protegida.' }] },
        ex: [
          { t: 'match', q: 'Empareja el zorzal con su rasgo.', p: [['Común', 'Pequeño, pardo y moteado'], ['Alirrojo', 'Flancos rojizos y ceja crema'], ['Charlo', 'El mayor, envés blanco'], ['Real', 'Cabeza y obispillo grises']], e: 'Cuatro zorzales cazables.' },
          { t: 'mc', q: '¿Dónde invernan muchos zorzales en España?', o: ['En olivares y encinares', 'En la alta montaña', 'En el mar'], a: 0, e: 'Allí comen aceitunas y bellotas.' },
          { t: 'tf', q: 'El estornino negro es cazable en toda España.', a: false, e: 'Está protegido; solo el pinto es cazable donde se permita.' },
          { t: 'mc', q: '¿Cuándo se cazan los zorzales a la pasa?', o: ['Al amanecer y al atardecer', 'A mediodía', 'De noche'], a: 0, e: 'En sus desplazamientos entre dormidero y comedero.' },
          { t: 'mc', q: '¿Qué perdigón es adecuado para el zorzal?', o: ['8–9', '2–3', 'Bala'], a: 0, e: 'Perdigón fino y tiros cortos.' },
          { t: 'open', q: 'Si tuvieras que distinguir en vuelo un zorzal de un estornino, ¿en qué te fijarías?' }
        ],
        r: ['Zorzal común, alirrojo, charlo y real: invernantes en olivares y encinares.', 'Se cazan en puesto, a la pasa, con perdigón fino.', 'Estornino pinto cazable en algunos sitios; estornino negro protegido.'],
        src: [VV, AVES]
      },
      // 10
      {
        id: 'm5-10', t: 'Becada: la reina del bosque', min: 12, lvl: 3,
        obj: 'Conocer la migración, el hábitat y la caza ética de la becada con perro de muestra.',
        c: [
          { h: 'Un ave misteriosa', p: '<p>La becada o sorda (<i>Scolopax rusticola</i>) pesa unos <b>300 g</b> y tiene un pico largo (unos 7 cm) con el que busca <b>lombrices</b>. Su plumaje de hojarasca la hace casi invisible. Llega en <b>otoño</b> desde el norte y el este de Europa, a menudo empujada por las <b>olas de frío</b>, y pasa el invierno en bosques húmedos, sobre todo en el norte peninsular.</p>' },
          { h: 'Su vida', p: '<p>Es <b>crepuscular y nocturna</b>: de día descansa en el bosque y al anochecer sale a comer a prados y huertas. Vuela entre los árboles con un vuelo quebrado y silencioso.</p>' },
          { h: 'Una caza ética', p: '<p>La becada se caza <b>al salto con perro de muestra</b> (setter, bracos, epagneul). Muchas comunidades:</p><ul><li>Fijan <b>cupos</b> bajos por cazador y día.</li><li><b>Prohíben</b> la caza a la espera en sus pasos al amanecer y al atardecer.</li><li><b>Suspenden</b> su caza en las olas de frío, cuando las aves están débiles y concentradas.</li></ul><p>Asociaciones de becaderos recogen <b>alas</b> de las aves abatidas para estudiar la edad y el éxito de la cría.</p>' }
        ],
        v: [{ k: 'foto', w: 'Scolopax_rusticola', cap: 'Becada con una lombriz.', alt: 'Becada en el suelo del bosque', fb: 'migracion' }, { k: 'foto', w: 'Setter_inglés', cap: 'Setter inglés, perro clásico de la becada.', alt: 'Setter inglés', fb: 'migracion' }],
        fx: 'En <b>Francia</b> la becada se gestiona con un cupo anual por cazador y un carné de capturas. En el <b>Reino Unido</b> e <b>Irlanda</b> se caza en batidas en el bosque, una tradición muy antigua.',
        caso: { s: 'Llega una ola de frío fuerte, el suelo está helado y te dicen que «hay becadas por todas partes, es el mejor momento».', q: '¿Qué haces?', o: [
          { t: 'Salgo a cazar: es el mejor momento.', ok: false, w: 'Las becadas están débiles y concentradas; muchas comunidades suspenden su caza.' },
          { t: 'Compruebo si la administración ha suspendido la caza por el frío y, aunque no lo haya hecho, no las presiono.', ok: true, w: 'Es una caza ética: no se aprovecha la debilidad del ave.' },
          { t: 'Hago una espera al anochecer en los prados.', ok: false, w: 'La espera está prohibida en muchas comunidades.' }] },
        ex: [
          { t: 'mc', q: '¿De qué se alimenta sobre todo la becada?', o: ['De lombrices', 'De bellotas', 'De peces'], a: 0, e: 'Su pico largo es una sonda.' },
          { t: 'tf', q: 'Muchas comunidades suspenden la caza de la becada en las olas de frío.', a: true, e: 'Para no cazar aves debilitadas.' },
          { t: 'mc', q: '¿Con qué modalidad se caza la becada?', o: ['Al salto con perro de muestra', 'En montería', 'En ojeo'], a: 0, e: 'Es la caza clásica de la becada.' },
          { t: 'mc', q: '¿Cuándo está activa la becada?', o: ['Al anochecer y de noche', 'A mediodía', 'Solo al amanecer'], a: 0, e: 'Es crepuscular y nocturna.' },
          { t: 'num', q: '¿Cuántos gramos pesa aproximadamente una becada?', a: 300, tol: 40, u: 'g', e: 'Unos 300 g.' },
          { t: 'open', q: '¿Por qué crees que la caza de la becada se considera de las más exigentes y éticas?' }
        ],
        r: ['La becada llega en otoño y vive en bosques húmedos; come lombrices.', 'Es crepuscular y nocturna.', 'Se caza al salto con perro de muestra, con cupos y suspensión por frío.'],
        src: [VV, AVES, FACE]
      },
      // 11
      {
        id: 'm5-11', t: 'Acuáticas: anátidas y fochas', min: 12, lvl: 3,
        obj: 'Identificar las principales anátidas cazables y protegidas y las normas en humedales.',
        c: [
          { h: 'Las cazables', p: '<p>Según la comunidad y la orden de vedas, se suelen cazar el <b>ánade real</b> o azulón, el <b>ánade friso</b>, el <b>silbón</b>, el <b>rabudo</b>, el <b>pato cuchara</b>, la <b>cerceta común</b> y la <b>focha común</b>, entre otras. El ánade real es, con diferencia, la más cazada.</p>' },
          { h: 'Las protegidas', p: '<p>Algunas acuáticas están <b>amenazadas</b> y nunca se cazan: la <b>malvasía cabeciblanca</b>, la <b>cerceta pardilla</b>, el <b>porrón pardo</b>, la <b>focha moruna</b> y el <b>tarro blanco</b>, entre otras. En los humedales hay que identificar bien antes de disparar, sobre todo con poca luz.</p>' },
          { h: 'Las normas del humedal', p: '<ul><li><b>Sin plomo</b> en el humedal y a menos de 100 m (lección 7 del módulo 4).</li><li>Respetar los <b>horarios</b>, las <b>zonas de reserva</b> y los espacios protegidos.</li><li>Recuperar las piezas abatidas, mejor con <b>perro cobrador</b>.</li><li>Muchos humedales tienen normas propias (Doñana, Albufera de Valencia, delta del Ebro…).</li></ul>' }
        ],
        v: [{ k: 'foto', w: 'Anas_platyrhynchos', cap: 'Ánade real o azulón.', alt: 'Pareja de ánades reales', fb: 'confusiones' }, { k: 'foto', w: 'Oxyura_leucocephala', cap: 'Malvasía cabeciblanca: amenazada y protegida.', alt: 'Malvasía cabeciblanca', fb: 'confusiones' }, { k: 'foto', w: 'Fulica_atra', cap: 'Focha común.', alt: 'Focha común', fb: 'confusiones' }],
        fx: 'En <b>Norteamérica</b> la caza de acuáticas exige un sello federal (Duck Stamp) cuyos ingresos compran humedales desde 1934. El <b>Reino Unido</b> tiene una larga tradición de caza en marismas (wildfowling).',
        caso: { s: 'Al amanecer, con poca luz, ves entrar un pato pequeño de cabeza blanca hacia la laguna.', q: '¿Qué haces?', o: [
          { t: 'Tiro, parece una cerceta.', ok: false, w: 'Podría ser una malvasía cabeciblanca, especie amenazada.' },
          { t: 'No tiro hasta identificar con seguridad la especie.', ok: true, w: 'Con poca luz y especies protegidas cerca, la duda es un «no».' },
          { t: 'Tiro y luego lo compruebo con el perro.', ok: false, w: 'El error ya no tendría arreglo.' }] },
        ex: [
          { t: 'mc', q: '¿Cuál es la acuática más cazada en España?', o: ['Ánade real o azulón', 'Malvasía cabeciblanca', 'Tarro blanco'], a: 0, e: 'Las otras dos están protegidas.' },
          { t: 'match', q: 'Clasifica cada especie.', p: [['Ánade real', 'Cazable'], ['Malvasía cabeciblanca', 'Protegida'], ['Focha común', 'Cazable'], ['Cerceta pardilla', 'Protegida']], e: 'Identifica antes de disparar.' },
          { t: 'tf', q: 'En los humedales está prohibido disparar perdigones de plomo.', a: true, e: 'En el humedal y a menos de 100 m.' },
          { t: 'mc', q: '¿Qué ayuda más a recuperar las piezas abatidas en el agua?', o: ['Un perro cobrador', 'Un choke cerrado', 'Un cartucho de 89 mm'], a: 0, e: 'Evita perder piezas.' },
          { t: 'tf', q: 'Todas las acuáticas son cazables en toda España.', a: false, e: 'Dependen de la comunidad, y varias están protegidas.' },
          { t: 'open', q: '¿Qué harías para identificar bien a las acuáticas en un día de poca luz?' }
        ],
        r: ['Ánade real, friso, silbón, rabudo, cuchara, cerceta y focha, según la comunidad.', 'Malvasía, cerceta pardilla, porrón pardo, focha moruna y tarro blanco: protegidas.', 'En el humedal: sin plomo, con horarios, reservas y perro cobrador.'],
        src: [AVES, VV, L42]
      },
      // 12
      {
        id: 'm5-12', t: 'Córvidos y zorro: especies de control', min: 12, lvl: 3,
        obj: 'Saber cuándo y cómo se controlan urraca, corneja y zorro dentro de la ley.',
        c: [
          { h: 'Por qué se controlan', p: '<p>El <b>zorro</b> y los <b>córvidos</b> (urraca, corneja negra) son predadores generalistas y muy adaptables. En zonas donde son muy abundantes depredan nidos de perdiz, gazapos y lebratos. Su control puede ayudar a la caza menor, pero solo funciona si va junto a la <b>mejora del hábitat</b>.</p>' },
          { h: 'Cómo, legalmente', p: '<ul><li><b>Caza</b>: el zorro es especie cinegética en la mayoría de comunidades; urraca y corneja suelen ser cazables, a menudo en la media veda.</li><li><b>Control con autorización</b>: jaulas trampa para córvidos (tipo Larsen) y otros métodos <b>selectivos y homologados</b>, solo con permiso de la administración.</li><li>Desde 2011 hay unas directrices técnicas estatales para <b>homologar los métodos</b> de captura de predadores y <b>acreditar</b> a quienes los usan.</li></ul>' },
          { h: 'Lo que es delito', p: '<p>El <b>veneno</b> está prohibido y es <b>delito</b> (art. 336 del Código Penal). Mata sin distinguir: águilas, milanos, buitres, perros. Los lazos y cepos no selectivos también están prohibidos. El cuervo, las rapaces y el resto de las aves no cinegéticas están protegidos.</p>' }
        ],
        v: [{ k: 'foto', w: 'Vulpes_vulpes', cap: 'Zorro.', alt: 'Zorro en el campo', fb: 'confusiones' }, { k: 'foto', w: 'Pica_pica', cap: 'Urraca.', alt: 'Urraca posada', fb: 'confusiones' }],
        fx: 'En el <b>Reino Unido</b> el control de predadores en los cotos de lagópodo y de perdiz está muy estudiado por el GWCT: demostró que, junto al hábitat, multiplica la cría de perdiz gris.',
        caso: { s: 'Un vecino del coto te propone poner cebos envenenados «contra los zorros, que nos están dejando sin perdices».', q: '¿Qué haces?', o: [
          { t: 'Le ayudo, el zorro hace mucho daño.', ok: false, w: 'El veneno es delito y mata a especies protegidas.' },
          { t: 'Me niego, y propongo un control legal con métodos homologados y autorizados, más mejora del hábitat.', ok: true, w: 'Es la única vía legal y eficaz.' },
          { t: 'Le digo que lo haga lejos del coto.', ok: false, w: 'Sigue siendo delito.' }] },
        ex: [
          { t: 'tf', q: 'El uso de veneno contra predadores es delito.', a: true, e: 'Art. 336 del Código Penal.' },
          { t: 'mc', q: '¿Qué hace falta para usar una jaula trampa tipo Larsen para córvidos?', o: ['Autorización de la administración', 'Nada', 'Solo la licencia de caza'], a: 0, e: 'Es un método de control con permiso.' },
          { t: 'match', q: 'Clasifica cada especie.', p: [['Zorro', 'Cinegética en la mayoría de comunidades'], ['Urraca', 'Cazable o controlable'], ['Cuervo', 'Protegido'], ['Milano real', 'Protegido']], e: 'No todo córvido es cazable.' },
          { t: 'mc', q: '¿Cuándo funciona mejor el control de predadores?', o: ['Junto a la mejora del hábitat', 'Solo, sin hacer nada más', 'Con veneno'], a: 0, e: 'Sin hábitat, la caza menor no se recupera.' },
          { t: 'tf', q: 'Los lazos no selectivos están permitidos para el zorro.', a: false, e: 'Solo métodos selectivos y homologados, con autorización.' },
          { t: 'open', q: '¿Cómo plantearías un plan de control de predadores en un coto de perdiz?' }
        ],
        r: ['Zorro y córvidos se controlan donde son muy abundantes, junto a la mejora del hábitat.', 'Solo métodos legales, selectivos y homologados, con autorización.', 'El veneno es delito; cuervo y rapaces están protegidos.'],
        src: [L42, CP, ART]
      },
      // 13
      {
        id: 'm5-13', t: 'Rastros y señales de la caza menor', min: 11, lvl: 2,
        obj: 'Reconocer excrementos, huellas, revolcaderos y comederos de perdiz, conejo y liebre.',
        c: [
          { h: 'Conejo', p: '<ul><li><b>Letrinas</b> (cagarruteros): montones de bolitas redondas de ~1 cm, en sitios elevados. Marcan el territorio.</li><li><b>Bocas</b> de madriguera y <b>escarbaduras</b> en el suelo.</li><li>Huella: las patas traseras, largas, quedan <b>delante</b> de las delanteras al saltar.</li></ul>' },
          { h: 'Liebre', p: '<ul><li>Excrementos <b>mayores</b> (~1,5 cm), algo aplanados y <b>dispersos</b>.</li><li><b>Encames</b>: depresiones en el suelo con la forma del cuerpo.</li><li>Pasos por las lindes y bajo las alambradas.</li></ul>' },
          { h: 'Perdiz', p: '<ul><li>Excrementos <b>cilíndricos</b> con un <b>capuchón blanco</b> (urato).</li><li><b>Bañas de polvo</b>: pequeñas hoyas de tierra fina donde se revuelcan.</li><li>Huella de <b>tres dedos</b> hacia delante, de unos 4–5 cm.</li><li>Plumas en los dormideros y restos en los <b>comederos</b> y <b>bebederos</b>.</li></ul><p>Contar estos rastros a lo largo de un recorrido fijo, siempre igual, da un <b>índice</b> para comparar años.</p>' }
        ],
        v: [{ k: 'dia', d: 'rastros-menor', cap: 'Rastros de la caza menor.' }, { k: 'dia', d: 'conejo-liebre', cap: 'Conejo y liebre: diferencias.' }],
        fx: 'En <b>Norteamérica</b> y en <b>Europa</b> se usan transectos fijos de excrementos y de huellas en la nieve para estimar poblaciones de liebres y lagópodos.',
        caso: { s: 'Quieres saber si este año hay más conejos que el pasado en tu coto.', q: '¿Qué haces?', o: [
          { t: 'Pregunto a los socios qué les parece.', ok: false, w: 'La impresión no es un dato.' },
          { t: 'Recorro el mismo itinerario en la misma época y cuento las letrinas activas, como el año anterior.', ok: true, w: 'Un índice repetido igual permite comparar años.' },
          { t: 'Miro cuántos conejos se cazaron.', ok: false, w: 'Depende del esfuerzo de caza, no solo de la población.' }] },
        ex: [
          { t: 'match', q: 'Empareja el rastro con la especie.', p: [['Letrina de bolitas', 'Conejo'], ['Excremento con capuchón blanco', 'Perdiz'], ['Encame al raso', 'Liebre'], ['Baña de polvo', 'Perdiz']], e: 'Cada especie deja sus señales.' },
          { t: 'mc', q: '¿Qué indica una letrina de conejo?', o: ['Marcaje de territorio y presencia de conejos', 'Un nido de perdiz', 'Paso de zorro'], a: 0, e: 'Las letrinas activas son un buen índice.' },
          { t: 'num', q: '¿Cuántos centímetros mide aproximadamente la huella de una perdiz?', a: 4.5, tol: 0.8, u: 'cm', e: 'Unos 4–5 cm, con tres dedos delante.' },
          { t: 'tf', q: 'Los excrementos de liebre son mayores que los de conejo.', a: true, e: 'Unos 1,5 cm frente a 1 cm.' },
          { t: 'mc', q: '¿Cómo se compara la población entre años?', o: ['Con un recorrido fijo repetido en la misma época', 'Con la impresión de los socios', 'Con el número de cartuchos gastados'], a: 0, e: 'Así el índice es comparable.' },
          { t: 'open', q: 'Diseña un recorrido de seguimiento de rastros para tu coto o una zona que conozcas.' }
        ],
        r: ['Conejo: letrinas de bolitas de ~1 cm y madrigueras.', 'Liebre: excrementos mayores y dispersos, y encames.', 'Perdiz: excrementos con capuchón blanco, bañas de polvo y huella de tres dedos.'],
        src: [VV, ART]
      },
      // 14
      {
        id: 'm5-14', t: 'Especies protegidas que se confunden con cazables', min: 12, lvl: 3,
        obj: 'Evitar errores de identificación con sisón, ganga, ortega, alcaraván o tórtola turca.',
        c: [
          { h: 'Un error que no tiene arreglo', p: '<p>Abatir una especie protegida es una <b>infracción grave</b> y, si está amenazada, puede ser <b>delito</b> (art. 334 del Código Penal). La mayoría de errores pasan en lances rápidos, con poca luz o en el campo abierto, con aves de las <b>estepas cerealistas</b> que comparten hábitat con la perdiz y la codorniz.</p>' },
          { h: 'Las confusiones típicas', p: '<ul><li><b>Sisón</b>: del tamaño de una gallina pequeña; en vuelo enseña <b>mucho blanco</b> en las alas y el macho hace un silbido con ellas.</li><li><b>Ganga ibérica y ortega</b>: vuelo rápido y directo de paloma, alas <b>apuntadas</b>; la ganga tiene el vientre blanco y la ortega, negro. Viven en llanuras.</li><li><b>Alcaraván</b>: ojos grandes amarillos y patas largas; activo al anochecer.</li><li><b>Tórtola europea y turca</b>: en moratoria la europea (lección 7).</li><li><b>Rapaces</b> pequeñas (cernícalo, gavilán) que entran a los puestos de paloma o zorzal: todas protegidas.</li></ul>' },
          { h: 'La regla de oro', p: '<p><b>Si no estás seguro de la especie, no disparas.</b> Ningún lance compensa un error.</p>' }
        ],
        v: [{ k: 'dia', d: 'confusiones', cap: 'Especies protegidas que se confunden con cazables.' }, { k: 'foto', w: 'Tetrax_tetrax', cap: 'Sisón común, ave esteparia protegida.', alt: 'Sisón macho', fb: 'confusiones' }, { k: 'foto', w: 'Pterocles_alchata', cap: 'Ganga ibérica.', alt: 'Ganga ibérica', fb: 'confusiones' }, { k: 'foto', w: 'Burhinus_oedicnemus', cap: 'Alcaraván.', alt: 'Alcaraván', fb: 'confusiones' }],
        fx: 'En <b>Francia</b> y en <b>Portugal</b>, las estepas cerealistas con sisón y avutarda también conviven con la caza menor. Allí, como aquí, se forman a los cazadores en identificación de aves esteparias.',
        caso: { s: 'En una mano de perdiz en un cereal, arranca un ave grande, con mucho blanco en las alas y un silbido extraño.', q: '¿Qué haces?', o: [
          { t: 'Tiro, es una perdiz grande.', ok: false, w: 'Tiene todas las señales de un sisón, especie protegida.' },
          { t: 'No tiro: blanco en las alas y silbido indican un sisón.', ok: true, w: 'Identificar antes de disparar es obligatorio.' },
          { t: 'Tiro al segundo vuelo.', ok: false, w: 'Sigue siendo una especie protegida.' }] },
        ex: [
          { t: 'match', q: 'Empareja la especie protegida con su rasgo.', p: [['Sisón', 'Mucho blanco en las alas en vuelo'], ['Ganga ibérica', 'Vientre blanco, vuelo de paloma'], ['Ortega', 'Vientre negro, vuelo de paloma'], ['Alcaraván', 'Ojos grandes amarillos']], e: 'Aves esteparias protegidas.' },
          { t: 'tf', q: 'Abatir una especie amenazada puede ser delito.', a: true, e: 'Art. 334 del Código Penal.' },
          { t: 'mc', q: '¿Cuál es la regla de oro de la identificación?', o: ['Si no estás seguro, no disparas', 'Disparar y luego comprobar', 'Disparar solo al segundo vuelo'], a: 0, e: 'Ningún lance compensa un error.' },
          { t: 'mc', q: 'En un puesto de paloma entra un ave de cola larga que planea: es…', o: ['Probablemente una rapaz, protegida', 'Una paloma torcaz', 'Un zorzal'], a: 0, e: 'Las rapaces planean y tienen la cola larga.' },
          { t: 'tf', q: 'La ganga y la ortega son especies cazables.', a: false, e: 'Son aves esteparias protegidas.' },
          { t: 'open', q: '¿En qué situaciones crees que es más fácil confundir una especie? ¿Cómo lo evitarías?' }
        ],
        r: ['Sisón, ganga, ortega, alcaraván y rapaces se confunden con la caza menor.', 'Abatir una especie amenazada puede ser delito.', 'Si no estás seguro, no disparas.'],
        src: [L42, SEO, AVES]
      },
      // 15
      {
        id: 'm5-15', t: 'Hábitat agrícola y caza menor', min: 12, lvl: 3,
        obj: 'Relacionar la agricultura (lindes, barbechos, siembras) con las poblaciones de caza menor.',
        c: [
          { h: 'El campo es su casa', p: '<p>La perdiz, la liebre, la codorniz y el conejo viven en el <b>campo agrícola</b>. Lo que se haga en él decide cuántas habrá: más <b>mosaico</b> (parcelas pequeñas y variadas, con lindes, barbechos, leguminosas y algo de monte) significa más caza menor.</p>' },
          { h: 'Qué ayuda', p: '<ul><li><b>Lindes y ribazos</b> con vegetación: refugio, comida y lugar de cría.</li><li><b>Barbechos</b> y <b>siembras para la caza</b> (cereal, leguminosas, girasol).</li><li><b>Bebederos</b> en verano.</li><li><b>Retrasar</b> la siega de forrajes y cosechar del <b>centro hacia fuera</b>, a menor velocidad o con barras ahuyentadoras, para que los animales escapen.</li><li>La <b>PAC</b> paga ya algunas prácticas (espacios de biodiversidad, barbechos), dentro de sus ecorregímenes.</li></ul>' },
          { h: 'Qué perjudica', p: '<ul><li>Las <b>parcelas enormes</b> sin lindes.</li><li>Los <b>insecticidas</b>: sin insectos, los pollos de perdiz mueren de hambre.</li><li>Las <b>semillas tratadas</b> con fitosanitarios, que pueden envenenar a las aves que las comen.</li><li>Quemar rastrojos y lindes.</li></ul>' }
        ],
        v: [{ k: 'dia', d: 'mosaico-agricola', cap: 'Mosaico agrícola favorable a la caza menor.' }, { k: 'foto', w: 'Rastrojo', cap: 'Rastrojo de cereal.', alt: 'Campo de rastrojo', fb: 'mosaico-agricola' }],
        fx: 'En el <b>Reino Unido</b>, el proyecto del GWCT en Loddington (Leicestershire) demostró que una granja productiva con márgenes y control de predadores puede multiplicar la caza menor y los pájaros cantores.',
        caso: { s: 'Un agricultor del coto va a segar la alfalfa en mayo, de fuera hacia dentro y de noche.', q: '¿Qué le propones?', o: [
          { t: 'Nada, es su campo.', ok: false, w: 'Se puede colaborar sin perjudicarle.' },
          { t: 'Que siegue de día, del centro hacia fuera y con barra ahuyentadora; el coto puede compensarle o ayudarle.', ok: true, w: 'Así escapan perdices, liebres y nidadas.' },
          { t: 'Que queme los rastrojos después.', ok: false, w: 'La quema destruye el hábitat.' }] },
        ex: [
          { t: 'mc', q: '¿Qué paisaje agrícola favorece más la caza menor?', o: ['Un mosaico de parcelas pequeñas y variadas con lindes', 'Grandes parcelas sin lindes', 'Monocultivo con riego'], a: 0, e: 'Más variedad, más refugio y alimento.' },
          { t: 'tf', q: 'Los insecticidas pueden matar de hambre a los pollos de perdiz.', a: true, e: 'Porque se quedan sin insectos.' },
          { t: 'mc', q: '¿Cómo se siega para que escapen los animales?', o: ['Del centro hacia fuera', 'De fuera hacia el centro', 'Da igual'], a: 0, e: 'Así no se quedan atrapados en el centro.' },
          { t: 'match', q: 'Empareja la práctica con su efecto.', p: [['Lindes con vegetación', 'Refugio y cría'], ['Bebederos en verano', 'Agua para pollos y adultos'], ['Semillas tratadas', 'Riesgo de envenenamiento']], e: 'La agricultura decide la caza menor.' },
          { t: 'tf', q: 'La PAC no tiene ninguna medida que ayude a la fauna.', a: false, e: 'Sus ecorregímenes pagan algunas prácticas favorables.' },
          { t: 'open', q: 'Si pudieras cambiar tres cosas en el campo de tu zona para la caza menor, ¿cuáles serían?' }
        ],
        r: ['Más mosaico agrícola, más caza menor.', 'Lindes, barbechos, siembras, bebederos y siega del centro hacia fuera.', 'Insecticidas, semillas tratadas y quemas perjudican mucho.'],
        src: [ART, GWCT, MITECO]
      },
      // 16
      {
        id: 'm5-16', t: 'Fuera de España: perdiz gris, faisán y urogallo', min: 12, lvl: 3,
        obj: 'Conocer la caza menor de Europa y el mundo: faisán, perdiz gris, lagópodos y aves de Sudamérica.',
        c: [
          { h: 'Europa', p: '<ul><li><b>Faisán</b> (<i>Phasianus colchicus</i>): originario de Asia, introducido en media Europa. En el <b>Reino Unido</b> se sueltan decenas de millones cada año para el ojeo.</li><li><b>Perdiz gris</b> (<i>Perdix perdix</i>): fue la caza menor reina de Europa central; hoy ha caído drásticamente, y su recuperación es un caso de estudio del GWCT.</li><li><b>Lagópodo escocés</b> (red grouse): en los páramos de Escocia e Inglaterra se caza en ojeo desde el 12 de agosto («the Glorious Twelfth»).</li><li><b>Urogallo</b> (<i>Tetrao urogallus</i>): en España está <b>protegido</b> (el cantábrico, en peligro de extinción), pero se caza en Escandinavia y Rusia.</li></ul>' },
          { h: 'Sudamérica', p: '<p>En <b>Argentina</b> se caza la paloma torcaza (<i>Zenaida auriculata</i>), plaga agrícola, en cantidades enormes, y las «perdices», que en realidad son <b>tinamúes</b>, aves sin parentesco con nuestras perdices. Muchos cazadores españoles viajan allí para cazar palomas y patos.</p>' },
          { h: 'Lo que aprendemos', p: '<p>Donde la caza menor depende de <b>sueltas masivas</b>, la caza se mantiene, pero con costes ecológicos. Donde se apuesta por el <b>hábitat</b> y la gestión, como en las mejores fincas de perdiz gris, vuelve la caza silvestre.</p>' }
        ],
        v: [{ k: 'foto', w: 'Phasianus_colchicus', cap: 'Faisán común macho.', alt: 'Faisán macho', fb: 'migracion' }, { k: 'foto', w: 'Tetrao_urogallus', cap: 'Urogallo: protegido en España.', alt: 'Urogallo macho', fb: 'migracion' }, { k: 'foto', w: 'Lagopus_lagopus', cap: 'Lagópodo común, pariente del lagópodo escocés.', alt: 'Lagópodo', fb: 'migracion' }],
        fx: 'El <b>CIC</b> y la <b>FACE</b> promueven en Europa la caza menor basada en el hábitat. En <b>Dinamarca</b> y en los <b>Países Bajos</b>, los cotos cooperan con los agricultores para recuperar la perdiz gris.',
        caso: { s: 'Te invitan a una cacería de faisanes en el Reino Unido en la que se sueltan miles de aves y se esperan varios cientos de piezas.', q: '¿Qué tienes en cuenta?', o: [
          { t: 'Nada, cuantas más piezas, mejor.', ok: false, w: 'Hay que pensar en el destino de las piezas y en la ética del volumen.' },
          { t: 'Que las piezas se aprovechen, que la cacería cumpla los códigos de buenas prácticas y que tire a distancias razonables.', ok: true, w: 'Las asociaciones británicas tienen códigos estrictos sobre esto.' },
          { t: 'Que puedo llevar mi escopeta sin trámites.', ok: false, w: 'El Reino Unido no está en la UE: hacen falta permisos.' }] },
        ex: [
          { t: 'match', q: 'Empareja el ave con su lugar.', p: [['Faisán', 'Sueltas masivas en el Reino Unido'], ['Lagópodo escocés', 'Páramos de Escocia'], ['Urogallo', 'Protegido en España'], ['Tinamú', 'Sudamérica']], e: 'Caza menor por el mundo.' },
          { t: 'mc', q: '¿Qué se celebra el 12 de agosto en el Reino Unido?', o: ['La apertura del lagópodo escocés', 'La apertura del faisán', 'El día de la becada'], a: 0, e: '«The Glorious Twelfth».' },
          { t: 'tf', q: 'El urogallo se puede cazar en España.', a: false, e: 'Está protegido; el cantábrico, en peligro de extinción.' },
          { t: 'mc', q: 'Las «perdices» de Argentina son en realidad…', o: ['Tinamúes', 'Perdices rojas', 'Codornices'], a: 0, e: 'Aves sin parentesco con nuestras perdices.' },
          { t: 'tf', q: 'La perdiz gris ha caído drásticamente en Europa.', a: true, e: 'Por la agricultura intensiva.' },
          { t: 'open', q: '¿Qué te parece la caza menor basada en sueltas masivas frente a la caza silvestre?' }
        ],
        r: ['Faisán y perdiz gris en Europa; lagópodo escocés desde el 12 de agosto.', 'Urogallo protegido en España, cazable en Escandinavia.', 'En Argentina: palomas, patos y tinamúes.'],
        src: [GWCT, FACE, UICN]
      }
    ],
    examExtra: [
      { t: 'mc', q: '¿Cuál de estas especies está protegida?', o: ['Ganga ibérica', 'Paloma torcaz', 'Zorzal común'], a: 0, e: 'Ave esteparia protegida.' },
      { t: 'tf', q: 'La liebre deja a sus lebratos solos en el suelo y no están abandonados.', a: true, e: 'La madre los visita para darles de mamar.' },
      { t: 'mc', q: '¿Qué zorzal tiene los flancos rojizos?', o: ['Alirrojo', 'Charlo', 'Común'], a: 0, e: 'Y una ceja crema muy marcada.' },
      { t: 'mc', q: '¿Con qué se controlan legalmente los córvidos?', o: ['Con jaulas trampa autorizadas', 'Con veneno', 'Con lazos no selectivos'], a: 0, e: 'Solo métodos selectivos con autorización.' }
    ]
  });
})(window.CAZA);
