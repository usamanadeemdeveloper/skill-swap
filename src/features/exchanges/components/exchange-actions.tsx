"use client";

import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { SubmitButton } from "@/components/shared/submit-button";
import { Button } from "@/components/ui/button";
import { useExchangeActions } from "@/features/exchanges/hooks/use-exchange-actions";
import type { Exchange } from "@/types/exchange.types";

type ExchangeActionsProps = Pick<
  Exchange,
  "id" | "status" | "isSender" | "needsYourResponse" | "needsYourConfirmation"
>;

export function ExchangeActions({
  id,
  status,
  isSender,
  needsYourResponse,
  needsYourConfirmation,
}: ExchangeActionsProps) {
  const { accept, reject, cancel, confirm, isPending } = useExchangeActions(id);

  if (needsYourResponse) {
    return (
      <div className="flex flex-wrap gap-2">
        <SubmitButton type="button" isPending={isPending} onClick={accept}>
          Accept
        </SubmitButton>
        <ConfirmDialog
          trigger={
            <Button variant="outline" disabled={isPending}>
              Decline
            </Button>
          }
          title="Decline this request?"
          description="This closes the request. You can still swap with this student later."
          confirmLabel="Decline request"
          onConfirm={reject}
        />
      </div>
    );
  }

  if (needsYourConfirmation) {
    return (
      <ConfirmDialog
        trigger={
          <SubmitButton type="button" isPending={isPending}>
            Mark as done
          </SubmitButton>
        }
        title="Have you finished this exchange?"
        description="Confirm once you've both taught and learned. The exchange completes when everyone has confirmed."
        confirmLabel="Yes, it's done"
        cancelLabel="Not yet"
        onConfirm={confirm}
      />
    );
  }

  if (status === "pending" && isSender) {
    return (
      <ConfirmDialog
        trigger={
          <Button variant="outline" disabled={isPending}>
            Cancel request
          </Button>
        }
        title="Cancel this request?"
        description="The other student won't be able to accept it any more."
        confirmLabel="Cancel request"
        cancelLabel="Keep it"
        onConfirm={cancel}
      />
    );
  }

  return null;
}
