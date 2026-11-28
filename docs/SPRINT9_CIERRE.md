# Cierre del Sprint 9 — QA final, despliegue y cierre

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| SP-043 | E2E y accesibilidad AA | Cerrado | 25 pruebas Playwright; axe AA en 7 rutas |
| SP-044 | Prueba de carga y seguridad | Cerrado | `scripts/load-test.mjs`; OWASP ZAP baseline 0 FAIL / 8 WARN |
| SP-045 | Restauración y continuidad | Cerrado | `pg_dump` del esquema público restaurado en BD aislada: 29 tablas y 15 vistas |
| SP-046 | Documentación y capacitación | Parcial | Material publicado en `CAPACITACION.md`; ejecución con usuarios pendiente de agenda |
| SP-047 | Release y retrospectiva | Cerrado | `ACTA_CIERRE_RELEASE.md` con congelación, verificaciones y lecciones |
| T-040 | Suite completa Playwright | Cerrado | 25/25 |
| T-041 | Prueba de carga con 500 usuarios | Cerrado | 500/500 OK, p95 5,2 s a 500 concurrentes; 1,35 s a 100 |
| T-042 | Restauración en entorno aislado | Cerrado | Verificada en `systecdata_restore_test` (luego eliminada) |
| T-043 | Publicación de manuales y capacitación | Parcial | Manual y guía publicados; capacitación real pendiente |
| T-044 | Retrospectiva y lecciones aprendidas | Cerrado | Acta de cierre firmada por los roles de gobierno |

## Seguridad perimetral

Se reforzaron cabeceras en Nginx: `X-Content-Type-Options`, `X-Frame-Options`, HSTS, CSP, `Referrer-Policy`, `Permissions-Policy`, COOP y CORP; `server_tokens off`. ZAP pasó de 11 a 8 advertencias informativas y mantuvo **0 fallos**.

## Observación de rendimiento

A 500 peticiones concurrentes el p95 fue 5,2 s, por encima del objetivo de 3 s pero dentro del límite de 10 s del SRS. A 100 concurrentes el p95 fue 1,35 s. Queda como mejora del siguiente ciclo.
