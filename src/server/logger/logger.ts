import "server-only";

import pino from "pino";

import { env } from "@/config/env";

export const logger = pino({
  level: env.LOG_LEVEL,
  base: { app: "skill-swap" },
  redact: {
    paths: ["password", "token", "captchaToken", "*.password", "*.token", "*.captchaToken", "email", "*.email"],
    censor: "[hidden]",
  },
  ...(process.env.NODE_ENV === "development" && {
    transport: { target: "pino-pretty", options: { colorize: true, ignore: "pid,hostname,app" } },
  }),
});
