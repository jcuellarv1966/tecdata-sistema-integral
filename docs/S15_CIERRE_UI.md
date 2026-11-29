# Cierre del Sprint 15 — Accesibilidad y pruebas

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| UI-19 | axe WCAG AA en 7 rutas y estados vacíos | Cerrado | 7 rutas con datos + 2 rutas con respuesta vacía interceptada; 0 violaciones graves |
| UI-20 | Navegación por teclado y foco visible | Cerrado | E2E recorre 15 tabulaciones, verifica >3 elementos únicos y outline ≥2 px |
| UI-21 | E2E responsive por ruta | Cerrado | 7 rutas × 3 anchos (390/768/1440): overflow 0, elementos fuera de pantalla 0, botones <44 px 0 |
| UI-22 | Capturas de regresión visual | Cerrado | `npm run test:visual`: 21 capturas + `report.json` con métricas por ruta/formato |

## Refactor de soporte

- Se extrajo `e2e/helpers/auth.js` como fuente única de sesiones de prueba; `authenticated-a11y.spec.js` y `responsive.spec.js` lo consumen.
- Nuevo script `scripts/visual-capture.mjs` y comando `npm run test:visual`: levanta Vite si hace falta, captura 7 rutas × 3 formatos y falla si alguna métrica excede los umbrales.

## Resultado de las métricas

| Indicador | Resultado |
|---|---:|
| Desbordamiento horizontal máximo | 0 px |
| Elementos fuera de viewport | 0 |
| Botones < 44 px | 0 |
| Pruebas E2E Playwright | **65 en verde al cierre del sprint; 73/73 en verde el 29/11/2026** |
| Pruebas unitarias | 5 |
| Capturas de regresión | 21 (0 fallos) |

## Residuo menor

La fuente mínima detectada era 12 px en etiquetas secundarias (badges y migas). Se corrigió posteriormente a 14 px en badges, migas y celdas de tabla.

## Siguiente sprint

Sprint 16 — Release y cierre (build/CSP, despliegue Dokploy, manual visual y acta).
