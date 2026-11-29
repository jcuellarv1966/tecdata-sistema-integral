# Acta de cierre · Sprint S18 — Sistema visual y activos

**Versión:** Landing 1.2 · fase L1  
**Fecha:** 29 de noviembre de 2026  
**Responsables:** Product Owner · Diseño · Desarrollo

## Alcance cerrado

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| LP-04 | Escala tipográfica, espaciado, roles y grilla de la landing | Cerrado | `src/lib/designTokens.js` (`tokens.landing`) y `docs/MANUAL_VISUAL.md` |
| LP-05 | Logotipo completo, versión compacta y reglas de uso | Cerrado | `public/images/logo.svg`, `logo-compacto.svg` |
| LP-06 | Favicon, meta description, canonical y Open Graph | Cerrado | `index.html` |
| LP-07 | Auditoría del catálogo, `og-landing.webp` e imagen de cierre | Cerrado | `public/images/og-landing.webp`, `cierre-institucional.webp`, `docs/RECURSOS_GRAFICOS.md` |
| LP-21 | Corrección de licencia de Lucide (ISC + subconjunto Feather MIT) | Cerrado | `docs/MANUAL_VISUAL.md` |
| QA-18-01 | Suite de activos y metadatos | Cerrado | `src/lib/assets.test.js`, `src/lib/designTokens.test.js` |

## KPIs del sprint

| KPI | Meta | Resultado |
|---|---:|---:|
| Contraste de tokens | 4,5:1 texto / 3:1 gráficos | Verificado con axe AA |
| Catálogo WebP vigente | 16 archivos / 372 KB | 16 originales conservados |
| Activos nuevos | 5 (2 WebP + 3 SVG), < 150 KB c/u | 24,1 / 59,5 / 0,6 / 0,3 / 0,2 KB |
| Licencias registradas | 100 % | 18 WebP + 3 SVG registrados |
| Propiedades Open Graph | 4 obligatorias + 4 recomendadas | 11 etiquetas OG/canonical/description |

## Pruebas unitarias (Vitest)

| ID | Prueba | Resultado |
|---|---|---|
| UT-18-01 | Escala landing en `designTokens.js` | En verde |
| UT-18-02 | 18 WebP, tamaño < 150 KB y 3 SVG presentes | En verde |
| UT-18-03 | Favicon, descripción y 7 propiedades OG en `index.html` | En verde |
| UT-18-04 | Catálogo registrado y licencia ISC de Lucide | En verde |

## QA y compuertas

| Comprobación | Resultado |
|---|---|
| `npm test` | 16/16 en verde (10 previos + 6 nuevos) |
| `npx prettier --check` | Sin incidencias |
| `npm run build` | OK, sin advertencias |
| `npm run test:e2e` | 73/73 en verde |
| `npm run test:visual` | 21 capturas, 0 fallos |
| `npm run verify:headers` | resultado=OK |
| Favicon y og:image en local | HTTP 200 |

## Lecciones aprendidas

1. Derivar las imágenes sociales desde activos ya licenciados evita nuevas búsquedas y mantiene la consistencia visual.
2. La corrección de la licencia de Lucide demuestra que las fichas de herramientas deben verificarse contra la fuente oficial.
3. Los metadatos Open Graph deben probarse con petición HTTP real, no solo con inspección del archivo.

## Estado

**Cerrado.** Siguiente sprint: S19 — Cabecera, hero y propuesta de valor.  
Firma: Product Owner · Diseño · Desarrollo · Control Interno.
