import type { Context, Next } from "hono";
import { DEFAULT_WINDOW_MS, DEFAULT_MAX_REQUESTS } from "@/shared/constants/rate-limit.constants";

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateLimitEntry>();

export function rateLimitMiddleware(options?: { windowMs?: number; max?: number }) {
  const windowMs = options?.windowMs ?? DEFAULT_WINDOW_MS;
  const max = options?.max ?? DEFAULT_MAX_REQUESTS;

  return async (c: Context, next: Next) => {
    const ip =
      c.req.header("x-forwarded-for")?.split(",")[0]?.trim() ??
      c.req.header("x-real-ip") ??
      "127.0.0.1";

    const now = Date.now();
    const entry = store.get(ip);

    if (!entry || now > entry.resetAt) {
      store.set(ip, { count: 1, resetAt: now + windowMs });
      await next();
      return;
    }

    if (entry.count >= max) {
      return c.json(
        { error: "Demasiadas solicitudes. Intenta de nuevo mas tarde.", code: "RATE_LIMIT" },
        429,
      );
    }

    entry.count++;
    await next();
  };
}
