# Avengers: Doomsday · tema para Kino

Tema para toda la app de Kino inspirado en el título de *Avengers: Doomsday*: fondo negro verdoso, verde brillante como acento y texto plateado tipo metal cromado. Tiene una sola variante.

## Logo de Kino

- **Wordmark:** «KINO» con letras angulosas en plata cromada y dos líneas verdes arriba y abajo, como las del subtítulo de la película.
- **Marca (riel cerrado del TV):** una «K» verde dentro de un aro plateado, a la manera del círculo que rodea la «A» de Avengers.

## Archivos

- `kino-plugin.json`: manifiesto con el tema, su logo y el icono (`"icon": "icon.png"`).
- `plugin.js`: pantalla de presentación con un botón para activar el tema.
- `icon.png`: icono 512×512.
- `preview-logos.png`: vista previa de los logos.

## Requisitos

- Kino 0.9.81 o posterior (`apiVersion` 18). Los bordes se ven desde 0.9.82.
- Sin red ni permisos (`"hosts": []`).

## Instalar

1. Sube los archivos a un repositorio de GitHub.
2. En Kino, instala el plugin con `owner/repo`.
3. Activa el tema en **Ajustes ▸ Apariencia** o desde la pantalla **Doomsday**.

## Probar antes de publicar

```
node sdk/validate.mjs .
node sdk/run.mjs --context '{"activeTheme":"avengers-doomsday"}' . screen
```

## Notas

- Fondos oscuros y pares de color que cumplen las protecciones de legibilidad de Kino.
- No cambies el `id` del tema después de publicar.
- Es un trabajo de fans: inspirado en el estilo del título, no reproduce el logo oficial y no está afiliado a Marvel ni a Disney.
