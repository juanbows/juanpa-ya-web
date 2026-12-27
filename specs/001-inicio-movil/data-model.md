# Data Model: Inicio móvil

Todo está en `js/datos.js`.

## Dueño

| Campo | Regla |
|---|---|
| `nombre`, `cargo`, `foto`, `fotoAlt` | Obligatorios. `foto` es la ruta de la imagen |
| `experiencia` | Cifra y texto. MUST ser real antes de publicar |
| `servicios` | Lista de título y texto |
| `whatsapp` | Solo dígitos con indicativo, p. ej. `57…`. Vacío mientras no exista |

## Inmueble

| Campo | Regla |
|---|---|
| `id` | Único |
| `titulo`, `tipo` | `tipo`: `casa`, `apartamento` o `finca` |
| `operacion` | `comprar` o `arrendar` |
| `para` | Uno o más: `pareja`, `familia`, `mascota`, `inversion` |
| `zona` | Un identificador de la lista de zonas |
| `precio` | Pesos colombianos, entero. En arriendo es mensual |
| `area`, `habitaciones`, `banos` | Números positivos |
| `imagen` | Ruta de la foto. Vacío: se dibuja una ilustración |

## Búsqueda

`operacion`, `para`, `zona` y `presupuesto`, todos opcionales.

- Un inmueble aparece si cumple todas las respuestas dadas.
- Los rangos de presupuesto incluyen el mínimo y excluyen el máximo, para no repetirse.
- `presupuesto` solo existe si hay `operacion`; al cambiarla se borra.
- `inversion` solo existe al comprar; al pasar a arrendar se borra.
- Un valor desconocido se ignora.

`ejemplo: true` en la raíz muestra los avisos de contenido de ejemplo.
