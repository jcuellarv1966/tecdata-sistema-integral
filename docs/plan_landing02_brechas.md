# Auditoría de brechas · Plan 02 frente al video referente

**Sprint:** S22 · **Fecha:** 29/11/2026  
**Video analizado:** *How To Build A Modern Landing Page Using Tailwind CSS* · Cristian Mihai · 27/06/2025  
**Estado de la app al comparar:** landing 1.2 publicada tras los sprints S17–S21.

## Metodología

Se verificaron título, autor, fecha, capítulos, descripción y comentarios del video. La transcripción no estuvo disponible públicamente; por ello no se atribuyen al autor instrucciones que no consten en esas fuentes. Cada capítulo se clasificó como **cubierto**, **a reforzar** o **nuevo** respecto de la landing 1.2.

## Tabla de brechas

| # | Capítulo | Minuto | Estado | Evidencia en la landing 1.2 | Acción en el plan 02 |
|---:|---|---|---|---|---|
| 1 | Project Intro | 0:00 | Cubierto | Documentos corporativos y del ciclo de software aprobados | Conservar |
| 2 | Project Setup | 3:29 | Cubierto | React + Vite + Tailwind 4, tokens en `designTokens.js` | Conservar |
| 3 | Header | 19:29 | Cubierto | S19: logo compacto y botón de acceso; 5 anclas iniciales, ampliadas a 7 por R-05 revisada | Conservar y ampliar |
| 4 | Hero | 33:48 | Cubierto | S19: LCP, lema, H1 y dos CTA; S21: preload de imagen | Conservar y medir |
| 5 | About | 50:46 | **Nuevo** | La misión y visión existen solo en documentos internos | Implementar en S23 |
| 6 | Services | 1:05:30 | Cubierto | S20: 10 servicios agrupados en 3 áreas | Conservar |
| 7 | Projects | 1:31:00 | **Nuevo** | Existe el portal inmobiliario, pero no una galería de casos | Implementar en S24 |
| 8 | Testimonials | 1:48:30 | **Nuevo** | No hay prueba social | Implementar en S25 con autorización |
| 9 | Contact | 1:57:32 | Cubierto | S21: formulario validado y pie legal | Conservar |
| 10 | Scroll Reveal Animations | 2:14:38 | **Nuevo** | Solo existe hover de tarjetas | Implementar en S26 con movimiento reducido |

## Resumen

- **6 capítulos cubiertos:** Intro, Setup, Header, Hero, Services y Contact.
- **0 capítulos a reforzar** en esta pasada: el hero ya tiene preload y CTA verificados.
- **4 capítulos nuevos:** About, Projects, Testimonials y Scroll Reveal.
- **0 secciones nuevas sin fuente de contenido:** cada una tiene un origen documental aprobado (MOF, servicios públicos o política de autorización).

## Decisiones derivadas

1. No se rehace la cabecera, el hero, los servicios ni el formulario: ya pasaron axe AA, E2E y Lighthouse ≥90.
2. Las secciones nuevas se implementan con los componentes existentes y sin rutas privadas.
3. Los testimonios solo se publican con autorización explícita; si no la hay, se usa el estado vacío aprobado en S25.
4. Scroll Reveal debe desactivarse por completo con `prefers-reduced-motion: reduce`.
