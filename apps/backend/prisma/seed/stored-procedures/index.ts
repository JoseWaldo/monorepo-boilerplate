import type { PrismaClient } from "@prisma/client";
import { seedSpListTblUsers } from "./sp_list_tbl_users";
import { seedSpGetTblUserByEmail } from "./sp_get_tbl_user_by_email";

const SP_SEEDERS = {
  users: seedSpListTblUsers,
  user_by_email: seedSpGetTblUserByEmail,
} as const;

type SpKey = keyof typeof SP_SEEDERS;

export async function seedAllStoredProcedures(prisma: PrismaClient) {
  console.log("Creando stored procedures...");
  for (const [name, seeder] of Object.entries(SP_SEEDERS)) {
    console.log(`  → ${name}`);
    await seeder(prisma);
  }
  console.log("Stored procedures creados.");
}

export async function seedStoredProcedures(prisma: PrismaClient, names: SpKey[]) {
  console.log("Creando stored procedures seleccionados...");
  for (const name of names) {
    const seeder = SP_SEEDERS[name];
    if (!seeder) {
      console.warn(`  ✗ SP desconocido: "${name}"`);
      continue;
    }
    console.log(`  → ${name}`);
    await seeder(prisma);
  }
  console.log("Stored procedures creados.");
}

export { SP_SEEDERS };
