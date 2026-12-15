"use client";

import type { TurnstileInstance } from "@marsidev/react-turnstile";
import { useRef } from "react";

/** Turnstile tokens work once, so the widget is reset after every failed attempt. */
export function useCaptcha(onTokenChange: (token: string) => void) {
  const widgetRef = useRef<TurnstileInstance>(null);

  const clearToken = () => onTokenChange("");
  const resetCaptcha = () => {
    clearToken();
    widgetRef.current?.reset();
  };

  return { captcha: { widgetRef, onVerify: onTokenChange, onExpire: clearToken }, resetCaptcha };
}
