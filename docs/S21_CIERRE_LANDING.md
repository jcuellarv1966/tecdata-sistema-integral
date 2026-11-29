# Acta de cierre · Sprint S21 — Contacto, QA y release

**Versión liberada:** SysTecData Landing 1.2  
**Fecha:** 29 de noviembre de 2026  
**Responsables:** Product Owner · Desarrollo · QA · Control Interno

## Alcance cerrado

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| LP-16 | Formulario accesible con validación propia y copy honesto | Cerrado | `src/lib/contacto.js`, `src/pages/PublicHome.jsx` |
| LP-17 | Pie con privacidad, términos, acceso y nota de datos agregados | Cerrado | `src/App.jsx`, `src/data/landingCopy.js` |
| LP-18 | axe WCAG AA y recorrido de teclado | Cerrado | `e2e/landing-contacto.spec.js`, `e2e/authenticated-a11y.spec.js` |
| LP-19 | Lighthouse, capturas, E2E completa y verificación de cabeceras | Cerrado | Informes adjuntos y `test-results/visual/report.json` |
| LP-20 | Release 1.2 y acta de cierre | Cerrado | Este documento |
| QA-21-01 | Pruebas de contacto y suite E2E de cierre | Cerrado | `src/lib/contacto.test.js`, `e2e/landing-contacto.spec.js` |

## KPIs del sprint

| KPI | Meta | Resultado |
|---|---:|---:|
| Validación del formulario | 100 % de casos | Nombre, correo y mensaje validados; error junto al campo |
| axe WCAG AA | 0 violaciones graves | 0 |
| Lighthouse (producción) | ≥ 90 en 4 categorías | **96 / 100 / 100 / 92** |
| E2E | Todas en verde | **86/86** |
| Capturas | 21 + landing, 0 fallos | 21, 0 fallos |
| LCP | < 2,5 s | 2,6 s en laboratorio (score 96) |
| INP / CLS | < 200 ms / < 0,1 | TBT 0 ms · CLS 0 |
| Despliegue | HTTPS 200 y cabeceras OK | `resultado=OK` |

## Pruebas unitarias (Vitest)

| ID | Prueba | Resultado |
|---|---|---|
| UT-21-01 | Validación de datos del formulario | En verde |
| UT-21-02 | Copy de confirmación sin promesa de correo | En verde |
| UT-21-03 | Estados accesibles del formulario y toast | En verde (heredada) |
| UT-21-04 | Enlaces legales y de acceso del pie | En verde |

## QA y compuertas

| Comprobación | Resultado |
|---|---|
| `npm test` | 30/30 en verde |
| `npx prettier --check` | Sin incidencias |
| `npm run build` | OK, sin advertencias |
| `npm run test:e2e` | 86/86 en verde |
| `npm run test:visual` | 21 capturas, 0 fallos |
| `npm run verify:headers` | resultado=OK |
| Lighthouse en preview de producción | Performance 96 · Accesibilidad 100 · Buenas prácticas 100 · SEO 92 |

> Nota: la primera medición sobre el servidor de desarrollo dio Performance 55 por el tiempo de arranque de módulos Vite; la medición representativa se hizo sobre `npm run preview` (build de producción) y cumple el umbral. Una corrida intermedia de E2E tuvo 3 fallos por datos externos cambiantes; la corrida final quedó 86/86.

## Lecciones aprendidas

1. El formulario debe usar validación propia para que el mensaje de error sea accesible y consistente; `noValidate` evita que el navegador lo oculte.
2. El copy de confirmación no debe prometer un correo que depende de credenciales externas pendientes.
3. Lighthouse debe ejecutarse sobre el build de producción, no sobre el servidor de desarrollo.
4. Las pruebas que consumen datos públicos reales pueden ser intermitentes; conviene interceptar las rutas cuando se verifica estado vacío.

## Estado

**Cerrado y publicado como versión 1.2.** El ciclo completo de la landing (S17–S21) queda terminado; el dominio canonical permanece en `https://systecdata-62-72-8-25.sslip.io`.  
Firma: Product Owner · Desarrollo · QA · Control Interno.
