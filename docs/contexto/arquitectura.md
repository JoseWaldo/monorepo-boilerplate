# Arquitectura — Boilerplate

## Stack

| Capa | Tecnologia |
|------|-----------|
| Runtime | Bun (monorepo) |
| Frontend | React 19, TypeScript, Vite 8, Tailwind v4 |
| Backend | Hono v4, TypeScript, Prisma 7 |
| Base de datos | PostgreSQL 16 |
| Auth | Better Auth v1 |
| Infra | Docker Compose, GitHub Actions, ghcr.io |

## Mapa de carpetas

```
boilerplate/
├── apps/
│   ├── frontend/          # React PWA (TanStack Router/Query, Jotai)
│   │   └── src/
│   │       ├── api/           # Cliente fetch generico
│   │       ├── components/    # UI, layout, shared
│   │       │   ├── layout/
│   │       │   ├── shared/    # Theme provider, theme toggle
│   │       │   └── ui/        # Componentes atomicos (button, input, select, etc.)
│   │       ├── config/        # Validacion de env vars con Zod (env.ts)
│   │       ├── features/      # Agrupado por dominio: schemas/, hooks/, components/
│   │       ├── hooks/         # Hooks globales (use-auth.ts)
│   │       ├── lib/           # Utilidades compartidas (auth-client, date-utils, utils)
│   │       ├── routes/        # TanStack Router file-based routing
│   │       ├── stores/        # Jotai atoms (theme.atom.ts)
│   │       └── types/         # Tipos TypeScript compartidos
│   └── backend/           # Hono API con patron modules/ por feature
│       ├── prisma/
│       │   ├── schema/
│       │   │   └── schema.prisma
│       │   └── seed/           # Seeds de SPs y datos
│       │       ├── index.ts        # Orquestador con flags CLI
│       │       ├── prisma.ts       # Instancia de PrismaClient para seeds
│       │       ├── stored-procedures/
│       │       └── tables/
│       └── src/
│           ├── config/        # auth.ts, db.ts, env.ts (Zod)
│           ├── modules/       # Agrupado por feature (auth/, health/)
│           │   ├── auth/      # auth.middleware.ts, auth.routes.ts
│           │   └── health/    # health.routes.ts
│           └── shared/        # Errores, middlewares, tipos, utilidades
│               ├── email/     # email.service.ts, smtp.service.ts
│               ├── errors/    # Clases de error personalizadas
│               ├── middlewares/# error.middleware.ts
│               ├── types/     # Tipos compartidos del backend
│               └── utils/     # encryption.ts (AES-256-GCM)
├── docker-compose.yml          # Local dev (build local)
├── docker-compose.dev.yml      # Dev (imagenes ghcr :dev)
├── docker-compose.prod.yml     # Prod (imagenes ghcr :latest)
├── turbo.json                  # Pipeline: dev, build, lint
└── .github/workflows/ci.yml    # CI/CD: lint → build docker → deploy
```

## Estructura del backend (patron modules/)

El backend organiza el codigo por feature dentro de `src/modules/<feature>/`. Cada feature contiene sus rutas y middlewares en un solo modulo autocontenido:

```
modules/<feature>/
├── <feature>.routes.ts      # Definicion de endpoints Hono
└── <feature>.middleware.ts  # Middlewares especificos del feature (auth, validacion)
```

- Las rutas se registran en `src/app.ts` con `app.route()`.
- Los middlewares compartidos (error handling) viven en `shared/middlewares/`.
- Los servicios compartidos (email, encryption) viven en `shared/`.
- `config/` contiene la inicializacion de Prisma, cliente de auth, y validacion de env vars.

## Flujo de datos

```
Usuario → Navegador (PWA)
  → Nginx (:80) sirve assets estaticos
  → React (TanStack Query) → fetch → Backend (:3000)
  → Hono router → middleware auth → route handler → Prisma → PostgreSQL

Autenticacion:
  → Better Auth maneja sesiones (cookie-based)
  → auth.middleware.ts valida sesion en cada request protegido
  → Frontend: authClient.getSession() via beforeLoad de TanStack Router
  → Rutas publicas: health, auth (login, register)
```

## CI/CD

El pipeline en `.github/workflows/ci.yml` tiene 4 jobs:

| Job | Disparador | Accion |
|-----|-----------|--------|
| `lint` | push + PR a main/dev | Bun install → Prisma generate → Lint (oxlint + tsc) → Typecheck |
| `docker` | push a main/dev (post-lint) | Build y push de backend y frontend a ghcr.io |
| `deploy-prod` | push a main | Copia compose a VPS, crea .env, docker compose up |
| `deploy-dev` | push a dev | Igual que prod pero con compose dev y tag :dev |

Las imagenes se publican con dos tags: `:latest`/`:dev` (segun rama) y `:sha`.

## Docker Compose (tres entornos)

| Entorno | Archivo | Imagenes | Puerto backend | Puerto frontend | Puerto PG |
|---------|---------|----------|----------------|-----------------|-----------|
| Local | `docker-compose.yml` | Build local | :3000 | :8080 | :5433 |
| Dev | `docker-compose.dev.yml` | ghcr `:dev` | :3001 | :8081 | :5434 |
| Prod | `docker-compose.prod.yml` | ghcr `:latest` | :3000 | :8080 | :5433 |

El entrypoint del backend (`entrypoint.sh`) ejecuta `prisma migrate deploy` con `MIGRATION_DATABASE_URL` antes de iniciar el servidor.

## Lo que NO existe (por defecto)

- ~~Tests automatizados.~~ Implementado con Vitest (ver [TESTING.md](../../TESTING.md)).
- ~~Rate limiting.~~ Implementado en rutas de auth (ver `shared/middlewares/rate-limit.middleware.ts`).
- **Monitoreo / observabilidad.** Solo endpoint basico `/api/v1/health`. Logger estructurado con Pino.
- **Cache de servidor.** Solo cache en cliente via TanStack Query.
- **WebSockets.** Comunicacion 100% REST.
- **Jobs programados.** No hay cron jobs.
