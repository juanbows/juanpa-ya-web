# Feature Specification: Inicio móvil de Juanpa-Ya

**Feature Branch**: `001-inicio-movil`

**Created**: 2026-12-27

**Status**: Draft

> **Cambios pedidos tras ver la primera versión (2026-12-27)**. Prevalecen sobre lo que sigue y sobre
> los demás documentos de esta carpeta:
>
> - El logo va original y pequeño en un encabezado normal, sin personas ni escena. Reemplaza la
>   entrada animada: el dueño aparece en su panel, justo después.
> - La encuesta ya no filtra inmuebles: solo arma el mensaje de WhatsApp, y su botón está ahí y no en
>   el panel del dueño.
> - El portafolio tiene filtros propios y habituales: pestañas Comprar / Arrendar y listas
>   desplegables de tipo, zona, precio y habitaciones.
> - El título lleva letras en capas y su palabra cambia en bucle; el barrio se mueve al bajar.
> - El carrito avanza por la barra inferior a medida que se baja.

**Input**: User description: "Página de inicio solo para móvil con datos de ejemplo: entrada animada con el dueño visible, filtro por toques con conteo en vivo, panel del dueño, tarjetas de inmuebles y barra fija de WhatsApp."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Conocer a quien me va a acompañar (Priority: P1)

Una persona entra desde su celular y, sin buscar nada, ve que detrás de la inmobiliaria hay alguien
concreto. Baja un poco y encuentra su foto, su experiencia y cómo la va a acompañar.

**Why this priority**: la cercanía y la confianza son el objetivo principal del sitio.

**Independent Test**: abrir la página en un celular y comprobar que el dueño aparece en la primera
pantalla y que su panel explica experiencia, asesoría y acompañamiento.

**Acceptance Scenarios**:

1. **Given** que la persona abre la página, **When** termina de cargar, **Then** ve la marca, una
   frase corta y al dueño sin desplazarse.
2. **Given** la primera pantalla, **When** empieza la entrada, **Then** el carro del logo recorre el
   arco rojo hasta la casa y la persona puede tocar cualquier botón mientras ocurre.
3. **Given** el panel del dueño, **When** la persona lo recorre, **Then** encuentra foto, nombre,
   experiencia, asesoría, acompañamiento y un botón para hablarle.

---

### User Story 2 - Llegar a lo que necesito (Priority: P2)

La persona responde pocas preguntas con toques (qué busca, para quién, zona y presupuesto) y ve
cuántas opciones le quedan. Luego recorre los inmuebles que encajan y ajusta sus respuestas.

**Why this priority**: es lo que convierte una visita en una búsqueda útil y permite conocer a la
persona.

**Independent Test**: responder las preguntas y comprobar que el conteo y las tarjetas coinciden con
los datos de ejemplo.

**Acceptance Scenarios**:

1. **Given** las preguntas, **When** la persona elige una respuesta, **Then** el número de opciones
   cambia de inmediato.
2. **Given** respuestas elegidas, **When** pide ver las opciones, **Then** llega a las tarjetas que
   cumplen todas sus respuestas.
3. **Given** filtros activos, **When** quita uno o los borra todos, **Then** las tarjetas y el conteo
   se actualizan.
4. **Given** una combinación sin inmuebles, **When** llega a los resultados, **Then** puede ampliar
   la búsqueda o escribirle al dueño.

---

### User Story 3 - Escribir sin empezar de cero (Priority: P3)

La persona toca WhatsApp en cualquier momento y el mensaje ya cuenta lo que busca.

**Why this priority**: cierra el recorrido y le da contexto al dueño, pero depende de las otras dos
historias para dar todo su valor.

**Independent Test**: elegir respuestas, tocar WhatsApp y leer el mensaje preparado.

**Acceptance Scenarios**:

1. **Given** respuestas elegidas, **When** toca WhatsApp, **Then** el mensaje las incluye en lenguaje
   natural.
