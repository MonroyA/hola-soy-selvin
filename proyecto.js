// Página de detalle: toma la tarjeta del proyecto desde index.html (así no se repite nada)
// y le suma el problema, la solución y cómo se hizo desde datos.js.
(function () {
  const D = window.PORTAFOLIO || {};
  const ORDEN = ['medios', 'listas', 'control', 'livesheets', 'likeyou'];
  const id = new URLSearchParams(location.search).get('p');
  const caja = document.getElementById('detalle');
  const TEXTOS = {
    es: { problema: 'El problema', solucion: 'La solución', como: 'Cómo lo hice', otros: 'Otros proyectos', noExiste: 'No encontré ese proyecto.', volver: 'Volver a proyectos', anterior: 'Anterior', siguiente: 'Siguiente', video: 'Así se ve en uso' },
    en: { problema: 'The problem', solucion: 'The solution', como: 'How I built it', otros: 'Other projects', noExiste: "I couldn't find that project.", volver: 'Back to projects', anterior: 'Previous', siguiente: 'Next', video: 'How it looks in use' },
  };
  let tarjeta = null, nombres = {};

  function pintarExtra() {
    const extra = document.getElementById('extra');
    if (!extra) return;
    const ing = window.idiomaActual && window.idiomaActual() === 'en';
    const T = TEXTOS[ing ? 'en' : 'es'];
    const info = ((D.proyectos || {})[id] || {})[ing ? 'en' : 'es'];
    const video = (D.videos || {})[id];
    const i = ORDEN.indexOf(id);
    const ant = ORDEN[(i - 1 + ORDEN.length) % ORDEN.length], sig = ORDEN[(i + 1) % ORDEN.length];
    const nombre = (p) => (ing && p === 'listas' ? 'Worship Lists' : nombres[p] || p);
    extra.innerHTML =
      (info ? `<div class="historia">
        <div class="bloque"><h2>${T.problema}</h2><p>${info.problema}</p></div>
        <div class="bloque"><h2>${T.solucion}</h2><p>${info.solucion}</p></div>
        <div class="bloque"><h2>${T.como}</h2><ul class="puntos">${info.como.map((c) => `<li>${c}</li>`).join('')}</ul></div>
      </div>` : '') +
      (video ? `<h2 class="sub">${T.video}</h2><video class="video-detalle" src="${video}" controls muted playsinline preload="metadata"></video>` : '') +
      `<nav class="vecinos" aria-label="${T.otros}">
        <a href="proyecto.html?p=${ant}"><small>← ${T.anterior}</small><strong>${nombre(ant)}</strong></a>
        <a href="proyecto.html?p=${sig}"><small>${T.siguiente} →</small><strong>${nombre(sig)}</strong></a>
      </nav>`;
    const volver = document.getElementById('volver');
    if (volver) volver.textContent = '← ' + T.volver;
  }

  fetch('index.html').then((r) => r.text()).then((html) => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    ORDEN.forEach((p) => { const h = doc.querySelector(`#p-${p} h3`); if (h) nombres[p] = h.firstChild.textContent.trim(); });
    tarjeta = doc.getElementById('p-' + id);
    if (!tarjeta) {
      caja.innerHTML = `<p class="cargando">${TEXTOS.es.noExiste} <a href="index.html#proyectos">${TEXTOS.es.volver}</a></p>`;
      return;
    }
    tarjeta.querySelector('.detalle')?.remove();
    const media = tarjeta.querySelector('.tarjeta-media');
    const cuerpo = tarjeta.querySelector('.tarjeta-cuerpo');
    const titulo = tarjeta.querySelector('h3');
    const h1 = document.createElement('h1');
    h1.innerHTML = titulo.innerHTML;
    titulo.replaceWith(h1);
    caja.innerHTML = '';
    const cabeza = document.createElement('section');
    cabeza.className = 'detalle-cabeza';
    cabeza.append(cuerpo, media);
    caja.append(cabeza);
    const extra = document.createElement('section');
    extra.id = 'extra';
    caja.append(extra);
    document.title = `${nombres[id]} · Selvin Monroy`;
    pintarExtra();
    if (window.aplicarIdioma && window.idiomaActual() === 'en') window.aplicarIdioma('en');
  }).catch(() => {
    caja.innerHTML = `<p class="cargando">${TEXTOS.es.noExiste} <a href="index.html#proyectos">${TEXTOS.es.volver}</a></p>`;
  });

  document.addEventListener('idioma', () => {
    pintarExtra();
    if (nombres[id]) document.title = `${nombres[id]} · Selvin Monroy`;
  });
})();
