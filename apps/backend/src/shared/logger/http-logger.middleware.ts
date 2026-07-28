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
    logger.error(logData, "request completed with error");
  } else if (status >= 400) {
    logger.warn(logData, "request completed with client error");
  } else {
    logger.info(logData, "request completed");
  }
}
