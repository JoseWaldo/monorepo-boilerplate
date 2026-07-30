# Skill: prisma-schema

Verificacion de convenciones de schema de Prisma para el proyecto Boilerplate.

## Reglas

### Nombrado de tablas

- Toda tabla debe usar `@@map("tbl_nombre")` con prefijo `tbl_` en snake_case.
- El nombre del modelo en Prisma es PascalCase singular.

### Nombrado de columnas

- Las columnas compuestas (multi-palabra) deben usar `@map("snake_case")`.
- Las columnas de una sola palabra no requieren `@map`.

### Enums

- Los enums de Prisma usan PascalCase con `@@map` a `enum_` + lower_snake_case.
- Cada valor de enum usa PascalCase con `@map` a lower_snake_case.

```prisma
enum UserStatus {
  Active    @map("active")
  Pending   @map("pending")
  Deleted   @map("deleted")

  @@map("enum_user_status")
}
```

### Stored procedures

- Los SPs deben tener prefijo `sp_` en snake_case.
- Se crean via SQL raw en migraciones (`prisma/schema/migrations/`).
- No se declaran en `schema.prisma`.

### Migraciones

- Las migraciones se crean con `bun run db:migrate -- --name <nombre>` (desde `apps/backend`).
- **Nunca** crear o modificar archivos de migracion manualmente. Prisma las genera automaticamente a partir de los cambios en `schema.prisma`.
- Solo modificar manualmente el `migration.sql` generado si el usuario lo pide explicitamente (ej. para agregar SQL raw de SPs).

### Tablas maestras

- Son tablas que almacenan datos de referencia o catalogos (ej. tipos de documento, categorias, estados).
- Su informacion cambia con poca frecuencia y sirve para estandarizar valores.
- **Toda tabla maestra debe tener su seed** en `prisma/seed/tables/`.

## Verificacion automatica

Ejecutar el script de verificacion:

```bash
node .opencode/skills/prisma-schema/scripts/check-naming.js prisma/schema/schema.prisma
```

El script verifica:

1. Que todas las tablas tengan `@@map("tbl_*")`
2. Que todas las columnas compuestas tengan `@map("snake_case")`
3. Que los enums (si existen) tengan `@@map` con prefijo `enum_` y cada valor tenga `@map` a lower_snake_case
4. Que no haya modelos sin `@@map`
