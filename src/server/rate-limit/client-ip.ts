import "server-only";

import { createHmac } from "node:crypto";
import { headers } from "next/headers";

import { env } from "@/config/env";

/** Returns a hash, so raw IP addresses are never stored. */
export async function getHashedClientIp(): Promise<string> {
  const headerStore = await headers();
  const ip = headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  return createHmac("sha256", env.SUPABASE_SECRET_KEY).update(ip).digest("hex");
}
