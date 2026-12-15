import "server-only";

import type { PostgrestError } from "@supabase/supabase-js";

import { AppError } from "./app-error";
import { DATABASE_RULE_ERRORS, DATABASE_STATE_ERRORS } from "./database-error.constants";

export function translateDatabaseError(error: PostgrestError): AppError {
  const details = DATABASE_RULE_ERRORS[error.message] ?? DATABASE_STATE_ERRORS[error.code];
  return new AppError(details?.code ?? "INTERNAL_ERROR", { message: details?.message, cause: error });
}
