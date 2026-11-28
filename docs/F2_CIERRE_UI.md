# Cierre de F2 — Recursos gráficos

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| UI-09 | Selección y licencias | Cerrado | 7 imágenes de Unsplash con fuente y licencia en `docs/RECURSOS_GRAFICOS.md` |
| UI-10 | WebP optimizadas | Cerrado | 7 archivos en `public/images/`, 13–53 KB c/u, 228 KB en total |
| UI-11 | Alt y lazy loading | Cerrado | `alt` descriptivo o decorativo, `width`/`height`, `loading="lazy"` salvo cabecera (`fetchPriority="high"`) |
| UI-12 | Registro de fuentes | Cerrado | Tabla de origen, dimensiones y peso por archivo |

## Integración en la interfaz

- Portada: cabecera dividida con imagen corporativa en PC y apilada en móvil.
- Dos tarjetas destacadas con imágenes de inversiones e inmuebles.
- Tarjetas de inmuebles con imagen según el tipo (Vivienda / Comercial / Terreno).
- Estado vacío del portal inmobiliario con ilustración.
- CSP de Nginx sin cambios: las imágenes se sirven desde el propio dominio (`img-src 'self'`).

## Verificación

- `npm run build` → OK; `dist/images/` contiene los 7 WebP.
- `npm test` → 5 pruebas unitarias.
- Playwright → **32 pruebas E2E en verde**, incluida `recursos gráficos locales cargan y usan carga diferida`.
- Revisión visual en PC (1440 px) y móvil (390 px): imágenes nítidas, sin desbordamiento y con carga diferida.
- Corrección de despliegue: el `Dockerfile` ahora copia `public/`, sin lo cual la imagen devolvía el fallback SPA (`text/html`). CI verifica `dist/images/hero-oficina.webp` tras el build; `docker build` validado con imágenes dentro de la imagen final.
- Ampliación posterior (28/11/2026): catálogo ampliado a **16 WebP / 296 KB** con 9 miniaturas nuevas para las tarjetas de servicios. Fuentes validadas y criterios en `docs/RECURSOS_GRAFICOS.md` y en `_Documentos_Ciclo_Software/Fuentes_Imagenes_Gratuitas_TECDATA.pdf`.
