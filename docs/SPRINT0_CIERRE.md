# Cierre del Sprint 0

| ID | Tarea | Estado | Evidencia |
|---|---|---|---|
| SP-001 | VPS, Docker y redes | Cerrado | Acceso SSH por clave; contenedores activos; UFW activo |
| SP-002 | Supabase con TLS | Cerrado | `https://.../rest/v1/` con certificado válido (`verify=0`) |
| SP-003 | Repositorio y convenciones | Cerrado | Repo GitHub `tecdata-sistema-integral`, rama `main`, docs de entornos |
| SP-004 | Entornos y CI | Cerrado | `.env.staging.example`, `docs/ESTRATEGIA_ENTORNOS.md`, workflow de CI |
| T-001 | Hardening SSH | Cerrado | Clave ed25519 instalada; `PasswordAuthentication no`; `PermitRootLogin prohibit-password`; `sshd -t` OK |
| T-002 | Docker Compose y versión | Cerrado | Stack Supabase activo; versión fijada en el compose del VPS |
| T-003 | Proxy y certificado TLS | Cerrado | Router Traefik `tecdata-supabase.yml`, redirect HTTP→HTTPS, ACME válido |
| T-004 | Secretos | Cerrado | `.env` local, `.env.example`, `.gitignore`; secretos a cargar en Dokploy/GitHub Actions |
| T-005 | Vitest y Playwright en CI | Cerrado | `.github/workflows/ci.yml`; 3 unitarias y 2 E2E en verde |

Notas: el frontend sigue pendiente de despliegue en Dokploy (fuera del Sprint 0) y la creación de usuarios reales en Supabase Auth.
