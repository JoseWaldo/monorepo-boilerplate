# Errores Conocidos — Boilerplate

[PENDIENTE: Documentar errores conocidos y gotchas del proyecto a medida que se descubran.]

## Gotchas del entorno

### Docker Compose y variables de entorno
- El `.env` en raiz es ignorado por git pero requerido por docker compose. Si no existe, `docker compose up` falla.
- Las variables del frontend (`VITE_*`) deben pasarse como `--build-arg` durante el build de Docker, no en runtime.

### Prisma y Bun
- Prisma Client se genera en `prisma/schema/generated/`. Si se cambia el schema, hay que regenerar con `bun run db:generate` antes de que TypeScript reconozca los tipos nuevos.
- El `prisma.config.ts` en la raiz del backend es requerido por Prisma 7.

### Migraciones con datos existentes
- Migraciones que renombran tablas requieren verificacion manual si hay datos en produccion.
- `onDelete: Restrict` en foreign keys impide borrar registros referenciados.
