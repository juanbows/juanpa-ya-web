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
  // `operacion` siempre tiene valor; los demás filtros son opcionales.
  const OPERACIONES = [{ id: 'comprar', nombre: 'Comprar' }, { id: 'arrendar', nombre: 'Arrendar' }];
  const LISTAS = [
    { clave: 'tipo', nombre: 'Tipo', todos: 'Todos' },
    { clave: 'zona', nombre: 'Zona', todos: 'Todas' },
    { clave: 'presupuesto', nombre: 'Precio', todos: 'Cualquiera' },
    { clave: 'habitaciones', nombre: 'Habitaciones', todos: 'Cualquiera' }
  ];
  const TIPOS = [{ id: 'casa', nombre: 'Casa' }, { id: 'apartamento', nombre: 'Apartamento' }, { id: 'finca', nombre: 'Finca' }];
  const HABITACIONES = [2, 3, 4].map(n => ({ id: String(n), nombre: `${n} o más`, min: n }));

  function opciones(clave, f, datos) {
    if (clave === 'operacion') return OPERACIONES;
    if (clave === 'tipo') return TIPOS;
    if (clave === 'zona') return datos.zonas;
    if (clave === 'habitaciones') return HABITACIONES;
    return datos.presupuestos[f.operacion];
  }
  const elegida = (clave, f, datos) => opciones(clave, f, datos).find(o => o.id === f[clave]);

  // Descarta lo desconocido y el precio que ya no corresponde.
  function limpiar(f, datos) {
    const limpio = { operacion: f && f.operacion === 'arrendar' ? 'arrendar' : 'comprar' };
    for (const { clave } of LISTAS) if (f && opciones(clave, limpio, datos).some(o => o.id === f[clave])) limpio[clave] = f[clave];
    return limpio;
  }
  const elegir = (f, clave, id, datos) => limpiar({ ...f, [clave]: id }, datos);

  function filtrar(f, datos) {
    const rango = elegida('presupuesto', f, datos), minimo = elegida('habitaciones', f, datos);
    return datos.inmuebles.filter(i =>
      i.operacion === f.operacion &&
      (!f.tipo || i.tipo === f.tipo) &&
      (!f.zona || i.zona === f.zona) &&
      (!rango || (i.precio >= rango.min && i.precio < rango.max)) &&
      (!minimo || i.habitaciones >= minimo.min));
  }
  const contar = (f, datos) => filtrar(f, datos).length;

  // Qué filtro conviene quitar cuando no hay resultados.
  const salidas = (f, datos) => LISTAS.filter(l => f[l.clave])
    .map(l => ({ clave: l.clave, nombre: elegida(l.clave, f, datos).nombre + (l.clave === 'habitaciones' ? ' habitaciones' : ''), total: contar(elegir(f, l.clave, '', datos), datos) }))
    .filter(s => s.total > 0).sort((a, b) => b.total - a.total);

  function mensajeVacio(f, datos) {
    const de = c => elegida(c, f, datos), lista = [f.operacion];
    if (de('tipo')) lista.push(de('tipo').nombre.toLowerCase());
    if (de('zona')) lista.push(`zona ${de('zona').nombre}`);
    if (de('presupuesto')) lista.push(de('presupuesto').nombre.toLowerCase());
    if (de('habitaciones')) lista.push(`${de('habitaciones').nombre} habitaciones`);
    return `Hola, ${datos.dueno.nombre}. No encontré en el portafolio lo que busco: ${lista.join(', ')}. ¿Me ayudas a buscarlo?`;
  }
  const mensajeInmueble = (i, datos) =>
    `Hola, ${datos.dueno.nombre}. Me interesa "${i.titulo}" en la zona ${datos.zonas.find(z => z.id === i.zona).nombre} (código ${i.id}). ¿Me cuentas más?`;
  const precio = i => '$' + String(Math.round(i.precio)).replace(/\B(?=(\d{3})+$)/g, '.');
  return { LISTAS, opciones, limpiar, elegir, filtrar, contar, salidas, mensajeVacio, mensajeInmueble, precio };
})();

window.enlaceWhatsApp = (texto, datos) =>
  `https://wa.me/${datos.dueno.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(texto)}`;
