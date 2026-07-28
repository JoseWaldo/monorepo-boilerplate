# Plan de Mejora — Boilerplate

Checklist maestro para ir completando las mejoras fase por fase.

## Fase 1: Unificacion de Formateo y Linting

- [ ] `.editorconfig`
- [ ] `.prettierrc` + `.prettierignore`
- [ ] `apps/backend/.oxlintrc.json`
- [ ] Actualizar backend `package.json` (`lint` + `format`)
- [ ] Actualizar frontend `package.json` (`format`)
- [ ] Actualizar root `package.json` (`format`)
- [ ] Actualizar `turbo.json` (`format`, `typecheck`)
- [ ] Actualizar CI (`format:check` step)
- [ ] Actualizar `convenciones.md`

## Fase 2: Testing (Vitest + TESTING.md)

- [ ] Instalar vitest en backend + config
- [ ] Instalar vitest en frontend + config + testing-library
- [ ] Test ejemplo: health endpoint
- [ ] Test ejemplo: auth
- [ ] Test ejemplo: Button component
- [ ] `TESTING.md`
- [ ] Actualizar `turbo.json` (`test` task)
- [ ] Actualizar CI (job `test` con PostgreSQL service)
- [ ] Actualizar `convenciones.md`, `arquitectura.md`, `flujo-de-trabajo.md`, `AGENTS.md`

## Fase 3: Git Workflow

- [ ] Instalar husky + lint-staged
- [ ] `.husky/pre-commit`
- [ ] `.husky/commit-msg`
- [ ] `.lintstagedrc.json`
- [ ] `.github/PULL_REQUEST_TEMPLATE.md`
- [ ] Actualizar `flujo-de-trabajo.md`, `glosario.md`

## Fase 4: Backend Mejoras

- [ ] Logger con Pino
- [ ] Rate limiting middleware
- [ ] Mejorar health check (conectividad DB)
- [ ] Actualizar `arquitectura.md`, `errores-conocidos.md`

## Fase 5: Documentacion y Skills

- [ ] Rellenar `CONTEXT.md`
- [ ] Crear `LICENSE` (MIT)
- [ ] Crear skill `prisma-schema` + `check-naming.js`
- [ ] Actualizar `AGENTS.md`
- [ ] Crear `packages/.gitkeep`
- [ ] Actualizar `README.md`

## Fase 6: CI/CD y Dependencias

- [ ] `.github/dependabot.yml`
- [ ] Job `test` en CI con PostgreSQL
- [ ] Verificar `typecheck` en root `package.json`

---

## Orden de ejecucion

```
Fase 1 → Fase 2 → Fase 3 → Fase 4 → Fase 5 → Fase 6
```
