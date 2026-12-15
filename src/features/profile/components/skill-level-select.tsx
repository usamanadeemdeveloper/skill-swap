import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SKILL_LEVEL_LABELS, SKILL_LEVELS } from "@/constants/skill.constants";
import type { SkillLevel } from "@/types/skill.types";

type SkillLevelSelectProps = { skillName: string; value: SkillLevel; onChange: (level: SkillLevel) => void };

export function SkillLevelSelect({ skillName, value, onChange }: SkillLevelSelectProps) {
  return (
    <Select name={`level-${skillName}`} value={value} onValueChange={(level) => onChange(level as SkillLevel)}>
      <SelectTrigger size="sm" className="w-32" aria-label={`Your level in ${skillName}`}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {SKILL_LEVELS.map((level) => (
          <SelectItem key={level} value={level}>
            {SKILL_LEVEL_LABELS[level]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
