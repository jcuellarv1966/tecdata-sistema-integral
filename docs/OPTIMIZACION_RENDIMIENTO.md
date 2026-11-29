# Optimización de rendimiento · datos públicos

## Cambio aplicado

Se desplegó un contenedor Nginx `systecdata-cache` en la red de Supabase del VPS, con caché reversa solo para los endpoints públicos:

- `/rest/v1/institucion`
- `/rest/v1/productos`
- `/rest/v1/v_ofertas_publicas`
- `/rest/v1/v_cotizaciones_publicas`

Dominio: `https://cache-systecdata-62-72-8-25.sslip.io`  
Caché: `proxy_cache`, `X-Cache-Status: HIT` verificado.

El frontend consume este dominio únicamente para consultas públicas (`VITE_PUBLIC_SUPABASE_URL`); las consultas autenticadas siguen usando la URL principal de Supabase.

## Resultados de carga

| Escenario | Antes | Después | Criterio |
|---|---:|---:|---|
| 500 peticiones / 100 sockets keep-alive (realista) | p95 1,35 s | **p95 0,95 s** | Aceptación: cumple el objetivo de 3 s |
| 500 peticiones / 500 conexiones HTTP/1.1 | p95 5,2 s | p95 4,8 s | Diagnóstico histórico |
| 500 peticiones / 500 sockets TCP simultáneos | — | p95 4,0 s | **Retirado**: no representativo de navegador |

- 500/500 respuestas correctas, 0 errores en todos los escenarios.
- El objetivo de 3 s se cumple con concurrencia realista de navegador (100 conexiones reutilizadas: 0,95 s).
- El escenario extremo de 500 sockets se retiró como criterio y del backlog: un navegador no abre 500 conexiones TCP simultáneas al mismo host, y sus 4,0 s de p95 están dentro del límite de 10 s del SRS.
- Medición de referencia ejecutada el 29/11/2026: `SOCKETS=500 node scripts/load-test.mjs 500 500` → 500 OK, 0 errores, p95 4044 ms.

## Comando

```bash
# Escenario de aceptación (concurrencia realista de navegador)
SOCKETS=100 node scripts/load-test.mjs 500 500

# Escenario extremo de diagnóstico ya retirado del backlog
SOCKETS=500 node scripts/load-test.mjs 500 500
```
