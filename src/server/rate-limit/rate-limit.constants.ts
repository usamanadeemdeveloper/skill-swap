const MINUTE = 60;
const HOUR = 60 * MINUTE;

export const RATE_LIMITS = {
  auth: { limit: 10, windowSeconds: 10 * MINUTE },
  ai: { limit: 15, windowSeconds: MINUTE },
  exchangeRequest: { limit: 10, windowSeconds: HOUR },
  chat: { limit: 30, windowSeconds: MINUTE },
  change: { limit: 60, windowSeconds: MINUTE },
} as const;

export type RateLimitGroup = keyof typeof RATE_LIMITS;
