import { ERROR_CODES, DEFAULT_ERROR_MESSAGES } from "@/shared/constants/error-codes.constants";

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;

  constructor(message: string, statusCode: number, code: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(DEFAULT_ERROR_MESSAGES.NOT_FOUND(resource), 404, ERROR_CODES.NOT_FOUND);
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, 400, ERROR_CODES.VALIDATION_ERROR);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = DEFAULT_ERROR_MESSAGES.UNAUTHORIZED) {
    super(message, 401, ERROR_CODES.UNAUTHORIZED);
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super(message, 409, ERROR_CODES.CONFLICT);
  }
}

export class InternalError extends AppError {
  constructor(message = DEFAULT_ERROR_MESSAGES.INTERNAL_ERROR) {
    super(message, 500, ERROR_CODES.INTERNAL_ERROR);
  }
}
