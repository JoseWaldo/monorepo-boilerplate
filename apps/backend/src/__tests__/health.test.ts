import { describe, it, expect, vi } from "vitest";
import { Hono } from "hono";

vi.mock("@/config/db", () => ({
  prisma: {
    $queryRaw: vi.fn().mockResolvedValue([{ 1: 1n }]),
  },
}));

import healthRoutes from "@/modules/health/health.routes";

describe("Health Routes", () => {
  it("debe devolver status ok con timestamp", async () => {
    const app = new Hono().route("/", healthRoutes);
    const res = await app.request("/");

    expect(res.status).toBe(200);

    const body = await res.json();
    expect(body.status).toBe("ok");
    expect(body.version).toBe("1.0.0");
    expect(body.timestamp).toBeDefined();
    expect(body.database).toBeDefined();
    expect(["connected", "disconnected"]).toContain(body.database);
    expect(new Date(body.timestamp).getTime()).not.toBeNaN();
  });
});
