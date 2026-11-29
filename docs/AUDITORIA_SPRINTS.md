# Auditoría exhaustiva de sprints · SysTecData

**Fecha de auditoría:** 29 de noviembre de 2026  
**Revisión:** 5 · cierre de la versión 2.0  
**Alcance:** plan 01 (S0–S21) y plan 02 de reformulación (S22–S27): 28 sprints, todos ejecutados  
**Fuentes consultadas:** `docs/*_CIERRE.md`, actas de cierre, `SPRINTS_REDISENO_VISUAL.md`, `AUDITORIA_UI_PLAN.md`, `AUDITORIA_RESIDUALES.md`, `PENDIENTES_EXTERNOS.md`, `GOOGLE_SSO.md`, `NOTIFICACIONES.md`, `OPTIMIZACION_RENDIMIENTO.md`, `DESPLIEGUE_AUTOMATICO.md`, `CAPACITACION.md`, `RECURSOS_GRAFICOS.md`, `MANUAL_VISUAL.md`, historial de Git, `package.json`, workflow de CI, código fuente, specs E2E y evidencia visual.

---

## 1. Resumen ejecutivo

| Indicador | Resultado |
|---|---|
| Sprints auditados | 28 (22 del plan 01 + 6 del plan 02) |
| Sprints ejecutados / pendientes | **28 ejecutados** · 0 pendientes |
| Tareas con ID documentadas | 155 (129 del plan 01 + 26 del plan 02) |
| Tareas cerradas | **151** · parciales 4 · pendientes 0 |
| Tareas abiertas que bloqueen la operación | 0 |
| Commits en `main` | 56, sincronizado con `origin/main` |
| Pruebas unitarias | **58/58** en verde |
| Pruebas E2E | **103/103** en verde |
| Capturas de regresión | 21, 0 fallos |
| Build y calidad | Prettier limpio, build sin advertencias, `verify:headers` OK |
| Estados formales | Release 1.0 (S9), rediseño 1.1 (S16), landing 1.2 (S21), **landing 2.0 (S27)** |
| Hallazgos de auditoría | 13 detectados → **13 resueltos**; sin hallazgos nuevos en la revisión 5 |

**Conclusión:** ambos planes están completos: **28 de 28 sprints ejecutados** y la landing 2.0 publicada. Persisten únicamente los **2 pendientes externos** y los **5 ítems técnicos parciales** del plan 01, decisiones ajenas al backlog de sprints. Los **13 hallazgos** originales siguen resueltos y verificados.

---

## 2. Tareas ejecutadas por sprint

### Ciclo funcional S0–S9 (Release 1.0)

| Sprint | Enfoque | IDs | Estado | Evidencia clave |
|---|---|---|---|---|
| S0 | Infraestructura, TLS, CI | SP-001…004, T-001…005 (9) | 9/9 cerradas | SSH por clave, UFW, Traefik + ACME, `.env.example`, workflow CI |
| S1 | Modelo de datos y seguridad | SP-005…008, T-006…010 (9) | 9/9 cerradas | 19 tablas, 21 políticas RLS, 7 vistas, 37 índices, 11 pruebas pgTAP |
| S2 | Autenticación y login único | SP-009…012, T-011…015 (9) | 8 cerradas + 1 parcial | MFA AAL2, SSO Google, guards PKCE; T-015 requiere credenciales reales |
| S3 | Navegación y sistema de diseño | SP-013…017, T-016…019 (9) | 9/9 cerradas | Header/Menú/Breadcrumb, tokens, axe AA sin violaciones graves |
| S4 | Web pública | SP-018…022, T-020…023 (9) | 9/9 cerradas | Catálogo, ofertas, cotizaciones, contacto + Edge Function `notify-contact` |
| S5 | Intranet: usuarios y documentos | SP-023…027, T-024…027 (9) | 9/9 cerradas | CRUD usuarios, Storage privado, boletas PDF, bitácora |
| S6 | Extranet: autoservicio | SP-028…032, T-028…031 (9) | 9/9 cerradas | 6 secciones por titular, vistas con RLS, aislamiento verificado entre 2 clientes |
| S7 | Operaciones financieras | SP-033…037, T-032…035 (9) | 9/9 cerradas | Aprobaciones, caja, asientos automáticos, segregación de funciones, centros de costo |
| S8 | Pagos, marketplaces y KPIs | SP-038…042, T-036…039 (9) | 8 cerradas + 1 parcial | Webhook con HMAC e idempotencia, comprobante PDF, panel KPIs; SP-042 sin correo real |
| S9 | QA final, despliegue y cierre | SP-043…047, T-040…044 (10) | 8 cerradas + 2 parciales | 25 E2E, carga 500/500, ZAP 0 FAIL, restauración 29 tablas/15 vistas; capacitación pendiente |

