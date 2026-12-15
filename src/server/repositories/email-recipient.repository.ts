import "server-only";

import { createAdminClient } from "@/server/supabase/admin-client";

/** Addresses are not stored in profiles, so only the server can look them up. */
export async function findEmailRecipient(userId: string): Promise<string | null> {
  const client = createAdminClient();
  const { data: profile } = await client
    .from("profiles")
    .select("email_notifications, suspended_at")
    .eq("id", userId)
    .maybeSingle();
  if (!profile?.email_notifications || profile.suspended_at) return null;

  const { data } = await client.auth.admin.getUserById(userId);
  return data.user?.email ?? null;
}
