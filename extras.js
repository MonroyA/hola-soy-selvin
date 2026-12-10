// Extras: modo claro/oscuro, inglés/español, Sobre mí, trayectoria, testimonios,
// videos al pasar el ratón, formulario de contacto y contador de visitas.
(function () {
  const D = window.PORTAFOLIO || {};
  const raiz = document.documentElement;
  const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* modo privado */ } };
  const leer = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };

  /* ---------------- Modo claro / oscuro ---------------- */
  const botonTema = document.getElementById('botonTema');
  function ponerTema(tema) {
    raiz.dataset.tema = tema;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', tema === 'claro' ? '#eef4fb' : '#081a33');
    if (botonTema) {
      const ing = raiz.lang === 'en';
      const texto = tema === 'claro' ? (ing ? 'Switch to dark mode' : 'Cambiar a modo oscuro') : (ing ? 'Switch to light mode' : 'Cambiar a modo claro');
      botonTema.setAttribute('aria-label', texto);
      botonTema.title = texto;
    }
  }
  ponerTema(raiz.dataset.tema || 'oscuro');
  botonTema?.addEventListener('click', () => {
    const nuevo = raiz.dataset.tema === 'claro' ? 'oscuro' : 'claro';
    raiz.classList.add('cambiando-tema');
    ponerTema(nuevo);
    guardar('tema', nuevo);
    setTimeout(() => raiz.classList.remove('cambiando-tema'), 500);
  });

  /* ---------------- Inglés / español ---------------- */
  const EN = {
    'Sobre mí': 'About me', 'Proyectos': 'Projects', 'Trayectoria': 'Journey', 'Habilidades': 'Skills', 'Contacto': 'Contact',
    'Inicio': 'Home', 'Testimonios': 'Testimonials',
    'Hola, soy': "Hi, I'm",
    'Desarrollador de apps · Guatemala': 'App developer · Guatemala',
    'Creo herramientas que': 'I build tools that',
    'funcionan en vivo': 'work live',
    ': en la iglesia, en el teléfono y en el escenario.': ': at church, on the phone and on stage.',
    'Apps de escritorio, apps web para el teléfono y juegos móviles, diseñadas con cuidado y con animaciones suaves. Aquí están los proyectos que he construido.':
      'Desktop apps, web apps for the phone and mobile games, carefully designed with smooth animations. Here are the projects I have built.',
    'Ver proyectos': 'See projects', 'Hablemos': "Let's talk", 'proyectos': 'projects',
    'versión actual de MeDios': 'current MeDios version', 'apps publicadas': 'published apps',
    'Hago apps que tienen que funcionar en el momento': 'I make apps that have to work right on time',
    'Soy Selvin Monroy, desarrollador de apps en Guatemala. Empecé haciendo herramientas para el servicio de mi iglesia: un temporizador para el escenario, las letras de los cantos y lo que se ve en las pantallas. De ahí nació MeDios, y después las apps del teléfono para el equipo de alabanza.':
      "I'm Selvin Monroy, an app developer in Guatemala. I started by making tools for my church's service: a stage timer, song lyrics and what shows on the screens. That's how MeDios was born, followed by the phone apps for the worship team.",
    'Me gusta que lo que hago se use en vivo, frente a la gente, sin fallar. Por eso cuido que sea rápido, fácil de usar y que se vea bien, con animaciones suaves.':
      'I like that what I make is used live, in front of people, without failing. That is why I make sure it is fast, easy to use and looks good, with smooth animations.',
    'Empecé haciendo herramientas para el servicio de mi iglesia: un temporizador para el escenario, las letras de los cantos y lo que se ve en las pantallas. De ahí nació MeDios, y después las apps del teléfono para el equipo de alabanza.':
      'I started by making tools for my church service: a stage timer, song lyrics and what shows on the screens. That is how MeDios was born, followed by the phone apps for the worship team.',
    'plataformas: escritorio, web y móvil': 'platforms: desktop, web and mobile',
    'cambios publicados en MeDios': 'published changes in MeDios', 'tecnologías': 'technologies',
    'Descargar CV': 'Download CV', 'Descargar mi CV': 'Download my CV',
    'Lo que hemos construido': "What we've built",
    'Todos': 'All', 'Escritorio': 'Desktop', 'Móvil y web': 'Mobile & web', 'Música': 'Music',
    'Publicado · v1.2.29': 'Released · v1.2.29', 'Publicada': 'Released', 'En desarrollo': 'In progress', 'En desarrollo · v0.1': 'In progress · v0.1',
    'App de escritorio para la producción de medios del servicio en la iglesia. Controla un temporizador con fases de color y escenas, varias salidas en vivo (pantallas, retorno y ATEM Mini), letras de cantos, Biblia y presentaciones de PowerPoint.':
      'Desktop app for media production during church services. It runs a timer with color phases and scenes, several live outputs (screens, stage return and ATEM Mini), song lyrics, the Bible and PowerPoint presentations.',
    'Control remoto desde el teléfono, en la red local o por internet': 'Remote control from the phone, on the local network or over the internet',
    'Actualizaciones automáticas con notas de versión': 'Automatic updates with release notes',
    'Sincroniza cantos y listas con la app «Listas de alabanza»': 'Syncs songs and lists with the “Worship Lists” app',
    'Ver detalles': 'See details',
    'Listas de alabanza': 'Worship Lists',
    'App para iPhone y Android (PWA) con la que el equipo de alabanza arma y comparte las listas de cada servicio: charts en PDF, letras, tono, indicaciones y referencias en YouTube o audio.':
      'iPhone and Android app (PWA) where the worship team builds and shares each service list: PDF charts, lyrics, key, cues and YouTube or audio references.',
    'Roles de moderador y colaborador; los participantes entran sin cuenta': 'Moderator and collaborator roles; participants join without an account',
    'Descarga sin conexión, avisos y modo claro/oscuro': 'Offline download, notifications and light/dark mode',
    'Abrir la app': 'Open the app', 'Ver la app': 'See the app',
    '▶ Iniciar': '▶ Start', 'Prédica': 'Sermon', 'Mi canción': 'My song',
    'App del teléfono para manejar MeDios a distancia. Se vincula escaneando un código QR y permite iniciar el temporizador, cambiar de escena y mostrar mensajes en pantalla desde cualquier lugar con internet.':
      'Phone app to run MeDios remotely. It pairs by scanning a QR code and lets you start the timer, switch scenes and show on-screen messages from anywhere with internet.',
    'Conexión en tiempo real por WebSocket': 'Real-time connection over WebSocket',
    'Video «Ver cómo» para aprender a usarla': 'A “How to” video to learn how to use it',
    'Voz': 'Vocals', 'Bajo': 'Bass', 'Batería': 'Drums', '(Transcriptor)': '(Transcriber)', 'CORO': 'CHORUS',
    'App de escritorio que toma un audio, un video o un enlace de YouTube y saca el chart de acordes: tono, tempo, compás y acordes, dibujados como una hoja «lead sheet» escrita a mano.':
      'Desktop app that takes audio, a video or a YouTube link and produces the chord chart: key, tempo, time signature and chords, drawn as a handwritten lead sheet.',
    'Separa la canción en pistas (voz, bajo, batería, guitarra, piano…)': 'Splits the song into stems (vocals, bass, drums, guitar, piano…)',
    'Todo se corrige a mano y se exporta a PDF': 'Everything can be fixed by hand and exported to PDF',
    'Pensada para alabanza y para piano o guitarra solos': 'Made for worship and for solo piano or guitar',
    'Puntos': 'Score',
    'Juego móvil para Android e iOS con una sola base de código. Por ahora incluye un juego demo de tocar objetivos, con pruebas automáticas y vista previa en la web.':
      'Mobile game for Android and iOS with a single codebase. For now it includes a tap-the-target demo, with automated tests and a web preview.',
    'Cómo ha ido creciendo': 'How it has grown', 'Con qué trabajo': 'What I work with',
    'Actualizaciones automáticas': 'Automatic updates', 'Salidas a varias pantallas': 'Multi-screen outputs', 'Equipos de video': 'Video equipment',
    'Web y móvil': 'Web & mobile', 'Apps instalables (PWA)': 'Installable apps (PWA)', 'Diseño adaptable a teléfono y tableta': 'Responsive design for phone and tablet',
    'Nube': 'Cloud', 'Tiempo real con WebSocket': 'Real time with WebSocket',
    'Audio y música': 'Audio & music', 'Separación de pistas': 'Stem separation', 'Detección de acordes': 'Chord detection',
    'Detección de tono': 'Key detection', 'Transposición': 'Transposition',
    'Lo que dicen quienes las usan': 'What people who use them say',
    '¿Tienes una idea para una app?': 'Have an idea for an app?',
    'Escríbeme y la hacemos realidad.': "Write to me and let's make it real.",
    'Nombre': 'Name', 'Correo': 'Email', 'Mensaje': 'Message', 'Enviar mensaje': 'Send message',
    // atributos
    'Abrir menú': 'Open menu', 'Filtrar proyectos': 'Filter projects', 'Recorrido de la página': 'Page progress',
    'Captura de MeDios: salidas en vivo, escenas, fuentes y controles': 'MeDios screenshot: live outputs, scenes, sources and controls',
    'Pantalla de inicio de la app Listas de alabanza': 'Home screen of the Worship Lists app',
    'Hola, soy Selvin · Portafolio': "Hi, I'm Selvin · Portfolio",
  };
  const originales = new Map();     // nodo de texto -> texto original
  const attrsOriginales = new Map(); // elemento -> {atributo: valor}
  const ATRIBUTOS = ['aria-label', 'alt', 'title', 'placeholder'];

  function traducirTexto(t, ing) {
    if (!ing) return t;
    const clave = t.replace(/\s+/g, ' ').trim();
    if (!EN[clave]) return null;
    const ini = t.match(/^\s*/)[0], fin = t.match(/\s*$/)[0];
    return ini + EN[clave] + fin;
  }

  function aplicarIdioma(idioma) {
    const ing = idioma === 'en';
    raiz.lang = ing ? 'en' : 'es';
    const caminante = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement.closest('script, style, svg, .nombres') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    for (let n = caminante.nextNode(); n; n = caminante.nextNode()) {
      if (ing) {
        const base = originales.has(n) ? originales.get(n) : n.nodeValue;
        const nuevo = traducirTexto(base, true);
        if (nuevo !== null) { if (!originales.has(n)) originales.set(n, n.nodeValue); n.nodeValue = nuevo; }
      } else if (originales.has(n)) {
        n.nodeValue = originales.get(n);
      }
    }
    document.querySelectorAll(ATRIBUTOS.map((a) => `[${a}]`).join(',')).forEach((el) => {
      if (el.id === 'botonIdioma' || el.id === 'botonTema') return;
      ATRIBUTOS.forEach((a) => {
        if (!el.hasAttribute(a)) return;
        const guardados = attrsOriginales.get(el) || {};
        if (!(a in guardados)) guardados[a] = el.getAttribute(a);
        attrsOriginales.set(el, guardados);
        const v = ing ? EN[guardados[a]] : guardados[a];
        if (v) el.setAttribute(a, v);
      });
    });
    document.title = ing ? EN['Hola, soy Selvin · Portafolio'] : 'Hola, soy Selvin · Portafolio';
    const bi = document.getElementById('botonIdioma');
    if (bi) {
      bi.textContent = ing ? 'ES' : 'EN';
      bi.setAttribute('aria-label', ing ? 'Cambiar el idioma a español' : 'Change language to English');
      bi.title = ing ? 'Español' : 'English';
    }
    ponerTema(raiz.dataset.tema);
    pintarTrayectoria();
    pintarTestimonios();
    document.dispatchEvent(new CustomEvent('idioma', { detail: idioma }));
  }
  window.idiomaActual = () => (raiz.lang === 'en' ? 'en' : 'es');
  window.aplicarIdioma = aplicarIdioma;

  document.getElementById('botonIdioma')?.addEventListener('click', () => {
    const nuevo = window.idiomaActual() === 'en' ? 'es' : 'en';
    guardar('idioma', nuevo);
    aplicarIdioma(nuevo);
  });

  /* ---------------- Sobre mí: foto ---------------- */
  if (D.foto) {
    const marco = document.getElementById('foto');
    if (marco) marco.innerHTML = `<img src="${D.foto}" alt="Selvin Monroy">`;
  }

  /* ---------------- Trayectoria ---------------- */
  function pintarTrayectoria() {
    const ol = document.getElementById('lineaTiempo');
    if (!ol || !D.trayectoria) return;
    const ing = window.idiomaActual() === 'en';
    const ahora = { 'Ahora': 'Now', 'Antes de 2026': 'Before 2026', 'Dic': 'Dec' };
    ol.innerHTML = D.trayectoria.map((h, i) => {
      const t = h[ing ? 'en' : 'es'] || h.es;
      let fecha = h.fecha;
      if (ing) Object.keys(ahora).forEach((k) => { fecha = fecha.replace(k, ahora[k]); });
      return `<li class="hito" style="--i:${i}"><span class="hito-fecha">${fecha}</span>` +
        `<span class="hito-nudo" aria-hidden="true"></span><div class="hito-caja"><h3>${t.t}</h3><p>${t.d}</p></div></li>`;
    }).join('');
    if (!pintarTrayectoria.vigia) {
      pintarTrayectoria.vigia = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('visto'); pintarTrayectoria.vigia.unobserve(e.target); }
      }), { rootMargin: '0px 0px -10% 0px' });
    }
    ol.querySelectorAll('.hito').forEach((li) => {
      if (pintarTrayectoria.vistos) li.classList.add('visto');
      else pintarTrayectoria.vigia.observe(li);
    });
    ol.addEventListener('animationend', () => { pintarTrayectoria.vistos = true; }, { once: true });
  }

  /* ---------------- Testimonios ---------------- */
  function pintarTestimonios() {
    const lista = D.testimonios || [];
    const seccion = document.getElementById('testimonios');
    if (!seccion) return;
    seccion.hidden = lista.length === 0;
    document.getElementById('listaTestimonios').innerHTML = lista.map((t) =>
      `<figure class="testimonio"><blockquote>“${t.texto}”</blockquote><figcaption><strong>${t.nombre}</strong>${t.rol ? `<span>${t.rol}</span>` : ''}</figcaption></figure>`
    ).join('');
  }

  /* ---------------- Videos al pasar el ratón ---------------- */
  const conRaton = window.matchMedia('(hover: hover)').matches;
  document.querySelectorAll('.tarjeta[data-id]').forEach((t) => {
    const src = (D.videos || {})[t.dataset.id];
    if (!src) return;
    const media = t.querySelector('.tarjeta-media');
    const video = document.createElement('video');
    Object.assign(video, { muted: true, loop: true, playsInline: true, preload: 'none' });
    video.className = 'video-hover';
    video.src = src;
    media.appendChild(video);
    media.classList.add('con-video');
    const play = () => { video.play().then(() => media.classList.add('reproduciendo')).catch(() => {}); };
    const parar = () => { media.classList.remove('reproduciendo'); video.pause(); };
    if (conRaton) { t.addEventListener('mouseenter', play); t.addEventListener('mouseleave', parar); }
    else {
      // en el teléfono se reproduce cuando la tarjeta está en pantalla
      new IntersectionObserver((e) => (e[0].isIntersecting ? play() : parar()), { threshold: 0.6 }).observe(media);
    }
  });

  /* ---------------- Formulario de contacto ---------------- */
  const form = document.getElementById('formulario');
  const aviso = document.getElementById('avisoForm');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const ing = window.idiomaActual() === 'en';
    const datos = Object.fromEntries(new FormData(form));
    const correoOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo || '');
    if (!datos.nombre?.trim() || !correoOk || !datos.mensaje?.trim()) {
      aviso.textContent = ing ? 'Please fill in your name, a valid email and your message.' : 'Escribe tu nombre, un correo válido y tu mensaje.';
      aviso.className = 'aviso-form error';
      return;
    }
    const boton = form.querySelector('button');
    if (!D.formulario) {
      // Sin servicio configurado: abre el correo con el mensaje listo
      const asunto = encodeURIComponent((ing ? 'Message from your portfolio: ' : 'Mensaje desde tu portafolio: ') + datos.nombre);
      const cuerpo = encodeURIComponent(`${datos.mensaje}\n\n— ${datos.nombre} (${datos.correo})`);
      window.location.href = `mailto:${D.correo}?subject=${asunto}&body=${cuerpo}`;
      aviso.textContent = ing ? 'Your email app opened with the message ready to send.' : 'Se abrió tu correo con el mensaje listo para enviar.';
      aviso.className = 'aviso-form ok';
      return;
    }
    boton.disabled = true;
    aviso.textContent = ing ? 'Sending…' : 'Enviando…';
    aviso.className = 'aviso-form';
    try {
      const r = await fetch(D.formulario, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      if (!r.ok) throw new Error(r.status);
      form.reset();
      aviso.textContent = ing ? 'Thanks! I will reply soon.' : '¡Gracias! Te respondo pronto.';
      aviso.className = 'aviso-form ok';
    } catch (err) {
      aviso.textContent = ing ? 'It could not be sent. Try again or write to ' + D.correo : 'No se pudo enviar. Intenta de nuevo o escribe a ' + D.correo;
      aviso.className = 'aviso-form error';
    } finally {
      boton.disabled = false;
    }
  });

  /* ---------------- Contador de visitas (GoatCounter, sin cookies) ---------------- */
  if (D.contador && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.dataset.goatcounter = `https://${D.contador}.goatcounter.com/count`;
    document.body.appendChild(s);
  }

  /* ---------------- Inicio ---------------- */
  pintarTrayectoria();
  pintarTestimonios();
  if (leer('idioma') === 'en') aplicarIdioma('en');
})();
