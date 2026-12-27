/* Lógica sin pantalla: se prueba en pruebas/index.html.
   Encuesta: respuestas que solo arman el mensaje de WhatsApp.
   Portafolio: filtros que solo cambian los inmuebles que se ven. */
window.Encuesta = (() => {
  const OPERACIONES = [{ id: 'comprar', nombre: 'Comprar' }, { id: 'arrendar', nombre: 'Arrendar' }];
  const PARA = [
    { id: 'pareja', nombre: 'Para mí o en pareja', frase: 'para mí o en pareja' },
    { id: 'familia', nombre: 'Para mi familia', frase: 'para mi familia' },
    { id: 'mascota', nombre: 'Con mi mascota', frase: 'donde pueda vivir con mi mascota' },
    { id: 'inversion', nombre: 'Para invertir', frase: 'para invertir', solo: 'comprar' }
  ];
  const CLAVES = ['operacion', 'para', 'zona', 'presupuesto'];

  // Opciones de una pregunta según lo ya respondido. Vacío: la pregunta no aplica.
  function opciones(clave, r, datos) {
    if (clave === 'operacion') return OPERACIONES;
    if (clave === 'para') return PARA.filter(p => !p.solo || !r.operacion || p.solo === r.operacion);
    if (clave === 'zona') return datos.zonas;
    return (r.operacion && datos.presupuestos[r.operacion]) || [];
  }
  const elegida = (clave, r, datos) => opciones(clave, r, datos).find(o => o.id === r[clave]);

  // Descarta lo desconocido y lo que ya no aplica.
  function limpiar(r, datos) {
    const limpia = {};
    for (const c of CLAVES) if (r && opciones(c, limpia, datos).some(o => o.id === r[c])) limpia[c] = r[c];
    return limpia;
  }
  const responder = (r, clave, valor, datos) => limpiar({ ...r, [clave]: valor }, datos);

  // El mensaje por partes; las que tienen `clave` vienen de una respuesta.
  function partes(r, datos) {
    const de = c => elegida(c, r, datos);
    const p = [{ texto: `Hola, ${datos.dueno.nombre}. ` }];
    if (!CLAVES.some(de)) return [...p, { texto: 'Quiero que me ayudes a encontrar vivienda.' }];
    p.push({ texto: 'Quiero ' }, de('operacion') ? { texto: `${r.operacion} vivienda`, clave: 'operacion' } : { texto: 'encontrar vivienda' });
    if (de('para')) p.push({ texto: ' ' }, { texto: de('para').frase, clave: 'para' });
    if (de('zona')) p.push({ texto: ' ' }, { texto: `en la zona ${de('zona').nombre}`, clave: 'zona' });
    if (de('presupuesto')) {
      const n = de('presupuesto').nombre;
      p.push({ texto: '. Mi presupuesto es ' }, { texto: n[0].toLowerCase() + n.slice(1) + (r.operacion === 'arrendar' ? ' al mes' : ''), clave: 'presupuesto' });
    }
    return [...p, { texto: '. ¿Me ayudas?' }];
  }
  const mensaje = (r, datos) => partes(r, datos).map(p => p.texto).join('');
  return { CLAVES, opciones, elegida, limpiar, responder, partes, mensaje };
})();

