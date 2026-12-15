"use client";

import { SubmitButton } from "@/components/shared/submit-button";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { EXCHANGE_MESSAGE_MAX } from "@/features/exchanges/constants/exchange.constants";
import { useRequestForm } from "@/features/exchanges/hooks/use-request-form";
import type { SkillTag } from "@/types/skill.types";

import { SkillSelectField } from "./skill-select-field";

type RequestDialogProps = {
  userId: string;
  student: { id: string; fullName: string };
  theyTeach: SkillTag[];
  youTeach: SkillTag[];
};

export function RequestDialog({ userId, student, theyTeach, youTeach }: RequestDialogProps) {
  const form = useRequestForm({ userId, student, theyTeach, youTeach });

  return (
    <Dialog open={form.isOpen} onOpenChange={form.setIsOpen}>
      <DialogTrigger asChild>
        <Button>Request a swap</Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={form.onSubmit} className="grid gap-6">
          <DialogHeader>
            <DialogTitle>Request a swap with {student.fullName}</DialogTitle>
            <DialogDescription>They can accept or decline. You can chat once they accept.</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <SkillSelectField id={`learn-${student.id}`} label="You learn" skills={theyTeach} {...form.learn} />
            <SkillSelectField id={`teach-${student.id}`} label="You teach" skills={youTeach} {...form.teach} />
            <Field>
              <FieldLabel htmlFor={`message-${student.id}`}>Message</FieldLabel>
              <Textarea
                id={`message-${student.id}`}
                rows={3}
                maxLength={EXCHANGE_MESSAGE_MAX}
                value={form.message.value}
                onChange={(event) => form.message.onChange(event.target.value)}
              />
              <SubmitButton
                type="button"
                variant="outline"
                size="sm"
                className="w-fit"
                isPending={form.isDrafting}
                onClick={form.draftMessage}
              >
                Write it with AI
              </SubmitButton>
              <FieldDescription>Optional. Say hello and suggest when you could meet.</FieldDescription>
              <FieldError>{form.fieldErrors.message?.[0]}</FieldError>
            </Field>
          </FieldGroup>
          <DialogFooter>
            <SubmitButton isPending={form.isPending}>Send request</SubmitButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
