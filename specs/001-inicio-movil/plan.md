# Implementation Plan: Inicio móvil de Juanpa-Ya

**Branch**: `001-inicio-movil` | **Date**: 2026-12-27 | **Spec**: [spec.md](./spec.md)

## Summary

Página de inicio móvil con cuatro partes: entrada animada con el dueño dentro de la casa del logo,
panel del dueño, conversación por toques que filtra, y resultados. Se construye como sitio estático
sin dependencias. Los datos de ejemplo viven en un solo archivo.

## Technical Context

**Language/Version**: HTML5, CSS y JavaScript (ES2020)

**Primary Dependencies**: ninguna. Fuente Rubik alojada en el proyecto (licencia OFL)

**Storage**: `sessionStorage`, solo para conservar las respuestas de la búsqueda

**Testing**: `pruebas/index.html`, que corre en cualquier navegador, y revisión en Chromium

**Target Platform**: Safari en iOS 16.4+ y Chrome en Android, desde 360 px

**Project Type**: sitio web estático

**Performance Goals**: contenido principal en 2,5 s o menos con 4G; animación a 60 fps

**Constraints**: funciona abriendo `index.html` directamente, sin servidor ni compilación

**Scale/Scope**: una página y 14 inmuebles de ejemplo

## Constitution Check

| Principio | Cumplimiento |
|---|---|
| I. Móvil primero | Solo móvil; en computador se ve como una columna. Controles de 44 px o más |
| II. La persona antes que el inmueble | El dueño sale en la primera pantalla y su panel va antes de los inmuebles |
| III. Filtrar por necesidad | Preguntas por situación, conteo en vivo, filtros removibles y salida sin resultados |
| IV. Marca viva sobre blanco | Fondo blanco, escena hecha con el logo y texto oscuro sobre verde |
| V. Movimiento con propósito | Carro de entrada y de avance; respeta `prefers-reduced-motion` |
| VI. Contenido veraz | Datos de ejemplo señalados; foto e inmuebles son ilustraciones |

**Resultado**: sin excepciones, antes y después del diseño.

## Project Structure

### Documentation (this feature)

```text
specs/001-inicio-movil/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/whatsapp.md
├── checklists/requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
index.html               # estructura y textos fijos
css/estilos.css
js/datos.js              # ÚNICO archivo con datos de ejemplo
js/filtros.js            # lógica pura: filtrar, contar, validar, redactar mensaje
js/ilustraciones.js      # casas dibujadas en SVG para inmuebles sin foto
js/inicio.js             # interacción y animaciones
img/                     # letras del logo y retrato provisional
fuentes/                 # Rubik
pruebas/index.html       # pruebas de js/filtros.js
```

**Structure Decision**: sitio estático en la raíz, listo para cualquier alojamiento. La lógica de
filtros queda separada de la pantalla para probarla sola.
