"use client";

import { ErrorMessage } from "@/components/shared/error-message";

export default function AdminAreaError({ reset }: { error: Error; reset: () => void }) {
  return <ErrorMessage onRetry={reset} />;
}
