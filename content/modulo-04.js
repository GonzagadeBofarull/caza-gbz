/* CAZA GBZ · Módulo 4 · Armas, munición y balística aplicada (contenido completo)
   Base: Reglamento de Armas (RD 137/1993 y modificaciones), temarios oficiales de la Guardia Civil para las licencias D y E,
   Reglamento (UE) 2021/57 sobre el plomo en humedales, C.I.P. (bancos de pruebas), RFEC, Fundación Artemisan y FACE. */
(function (C) {
  'use strict';
  const GC = n => ['Guardia Civil · temario oficial del examen de armas, tema ' + n, 'https://web.guardiacivil.es/export/sites/guardiaCivil/documentos/iarmas/temarios/tema' + n + '_es.pdf'];
  const RA = ['Reglamento de Armas, RD 137/1993 (BOE, texto consolidado)', 'https://www.boe.es/buscar/act.php?id=BOE-A-1993-6202'];
  const LO = ['Ley Orgánica 4/2015 de protección de la seguridad ciudadana (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-3442'];
  const PB = ['Reglamento (UE) 2021/57: munición de plomo en humedales (EUR-Lex)', 'https://eur-lex.europa.eu/eli/reg/2021/57/oj'];
  const DIR = ['Directiva (UE) 2021/555 sobre el control de las armas (EUR-Lex)', 'https://eur-lex.europa.eu/eli/dir/2021/555/oj'];
  const CIP = ['C.I.P. · Comisión Internacional Permanente para la prueba de armas', 'https://www.cip-bobp.org/'];
  const RFEC = ['Real Federación Española de Caza', 'https://www.fecaza.com/'];
  const ART = ['Fundación Artemisan', 'https://www.fundacionartemisan.com/'];
  const FACE = ['FACE · Federación de Asociaciones de Caza de la UE', 'https://www.face.eu/'];
  const BOE_MAD = ['Ley 4/2026 de Caza y Pesca de la Comunidad de Madrid (BOE)', 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-18282'];

  C.content.register({
    id: 'm4', num: 4, status: 'full',
    title: 'Armas, munición y balística aplicada',
    short: 'Armas y balística',
    badge: { name: 'Maestro Armero', desc: 'Conoces tus armas, su munición y cómo se comporta el proyectil' },
    intro: 'Escopetas y rifles, calibres, cartuchería, puntas, retroceso, puesta a tiro, ópticas de puntería y mantenimiento, con el temario del examen de armas integrado.',
    lessons: [
      // 1
      {
        id: 'm4-01', t: 'Anatomía de la escopeta', min: 12, lvl: 1,
        obj: 'Identificar cañones, báscula, llaves, expulsores, chokes y culata, y sus variantes (paralelas, superpuestas, semiautomáticas).',
        c: [
          { h: 'Las tres partes', p: '<p>Toda escopeta tiene tres conjuntos: los <b>cañones</b>, el <b>mecanismo</b> (la <b>báscula</b> en las basculantes, el <b>cajón</b> en las de corredera o semiautomáticas) y la <b>culata</b>. El cañón es de <b>ánima lisa</b>: dispara perdigones o una bala de escopeta.</p>' },
          { h: 'Las piezas que debes nombrar', p: '<ul><li><b>Llaves</b>: el mecanismo de disparo (martillos, muelles, fiadores). Hay llaves de <b>cajón</b> (Anson) y llaves <b>desmontables o de pletina</b> (Holland & Holland).</li><li><b>Disparadores</b>: uno por cañón, o un <b>monogatillo</b> con selector.</li><li><b>Extractores</b> o <b>expulsores</b>: sacan las vainas al abrir; los expulsores las lanzan solo si se han disparado.</li><li><b>Seguro</b>: en muchas escopetas bloquea solo los disparadores, no los martillos.</li><li><b>Banda</b>: la regla superior que guía la mirada.</li><li><b>Guardamanos</b>: la madera delantera que sujeta los cañones a la báscula.</li><li><b>Choke</b>: el estrechamiento de la boca, fijo o intercambiable.</li></ul>' },
          { h: 'Tipos', p: '<ul><li><b>Paralelas</b> (yuxtapuestas): dos cañones lado a lado. La escopeta clásica española de perdiz.</li><li><b>Superpuestas</b>: un cañón sobre otro. Una sola línea de mira, muy usadas en tiro y caza.</li><li><b>Semiautomáticas</b>: recargan con los gases o la inercia. Para cazar aves, el cargador se limita a <b>dos cartuchos</b> (tres en total con el de la recámara).</li><li><b>De corredera</b> (repetición) y <b>monotiro</b>.</li></ul>' }
        ],
        v: [{ k: 'dia', d: 'escopeta-partes', cap: 'Partes de una escopeta de dos cañones.' }, { k: 'foto', w: 'Escopeta_de_dos_cañones', cap: 'Báscula abierta de una escopeta de dos cañones.', alt: 'Escopeta de dos cañones abierta', fb: 'escopeta-partes' }],
        fx: 'En <b>Reino Unido</b> la escopeta paralela de llaves desmontables (Purdey, Holland & Holland, Boss) es una institución. <b>Eibar</b> fue, durante más de un siglo, uno de los grandes centros mundiales de fabricación de escopetas finas.',
        caso: { s: 'Un compañero te deja su paralela para la media veda. Al cerrarla notas que el seguro está puesto, y él te dice: «tranquilo, con el seguro no se dispara aunque se caiga».', q: '¿Qué le respondes?', o: [
          { t: 'Que tiene razón: con el seguro puesto no hay peligro.', ok: false, w: 'En muchas escopetas el seguro solo bloquea los disparadores: un golpe puede liberar los martillos.' },
          { t: 'Que el seguro es una ayuda, no una garantía: la escopeta se lleva abierta o descargada hasta el momento de cazar.', ok: true, w: 'La única escopeta segura es la abierta y descargada.' },
          { t: 'Que basta con quitarle un cartucho.', ok: false, w: 'Con un cartucho en la recámara el riesgo sigue ahí.' }] },
        ex: [
          { t: 'match', q: 'Empareja cada pieza con su función.', p: [['Báscula', 'Aloja el mecanismo y articula los cañones'], ['Expulsores', 'Lanzan las vainas disparadas al abrir'], ['Guardamanos', 'Sujeta los cañones a la báscula'], ['Choke', 'Estrecha la boca del cañón']], e: 'Son las piezas básicas de la escopeta.' },
          { t: 'mc', q: '¿Cuál es la diferencia entre una escopeta paralela y una superpuesta?', o: ['La posición de los cañones: lado a lado o uno sobre otro', 'El calibre', 'Que la superpuesta es semiautomática'], a: 0, e: 'Paralelas o yuxtapuestas frente a superpuestas.' },
          { t: 'tf', q: 'En muchas escopetas el seguro bloquea solo los disparadores, así que un golpe fuerte puede producir el disparo.', a: true, e: 'Por eso el seguro nunca sustituye a llevarla abierta o descargada.' },
          { t: 'num', q: 'Una escopeta semiautomática para cazar aves: ¿cuántos cartuchos puede llevar en total, contando el de la recámara?', a: 3, tol: 0, u: 'cartuchos', e: 'Dos en el cargador y uno en la recámara.' },
          { t: 'mc', q: '¿Qué hace un expulsor frente a un extractor?', o: ['Lanza fuera solo las vainas disparadas', 'Impide abrir la escopeta', 'Bloquea el disparador'], a: 0, e: 'El extractor solo las saca un poco; el expulsor lanza las disparadas.' },
          { t: 'open', q: '¿Qué tipo de escopeta te parece más adecuada para empezar en caza menor y por qué?' }
        ],
        r: ['Cañones, mecanismo (báscula o cajón) y culata.', 'Paralelas, superpuestas, semiautomáticas, de corredera y monotiro.', 'El seguro es una ayuda, no una garantía.'],
        src: [GC(1), RA, RFEC]
      },
      // 2
      {
        id: 'm4-02', t: 'Anatomía del rifle', min: 12, lvl: 1,
        obj: 'Conocer cerrojo, recámara, cañón, cargador, disparador y sistemas (cerrojo, rectilíneo, palanca, semiautomático, express).',
        c: [
          { h: 'Las partes', p: '<p>El rifle tiene el <b>cañón rayado</b>: unas estrías helicoidales hacen girar la bala y la estabilizan. Detrás está la <b>recámara</b>, donde se aloja el cartucho, y el <b>cajón de mecanismos</b> con el sistema de cierre. Debajo, el <b>cargador</b> (fijo o extraíble) y el <b>disparador</b> con su guardamonte. La <b>culata</b> puede llevar <b>carrillera</b> para apoyar la mejilla a la altura del visor.</p>' },
          { h: 'Los sistemas', p: '<ul><li><b>Cerrojo</b> (giro y tirón): el clásico Mauser 98. Robusto y preciso. El cazador lo maneja con el manubrio.</li><li><b>Rectilíneo</b> (straight-pull): se recarga tirando del cerrojo hacia atrás sin girarlo. Muy rápido, muy usado en montería.</li><li><b>Palanca</b>: se recarga con una palanca bajo el guardamonte.</li><li><b>Semiautomático</b>: recarga con los gases. Uno por cada presión del disparador.</li><li><b>Express</b> (dos cañones rayados) y <b>combinadas</b> (cañones lisos y rayados): tradición centroeuropea, segundo tiro inmediato.</li><li><b>Monotiro</b> o basculante: un único cartucho.</li></ul>' },
          { h: 'Las armas automáticas, no', p: '<p>Un arma <b>automática</b> dispara en ráfaga con una sola presión: está <b>prohibida</b> para particulares. No la confundas con la <b>semiautomática</b>.</p>' }
        ],
        v: [{ k: 'dia', d: 'rifle-partes', cap: 'Partes de un rifle de cerrojo con visor.' }, { k: 'foto', w: 'Cerrojo_(arma)', cap: 'Cerrojo del sistema Mauser 98, base de muchos rifles de caza.', alt: 'Cerrojo de un rifle Mauser', fb: 'rifle-partes' }],
        fx: 'El rifle de <b>palanca</b> es un símbolo de la caza en Norteamérica. En <b>Alemania y Austria</b> son tradicionales los <b>drilling</b> (dos cañones lisos y uno rayado) y los <b>express</b> en cacerías de batida.',
        caso: { s: 'Vas a tu primera montería con un rifle de cerrojo. Te ofrecen cambiarlo por un rectilíneo prestado que nunca has usado.', q: '¿Qué haces?', o: [
          { t: 'Acepto: el rectilíneo es más rápido.', ok: false, w: 'Un arma desconocida el día de la cacería es una fuente de errores y de inseguridad.' },
          { t: 'Me quedo con mi cerrojo, que conozco y he puesto a tiro, y practico el rectilíneo en la galería antes de usarlo.', ok: true, w: 'Más vale un arma conocida que una rápida desconocida. Además, el préstamo tiene requisitos legales.' },
          { t: 'Llevo los dos al puesto.', ok: false, w: 'Más armas en el puesto no aportan seguridad.' }] },
        ex: [
          { t: 'match', q: 'Empareja cada sistema con su forma de recargar.', p: [['Cerrojo', 'Girar y tirar del manubrio'], ['Rectilíneo', 'Tirar hacia atrás sin girar'], ['Palanca', 'Accionar una palanca bajo el guardamonte'], ['Semiautomático', 'Los gases del disparo']], e: 'Cada sistema tiene su manejo.' },
          { t: 'mc', q: '¿Para qué sirve el rayado del cañón?', o: ['Hace girar la bala y la estabiliza', 'Dispersa la carga', 'Reduce la presión'], a: 0, e: 'El giro estabiliza el proyectil en vuelo.' },
          { t: 'tf', q: 'Un rifle semiautomático dispara una ráfaga con una sola presión del disparador.', a: false, e: 'Eso es un arma automática, prohibida para particulares.' },
          { t: 'mc', q: '¿Qué es un rifle express?', o: ['Un rifle de dos cañones rayados', 'Un rifle de palanca', 'Un rifle de aire comprimido'], a: 0, e: 'Dos cañones rayados, paralelos o superpuestos.' },
          { t: 'mc', q: '¿Dónde se aloja el cartucho en el momento del disparo?', o: ['En la recámara', 'En la boca', 'En la carrillera'], a: 0, e: 'La recámara es la parte trasera del cañón.' },
          { t: 'open', q: '¿Qué sistema de rifle elegirías para montería y cuál para rececho? ¿Por qué?' }
        ],
        r: ['El rifle tiene cañón rayado, recámara, cajón de mecanismos, cargador, disparador y culata.', 'Sistemas: cerrojo, rectilíneo, palanca, semiautomático, express y monotiro.', 'Las armas automáticas están prohibidas para particulares.'],
        src: [GC(1), RA]
      },
      // 3
      {
        id: 'm4-03', t: 'Categorías del Reglamento de Armas', min: 12, lvl: 1,
        obj: 'Clasificar las armas en sus categorías y reconocer las armas prohibidas (tema 2 del examen).',
        c: [
          { h: 'Siete categorías', p: '<p>El Reglamento de Armas (Real Decreto 137/1993, modificado varias veces, la última gran reforma en 2020) clasifica las armas por su <b>peligrosidad, características y uso</b>:</p><ul><li><b>1.ª</b>: armas cortas de fuego (pistolas y revólveres).</li><li><b>2.ª</b>: armas largas: 2.1 para vigilancia y guardería; <b>2.2 armas largas rayadas</b> (rifles de caza mayor), que se amparan con la <b>licencia D</b>.</li><li><b>3.ª</b>: 3.1 armas largas rayadas de tiro deportivo de calibre 5,6 mm (.22) de percusión anular; <b>3.2 escopetas</b> y armas de ánima lisa, que se amparan con la <b>licencia E</b>.</li><li><b>4.ª</b>: carabinas y pistolas de aire comprimido.</li><li><b>5.ª</b>: armas blancas y otras.</li><li><b>6.ª</b>: armas antiguas, históricas y algunas de avancarga.</li><li><b>7.ª</b>: otras armas (ballestas, armas de inyección anestésica, etc.).</li></ul>' },
          { h: 'Armas largas y cortas', p: '<p>Es <b>arma corta</b> la que tiene un cañón de hasta <b>30 cm</b> o una longitud total de hasta <b>60 cm</b>. Las demás son armas largas.</p>' },
          { h: 'Prohibidas', p: '<p>Entre otras, están prohibidas para particulares las armas <b>automáticas</b>, las <b>camufladas</b> bajo la apariencia de otro objeto (bastones-estoque, armas-bolígrafo), las municiones con proyectiles <b>explosivos, incendiarios o perforantes</b> y las navajas automáticas. Los <b>moderadores de sonido</b> no están autorizados con carácter general para la caza: consulta siempre la norma vigente.</p>' }
        ],
        v: [{ k: 'dia', d: 'categorias', cap: 'Categorías del Reglamento de Armas.' }, { k: 'link', u: 'https://web.guardiacivil.es/export/sites/guardiaCivil/documentos/iarmas/temarios/tema2_es.pdf', l: 'Guardia Civil: tema 2 del examen (categorías y armas prohibidas)' }],
        fx: 'La <b>Directiva (UE) 2021/555</b> clasifica las armas en categorías A (prohibidas), B (sujetas a autorización) y C (sujetas a declaración). La mayoría de las armas de caza son de la categoría C, y algunas semiautomáticas, de la B.',
        caso: { s: 'En una feria de caza te ofrecen un «bastón de paseo» que esconde un cañón para un cartucho del 410.', q: '¿Qué haces?', o: [
          { t: 'Lo compro como curiosidad.', ok: false, w: 'Es un arma camuflada: su tenencia está prohibida.' },
          { t: 'No lo compro: las armas disimuladas en otros objetos están prohibidas.', ok: true, w: 'Su tenencia puede ser incluso delito.' },
          { t: 'Lo compro y lo registro con mi licencia E.', ok: false, w: 'Un arma prohibida no puede ampararse en ninguna licencia.' }] },
        ex: [
          { t: 'match', q: 'Empareja cada arma con su categoría.', p: [['Pistola', '1.ª'], ['Rifle de caza mayor', '2.ª (2.2)'], ['Escopeta', '3.ª (3.2)'], ['Cuchillo de monte', '5.ª']], e: 'Base del tema 2.' },
          { t: 'mc', q: '¿Qué licencia ampara los rifles de caza mayor?', o: ['Licencia D', 'Licencia E', 'Licencia B'], a: 0, e: 'Categoría 2.2: licencia D.' },
          { t: 'num', q: '¿Hasta cuántos centímetros de cañón se considera un arma corta?', a: 30, tol: 0, u: 'cm', e: 'Cañón de hasta 30 cm o longitud total de hasta 60 cm.' },
          { t: 'tf', q: 'Las armas camufladas en otros objetos están prohibidas.', a: true, e: 'Bastones-estoque, armas-bolígrafo…' },
          { t: 'mc', q: '¿En qué se basa la clasificación del Reglamento?', o: ['En la peligrosidad, las características y el uso', 'En el precio', 'En la marca'], a: 0, e: 'Así lo dice el Reglamento.' },
          { t: 'mc', q: '¿Cuál de estas municiones está prohibida?', o: ['Con bala explosiva o perforante', 'Con bala expansiva para caza mayor', 'Cartucho de perdigones del 7'], a: 0, e: 'Las expansivas son las adecuadas para cazar.' },
          { t: 'open', q: '¿Por qué crees que la ley distingue tanto entre categorías de armas?' }
        ],
        r: ['Siete categorías según peligrosidad, características y uso.', 'Rifles de caza mayor: 2.2, licencia D. Escopetas: 3.2, licencia E.', 'Prohibidas: automáticas, camufladas y municiones explosivas o perforantes, entre otras.'],
        src: [RA, GC(2), DIR]
      },
      // 4
      {
        id: 'm4-04', t: 'Calibres de escopeta y longitud de recámara', min: 11, lvl: 1,
        obj: 'Entender el calibre 12, 16, 20 y 28, las recámaras de 70, 76 y 89 mm y su relación con el cartucho.',
        c: [
          { h: 'Un calibre al revés', p: '<p>El calibre de escopeta indica cuántas <b>esferas de plomo del diámetro del ánima</b> pesan <b>una libra</b> (453,6 g). Por eso, cuanto <b>mayor es el número, más estrecho es el cañón</b>:</p><ul><li><b>12</b>: unos 18,5 mm. El más usado.</li><li><b>16</b>: unos 16,8 mm.</li><li><b>20</b>: unos 15,6 mm. Ligero y en auge.</li><li><b>28</b>: unos 14 mm.</li><li><b>.410</b>: es la excepción: se mide en pulgadas (10,4 mm).</li></ul>' },
          { h: 'La recámara', p: '<p>La recámara se mide en milímetros: <b>70 mm</b> (2¾", estándar), <b>76 mm</b> (3", magnum) y <b>89 mm</b> (3½", supermagnum). La longitud del cartucho viene en la caja y se refiere al cartucho <b>abierto</b>, después del disparo. <b>Nunca</b> uses un cartucho más largo que la recámara: la presión puede dañar el arma y herirte. Uno más corto sí cabe.</p>' },
          { h: 'Cuidado con mezclar calibres', p: '<p>Un cartucho del <b>20</b> cabe en un cañón del 12 y se queda atascado más adelante. Si luego se mete un cartucho del 12 y se dispara, el cañón puede <b>reventar</b>. Lleva cada calibre en un bolsillo distinto, o mejor, no mezcles calibres en la misma jornada.</p>' }
        ],
        v: [{ k: 'dia', d: 'calibres-escopeta', cap: 'Calibres de escopeta y longitudes de recámara.' }, { k: 'foto', w: 'Shotgun_shell', lang: 'en', cap: 'Cartuchos del calibre 12.', alt: 'Cartuchos de escopeta del calibre 12', fb: 'calibres-escopeta' }],
        fx: 'En <b>Estados Unidos</b> el calibre se llama «gauge» y las longitudes se expresan en pulgadas. El <b>.410</b>, muy popular allí, se usa poco en España para la caza.',
        caso: { s: 'Te queda un cartucho de 76 mm de un amigo y tu escopeta tiene la recámara de 70 mm. El cartucho entra.', q: '¿Lo disparas?', o: [
          { t: 'Sí, si entra es que vale.', ok: false, w: 'Al abrirse en el disparo, el cartucho de 76 invade el cono de unión y dispara la presión.' },
          { t: 'No: nunca disparo un cartucho más largo que mi recámara, aunque entre.', ok: true, w: 'La longitud del cartucho se mide abierto.' },
          { t: 'Sí, pero solo uno.', ok: false, w: 'Basta uno para dañar el arma.' }] },
        ex: [
          { t: 'mc', q: '¿Qué calibre tiene el cañón más ancho?', o: ['12', '20', '28'], a: 0, e: 'Menor número, cañón más ancho.' },
          { t: 'mc', q: '¿Qué indica el número del calibre de escopeta?', o: ['Las esferas de plomo del diámetro del ánima que pesan una libra', 'Los milímetros del cañón', 'Los perdigones del cartucho'], a: 0, e: 'Por eso el 12 es más ancho que el 20.' },
          { t: 'tf', q: 'Se puede disparar un cartucho de 70 mm en una recámara de 76 mm.', a: true, e: 'Uno más corto cabe y es seguro; al revés, no.' },
          { t: 'match', q: 'Empareja la recámara con su nombre.', p: [['70 mm', 'Estándar (2¾")'], ['76 mm', 'Magnum (3")'], ['89 mm', 'Supermagnum (3½")']], e: 'Mira siempre lo que pone tu cañón.' },
          { t: 'num', q: '¿Cuántos milímetros mide aproximadamente el ánima del calibre 12?', a: 18.5, tol: 0.5, u: 'mm', e: 'Unos 18,4–18,5 mm.' },
          { t: 'mc', q: '¿Por qué es peligroso mezclar cartuchos del 12 y del 20?', o: ['El del 20 puede quedar atascado en el cañón del 12 y obstruirlo', 'Porque el 20 es más potente', 'No pasa nada'], a: 0, e: 'Si luego se dispara un 12, el cañón puede reventar.' },
          { t: 'open', q: '¿Qué calibre de escopeta elegirías y qué recámara? Razónalo.' }
        ],
        r: ['Más número, cañón más estrecho: el 12 es más ancho que el 20.', 'Recámaras de 70, 76 y 89 mm: nunca un cartucho más largo que la recámara.', 'No mezcles calibres: un 20 en un 12 puede reventar el cañón.'],
        src: [GC(1), CIP, RFEC]
      },
      // 5
      {
        id: 'm4-05', t: 'El cartucho de caza: plomeo, taco y carga', min: 13, lvl: 2,
        obj: 'Elegir numeración de perdigón, gramaje y tipo de taco según la especie y la distancia.',
        c: [
          { h: 'Las partes', p: '<p>El cartucho de escopeta tiene un <b>culote</b> metálico con el <b>pistón</b>, la <b>pólvora</b>, el <b>taco</b> (de fieltro, de fibra o de plástico, a veces con copa), los <b>perdigones</b> y el <b>cierre</b> en estrella. El cartucho metálico de rifle tiene <b>vaina</b>, pistón, pólvora y <b>bala</b>.</p>' },
          { h: 'El número del perdigón', p: '<p>En la numeración española, <b>cuanto mayor es el número, más pequeño es el perdigón</b>. Cada número supone unos 0,25 mm (orientativo, cambia según fabricante): el <b>9</b> mide unos 2 mm, el <b>7</b> unos 2,4–2,5 mm, el <b>5</b> unos 3 mm y el <b>3</b> unos 3,5 mm.</p><ul><li>Zorzal y codorniz: 8–9.</li><li>Perdiz y conejo: 7 al principio de la temporada, 6 al final.</li><li>Paloma torcaz: 6–5.</li><li>Liebre: 5–4.</li><li>Patos: 4–5 en plomo, donde se permita; en acero, dos números más grueso.</li><li>Zorro: 2–1 o más grueso.</li></ul>' },
          { h: 'Gramaje y taco', p: '<p>El <b>gramaje</b> es el peso del plomo: 32–36 g es lo habitual en el 12; 24–28 g en el 20. Más gramaje es más perdigones, pero más retroceso. El <b>taco de fieltro</b> abre más el plomeo y es biodegradable; el <b>taco con copa de plástico</b> lo agrupa más. Muchas administraciones y fabricantes promueven ya tacos biodegradables.</p>' }
        ],
        v: [{ k: 'dia', d: 'cartucho', cap: 'Partes del cartucho de escopeta y del cartucho metálico.' }, { k: 'foto', w: 'Shot_(pellet)', lang: 'en', cap: 'Perdigones de plomo de un cartucho.', alt: 'Perdigones de plomo', fb: 'cartucho' }],
        fx: 'En el <b>Reino Unido</b> y en Estados Unidos la numeración es parecida pero no idéntica: un n.º 6 inglés no mide lo mismo que un n.º 6 español. Al viajar, compara por <b>milímetros</b>, no por número.',
        caso: { s: 'Es finales de diciembre y vas a perdices bravas que arrancan lejos. Llevas cartuchos del 8 que te sobraron de la codorniz.', q: '¿Qué haces?', o: [
          { t: 'Uso el 8: más perdigones, más probabilidad.', ok: false, w: 'A distancia, el perdigón fino no tiene energía para abatir limpio: hiere.' },
          { t: 'Cambio a un 6 (o un 7 grueso) y no tiro más allá de mi alcance útil.', ok: true, w: 'Perdigón adecuado a la especie y a la distancia: menos heridas.' },
          { t: 'Uso el 8 con choke completo.', ok: false, w: 'El choke no da energía al perdigón.' }] },
        ex: [
          { t: 'mc', q: 'En la numeración española, ¿qué perdigón es más grueso?', o: ['El 5', 'El 7', 'El 9'], a: 0, e: 'Mayor número, perdigón más pequeño.' },
          { t: 'match', q: 'Empareja especie y número de perdigón orientativo.', p: [['Codorniz', '8–9'], ['Perdiz al final de la temporada', '6'], ['Liebre', '4–5'], ['Zorro', '1–2']], e: 'El perdigón se adapta a la pieza y a la distancia.' },
          { t: 'ord', q: 'Ordena las partes del cartucho de escopeta desde el culote hasta la boca.', o: ['Pistón', 'Pólvora', 'Taco', 'Perdigones', 'Cierre'], e: 'Del culote al cierre.' },
          { t: 'num', q: 'Si el perdigón del 7 mide unos 2,5 mm y cada número son unos 0,25 mm, ¿cuánto mide aproximadamente el del 5?', a: 3, tol: 0.1, u: 'mm', e: '2,5 + 2 × 0,25 = 3 mm.' },
          { t: 'tf', q: 'Más gramaje significa más perdigones y también más retroceso.', a: true, e: 'Es un equilibrio.' },
          { t: 'mc', q: '¿Qué hace el taco con copa frente al de fieltro?', o: ['Agrupa más el plomeo', 'Lo abre más', 'Aumenta el calibre'], a: 0, e: 'La copa protege el plomo y lo agrupa.' },
          { t: 'open', q: 'Prepara tu canana ideal para una jornada de perdiz en noviembre: ¿qué cartuchos llevas y por qué?' }
        ],
        r: ['Cartucho: pistón, pólvora, taco, perdigones y cierre.', 'Más número, perdigón más fino: adáptalo a la especie y la distancia.', 'Gramaje y taco cambian el plomeo y el retroceso.'],
        src: [GC(1), RFEC, ART]
      },
      // 6
      {
        id: 'm4-06', t: 'Chokes y patrón de tiro', min: 12, lvl: 2,
        obj: 'Saber medir un patrón en el papel y elegir el estrangulamiento para cada modalidad.',
        c: [
          { h: 'Qué es el choke', p: '<p>El <b>choke</b> es un estrechamiento de la boca del cañón que <b>concentra el plomeo</b>. Se marca con <b>estrellas</b>: cuantas más estrellas, más abierto:</p><ul><li><b>*****</b> cilindro (sin estrangulamiento).</li><li><b>****</b> ¼ o cilindro mejorado.</li><li><b>***</b> ½ o medio choke.</li><li><b>**</b> ¾ choke.</li><li><b>*</b> choke completo (en torno a 1 mm de estrechamiento).</li></ul><p>Las paralelas clásicas suelen tener ***/* o ****/**: el primer tiro más abierto y el segundo más cerrado.</p>' },
          { h: 'El patrón', p: '<p>Para saber cómo tira tu escopeta, dispara a un papel grande a <b>35 m</b> y cuenta los perdigones dentro de un <b>círculo de 75 cm</b>, centrado donde haya más densidad. El porcentaje respecto al total del cartucho es el <b>rendimiento</b>: un 40 % aproximadamente en cilindro y un 70 % en choke completo. Mira también si hay <b>huecos</b> por donde se escaparía una perdiz.</p>' },
          { h: 'Qué elegir', p: '<ul><li><b>Codorniz y conejo</b> en el monte, tiros cortos: cilindro o ¼.</li><li><b>Perdiz al salto y en mano</b>: ½ y ¾.</li><li><b>Ojeo</b>, tiros a pájaro que entra: ¼ y ½.</li><li><b>Paloma en pasa y acuáticas lejanas</b>: ¾ o completo (con acero, ver lección 7).</li></ul><p>Cerrar más el choke no da más alcance: solo concentra el plomeo. A corta distancia, un choke cerrado destroza la pieza o falla.</p>' }
        ],
        v: [{ k: 'dia', d: 'patron-choke', cap: 'Patrón de tiro y tabla de estrangulamientos.' }, { k: 'foto', w: 'Choke_(firearms)', lang: 'en', cap: 'Chokes intercambiables.', alt: 'Chokes intercambiables de escopeta', fb: 'patron-choke' }, { k: 'video', q: 'cómo hacer patrón escopeta 35 metros', cap: 'Busca un vídeo de cómo patronar una escopeta.' }],
        fx: 'En <b>Estados Unidos</b> el patrón se hace a 40 yardas (unos 36,6 m) con un círculo de 30 pulgadas (76 cm): casi lo mismo. Los chokes intercambiables se popularizaron allí en los años ochenta.',
        caso: { s: 'Vas a cazar codornices sobre un rastrojo con un perro que para muy cerca. Tu superpuesta tiene puestos los chokes ½ y completo.', q: '¿Qué haces?', o: [
          { t: 'Los dejo: con choke cerrado no fallo.', ok: false, w: 'A 15 m un choke completo da un plomeo muy pequeño: fallas o destrozas la pieza.' },
          { t: 'Pongo chokes abiertos (cilindro o ¼ y ½), porque los tiros serán cortos.', ok: true, w: 'El choke se elige por la distancia de tiro.' },
          { t: 'Espero a que la codorniz se aleje 50 m.', ok: false, w: 'Ni con choke completo es un tiro razonable.' }] },
        ex: [
          { t: 'mc', q: '¿Qué estrangulamiento indican cinco estrellas (*****)?', o: ['Cilindro', 'Choke completo', 'Medio choke'], a: 0, e: 'Más estrellas, más abierto.' },
          { t: 'num', q: 'Un cartucho lleva 300 perdigones y metes 180 en el círculo de 75 cm a 35 m. ¿Qué rendimiento tiene, en %?', a: 60, tol: 1, u: '%', e: '180 / 300 = 60 %: típico de medio choke.' },
          { t: 'tf', q: 'Un choke más cerrado da más alcance al perdigón.', a: false, e: 'Solo lo concentra: la energía del perdigón es la misma.' },
          { t: 'match', q: 'Empareja modalidad y choke orientativo.', p: [['Codorniz con perro', 'Cilindro o ¼'], ['Perdiz al salto', '½ y ¾'], ['Paloma en pasa lejana', '¾ o completo']], e: 'El choke depende de la distancia.' },
          { t: 'mc', q: '¿A qué distancia y con qué círculo se patrona una escopeta?', o: ['A 35 m, círculo de 75 cm', 'A 10 m, círculo de 20 cm', 'A 100 m, círculo de 1 m'], a: 0, e: 'Es el estándar europeo.' },
          { t: 'open', q: '¿Qué chokes pondrías en tu escopeta para tu modalidad preferida? Explica la distancia que esperas.' }
        ],
        r: ['El choke concentra el plomeo; más estrellas, más abierto.', 'Patrón: a 35 m, círculo de 75 cm; mira el porcentaje y los huecos.', 'El choke se elige por la distancia de tiro, no da más alcance.'],
        src: [GC(1), RFEC]
      },
      // 7
      {
        id: 'm4-07', t: 'Munición sin plomo: acero, bismuto y tungsteno', min: 13, lvl: 2,
        obj: 'Conocer las alternativas al plomo, sus límites de uso y la compatibilidad con cada cañón.',
        c: [
          { h: 'Por qué se limita el plomo', p: '<p>Las aves acuáticas ingieren los perdigones caídos en los humedales y mueren por <b>saturnismo</b> (intoxicación por plomo). Además, el plomo contamina la carne y el agua. En España ya estaba prohibido en humedales protegidos (Real Decreto 581/2001), y desde el <b>15 de febrero de 2023</b> el <b>Reglamento (UE) 2021/57</b> prohíbe <b>disparar perdigones de plomo en humedales y a menos de 100 m de ellos</b>, y llevarlos encima mientras se está allí.</p>' },
          { h: 'Las alternativas', p: '<ul><li><b>Acero</b> (hierro dulce): barato, pero <b>más ligero</b> que el plomo: pierde energía antes. Usa un perdigón <b>dos números más grueso</b> y no esperes el mismo alcance. Rebota más en superficies duras.</li><li><b>Bismuto</b>: más denso que el acero y blando. Sirve en escopetas antiguas.</li><li><b>Tungsteno</b> (y mezclas): muy denso y muy eficaz, pero caro y duro.</li></ul>' },
          { h: 'Tu escopeta y el acero', p: '<p>Los cartuchos de acero <b>estándar</b> se pueden disparar en las escopetas modernas probadas en banco. Los de acero de <b>alta prestación</b> exigen cañones con la <b>marca de prueba especial</b> para acero (la flor de lis de la C.I.P.). Con acero no uses chokes más cerrados de lo que indique el fabricante (en general, nunca choke completo), y no lo uses en cañones antiguos o de damasco.</p>' },
          { h: 'Y en el rifle', p: '<p>Las <b>balas sin plomo</b> (monolíticas de cobre) evitan fragmentos de plomo en la carne. La UE estudia restringir el plomo en toda la munición de caza. Infórmate de la normativa vigente cada temporada.</p>' }
        ],
        v: [{ k: 'link', u: 'https://eur-lex.europa.eu/eli/reg/2021/57/oj', l: 'Reglamento (UE) 2021/57: prohibición del plomo en humedales' }, { k: 'video', q: 'perdigón de acero caza acuáticas', cap: 'Busca vídeos comparativos de plomo y acero.' }],
        fx: '<b>Estados Unidos</b> prohibió el plomo para acuáticas en todo el país en 1991. <b>Dinamarca</b> y los <b>Países Bajos</b> fueron pioneros en Europa en limitarlo también fuera de los humedales.',
        caso: { s: 'Vas a cazar patos a una laguna y en la canana llevas cartuchos de plomo del 4 que tenías de la liebre. «Total, solo voy a tirar dos o tres», dice tu compañero.', q: '¿Qué haces?', o: [
          { t: 'Los uso solo para rematar.', ok: false, w: 'Está prohibido dispararlos y llevarlos en el humedal y a menos de 100 m.' },
          { t: 'Los dejo en el coche lejos del humedal y uso cartuchos sin plomo adecuados a mi escopeta.', ok: true, w: 'Cumples la ley y proteges a las aves y el agua.' },
          { t: 'Los uso si nadie me ve.', ok: false, w: 'Es una infracción y un daño real al humedal.' }] },
        ex: [
          { t: 'tf', q: 'Desde 2023 está prohibido disparar perdigones de plomo en los humedales y a menos de 100 m de ellos en la UE.', a: true, e: 'Reglamento (UE) 2021/57.' },
          { t: 'num', q: '¿A cuántos metros de un humedal se prohíben los perdigones de plomo según la norma europea?', a: 100, tol: 0, u: 'm', e: 'En el humedal y en una franja de 100 m.' },
          { t: 'mc', q: 'Si cambias de plomo a acero, ¿qué número de perdigón usas?', o: ['Unos dos números más grueso', 'El mismo', 'Dos números más fino'], a: 0, e: 'El acero pesa menos y pierde energía antes.' },
          { t: 'mc', q: '¿Qué alternativa al plomo es más adecuada para una escopeta antigua?', o: ['Bismuto', 'Acero de alta prestación', 'Ninguna'], a: 0, e: 'El bismuto es blando y no daña los cañones.' },
          { t: 'match', q: 'Empareja el material con su rasgo.', p: [['Acero', 'Barato y más ligero'], ['Bismuto', 'Blando, apto para cañones antiguos'], ['Tungsteno', 'Muy denso y caro']], e: 'Cada material tiene ventajas y límites.' },
          { t: 'tf', q: 'Los cartuchos de acero de alta prestación se pueden disparar en cualquier escopeta.', a: false, e: 'Necesitan la marca de prueba especial para acero.' },
          { t: 'open', q: '¿Qué opinas de la sustitución del plomo en la caza? ¿Qué ventajas e inconvenientes ves?' }
        ],
        r: ['El plomo causa saturnismo: prohibido en humedales y a menos de 100 m (UE, 2023).', 'Acero, bismuto y tungsteno: cada uno con sus límites.', 'Acero de alta prestación solo en cañones con la marca de prueba para acero.'],
        src: [PB, CIP, FACE]
      },
      // 8
      {
        id: 'm4-08', t: 'Calibres de rifle para caza mayor', min: 13, lvl: 2,
        obj: 'Comparar .243, .270, .30-06, .308, 7x64, 8x68S, .300 Win Mag o 9,3x62 según especie, distancia y modalidad.',
        c: [
          { h: 'Cómo se nombran', p: '<p>Los calibres europeos se nombran en <b>milímetros</b>: diámetro de la bala por longitud de la vaina (7x64, 9,3x62). Los americanos e ingleses, en <b>centésimas o milésimas de pulgada</b> más un nombre (.308 Winchester, .30-06 Springfield). Fíjate en la marca del cañón: debes usar <b>exactamente</b> el cartucho que pone.</p>' },
          { h: 'Los más habituales', p: '<ul><li><b>.243 Win / 6,5 mm</b>: corzo y hembras de ciervo, poco retroceso.</li><li><b>.270 Win</b>: tenso, para rececho de montaña (cabra, rebeco).</li><li><b>7x64 / 7 mm Rem Mag</b>: versátiles, tradición europea.</li><li><b>.308 Win y .30-06</b>: los universales, sirven para casi toda la caza mayor española.</li><li><b>8x68 S / .300 Win Mag</b>: potentes y tensos para ciervos grandes a distancia; más retroceso.</li><li><b>9,3x62 y 9,3x74 R</b> (express): bala pesada para montería y jabalí.</li></ul>' },
          { h: 'Energía orientativa', p: '<p>Una regla práctica muy extendida, recogida en la ley alemana, pide unos <b>1.000 julios</b> en el impacto para el corzo y unos <b>2.000 julios</b>, con un calibre de al menos 6,5 mm, para ciervo y jabalí. Lo importante es la <b>bala adecuada</b> y un tiro bien colocado, más que el calibre más grande.</p>' }
        ],
        v: [{ k: 'foto', w: '.308_Winchester', lang: 'en', cap: 'Cartuchos .308 Winchester.', alt: 'Cartuchos de rifle .308 Winchester', fb: 'cartucho' }, { k: 'foto', w: 'Cartucho_(armas_de_fuego)', cap: 'Comparativa de cartuchos metálicos de distintos calibres.', alt: 'Cartuchos metálicos de distintos tamaños', fb: 'cartucho' }],
        fx: 'En <b>Alemania</b> la ley de caza exige para la caza mayor balas con al menos 1.000 J a 100 m, y para todo lo que no sea corzo, 2.000 J a 200 m y un calibre mínimo de 6,5 mm. En muchos países de <b>África</b> se exige un mínimo de .375 H&H para la caza peligrosa.',
        caso: { s: 'Te invitan a tu primera montería de jabalí y ciervo. Dudas entre comprar un .243 porque «da poco golpe» o un .30-06.', q: '¿Qué eliges?', o: [
          { t: 'El .243, que no da retroceso.', ok: false, w: 'En montería, con reses grandes y en movimiento, se queda corto.' },
          { t: 'Un .30-06 (o un .308) con una bala adecuada para caza mayor.', ok: true, w: 'Es un calibre universal, eficaz y con munición fácil de encontrar.' },
          { t: 'Un .300 Win Mag, que cuanto más mejor.', ok: false, w: 'Más retroceso y más ruido sin necesidad en montería; puede empeorar tu tiro.' }] },
        ex: [
          { t: 'match', q: 'Empareja calibre y uso típico.', p: [['.243 Win', 'Corzo'], ['.270 Win', 'Rececho de montaña'], ['.30-06', 'Universal de caza mayor'], ['9,3x62', 'Montería y jabalí']], e: 'Orientativo: lo decisivo es la bala.' },
          { t: 'mc', q: '¿Qué indica «7x64»?', o: ['Bala de 7 mm y vaina de 64 mm', 'Siete cartuchos de 64 g', 'Calibre 7 de escopeta'], a: 0, e: 'Nomenclatura europea.' },
          { t: 'tf', q: 'Puedes disparar cualquier cartucho que entre en la recámara de tu rifle.', a: false, e: 'Solo el que marca el cañón: hay cartuchos parecidos que no son intercambiables.' },
          { t: 'num', q: 'Según la regla práctica, ¿cuántos julios en el impacto se piden aproximadamente para ciervo y jabalí?', a: 2000, tol: 0, u: 'J', e: 'Unos 2.000 J (1.000 J para el corzo).' },
          { t: 'mc', q: '¿Qué pesa más en un abate limpio?', o: ['La bala adecuada y la colocación del tiro', 'El calibre más grande posible', 'La marca del rifle'], a: 0, e: 'Calibre suficiente, bala adecuada y buen tiro.' },
          { t: 'open', q: 'Si solo pudieras tener un rifle para cazar en España, ¿qué calibre elegirías y por qué?' }
        ],
        r: ['Europeos en milímetros (7x64); americanos en pulgadas (.308).', 'El .308 y el .30-06 son universales en la caza mayor española.', 'Regla práctica: unos 1.000 J para corzo y 2.000 J para ciervo y jabalí.'],
        src: [GC(1), ART, CIP]
      },
      // 9
      {
        id: 'm4-09', t: 'Puntas de bala: expansión, fragmentación y monolíticas', min: 13, lvl: 2,
        obj: 'Entender cómo trabaja cada tipo de punta en la pieza y elegirla con criterio ético.',
        c: [
          { h: 'Por qué se expande', p: '<p>Una bala de caza debe <b>expandirse</b> al entrar, abrir un canal grande en los órganos y transmitir su energía, para una muerte rápida. Las balas <b>blindadas</b> enteras (de tiro) atraviesan sin abrirse y hieren: no son adecuadas para cazar.</p>' },
          { h: 'Los tipos', p: '<ul><li><b>Semiblindada o punta blanda</b>: plomo expuesto en la punta. Clásica, fiable a distancias medias.</li><li><b>Punta hueca o polimérica</b> (punta de plástico): abre muy rápido. Buena para piezas medianas; en reses grandes o a corta distancia puede <b>fragmentarse</b> demasiado.</li><li><b>Pegada (bonded) o partida (partition)</b>: el núcleo está unido a la camisa o dividido en dos partes. Expande y <b>conserva peso</b>: penetra en jabalíes y ciervos grandes.</li><li><b>Monolítica</b> de cobre o latón, sin plomo: conserva casi todo su peso y penetra mucho. Necesita una <b>velocidad mínima</b> de impacto (en torno a 550 m/s, según el fabricante) para abrir: suele usarse una bala algo más ligera.</li></ul>' },
          { h: 'El peso de la bala', p: '<p>El peso se expresa en <b>granos</b> (1 grano = 0,0648 g). En .308 lo habitual va de 150 a 180 gr. Balas más pesadas: más penetración, menos velocidad. Para montería y jabalí, balas pesadas y robustas; para corzo, balas ligeras de expansión rápida.</p>' }
        ],
        v: [{ k: 'dia', d: 'puntas', cap: 'Tipos de punta y su expansión.' }, { k: 'foto', w: 'Hollow-point_bullet', lang: 'en', cap: 'Bala semiblindada y bala de punta hueca.', alt: 'Dos balas de rifle de caza', fb: 'puntas' }],
        fx: 'En <b>Escandinavia</b> la caza del alce exige balas de peso mínimo y expansivas. En <b>California</b> la munición de caza debe ser sin plomo desde 2019, sobre todo para proteger al cóndor.',
        caso: { s: 'Vas a una montería de jabalí y un amigo te regala una caja de balas blindadas de tiro deportivo «porque penetran mucho».', q: '¿Qué haces?', o: [
          { t: 'Las uso: si penetran, matan.', ok: false, w: 'No se expanden: atraviesan y dejan piezas heridas.' },
          { t: 'Uso balas de caza expansivas robustas (pegadas, partidas o monolíticas) adecuadas para el jabalí.', ok: true, w: 'La bala de caza debe expandirse y conservar peso.' },
          { t: 'Uso las blindadas solo para rematar.', ok: false, w: 'Tampoco son adecuadas; además, ojo con los rebotes.' }] },
        ex: [
          { t: 'match', q: 'Empareja el tipo de punta con su comportamiento.', p: [['Semiblindada', 'Expansión clásica y fiable'], ['Polimérica', 'Expansión rápida, puede fragmentarse'], ['Pegada o partida', 'Expande y conserva peso'], ['Monolítica', 'Sin plomo, penetración profunda']], e: 'Cada punta tiene su uso.' },
          { t: 'tf', q: 'Las balas blindadas enteras son adecuadas para la caza.', a: false, e: 'No se expanden y hieren.' },
          { t: 'num', q: '¿Cuántos gramos pesa una bala de 150 granos? (1 grano = 0,0648 g)', a: 9.72, tol: 0.1, u: 'g', e: '150 × 0,0648 ≈ 9,7 g.' },
          { t: 'mc', q: '¿Qué necesita una bala monolítica para expandirse?', o: ['Una velocidad mínima de impacto', 'Un choke', 'Mucho plomo'], a: 0, e: 'Por debajo de esa velocidad, no abre.' },
          { t: 'mc', q: 'Para una montería de jabalí, ¿qué bala eliges?', o: ['Pesada y robusta, que conserve peso', 'Ligera de fragmentación', 'Blindada de tiro'], a: 0, e: 'Necesitas penetración en piezas duras.' },
          { t: 'open', q: '¿Por qué crees que la elección de la bala es una cuestión ética y no solo técnica?' }
        ],
        r: ['La bala de caza debe expandirse para una muerte rápida.', 'Semiblindada, polimérica, pegada o partida, y monolítica.', 'Peso en granos (1 gr = 0,0648 g): pesadas para jabalí, ligeras para corzo.'],
        src: [ART, RFEC]
      },
      // 10
      {
        id: 'm4-10', t: 'Balística interior, exterior y terminal', min: 14, lvl: 3,
        obj: 'Distinguir las tres balísticas y leer una tabla: velocidad, energía, coeficiente balístico y caída.',
        c: [
          { h: 'Tres fases', p: '<ul><li><b>Interior</b>: lo que pasa dentro del arma: la combustión de la pólvora, la presión y la aceleración de la bala en el cañón.</li><li><b>Exterior</b>: el vuelo de la bala: velocidad, caída por la gravedad, resistencia del aire y deriva por el viento.</li><li><b>Terminal</b>: lo que hace la bala al impactar en la pieza: expansión, penetración y transmisión de energía.</li></ul>' },
          { h: 'La energía', p: '<p>La energía cinética es <b>E = ½ · m · v²</b> (masa en kg, velocidad en m/s, resultado en julios). Como la velocidad va al cuadrado, perder velocidad hace perder mucha energía. Una bala de 11,7 g (180 gr) a 800 m/s lleva unos <b>3.744 J</b>.</p>' },
          { h: 'Leer una tabla', p: '<p>Las cajas y los fabricantes dan tablas con la <b>velocidad</b> y la <b>energía</b> a 0, 100, 200 y 300 m, y la <b>caída</b> respecto a la línea de mira. El <b>coeficiente balístico</b> (BC) mide lo bien que la bala vence la resistencia del aire: cuanto más alto, menos velocidad pierde y menos cae. El <b>viento lateral</b> desvía la bala: con un .308, un viento cruzado de 10 km/h la desvía varios centímetros a 200 m.</p>' }
        ],
        v: [{ k: '3d', s: 'trayectoria' }, { k: 'dia', d: 'curva-tiro', cap: 'Trayectoria de un .308 respecto a la línea de mira.' }],
        fx: 'Los cazadores de montaña de <b>Norteamérica</b> y los <b>Alpes</b> usan calculadoras balísticas en el móvil con telémetro. Aun así, los códigos éticos insisten en no tirar más allá de lo que se ha practicado.',
        caso: { s: 'Al rececho ves un macho montés a 380 m. Tu tabla dice que a esa distancia la bala cae 70 cm y conserva poca energía. Nunca has tirado a más de 200 m.', q: '¿Qué haces?', o: [
          { t: 'Compenso la caída apuntando alto y tiro.', ok: false, w: 'Sin práctica a esa distancia, el riesgo de herir es muy alto.' },
          { t: 'No tiro: intento acercarme a una distancia que domino.', ok: true, w: 'La distancia ética es la que has practicado con tu arma.' },
          { t: 'Tiro dos veces seguidas para asegurar.', ok: false, w: 'Más disparos no arreglan un mal tiro.' }] },
        ex: [
          { t: 'match', q: 'Empareja cada balística con lo que estudia.', p: [['Interior', 'Lo que pasa dentro del cañón'], ['Exterior', 'El vuelo de la bala'], ['Terminal', 'El efecto en la pieza']], e: 'Las tres fases del disparo.' },
          { t: 'num', q: '¿Cuántos julios lleva una bala de 11,7 g a 800 m/s? (E = ½ · m · v², m en kg)', a: 3744, tol: 60, u: 'J', e: '0,5 × 0,0117 × 640.000 ≈ 3.744 J.' },
          { t: 'mc', q: 'Si la velocidad de la bala se reduce a la mitad, la energía…', o: ['Se reduce a la cuarta parte', 'Se reduce a la mitad', 'No cambia'], a: 0, e: 'La velocidad va al cuadrado.' },
          { t: 'tf', q: 'Un coeficiente balístico más alto significa que la bala pierde menos velocidad.', a: true, e: 'Vence mejor la resistencia del aire.' },
          { t: 'mc', q: 'En la escena 3D, al subir la elevación del cañón, ¿qué pasa con el alcance?', o: ['Aumenta hasta unos 30–35° y luego baja', 'Siempre baja', 'No cambia'], a: 0, e: 'El alcance máximo se logra con unos 30–35°.' },
          { t: 'open', q: '¿Cuál es tu distancia máxima de tiro ética hoy con el arma que usas, y qué harías para ampliarla con seguridad?' }
        ],
        r: ['Balística interior (cañón), exterior (vuelo) y terminal (impacto).', 'E = ½ · m · v²: la velocidad pesa al cuadrado.', 'Las tablas dan velocidad, energía y caída; el BC y el viento cambian la trayectoria.'],
        src: [GC(1), ART]
      },
      // 11
      {
        id: 'm4-11', t: 'Retroceso y cómo controlarlo', min: 12, lvl: 2,
        obj: 'Calcular de forma aproximada el retroceso y conocer culatas, frenos de boca, moderadores (marco legal) y técnica.',
        c: [
          { h: 'De dónde viene', p: '<p>Al salir la bala hacia delante, el arma va hacia atrás (conservación de la cantidad de movimiento). De forma simplificada, sin contar los gases: <b>velocidad de retroceso = masa de la bala × velocidad de la bala ÷ masa del arma</b>. Por eso un arma <b>más pesada</b> retrocede menos, y una bala más pesada o más rápida, más.</p>' },
          { h: 'Cómo reducirlo', p: '<ul><li><b>Culata a medida</b>: la longitud y la caída correctas reparten el golpe.</li><li><b>Cantonera</b> de goma en la culata.</li><li><b>Freno de boca</b>: desvía los gases y reduce mucho el retroceso, pero <b>aumenta el ruido</b> para ti y tus vecinos.</li><li><b>Moderador de sonido</b>: reduce ruido y retroceso, pero en España no está autorizado con carácter general para la caza. Consulta la norma vigente.</li><li><b>Munición más suave</b> y un calibre adecuado.</li></ul>' },
          { h: 'La técnica', p: '<p>Culata <b>firme</b> contra el hombro, mejilla apoyada en la carrillera, cuerpo ligeramente adelantado. El miedo al retroceso hace <b>dar un tirón</b> (respingo) y falla el tiro. Se corrige con práctica en seco, calibres pequeños y siempre con <b>protección auditiva</b>.</p>' }
        ],
        v: [{ k: 'foto', w: 'Muzzle_brake', lang: 'en', cap: 'Frenos de boca: reducen el retroceso, pero aumentan el ruido.', alt: 'Frenos de boca de rifle', fb: 'rifle-partes' }],
        fx: 'En <b>Finlandia</b>, <b>Noruega</b>, <b>Suecia</b> o el <b>Reino Unido</b> los moderadores de sonido son de uso común en la caza, para proteger el oído del cazador. En España su uso por particulares sigue sin estar autorizado con carácter general.',
        caso: { s: 'En la galería notas que, desde que compraste un .300 Win Mag, das un respingo antes de cada disparo y fallas.', q: '¿Qué haces?', o: [
          { t: 'Sigo tirando con él hasta acostumbrarme.', ok: false, w: 'Reforzarás el respingo.' },
          { t: 'Practico en seco y con un calibre suave, reviso la culata y valoro un calibre con menos retroceso.', ok: true, w: 'La técnica y el arma adecuada resuelven el miedo al retroceso.' },
          { t: 'Le pongo un moderador sin decir nada.', ok: false, w: 'No está autorizado con carácter general en España.' }] },
        ex: [
          { t: 'num', q: 'Un rifle de 3,5 kg dispara una bala de 11,7 g a 800 m/s. Sin contar los gases, ¿a qué velocidad retrocede? (en m/s)', a: 2.67, tol: 0.2, u: 'm/s', e: '0,0117 × 800 / 3,5 ≈ 2,67 m/s.' },
          { t: 'tf', q: 'Si el arma pesa el doble, la velocidad de retroceso se reduce a la mitad.', a: true, e: 'Es inversamente proporcional a la masa del arma.' },
          { t: 'mc', q: '¿Qué inconveniente tiene el freno de boca?', o: ['Aumenta el ruido', 'Aumenta el retroceso', 'Reduce la precisión siempre'], a: 0, e: 'Por eso hay que usar protección auditiva.' },
          { t: 'mc', q: 'En España, el uso de moderadores de sonido en la caza…', o: ['No está autorizado con carácter general', 'Es obligatorio', 'Es libre'], a: 0, e: 'Consulta siempre la normativa vigente.' },
          { t: 'match', q: 'Empareja el problema con la solución.', p: [['Respingo antes del disparo', 'Práctica en seco y calibre suave'], ['Culata demasiado larga', 'Ajustar la culata a medida'], ['Golpe seco en el hombro', 'Cantonera de goma']], e: 'Técnica y arma adaptada.' },
          { t: 'open', q: '¿Cómo te sientes con el retroceso de tu arma? ¿Qué harías para tirar más cómodo?' }
        ],
        r: ['Retroceso ≈ masa de la bala × su velocidad ÷ masa del arma.', 'Culata a medida, cantonera, freno de boca (más ruido) y munición adecuada.', 'Técnica firme y práctica en seco contra el respingo.'],
        src: [GC(1), RA]
      },
      // 12
      {
        id: 'm4-12', t: 'Visores, monturas y puesta a tiro', min: 14, lvl: 3,
        obj: 'Montar un visor, ajustar la distancia de tiro, entender MOA y MRAD y poner el rifle a 100 m.',
        c: [
          { h: 'El visor', p: '<p>Un visor se describe como <b>2,5–10x56</b>: aumentos de 2,5 a 10 y lente de 56 mm. La <b>pupila de salida</b> es el diámetro del objetivo dividido por los aumentos: con 56 mm a 8 aumentos, 7 mm, ideal al amanecer. La <b>distancia ocular</b> (8–10 cm) evita que el visor te golpee la ceja. La retícula puede ir en el <b>primer plano focal</b> (cambia de tamaño con los aumentos) o en el <b>segundo</b> (siempre igual).</p>' },
          { h: 'El montaje', p: '<p>El visor se monta con <b>bases y anillas</b> o con <b>monturas</b> (pivotantes o de carril). Hay que <b>nivelar</b> la retícula, respetar la distancia ocular y apretar los tornillos con el <b>par</b> que indica el fabricante. Lo hace mejor un armero.</p>' },
          { h: 'MOA y MRAD', p: '<p>Las torretas corrigen en <b>MOA</b> (minuto de ángulo, unos <b>2,9 cm a 100 m</b>) o en <b>MRAD</b> (milirradián, <b>10 cm a 100 m</b>). Los clics típicos son de ¼ MOA (0,73 cm a 100 m) o de 0,1 MRAD (1 cm a 100 m). A 200 m, cada clic vale el doble.</p>' },
          { h: 'Poner a tiro', p: '<p>Primero se centra a 25 m (o con un colimador). Después, a <b>100 m</b>, con el rifle bien apoyado, se disparan series de <b>tres tiros</b>, se mide el desvío del centro del grupo y se corrige con los clics. Muchos cazadores lo dejan <b>4 cm alto a 100 m</b>: así la bala no sube ni baja más de unos 4–5 cm hasta unos 180–200 m. Comprueba la puesta a tiro antes de cada temporada y tras cualquier golpe.</p>' }
        ],
        v: [{ k: 'dia', d: 'moa-mrad', cap: 'MOA y MRAD a 100 metros.' }, { k: 'dia', d: 'curva-tiro', cap: 'Puesto 4 cm alto a 100 m.' }, { k: 'foto', w: 'Telescopic_sight', lang: 'en', cap: 'Visor de rifle.', alt: 'Visor telescópico para rifle', fb: 'moa-mrad' }],
        fx: 'En <b>Alemania</b> y <b>Austria</b> la puesta a la distancia más favorable (GEE) es la norma tradicional. Allí es habitual pasar por una galería todos los años antes de la temporada, y algunos cotos lo exigen.',
        caso: { s: 'Tras el viaje al coto, tu rifle se ha caído en el maletero. Mañana es la montería.', q: '¿Qué haces?', o: [
          { t: 'Nada: los visores aguantan golpes.', ok: false, w: 'Un golpe puede mover el visor y hacer que hieras una res.' },
          { t: 'Compruebo la puesta a tiro en un lugar seguro y autorizado antes de cazar.', ok: true, w: 'Si no puedo comprobarlo, prefiero no disparar con dudas.' },
          { t: 'Subo dos clics por si acaso.', ok: false, w: 'Sin disparar no sabes cuánto se ha movido.' }] },
        ex: [
          { t: 'num', q: 'A 100 m tu grupo impacta 8 cm bajo y tu visor tiene clics de 0,1 MRAD (1 cm a 100 m). ¿Cuántos clics subes?', a: 8, tol: 0, u: 'clics', e: '8 cm ÷ 1 cm por clic = 8 clics.' },
          { t: 'num', q: 'Con clics de ¼ MOA (0,73 cm a 100 m), el grupo está 3 cm a la izquierda. ¿Cuántos clics a la derecha?', a: 4, tol: 0.5, u: 'clics', e: '3 ÷ 0,73 ≈ 4 clics.' },
          { t: 'num', q: '¿Qué pupila de salida tiene un visor de 42 mm de objetivo a 6 aumentos?', a: 7, tol: 0.2, u: 'mm', e: '42 ÷ 6 = 7 mm.' },
          { t: 'mc', q: '¿Cuánto mide 1 MRAD a 100 m?', o: ['10 cm', '2,9 cm', '1 m'], a: 0, e: '1 MOA ≈ 2,9 cm; 1 MRAD = 10 cm.' },
          { t: 'ord', q: 'Ordena los pasos para poner a tiro un rifle.', o: ['Montar y nivelar el visor', 'Centrar a 25 m', 'Serie de 3 tiros a 100 m con apoyo', 'Medir el desvío y corregir con los clics', 'Confirmar con otra serie'], e: 'Del montaje a la confirmación.' },
          { t: 'tf', q: 'En una retícula de primer plano focal, la retícula cambia de tamaño con los aumentos.', a: true, e: 'Así sus medidas valen en todos los aumentos.' },
          { t: 'open', q: '¿Cada cuánto comprobarías la puesta a tiro de tu rifle y en qué situaciones extra?' }
        ],
        r: ['Pupila de salida = objetivo ÷ aumentos; distancia ocular de 8–10 cm.', '1 MOA ≈ 2,9 cm y 1 MRAD = 10 cm a 100 m.', 'Puesta a tiro a 100 m con series de tres y comprobación antes de cada temporada.'],
        src: [ART, RFEC]
      },
      // 13
      {
        id: 'm4-13', t: 'Tiro en montería frente a tiro de rececho', min: 13, lvl: 3,
        obj: 'Adaptar arma, óptica y técnica al tiro rápido en movimiento o al tiro apoyado a distancia.',
        c: [
          { h: 'En montería', p: '<p>Tiros <b>cortos</b> (20–80 m), a reses en <b>movimiento</b> y con poco tiempo. Visor de <b>pocos aumentos</b> (1–4x o 1–6x) con punto iluminado, o un punto rojo, siempre en el mínimo y con los <b>dos ojos abiertos</b>. Se acompaña a la res con el cañón (<b>barrido</b>) y se dispara sin parar el movimiento, siempre dentro del <b>sector de tiro</b> y con un fondo seguro.</p>' },
          { h: 'La ventaja', p: '<p>La bala tarda en llegar y la res sigue corriendo: hay que <b>adelantar</b> el tiro. A 50 m, una bala a 800 m/s tarda unos 0,06 s, y un jabalí a 30 km/h (8,3 m/s) avanza en ese tiempo unos <b>50 cm</b>. A corta distancia, además, el visor está unos 4–5 cm por encima del cañón: la bala impacta algo <b>por debajo</b> del punto de mira.</p>' },
          { h: 'En rececho', p: '<p>Tiros <b>más largos</b> y casi siempre a una res parada. Visor de más aumentos (2,5–10x o 3–12x), <b>telémetro</b>, un <b>apoyo firme</b> (bípode, palos, mochila) y respiración tranquila: se dispara en la pausa del final de la espiración. El cazador elige la distancia y el momento: si no hay un tiro claro, no se dispara.</p>' }
        ],
        v: [{ k: 'foto', w: 'Double_rifle', lang: 'en', cap: 'Rifle express, clásico de las batidas centroeuropeas.', alt: 'Rifle express de dos cañones', fb: 'rifle-partes' }, { k: 'video', q: 'tiro jabalí corriendo galería', cap: 'Busca vídeos de práctica de tiro a jabalí corriendo.' }],
        fx: 'En <b>Alemania</b> y en los países nórdicos, la práctica en el «jabalí corriendo» (laufender Keiler) o en el «alce corriendo» es habitual, y a veces obligatoria, antes de participar en las batidas.',
        caso: { s: 'En la montería, un venado cruza a la carrera a 40 m. Lo tienes en el visor, pero al final del cruce se mete en la línea de tu vecino.', q: '¿Qué haces?', o: [
          { t: 'Tiro rápido antes de que llegue a la línea.', ok: false, w: 'Un tiro precipitado cerca del sector prohibido pone en riesgo al vecino.' },
          { t: 'Tiro solo si está claramente dentro de mi sector y con fondo seguro; si no, lo dejo pasar.', ok: true, w: 'La seguridad manda sobre cualquier lance.' },
          { t: 'Lo sigo con el cañón aunque pase por delante del vecino.', ok: false, w: 'Nunca se apunta hacia una persona.' }] },
        ex: [
          { t: 'num', q: 'A 50 m, la bala tarda unos 0,06 s. ¿Cuántos metros avanza en ese tiempo un jabalí a 8,3 m/s?', a: 0.5, tol: 0.1, u: 'm', e: '8,3 × 0,06 ≈ 0,5 m: hay que adelantar el tiro.' },
          { t: 'match', q: 'Empareja la modalidad con su equipo y técnica.', p: [['Montería', 'Visor 1–6x, dos ojos abiertos y barrido'], ['Rececho', 'Visor de más aumentos, apoyo y telémetro']], e: 'Cada modalidad tiene su tiro.' },
          { t: 'tf', q: 'En montería conviene llevar el visor con los aumentos al mínimo.', a: true, e: 'Así tienes más campo de visión.' },
          { t: 'mc', q: 'A 15 m, con el visor 4–5 cm por encima del cañón, la bala impacta…', o: ['Algo por debajo del punto de mira', 'Por encima', 'Exactamente en el punto'], a: 0, e: 'A tan corta distancia, la bala aún va por debajo de la línea de mira.' },
          { t: 'mc', q: '¿Cuándo se dispara al rececho?', o: ['En la pausa del final de la espiración, con un buen apoyo', 'Corriendo hacia la res', 'Con la respiración contenida mucho rato'], a: 0, e: 'Respiración tranquila y apoyo firme.' },
          { t: 'open', q: '¿Qué modalidad te atrae más, la montería o el rececho? ¿Qué tendrías que entrenar?' }
        ],
        r: ['Montería: tiro corto, en movimiento, pocos aumentos y dos ojos abiertos.', 'Hay que adelantar el tiro: a 50 m, unos 50 cm a un jabalí corriendo.', 'Rececho: tiro apoyado, telémetro y paciencia.'],
        src: [ART, RFEC]
      },
      // 14
      {
        id: 'm4-14', t: 'Limpieza, conservación y revisión', min: 12, lvl: 2,
        obj: 'Limpiar escopeta y rifle con seguridad, detectar desgastes y saber cuándo llevar el arma al armero.',
        c: [
          { h: 'Limpiar con seguridad', p: '<p>Lo primero, siempre: <b>descargar y comprobar</b> la recámara y el depósito, y retirar la munición de la mesa. Después:</p><ul><li>Desmonta lo básico (cerrojo, cañones).</li><li>Pasa la <b>baqueta desde la recámara</b>, nunca desde la boca, para no dañar la corona.</li><li>Usa un <b>disolvente</b> para residuos de pólvora, plomo o cobre, y cepillos de latón o bronce.</li><li>Seca y deja una película de aceite <b>muy fina</b>. El exceso de aceite atrae suciedad y puede pasar a la madera.</li><li>Tras un día de lluvia, sécala en cuanto llegues.</li></ul>' },
          { h: 'Revisar', p: '<p>Busca <b>óxido</b>, <b>abombamientos</b> o golpes en los cañones, <b>holguras</b> en la báscula (la escopeta «baila» al cerrarla), grietas en la culata y tornillos flojos en las monturas. Ante un abombamiento o un disparo extraño, <b>no vuelvas a disparar</b>: llévala al armero.</p>' },
          { h: 'Reparación y prueba (tema 6)', p: '<p>Las reparaciones deben hacerlas <b>armeros autorizados</b>. Las armas de fuego deben llevar los <b>punzones</b> de un banco oficial de pruebas: en España, el Banco Oficial de Pruebas de Eibar, y en general, los bancos reconocidos por la <b>C.I.P.</b>. Si se reparan o sustituyen piezas que soportan la presión del disparo, el arma debe volver a probarse.</p>' }
        ],
        v: [{ k: 'dia', d: 'limpieza', cap: 'Pasos de la limpieza.' }, { k: 'link', u: 'https://web.guardiacivil.es/export/sites/guardiaCivil/documentos/iarmas/temarios/tema6_es.pdf', l: 'Guardia Civil: tema 6 (reparación, prueba y depósito)' }],
        fx: 'La <b>C.I.P.</b> agrupa los bancos de pruebas de una docena de países, entre ellos España, Italia, Alemania, Francia, Bélgica y el Reino Unido. Sus marcas de prueba se reconocen entre todos ellos.',
        caso: { s: 'Limpiando tu escopeta ves un pequeño abultamiento en el cañón izquierdo, a unos 20 cm de la boca.', q: '¿Qué haces?', o: [
          { t: 'Sigo cazando y uso solo el cañón derecho.', ok: false, w: 'Un cañón abombado puede reventar; el otro también puede estar afectado.' },
          { t: 'Dejo de usar la escopeta y la llevo a un armero autorizado para que la revise.', ok: true, w: 'Un abombamiento suele venir de una obstrucción y debe revisarse antes de disparar.' },
          { t: 'Lo lijo yo mismo.', ok: false, w: 'Las reparaciones las hacen armeros autorizados.' }] },
        ex: [
          { t: 'ord', q: 'Ordena los pasos de la limpieza.', o: ['Descargar y comprobar recámara y depósito', 'Desmontar lo básico', 'Pasar la baqueta desde la recámara con disolvente', 'Secar y aceitar poco', 'Revisar desgastes'], e: 'Primero la seguridad, luego la limpieza.' },
          { t: 'tf', q: 'La baqueta se pasa mejor desde la boca del cañón.', a: false, e: 'Desde la recámara, para no dañar la corona.' },
          { t: 'mc', q: '¿Quién puede reparar un arma de fuego?', o: ['Un armero autorizado', 'Cualquier taller mecánico', 'El propio cazador'], a: 0, e: 'Tema 6 del examen.' },
          { t: 'mc', q: '¿Qué indican los punzones de un banco de pruebas?', o: ['Que el arma ha superado la prueba oficial de resistencia', 'El precio', 'El año de la licencia'], a: 0, e: 'En España, el Banco Oficial de Pruebas de Eibar.' },
          { t: 'match', q: 'Empareja el defecto con lo que puede indicar.', p: [['Abombamiento', 'Disparo con el cañón obstruido'], ['La báscula baila', 'Holgura por desgaste'], ['Óxido', 'Humedad sin secar']], e: 'Revisa tu arma tras cada temporada.' },
          { t: 'open', q: 'Diseña tu rutina de limpieza después de una jornada de caza con lluvia.' }
        ],
        r: ['Antes de limpiar: descargar y comprobar.', 'Baqueta desde la recámara, disolvente y poco aceite.', 'Reparaciones por armeros autorizados y armas con punzones de banco oficial.'],
        src: [GC(1), GC(6), CIP]
      },
      // 15
      {
        id: 'm4-15', t: 'Documentación, transporte y custodia del arma', min: 13, lvl: 3,
        obj: 'Repasar guías, revistas, transferencias, traslados y depósito (temas 3, 4 y 6 del examen).',
        c: [
          { h: 'Los documentos', p: '<ul><li><b>Licencia D</b> (rifles, hasta 5) o <b>E</b> (escopetas, hasta 6, y hasta 12 armas en total). Validez de <b>5 años</b>; solo una licencia de cada tipo por persona.</li><li><b>Guía de pertenencia</b>: el documento personal de cada arma. Debe <b>acompañarla</b> siempre.</li><li><b>Revista</b>: la Guardia Civil comprueba el arma y su documentación cuando corresponde según el Reglamento o cuando lo requiere la Intervención de Armas.</li></ul>' },
          { h: 'Transferir y trasladar', p: '<p>Una venta entre particulares se hace <b>ante la Intervención de Armas</b>, y el comprador debe tener la licencia que la ampare. La <b>guía de circulación</b> ampara traslados concretos que no cubren tu licencia y tu guía. Si cambias de domicilio, comunícalo.</p>' },
          { h: 'Transporte y custodia', p: '<p>En el vehículo, el arma va <b>descargada y enfundada</b>, mejor con la munición aparte y fuera de la vista. En casa, guárdala de forma que se eviten la pérdida, el robo y el uso por otros (un armero o una caja fuerte son lo recomendable), con la munición separada. Si te la roban o la pierdes, <b>denúncialo de inmediato</b>.</p>' },
          { h: 'El depósito', p: '<p>Si tu licencia caduca, te la retiran o no la renuevas, las armas deben <b>depositarse</b> en la Intervención de Armas o en un armero autorizado hasta que regularices la situación, las transfieras o se inutilicen.</p>' }
        ],
        v: [{ k: 'dia', d: 'armas-licencias', cap: 'Licencias D y E.' }, { k: 'link', u: 'https://web.guardiacivil.es/export/sites/guardiaCivil/documentos/iarmas/temarios/tema4_es.pdf', l: 'Guardia Civil: tema 4 (documentación)' }, { k: 'link', u: 'https://web.guardiacivil.es/export/sites/guardiaCivil/documentos/iarmas/temarios/tema3_es.pdf', l: 'Guardia Civil: tema 3 (circulación, revista y transferencias)' }],
        fx: 'En el <b>Reino Unido</b> la policía visita el domicilio para comprobar el armero antes de conceder el permiso. En <b>Alemania</b> la ley exige armeros certificados según el tipo y número de armas.',
        caso: { s: 'Un amigo te quiere vender su rifle «en mano, con un papel firmado entre los dos, que es más rápido».', q: '¿Qué haces?', o: [
          { t: 'Acepto: con el papel firmado es legal.', ok: false, w: 'Toda transferencia se formaliza ante la Intervención de Armas.' },
          { t: 'Hacemos la transferencia ante la Intervención de Armas, y yo con mi licencia D y cupo libre.', ok: true, w: 'Así se expide la nueva guía de pertenencia a mi nombre.' },
          { t: 'Me lo llevo y lo registro el año que viene.', ok: false, w: 'Tener un arma sin guía a tu nombre es una infracción grave.' }] },
        ex: [
          { t: 'mc', q: '¿Qué documento acompaña siempre al arma?', o: ['La guía de pertenencia', 'La tarjeta sanitaria', 'El seguro del coche'], a: 0, e: 'Cada arma tiene la suya.' },
          { t: 'num', q: '¿Cuántos años de validez tienen las licencias D y E?', a: 5, tol: 0, u: 'años', e: 'Cinco años.' },
          { t: 'tf', q: 'Una venta de armas entre particulares se puede hacer con un simple recibo.', a: false, e: 'Se hace ante la Intervención de Armas.' },
          { t: 'mc', q: '¿Cómo se transporta un arma en el coche?', o: ['Descargada y enfundada', 'Cargada con el seguro', 'Montada y a mano'], a: 0, e: 'Mejor con la munición aparte.' },
          { t: 'match', q: 'Empareja cada situación con lo que hay que hacer.', p: [['Robo del arma', 'Denunciarlo de inmediato'], ['Cambio de domicilio', 'Comunicarlo a la Intervención de Armas'], ['Licencia caducada', 'Depositar el arma'], ['Venta del arma', 'Transferencia ante la Intervención']], e: 'Temas 3, 4 y 6 del examen.' },
          { t: 'mc', q: '¿Cuántas licencias D puede tener una persona?', o: ['Una', 'Dos', 'Una por rifle'], a: 0, e: 'Una sola licencia D (y una E).' },
          { t: 'open', q: '¿Cómo vas a guardar tus armas y la munición en casa? Describe tu solución.' }
        ],
        r: ['Licencia D (hasta 5 rifles) o E (hasta 6 escopetas), 5 años; guía de pertenencia con cada arma.', 'Ventas ante la Intervención de Armas; traslados con guía de circulación cuando haga falta.', 'Transporte descargada y enfundada; custodia segura; depósito si no hay licencia.'],
        src: [GC(3), GC(4), GC(6), RA, LO]
      },
      // 16
      {
        id: 'm4-16', t: 'Fuera de España: armas y munición en cacerías internacionales', min: 13, lvl: 3,
        obj: 'Preparar un viaje de caza con armas: Tarjeta Europea, permisos de importación temporal y calibres mínimos por país.',
        c: [
          { h: 'Dentro de la UE', p: '<p>Para viajar con tus armas de caza a otro país de la UE necesitas la <b>Tarjeta Europea de Armas de Fuego</b>, que expide la Guardia Civil y en la que constan tus armas. Según la Directiva (UE) 2021/555, los cazadores pueden viajar con armas de caza sin autorización previa si llevan la tarjeta y pueden <b>justificar el motivo</b> del viaje (por ejemplo, la invitación a la cacería). Algunos países sí exigen permisos previos: compruébalo siempre.</p>' },
          { h: 'Fuera de la UE', p: '<p>Fuera de la UE se necesita, casi siempre, un <b>permiso de importación temporal</b> del país de destino, y los documentos de salida y regreso que te indique la Intervención de Armas. Muchos cazadores contratan un <b>organizador</b> que gestiona los permisos. Algunos países fijan <b>calibres o energías mínimos</b>: por ejemplo, Alemania para la caza mayor, o muchos países africanos (un mínimo de .375 H&H) para la caza peligrosa.</p>' },
          { h: 'El avión', p: '<p>Avisa a la aerolínea con antelación. El arma va <b>descargada</b>, en una <b>maleta rígida con cerradura</b>, y se factura. La munición va aparte, en su embalaje, con un límite habitual de <b>5 kg</b> por pasajero (normas IATA; cada aerolínea puede tener las suyas). Declara las armas a la salida y a la vuelta.</p>' }
        ],
        v: [{ k: 'dia', d: 'viaje-armas', cap: 'Pasos para viajar a cazar con tus armas.' }, { k: 'link', u: 'https://eur-lex.europa.eu/eli/dir/2021/555/oj', l: 'Directiva (UE) 2021/555 sobre el control de armas' }],
        fx: 'En <b>Sudáfrica</b>, el permiso temporal de importación se tramita con la policía (formulario SAPS 520). En <b>Canadá</b>, los no residentes presentan una declaración de armas de fuego en la frontera. En <b>Argentina</b>, la autoridad nacional de armas expide el permiso temporal. Los trámites cambian a menudo: confírmalos con el organizador y el consulado.',
        caso: { s: 'Te invitan a una batida en Alemania. Faltan dos semanas y no tienes la Tarjeta Europea de Armas de Fuego.', q: '¿Qué haces?', o: [
          { t: 'Llevo el rifle con mi licencia D y la guía, que vale en toda la UE.', ok: false, w: 'La licencia D no sustituye a la Tarjeta Europea fuera de España.' },
          { t: 'Pido la Tarjeta Europea en la Intervención de Armas, compruebo los requisitos alemanes (calibre y energía) y llevo la invitación; si no llego a tiempo, alquilo un arma allí.', ok: true, w: 'Así viajas en regla.' },
          { t: 'Llevo el rifle desmontado para que no se note.', ok: false, w: 'Sería una infracción grave.' }] },
        ex: [
          { t: 'mc', q: '¿Qué documento necesitas para viajar con tus armas de caza dentro de la UE?', o: ['La Tarjeta Europea de Armas de Fuego', 'Solo la licencia de caza', 'El pasaporte'], a: 0, e: 'La expide la Guardia Civil.' },
          { t: 'tf', q: 'Fuera de la UE suele hacer falta un permiso de importación temporal del país de destino.', a: true, e: 'Además de los trámites de salida y regreso.' },
          { t: 'num', q: '¿Cuántos kilos de munición se suelen permitir por pasajero en avión según la norma IATA?', a: 5, tol: 0, u: 'kg', e: 'Unos 5 kg brutos, embalados; cada aerolínea puede ser más estricta.' },
          { t: 'ord', q: 'Ordena los pasos para preparar un viaje de caza con armas.', o: ['Elegir el país, el organizador y la cacería', 'Tramitar la Tarjeta Europea o el permiso de importación', 'Comprobar los calibres y la munición exigidos', 'Avisar a la aerolínea y preparar la maleta rígida', 'Declarar las armas a la salida y a la vuelta'], e: 'Con tiempo y por escrito.' },
          { t: 'mc', q: 'En muchos países africanos, ¿qué calibre mínimo se exige para la caza peligrosa?', o: ['.375 H&H', '.243 Win', 'Calibre 12'], a: 0, e: 'Para búfalo, elefante o león.' },
          { t: 'open', q: '¿Qué cacería fuera de España te gustaría hacer y qué trámites crees que necesitarías?' }
        ],
        r: ['UE: Tarjeta Europea de Armas de Fuego e invitación que justifique el viaje.', 'Fuera de la UE: permiso de importación temporal y requisitos de calibre.', 'Avión: arma descargada en maleta rígida y munición aparte (unos 5 kg).'],
        src: [DIR, GC(4), FACE]
      }
    ],
    examExtra: [
      { t: 'mc', q: '¿Qué escopeta tiene el cañón más estrecho?', o: ['Calibre 28', 'Calibre 12', 'Calibre 16'], a: 0, e: 'Más número, cañón más estrecho.' },
      { t: 'tf', q: 'Un cartucho de 76 mm se puede disparar en una recámara de 70 mm si entra.', a: false, e: 'Nunca un cartucho más largo que la recámara.' },
      { t: 'mc', q: '¿Qué bala no es adecuada para la caza?', o: ['Blindada entera de tiro', 'Semiblindada', 'Pegada (bonded)'], a: 0, e: 'No se expande y hiere.' },
      { t: 'num', q: 'A 200 m, ¿cuántos centímetros vale un clic de 0,1 MRAD?', a: 2, tol: 0, u: 'cm', e: 'A 100 m vale 1 cm; a 200 m, el doble.' }
    ]
  });
})(window.CAZA);
