# Monorepo Boilerplate

Monorepo con React, Hono, Prisma y Better Auth. Listo para construir tu proximo proyecto.

## Stack

| Capa | Tecnologia |
|------|-----------|
| Runtime | Bun (monorepo) |
| Frontend | React 19, TypeScript, Vite 8, Tailwind v4 |
| Backend | Hono v4, TypeScript, Prisma 7 |
| Base de datos | PostgreSQL 16 |
| Auth | Better Auth v1 |
| Infra | Docker Compose, GitHub Actions, ghcr.io |

## Estructura

```
boilerplate/
├── apps/
│   ├── frontend/     # React PWA (TanStack Router/Query, Jotai)
│   └── backend/      # Hono API con patron modules/ por feature
├── docs/contexto/    # Documentacion del proyecto
├── docker-compose.yml
├── turbo.json
└── .github/workflows/ci.yml
```

## Requisitos

- [Bun](https://bun.sh) >= 1.3
- [Docker](https://www.docker.com)
- PostgreSQL 16 (via Docker)

## Inicio rapido

```bash
git clone git@github.com:JoseWaldo/monorepo-boilerplate.git
cd monorepo-boilerplate
bun install
cp .env.example .env
docker compose up -d    # levanta PostgreSQL
bun run dev             # levanta frontend + backend
```

## Comandos

| Comando | Descripcion |
|---------|-------------|
| `bun run dev` | Levanta ambos apps con Turborepo |
| `bun run build` | Build de produccion |
| `bun run lint` | Linting (oxlint + tsc) |
| `bun run typecheck` | Verificacion de tipos |

### Backend

| Comando | Descripcion |
|---------|-------------|
| `bun run generate` | Genera Prisma Client |
| `bun run db:migrate` | Crea migracion desde schema |
| `bun run db:deploy` | Aplica migraciones en produccion |
| `bun run db:seed` | Ejecuta seeds (SPs + datos) |
| `bun run db:studio` | Prisma Studio en `localhost:5555` |

## Docker

```bash
# Desarrollo local (build desde codigo fuente)
docker compose up -d

# Detener
docker compose down
```

| Entorno | Frontend | Backend | PostgreSQL |
|---------|----------|---------|------------|
| Local | :8080 | :3000 | :5433 |

## Documentacion

- [Arquitectura](docs/contexto/arquitectura.md)
- [Convenciones](docs/contexto/convenciones.md)
- [Decisiones tecnicas](docs/contexto/decisiones.md)
- [Flujo de trabajo](docs/contexto/flujo-de-trabajo.md)
- [Errores conocidos](docs/contexto/errores-conocidos.md)
- [Glosario](docs/contexto/glosario.md)

## CI/CD

Push a `main` o `dev` dispara el pipeline: lint → build Docker → push a ghcr.io → deploy automático.
