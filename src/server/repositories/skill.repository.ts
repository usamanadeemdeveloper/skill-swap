import "server-only";

import { BaseRepository } from "@/server/supabase/base.repository";
import { createSessionClient } from "@/server/supabase/session-client";
import type { AppSupabaseClient } from "@/server/supabase/supabase.types";

class SkillRepository extends BaseRepository<"skills"> {
  constructor(client: AppSupabaseClient) {
    super(client, "skills");
  }

  /** Readable without signing in, unlike the student counts. */
  async findAllWithCategory() {
    const result = await this.client
      .from("skills")
      .select("id, name, slug, category:categories!inner ( name, slug )")
      .order("name");
    return this.unwrap(result) ?? [];
  }

  async findAllWithStudentCount() {
    return this.unwrap(await this.client.rpc("list_skill_overview")) ?? [];
  }
}

export async function getSkillRepository() {
  return new SkillRepository(await createSessionClient());
}
