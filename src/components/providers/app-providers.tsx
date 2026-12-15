"use client";

import { ProgressProvider } from "@bprogress/next/app";
import { ThemeProvider } from "next-themes";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import type { ReactNode } from "react";

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

type AppProvidersProps = { children: ReactNode; nonce?: string };

export function AppProviders({ children, nonce }: AppProvidersProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange nonce={nonce}>
      <NuqsAdapter>
        <ProgressProvider height="3px" color="var(--primary)" options={{ showSpinner: false }} shallowRouting>
          <TooltipProvider>{children}</TooltipProvider>
        </ProgressProvider>
      </NuqsAdapter>
      <Toaster position="top-center" />
    </ThemeProvider>
  );
}
