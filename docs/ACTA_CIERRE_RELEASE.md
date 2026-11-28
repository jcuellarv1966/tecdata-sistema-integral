# Acta de cierre y retrospectiva · Sprint 9

**Versión liberada:** SysTecData 1.0 (horizonte 2030)  
**Fecha:** 28 de noviembre de 2026  
**Responsable:** Gerencia General / Product Owner

## Congelación

El alcance funcional se congeló al cierre del Sprint 8. Desde entonces solo se aceptaron correcciones de seguridad, privilegios y configuración (`0007`, `0010`), sin nuevas funcionalidades.

## Verificaciones de cierre

| Prueba | Resultado |
|---|---|
| Build de producción | OK |
| Pruebas unitarias | 3/3 |
| E2E Playwright | 25/25 |
| axe WCAG AA | 0 violaciones graves en 7 rutas |
| pgTAP RLS | 14/14 |
| Idempotencia de webhook | Confirmada |
| Restauración en BD aislada | 29 tablas y 15 vistas restauradas |
| Prueba de carga | 500/500 OK a 500 concurrentes (p95 5,2 s); 100 concurrentes p95 1,35 s |
| OWASP ZAP baseline | 0 FAIL, 8 WARN informativas |
| TLS | Válido en Supabase y frontend |

## Lecciones aprendidas

1. Las políticas RLS deben acompañarse de `GRANT` de tabla; detectado y corregido en `0010`.
2. La regla de MFA dependía de `auth.mfa_factors` sin política de lectura; corregido en `0007`.
3. La idempotencia de webhooks debe diseñarse desde el inicio; resuelta con `webhook_eventos`.
4. El escaneo ZAP ayudó a añadir cabeceras de seguridad en Nginx.

## Pendientes para el siguiente ciclo

- Envío real de correo (`RESEND_API_KEY`, `CONTACTO_DESTINO`).
- Capacitación presencial y aplicación de la encuesta de campo.
- Optimización de latencia a 500 concurrentes para acercarse al objetivo de 3 s.
- Automatización del despliegue en Dokploy.

**Firma:** Gerencia General · Product Owner · Control Interno
