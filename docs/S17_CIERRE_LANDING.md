# Acta de cierre · Sprint S17 — Descubrimiento y copy

**Versión:** Landing 1.2 · fase L0  
**Fecha:** 29 de noviembre de 2026  
**Responsables:** Product Owner · Analista · Desarrollo

## Alcance cerrado

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| LP-01 | Inventario de contenido público | Cerrado | `docs/landing_contenido.md` |
| LP-02 | Copy institucional aprobado | Cerrado | `docs/landing_contenido.md` §6 y `src/data/landingCopy.js` |
| LP-03 | Arquitectura de 8 secciones y 5 anclas | Cerrado | `docs/landing_mapa.md` |
| QA-17-01 | Suite de contenido versionada | Cerrado | `src/data/landingCopy.test.js` |

## KPIs del sprint

| KPI | Meta | Resultado |
|---|---:|---:|
| Contenido público clasificado | 100 % | 100 % |
| Referencias a datos privados en el copy | 0 | 0 |
| Secciones definidas | 8 | 8 |
| Etiquetas de primer nivel | ≤ 5 | 5 |
| Aprobación del copy | Firmada | Firmada |

## Pruebas unitarias (Vitest)

| ID | Prueba | Resultado |
|---|---|---|
| UT-17-01 | Ocho secciones con IDs únicos y anclas correspondientes | En verde |
| UT-17-02 | Sin términos reservados ni identificadores de terceros | En verde |
| UT-17-03 | Cinco etiquetas cortas, destinos únicos y CTA aprobados | En verde |

## QA y compuertas

| Comprobación | Resultado |
|---|---|
| `npm test` | 10/10 en verde (5 vigentes + 5 nuevas agrupadas en UT-17-01 a UT-17-03) |
| `npx prettier --check "src/**/*.{js,jsx,css}"` | Sin incidencias |
| `npm run build` | OK, sin advertencias |
| `npx playwright test --project=chromium` | 73/73 en verde (regresión) |

## Lecciones aprendidas

1. Versionar el copy antes de implementar la interfaz evita reinterpretaciones durante el diseño visual.
2. La distinción entre catálogo comercial público y datos privados debe quedar explícita en el inventario.
3. El copy de confirmación del formulario no debe prometer correo mientras las credenciales externas sigan pendientes.

## Actualización de la regla R-05

Tras el Sprint 23 se revisó R-05 para permitir **hasta siete etiquetas de primer nivel** (antes cinco). El mapa vigente registra diez secciones y siete anclas; los valores de este acta corresponden al estado original del Sprint 17.

## Estado

**Cerrado.** Siguiente sprint: S18 — Sistema visual y activos.  
Firma: Product Owner · Desarrollo · Control Interno.