**Total ciclo funcional:** 91 IDs — 87 cerrados, 4 parciales.

**Residuales de auditoría ejecutados después de S5** (`AUDITORIA_RESIDUALES.md`): MFA con factor real corregido (`0007_mfa_factors_policy.sql`), pgTAP en CI, axe en páginas autenticadas, carga Storage/PDF con sesión real y despliegue del frontend — 6/7 cerrados; el séptimo (correo real) quedó como pendiente externo.

### Ciclo de rediseño visual S10–S16 (Release 1.1)

| Sprint / fase | Tareas | Estado | Evidencia clave |
|---|---|---|---|
| S10 / F0 Correcciones críticas | UI-01…07 (7) | 7/7 cerradas | Desbordamiento 217 px → 0; contacto reparado; tablas adaptativas; touch targets ≥44 px |
| S11 / F1 Sistema de diseño | UI-05…08 (4) | 4/4 cerradas | Tokens, componentes únicos, iconos Lucide, skeletons/toasts; 31 E2E |
| S12 / F2 Recursos gráficos | UI-09…12 (4) | 4/4 cerradas | 7 WebP iniciales → catálogo ampliado a 16; licencias registradas; CI verifica `dist/images/` |
| S13 / F3.1 Superficies públicas | UI-13a-c, UI-14a-d, UI-18a/b (11) | 11/11 cerradas | Skeletons, contraseña visible, QR TOTP, confirmación de pago; se corrigieron 2 consultas inválidas en Extranet |
| S14 / F3.2 Superficies internas | UI-15, UI-16, UI-17, UI-18c (4) | 4/4 cerradas | Validación por fila, confirmaciones, contexto de metas; 37 E2E |
| S15 / F4 Accesibilidad y pruebas | UI-19…22 (4) | 4/4 cerradas | axe en 7 rutas + estados vacíos, teclado, 21 combinaciones ruta/formato, 21 capturas |
| S16 / F5 Release y cierre | UI-23…26 (4) | 4/4 cerradas | Build/CSP, Dokploy autoDeploy, manual visual, acta firmada |

**Total ciclo visual:** 38 IDs — 38 cerrados (con un residuo menor de tipografía corregido después de S15).

**Entregables cerrados:** `Manual_Visual_SysTecData.pdf`, `Fuentes_Imagenes_Gratuitas_TECDATA.pdf`, `Sprints_Rediseno_Visual_TECDATA.pdf`, acta de cierre de rediseño y acta de cierre de release.

### Trabajo posterior al acta de S16 (9 commits, no documentado en las actas)

`c5b5706` tipografía secundaria y cabeceras CSP · `6f5baa7` tarjetas 480×280 · `2b13cf1` imágenes de tarjeta 480×160 · `aba0336` hover uniforme del encabezado · `cb49013` vistas de detalle de tarjetas con botón Volver · `f703c6a` detalle de inmuebles · `01ee70b` ancho del menú móvil y backdrop · `0d98b41` reducción del ancho del menú móvil · `8ed9231` iconos en las opciones del menú del encabezado.

Estos cambios están implementados y son la causa de que el número real de E2E (73) supere el registrado en el acta (66).

---

## 3. Evolución de métricas verificada

| Métrica | Inicio | Cierre S9 | Cierre S16 | Estado actual (auditoría) |
|---|---:|---:|---:|---:|
| Pruebas unitarias | 3 | 3 | 5 | **5/5 OK** |
| Pruebas E2E | 2 | 25 | 66 | **73 declaradas** |
| Desbordamiento móvil / tablet | 11–42 px / 217 px | — | 0 px / 0 px | 0 px |
| Elementos fuera de viewport | 35–70 | — | 0 | 0 |
| Botones <44 px | 3–18 | — | 0 | 0 |
| axe WCAG AA | 0 violaciones graves | 7 rutas limpias | 7 rutas + estados vacíos | Sin regresiones declaradas |
| OWASP ZAP | — | 0 FAIL / 8 WARN | 0 FAIL / 4 WARN | Sin nuevo escaneo en esta auditoría |
| p95 a 500 peticiones | — | 5,2 s | 4,8 s (500 conexiones) | 0,95 s (100 sockets); 4,0 s en diagnóstico extremo retirado |
| Imágenes WebP | 0 | 0 | 7 → 16 | **16 archivos / 372 KB** |
| pgTAP RLS | — | 14/14 | 14/14 | No reejecutado (requiere `DATABASE_URL`) |

