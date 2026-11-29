# Cierre de F0 — Correcciones críticas de interfaz

Plan aprobado por el usuario el 28 de noviembre de 2026, incluidas las fuentes de imágenes libres (Unsplash/Pexels) para F2.

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| UI-01 | Reparar formulario público de contacto | Cerrado | Se importa `supabase` junto a `publicSupabase`; E2E confirma el registro |
| UI-02 | Tablas adaptativas | Cerrado | `ResponsiveTable` apila 16 tablas como tarjetas con rótulos por celda en <768 px |
| UI-03 | Cabecera adaptable | Cerrado | Menú colapsable hasta 1024 px, avatar con menú de cuenta, logo sin salto de línea |
| UI-04 | Controles táctiles y etiquetas | Cerrado | `aria-label` en todos los campos; min-height 44 px y 16 px de fuente en móvil |
| UI-05a | Doble cliente GoTrue | Cerrado | `storageKey` propio para el cliente público |
| UI-06a | Legibilidad de datos | Cerrado | Composición del portafolio en texto; referencias de compra con etiqueta |
| UI-07a | Contraste del menú activo | Cerrado | `bg-brand-dark` en el elemento activo (4.4 → >4.5:1) |

> Nota de auditoría (29/11/2026): los IDs UI-05 a UI-07 de esta fase se renombraron a UI-05a–UI-07a para evitar la colisión con los IDs UI-05…08 del sistema de diseño (F1/S11).

## Métricas antes / después

| Indicador | Antes | Después |
|---|---:|---:|
| Desbordamiento en móvil | 11–42 px | **0 px** |
| Desbordamiento en tablet | 217 px | **0 px** |
| Elementos fuera de viewport | 35–70 | **0** |
| Botones < 44 px en móvil | 3–18 | **0** |
| Violaciones axe WCAG AA | 0 | **0** |

## Verificación

- `npm run build` → OK.
- `npm test` → 3 pruebas unitarias.
- Playwright → **28 pruebas en verde**, incluidas `sin desbordamiento y acciones visibles en finanzas a 390px / 768px` y `formulario público de contacto registra la solicitud`.
- Medición DOM en 5 vistas × 3 formatos: desbordamiento 0, elementos fuera de pantalla 0, botones pequeños 0 en móvil.

## Pendiente de F1 en adelante

Sistema de diseño completo (iconos Lucide), imágenes WebP, estados vacíos con ilustración y rediseño por superficie.
