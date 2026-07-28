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
├── packages/         # Paquetes compartidos (libs, tipos, utilidades)
├── docs/
│   ├── contexto/     # Documentacion del proyecto
│   └── plans/        # Planes de mejora y checklist
├── .github/          # CI/CD y templates
├── .husky/           # Git hooks (pre-commit, commit-msg)
├── .opencode/        # Skills de OpenCode (prisma-schema)
├── docker-compose.yml
├── turbo.json
└── LICENSE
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
cp .env.example apps/backend/.env
docker compose up -d    # levanta PostgreSQL
bun run dev             # levanta frontend + backend
```

## Comandos

| Comando | Descripcion |
|---------|-------------|
| `bun run dev` | Levanta ambos apps con Turborepo |
| `bun run build` | Build de produccion |
| `bun run lint` | Linting (oxlint + tsc) |
| `bun run format` | Formateo con Prettier |
| `bun run format:check` | Verifica formateo (CI) |
| `bun run typecheck` | Verificacion de tipos |
| `bun run test` | Ejecuta tests con Vitest |

### Backend

| Comando | Descripcion |
|---------|-------------|
| `bun run generate` | Genera Prisma Client |
| `bun run db:migrate` | Crea migracion desde schema |
| `bun run db:deploy` | Aplica migraciones en produccion |
| `bun run db:seed` | Ejecuta seeds (SPs + datos) |
| `bun run db:studio` | Prisma Studio en `localhost:5555` |

### Git hooks

Los hooks de Husky se ejecutan automaticamente al hacer commit:

- **pre-commit:** oxlint + prettier en archivos staged
- **commit-msg:** valida formato `feat:`, `fix:`, `chore:`, etc.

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

- [CONTEXT](CONTEXT.md) — Historias de usuario, stack, rutas API, roadmap
- [Arquitectura](docs/contexto/arquitectura.md)
- [Convenciones](docs/contexto/convenciones.md)
- [Decisiones tecnicas](docs/contexto/decisiones.md)
- [Flujo de trabajo](docs/contexto/flujo-de-trabajo.md)
- [Errores conocidos](docs/contexto/errores-conocidos.md)
- [Glosario](docs/contexto/glosario.md)
- [Testing](docs/TESTING.md) — Estandar de testing con Vitest
- [Design](DESIGN.md) — Sistema de diseno y tokens

## CI/CD

Push a `main` o `dev` dispara el pipeline: lint → format check → test → build Docker → push a ghcr.io → deploy automatico.

## Licencia

MIT — ver [LICENSE](LICENSE).
