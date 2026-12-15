"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";

import { CONNECTION_ERROR_MESSAGE } from "@/constants/error.constants";
import type { ServerAction } from "@/types/action.types";
import type { FieldErrors } from "@/types/api.types";

type Options<TData> = {
  successMessage?: string | ((data: TData) => string | undefined);
  onSuccess?: (data: TData) => void;
  onError?: () => void;
};

/** Runs a Server Action and shows its success or error toast. Every form and button uses this. */
export function useServerAction<TInput, TData>(action: ServerAction<TInput, TData>, options: Options<TData> = {}) {
  const [isPending, startTransition] = useTransition();
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const execute = (input: TInput) =>
    startTransition(async () => {
      setFieldErrors({});
      try {
        const result = await action(input);
        if (!result.success) {
          setFieldErrors(result.error.fields ?? {});
          toast.error(result.error.message);
          options.onError?.();
          return;
        }
        const message =
          typeof options.successMessage === "function" ? options.successMessage(result.data) : options.successMessage;
        if (message) toast.success(message);
        options.onSuccess?.(result.data);
      } catch {
        toast.error(CONNECTION_ERROR_MESSAGE);
        options.onError?.();
      }
    });

  return { execute, isPending, fieldErrors };
}
