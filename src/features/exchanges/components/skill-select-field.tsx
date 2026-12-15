import { Field, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { SkillTag } from "@/types/skill.types";

type SkillSelectFieldProps = {
  id: string;
  label: string;
  skills: SkillTag[];
  value: string;
  onChange: (value: string) => void;
};

export function SkillSelectField({ id, label, skills, value, onChange }: SkillSelectFieldProps) {
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Select name={id} value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {skills.map((skill) => (
            <SelectItem key={skill.id} value={String(skill.id)}>
              {skill.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}
