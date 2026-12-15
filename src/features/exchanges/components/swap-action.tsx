import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes.constants";
import type { SkillTag } from "@/types/skill.types";

import { RequestDialog } from "./request-dialog";

type SwapActionProps = {
  userId: string;
  student: { id: string; fullName: string };
  theyTeach: SkillTag[];
  youTeach: SkillTag[];
  openExchangeId: string | null;
};

/** Opens the exchange you already share, or offers to start one. */
export function SwapAction({ openExchangeId, ...request }: SwapActionProps) {
  if (!openExchangeId) return <RequestDialog {...request} />;

  return (
    <Button asChild variant="secondary">
      <Link href={ROUTES.exchange(openExchangeId)}>Open your swap</Link>
    </Button>
  );
}
