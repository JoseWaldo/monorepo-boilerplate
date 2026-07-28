import { describe, it, expect, vi, beforeEach } from "vitest";
import { Hono } from "hono";

import { authMiddleware } from "@/modules/auth/auth.middleware";

vi.mock("@/config/auth", () => ({
  auth: {
    api: {
      getSession: vi.fn(),
    },
  },
}));

import { auth } from "@/config/auth";

import { errorMiddleware } from "@/shared/middlewares/error.middleware";

describe("Auth Middleware", () => {
  let app: Hono;

  beforeEach(() => {
    vi.clearAllMocks();

    app = new Hono();
    app.onError(errorMiddleware);
    app.get("/protected", authMiddleware, (c) => {
      return c.json({ user: c.get("user") });
    });
  });

  it("debe retornar 401 si no hay sesion", async () => {
    vi.mocked(auth.api.getSession).mockResolvedValue(null);

    const res = await app.request("/protected");

    expect(res.status).toBe(401);
  });

  it("debe permitir acceso si hay sesion valida", async () => {
    const mockUser = { id: "1", email: "test@test.com", name: "Test", emailVerified: false };
    const mockSession = { id: "s1", token: "abc", expiresAt: new Date(), userId: "1" };

    vi.mocked(auth.api.getSession).mockResolvedValue({
      user: mockUser,
      session: mockSession,
    });

    const res = await app.request("/protected");

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.user.email).toBe("test@test.com");
  });

  it("debe llamar a getSession con los headers del request", async () => {
    vi.mocked(auth.api.getSession).mockResolvedValue(null);

    const headers = new Headers({ cookie: "session=abc123" });
    await app.request("/protected", { headers });

    expect(auth.api.getSession).toHaveBeenCalledWith(
      expect.objectContaining({
        headers: expect.any(Headers),
      }),
    );
  });
});
