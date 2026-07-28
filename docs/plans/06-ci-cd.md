# Fase 6: CI/CD y Dependencias

## 1. Dependabot

Automatizar actualizaciones de dependencias.

**Archivo:** `.github/dependabot.yml`

```yaml
version: 2
updates:
  - package-ecosystem: "npm" # Bun usa npm registry
    directory: "/"
    schedule:
      interval: "weekly"
    open-pull-requests-limit: 5

  - package-ecosystem: "docker"
    directory: "/apps/backend"
    schedule:
      interval: "weekly"

  - package-ecosystem: "docker"
    directory: "/apps/frontend"
    schedule:
      interval: "weekly"
```

## 2. Job `test` en CI

Agregar job que corra tests antes del build Docker. Requiere PostgreSQL como service container.

```yaml
test:
  name: Test
  runs-on: ubuntu-latest
  services:
    postgres:
      image: postgres:16
      env:
        POSTGRES_USER: postgres
        POSTGRES_PASSWORD: postgres
        POSTGRES_DB: app_db
      ports: ["5432:5432"]
  steps:
    - uses: actions/checkout@v4
    - uses: oven-sh/setup-bun@v2
    - run: bun install --frozen-lockfile
    - run: cd apps/backend && bunx prisma generate
    - run: bun run test
```

## 3. Verificar `typecheck` en root

Confirmar que `"typecheck": "turbo typecheck"` esta en `package.json` raiz.
