import "server-only";

import { BaseRepository } from "@/server/supabase/base.repository";
import { createSessionClient } from "@/server/supabase/session-client";
import type { AppSupabaseClient } from "@/server/supabase/supabase.types";

/** Uses the admin's own session. The database checks the role again inside each function. */
class AdminRepository extends BaseRepository<"profiles"> {
  constructor(client: AppSupabaseClient) {
    super(client, "profiles");
  }

  async getStats() {
    return this.unwrapRequired(await this.client.rpc("get_admin_stats"));
  }

  async findStudents(search: string, limit: number) {
    const query = this.client.from("profiles").select("id, full_name, avatar_url, department, role, suspended_at");
    // Escape wildcards, so a search for "%" does not match everyone.
    const filtered = search ? query.ilike("full_name", `%${search.replace(/[\\%_]/g, "\\$&")}%`) : query;
    return this.unwrap(await filtered.order("created_at", { ascending: false }).limit(limit)) ?? [];
  }

  async setSuspension(userId: string, isSuspended: boolean) {
    this.unwrap(await this.client.rpc("set_user_suspension", { p_user_id: userId, p_suspended: isSuspended }));
  }

  async setRole(userId: string, role: "student" | "admin") {
    this.unwrap(await this.client.rpc("set_user_role", { p_user_id: userId, p_role: role }));
  }
}

export async function getAdminRepository() {
  return new AdminRepository(await createSessionClient());
}
