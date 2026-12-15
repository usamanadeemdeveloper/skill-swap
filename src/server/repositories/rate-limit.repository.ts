import "server-only";

import { translateDatabaseError } from "@/server/errors/translate-database-error";
import { createAdminClient } from "@/server/supabase/admin-client";

export async function countRequest(key: string, limit: number, windowSeconds: number) {
  const { data, error } = await createAdminClient()
    .rpc("check_rate_limit", { p_key: key, p_limit: limit, p_window_seconds: windowSeconds })
    .single();
  if (error) throw translateDatabaseError(error);
  return { isAllowed: data.allowed, retryAfterSeconds: data.retry_after_seconds };
}
