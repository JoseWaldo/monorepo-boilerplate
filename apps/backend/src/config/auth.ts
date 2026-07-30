import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";

import { prisma } from "@/config/db";
import { CORS_ORIGINS } from "@/shared/constants/cors.constants";
import { AUTH_BASE_PATH } from "@/shared/constants/app.constants";

export const auth = betterAuth({
  basePath: AUTH_BASE_PATH,
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
  trustedOrigins: CORS_ORIGINS,
  advanced: {
    ipAddress: {
      ipAddressHeaders: ["x-forwarded-for"],
    },
  },
});
