import { ArrowRight, Check } from "lucide-react";

import { SkillBadge } from "@/components/shared/skill-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import { getMemberProgress } from "@/features/exchanges/utils/get-member-progress";
import type { Exchange } from "@/types/exchange.types";

export function ExchangeMembers({ exchange }: { exchange: Exchange }) {
  return (
    <ul className="divide-y">
      {exchange.members.map((member) => {
        const progress = getMemberProgress(member, exchange.status);
        return (
          <li key={member.id} className="flex flex-wrap items-center gap-3 py-4 first:pt-0 last:pb-0">
            <UserAvatar name={member.fullName} imageUrl={member.avatarUrl} size="lg" />
            <div className="min-w-0 flex-1 space-y-1">
              <p className="font-medium">
                {member.fullName}
                {member.isYou && <span className="text-muted-foreground"> (you)</span>}
              </p>
              <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                teaches <SkillBadge kind={member.isYou ? "offered" : "wanted"}>{member.teaches.name}</SkillBadge>
                <ArrowRight className="size-3.5" aria-hidden /> {member.learnerName}
              </p>
            </div>
            {progress && (
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                {progress.isDone && <Check className="size-4 text-primary" aria-hidden />}
                {progress.label}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
