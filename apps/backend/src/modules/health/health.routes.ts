import { Hono, type Context } from "hono";

import { prisma } from "@/config/db";
import { API_VERSION } from "@/shared/constants/app.constants";

const router = new Hono();

router.get("/", async (c: Context) => {
  let dbStatus: string;

  try {
    await prisma.$queryRaw`SELECT 1`;
    dbStatus = "connected";
  } catch {
    dbStatus = "disconnected";
  }

  return c.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    version: API_VERSION,
    database: dbStatus,
  });
});

export default router;
