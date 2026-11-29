# Política de publicación de testimonios · SysTecData

**Sprint:** S25 · **Fecha:** 29/11/2026 · **Responsable:** Product Owner · Control Interno

## Principio

BRR-05 fue revisada: la web pública **puede mostrar nombres e imágenes de terceros** cuando existe **autorización escrita** y una **licencia de imagen válida**; sigue sin mostrar operaciones privadas. La política de testimonios mantiene la autorización como condición necesaria.

## Reglas

| Regla | Aplicación |
|---|---|
| Autorización | Requerida por escrito antes de publicar; se registra fecha y alcance |
| Identidad | Se puede usar nombre y cargo reales **siempre que haya autorización escrita**; sin ella se usa «Cliente TEC DATA» |
| Imagen | Se pueden usar fotos reales **con consentimiento de la persona y licencia válida**; no se usan fotos de banco de imágenes para simular clientes |
| Contenido | Texto breve, sin cifras privadas ni datos de operaciones |
| Retirada | Ante solicitud del titular, se retira en un plazo máximo de 5 días hábiles |
| Revisión | Cada testimonio se revisa anualmente con Control Interno |

## Plantilla aprobada

> «[Frase breve de experiencia, máximo 25 palabras]»  
> — [Nombre autorizado], [Cargo autorizado]  
> Si no hay autorización: — Cliente TEC DATA

## Estado actual

No hay testimonios autorizados. La sección `#testimonios` muestra el estado vacío:

- **Título:** Aún no publicamos testimonios
- **Descripción:** Cuando contemos con las autorizaciones, compartiremos aquí las experiencias de quienes trabajan con nosotros.

La lista `TESTIMONIOS` en `src/data/testimonios.js` está vacía a la espera de autorizaciones firmadas.

## Carrusel ilustrativo

Para demostrar el componente sin publicar testimonios falsos, la sección muestra un **carrusel de 12 testimonios ilustrativos** (`src/data/testimoniosIlustrativos.js`) con un aviso visible: «Testimonios ilustrativos para demostración. No representan personas reales ni opiniones reales».

| Elemento | Regla aplicada |
|---|---|
| Personas | No se usan fotos de personas reales; se usan 12 avatares SVG ilustrados de DiceBear (estilo Notionists, CC0 1.0) |
| Identidad | Cargos genéricos (Empresa PYMES, Inversionista, Cliente corporativo), sin nombres |
| Licencias | Las fotos de banco de imágenes no se usan para simular clientes: Pexels prohíbe «don't imply endorsement of your product by people or brands on the imagery». Los avatares CC0 se autocustodian y no requieren atribución |
| Reemplazo | Cuando existan autorizaciones reales, el carrusel se sustituye por `Testimonios` con los datos aprobados |

> Referencias verificadas el 29/11/2026: https://www.pexels.com/license/ y https://help.unsplash.com/en/articles/2612315-can-i-use-unsplash-images-for-personal-or-commercial-projects
