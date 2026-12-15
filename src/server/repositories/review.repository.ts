import "server-only";

import { BaseRepository } from "@/server/supabase/base.repository";
import { createSessionClient } from "@/server/supabase/session-client";
import type { AppSupabaseClient } from "@/server/supabase/supabase.types";

class ReviewRepository extends BaseRepository<"reviews"> {
  constructor(client: AppSupabaseClient) {
    super(client, "reviews", "lesson_id");
  }

  async findLatest(limit: number) {
    const result = await this.client.from("reviews").select("*").order("created_at", { ascending: false }).limit(limit);
    return this.unwrap(result) ?? [];
  }

  async findByTeacher(profileId: string) {
    return this.unwrap(await this.client.rpc("get_profile_reviews", { p_profile_id: profileId })) ?? [];
  }
}

export async function getReviewRepository() {
  return new ReviewRepository(await createSessionClient());
}
