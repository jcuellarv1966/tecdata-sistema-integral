# Auditoría exhaustiva de sprints · SysTecData

**Fecha de auditoría:** 29 de noviembre de 2026  
**Revisión:** 2 · estado actual tras las correcciones de los 13 hallazgos  
**Alcance:** ciclo funcional S0–S9 y ciclo de rediseño visual S10–S16 (17 sprints)  
**Fuentes consultadas:** `docs/*_CIERRE.md`, actas de cierre, `SPRINTS_REDISENO_VISUAL.md`, `AUDITORIA_UI_PLAN.md`, `AUDITORIA_RESIDUALES.md`, `PENDIENTES_EXTERNOS.md`, `GOOGLE_SSO.md`, `NOTIFICACIONES.md`, `OPTIMIZACION_RENDIMIENTO.md`, `DESPLIEGUE_AUTOMATICO.md`, `CAPACITACION.md`, `RECURSOS_GRAFICOS.md`, `MANUAL_VISUAL.md`, historial de Git, `package.json`, workflow de CI, código fuente, specs E2E y evidencia visual.

---

## 1. Resumen ejecutivo

| Indicador | Resultado |
|---|---|
| Sprints auditados | 17 (10 funcionales + 7 de rediseño visual) |
| Tareas con ID documentadas | 129 (91 funcionales + 38 del rediseño; 3 IDs duplicados entre F0/F1) |
| Tareas cerradas | 125 |
| Tareas parciales | 4 (T-015, SP-042, SP-046, T-043) |
| Tareas abiertas que bloqueen la operación | 0 |
| Commits en `main` | 44 tras incorporar las correcciones de esta auditoría, sincronizado con `origin/main` |
| Pruebas unitarias | 5/5 en verde (verificado en esta auditoría) |
| Pruebas E2E | **73/73 en verde**, ejecutadas el 29/11/2026 |
| Build de producción | OK, sin advertencias de tamaño de chunk |
| Estado formal | Release 1.0 cerrada (S9) y rediseño 1.1 cerrado (S16) |
| Hallazgos de esta auditoría | 13 detectados → **13 resueltos y verificados** (revisión 2) |

**Conclusión:** el 100 % de los sprints está ejecutado y cerrado documentalmente. No existen tareas de sprint pendientes de ejecución. Quedan **2 pendientes externos por decisión del usuario** y **6 ítems técnicos parciales/de mejora** (sección 4). Los **13 hallazgos detectados** fueron corregidos el 29/11/2026 (sección 5).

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
| p95 a 500 concurrentes | — | 5,2 s | 3,4 s (keep-alive) / 4,8 s | 0,95 s con 100 sockets reutilizados |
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
| 6 | Latencia extrema a 500 conexiones TCP simultáneas | T-041 (S9), `OPTIMIZACION_RENDIMIENTO.md` | Parcial: 3,4 s frente al objetivo de 3 s (dentro del límite de 10 s del SRS); resuelto para concurrencia realista de navegador (0,95 s) |
| 7 | Alta de usuarios en Supabase Auth | `AUDITORIA_RESIDUALES.md` | Mejora documentada: el formulario exige un UUID existente en `auth.users`; crear primero el usuario en Auth |
| 8 | Revisión formal de Control Interno | `SPRINT1_CIERRE.md` | Actividad de gobierno, explícitamente fuera del backlog de sprint |

**Ninguno de estos puntos bloquea la operación actual**, según el criterio registrado en `PENDIENTES_EXTERNOS.md`.

---

## 5. Hallazgos detectados y su resolución

Todos los hallazgos fueron corregidos el **29/11/2026**. Los cambios quedan en el árbol de trabajo, pendientes de revisión y commit.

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
4. **Rendimiento:** conservar la caché pública; el objetivo de 3 s se cumple con concurrencia realista (0,95 s) y queda en 3,4 s en el escenario extremo de 500 sockets.
5. **Despliegue:** las correcciones de esta auditoría quedan registradas en `main`; el autoDeploy de Dokploy las publica tras el push.

---

## 7. Revisión 2 · verificación del estado actual

Se reejecutó la comprobación completa sobre el estado posterior a las correcciones:

| Comprobación | Resultado |
|---|---|
| Historial Git | 44 commits en `main`, sincronizado con `origin/main`; correcciones incorporadas en el historial |
| `npm test` | 5/5 en verde |
| `npx prettier --check "src/**/*.{js,jsx,css}"` | Todos los archivos cumplen el estilo |
| `npm run build` | OK, sin advertencias; `dist/` y `.env` no versionados |
| `npm run test:e2e` | **73/73 en verde** (14,7 s, 5 archivos) |
| `npm run test:visual` | 21 capturas, 0 fallos |
| `public/images/` | 16 WebP / 372 KB, fuentes y licencias registradas |
| Coherencia documental | Sin valores obsoletos: versión 1.1.0, 73 E2E, 372 KB, IDs UI únicos, flujo `main` → Dokploy |

**Pendientes tras la revisión 2:** los 2 externos y 6 parciales de la sección 4. No aparecieron hallazgos nuevos ni quedan cambios sin versionar.

---

**Dictamen:** el proyecto está **funcionalmente cerrado y operativo** en sus 17 sprints, con los 13 hallazgos corregidos y verificados en dos pasadas. Las acciones restantes son decisiones externas, hardening y adopción futura de staging; no hay desarrollo funcional pendiente del backlog de sprints.
