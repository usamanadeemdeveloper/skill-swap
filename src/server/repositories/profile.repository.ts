import "server-only";

import { BaseRepository } from "@/server/supabase/base.repository";
import { createSessionClient } from "@/server/supabase/session-client";
import type { AppSupabaseClient } from "@/server/supabase/supabase.types";
import type { Json } from "@/types/database.types";

const PROFILE_WITH_SKILLS = `
  *,
  profile_skills ( kind, level, skill:skills ( id, name, slug ) )
` as const;

class ProfileRepository extends BaseRepository<"profiles"> {
  constructor(client: AppSupabaseClient) {
    super(client, "profiles");
  }

  async findWithSkills(id: string) {
    return this.unwrap(await this.client.from("profiles").select(PROFILE_WITH_SKILLS).eq("id", id).maybeSingle());
  }

  async replaceSkills(skills: Json) {
    this.unwrap(await this.client.rpc("set_profile_skills", { p_skills: skills }));
  }

  async findReviews(profileId: string) {
    return this.unwrap(await this.client.rpc("get_profile_reviews", { p_profile_id: profileId })) ?? [];
  }
}

export async function getProfileRepository() {
  return new ProfileRepository(await createSessionClient());
}
