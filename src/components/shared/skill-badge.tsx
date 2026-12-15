import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import type { SkillKind } from "@/types/skill.types";
import { cn } from "@/lib/utils";

const KIND_STYLES: Record<SkillKind, string> = {
  offered: "bg-teach text-teach-foreground",
  wanted: "bg-learn text-learn-foreground",
};

export function SkillBadge({ kind, children }: { kind: SkillKind; children: ReactNode }) {
  return <Badge className={cn("font-medium", KIND_STYLES[kind])}>{children}</Badge>;
}
