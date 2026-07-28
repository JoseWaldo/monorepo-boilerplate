# Convenciones — Boilerplate

## Nombrado

| Ambito | Convencion | Ejemplo |
|--------|-----------|---------|
| Tablas DB | `tbl_` prefijo, snake_case | `tbl_user`, `tbl_product` |
| Columnas DB | snake_case | `created_at`, `user_id` |
| Enums DB | SCREAMING_SNAKE_CASE | `ACTIVE`, `PENDING` |
| Archivos TSX | kebab-case | `user-form.tsx`, `delete-dialog.tsx` |
| Componentes React | PascalCase | `UserForm`, `DeleteDialog` |
| Hooks React | camelCase, prefijo `use` | `useUsers`, `useProducts` |
| Schemas Zod | camelCase | `userSchema`, `productSchema` |
| Rutas API | kebab-case, plural | `/api/v1/users`, `/api/v1/products` |
| Rutas frontend | kebab-case | `/dashboard/users`, `/settings` |
| Variables/funciones TS | camelCase | `handleSubmit`, `totalPages` |

## Estructura de features (frontend)

Cada feature bajo `src/features/<nombre>/` sigue este patron:

```
<feature>/
├── components/   # Componentes UI especificos
├── hooks/        # Hooks de TanStack Query (useQuery, useMutation)
└── schemas/      # Schemas Zod + tipos TypeScript
```

Las paginas (rutas) van en `src/routes/` y componen los features, no al reves.

## Backend: Clean Architecture

```
domain/entities/     → Interfaces de entidad (solo datos, sin logica)
domain/repositories/ → Interfaces de repositorio (contratos)
application/dtos/     → Zod schemas de entrada/salida
application/use-cases/→ Un archivo por caso de uso, clase con metodo execute()
infrastructure/repositories/ → Implementaciones Prisma de los repositorios
presentation/routes/  → Definicion de endpoints Hono
```

- Los use cases reciben repositorios por inyeccion en constructor.
- Los DTOs validan con Zod en los use cases, no en los controllers.
- Los controllers solo parsean request y llaman al use case.

## Commits

- Idioma: español.
- Formato: `feat:`, `fix:`, `chore:`, `refactor:`.

## Prohibido

- `font-bold` (700). Usar `font-semibold` (600) para titulos, `font-medium` (500) para interactivos, `font-normal` (400) para texto.
- Sombras (`box-shadow`) en tarjetas. Separacion por borde (`border`).
- Dependencias de UI externas. Todos los componentes (tooltip, dialog, toast, select) son propios.
- Variables de entorno sin validar. Se validan con Zod en `src/config/env.ts`.

## Tests

[PENDIENTE: No hay tests en el proyecto. No se ha definido framework ni convencion.]

## Estilo de codigo

- **Frontend:** TypeScript strict mode. Path alias `@/*` → `./src/*`. Linting con oxlint.
- **Backend:** TypeScript. Path alias `@/*` → `./src/*`. Linting con `tsc --noEmit`.
