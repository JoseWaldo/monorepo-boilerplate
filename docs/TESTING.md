# Estandar de Testing

## Framework

**Vitest** como framework unico para backend y frontend. Elegido porque:
- Compatible con Bun y Node.js
- API compatible con Jest (describe, it, expect)
- ESM nativo sin configuracion extra
- Soporte para jsdom (frontend) y node (backend)
- Mocking integrado con `vi`

## Estructura de archivos

Los tests viven en directorios `__tests__/` junto al codigo que testean:

```
src/
├── modules/
│   └── health/
│       ├── health.routes.ts
│       └── __tests__/
│           └── health.test.ts
├── components/
│   └── ui/
│       ├── button.tsx
│       └── __tests__/
│           └── button.test.tsx
└── shared/
    └── middlewares/
        ├── error.middleware.ts
        └── __tests__/
            └── error.test.ts
```

**Extension de archivos:**
- `*.test.ts` para tests de backend
- `*.test.tsx` para tests de frontend (si usan JSX)

## Convencion de nombres

- `describe` con el nombre del modulo/clase que se testea, en español
- `it` con la descripcion del comportamiento esperado, en español
- Agrupar tests relacionados bajo un mismo `describe`

```typescript
describe("Health Routes", () => {
  it("debe devolver status ok con timestamp", async () => {
    // ...
  });

  it("debe devolver 500 si la base de datos falla", async () => {
    // ...
  });
});
```

## Que testear

### Backend

| Capa | Que testear |
|------|------------|
| **Rutas** | Status codes, body shape, headers, query params, errores |
| **Middlewares** | Comportamiento ante sesion valida/invalida, headers ausentes |
| **Servicios** | Logica de negocio, transformaciones, llamadas a repositorios mockeados |
| **Errores personalizados** | Mensaje, status code, propiedades |

### Frontend

| Capa | Que testear |
|------|------------|
| **Componentes UI** | Renderizado, variantes, estados (loading, disabled, error), eventos (click, input) |
| **Hooks** | Comportamiento, cambios de estado, llamadas a API mockeadas |
| **Utilidades** | Transformaciones de datos, formateo de fechas, monedas |

## Mocking

### Mockear Prisma (backend)

```typescript
import { vi } from "vitest";

vi.mock("@/config/db", () => ({
  db: {
    user: {
      findMany: vi.fn(),
      create: vi.fn(),
    },
    $queryRaw: vi.fn(),
  },
}));
```

### Mockear fetch (frontend)

```typescript
import { vi } from "vitest";

globalThis.fetch = vi.fn().mockResolvedValue({
  ok: true,
  json: () => Promise.resolve({ data: [] }),
});
```

### Mockear TanStack Query

```typescript
import { vi } from "vitest";

vi.mock("@tanstack/react-query", async () => {
  const actual = await vi.importActual("@tanstack/react-query");
  return { ...actual, useQuery: vi.fn() };
});
```

## Cobertura

**Minima esperada:** 80% de lineas.

**Exclusiones aceptables:**
- Archivos de configuracion (`config/`, `.ts` raiz)
- Tipos e interfaces (no contienen logica ejecutable)
- Seeds (se verifican manualmente)

```bash
# Correr con reporte de cobertura
bun run test -- --coverage

# Ver umbrales en vitest.config.ts:
test: {
  coverage: {
    thresholds: {
      lines: 80,
      functions: 80,
      branches: 75,
      statements: 80,
    },
  },
}
```

## Comandos

```bash
# Raiz (todos los apps)
bun run test              # corre todos los tests una vez
bun run test -- --watch   # modo watch en todos los apps

# Backend
cd apps/backend
bun run test              # vitest run
bun run test:watch        # vitest (watch mode)

# Frontend
cd apps/frontend
bun run test              # vitest run
bun run test:watch        # vitest (watch mode)
```

## CI

El pipeline de CI corre `bun run test` con un contenedor PostgreSQL de servicio. Ver `.github/workflows/ci.yml`.

## Checklist al escribir tests

- [ ] Cada archivo de codigo nuevo tiene su test correspondiente
- [ ] Los tests cubren casos exitosos y casos de error
- [ ] Los mocks no son mas complejos que el codigo que testean
- [ ] Los tests no dependen de orden de ejecucion (aislados)
- [ ] `describe` e `it` usan descripciones en español
- [ ] `bun run test` pasa sin errores
