import { X } from "lucide-react";
import type { Control } from "react-hook-form";

import { SkillBadge } from "@/components/shared/skill-badge";
import { Button } from "@/components/ui/button";
import { FieldDescription, FieldLegend, FieldSet } from "@/components/ui/field";
import { useSkillSelection } from "@/features/profile/hooks/use-skill-selection";
import type { ProfileFormValues, ProfileInput } from "@/features/profile/schemas/profile.schema";
import type { SkillKind, SkillOption } from "@/types/skill.types";

import { SkillLevelSelect } from "./skill-level-select";
import { SkillPicker } from "./skill-picker";

type SkillSectionProps = {
  control: Control<ProfileFormValues, unknown, ProfileInput>;
  kind: SkillKind;
  title: string;
  description: string;
  skillOptions: SkillOption[];
};

export function SkillSection({ control, kind, title, description, skillOptions }: SkillSectionProps) {
  const { selected, available, add, remove, changeLevel } = useSkillSelection({ control, kind, skillOptions });

  return (
    <FieldSet className="gap-3">
      <FieldLegend>{title}</FieldLegend>
      <FieldDescription>{description}</FieldDescription>
      {selected.length > 0 && (
        <ul className="divide-y rounded-lg border">
          {selected.map(({ id, name, level }) => (
            <li key={id} className="flex flex-wrap items-center gap-2 p-2.5">
              <SkillBadge kind={kind}>{name}</SkillBadge>
              <div className="ml-auto flex items-center gap-1">
                <SkillLevelSelect skillName={name} value={level} onChange={(next) => changeLevel(id, next)} />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Remove ${name}`}
                  onClick={() => remove(id)}
                >
                  <X />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <SkillPicker
        label={kind === "offered" ? "Add a skill to teach" : "Add a skill to learn"}
        options={available}
        onSelect={add}
      />
    </FieldSet>
  );
}
