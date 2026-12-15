"use client";

import { SubmitButton } from "@/components/shared/submit-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { createLearningPlanAction } from "@/features/exchanges/actions/create-learning-plan.action";
import { EXCHANGE_MESSAGES } from "@/features/exchanges/constants/exchange.constants";
import { useServerAction } from "@/hooks/use-server-action";
import type { LearningPlan } from "@/schemas/learning-plan.schema";

type LearningPlanCardProps = { exchangeId: string; skillName: string; plan: LearningPlan | null };

export function LearningPlanCard({ exchangeId, skillName, plan }: LearningPlanCardProps) {
  const { execute, isPending } = useServerAction(createLearningPlanAction, {
    successMessage: EXCHANGE_MESSAGES.planReady,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Your plan for {skillName}</h2>
        </CardTitle>
        <CardDescription>{plan?.summary ?? "Get four sessions that fit your level, written by AI."}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {plan && (
          <ol className="space-y-4">
            {plan.sessions.map(({ title, goal, activity }, index) => (
              <li key={title} className="grid grid-cols-[2rem_1fr] gap-2">
                <span className="font-heading text-xl font-bold text-primary">{index + 1}</span>
                <div className="space-y-1 text-sm">
                  <h3 className="text-base font-semibold">{title}</h3>
                  <p>{goal}</p>
                  <p className="text-muted-foreground">{activity}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
        <SubmitButton
          type="button"
          variant={plan ? "outline" : "default"}
          isPending={isPending}
          onClick={() => execute({ exchangeId })}
        >
          {plan ? "Write a new plan" : "Write my plan"}
        </SubmitButton>
      </CardContent>
    </Card>
  );
}
