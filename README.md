# Bitácora · página web

Página de presentación de [Bitácora](https://github.com/mauriciomartinez0/bitacora), la app personal de agenda, hábitos, cartas y gastos.

Sitio estático en **Astro 5**, con CSS propio (paneles de vidrio, un solo acento, modo claro y oscuro según el sistema). Se publica en Vercel (preset Astro, sin configuración extra). El dominio va en `site` de `astro.config.mjs`.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm install` | Instala las dependencias |
| `npm run dev` | Servidor local en `http://localhost:4321` |
| `npm run build` | Compila el sitio en `dist/` |
| `npm run preview` | Sirve la compilación localmente |
| `npm run check` | Revisa tipos y plantillas |

## Estructura

- `src/pages/` — `index.astro` y `404.astro`.
- `src/components/` — una sección por archivo: Nav, Hero, SinCulpa, Funciones, Cartas, Pulso, Ruta y Footer.
- `src/styles/global.css` — tokens de diseño y clases base (`.glass`, `.btn`, `.reveal`).

## Accesibilidad y rendimiento

- Respeta `prefers-reduced-motion` y `prefers-reduced-transparency` (el vidrio se vuelve sólido).
- El desenfoque baja en pantallas pequeñas.
