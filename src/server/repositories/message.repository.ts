import "server-only";

import { BaseRepository } from "@/server/supabase/base.repository";
import { createSessionClient } from "@/server/supabase/session-client";
import type { AppSupabaseClient } from "@/server/supabase/supabase.types";

const MESSAGE_COLUMNS = "id, sender_id, body, created_at" as const;

class MessageRepository extends BaseRepository<"messages"> {
  constructor(client: AppSupabaseClient) {
    super(client, "messages");
  }

  /** Newest first. Pass the oldest ID you have to load earlier messages. */
  async findPage(exchangeId: string, limit: number, before?: number) {
    let query = this.client.from("messages").select(MESSAGE_COLUMNS).eq("exchange_id", exchangeId);
    if (before) query = query.lt("id", before);
    return this.unwrap(await query.order("id", { ascending: false }).limit(limit)) ?? [];
  }

  async create(exchangeId: string, senderId: string, body: string) {
    const result = await this.client
      .from("messages")
      .insert({ exchange_id: exchangeId, sender_id: senderId, body })
      .select(MESSAGE_COLUMNS)
      .single();
    return this.unwrapRequired(result);
  }
}

export async function getMessageRepository() {
  return new MessageRepository(await createSessionClient());
}
