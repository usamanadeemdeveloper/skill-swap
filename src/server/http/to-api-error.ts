import "server-only";

import { z } from "zod";

import { DEFAULT_ERROR_MESSAGES } from "@/constants/error.constants";
import { AppError } from "@/server/errors/app-error";
import type { ApiError } from "@/types/api.types";

/** The only place where failures become something a user can see. */
export function toApiError(error: unknown): ApiError {
  if (error instanceof z.ZodError) {
    return {
      code: "VALIDATION_ERROR",
      message: DEFAULT_ERROR_MESSAGES.VALIDATION_ERROR,
      fields: z.flattenError(error).fieldErrors,
    };
  }
  if (error instanceof AppError) {
    return { code: error.code, message: error.message, fields: error.fields };
  }
  return { code: "INTERNAL_ERROR", message: DEFAULT_ERROR_MESSAGES.INTERNAL_ERROR };
}
