export const ERROR_CODES = {
  NOT_FOUND: "NOT_FOUND",
  VALIDATION_ERROR: "VALIDATION_ERROR",
  UNAUTHORIZED: "UNAUTHORIZED",
  CONFLICT: "CONFLICT",
  INTERNAL_ERROR: "INTERNAL_ERROR",
} as const;

export const DEFAULT_ERROR_MESSAGES = {
  NOT_FOUND: (resource: string) => `${resource} no encontrado`,
  UNAUTHORIZED: "No autorizado",
  INTERNAL_ERROR: "Error interno del servidor",
  VALIDATION_FAILED: "Validacion fallida",
} as const;
