# Mapa de arquitectura de la landing page · SysTecData

**Sprint:** S17 · **Estado:** aprobado por Product Owner el 29/11/2026  
**Derivado de:** `Mapa_Sitio_Arquitectura_Informacion_TECDATA.pdf`, `Plan_Trabajo_LandingPage_TECDATA.pdf` y `docs/landing_contenido.md`.

## 1. Secciones de una sola página

| # | ID | Sección | Propósito | Ancla |
|---:|---|---|---|---|
| 1 | `cabecera` | Cabecera | Identidad y navegación | — |
| 2 | `inicio` | Hero | Comunicar el valor en 10 segundos | `/` |
| 3 | `about` | Quiénes somos | Presentar misión, visión 2030 y sede | `/#about` |
| 4 | `propuesta` | Por qué TEC DATA | Generar confianza con tres pilares | — |
| 5 | `servicios` | Servicios | Ordenar los 10 servicios en tres grupos | `/#servicios` |
| 6 | `proyectos` | Proyectos | Mostrar casos públicos agregados | `/#proyectos` |
| 7 | `inmuebles` | Portal inmobiliario | Mostrar tres ofertas agregadas | `/#inmuebles` |
| 8 | `mercado` | Información de mercado | Contextualizar tres cotizaciones | `/#mercado` |
| 9 | `testimonios` | Testimonios | Mostrar experiencia ilustrada con autorización | `/#testimonios` |
| 10 | `contacto` | Contacto | Convertir la visita en solicitud | `/#contacto` |
| 11 | `pie` | Pie institucional | Legal, acceso y cierre de marca | — |

## 2. Navegación principal (7 etiquetas)

| Etiqueta | Destino | Icono Lucide |
|---|---|---|
| Inicio | `/` | `Home` |
| Nosotros | `/#about` | `Users` |
| Servicios | `/#servicios` | `BriefcaseBusiness` |
| Proyectos | `/#proyectos` | `Layers` |
| Inmuebles | `/#inmuebles` | `Building2` |
| Mercado | `/#mercado` | `TrendingUp` |
| Contacto | `/#contacto` | `Mail` |

El botón **Acceder** permanece una sola vez en la cabecera global (R-01). La regla R-05 permite hasta siete etiquetas de primer nivel; el resto de secciones se alcanza por desplazamiento y por enlaces del pie.

## 3. Reglas de navegación aplicadas

| Regla | Aplicación |
|---|---|
| R-01 | Un único botón de inicio de sesión en la cabecera global. |
| R-05 | Hasta siete etiquetas de primer nivel; el resto se agrupa en el pie. |
| R-06 | Profundidad máxima de una página; sin rutas de segundo nivel en la landing. |
| R-09 | Ninguna ruta pública enlaza directamente con una pantalla de intranet o extranet; «Acceder» abre el login. |
| R-10 | Navegación operable por teclado, foco visible y estado de sección activa con `aria-current`. |

## 4. Flujo de la página

```
Cabecera → Hero → Quiénes somos → Propuesta de valor → Servicios → Proyectos → Inmuebles → Mercado → Testimonios → Contacto → Pie
```

- **CTA primario:** «Solicitar información» → `#contacto`.
- **CTA secundario:** «Ver servicios» → `#servicios`.
- **CTA de cierre:** botón de envío del formulario y acceso en el pie.
- **Skip link:** primer elemento enfocable, «Saltar al contenido», apuntando al hero.

## 5. Comportamiento por formato

| Formato | Regla |
|---|---|
| 390 px | Una columna; menú desplegable de 190–200 px con backdrop; CTA visibles sin scroll; tarjetas apiladas; botones ≥ 44 px; campos 16 px. |
| 768 px | Menú completo visible en dos filas (7 anclas); grillas de 2 columnas para servicios e inmuebles; formulario en 2 columnas. |
| 1440 px | Menú completo con `aria-current`; grillas de 3 columnas; ancho máximo 1200 px; hero dividido; secciones con 64–96 px de padding vertical. |

## 6. Criterios de aceptación del mapa

1. Once secciones con IDs únicos y anclas funcionales.
2. Siete etiquetas de menú como máximo, todas con longitud ≤ 5 palabras.
3. Cero enlaces directos a intranet o extranet.
4. Recorrido de teclado sin trampas y foco visible en los tres formatos.