window.Portafolio = (() => {
  // `varias`: se pueden marcar varias a la vez y basta con cumplir una.
  const GRUPOS = [
    { clave: 'operacion', nombre: 'Quiero' },
    { clave: 'tipo', nombre: 'Tipo', varias: true },
    { clave: 'zona', nombre: 'Zona', varias: true },
    { clave: 'presupuesto', nombre: 'Precio' },
    { clave: 'habitaciones', nombre: 'Habitaciones' }
  ];
  const TIPOS = [{ id: 'casa', nombre: 'Casa' }, { id: 'apartamento', nombre: 'Apartamento' }, { id: 'finca', nombre: 'Finca' }];
  const HABITACIONES = [2, 3, 4].map(n => ({ id: String(n), nombre: `${n} o más`, min: n }));

  function opciones(clave, f, datos) {
    if (clave === 'operacion') return [{ id: 'comprar', nombre: 'Comprar' }, { id: 'arrendar', nombre: 'Arrendar' }];
    if (clave === 'tipo') return TIPOS;
    if (clave === 'zona') return datos.zonas;
    if (clave === 'habitaciones') return HABITACIONES;
    return (f.operacion && datos.presupuestos[f.operacion[0]]) || [];
  }

  // Cada filtro es una lista de identificadores; los vacíos se quitan.
  function limpiar(f, datos) {
    const limpio = {};
    for (const { clave, varias } of GRUPOS) {
      const pedidos = f && Array.isArray(f[clave]) ? f[clave] : [];
      const validos = opciones(clave, limpio, datos).map(o => o.id).filter(id => pedidos.includes(id));
      if (validos.length) limpio[clave] = varias ? validos : validos.slice(0, 1);
    }
    return limpio;
  }
  function marcar(f, clave, id, datos) {
    const antes = f[clave] || [], { varias } = GRUPOS.find(g => g.clave === clave);
    const ahora = antes.includes(id) ? antes.filter(x => x !== id) : varias ? [...antes, id] : [id];
    return limpiar({ ...f, [clave]: ahora }, datos);
  }
  const quitar = (f, clave, datos) => limpiar({ ...f, [clave]: [] }, datos);

  function filtrar(f, datos) {
    const rango = f.presupuesto && opciones('presupuesto', f, datos).find(o => o.id === f.presupuesto[0]);
    const minimo = f.habitaciones ? Number(f.habitaciones[0]) : 0;
    return datos.inmuebles.filter(i =>
      (!f.operacion || f.operacion.includes(i.operacion)) &&
      (!f.tipo || f.tipo.includes(i.tipo)) &&
      (!f.zona || f.zona.includes(i.zona)) &&
      (!rango || (i.precio >= rango.min && i.precio < rango.max)) &&
      i.habitaciones >= minimo);
  }
  const contar = (f, datos) => filtrar(f, datos).length;
  // Cuántos habría con solo esta opción en su grupo.
  const contarOpcion = (f, clave, id, datos) => contar(limpiar({ ...f, [clave]: [id] }, datos), datos);

  // Qué grupo conviene quitar cuando no hay resultados.
  const salidas = (f, datos) => GRUPOS.filter(g => f[g.clave])
    .map(g => ({ ...g, total: contar(quitar(f, g.clave, datos), datos) }))
    .filter(s => s.total > 0).sort((a, b) => b.total - a.total);

  const nombres = (f, clave, datos) => opciones(clave, f, datos).filter(o => (f[clave] || []).includes(o.id)).map(o => o.nombre);
  function mensajeVacio(f, datos) {
    const lista = [];
    if (f.operacion) lista.push(nombres(f, 'operacion', datos)[0].toLowerCase());
    if (f.tipo) lista.push(nombres(f, 'tipo', datos).join(' o ').toLowerCase());
    if (f.zona) lista.push(`zona ${nombres(f, 'zona', datos).join(' o ')}`);
    if (f.presupuesto) lista.push(nombres(f, 'presupuesto', datos)[0].toLowerCase());
    if (f.habitaciones) lista.push(`${f.habitaciones[0]} o más habitaciones`);
    return `Hola, ${datos.dueno.nombre}. No encontré en el portafolio lo que busco: ${lista.join(', ')}. ¿Me ayudas a buscarlo?`;
  }
  const mensajeInmueble = (i, datos) =>
    `Hola, ${datos.dueno.nombre}. Me interesa "${i.titulo}" en la zona ${datos.zonas.find(z => z.id === i.zona).nombre} (código ${i.id}). ¿Me cuentas más?`;
  const precio = i => '$' + String(Math.round(i.precio)).replace(/\B(?=(\d{3})+$)/g, '.');
  return { GRUPOS, opciones, limpiar, marcar, quitar, filtrar, contar, contarOpcion, salidas, nombres, mensajeVacio, mensajeInmueble, precio };
})();

window.enlaceWhatsApp = (texto, datos) =>
  `https://wa.me/${datos.dueno.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(texto)}`;
