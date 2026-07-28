# Fase 4: Backend Mejoras

## Estado actual

- Sin structured logging
- Sin rate limiting
- Health check solo devuelve static JSON

## Solucion

### 1. Logger con Pino

Logger JSON estructurado, el mas rapido del ecosistema.

**Archivos:**
- `apps/backend/src/shared/logger/logger.ts` — instancia configurada (nivel segun NODE_ENV, pretty print en dev)
- `apps/backend/src/shared/logger/index.ts` — export
- `apps/backend/src/shared/logger/http-logger.middleware.ts` — middleware Hono que loggea cada request

**Uso:**
```typescript
import { logger } from "@/shared/logger";
logger.info({ userId: "abc" }, "User logged in");
```

### 2. Rate Limiting

Rate limiter simple basado en IP con HashMap y ventana temporal.

**Archivo:**
- `apps/backend/src/shared/middlewares/rate-limit.middleware.ts`

**Configuracion por defecto:** 100 requests por minuto por IP. Configurable por ruta.

### 3. Health Check mejorado

Agregar verificacion de conectividad a PostgreSQL (`SELECT 1`).

```json
{
  "status": "ok",
  "timestamp": "2026-07-28T16:00:00Z",
  "version": "1.0.0",
  "database": "connected"
}
```

### Dependencias nuevas

- `pino` (produccion)
- `pino-pretty` (dev, para desarrollo local)

### Archivos a modificar

- `apps/backend/src/app.ts` — registrar middlewares
- `apps/backend/src/modules/health/health.routes.ts` — query a BD
- `docs/contexto/arquitectura.md` — actualizar "Lo que NO existe"
- `docs/contexto/errores-conocidos.md` — entrada sobre rate limiting
