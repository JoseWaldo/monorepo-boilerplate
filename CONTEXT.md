# CONTEXT.md — Boilerplate

## Historias de usuario implementadas

- **Autenticacion:** registro, inicio de sesion, verificacion de email, manejo de sesiones via Better Auth.
- **Health check:** endpoint `GET /api/v1/` que verifica estado del servidor y conectividad a base de datos.
- **Perfil protegido:** endpoint `GET /api/v1/profile` que requiere sesion activa.
- **Rate limiting:** proteccion en rutas de auth (30 req/min por IP).

## Historias de usuario pendientes

- [ ] CRUD de usuarios (admin)
- [ ] Recuperacion de contrasena
- [ ] Roles y permisos (RBAC)
- [ ] Dashboard con metricas
- [ ] Subida de archivos / imagenes
- [ ] Notificaciones por email (ej. bienvenida, reset password)
- [ ] Exportacion de datos (CSV, PDF)

## Stack tecnologico

| Capa | Tecnologia |
|------|-----------|
| Runtime | Bun 1.3 |
| Monorepo | Turborepo + Bun workspaces |
| Frontend | React 19, TypeScript, Vite 8, Tailwind v4 |
| Router | TanStack Router (file-based) |
| Data fetching | TanStack Query |
| Estado global | Jotai |
| Componentes UI | Custom (button, card, input, select, toast, tooltip, form, skeleton, date-input, currency-input) |
| Linting | Oxlint |
| Formateo | Prettier |
| Testing | Vitest |
| Backend | Hono v4, TypeScript |
| ORM | Prisma 7 |
| Base de datos | PostgreSQL 16 |
| Auth | Better Auth v1 (email + password) |
| Logger | Pino |
| Infra | Docker Compose, GitHub Actions CI/CD, ghcr.io |
| PWA | vite-plugin-pwa |

## Tabla de rutas API

| Metodo | Ruta | Auth | Descripcion |
|--------|------|------|-------------|
| `GET` | `/api/v1/` | No | Health check (status, timestamp, version, database) |
| `GET` | `/api/v1/auth/me` | No | Sesion actual (null si no autenticado) |
| `POST` | `/api/v1/auth/sign-up/email` | No | Registro con email y password |
| `POST` | `/api/v1/auth/sign-in/email` | No | Inicio de sesion con email y password |
| `POST` | `/api/v1/auth/sign-out` | Si | Cerrar sesion |
| `ALL` | `/api/v1/auth/*` | Varia | Resto de endpoints de Better Auth |
| `GET` | `/api/v1/profile` | Si | Perfil del usuario autenticado |

## Documentacion adicional

| Documento | Contenido |
|-----------|-----------|
| `AGENTS.md` | Instrucciones para agentes de IA |
| `DESIGN.md` | Sistema de diseno (colores, tipografia, layout) |
| `docs/TESTING.md` | Estandar de testing con Vitest |
| `docs/contexto/arquitectura.md` | Arquitectura, stack, flujo de datos |
| `docs/contexto/convenciones.md` | Nombrado, estructura de features, commits |
| `docs/contexto/decisiones.md` | Decisiones tecnicas y rationale |
| `docs/contexto/errores-conocidos.md` | Gotchas y soluciones |
| `docs/contexto/flujo-de-trabajo.md` | Flujo de desarrollo y deploy |
| `docs/contexto/glosario.md` | Siglas y herramientas |

## Roadmap

```
Fase 1 ✅ Formateo y linting unificado
Fase 2 ✅ Testing con Vitest
Fase 3 ✅ Git workflow (Husky + lint-staged + PR template)
Fase 4 ✅ Backend mejoras (Pino, rate limiting, health check)
Fase 5 ✅ Documentacion completa, LICENSE, skill prisma-schema
Fase 6 ⬜ CI/CD (dependabot, test job en pipeline)
```
