import type { PrismaClient } from "@prisma/client";

const SEED_USERS = [
  { name: "Admin", email: "admin@boilerplate.com" },
  { name: "Usuario Demo", email: "demo@boilerplate.com" },
];

export async function seedTblUser(prisma: PrismaClient) {
  console.log("Iniciando seed de usuarios...");

  for (const user of SEED_USERS) {
    const existing = await prisma.user.findFirst({
      where: { email: user.email },
    });

    if (existing) {
      console.log(`  Usuario "${user.name}" ya existe, omitiendo...`);
      continue;
    }

    await prisma.user.create({
      data: user,
    });

    console.log(`  Usuario "${user.name}" creado.`);
  }

  console.log("Seed de usuarios completado.");
}
