# Mapa de ejecución del plan 02 · SysTecData

**Sprint:** S22 · **Fecha:** 29/11/2026 · **Estado:** aprobado por Product Owner  
**Fuente:** `Plan_Trabajo_LandingPage02_TECDATA.pdf` y `Sprints_LandingPage02_TECDATA.pdf`.

## 1. Sprint S22 — Arranque y auditoría visual

| ID | Tarea | Responsable | Evidencia |
|---|---|---|---|
| LP2-01 | Inventario y clasificación de los 10 capítulos del video | Analista | `docs/plan_landing02_brechas.md` |
| LP2-02 | Selección de 5–8 referencias visuales y moodboard | Diseño | `docs/plan_landing02_moodboard.md` |
| LP2-03 | Aprobación de nombres, anclas y alcance | Product Owner | Este documento |
| LP2-04 | Mapa LP2 con responsables, KPIs y pruebas | Analista | Este documento |
| QA-22-01 | Suite de estructura del plan | Desarrollo | `src/data/planLanding2.test.js` |

**KPIs:** 10/10 capítulos traducidos · 0 secciones nuevas sin fuente de contenido · 5–8 referencias visuales · alcance firmado.

## 2. Sprint S23 — Sección About

| ID | Tarea | Entregable |
|---|---|---|
| LP2-05 | Copy de misión, visión 2030 y sede | Texto aprobado |
| LP2-06 | Maquetación con grilla 4/8 en PC y una columna en móvil | `#about` |
| LP2-07 | Tres pilares reutilizados, sin imágenes nuevas | Bloques institucionales |
| QA-23-01 | `landingAbout.test.js` + `e2e/landing-about.spec.js` | Pruebas |

## 3. Sprint S24 — Sección Projects

| ID | Tarea | Entregable |
|---|---|---|
| LP2-08 | Tres casos públicos agregados y aprobados por Comercial | Casos |
| LP2-09 | Reutilización de 3 WebP del catálogo, con registro de uso | Miniaturas |
| LP2-10 | Tarjetas y EmptyState sin identidad de terceros | `#proyectos` |
| QA-24-01 | `proyectos.test.js` + `e2e/landing-proyectos.spec.js` | Pruebas |

## 4. Sprint S25 — Sección Testimonials

| ID | Tarea | Entregable |
|---|---|---|
| LP2-11 | Política de autorización y plantilla de cargo genérico | Política |
| LP2-12 | Tarjetas con comillas, iniciales e icono Quote | `#testimonios` |
| LP2-13 | Estado vacío elegante y honesto | EmptyState |
| QA-25-01 | `testimonios.test.js` + `e2e/landing-testimonios.spec.js` | Pruebas |

## 5. Sprint S26 — Scroll reveal y responsive

| ID | Tarea | Entregable |
|---|---|---|
| LP2-14 | `src/lib/reveal.js` con IntersectionObserver y umbral 0,15 | Módulo |
| LP2-15 | `@media (prefers-reduced-motion: reduce)` y contenido visible sin JS | Reglas CSS |
| LP2-16 | Verificación 390/768/1440, reflow 320 px y zoom 400 % | Informe visual |
| QA-26-01 | `reveal.test.js` + `e2e/landing-reveal.spec.js` | Pruebas |

## 6. Sprint S27 — QA final y release 2.0

| ID | Tarea | Entregable |
|---|---|---|
| LP2-17 | Suite completa y capturas en tres formatos y con reduce | Evidencia |
| LP2-18 | Lighthouse sobre build de producción | Informe |
| LP2-19 | Actualización de índice, Manual Visual y catálogo de imágenes | Documentación |
| LP2-20 | Acta de cierre y publicación en Dokploy | Versión 2.0 |
| QA-27-01 | `landing02Final.test.js` + `e2e/landing02-final.spec.js` | Pruebas |

## Reglas comunes

1. No se modifica intranet ni extranet.
2. Las siete anclas públicas permitidas por R-05 y el botón de acceso único se conservan.
3. Toda imagen nueva debe verificarse y registrarse en `RECURSOS_GRAFICOS.md`.
4. Cada sprint cierra con build, Prettier, Vitest, Playwright, capturas y verificación de cabeceras.
5. Si una sección no tiene contenido aprobado, se publica con estado vacío elegante.
