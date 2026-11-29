# Pendientes externos · decisión del usuario

| Pendiente | Decisión | Estado |
|---|---|---|
| Envío real de correo (`RESEND_API_KEY`, `CONTACTO_DESTINO`) | No proporcionar credenciales | La Edge Function sigue respondiendo `200` con `skipped=true`; cada solicitud queda registrada en `contactos` y `bitacora` |
| Capacitación presencial y encuesta de campo | Diferir | Material publicado en `docs/CAPACITACION.md` y encuesta en `_Documentos_Ciclo_Software`; pendiente de agenda con usuarios reales |
| Despliegue automatizado en Dokploy | Ejecutar | Aplicación GitHub con autoDeploy y `Dockerfile`; ver `DESPLIEGUE_AUTOMATICO.md` |

El escenario extremo de 500 sockets simultáneos se retiró del backlog: no representa el comportamiento de un navegador y sus 4,0 s de p95 están dentro del límite de 10 s del SRS. Ver `OPTIMIZACION_RENDIMIENTO.md`.

Estos tres puntos no bloquean la operación actual del sistema y quedan documentados para el siguiente ciclo de gobierno.
