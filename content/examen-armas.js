/* CAZA GBZ · simulador del examen teórico de armas (licencias D y E) de la Guardia Civil.
   Formato oficial (Resolución de la Dirección General de la Guardia Civil, 2015): 20 preguntas tipo test, una sola correcta; apto con 16 aciertos.
   Preguntas redactadas a partir del Reglamento de Armas (RD 137/1993 y modificaciones), la Ley Orgánica 4/2015 y los 6 temas oficiales.
   No es el banco oficial: consulta siempre los temarios originales (enlaces abajo). */
(function (C) {
  'use strict';
  const base = 'https://web.guardiacivil.es/export/sites/guardiaCivil/documentos/iarmas/temarios/';
  const T = (tema, q, o, a, e) => ({ tema, t: 'mc', q, o, a, e });
  C.armas = {
    size: 20, pass: 16,
    temas: { 1: 'Funcionamiento, mecanismos, limpieza y seguridad', 2: 'Categorías de armas y armas prohibidas', 3: 'Circulación, revista y transferencias', 4: 'Documentación: licencias, guías y tarjeta europea', 5: 'Régimen sancionador', 6: 'Reparación, prueba y depósito de armas' },
    temasLinks: [1, 2, 3, 4, 5, 6].map(n => base + 'tema' + n + '_es.pdf'),
    pool: [
      // Tema 1
      T(1, 'El arma de fuego que se recarga automáticamente después de cada disparo y efectúa varios disparos sucesivos con una sola presión del disparador es un arma…', ['Semiautomática', 'De repetición', 'Automática'], 2, 'Automática: una sola presión, ráfaga. Está prohibida para particulares.'),
      T(1, 'El arma que se recarga automáticamente tras cada disparo pero solo dispara una vez por cada presión del disparador es…', ['Semiautomática', 'De repetición', 'Automática'], 0, 'Semiautomática: recarga sola, pero un disparo por cada presión.'),
      T(1, 'Si el arma se recarga después de cada disparo mediante un mecanismo que acciona el propio tirador (cerrojo, corredera), es un arma…', ['Semiautomática', 'De repetición', 'Automática'], 1, 'De repetición: el tirador acciona el mecanismo (cerrojo, palanca o corredera).'),
      T(1, 'El arma sin depósito de munición que se carga antes de cada disparo introduciendo a mano un cartucho en la recámara es…', ['Un arma de un solo tiro', 'Un arma semiautomática', 'Un arma de repetición'], 0, 'Sin depósito y carga manual: arma de un solo tiro (como muchas escopetas de un cañón).'),
      T(1, 'Los tres conjuntos principales de una escopeta son:', ['Cañón, báscula o cajón de mecanismos, y culata', 'Cañón, mira y correa', 'Culata, cargador y visor'], 0, 'Cañón (o cañones), mecanismos (báscula en las basculantes, cajón en las de corredera o semiautomáticas) y culata.'),
      T(1, 'En muchas escopetas el seguro bloquea solo los disparadores. Eso significa que…', ['Un golpe fuerte o una caída pueden provocar el disparo aunque el seguro esté puesto', 'Con el seguro puesto es imposible que dispare', 'El seguro descarga el arma'], 0, 'El seguro es un mecanismo, no una garantía. La única arma segura es la descargada y abierta.'),
      T(1, 'Antes de empezar a limpiar un arma lo primero es…', ['Comprobar que está descargada, recámara y depósito incluidos', 'Lubricar el cañón', 'Quitar el seguro'], 0, 'Siempre: comprobar visualmente que está descargada antes de cualquier manipulación.'),
      T(1, 'El estrangulamiento del extremo del cañón de una escopeta (choke) sirve para…', ['Concentrar más o menos el plomeo a una distancia', 'Aumentar la velocidad del perdigón', 'Reducir el retroceso'], 0, 'El choke regula la dispersión del plomeo: más choke, plomeo más agrupado a mayor distancia.'),
      T(1, 'El calibre 12 de una escopeta indica…', ['Que con una libra de plomo se hacen 12 esferas del diámetro del cañón', 'Que el cañón mide 12 mm', 'Que dispara 12 perdigones'], 0, 'El calibre de escopeta se expresa por el número de esferas de plomo del diámetro del ánima que pesan una libra.'),
      T(1, 'El rayado del cañón de un rifle sirve para…', ['Imprimir un giro que estabiliza el proyectil', 'Dispersar el plomeo', 'Reducir el ruido'], 0, 'Las estrías hacen girar la bala sobre su eje, lo que la estabiliza en vuelo.'),
      T(1, 'Los componentes de un cartucho metálico son:', ['Vaina, pistón o fulminante, pólvora y bala', 'Taco, perdigones y cartón', 'Cargador, vaina y punta'], 0, 'Vaina, pistón (cebo), carga de pólvora y proyectil.'),
      T(1, 'Si al presionar el disparador el cartucho no sale (falla de percusión), lo correcto es…', ['Mantener el arma apuntando a lugar seguro unos segundos antes de abrirla', 'Abrir inmediatamente para ver qué pasa', 'Mirar por la boca del cañón'], 0, 'Puede haber un retardo en la ignición: se espera con el cañón en dirección segura antes de abrir.'),
      T(1, 'Tras un disparo que suena y empuja menos de lo normal, ¿qué debe hacerse?', ['Dejar de disparar y comprobar, con el arma descargada, que el cañón no está obstruido', 'Disparar otra vez enseguida', 'Nada, es normal'], 0, 'Un disparo «apagado» puede dejar el proyectil o el taco en el cañón; el siguiente disparo podría reventarlo.'),
      T(1, 'Respecto a la custodia de las armas en casa, lo correcto es…', ['Guardarlas de forma que se evite su pérdida, robo o uso por terceros, y la munición aparte', 'Tenerlas cargadas y a mano', 'Dejarlas en el coche'], 0, 'El titular responde de la custodia diligente: lugar seguro, fuera del alcance de terceros y menores.'),
      // Tema 2
      T(2, 'Según el Reglamento de Armas, un arma corta es aquella cuyo cañón…', ['No excede de 30 cm o cuya longitud total no excede de 60 cm', 'No excede de 20 cm o cuya longitud total no excede de 50 cm', 'No excede de 40 cm'], 0, 'Arma corta: cañón de hasta 30 cm o longitud total de hasta 60 cm.'),
      T(2, 'Los rifles (armas largas rayadas) para caza mayor pertenecen a la…', ['1.ª categoría', '2.ª categoría', '3.ª categoría'], 1, 'Categoría 2.ª, apartado 2.2: armas de fuego largas rayadas. Se amparan con licencia D.'),
      T(2, 'Las escopetas de caza pertenecen a la…', ['2.ª categoría', '3.ª categoría', '5.ª categoría'], 1, 'Categoría 3.ª, apartado 3.2: escopetas y armas largas de ánima lisa. Se amparan con licencia E.'),
      T(2, 'Las pistolas y revólveres están en la…', ['1.ª categoría', '2.ª categoría', '4.ª categoría'], 0, 'Las armas cortas de fuego son 1.ª categoría (licencia B para particulares, muy restringida).'),
      T(2, 'Los cuchillos y demás armas blancas permitidas forman la…', ['3.ª categoría', '5.ª categoría', '7.ª categoría'], 1, 'Las armas blancas son la 5.ª categoría.'),
      T(2, 'La clasificación de las armas en categorías atiende a…', ['Su peligrosidad, sus características y su destino o utilización', 'Solo a su precio', 'Solo a su fecha de fabricación'], 0, 'El Reglamento clasifica por peligrosidad, características y destino o uso.'),
      T(2, 'Un arma camuflada bajo la apariencia de otro objeto (por ejemplo, un bastón-estoque) es…', ['Un arma prohibida', 'Un arma de 5.ª categoría de libre tenencia', 'Un arma de colección sin requisitos'], 0, 'Las armas disimuladas en otros objetos están prohibidas.'),
      T(2, 'Un rifle de caza mayor de cerrojo es un arma de…', ['Repetición', 'Un solo tiro', 'Fuego automático'], 0, 'El cerrojo lo acciona el tirador: repetición.'),
      // Tema 3
      T(3, 'El documento que ampara el traslado de un arma entre dos lugares cuando no la ampara la licencia y la guía de pertenencia de quien la traslada es…', ['La guía de circulación', 'La tarjeta europea', 'El seguro de caza'], 0, 'La guía de circulación ampara traslados concretos (por ejemplo, entre armeros o envíos).'),
      T(3, 'La venta de una escopeta entre dos particulares debe hacerse…', ['Ante la Intervención de Armas, y el comprador ha de tener la licencia que la ampare', 'Con un simple recibo entre ellos', 'Sin trámites si son familiares'], 0, 'Toda transferencia se formaliza ante la Intervención de Armas, que expide la nueva guía al comprador con licencia.'),
      T(3, 'La finalidad de una revista de armas es…', ['Comprobar que el arma y su documentación están en regla y en manos del titular', 'Pagar un impuesto', 'Probar el arma en un banco de pruebas'], 0, 'En la revista la Guardia Civil comprueba el arma, su estado y su documentación.'),
      T(3, 'Durante el transporte en vehículo, las armas de caza deben ir…', ['Descargadas y enfundadas', 'Cargadas con el seguro puesto', 'Montadas y a mano'], 0, 'Descargadas y en su funda. Además, la ley de caza prohíbe llevarlas desenfundadas y listas en vehículos.'),
      T(3, 'Si cambias de domicilio a otra provincia, con tus armas debes…', ['Comunicarlo a la Intervención de Armas', 'No hacer nada', 'Depositarlas en un armero'], 0, 'Los cambios de domicilio se comunican para mantener actualizado el registro de armas.'),
      // Tema 4
      T(4, '¿Cuántas armas puede amparar una licencia D?', ['Hasta 5 rifles de caza mayor', 'Hasta 6', 'Sin límite'], 0, 'La licencia D ampara hasta cinco armas de la categoría 2.2.'),
      T(4, 'La licencia E permite tener como máximo…', ['6 escopetas (y hasta 12 armas en total entre sus categorías)', '2 escopetas', '20 escopetas'], 0, 'Hasta seis escopetas o seis armas largas rayadas de tiro deportivo, y doce armas en total.'),
      T(4, '¿Cuál es la validez de las licencias D y E?', ['5 años', '10 años', '2 años'], 0, 'Cinco años. A partir de los 67 años hay que visarlas a los tres años de su expedición.'),
      T(4, '¿Cuántas licencias D puede tener una persona?', ['Una', 'Dos', 'Tantas como rifles tenga'], 0, 'Solo se puede ser titular de una licencia D (y de una licencia E).'),
      T(4, 'Para usar en una cacería un rifle de su propiedad, el cazador debe llevar…', ['La licencia D y la guía de pertenencia del arma', 'Solo la tarjeta europea', 'Solo la guía de pertenencia'], 0, 'Licencia D + guía de pertenencia del arma que usa (además de la documentación de caza).'),
      T(4, 'Edad mínima para obtener la licencia D:', ['14 años', '16 años', '18 años'], 2, 'La licencia D exige ser mayor de edad. Los menores solo pueden usar armas de caza con una autorización especial y acompañados.'),
      T(4, 'Entre los requisitos para obtener una licencia de armas están…', ['El informe de aptitudes psicofísicas y no tener antecedentes penales', 'Ser socio de un coto', 'Tener coche propio'], 0, 'Se exige informe psicofísico (en un centro de reconocimiento autorizado), carecer de antecedentes y superar las pruebas.'),
      T(4, 'La Tarjeta Europea de Armas de Fuego sirve para…', ['Viajar con tus armas de caza o tiro a otros países de la UE', 'Sustituir a la licencia en España', 'Comprar armas sin licencia'], 0, 'Es el documento para desplazarse con las armas por la UE; cada país puede exigir además invitación o autorización.'),
      T(4, 'Si te roban o pierdes un arma, debes…', ['Denunciarlo de inmediato a la Guardia Civil', 'Esperar a la próxima revista', 'Comprar otra igual'], 0, 'La pérdida o sustracción se denuncia inmediatamente: el titular responde de la custodia.'),
      T(4, 'La guía de pertenencia es…', ['El documento personal de cada arma, que la identifica y la vincula a su titular', 'Una licencia temporal', 'El permiso para cazar en un coto'], 0, 'Cada arma tiene su guía de pertenencia; acompaña siempre al arma.'),
      // Tema 5
      T(5, 'En materia de armas, los hechos pueden constituir…', ['Infracciones penales e infracciones administrativas', 'Solo infracciones penales', 'Solo faltas leves'], 0, 'Hay delitos (Código Penal) e infracciones administrativas (Ley Orgánica 4/2015).'),
      T(5, 'Las infracciones administrativas de la Ley Orgánica 4/2015 se clasifican en…', ['Muy graves, graves y leves', 'Graves, menos graves y leves', 'Solo graves y leves'], 0, 'Muy graves, graves y leves.'),
      T(5, 'Multa para una infracción grave de la Ley Orgánica 4/2015:', ['De 601 a 30.000 €', 'De 100 a 600 €', 'De 30.001 a 600.000 €'], 0, 'Leves: 100–600 €; graves: 601–30.000 €; muy graves: 30.001–600.000 €.'),
      T(5, 'Portar o usar un arma bajo los efectos del alcohol o de drogas…', ['Está prohibido y puede llevar a sanción y retirada del arma y la licencia', 'Está permitido si no se dispara', 'Solo se sanciona si hay accidente'], 0, 'Tolerancia cero: prohibido y sancionable, con retirada del arma y la licencia.'),
      T(5, 'Ante una infracción, los agentes pueden retirar las armas y la documentación…', ['Sí, como medida cautelar', 'Nunca', 'Solo con orden judicial'], 0, 'La retirada cautelar es posible para garantizar la seguridad.'),
      // Tema 6
      T(6, 'La reparación de armas de fuego solo pueden hacerla…', ['Armeros o talleres autorizados por la Intervención de Armas', 'Cualquier taller mecánico', 'El propio titular, sin límites'], 0, 'Solo talleres y armeros autorizados e inscritos.'),
      T(6, 'Al entregar un arma al armero para su reparación, se le aporta…', ['La guía de pertenencia (o la de circulación, si procede)', 'La licencia de caza', 'El seguro'], 0, 'El arma va con su documento; el armero da un resguardo mientras dura la reparación.'),
      T(6, '¿Puede el titular llevar personalmente su arma al armero para repararla?', ['Sí', 'No, nunca', 'Solo con escolta'], 0, 'Sí, con su documentación y el arma descargada y enfundada.'),
      T(6, 'Las armas de fuego deben haber superado la prueba de un banco oficial y llevar sus marcas. En España ese banco está en…', ['Eibar', 'Toledo', 'Oviedo'], 0, 'El Banco Oficial de Pruebas de Armas de Fuego está en Eibar (Gipuzkoa).'),
      T(6, 'Si tu licencia caduca y no la renuevas, tus armas…', ['Deben depositarse en la Intervención de Armas o en un armero autorizado', 'Puedes seguir usándolas', 'Pasan a un familiar sin trámite'], 0, 'Sin licencia vigente no se pueden tener: se depositan y se regulariza o transfiere su situación.')
    ]
  };
})(window.CAZA);
