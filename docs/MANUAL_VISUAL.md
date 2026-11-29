# Manual visual y guía de componentes · SysTecData

Versión 1.1 · 28 de noviembre de 2026 · Resultado de los Sprints S10–S16.

## 1. Principios

- **Minimalismo:** una idea por tarjeta, mucho espacio en blanco, pocos colores.
- **Legibilidad:** texto ≥14 px en contenidos y 16 px en campos móviles; contraste WCAG AA.
- **Consistencia:** un solo componente por tipo de elemento; nada de estilos ad-hoc por página.
- **Adaptabilidad:** la interfaz se reordena en PC (≥1024 px), tablet (768–1023 px) y móvil (<768 px) sin perder acciones.

## 2. Tokens

Definidos en `src/index.css` (`@theme`) y `src/lib/designTokens.js`.

| Grupo | Valores |
|---|---|
| Color | `brand #0F3D91`, `brand-dark #0A2963`, `brand-soft #EBF1FC`, `accent #0D9488`, `accent-text #0B6E66`, `ink #0F172A`, `muted #475569`, `surface #F8FAFC`, `line #E2E8F0` |
| Semánticos (texto AA) | `success #047857`, `warning #B45309`, `danger #B91C1C` |
| Gráficos y métricas | `capital #0F3D91`, `rentabilidad #10B981`, `proyección #38BDF8`, `alerta #F59E0B`, `riesgo #EF4444` |
| Tipografía | Inter · 12 / 14 / 16 / 20 / 24 / 32 px |
| Espaciado | múltiplos de 4 px: 8, 12, 16, 24, 32 |
| Radios | tarjeta 12 px, control 8 px, pill 999 px |
| Sombras | `shadow-card` 0 1px 2px · `shadow-raised` 0 8px 24px |
| Touch target | 44 px mínimo |
| Tarjeta de contenido | 480 × 280 px (ancho fluido en móvil) |
| Imagen de tarjeta | 480 × 160 px en pantalla (800 × 260 px de fuente) |
| Escala landing (S18) | H1 `clamp(32, 4vw, 48)` · H2 `clamp(24, 3vw, 32)` · cuerpo 16 · etiquetas 14 · secciones 64/96 px · ancho máximo 1200 px · grillas 1/2/3 columnas |
| Scroll reveal (S26, ajustado) | Umbral `0,15` · desplazamiento 24 px · transición 700 ms `ease-out` · contenido visible por defecto · se desactiva con `prefers-reduced-motion: reduce` |

## 3. Componentes

| Componente | Uso | Regla |
|---|---|---|
| `Button` | primary / secondary / light / ghost / danger | Mínimo 44 px; soporta `icon`, `loading` y `disabled` |
| `Card` | contenedor de contenido | Acepta `title`, `subtitle`, `icon`, `thumbnail`, `actions`; aplica elevación suave en hover/foco |
| `Badge` | estados y etiquetas | Tonos `brand`, `accent`, `neutral`, `success`, `warning`, `danger`; nunca solo color |
| `Field` (`Input`, `Select`, `Textarea`) | formularios | Etiqueta persistente o `sr-only`, `help`, `error`, `icon`, `trailing` |
| `EmptyState` / `TableEmpty` | sin datos | Icono o ilustración, titular, descripción y acción opcional |
| `Skeleton` / `CardSkeleton` / `TableSkeleton` | carga | Reemplaza al estado vacío mientras llegan datos |
| `Toast` | confirmaciones | `aria-live="polite"`, auto-cierre a 5 s |
| `ResponsiveTable` | tablas | Tabla en ≥768 px y tarjetas con rótulos por celda en móvil |

### Efecto de tarjetas

Las opciones del encabezado (menú, cuenta, acceso y logo) usan un fondo más cargado al pasar el cursor (`brand-strong` / `brand-soft`) y vuelven a su color original al retirarlo, con transición de 200 ms.

Todas las tarjetas usan la clase `.card-hover`: al pasar el cursor o enfocar un control interno se elevan 2 px, aumentan la sombra y el borde se torna azul institucional, con transición de 240 ms. Con `prefers-reduced-motion: reduce` la animación se desactiva.

