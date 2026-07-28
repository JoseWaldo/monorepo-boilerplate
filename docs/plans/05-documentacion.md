# Fase 5: Documentacion y Skills

## 1. CONTEXT.md

Actualmente es un stub `[PENDIENTE: Contenido por definir]`. Debe contener:

- Historias de usuario existentes y planeadas
- Stack tecnologico completo
- Tabla de rutas API con endpoints
- Features implementadas vs pendientes

## 2. LICENSE (MIT)

Licencia MIT para el boilerplate. Archivo `LICENSE` en raiz.

## 3. Skill prisma-schema

La skill referenciada en `AGENTS.md:94` no existe. Crearla:

- `.opencode/skills/prisma-schema/SKILL.md` — instrucciones de la skill
- `.opencode/skills/prisma-schema/scripts/check-naming.js` — script verificador

El script verifica:
- Tablas con `@@map("tbl_*")`
- Columnas compuestas con `@map("snake_case")`
- Enums con prefijo `Enum_`
- Stored procedures con prefijo `sp_`

## 4. AGENTS.md

Actualizar la referencia a la skill (ya no estara rota) y agregar referencia a TESTING.md.

## 5. packages/

Crear `packages/.gitkeep` para que el workspace declarado tenga directorio.

## 6. README.md

Agregar comandos nuevos: `test`, `format`, `typecheck`. Mencionar `packages/` y la nueva estructura.
