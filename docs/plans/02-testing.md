# Fase 2: Testing (Vitest + TESTING.md)

## Estado actual

Cero tests. Sin framework ni convencion.

## Solucion

**Vitest** como framework unico para frontend y backend. `TESTING.md` como estandar.

### Dependencias nuevas

**Backend:**
- `vitest` (dev)

**Frontend:**
- `vitest` (dev)
- `@testing-library/react` (dev)
- `@testing-library/jest-dom` (dev)
- `jsdom` (dev)

### Archivos a crear/modificar

| Archivo | Accion |
|---|---|
| `apps/backend/vitest.config.ts` | Crear — alias `@/*`, entorno node |
| `apps/frontend/vitest.config.ts` | Crear — alias `@/*`, entorno jsdom, setup |
| `apps/frontend/src/test-setup.ts` | Crear — extends expect con jest-dom |
| `apps/backend/src/__tests__/health.test.ts` | Crear — test de health endpoint |
| `apps/backend/src/__tests__/auth.test.ts` | Crear — test de auth middleware |
| `apps/frontend/src/__tests__/button.test.tsx` | Crear — test de componente Button |
| `docs/plans/TESTING.md` | Crear — estandar completo |
| `apps/backend/package.json` | Scripts `test`, `test:watch` |
| `apps/frontend/package.json` | Scripts `test`, `test:watch` |
| `turbo.json` | Tarea `test` |
| `package.json` (raiz) | Script `"test": "turbo test"` |
| `.github/workflows/ci.yml` | Job `test` con PostgreSQL |
| `docs/contexto/convenciones.md` | Seccion "Tests" → referencia a TESTING.md |
| `docs/contexto/arquitectura.md` | Tachar "Tests automatizados" de "Lo que NO existe" |
| `docs/contexto/flujo-de-trabajo.md` | Agregar tests al checklist |
| `AGENTS.md` | Referencia a TESTING.md |
