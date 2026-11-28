# Recursos gráficos · SysTecData

Las imágenes se descargan de **Unsplash** (Unsplash License: uso gratuito, incluido uso comercial; la atribución es opcional), se convierten a **WebP** y se autocustodian en `public/images/`. No se usa hotlinking: el navegador solo solicita archivos del propio dominio, por lo que la CSP vigente (`img-src 'self' data: https:`) no necesita cambios.

| Archivo | Uso | Fuente original | Dimensiones | Peso |
|---|---|---|---:|---:|
| `hero-oficina.webp` | Cabecera de la portada | `https://images.unsplash.com/photo-1497366216548-37526070297c` | 1280×560 | 26,3 KB |
| `inmueble-1.webp` | Oferta de tipo Vivienda | `https://images.unsplash.com/photo-1560448204-e02f11c3d0e2` | 800×480 | 24,5 KB |
| `inmueble-2.webp` | Oferta de tipo Comercial | `https://images.unsplash.com/photo-1441986300917-64674bd600d8` | 800×480 | 40,6 KB |
| `inmueble-3.webp` | Oferta de tipo Terreno | `https://images.unsplash.com/photo-1500382017468-9049fed747ef` | 800×480 | 34,3 KB |
| `servicio-inversiones.webp` | Destacado de inversiones | `https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3` | 800×500 | 16,3 KB |
| `servicio-inmuebles.webp` | Destacado inmobiliario | `https://images.unsplash.com/photo-1486406146926-c627a92ad1ab` | 800×500 | 53,5 KB |
| `estado-vacio.webp` | Ilustración de estado vacío | `https://images.unsplash.com/photo-1497366754035-f200968a6e72` | 480×360 | 13,1 KB |

## Reglas de uso

- Convertir a WebP con calidad 76 antes de versionar; peso objetivo < 150 KB por archivo (cumplido en los 7).
- Declarar `width` y `height` para evitar desplazamiento de layout (CLS).
- `loading="lazy"` en todas salvo la imagen de cabecera, que usa `fetchPriority="high"` por ser LCP.
- `alt` descriptivo cuando la imagen comunica información; `alt=""` y `aria-hidden="true"` cuando es decorativa.
- Para sustituir una imagen, actualizar esta tabla con la nueva fuente y licencia.

## Iconografía

Los iconos son vectoriales y no requieren registro de licencia de imagen: se usa `lucide-react` (licencia MIT) con trazo de 1,75 px y tamaños 16/20/24 px, siempre acompañados de texto o `aria-label`.