Las secciones marcadas con `data-reveal` entran con opacidad y un desplazamiento de 24 px durante 700 ms (`ease-out`) cuando cruzan el 15 % del viewport. `src/lib/reveal.js` añade la clase `reveal-visible` y deja el contenido visible de forma permanente. Si el usuario prefiere movimiento reducido o el módulo no puede iniciarse, el contenido se muestra sin ocultarse.

## 4. Patrones responsive

| Formato | Comportamiento |
|---|---|
| < 640 px | Una columna; menú desplegable a la mitad del ancho con fondo oscurecido; tablas en tarjetas; botones de 44 px |
| 640–1023 px | Menú colapsable, grillas de 2 columnas, formularios en 2 columnas |
| ≥ 1024 px | Menú completo con `aria-current`, grillas de 3 columnas, ancho máximo 1200 px |

## 5. Imágenes e iconos

- Iconos: `lucide-react` (ISC License, con subconjunto derivado de Feather bajo MIT), trazo 1,75 px, 16/20/24 px, siempre con texto o `aria-label`. Cada opción del menú del encabezado incluye un icono a la izquierda del texto.
- Imágenes: 18 WebP autocustodiados en `public/images/` (413,5 KB), 3 SVG de identidad y 12 avatares SVG; fuentes y licencias en `docs/RECURSOS_GRAFICOS.md`.
- Reglas: `width`/`height`, `alt` descriptivo o decorativo, `loading="lazy"` salvo la imagen LCP.
- Hero: bloque a ancho completo de pantalla con carrusel automático de seis WebP, velo `bg-ink/75` y degradado; texto en blanco, CTA claro y botón **Pausar/Reanudar** para cumplir WCAG 2.2.2. Con `prefers-reduced-motion: reduce` no hay rotación ni transición.
- Cabecera sobre el hero: en la portada se renderiza dentro del hero, es fija, usa `z-[100]` para quedar siempre por encima de cualquier componente y su fondo es **totalmente transparente** (sin contenedor semitransparente); el contraste se apoya en el velo oscuro del propio hero. Al superar 40 px de scroll pasa a `bg-white` con texto `text-ink` y botón de acceso `primary`, y al volver arriba recupera el modo transparente. Las opciones del menú son **enlaces de solo texto** con icono, sin fondo de botón. Al hacer clic en el logotipo se navega a `/` y se vuelve al inicio de la página con desplazamiento suave (o inmediato con movimiento reducido). En el resto de rutas la cabecera conserva `bg-brand`.

## 6. Accesibilidad

- axe WCAG AA en 7 rutas y estados vacíos sin violaciones graves.
- Recorrido por teclado con foco visible (outline ámbar de 2 px).
- Sin trampas de foco; `aria-current`, `aria-label`, `role="alert"` y `aria-live` donde corresponde.
- Residuo cerrado: etiquetas secundarias (badges, migas y celdas de tabla) elevadas a 14 px en S15; sin violaciones axe.

## 7. Cómo extender

1. Usar los componentes del sistema; no crear clases nuevas por página.
2. Añadir tokens en `designTokens.js` y `@theme` si aparece un color o medida nuevo.
3. Registrar cualquier imagen nueva en `RECURSOS_GRAFICOS.md`.
4. Ejecutar antes de publicar:

```bash
npm run build
npm test
npx prettier --check "src/**/*.{js,jsx,css}"
npx playwright test --project=chromium
npm run test:visual
npm run verify:headers
```

## 8. Vistas de detalle

Las tarjetas de la portada son interactivas: al hacer clic o pulsar Enter/Espacio abren `/servicios/{slug}` (servicios y destacados) o `/inmuebles/{slug}` (portal inmobiliario) dentro de la misma SPA. La vista muestra imagen, descripción, beneficios y un botón **Volver** que regresa al historial anterior (o al inicio si no hay historial). El contenido de servicios se define en `src/data/servicios.js`; las ofertas se guardan temporalmente en `sessionStorage` para sostener la vista de detalle tras una recarga.
