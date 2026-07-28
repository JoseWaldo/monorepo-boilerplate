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
│   │       ├── features/      # Agrupado por dominio: schemas/, hooks/, components/
│   │       ├── routes/        # TanStack Router file-based routing
│   │       ├── lib/           # Utilidades compartidas
│   │       └── stores/        # Jotai atoms
│   └── backend/           # Hono API con Clean Architecture
│       └── src/
│           ├── domain/        # Entidades e interfaces de repositorio
│           ├── application/   # Use cases y DTOs (Zod)
│           ├── infrastructure/# Prisma repositories, Better Auth, email, crypto
│           ├── presentation/  # Controllers, routes, middlewares
│           └── shared/        # Errores, tipos, utilidades
├── docker-compose.yml          # Local dev (build local)
├── docker-compose.dev.yml      # Dev (imagenes ghcr :dev)
├── docker-compose.prod.yml     # Prod (imagenes ghcr :latest)
├── turbo.json                  # Pipeline: dev, build, lint
└── .github/workflows/ci.yml    # CI/CD: lint → build docker → deploy
```

## Flujo de datos

```
Usuario → Navegador (PWA)
  → Nginx (:80) sirve assets estaticos
  → React (TanStack Query) → fetch → Backend (:3000)
  → Hono router → middleware auth → controller → use case → Prisma repository → PostgreSQL

Autenticacion:
  → Better Auth maneja sesiones (cookie-based)
  → Middleware auth.middleware.ts valida sesion en cada request protegido
  → Frontend: authClient.getSession() en beforeLoad de TanStack Router
```

## Lo que NO existe (por defecto)

- **Tests automatizados.** No hay framework ni convencion definida.
- **Monitoreo / observabilidad.** Solo endpoint basico `/api/v1/health`.
- **Rate limiting.** No implementado.
- **Cache de servidor.** Solo cache en cliente via TanStack Query.
- **WebSockets.** Comunicacion 100% REST.
- **Jobs programados.** No hay cron jobs.
