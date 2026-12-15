"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";
import { useEmailNotifications } from "@/features/profile/hooks/use-email-notifications";

export function EmailNotificationsCard({ initialValue }: { initialValue: boolean }) {
  const { isEnabled, isPending, toggle } = useEmailNotifications(initialValue);

  return (
    <Card>
      <CardContent>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="emailNotifications">Email notifications</FieldLabel>
            <FieldDescription>Get an email about requests, updates and new messages.</FieldDescription>
          </FieldContent>
          <Switch id="emailNotifications" checked={isEnabled} disabled={isPending} onCheckedChange={toggle} />
        </Field>
      </CardContent>
    </Card>
  );
}
