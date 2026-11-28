# Notificación de contactos

El formulario público registra cada solicitud en `public.contactos` y deja evidencia en `public.bitacora` mediante trigger.

La Edge Function `notify-contact` está desplegada en el VPS y responde **200**. Si no hay credenciales de correo, responde:

```json
{ "ok": true, "skipped": true, "reason": "RESEND_API_KEY no configurada" }
```

## Para activar el correo real

Configurar en el entorno de la Edge Function del VPS:

```
RESEND_API_KEY=re_...
CONTACTO_DESTINO=correo-de-administracion@tudominio.com
```

También están declaradas en `.env.example` para referencia local. Hasta que se proporcionen estas credenciales, el registro queda trazado en la base de datos y el envío efectivo permanece pendiente.
