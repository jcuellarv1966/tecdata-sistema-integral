# Cierre de F1 — Sistema de diseño e iconografía

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| UI-05 | Tokens formales | Cerrado | `src/lib/designTokens.js` + `@theme` en `src/index.css` (paleta, radios, sombras, espaciado, breakpoints) |
| UI-06 | Componentes base únicos | Cerrado | `Button`, `Card`, `Badge`, `Field` (Input/Select/Textarea), `EmptyState`, `Skeleton`, `Toast`, `ResponsiveTable` |
| UI-07 | Iconografía Lucide | Cerrado | `lucide-react` en cabecera, menú, migas, botones, KPIs, tarjetas y estados vacíos |
| UI-08 | Estados y feedback | Cerrado | `EmptyState`/`TableEmpty`, skeletons de carga y notificaciones toast con `aria-live` |

## Cambios relevantes

- Se eliminaron las clases CSS ad-hoc `.btn-primary`, `.btn-secondary` y `.card`: todos los botones y tarjetas pasan por los componentes del sistema.
- Todos los formularios usan etiquetas persistentes (o `sr-only` en tablas compactas), `aria-describedby` para ayuda/error y fuente de 16 px en móvil.
- Los botones miden al menos 44 px en los tres formatos; se añadió `objetivos táctiles mínimos` como prueba E2E en 390, 768 y 1440 px.
- Los mensajes de éxito se muestran en toast y los errores usan color semántico `danger` con icono.
- El menú activo usa `bg-brand-dark` para cumplir contraste AA.

## Verificación

- `npm run build` → OK.
- `npm test` → **5 pruebas unitarias** (2 nuevas para tokens).
- Playwright → **31 pruebas E2E en verde**, axe WCAG AA sin violaciones en las 7 rutas.
- Revisión visual en PC y móvil: portada con iconos por servicio, aprobaciones con iconos Aprobar/Rechazar, KPIs con icono por indicador.

## Siguiente fase

F2 — Recursos gráficos: 7 imágenes WebP de Unsplash/Pexels autocustodiadas en `public/images/` y licencias registradas.
