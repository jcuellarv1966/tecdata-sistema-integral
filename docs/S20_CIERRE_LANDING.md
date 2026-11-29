# Acta de cierre · Sprint S20 — Servicios, inmuebles y mercado

**Versión:** Landing 1.2 · fase L3  
**Fecha:** 29 de noviembre de 2026  
**Responsables:** Product Owner · Desarrollo · QA

## Alcance cerrado

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| LP-12 | Diez servicios agrupados en Empresarial, Inmobiliario y Financiero y capitales | Cerrado | `src/data/servicios.js` (`GRUPOS_SERVICIOS`, `serviciosPorGrupo`) y `src/pages/PublicHome.jsx` |
| LP-13 | Portal inmobiliario con tres ofertas, nota de datos agregados y estado vacío | Cerrado | Sección `#inmuebles` |
| LP-14 | Tres cotizaciones con icono de tendencia, color semántico y aviso de solo lectura | Cerrado | `src/lib/mercado.js` y sección `#mercado` |
| LP-15 | Skeletons, `aria-busy` y transiciones suaves con `prefers-reduced-motion` | Cerrado | `CardSkeleton`, `TableSkeleton` e `index.css` |
| QA-20-01 | Pruebas de catálogo, formatos, tendencias, tabla adaptable y secciones | Cerrado | `servicios.test.js`, `mercado.test.js`, `format.test.js`, `ResponsiveTable.test.jsx`, `e2e/landing-secciones.spec.js` |

## KPIs del sprint

| KPI | Meta | Resultado |
|---|---:|---:|
| Servicios publicados | 10 en 3 grupos | 10 / 3 |
| Ofertas inmobiliarias | 3 | 3 |
| Cotizaciones | 3 agregadas | 3 |
| Tarjetas uniformes | 480 × 280 con imagen 480 × 160 | Verificado |
| Estados de carga | Skeletons visibles durante la consulta | Verificado |
| Desbordamiento / botones pequeños | 0 / 0 | 0 / 0 |

## Pruebas unitarias (Vitest)

| ID | Prueba | Resultado |
|---|---|---|
| UT-20-01 | Diez servicios completos y agrupados sin duplicados | En verde |
| UT-20-02 | Imágenes únicas y rutas `/images/` válidas | En verde |
| UT-20-03 | Formato de precios S/ 85,000.00, 62,000.00 y 41,000.00 | En verde |
| UT-20-04 | Tendencia positiva/negativa y color semántico | En verde |
| UT-20-05 | Rótulos por columna en `ResponsiveTable` | En verde |

## QA y compuertas

| Comprobación | Resultado |
|---|---|
| `npm test` | 26/26 en verde (19 previos + 7 nuevos) |
| `npx prettier --check` | Sin incidencias |
| `npm run build` | OK, sin advertencias |
| `npm run test:e2e` | 82/82 en verde (78 regresión + 4 de secciones) |
| `npm run test:visual` | 21 capturas, 0 fallos; `minFont=14`, `overflow=0`, `pequenos=0` |

> Nota: las tarjetas mantienen la grilla de dos columnas en escritorio para conservar el tamaño canónico de 480 × 280 px exigido por la suite visual. La agrupación por áreas no depende del número de columnas.

## Lecciones aprendidas

1. La agrupación comercial mejoró la lectura del catálogo sin tocar los slugs ni las vistas de detalle.
2. Extraer la lógica de tendencia a `src/lib/mercado.js` permite probar el color semántico sin montar la página.
3. Los estados vacíos deben verificarse con rutas interceptadas, no solo con la Base de datos llena.

## Estado

**Cerrado.** Siguiente sprint: S21 — Contacto, QA y release.  
Firma: Product Owner · Desarrollo · QA · Control Interno.
