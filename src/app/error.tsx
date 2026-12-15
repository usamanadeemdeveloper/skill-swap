"use client";

import { ErrorMessage } from "@/components/shared/error-message";

export default function AppError({ reset }: { error: Error; reset: () => void }) {
  return <ErrorMessage onRetry={reset} />;
}
