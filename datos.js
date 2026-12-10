// =====================================================================
//  DATOS DEL PORTAFOLIO: lo que más vas a querer cambiar está aquí.
// =====================================================================
window.PORTAFOLIO = {

  // Tu foto para «Sobre mí» y el CV. Súbela a img/ y pon el nombre, por ejemplo 'img/selvin.jpg'.
  // Mientras esté vacío se muestran tus iniciales.
  foto: '',

  // Formulario de contacto. Para que los mensajes te lleguen directo al correo:
  // 1) crea una cuenta gratis en https://formspree.io  2) crea un formulario
  // 3) pega aquí su dirección, por ejemplo 'https://formspree.io/f/abcdwxyz'.
  // Mientras esté vacío, el botón abre el correo de quien escribe con el mensaje listo.
  formulario: '',
  correo: 'selvincordero2017@gmail.com',

  // Contador de visitas sin cookies (GoatCounter, gratis): crea tu cuenta en https://www.goatcounter.com
  // y pon aquí tu código, por ejemplo 'selvin' si tu panel es selvin.goatcounter.com
  contador: '',

  // Línea de tiempo (de la más antigua a la más nueva). Cambia o agrega los hitos que quieras.
  trayectoria: [
    { fecha: 'Antes de 2026', es: { t: 'Herramientas para el servicio', d: 'Empiezo a crear el temporizador y lo que se proyecta en las pantallas de la iglesia.' },
      en: { t: 'Tools for church services', d: 'I start building the timer and what is shown on the church screens.' } },
    { fecha: 'Nov 2026', es: { t: 'MeDios y Listas de alabanza', d: 'La app de escritorio y la app del equipo de alabanza llegan a GitHub con guía de instalación para la iglesia.' },
      en: { t: 'MeDios and Worship Lists', d: 'The desktop app and the worship team app land on GitHub with a setup guide for the church.' } },
    { fecha: 'Nov 2026', es: { t: 'Control desde el teléfono', d: 'Control remoto por internet, con videos de YouTube sincronizados a las pantallas.' },
      en: { t: 'Control from the phone', d: 'Remote control over the internet, with YouTube videos synced to the screens.' } },
    { fecha: 'Dic 2026', es: { t: 'MeDios v1.2.29', d: 'Más de 89 cambios publicados, con actualizaciones automáticas.' },
      en: { t: 'MeDios v1.2.29', d: 'More than 89 published changes, with automatic updates.' } },
    { fecha: 'Ahora', es: { t: 'LiveSheets y LikeYou', d: 'Un transcriptor de acordes con IA y mi primer juego móvil, en desarrollo.' },
      en: { t: 'LiveSheets and LikeYou', d: 'An AI chord transcriber and my first mobile game, in progress.' } },
  ],

  // Testimonios. Mientras la lista esté vacía, la sección no aparece. Ejemplo:
  // { nombre: 'Ana López', rol: 'Equipo de alabanza', texto: 'Ahora armamos la lista en minutos.' },
  testimonios: [],

  // Videos al pasar el ratón por un proyecto: pon el archivo en videos/ y su ruta aquí,
  // por ejemplo medios: 'videos/medios.mp4'. Que sea corto (5–10 s), sin sonido y liviano (menos de 3 MB).
  videos: { medios: '', listas: '', control: '', livesheets: '', likeyou: '' },

  // Página de cada proyecto: el resumen, las capturas y la tecnología se toman de la tarjeta;
  // aquí va lo que se cuenta además.
  proyectos: {
    medios: {
      es: {
        problema: 'En cada servicio había que manejar al mismo tiempo el tiempo de cada parte, las letras, la Biblia, las presentaciones y varias pantallas, con programas distintos.',
        solucion: 'Una sola app de escritorio que controla todo eso desde un lugar, con salidas en vivo para cada pantalla y control desde el teléfono.',
        como: ['Electron y Node.js para la app de escritorio y sus ventanas de salida', 'Un servidor en Cloudflare para controlarla por internet', 'Actualizaciones automáticas publicadas en GitHub Releases'],
      },
      en: {
        problema: 'Every service meant handling the timing of each part, lyrics, the Bible, slides and several screens at once, with different programs.',
        solucion: 'One desktop app that controls all of it from one place, with live outputs for each screen and control from the phone.',
        como: ['Electron and Node.js for the desktop app and its output windows', 'A Cloudflare server to control it over the internet', 'Automatic updates published on GitHub Releases'],
      },
    },
    listas: {
      es: {
        problema: 'El equipo de alabanza compartía las listas, los charts y los tonos por mensajes sueltos, y se perdían o cambiaban a última hora.',
        solucion: 'Una app instalable en el teléfono donde se arma la lista de cada servicio y todos ven lo mismo, incluso sin conexión.',
        como: ['PWA que se instala desde el navegador en iPhone y Android', 'Firestore para sincronizar en tiempo real', 'pdf.js para ver los charts dentro de la app'],
      },
      en: {
        problema: 'The worship team shared lists, charts and keys through scattered messages, and they got lost or changed at the last minute.',
        solucion: 'An app you install on your phone where each service list is built and everyone sees the same thing, even offline.',
        como: ['A PWA installed from the browser on iPhone and Android', 'Firestore for real-time sync', 'pdf.js to view charts inside the app'],
      },
    },
    control: {
      es: {
        problema: 'Quien maneja MeDios no siempre está junto a la computadora: a veces está en el escenario o lejos de la cabina.',
        solucion: 'Una app del teléfono que se vincula con un código QR y maneja MeDios desde cualquier lugar.',
        como: ['Conexión en tiempo real por WebSocket', 'Cloudflare Durable Objects para unir el teléfono con la computadora', 'Video «Ver cómo» dentro de la app'],
      },
      en: {
        problema: 'Whoever runs MeDios is not always next to the computer: sometimes they are on stage or far from the booth.',
        solucion: 'A phone app that pairs with a QR code and runs MeDios from anywhere.',
        como: ['Real-time connection over WebSocket', 'Cloudflare Durable Objects to link the phone and the computer', 'A built-in “How to” video'],
      },
    },
    livesheets: {
      es: {
        problema: 'Sacar los acordes de una canción a oído toma mucho tiempo, sobre todo para músicos que empiezan.',
        solucion: 'Una app que escucha la canción y escribe el chart: tono, tempo, compás y acordes, listo para corregir e imprimir.',
        como: ['Demucs para separar la canción en pistas', 'librosa para el tono, el tempo y los acordes', 'faster-whisper para la letra', 'Hoja dibujada en SVG con estilo escrito a mano'],
      },
      en: {
        problema: 'Working out a song’s chords by ear takes a long time, especially for beginner musicians.',
        solucion: 'An app that listens to the song and writes the chart: key, tempo, time signature and chords, ready to fix and print.',
        como: ['Demucs to split the song into stems', 'librosa for key, tempo and chords', 'faster-whisper for the lyrics', 'An SVG sheet drawn in a handwritten style'],
      },
    },
    likeyou: {
      es: {
        problema: 'Quería aprender a hacer juegos para iPhone y Android sin escribir dos apps distintas.',
        solucion: 'Un juego con una sola base de código que corre en los dos teléfonos y en la web.',
        como: ['Expo y React Native', 'TypeScript', 'Pruebas automáticas con Jest'],
      },
      en: {
        problema: 'I wanted to learn to make games for iPhone and Android without writing two separate apps.',
        solucion: 'A game with a single codebase that runs on both phones and on the web.',
        como: ['Expo and React Native', 'TypeScript', 'Automated tests with Jest'],
      },
    },
  },
};
