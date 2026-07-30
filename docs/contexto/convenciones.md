# Convenciones — Boilerplate

## Idioma

> **Codigo en ingles, documentacion en español.** Sintaxis, variables, funciones, tipos, tablas y columnas van en ingles. JSDoc, comentarios, commits, tests, docs de agentes y strings de UI van en español.

| Elemento                                | Idioma                          |
| --------------------------------------- | ------------------------------- |
| Variables, funciones, tipos, clases     | Ingles                          |
| Tablas, columnas, SPs, enums (DB)       | Ingles                          |
| Archivos (TSX, TS)                      | Ingles (kebab-case)             |
| JSDoc (`/** */`)                        | Español                         |
| Comentarios inline (`//`)               | Español                         |
| Strings de UI / errores / aria-labels   | Español                         |
| Mensajes de commit                      | Español (`feat:`, `fix:`, etc.) |
| Descripciones de test (`describe`/`it`) | Español                         |
| Documentacion en `.md`                  | Español                         |

## Nombrado

### Base de datos

| Elemento         | Regla                                  | Ejemplo                                      |
| ---------------- | -------------------------------------- | -------------------------------------------- |
| Tabla            | `tbl_` + singular + snake_case         | `tbl_user`, `tbl_invoice`                    |
| Columna          | snake_case, `@map` si es multi-word    | `id`, `created_at`→`createdAt`               |
| Llave primaria   | Siempre `id` (UUID/CUID, tipo `TEXT`)  | `tbl_user.id`                                |
| Timestamps       | `created_at`, `updated_at`             | —                                            |
| Enum (tipo)      | `enum_` + lower_snake_case via `@@map` | `enum_user_status`, `enum_invoice_type`      |
| Enum (valores)   | lower_snake_case via `@map`            | `active`, `pending`, `deleted`               |
| Stored procedure | `sp_` + verbo + `tbl_` + tabla         | `sp_list_tbl_users`, `sp_get_tbl_user_by_id` |
| Parametro de SP  | `p_` + snake_case                      | `p_user_id`, `p_sort_by`                     |
| View             | `vw_` + snake_case                     | `vw_user_summary`                            |
| Indice           | `ix_` + tabla + `_` + columna          | `ix_tbl_user_email`                          |
| Foreign key      | Automatico de Prisma                   | —                                            |
| Trigger          | `trg_` + tabla + `_` + accion          | `trg_tbl_user_set_updated_at`                |

### Prisma (mapeo schema → DB)

| Prisma schema                                                             | DB real                                 |
| ------------------------------------------------------------------------- | --------------------------------------- |
| `model User { ... @@map("tbl_user") }`                                    | `tbl_user`                              |
| `emailVerified DateTime @map("email_verified")`                           | `email_verified`                        |
| `enum UserStatus { Active @map("active") ... @@map("enum_user_status") }` | `enum_user_status` con valor `'active'` |

- Todo modelo tiene `@@map` a `tbl_` + snake_case.
- Toda columna multi-word tiene `@map` a snake_case.
- Todo enum tiene `@@map` a `enum_` + lower_snake_case. Cada valor tiene `@map` a lower_snake_case.

### TypeScript / React

| Elemento         | Regla                                     | Ejemplo                                |
| ---------------- | ----------------------------------------- | -------------------------------------- |
| Variable         | camelCase                                 | `const userEmail = ...`                |
| Funcion          | camelCase                                 | `function getUserById()`               |
| Tipo / Interfaz  | PascalCase                                | `interface PaginatedResult<T>`         |
| Clase            | PascalCase                                | `class NotFoundError extends Error`    |
| Constante global | UPPER_SNAKE_CASE                          | `const MAX_PAGE_SIZE = 100`            |
| Enum TS          | PascalCase                                | `enum UserStatus { ... }`              |
| Archivo          | kebab-case                                | `user-form.tsx`, `error.middleware.ts` |
| Componente React | PascalCase (nombre), kebab-case (archivo) | `UserForm` → `user-form.tsx`           |
| Hook React       | camelCase, prefijo `use`                  | `useUsers()`, `useAuth()`              |
| Schema Zod       | camelCase                                 | `userSchema`, `loginInputSchema`       |

