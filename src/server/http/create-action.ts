import "server-only";

import { refresh } from "next/cache";
import type { z } from "zod";

import { enforceRateLimit } from "@/server/rate-limit/enforce-rate-limit";
import type { RateLimitGroup } from "@/server/rate-limit/rate-limit.constants";
import { requireActiveUser } from "@/server/services/session.service";
import type { ApiResult } from "@/types/api.types";
import type { CurrentUser } from "@/types/user.types";

import { runRequest } from "./run-request";

type ActionOptions<S extends z.ZodType> = {
  name: string;
  schema: S;
  rateLimit?: RateLimitGroup;
};

/** For signed-in users: checks the user, rate limit and input, then refreshes the page data. */
export function createUserAction<S extends z.ZodType, T>(
  { name, schema, rateLimit = "change" }: ActionOptions<S>,
  handler: (input: z.output<S>, user: CurrentUser) => Promise<T>,
) {
  return async (input: z.input<S>): Promise<ApiResult<T>> =>
    runRequest(name, async () => {
      const user = await requireActiveUser();
      await enforceRateLimit(rateLimit, user.id);
      const result = await handler(schema.parse(input), user);
      refresh();
      return result;
    });
}

/** For visitors, such as sign-in. Limited by IP address. */
export function createPublicAction<S extends z.ZodType, T>(
  { name, schema, rateLimit = "auth" }: ActionOptions<S>,
  handler: (input: z.output<S>) => Promise<T>,
) {
  return async (input: z.input<S>): Promise<ApiResult<T>> =>
    runRequest(name, async () => {
      await enforceRateLimit(rateLimit);
      return handler(schema.parse(input));
    });
}
