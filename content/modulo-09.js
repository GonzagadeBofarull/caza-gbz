/* CAZA GBZ · Módulo 9 · Trofeos, homologación y medición (contenido completo)
   Base: Junta Nacional de Homologación de Trofeos de Caza, CIC (fórmulas internacionales), Convenio CITES y
   Reglamento (CE) 338/97, Fundación Artemisan y RFEC. Las puntuaciones son de referencia: las tablas oficiales mandan. */
(function (C) {
  'use strict';
  const JNHTC = ['MITECO · caza y Junta Nacional de Homologación de Trofeos de Caza', 'https://www.miteco.gob.es/es/biodiversidad/temas/inventarios-nacionales/inventario-espanol-caza-pesca.html'];
  const CIC = ['CIC · Consejo Internacional de la Caza y Conservación (sistema de medición)', 'https://www.cic-wildlife.org/'];
  const CITES = ['CITES · Convención sobre el comercio internacional de especies amenazadas', 'https://cites.org/esp'];
  const CITES_ES = ['CITES España (autoridad administrativa)', 'https://www.cites.es/'];
  const RFEC = ['Real Federación Española de Caza', 'https://www.fecaza.com/'];
  const ART = ['Fundación Artemisan', 'https://www.fundacionartemisan.com/'];
  const UICN = ['UICN · Guía sobre la caza de trofeo como herramienta de conservación', 'https://www.iucn.org/'];

  C.content.register({
    id: 'm9', num: 9, status: 'full',
    title: 'Trofeos, homologación y medición',
    short: 'Trofeos',
    badge: { name: 'Medalla de Oro', desc: 'Sabes valorar, medir y homologar un trofeo con criterio de gestión' },
    intro: 'Cuernas, cuernos, colmillos y cráneos; fórmulas de medición, homologación oficial y selección cinegética.',
    lessons: [
      // 1
      {
        id: 'm9-01', t: 'Qué es un trofeo y por qué se mide', min: 11, lvl: 1,
        obj: 'Entender el trofeo como indicador de calidad poblacional y de gestión.',
        c: [
          { h: 'El trofeo', p: '<p>En caza mayor, el <b>trofeo</b> es la parte del animal que se conserva como recuerdo: la <b>cuerna</b> de los cérvidos, los <b>cuernos</b> de los bóvidos (cabra, rebeco, muflón, arruí) o los <b>colmillos</b> del jabalí. Para muchos cazadores es la memoria del lance.</p>' },
          { h: 'Por qué se mide', p: '<p>Medir trofeos con un <b>método común</b> permite comparar y, sobre todo, <b>seguir la calidad</b> de una población: si año tras año los trofeos de un coto empeoran, puede haber demasiados animales, falta de alimento o una extracción mal hecha (por ejemplo, cazar todos los machos jóvenes prometedores). Por eso el trofeo es un <b>indicador de gestión</b>.</p>' },
          { h: 'Lo que influye en un trofeo', p: '<ul><li><b>Edad</b>: el trofeo mejora hasta la madurez y luego decae.</li><li><b>Alimentación</b> y calidad del hábitat.</li><li><b>Genética</b>.</li><li><b>Densidad</b>: muchos animales, peores trofeos.</li></ul>' }
        ],
        v: [{ k: 'dia', d: 'cuernas-cuernos', cap: 'Cuernas y cuernos: dos tipos de trofeo.' }, { k: 'foto', w: 'Cervus_elaphus', cap: 'Ciervo con su cuerna.', alt: 'Ciervo macho con cuerna', fb: 'cuerna-medidas' }],
        fx: 'En <b>Norteamérica</b> se usan otros sistemas de medición, como el del <b>Boone and Crockett Club</b> y el del <b>Safari Club International (SCI)</b>.',
        caso: { s: 'En tu coto, la media de los trofeos de ciervo baja cada año desde hace cinco temporadas.', q: '¿Qué puede estar pasando?', o: [
          { t: 'Nada: es casualidad.', ok: false, w: 'Cinco años seguidos es una tendencia.' },
          { t: 'Puede haber exceso de animales, poco alimento o una extracción que elimina a los machos jóvenes buenos: hay que revisar la gestión.', ok: true, w: 'El trofeo es un indicador de gestión.' },
          { t: 'Que los cazadores miden mal.', ok: false, w: 'Con un método común las medidas son comparables.' }] },
        ex: [
          { t: 'match', q: 'Empareja la especie con su tipo de trofeo.', p: [['Ciervo', 'Cuerna'], ['Cabra montés', 'Cuernos'], ['Jabalí', 'Colmillos']], e: 'Tres tipos de trofeo.' },
          { t: 'tf', q: 'El trofeo sirve como indicador de la gestión de un coto.', a: true, e: 'Sigue la calidad de la población.' },
          { t: 'mc', q: '¿Qué influye en la calidad de un trofeo?', o: ['Edad, alimentación, genética y densidad', 'Solo la suerte', 'El calibre del rifle'], a: 0, e: 'Varios factores.' },
          { t: 'mc', q: '¿Qué pasa con los trofeos si hay demasiados animales?', o: ['Empeoran', 'Mejoran', 'No cambian'], a: 0, e: 'Hay menos alimento por animal.' },
          { t: 'tf', q: 'El trofeo mejora siempre con la edad, sin límite.', a: false, e: 'Mejora hasta la madurez y luego decae.' },
          { t: 'open', q: '¿Qué significa para ti un trofeo: recuerdo, dato o ambas cosas?' }
        ],
        r: ['El trofeo es la cuerna, los cuernos o los colmillos que se conservan.', 'Medirlo con un método común permite comparar y seguir la gestión.', 'Edad, alimento, genética y densidad influyen en su calidad.'],
        src: [JNHTC, CIC]
      },
      // 2
      {
        id: 'm9-02', t: 'La Junta Nacional de Homologación de Trofeos de Caza', min: 11, lvl: 2,
        obj: 'Conocer cómo funciona la homologación oficial en España.',
        c: [
          { h: 'Qué es', p: '<p>La <b>Junta Nacional de Homologación de Trofeos de Caza</b> es el órgano oficial que fija los criterios de medición y <b>homologa</b> (certifica) los trofeos de caza en España. Trabaja con <b>comisiones</b> y medidores acreditados en las comunidades y mantiene un <b>registro</b> de trofeos.</p>' },
          { h: 'Cómo se homologa', p: '<ol><li>El trofeo se prepara y se deja <b>secar</b> (lo habitual es esperar unos 3 meses tras la muerte).</li><li>Se presenta ante una <b>comisión</b> de homologación o un medidor oficial, con la documentación de la cacería (precinto, guía o autorización).</li><li>Se mide con la fórmula de la especie y se puntúa.</li><li>Si alcanza el mínimo, recibe la <b>medalla</b> (bronce, plata u oro) y su certificado.</li></ol>' },
          { h: 'Las fórmulas', p: '<p>Para la mayoría de especies se usan las fórmulas del <b>CIC</b>. Para especies ibéricas como la <b>cabra montés</b> o el <b>ciervo ibérico</b>, la Junta aplica fórmulas y mínimos <b>propios</b>, adaptados a su tamaño.</p>' }
        ],
        v: [{ k: 'dia', d: 'preparar-trofeo', cap: 'Del abate a la homologación.' }, { k: 'dia', d: 'medallas', cap: 'Medallas de referencia.' }],
        fx: 'En <b>Hungría</b>, <b>Austria</b> o <b>Polonia</b> también hay comisiones nacionales de trofeos que aplican las fórmulas del CIC y organizan grandes exposiciones.',
        caso: { s: 'Abates un corzo excepcional y quieres medirlo al día siguiente para saber la medalla.', q: '¿Qué haces?', o: [
          { t: 'Lo mido en casa y doy la medalla por segura.', ok: false, w: 'La medición oficial la hace un medidor acreditado.' },
          { t: 'Lo preparo, lo dejo secar y lo presento ante la comisión con la documentación de la cacería.', ok: true, w: 'Es el procedimiento oficial.' },
          { t: 'Lo vendo enseguida.', ok: false, w: 'No tiene que ver con la homologación.' }] },
        ex: [
          { t: 'mc', q: '¿Qué hace la Junta Nacional de Homologación?', o: ['Fija criterios y certifica los trofeos', 'Expide licencias de caza', 'Vende trofeos'], a: 0, e: 'Con comisiones y medidores.' },
          { t: 'num', q: '¿Cuántos meses de secado se suelen esperar antes de medir un trofeo?', a: 3, tol: 0, u: 'meses', e: 'Unos 3 meses.' },
          { t: 'ord', q: 'Ordena el proceso de homologación.', o: ['Preparar el trofeo', 'Dejarlo secar', 'Presentarlo ante la comisión con documentación', 'Medirlo con la fórmula', 'Recibir la medalla si alcanza el mínimo'], e: 'Procedimiento oficial.' },
          { t: 'tf', q: 'La cabra montés se mide con fórmulas y mínimos propios en España.', a: true, e: 'Adaptados a la especie ibérica.' },
          { t: 'mc', q: '¿Qué documentación se presenta?', o: ['La de la cacería: precinto, guía o autorización', 'El DNI solo', 'Ninguna'], a: 0, e: 'Para acreditar el origen legal.' },
          { t: 'open', q: 'Busca la comisión de homologación más cercana a ti.' }
        ],
        r: ['La Junta Nacional fija criterios y certifica los trofeos.', 'Preparar, secar, presentar con documentación, medir y medalla.', 'Fórmulas CIC y fórmulas propias para especies ibéricas.'],
        src: [JNHTC, CIC]
      },
      // 3
      {
        id: 'm9-03', t: 'El CIC y las fórmulas internacionales', min: 11, lvl: 2,
        obj: 'Conocer las fórmulas del Consejo Internacional de la Caza y su uso.',
        c: [
          { h: 'Un idioma común', p: '<p>El <b>CIC</b> (Consejo Internacional de la Caza y Conservación de la Fauna) creó a mediados del siglo XX un sistema de medición para comparar trofeos de distintos países. Se popularizó tras la gran exposición internacional de trofeos de Budapest (1971).</p>' },
          { h: 'Cómo es una fórmula', p: '<p>Cada especie tiene su fórmula. Combina:</p><ul><li><b>Medidas</b> en centímetros (longitudes, perímetros) multiplicadas por un <b>coeficiente</b>.</li><li><b>Peso</b> o <b>volumen</b> en algunas especies (corzo, ciervo).</li><li><b>Puntos</b> por el número de puntas o la envergadura.</li><li><b>Puntos de belleza</b> (color, perlado, puntas blancas) y <b>descuentos</b> por defectos.</li></ul><p>La suma da la <b>puntuación</b> que decide la medalla.</p>' },
          { h: 'Otros sistemas', p: '<p>Fuera de Europa se usan el <b>Boone and Crockett</b> y el <b>SCI</b> (Norteamérica) y el <b>Rowland Ward</b> (África, basado en medidas simples). Sus números <b>no son comparables</b> con los del CIC.</p>' }
        ],
        v: [{ k: 'dia', d: 'cuerna-medidas', cap: 'Las medidas de una cuerna.' }, { k: 'dia', d: 'medallas', cap: 'Mínimos de medalla CIC (referencia).' }],
        fx: 'El <b>Rowland Ward</b> británico, uno de los registros más antiguos (desde 1892), mide sobre todo la longitud de cuernos y colmillos.',
        caso: { s: 'Un amigo te dice que su ciervo canadiense tiene «300 puntos» y el tuyo español solo 180, así que el suyo es mucho mejor.', q: '¿Qué le contestas?', o: [
          { t: 'Que tiene razón.', ok: false, w: 'Pueden ser sistemas distintos.' },
          { t: 'Que hay que ver con qué sistema se midió cada uno: Boone and Crockett y CIC no son comparables, y las especies tampoco.', ok: true, w: 'Comparar solo dentro del mismo sistema y especie.' },
          { t: 'Que los puntos no significan nada.', ok: false, w: 'Significan, dentro de su sistema.' }] },
        ex: [
          { t: 'mc', q: '¿Qué es el CIC?', o: ['El Consejo Internacional de la Caza y Conservación de la Fauna', 'Un calibre', 'Una federación española'], a: 0, e: 'Fórmulas de trofeos y conservación.' },
          { t: 'tf', q: 'Las puntuaciones CIC y Boone and Crockett son comparables directamente.', a: false, e: 'Son sistemas distintos.' },
          { t: 'mc', q: '¿Qué combina una fórmula CIC?', o: ['Medidas con coeficientes, peso o volumen, puntos y belleza', 'Solo el peso', 'Solo la longitud'], a: 0, e: 'Varias medidas.' },
          { t: 'match', q: 'Empareja el sistema con su región.', p: [['CIC', 'Europa'], ['Boone and Crockett', 'Norteamérica'], ['Rowland Ward', 'África']], e: 'Varios sistemas.' },
          { t: 'tf', q: 'Los defectos del trofeo pueden restar puntos.', a: true, e: 'Descuentos por asimetría o anomalías.' },
          { t: 'open', q: '¿Por qué crees que es útil un sistema de medición común entre países?' }
        ],
        r: ['El CIC creó un sistema común para comparar trofeos.', 'Medidas con coeficientes, peso, puntos, belleza y descuentos.', 'Boone and Crockett, SCI y Rowland Ward no son comparables con el CIC.'],
        src: [CIC, JNHTC]
      },
      // 4
      {
        id: 'm9-04', t: 'Medir una cuerna de ciervo', min: 13, lvl: 3,
        obj: 'Aplicar las medidas de longitud, perímetros, puntas, peso y envergadura.',
        c: [
          { h: 'Las partes', p: '<p>De abajo arriba: <b>roseta</b> (base), <b>luchadera</b> (primera punta, hacia delante), <b>contraluchadera</b> (la segunda, si existe), <b>punta media</b> y, arriba, la <b>corona</b> (tres o más puntas juntas). El eje principal es la <b>vara</b>.</p>' },
          { h: 'Qué se mide', p: '<ul><li><b>Longitud de cada cuerna</b>, por el exterior de la curva, desde la roseta hasta la punta más alta.</li><li><b>Longitud de las luchaderas</b>.</li><li><b>Perímetros</b>: de la roseta y de la vara en puntos fijados por la fórmula.</li><li><b>Peso</b> del trofeo, con el cráneo cortado según la norma.</li><li><b>Envergadura</b>: la separación máxima entre las cuernas.</li><li><b>Número de puntas</b> (solo cuentan las que superan una longitud mínima, unos 2 cm).</li><li><b>Puntos de belleza</b>: color, perlado, puntas blancas y corona.</li></ul>' },
          { h: 'Herramientas', p: '<p>Cinta métrica de acero <b>flexible</b> y estrecha, balanza precisa y un medidor acreditado para la homologación oficial. Las medidas se toman en <b>centímetros</b> con un decimal.</p>' }
        ],
        v: [{ k: 'dia', d: 'cuerna-medidas', cap: 'Partes y medidas de la cuerna.' }, { k: 'dia', d: 'ciclo-ciervo', cap: 'La cuerna se renueva cada año.' }],
        fx: 'Los ciervos de <b>Europa central</b> (Hungría, Polonia) tienen cuernas mucho más pesadas que el ciervo ibérico, por eso en España se usan mínimos propios.',
        caso: { s: 'Un ciervo tiene 7 puntas en una cuerna y 6 en la otra, y una de ellas mide 1,5 cm.', q: '¿Cuenta esa punta?', o: [
          { t: 'Sí, todas las puntas cuentan.', ok: false, w: 'Solo cuentan las que superan una longitud mínima.' },
          { t: 'No: no llega a la longitud mínima para contar como punta (unos 2 cm).', ok: true, w: 'Las fórmulas fijan una longitud mínima.' },
          { t: 'Cuenta doble.', ok: false, w: 'No hay puntas dobles.' }] },
        ex: [
          { t: 'ord', q: 'Ordena las partes de la cuerna de abajo arriba.', o: ['Roseta', 'Luchadera', 'Contraluchadera', 'Punta media', 'Corona'], e: 'De la base a la punta.' },
          { t: 'mc', q: '¿Por dónde se mide la longitud de la cuerna?', o: ['Por el exterior de la curva', 'En línea recta', 'Por el interior'], a: 0, e: 'Desde la roseta a la punta más alta.' },
          { t: 'mc', q: '¿Qué es la envergadura?', o: ['La separación máxima entre las cuernas', 'El peso', 'El número de puntas'], a: 0, e: 'Se mide entre las dos cuernas.' },
          { t: 'num', q: 'Una cuerna mide 92,4 cm y la otra 95,0 cm. ¿Cuál es la longitud media?', a: 93.7, tol: 0.1, u: 'cm', e: '(92,4 + 95,0) ÷ 2 = 93,7 cm.' },
          { t: 'tf', q: 'La medición se hace con una cinta de acero flexible.', a: true, e: 'Estrecha y flexible.' },
          { t: 'open', q: 'Mide en casa (con una regla flexible) la longitud de un objeto curvo y compárala con la recta. ¿Qué diferencia hay?' }
        ],
        r: ['Roseta, luchadera, contraluchadera, punta media y corona.', 'Longitudes, perímetros, peso, envergadura, puntas y belleza.', 'Cinta de acero flexible y medidor acreditado.'],
        src: [JNHTC, CIC]
      },
      // 5
      {
        id: 'm9-05', t: 'Corzo: medición y peso', min: 11, lvl: 2,
        obj: 'Medir y valorar un trofeo de corzo.',
        c: [
          { h: 'Qué tiene de especial', p: '<p>En el corzo el trofeo es pequeño y lo que más pesa en la fórmula CIC es el <b>peso</b> y el <b>volumen</b> de la cuerna. Por eso es clave cómo se corta el cráneo: el corte normalizado deja el cráneo con un peso de referencia, y la fórmula aplica un <b>descuento</b> según el tipo de corte.</p>' },
          { h: 'Las medidas', p: '<ul><li><b>Longitud</b> media de las cuernas.</li><li><b>Peso</b> del trofeo en gramos (con un coeficiente de 0,1).</li><li><b>Volumen</b> de la cuerna, medido por desplazamiento de agua (coeficiente 0,3).</li><li><b>Envergadura</b>, <b>color</b>, <b>perlado</b> (las perlas o rugosidades), <b>rosetas</b> y <b>puntas</b>, con puntos de belleza.</li></ul><p>El corzo típico tiene <b>3 puntas</b> por cuerna (6 en total) cuando es adulto.</p>' },
          { h: 'Medallas de referencia (CIC)', p: '<p>Bronce desde <b>105</b> puntos, plata desde <b>115</b> y oro desde <b>130</b>. Los corzos ibéricos rara vez llegan al oro: suelen ser más pequeños que los centroeuropeos.</p>' }
        ],
        v: [{ k: 'dia', d: 'medallas', cap: 'Mínimos CIC de referencia.' }, { k: 'foto', w: 'Capreolus_capreolus', cap: 'Corzo macho.', alt: 'Corzo macho con cuerna', fb: 'medallas' }],
        fx: 'Los mejores corzos del mundo se cazan en <b>Suecia</b>, <b>Polonia</b> o <b>Hungría</b>, donde los trofeos superan con frecuencia los 140 puntos CIC.',
        caso: { s: 'Te ofrecen cortar el cráneo de tu corzo «como quieras, da igual».', q: '¿Qué haces?', o: [
          { t: 'Lo corto como sea.', ok: false, w: 'En el corzo el corte afecta mucho al peso y a la puntuación.' },
          { t: 'Pido que se haga el corte normalizado, porque el peso cuenta mucho en la fórmula.', ok: true, w: 'El corte cambia la puntuación.' },
          { t: 'No lo corto y lo pongo entero.', ok: false, w: 'Para homologar hay que hacer el corte.' }] },
        ex: [
          { t: 'mc', q: '¿Qué pesa más en la fórmula del corzo?', o: ['El peso y el volumen', 'La envergadura', 'El color'], a: 0, e: 'Por eso importa el corte.' },
          { t: 'num', q: '¿Cuántas puntas tiene en total un corzo adulto típico?', a: 6, tol: 0, u: 'puntas', e: 'Tres por cuerna.' },
          { t: 'num', q: 'Un trofeo de corzo pesa 400 g. Con un coeficiente de 0,1, ¿cuántos puntos aporta el peso?', a: 40, tol: 0, u: 'puntos', e: '400 × 0,1 = 40 puntos.' },
          { t: 'match', q: 'Empareja la medalla CIC del corzo con su mínimo.', p: [['Bronce', '105'], ['Plata', '115'], ['Oro', '130']], e: 'Valores de referencia.' },
          { t: 'tf', q: 'El volumen de la cuerna del corzo se mide por desplazamiento de agua.', a: true, e: 'Coeficiente 0,3.' },
          { t: 'open', q: '¿Por qué crees que los corzos ibéricos suelen tener trofeos más pequeños?' }
        ],
        r: ['En el corzo pesan mucho el peso y el volumen; el corte importa.', 'Longitud, peso ×0,1, volumen ×0,3 y puntos de belleza.', 'Bronce 105, plata 115, oro 130 (referencia CIC).'],
        src: [CIC, JNHTC]
      },
      // 6
      {
        id: 'm9-06', t: 'Gamo: palas y medición', min: 11, lvl: 2,
        obj: 'Medir y valorar un trofeo de gamo.',
        c: [
          { h: 'La pala', p: '<p>El gamo adulto tiene una cuerna con la parte superior <b>ancha y aplanada</b>: la <b>pala</b>, con puntas (las «espigas») en su borde. Los machos jóvenes no tienen pala: tienen varas con pocas puntas.</p>' },
          { h: 'Qué se mide', p: '<ul><li><b>Longitud</b> de las cuernas.</li><li><b>Longitud y anchura de las palas</b>, que son lo más valorado.</li><li><b>Perímetros</b> de la vara y la roseta.</li><li><b>Luchaderas</b>.</li><li><b>Peso</b>.</li><li>Puntos de belleza (color, espigas, forma) y descuentos por asimetría.</li></ul>' },
          { h: 'Medallas de referencia (CIC)', p: '<p>Bronce desde <b>160</b>, plata desde <b>170</b> y oro desde <b>180</b> puntos.</p>' }
        ],
        v: [{ k: 'foto', w: 'Dama_dama', cap: 'Gamo con sus palas.', alt: 'Gamo macho con cuerna en pala', fb: 'medallas' }, { k: 'dia', d: 'medallas', cap: 'Mínimos CIC de referencia.' }],
        fx: 'Los grandes gamos de <b>Hungría</b> y <b>Dinamarca</b> son referencia mundial; el gamo se introdujo en muchos países desde el Mediterráneo oriental.',
        caso: { s: 'Ves un gamo con varas finas y sin pala.', q: '¿Qué te dice el trofeo?', o: [
          { t: 'Que es un macho viejo.', ok: false, w: 'Los viejos tienen pala, a veces decadente.' },
          { t: 'Que probablemente es un macho joven, que todavía no ha desarrollado pala.', ok: true, w: 'La pala aparece con la edad.' },
          { t: 'Que es una hembra.', ok: false, w: 'Las hembras no tienen cuerna.' }] },
        ex: [
          { t: 'mc', q: '¿Qué es la pala del gamo?', o: ['La parte superior ancha y aplanada de la cuerna', 'Su cola', 'Una herramienta'], a: 0, e: 'Lo más valorado.' },
          { t: 'tf', q: 'Los gamos jóvenes ya tienen pala.', a: false, e: 'Tienen varas con pocas puntas.' },
          { t: 'match', q: 'Empareja la medalla CIC del gamo con su mínimo.', p: [['Bronce', '160'], ['Plata', '170'], ['Oro', '180']], e: 'Valores de referencia.' },
          { t: 'mc', q: '¿Qué medida es más valorada en el gamo?', o: ['Longitud y anchura de las palas', 'El color del pelo', 'La cola'], a: 0, e: 'Junto a la longitud de las cuernas.' },
          { t: 'tf', q: 'La asimetría entre las dos palas puede restar puntos.', a: true, e: 'Descuentos por asimetría.' },
          { t: 'open', q: 'Busca una foto de un gamo y señala su pala, sus espigas y sus luchaderas.' }
        ],
        r: ['El gamo adulto tiene pala: la parte superior ancha de la cuerna.', 'Longitud, palas, perímetros, luchaderas, peso y belleza.', 'Bronce 160, plata 170, oro 180 (referencia CIC).'],
        src: [CIC, JNHTC]
      },
      // 7
      {
        id: 'm9-07', t: 'Jabalí: colmillos y amoladeras', min: 12, lvl: 2,
        obj: 'Extraer, preparar y medir los colmillos del jabalí.',
        c: [
          { h: 'Navajas y amoladeras', p: '<p>El macho de jabalí tiene dos pares de caninos que crecen toda la vida:</p><ul><li>Las <b>navajas</b> o <b>defensas</b>: los colmillos inferiores, largos y curvos. Gran parte queda dentro de la mandíbula.</li><li>Las <b>amoladeras</b>: los colmillos superiores, más cortos, contra los que se afilan las navajas.</li></ul>' },
          { h: 'Extraer y preparar', p: '<p>Hay que <b>cocer</b> la cabeza (o la mandíbula) a fuego suave para poder sacar los colmillos <b>enteros</b>, con la parte de dentro, que es frágil y hueca. Después se limpian, se dejan secar y la cavidad se rellena (por ejemplo con cera o resina) para que no se agrieten.</p>' },
          { h: 'Qué se mide (CIC)', p: '<ul><li><b>Longitud</b> de cada navaja, por la curva exterior.</li><li><b>Anchura</b> de las navajas y de las amoladeras en su punto más ancho.</li><li>Puntos de belleza.</li></ul><p>Medallas de referencia: bronce desde <b>110</b>, plata desde <b>115</b> y oro desde <b>120</b> puntos.</p>' }
        ],
        v: [{ k: 'foto', w: 'Sus_scrofa', cap: 'Jabalí macho: se ven las navajas y las amoladeras.', alt: 'Jabalí macho', fb: 'medallas' }, { k: 'dia', d: 'medallas', cap: 'Mínimos CIC de referencia.' }],
        fx: 'Los jabalíes de los <b>Cárpatos</b> (Rumanía) y de <b>Turquía</b> tienen fama de dar los mayores colmillos de Europa.',
        caso: { s: 'Un compañero quiere sacar las navajas de tu jabalí tirando de ellas con unos alicates.', q: '¿Qué le dices?', o: [
          { t: 'Que adelante, así es más rápido.', ok: false, w: 'Se romperían: buena parte está dentro y es frágil.' },
          { t: 'Que hay que cocer la mandíbula a fuego suave y sacarlas enteras, y luego rellenarlas para que no se agrieten.', ok: true, w: 'Así se conserva el trofeo entero.' },
          { t: 'Que las corte por la encía.', ok: false, w: 'Perderías la mayor parte del colmillo.' }] },
        ex: [
          { t: 'match', q: 'Empareja el colmillo con su posición.', p: [['Navajas', 'Inferiores, largas y curvas'], ['Amoladeras', 'Superiores, más cortas']], e: 'Dos pares de caninos.' },
          { t: 'tf', q: 'Una gran parte de las navajas queda dentro de la mandíbula.', a: true, e: 'Por eso hay que extraerlas enteras.' },
          { t: 'mc', q: '¿Cómo se extraen los colmillos?', o: ['Cociendo a fuego suave', 'Con alicates', 'Cortando la encía'], a: 0, e: 'Así salen enteros.' },
          { t: 'match', q: 'Empareja la medalla CIC del jabalí con su mínimo.', p: [['Bronce', '110'], ['Plata', '115'], ['Oro', '120']], e: 'Valores de referencia.' },
          { t: 'mc', q: '¿Por qué se rellena la cavidad del colmillo?', o: ['Para que no se agriete', 'Para que pese más', 'Por estética'], a: 0, e: 'Es hueco y frágil.' },
          { t: 'open', q: '¿Cómo distinguirías un macho viejo por sus colmillos en el campo?' }
        ],
        r: ['Navajas (inferiores) y amoladeras (superiores).', 'Se extraen cociendo a fuego suave y se rellenan.', 'Longitud y anchuras; bronce 110, plata 115, oro 120 (CIC).'],
        src: [CIC, JNHTC]
      },
      // 8
      {
        id: 'm9-08', t: 'Cabra montés: cuernos y edad', min: 12, lvl: 3,
        obj: 'Medir un trofeo de macho montés y estimar su edad por los medrones.',
        c: [
          { h: 'Cuernos que cuentan la historia', p: '<p>Los cuernos de la cabra montés crecen <b>toda la vida</b>. Cada invierno el crecimiento se frena y queda un anillo: el <b>medrón</b>. Contando los medrones se estima la <b>edad</b>. Los dos o tres primeros años apenas se marcan, y en los machos muy viejos los anillos se juntan cerca de la base.</p>' },
          { h: 'Las subespecies', p: '<p>En España se distinguen sobre todo la cabra de <b>Gredos</b> (<i>Capra pyrenaica victoriae</i>), de cuernos en forma de lira abierta, y la del <b>sur y levante</b> (<i>C. p. hispanica</i>), de cuernos más cortos y cerrados. Por eso la Junta Nacional usa fórmulas y mínimos propios y, a veces, distingue entre ellas.</p>' },
          { h: 'Qué se mide', p: '<ul><li><b>Longitud</b> de cada cuerno por la curva.</li><li><b>Perímetro</b> en la base.</li><li><b>Envergadura</b>.</li><li><b>Edad</b> por los medrones.</li></ul><p>Un macho montés suele dar su mejor trofeo a partir de los <b>10–12 años</b>.</p>' }
        ],
        v: [{ k: 'dia', d: 'medrones', cap: 'Los medrones: un anillo por invierno.' }, { k: 'foto', w: 'Capra_pyrenaica', cap: 'Macho montés.', alt: 'Macho de cabra montés en roquedo', fb: 'medrones' }],
        fx: 'En los <b>Alpes</b>, el íbice alpino se mide de forma parecida y su edad también se lee por los anillos. En <b>Asia central</b>, las grandes cabras (markhor, íbice siberiano) se miden por la longitud.',
        caso: { s: 'En un rececho de montés, el guarda te dice que el macho que ves tiene 6 años y un cuerno muy largo para su edad.', q: '¿Qué haces?', o: [
          { t: 'Lo tiro: es el más largo.', ok: false, w: 'Un macho joven y prometedor es mejor dejarlo crecer.' },
          { t: 'Lo dejo crecer: es joven y su genética es buena. Busco un macho viejo según el plan del coto.', ok: true, w: 'Selección: se cazan los viejos, se respetan los jóvenes buenos.' },
          { t: 'Le disparo a otro cualquiera.', ok: false, w: 'Hay que elegir según el plan.' }] },
        ex: [
          { t: 'mc', q: '¿Qué es un medrón?', o: ['Un anillo de crecimiento anual del cuerno', 'Un tipo de punta', 'Una enfermedad'], a: 0, e: 'Se marca cada invierno.' },
          { t: 'tf', q: 'Los cuernos de la cabra montés crecen toda la vida.', a: true, e: 'A diferencia de las cuernas.' },
          { t: 'match', q: 'Empareja la subespecie con su zona.', p: [['C. p. victoriae', 'Gredos'], ['C. p. hispanica', 'Sur y levante']], e: 'Dos subespecies principales.' },
          { t: 'num', q: 'Cuentas 9 medrones claros y estimas 2 años sin marcar en la punta. ¿Qué edad tiene aproximadamente?', a: 11, tol: 0, u: 'años', e: '9 + 2 = 11 años.' },
          { t: 'mc', q: '¿A partir de qué edad suele dar un macho montés su mejor trofeo?', o: ['10–12 años', '2–3 años', '20 años'], a: 0, e: 'En la madurez.' },
          { t: 'open', q: '¿Por qué es importante respetar a los machos jóvenes con buenos cuernos?' }
        ],
        r: ['Los cuernos de la montés crecen toda la vida y marcan un medrón cada invierno.', 'Gredos (victoriae) y sur (hispanica): fórmulas propias.', 'Mejor trofeo a partir de los 10–12 años; se respetan los jóvenes buenos.'],
        src: [JNHTC, CIC]
      },
      // 9
      {
        id: 'm9-09', t: 'Rebeco, muflón y arruí', min: 11, lvl: 2,
        obj: 'Medir trofeos de rebeco, muflón y arruí.',
        c: [
          { h: 'Rebeco', p: '<p>Cuernos cortos, negros, en forma de <b>gancho</b> hacia atrás. Los tienen machos y hembras (los del macho, más gruesos y con el gancho más cerrado). Se mide la <b>longitud</b>, los <b>perímetros</b> en la base, la <b>altura</b> y la <b>envergadura</b>. En España hay rebeco pirenaico (<i>Rupicapra pyrenaica pyrenaica</i>) y cantábrico (<i>R. p. parva</i>).</p>' },
          { h: 'Muflón', p: '<p>Los machos tienen cuernos gruesos en <b>espiral</b>. Se mide la <b>longitud</b> por la curva exterior, el <b>perímetro</b> de la base y la <b>envergadura</b>. Se considera un buen trofeo cuando la espiral se acerca a una vuelta completa.</p>' },
          { h: 'Arruí', p: '<p>El arruí (<i>Ammotragus lervia</i>), originario del norte de África, se introdujo en Sierra Espuña (Murcia) en 1970. Sus cuernos, curvados hacia atrás y afuera, se miden por <b>longitud</b> y <b>perímetro</b> de la base. Es una especie <b>exótica</b>; su gestión y su situación legal están en debate.</p>' }
        ],
        v: [{ k: 'foto', w: 'Rupicapra_pyrenaica', cap: 'Rebeco.', alt: 'Rebeco en la montaña', fb: 'cuernas-cuernos' }, { k: 'foto', w: 'Muflón', cap: 'Muflón macho.', alt: 'Muflón con cuernos en espiral', fb: 'cuernas-cuernos' }],
        fx: 'El <b>argalí</b> de Asia central y el <b>borrego cimarrón</b> de Norteamérica son los «grandes carneros» más buscados, con trofeos regulados y cuotas estrictas.',
        caso: { s: 'Ves dos rebecos con cuernos parecidos y no sabes cuál es el macho.', q: '¿En qué te fijas?', o: [
          { t: 'En el color del pelo.', ok: false, w: 'No es el mejor criterio.' },
          { t: 'En el grosor de los cuernos y en lo cerrado del gancho: el macho los tiene más gruesos y más cerrados.', ok: true, w: 'Y en el comportamiento y la silueta.' },
          { t: 'En que solo los machos tienen cuernos.', ok: false, w: 'En el rebeco los tienen los dos sexos.' }] },
        ex: [
          { t: 'tf', q: 'Las hembras de rebeco también tienen cuernos.', a: true, e: 'Más finos y menos cerrados.' },
          { t: 'match', q: 'Empareja la especie con la forma de su cuerno.', p: [['Rebeco', 'Gancho hacia atrás'], ['Muflón', 'Espiral'], ['Arruí', 'Curvado hacia atrás y afuera']], e: 'Formas típicas.' },
          { t: 'mc', q: '¿Dónde se introdujo el arruí en España?', o: ['Sierra Espuña (Murcia)', 'Gredos', 'Picos de Europa'], a: 0, e: 'En 1970.' },
          { t: 'mc', q: '¿Cuándo es buen trofeo un muflón?', o: ['Cuando la espiral se acerca a una vuelta completa', 'Cuando es joven', 'Cuando no tiene cuernos'], a: 0, e: 'Indica madurez.' },
          { t: 'match', q: 'Empareja la subespecie de rebeco con su cordillera.', p: [['R. p. pyrenaica', 'Pirineo'], ['R. p. parva', 'Cordillera Cantábrica']], e: 'Dos subespecies.' },
          { t: 'open', q: '¿Qué opinas de la caza de especies exóticas como el arruí?' }
        ],
        r: ['Rebeco: gancho en ambos sexos; pirenaico y cantábrico.', 'Muflón: espiral; buen trofeo cerca de una vuelta.', 'Arruí: exótico, introducido en 1970 en Sierra Espuña.'],
        src: [CIC, JNHTC]
      },
      // 10
      {
        id: 'm9-10', t: 'Preparación del trofeo', min: 12, lvl: 2,
        obj: 'Cocer, blanquear y montar un trofeo sin dañarlo.',
        c: [
          { h: 'Paso a paso', p: '<ol><li><b>Cortar el cráneo</b> según el corte de homologación de la especie (se pierde peso, así que debe hacerse bien).</li><li><b>Cocer</b> a fuego suave, <b>sin sumergir la cuerna</b> ni los cuernos: el agua caliente decolora la cuerna y despega el estuche de los cuernos.</li><li><b>Limpiar</b> la carne y la grasa con cuidado.</li><li><b>Desengrasar</b> el hueso.</li><li><b>Blanquear</b> el hueso con agua oxigenada, protegiendo la cuerna con film o papel.</li><li><b>Secar</b> al aire, a la sombra, al menos 3 meses antes de medir.</li></ol>' },
          { h: 'Cuernos huecos', p: '<p>En la montés, el rebeco o el muflón, el <b>estuche</b> de cuerno se separa del núcleo de hueso tras cocer. Se limpia el núcleo, se deja secar y se vuelve a montar el estuche, a veces con un poco de adhesivo.</p>' },
          { h: 'Taxidermista', p: '<p>Para una cabeza naturalizada o un montaje complejo, lo mejor es un <b>taxidermista</b>. Entrégale la piel bien conservada (salada o congelada) y la documentación de la pieza.</p>' }
        ],
        v: [{ k: 'dia', d: 'preparar-trofeo', cap: 'Preparar un trofeo.' }],
        fx: 'En <b>Centroeuropa</b> el trofeo de corzo se monta tradicionalmente sobre una tablilla de madera tallada, con la fecha y el lugar escritos detrás.',
        caso: { s: 'Para blanquear el cráneo de tu ciervo, piensas sumergirlo entero en agua oxigenada.', q: '¿Es buena idea?', o: [
          { t: 'Sí, así queda todo uniforme.', ok: false, w: 'La cuerna perdería su color natural.' },
          { t: 'No: solo se blanquea el hueso, protegiendo la cuerna.', ok: true, w: 'El color de la cuerna es parte de su valor.' },
          { t: 'Sí, y luego la pinto.', ok: false, w: 'Pintar la cuerna se penaliza.' }] },
        ex: [
          { t: 'ord', q: 'Ordena la preparación de un trofeo.', o: ['Cortar el cráneo', 'Cocer sin sumergir la cuerna', 'Limpiar y desengrasar', 'Blanquear el hueso', 'Secar al menos 3 meses'], e: 'Del corte a la medición.' },
          { t: 'tf', q: 'Al cocer, la cuerna debe quedar fuera del agua.', a: true, e: 'Si no, se decolora.' },
          { t: 'mc', q: '¿Qué pasa con los cuernos huecos tras cocer?', o: ['El estuche se separa del núcleo de hueso', 'Se rompen', 'Nada'], a: 0, e: 'Se limpia el núcleo y se vuelve a montar.' },
          { t: 'mc', q: '¿Con qué se blanquea el hueso?', o: ['Con agua oxigenada', 'Con lejía pura', 'Con pintura'], a: 0, e: 'Protegiendo la cuerna.' },
          { t: 'tf', q: 'Para una naturalización conviene llevar la piel salada o congelada al taxidermista.', a: true, e: 'Y con la documentación.' },
          { t: 'open', q: '¿Dónde y cómo expondrías tu primer trofeo?' }
        ],
        r: ['Cortar, cocer sin sumergir la cuerna, limpiar, desengrasar, blanquear y secar.', 'En cuernos huecos se separa y se vuelve a montar el estuche.', 'Para naturalizar, piel bien conservada y taxidermista.'],
        src: [JNHTC, RFEC]
      },
      // 11
      {
        id: 'm9-11', t: 'Trofeo y edad: estimar la edad en campo', min: 12, lvl: 3,
        obj: 'Relacionar la morfología del trofeo con la edad del animal.',
        c: [
          { h: 'El ciervo', p: '<ul><li><b>Varetos</b> (1–2 años): varas sin puntas o con muy pocas.</li><li><b>Jóvenes</b> (3–5 años): cuerna fina, alta, rosetas pequeñas, cuerpo esbelto.</li><li><b>Maduros</b> (6–10 años): cuerna gruesa, buena corona, cuello grueso, cuerpo pesado.</li><li><b>Viejos</b> (más de 10–12 años): cuerna que <b>retrocede</b> (menos puntas, corona pobre), rosetas muy anchas y hundidas, panza caída.</li></ul>' },
          { h: 'El corzo', p: '<p>El corzo joven tiene rosetas pequeñas y separadas, y cuerna fina. El viejo, rosetas <b>anchas</b> y casi <b>tocándose</b>, cuerna más baja y gruesa, y la cara más gris.</p>' },
          { h: 'Juzgar con todo el animal', p: '<p>El trofeo engaña si se mira solo. Hay que juntar <b>cuerpo, cuello, cabeza, comportamiento</b> y trofeo (módulo 3). En el rececho, el guarda o guía ayuda a confirmar la edad antes del disparo.</p>' }
        ],
        v: [{ k: 'dia', d: 'ciclo-ciervo', cap: 'La cuerna se renueva y cambia con la edad.' }, { k: '3d', s: 'anatomia' }],
        fx: 'En <b>Alemania</b> y <b>Austria</b> los planes de caza clasifican a los machos por clases de edad (jóvenes, medianos, viejos) y fijan cuántos se pueden cazar de cada clase.',
        caso: { s: 'Ves un venado con cuerna alta y fina, muchas puntas pero poco grosor, y cuerpo esbelto.', q: '¿Qué edad le estimas?', o: [
          { t: 'Viejo: tiene muchas puntas.', ok: false, w: 'Las puntas no dicen la edad por sí solas.' },
          { t: 'Joven (3–5 años): cuerna fina y cuerpo esbelto. Mejor dejarlo crecer.', ok: true, w: 'Grosor y cuerpo indican juventud.' },
          { t: 'No se puede saber nada.', ok: false, w: 'Se puede estimar con varios rasgos.' }] },
        ex: [
          { t: 'match', q: 'Empareja la clase de edad del ciervo con su rasgo.', p: [['Vareto', 'Varas sin apenas puntas'], ['Maduro', 'Cuerna gruesa con buena corona'], ['Viejo', 'Cuerna que retrocede, rosetas hundidas']], e: 'Clases de edad.' },
          { t: 'tf', q: 'Un ciervo con muchas puntas es siempre viejo.', a: false, e: 'Hay que mirar grosor, cuerpo y comportamiento.' },
          { t: 'mc', q: '¿Cómo son las rosetas de un corzo viejo?', o: ['Anchas y casi tocándose', 'Pequeñas y separadas', 'No tiene'], a: 0, e: 'Signo de edad.' },
          { t: 'mc', q: '¿Qué significa que la cuerna «retrocede»?', o: ['Que pierde puntas y calidad por la vejez', 'Que crece hacia atrás', 'Que se cae'], a: 0, e: 'Típico de ciervos muy viejos.' },
          { t: 'tf', q: 'Para estimar la edad hay que juntar cuerpo, cuello, cabeza, comportamiento y trofeo.', a: true, e: 'El trofeo solo engaña.' },
          { t: 'open', q: 'Busca fotos de ciervos y clasifícalos en jóvenes, maduros y viejos.' }
        ],
        r: ['Ciervo: vareto, joven, maduro y viejo con cuerna que retrocede.', 'Corzo viejo: rosetas anchas y juntas.', 'La edad se juzga con todo el animal, no solo con el trofeo.'],
        src: [ART, CIC]
      },
      // 12
      {
        id: 'm9-12', t: 'Selección cinegética', min: 12, lvl: 3,
        obj: 'Distinguir caza selectiva, de gestión y de trofeo, y aplicar criterios de extracción.',
        c: [
          { h: 'Tres conceptos', p: '<ul><li><b>Caza de trofeo</b>: se busca un macho maduro o viejo con un buen trofeo.</li><li><b>Caza selectiva</b>: se retiran animales con <b>defectos</b> o malas características (cuernas anómalas, mala condición, machos jóvenes con mal desarrollo) para mejorar la población.</li><li><b>Caza de gestión</b>: se retiran animales para ajustar la <b>densidad</b> y la proporción de sexos, sobre todo <b>hembras</b>.</li></ul>' },
          { h: 'Criterios de extracción', p: '<ul><li><b>Respetar</b> a los machos jóvenes con buen desarrollo.</li><li>Cazar machos <b>viejos</b> (ya se han reproducido).</li><li>Cazar <b>hembras</b> lo suficiente para controlar la población (en ciervo, a menudo tantas o más que machos).</li><li>Retirar animales <b>enfermos</b> o débiles.</li></ul>' },
          { h: 'El error clásico', p: '<p>Cazar solo los <b>mejores machos jóvenes</b> (los que más prometen) empobrece la población: se quitan los mejores genes antes de que se reproduzcan. Y no cazar hembras dispara la densidad y empeora todo.</p>' }
        ],
        v: [{ k: 'dia', d: 'piramide', cap: 'La pirámide de edades guía la selección.' }],
        fx: 'En <b>Escandinavia</b>, la gestión del alce fija cupos por sexo y edad (terneros, hembras, machos) cada año según los censos.',
        caso: { s: 'Tu coto tiene muchas ciervas y los socios solo quieren cazar venados.', q: '¿Qué propones?', o: [
          { t: 'Seguir así: los venados son lo que interesa.', ok: false, w: 'La densidad crecerá y empeorarán los trofeos.' },
          { t: 'Cazar también hembras para ajustar la densidad y la proporción de sexos, y respetar a los machos jóvenes prometedores.', ok: true, w: 'La gestión necesita extraer hembras.' },
          { t: 'Cazar todo lo que salga.', ok: false, w: 'Sin plan no hay gestión.' }] },
        ex: [
          { t: 'match', q: 'Empareja el tipo de caza con su objetivo.', p: [['Trofeo', 'Macho maduro con buen trofeo'], ['Selectiva', 'Retirar animales con defectos'], ['Gestión', 'Ajustar densidad y sexos']], e: 'Tres conceptos.' },
          { t: 'tf', q: 'Cazar solo los mejores machos jóvenes mejora la población.', a: false, e: 'La empobrece.' },
          { t: 'mc', q: '¿Por qué hay que cazar hembras de ciervo?', o: ['Para controlar la densidad', 'Por su trofeo', 'No hay que cazarlas'], a: 0, e: 'Son las que crían.' },
          { t: 'mc', q: '¿Qué machos conviene cazar?', o: ['Los viejos y los que tienen mal desarrollo', 'Los jóvenes prometedores', 'Todos'], a: 0, e: 'Selección.' },
          { t: 'tf', q: 'Retirar animales enfermos o débiles es parte de la gestión.', a: true, e: 'Mejora la sanidad.' },
          { t: 'open', q: 'Diseña un cupo de una temporada para un coto con 100 ciervos: cuántos machos y cuántas hembras.' }
        ],
        r: ['Trofeo, selectiva y de gestión: tres objetivos distintos.', 'Respetar los jóvenes buenos; cazar viejos, defectuosos y hembras.', 'Quitar solo los mejores jóvenes empobrece la población.'],
        src: [ART, CIC]
      },
      // 13
      {
        id: 'm9-13', t: 'Trofeos anómalos y patologías', min: 11, lvl: 2,
        obj: 'Reconocer cuernas anómalas, causas y su lugar en la gestión.',
        c: [
          { h: 'Qué es una anomalía', p: '<p>Una cuerna o un cuerno con forma anormal. En el ciervo y el corzo son conocidos:</p><ul><li><b>Cuernas asimétricas</b> o con puntas de más o de menos.</li><li>El <b>corzo peluca</b>: por un fallo hormonal (por ejemplo, lesión en los testículos), la cuerna no deja de crecer y forma una masa con borra.</li><li><b>Horquillones</b> o «escodas» en el corzo y el ciervo: cuernas con pocas puntas en animales adultos.</li></ul>' },
          { h: 'Causas', p: '<ul><li><b>Lesiones</b> en la cuerna mientras crece (golpes en borra) o en una pata (la cuerna del lado contrario sale deforme).</li><li><b>Hormonas</b>: lesiones testiculares.</li><li><b>Mala alimentación</b> o enfermedad.</li><li><b>Genética</b>.</li></ul>' },
          { h: 'Gestión', p: '<p>Muchos trofeos anómalos se cazan dentro de la <b>caza selectiva</b>, sobre todo si su causa puede ser genética. Algunos son muy apreciados por su rareza, pero tienen sus propias categorías y no se miden con la fórmula normal.</p>' }
        ],
        v: [{ k: 'dia', d: 'cuerna-medidas', cap: 'Compara con una cuerna normal.' }],
        fx: 'En <b>Alemania</b> los corzos con cuernas anómalas («Abnorme») tienen exposiciones propias y son muy buscados por algunos coleccionistas.',
        caso: { s: 'Un corzo tiene la cuerna izquierda deforme y cojea de la pata trasera derecha.', q: '¿Qué puede explicarlo?', o: [
          { t: 'Es pura casualidad.', ok: false, w: 'Hay una relación conocida.' },
          { t: 'Una lesión en una pata suele deformar la cuerna del lado contrario.', ok: true, w: 'Es un fenómeno descrito.' },
          { t: 'Es un corzo de otra especie.', ok: false, w: 'Es un corzo con una lesión.' }] },
        ex: [
          { t: 'mc', q: '¿Qué es un corzo peluca?', o: ['Un corzo cuya cuerna no deja de crecer por un fallo hormonal', 'Un corzo sin pelo', 'Un corzo albino'], a: 0, e: 'Forma una masa con borra.' },
          { t: 'tf', q: 'Una lesión en una pata puede deformar la cuerna del lado contrario.', a: true, e: 'Fenómeno conocido.' },
          { t: 'mc', q: '¿Qué causa NO produce anomalías en la cuerna?', o: ['El calibre del rifle', 'Lesiones', 'Hormonas'], a: 0, e: 'El rifle no tiene nada que ver.' },
          { t: 'tf', q: 'Los trofeos anómalos se miden con la fórmula normal.', a: false, e: 'Tienen categorías propias.' },
          { t: 'mc', q: '¿Dónde encaja la caza de animales con trofeo anómalo de causa genética?', o: ['En la caza selectiva', 'En ninguna', 'En la caza de trofeo'], a: 0, e: 'Para mejorar la población.' },
          { t: 'open', q: '¿Cazarías un corzo peluca? ¿Por qué?' }
        ],
        r: ['Asimetrías, puntas de más o de menos y corzo peluca.', 'Causas: lesiones, hormonas, alimentación y genética.', 'Muchos se cazan en la selección; tienen categorías propias.'],
        src: [CIC, ART]
      },
      // 14
      {
        id: 'm9-14', t: 'Medallas: oro, plata y bronce', min: 10, lvl: 2,
        obj: 'Conocer las puntuaciones mínimas y su significado.',
        c: [
          { h: 'Qué significan', p: '<p>Una <b>medalla</b> indica que el trofeo supera un umbral de calidad: <b>bronce</b>, <b>plata</b> y <b>oro</b>. Son umbrales por <b>especie</b> y, a veces, por zona (el ciervo ibérico y la cabra montés tienen mínimos propios en España).</p>' },
          { h: 'Valores CIC de referencia', p: '<ul><li><b>Corzo</b>: 105 / 115 / 130.</li><li><b>Gamo</b>: 160 / 170 / 180.</li><li><b>Jabalí</b>: 110 / 115 / 120.</li></ul><p>Para el <b>ciervo ibérico</b>, la <b>cabra montés</b> y el <b>rebeco</b>, consulta las tablas vigentes de la Junta Nacional.</p>' },
          { h: 'Lo que no significan', p: '<p>Una medalla no dice si la caza fue <b>ética</b> ni si la gestión del coto es buena. Un coto que solo busca medallas puede gestionar mal. La medalla es un dato; el criterio lo pones tú.</p>' }
        ],
        v: [{ k: 'dia', d: 'medallas', cap: 'Mínimos de medalla de referencia.' }],
        fx: 'En la <b>Exposición Mundial de Caza de Budapest</b> (1971 y 2021) se exhibieron miles de trofeos con medalla de todo el mundo.',
        caso: { s: 'Un corzo da 118 puntos CIC.', q: '¿Qué medalla le corresponde?', o: [
          { t: 'Oro.', ok: false, w: 'El oro empieza en 130.' },
          { t: 'Plata: supera 115 pero no llega a 130.', ok: true, w: 'Valores CIC de referencia.' },
          { t: 'Ninguna.', ok: false, w: 'Supera el bronce y la plata.' }] },
        ex: [
          { t: 'num', q: '¿Desde cuántos puntos es oro un jabalí (referencia CIC)?', a: 120, tol: 0, u: 'puntos', e: 'Bronce 110, plata 115, oro 120.' },
          { t: 'mc', q: 'Un gamo con 172 puntos, ¿qué medalla tiene?', o: ['Plata', 'Oro', 'Bronce'], a: 0, e: 'Plata desde 170; oro desde 180.' },
          { t: 'tf', q: 'Una medalla garantiza que la caza fue ética.', a: false, e: 'Solo mide el trofeo.' },
          { t: 'tf', q: 'El ciervo ibérico tiene mínimos propios en España.', a: true, e: 'Consulta las tablas de la Junta.' },
          { t: 'mc', q: 'Un corzo con 104 puntos…', o: ['No tiene medalla', 'Es bronce', 'Es plata'], a: 0, e: 'El bronce empieza en 105.' },
          { t: 'open', q: '¿Qué valor le das tú a las medallas?' }
        ],
        r: ['Bronce, plata y oro: umbrales por especie.', 'Corzo 105/115/130, gamo 160/170/180, jabalí 110/115/120 (CIC).', 'Una medalla es un dato, no un juicio ético.'],
        src: [CIC, JNHTC]
      },
      // 15
      {
        id: 'm9-15', t: 'Ética y mercado del trofeo', min: 12, lvl: 3,
        obj: 'Reflexionar sobre la caza de trofeo, su financiación de la conservación y sus límites.',
        c: [
          { h: 'El argumento a favor', p: '<p>Bien regulada, la caza de trofeo puede <b>financiar la conservación</b>: en Namibia, Pakistán (el markhor) o Tayikistán, los ingresos de unas pocas licencias muy caras se reinvierten en vigilancia contra el furtivismo y en las comunidades locales, que así ven valor en conservar la fauna. La <b>UICN</b> reconoce que puede ser una herramienta útil si está bien gestionada.</p>' },
          { h: 'Los límites', p: '<ul><li>Sin control, puede retirar a los mejores machos y dañar la población.</li><li>Si el dinero no llega a las comunidades, no sirve a la conservación.</li><li>Las granjas que crían animales para trofeo o los cercados pequeños («canned hunting») son rechazados por la ética del juego limpio.</li><li>Existe un fuerte <b>debate social</b>; algunos países han limitado la importación de trofeos.</li></ul>' },
          { h: 'El criterio', p: '<p>Pregúntate: ¿el animal era viejo o de gestión? ¿La caza fue justa? ¿El dinero llega a la conservación y a la población local? ¿Es legal en origen y en destino?</p>' }
        ],
        v: [{ k: 'dia', d: 'etica-cazador', cap: 'La ética también se aplica al trofeo.' }, { k: 'link', u: 'https://www.iucn.org/', l: 'UICN: información sobre caza y conservación' }],
        fx: 'El programa <b>Torghar</b> en Pakistán permitió que el markhor pasara de unos cientos a varios miles de ejemplares, financiado en parte por la caza de unos pocos machos viejos.',
        caso: { s: 'Te ofrecen cazar un ciervo criado en granja y soltado en un cercado de 10 ha el día antes, «trofeo de oro asegurado».', q: '¿Qué haces?', o: [
          { t: 'Lo acepto: el trofeo es lo que importa.', ok: false, w: 'Sin juego limpio no hay caza.' },
          { t: 'Lo rechazo: no hay juego limpio ni valor de conservación.', ok: true, w: 'Es «canned hunting».' },
          { t: 'Lo acepto si es barato.', ok: false, w: 'El precio no cambia la ética.' }] },
        ex: [
          { t: 'mc', q: '¿Cómo puede la caza de trofeo ayudar a la conservación?', o: ['Financiando vigilancia y comunidades locales', 'Eliminando especies', 'No puede'], a: 0, e: 'Si está bien gestionada.' },
          { t: 'tf', q: 'El «canned hunting» es aceptado por la ética del juego limpio.', a: false, e: 'Se rechaza.' },
          { t: 'mc', q: '¿Qué especie se recuperó en Pakistán con un programa financiado por la caza?', o: ['Markhor', 'Tigre', 'Panda'], a: 0, e: 'Programa Torghar.' },
          { t: 'tf', q: 'La UICN reconoce que la caza de trofeo bien gestionada puede ser útil para la conservación.', a: true, e: 'Con condiciones.' },
          { t: 'mc', q: '¿Qué pregunta NO es un buen criterio ético?', o: ['¿Será el más grande del grupo?', '¿El animal era viejo?', '¿El dinero llega a la conservación?'], a: 0, e: 'El tamaño no es un criterio ético.' },
          { t: 'open', q: 'Escribe tu postura sobre la caza de trofeo en el extranjero, con un argumento a favor y uno en contra.' }
        ],
        r: ['Bien regulada, la caza de trofeo puede financiar la conservación.', 'Sus límites: mala gestión, dinero que no llega y caza en cercados.', 'Criterios: edad, juego limpio, destino del dinero y legalidad.'],
        src: [UICN, CIC]
      },
      // 16
      {
        id: 'm9-16', t: 'Fuera de España: trofeos internacionales y CITES', min: 12, lvl: 3,
        obj: 'Conocer la importación de trofeos, CITES y los requisitos de cada país.',
        c: [
          { h: 'Qué es CITES', p: '<p>La <b>CITES</b> es un convenio internacional que regula el comercio de especies amenazadas. Clasifica las especies en <b>apéndices</b>:</p><ul><li><b>Apéndice I</b>: las más amenazadas; el comercio está muy restringido (el leopardo o el elefante en algunos países, con cupos).</li><li><b>Apéndice II</b>: comercio controlado con permisos (por ejemplo, el león africano, el hipopótamo).</li><li><b>Apéndice III</b>: especies protegidas por algún país que pide colaboración.</li></ul>' },
          { h: 'En la Unión Europea', p: '<p>La UE aplica CITES con el <b>Reglamento (CE) 338/97</b>, aún más estricto, con sus propios anexos (A, B, C y D). Para importar ciertos trofeos a España hace falta un <b>permiso de importación</b> además del de exportación del país de origen. La autoridad en España es <b>CITES España</b>.</p>' },
          { h: 'Antes de viajar', p: '<ol><li>Comprueba si la especie está en CITES y en qué anexo de la UE.</li><li>Pide los <b>permisos</b> con tiempo (pueden tardar meses).</li><li>Usa un <b>organizador</b> y un <b>taxidermista</b> o agente de exportación con experiencia.</li><li>Comprueba las normas <b>veterinarias</b> (tratamiento del trofeo).</li></ol>' }
        ],
        v: [{ k: 'dia', d: 'viaje-armas', cap: 'Pasos para viajar a cazar.' }, { k: 'link', u: 'https://www.cites.es/', l: 'Web de CITES España' }],
        fx: 'Algunos países, como <b>Bélgica</b> o los <b>Países Bajos</b>, han limitado la importación de trofeos de ciertas especies; otros, como <b>Namibia</b> o <b>Botsuana</b>, defienden la caza regulada como parte de su conservación.',
        caso: { s: 'Has cazado un leopardo en un país africano con licencia legal, y quieres traer el trofeo a España.', q: '¿Qué necesitas?', o: [
          { t: 'Nada: lo meto en la maleta.', ok: false, w: 'Sería contrabando de especie protegida.' },
          { t: 'Los permisos CITES de exportación del país de origen y el de importación de España, además de los requisitos veterinarios.', ok: true, w: 'Doble permiso y sanidad.' },
          { t: 'Solo la licencia de caza africana.', ok: false, w: 'Hace falta CITES.' }] },
        ex: [
          { t: 'match', q: 'Empareja el apéndice CITES con su significado.', p: [['Apéndice I', 'Las más amenazadas, comercio muy restringido'], ['Apéndice II', 'Comercio controlado con permisos'], ['Apéndice III', 'Protegidas por algún país']], e: 'Tres apéndices.' },
          { t: 'mc', q: '¿Qué reglamento aplica CITES en la UE?', o: ['Reglamento (CE) 338/97', 'Reglamento (UE) 2021/57', 'Reglamento 853/2004'], a: 0, e: 'Con anexos A, B, C y D.' },
          { t: 'tf', q: 'Los permisos CITES pueden tardar meses.', a: true, e: 'Pídelos con tiempo.' },
          { t: 'mc', q: '¿Quién es la autoridad CITES en España?', o: ['CITES España', 'La Guardia Civil', 'La RFEC'], a: 0, e: 'Autoridad administrativa.' },
          { t: 'tf', q: 'Basta la licencia de caza del país de origen para traer un trofeo protegido.', a: false, e: 'Hacen falta los permisos CITES.' },
          { t: 'open', q: 'Elige una especie africana y averigua en qué apéndice de CITES está.' }
        ],
        r: ['CITES regula el comercio de especies amenazadas en tres apéndices.', 'En la UE, Reglamento 338/97 y permisos de importación.', 'Permisos con tiempo, agentes con experiencia y requisitos veterinarios.'],
        src: [CITES, CITES_ES]
      }
    ],
    examExtra: [
      { t: 'mc', q: '¿Qué es un medrón?', o: ['Un anillo anual del cuerno', 'Una punta de la cuerna', 'Un colmillo'], a: 0, e: 'Sirve para estimar la edad.' },
      { t: 'tf', q: 'Al cocer un trofeo de ciervo hay que sumergir la cuerna.', a: false, e: 'Se decoloraría.' },
      { t: 'mc', q: '¿Qué medalla CIC tiene un corzo de 132 puntos?', o: ['Oro', 'Plata', 'Bronce'], a: 0, e: 'Oro desde 130.' },
      { t: 'mc', q: '¿Qué tipo de caza retira sobre todo hembras para ajustar la densidad?', o: ['De gestión', 'De trofeo', 'Selectiva'], a: 0, e: 'Ajusta densidad y sexos.' }
    ]
  });
})(window.CAZA);
