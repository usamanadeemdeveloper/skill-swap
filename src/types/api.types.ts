import type { ErrorCode } from "@/constants/error.constants";

export type FieldErrors = Record<string, string[] | undefined>;

export type ApiError = {
  code: ErrorCode;
  message: string;
  fields?: FieldErrors;
};

export type ApiResult<T> = { success: true; data: T } | { success: false; error: ApiError };
