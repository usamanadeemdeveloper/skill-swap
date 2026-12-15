"use client";

import { SubmitButton } from "@/components/shared/submit-button";
import { TextField } from "@/components/shared/text-field";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { useProfileForm } from "@/features/profile/hooks/use-profile-form";
import type { ProfileDefaults } from "@/features/profile/schemas/profile.schema";
import type { SkillOption } from "@/types/skill.types";

import { ProfileDraftField } from "./profile-draft-field";
import { SemesterField } from "./semester-field";
import { SkillSection } from "./skill-section";

type ProfileFormProps = {
  defaultValues: ProfileDefaults;
  skillOptions: SkillOption[];
  submitLabel: string;
  redirectTo?: string;
};

export function ProfileForm({ defaultValues, skillOptions, submitLabel, redirectTo }: ProfileFormProps) {
  const { form, isPending, onSubmit } = useProfileForm(defaultValues, redirectTo);
  const { control, register, formState } = form;
  const { errors } = formState;

  return (
    <form onSubmit={onSubmit} noValidate>
      <FieldGroup>
        <ProfileDraftField form={form} />
        <TextField
          id="fullName"
          label="Full name"
          autoComplete="name"
          error={errors.fullName}
          {...register("fullName")}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="department"
            label="Department"
            placeholder="Computer Science"
            error={errors.department}
            {...register("department")}
          />
          <SemesterField control={control} />
        </div>
        <Field data-invalid={Boolean(errors.bio)}>
          <FieldLabel htmlFor="bio">About you</FieldLabel>
          <Textarea id="bio" rows={4} aria-invalid={Boolean(errors.bio)} {...register("bio")} />
          <FieldDescription>Optional. Tell others how you like to teach and learn.</FieldDescription>
          <FieldError errors={[errors.bio]} />
        </Field>
        <FieldSeparator />
        <SkillSection
          control={control}
          kind="offered"
          title="Skills you can teach"
          description="You don't need to be an expert. Choose what you could explain to a beginner."
          skillOptions={skillOptions}
        />
        <SkillSection
          control={control}
          kind="wanted"
          title="Skills you want to learn"
          description="We use these to find students who can teach you."
          skillOptions={skillOptions}
        />
        <FieldError errors={[errors.skills?.root ?? (errors.skills as { message?: string } | undefined)]} />
        <SubmitButton size="lg" className="w-full sm:w-fit" isPending={isPending}>
          {submitLabel}
        </SubmitButton>
      </FieldGroup>
    </form>
  );
}
