# Research: Inicio móvil

## Tecnología

- **Decision**: HTML, CSS y JavaScript sin framework.
- **Rationale**: una sola página con poca interacción; carga rápido y no exige instalar nada.
- **Alternatives considered**: Astro o Next.js. Tendrán sentido cuando haya fichas de detalle y un
  administrador de inmuebles; hoy solo añaden peso y pasos.

## Orden de la página

- **Decision**: entrada, dueño, preguntas, resultados.
- **Rationale**: la [plantilla inicial](../../docs/investigacion-referentes.md) ponía las preguntas
  antes del dueño. Juntar preguntas y resultados evita saltar por encima de su panel, y el dueño gana
  el lugar principal.
- **Alternatives considered**: preguntas en segundo lugar, con el panel en medio de la búsqueda.

## Animación del carro

- **Decision**: mover el carro con JavaScript sobre la curva del arco, partiendo de una escena que ya
  está completa.
- **Rationale**: si no hay JavaScript o se pide menos movimiento, la escena final se ve igual.
- **Alternatives considered**: `offset-path`, con soporte desigual dentro de SVG; Lottie, que añade
  una librería.

## Filtros

- **Decision**: conversación para empezar y panel inferior para ajustar, con los mismos datos.
- **Rationale**: la conversación permite conocer a la persona; el panel evita repetirla para cambiar
  una respuesta.
- **Alternatives considered**: solo panel, que se parece a cualquier portal.
