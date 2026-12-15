import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import type { RefObject } from "react";

import { Field, FieldError } from "@/components/ui/field";
import { env } from "@/config/env";

type CaptchaFieldProps = {
  widgetRef: RefObject<TurnstileInstance | null>;
  onVerify: (token: string) => void;
  onExpire: () => void;
  error?: { message?: string };
};

export function CaptchaField({ widgetRef, onVerify, onExpire, error }: CaptchaFieldProps) {
  return (
    <Field>
      <Turnstile
        ref={widgetRef}
        siteKey={env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
        onSuccess={onVerify}
        onExpire={onExpire}
        onError={onExpire}
        options={{ size: "flexible" }}
      />
      <FieldError errors={[error]} />
    </Field>
  );
}
