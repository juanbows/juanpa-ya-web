# Quickstart: comprobar el inicio móvil

1. Abrir `index.html` en un navegador, o servir la carpeta con `python3 -m http.server 8000`.
2. Activar la vista de móvil a 360, 390 y 430 px.
3. Abrir `pruebas/index.html`: debe decir que todas las pruebas pasaron.

## Recorrido

| Acción | Resultado esperado |
|---|---|
| Cargar la página | El dueño se ve bajo el techo y el carro recorre el arco |
| Responder las cuatro preguntas | El conteo cambia con cada toque |
| Ver las opciones | Las tarjetas coinciden con el conteo |
| Quitar un filtro | Tarjetas y conteo se actualizan |
| Forzar una búsqueda vacía | Se ofrece ampliar o escribir |
| Tocar WhatsApp | El mensaje describe la búsqueda ([contrato](./contracts/whatsapp.md)) |
| Recargar | Las respuestas siguen ahí |
| Activar "reducir movimiento" | Todo funciona sin animación |

Para poner datos reales, ver [data-model.md](./data-model.md).
