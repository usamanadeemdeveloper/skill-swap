import type { UseFormReturn } from "react-hook-form";

import { SubmitButton } from "@/components/shared/submit-button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { useProfileDraft } from "@/features/profile/hooks/use-profile-draft";
import type { ProfileFormValues, ProfileInput } from "@/features/profile/schemas/profile.schema";

export function ProfileDraftField({ form }: { form: UseFormReturn<ProfileFormValues, unknown, ProfileInput> }) {
  const { description, setDescription, isPending, error, fillForm } = useProfileDraft(form);

  return (
    <Field className="rounded-xl bg-accent p-4">
      <FieldLabel htmlFor="description">Let AI fill this in</FieldLabel>
      <Textarea
        id="description"
        rows={3}
        maxLength={1000}
        className="bg-background"
        placeholder="I'm in my 5th semester of Media Sciences. I'm good at posters and logos, and I'd love to learn Python."
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <FieldDescription>
        Describe yourself in your own words. You can change everything before you save.
      </FieldDescription>
      <FieldError>{error}</FieldError>
      <SubmitButton type="button" variant="outline" className="sm:w-fit" isPending={isPending} onClick={fillForm}>
        Fill in my profile
      </SubmitButton>
    </Field>
  );
}
