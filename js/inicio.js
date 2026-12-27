{
  const D = window.DATOS, E = window.Encuesta, P = window.Portafolio, G = window.Ilustraciones;
  const $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const calma = matchMedia('(prefers-reduced-motion: reduce)');
  const SUAVE = 'cubic-bezier(.2,.8,.2,1)';
  const animar = (el, cuadros, opciones) => (el && el.animate && !calma.matches ? el.animate(cuadros, opciones) : null);
  const irA = (el, bloque = 'start') => el.scrollIntoView({ behavior: calma.matches ? 'auto' : 'smooth', block: bloque });
  const inmuebles = n => (n === 1 ? 'inmueble' : 'inmuebles');
  const LAPIZ = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 20 1-5L16 4l4 4L9 19z"/></svg>';

  /* ---------- Lo marcado se conserva durante la visita ---------- */
  const LLAVE = 'juanpaya-visita';
  let respuestas = {}, saltadas = [], editando = null, filtros = {};
  try {
    const g = JSON.parse(sessionStorage.getItem(LLAVE)) || {};
    respuestas = E.limpiar(g.respuestas, D);
    filtros = P.limpiar(g.filtros, D);
    if (Array.isArray(g.saltadas)) saltadas = E.CLAVES.filter(c => g.saltadas.includes(c) && !respuestas[c]);
  } catch { /* sin datos guardados */ }
  const guardar = () => { try { sessionStorage.setItem(LLAVE, JSON.stringify({ respuestas, saltadas, filtros })); } catch { /* modo privado */ } };

  /* ---------- Dueño ---------- */
  for (const el of document.querySelectorAll('[data-ejemplo]')) el.hidden = !D.ejemplo;
  for (const el of document.querySelectorAll('[data-dueno]')) el.textContent = D.dueno[el.dataset.dueno];
  for (const el of document.querySelectorAll('[data-foto]')) el.src = D.dueno.foto;
  $('foto-escena').setAttribute('href', D.dueno.foto);
  $('foto-panel').src = D.dueno.foto;
  $('foto-panel').alt = D.dueno.fotoAlt;
  $('exp-cifra').textContent = D.dueno.experiencia.cifra;
  $('exp-texto').textContent = D.dueno.experiencia.texto;
  $('servicios').innerHTML = D.dueno.servicios.map(s => `<div><dt>${esc(s.titulo)}</dt><dd>${esc(s.texto)}</dd></div>`).join('');

  /* ---------- Encuesta: solo arma el mensaje de WhatsApp ---------- */
  const PREGUNTAS = {
    operacion: '¿Quieres comprar o arrendar?',
    para: '¿Para quién es?',
    zona: '¿Por qué zona te gustaría?',
    presupuesto: '¿Qué presupuesto tienes en mente?'
  };
  const preguntas = () => E.CLAVES.filter(c => E.opciones(c, respuestas, D).length);
  const actual = () => editando || preguntas().find(c => !respuestas[c] && !saltadas.includes(c));

  function pintarEncuesta(nueva) {
    const cara = `<img src="${esc(D.dueno.foto)}" alt="" width="44" height="44">`;
    const ahora = actual();
    let html = '';
    for (const c of preguntas()) {
      const es = c === ahora;
      if (!es && !respuestas[c] && !saltadas.includes(c)) break;
      html += `<div class="pregunta${es ? ' actual' : ''}" id="p-${c}" tabindex="-1">${cara}<p class="globo">${PREGUNTAS[c]}</p></div>`;
      if (es) {
        html += `<div class="elige${c === 'presupuesto' ? ' una' : ''}">${E.opciones(c, respuestas, D).map(o =>
          `<button type="button" class="toque" data-clave="${c}" data-valor="${esc(o.id)}" aria-pressed="${respuestas[c] === o.id}">${esc(o.nombre)}</button>`).join('')}</div>
          <button type="button" class="salta" data-salta="${c}">Todavía no sé</button>`;
        break;
      }
      const e = E.elegida(c, respuestas, D), nombre = esc(e ? e.nombre : 'Todavía no sé');
      html += `<button type="button" class="respuesta" data-edita="${c}" aria-label="Cambiar respuesta: ${nombre}">${nombre}${LAPIZ}</button>`;
    }
    if (!ahora) html += `<div class="pregunta actual" id="p-fin" tabindex="-1">${cara}<p class="globo">Listo. Tu mensaje ya cuenta lo que buscas, solo falta enviarlo.</p></div>`;
    $('charla').innerHTML = html;

    const hecha = c => Boolean(respuestas[c]) || saltadas.includes(c);
    [...$('ventana').children].forEach((p, i) => {
      p.setAttribute('d', `M${i % 2 * 25} ${i > 1 ? 25 : 0}h21v21h-21z`);
      p.classList.toggle('luz', hecha(E.CLAVES[i]) || (i === 3 && !respuestas.operacion && hecha('operacion')));
    });
    $('ventana').setAttribute('aria-label', `${preguntas().filter(hecha).length} de ${preguntas().length} preguntas respondidas`);

    $('mensaje').innerHTML = E.partes(respuestas, D).map(p => (p.clave ? `<mark data-parte="${p.clave}">${esc(p.texto)}</mark>` : esc(p.texto))).join('');
    const enlace = enlaceWhatsApp(E.mensaje(respuestas, D), D);
    for (const a of document.querySelectorAll('[data-whatsapp]')) a.href = enlace;
    if (nueva) animar($('mensaje').querySelector(`[data-parte="${nueva}"]`), [{ backgroundSize: '0% 100%' }, { backgroundSize: '100% 100%', offset: .4 }, { backgroundSize: '100% 100%', offset: .7 }, { backgroundSize: '100% 3px' }], { duration: 1300, easing: 'ease-out' });
    guardar();
  }

  $('charla').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const { clave, valor, salta, edita } = b.dataset;
    if (edita) editando = edita;
    else {
      const c = clave || salta;
      respuestas = E.responder(respuestas, c, salta ? undefined : valor, D);
      saltadas = saltadas.filter(s => s !== c);
      if (salta) saltadas.push(c);
      editando = null;
    }
    pintarEncuesta(clave);
    const el = $(`p-${actual() || 'fin'}`), caja = el.getBoundingClientRect();
    el.focus({ preventScroll: true });
    if (!actual()) irA($('borrador'), 'center');
    else if (caja.top < 0 || caja.bottom > innerHeight * .5) irA(el, 'center');
    animar(el, [{ transform: 'translateY(18px)', opacity: .3 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: SUAVE });
    document.querySelectorAll('#charla .toque').forEach((t, i) => animar(t, [{ transform: 'translateY(22px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 360, delay: 60 + i * 50, fill: 'backwards', easing: SUAVE }));
    if (!actual()) animar($('enviar'), [{ transform: 'none' }, { transform: 'scale(1.05)' }, { transform: 'none' }], { duration: 420, delay: 700, iterations: 2 });
  });

  /* ---------- Portafolio: filtros a la vista ---------- */
  const orden = new Map(D.inmuebles.map((i, n) => [i.id, n]));
  const IDEAL = { pareja: 'pareja', familia: 'familia', mascota: 'mascotas', inversion: 'inversión' };

  function tarjeta(i) {
    const cuantos = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
    return `<article class="tarjeta">
      <div class="imagen">${i.imagen ? `<img src="${esc(i.imagen)}" alt="${esc(i.titulo)}" loading="lazy">` : G.dibujar(i, orden.get(i.id))}${D.ejemplo ? '<span class="sello">Inmueble de ejemplo</span>' : ''}</div>
      <div class="dato">
        <p class="precio">${P.precio(i)}${i.operacion === 'arrendar' ? ' <small>al mes</small>' : ''}</p>
        <h3>${esc(i.titulo)}</h3>
        <p class="zona">${i.operacion === 'comprar' ? 'En venta' : 'En arriendo'}, zona ${esc(D.zonas.find(z => z.id === i.zona).nombre)}</p>
        <ul class="medidas"><li>${i.area} m²</li><li>${cuantos(i.habitaciones, 'habitación', 'habitaciones')}</li><li>${cuantos(i.banos, 'baño', 'baños')}</li><li>Ideal para ${i.para.map(p => IDEAL[p]).join(', ').replace(/, ([^,]*)$/, ' o $1')}</li></ul>
        <a class="boton claro" target="_blank" rel="noopener" href="${esc(enlaceWhatsApp(P.mensajeInmueble(i, D), D))}">Pregúntame por ${i.tipo === 'apartamento' ? 'este' : 'esta'}</a>
      </div></article>`;
  }

  let anterior = null;
  function pintarPortafolio() {
    $('filtros').innerHTML = P.GRUPOS.map(({ clave, nombre }) => {
      const lista = P.opciones(clave, filtros, D);
      return `<div class="grupo" role="group" aria-labelledby="g-${clave}"><h3 id="g-${clave}">${nombre}</h3>${lista.length ? `<div class="fichas">${lista.map(o => {
        const n = P.contarOpcion(filtros, clave, o.id, D);
        return `<button type="button" class="ficha" data-clave="${clave}" data-valor="${esc(o.id)}" aria-pressed="${(filtros[clave] || []).includes(o.id)}">${esc(o.nombre)} <span aria-label="${n} ${inmuebles(n)}">${n}</span></button>`;
      }).join('')}</div>` : '<p>Marca comprar o arrendar para ver los precios.</p>'}</div>`;
    }).join('');

    const lista = P.filtrar(filtros, D), n = lista.length, hay = Object.keys(filtros).length > 0;
    $('total').textContent = $('n-barra').textContent = n;
    $('total-texto').textContent = `${inmuebles(n)} ${hay ? 'con lo que marcaste' : 'en total'}`;
    $('n-texto').textContent = inmuebles(n);
    $('borrar').hidden = !hay;
    $('tarjetas').hidden = $('paso').hidden = !n;
    $('vacio').hidden = Boolean(n);
    $('tarjetas').innerHTML = lista.map(tarjeta).join('');
    $('tarjetas').scrollLeft = 0;
    if (!n) {
      $('vacio').innerHTML = '<p>Así exacto no tengo nada hoy. Prueba quitando algo, o escríbeme y te lo busco.</p>'
        + P.salidas(filtros, D).map(s => `<button type="button" class="boton claro" data-quita="${s.clave}">Quitar ${esc(P.nombres(filtros, s.clave, D).join(' o '))} (${s.total})</button>`).join('')
        + `<a class="boton verde" target="_blank" rel="noopener" href="${esc(enlaceWhatsApp(P.mensajeVacio(filtros, D), D))}">Pídeme que te lo busque</a>`;
    }
    posicion();
    if (anterior !== null) {
      if (anterior !== n) for (const id of ['total', 'n-barra']) animar($(id), [{ transform: `translateY(${n < anterior ? -18 : 18}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: SUAVE });
      [...$('tarjetas').children].slice(0, 2).forEach((t, i) => animar(t, [{ transform: `translateX(${50 + i * 50}px)` }, { transform: 'none' }], { duration: 460, easing: SUAVE }));
    }
    anterior = n;
    guardar();
  }

  $('filtros').addEventListener('click', e => {
    const b = e.target.closest('.ficha');
    if (!b) return;
    const { clave, valor } = b.dataset;
    filtros = P.marcar(filtros, clave, valor, D);
    pintarPortafolio();
    const nuevo = $('filtros').querySelector(`[data-clave="${clave}"][data-valor="${CSS.escape(valor)}"]`);
    nuevo.focus({ preventScroll: true });
    animar(nuevo, [{ transform: 'scale(.92)' }, { transform: 'scale(1.05)' }, { transform: 'none' }], { duration: 260 });
  });
  const verResultados = () => { irA($('resultados')); $('resultados').focus({ preventScroll: true }); };
  $('borrar').onclick = () => { filtros = {}; pintarPortafolio(); $('resultados').focus({ preventScroll: true }); };
  $('vacio').addEventListener('click', e => {
    const b = e.target.closest('[data-quita]');
    if (b) { filtros = P.quitar(filtros, b.dataset.quita, D); pintarPortafolio(); verResultados(); }
  });
  // Primero lleva a los filtros; si ya están a la vista, baja a los inmuebles.
  $('ver').onclick = () => ($('portafolio').getBoundingClientRect().top < innerHeight * .4 ? verResultados() : irA($('portafolio')));

  /* ---------- Carrusel ---------- */
  const paso = () => { const c = $('tarjetas').children; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : 1; };
  const enCual = () => {
    const t = $('tarjetas'), n = t.children.length;
    return t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 ? n - 1 : Math.min(n - 1, Math.round(t.scrollLeft / paso()));
  };
  function posicion() {
    const n = $('tarjetas').children.length, i = n > 1 ? enCual() : 0;
    $('posicion').textContent = `${i + 1} de ${n}`;
    $('antes').disabled = i === 0;
    $('despues').disabled = i >= n - 1;
  }
  const mover = d => $('tarjetas').scrollTo({ left: (enCual() + d) * paso(), behavior: calma.matches ? 'auto' : 'smooth' });
  $('tarjetas').addEventListener('scroll', () => requestAnimationFrame(posicion), { passive: true });
  $('tarjetas').addEventListener('keydown', e => {
    if (e.target !== e.currentTarget || !/^Arrow(Left|Right)$/.test(e.key)) return;
    e.preventDefault(); mover(e.key === 'ArrowRight' ? 1 : -1);
  });
  $('antes').onclick = () => mover(-1);
  $('despues').onclick = () => mover(1);

  /* ---------- Entrada: el carro recorre el arco ---------- */
  const carro = $('carro'), ruedas = [...carro.querySelectorAll('.rueda')], META = .74;
  // El carrito de abajo es una copia exacta del de arriba.
  const copia = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  copia.append(...[...carro.children].map(c => c.cloneNode(true)));
  $('carrito').append(copia);
  const ruedasAbajo = [...copia.querySelectorAll('.rueda')];
  const girar = (lista, grados) => lista.forEach((r, i) => r.setAttribute('transform', `translate(${i ? 19 : -19} -7) rotate(${grados})`));

  // Misma curva que el borde superior del arco rojo de la escena.
  function ponerCarro(t) {
    const x = -6 + 402 * t, y = 330 - 248 * t * (1 - t), giro = Math.atan2(248 * (2 * t - 1), 402) * 180 / Math.PI;
    carro.setAttribute('transform', `translate(${x} ${y}) rotate(${giro})`);
    girar(ruedas, (x + 40) * 8);
  }
  if (!calma.matches) {
    const DURA = 2600;
    let inicio = null;
    ponerCarro(-.12);
    const rodar = ahora => {
      inicio ??= ahora;
      const p = calma.matches ? 1 : Math.min(1, (ahora - inicio) / DURA);
      ponerCarro(-.12 + (META + .12) * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(rodar);
      else animar($('techo'), [{ transform: 'none' }, { transform: 'translateY(-7px)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' });
    };
    requestAnimationFrame(rodar);
  }

  /* ---------- Título: letras en capas y palabra que cambia ---------- */
  const palabra = $('palabra');
  function escribir(texto) {
    palabra.innerHTML = [...texto].map(l => `<span class="letra" data-t="${esc(l)}">${esc(l)}</span>`).join('');
    palabra.style.fontSize = '';
    const ancho = [...palabra.children].reduce((n, l) => n + l.offsetWidth, 0), cabe = palabra.clientWidth - 8;
    if (ancho > cabe) palabra.style.fontSize = `${parseFloat(getComputedStyle(palabra).fontSize) * cabe / ancho}px`;
  }
  const entrar = () => [...palabra.children].forEach((l, i) => animar(l, [{ transform: 'translateY(70%) rotate(14deg) scale(.6)', opacity: 0 }, { transform: 'translateY(-10%) rotate(-3deg) scale(1.05)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], { duration: 480, delay: i * 45, fill: 'backwards', easing: 'ease-out' }));
  escribir('casa!');
  if (document.fonts) document.fonts.load('60px Shrikhand').then(() => escribir(palabra.textContent)).catch(() => {});
  if (!calma.matches) {
    entrar();
    // Una sola vuelta que termina en "casa!", para no distraer de los botones.
    ['apartamento!', 'finca!', 'hogar!', 'casa!'].forEach((t, i) => setTimeout(() => { escribir(t); entrar(); }, 1500 + i * 1150));
  }

  /* ---------- Movimiento al bajar ---------- */
  $('barrio').innerHTML = G.barrio('#eaf5df', '#fff', 3) + G.barrio('#bfe0a0', '#eaf5df', 7) + G.barrio('#74bc36', '#fff3b8', 0);
  const capas = [...$('barrio').children], titulo = document.querySelector('.saludo h1');
  let pendiente = false, antesY = scrollY, sentido = 1;
  function alBajar() {
    pendiente = false;
    const y = Math.max(0, scrollY), alto = document.documentElement.scrollHeight - innerHeight;

    if (!calma.matches && y < innerHeight * 1.5) {
      titulo.style.setProperty('--p', 2.5 + Math.min(3.5, y * .014));
      const corre = Math.min(y, 760);
      capas[0].style.transform = `translate(${corre * -.08}px, ${corre * .05}px)`;
      capas[1].style.transform = `translate(${corre * -.22}px, ${corre * .02}px)`;
      capas[2].style.transform = `translateX(${corre * -.42}px)`;
    }

    // El carrito sube y baja el puente rojo a medida que avanza la página.
    const ancho = document.body.clientWidth, entra = Math.min(1, y / 180);
    // Arriba del todo espera fuera de la pantalla para no tapar los botones.
    const t = -.12 + .21 * entra + .77 * (alto > 0 ? Math.min(1, y / alto) : 0);
    const alturaVia = 18.500 - 56 * t * (1 - t), giro = Math.atan2(56 * (2 * t - 1), ancho) * 180 / Math.PI;
    $('carrito').style.transform = `translate(${t * ancho - 32}px, ${alturaVia - 32}px) rotate(${giro}deg)`;
    if (Math.abs(y - antesY) > 2) { sentido = y > antesY ? 1 : -1; antesY = y; }
    copia.style.transform = `scaleX(${sentido})`;
    girar(ruedasAbajo, calma.matches ? 0 : y * 1.2 * sentido);
  }
  const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(alBajar); } };
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', () => { pedir(); posicion(); escribir(palabra.textContent); });

  // Los bloques se acomodan al llegar; siempre se pueden leer.
  if ('IntersectionObserver' in window) {
    const mira = new IntersectionObserver(vistos => {
      for (const v of vistos) if (v.isIntersecting) {
        mira.unobserve(v.target);
        animar(v.target, [{ transform: 'translateY(36px)' }, { transform: 'none' }], { duration: 700, easing: SUAVE });
      }
    }, { threshold: .15 });
    document.querySelectorAll('.retrato, #servicios > div, .borrador').forEach(el => mira.observe(el));
  }

  pintarEncuesta();
  pintarPortafolio();
  alBajar();
}
