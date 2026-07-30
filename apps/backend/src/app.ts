import { Hono } from "hono";
import { cors } from "hono/cors";

import authRoutes from "@/modules/auth/auth.routes";
import { authMiddleware } from "@/modules/auth/auth.middleware";
import healthRoutes from "@/modules/health/health.routes";
import { errorMiddleware } from "@/shared/middlewares/error.middleware";
import { rateLimitMiddleware } from "@/shared/middlewares/rate-limit.middleware";
import { httpLoggerMiddleware } from "@/shared/logger";
import { CORS_ORIGINS } from "@/shared/constants/cors.constants";
import { API_PREFIX, AUTH_BASE_PATH } from "@/shared/constants/app.constants";
import {
  AUTH_RATE_LIMIT_WINDOW_MS,
  AUTH_RATE_LIMIT_MAX,
} from "@/shared/constants/rate-limit.constants";

const app = new Hono();

app.use(
  "*",
  cors({
    origin: CORS_ORIGINS,
    credentials: true,
  }),
);
app.use("*", httpLoggerMiddleware);

app.onError(errorMiddleware);

app.use(
  `${AUTH_BASE_PATH}/*`,
  rateLimitMiddleware({ windowMs: AUTH_RATE_LIMIT_WINDOW_MS, max: AUTH_RATE_LIMIT_MAX }),
);

app.route(API_PREFIX, healthRoutes);
app.route(API_PREFIX, authRoutes);

app.get(`${API_PREFIX}/profile`, authMiddleware, (c) => {
  return c.json({ user: c.get("user") });
});

export { app };
