// Detalles arácnidos: recorrido vertical con una araña que baja por su hilo,
// telarañas que se tejen solas y una telaraña que sale donde haces clic.
(function () {
  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Generador de telarañas en SVG ---------- */
  // cx, cy: centro; radio; desde/hasta: ángulos en grados (0 = derecha, 90 = abajo)
  function telarana({ ancho, alto, cx, cy, radio, desde = 0, hasta = 360, rayos = 10, anillos = 5, clase = '' }) {
    const completa = hasta - desde >= 360;
    const n = completa ? rayos : rayos + 1;
    const ang = [];
    for (let i = 0; i < n; i++) ang.push(((desde + (hasta - desde) * i / (completa ? rayos : rayos)) * Math.PI) / 180);
    const p = (a, r) => [(cx + Math.cos(a) * r).toFixed(1), (cy + Math.sin(a) * r).toFixed(1)];
    let d = '';
    ang.forEach((a) => { const [x, y] = p(a, radio); d += `<path class="hebra" pathLength="1" d="M${cx} ${cy}L${x} ${y}"/>`; });
    for (let k = 1; k <= anillos; k++) {
      const r = (radio * k) / (anillos + 0.4);
      let s = '';
      const total = completa ? n : n - 1;
      for (let i = 0; i < total; i++) {
        const a1 = ang[i], a2 = ang[(i + 1) % n];
        const [x1, y1] = p(a1, r), [x2, y2] = p(a2, r);
        const [qx, qy] = p((a1 + a2) / 2 + (completa && i === n - 1 ? Math.PI : 0), r * 0.86); // el hilo cuelga un poco
        s += (i === 0 ? `M${x1} ${y1}` : '') + `Q${qx} ${qy} ${x2} ${y2}`;
      }
      d += `<path class="hebra anillo" pathLength="1" style="--k:${k}" d="${s}"/>`;
    }
    return `<svg class="telarana ${clase}" fill="none" stroke="currentColor" viewBox="0 0 ${ancho} ${alto}" aria-hidden="true" focusable="false">${d}</svg>`;
  }

  /* ---------- La araña ---------- */
  const ARANA_SVG =
    '<svg viewBox="-20 -18 40 40" aria-hidden="true" focusable="false">' +
      '<g class="patas izq" fill="none">' +
        '<path d="M-4 -2 L-12 -9 L-15 -16"/><path d="M-5 1 L-14 -2 L-19 -6"/>' +
        '<path d="M-5 4 L-14 6 L-18 12"/><path d="M-4 6 L-10 12 L-12 19"/>' +
      '</g>' +
      '<g class="patas der" fill="none">' +
        '<path d="M4 -2 L12 -9 L15 -16"/><path d="M5 1 L14 -2 L19 -6"/>' +
        '<path d="M5 4 L14 6 L18 12"/><path d="M4 6 L10 12 L12 19"/>' +
      '</g>' +
      '<ellipse class="abdomen" cx="0" cy="-5" rx="6.5" ry="8"/>' +
      '<path class="marca" d="M0 -11 L2.5 -5 L0 1 L-2.5 -5Z"/>' +
      '<circle class="cabeza" cx="0" cy="6" r="4.6"/>' +
      '<ellipse class="ojo" cx="-1.8" cy="7" rx="1.3" ry="1.7"/><ellipse class="ojo" cx="1.8" cy="7" rx="1.3" ry="1.7"/>' +
    '</svg>';

  /* ---------- Recorrido vertical a la derecha ---------- */
  const FASES = [
    { id: 'inicio', nombre: 'Inicio' },
    { id: 'proyectos', nombre: 'Proyectos' },
    { id: 'trayectoria', nombre: 'Trayectoria' },
    { id: 'habilidades', nombre: 'Habilidades' },
    { id: 'contacto', nombre: 'Contacto' }
  ].filter((f) => document.getElementById(f.id));

  const nav = document.createElement('nav');
  nav.className = 'recorrido';
  nav.setAttribute('aria-label', 'Recorrido de la página');
  nav.innerHTML =
    '<div class="ancla">' + telarana({ ancho: 40, alto: 40, cx: 20, cy: 20, radio: 18, rayos: 8, anillos: 3 }) + '</div>' +
    // una sola línea: se curva como un hilo y se balancea al hacer scroll
    '<svg class="cuerda" aria-hidden="true" focusable="false"><path class="linea"/><path class="avance" pathLength="1"/></svg>' +
    FASES.map((f, i) =>
      `<a class="fase" href="#${f.id}" style="--i:${i}"><span class="etq">${f.nombre}</span><span class="nudo">${telarana({ ancho: 22, alto: 22, cx: 11, cy: 11, radio: 10, rayos: 6, anillos: 2 })}</span></a>`
    ).join('') +
    '<div class="arana" aria-hidden="true">' + ARANA_SVG + '</div>';
  document.body.appendChild(nav);

  const cuerda = nav.querySelector('.cuerda');
  const linea = nav.querySelector('.linea');
  const avanceEl = nav.querySelector('.avance');
  const arana = nav.querySelector('.arana');
  const fasesEl = Array.from(nav.querySelectorAll('.fase'));

  const X0 = 20, ARRIBA = 18, INICIO_FASES = 30;  // centro de la línea, punto de anclaje y primera fase (px)
  let alto = 0, ancho = 40;
  function medidas() {
    alto = nav.clientHeight;
    ancho = nav.clientWidth;
    X_CENTRO = ancho / 2;
    cuerda.setAttribute('width', ancho);
    cuerda.setAttribute('height', alto);
  }
  let X_CENTRO = X0;
  const yFase = (p) => INICIO_FASES + (FASES.length > 1 ? ((alto - INICIO_FASES) * p) / (FASES.length - 1) : 0);

  // Avance 0…(n-1): entre dos fases se reparte según cuánto falta para llegar a la sección siguiente
  function avance() {
    // Una fase se alcanza cuando su sección sube al 30 % de la pantalla; la primera, al estar arriba del todo
    const y = window.scrollY;
    const tops = FASES.map((f, i) => i === 0 ? 0 :
      Math.max(0, document.getElementById(f.id).getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3));
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) return FASES.length - 1;
    for (let i = tops.length - 1; i >= 0; i--) {
      if (y >= tops[i]) {
        if (i === tops.length - 1) return i;
        return i + Math.min(1, (y - tops[i]) / (tops[i + 1] - tops[i]));
      }
    }
    return 0;
  }

  // Balanceo: un resorte suave y amortiguado. Al subir o bajar el hilo va a la derecha y luego cambia a la izquierda;
  // el empujón entra poco a poco (no de golpe) y solo se curva el tramo donde va la araña.
  let curva = 0, velCurva = 0, empuje = 0;
  const RIGIDEZ = 11, FRENO = 1.7, FUERZA = 2.2, MAX_CURVA = 13, ZONA = 70;  // ZONA: alto del tramo que se curva (px)
  let yArana = 0;
  // desplazamiento horizontal del hilo a la altura y: máximo junto a la araña y nada lejos de ella
  const desvio = (y) => {
    const bulto = Math.exp(-(((y - yArana) / ZONA) ** 2));
    const extremos = Math.min(1, (y - ARRIBA) / 24) * Math.min(1, (alto - y) / 24);  // los extremos no se mueven
    return MAX_CURVA * Math.tanh(curva / MAX_CURVA) * bulto * Math.max(0, extremos);
  };

  let actual = 0, destino = 0, ultimaY = window.scrollY, ultimo = 0, quieta, andando = false;
  function animar(ahora) {
    const dt = Math.min(0.05, (ahora - (ultimo || ahora)) / 1000);
    ultimo = ahora;
    // la araña se acerca suavemente a su destino
    actual += (destino - actual) * (sinMovimiento ? 1 : Math.min(1, dt * 6));
    if (Math.abs(destino - actual) < 0.001) actual = destino;
    // resorte del balanceo, con el empujón repartido en el tiempo
    if (!sinMovimiento) {
      velCurva += (FUERZA * empuje - RIGIDEZ * curva - FRENO * velCurva) * dt;
      curva += velCurva * dt;
      empuje *= Math.exp(-dt * 5);
    }

    yArana = yFase(actual);
    // el hilo se dibuja punto a punto para que solo se doble cerca de la araña
    let d = '';
    for (let yy = ARRIBA; yy < alto; yy += 5) d += (d ? 'L' : 'M') + (X_CENTRO + desvio(yy)).toFixed(2) + ' ' + yy;
    d += `L${X_CENTRO} ${alto}`;
    linea.setAttribute('d', d);
    avanceEl.setAttribute('d', d);
    const frac = (yArana - ARRIBA) / (alto - ARRIBA);
    avanceEl.style.strokeDasharray = `${frac.toFixed(4)} 2`;

    // la araña cuelga del hilo y se inclina según la curva en su punto
    const pendiente = (desvio(yArana + 4) - desvio(yArana - 4)) / 8;
    arana.style.transform = `translate(${desvio(yArana).toFixed(2)}px, ${yArana.toFixed(1)}px) rotate(${(-Math.atan(pendiente) * 180 / Math.PI).toFixed(2)}deg)`;

    const activa = Math.round(actual);
    fasesEl.forEach((el, i) => {
      const yf = yFase(i);
      el.style.top = yf + 'px';
      el.style.transform = `translateX(${desvio(yf).toFixed(2)}px)`;
      el.classList.toggle('activa', i === activa);
      el.classList.toggle('pasada', i < actual + 0.02);
    });

    const enReposo = actual === destino && Math.abs(curva) < 0.02 && Math.abs(velCurva) < 0.02 && Math.abs(empuje) < 0.05;
    if (enReposo) { curva = 0; velCurva = 0; empuje = 0; andando = false; ultimo = 0; }
    else requestAnimationFrame(animar);
  }
  function arrancar() {
    if (!andando) { andando = true; requestAnimationFrame(animar); }
  }

  function alBajar() {
    destino = avance();
    const delta = window.scrollY - ultimaY;
    ultimaY = window.scrollY;
    // empujón suave según cuánto y hacia dónde se movió la página
    empuje = Math.min(60, empuje + Math.abs(delta) * 0.6);  // subir o bajar: siempre empieza a la derecha y se mece a la izquierda
    arana.classList.add('camina');
    arana.classList.toggle('sube', delta < 0);
    clearTimeout(quieta);
    quieta = setTimeout(() => arana.classList.remove('camina'), 260);
    arrancar();
  }

  medidas();
  destino = actual = avance();
  andando = true;
  animar(0);
  window.addEventListener('scroll', alBajar, { passive: true });
  window.addEventListener('resize', () => { medidas(); alBajar(); });
  requestAnimationFrame(() => nav.classList.add('lista'));

  /* ---------- Telaraña realista en la esquina de la portada, con una araña que camina por sus hilos ---------- */
  const hero = document.querySelector('.hero');
  if (hero) crearTelaPortada(hero);

  function crearTelaPortada(contenedor) {
    const NS = 'http://www.w3.org/2000/svg';
    const T = 360;                 // tamaño del lienzo (unidades del viewBox)
    const CX = T, CY = 0;          // el centro de la tela está en la esquina superior derecha
    let semilla = 11;              // azar con semilla: la tela sale igual cada vez
    const azar = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
    const entre = (a, b) => a + (b - a) * azar();
    const f = (n) => n.toFixed(1);

    // Radios irregulares, como una tela de verdad
    const RAYOS = 10;
    const rayos = [];
    for (let i = 0; i < RAYOS; i++) {
      const base = 92 + (86 * i) / (RAYOS - 1);
      rayos.push({ ang: ((base + entre(-3.5, 3.5)) * Math.PI) / 180, largo: entre(300, 352) });
    }
    // Hilo de captura: anillos con separación algo irregular en cada radio
    const ANILLOS = 11;
    const punto = {};              // punto[i][k] = {x, y}
    rayos.forEach((r, i) => {
      punto[i] = {};
      let radio = 30;
      for (let k = 1; k <= ANILLOS; k++) {
        radio += 24 + entre(-3, 4) + k * 0.6;
        if (radio > r.largo - 10) break;
        punto[i][k] = { x: CX + Math.cos(r.ang) * radio, y: CY + Math.sin(r.ang) * radio, r: radio };
      }
    });

    // Caminos (los que la araña puede recorrer) y dibujo
    const nodos = new Map();       // "i,k" -> lista de vecinos {clave, tramo, invertido}
    const unir = (a, b, tramo) => {
      if (!nodos.has(a)) nodos.set(a, []);
      if (!nodos.has(b)) nodos.set(b, []);
      nodos.get(a).push({ clave: b, tramo, invertido: false });
      nodos.get(b).push({ clave: a, tramo, invertido: true });
    };
    let dibujoRayos = '', dibujoEspiral = '', rocio = '';

    rayos.forEach((r, i) => {
      const fx = CX + Math.cos(r.ang) * r.largo, fy = CY + Math.sin(r.ang) * r.largo;
      dibujoRayos += `<path class="radio" pathLength="1" style="--i:${i}" stroke-width="${f(entre(0.9, 1.4))}" d="M${CX} ${CY}L${f(fx)} ${f(fy)}"/>`;
      const ks = Object.keys(punto[i]).map(Number);
      ks.forEach((k) => {
        if (punto[i][k + 1]) unir(`${i},${k}`, `${i},${k + 1}`, { tipo: 'recta', a: punto[i][k], b: punto[i][k + 1] });
      });
    });

    for (let k = 1; k <= ANILLOS; k++) {
      let d = '';
      for (let i = 0; i < RAYOS - 1; i++) {
        const a = punto[i][k], b = punto[i + 1][k];
        if (!a || !b) { d += ' '; continue; }
        if (azar() < 0.06) continue;                       // algún hilo roto
        // el hilo de captura cuelga un poco hacia afuera (por su peso)
        const am = (rayos[i].ang + rayos[i + 1].ang) / 2;
        const rm = ((a.r + b.r) / 2) * (1.035 + entre(0, 0.02));
        const c = { x: CX + Math.cos(am) * rm, y: CY + Math.sin(am) * rm };
        d += `M${f(a.x)} ${f(a.y)}Q${f(c.x)} ${f(c.y)} ${f(b.x)} ${f(b.y)}`;
        unir(`${i},${k}`, `${i + 1},${k}`, { tipo: 'curva', a, c, b });
        if (azar() < 0.22) {                                // gotitas de rocío
          const t = entre(0.25, 0.75);
          const x = (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * c.x + t * t * b.x;
          const y = (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * c.y + t * t * b.y;
          rocio += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(entre(1.1, 2.1))}" style="--d:${f(entre(0, 4))}s"/>`;
        }
      }
      if (d.trim()) dibujoEspiral += `<path class="espiral" pathLength="1" style="--k:${k}" d="${d}"/>`;
    }
    // un par de hilos sueltos que amarran la tela
    const sueltos =
      `<path class="radio suelto" pathLength="1" style="--i:2" d="M${T} ${f(entre(250, 300))}Q${f(entre(300, 330))} ${f(entre(200, 240))} ${f(punto[0][6] ? punto[0][6].x : 330)} ${f(punto[0][6] ? punto[0][6].y : 180)}"/>` +
      `<path class="radio suelto" pathLength="1" style="--i:5" d="M${f(entre(40, 80))} 0Q${f(entre(60, 90))} ${f(entre(30, 50))} ${f(punto[RAYOS - 1][5] ? punto[RAYOS - 1][5].x : 120)} ${f(punto[RAYOS - 1][5] ? punto[RAYOS - 1][5].y : 20)}"/>`;

    const hilos = dibujoRayos + sueltos + dibujoEspiral;
    const caja = document.createElement('div');
    caja.className = 'telarana-portada';
    caja.innerHTML =
      `<svg class="tela" fill="none" stroke="currentColor" viewBox="0 0 ${T} ${T}" aria-hidden="true" focusable="false">` +
        '<defs>' +
          '<filter id="tela-brillo" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="4"/></filter>' +
          '<filter id="arana-desenfoque" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur id="arana-desenfoque-g" stdDeviation="0 0"/></filter>' +
          '<radialGradient id="ar-abdomen" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#b3262f"/><stop offset=".55" stop-color="#6d1119"/><stop offset="1" stop-color="#1c0508"/></radialGradient>' +
          '<radialGradient id="ar-torax" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#36588f"/><stop offset=".6" stop-color="#16294b"/><stop offset="1" stop-color="#070d1a"/></radialGradient>' +
        '</defs>' +
        `<g class="seda-brillo" filter="url(#tela-brillo)">${hilos}</g>` +
        `<g class="seda">${hilos}</g>` +
        `<g class="rocio">${rocio}</g>` +
        '<g class="tejedora"></g>' +
      '</svg>';
    contenedor.prepend(caja);

    /* ----- La araña (vista desde arriba, la cabeza mira hacia +x) ----- */
    const tejedora = caja.querySelector('.tejedora');
    // Patas: punto de unión y 3 segmentos (fémur, tibia, tarso) hacia cada lado
    const PATAS = [
      { ax: 4.2, base: -38, tramo: [7.5, 8.5, 5.5] },
      { ax: 3.0, base: -78, tramo: [6.5, 7.5, 4.5] },
      { ax: 1.6, base: -112, tramo: [6.5, 7.5, 5] },
      { ax: 0.2, base: -148, tramo: [7.5, 9, 6] }
    ];
    let svgPatas = '';
    const patas = [];
    [-1, 1].forEach((lado) => {
      PATAS.forEach((p, n) => {
        const id = patas.length;
        svgPatas += `<g class="pata" data-id="${id}"><path class="pata-gruesa"/><path class="pata-fina"/></g>`;
        // grupo de marcha alterna (L1 R2 L3 R4 frente a R1 L2 R3 L4)
        patas.push({ lado, ...p, grupo: (n + (lado > 0 ? 1 : 0)) % 2 });
      });
    });
    tejedora.innerHTML =
      '<g class="cuerpo-arana" filter="url(#arana-desenfoque)">' +
        `<g class="patas" fill="none">${svgPatas}</g>` +
        '<ellipse class="abdomen" cx="-7.5" cy="0" rx="8.2" ry="6"/>' +
        '<path class="dibujo-abdomen" d="M-13 0 L-10.5 -1.8 L-8 0 L-5.5 -1.8 L-3 0 M-13 0 L-10.5 1.8 L-8 0 L-5.5 1.8 L-3 0"/>' +
        '<ellipse class="torax" cx="2.6" cy="0" rx="4.6" ry="3.8"/>' +
        '<path class="quelicero" d="M6.6 -1.3 q2.2 -.3 2.6 -1.6 M6.6 1.3 q2.2 .3 2.6 1.6"/>' +
        '<circle class="ojo" cx="6" cy="-1" r=".75"/><circle class="ojo" cx="6" cy="1" r=".75"/>' +
        '<circle class="ojo chico" cx="5.1" cy="-2" r=".45"/><circle class="ojo chico" cx="5.1" cy="2" r=".45"/>' +
      '</g>';
    const elPatas = Array.from(tejedora.querySelectorAll('.pata'));
    const desenfoque = caja.querySelector('#arana-desenfoque-g');

    // Dibuja cada pata con su ángulo de marcha (fase en radianes)
    function moverPatas(fase, andando) {
      patas.forEach((p, i) => {
        const osc = andando ? Math.sin(fase + (p.grupo ? Math.PI : 0)) : 0;
        const alzar = andando ? Math.max(0, Math.cos(fase + (p.grupo ? Math.PI : 0))) : 0;
        const a0 = ((p.base + osc * 14) * Math.PI) / 180;
        const x0 = p.ax, y0 = 1.2 * p.lado;
        // fémur sale hacia arriba/afuera, tibia y tarso doblan hacia el suelo
        const a1 = a0, a2 = a0 + (p.base > -90 ? 0.55 : -0.55) * (1 - alzar * 0.3), a3 = a2 + (p.base > -90 ? 0.35 : -0.35);
        const pnt = (x, y, a, l) => [x + Math.cos(a) * l, y + Math.sin(a) * l * p.lado * -1];
        const [x1, y1] = pnt(x0, y0, a1, p.tramo[0]);
        const [x2, y2] = pnt(x1, y1, a2, p.tramo[1]);
        const [x3, y3] = pnt(x2, y2, a3, p.tramo[2]);
        const g = elPatas[i];
        g.children[0].setAttribute('d', `M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}`);
        g.children[1].setAttribute('d', `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}L${f(x3)} ${f(y3)}`);
      });
    }

    // Posición y dirección sobre un tramo (recto o curvo), t de 0 a 1
    function sobreTramo(tr, t) {
      if (tr.tipo === 'recta') {
        return { x: tr.a.x + (tr.b.x - tr.a.x) * t, y: tr.a.y + (tr.b.y - tr.a.y) * t, ang: Math.atan2(tr.b.y - tr.a.y, tr.b.x - tr.a.x) };
      }
      const u = 1 - t;
      const x = u * u * tr.a.x + 2 * u * t * tr.c.x + t * t * tr.b.x;
      const y = u * u * tr.a.y + 2 * u * t * tr.c.y + t * t * tr.b.y;
      const dx = 2 * u * (tr.c.x - tr.a.x) + 2 * t * (tr.b.x - tr.c.x);
      const dy = 2 * u * (tr.c.y - tr.a.y) + 2 * t * (tr.b.y - tr.c.y);
      return { x, y, ang: Math.atan2(dy, dx) };
    }
    const largoTramo = (tr) => {
      let l = 0, p0 = sobreTramo(tr, 0);
      for (let s = 1; s <= 12; s++) { const p1 = sobreTramo(tr, s / 12); l += Math.hypot(p1.x - p0.x, p1.y - p0.y); p0 = p1; }
      return l;
    };

    // Estado de la caminata
    const claves = Array.from(nodos.keys()).filter((c) => +c.split(',')[1] >= 3);
    let nodo = claves[Math.floor(claves.length / 2)];
    let previo = null, tramo = null, invertido = false, t = 0, largo = 1;
    let pausa = 900, fase = 0, angulo = 0, x = 0, y = 0, ultimo = 0, visible = true;
    const VELOCIDAD = 46;                                // unidades por segundo

    // Si el cursor se acerca, la araña se asusta: corre más rápido y se aleja de él
    const svgTela = caja.querySelector('svg');
    let raton = null, ultimoGiro = 0;
    const RADIO_MIEDO = 95;
    document.addEventListener('pointermove', (e) => {
      const m = svgTela.getScreenCTM();
      if (!m) return;
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
      raton = { x: p.x, y: p.y };
    }, { passive: true });
    document.addEventListener('pointerleave', () => { raton = null; });
    const distRaton = (px, py) => (raton ? Math.hypot(px - raton.x, py - raton.y) : Infinity);
    const asustada = () => distRaton(x, y) < RADIO_MIEDO;
    const finDe = (v) => (v.invertido ? v.tramo.a : v.tramo.b);

    function elegirTramo() {
      const opciones = nodos.get(nodo).filter((v) => v.clave !== previo && +v.clave.split(',')[1] >= 2);
      const lista = opciones.length ? opciones : nodos.get(nodo);
      let v = lista[Math.floor(azar() * lista.length)];
      if (asustada()) {
        // toma el hilo que más la aleja del cursor
        v = nodos.get(nodo).filter((o) => +o.clave.split(',')[1] >= 2)
          .reduce((mejor, o) => (distRaton(finDe(o).x, finDe(o).y) > distRaton(finDe(mejor).x, finDe(mejor).y) ? o : mejor), v);
      }
      previo = nodo; nodo = v.clave; tramo = v.tramo; invertido = v.invertido; t = 0; largo = largoTramo(tramo);
    }

    function ubicar(andando, velocidad) {
      const p = sobreTramo(tramo, invertido ? 1 - t : t);
      x = p.x; y = p.y;
      const objetivo = p.ang + (invertido ? Math.PI : 0);
      // gira con suavidad hacia donde camina
      let dif = Math.atan2(Math.sin(objetivo - angulo), Math.cos(objetivo - angulo));
      angulo += dif * 0.25;
      tejedora.setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(${f((angulo * 180) / Math.PI)}) scale(1.15)`);
      // desenfoque de movimiento: solo en la dirección en que avanza
      desenfoque.setAttribute('stdDeviation', `${f(andando ? 1.4 + velocidad * 0.06 : 0.7)} ${f(andando ? 0.6 : 0.7)}`);
      moverPatas(fase, andando);
    }

    function paso(ahora) {
      const dt = Math.min(0.05, (ahora - (ultimo || ahora)) / 1000);
      ultimo = ahora;
      if (!visible) return requestAnimationFrame(paso);
      const miedo = asustada();
      if (miedo) {
        pausa = 0;
        // si va hacia el cursor, se da la vuelta en el mismo hilo
        const fin = invertido ? tramo.a : tramo.b;
        if (ahora - ultimoGiro > 500 && distRaton(fin.x, fin.y) < distRaton(x, y)) {
          invertido = !invertido; t = 1 - t; [nodo, previo] = [previo, nodo]; ultimoGiro = ahora;
        }
      }
      if (pausa > 0) {
        pausa -= dt * 1000;
        ubicar(false, 0);
      } else {
        // acelera al arrancar y frena al llegar, como una araña de verdad
        const suave = Math.sin(Math.PI * Math.min(1, Math.max(0.08, t)));
        const v = VELOCIDAD * (miedo ? 2.6 : 1) * (0.45 + 0.75 * suave);
        t += (v * dt) / largo;
        fase += v * dt * 0.55;
        if (t >= 1) {
          t = 1; ubicar(true, v);
          if (!miedo && azar() < 0.35) pausa = entre(350, 1600);  // se detiene a ratos
          elegirTramo();
        } else {
          ubicar(true, v);
        }
      }
      requestAnimationFrame(paso);
    }

    elegirTramo();
    ubicar(false, 0);
    if (!sinMovimiento) {
      // solo camina cuando la portada está a la vista
      new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(caja);
      setTimeout(() => { caja.classList.add('con-arana'); requestAnimationFrame(paso); }, 2300);
    } else {
      caja.classList.add('con-arana');
    }
  }

  /* ---------- Esquina de telaraña en las tarjetas (aparece al pasar el ratón) ---------- */
  document.querySelectorAll('.tarjeta').forEach((t) => {
    const w = document.createElement('div');
    w.className = 'telarana-tarjeta';
    w.innerHTML = telarana({ ancho: 90, alto: 90, cx: 90, cy: 0, radio: 84, desde: 90, hasta: 180, rayos: 4, anillos: 4 });
    t.appendChild(w);
  });

  /* ---------- Clic: sale una telaraña donde tocas ---------- */
  if (!sinMovimiento) {
    document.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      if (e.target.closest('input, textarea, select')) return;
      // el hilo sale del borde de arriba de la pantalla, un poco inclinado
      const x0 = e.pageX + (e.clientX < innerWidth / 2 ? 1 : -1) * Math.min(160, e.clientY * 0.35);
      const y0 = window.scrollY;
      const largo = Math.hypot(e.pageX - x0, e.pageY - y0);
      const hilo = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      hilo.setAttribute('class', 'lanzado');
      hilo.setAttribute('width', document.documentElement.scrollWidth);
      hilo.setAttribute('height', e.pageY + 10);
      hilo.innerHTML = `<line x1="${x0}" y1="${y0}" x2="${e.pageX}" y2="${e.pageY}"/>`;
      const linea = hilo.firstChild;
      document.body.appendChild(hilo);
      const viaje = Math.min(260, 120 + largo * 0.15);
      linea.animate([{ strokeDasharray: `0 ${largo}` }, { strokeDasharray: `${largo} 0` }],
        { duration: viaje, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'forwards' });
      setTimeout(() => {
        const s = document.createElement('div');
        s.className = 'disparo';
        s.style.left = e.pageX + 'px';
        s.style.top = e.pageY + 'px';
        s.innerHTML = telarana({ ancho: 80, alto: 80, cx: 40, cy: 40, radio: 36, rayos: 9, anillos: 3 });
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 3500);
        // el hilo se recoge cuando la telaraña empieza a despegarse
        setTimeout(() => {
          linea.animate([{ strokeDasharray: `${largo} 0`, strokeDashoffset: 0 }, { strokeDasharray: `${largo} ${largo}`, strokeDashoffset: largo }],
            { duration: 420, easing: 'ease-in', fill: 'forwards' });
          setTimeout(() => hilo.remove(), 450);
        }, 1700);
      }, viaje);
    });
  }
})();
