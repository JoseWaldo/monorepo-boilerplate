# Fase 3: Git Workflow

## Husky y lint-staged

**Husky** se engancha a los hooks de Git (pre-commit, pre-push, commit-msg) para ejecutar scripts automaticamente. Evita que commits con errores lleguen al repositorio.

**lint-staged** ejecuta linters y formateadores solo sobre los archivos staged en el commit, no sobre todo el proyecto. Es mucho mas rapido.

### Flujo

```
git commit
  → Husky hook pre-commit
    → lint-staged
      → oxlint *.ts, *.tsx
      → prettier *.ts, *.tsx, *.json, *.md, *.css
  → Husky hook commit-msg
    → valida formato feat:/fix:/chore:/refactor:
```

### Archivos a crear/modificar

| Archivo | Accion |
|---|---|
| `package.json` (raiz) | Dependencias `husky`, `lint-staged` + script `"prepare": "husky"` |
| `.husky/pre-commit` | Crear — `bunx lint-staged` |
| `.husky/commit-msg` | Crear — valida prefijo de commit |
| `.lintstagedrc.json` | Crear — configuracion de staged files |
| `.github/PULL_REQUEST_TEMPLATE.md` | Crear — checklist de PR |
| `docs/contexto/flujo-de-trabajo.md` | Agregar seccion "Pre-commit hooks" |
| `docs/contexto/glosario.md` | Agregar entradas Husky, lint-staged |

### PR Template

El template `PULL_REQUEST_TEMPLATE.md` incluye:

- [ ] `bun run lint` pasa
- [ ] `bun run typecheck` pasa
- [ ] `bun run test` pasa
- [ ] Probado manualmente en local
- [ ] La UI nueva sigue DESIGN.md
- [ ] Capturas de pantalla (si hay cambios de UI)
- [ ] Commit con prefijo correcto
