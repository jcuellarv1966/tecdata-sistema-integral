# Configuraciones de despliegue

## `nginx.conf`
Configuración del contenedor `systecdata-frontend-app` (CSP, HSTS, `nosniff`, `X-Frame-Options`, COOP/CORP y `server_tokens off`). Es copiada por el `Dockerfile` al build de producción.

## `nginx-cache.conf`
Configuración del contenedor `systecdata-cache` (caché reversa de endpoints públicos de Supabase). Está montada como solo lectura en el VPS:

```text
/var/www/systecdata-cache.conf -> /etc/nginx/conf.d/default.conf
```

### CORS
La configuración anterior fijaba `Access-Control-Allow-Origin: http://localhost:5173` y cacheaba esa cabecera, por lo que el dominio de producción era bloqueado por CORS. La versión actual:

- mapea el origen permitido (`localhost` y `systecdata-*.sslip.io`),
- responde `Access-Control-Allow-Origin` de forma dinámica con `Vary: Origin`,
- responde `204` a preflight `OPTIONS`,
- incluye `accept-profile` y `content-profile` en `Access-Control-Allow-Headers`,
- usa `proxy_hide_header` para no cachear cabeceras CORS del upstream.

### Aplicar en el VPS
1. Respaldar la configuración vigente:
   ```bash
   cp /var/www/systecdata-cache.conf /var/www/systecdata-cache.conf.bak.$(date +%Y%m%d%H%M%S)
   ```
2. Copiar este archivo:
   ```bash
   scp deploy/nginx-cache.conf root@<VPS>:/var/www/systecdata-cache.conf
   ssh root@<VPS> 'chmod 644 /var/www/systecdata-cache.conf'
   ```
3. Validar y recargar:
   ```bash
   ssh root@<VPS> 'docker exec systecdata-cache nginx -t && docker exec systecdata-cache nginx -s reload'
   ```

### Verificación
```bash
curl -sI -H "Origin: https://systecdata-62-72-8-25.sslip.io" \
  -H "apikey: $VITE_SUPABASE_ANON_KEY" \
  "https://cache-systecdata-62-72-8-25.sslip.io/rest/v1/v_cotizaciones_publicas?select=instrumento&limit=1" \
  | grep -i 'access-control-allow-origin\|x-cache-status'
```

Debe devolver el origen de producción tanto en `MISS` como en `HIT`.
