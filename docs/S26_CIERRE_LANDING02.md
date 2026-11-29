# Acta de cierre · Sprint S26 — Scroll reveal y responsive

**Plan:** Landing 02 · fase S26  
**Fecha:** 29 de noviembre de 2026  
**Responsables:** Desarrollo · QA · Product Owner

## Alcance cerrado

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| LP2-14 | `src/lib/reveal.js` con IntersectionObserver y umbral 0,15 | Cerrado | `src/lib/reveal.js` |
| LP2-15 | Regla `@media (prefers-reduced-motion: reduce)` y contenido visible sin JS | Cerrado | `src/index.css`, `docs/MANUAL_VISUAL.md` |
| LP2-16 | Verificación 390/768/1440, reflow 320 px y zoom 400 % | Cerrado | `e2e/landing-reveal.spec.js`, `test:visual` |
| QA-26-01 | Pruebas unitarias y E2E del reveal | Cerrado | `reveal.test.js`, `landing-reveal.spec.js` |

## KPIs del sprint

| KPI | Meta | Resultado |
|---|---:|---:|
| Desbordamiento | 0 px en 390/768/1440 y 320 px | 0 px |
| Botones <44 px | 0 | 0 |
| Fuente mínima visible | ≥14 px | 14 px |
| Transformaciones con movimiento reducido | 0 | 0 |
| axe WCAG AA | 0 violaciones graves | 0 |

## Pruebas unitarias (Vitest)

| ID | Prueba | Resultado |
|---|---|---|
| UT-LP2-04 | Umbral 0,15, desplazamiento 24 px y duración 700 ms | En verde |
| UT-LP2-04b | `debeActivarReveal(true)` devuelve `false` | En verde |
| Complementaria | Sin IntersectionObserver no se marca `js-reveal` | En verde |

## QA y compuertas

| Comprobación | Resultado |
|---|---|
| `npm test` | 56/56 en verde (53 previos + 3 nuevos) |
| `npx prettier --check` | Sin incidencias |
| `npm run build` | OK, sin advertencias |
| `npm run test:e2e` | 101/101 en verde (98 regresión + 3 de reveal) |
| `npm run test:visual` | 21 capturas, 0 fallos |

## Decisiones de implementación

1. El contenido es visible por defecto; solo se oculta cuando `reveal.js` activa la clase `js-reveal`.
2. La animación es decorativa: al entrar en viewport se añade `reveal-visible` de forma permanente.
3. Con `prefers-reduced-motion: reduce`, el módulo no se activa y CSS fuerza opacidad 1 y transform none.
4. Se marcaron con `data-reveal` las secciones About, Propuesta, Servicios, Proyectos, Inmuebles, Mercado, Testimonios y Contacto.
5. Ajuste posterior: el desplazamiento pasó de 12 px a 24 px y la duración de 240 ms a 700 ms (`ease-out`) para hacer la animación más perceptible, sin afectar la preferencia de movimiento reducido.

## Lecciones aprendidas

1. Ocultar por CSS sin un interruptor controlado por JS dejaría el contenido invisible si el observador falla.
2. El equivalente a zoom 400 % se validó con viewport de 320 px, según WCAG 1.4.10.
3. `emulateMedia({ reducedMotion: 'reduce' })` permite probar la preferencia del sistema de forma determinista.

## Estado

**Cerrado.** Siguiente sprint: S27 — QA final y release 2.0.  
Firma: Desarrollo · QA · Product Owner · Control Interno.
