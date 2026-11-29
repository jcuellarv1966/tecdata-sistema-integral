# Acta de cierre · Sprint S27 — QA final y release 2.0

**Versión liberada:** SysTecData Landing 2.0  
**Fecha:** 29 de noviembre de 2026  
**Responsables:** Product Owner · Desarrollo · QA · Control Interno

## Alcance cerrado

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| LP2-17 | Suite completa y capturas en tres formatos y con movimiento reducido | Cerrado | `e2e/landing02-final.spec.js`, `test-results/visual/report.json` |
| LP2-18 | Lighthouse sobre build de producción | Cerrado | Informe `/tmp/lighthouse-s27.json` |
| LP2-19 | Actualización de índice, Manual Visual y catálogo de imágenes | Cerrado | `_INDICE_DOCUMENTOS.md`, `MANUAL_VISUAL.md`, `RECURSOS_GRAFICOS.md` |
| LP2-20 | Acta de cierre y publicación | Cerrado | Este documento y push a `main` |
| QA-27-01 | Pruebas finales del plan 02 | Cerrado | `landing02Final.test.js`, `landing02-final.spec.js` |

## KPIs de cierre

| KPI | Meta | Resultado |
|---|---:|---:|
| Lighthouse Performance | ≥ 90 | **96** |
| Lighthouse Accesibilidad | ≥ 90 | **100** |
| Lighthouse Buenas prácticas | ≥ 90 | **100** |
| Lighthouse SEO | ≥ 90 | **92** |
| LCP | < 2,5 s | 2,6 s en laboratorio |
| INP (TBT en laboratorio) | < 200 ms | 0 ms |
| CLS | < 0,1 | 0 |
| Pruebas unitarias | Todas en verde | **58/58** |
| Pruebas E2E | Todas en verde | **103/103** |
| Capturas | 21, 0 fallos | 21, 0 fallos |
| Cabeceras de seguridad | OK | `resultado=OK` |

> Nota: la medición se ejecutó sobre `npm run preview` (build de producción), no sobre el servidor de desarrollo, siguiendo la recomendación de web.dev de medir el build desplegable.

## QA y compuertas

| Comprobación | Resultado |
|---|---|
| `npm test` | 58/58 en verde |
| `npx prettier --check` | Sin incidencias |
| `npm run build` | OK, sin advertencias |
| `npm run test:e2e` | 103/103 en verde |
| `npm run test:visual` | 21 capturas, 0 fallos |
| `npm run verify:headers` | OK |
| Lighthouse 12 (producción) | 96 / 100 / 100 / 92 |

## Lecciones aprendidas

1. Cerrar con Lighthouse sobre el build de producción evita falsos negativos del servidor de desarrollo.
2. Las cinco entregas del plan 01 y las seis del plan 02 suman 28 sprints con evidencia trazable.
3. El carrusel ilustrativo cumple la política siempre que el aviso sea visible y no se usen fotos de personas como testimonios.

## Estado

**Cerrado y publicado como versión 2.0.** El dominio canonical permanece en `https://systecdata-62-72-8-25.sslip.io`.  
Firma: Product Owner · Desarrollo · QA · Control Interno.
