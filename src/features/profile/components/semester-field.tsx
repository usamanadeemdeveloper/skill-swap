import { useController, type Control } from "react-hook-form";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PROFILE_LIMITS } from "@/features/profile/constants/profile.constants";
import type { ProfileFormValues, ProfileInput } from "@/features/profile/schemas/profile.schema";

export function SemesterField({ control }: { control: Control<ProfileFormValues, unknown, ProfileInput> }) {
  const {
    field: { ref, value, onChange },
    fieldState,
  } = useController({ control, name: "semester" });

  return (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor="semester">Semester</FieldLabel>
      <Select name="semester" value={value?.toString() ?? ""} onValueChange={(next) => onChange(Number(next))}>
        <SelectTrigger id="semester" ref={ref} aria-invalid={fieldState.invalid} className="w-full">
          <SelectValue placeholder="Choose one" />
        </SelectTrigger>
        <SelectContent>
          {Array.from({ length: PROFILE_LIMITS.semesterMax }, (_, index) => (
            <SelectItem key={index} value={`${index + 1}`}>
              Semester {index + 1}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldError errors={[fieldState.error]} />
    </Field>
  );
}
