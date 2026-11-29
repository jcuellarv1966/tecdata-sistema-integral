# Moodboard · Plan 02 de la landing institucional

**Sprint:** S22 · **Fecha de validación:** 29/11/2026  
**Filtros aplicados en galerías:** *Light Colors*, *Big Type*, *Institutions*, *Landing* y *About Us*.  
**Principio:** inspiración de composición y estilo; nunca copia de imágenes, textos ni identidad de terceros.

## 1. Referencias seleccionadas

| # | Referente | URL verificada | Aporte visual |
|---:|---|---|---|
| 1 | Video referente · Cristian Mihai | https://www.youtube.com/watch?v=hlJcYgqDMZg | Estructura de secciones y construcción con Tailwind CSS; capítulos Header, Hero, About, Services, Projects, Testimonials, Contact y Scroll Reveal |
| 2 | Archivo Figma citado en el video | https://www.figma.com/community/file/1093034666472617873 | Composición de una landing de interiorismo; **no accesible** (404 al verificar), se conserva solo como mención del autor |
| 3 | Land-book | https://land-book.com/ | Galería curada, 10.674 ítems; filtros Light Colors, Big Type e Institutions para comparar composiciones reales |
| 4 | Awwwards · Minimal | https://www.awwwards.com/websites/minimal/ | «Balance, alignment and contrast» como filtro estético; minimalismo útil, no vacío |
| 5 | USWDS · Landing page | https://designsystem.digital.gov/templates/landing-page/ | Orden canónico: skip link, header, hero con un CTA, graphic list, CTA final y footer |
| 6 | Inter | https://rsms.me/inter/ | Una sola familia variable, pesos 100–900, variantes *text* y *display*, licencia OFL 1.1 |
| 7 | Unsplash (Help Center) | https://help.unsplash.com/en/articles/2612315-can-i-use-unsplash-images-for-personal-or-commercial-projects | Fuente principal de imágenes: uso gratuito y comercial sin atribución obligatoria al autocustodiar |
| 8 | Pexels License | https://www.pexels.com/license/ | Fuente secundaria: gratuita, modificable y sin atribución obligatoria |
| 9 | Lucide | https://lucide.dev/guide/ · https://lucide.dev/license | 1.600+ iconos SVG con tree-shaking; licencia ISC (subconjunto Feather MIT) |
| 10 | web.dev · Web Vitals | https://web.dev/articles/vitals | LCP < 2,5 s, INP < 200 ms y CLS < 0,1 como límite de la experiencia visual |

> Nota: el buscador web no estuvo disponible en la sesión (HTTP 402). Las URLs se verificaron navegando directamente a las fuentes oficiales; donde el sitio bloqueó el acceso se usó su centro de ayuda o documentación pública, y eso queda indicado.

## 2. Criterios visuales extraídos

| Criterio | Aplicación en TEC DATA |
|---|---|
| Espacio en blanco generoso | Secciones con 64 px en móvil y 96 px en PC; una idea por tarjeta |
| Paleta sobria | Azul real `#0F3D91`, tinta `#0F172A`, superficie `#F8FAFC` y acento teal `#0D9488` (revisión de paleta 29/11/2026) |
| Tipografía editorial | Inter variable con H1 `clamp(32,4vw,48)` y H2 `clamp(24,3vw,32)`; cuerpo 16 px, etiquetas 14 px |
| Jerarquía clara | H1 por página, H2 por sección, H3 por bloque; CTA primario y secundario bien diferenciados |
| Iconografía coherente | Lucide con trazo 1,75 px, siempre acompañado de texto o `aria-label` |
| Imágenes documentales | Fotografía corporativa de oficinas, finanzas e inmuebles; WebP <150 KB y autocustodiadas |
| Microinteracciones | Hover 150–200 ms, foco 100–150 ms, elevación suave de tarjetas y scroll reveal discreto |
| Movimiento accesible | `prefers-reduced-motion: reduce` desactiva transformaciones; contenido visible sin JS |

## 3. Composición propuesta por sección

| Sección | Referencia dominante | Composición |
|---|---|---|
| Hero | USWDS + video | Texto a la izquierda e imagen LCP a la derecha en PC; apilado en móvil; dos CTA |
| About | Video + Awwwards Minimal | Grid 4/8 con tagline breve y tres pilares con icono |
| Services | Video + USWDS graphic list | Tarjetas uniformes de 480 × 280 px con imagen 480 × 160 px |
| Projects | Land-book | Miniaturas con título, resumen de 30 palabras y badge de categoría |
| Testimonials | Awwwards Minimal | Comillas grandes, texto corto, iniciales; sin fotos de personas |
| Contacto | USWDS CTA final | Formulario de dos columnas en PC y una en móvil, con botón primario |

## 4. Reglas de uso del moodboard

1. Las referencias sirven para decidir composición, ritmo y contraste; no para copiar textos ni activos.
2. Toda imagen incorporada debe estar en `RECURSOS_GRAFICOS.md` con fuente, licencia y peso.
3. Si una referencia externa deja de estar disponible, se conserva la decisión derivada y se documenta el cambio.
4. El archivo Figma del video no fue recuperable; no se depende de él para implementar.

**Estado:** moodboard validado por Product Owner el 29/11/2026.