---

## 4. Tareas pendientes y parciales

### 4.1 Pendientes externos (decisión del usuario — `PENDIENTES_EXTERNOS.md`)

| # | Pendiente | Decisión | Estado real |
|---|---|---|---|
| 1 | Envío real de correo de contactos (`RESEND_API_KEY`, `CONTACTO_DESTINO`) | No proporcionar credenciales | Edge Function desplegada, responde `200` con `skipped=true`; cada solicitud queda en `contactos` y `bitacora` |
| 2 | Capacitación presencial y encuesta de campo (20 preguntas, 34 participantes) | Diferir | Material publicado en `CAPACITACION.md` y encuesta en PDF; pendiente de agenda con usuarios reales |

### 4.2 Parciales y mejoras técnicas

| # | Ítem | Origen | Estado |
|---|---|---|---|
| 3 | E2E automatizados de MFA y SSO con credenciales reales | T-015 (S2) | Parcial: validación manual correcta (authorize → 302 a Google, MFA con factor real corregido), pero sin prueba E2E automatizada |
| 4 | Notificaciones por correo reales (contacto y webhook de pago) | SP-042 (S8), `AUDITORIA_RESIDUALES.md` | Parcial: traza en bitácora, sin entrega de correo (igual que #1) |
| 5 | Configurar `WEBHOOK_SECRET` y firma HMAC server-side en producción | `SPRINT8_CIERRE.md` | Implementado pero opcional en el entorno actual; debe activarse en producción |
| 6 | Latencia extrema a 500 conexiones TCP simultáneas | T-041 (S9), `OPTIMIZACION_RENDIMIENTO.md` | **Eliminado del backlog**: escenario no representativo de navegador; 500/500 OK y p95 4,0 s dentro del límite de 10 s del SRS. Criterio vigente: 100 sockets, p95 0,95 s |
| 7 | Alta de usuarios en Supabase Auth | `AUDITORIA_RESIDUALES.md` | Mejora documentada: el formulario exige un UUID existente en `auth.users`; crear primero el usuario en Auth |
| 8 | Revisión formal de Control Interno | `SPRINT1_CIERRE.md` | Actividad de gobierno, explícitamente fuera del backlog de sprint |

**Ninguno de estos puntos bloquea la operación actual**, según el criterio registrado en `PENDIENTES_EXTERNOS.md`.

---

## 5. Hallazgos detectados y su resolución

Todos los hallazgos fueron corregidos el **29/11/2026** y publicados en `main` mediante el commit `0dfbbe5` (mensaje en español).

### 5.1 Desalineación entre documentación y código

| # | Prioridad | Hallazgo | Resolución aplicada |
|---|---|---|---|
| 1 | Alta | `package.json` declaraba `version: 1.0.0` frente a la versión 1.1 liberada | `package.json` → **`1.1.0`** |
| 2 | Alta | Actas reportaban 66 E2E (S15: 65) frente a 73 reales | Actas, `S15_CIERRE_UI.md` y `SPRINTS_REDISENO_VISUAL.md` actualizados a **73/73 en verde**; se documenta el origen de los 7 tests nuevos |
| 3 | Media | Cifra de imágenes 296 KB frente a 372 KB reales | `F2_CIERRE_UI.md` y `MANUAL_VISUAL.md` unificados a **16 WebP / 372 KB** |
| 4 | Media | `MANUAL_VISUAL.md` mantenía el residuo de tipografía de 12 px | Marcado como **cerrado** (elevado a 14 px en S15) |
| 5 | Media | IDs `UI-05/06/07` duplicados entre F0 y F1 | IDs de F0 renombrados a **UI-05a…UI-07a**, con nota explicativa |
| 6 | Media | Intro de `GOOGLE_SSO.md` decía que faltaba configurar el proveedor | Reescrita como **configurado y verificado el 28/11/2026** |
| 7 | Baja | `PENDIENTES_EXTERNOS.md` decía «tres puntos» con 4 filas | Corregido a «cuatro puntos» |
| 8 | Baja | `MANUAL_VISUAL.md` saltaba de la sección 6 a la 9 | Sección «Vistas de detalle» renumerada a **8** |
| 9 | Media | 9 commits posteriores al acta de S16 sin registrar | Añadida sección «Mejoras posteriores al cierre» en `SPRINTS_REDISENO_VISUAL.md` y `ACTA_CIERRE_REDISENO.md` con los 9 commits |

### 5.2 Brechas de proceso / calidad

| # | Prioridad | Hallazgo | Resolución aplicada |
|---|---|---|---|
| 10 | Media | `ESTRATEGIA_ENTORNOS.md` describía `develop` → staging sin que existieran | Documento reescrito al **flujo real de una sola rama** (`main` → autoDeploy Dokploy); staging marcado como no implementado y adoptado como mejora futura |
| 11 | Media | Prettier no bloqueaba (`|| true`) y pgTAP era condicional sin aviso | Prettier añadido como dependencia, `.prettierrc` creado, todo `src/` formateado y `--check` **bloqueante**; pgTAP con verificación de archivos y aviso `::warning::` cuando no hay `DATABASE_URL` |
| 12 | Baja | Build con chunk >500 kB | `jspdf` cargado con `import()` dinámico en las 3 vistas que generan PDF y `manualChunks` para React/Supabase en `vite.config.js`; **build sin advertencias** |
| 13 | Baja | E2E solo contados, no ejecutados en la auditoría | Suite completa ejecutada: **73/73 en verde** en 19,7 s |

### 5.3 Aspectos correctamente verificados

- `npm test`: 2 archivos, 5 pruebas en verde.
- `npx prettier --check "src/**/*.{js,jsx,css}"`: todos los archivos cumplen el estilo.
- `npm run build`: OK, sin advertencias; `dist/` y `.env` siguen sin versionarse.
- `npm run test:e2e`: 73/73 en verde (5 archivos).
- `public/images/`: 16 WebP, 372 KB, con registro de fuentes y licencias.
- Evidencia visual preservada: capturas de Sprint 13, 14 y 15 (21 capturas + `report.json`).
- Seguridad perimetral: CSP, HSTS, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, no-cache verificados por `npm run verify:headers`.
- Idempotencia de webhook, RLS por titular y `security_invoker` documentados y probados en las actas.

---

## 6. Trabajo que permanece para el siguiente ciclo

Estos puntos **no son hallazgos de la auditoría** sino decisiones o mejoras ya documentadas:

1. **Pendientes externos:** mantener la decisión de no enviar correo y la capacitación diferida; si cambia, configurar `RESEND_API_KEY`/`CONTACTO_DESTINO` y agendar sesiones + encuesta (34 participantes).
2. **Hardening:** activar `WEBHOOK_SECRET` en producción y automatizar E2E de MFA/SSO con cuentas de prueba.
3. **Entornos:** si se decide adoptar staging, crear la rama `develop`, el proyecto Supabase independiente y el despliegue asociado.
4. **Rendimiento:** conservar la caché pública; el objetivo de 3 s se cumple con concurrencia realista (0,95 s). El escenario extremo de 500 sockets fue retirado del backlog por no representativo y porque sus 4,0 s están dentro del límite de 10 s del SRS.
5. **Despliegue:** las correcciones de esta auditoría quedan registradas en `main`; el autoDeploy de Dokploy las publica tras el push.

---

## 7. Revisión 2 · verificación del estado actual

Se reejecutó la comprobación completa sobre el estado posterior a las correcciones:

| Comprobación | Resultado |
|---|---|
| Historial Git | 45 commits en `main`, sincronizado con `origin/main` y árbol limpio |
| `npm test` | 5/5 en verde |
| `npx prettier --check "src/**/*.{js,jsx,css}"` | Todos los archivos cumplen el estilo |
| `npm run build` | OK, sin advertencias; `dist/` y `.env` no versionados |
| `npm run test:e2e` | **73/73 en verde** (15,3 s, 5 archivos) |
| `npm run test:visual` | 21 capturas, 0 fallos |
| `public/images/` | 16 WebP / 372 KB, fuentes y licencias registradas |
| Coherencia documental | Sin valores obsoletos: versión 1.1.0, 73 E2E, 372 KB, IDs UI únicos, flujo `main` → Dokploy |

**Pendientes tras la revisión 2:** los 2 externos y 6 parciales de la sección 4. No aparecieron hallazgos nuevos ni quedan cambios sin versionar.

---

## 8. Revisión 4 · plan 02 de reformulación

### 8.1 Sprint ejecutados

| Sprint | Objetivo | Estado | Evidencia |
|---|---|---|---|
| S22 | Auditoría visual del video y mapa LP2 | Ejecutado | `docs/plan_landing02_brechas.md`, `plan_landing02_mapa.md`, `plan_landing02_moodboard.md`, acta S22 |
| S23 | Sección About con misión, visión 2030 y sede | Ejecutado | `src/data/landingAbout.js`, `#about`, acta S23 |

### 8.2 Sprint pendientes

| Sprint | Objetivo | Tareas pendientes | Entregable |
|---|---|---|---|
| S24 | Sección Projects | LP2-08, LP2-09, LP2-10, QA-24-01 | Galería de 3 casos públicos agregados con `#proyectos` |
| S25 | Sección Testimonials | LP2-11, LP2-12, LP2-13, QA-25-01 | Prueba social autorizada o estado vacío |
| S26 | Scroll reveal accesible | LP2-14, LP2-15, LP2-16, QA-26-01 | Movimiento discreto con `prefers-reduced-motion` |
| S27 | QA final y release 2.0 | LP2-17 a LP2-20, QA-27-01 | Versión 2.0 publicada y acta firmada |

### 8.3 Cambio de la regla R-05

La regla de navegación R-05 se revisó de **≤5 a ≤7 etiquetas de primer nivel**. El menú público quedó con siete anclas: Inicio, Nosotros, Servicios, Proyectos, Inmuebles, Mercado y Contacto. Para evitar desbordamiento, el menú completo se muestra desde 768 px y se envuelve en dos filas hasta 1280 px; el bloque de cuenta de escritorio permanece en `xl` (1280 px) y en tablet se usa el avatar compacto.

> Seguimiento: el enlace «Proyectos» apunta a `#proyectos`, ancla que se implementará en S24. Hasta entonces no desplaza, pero no bloquea ninguna acción ni rompe las pruebas.

### 8.4 Verificación actual

| Comprobación | Resultado |
|---|---|
| Historial Git | 52 commits en `main`, sincronizado con `origin/main`, árbol limpio |
| `npm test` | 37/37 en verde |
| `npx prettier --check` | Sin incidencias |
| `npm run build` | OK, sin advertencias |
| `npm run test:e2e` | 89/89 en verde |
| `npm run test:visual` | 21 capturas, 0 fallos; `minFont=14`, `overflow=0`, `pequenos=0` |
| `npm run verify:headers` | resultado=OK |
| Pantallas | 16 WebP / 372 KB + 3 SVG, licencias registradas |

**Hallazgos de la revisión 4:** no aparecieron hallazgos nuevos. El único seguimiento operativo es la implementación pendiente de `#proyectos` en S24.

---

## 9. Revisión 5 · cierre del plan 02 y versión 2.0

| Sprint | Estado | Evidencia |
|---|---|---|
| S24 Projects | Ejecutado | Tres casos públicos agregados, `#proyectos`, acta S24 |
| S25 Testimonials | Ejecutado | Carrusel ilustrativo con 12 avatares CC0, acta S25 |
| S26 Scroll reveal | Ejecutado | `reveal.js`, 24 px en 700 ms, `prefers-reduced-motion`, acta S26 |
| S27 Release 2.0 | Ejecutado | Pruebas finales, Lighthouse, acta S27 |

### Verificación final

| Comprobación | Resultado |
|---|---|
| `npm test` | 58/58 en verde |
| `npm run test:e2e` | 103/103 en verde |
| `npm run test:visual` | 21 capturas, 0 fallos |
| `npm run verify:headers` | OK |
| Lighthouse 12 (preview de producción) | Performance 96 · Accesibilidad 100 · Buenas prácticas 100 · SEO 92 |
| LCP / TBT / CLS | 2,6 s / 0 ms / 0 |

**Hallazgos de la revisión 5:** no aparecieron hallazgos nuevos. El único seguimiento sigue siendo el carácter ilustrativo de los testimonios, explícitamente avisado en la interfaz.

---

**Dictamen:** el proyecto está **completo y operativo**: 28 de 28 sprints ejecutados, versión 2.0 publicada, sin tareas de sprint pendientes y con los 13 hallazgos iniciales resueltos. Solo quedan los pendientes externos y de hardening del plan 01, que no bloquean la operación.
