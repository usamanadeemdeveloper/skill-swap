import type { SkillKind, SkillTag } from "@/types/skill.types";

import { SkillBadge } from "./skill-badge";

type SkillListProps = { label: string; kind: SkillKind; skills: SkillTag[]; limit?: number };

export function SkillList({ label, kind, skills, limit = skills.length }: SkillListProps) {
  const hiddenCount = skills.length - limit;

  return (
    <div className="space-y-1.5">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <ul className="flex flex-wrap gap-1.5">
        {skills.slice(0, limit).map((skill) => (
          <li key={skill.id}>
            <SkillBadge kind={kind}>{skill.name}</SkillBadge>
          </li>
        ))}
        {hiddenCount > 0 && <li className="text-xs text-muted-foreground">+{hiddenCount} more</li>}
        {skills.length === 0 && <li className="text-sm text-muted-foreground">None yet</li>}
      </ul>
    </div>
  );
}
