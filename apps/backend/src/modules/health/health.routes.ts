import { Hono, type Context } from "hono";

const router = new Hono();

router.get("/", (c: Context) => {
  return c.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
});

export default router;