2. **Given** ninguna respuesta, **When** toca WhatsApp, **Then** el mensaje es un saludo general.
3. **Given** una tarjeta, **When** pregunta por ese inmueble, **Then** el mensaje lo identifica.

### Edge Cases

- Si la persona pidió menos movimiento en su celular, ve la escena final sin animación.
- Si cambia entre comprar y arrendar, el presupuesto anterior se borra porque ya no aplica.
- Si vuelve atrás o recarga, conserva sus respuestas.
- Si un dato guardado o recibido no es válido, se ignora y la página sigue funcionando.
- Si todavía no hay número de WhatsApp, el mensaje se prepara igual y la persona elige el contacto.
- Si abre la página en un computador, la ve completa en una columna de ancho móvil.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La primera pantalla MUST mostrar la marca, una frase corta, al dueño y una acción
  principal.
- **FR-002**: La entrada MUST animar el carro sobre el arco rojo hasta la casa, una vez por carga y
  sin bloquear la página.
- **FR-003**: El panel del dueño MUST mostrar foto, nombre, experiencia, asesoría, acompañamiento y
  contacto directo.
- **FR-004**: La persona MUST poder indicar con toques qué busca, para quién, zona y presupuesto, y
  saltarse cualquier pregunta.
- **FR-005**: Las opciones de presupuesto MUST corresponder a comprar o arrendar, según lo elegido.
- **FR-006**: El conteo MUST actualizarse con cada respuesta y coincidir con las tarjetas mostradas.
- **FR-007**: Cada tarjeta MUST mostrar imagen, tipo, zona, precio en pesos colombianos, área,
  habitaciones, baños y contacto por ese inmueble.
- **FR-008**: Los filtros activos MUST verse sobre los resultados y quitarse uno a uno o todos.
- **FR-009**: Sin resultados, la página MUST ofrecer ampliar la búsqueda y escribirle al dueño.
- **FR-010**: Una barra fija MUST dar acceso a WhatsApp y a los filtros sin tapar contenido.
- **FR-011**: El mensaje de WhatsApp MUST incluir las respuestas elegidas y, si aplica, el inmueble.
- **FR-012**: Todo dato de ejemplo MUST estar señalado a la vista y reunido en un solo lugar para
  reemplazarlo sin tocar el resto de la página.
- **FR-013**: Las respuestas MUST conservarse al recargar y al volver atrás.

### Key Entities *(include if feature involves data)*

- **Dueño**: nombre, foto, experiencia, servicios, contacto y si es contenido de ejemplo.
- **Inmueble**: título, tipo, operación (compra o arriendo), para quién encaja, zona, precio, área,
  habitaciones, baños, imagen y si es de ejemplo.
- **Búsqueda**: operación, para quién, zona y presupuesto. Todas son opcionales.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El dueño se reconoce en la primera pantalla en celulares de 360, 390 y 430 px de ancho.
- **SC-002**: Una persona llega de abrir la página a ver opciones filtradas en menos de 30 segundos y
  con 6 toques o menos.
- **SC-003**: En todas las combinaciones de respuestas, el conteo coincide con las tarjetas.
- **SC-004**: El contenido principal aparece en 2,5 segundos o menos en un celular de gama media con
  4G.
- **SC-005**: Reemplazar los datos del dueño y los inmuebles exige cambiar un solo archivo, además de
  las fotos.
- **SC-006**: Todas las funciones siguen disponibles con las animaciones desactivadas.

## Assumptions

- Se incluyen compra y arriendo de vivienda. La venta de carros queda fuera hasta que el dueño la
  confirme.
- Las zonas, los precios, el nombre y la experiencia son de ejemplo.
- La foto del dueño y las de los inmuebles son ilustraciones provisionales, no personas ni casas que
  parezcan reales.
- La página no guarda datos personales: el contacto ocurre en WhatsApp.
- Quedan fuera: diseño de escritorio, proceso paso a paso, testimonios, sección para propietarios,
  preguntas frecuentes, ficha de detalle, administración de inmuebles y publicación.
