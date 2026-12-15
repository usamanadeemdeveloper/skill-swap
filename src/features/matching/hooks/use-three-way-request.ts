"use client";

import { useRouter } from "@bprogress/next/app";

import { ROUTES } from "@/constants/routes.constants";
import { createExchangeAction } from "@/features/exchanges/actions/create-exchange.action";
import { EXCHANGE_MESSAGES } from "@/features/exchanges/constants/exchange.constants";
import { useServerAction } from "@/hooks/use-server-action";
import type { ThreeWayMatch } from "@/types/match.types";

export function useThreeWayRequest(
  userId: string,
  { second, third, youTeach, secondTeaches, thirdTeaches }: ThreeWayMatch,
) {
  const router = useRouter();
  const { execute, isPending } = useServerAction(createExchangeAction, {
    successMessage: EXCHANGE_MESSAGES.sent,
    onSuccess: ({ exchangeId }) => router.push(ROUTES.exchange(exchangeId)),
  });

  const sendRequest = () =>
    execute({
      message: "",
      lessons: [
        { teacherId: userId, learnerId: second.id, skillId: youTeach.id },
        { teacherId: second.id, learnerId: third.id, skillId: secondTeaches.id },
        { teacherId: third.id, learnerId: userId, skillId: thirdTeaches.id },
      ],
    });

  return { sendRequest, isPending };
}
