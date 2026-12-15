import "server-only";

import { BaseRepository } from "@/server/supabase/base.repository";
import { createSessionClient } from "@/server/supabase/session-client";
import type { AppSupabaseClient } from "@/server/supabase/supabase.types";

type SearchOptions = { search?: string; category?: string; skill?: string; limit: number; offset: number };

/** Finds other students, for the marketplace and matching. */
class StudentRepository extends BaseRepository<"profiles"> {
  constructor(client: AppSupabaseClient) {
    super(client, "profiles");
  }

  async search({ search, category, skill, limit, offset }: SearchOptions) {
    const result = await this.client.rpc("search_students", {
      p_search: search,
      p_category: category,
      p_skill: skill,
      p_limit: limit,
      p_offset: offset,
    });
    return this.unwrap(result) ?? [];
  }

  async findMatches(limit: number) {
    return this.unwrap(await this.client.rpc("find_matches", { p_limit: limit })) ?? [];
  }

  async findThreeWayMatches(limit: number) {
    return this.unwrap(await this.client.rpc("find_three_way_matches", { p_limit: limit })) ?? [];
  }
}

export async function getStudentRepository() {
  return new StudentRepository(await createSessionClient());
}
