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
- Los enums de Prisma deben tener prefijo `Enum_` seguido de PascalCase.
- Los valores de enum deben ser SCREAMING_SNAKE_CASE.

### Stored procedures
- Los SPs deben tener prefijo `sp_` en snake_case.
- Se crean via SQL raw en migraciones (`prisma/schema/migrations/`).
- No se declaran en `schema.prisma`.

## Verificacion automatica

Ejecutar el script de verificacion:

```bash
node .opencode/skills/prisma-schema/scripts/check-naming.js prisma/schema/schema.prisma
```

El script verifica:
1. Que todas las tablas tengan `@@map("tbl_*")`
2. Que todas las columnas compuestas tengan `@map("snake_case")`
3. Que los enums (si existen) tengan prefijo `Enum_`
4. Que no haya modelos sin `@@map`
