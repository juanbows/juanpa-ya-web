/* Todo lo que aparece aquí es DE EJEMPLO, menos el número de WhatsApp.
   Para poner datos reales, cambia solo este archivo (y las fotos en img/).
   Cuando todo sea real y esté confirmado, pon `ejemplo: false`. */
window.DATOS = {
  ejemplo: true,

  dueno: {
    nombre: 'Juan Pablo',
    cargo: 'Asesor inmobiliario',
    foto: 'img/dueno-ejemplo.svg',
    fotoAlt: 'Retrato ilustrado provisional del asesor',
    experiencia: { cifra: '10 años', texto: 'ayudando a comprar, vender y arrendar vivienda' },
    servicios: [
      { titulo: 'Asesoría', texto: 'Te digo si el precio es justo, qué revisar y qué gastos vienen después.' },
      { titulo: 'Acompañamiento', texto: 'Voy contigo a las visitas, al banco y a la notaría, hasta que recibas las llaves.' }
    ],
    whatsapp: '573208410950' // Número real. Solo dígitos, con el 57 de Colombia adelante
  },

  zonas: [
    { id: 'norte', nombre: 'Norte' },
    { id: 'centro', nombre: 'Centro' },
    { id: 'sur', nombre: 'Sur' },
    { id: 'campestre', nombre: 'Campestre' }
  ],

  // Los rangos incluyen `min` y excluyen `max`.
  presupuestos: {
    comprar: [
      { id: 'c1', nombre: 'Hasta 250 millones', min: 0, max: 250e6 },
      { id: 'c2', nombre: '250 a 450 millones', min: 250e6, max: 450e6 },
      { id: 'c3', nombre: 'Más de 450 millones', min: 450e6, max: Infinity }
    ],
    arrendar: [
      { id: 'a1', nombre: 'Hasta 1,5 millones', min: 0, max: 1.5e6 },
      { id: 'a2', nombre: '1,5 a 3 millones', min: 1.5e6, max: 3e6 },
      { id: 'a3', nombre: 'Más de 3 millones', min: 3e6, max: Infinity }
    ]
  },

  inmuebles: [
    { id: 'E01', titulo: 'Casa con patio y limonero', tipo: 'casa', operacion: 'comprar', para: ['familia', 'mascota'], zona: 'norte', precio: 420e6, area: 128, habitaciones: 4, banos: 3, imagen: '' },
    { id: 'E02', titulo: 'Apartamento con balcón al parque', tipo: 'apartamento', operacion: 'comprar', para: ['pareja', 'inversion'], zona: 'norte', precio: 285e6, area: 64, habitaciones: 2, banos: 2, imagen: '' },
    { id: 'E03', titulo: 'Apartaestudio cerca de todo', tipo: 'apartamento', operacion: 'comprar', para: ['pareja', 'inversion'], zona: 'centro', precio: 168e6, area: 38, habitaciones: 1, banos: 1, imagen: '' },
    { id: 'E04', titulo: 'Finca con corredor y vista', tipo: 'finca', operacion: 'comprar', para: ['familia', 'mascota', 'inversion'], zona: 'campestre', precio: 690e6, area: 240, habitaciones: 5, banos: 4, imagen: '' },
    { id: 'E05', titulo: 'Casa de dos pisos en esquina', tipo: 'casa', operacion: 'comprar', para: ['familia'], zona: 'sur', precio: 235e6, area: 96, habitaciones: 3, banos: 2, imagen: '' },
    { id: 'E06', titulo: 'Casa para remodelar a tu gusto', tipo: 'casa', operacion: 'comprar', para: ['inversion', 'pareja'], zona: 'centro', precio: 310e6, area: 140, habitaciones: 4, banos: 2, imagen: '' },
    { id: 'E07', titulo: 'Apartamento en piso alto', tipo: 'apartamento', operacion: 'comprar', para: ['familia', 'pareja'], zona: 'sur', precio: 198e6, area: 58, habitaciones: 3, banos: 2, imagen: '' },
    { id: 'E08', titulo: 'Casa campestre con huerta', tipo: 'finca', operacion: 'comprar', para: ['familia', 'mascota', 'pareja'], zona: 'campestre', precio: 445e6, area: 160, habitaciones: 3, banos: 3, imagen: '' },
    { id: 'E09', titulo: 'Apartamento amplio y luminoso', tipo: 'apartamento', operacion: 'arrendar', para: ['familia', 'pareja'], zona: 'norte', precio: 2.4e6, area: 82, habitaciones: 3, banos: 2, imagen: '' },
    { id: 'E10', titulo: 'Apartaestudio amoblado', tipo: 'apartamento', operacion: 'arrendar', para: ['pareja'], zona: 'centro', precio: 1.25e6, area: 34, habitaciones: 1, banos: 1, imagen: '' },
    { id: 'E11', titulo: 'Casa con patio para el perro', tipo: 'casa', operacion: 'arrendar', para: ['familia', 'mascota'], zona: 'sur', precio: 1.7e6, area: 90, habitaciones: 3, banos: 2, imagen: '' },
    { id: 'E12', titulo: 'Casa campestre con jardín', tipo: 'finca', operacion: 'arrendar', para: ['familia', 'mascota', 'pareja'], zona: 'campestre', precio: 3.6e6, area: 180, habitaciones: 4, banos: 3, imagen: '' },
    { id: 'E13', titulo: 'Apartamento sencillo y bien ubicado', tipo: 'apartamento', operacion: 'arrendar', para: ['pareja', 'mascota'], zona: 'sur', precio: 1.1e6, area: 48, habitaciones: 2, banos: 1, imagen: '' },
    { id: 'E14', titulo: 'Casa en conjunto con zona verde', tipo: 'casa', operacion: 'arrendar', para: ['familia', 'mascota'], zona: 'norte', precio: 3.2e6, area: 115, habitaciones: 3, banos: 3, imagen: '' }
  ]
};
