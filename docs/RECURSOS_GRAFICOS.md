# Recursos gráficos y fuentes libres validadas · SysTecData

Fecha de validación: **28/11/2026**. Las páginas oficiales y las URL de imagen se verificaron con petición HTTP real (`200` y `content-type: image/jpeg` en las candidatas).

## 1. Fuentes evaluadas

| Fuente | Licencia / condiciones | Validación | Recomendación para SysTecData |
|---|---|---|---|
| **Unsplash** | Unsplash License: uso gratuito y comercial, sin atribución obligatoria. Las *API Guidelines* (actualizadas 27/07/2026) exigen atribución solo cuando se usa la API con hotlinking | `images.unsplash.com` → 200 `image/jpeg` | **Fuente principal**. Descargar la imagen, convertirla a WebP y autocustodiarla; así no aplican las reglas de hotlinking de la API |
| **Pexels** | Pexels License: gratuito, sin atribución obligatoria, se permite modificar; no vender copias sin alterar ni usar marcas/personas de forma engañosa | `pexels.com/license/` → 200 | **Fuente secundaria** compatible; misma política de descarga y optimización |
| **Pixabay** | Content License: gratuito, sin atribución obligatoria, se permite modificar; prohíbe venta standalone, uso ilícito o con marcas | `pixabay.com/service/license/` → 200 | Alternativa válida; útil para ilustraciones/vectores |
| **Openverse** | Agrega obras CC y dominio público de >800 M de elementos; **no verifica licencias individuales**, hay que comprobar cada archivo | `openverse.org/about` → 200 | Solo para casos puntuales que requieran CC BY/CC0 con atribución |
| **Wikimedia Commons** | Cada archivo tiene su propia licencia (CC BY, CC BY-SA, GFDL, dominio público); puede exigir atribución, enlace a licencia o compartir igual | `Commons:Reusing_content_outside_Wikimedia` → 200 (editado 02/11/2026) | No recomendado para este proyecto: la gestión de atribución por archivoaumenta la carga operativa |

**Decisión:** mantener Unsplash como fuente única del catálogo activo por consistencia visual y simplicidad de licencia. Pexels y Pixabay quedan aprobadas como fuentes de reemplazo; Openverse/Commons se reservan para necesidades específicas.

## 2. Criterios de consistencia

- Misma fuente y estilo: fotografía corporativa/documental de oficinas, finanzas, inmuebles y reuniones.
- Tonos neutros y claros que no compitan con la paleta `#0F3D91` / `#0D9488`.
- Imágenes de tarjeta uniformes: 800×260 px de fuente, 480×160 px en pantalla para servicios, destacados e inmuebles; cabecera en 1280×560 y destacados en 800×500 de fuente.
- WebP calidad 76, `<150 KB` por archivo, `width`/`height` explícitos y `loading="lazy"` (excepto la imagen LCP).
- Autocustodio en `public/images/`: sin hotlinking, sin dependencia externa y sin cambios en la CSP (`img-src 'self'`).

## 3. Catálogo activo

### Cabecera y destacados

| Archivo | Uso | Fuente | Tamaño |
|---|---|---|---:|
| `hero-oficina.webp` | Cabecera de portada | `photo-1497366216548-37526070297c` | 26,3 KB |
| `servicio-inversiones.webp` | Destacado de inversiones y tarjeta de asesoría | `photo-1611974789855-9c2a0a7236a3` | 16,3 KB |
| `servicio-inmuebles.webp` | Destacado inmobiliario | `photo-1486406146926-c627a92ad1ab` | 53,5 KB |
| `estado-vacio.webp` | Ilustración de estados vacíos | `photo-1497366754035-f200968a6e72` | 13,1 KB |

### Ofertas inmobiliarias

| Archivo | Uso | Fuente | Tamaño |
|---|---|---|---:|
| `inmueble-1.webp` | Vivienda | `photo-1560448204-e02f11c3d0e2` | 24,5 KB |
| `inmueble-2.webp` | Comercial | `photo-1441986300917-64674bd600d8` | 40,6 KB |
| `inmueble-3.webp` | Terreno | `photo-1500382017468-9049fed747ef` | 34,3 KB |

### Tarjetas de productos y servicios

| Archivo | Tarjeta | Fuente | Tamaño |
|---|---|---|---:|
| `servicio-01.webp` | Planes de negocios y factibilidad | `photo-1554224155-6726b3ff858f` | 17,7 KB |
| `servicio-02.webp` | Corretaje de inmuebles | `photo-1560518883-ce09059eeffa` | 8,2 KB |
| `servicio-03.webp` | Gestión de cartera | `photo-1460925895917-afdab827c52f` | 12,5 KB |
| `servicio-04.webp` | Fondo de inversiones | `photo-1522071820081-009f0129c71c` | 18,9 KB |
| `servicio-05.webp` | Pagarés y letras de cambio | `photo-1554224154-26032ffc0d07` | 13,6 KB |
| `servicio-06.webp` | Juntas de efectivo | `photo-1454165804606-c3d57bc86b40` | 15,7 KB |
| `servicio-07.webp` | Líneas de crédito | `photo-1553729459-efe14ef6055d` | 22,1 KB |
| `servicio-08.webp` | Criptomonedas | `photo-1621761191319-c6fb62004040` | 6,1 KB |
| `servicio-09.webp` | Transferencias monetarias | `photo-1563013544-824ae1b704d3` | 8,4 KB |

