# Cierre del Sprint 14 — Superficies internas

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| UI-15 | Intranet: agrupación de acciones y estados de carga | Cerrado | Formulario de carga agrupado (`role="group"`) y skeletons en KPIs y tres tablas; botón con spinner |
| UI-16 | Usuarios: edición en tabla con foco y validación visible | Cerrado | Validación por fila con `aria-invalid`, mensaje en rojo y spinner en Guardar/Crear |
| UI-17 | Finanzas: aprobaciones con jerarquía y feedback | Cerrado | Monto destacado, centro como badge, confirmación antes de aprobar/rechazar y toast |
| UI-18c | KPIs: contexto de metas y estados sin datos | Cerrado | Descripción por indicador, porcentaje alcanzado y badge «Sin datos»/«En seguimiento» |

## Criterios de calidad

- Las tablas siguen convirtiéndose en tarjetas en móvil; las acciones de aprobación permanecen visibles.
- La validación de usuarios es visible junto al campo y no depende solo del color (icono + texto).
- Los botones que ejecutan escrituras muestran estado de carga y deshabilitan durante la operación.
- La navegación por teclado y el foco no se degradaron (axe WCAG AA sin violaciones en las 7 rutas).

## Verificación

- `npm run build` → OK.
- `npm test` → 5 pruebas unitarias.
- Playwright → **37 pruebas E2E en verde**, incluidas validación de usuario y cancelación de la confirmación de aprobación.
- Capturas PC y móvil: `_Documentos_Ciclo_Software/Evidencia_UI/Sprint14/`.

## Siguiente sprint

Sprint 15 — Accesibilidad y pruebas (axe en 7 rutas, teclado, E2E responsive por ruta y capturas de regresión).
