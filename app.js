// Portafolio: la página se "construye" con varios cursores, menú móvil, filtros y contadores.
(function () {
  const barra = document.querySelector('.barra');
  const menu = document.getElementById('menu');
  const botonMenu = document.getElementById('botonMenu');

  /* ---------- Menú en el teléfono ---------- */
  botonMenu.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    botonMenu.setAttribute('aria-expanded', String(abierto));
    botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  });
  menu.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      menu.classList.remove('abierto');
      botonMenu.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- Borde de la barra al bajar ---------- */
  const marcarBarra = () => barra.classList.toggle('con-borde', window.scrollY > 10);
  window.addEventListener('scroll', marcarBarra, { passive: true });
  marcarBarra();

  /* ---------- Contadores ---------- */
  function contar(el) {
    const meta = Number(el.dataset.contar);
    let n = 0;
    const paso = () => {
      n += 1;
      el.textContent = n;
      if (n < meta) setTimeout(paso, 140);
    };
    paso();
  }

  /* ---------- Construcción con cursores ---------- */
  // Las piezas que los cursores "dibujan", en el orden del documento.
  const SELECTOR = [
    '.barra',
    '.hero .saludo', '.hero .etiqueta', '.hero h1', '.intro', '.hero .hero-botones .btn', '.cifras li',
    '.foto-marco',
    '.titulo-seccion .etiqueta', '.titulo-seccion h2', '.filtros',
    '.tarjeta', '.tarjeta-media', '.tarjeta-cabeza', '.tarjeta-cuerpo > p', '.puntos', '.tecnologias', '.enlace', '.detalle',
    '.bloque',
    '.contacto-caja', '.contacto-caja > .etiqueta', '.contacto-caja > h2', '.contacto-caja > p:not(.etiqueta)', '.formulario', '.redes', '.cv-enlace',
    '.pie'
  ].join(',');

  const EQUIPO = [
    { nombre: 'HTML', color: '#ff7a59' },
    { nombre: 'CSS', color: '#2f8cff' },
    { nombre: 'JS', color: '#f7c948' },
    { nombre: 'Diseño', color: '#22d3c5' },
    { nombre: 'Imágenes', color: '#ff5fa2' },
    { nombre: 'Animación', color: '#a78bfa' },
    { nombre: 'Textos', color: '#3ddc84' }
  ];

  const piezas = Array.from(document.querySelectorAll(SELECTOR));
  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function terminarPieza(el) {
    if (el.classList.contains('construido')) return;
    el.classList.add('construido');
    el.querySelectorAll('[data-contar]').forEach(contar);
    if (el.matches('[data-contar]')) contar(el);
    if (el.classList.contains('saludo')) animarNombres();
  }
  /* ---------- «Hola, soy …»: nombres de los proyectos ---------- */
  // Cada inicial cae desde arriba, el nombre se despliega hacia la derecha, se recoge
  // y la inicial se cae para dar paso a la siguiente. En MeDios la M se queda:
  // de ella sale «Monroy» y luego «Selvin» aparece desde atrás.
  async function animarNombres() {
    const cont = document.getElementById('nombres');
    if (!cont || cont.dataset.animado || sinMovimiento) return;
    cont.dataset.animado = '1';

    const PROYECTOS = ['LikeYou', 'Control', 'LiveSheets', 'Alabanza', 'MeDios'];
    const ESPERA = 650;          // tiempo que se queda cada nombre completo (ms)
    const PASO_ABRIR = 34;       // retraso entre letras al desplegar (ms)
    const PASO_CERRAR = 22;      // retraso entre letras al recoger (ms)
    const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
    if (document.fonts && document.fonts.ready) await document.fonts.ready;

    cont.innerHTML =
      '<span class="n-selvin" aria-hidden="true"><span class="n-ini">S</span>elvin&nbsp;</span>' +
      '<span class="n-palabra" aria-hidden="true"><span class="n-inicial"></span><span class="n-resto"></span></span>';
    const inicial = cont.querySelector('.n-inicial');
    const resto = cont.querySelector('.n-resto');
    const selvin = cont.querySelector('.n-selvin');

    function medir(el) {
      el.classList.add('medir');
      el.style.setProperty('--w', el.getBoundingClientRect().width + 'px');
      el.classList.remove('medir');
    }

    // La inicial actual cae hacia abajo y la nueva entra desde arriba con un pequeño rebote.
    // Se espera con temporizadores (no con .finished) para que nunca se quede trabada.
    async function cambiarInicial(letra) {
      if (inicial.textContent === letra) return;
      if (inicial.textContent) {
        inicial.animate(
          [{ transform: 'none', opacity: 1 }, { transform: 'translateY(70%) rotate(10deg)', opacity: 0 }],
          { duration: 190, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'forwards' }
        );
        await esperar(190);
      }
      inicial.getAnimations().forEach((a) => a.cancel());
      inicial.textContent = letra;
      inicial.animate(
        [
          { transform: 'translateY(-90%)', opacity: 0 },
          { transform: 'translateY(8%)', opacity: 1, offset: 0.7 },
          { transform: 'none', opacity: 1 }
        ],
        { duration: 300, easing: 'cubic-bezier(.3,.7,.4,1)' }
      );
      await esperar(260);
    }

    async function desplegar(palabra) {
      resto.innerHTML = '';
      const letras = Array.from(palabra.slice(1)).map((c) => {
        const s = document.createElement('span');
        s.className = 'n-letra';
        s.textContent = c;
        resto.appendChild(s);
        medir(s);
        return s;
      });
      letras.forEach((s, i) => setTimeout(() => s.classList.add('on'), i * PASO_ABRIR));
      await esperar(letras.length * PASO_ABRIR + 220);
      // Ya abiertas, se dejan sin recorte para que ninguna letra quede cortada
      letras.forEach((s) => s.classList.add('suelta'));
      return letras;
    }

    async function recoger(letras) {
      letras.forEach((s) => s.classList.remove('suelta'));
      letras.slice().reverse().forEach((s, i) => setTimeout(() => s.classList.remove('on'), i * PASO_CERRAR));
      await esperar(letras.length * PASO_CERRAR + 200);
    }

    for (const nombre of PROYECTOS) {
      await cambiarInicial(nombre[0]);
      const letras = await desplegar(nombre);
      await esperar(nombre === 'MeDios' ? ESPERA + 300 : ESPERA);
      await recoger(letras);
    }

    // La M de MeDios se queda y de ella sale «Monroy»
    await desplegar('Monroy');
    await esperar(250);

    // «Selvin» aparece desde atrás de Monroy: todo se mueve con transform y clip-path
    // (sin cambiar el tamaño de la línea en cada cuadro), así el movimiento es fluido.
    selvin.style.display = 'inline-block';
    const ancho = selvin.getBoundingClientRect().width;
    const curva = 'cubic-bezier(.65,0,.25,1)';
    cont.animate(
      [{ transform: 'translateX(' + -ancho + 'px)' }, { transform: 'none' }],
      { duration: 1100, easing: curva }
    );
    selvin.animate(
      [{ clipPath: 'inset(-20% -2% -20% 100%)', opacity: 0.3 }, { clipPath: 'inset(-20% -2% -20% 0)', opacity: 1 }],
      { duration: 1100, easing: curva }
    );
  }

  if (sinMovimiento || !('IntersectionObserver' in window)) {
    piezas.forEach((el) => { el.classList.add('por-construir'); terminarPieza(el); });
    activarFiltros();
    return;
  }

  piezas.forEach((el) => el.classList.add('por-construir'));
  document.documentElement.classList.add('construyendo');

  // Capa donde viven los cursores y los marcos (coordenadas de la página).
  const obra = document.createElement('div');
  obra.className = 'obra';
  obra.setAttribute('aria-hidden', 'true');
  document.body.appendChild(obra);

  const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
  const LENTO_PORTADA = 1.5; // ritmo de la portada: 1 = pausado; el resto va a 0.6 cuando hay mucho pendiente (más alto = más lento)
  const pendientes = new Set(piezas);   // aún sin construir
  const cola = [];                       // visibles, esperando cursor
  const enCurso = new Set();

  // Nombre de la etiqueta que se muestra sobre el marco: <h1>, <img>, <article.tarjeta>…
  function etiquetaDe(el) {
    if (el.classList.contains('tarjeta-media') && el.querySelector('img')) return '<img>';
    const tag = el.tagName.toLowerCase();
    const clase = el.classList[0] && !['revelar', 'por-construir'].includes(el.classList[0]) ? '.' + el.classList[0] : '';
    return '<' + tag + (['h1', 'h2', 'h3', 'p', 'a', 'li'].includes(tag) ? '' : clase) + '>';
  }

  // Una pieza puede construirse cuando ninguno de sus contenedores sigue pendiente.
  function lista(el) {
    for (const otro of pendientes) {
      if (otro !== el && otro.contains(el)) return false;
    }
    return true;
  }

  function rectDe(el) {
    const r = el.getBoundingClientRect();
    const fija = getComputedStyle(el).position === 'fixed';
    return {
      x: r.left + (fija ? 0 : window.scrollX) + (fija ? window.scrollX : 0),
      y: r.top + window.scrollY,
      w: r.width,
      h: r.height
    };
  }

  // Crear los cursores
  const cursores = EQUIPO.map((m, i) => {
    const c = document.createElement('div');
    c.className = 'cursor descansa';
    c.style.setProperty('--c', m.color);
    c.innerHTML =
      '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 2.5 20 11l-7 1.8L9.6 20z" fill="var(--c)" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>' +
      '<span>' + m.nombre + '</span>';
    obra.appendChild(c);
    const cur = { el: c, ocupado: false, x: 0, y: 0, color: m.color, timerDescanso: null };
    // Salen desde distintos puntos de la pantalla
    const px = [0.15, 0.85, 0.3, 0.7, 0.5, 0.05, 0.95][i] * window.innerWidth;
    const py = window.scrollY + [0.9, 0.85, 0.15, 0.2, 0.95, 0.5, 0.5][i] * window.innerHeight;
    mover(cur, px, py, 0);
    return cur;
  });

  function mover(cur, x, y, ms) {
    // Que el cursor no se salga de la pantalla visible
    const maxX = window.scrollX + document.documentElement.clientWidth - 110;
    const minY = window.scrollY + 8;
    const maxY = window.scrollY + window.innerHeight - 40;
    cur.x = Math.max(4, Math.min(x, maxX));
    cur.y = Math.max(minY, Math.min(y, maxY));
    cur.el.style.transitionDuration = ms + 'ms';
    cur.el.style.transform = 'translate(' + cur.x + 'px,' + cur.y + 'px)';
  }

  async function construir(cur, el) {
    cur.ocupado = true;
    clearTimeout(cur.timerDescanso);
    cur.el.classList.remove('descansa');

    // La portada (lo primero que se ve al entrar) se construye más despacio; lo demás, a la velocidad normal
    const portada = !!el.closest('.hero, .barra');
    const rapido = portada ? LENTO_PORTADA : (cola.length > 10 ? 0.6 : 1);   // si hay mucho pendiente, se apuran
    const tMover = Math.round(280 * rapido);
    const tDibujar = Math.round(320 * rapido);

    let r = rectDe(el);
    const fuera = r.y + r.h < window.scrollY || r.y > window.scrollY + window.innerHeight;
    if (r.w < 1 || r.h < 1 || fuera) { // pieza oculta (filtrada) o que ya quedó fuera de la pantalla
      cur.ocupado = false;
      terminar(el);
      return;
    }

    // 1. Ir a la esquina superior izquierda
    mover(cur, r.x - 4, r.y - 4, tMover);
    await dormir(tMover);

    // 2. Arrastrar el marco hasta la esquina inferior derecha
    r = rectDe(el);
    const marco = document.createElement('div');
    marco.className = 'marco';
    marco.style.setProperty('--c', cur.color);
    marco.style.left = r.x + 'px';
    marco.style.top = r.y + 'px';
    marco.innerHTML = '<b>' + etiquetaDe(el) + '</b>';
    obra.appendChild(marco);
    cur.el.classList.add('clic');
    marco.getBoundingClientRect(); // aplicar el tamaño 0 antes de animar
    marco.style.transitionDuration = tDibujar + 'ms';
    marco.style.width = r.w + 'px';
    marco.style.height = r.h + 'px';
    mover(cur, r.x + r.w, r.y + r.h, tDibujar);
    await dormir(tDibujar);
    cur.el.classList.remove('clic');

    // 3. Aparece la pieza real y el marco se desvanece
    terminar(el);
    marco.classList.add('listo');
    setTimeout(() => marco.remove(), 600);
    await dormir(Math.round(60 * rapido));

    cur.ocupado = false;
    cur.timerDescanso = setTimeout(() => cur.el.classList.add('descansa'), 1400);
    repartir();
  }

  function terminar(el) {
    pendientes.delete(el);
    enCurso.delete(el);
    terminarPieza(el);
    if (pendientes.size === 0) finalizar();
    repartir();
  }

  // Cascada: cada pieza empieza un momento después de la anterior, en el orden de la página,
  // para que se note cómo avanza la construcción en lugar de arrancar todas a la vez.
  const CASCADA_PORTADA = 280;   // ms entre una pieza y la siguiente en la portada
  const CASCADA_RESTO = 95;      // ms entre piezas en las demás secciones (cascada, pero a la velocidad de siempre)
  let proximoInicio = 0, esperaCascada = null;

  // Dar trabajo a un cursor libre, de uno en uno
  function repartir() {
    const libre = cursores.find((c) => !c.ocupado);
    if (!libre) return;
    const i = cola.findIndex((el) => !enCurso.has(el) && lista(el));
    if (i === -1) return;
    const ahora = performance.now();
    if (ahora < proximoInicio) {
      if (!esperaCascada) esperaCascada = setTimeout(() => { esperaCascada = null; repartir(); }, proximoInicio - ahora);
      return;
    }
    const el = cola.splice(i, 1)[0];
    enCurso.add(el);
    // las piezas ocultas o que ya quedaron fuera de pantalla se arman al instante y no esperan turno
    const r = rectDe(el);
    const visible = r.w >= 1 && r.h >= 1 && r.y + r.h >= window.scrollY && r.y <= window.scrollY + window.innerHeight;
    if (visible) proximoInicio = ahora + (el.closest('.hero, .barra') ? CASCADA_PORTADA : CASCADA_RESTO);
    construir(libre, el);
    repartir();
  }

  const vigia = new IntersectionObserver((entradas) => {
    entradas.forEach((ent) => {
      if (!ent.isIntersecting) return;
      vigia.unobserve(ent.target);
      if (pendientes.has(ent.target) && !cola.includes(ent.target)) cola.push(ent.target);
    });
    // Mantener el orden del documento
    cola.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    repartir();
  }, { rootMargin: '0px 0px -8% 0px' });
  piezas.forEach((el) => vigia.observe(el));

  function finalizar() {
    vigia.disconnect();
    document.documentElement.classList.remove('construyendo');
    setTimeout(() => {
      cursores.forEach((c) => c.el.classList.add('descansa'));
      setTimeout(() => obra.remove(), 800);
    }, 1200);
  }

  activarFiltros();

  /* ---------- Filtros de proyectos ---------- */
  function activarFiltros() {
    const chips = document.querySelectorAll('.chip');
    const tarjetas = document.querySelectorAll('.tarjeta');
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.toggle('activo', c === chip));
        const filtro = chip.dataset.filtro;
        tarjetas.forEach((t) => {
          const mostrar = filtro === 'todos' || t.dataset.cat.split(' ').includes(filtro);
          t.classList.toggle('oculta', !mostrar);
        });
      });
    });
  }

  document.getElementById('anio').textContent = new Date().getFullYear();
})();
