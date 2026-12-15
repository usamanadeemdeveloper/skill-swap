import "server-only";

import { NextResponse, type NextRequest } from "next/server";
import type { z } from "zod";

import { ERROR_STATUS } from "@/constants/error.constants";
import { enforceRateLimit } from "@/server/rate-limit/enforce-rate-limit";
import type { RateLimitGroup } from "@/server/rate-limit/rate-limit.constants";
import { requireActiveUser } from "@/server/services/session.service";
import type { CurrentUser } from "@/types/user.types";

import { runRequest } from "./run-request";

type RouteOptions<S extends z.ZodType> = { name: string; schema: S; rateLimit?: RateLimitGroup };
type RouteContext = { params: Promise<Record<string, string>> };

/** The route version of createUserAction: the same checks, with HTTP status codes. Streams pass straight through. */
export function createUserRoute<S extends z.ZodType, T>(
  { name, schema, rateLimit = "change" }: RouteOptions<S>,
  handler: (input: z.output<S>, user: CurrentUser) => Promise<T | Response>,
) {
  return async (request: NextRequest, { params }: RouteContext): Promise<Response> => {
    const result = await runRequest(name, async () => {
      const user = await requireActiveUser();
      await enforceRateLimit(rateLimit, user.id);
      const values =
        request.method === "GET"
          ? Object.fromEntries(request.nextUrl.searchParams)
          : await request.json().catch(() => ({}));
      return handler(schema.parse({ ...values, ...(await params) }), user);
    });
    if (!result.success) return NextResponse.json(result, { status: ERROR_STATUS[result.error.code] });
    return result.data instanceof Response ? result.data : NextResponse.json(result);
  };
}
