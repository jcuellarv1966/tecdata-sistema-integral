# Acta de cierre del rediseño visual · SysTecData

**Versión liberada:** SysTecData 1.1 (rediseño visual)  
**Fecha:** 28 de noviembre de 2026  
**Responsables:** Gerencia de Producto / Product Owner · Equipo de Desarrollo · Control Interno

## Alcance cerrado

Se declara cerrado el rediseño visual ejecutado en los sprints **S10 a S16**, derivado de `Auditoria_Plan_Estilo_Interfaz_TECDATA.pdf` y de `Sprints_Rediseno_Visual_TECDATA.pdf`.

| Sprint | Resultado |
|---|---|
| S10 Correcciones críticas | 0 px de desbordamiento; contacto y tablas reparados |
| S11 Sistema de diseño | Tokens, componentes únicos e iconos Lucide |
| S12 Recursos gráficos | 16 WebP autocustodiadas y licencias registradas |
| S13 Superficies públicas | Skeletons, contraseña visible, confirmación de pago |
| S14 Superficies internas | Validación por fila, confirmaciones y contexto de KPIs |
| S15 Accesibilidad y pruebas | 65 E2E al cierre del sprint (66 en el acta original); 73 en la verificación del 29/11, axe limpio y 21 capturas |
| S16 Release y cierre | Build, CSP, despliegue, manual visual y esta acta |

## Verificación final

| Ítem | Evidencia |
|---|---|
| Build de producción | OK |
| Pruebas unitarias | 5 |
| Pruebas E2E | 73 declaradas en 5 archivos (66 al cierre del acta; +7 de mejoras posteriores a S16), **73/73 en verde el 29/11/2026** |
| Capturas de regresión | 21, 0 fallos (`npm run test:visual`) |
| axe WCAG AA | 0 violaciones graves en 7 rutas y estados vacíos |
| OWASP ZAP baseline | 0 fallos, 8 advertencias informativas |
| Cabeceras (`npm run verify:headers`) | CSP, HSTS, nosniff, DENY, Referrer-Policy y no-cache → OK |
| Despliegue | Dokploy `done`; HTTPS 200 en dominio canonical |
| Robustez de caché | CSS incrustado + aliases estables para hashes antiguos |

## Documentación generada

- `Manual_Visual_SysTecData.pdf` y `docs/MANUAL_VISUAL.md`
- `Fuentes_Imagenes_Gratuitas_TECDATA.pdf` y `docs/RECURSOS_GRAFICOS.md`
- `Sprints_Rediseno_Visual_TECDATA.pdf` (actualizado con esta acta)
- `docs/F0_CIERRE_UI.md`, `docs/F1_CIERRE_UI.md`, `docs/F2_CIERRE_UI.md`, `docs/S13_CIERRE_UI.md`, `docs/S14_CIERRE_UI.md` y `docs/S15_CIERRE_UI.md`

## Lecciones aprendidas

1. Un HTML sin `Cache-Control` puede dejar assets con hash obsoleto y producir una pantalla sin estilos; se resolvió con no-cache, CSS incrustado y aliases estables.
2. Las tablas densas deben convertirse en tarjetas en móvil para no ocultar acciones críticas.
3. Los estados de carga evitan confundir “cargando” con “sin datos”.
4. Un único componente por tipo de elemento reduce drásticamente las regresiones visuales.

## Mejoras posteriores al acta (29/11/2026)

Con posterioridad a la firma se integraron, sobre `main`, ajustes visuales menores que no reabren los sprints: `c5b5706` (tipografía secundaria y CSP), `6f5baa7` (tarjetas 480×280), `2b13cf1` (imágenes 480×160), `aba0336` (hover del encabezado), `cb49013` y `f703c6a` (vistas de detalle con botón Volver), `01ee70b` y `0d98b41` (menú móvil) y `8ed9231` (iconos del menú). Añadieron 7 E2E: conteo vigente 73, catálogo 16 WebP / 372 KB. Detalle en `SPRINTS_REDISENO_VISUAL.md`.

## Pendientes para el siguiente ciclo

- Ejecutado: badges, migas y celdas de tabla elevadas a 14 px.
- Ejecutado: advertencias ZAP de 8 a 4 (PASS de 60 a 64); quedan 4 informativas de caché, CSP inline y SPA.
- Programar la capacitación presencial y la encuesta de campo (pendientes externos documentados).

**Estado:** cerrado y publicado. Firma: Gerencia de Producto · Desarrollo · Control Interno.
