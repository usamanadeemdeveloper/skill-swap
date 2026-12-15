import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { SkillOption } from "@/types/skill.types";
import { groupByCategory } from "@/utils/group-by-category";

type SentenceSelectProps = {
  id: string;
  label: string;
  skills: SkillOption[];
  value: string;
  onChange: (slug: string) => void;
};

export function SentenceSelect({ id, label, skills, value, onChange }: SentenceSelectProps) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm text-board-muted">
        {label}
      </label>
      <Select name={id} value={value} onValueChange={onChange}>
        <SelectTrigger
          id={id}
          className="w-full border-board-foreground/30 bg-board-foreground/5 px-3 text-base font-medium data-[size=default]:h-12 dark:bg-board-foreground/5"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {groupByCategory(skills).map(({ category, items }) => (
            <SelectGroup key={category}>
              <SelectLabel>{category}</SelectLabel>
              {items.map(({ slug, name }) => (
                <SelectItem key={slug} value={slug}>
                  {name}
                </SelectItem>
              ))}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
