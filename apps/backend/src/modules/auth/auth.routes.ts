import { Hono, type Context } from "hono";

import { auth } from "@/config/auth";

const router = new Hono();

router.get("/auth/me", async (c: Context) => {
  const session = await auth.api.getSession({ headers: c.req.raw.headers });

  if (!session) {
    return c.json(null, 200);
  }

  return c.json({
    user: session.user,
    session: session.session,
  });
});

router.all("/auth/*", async (c: Context) => {
  return auth.handler(c.req.raw);
});

export default router;
