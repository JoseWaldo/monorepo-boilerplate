import type { Context, Next } from "hono";

import { logger } from "./logger";

export async function httpLoggerMiddleware(c: Context, next: Next) {
  const start = Date.now();
  const method = c.req.method;
  const url = c.req.url;

  await next();

  const duration = Date.now() - start;
  const status = c.res.status;

  const logData = {
    method,
    url,
    status,
    durationMs: duration,
  };

  if (status >= 500) {
    logger.error(logData, "solicitud completada con error");
  } else if (status >= 400) {
    logger.warn(logData, "solicitud completada con error de cliente");
  } else {
    logger.info(logData, "solicitud completada");
  }
}
