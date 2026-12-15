import type { ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

type SubmitButtonProps = ComponentProps<typeof Button> & { isPending: boolean };

export function SubmitButton({ isPending, disabled, children, type = "submit", ...props }: SubmitButtonProps) {
  return (
    <Button type={type} disabled={disabled || isPending} aria-busy={isPending} {...props}>
      {isPending && <Spinner />}
      {children}
    </Button>
  );
}
