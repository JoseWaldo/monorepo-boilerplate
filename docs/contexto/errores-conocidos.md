# Errores Conocidos — Boilerplate

## Gotchas del entorno

### Docker Compose y variables de entorno

- El `.env` en raiz es ignorado por git pero requerido por docker compose. Si no existe, `docker compose up` falla.
- Las variables del frontend (`VITE_*`) deben pasarse como `--build-arg` durante el build de Docker, no en runtime.
- `BETTER_AUTH_URL` y `MIGRATION_DATABASE_URL` se usan en docker-compose pero no estan validadas por Zod en `config/env.ts`. Si faltan, el error no sera claro.

### Prisma y Bun

- Prisma Client se genera en el directorio `generated/` (definido en `schema.prisma` como `output = "./generated"`). Si se cambia el schema, hay que regenerar con `bun run generate` antes de que TypeScript reconozca los tipos nuevos.
- El comando correcto es `bun run generate`, no `bun run db:generate`. Los scripts con prefijo `db:` son para migraciones.
- El `prisma.config.ts` en la raiz del backend es requerido por Prisma 7.
- Los seeds usan su propia instancia de `PrismaClient` en `prisma/seed/prisma.ts`. No dependen de `src/config/db.ts`.

### Seeds

- Los seeds requieren que `DATABASE_URL` este definida en el entorno. En desarrollo local, cargar el `.env` manualmente o ejecutar dentro del contenedor Docker.
- Cada seeder debe usar `findFirst` + condicional para ser idempotente. Si ya existe el registro, omitir en vez de fallar.
- Los stored procedures usan `CREATE OR REPLACE`, por lo que son naturalmente idempotentes.
- Para registrar un nuevo SP o tabla, hay que agregarlo al map `SP_SEEDERS` o `TABLE_SEEDERS` en el `index.ts` correspondiente.

### Migraciones con datos existentes

- Migraciones que renombran tablas requieren verificacion manual si hay datos en produccion.
- `onDelete: Restrict` en foreign keys impide borrar registros referenciados.

### Agentes de IA y migraciones

- Los agentes de IA pueden intentar crear archivos de migracion manualmente o usar flags peligrosos como `--reset`. **Recordarles siempre** que en desarrollo se usa `bun run db:migrate -- --name <nombre>` (desde `apps/backend`) y que Prisma genera la migracion automaticamente.
- **Nunca** usar `--reset` o `--force` sin pedir confirmacion explicita al usuario. Estos flags borran todos los datos de la base de datos.
- **Nunca** crear o modificar archivos de migracion manualmente. Si el agente necesita agregar SQL raw (ej. para SPs), debe pedir permiso primero.

### TypeScript y versiones de Zod

- El frontend usa Zod v4 (zod@^4.4.3) mientras que el backend usa Zod v3 (zod@^3.25.0). Las APIs no son identicas; tener cuidado con imports y tipos al compartir schemas.

### CI/CD: Secretos requeridos

- El job `deploy-prod` y `deploy-dev` esperan los siguientes secretos en GitHub Actions: `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `POSTGRES_APP_USER`, `POSTGRES_APP_PASSWORD`, `POSTGRES_MIGRATION_USER`, `POSTGRES_MIGRATION_PASSWORD`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `ENCRYPTION_KEY`, `VITE_API_URL`. Si alguno falta, el deploy falla.

### Rate limiting

- Las rutas de auth (`/api/v1/auth/*`) tienen rate limit de 30 requests por minuto por IP.
- Si se excede el limite, el backend responde con 429 y el mensaje "Demasiadas solicitudes".
- En desarrollo local, todas las requests vienen de `127.0.0.1`, por lo que el limite se comparte entre todas las pestañas/navegadores.
- Para ajustar el limite, modificar los parametros en `app.ts`: `rateLimitMiddleware({ windowMs, max })`.
