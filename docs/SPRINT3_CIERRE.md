# Cierre del Sprint 3 — Navegación y sistema de diseño

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| SP-013 | Cabecera global con botón Login único | Cerrado | Componente `Header` con botón único y menú de cuenta |
| SP-014 | Menús por entorno y ruta de migas | Cerrado | `Menu.jsx` con ítems públicos, intranet y extranet; `Breadcrumb.jsx` integrado en `App` |
| SP-015 | Sistema de diseño Tailwind y componentes | Cerrado | `@theme` con tokens, componentes `Button`, `Card` y `Badge` |
| SP-016 | Accesibilidad: foco visible y contraste 4.5:1 | Cerrado | `:focus-visible` y token `muted` ajustado a #596467 (5.62:1); axe WCAG AA sin violaciones graves |
| SP-017 | Responsive desde 360 a 1024 px | Cerrado | Menú móvil con `aria-expanded`; pruebas sin desbordamiento en 360/768/1024 |
| T-016 | Componentes `Header`, `Menu` y `Breadcrumb` | Cerrado | Tres componentes creados e integrados |
| T-017 | Tokens de color y tipografía | Cerrado | `@theme` en `index.css` |
| T-018 | Botón Login y menú de cuenta | Cerrado | Header con estados sesión/no sesión |
| T-019 | Pruebas de accesibilidad y responsive | Cerrado | `e2e/accessibility.spec.js` y `e2e/responsive.spec.js` |

## Verificación

- `npm run build` → OK.
- `npm test` → 3 pruebas unitarias.
- Playwright → 10 pruebas E2E en verde.
- axe-core → sin violaciones `serious` ni `critical` en páginas pública y de login.