### Rutas

| Ambito          | Regla                          | Ejemplo                                      |
| --------------- | ------------------------------ | -------------------------------------------- |
| API (backend)   | kebab-case, plural, versionado | `GET /api/v1/users`, `POST /api/v1/products` |
| API path params | Singular descriptivo           | `/api/v1/users/:userId` (no `/:id`)          |
| Frontend (URL)  | kebab-case, singular           | `/dashboard/user`, `/settings/profile`       |

### JSDoc (español)

```typescript
/**
 * Obtiene un usuario por su ID.
 *
 * @param userId - ID del usuario a buscar.
 * @returns El usuario encontrado o null si no existe.
 * @throws {NotFoundError} Si el usuario no existe o esta inactivo.
 */
async function getUserById(userId: string): Promise<User | null> {
  // ...
}
```

## Estructura de features (frontend)

Cada feature bajo `src/features/<nombre>/` sigue este patron:

```
<feature>/
├── components/   # Componentes UI especificos
├── hooks/        # Hooks de TanStack Query (useQuery, useMutation)
└── schemas/      # Schemas Zod + tipos TypeScript
```

Las paginas (rutas) van en `src/routes/` y componen los features, no al reves.

## Backend: patron modules/ por feature

```
config/              → auth.ts (cliente Better Auth), db.ts (Prisma client), env.ts (validacion Zod)
modules/<feature>/   → Un modulo por feature, autocontenido
  ├── <feature>.routes.ts     → Definicion de endpoints Hono
  └── <feature>.middleware.ts → Middlewares especificos (auth, validacion)
shared/              → Codigo compartido entre modulos
  ├── email/         → Servicios de envio de correo
  ├── errors/        → Clases de error personalizadas
  ├── middlewares/   → Middlewares globales (error handling)
  ├── types/         → Tipos TypeScript compartidos
  └── utils/         → Utilidades (encryption AES-256-GCM)
```

- Cada feature se registra en `app.ts` con `app.route("/api/v1", featureRoutes)`.
- Los servicios compartidos se importan directamente desde `shared/` donde se necesiten.
- La logica de negocio vive en los route handlers; no hay capa de use cases separada.
- `config/env.ts` valida todas las variables de entorno con Zod al iniciar.

## Commits

- Idioma: español.
- Formato: `feat:`, `fix:`, `chore:`, `refactor:`.

## Prohibido

- `font-bold` (700). Usar `font-semibold` (600) para titulos, `font-medium` (500) para interactivos, `font-normal` (400) para texto.
- Sombras (`box-shadow`) en tarjetas. Separacion por borde (`border`).
- Dependencias de UI externas. Todos los componentes (tooltip, dialog, toast, select) son propios.
- Variables de entorno sin validar. Se validan con Zod en `src/config/env.ts`.

## Tests

El proyecto usa **Vitest** como framework unico de testing para backend y frontend. Ver [TESTING.md](../../TESTING.md) para el estandar completo.

- Archivos: `*.test.ts` (backend) y `*.test.tsx` (frontend) dentro de directorios `__tests__/`
- Idioma: español para descripciones de `describe` e `it`
- Cobertura minima: 80% de lineas

## Estilo de codigo

- **Ambos apps:** TypeScript strict mode. Path alias `@/*` → `./src/*`.
- **Linting:** oxlint para ambos apps. Backend adicionalmente usa `tsc --noEmit` para verificacion de tipos.
- **Formateo:** Prettier con `.prettierrc` en raiz (single quotes, trailing commas, 100 print width).
- **Editor:** `.editorconfig` en raiz (charset utf-8, indent 2 spaces, lf).
