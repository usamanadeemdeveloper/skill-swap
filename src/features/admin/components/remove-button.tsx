"use client";

import { Trash2 } from "lucide-react";

import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { useServerAction } from "@/hooks/use-server-action";
import type { ServerAction } from "@/types/action.types";

type RemoveButtonProps<TId> = {
  id: TId;
  label: string;
  description: string;
  action: ServerAction<{ id: TId }, void>;
};

export function RemoveButton<TId>({ id, label, description, action }: RemoveButtonProps<TId>) {
  const { execute, isPending } = useServerAction(action, { successMessage: "Removed." });

  return (
    <ConfirmDialog
      trigger={
        <Button variant="ghost" size="icon-sm" disabled={isPending} aria-label={`Remove ${label}`}>
          <Trash2 />
        </Button>
      }
      title={`Remove ${label}?`}
      description={description}
      confirmLabel="Remove"
      isDestructive
      onConfirm={() => execute({ id })}
    />
  );
}
