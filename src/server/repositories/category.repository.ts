import "server-only";

import { BaseRepository } from "@/server/supabase/base.repository";
import { createSessionClient } from "@/server/supabase/session-client";
import type { AppSupabaseClient } from "@/server/supabase/supabase.types";

class CategoryRepository extends BaseRepository<"categories"> {
  constructor(client: AppSupabaseClient) {
    super(client, "categories");
  }

  async findAll() {
    return this.unwrap(await this.client.from("categories").select("*").order("name")) ?? [];
  }
}

export async function getCategoryRepository() {
  return new CategoryRepository(await createSessionClient());
}
