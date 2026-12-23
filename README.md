# CAZA GBZ · Formación cinegética

Aplicación de estudio tipo Duolingo sobre la caza en España (y fuera): legislación, seguridad, fauna, armas, modalidades, trofeos, carne, gestión y equipo.

## Cómo abrirla
- **En el ordenador:** doble clic en **`index.html`**. Funciona sin servidor, sin instalar nada y sin internet.
- **En el móvil:** publicada en GitHub Pages (ver abajo). Ábrela en Chrome y pulsa *Más → Ajustes → Instalar CAZA GBZ* (en iPhone, Safari → *Compartir → Añadir a pantalla de inicio*). Queda como una app, a pantalla completa y con uso sin conexión.

Con conexión se cargan las fotos reales (Wikipedia / Wikimedia Commons) y los enlaces a vídeos. Sin conexión verás un esquema en su lugar.

## Qué incluye
- **12 módulos completos, 192 lecciones**: Legislación, Seguridad, Caza mayor, Armas, Caza menor, Modalidades (con rececho y arco), Lectura del monte, Historia y ética, Trofeos, Carne y cocina, Gestión del coto, y Equipo y perros. Cada lección tiene concepto, imágenes o esquemas, caso práctico, ejercicios, recuadro «Fuera de España», resumen y fuentes.
- **Simulador del examen de armas D/E** de tipo Guardia Civil, con práctica por temas.
- **Escenas 3D**: armada de montería y regla de los 30°, tiradero desde el puesto, trayectoria y rebote, y anatomía con la zona vital.
- **Gamificación**: hasta 3 lecciones nuevas al día (se cambia en *Ajustes*: 1, 2, 3 o sin límite), racha con protector cada 7 días, XP y niveles, corazones (se pueden desactivar), examen de módulo (≥70 %) e insignias, repaso espaciado, estadísticas y Cuaderno de campo.

## Publicar en GitHub Pages
1. En github.com, crea un repositorio **público** (por ejemplo `caza-gbz`).
2. *Add file → Upload files*: arrastra **el contenido** de esta carpeta (`index.html`, `manifest.json`, `sw.js`, `README.md` y las carpetas `css`, `js`, `content`, `icons`), no la carpeta en sí. *Commit changes*.
3. *Settings → Pages → Deploy from a branch*, rama `main`, carpeta `/ (root)`, *Save*.
4. En 1–2 minutos estará en `https://TU-USUARIO.github.io/caza-gbz/`.

Para actualizarla, vuelve a subir los archivos que cambien (se sustituyen). El progreso no se pierde.

## Copia de seguridad del progreso
El progreso se guarda en el navegador de cada dispositivo (no se sincroniza solo entre móvil y ordenador).
- **Guardar copia:** *Más → Ajustes → Exportar progreso*. Se descarga un archivo `.json`.
- **Recuperar o pasar a otro dispositivo:** *Más → Ajustes → Importar copia* y elige ese archivo.

Haz una copia de vez en cuando y siempre antes de cambiar de móvil o de navegador, o de borrar los datos del navegador.

## Ampliar o cambiar contenido
Abre Claude Code en esta carpeta y pídelo, por ejemplo: «añade una lección sobre caza con arco en Castilla-La Mancha» o «actualiza las fechas de veda de Madrid». Cada módulo vive en su archivo `content/modulo-XX.js`.

## Modo de prueba (oculto)
En *Ajustes*, pulsa **5 veces** sobre el número de versión, al pie. Aparece un panel para simular días (adelantar la fecha) y comprobar la racha y el desbloqueo diario. Vuelve a 0 días al terminar.

## Aviso
Es material de estudio, no sustituye a la normativa oficial ni a la formación de persona formada o veterinaria. Las leyes cambian. Comprueba siempre en el BOE, en el boletín de tu comunidad y en la orden de vedas de la temporada.
