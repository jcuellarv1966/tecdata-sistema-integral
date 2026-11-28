# Auditoría de interfaz y plan de estilo visual · SysTecData

Informe ejecutivo: `_Documentos_Ciclo_Software/Auditoria_Plan_Estilo_Interfaz_TECDATA.pdf`  
Evidencia: `_Documentos_Ciclo_Software/Evidencia_UI/`

## Hallazgos críticos (P0)

1. **Acciones inalcanzables en móvil.** A 390 px, los botones Aprobar/Rechazar de `/intranet/finanzas` quedan fuera del viewport. Hay 35–70 elementos fuera de pantalla en vistas autenticadas.
2. **Cabecera congestionada en tablet.** A 768 px, 7 enlaces + correo + 2 botones generan 217 px de desbordamiento horizontal; el correo se trunca y los botones se parten en dos líneas.
3. **Formulario público de contacto roto.** `PublicHome.jsx` invoca `supabase.from('contactos')` pero solo importa `publicSupabase` → `ReferenceError` al enviar.

## Hallazgos P1/P2

- Estilos ad-hoc por página; 10–18 botones por vista con altura < 44 px.
- Sin imágenes ni iconos; portada y servicios son listas de texto.
- Fuente mínima de 12 px y campos etiquetados solo con placeholder.
- Estados vacíos y errores sin acción; JSON crudo visible en *Mi portafolio*.
- Identidades mostradas como prefijos UUID (`Compra 9d241f93`).
- Sin skeletons de carga, estado activo en el menú ni semántica visual en KPIs.
- Pruebas responsive limitadas a `/` y sin verificación de touch targets.
- Advertencia en consola: dos clientes GoTrue comparten la misma storage key; asignar `storageKey` distinta al cliente público.

## Sistema propuesto

- Tokens: verde `#2F6B68`, dorado `#A98552`, tinta `#1E2A33`, superficie `#F4F6F5`, línea `#D8DEDC`.
- Componentes únicos: `Button`, `Input`, `Card`, `Badge`, `EmptyState`, `Skeleton`, `DataTable`, `Toast`.
- Iconos: Lucide React (MIT), trazo 1.75 px, siempre acompañados de texto o `aria-label`.
- Imágenes: 7 WebP de Unsplash/Pexels descargadas a `public/images/`, <150 KB, `alt` descriptivo y `loading="lazy"`. Licencias registradas en `docs/RECURSOS_GRAFICOS.md`.

## Responsive

| Formato | Regla |
|---|---|
| < 640 px | Una columna, menú de icono, tablas convertidas a tarjetas, acciones de 44 px |
| 640–1023 px | Menú colapsable, grillas de 2 columnas, scroll horizontal etiquetado |
| ≥ 1024 px | Menú completo con `aria-current`, grillas de 3 columnas, ancho máximo 1200 px |

## Plan (7 semanas)

| Fase | Entregable | Aceptación |
|---|---|---|
| F0 Correcciones críticas | Contacto, tablas y cabecera corregidos | 0 px de desbordamiento en 7 vistas × 3 formatos |
| F1 Sistema de diseño | Tokens y componentes + Lucide | Un solo componente por tipo; 0 botones < 44 px |
| F2 Recursos gráficos | WebP + registro de licencias | 7 imágenes optimizadas con alt |
| F3 Rediseño por superficie | 7 pantallas rediseñadas | Revisión visual en los 3 formatos |
| F4 Accesibilidad y pruebas | ≥30 E2E + axe | 0 violaciones; 100% de acciones alcanzables |
| F5 Despliegue y cierre | Release visual 1.1 | HTTPS 200 y acta de cierre |

**Estado:** plan y fuentes de imágenes aprobados el 28/11/2026. F0, F1, F2 y los Sprints 13, 14 y 15 ejecutados y verificados; ver `F0_CIERRE_UI.md`, `F1_CIERRE_UI.md`, `F2_CIERRE_UI.md`, `S13_CIERRE_UI.md`, `S14_CIERRE_UI.md` y `S15_CIERRE_UI.md`. Resta S16.
