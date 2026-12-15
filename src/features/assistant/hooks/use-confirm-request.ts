"use client";

import { useState } from "react";

import { createExchangeAction } from "@/features/exchanges/actions/create-exchange.action";
import { EXCHANGE_MESSAGES } from "@/features/exchanges/constants/exchange.constants";
import { useServerAction } from "@/hooks/use-server-action";

type PreparedRequest = {
  userId: string;
  studentId: string;
  learn: { id: number };
  teach: { id: number };
  message: string;
};

/** The same Server Action as the normal request form, so the same rules apply. */
export function useConfirmRequest({ userId, studentId, learn, teach, message: initialMessage }: PreparedRequest) {
  const [message, setMessage] = useState(initialMessage);
  const [exchangeId, setExchangeId] = useState<string | null>(null);
  const { execute, isPending } = useServerAction(createExchangeAction, {
    successMessage: EXCHANGE_MESSAGES.sent,
    onSuccess: (data) => setExchangeId(data.exchangeId),
  });

  const confirm = () =>
    execute({
      message,
      lessons: [
        { teacherId: userId, learnerId: studentId, skillId: teach.id },
        { teacherId: studentId, learnerId: userId, skillId: learn.id },
      ],
    });

  return { message, setMessage, exchangeId, confirm, isPending };
}
