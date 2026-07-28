import type { PrismaClient } from "@prisma/client";

export async function seedSpGetTblUserByEmail(prisma: PrismaClient) {
  await prisma.$executeRaw`
    CREATE OR REPLACE FUNCTION sp_get_tbl_user_by_email(
      p_email TEXT
    )
    RETURNS JSONB
    LANGUAGE plpgsql
    SECURITY DEFINER
    AS $$
    DECLARE
      v_result JSONB;
    BEGIN
      SELECT row_to_json(q) INTO v_result
      FROM (
        SELECT u.id, u.name, u.email, u.email_verified AS "emailVerified",
               u.image, u.created_at AS "createdAt", u.updated_at AS "updatedAt"
        FROM tbl_user u
        WHERE u.email = p_email
      ) q;

      RETURN COALESCE(v_result, 'null'::JSONB);
    END;
    $$;
  `;
}
