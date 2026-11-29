# Inventario de contenido público · Landing page SysTecData

**Sprint:** S17 · **Estado:** aprobado por Product Owner el 29/11/2026  
**Fuentes:** Manual de Identidad Visual, Brief/Charter, Estudio de Viabilidad (P01–P10), BRD (BRR-05), SRS-F-P03, Mapa de Sitio, `src/pages/PublicHome.jsx` y `src/data/servicios.js`.

## 1. Datos institucionales

| Dato | Valor aprobado | Uso en la landing | Clasificación |
|---|---|---|---|
| Razón social | TEC DATA S.A.C. | H1 del hero y pie | Público |
| Lema | Alta tecnología en inversiones rentables | Eyebrow del hero y pie | Público |
| Misión | Asesorar en finanzas, valoración de empresas y gerencia estratégica, entregando instrumentos que optimicen los recursos de los clientes en un entorno global competitivo. | Sección «Por qué TEC DATA» (versión resumida) | Público |
| Visión | Ser empresa líder en el mercado objetivo para 2030, reconocida por confiabilidad, calidad y seguridad en servicios financieros y de asesoría. | Sección «Por qué TEC DATA» (versión resumida) | Público |
| Sede | Urb. Cáceres Aramayo Mza. D prima Lote 50, Nuevo Chimbote, Ancash, Perú | Sección Contacto y pie | Público |
| Copy de propuesta | Información, asesoría e intermediación para PYMES, inversionistas y empresarios. | Descripción del hero | Público |
| Sectores | Asesoría empresarial, inmobiliario, asesoría financiera, mercado de dinero y mercado de capitales | Pillares y agrupación de servicios | Público |

## 2. Catálogo de 10 productos y servicios (SRS-F-P03)

| # | Servicio | Descripción pública | Grupo |
|---:|---|---|---|
| 1 | Planes de negocios y estudios de factibilidad | Diagnóstico, modelo y viabilidad de su proyecto. | Empresarial |
| 2 | Corretaje de inmuebles | Compraventa y gestión de propiedades. | Inmobiliario |
| 3 | Asesoría en inversiones financieras | Estrategias y acompañamiento financiero. | Financiero |
| 4 | Gestión de inversiones | Seguimiento y diversificación de instrumentos. | Financiero |
| 5 | Oferta de participaciones en Fondo de Inversiones | Acceso a fondos de inversión colectiva. | Financiero |
| 6 | Pagarés, letras de cambio e instrumentos de mesa de dinero | Instrumentos de mesa de dinero y descuento. | Financiero |
| 7 | Organización y gestión de juntas de efectivo | Coordinación y control de juntas de efectivo. | Financiero |
| 8 | Líneas de crédito para capital de trabajo | Financiamiento para capital de trabajo. | Empresarial |
| 9 | Oferta de criptomonedas | Operaciones con activos digitales. | Financiero |
| 10 | Transferencias monetarias | Remesas y transferencias nacionales. | Financiero |

> Nota de clasificación: el catálogo comercial es público y no incluye precios, clientes ni operaciones. El detalle de cada servicio se mantiene en `src/data/servicios.js` y en las vistas ya existentes.

## 3. Ofertas inmobiliarias agregadas

| Inmueble | Ubicación | Tipo | Precio | Imagen |
|---|---|---|---:|---|
| Local comercial en Nuevo Chimbote | Nuevo Chimbote, Ancash | Comercial | S/ 85,000 | `inmueble-2.webp` |
| Departamento en zona céntrica | Chimbote, Ancash | Vivienda | S/ 62,000 | `inmueble-1.webp` |
| Terreno urbano | Samanco, Ancash | Terreno | S/ 41,000 | `inmueble-3.webp` |

Regla: se publican solo título, ubicación, tipo, precio e imagen. No se muestran propietarios, contratos ni pagos (viabilidad P03).

## 4. Cotizaciones de referencia

| Instrumento | Valor | Variación | Uso |
|---|---:|---:|---|
| Índice general BVL | 1250.45 | +1.25 | Sección Mercado |
| Dólar referencial | 3.72 | -0.18 | Sección Mercado |
| Tasa mesa de dinero | 4.85 | +0.05 | Sección Mercado |

Regla: datos agregados con fecha de actualización; sin carteras ni identidad de clientes (viabilidad P05).

## 5. Funciones públicas incluidas / excluidas

| ID | Función pública | Incluida en la landing |
|---|---|---|
| P01 | Presentación institucional y datos de contacto | Sí |
| P02 | Catálogo de productos y servicios | Sí |
| P03 | Ofertas inmobiliarias públicas | Sí, agregadas |
| P04 | Catálogo de la bolsa electrónica | Solo como cotizaciones agregadas |
| P05 | Cotizaciones e índices de referencia | Sí |
| P06 | Información de seminarios y canales de contacto | Solo el formulario de contacto |
| P07 | Formulario de contacto y suscripción | Sí, sin creación de acceso |
| P10 | Aviso de privacidad, términos y acceso a login | Sí, en el pie y la cabecera |

**Excluidas por BRR-05 (revisada) y el criterio de cierre del entorno público:** facturas, contratos, carteras, aportes, boletas y cualquier operación privada. Los nombres e imágenes de terceros se permiten únicamente con autorización escrita y licencia de imagen válida.

## 6. Copy aprobado (versionado en `src/data/landingCopy.js`)

| Elemento | Texto aprobado |
|---|---|
| Marca | TEC DATA S.A.C. |
| Lema | Alta tecnología en inversiones rentables |
| H1 | TEC DATA S.A.C. |
| Descripción del hero | Información, asesoría e intermediación para PYMES, inversionistas y empresarios. |
| CTA primario | Solicitar información → `#contacto` |
| CTA secundario | Ver servicios → `#servicios` |
| Pilar 1 | Asesoría empresarial · Diagnóstico, planes de negocios y acompañamiento para decidir con información. |
| Pilar 2 | Soluciones inmobiliarias · Corretaje, tasación y gestión de propiedades con seguimiento cercano. |
| Pilar 3 | Mercado de capitales · Instrumentos de inversión y financiamiento para distintos perfiles. |
| Contacto | Hablemos de su proyecto · Complete el formulario y registraremos su solicitud para darle seguimiento. |
| Confirmación | Registramos su solicitud. Le contactaremos pronto. |
| Pie | Privacidad · Términos · Acceso · Contenido público y datos agregados. Sin información de terceros. |

> El envío real de correo depende de credenciales externas pendientes (`RESEND_API_KEY`, `CONTACTO_DESTINO`). El copy de confirmación no promete un correo enviado; la solicitud queda registrada en `contactos` y `bitacora`.
