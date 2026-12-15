import "server-only";

import { randomUUID } from "node:crypto";
import { unstable_rethrow } from "next/navigation";

import { logger } from "@/server/logger/logger";
import type { ApiResult } from "@/types/api.types";

import { toApiError } from "./to-api-error";

/** Shared by Server Actions and routes: logs the request and turns failures into a safe result. */
export async function runRequest<T>(name: string, handler: () => Promise<T>): Promise<ApiResult<T>> {
  const requestId = randomUUID();
  const startedAt = performance.now();

  try {
    const data = await handler();
    logger.info({ requestId, name, durationMs: Math.round(performance.now() - startedAt) }, "Request completed");
    return { success: true, data };
  } catch (error) {
    unstable_rethrow(error);
    const apiError = toApiError(error);
    const details = { requestId, name, code: apiError.code, durationMs: Math.round(performance.now() - startedAt) };
    if (apiError.code === "INTERNAL_ERROR") {
      logger.error(
        { ...details, err: error, cause: error instanceof Error ? error.cause : undefined },
        "Request failed",
      );
    } else {
      logger.warn(details, "Request rejected");
    }
    return { success: false, error: apiError };
  }
}
