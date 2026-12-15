import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useSkillPicker } from "@/features/profile/hooks/use-skill-picker";
import type { SkillOption } from "@/types/skill.types";

type SkillPickerProps = { label: string; options: SkillOption[]; onSelect: (skillId: number) => void };

export function SkillPicker({ label, options, onSelect }: SkillPickerProps) {
  const { isOpen, setIsOpen, groups, select } = useSkillPicker(options, onSelect);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button type="button" variant="outline" className="w-fit">
          <Plus /> {label}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-72 p-0">
        <Command>
          <CommandInput placeholder="Search skills" />
          <CommandList>
            <CommandEmpty>No skill found.</CommandEmpty>
            {groups.map(([category, skills]) => (
              <CommandGroup key={category} heading={category}>
                {skills?.map(({ id, name }) => (
                  <CommandItem key={id} value={name} onSelect={() => select(id)}>
                    {name}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
