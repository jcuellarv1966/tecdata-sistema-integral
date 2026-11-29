# Acta de cierre · Sprint S23 — Sección About

**Plan:** Landing 02 · fase S23  
**Fecha:** 29 de noviembre de 2026  
**Responsables:** Product Owner · Desarrollo · QA

## Alcance cerrado

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| LP2-05 | Copy institucional de misión, visión 2030 y sede | Cerrado | `src/data/landingAbout.js` |
| LP2-06 | Maquetación de `#about` con grilla 4/8 en PC y una columna en móvil | Cerrado | `src/pages/PublicHome.jsx` |
| LP2-07 | Reutilización de los tres pilares aprobados en S17 | Cerrado | `#propuesta` anidado dentro de `#about` |
| QA-23-01 | Pruebas de la sección | Cerrado | `src/data/landingAbout.test.js`, `e2e/landing-about.spec.js` |

> Nota LP2-06 (actualizada): la regla R-05 se revisó para permitir **hasta siete etiquetas de primer nivel**. En consecuencia se añadieron «Nosotros» (`/#about`) y «Proyectos» (`/#proyectos`) al menú público, alcanzando siete anclas y conservando el botón de acceso único.

## KPIs del sprint

| KPI | Meta | Resultado |
|---|---:|---:|
| Sección About visible | 1 | 1 |
| Bloques de contenido | 3 como máximo | 3 (Misión, Visión 2030, Sede) |
| axe WCAG AA | 0 violaciones graves | 0 |
| Desbordamiento en 390/768/1440 | 0 px | 0 px |
| Fuente mínima visible | ≥14 px | 14 px |

## Pruebas unitarias (Vitest)

| ID | Prueba | Resultado |
|---|---|---|
| UT-LP2-01 | Tres bloques completos y sin términos reservados | En verde |
| UT-LP2-01b | Los tres pilares conservan los textos aprobados en S17 | En verde |

## QA y compuertas

| Comprobación | Resultado |
|---|---|
| `npm test` | 37/37 en verde (34 previos + 3 nuevos) |
| `npx prettier --check` | Sin incidencias |
| `npm run build` | OK, sin advertencias |
| `npm run test:e2e` | 89/89 en verde (86 regresión + 3 de About) |
| `npm run test:visual` | 21 capturas, 0 fallos; `minFont=14`, `overflow=0`, `pequenos=0` |
| axe en `#about` | 0 violaciones graves |

## Lecciones aprendidas

1. Anidar `#propuesta` dentro de `#about` permite incorporar la sección institucional sin romper las pruebas ni duplicar los pilares.
2. La regla R-05 permite hasta siete etiquetas; superado ese número, el contenido se agrupa en el pie.
3. Usar el texto exacto de la sede en las pruebas evita falsos fallos por coincidencias parciales.

## Estado

**Cerrado.** Siguiente sprint: S24 — Sección Projects.  
Firma: Product Owner · Desarrollo · QA · Control Interno.
