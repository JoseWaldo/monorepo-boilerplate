import type { PrismaClient } from "@prisma/client";

const USUARIOS = [
  { name: "Admin", email: "admin@boilerplate.com" },
  { name: "Usuario Demo", email: "demo@boilerplate.com" },
];

export async function seedTblUser(prisma: PrismaClient) {
  console.log("Iniciando seed de usuarios...");

  for (const usuario of USUARIOS) {
    const existing = await prisma.user.findFirst({
      where: { email: usuario.email },
    });

    if (existing) {
      console.log(`  Usuario "${usuario.name}" ya existe, omitiendo...`);
      continue;
    }

    await prisma.user.create({
      data: usuario,
    });

    console.log(`  Usuario "${usuario.name}" creado.`);
  }

  console.log("Seed de usuarios completado.");
}
