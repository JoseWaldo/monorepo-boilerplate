# Fase 1: Unificacion de Formateo y Linting

## Estado actual

- Frontend: oxlint (`.oxlintrc.json`)
- Backend: `tsc --noEmit` (solo type-checking)
- Sin formateador automatico

## Solucion

Unificar ambos apps bajo **oxlint** para linting y **Prettier** para formateo.

### Cambios

| Archivo | Accion |
|---|---|
| `.editorconfig` | Crear — charset utf-8, indent 2 spaces, lf |
| `.prettierrc` | Crear — single quotes, trailing commas, 100 print width |
| `.prettierignore` | Crear — ignorar dist, node_modules, generated, .turbo |
| `apps/backend/.oxlintrc.json` | Crear — plugins typescript/oxc (sin react) |
| `apps/backend/package.json` | `"lint": "oxlint && tsc --noEmit"`, `"format": "prettier --write ."` |
| `apps/frontend/package.json` | Agregar `"format": "prettier --write ."` |
| `package.json` (raiz) | Agregar `"format": "turbo format"`, `"typecheck": "turbo typecheck"` |
| `turbo.json` | Agregar tareas `format` y `typecheck` |
| `.github/workflows/ci.yml` | Agregar `format:check` step |
| `docs/contexto/convenciones.md` | Actualizar seccion "Estilo de codigo" |

### Comandos resultantes

```bash
bun run lint         # oxlint + tsc --noEmit en ambos apps
bun run format       # prettier --write en ambos apps
bun run typecheck    # tsc --noEmit en ambos apps
```
