# Acta de cierre · Sprint S19 — Cabecera, hero y propuesta de valor

**Versión:** Landing 1.2 · fase L2  
**Fecha:** 29 de noviembre de 2026  
**Responsables:** Product Owner · Desarrollo · QA

## Alcance cerrado

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| LP-08 | Cabecera con logo compacto, 5 anclas con iconos y `aria-current`, botón único «Iniciar sesión» | Cerrado | `src/components/Header.jsx` |
| LP-09 | Hero con `hero-oficina.webp` como LCP, lema, H1 y CTA «Solicitar información» / «Ver servicios» | Cerrado | `src/pages/PublicHome.jsx` + `src/data/landingCopy.js` |
| LP-10 | Tres pilares en `brand-soft` con iconos Lucide | Cerrado | Sección `#propuesta` en `PublicHome.jsx` |
| LP-11 | Tipografía visible mínima de 14 px | Cerrado | Todas las clases `text-xs` substituidas por `text-sm` en `src/` |
| LP-22 | Skip link, `scroll-margin-top` para anclas y reflow a 320 px | Cerrado | `src/App.jsx`, `src/index.css`, `e2e/landing.spec.js` |
| QA-19-01 | Suite E2E de landing y prueba unitaria de cabecera | Cerrado | `e2e/landing.spec.js`, `src/components/Header.test.jsx` |

## KPIs del sprint

| KPI | Meta | Resultado |
|---|---:|---:|
| Desbordamiento en 390/768/1440 | 0 px | 0 px |
| Botones < 44 px | 0 | 0 |
| Fuente mínima visible | ≥ 14 px | 14 px |
| CTA visibles sin scroll | 2 | 2 |
| LCP | < 2,5 s | Imagen LCP con `fetchPriority=high` y `width`/`height` |
| axe WCAG AA | 0 violaciones graves | 0 en 7 rutas |

## Pruebas unitarias (Vitest)

| ID | Prueba | Resultado |
|---|---|---|
| UT-19-01 | Cabecera: logotipo, 5 anclas, `aria-current` y botón de acceso | En verde |
| UT-19-02 | Textos de CTA aprobados en `landingCopy.js` | En verde (heredada) |
| UT-19-03 | Estados de `Button` (variantes, `loading`, `disabled`) | En verde (heredada) |
| UT-19-04 | Touch target 44 y foco ámbar en tokens | En verde (heredada) |

## QA y compuertas

| Comprobación | Resultado |
|---|---|
| `npm test` | 19/19 en verde (16 previos + 3 nuevos) |
| `npx prettier --check` | Sin incidencias |
| `npm run build` | OK, sin advertencias |
| `npm run test:e2e` | 78/78 en verde (73 regresión + 5 de landing) |
| `npm run test:visual` | 21 capturas, 0 fallos; `minFont=14`, `overflow=0`, `pequenos=0` |
| Reflow 320 px | Sin desbordamiento en la nueva prueba E2E |
| Consola del navegador | Sin errores de página |

> Nota: la prueba de teclado de `authenticated-a11y.spec.js` se ajustó para aceptar el skip link como primer elemento enfocable, manteniendo la comprobación de outline ≥ 2 px. Lighthouse queda programado para el cierre del Sprint 21.

## Lecciones aprendidas

1. El skip link cambia el orden de foco global; las pruebas de teclado deben reflejarlo explícitamente.
2. Elevar la tipografía mínima a 14 px es seguro si se aplica de forma sistemática y se verifica con el reporte visual.
3. Mantener el `alt` y la ruta de la imagen LCP evita regresiones en las pruebas de recursos gráficos.

## Actualización de la regla R-05

La cabecera se entregó con cinco anclas en S19. R-05 se revisó posteriormente para permitir **siete etiquetas** y en el Sprint 23 se añadieron «Nosotros» y «Proyectos», manteniendo el botón de acceso único y el foco visible.

## Estado

**Cerrado.** Siguiente sprint: S20 — Servicios, inmuebles y mercado.  
Firma: Product Owner · Desarrollo · QA · Control Interno.
