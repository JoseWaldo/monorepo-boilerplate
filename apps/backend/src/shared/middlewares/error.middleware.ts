import type { Context } from "hono";

import { AppError } from "@/shared/errors";
import { ERROR_CODES, DEFAULT_ERROR_MESSAGES } from "@/shared/constants/error-codes.constants";
import type { ZodError } from "zod";

export async function errorMiddleware(err: Error, c: Context) {
  if (err instanceof AppError) {
    return c.json(
      {
        error: {
          code: err.code,
          message: err.message,
        },
      },
      err.statusCode as 400 | 401 | 404 | 409 | 500,
    );
  }

  if ((err as ZodError).name === "ZodError") {
    const zodError = err as ZodError;
    return c.json(
      {
        error: {
          code: ERROR_CODES.VALIDATION_ERROR,
          message: DEFAULT_ERROR_MESSAGES.VALIDATION_FAILED,
          details: zodError.errors,
        },
      },
      400,
    );
  }

  console.error("Error no manejado:", err);

  return c.json(
    {
      error: {
        code: ERROR_CODES.INTERNAL_ERROR,
        message: DEFAULT_ERROR_MESSAGES.INTERNAL_ERROR,
      },
    },
    500,
  );
}
