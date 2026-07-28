import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";

import { env } from "@/config/env";
import authRoutes from "@/modules/auth/auth.routes";
import { authMiddleware } from "@/modules/auth/auth.middleware";
import healthRoutes from "@/modules/health/health.routes";
import { errorMiddleware } from "@/shared/middlewares/error.middleware";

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
app.use("*", logger());

app.onError(errorMiddleware);

app.route("/api/v1", healthRoutes);
app.route("/api/v1", authRoutes);

app.get("/api/v1/profile", authMiddleware, (c) => {
  return c.json({ user: c.get("user") });
});

export { app };
