import Link from "next/link";

import { SkillList } from "@/components/shared/skill-list";
import { StudentHeading } from "@/components/shared/student-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { ROUTES } from "@/constants/routes.constants";
import { SwapAction } from "@/features/exchanges/components/swap-action";
import { explainMatch } from "@/features/matching/utils/explain-match";
import type { Match } from "@/types/match.types";

export function MatchCard({ match, userId }: { match: Match; userId: string }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <StudentHeading {...match} />
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
        <p className="text-sm">{explainMatch(match)}</p>
        <SkillList label="You learn" kind="wanted" skills={match.theyTeach} />
        <SkillList label="You teach" kind="offered" skills={match.youTeach} />
      </CardContent>
      <CardFooter className="gap-2">
        <SwapAction
          userId={userId}
          student={match}
          theyTeach={match.theyTeach}
          youTeach={match.youTeach}
          openExchangeId={match.openExchangeId}
        />
        <Button asChild variant="ghost">
          <Link href={ROUTES.student(match.id)}>View profile</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
