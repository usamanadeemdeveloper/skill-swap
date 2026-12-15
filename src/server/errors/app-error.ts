import "server-only";

import { DEFAULT_ERROR_MESSAGES, type ErrorCode } from "@/constants/error.constants";
import type { FieldErrors } from "@/types/api.types";

type AppErrorOptions = { message?: string; fields?: FieldErrors; cause?: unknown };

/** An expected failure. The message is safe to show to users. */
export class AppError extends Error {
  readonly code: ErrorCode;
  readonly fields?: FieldErrors;

  constructor(code: ErrorCode, options: AppErrorOptions = {}) {
    super(options.message ?? DEFAULT_ERROR_MESSAGES[code], { cause: options.cause });
    this.name = "AppError";
    this.code = code;
    this.fields = options.fields;
  }
}
