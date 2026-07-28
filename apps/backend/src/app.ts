import { Hono } from "hono";
import { cors } from "hono/cors";

import { env } from "@/config/env";
import authRoutes from "@/modules/auth/auth.routes";
import { authMiddleware } from "@/modules/auth/auth.middleware";
import healthRoutes from "@/modules/health/health.routes";
import { errorMiddleware } from "@/shared/middlewares/error.middleware";
import { rateLimitMiddleware } from "@/shared/middlewares/rate-limit.middleware";
import { httpLoggerMiddleware } from "@/shared/logger";

const app = new Hono();

app.use(
  "*",
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:8080",
    ],
    credentials: true,
  }),
);
app.use("*", httpLoggerMiddleware);

app.onError(errorMiddleware);

app.use("/api/v1/auth/*", rateLimitMiddleware({ windowMs: 60_000, max: 30 }));

app.route("/api/v1", healthRoutes);
app.route("/api/v1", authRoutes);

app.get("/api/v1/profile", authMiddleware, (c) => {
  return c.json({ user: c.get("user") });
});

export { app };
