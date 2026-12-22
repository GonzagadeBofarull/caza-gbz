/* CAZA GBZ · Módulo 12 · Equipación, ópticas, perros y accesorios (contenido completo)
   Base: Ley 4/2026 de Caza y Pesca de la Comunidad de Madrid (prendas de alta visibilidad), Decisión 2007/98/CE y
   normativa de espectro (PMR446), Reglamento de Armas (transporte), Ley 7/2023 de bienestar animal, RFEC,
   Real Sociedad Canina de España y Fundación Artemisan. Las marcas no se recomiendan: se explican criterios. */
(function (C) {
  'use strict';
  const BOE_MAD = ['Ley 4/2026 de Caza y Pesca de la Comunidad de Madrid (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-18282'];
  const PMR = ['Ministerio para la Transformación Digital · uso común del espectro (PMR446)', 'https://avancedigital.mineco.gob.es/espectro/Paginas/index.aspx'];
  const L7 = ['Ley 7/2023 de protección de los derechos y el bienestar de los animales (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2023-7936'];
  const RSCE = ['Real Sociedad Canina de España', 'https://www.rsce.es/'];
  const RFEC = ['Real Federación Española de Caza', 'https://www.fecaza.com/'];
  const ART = ['Fundación Artemisan', 'https://www.fundacionartemisan.com/'];
  const GC = ['Guardia Civil · armas: transporte y documentación', 'https://www.guardiacivil.es/es/servicios/armasyexplosivo/index.html'];
  const M112 = ['Comunidad de Madrid · emergencias 112', 'https://www.comunidad.madrid/servicios/asuntos-sociales/112-comunidad-madrid'];

  C.content.register({
    id: 'm12', num: 12, status: 'full',
    title: 'Equipación, ópticas, perros y accesorios',
    short: 'Equipo y perros',
    badge: { name: 'Maestro de Caza', desc: 'Has completado el programa: dominas el equipo, los perros y el oficio' },
    intro: 'Ropa por capas, tejidos silenciosos, impermeabilidad, calzado, ópticas, cananas, cuchillería, emisoras y perros de caza.',
    lessons: [
      // 1
      {
        id: 'm12-01', t: 'El sistema de capas', min: 11, lvl: 1,
        obj: 'Combinar capa base, intermedia y exterior según la modalidad y el clima.',
        c: [
          { h: 'Tres capas', p: '<ul><li><b>Base</b>, pegada a la piel: saca el sudor hacia fuera. Lana merina o sintéticos técnicos. <b>Nunca algodón</b>: se empapa y enfría.</li><li><b>Intermedia</b>: aísla y guarda el calor. Forro polar, lana gruesa, chaleco de pluma o fibra.</li><li><b>Exterior</b>: protege del viento y la lluvia. Chaqueta con membrana impermeable y transpirable, o de tejido silencioso.</li></ul>' },
          { h: 'Según la modalidad', p: '<ul><li><b>Rececho o caza en mano</b>: andas y sudas. Capas finas, que te puedas quitar, y una exterior ligera en la mochila.</li><li><b>Montería o aguardo</b>: llegas sudado y luego pasas horas quieto. Ve ligero en la subida y <b>abrígate al llegar</b> al puesto, antes de enfriarte.</li></ul>' },
          { h: 'La regla', p: '<p>«Quítate una capa antes de sudar y póntela antes de tener frío». La humedad es la que enfría.</p>' }
        ],
        v: [{ k: 'dia', d: 'capas', cap: 'El sistema de tres capas.' }],
        fx: 'En <b>Escandinavia</b>, donde se espera al alce con -20 °C, la lana es la reina de las capas base e intermedias.',
        caso: { s: 'Subes 40 minutos a un puesto de montería en diciembre con todo el abrigo puesto. Llegas empapado.', q: '¿Qué deberías haber hecho?', o: [
          { t: 'Nada: así es la montería.', ok: false, w: 'El sudor te hará pasar frío todo el día.' },
          { t: 'Subir con poca ropa y la capa de abrigo en la mochila, y ponérmela al llegar.', ok: true, w: 'Controlar el sudor es la clave.' },
          { t: 'Llevar una camiseta de algodón.', ok: false, w: 'El algodón empeora el problema.' }] },
        ex: [
          { t: 'match', q: 'Empareja la capa con su función.', p: [['Base', 'Sacar el sudor'], ['Intermedia', 'Aislar'], ['Exterior', 'Proteger de viento y lluvia']], e: 'Tres capas.' },
          { t: 'tf', q: 'El algodón es una buena capa base para cazar.', a: false, e: 'Se empapa y enfría.' },
          { t: 'mc', q: '¿Qué haces al llegar al puesto tras una subida?', o: ['Ponerme la capa de abrigo antes de enfriarme', 'Esperar a tener frío', 'Quitarme ropa'], a: 0, e: 'Antes de enfriarte.' },
          { t: 'mc', q: '¿Qué material es bueno para la capa base?', o: ['Lana merina', 'Algodón', 'Vaquero'], a: 0, e: 'O sintéticos técnicos.' },
          { t: 'tf', q: 'La humedad del sudor es la que más enfría.', a: true, e: 'Por eso se controla el sudor.' },
          { t: 'open', q: 'Revisa tu ropa: ¿qué prendas tienes para cada capa?' }
        ],
        r: ['Base que saca el sudor, intermedia que aísla y exterior que protege.', 'Nada de algodón.', 'Quitarse ropa antes de sudar y ponérsela antes del frío.'],
        src: [RFEC, ART]
      },
      // 2
      {
        id: 'm12-02', t: 'Tejidos silenciosos y transpirables', min: 11, lvl: 2,
        obj: 'Elegir tejidos para rececho y aguardo: lana, forro polar, membranas.',
        c: [
          { h: 'El ruido delata', p: '<p>En el rececho y el aguardo, el roce de una chaqueta de nailon contra una rama o el «frú-frú» de un pantalón técnico puede espantar a un corzo a 80 m. Por eso importan los tejidos <b>silenciosos</b>.</p>' },
          { h: 'Los tejidos', p: '<ul><li><b>Lana</b> y <b>loden</b> (lana abatanada): silenciosos, abrigan aunque estén húmedos, resisten el roce y no se queman fácil con las chispas.</li><li><b>Forro polar</b> y <b>tejidos cepillados</b>: muy silenciosos, pero se enganchan en las zarzas y dejan pasar el viento.</li><li><b>Membranas</b> (impermeables y transpirables) con exterior de tejido suave o cepillado: el equilibrio entre silencio y protección.</li><li><b>Nailon</b> y tejidos duros: resistentes, pero ruidosos. Mejor para montería o batida, donde el ruido importa menos.</li></ul>' },
          { h: 'Olor y color', p: '<p>Los animales huelen y ven. Lava la ropa con jabón <b>sin perfume</b> y guárdala lejos de olores fuertes. Los colores apagados (verdes, marrones, grises) y los estampados de camuflaje rompen la silueta; pero ojo: en la <b>caza colectiva</b> manda la <b>alta visibilidad</b> (lección 4).</p>' }
        ],
        v: [{ k: 'dia', d: 'capas', cap: 'Elige el tejido de cada capa según la modalidad.' }],
        fx: 'El <b>loden</b> tirolés, de lana abatanada, se usa en los Alpes desde hace siglos para cazar el rebeco y el ciervo.',
        caso: { s: 'Vas a recechar corzo en primavera y solo tienes una chaqueta de nailon ruidosa.', q: '¿Qué haces?', o: [
          { t: 'Me la pongo igual.', ok: false, w: 'El ruido te delatará en la aproximación.' },
          { t: 'Uso un forro polar o una prenda de lana y llevo la chaqueta en la mochila por si llueve.', ok: true, w: 'Silencio en la aproximación.' },
          { t: 'Me voy sin chaqueta en pleno chaparrón.', ok: false, w: 'Mojado tampoco cazarás bien.' }] },
        ex: [
          { t: 'mc', q: '¿Qué tejido es más silencioso?', o: ['Forro polar o lana', 'Nailon duro', 'Plástico'], a: 0, e: 'Cepillados y lana.' },
          { t: 'tf', q: 'La lana abriga aunque esté húmeda.', a: true, e: 'Una gran ventaja.' },
          { t: 'mc', q: '¿Qué inconveniente tiene el forro polar?', o: ['Se engancha en las zarzas y deja pasar el viento', 'Es ruidoso', 'Pesa mucho'], a: 0, e: 'Por eso se combina.' },
          { t: 'mc', q: '¿Cómo se lava la ropa de caza?', o: ['Con jabón sin perfume', 'Con suavizante perfumado', 'No se lava'], a: 0, e: 'Los animales huelen.' },
          { t: 'tf', q: 'En la caza colectiva manda el camuflaje sobre la alta visibilidad.', a: false, e: 'Manda la seguridad.' },
          { t: 'open', q: '¿Qué prenda silenciosa te comprarías primero para recechar?' }
        ],
        r: ['El ruido del tejido delata en rececho y aguardo.', 'Lana, loden, forro polar y membranas con exterior suave.', 'Sin perfume y con colores apagados, salvo en caza colectiva.'],
        src: [RFEC, ART]
      },
      // 3
      {
        id: 'm12-03', t: 'Impermeabilidad y frío en el puesto', min: 11, lvl: 2,
        obj: 'Mantenerse seco y caliente en esperas largas.',
        c: [
          { h: 'Impermeable y transpirable', p: '<p>Una prenda impermeable se mide por la columna de agua que resiste (en milímetros; a partir de unos <b>10.000 mm</b> es buena para lluvia fuerte). La <b>transpirabilidad</b> indica cuánto vapor deja salir. Ninguna membrana saca todo el sudor si te mueves mucho.</p>' },
          { h: 'Quieto con frío', p: '<ul><li>Abrígate <b>al llegar</b>, antes de enfriarte.</li><li>Protege <b>cabeza, manos y pies</b>: gorro, guantes finos para disparar y manoplas encima, calcetines de lana.</li><li>Aíslate del <b>suelo</b>: un asiento o una esterilla. El suelo roba mucho calor.</li><li>Lleva <b>bebida caliente</b> y algo de comida.</li><li>Calentadores químicos para manos y pies.</li><li>Una prenda grande de abrigo que se pone encima de todo (tipo «parka de puesto»).</li></ul>' },
          { h: 'Hipotermia', p: '<p>Temblores fuertes, torpeza y confusión son señales de <b>hipotermia</b>. No es una broma en un aguardo de enero: si aparecen, deja el puesto (avisando por emisora en montería), muévete y busca calor.</p>' }
        ],
        v: [{ k: 'dia', d: 'capas', cap: 'En el puesto, la capa extra encima de todo.' }],
        fx: 'En <b>Alemania</b> se usan «Ansitzsäcke», sacos para las piernas en los puestos elevados durante las esperas invernales.',
        caso: { s: 'En un aguardo de enero a -3 °C empiezas a temblar sin parar y te cuesta mover los dedos.', q: '¿Qué haces?', o: [
          { t: 'Aguanto: el jabalí está a punto de llegar.', ok: false, w: 'Son señales de hipotermia y no podrás disparar con seguridad.' },
          { t: 'Dejo el puesto, me muevo, bebo algo caliente y busco calor.', ok: true, w: 'La seguridad va primero.' },
          { t: 'Me tomo una copa de licor para entrar en calor.', ok: false, w: 'El alcohol empeora la hipotermia y no se mezcla con armas.' }] },
        ex: [
          { t: 'num', q: '¿A partir de qué columna de agua (en mm) se considera buena una prenda para lluvia fuerte?', a: 10000, tol: 0, u: 'mm', e: 'Unos 10.000 mm.' },
          { t: 'tf', q: 'El suelo roba mucho calor si te sientas directamente en él.', a: true, e: 'Usa asiento o esterilla.' },
          { t: 'mc', q: '¿Qué señales indican hipotermia?', o: ['Temblores fuertes, torpeza y confusión', 'Sudor', 'Hambre'], a: 0, e: 'Hay que actuar.' },
          { t: 'tf', q: 'El alcohol ayuda contra el frío.', a: false, e: 'Empeora la hipotermia.' },
          { t: 'mc', q: '¿Qué guantes usas para disparar con frío?', o: ['Guantes finos con manoplas encima', 'Solo manoplas', 'Ninguno'], a: 0, e: 'Tacto para el disparador.' },
          { t: 'open', q: 'Prepara la lista de lo que llevarías a un aguardo de enero.' }
        ],
        r: ['Impermeable de unos 10.000 mm y transpirable.', 'Abrigo al llegar, cabeza, manos, pies, suelo y bebida caliente.', 'Hipotermia: temblores y torpeza; dejar el puesto y buscar calor.'],
        src: [M112, RFEC]
      },
      // 4
      {
        id: 'm12-04', t: 'Ropa de alta visibilidad', min: 10, lvl: 1,
        obj: 'Conocer las obligaciones legales y elegir prendas eficaces.',
        c: [
          { h: 'Por qué', p: '<p>Muchos accidentes de caza son por <b>no ver</b> a otra persona. Las prendas de alta visibilidad (naranja o amarillo fluorescente) hacen que te vean los compañeros a distancia, incluso entre el monte.</p>' },
          { h: 'Lo que dice la norma', p: '<p>En la <b>Comunidad de Madrid</b>, la Ley 4/2026 obliga a llevar prendas de alta visibilidad en las <b>cacerías colectivas</b> de caza mayor (montería, gancho, batida) a cazadores, postores, batidores y perreros. Otras comunidades tienen normas parecidas, y muchas organizaciones lo exigen igualmente. Consulta siempre la norma vigente.</p>' },
          { h: 'Qué llevar', p: '<ul><li>Chaleco, gorra o chaqueta naranja fluorescente bien visible <b>por delante y por detrás</b>.</li><li>Los perros de rehala, con collar o chaleco de alta visibilidad (protege también de disparos).</li><li>Los animales <b>no</b> ven el naranja como lo ves tú (lo perciben como un tono apagado), así que apenas te delata.</li></ul>' }
        ],
        v: [{ k: 'dia', d: 'zonas-seguridad', cap: 'La seguridad empieza por que te vean.' }],
        fx: 'En <b>Estados Unidos</b> la mayoría de estados exigen el «blaze orange» en la temporada de rifle desde hace décadas, y los accidentes por confusión bajaron mucho.',
        caso: { s: 'Te invitan a un gancho y no tienes chaleco naranja. Te dicen que «da igual, somos pocos».', q: '¿Qué haces?', o: [
          { t: 'Voy sin chaleco.', ok: false, w: 'En Madrid es obligatorio en caza colectiva y te pone en riesgo.' },
          { t: 'Consigo un chaleco o una gorra de alta visibilidad antes de ir.', ok: true, w: 'Obligatorio y seguro.' },
          { t: 'Me pongo ropa clara.', ok: false, w: 'No es lo mismo que la alta visibilidad.' }] },
        ex: [
          { t: 'tf', q: 'En Madrid la alta visibilidad es obligatoria en las cacerías colectivas de caza mayor.', a: true, e: 'Ley 4/2026.' },
          { t: 'mc', q: '¿Quiénes deben llevarla?', o: ['Cazadores, postores, batidores y perreros', 'Solo los batidores', 'Nadie'], a: 0, e: 'Todos los participantes.' },
          { t: 'tf', q: 'Los ciervos ven el naranja fluorescente igual que nosotros.', a: false, e: 'Lo ven como un tono apagado.' },
          { t: 'mc', q: '¿Dónde debe verse la prenda?', o: ['Por delante y por detrás', 'Solo por delante', 'Solo en la gorra'], a: 0, e: 'Desde cualquier lado.' },
          { t: 'mc', q: '¿Por qué llevan chaleco los perros de rehala?', o: ['Para que se vean y no reciban disparos', 'Por el frío', 'Por estética'], a: 0, e: 'Seguridad.' },
          { t: 'open', q: '¿Qué prenda de alta visibilidad te parece más práctica para ti?' }
        ],
        r: ['Muchos accidentes son por no ver a otra persona.', 'En Madrid, obligatoria en caza colectiva de mayor para todos.', 'Visible por delante y por detrás; también en los perros.'],
        src: [BOE_MAD, RFEC]
      },
      // 5
      {
        id: 'm12-05', t: 'Calzado de monte', min: 11, lvl: 2,
        obj: 'Elegir bota según terreno, peso, impermeabilidad y sujeción.',
        c: [
          { h: 'Tipos', p: '<ul><li><b>Bota ligera</b> o media caña: caza menor en llano, en mano o al salto. Cómoda para andar mucho.</li><li><b>Bota de montaña</b> de caña alta y suela rígida: rececho de montés o rebeco, terreno de roca y laderas fuertes. Sujeta el tobillo.</li><li><b>Bota de goma</b> o neopreno: zonas encharcadas, acuáticas, aguardos con barro.</li><li><b>Bota con membrana</b>: impermeable y transpirable para climas húmedos.</li></ul>' },
          { h: 'Qué mirar', p: '<ul><li><b>Suela</b> con buen agarre (tacos profundos) y que no resbale en piedra mojada.</li><li><b>Sujeción del tobillo</b> en terreno roto.</li><li><b>Peso</b>: cada gramo en el pie cansa más que en la espalda.</li><li><b>Silencio</b>: suelas blandas para recechar.</li><li><b>Horma</b>: pruébatelas por la tarde y con el calcetín de caza.</li></ul>' },
          { h: 'Estrenarlas', p: '<p><b>Nunca</b> estrenes unas botas en una cacería: ablándalas antes andando. Lleva calcetines de recambio y cuida las ampollas a tiempo.</p>' }
        ],
        v: [{ k: 'foto', w: 'Capra_pyrenaica', cap: 'El rececho de montés exige bota de montaña.', alt: 'Cabra montés en roquedo', fb: 'capas' }],
        fx: 'En los <b>Alpes</b>, los cazadores de rebeco usan botas de montaña rígidas compatibles con crampones para las laderas heladas.',
        caso: { s: 'Vas a recechar montés en Gredos con unas zapatillas de correr.', q: '¿Qué te dice el guarda?', o: [
          { t: 'Que son perfectas por ligeras.', ok: false, w: 'En roca y ladera no sujetan ni agarran.' },
          { t: 'Que necesitas botas de caña alta con suela rígida y buen agarre.', ok: true, w: 'Seguridad en terreno de montaña.' },
          { t: 'Que vayas en botas de goma.', ok: false, w: 'No sirven para roca.' }] },
        ex: [
          { t: 'match', q: 'Empareja el calzado con su uso.', p: [['Bota de montaña rígida', 'Rececho de montés'], ['Bota de goma', 'Zonas encharcadas'], ['Bota ligera', 'Caza menor en llano']], e: 'Cada terreno, su bota.' },
          { t: 'tf', q: 'Es buena idea estrenar las botas en una cacería.', a: false, e: 'Ablándalas antes.' },
          { t: 'mc', q: '¿Cuándo es mejor probarse unas botas?', o: ['Por la tarde, con el calcetín de caza', 'Por la mañana descalzo', 'Da igual'], a: 0, e: 'El pie está más hinchado.' },
          { t: 'mc', q: '¿Qué suela conviene para recechar?', o: ['Blanda y silenciosa', 'Dura y ruidosa', 'Lisa'], a: 0, e: 'Para no hacer ruido.' },
          { t: 'tf', q: 'El peso en el pie cansa más que en la espalda.', a: true, e: 'Por eso importa.' },
          { t: 'open', q: '¿Qué botas elegirías si solo pudieras tener un par?' }
        ],
        r: ['Ligera para llano, de montaña para roca, de goma para barro.', 'Agarre, sujeción, peso, silencio y horma.', 'Nunca estrenar botas en una cacería.'],
        src: [RFEC]
      },
      // 6
      {
        id: 'm12-06', t: 'Prismáticos', min: 12, lvl: 2,
        obj: 'Entender aumentos, diámetro, pupila de salida y elegir prismáticos.',
        c: [
          { h: 'Los números', p: '<p>Unos prismáticos <b>8×42</b> tienen <b>8 aumentos</b> y un objetivo de <b>42 mm</b> de diámetro. La <b>pupila de salida</b> es el diámetro dividido entre los aumentos: 42 ÷ 8 = <b>5,25 mm</b>. Cuanto mayor, más luminosa la imagen al amanecer y al anochecer (el ojo humano adulto abre unos 5–7 mm en la oscuridad).</p>' },
          { h: 'Cuál para qué', p: '<ul><li><b>8×42</b>: el comodín. Buen campo de visión, luminosos y fáciles de sostener.</li><li><b>10×42</b>: más detalle a distancia, para rececho en monte abierto.</li><li><b>8×56</b> o <b>7×50</b>: muy luminosos, para aguardo y caza en crepúsculo.</li><li><b>12×50</b> o más: para observar lejos, mejor con apoyo o trípode (tiemblan).</li></ul>' },
          { h: 'Calidad', p: '<p>Importan los <b>tratamientos</b> de las lentes, que sean <b>estancos</b> y rellenos de nitrógeno (no se empañan), y el <b>peso</b>. Unos buenos prismáticos duran toda la vida y son, para muchos, más importantes que el arma.</p>' }
        ],
        v: [{ k: 'dia', d: 'prismaticos', cap: 'Elegir prismáticos.' }],
        fx: 'En <b>Centroeuropa</b> los 8×56 son clásicos para esperar al jabalí en noches de luna desde el puesto elevado.',
        caso: { s: 'Vas a hacer sobre todo aguardos al anochecer y te ofrecen unos 10×25 pequeños o unos 8×56.', q: '¿Cuáles eliges?', o: [
          { t: 'Los 10×25: tienen más aumentos.', ok: false, w: 'Su pupila de salida es de 2,5 mm: muy oscuros al anochecer.' },
          { t: 'Los 8×56: pupila de salida de 7 mm, mucho más luminosos con poca luz.', ok: true, w: 'En aguardo manda la luminosidad.' },
          { t: 'Da igual.', ok: false, w: 'La diferencia con poca luz es enorme.' }] },
        ex: [
          { t: 'num', q: '¿Cuál es la pupila de salida de unos prismáticos 8×42?', a: 5.25, tol: 0.05, u: 'mm', e: '42 ÷ 8 = 5,25 mm.' },
          { t: 'num', q: '¿Y la de unos 8×56?', a: 7, tol: 0, u: 'mm', e: '56 ÷ 8 = 7 mm.' },
          { t: 'mc', q: '¿Qué significa el primer número (8 en 8×42)?', o: ['Los aumentos', 'El diámetro', 'El peso'], a: 0, e: '8 aumentos.' },
          { t: 'mc', q: '¿Qué prismáticos son más versátiles?', o: ['8×42', '20×80', '10×25'], a: 0, e: 'El comodín.' },
          { t: 'tf', q: 'A más aumentos, más difícil sostener la imagen sin apoyo.', a: true, e: 'Tiemblan más.' },
          { t: 'open', q: '¿Qué prismáticos elegirías tú y para qué modalidad?' }
        ],
        r: ['8×42: 8 aumentos y 42 mm de objetivo.', 'Pupila de salida = diámetro ÷ aumentos; más grande, más luz.', '8×42 comodín; 8×56 para crepúsculo; 10×42 para rececho.'],
        src: [RFEC, ART]
      },
      // 7
      {
        id: 'm12-07', t: 'Telescopios y telémetros', min: 11, lvl: 2,
        obj: 'Usar telescopio terrestre y telémetro para juzgar distancias y trofeos.',
        c: [
          { h: 'El telescopio terrestre', p: '<p>Un <b>telescopio</b> (por ejemplo, 20–60×80) permite ver un trofeo a 800 m o más y decidir si merece la pena la aproximación. Es imprescindible en el rececho de <b>montés</b> o <b>rebeco</b>. Se usa con <b>trípode</b> o bien apoyado en la mochila.</p>' },
          { h: 'El telémetro', p: '<p>El <b>telémetro láser</b> mide la distancia al animal. Calcular a ojo engaña mucho (en ladera, con niebla o en campo abierto). Algunos calculan la distancia <b>corregida por el ángulo</b> en ladera. Saber la distancia exacta permite decidir si el tiro está dentro de tu <b>alcance ético</b> y aplicar la caída de la bala.</p>' },
          { h: 'Integrados', p: '<p>Hay prismáticos con <b>telémetro integrado</b>. Son prácticos, pero más caros y pesados. Recuerda: en muchas comunidades los dispositivos de visión nocturna o térmica tienen restricciones, y nunca se montan en el arma si no está autorizado.</p>' }
        ],
        v: [{ k: 'dia', d: 'curva-tiro', cap: 'Conocer la distancia permite corregir la caída.' }, { k: 'dia', d: 'prismaticos', cap: 'Ópticas de observación.' }],
        fx: 'En <b>Asia central</b>, en la caza de grandes carneros y cabras a distancias muy largas, el telescopio y el telémetro son tan importantes como el rifle.',
        caso: { s: 'Ves un corzo en un rastrojo y crees que está a 150 m. El telémetro dice 260 m.', q: '¿Qué haces?', o: [
          { t: 'Le tiro como si estuviera a 150 m.', ok: false, w: 'La bala caería mucho por debajo.' },
          { t: 'Decido si 260 m está dentro de mi alcance ético; si no, intento acercarme.', ok: true, w: 'La distancia exacta manda la decisión.' },
          { t: 'Tiro un poco más alto a ojo.', ok: false, w: 'Sin saber la caída, es un tiro de suerte.' }] },
        ex: [
          { t: 'mc', q: '¿Para qué sirve el telescopio terrestre en el rececho?', o: ['Juzgar trofeos a mucha distancia', 'Disparar', 'Ver de noche'], a: 0, e: 'Antes de la aproximación.' },
          { t: 'tf', q: 'Calcular distancias a ojo es muy fiable en ladera.', a: false, e: 'Engaña mucho.' },
          { t: 'mc', q: '¿Qué ventaja tienen algunos telémetros en ladera?', o: ['Corrigen la distancia por el ángulo', 'Disparan solos', 'Ven de noche'], a: 0, e: 'Distancia de tiro real.' },
          { t: 'tf', q: 'El telescopio se usa mejor con trípode o apoyado.', a: true, e: 'Con tantos aumentos tiembla.' },
          { t: 'mc', q: '¿Qué te permite decidir la distancia exacta?', o: ['Si el tiro está en tu alcance ético', 'El calibre', 'El color del animal'], a: 0, e: 'Y corregir la caída.' },
          { t: 'open', q: 'Prueba a estimar distancias en el campo y compruébalas con un telémetro o un mapa. ¿Cuánto fallas?' }
        ],
        r: ['El telescopio juzga trofeos lejanos antes de la aproximación.', 'El telémetro mide la distancia real, también en ladera.', 'Distancia exacta: alcance ético y caída de la bala.'],
        src: [RFEC, ART]
      },
      // 8
      {
        id: 'm12-08', t: 'Visores: elección para cada modalidad', min: 12, lvl: 3,
        obj: 'Elegir aumentos, retícula y montura para montería o rececho.',
        c: [
          { h: 'Montería y batida', p: '<p>Reses a la carrera, a corta distancia y en monte cerrado: <b>pocos aumentos</b> (1–6× o 1–4×), mucho <b>campo de visión</b> y un <b>punto rojo iluminado</b> en el centro de la retícula. A 1× se tira con los dos ojos abiertos. También se usan miras de punto rojo sin aumentos.</p>' },
          { h: 'Rececho', p: '<p>Tiros más largos y meditados, con apoyo: visores <b>variables</b> como 2,5–15×50 o 3–18×56. Con retícula con referencias de caída o torreta balística (MOA o MRAD) para tiros largos.</p>' },
          { h: 'Aguardo', p: '<p>Poca luz: objetivo <b>grande</b> (50 o 56 mm), buena luminosidad y retícula <b>iluminada</b> fina, como 2–12×56.</p>' },
          { h: 'La montura', p: '<p>Una montura sólida (de puente, de raíl o desmontable de calidad) mantiene la <b>puesta a tiro</b>. Un buen visor en una mala montura no sirve. Tras un golpe, comprueba la puesta a tiro antes de cazar.</p>' }
        ],
        v: [{ k: 'dia', d: 'visores-modalidad', cap: 'Visor según la modalidad.' }, { k: 'dia', d: 'moa-mrad', cap: 'MOA y MRAD.' }],
        fx: 'En las <b>batidas</b> centroeuropeas («Drückjagd») se popularizaron los visores 1–6× con punto iluminado, hoy habituales en las monterías españolas.',
        caso: { s: 'Vas a tu primera montería con un visor fijo de 12 aumentos.', q: '¿Qué problema tendrás?', o: [
          { t: 'Ninguno: más aumentos, mejor puntería.', ok: false, w: 'A corta distancia y a la carrera no encontrarás la res en el visor.' },
          { t: 'Un campo de visión muy pequeño: me costará encontrar y seguir la res a la carrera. Mejor un 1–6× con punto iluminado.', ok: true, w: 'En montería, pocos aumentos.' },
          { t: 'Que la bala será más lenta.', ok: false, w: 'El visor no cambia la bala.' }] },
        ex: [
          { t: 'match', q: 'Empareja la modalidad con su visor.', p: [['Montería', '1–6× con punto iluminado'], ['Rececho', '2,5–15×50 con torreta'], ['Aguardo', '2–12×56 iluminado']], e: 'Visor según la modalidad.' },
          { t: 'tf', q: 'En montería conviene tirar a 1× con los dos ojos abiertos.', a: true, e: 'Para seguir a la res.' },
          { t: 'mc', q: '¿Qué importa más en el aguardo?', o: ['La luminosidad (objetivo grande)', 'Los aumentos máximos', 'El color del visor'], a: 0, e: 'Poca luz.' },
          { t: 'tf', q: 'Un buen visor compensa una mala montura.', a: false, e: 'La montura mantiene la puesta a tiro.' },
          { t: 'mc', q: '¿Qué haces tras un golpe fuerte al visor?', o: ['Comprobar la puesta a tiro', 'Nada', 'Cambiar el calibre'], a: 0, e: 'Antes de cazar.' },
          { t: 'open', q: 'Si solo tuvieras un rifle para montería y rececho, ¿qué visor le pondrías?' }
        ],
        r: ['Montería: 1–6× con punto iluminado.', 'Rececho: variable con torreta o retícula balística; aguardo: objetivo grande.', 'Montura sólida y comprobar la puesta a tiro tras un golpe.'],
        src: [RFEC, ART]
      },
      // 9
      {
        id: 'm12-09', t: 'Cananas, cartucheras y mochilas', min: 10, lvl: 1,
        obj: 'Organizar munición y equipo en el campo.',
        c: [
          { h: 'La munición', p: '<ul><li><b>Canana</b> o <b>cinturón cartuchera</b>: cartuchos de escopeta a mano en caza menor.</li><li><b>Cartuchera de rifle</b> o funda de culata: balas a mano, sin ruido.</li><li>Lleva <b>solo la munición del arma</b> que usas: confundir un cartucho de calibre 20 en una escopeta del 12 puede atascarse en el cañón y provocar un reventón si después se mete un 12.</li></ul>' },
          { h: 'La mochila', p: '<ul><li>Para rececho: mochila con <b>soporte para el rifle</b> y sitio para el abrigo.</li><li>Para montería: mochila o morral con asiento plegable.</li><li>Contenido básico: agua, comida, botiquín, linterna frontal, cuchillo, guantes, cuerda, bolsas, teléfono cargado, documentación.</li></ul>' },
          { h: 'Orden', p: '<p>Cada cosa, siempre en el mismo bolsillo. Al disparar o al rematar, no hay tiempo para buscar.</p>' }
        ],
        v: [{ k: 'dia', d: 'documentos', cap: 'La documentación también va en la mochila.' }],
        fx: 'En <b>Escandinavia</b> las mochilas de caza llevan a menudo un armazón para cargar cuartos de alce de vuelta al coche.',
        caso: { s: 'Llevas en el mismo bolsillo cartuchos del 12 y del 20 porque tienes dos escopetas.', q: '¿Qué riesgo hay?', o: [
          { t: 'Ninguno.', ok: false, w: 'Es uno de los accidentes clásicos con escopeta.' },
          { t: 'Que un cartucho del 20 se cuele en el cañón del 12, se quede atascado y, al meter un 12, reviente el cañón.', ok: true, w: 'Separa siempre las municiones.' },
          { t: 'Que pesen más.', ok: false, w: 'El riesgo es de seguridad.' }] },
        ex: [
          { t: 'tf', q: 'Es seguro mezclar cartuchos del 12 y del 20 en el mismo bolsillo.', a: false, e: 'Riesgo de reventón.' },
          { t: 'mc', q: '¿Qué lleva una mochila de rececho?', o: ['Soporte para el rifle y sitio para el abrigo', 'Solo comida', 'Nada'], a: 0, e: 'Para andar con comodidad.' },
          { t: 'mc', q: '¿Qué es una canana?', o: ['Un cinturón para llevar cartuchos', 'Un perro', 'Un tipo de bota'], a: 0, e: 'Para la caza menor.' },
          { t: 'tf', q: 'Conviene llevar cada cosa siempre en el mismo bolsillo.', a: true, e: 'Para no buscar en el momento clave.' },
          { t: 'mc', q: '¿Qué NO falta en la mochila básica?', o: ['Botiquín y linterna', 'Un altavoz', 'Un libro'], a: 0, e: 'Seguridad.' },
          { t: 'open', q: 'Haz la lista de tu mochila de montería.' }
        ],
        r: ['Canana o cartuchera para tener la munición a mano.', 'Nunca mezclar calibres: riesgo de reventón.', 'Mochila según modalidad y cada cosa en su sitio.'],
        src: [RFEC, GC]
      },
      // 10
      {
        id: 'm12-10', t: 'Cuchillería de caza', min: 11, lvl: 2,
        obj: 'Elegir y mantener cuchillos de remate, desuello y despiece.',
        c: [
          { h: 'Tipos', p: '<ul><li><b>Cuchillo de monte</b> o de remate: hoja fuerte de 15–20 cm, tradicional en montería y rehala. El remate con arma blanca solo es aceptable en situaciones concretas (perros agarrando la res) y por personas con experiencia; si es posible, se remata con el arma de fuego con seguridad.</li><li><b>Cuchillo de desuello</b>: hoja curva y corta (8–10 cm) para separar la piel.</li><li><b>Cuchillo de eviscerar</b>: punta roma o con gancho para abrir sin perforar las tripas.</li><li><b>Cuchillo de despiece</b> y <b>sierra</b> para huesos.</li></ul>' },
          { h: 'Aceros', p: '<p>El acero <b>inoxidable</b> resiste mejor la humedad; el <b>al carbono</b> afila más fácil pero se oxida. Lo importante es tener el cuchillo <b>afilado</b>: un cuchillo romo es más peligroso porque obliga a hacer fuerza y resbala.</p>' },
          { h: 'Transporte y mantenimiento', p: '<p>Lleva el cuchillo en su <b>funda</b>. Fuera de la actividad de caza, llevar cuchillos grandes en la vía pública puede estar sancionado. Límpialo y sécalo tras cada uso y afílalo con piedra o afilador.</p>' }
        ],
        v: [{ k: 'dia', d: 'primeros-60', cap: 'El cuchillo, protagonista de los primeros 60 minutos.' }],
        fx: 'El <b>cuchillo nórdico</b> tipo «puukko», de hoja corta y mango de madera, es el clásico de los cazadores finlandeses y suecos.',
        caso: { s: 'Al eviscerar, tu cuchillo está romo y tienes que hacer mucha fuerza.', q: '¿Qué riesgo corres?', o: [
          { t: 'Ninguno: así cortas con más cuidado.', ok: false, w: 'Un cuchillo romo resbala.' },
          { t: 'Que resbale y te cortes o perfores las tripas. Afílalo antes o usa otro.', ok: true, w: 'Afilado es más seguro.' },
          { t: 'Que se rompa la canal.', ok: false, w: 'El riesgo es para ti.' }] },
        ex: [
          { t: 'match', q: 'Empareja el cuchillo con su uso.', p: [['Desuello', 'Hoja curva y corta'], ['Eviscerar', 'Punta roma o con gancho'], ['Sierra', 'Cortar huesos']], e: 'Cada tarea, su herramienta.' },
          { t: 'tf', q: 'Un cuchillo romo es más seguro que uno afilado.', a: false, e: 'Resbala más.' },
          { t: 'mc', q: '¿Qué ventaja tiene el acero inoxidable?', o: ['Resiste la humedad', 'Afila mejor', 'Pesa menos'], a: 0, e: 'El de carbono afila más fácil.' },
          { t: 'tf', q: 'El cuchillo se transporta en su funda.', a: true, e: 'Siempre.' },
          { t: 'mc', q: '¿Cuándo es aceptable el remate con arma blanca?', o: ['En situaciones concretas, por personas con experiencia', 'Siempre', 'Nunca hay que rematar'], a: 0, e: 'Si es posible, con el arma de fuego.' },
          { t: 'open', q: '¿Qué juego de cuchillos te comprarías para empezar?' }
        ],
        r: ['Remate, desuello, eviscerado, despiece y sierra.', 'Afilado es más seguro que romo.', 'Siempre en funda, limpio y seco.'],
        src: [RFEC, ART]
      },
      // 11
      {
        id: 'm12-11', t: 'Emisoras y comunicación', min: 11, lvl: 2,
        obj: 'Usar emisoras con disciplina y conocer el marco legal de las frecuencias.',
        c: [
          { h: 'Para qué', p: '<p>En montería y batida, las <b>emisoras</b> coordinan el inicio y el final, avisan de reses heridas, de perros, de personas que entran en la mancha y de <b>emergencias</b>. Son una herramienta de <b>seguridad</b>.</p>' },
          { h: 'Las frecuencias', p: '<ul><li><b>PMR446</b>: frecuencias de uso común de 446 MHz, sin licencia, con potencia máxima de 0,5 W. Alcance corto (1–3 km en monte).</li><li><b>Otras bandas</b> (por ejemplo, VHF de mayor potencia): necesitan <b>autorización</b> o licencia. Usar equipos potentes sin licencia puede interferir servicios de emergencia y está sancionado.</li></ul>' },
          { h: 'Disciplina', p: '<ul><li>Mensajes <b>cortos</b> y claros.</li><li>Silencio salvo lo necesario: la emisora suena y espanta.</li><li>Prioridad absoluta a los mensajes de <b>emergencia</b> y de <b>seguridad</b>.</li><li>Comprueba la batería y el canal antes de salir.</li><li>Ten a mano el <b>112</b> y la ubicación de tu puesto (coordenadas).</li></ul>' }
        ],
        v: [{ k: 'dia', d: 'cartografia', cap: 'Ten tus coordenadas para una emergencia.' }],
        fx: 'En <b>Francia</b> y <b>Alemania</b> muchas batidas usan también aplicaciones con GPS para ver la posición de los perros y de los puestos.',
        caso: { s: 'En plena montería, un montero de un puesto cercano te llama por emisora: un compañero se ha caído y sangra mucho.', q: '¿Qué haces?', o: [
          { t: 'Sigo cazando y que se encargue otro.', ok: false, w: 'La emergencia es prioritaria.' },
          { t: 'Descargo el arma, aviso por emisora para parar la cacería en la zona y llamo al 112 con las coordenadas.', ok: true, w: 'Protocolo de emergencia.' },
          { t: 'Le digo que espere al final de la montería.', ok: false, w: 'Podría ser grave.' }] },
        ex: [
          { t: 'tf', q: 'Las emisoras PMR446 se pueden usar sin licencia.', a: true, e: 'Con potencia máxima de 0,5 W.' },
          { t: 'num', q: '¿Cuál es la potencia máxima de una emisora PMR446, en vatios?', a: 0.5, tol: 0, u: 'W', e: '0,5 W.' },
          { t: 'mc', q: '¿Qué mensajes tienen prioridad?', o: ['Emergencia y seguridad', 'Las reses vistas', 'Las bromas'], a: 0, e: 'Siempre.' },
          { t: 'tf', q: 'Usar emisoras potentes sin licencia está permitido en caza.', a: false, e: 'Necesitan autorización.' },
          { t: 'mc', q: '¿Qué tienes a mano para una emergencia?', o: ['El 112 y las coordenadas de tu puesto', 'Solo el móvil apagado', 'Nada'], a: 0, e: 'Para guiar a los servicios.' },
          { t: 'open', q: 'Escribe el mensaje que darías por emisora y al 112 si hay un herido en tu puesto.' }
        ],
        r: ['Las emisoras son una herramienta de seguridad.', 'PMR446 sin licencia (0,5 W); las potentes necesitan autorización.', 'Mensajes cortos, prioridad a la emergencia y 112 con coordenadas.'],
        src: [PMR, M112]
      },
      // 12
      {
        id: 'm12-12', t: 'Botiquín y kit de emergencia', min: 11, lvl: 2,
        obj: 'Preparar un botiquín para el cazador y para los perros.',
        c: [
          { h: 'Para el cazador', p: '<ul><li><b>Torniquete</b> y vendas compresivas (hemorragias graves por disparo o cuchillo).</li><li>Gasas, apósitos, esparadrapo, desinfectante.</li><li>Manta térmica.</li><li>Guantes, tijeras.</li><li>Analgésico, antihistamínico (picaduras) y tu medicación.</li><li>Silbato, linterna frontal y móvil cargado.</li></ul>' },
          { h: 'Para los perros', p: '<ul><li>Grapadora quirúrgica o material de sutura (solo si sabes usarlo) y vendas.</li><li>Desinfectante y suero fisiológico.</li><li>Pinzas para espinas y garrapatas.</li><li>Collar o bozal de emergencia.</li><li>El teléfono del <b>veterinario</b>.</li></ul><p>Las heridas de jabalí en los perros pueden ser muy graves: hay que cortar la hemorragia y llevarlos al veterinario cuanto antes.</p>' },
          { h: 'Saber usarlo', p: '<p>Un botiquín sirve de poco si no sabes usarlo. Hacer un <b>curso de primeros auxilios</b> (y, mejor aún, de control de hemorragias) es una de las mejores inversiones de un cazador.</p>' }
        ],
        v: [{ k: 'dia', d: 'tras-disparo', cap: 'Los primeros auxilios forman parte de la seguridad.' }],
        fx: 'En <b>Estados Unidos</b> se difunde la campaña «Stop the Bleed», que enseña a usar el torniquete; muchas asociaciones de cazadores la han adoptado.',
        caso: { s: 'Un perro de la rehala sale del monte con una herida profunda de colmillo en el costado, sangrando mucho.', q: '¿Qué haces primero?', o: [
          { t: 'Lo dejo descansar.', ok: false, w: 'La hemorragia puede ser mortal.' },
          { t: 'Presiono la herida con gasas o una venda compresiva para cortar la hemorragia y lo llevo al veterinario.', ok: true, w: 'Primero cortar la sangre.' },
          { t: 'Le doy agua.', ok: false, w: 'No es la prioridad.' }] },
        ex: [
          { t: 'mc', q: '¿Qué elemento es clave para una hemorragia grave en una extremidad?', o: ['Torniquete', 'Tirita', 'Crema'], a: 0, e: 'Y vendas compresivas.' },
          { t: 'tf', q: 'Una manta térmica debe estar en el botiquín.', a: true, e: 'Contra la hipotermia.' },
          { t: 'mc', q: '¿Qué haces primero con un perro con una herida de jabalí que sangra mucho?', o: ['Cortar la hemorragia', 'Dejarlo descansar', 'Bañarlo'], a: 0, e: 'Y llevarlo al veterinario.' },
          { t: 'tf', q: 'El botiquín sirve aunque no sepas usarlo.', a: false, e: 'Haz un curso de primeros auxilios.' },
          { t: 'match', q: 'Empareja el elemento con su uso.', p: [['Pinzas', 'Espinas y garrapatas'], ['Manta térmica', 'Hipotermia'], ['Venda compresiva', 'Hemorragias']], e: 'Botiquín.' },
          { t: 'open', q: 'Revisa tu botiquín: ¿qué le falta?' }
        ],
        r: ['Torniquete, vendas, manta térmica, guantes y medicación.', 'Para los perros: vendas, desinfectante, pinzas y el veterinario.', 'Un curso de primeros auxilios es la mejor inversión.'],
        src: [M112, RFEC]
      },
      // 13
      {
        id: 'm12-13', t: 'Razas de perros de caza', min: 12, lvl: 2,
        obj: 'Conocer razas de rastro, muestra, cobro, madriguera y rehala.',
        c: [
          { h: 'Por su trabajo', p: '<ul><li><b>Rehala</b> (montería): <b>podencos</b>, <b>mastines</b> y <b>alanos</b> (agarre, cada vez menos usados) y sus cruces. Levantan y mueven las reses.</li><li><b>Rastro</b>: <b>sabueso español</b>, <b>grifón</b>, beagle. Siguen el rastro y ladran (dan «voz»).</li><li><b>Sangre</b>: perros especialistas en seguir reses heridas, como el <b>teckel</b> o el <b>sabueso de Baviera</b>.</li><li><b>Muestra</b>: <b>perdiguero de Burgos</b>, <b>pointer</b>, <b>setter</b>, <b>braco</b>, <b>epagneul bretón</b>, <b>drahthaar</b>. Se quedan quietos señalando la pieza.</li><li><b>Levantadores y cobradores</b>: <b>springer spaniel</b>, <b>cocker</b>, <b>labrador</b>, <b>golden</b>. Levantan la pieza y la cobran.</li><li><b>Madriguera</b>: <b>teckel</b>, <b>fox terrier</b>.</li><li><b>Carrera</b>: <b>galgo español</b> (caza de la liebre en carrera).</li></ul>' },
          { h: 'Razas españolas', p: '<p>España tiene razas propias reconocidas: <b>podenco andaluz</b>, <b>podenco ibicenco</b>, <b>podenco canario</b>, <b>sabueso español</b>, <b>perdiguero de Burgos</b>, <b>galgo español</b>, <b>alano español</b> y <b>perro de agua español</b>, entre otras.</p>' }
        ],
        v: [{ k: 'dia', d: 'razas-perros', cap: 'Razas de perros por su trabajo.' }, { k: 'foto', w: 'Perdiguero_de_Burgos', cap: 'Perdiguero de Burgos, raza española de muestra.', alt: 'Perdiguero de Burgos', fb: 'razas-perros' }],
        fx: 'En <b>Alemania</b> los perros de sangre («Schweißhunde») tienen que pasar pruebas oficiales, y en muchas zonas su uso es obligatorio para buscar reses heridas.',
        caso: { s: 'En tu coto de perdiz te ofrecen un podenco o un perdiguero de Burgos.', q: '¿Cuál eliges para cazar perdiz al salto y en mano?', o: [
          { t: 'El podenco: es de rehala.', ok: false, w: 'Es más propio de conejo o de montería.' },
          { t: 'El perdiguero de Burgos: es un perro de muestra, ideal para la perdiz.', ok: true, w: 'Muestra la pieza antes de levantarla.' },
          { t: 'Ninguno: no hace falta perro.', ok: false, w: 'Un buen perro multiplica la caza y el cobro.' }] },
        ex: [
          { t: 'match', q: 'Empareja la raza con su trabajo.', p: [['Perdiguero de Burgos', 'Muestra'], ['Teckel', 'Madriguera y sangre'], ['Labrador', 'Cobro'], ['Galgo español', 'Carrera']], e: 'Cada raza, su trabajo.' },
          { t: 'mc', q: '¿Qué hace un perro de muestra?', o: ['Se queda quieto señalando la pieza', 'Ladra persiguiendo', 'Agarra a la res'], a: 0, e: 'Muestra.' },
          { t: 'tf', q: 'El sabueso español es una raza de rastro.', a: true, e: 'Da voz en el rastro.' },
          { t: 'mc', q: '¿Qué perro se usa para buscar reses heridas?', o: ['Perro de sangre', 'Pointer', 'Galgo'], a: 0, e: 'Teckel, sabueso de Baviera.' },
          { t: 'mc', q: '¿Cuál es una raza española?', o: ['Podenco andaluz', 'Pointer', 'Setter inglés'], a: 0, e: 'Las otras son británicas.' },
          { t: 'open', q: '¿Qué raza elegirías para el tipo de caza que más te gusta?' }
        ],
        r: ['Rehala, rastro, sangre, muestra, cobro, madriguera y carrera.', 'Muestra para la perdiz; sangre para reses heridas.', 'España tiene razas propias: podencos, sabueso, perdiguero, galgo y alano.'],
        src: [RSCE, RFEC]
      },
      // 14
      {
        id: 'm12-14', t: 'Educación del perro de caza', min: 12, lvl: 2,
        obj: 'Iniciar a un cachorro y trabajar obediencia, rastro y cobro.',
        c: [
          { h: 'Las bases', p: '<ul><li><b>Socialización</b> (de 2 a 4 meses): gente, ruidos, coche, otros perros, el campo.</li><li><b>Obediencia</b>: llamada, «quieto», «junto», «suelta». Sin obediencia no hay perro de caza seguro.</li><li><b>Refuerzo positivo</b>: premiar lo bueno, con sesiones cortas y frecuentes. El castigo duro arruina perros.</li></ul>' },
          { h: 'Lo específico', p: '<ul><li><b>Habituación al disparo</b>: poco a poco, de lejos y asociado a algo bueno (comida, juego). Nunca un disparo de cerca a un cachorro asustado.</li><li><b>Cobro</b>: juegos con un dummy (muñeco) o una pluma, que traiga a la mano.</li><li><b>Muestra</b>: con alas o piezas en zonas de adiestramiento autorizadas.</li><li><b>Rastro</b>: rastros artificiales de sangre o de pieles, aumentando la dificultad.</li></ul>' },
          { h: 'Paciencia y ley', p: '<p>Un perro tarda <b>uno o dos años</b> en estar hecho. El adiestramiento con piezas vivas y el campeo fuera de temporada solo se pueden hacer en <b>zonas</b> y <b>fechas autorizadas</b> (las órdenes de vedas lo regulan). En época de cría, el perro suelto puede dañar mucha fauna.</p>' }
        ],
        v: [{ k: 'dia', d: 'razas-perros', cap: 'Cada tipo de perro, su adiestramiento.' }],
        fx: 'En <b>Alemania</b> los perros de caza pasan pruebas de aptitud escalonadas («Jugendprüfung», «Gebrauchsprüfung») antes de considerarse plenamente útiles.',
        caso: { s: 'Para habituar a tu cachorro al disparo, un amigo propone dispararle al lado de golpe «para que se acostumbre».', q: '¿Qué haces?', o: [
          { t: 'Le dejo: así aprende rápido.', ok: false, w: 'Puede volverlo miedoso para siempre.' },
          { t: 'Lo habitúo poco a poco: disparos lejanos asociados a comida o juego, acercándolos con el tiempo.', ok: true, w: 'Habituación progresiva.' },
          { t: 'No lo habitúo nunca.', ok: false, w: 'Un perro de caza necesita tolerar el disparo.' }] },
        ex: [
          { t: 'ord', q: 'Ordena la educación de un cachorro.', o: ['Socialización', 'Obediencia básica', 'Habituación al disparo', 'Trabajo específico (cobro, muestra o rastro)', 'Caza real'], e: 'De lo básico a lo específico.' },
          { t: 'tf', q: 'El castigo duro es la mejor forma de educar a un perro de caza.', a: false, e: 'Mejor el refuerzo positivo.' },
          { t: 'mc', q: '¿Cuál es la orden más importante?', o: ['La llamada', 'Sentado', 'Dar la pata'], a: 0, e: 'Sin llamada no hay seguridad.' },
          { t: 'tf', q: 'El adiestramiento fuera de temporada solo se puede hacer en zonas y fechas autorizadas.', a: true, e: 'Lo regulan las órdenes de vedas.' },
          { t: 'num', q: '¿Hasta qué edad en meses dura la etapa clave de socialización? (valor máximo aproximado)', a: 4, tol: 0, u: 'meses', e: 'De 2 a 4 meses.' },
          { t: 'open', q: 'Diseña un plan de un mes para enseñar el cobro a un cachorro.' }
        ],
        r: ['Socialización, obediencia y refuerzo positivo.', 'Habituación al disparo progresiva; cobro, muestra o rastro.', 'Paciencia y adiestramiento solo en zonas y fechas autorizadas.'],
        src: [RSCE, RFEC]
      },
      // 15
      {
        id: 'm12-15', t: 'Salud y bienestar del perro de caza', min: 12, lvl: 2,
        obj: 'Prevenir lesiones, golpes de calor, leishmaniosis y heridas de jabalí; marco legal de los perros de caza.',
        c: [
          { h: 'Riesgos', p: '<ul><li><b>Golpe de calor</b>: el mayor riesgo en septiembre y en caza menor. Jadeo exagerado, tambaleo, encías muy rojas. Sombra, agua y enfriar con agua (no helada) y al veterinario.</li><li><b>Heridas de jabalí</b>: chalecos protectores y collares de localización en rehala.</li><li><b>Espigas</b> (en oídos, nariz y entre dedos): revisar tras cada jornada en verano.</li><li><b>Leishmaniosis</b>, transmitida por mosquitos flebótomos: collares o pipetas repelentes y vacuna.</li><li><b>Garrapatas</b> y otros parásitos: desparasitación.</li><li><b>Hidatidosis</b>: no darles vísceras crudas.</li><li><b>Envenenamientos</b> por cebos ilegales: avisar a los agentes.</li></ul>' },
          { h: 'Bienestar', p: '<p>Alimentación adecuada a su trabajo, refugio limpio y abrigado, cuidados veterinarios, ejercicio todo el año y una <b>vejez digna</b>. El abandono o maltrato de perros de caza es delito y daña gravemente la imagen de la caza.</p>' },
          { h: 'El marco legal', p: '<p>La <b>Ley 7/2023</b> de bienestar animal dejó fuera de su ámbito a los perros que se usan en la actividad cinegética, aunque siguen protegidos por el Código Penal (maltrato y abandono) y por las normas autonómicas. Todos deben tener <b>microchip</b>, vacunas y su documentación al día. Es un marco que puede cambiar: consulta la norma vigente.</p>' }
        ],
        v: [{ k: 'dia', d: 'razas-perros', cap: 'Cada perro, su cuidado.' }],
        fx: 'En el <b>Reino Unido</b> los perros de trabajo (labradores, spaniels) tienen una larga tradición de pruebas de campo con estrictas normas de bienestar.',
        caso: { s: 'Cazando perdiz en septiembre a mediodía, tu perro jadea muchísimo, se tambalea y tiene las encías muy rojas.', q: '¿Qué haces?', o: [
          { t: 'Sigo cazando: ya se recuperará.', ok: false, w: 'Es un golpe de calor y puede morir.' },
          { t: 'Paro, lo llevo a la sombra, le doy agua, lo enfrío con agua no helada y voy al veterinario.', ok: true, w: 'Es una urgencia.' },
          { t: 'Lo meto en el coche cerrado al sol.', ok: false, w: 'Lo empeoraría.' }] },
        ex: [
          { t: 'mc', q: '¿Qué transmiten los mosquitos flebótomos?', o: ['Leishmaniosis', 'Rabia', 'Triquina'], a: 0, e: 'Collares, pipetas y vacuna.' },
          { t: 'tf', q: 'Tras cada jornada de verano conviene revisar al perro en busca de espigas.', a: true, e: 'Oídos, nariz y dedos.' },
          { t: 'mc', q: '¿Qué señales indican golpe de calor?', o: ['Jadeo exagerado, tambaleo y encías muy rojas', 'Hambre', 'Sueño normal'], a: 0, e: 'Es una urgencia.' },
          { t: 'tf', q: 'Los perros de caza deben tener microchip y vacunas al día.', a: true, e: 'Obligatorio.' },
          { t: 'tf', q: 'Como la Ley 7/2023 excluye a los perros de caza, su abandono no es delito.', a: false, e: 'El Código Penal sigue castigando el maltrato y el abandono.' },
          { t: 'open', q: '¿Cómo planificarías la vejez de un perro de caza que ya no puede cazar?' }
        ],
        r: ['Golpe de calor, heridas de jabalí, espigas, leishmaniosis y parásitos.', 'Bienestar todo el año y vejez digna; maltrato y abandono son delito.', 'Ley 7/2023 excluye a los perros de caza; microchip y vacunas siempre.'],
        src: [L7, RSCE]
      },
      // 16
      {
        id: 'm12-16', t: 'Fuera de España: equipo para cacerías internacionales', min: 12, lvl: 3,
        obj: 'Preparar el equipo para viajes de caza: clima, transporte de armas y ópticas.',
        c: [
          { h: 'Clima y terreno', p: '<ul><li><b>Escandinavia</b> en otoño: frío, humedad y esperas largas. Lana, botas impermeables y ropa de abrigo.</li><li><b>África</b>: calor de día, frío al amanecer, polvo. Colores neutros (caqui, verde oliva), nada de azul ni negro (atraen a la mosca tse-tse en algunas zonas), botas ligeras y silenciosas.</li><li><b>Asia central</b> o los <b>Alpes</b>: altura, frío extremo, nieve. Equipo de montaña.</li><li><b>Argentina</b>: berrea en otoño austral (marzo-abril), mañanas frías.</li></ul>' },
          { h: 'Armas y ópticas', p: '<ul><li>En la UE, la <b>Tarjeta Europea de Arma de Fuego</b> y la invitación de la cacería.</li><li>Fuera de la UE, el <b>permiso de importación temporal</b> del país (puede tardar meses) y el de la <b>Guardia Civil</b> para salir.</li><li>Maleta <b>rígida</b> con candado para el arma, la munición por separado (en avión, normalmente hasta <b>5 kg</b> y en su embalaje, según la aerolínea).</li><li>Comprueba la <b>puesta a tiro</b> al llegar: los golpes del viaje la mueven.</li><li>Muchos cazadores prefieren <b>alquilar</b> el arma en el destino para evitar trámites.</li></ul>' },
          { h: 'Salud', p: '<p>Vacunas, profilaxis (malaria en algunas zonas de África) y seguro de viaje con evacuación.</p>' }
        ],
        v: [{ k: 'dia', d: 'viaje-armas', cap: 'Viajar con armas.' }],
        fx: 'Los organizadores internacionales serios envían una <b>lista de equipo</b> según el destino; síguela, porque conocen bien el terreno.',
        caso: { s: 'Te vas a cazar a Namibia en un mes y aún no has pedido el permiso de importación del rifle.', q: '¿Qué haces?', o: [
          { t: 'Lo pido en el aeropuerto al llegar.', ok: false, w: 'Muchos países no lo permiten y te quedarías sin arma.' },
          { t: 'Consulto con el organizador: si no llega a tiempo, alquilo un arma allí.', ok: true, w: 'Alternativa práctica y legal.' },
          { t: 'Llevo el rifle desmontado en la maleta sin declararlo.', ok: false, w: 'Sería ilegal.' }] },
        ex: [
          { t: 'mc', q: '¿Qué documento permite viajar con armas dentro de la UE?', o: ['La Tarjeta Europea de Arma de Fuego', 'El pasaporte', 'La licencia de caza de Madrid'], a: 0, e: 'Con la invitación de la cacería.' },
          { t: 'tf', q: 'Al llegar al destino conviene comprobar la puesta a tiro.', a: true, e: 'El viaje la mueve.' },
          { t: 'mc', q: '¿Qué colores evitarías en algunas zonas de África?', o: ['Azul y negro', 'Caqui', 'Verde oliva'], a: 0, e: 'Atraen a la mosca tse-tse.' },
          { t: 'num', q: '¿Cuántos kg de munición se suelen permitir en avión, según la aerolínea?', a: 5, tol: 0, u: 'kg', e: 'Normalmente hasta 5 kg.' },
          { t: 'tf', q: 'Alquilar un arma en el destino puede evitar muchos trámites.', a: true, e: 'Opción práctica.' },
          { t: 'open', q: 'Elige un destino de caza y prepara la lista de equipo y documentación.' }
        ],
        r: ['Ropa y calzado según clima y terreno del destino.', 'Tarjeta Europea en la UE; permisos de importación fuera, maleta rígida y munición aparte.', 'Comprobar la puesta a tiro al llegar; vacunas y seguro de evacuación.'],
        src: [GC, RFEC]
      }
    ],
    examExtra: [
      { t: 'num', q: '¿Cuál es la pupila de salida de unos prismáticos 10×42?', a: 4.2, tol: 0.05, u: 'mm', e: '42 ÷ 10 = 4,2 mm.' },
      { t: 'tf', q: 'Las emisoras PMR446 necesitan licencia.', a: false, e: 'Son de uso común, hasta 0,5 W.' },
      { t: 'mc', q: '¿Qué visor es más adecuado para montería?', o: ['1–6× con punto iluminado', 'Fijo de 12×', '6–24×56'], a: 0, e: 'Pocos aumentos y mucho campo.' },
      { t: 'mc', q: '¿Qué tejido NO conviene como capa base?', o: ['Algodón', 'Lana merina', 'Sintético técnico'], a: 0, e: 'Se empapa y enfría.' }
    ]
  });
})(window.CAZA);
