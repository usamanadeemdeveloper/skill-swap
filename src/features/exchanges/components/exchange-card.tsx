import Link from "next/link";

import { SkillBadge } from "@/components/shared/skill-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ROUTES } from "@/constants/routes.constants";
import { describeProgress } from "@/features/exchanges/utils/describe-progress";
import type { Exchange } from "@/types/exchange.types";

import { ExchangeActions } from "./exchange-actions";
import { ExchangeStatusBadge } from "./exchange-status-badge";

export function ExchangeCard({ exchange }: { exchange: Exchange }) {
  const partners = exchange.members.filter(({ isYou }) => !isYou);

  return (
    <Card>
      <CardContent className="flex flex-col gap-5 md:flex-row md:items-center">
        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {partners.map(({ id, fullName, avatarUrl }) => (
                <UserAvatar key={id} name={fullName} imageUrl={avatarUrl} size="lg" />
              ))}
            </div>
            <div className="min-w-0">
              <Link
                href={ROUTES.exchange(exchange.id)}
                className="font-heading font-semibold underline-offset-4 hover:underline"
              >
                {partners.map(({ fullName }) => fullName).join(" and ")}
              </Link>
              <p className="text-sm text-muted-foreground">{describeProgress(exchange)}</p>
            </div>
          </div>
          <dl className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <div className="flex items-center gap-2">
              <dt className="text-muted-foreground">You learn</dt>
              <dd>
                <SkillBadge kind="wanted">{exchange.youLearn.skill.name}</SkillBadge>
              </dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="text-muted-foreground">You teach</dt>
              <dd>
                <SkillBadge kind="offered">{exchange.youTeach.skill.name}</SkillBadge>
              </dd>
            </div>
          </dl>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {exchange.unreadCount > 0 && (
            <Badge>{exchange.unreadCount === 1 ? "1 new message" : `${exchange.unreadCount} new messages`}</Badge>
          )}
          <ExchangeStatusBadge status={exchange.status} />
          <ExchangeActions {...exchange} />
        </div>
      </CardContent>
    </Card>
  );
}
