# Secuencia de Sprints · Rediseño visual de SysTecData

Documento ejecutivo: `_Documentos_Ciclo_Software/Sprints_Rediseno_Visual_TECDATA.pdf`  
Origen: `Auditoria_Plan_Estilo_Interfaz_TECDATA.pdf` (plan aprobado el 28/11/2026).

La secuencia continúa el ciclo funcional S0–S9. Cada sprint dura una semana y termina con build, pruebas y demostración en PC (1440 px), tablet (768 px) y móvil (390 px).

| Sprint | Fase | Semana | Estado | Commit / siguiente acción |
|---|---|---:|---|---|
| S10 | F0 Correcciones críticas | 1 | Ejecutado | `05184ac` |
| S11 | F1 Sistema de diseño | 2 | Ejecutado | `821aa4a` |
| S12 | F2 Recursos gráficos | 3 | Ejecutado | `399a093`, `c35bdbe` |
| S13 | F3.1 Superficies públicas y acceso | 4 | Ejecutado | `S13_CIERRE_UI.md` |
| S14 | F3.2 Superficies internas | 5 | Ejecutado | `S14_CIERRE_UI.md` |
| S15 | F4 Accesibilidad y pruebas | 6 | Ejecutado | `S15_CIERRE_UI.md` |
| S16 | F5 Release y cierre | 7 | Ejecutado | `ACTA_CIERRE_REDISENO.md` |

## S10 — Correcciones críticas (ejecutado)

UI-01 contacto, UI-02 tablas adaptativas, UI-03 cabecera, UI-04 etiquetas y touch targets, más ajustes de GoTrue y contraste. Aceptación: 0 px de desbordamiento, 0 elementos fuera de viewport, 0 botones <44 px en móvil.

## S11 — Sistema de diseño (ejecutado)

UI-05 tokens, UI-06 componentes base, UI-07 iconos Lucide, UI-08 estados vacíos/skeleton/toast. Aceptación: un componente por tipo y 0 botones <44 px en los tres formatos.

## S12 — Recursos gráficos (ejecutado)

UI-09 a UI-12: 7 WebP de Unsplash autocustodiadas, licencias registradas, carga diferida y verificación en CI. Aceptación: 7 imágenes <150 KB y `/images/hero-oficina.webp` sirviendo `image/webp`.

## S13 — Superficies públicas y de acceso (ejecutado)

11 tareas cerradas; ver `S13_CIERRE_UI.md`. Se corrigió además una consulta inválida que mostraba un error permanente en Extranet.

UI-13 portada, UI-14 acceso/MFA, UI-18a skeletons en extranet, UI-18b microinteracciones en pagos. Aceptación: revisión visual en tres formatos y sin regresiones funcionales.

## S14 — Superficies internas (ejecutado)

Ver `S14_CIERRE_UI.md`. Incluye estados de carga, validación por fila, confirmaciones y contexto de metas.

UI-15 intranet, UI-16 usuarios, UI-17 finanzas, UI-18c KPIs. Aceptación: mismos criterios visuales y navegación por teclado sin saltos en tablas convertidas.

## S15 — Accesibilidad y pruebas (ejecutado)

Ver `S15_CIERRE_UI.md`. Incluye axe en estados vacíos, teclado, 24 combinaciones ruta/formato y capturas de regresión.

UI-19 axe en 7 rutas y estados vacíos, UI-20 teclado, UI-21 E2E responsive por ruta, UI-22 capturas de regresión. Aceptación: 0 violaciones y ≥35 E2E en verde.

## S16 — Release y cierre (ejecutado)

Ver `ACTA_CIERRE_REDISENO.md`. Rediseño visual cerrado y publicado como versión 1.1.

UI-23 build y CSP, UI-24 despliegue Dokploy, UI-25 manual visual, UI-26 acta de cierre. Aceptación: HTTPS 200, TLS válido, caché en HIT y acta aprobada.

## Reglas

- Sin cambios funcionales durante el rediseño; solo presentación, estados y microinteracciones.
- Push a `main` previa aprobación del Product Owner al cierre de cada sprint.
- Cada sprint adjunta capturas en los tres formatos a su acta.

## Estado verificado y mejoras posteriores al cierre (29/11/2026)

Tras la firma del acta de S16 se integraron mejoras visuales menores sobre la misma rama `main`. Se registran aquí para mantener trazabilidad; no reabren ningún sprint:

| Commit | Mejora |
|---|---|
| `c5b5706` | Tipografía secundaria y refuerzo de cabeceras CSP |
| `6f5baa7` | Tarjetas de contenido uniformes de 480 × 280 px |
| `2b13cf1` | Imágenes de tarjeta uniformes de 480 × 160 px |
| `aba0336` | Hover uniforme de las opciones del encabezado |
| `cb49013` | Vistas de detalle de tarjetas con botón Volver |
| `f703c6a` | Detalle de inmuebles con botón Volver |
| `01ee70b` | Ancho del menú móvil corregido y backdrop |
| `0d98b41` | Reducción a la mitad del ancho del menú móvil |
| `8ed9231` | Iconos en las opciones del menú del encabezado |

Estas mejoras añadieron 7 pruebas E2E: el conteo vigente es **73 pruebas en 5 archivos** (frente a las 66 del acta), **73/73 en verde el 29/11/2026**. El catálogo gráfico quedó en **16 WebP / 372 KB**.
