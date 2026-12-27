# Constitución de Juanpa-Ya Web

## Core Principles

### I. Móvil primero

- Toda pantalla MUST diseñarse, construirse y aprobarse primero en móvil, con 390 px de ancho como
  referencia y funcionamiento correcto desde 360 px.
- La versión de escritorio MUST NOT empezar hasta que el dueño del proyecto apruebe la móvil.
- Las acciones principales MUST quedar al alcance del pulgar, y todo elemento táctil MUST medir al
  menos 44 × 44 px.
- La página MUST NOT desplazarse en horizontal. Los carruseles internos sí pueden hacerlo.

**Razón**: el responsive de móvil es la prioridad declarada del proyecto. El escritorio se adapta
después a partir de lo ya aprobado.

### II. La persona antes que el inmueble

- La página de inicio MUST incluir un panel propio del dueño con su foto real, su nombre, su
  experiencia y lo que ofrece: asesoría y acompañamiento.
- La cara del dueño MUST verse antes que el primer listado de inmuebles.
- Cada ficha de inmueble MUST ofrecer contacto directo con el dueño.
- Los textos MUST sonar a una persona que habla de tú a tú, no a un portal.

**Razón**: la cercanía y la confianza son el objetivo principal del sitio y lo que lo separa de una
inmobiliaria típica.

### III. Filtrar por necesidad

- La búsqueda MUST poder empezar por la situación de la persona (qué busca, para quién, con qué
  presupuesto) y no solo por datos técnicos del inmueble.
- Los filtros MUST mostrar cuántos resultados quedan antes de aplicarlos.
- Los filtros activos MUST estar visibles y poder quitarse uno a uno o todos a la vez.
- Una búsqueda sin resultados MUST ofrecer una salida: ampliar criterios o escribirle al dueño.

**Razón**: el visitante debe llegar a lo que realmente necesita, y el dueño debe conocer a la
persona antes de hablar con ella.

### IV. Marca viva sobre blanco

- El fondo dominante MUST ser blanco. El verde `#74BC36`, el rojo `#EC3237` y el negro `#2B2B2B`
  del logo son los colores de marca.
- El verde MUST ser el color principal de acción y el rojo MUST reservarse para acentos.
- El texto sobre verde de marca MUST ser oscuro: el blanco sobre ese verde tiene un contraste de
  2,34:1 y no se lee bien.
- El diseño MUST usar elementos propios del logo (techo, ventana, carro, arco rojo) como recursos
  gráficos. Una página blanca sin carácter no cumple este principio.

**Razón**: se busca una página blanca y moderna, sin caer en el minimalismo ni en la plantilla
genérica.

### V. Movimiento con propósito

- El sitio MUST incluir animaciones, y cada una MUST guiar, responder a una acción o contar algo de
  la marca.
- Las animaciones MUST NOT retrasar la lectura, el contacto ni el uso de los filtros.
- El sitio MUST respetar `prefers-reduced-motion` y seguir siendo completo sin animación.
- Las animaciones continuas MUST limitarse a `transform` y `opacity`.

**Razón**: el movimiento da vida a la marca, pero uno lento o gratuito aleja a quien entra desde un
celular corriente.

### VI. Contenido veraz

- Cifras, testimonios, años de experiencia e inmuebles publicados MUST ser reales y estar
  confirmados por el dueño.
- El contenido de ejemplo MUST estar marcado como tal y MUST NOT llegar a producción.
- La foto del dueño MUST ser auténtica, no generada ni de banco de imágenes.

**Razón**: un solo dato falso destruye la confianza que el sitio intenta construir.

## Estándares de calidad

- **Rendimiento**: el contenido principal (LCP) MUST aparecer en 2,5 s o menos en un móvil de gama
  media con 4G.
- **Accesibilidad**: MUST cumplir WCAG 2.2 AA en contraste, foco visible, textos alternativos y uso
  con teclado.
- **Lectura**: el texto de párrafo MUST medir al menos 16 px.
- **Idioma**: todo el contenido visible MUST estar en español de Colombia, y los precios en pesos
  colombianos.
- **Datos personales**: los formularios MUST pedir solo lo necesario y contar con autorización de
  tratamiento de datos. Claves y datos de clientes MUST NOT guardarse en el repositorio.

## Flujo de trabajo

- Cada funcionalidad MUST pasar por especificación, plan y tareas de Spec Kit antes de construirse.
- El orden de entrega MUST ser: móvil construido, móvil aprobado, escritorio.
- Antes de darse por terminada, una pantalla MUST revisarse a 360, 390 y 430 px, con y sin
  animaciones.
- Toda dependencia nueva MUST justificarse en el plan por lo que aporta frente a su peso.

## Governance

Esta constitución prevalece sobre cualquier otra práctica del proyecto.

- **Enmiendas**: todo cambio MUST quedar escrito en este documento, con su motivo en el commit y la
  aprobación del dueño del proyecto.
- **Versionado**: MAJOR al eliminar o redefinir un principio, MINOR al añadir o ampliar uno, PATCH
  para aclaraciones y redacción.
- **Cumplimiento**: cada plan MUST comprobar estos principios antes de empezar y cada entrega MUST
  revisarlos antes de cerrarse. Una excepción solo vale si queda justificada en el plan.

**Version**: 1.0.0 | **Ratified**: 2026-12-27 | **Last Amended**: 2026-12-27
