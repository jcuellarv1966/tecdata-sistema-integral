# Acta de cierre · Sprint S24 — Sección Projects

**Plan:** Landing 02 · fase S24  
**Fecha:** 29 de noviembre de 2026  
**Responsables:** Product Owner · Comercial · Desarrollo · QA

## Alcance cerrado

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| LP2-08 | Tres casos públicos agregados y aprobados | Cerrado | `src/data/proyectos.js` |
| LP2-09 | Reutilización de 3 WebP del catálogo | Cerrado | `docs/RECURSOS_GRAFICOS.md` |
| LP2-10 | Sección `#proyectos` con tarjetas y estado vacío | Cerrado | `src/components/Proyectos.jsx`, `PublicHome.jsx` |
| QA-24-01 | Pruebas de la sección | Cerrado | `proyectos.test.js`, `Proyectos.test.jsx`, `e2e/landing-proyectos.spec.js` |

## KPIs del sprint

| KPI | Meta | Resultado |
|---|---:|---:|
| Casos publicados | 3 | 3 |
| Nombres de clientes sin autorización | 0 | 0 |
| Imágenes reutilizadas | 3 WebP del catálogo | 3 |
| Desbordamiento en 390/768/1440 | 0 px | 0 px |

## Pruebas unitarias (Vitest)

| ID | Prueba | Resultado |
|---|---|---|
| UT-LP2-02 | Tres casos, IDs únicos y resúmenes ≤30 palabras | En verde |
| UT-LP2-02b | Tres WebP existentes, únicas y en `/images/` | En verde |
| Complementaria | `Proyectos.test.jsx`: tres tarjetas y estado vacío | En verde |

## QA y compuertas

| Comprobación | Resultado |
|---|---|
| `npm test` | 42/42 en verde (37 previos + 5 nuevos) |
| `npx prettier --check` | Sin incidencias |
| `npm run build` | OK, sin advertencias |
| `npm run test:e2e` | 93/93 en verde (90 regresión + 3 de Projects) |
| `npm run test:visual` | 21 capturas, 0 fallos |

> Nota: la grilla mantiene dos columnas en escritorio para conservar el tamaño canónico de 480 × 280 px de las tarjetas. El ancla `#proyectos`, añadida al menú en S23, ahora tiene contenido real.

## Lecciones aprendidas

1. Extraer `Proyectos` a un componente con prop permite probar el estado vacío con pocas líneas.
2. Las tarjetas `Card` renderizan `<section>`, no `<article>`; las pruebas deben consultar `.card-uniform`.
3. Reutilizar WebP del catálogo evita nuevas verificaciones de licencia y mantiene consistencia visual.

## Estado

**Cerrado.** Siguiente sprint: S25 — Sección Testimonials.  
Firma: Product Owner · Comercial · Desarrollo · QA · Control Interno.
