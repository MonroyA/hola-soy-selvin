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
    '.hero .saludo', '.hero .etiqueta', '.hero h1', '.intro', '.hero > .hero-botones .btn', '.cifras li',
    '.titulo-seccion .etiqueta', '.titulo-seccion h2', '.filtros',
    '.tarjeta', '.tarjeta-media', '.tarjeta-cabeza', '.tarjeta-cuerpo > p', '.puntos', '.tecnologias', '.enlace',
    '.bloque',
    '.contacto-caja', '.contacto-caja > .etiqueta', '.contacto-caja > h2', '.contacto-caja > p:not(.etiqueta)', '.contacto-caja .btn',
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

    const rapido = cola.length > 10 ? 0.6 : 1;   // si hay mucho pendiente, se apuran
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

  // Dar trabajo a cada cursor libre
  function repartir() {
    for (const cur of cursores) {
      if (cur.ocupado) continue;
      const i = cola.findIndex((el) => !enCurso.has(el) && lista(el));
      if (i === -1) return;
      const el = cola.splice(i, 1)[0];
      enCurso.add(el);
      construir(cur, el);
    }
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
    saltar.classList.add('oculto');
    setTimeout(() => {
      cursores.forEach((c) => c.el.classList.add('descansa'));
      setTimeout(() => obra.remove(), 800);
    }, 1200);
  }

  // Botón para saltar la animación
  const saltar = document.createElement('button');
  saltar.className = 'saltar';
  saltar.type = 'button';
  saltar.textContent = 'Saltar animación';
  saltar.addEventListener('click', () => {
    cola.length = 0;
    Array.from(pendientes).forEach((el) => { pendientes.delete(el); terminarPieza(el); });
    obra.querySelectorAll('.marco').forEach((m) => m.remove());
    finalizar();
  });
  document.body.appendChild(saltar);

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
