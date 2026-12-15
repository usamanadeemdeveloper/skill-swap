"use client";

import { useState } from "react";

import { setEmailNotificationsAction } from "@/features/profile/actions/set-email-notifications.action";
import { PROFILE_MESSAGES } from "@/features/profile/constants/profile.constants";
import { useServerAction } from "@/hooks/use-server-action";

export function useEmailNotifications(initialValue: boolean) {
  const [isEnabled, setIsEnabled] = useState(initialValue);
  const { execute, isPending } = useServerAction(setEmailNotificationsAction, {
    successMessage: () => (isEnabled ? PROFILE_MESSAGES.notificationsOff : PROFILE_MESSAGES.notificationsOn),
    onError: () => setIsEnabled(isEnabled),
  });

  const toggle = (nextValue: boolean) => {
    setIsEnabled(nextValue);
    execute({ isEnabled: nextValue });
  };

  return { isEnabled, isPending, toggle };
}
