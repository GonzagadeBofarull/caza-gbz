/* CAZA GBZ · Módulo 10 · Carne de caza, despiece y gastronomía (contenido completo)
   Base: Reglamentos (CE) 852/2004 y 853/2004 (higiene), Reglamento (UE) 2015/1375 (triquina), AESAN, MAPA,
   Fundación Artemisan y RFEC. No sustituye a la formación oficial de «persona formada» ni al criterio veterinario. */
(function (C) {
  'use strict';
  const R853 = ['Reglamento (CE) 853/2004 · higiene de los alimentos de origen animal (caza silvestre)', 'https://eur-lex.europa.eu/legal-content/ES/ALL/?uri=CELEX:32004R0853'];
  const R1375 = ['Reglamento (UE) 2015/1375 · controles de triquinas', 'https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32015R1375'];
  const AESAN = ['AESAN · Agencia Española de Seguridad Alimentaria y Nutrición', 'https://www.aesan.gob.es/'];
  const MAPA_PPA = ['MAPA · peste porcina africana', 'https://www.mapa.gob.es/es/ganaderia/temas/sanidad-animal-higiene-ganadera/sanidad-animal/enfermedades/peste-porcina-africana/'];
  const ART = ['Fundación Artemisan', 'https://www.fundacionartemisan.com/'];
  const RFEC = ['Real Federación Española de Caza', 'https://www.fecaza.com/'];
  const FACE = ['FACE · Federación de Asociaciones de Caza de la UE', 'https://www.face.eu/'];
  const BEDA = ['BEDCA · Base de Datos Española de Composición de Alimentos', 'https://www.bedca.net/'];

  C.content.register({
    id: 'm10', num: 10, status: 'full',
    title: 'Carne de caza, despiece y gastronomía',
    short: 'Carne y cocina',
    badge: { name: 'Mesa de Monte', desc: 'Tratas la carne de caza con higiene y la cocinas con oficio' },
    intro: 'Del abate a la mesa: higiene, eviscerado, desollado, controles sanitarios, maduración, cortes y cocina tradicional.',
    lessons: [
      // 1
      {
        id: 'm10-01', t: 'La carne de caza: valor nutricional y calidad', min: 11, lvl: 1,
        obj: 'Conocer las propiedades de la carne de caza y los factores que determinan su calidad.',
        c: [
          { h: 'Una carne magra', p: '<p>La carne de ciervo, corzo o gamo es muy <b>magra</b>: suele tener entre un 1 y un 3 % de grasa, mucha <b>proteína</b> (en torno a un 20–23 %) y es rica en <b>hierro</b> y vitaminas del grupo B. El jabalí tiene algo más de grasa. Los animales viven libres y comen pastos, bellota y monte, lo que da un sabor más intenso.</p>' },
          { h: 'Qué determina la calidad', p: '<ul><li><b>El disparo</b>: un tiro limpio a la zona vital estropea poca carne; un tiro en la panza la contamina.</li><li><b>El estrés</b>: una res muy perseguida antes de morir agota el glucógeno del músculo y la carne madura peor (más oscura y dura).</li><li><b>La rapidez</b> del eviscerado y del <b>frío</b>.</li><li>La <b>edad</b>: los animales jóvenes dan carne más tierna.</li><li>La <b>higiene</b> en todo el proceso.</li></ul>' },
          { h: 'El plomo', p: '<p>Los fragmentos de <b>plomo</b> de la munición pueden quedar en la carne alrededor de la herida. La <b>AESAN</b> recomienda que niños, embarazadas y mujeres que planean estarlo no coman carne de caza abatida con munición de plomo. Retirar con amplitud la carne de alrededor de la herida y usar munición <b>sin plomo</b> reduce el riesgo.</p>' }
        ],
        v: [{ k: 'dia', d: 'frio-carne', cap: 'El frío es clave para la calidad.' }, { k: 'foto', w: 'Cervus_elaphus', cap: 'El ciervo da una carne muy magra.', alt: 'Ciervo en el monte', fb: 'cortes-ciervo' }],
        fx: 'En el <b>Reino Unido</b> la carne de ciervo («venison») se promociona como alternativa saludable y sostenible a la carne de granja, y se vende en grandes supermercados.',
        caso: { s: 'Vas a regalar carne de jabalí a una amiga embarazada.', q: '¿Qué tienes en cuenta?', o: [
          { t: 'Nada: la carne de caza es muy sana.', ok: false, w: 'Hay que pensar en el plomo y en la triquina.' },
          { t: 'Si se abatió con plomo, mejor no; y en todo caso, solo con análisis de triquina negativo y bien cocinada.', ok: true, w: 'Recomendación de la AESAN y sanidad.' },
          { t: 'Le digo que la coma poco hecha, que está más rica.', ok: false, w: 'El jabalí debe cocinarse bien.' }] },
        ex: [
          { t: 'mc', q: '¿Cuánta grasa suele tener la carne de ciervo?', o: ['Entre un 1 y un 3 %', 'Más del 20 %', 'Ninguna'], a: 0, e: 'Es muy magra.' },
          { t: 'tf', q: 'Una res muy estresada antes de morir da una carne de peor calidad.', a: true, e: 'Madura peor.' },
          { t: 'mc', q: '¿A quién recomienda la AESAN no comer caza abatida con plomo?', o: ['Niños, embarazadas y mujeres que planean estarlo', 'A los mayores de 30 años', 'A nadie'], a: 0, e: 'Por el riesgo del plomo.' },
          { t: 'mc', q: '¿Qué disparo estropea más la carne?', o: ['En la panza', 'En la zona vital', 'En el cuello'], a: 0, e: 'Contamina la canal.' },
          { t: 'tf', q: 'Usar munición sin plomo reduce el riesgo para el consumidor.', a: true, e: 'Y para el medio ambiente.' },
          { t: 'open', q: '¿Cómo cambiarías tus hábitos para que la carne que cazas sea más sana?' }
        ],
        r: ['Carne magra, rica en proteína y hierro.', 'Disparo, estrés, rapidez, frío, edad e higiene marcan la calidad.', 'Plomo: precaución en niños y embarazadas; mejor munición sin plomo.'],
        src: [AESAN, BEDA, ART]
      },
      // 2
      {
        id: 'm10-02', t: 'Del disparo a la canal: los primeros 60 minutos', min: 12, lvl: 2,
        obj: 'Aplicar las primeras actuaciones tras el abate para preservar la carne.',
        c: [
          { h: 'Por qué importa la primera hora', p: '<p>Tras la muerte, las bacterias del intestino empiezan a pasar a la carne y el calor del cuerpo las ayuda a multiplicarse. Cuanto antes se <b>eviscere</b> y se <b>enfríe</b>, mejor y más segura será la carne.</p>' },
          { h: 'Paso a paso', p: '<ol><li><b>Confirma la muerte</b> acercándote con precaución, por detrás y con el arma lista (el ojo abierto y sin reflejo, sin respiración).</li><li>Si hace falta, <b>desangra</b> (el disparo a la zona vital suele haber desangrado ya por dentro).</li><li><b>Eviscera</b> cuanto antes: en montería, en cuanto se puede recoger la res; en rececho o aguardo, en el sitio.</li><li><b>Abre y ventila</b> la canal, a la sombra, para que se enfríe.</li><li>Llévala al <b>frío</b> lo antes posible.</li></ol>' },
          { h: 'Higiene en el campo', p: '<p>Guantes, cuchillo limpio y afilado, agua limpia, y evitar que la canal toque tierra, barro o agua sucia. No laves la carne con agua del arroyo.</p>' }
        ],
        v: [{ k: 'dia', d: 'primeros-60', cap: 'Los primeros 60 minutos.' }, { k: 'dia', d: 'tras-disparo', cap: 'Después del disparo.' }],
        fx: 'En <b>Alemania</b> la «rote Arbeit» (trabajo rojo: el eviscerado) se enseña con detalle en el examen del cazador, como parte de su responsabilidad sobre la carne.',
        caso: { s: 'Abates un corzo en un aguardo de verano, a las 21:00 y con 28 °C. El coche está a 1 km.', q: '¿Qué haces?', o: [
          { t: 'Lo llevo entero a casa y lo destripo mañana.', ok: false, w: 'Con ese calor la carne se estropea en horas.' },
          { t: 'Lo eviscero en el sitio con higiene, lo abro para que se ventile y lo llevo al frío cuanto antes.', ok: true, w: 'En verano la rapidez es aún más importante.' },
          { t: 'Lo dejo en el monte hasta mañana.', ok: false, w: 'Se perdería la carne.' }] },
        ex: [
          { t: 'ord', q: 'Ordena los primeros pasos tras el abate.', o: ['Confirmar la muerte con seguridad', 'Desangrar si hace falta', 'Eviscerar', 'Abrir y ventilar a la sombra', 'Llevar al frío'], e: 'La primera hora.' },
          { t: 'tf', q: 'Tras la muerte, las bacterias del intestino empiezan a pasar a la carne.', a: true, e: 'Por eso hay que eviscerar pronto.' },
          { t: 'mc', q: '¿Cómo te acercas a una res abatida?', o: ['Con precaución, por detrás y con el arma lista', 'Corriendo de frente', 'Sin el arma'], a: 0, e: 'Puede no estar muerta.' },
          { t: 'tf', q: 'Es buena idea lavar la canal con agua del arroyo.', a: false, e: 'Puede contaminarla.' },
          { t: 'mc', q: '¿Qué llevas para eviscerar con higiene?', o: ['Guantes, cuchillo limpio y agua limpia', 'Solo una navaja', 'Nada'], a: 0, e: 'Higiene desde el campo.' },
          { t: 'open', q: 'Prepara la lista del kit de eviscerado que llevarías en la mochila.' }
        ],
        r: ['La primera hora decide la calidad y la seguridad de la carne.', 'Confirmar, desangrar, eviscerar, ventilar y enfriar.', 'Higiene: guantes, cuchillo limpio y nada de agua sucia.'],
        src: [R853, ART]
      },
      // 3
      {
        id: 'm10-03', t: 'Eviscerado de caza mayor', min: 13, lvl: 2,
        obj: 'Eviscerar con higiene, sin contaminar la canal.',
        c: [
          { h: 'La técnica', p: '<ol><li>Coloca la res <b>boca arriba</b>, con la cabeza algo más alta.</li><li>Haz un corte en la piel del vientre, desde el esternón hasta la pelvis, <b>levantando la piel</b> con dos dedos para no perforar el estómago ni los intestinos.</li><li>Separa con cuidado el <b>recto</b> y la vejiga (atándolos si hace falta) para que no se vacíen sobre la carne.</li><li>Corta el <b>diafragma</b> y saca juntos el aparato digestivo y, después, el corazón, los pulmones, la tráquea y el esófago.</li><li>Deja la canal abierta y escurriendo, a la sombra.</li></ol>' },
          { h: 'Errores que contaminan', p: '<ul><li>Perforar la panza o los intestinos.</li><li>Vaciar la vejiga sobre la carne.</li><li>Arrastrar la canal abierta por tierra.</li><li>Usar el mismo cuchillo para la piel sucia y la carne sin limpiarlo.</li></ul>' },
          { h: 'Las vísceras', p: '<p>Guarda las vísceras que tenga que ver la <b>persona formada</b> o el veterinario (lección 4). Las demás no se dejan tiradas en cualquier sitio: se gestionan según la normativa (en muchos casos pueden quedar en el monte en zonas autorizadas para alimentar a las carroñeras, o deben retirarse).</p>' }
        ],
        v: [{ k: 'dia', d: 'primeros-60', cap: 'El eviscerado es el paso clave.' }],
        fx: 'En <b>Escandinavia</b> los cazadores de alce suelen colgar el animal de un trípode o un tractor para eviscerarlo de forma más limpia.',
        caso: { s: 'Al eviscerar un jabalí perforas sin querer el intestino y se derrama contenido sobre la carne.', q: '¿Qué haces?', o: [
          { t: 'Lo limpio con un trapo y no digo nada.', ok: false, w: 'La zona contaminada debe retirarse.' },
          { t: 'Retiro con amplitud la carne contaminada, limpio el cuchillo y lo indico en la inspección.', ok: true, w: 'La seguridad alimentaria va primero.' },
          { t: 'Lo lavo con agua del arroyo.', ok: false, w: 'Extiende la contaminación.' }] },
        ex: [
          { t: 'ord', q: 'Ordena el eviscerado.', o: ['Res boca arriba', 'Abrir la piel del vientre levantándola', 'Separar recto y vejiga', 'Cortar el diafragma y sacar las vísceras', 'Dejar la canal abierta y escurriendo'], e: 'Técnica básica.' },
          { t: 'tf', q: 'Al abrir el vientre hay que levantar la piel con los dedos para no perforar los intestinos.', a: true, e: 'Evita contaminar.' },
          { t: 'mc', q: '¿Qué error contamina la carne?', o: ['Perforar la panza', 'Dejar la canal a la sombra', 'Usar guantes'], a: 0, e: 'Derrama contenido.' },
          { t: 'mc', q: '¿Qué haces con la carne contaminada?', o: ['Retirarla con amplitud', 'Lavarla con agua del arroyo', 'Nada'], a: 0, e: 'No se aprovecha.' },
          { t: 'tf', q: 'Las vísceras pueden dejarse en cualquier sitio.', a: false, e: 'Se gestionan según la normativa.' },
          { t: 'open', q: 'Busca un vídeo de eviscerado de una federación o escuela de caza y anota tres detalles de higiene.' }
        ],
        r: ['Boca arriba, abrir levantando la piel, separar recto y vejiga, diafragma y vísceras.', 'No perforar, no vaciar la vejiga, no arrastrar la canal.', 'Guardar las vísceras para la inspección y gestionar el resto según la norma.'],
        src: [R853, RFEC]
      },
      // 4
      {
        id: 'm10-04', t: 'Inspección de vísceras y la persona formada', min: 12, lvl: 3,
        obj: 'Reconocer anomalías en las vísceras y conocer el papel de la persona formada (Reglamento 853/2004).',
        c: [
          { h: 'La persona formada', p: '<p>El <b>Reglamento (CE) 853/2004</b> exige que, si la carne de caza mayor va a ponerse en el mercado, una <b>persona con formación</b> en sanidad e higiene examine la canal y las vísceras poco después del abate. Si no ve anomalías y el comportamiento del animal antes de morir era normal, firma una <b>declaración</b> que acompaña a la canal. Hay cursos acreditados por las comunidades autónomas.</p>' },
          { h: 'Qué mirar', p: '<ul><li>Antes de morir: comportamiento anormal (cojera, desorientación, delgadez extrema).</li><li><b>Ganglios linfáticos</b> agrandados, con <b>nódulos</b> o pus (posible tuberculosis).</li><li><b>Pulmones</b> con abscesos, nódulos o adherencias.</li><li><b>Hígado</b> con quistes o manchas (parásitos como la fasciola o los quistes hidatídicos).</li><li><b>Olor</b> anormal, color raro, hemorragias.</li></ul>' },
          { h: 'Si ves algo raro', p: '<p>No uses esa carne. Guarda las vísceras y avisa al <b>veterinario</b> de la junta o a los servicios oficiales. En caso de sospecha de <b>peste porcina africana</b> en un jabalí, el aviso es <b>obligatorio</b> y urgente.</p>' }
        ],
        v: [{ k: 'link', u: 'https://www.mapa.gob.es/es/ganaderia/temas/sanidad-animal-higiene-ganadera/sanidad-animal/enfermedades/peste-porcina-africana/', l: 'MAPA: peste porcina africana' }],
        fx: 'En <b>Alemania</b> y <b>Austria</b> la figura de la «kundige Person» (persona formada) se aprende en el examen del cazador, y casi todos los cazadores la tienen.',
        caso: { s: 'Al eviscerar un ciervo ves los ganglios del pecho grandes y con nódulos amarillentos.', q: '¿Qué haces?', o: [
          { t: 'Corto los nódulos y aprovecho el resto.', ok: false, w: 'Puede ser tuberculosis: la canal debe revisarla el veterinario.' },
          { t: 'No uso la carne, guardo las vísceras y aviso al veterinario.', ok: true, w: 'Posible tuberculosis.' },
          { t: 'Se la doy a los perros.', ok: false, w: 'También pueden infectarse.' }] },
        ex: [
          { t: 'mc', q: '¿Qué reglamento crea la figura de la persona formada?', o: ['Reglamento (CE) 853/2004', 'Reglamento de Armas', 'Ley de Caza de 1970'], a: 0, e: 'Higiene de alimentos de origen animal.' },
          { t: 'mc', q: '¿Qué pueden indicar ganglios con nódulos o pus?', o: ['Tuberculosis', 'Buena salud', 'Nada'], a: 0, e: 'Hay que avisar al veterinario.' },
          { t: 'tf', q: 'La persona formada firma una declaración que acompaña a la canal.', a: true, e: 'Si no ve anomalías.' },
          { t: 'tf', q: 'Si se sospecha peste porcina africana en un jabalí, el aviso es obligatorio.', a: true, e: 'Y urgente.' },
          { t: 'match', q: 'Empareja el órgano con la anomalía.', p: [['Ganglios', 'Nódulos o pus'], ['Hígado', 'Quistes o manchas'], ['Pulmones', 'Abscesos o adherencias']], e: 'Qué mirar en la inspección.' },
          { t: 'open', q: 'Busca un curso de persona formada en tu comunidad y anota su duración.' }
        ],
        r: ['La persona formada examina canal y vísceras y firma una declaración.', 'Mira ganglios, pulmones, hígado, olor y comportamiento previo.', 'Ante anomalías: no usar la carne y avisar al veterinario.'],
        src: [R853, MAPA_PPA]
      },
      // 5
      {
        id: 'm10-05', t: 'Triquina, tuberculosis y otras zoonosis', min: 12, lvl: 3,
        obj: 'Conocer las enfermedades transmisibles de la caza y cómo prevenirlas.',
        c: [
          { h: 'Triquinosis', p: '<p>La <b>triquina</b> (<i>Trichinella</i>) es un parásito que vive en los músculos del <b>jabalí</b> (y del oso, el zorro y otros carnívoros u omnívoros). Comer carne infectada poco cocinada o en embutidos crudos causa la <b>triquinosis</b>, que puede ser grave. El <b>análisis de triquina</b> es <b>obligatorio</b> para comercializar carne de jabalí (Reglamento (UE) 2015/1375) y lo exigen o recomiendan también para el autoconsumo las comunidades autónomas. <b>Nunca</b> comas jabalí sin análisis.</p>' },
          { h: 'Otras zoonosis', p: '<ul><li><b>Tuberculosis</b> (ciervo, jabalí): se transmite sobre todo por contacto con lesiones.</li><li><b>Brucelosis</b> y <b>leptospirosis</b>: por contacto con sangre y fluidos.</li><li><b>Hidatidosis</b> (quistes en hígado y pulmón): por los perros que comen vísceras crudas.</li><li><b>Tularemia</b> (liebre, conejo): por contacto con animales enfermos.</li><li><b>Toxoplasmosis</b>: por comer carne poco cocinada.</li></ul>' },
          { h: 'Prevención', p: '<ul><li>Guantes al eviscerar y desollar.</li><li>No dar vísceras crudas a los perros.</li><li>Cocinar bien la carne (sobre todo el jabalí).</li><li>Análisis de triquina siempre.</li><li>Nunca manipular un animal hallado muerto o con signos de enfermedad sin avisar.</li></ul>' }
        ],
        v: [{ k: 'link', u: 'https://www.aesan.gob.es/', l: 'AESAN: seguridad alimentaria' }],
        fx: 'La <b>peste porcina africana</b> no afecta a las personas, pero es devastadora para cerdos y jabalíes. Europa vive un brote desde 2014 y en España se detectaron los primeros casos en jabalíes en Cataluña a finales de 2025.',
        caso: { s: 'Un amigo quiere hacer chorizos con un jabalí que cazó, sin análisis, porque «tenía buena pinta».', q: '¿Qué le dices?', o: [
          { t: 'Que adelante, el curado mata la triquina.', ok: false, w: 'El curado casero no la elimina de forma segura.' },
          { t: 'Que primero haga el análisis de triquina: la buena pinta no sirve, y el embutido crudo es el mayor riesgo.', ok: true, w: 'Análisis siempre.' },
          { t: 'Que lo congele un día y listo.', ok: false, w: 'La congelación doméstica no es fiable contra todas las triquinas.' }] },
        ex: [
          { t: 'mc', q: '¿Qué especie de caza es la principal transmisora de triquina en España?', o: ['Jabalí', 'Corzo', 'Perdiz'], a: 0, e: 'Por eso el análisis es clave.' },
          { t: 'tf', q: 'El análisis de triquina es obligatorio para comercializar carne de jabalí.', a: true, e: 'Reglamento (UE) 2015/1375.' },
          { t: 'mc', q: '¿Qué zoonosis se transmite por dar vísceras crudas a los perros?', o: ['Hidatidosis', 'Triquinosis', 'Tularemia'], a: 0, e: 'Quistes hidatídicos.' },
          { t: 'tf', q: 'Si el jabalí tiene buena pinta, no hace falta análisis.', a: false, e: 'La triquina no se ve.' },
          { t: 'match', q: 'Empareja la zoonosis con la especie.', p: [['Tularemia', 'Liebre y conejo'], ['Triquinosis', 'Jabalí'], ['Tuberculosis', 'Ciervo y jabalí']], e: 'Zoonosis de la caza.' },
          { t: 'open', q: 'Averigua dónde se hace el análisis de triquina cerca de ti y cuánto cuesta.' }
        ],
        r: ['Triquina: análisis obligatorio para vender y exigido o recomendado para autoconsumo.', 'Tuberculosis, brucelosis, hidatidosis, tularemia y toxoplasmosis.', 'Guantes, nada de vísceras crudas a los perros y carne bien cocinada.'],
        src: [R1375, AESAN, MAPA_PPA]
      },
      // 6
      {
        id: 'm10-06', t: 'Transporte y frío', min: 11, lvl: 2,
        obj: 'Mantener la cadena de frío desde el monte a la sala o la cámara.',
        c: [
          { h: 'Los límites', p: '<p>El Reglamento 853/2004 exige que las canales de <b>caza mayor</b> se enfríen a <b>7 °C</b> o menos y la <b>caza menor</b> a <b>4 °C</b> o menos en un tiempo razonable. En la práctica, cuanto antes mejor.</p>' },
          { h: 'Del monte a la cámara', p: '<ul><li>Transporta las canales <b>separadas</b>, sin amontonarlas (el calor se acumula).</li><li>Mantenlas <b>abiertas</b> y ventiladas; en verano, a primera o última hora.</li><li>Usa un vehículo o remolque <b>limpio</b>, y evita el sol.</li><li>Cuelga las canales en una <b>cámara</b> frigorífica (la del coto o una sala autorizada).</li><li>Identifica cada canal (precinto, número) para la trazabilidad.</li></ul>' },
          { h: 'Caza menor', p: '<p>No metas las perdices o conejos calientes amontonados en una bolsa de plástico: <b>airéalos</b>, déjalos enfriar extendidos y llévalos al frío cuanto antes.</p>' }
        ],
        v: [{ k: 'dia', d: 'frio-carne', cap: 'Temperaturas de referencia.' }],
        fx: 'En <b>Alemania</b> muchos cotos tienen su propia «Wildkammer» (cámara de caza) registrada, donde se cuelgan las piezas tras la cacería.',
        caso: { s: 'Al final de una montería de octubre, hay 15 jabalíes y 8 ciervos en un remolque, amontonados al sol.', q: '¿Qué propones?', o: [
          { t: 'Nada: se llevarán a la cámara en unas horas.', ok: false, w: 'Amontonados al sol se calientan y se estropean.' },
          { t: 'Separarlos, abrirlos, ponerlos a la sombra y llevarlos a la cámara cuanto antes.', ok: true, w: 'El frío empieza en el monte.' },
          { t: 'Echarles agua por encima.', ok: false, w: 'El agua sucia contamina.' }] },
        ex: [
          { t: 'num', q: '¿A cuántos grados como máximo debe enfriarse una canal de caza mayor?', a: 7, tol: 0, u: '°C', e: 'Reglamento 853/2004.' },
          { t: 'num', q: '¿Y la caza menor?', a: 4, tol: 0, u: '°C', e: '4 °C o menos.' },
          { t: 'tf', q: 'Amontonar las canales ayuda a que se enfríen.', a: false, e: 'Acumulan calor.' },
          { t: 'mc', q: '¿Cómo llevas las perdices tras la cacería?', o: ['Extendidas y aireadas', 'Amontonadas en una bolsa de plástico', 'Al sol'], a: 0, e: 'Que se enfríen.' },
          { t: 'mc', q: '¿Para qué se identifica cada canal?', o: ['Para la trazabilidad', 'Por estética', 'Para venderla más cara'], a: 0, e: 'Precinto o número.' },
          { t: 'open', q: '¿Qué mejorarías en el transporte de la carne en las cacerías que conoces?' }
        ],
        r: ['Caza mayor a 7 °C o menos; caza menor a 4 °C o menos.', 'Canales separadas, abiertas, a la sombra y a la cámara cuanto antes.', 'Identificar cada canal para la trazabilidad.'],
        src: [R853]
      },
      // 7
      {
        id: 'm10-07', t: 'Desollado de ciervo y jabalí', min: 12, lvl: 2,
        obj: 'Desollar con técnica e higiene.',
        c: [
          { h: 'Cuándo desollar', p: '<p>La piel protege la carne mientras se enfría y madura. Por eso muchos prefieren desollar <b>al final de la maduración</b> o justo antes del despiece. Si la res está muy sucia o hace calor, se desuella antes para que se enfríe mejor.</p>' },
          { h: 'La técnica', p: '<ol><li>Cuelga la canal por las patas traseras (por los tendones del corvejón).</li><li>Haz cortes en la cara interna de las patas y une con el corte del vientre.</li><li>Tira de la piel hacia abajo, ayudándote del cuchillo solo donde se pega, con el <b>filo hacia la piel</b> para no cortar la carne.</li><li>Evita que los <b>pelos</b> toquen la carne: cambia de cuchillo o límpialo a menudo.</li><li>En el jabalí la piel está más pegada y la grasa es más gruesa: trabaja con paciencia.</li></ol>' },
          { h: 'Para el taxidermista', p: '<p>Si quieres naturalizar la cabeza, corta la piel muy por detrás de los hombros (la «capa») y consulta antes con el taxidermista cómo quiere los cortes.</p>' }
        ],
        v: [{ k: 'dia', d: 'cortes-ciervo', cap: 'Después del desollado, el despiece.' }],
        fx: 'En <b>Norteamérica</b> se usa el «gutless method»: se desuella y se despieza el animal en el sitio sin abrir la cavidad abdominal, para sacar la carne a la espalda en zonas remotas.',
        caso: { s: 'Al desollar un ciervo ves que se están pegando pelos en la carne.', q: '¿Qué haces?', o: [
          { t: 'Sigo: ya se lavará.', ok: false, w: 'Los pelos llevan bacterias y suciedad.' },
          { t: 'Limpio el cuchillo, retiro los pelos y trabajo con el filo hacia la piel.', ok: true, w: 'Higiene en cada corte.' },
          { t: 'Quemo los pelos con un mechero.', ok: false, w: 'No es higiénico.' }] },
        ex: [
          { t: 'mc', q: '¿Por dónde se cuelga la canal para desollar?', o: ['Por las patas traseras', 'Por el cuello', 'Por la cuerna'], a: 0, e: 'Por los tendones del corvejón.' },
          { t: 'tf', q: 'Al desollar, el filo del cuchillo debe ir hacia la piel.', a: true, e: 'Para no cortar la carne.' },
          { t: 'mc', q: '¿Por qué hay que evitar los pelos en la carne?', o: ['Llevan suciedad y bacterias', 'Por el sabor', 'No importa'], a: 0, e: 'Higiene.' },
          { t: 'tf', q: 'La piel ayuda a proteger la carne durante la maduración.', a: true, e: 'Por eso a veces se desuella después.' },
          { t: 'mc', q: '¿Qué es la capa para el taxidermista?', o: ['La piel cortada muy por detrás de los hombros', 'Una prenda', 'Un tipo de corte de carne'], a: 0, e: 'Para naturalizar la cabeza.' },
          { t: 'open', q: '¿Qué cuchillos usarías para desollar y por qué?' }
        ],
        r: ['La piel protege la carne: se puede desollar al final de la maduración.', 'Colgar, cortar, tirar con el filo hacia la piel y sin pelos en la carne.', 'Para naturalizar, la capa y consultar al taxidermista.'],
        src: [RFEC, ART]
      },
      // 8
      {
        id: 'm10-08', t: 'Maduración de la carne', min: 11, lvl: 2,
        obj: 'Madurar la carne de caza con seguridad y saber cuánto tiempo según la especie.',
        c: [
          { h: 'Qué es madurar', p: '<p>Tras la muerte, el músculo se pone rígido (<b>rigor mortis</b>). Después, las enzimas de la propia carne la ablandan y desarrollan sabor: es la <b>maduración</b>. Se hace colgando la canal (o las piezas envasadas al vacío) en frío, a unos <b>1–4 °C</b>.</p>' },
          { h: 'Cuánto tiempo', p: '<ul><li><b>Corzo</b>: unos 5–7 días.</li><li><b>Ciervo</b>: 7–14 días según tamaño, edad y gusto.</li><li><b>Jabalí</b>: más corta, 3–7 días, por su grasa, que se enrancia antes.</li><li><b>Caza menor</b>: 1–3 días (tradicionalmente más, con plumas).</li></ul><p>Son valores orientativos: dependen de la temperatura, la humedad y el estado de la canal.</p>' },
          { h: 'Cuándo no', p: '<p>Una canal mal tiroteada, sucia o que tardó mucho en enfriarse <b>no</b> se madura: se despieza y se consume o congela pronto. La maduración nunca arregla una mala higiene.</p>' }
        ],
        v: [{ k: 'dia', d: 'frio-carne', cap: 'Temperaturas y tiempos orientativos.' }],
        fx: 'En el <b>Reino Unido</b> el faisán se cuelga tradicionalmente con plumas varios días («hanging») para que tenga más sabor; hoy se tiende a periodos más cortos.',
        caso: { s: 'Una canal de ciervo tardó 6 horas en llegar a la cámara en un día caluroso y huele algo raro.', q: '¿La maduras 12 días?', o: [
          { t: 'Sí, así se arregla.', ok: false, w: 'La maduración no arregla una mala conservación.' },
          { t: 'No: la reviso, retiro lo dudoso y la despiezo y consumo o congelo pronto; si huele mal de verdad, no la uso.', ok: true, w: 'Solo se maduran canales en buen estado.' },
          { t: 'La maduro 30 días para que se pase el olor.', ok: false, w: 'Peligroso.' }] },
        ex: [
          { t: 'mc', q: '¿A qué temperatura se madura la carne?', o: ['1–4 °C', '10–15 °C', '-18 °C'], a: 0, e: 'En frío.' },
          { t: 'match', q: 'Empareja la especie con su maduración orientativa.', p: [['Corzo', '5–7 días'], ['Ciervo', '7–14 días'], ['Jabalí', '3–7 días']], e: 'Orientativo.' },
          { t: 'tf', q: 'La maduración puede arreglar una canal mal conservada.', a: false, e: 'Nunca.' },
          { t: 'mc', q: '¿Por qué el jabalí madura menos tiempo?', o: ['Su grasa se enrancia antes', 'Es más pequeño', 'No madura'], a: 0, e: 'Más grasa.' },
          { t: 'mc', q: '¿Qué ablanda la carne en la maduración?', o: ['Las enzimas de la propia carne', 'La sal', 'El vinagre'], a: 0, e: 'Tras el rigor mortis.' },
          { t: 'open', q: '¿Cuántos días madurarías un corzo de 20 kg en una cámara a 2 °C? ¿Por qué?' }
        ],
        r: ['Madurar es dejar que las enzimas ablanden la carne en frío (1–4 °C).', 'Corzo 5–7, ciervo 7–14, jabalí 3–7 días (orientativo).', 'Solo se maduran canales sanas y bien enfriadas.'],
        src: [R853, ART]
      },
      // 9
      {
        id: 'm10-09', t: 'Despiece del ciervo', min: 13, lvl: 2,
        obj: 'Obtener los cortes principales del ciervo: lomo, solomillo, pierna, paletilla y otros.',
        c: [
          { h: 'Los cortes', p: '<ul><li><b>Lomo</b>: a lo largo de la columna, por fuera. Es el corte más tierno junto al solomillo: plancha, asado corto.</li><li><b>Solomillo</b>: dentro, bajo las vértebras lumbares. Pequeño y muy tierno.</li><li><b>Pierna</b>: se separa en piezas (tapa, contratapa, babilla, redondo). Asados, filetes, cecina.</li><li><b>Paletilla</b>: se separa fácil, sin hueso que la una al cuerpo. Guisos y asados lentos.</li><li><b>Cuello, costillar y falda</b>: guisos, caldereta, carne picada, embutidos.</li></ul>' },
          { h: 'Cómo hacerlo', p: '<ol><li>Separa las <b>paletillas</b> cortando por debajo.</li><li>Saca los <b>solomillos</b> del interior.</li><li>Saca los <b>lomos</b> a lo largo de la columna.</li><li>Separa las <b>piernas</b> por la articulación de la cadera.</li><li>Aprovecha cuello, costillar y recortes.</li></ol><p>Retira la carne <b>dañada</b> por el disparo (con plomo, con amplitud) y las <b>telillas</b> y tendones, que endurecen.</p>' }
        ],
        v: [{ k: 'dia', d: 'cortes-ciervo', cap: 'Cortes principales del ciervo.' }],
        fx: 'En <b>Nueva Zelanda</b>, gran exportador de carne de ciervo de granja, los cortes se venden con nombres como «denver leg» o «short loin» en todo el mundo.',
        caso: { s: 'Al despiezar un ciervo ves que el disparo ha dañado mucho la paletilla derecha.', q: '¿Qué haces?', o: [
          { t: 'La aprovecho entera para guiso.', ok: false, w: 'La carne dañada y con fragmentos debe retirarse.' },
          { t: 'Retiro con amplitud la zona dañada y aprovecho el resto.', ok: true, w: 'Higiene y seguridad.' },
          { t: 'Tiro toda la canal.', ok: false, w: 'Solo la zona dañada.' }] },
        ex: [
          { t: 'match', q: 'Empareja el corte con su uso.', p: [['Lomo', 'Plancha y asado corto'], ['Paletilla', 'Guiso y asado lento'], ['Cuello', 'Caldereta'], ['Pierna', 'Asados, filetes y cecina']], e: 'Cada corte, su cocina.' },
          { t: 'mc', q: '¿Dónde está el solomillo?', o: ['Dentro, bajo las vértebras lumbares', 'En la pierna', 'En el cuello'], a: 0, e: 'Pequeño y muy tierno.' },
          { t: 'tf', q: 'La paletilla no tiene hueso que la una al cuerpo.', a: true, e: 'Se separa fácil.' },
          { t: 'ord', q: 'Ordena un despiece básico.', o: ['Separar paletillas', 'Sacar solomillos', 'Sacar lomos', 'Separar piernas', 'Aprovechar cuello y costillar'], e: 'Del exterior al interior.' },
          { t: 'mc', q: '¿Qué se retira para que la carne no esté dura?', o: ['Telillas y tendones', 'La grasa toda', 'Nada'], a: 0, e: 'Endurecen la carne.' },
          { t: 'open', q: 'Planifica qué harías con cada corte de un ciervo de 80 kg.' }
        ],
        r: ['Lomo y solomillo, lo más tierno; pierna, paletilla y cuello para todo lo demás.', 'Paletillas, solomillos, lomos, piernas y resto.', 'Retirar la carne dañada, telillas y tendones.'],
        src: [ART, RFEC]
      },
      // 10
      {
        id: 'm10-10', t: 'Despiece del jabalí', min: 12, lvl: 2,
        obj: 'Obtener y aprovechar los cortes del jabalí.',
        c: [
          { h: 'Un animal diferente', p: '<p>El jabalí tiene más <b>grasa</b> que los cérvidos y la piel muy pegada. Sus cortes se parecen a los del cerdo: <b>jamón</b> (pierna), <b>paleta</b>, <b>lomo</b>, <b>solomillo</b>, <b>costillas</b>, <b>panceta</b> y <b>papada</b>.</p>' },
          { h: 'Antes de todo', p: '<p><b>Análisis de triquina</b>: hasta tener el resultado negativo, la carne no se consume ni se regala. Mientras, se guarda en frío, identificada.</p>' },
          { h: 'Aprovechamiento', p: '<ul><li><b>Lomo y solomillo</b>: asados y a la plancha, bien hechos.</li><li><b>Pierna y paleta</b>: asados, guisos (civet), o curados (con análisis y técnica).</li><li><b>Costillas</b>: a la brasa o al horno.</li><li><b>Recortes y grasa</b>: embutidos (chorizo, salchichón) y patés.</li></ul><p>Los machos viejos («verracos») pueden tener un <b>olor fuerte</b>, sobre todo en celo: suelen destinarse a embutidos o guisos con marinado.</p>' }
        ],
        v: [{ k: 'foto', w: 'Sus_scrofa', cap: 'Jabalí.', alt: 'Jabalí', fb: 'frio-carne' }],
        fx: 'En <b>Italia</b> el jabalí («cinghiale») es la base de platos como el «pappardelle al cinghiale» de la Toscana.',
        caso: { s: 'Has despiezado un jabalí y tu vecino te pide un trozo de lomo para cenar esa misma noche. El análisis de triquina llega mañana.', q: '¿Qué haces?', o: [
          { t: 'Se lo doy: ya lo cocinará bien.', ok: false, w: 'Sin análisis no se consume.' },
          { t: 'Le digo que espere al resultado del análisis.', ok: true, w: 'Nunca se consume jabalí sin análisis.' },
          { t: 'Se lo doy si lo congela antes.', ok: false, w: 'La congelación doméstica no es garantía.' }] },
        ex: [
          { t: 'mc', q: '¿A qué animal doméstico se parecen los cortes del jabalí?', o: ['Al cerdo', 'A la oveja', 'A la vaca'], a: 0, e: 'Jamón, paleta, lomo...' },
          { t: 'tf', q: 'La carne de jabalí se puede regalar antes de tener el análisis de triquina.', a: false, e: 'Primero el análisis.' },
          { t: 'mc', q: '¿Para qué se suele destinar un verraco con olor fuerte?', o: ['Embutidos o guisos con marinado', 'Plancha', 'Carpaccio'], a: 0, e: 'Se disimula el olor.' },
          { t: 'match', q: 'Empareja el corte del jabalí con su uso.', p: [['Costillas', 'Brasa u horno'], ['Lomo', 'Asado o plancha bien hecho'], ['Recortes y grasa', 'Embutidos']], e: 'Aprovechar todo.' },
          { t: 'tf', q: 'El jabalí tiene más grasa que los cérvidos.', a: true, e: 'Y la piel más pegada.' },
          { t: 'open', q: '¿Qué receta de jabalí te gustaría aprender?' }
        ],
        r: ['Cortes como los del cerdo: jamón, paleta, lomo, costillas, panceta.', 'Análisis de triquina antes de consumir o regalar.', 'Verracos con olor fuerte: embutido o guiso marinado.'],
        src: [R1375, ART]
      },
      // 11
      {
        id: 'm10-11', t: 'Despiece del corzo', min: 11, lvl: 2,
        obj: 'Despiezar el corzo y aprovechar sus cortes más finos.',
        c: [
          { h: 'La carne más fina', p: '<p>El corzo es pequeño (unos 20–30 kg) y su carne es de las más <b>finas y tiernas</b> de la caza. Se despieza igual que el ciervo, en menos tiempo.</p>' },
          { h: 'Los cortes', p: '<ul><li><b>Lomo</b> entero, a menudo se asa con hueso («silla de corzo»), un plato clásico centroeuropeo.</li><li><b>Solomillos</b>: muy pequeños, a la plancha.</li><li><b>Piernas</b>: asadas enteras o en medallones.</li><li><b>Paletillas</b>: al horno o guisadas.</li><li><b>Cuello y costillar</b>: guisos y fondos.</li></ul>' },
          { h: 'Cocinarlo', p: '<p>Por ser tan magra, la carne de corzo se seca si se pasa. Se cocina <b>poco hecha</b> (rosada) en los cortes nobles, o en guisos lentos con algo de grasa (panceta, mantequilla) en los demás.</p>' }
        ],
        v: [{ k: 'foto', w: 'Capreolus_capreolus', cap: 'Corzo.', alt: 'Corzo', fb: 'cortes-ciervo' }, { k: 'dia', d: 'cortes-ciervo', cap: 'Los cortes del corzo son como los del ciervo, en pequeño.' }],
        fx: 'En <b>Alemania</b> y <b>Austria</b> el «Rehrücken» (lomo de corzo asado con hueso) es un plato festivo clásico de otoño.',
        caso: { s: 'Vas a cocinar un lomo de corzo y tu invitado pide «muy hecho».', q: '¿Qué le sugieres?', o: [
          { t: 'Lo hago muy hecho sin más.', ok: false, w: 'Se secará mucho.' },
          { t: 'Le explico que es muy magro y queda mejor rosado; si lo prefiere hecho, uso otro corte en guiso.', ok: true, w: 'Cada corte, su punto.' },
          { t: 'Lo hiervo.', ok: false, w: 'Lo arruinaría.' }] },
        ex: [
          { t: 'num', q: '¿Cuántos kilos pesa aproximadamente un corzo adulto? (valor medio)', a: 25, tol: 5, u: 'kg', e: 'Unos 20–30 kg.' },
          { t: 'mc', q: '¿Qué es la silla de corzo?', o: ['El lomo asado con hueso', 'Una pierna', 'Un guiso'], a: 0, e: 'Plato clásico centroeuropeo.' },
          { t: 'tf', q: 'La carne de corzo es muy magra y se seca si se pasa.', a: true, e: 'Mejor rosada.' },
          { t: 'mc', q: '¿Cómo se cocina mejor el cuello de corzo?', o: ['En guiso o fondo', 'A la plancha', 'Crudo'], a: 0, e: 'Cocción lenta.' },
          { t: 'tf', q: 'El corzo se despieza de forma parecida al ciervo.', a: true, e: 'En pequeño.' },
          { t: 'open', q: 'Propón un menú de tres platos con un corzo.' }
        ],
        r: ['El corzo da una de las carnes más finas de la caza.', 'Lomo (silla), solomillos, piernas, paletillas y guisos.', 'Cortes nobles rosados; el resto, guisos con algo de grasa.'],
        src: [ART]
      },
      // 12
      {
        id: 'm10-12', t: 'Caza menor: perdiz, conejo y liebre', min: 12, lvl: 2,
        obj: 'Desplumar, despellejar, eviscerar y preparar la caza menor.',
        c: [
          { h: 'Perdiz y otras aves', p: '<ul><li><b>Airear</b> las piezas tras la caza.</li><li><b>Desplumar</b> en seco, tirando de las plumas en sentido contrario a su crecimiento, con cuidado de no romper la piel. Se puede escaldar brevemente para facilitarlo.</li><li><b>Eviscerar</b>: abrir bajo la quilla y sacar las vísceras; guardar el hígado, el corazón y la molleja si se quieren usar.</li><li>Revisar y retirar los <b>perdigones</b> que se encuentren.</li></ul>' },
          { h: 'Conejo y liebre', p: '<ul><li><b>Vaciar la vejiga</b> presionando el vientre hacia abajo tras el abate.</li><li><b>Despellejar</b>: corte en las patas traseras y tirar de la piel hacia la cabeza, como un calcetín.</li><li><b>Eviscerar</b> con cuidado de no romper la vesícula biliar.</li><li>Usa <b>guantes</b>: la <b>tularemia</b> se transmite por contacto con liebres y conejos enfermos.</li></ul>' },
          { h: 'Cuidado con los enfermos', p: '<p>Un conejo o una liebre con manchas blancas en el hígado, apático o que se deja coger puede estar enfermo: no lo aproveches y avisa si es frecuente.</p>' }
        ],
        v: [{ k: 'foto', w: 'Alectoris_rufa', cap: 'Perdiz roja.', alt: 'Perdiz roja', fb: 'frio-carne' }, { k: 'foto', w: 'Oryctolagus_cuniculus', cap: 'Conejo de monte.', alt: 'Conejo', fb: 'frio-carne' }],
        fx: 'En <b>Francia</b> la liebre «à la royale» es un plato de alta cocina que usa la sangre de la liebre para ligar la salsa.',
        caso: { s: 'Al vaciar una liebre ves el hígado con muchas manchas blancas.', q: '¿Qué haces?', o: [
          { t: 'La cocino igual, bien hecha.', ok: false, w: 'Puede ser una enfermedad transmisible.' },
          { t: 'No la aprovecho, la manejo con guantes y aviso si veo más casos.', ok: true, w: 'Posible tularemia u otra enfermedad.' },
          { t: 'Se la doy a los perros.', ok: false, w: 'También pueden enfermar.' }] },
        ex: [
          { t: 'ord', q: 'Ordena cómo preparar una perdiz.', o: ['Airear', 'Desplumar', 'Eviscerar', 'Retirar perdigones'], e: 'Del campo a la cocina.' },
          { t: 'mc', q: '¿Qué enfermedad se transmite por contacto con liebres y conejos enfermos?', o: ['Tularemia', 'Triquinosis', 'Rabia'], a: 0, e: 'Usa guantes.' },
          { t: 'tf', q: 'Al conejo se le vacía la vejiga tras el abate.', a: true, e: 'Presionando el vientre.' },
          { t: 'mc', q: '¿Qué hay que evitar romper al eviscerar un conejo?', o: ['La vesícula biliar', 'Las orejas', 'Los dientes'], a: 0, e: 'Amarga la carne.' },
          { t: 'tf', q: 'Un conejo apático que se deja coger puede estar enfermo.', a: true, e: 'No lo aproveches.' },
          { t: 'open', q: 'Describe paso a paso cómo despellejarías un conejo.' }
        ],
        r: ['Perdiz: airear, desplumar, eviscerar y quitar perdigones.', 'Conejo y liebre: vaciar vejiga, despellejar como un calcetín, eviscerar.', 'Guantes y atención a signos de enfermedad (tularemia).'],
        src: [AESAN, RFEC]
      },
      // 13
      {
        id: 'm10-13', t: 'Cocina tradicional española de caza', min: 12, lvl: 1,
        obj: 'Preparar recetas clásicas: perdiz escabechada, civet de jabalí, conejo al ajillo y otras.',
        c: [
          { h: 'Un recetario enorme', p: '<p>Cada comarca de España tiene sus recetas de caza. Algunas clásicas:</p><ul><li><b>Perdiz escabechada</b>: guisada en aceite, vinagre, laurel, ajo y pimienta; se conserva días y se come fría o templada.</li><li><b>Perdiz a la toledana</b>: estofada con cebolla, ajo, vino blanco y laurel.</li><li><b>Civet de jabalí</b>: marinado en vino tinto con verduras y especias, guisado lento.</li><li><b>Caldereta de venado</b>: guiso de cuello y paletilla con pimiento, vino y laurel.</li><li><b>Conejo al ajillo</b>: frito con ajos, vino blanco y perejil.</li><li><b>Liebre con judías</b> (Castilla) o arroz con conejo y caracoles (Levante).</li><li><b>Lomo de venado</b> a la plancha o asado, poco hecho.</li></ul>' },
          { h: 'Claves de cocina', p: '<ul><li>La carne de caza es <b>magra</b>: añade grasa (panceta, aceite) o cocina lento.</li><li>El <b>marinado</b> (vino, verduras, especias) ablanda y suaviza los sabores fuertes.</li><li>El <b>jabalí</b> siempre bien cocinado (y con análisis).</li><li>Las piezas viejas, mejor en guiso; las jóvenes, a la plancha o al horno.</li></ul>' }
        ],
        v: [{ k: 'dia', d: 'cortes-ciervo', cap: 'Cada corte tiene su receta.' }],
        fx: 'En <b>Francia</b> el «civet» de liebre o de jabalí y, en <b>Alemania</b>, el «Wildschweinbraten» (asado de jabalí) son clásicos de la cocina de caza.',
        caso: { s: 'Tienes la carne de un venado muy viejo, dura y de sabor fuerte.', q: '¿Cómo la cocinas?', o: [
          { t: 'A la plancha, vuelta y vuelta.', ok: false, w: 'Quedará dura.' },
          { t: 'Marinada en vino y verduras, en un guiso lento como una caldereta.', ok: true, w: 'Marinado y cocción lenta.' },
          { t: 'Cruda en carpaccio.', ok: false, w: 'No es buena idea con carne dura y vieja.' }] },
        ex: [
          { t: 'match', q: 'Empareja la receta con su pieza.', p: [['Escabeche', 'Perdiz'], ['Civet', 'Jabalí'], ['Caldereta', 'Venado'], ['Al ajillo', 'Conejo']], e: 'Recetas clásicas.' },
          { t: 'mc', q: '¿Para qué sirve el marinado?', o: ['Ablandar y suavizar sabores fuertes', 'Conservar para siempre', 'Matar la triquina'], a: 0, e: 'No elimina la triquina.' },
          { t: 'tf', q: 'La carne de caza magra agradece algo de grasa o una cocción lenta.', a: true, e: 'Para que no se seque.' },
          { t: 'mc', q: '¿Cómo se cocina mejor una pieza vieja?', o: ['En guiso', 'A la plancha', 'Cruda'], a: 0, e: 'Cocción lenta.' },
          { t: 'tf', q: 'El marinado elimina la triquina del jabalí.', a: false, e: 'Solo el análisis da seguridad.' },
          { t: 'open', q: 'Escribe una receta de caza de tu familia o tu comarca.' }
        ],
        r: ['Escabeche, civet, caldereta, al ajillo: un recetario enorme.', 'Carne magra: grasa o cocción lenta; marinado para piezas fuertes.', 'Jabalí siempre bien cocinado y con análisis.'],
        src: [ART, AESAN]
      },
      // 14
      {
        id: 'm10-14', t: 'Embutidos y conservas de caza', min: 12, lvl: 3,
        obj: 'Elaborar con seguridad chorizos, salchichones, patés y conservas.',
        c: [
          { h: 'Seguridad primero', p: '<ul><li><b>Jabalí</b>: análisis de triquina negativo antes de empezar. El curado no elimina la triquina de forma fiable.</li><li><b>Higiene</b>: utensilios limpios, carne fría, sala fresca.</li><li><b>Sal</b> y, en curados, <b>sales de curado</b> (nitritos) en la dosis correcta: protegen frente al botulismo.</li><li><b>Secado</b> controlado (temperatura y humedad).</li></ul>' },
          { h: 'Embutidos', p: '<p>La carne de ciervo es tan magra que se mezcla con <b>tocino</b> o grasa de cerdo (a menudo un 20–30 %) para chorizos y salchichones. El jabalí aporta su propia grasa.</p>' },
          { h: 'Conservas y patés', p: '<p>El <b>escabeche</b> y el <b>confit</b> son conservas tradicionales. Las conservas en tarro deben <b>esterilizarse</b> bien: el botulismo es un riesgo real en las conservas caseras mal hechas. Ante la duda (tapa abombada, olor raro), se tira.</p>' }
        ],
        v: [{ k: 'dia', d: 'frio-carne', cap: 'El frío y la higiene también mandan en los embutidos.' }, { k: 'link', u: 'https://www.aesan.gob.es/', l: 'AESAN: recomendaciones sobre conservas caseras y botulismo' }],
        fx: 'En <b>Italia</b> se elaboran salamis de ciervo y jabalí; en <b>Escandinavia</b>, embutidos de alce y reno.',
        caso: { s: 'Al abrir un tarro de paté de jabalí casero ves la tapa abombada.', q: '¿Qué haces?', o: [
          { t: 'Lo pruebo para ver si está bueno.', ok: false, w: 'Puede tener toxina botulínica.' },
          { t: 'Lo tiro sin probarlo.', ok: true, w: 'La tapa abombada es señal de alarma.' },
          { t: 'Lo hiervo y lo como.', ok: false, w: 'No es seguro.' }] },
        ex: [
          { t: 'tf', q: 'El curado del embutido elimina la triquina de forma fiable.', a: false, e: 'Hace falta el análisis.' },
          { t: 'mc', q: '¿Qué grasa se añade a los embutidos de ciervo?', o: ['Tocino o grasa de cerdo', 'Aceite de girasol', 'Ninguna'], a: 0, e: 'Por ser tan magra.' },
          { t: 'mc', q: '¿Qué protegen las sales de curado (nitritos)?', o: ['Frente al botulismo', 'Frente a la triquina', 'Nada'], a: 0, e: 'En la dosis correcta.' },
          { t: 'tf', q: 'Una conserva con la tapa abombada debe tirarse.', a: true, e: 'Sin probarla.' },
          { t: 'num', q: 'Para 10 kg de masa de chorizo de ciervo con un 25 % de tocino, ¿cuántos kilos de tocino necesitas?', a: 2.5, tol: 0, u: 'kg', e: '10 × 0,25 = 2,5 kg.' },
          { t: 'open', q: '¿Qué embutido de caza te gustaría hacer y qué medidas de seguridad tomarías?' }
        ],
        r: ['Jabalí con análisis; higiene, sal y nitritos en dosis correcta.', 'El ciervo se mezcla con tocino para embutir.', 'Conservas bien esterilizadas; tapa abombada, se tira.'],
        src: [AESAN, R1375]
      },
      // 15
      {
        id: 'm10-15', t: 'Comercialización de la carne de caza', min: 11, lvl: 3,
        obj: 'Conocer el circuito legal de la carne de caza: salas de tratamiento y requisitos.',
        c: [
          { h: 'El circuito legal', p: '<p>Para que la carne de caza se venda en carnicerías y restaurantes, debe pasar por un <b>establecimiento de manipulación de caza</b> (sala de tratamiento) autorizado, donde un <b>veterinario oficial</b> la inspecciona y le pone la marca sanitaria.</p><ol><li>Abate y eviscerado con higiene.</li><li>Examen de la <b>persona formada</b> y su declaración.</li><li>Transporte en frío e identificado.</li><li>Inspección veterinaria en la sala (y análisis de triquina en el jabalí).</li><li>Despiece, envasado y venta.</li></ol>' },
          { h: 'Autoconsumo', p: '<p>La carne para <b>consumo propio</b> no entra en ese circuito, pero tiene sus reglas: análisis de triquina para el jabalí y lo que diga tu comunidad. Hay normas que permiten el suministro directo de <b>pequeñas cantidades</b> al consumidor final o al comercio local, con condiciones: consulta la normativa vigente de tu comunidad.</p>' },
          { h: 'Por qué importa', p: '<p>La carne de caza es un recurso <b>valioso</b> y sostenible. Un circuito bien hecho da seguridad al consumidor, valor a los cotos y buena imagen a la caza.</p>' }
        ],
        v: [{ k: 'dia', d: 'primeros-60', cap: 'El circuito empieza en el monte.' }],
        fx: 'En <b>Alemania</b> y <b>Austria</b> el cazador puede vender directamente pequeñas cantidades de caza a vecinos y restaurantes locales, tras la inspección de la persona formada y, en el jabalí, el análisis de triquina.',
        caso: { s: 'Un restaurante te ofrece comprarte varios ciervos de la montería, «sin papeles, que es más fácil».', q: '¿Qué haces?', o: [
          { t: 'Se los vendo: así gano algo.', ok: false, w: 'Venta ilegal y sin control sanitario.' },
          { t: 'Le explico que la carne debe pasar por una sala autorizada con inspección veterinaria.', ok: true, w: 'Es el circuito legal.' },
          { t: 'Se los regalo, que no es vender.', ok: false, w: 'Sigue sin control sanitario.' }] },
        ex: [
          { t: 'ord', q: 'Ordena el circuito legal de la carne de caza.', o: ['Abate y eviscerado', 'Examen de la persona formada', 'Transporte en frío', 'Inspección en la sala autorizada', 'Venta'], e: 'Del monte a la carnicería.' },
          { t: 'tf', q: 'Un restaurante puede comprar ciervos sin pasar por una sala autorizada.', a: false, e: 'Necesita inspección veterinaria.' },
          { t: 'mc', q: '¿Quién pone la marca sanitaria?', o: ['El veterinario oficial', 'El cazador', 'El organizador'], a: 0, e: 'En la sala autorizada.' },
          { t: 'mc', q: '¿Qué exige el autoconsumo de jabalí?', o: ['Análisis de triquina', 'Nada', 'Marca sanitaria'], a: 0, e: 'Y lo que diga la comunidad.' },
          { t: 'tf', q: 'Un circuito bien hecho da valor a los cotos y seguridad al consumidor.', a: true, e: 'Y buena imagen.' },
          { t: 'open', q: '¿Qué crees que falta para que se consuma más carne de caza en España?' }
        ],
        r: ['Para venderse, la carne pasa por una sala autorizada con veterinario oficial.', 'Autoconsumo: triquina y normas de la comunidad.', 'Un buen circuito da seguridad, valor e imagen.'],
        src: [R853, AESAN]
      },
      // 16
      {
        id: 'm10-16', t: 'Fuera de España: la carne de caza en el mundo', min: 11, lvl: 2,
        obj: 'Conocer la cultura del «wild game» y la venison en Europa y América.',
        c: [
          { h: 'Europa', p: '<ul><li><b>Alemania y Austria</b>: la carne de caza («Wildbret») es muy apreciada; temporada de caza en los menús de otoño.</li><li><b>Reino Unido</b>: la «venison» y el faisán se venden en supermercados.</li><li><b>Francia</b>: tradición de alta cocina («gibier»).</li><li><b>Escandinavia</b>: el alce y el reno son parte de la dieta habitual.</li></ul>' },
          { h: 'América y Oceanía', p: '<ul><li><b>Estados Unidos</b>: la mayoría de cazadores consume su propia caza; la venta de carne de caza silvestre está generalmente <b>prohibida</b> (solo se vende la de granja).</li><li><b>Nueva Zelanda</b>: gran exportador de ciervo de <b>granja</b>.</li><li><b>Argentina</b>: ciervo colorado y jabalí en la Patagonia.</li></ul>' },
          { h: 'Programas solidarios', p: '<p>En Estados Unidos, programas como «Hunters for the Hungry» donan carne de caza a bancos de alimentos. En España también hay iniciativas de donación de carne de caza a comedores sociales, siempre con control sanitario.</p>' }
        ],
        v: [{ k: 'dia', d: 'cortes-ciervo', cap: 'Los cortes se parecen en todo el mundo.' }],
        fx: 'La <b>FACE</b> promueve la carne de caza silvestre como alimento sostenible y de proximidad en toda la Unión Europea.',
        caso: { s: 'Un amigo estadounidense se sorprende de que en España se venda carne de ciervo salvaje en tiendas.', q: '¿Qué le explicas?', o: [
          { t: 'Que en España no hay control.', ok: false, w: 'Hay un circuito con control veterinario.' },
          { t: 'Que en la UE se puede vender carne de caza silvestre si pasa por una sala autorizada con inspección veterinaria, a diferencia de EE. UU.', ok: true, w: 'Modelos distintos.' },
          { t: 'Que es todo carne de granja.', ok: false, w: 'También se vende caza silvestre.' }] },
        ex: [
          { t: 'match', q: 'Empareja el país con su rasgo.', p: [['Estados Unidos', 'Venta de caza silvestre generalmente prohibida'], ['Nueva Zelanda', 'Exporta ciervo de granja'], ['Alemania', 'Wildbret muy apreciado']], e: 'Modelos distintos.' },
          { t: 'tf', q: 'En la UE se puede vender carne de caza silvestre con inspección veterinaria.', a: true, e: 'A través de salas autorizadas.' },
          { t: 'mc', q: '¿Qué es «Hunters for the Hungry»?', o: ['Un programa de donación de carne de caza', 'Un club de tiro', 'Una revista'], a: 0, e: 'A bancos de alimentos.' },
          { t: 'mc', q: '¿Cómo se llama la carne de caza en alemán?', o: ['Wildbret', 'Venison', 'Gibier'], a: 0, e: 'Venison es inglés y gibier, francés.' },
          { t: 'tf', q: 'En España hay iniciativas de donación de carne de caza a comedores sociales.', a: true, e: 'Con control sanitario.' },
          { t: 'open', q: '¿Qué harías para promocionar la carne de caza en tu entorno?' }
        ],
        r: ['Europa aprecia la carne de caza (Wildbret, venison, gibier).', 'En EE. UU. la venta de caza silvestre está generalmente prohibida.', 'Programas de donación con control sanitario.'],
        src: [FACE, ART]
      }
    ],
    examExtra: [
      { t: 'num', q: '¿A cuántos °C como máximo debe enfriarse una canal de caza mayor?', a: 7, tol: 0, u: '°C', e: 'Reglamento 853/2004.' },
      { t: 'tf', q: 'Se puede comer jabalí sin análisis de triquina si se cocina bien.', a: false, e: 'Análisis siempre.' },
      { t: 'mc', q: '¿Quién examina canal y vísceras para la venta según el Reglamento 853/2004?', o: ['La persona formada', 'El organizador', 'El postor'], a: 0, e: 'Y firma una declaración.' },
      { t: 'mc', q: '¿Cuál es el corte más tierno del ciervo?', o: ['Solomillo', 'Cuello', 'Paletilla'], a: 0, e: 'Junto al lomo.' }
    ]
  });
})(window.CAZA);
