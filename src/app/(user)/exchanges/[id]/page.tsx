import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { z } from "zod";

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChatRoom } from "@/features/chat/components/chat-room";
import { LearningPlanCard } from "@/features/exchanges/components/learning-plan-card";
import { ReviewForm } from "@/features/reviews/components/review-form";
import { getMessages } from "@/server/services/chat.service";
import { ExchangeActions } from "@/features/exchanges/components/exchange-actions";
import { ExchangeMembers } from "@/features/exchanges/components/exchange-members";
import { ExchangeStatusBadge } from "@/features/exchanges/components/exchange-status-badge";
import { describeProgress } from "@/features/exchanges/utils/describe-progress";
import { getExchange } from "@/server/services/exchange.service";
import { requireOnboardedPageUser } from "@/server/services/session.service";

export const metadata: Metadata = { title: "Exchange" };

export default async function ExchangePage({ params }: PageProps<"/exchanges/[id]">) {
  const user = await requireOnboardedPageUser();
  const { id } = await params;
  const exchange = z.guid().safeParse(id).success ? await getExchange(id, user) : null;
  if (!exchange) notFound();
  const { youLearn, status } = exchange;
  const hasStarted = status === "accepted" || status === "completed";
  const messages = hasStarted ? await getMessages(id) : [];

  return (
    <div className="space-y-8">
      <PageHeader
        title={`${exchange.youTeach.skill.name} for ${exchange.youLearn.skill.name}`}
        description={describeProgress(exchange)}
      >
        <div className="flex items-center gap-3">
          <ExchangeStatusBadge status={exchange.status} />
          <ExchangeActions {...exchange} />
        </div>
      </PageHeader>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>
                <h2>Who teaches what</h2>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <ExchangeMembers exchange={exchange} />
              {exchange.message && (
                <blockquote className="rounded-lg bg-muted p-4 text-sm whitespace-pre-wrap">
                  {exchange.message}
                </blockquote>
              )}
            </CardContent>
          </Card>
          {status === "completed" && !youLearn.isReviewed && (
            <ReviewForm lessonId={youLearn.lessonId} teacherName={youLearn.teacher.fullName} />
          )}
          {hasStarted && <LearningPlanCard exchangeId={id} skillName={youLearn.skill.name} plan={youLearn.plan} />}
        </div>
        {hasStarted && (
          <ChatRoom
            exchangeId={id}
            userId={user.id}
            memberNames={Object.fromEntries(exchange.members.map((member) => [member.id, member.fullName]))}
            initialMessages={messages}
          />
        )}
      </div>
    </div>
  );
}
