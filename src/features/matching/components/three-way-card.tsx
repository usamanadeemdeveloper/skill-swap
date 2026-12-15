"use client";

import { ArrowRight } from "lucide-react";

import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { SkillBadge } from "@/components/shared/skill-badge";
import { SubmitButton } from "@/components/shared/submit-button";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useThreeWayRequest } from "@/features/matching/hooks/use-three-way-request";
import type { ThreeWayMatch } from "@/types/match.types";

type ThreeWayCardProps = { match: ThreeWayMatch; user: { id: string; fullName: string } };

export function ThreeWayCard({ match, user }: ThreeWayCardProps) {
  const { sendRequest, isPending } = useThreeWayRequest(user.id, match);
  const { second, third, youTeach, secondTeaches, thirdTeaches } = match;
  const steps = [
    { from: "You", name: user.fullName, skill: youTeach.name, to: second.fullName, isYou: true },
    { from: second.fullName, name: second.fullName, skill: secondTeaches.name, to: third.fullName, isYou: false },
    { from: third.fullName, name: third.fullName, skill: thirdTeaches.name, to: "you", isYou: false },
  ];

  return (
    <Card className="h-full">
      <CardContent className="flex-1">
        <ol className="space-y-4">
          {steps.map(({ from, name, skill, to, isYou }) => (
            <li key={from} className="flex items-center gap-3">
              <UserAvatar name={name} size="lg" />
              <div className="min-w-0 space-y-1 text-sm">
                <p className="font-medium">{isYou ? "You teach" : `${from} teaches`}</p>
                <p className="flex flex-wrap items-center gap-2 text-muted-foreground">
                  <SkillBadge kind={isYou ? "offered" : "wanted"}>{skill}</SkillBadge>
                  <ArrowRight className="size-3.5" aria-hidden /> {to}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </CardContent>
      <CardFooter>
        <ConfirmDialog
          trigger={
            <SubmitButton type="button" isPending={isPending}>
              Request this swap
            </SubmitButton>
          }
          title="Ask both students?"
          description={`${second.fullName} and ${third.fullName} both need to accept before this swap starts.`}
          confirmLabel="Send request"
          onConfirm={sendRequest}
        />
      </CardFooter>
    </Card>
  );
}