### Activos nuevos de la landing (Sprint 18)

| Archivo | Uso | Fuente / derivación | Tamaño |
|---|---|---|---:|
| `og-landing.webp` | Imagen Open Graph (1200 × 630) | Derivado de `hero-oficina.webp`, Unsplash `photo-1497366216548-37526070297c` | 24,1 KB |
| `cierre-institucional.webp` | Imagen de cierre visual (1200 × 480) | Derivado de `servicio-inmuebles.webp`, Unsplash `photo-1486406146926-c627a92ad1ab` | 59,5 KB |
| `logo.svg` | Logotipo completo para cabecera y pie | Diseño vectorial propio con colores institucionales | 0,6 KB |
| `logo-compacto.svg` | Versión compacta para móvil | Diseño vectorial propio | 0,3 KB |
| `favicon.svg` | Icono de pestaña | Diseño vectorial propio | 0,2 KB |

Los dos WebP nuevos mantienen la licencia Unsplash de sus imágenes de origen (uso gratuito y comercial, sin atribución obligatoria al autocustodiarlas). Los tres SVG son creación propia del proyecto.

### Reutilización en casos de Projects (Sprint 24)

| Archivo | Uso nuevo | Fuente / derivación |
|---|---|---|
| `servicio-01.webp` | Caso «Asesoría empresarial» | Unsplash `photo-1554224155-6726b3ff858f` |
| `servicio-02.webp` | Caso «Soluciones inmobiliarias» | Unsplash `photo-1560518883-ce09059eeffa` |
| `servicio-04.webp` | Caso «Mercado de capitales» | Unsplash `photo-1522071820081-009f0129c71c` |

No se incorporaron archivos nuevos: los tres casos reutilizan WebP ya registrados, con `alt` descriptivo y carga diferida.

### Reutilización en Testimonials (Sprint 25)

| Archivo | Uso nuevo | Fuente / derivación |
|---|---|---|
| `estado-vacio.webp` | Ilustración del estado vacío de testimonios | Unsplash `photo-1497366754035-f200968a6e72` |

No se incorporaron archivos nuevos: la ilustración ya estaba registrada y se usa con `alt=""` y carga diferida.

**Nota sobre el carrusel (actualización posterior):** BRR-05 fue revisada y permite nombres e imágenes de terceros con autorización escrita y licencia válida. Aun así, las licencias de Pexels y Unsplash prohíben usar sus fotos de personas para sugerir respaldo comercial, por lo que no se usaron para simular clientes. El carrusel actual usa iniciales genéricas y un aviso explícito de que son testimonios ilustrativos; se sustituirá cuando se reciban testimonios reales autorizados con sus imágenes licenciadas.

### Avatares ilustrados del carrusel (S25)

| Fuente | Estilo | Licencia verificada | Archivos | Peso |
|---|---|---|---|---:|
| DiceBear HTTP API | Notionists (remix de Notionists by Zoish) | **CC0 1.0** (dominio público) | 12 SVG en `public/images/avatares/` | 180 KB |

No son fotografías: son ilustraciones vectoriales generadas con semillas `testimonio-01` a `testimonio-12`, autocustodiadas y con `alt=""` por ser decorativas. No requieren atribución. Fuente verificada: https://www.dicebear.com/licenses/ (acceso 29/11/2026).

### Reutilización en el carrusel del hero (actualización posterior)

| Archivo | Uso en el hero | Fuente / derivación |
|---|---|---|
| `hero-oficina.webp` | Imagen 1 e imagen LCP (precargada) | Unsplash `photo-1497366216548-37526070297c` |
| `servicio-inversiones.webp` | Imagen 2 · análisis de inversiones | Unsplash `photo-1611974789855-9c2a0a7236a3` |
| `servicio-inmuebles.webp` | Imagen 3 · edificios | Unsplash `photo-1486406146926-c627a92ad1ab` |
| `inmueble-1.webp` | Imagen 4 · vivienda | Unsplash `photo-1560448204-e02f11c3d0e2` |
| `inmueble-3.webp` | Imagen 5 · terreno urbano | Unsplash `photo-1500382017468-9049fed747ef` |
| `cierre-institucional.webp` | Imagen 6 · panorama institucional | Derivado de `photo-1486406146926-c627a92ad1ab` |

No se descargaron imágenes nuevas: las seis son WebP ya registrados, con velo oscuro para garantizar contraste AA del texto superpuesto.

Total del catálogo WebP: **18 archivos / 413,5 KB**.

## 4. Reglas de mantenimiento

1. Para sustituir una imagen, usar una fuente de la tabla 1, verificar HTTP 200 y registrar ID/licencia en este documento.
2. Convertir a WebP antes de versionar; peso objetivo <150 KB.
3. Verificar que la imagen no muestre marcas o personas reconocibles en contexto comercial sensible.
4. Si se usa Openverse/Commons, añadir una columna de atribución con autor, licencia y enlace.
5. El comando `npm run test:visual` comprueba que las imágenes cargan y que no hay desbordamiento en los tres formatos.
