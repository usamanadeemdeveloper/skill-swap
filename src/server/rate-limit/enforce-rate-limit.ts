import "server-only";

import { AppError } from "@/server/errors/app-error";
import { countRequest } from "@/server/repositories/rate-limit.repository";

import { getHashedClientIp } from "./client-ip";
import { RATE_LIMITS, type RateLimitGroup } from "./rate-limit.constants";

export async function enforceRateLimit(group: RateLimitGroup, userId?: string): Promise<void> {
  const { limit, windowSeconds } = RATE_LIMITS[group];
  const subject = userId ?? (await getHashedClientIp());
  const { isAllowed, retryAfterSeconds } = await countRequest(`${group}:${subject}`, limit, windowSeconds);
  if (isAllowed) return;

  const wait = retryAfterSeconds < 60 ? "a few seconds" : `about ${Math.ceil(retryAfterSeconds / 60)} minutes`;
  throw new AppError("RATE_LIMITED", { message: `Too many attempts. Please try again in ${wait}.` });
}
