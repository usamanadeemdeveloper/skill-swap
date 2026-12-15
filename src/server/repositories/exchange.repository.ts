import "server-only";

import { BaseRepository } from "@/server/supabase/base.repository";
import { createSessionClient } from "@/server/supabase/session-client";
import type { AppSupabaseClient } from "@/server/supabase/supabase.types";
import type { LessonInput } from "@/features/exchanges/schemas/exchange.schema";
import type { Json } from "@/types/database.types";
import type { ExchangeStatus } from "@/types/exchange.types";

const EXCHANGE_DETAILS = `
  id, status, message, created_by, created_at, updated_at,
  lessons:exchange_lessons (
    id, teacher_id, learner_id, accepted_at, completed_at, last_read_at, learning_plan,
    review:reviews ( rating ),
    skill:skills ( id, name ),
    teacher:profiles!exchange_lessons_teacher_id_fkey ( id, full_name, avatar_url )
  )
` as const;

class ExchangeRepository extends BaseRepository<"exchanges"> {
  constructor(client: AppSupabaseClient) {
    super(client, "exchanges");
  }

  /** Starts from the member's own lessons, because that uses an index. */
  async findByMember(userId: string, statuses: readonly ExchangeStatus[], limit: number) {
    const rows = this.unwrap(
      await this.client
        .from("exchange_lessons")
        .select(`exchange:exchanges!inner ( ${EXCHANGE_DETAILS} )`)
        .eq("teacher_id", userId)
        .in("exchange.status", [...statuses])
        .order("exchange(updated_at)", { ascending: false })
        .limit(limit),
    );
    return (rows ?? []).map(({ exchange }) => exchange);
  }

  async findStatusesByMember(userId: string) {
    const rows = this.unwrap(
      await this.client.from("exchange_lessons").select("exchange:exchanges!inner ( status )").eq("teacher_id", userId),
    );
    return (rows ?? []).map(({ exchange }) => exchange.status);
  }

  async findDetails(id: string) {
    return this.unwrap(await this.client.from("exchanges").select(EXCHANGE_DETAILS).eq("id", id).maybeSingle());
  }

  async create(lessons: LessonInput[], message: string): Promise<string> {
    const rows = lessons.map(({ teacherId, learnerId, skillId }) => ({
      teacher_id: teacherId,
      learner_id: learnerId,
      skill_id: skillId,
    }));
    const result = await this.client.rpc("create_exchange", { p_lessons: rows, p_message: message });
    return this.unwrapRequired(result);
  }

  async respond(id: string, accept: boolean) {
    return this.unwrapRequired(await this.client.rpc("respond_to_exchange", { p_exchange_id: id, p_accept: accept }));
  }

  async cancel(id: string) {
    this.unwrap(await this.client.rpc("cancel_exchange", { p_exchange_id: id }));
  }

  async saveLearningPlan(lessonId: string, plan: Json) {
    this.unwrap(await this.client.rpc("save_learning_plan", { p_lesson_id: lessonId, p_plan: plan }));
  }

  async countUnread() {
    return this.unwrap(await this.client.rpc("count_unread_messages")) ?? [];
  }

  async markRead(id: string) {
    this.unwrap(await this.client.rpc("mark_exchange_read", { p_exchange_id: id }));
  }

  async confirmCompletion(id: string) {
    return this.unwrapRequired(await this.client.rpc("confirm_exchange_completion", { p_exchange_id: id }));
  }
}

export async function getExchangeRepository() {
  return new ExchangeRepository(await createSessionClient());
}

export type ExchangeRow = NonNullable<Awaited<ReturnType<ExchangeRepository["findDetails"]>>>;
