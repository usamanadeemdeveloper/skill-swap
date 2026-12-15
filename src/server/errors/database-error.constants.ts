import type { ErrorCode } from "@/constants/error.constants";

type ErrorDetails = { code: ErrorCode; message?: string };

/** Codes raised by our own database functions. */
export const DATABASE_RULE_ERRORS: Record<string, ErrorDetails> = {
  ACCOUNT_NOT_ACTIVE: { code: "FORBIDDEN", message: "Your account is suspended. Please contact an admin." },
  INVALID_EXCHANGE: { code: "VALIDATION_ERROR", message: "This exchange isn't set up correctly. Please try again." },
  PARTNER_UNAVAILABLE: { code: "CONFLICT", message: "This student isn't available right now." },
  SKILLS_NOT_COMPLEMENTARY: {
    code: "CONFLICT",
    message: "These skills no longer match. Refresh the page to see current options.",
  },
  DUPLICATE_EXCHANGE: { code: "CONFLICT", message: "You already have an open exchange for these skills." },
  EXCHANGE_NOT_FOUND: { code: "NOT_FOUND", message: "We couldn't find that exchange." },
  INVALID_STATUS: {
    code: "CONFLICT",
    message: "This exchange has changed. Refresh the page to see its latest status.",
  },
  ALREADY_RESPONDED: { code: "CONFLICT", message: "You've already responded to this request." },
  NOT_ALLOWED: { code: "FORBIDDEN" },
  USER_NOT_FOUND: { code: "NOT_FOUND", message: "That account can't be changed." },
};

/** Standard PostgreSQL and PostgREST codes. */
export const DATABASE_STATE_ERRORS: Record<string, ErrorDetails> = {
  "23505": { code: "CONFLICT", message: "That already exists." },
  "23503": { code: "CONFLICT", message: "This is still in use, so it can't be changed or removed." },
  "23514": { code: "VALIDATION_ERROR" },
  "22P02": { code: "NOT_FOUND" },
  "42501": { code: "FORBIDDEN" },
  PGRST116: { code: "NOT_FOUND" },
};
