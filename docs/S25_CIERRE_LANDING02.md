# Acta de cierre · Sprint S25 — Sección Testimonials

**Plan:** Landing 02 · fase S25  
**Fecha:** 29 de noviembre de 2026  
**Responsables:** Product Owner · Control Interno · Desarrollo · QA

## Alcance cerrado

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| LP2-11 | Política de autorización y cargo genérico | Cerrado | `docs/politica_testimonios.md`, `src/data/testimonios.js` |
| LP2-12 | Tarjetas con comillas, texto, iniciales e icono Quote | Cerrado | `src/components/Testimonios.jsx` |
| LP2-13 | Estado vacío elegante y honesto | Cerrado | `#testimonios` en `PublicHome.jsx` |
| QA-25-01 | Pruebas de la sección | Cerrado | `testimonios.test.js`, `Testimonios.test.jsx`, `e2e/landing-testimonios.spec.js` |

## KPIs del sprint

| KPI | Meta | Resultado |
|---|---:|---:|
| Testimonios sin autorización | 0 | 0 |
| Estado vacío accesible | 1 | 1 |
| axe WCAG AA | 0 violaciones graves | 0 |
| Desbordamiento a 390 px | 0 px | 0 px |

## Pruebas unitarias (Vitest)

| ID | Prueba | Resultado |
|---|---|---|
| UT-LP2-03 | Política exige autorización y prohíbe nombres e imágenes | En verde |
| UT-LP2-03b | Estado vacío con título y descripción honesta | En verde |
| Complementaria | `Testimonios.test.jsx`: estado vacío y tarjeta autorizada | En verde |

## QA y compuertas

| Comprobación | Resultado |
|---|---|
| `npm test` | 48/48 en verde (42 previos + 6 nuevos) |
| `npx prettier --check` | Sin incidencias |
| `npm run build` | OK, sin advertencias |
| `npm run test:e2e` | 96/96 en verde (93 regresión + 3 de Testimonials) |
| `npm run test:visual` | 21 capturas, 0 fallos |
| axe en `#testimonios` | 0 violaciones graves |

## Lecciones aprendidas

1. Una lista vacía y una política explícita evitan publicar pruebas sociales no autorizadas.
2. Centralizar los textos del estado vacío en la política permite probarlos sin duplicar cadenas.
3. El componente `Testimonios` acepta datos por prop, por lo que el estado autorizado se prueba sin modificar la app.

## Adenda · Carrusel ilustrativo

Tras el cierre se añadió un carrusel de **12 testimonios ilustrativos** para demostrar la sección. BRR-05 fue revisada y permite nombres e imágenes de terceros con autorización escrita y licencia válida; aun así, las licencias de Pexels y Unsplash prohíben usar sus fotos de personas para simular respaldo comercial, por lo que no se usaron. El componente muestra un aviso visible: «Testimonios ilustrativos para demostración. No representan personas reales ni opiniones reales». Los avatares son 12 SVG ilustrados de DiceBear (estilo Notionists, CC0 1.0) autocustodiados en `public/images/avatares/`, no fotografías. Los testimonios reales usarán el componente `Testimonios` cuando se reciban autorizaciones, nombres, cargos e imágenes licenciadas.

## Estado

**Cerrado.** Siguiente sprint: S26 — Scroll reveal y responsive.  
Firma: Product Owner · Control Interno · Desarrollo · QA.
