# Flujo de Trabajo — Boilerplate

## Hacer un cambio

```
1. git checkout -b <rama> desde main o dev
2. bun install           # en raiz (si hay dependencias nuevas)
3. cp .env.example apps/backend/.env   # si no existe el .env
4. bun run generate       # en apps/backend (si cambiaste schema.prisma)
5. bun run dev           # levanta ambos apps con Turborepo
5. Editar codigo
6. bun run test          # ejecutar tests
7. bun run lint          # verificar que pasa (oxlint + tsc --noEmit)
8. bun run build         # verificar build de ambos apps
9. git commit
10. git push
```

Al hacer `git commit`, los hooks de Husky ejecutan automaticamente:

1. **pre-commit:** `lint-staged` corre oxlint y prettier solo en los archivos staged
2. **commit-msg:** valida que el mensaje tenga prefijo correcto (`feat:`, `fix:`, `chore:`, etc.)

Si algun check falla, el commit se cancela. Corregi los errores y volve a commitear.

## Donde corre cada cosa en desarrollo local

| Servicio   | Comando                     | Puerto                                  |
| ---------- | --------------------------- | --------------------------------------- |
| Frontend   | `bun run dev` (vite)        | :5173 (Vite default)                    |
| Backend    | `bun run dev` (bun --watch) | :3000                                   |
| PostgreSQL | Docker Compose              | :5433                                   |
| Todo junto | `docker compose up -d`      | frontend :8080, backend :3000, db :5433 |

## Checklist de "terminado"

- [ ] `bun run lint` pasa sin errores
- [ ] `bun run format:check` pasa sin errores
- [ ] `bun run typecheck` pasa sin errores
- [ ] `bun run test` pasa sin errores
- [ ] `bun run build` pasa sin errores
- [ ] Probado manualmente en local con `bun run dev`
- [ ] La UI nueva sigue el DESIGN.md
- [ ] Si es mutacion (create/update/delete), tiene toast de feedback
- [ ] Si es delete, tiene dialogo de confirmacion
- [ ] Commit con prefijo (`feat:`, `fix:`, `chore:`, `refactor:`)

## Deploy

### Automatico (CI/CD)

Push a `dev` → lint → build Docker → push ghcr `:dev` → deploy a VPS dev
Push a `main` → lint → build Docker → push ghcr `:latest` → deploy a VPS prod

Ver `.github/workflows/ci.yml` para detalles.

### Manual con Docker

```bash
# Local
cp .env.example .env
docker compose up -d

# Detener
docker compose down
```

### Migraciones de DB

El entrypoint del backend (`entrypoint.sh`) ejecuta `prisma migrate deploy` al iniciar. Para crear nuevas migraciones en desarrollo:

```bash
cd apps/backend
bun run db:migrate -- --name <nombre_migracion>
```

**Nunca** crear o modificar archivos de migracion manualmente. Prisma genera la migracion automaticamente a partir de los cambios en `schema.prisma`. Solo modificar manualmente si el usuario lo pide explicitamente (ej. para agregar SQL raw de SPs).

### Seeds

El proyecto tiene un sistema de seeds bajo `prisma/seed/` con dos categorias: stored procedures (`stored-procedures/`) y datos de tablas (`tables/`).

**Estructura de un seeder:**

```
prisma/seed/
├── index.ts               # Punto de entrada, parsea flags CLI
├── prisma.ts              # Instancia de PrismaClient para seeds
├── stored-procedures/
│   ├── index.ts           # SP_SEEDERS map (registra todos los SPs)
│   ├── sp_list_tbl_users.ts
│   └── sp_get_tbl_user_by_email.ts
└── tables/
    ├── index.ts           # TABLE_SEEDERS map (registra todas las tablas)
    └── tbl_user.ts        # Seed de datos para tbl_user
```

**Ejecutar seeds:**

```bash
cd apps/backend
bun run db:seed                              # ejecuta todo (SPs + tablas)
bun run db:seed -- --all-sps                 # solo stored procedures
bun run db:seed -- --all-tables              # solo datos de tablas
bun run db:seed -- --sps=users               # SPs especificos (separados por coma)
bun run db:seed -- --tables=users            # tablas especificas
```

**Agregar un nuevo seeder:**

1. Crear archivo en `stored-procedures/` o `tables/`.
2. Exportar funcion asincrona que reciba `PrismaClient`.
3. Registrar la funcion en `SP_SEEDERS` o `TABLE_SEEDERS` del `index.ts` correspondiente.
4. La clave del map es el nombre que se usa en los flags `--sps=` y `--tables=`.
