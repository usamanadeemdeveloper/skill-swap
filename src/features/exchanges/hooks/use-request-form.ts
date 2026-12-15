"use client";

import { useRouter } from "@bprogress/next/app";
import { useState, type FormEvent } from "react";

import { ROUTES } from "@/constants/routes.constants";
import { draftMessageAction } from "@/features/exchanges/actions/draft-message.action";
import { createExchangeAction } from "@/features/exchanges/actions/create-exchange.action";
import { EXCHANGE_MESSAGES } from "@/features/exchanges/constants/exchange.constants";
import { useServerAction } from "@/hooks/use-server-action";
import type { SkillTag } from "@/types/skill.types";

type Options = {
  userId: string;
  student: { id: string; fullName: string };
  theyTeach: SkillTag[];
  youTeach: SkillTag[];
};

export function useRequestForm({ userId, student, theyTeach, youTeach }: Options) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [learnSkillId, setLearnSkillId] = useState(String(theyTeach[0]?.id ?? ""));
  const [teachSkillId, setTeachSkillId] = useState(String(youTeach[0]?.id ?? ""));
  const [message, setMessage] = useState("");
  const { execute, isPending, fieldErrors } = useServerAction(createExchangeAction, {
    successMessage: EXCHANGE_MESSAGES.sent,
    onSuccess: ({ exchangeId }) => {
      setIsOpen(false);
      router.push(ROUTES.exchange(exchangeId));
    },
  });

  const draft = useServerAction(draftMessageAction, { onSuccess: (data) => setMessage(data.message) });
  const draftMessage = () =>
    draft.execute({
      recipientName: student.fullName,
      youLearn: theyTeach.find(({ id }) => id === Number(learnSkillId))?.name ?? "",
      youTeach: youTeach.find(({ id }) => id === Number(teachSkillId))?.name ?? "",
    });

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    execute({
      message,
      lessons: [
        { teacherId: userId, learnerId: student.id, skillId: Number(teachSkillId) },
        { teacherId: student.id, learnerId: userId, skillId: Number(learnSkillId) },
      ],
    });
  };

  return {
    isOpen,
    setIsOpen,
    isPending,
    fieldErrors,
    onSubmit,
    draftMessage,
    isDrafting: draft.isPending,
    learn: { value: learnSkillId, onChange: setLearnSkillId },
    teach: { value: teachSkillId, onChange: setTeachSkillId },
    message: { value: message, onChange: setMessage },
  };
}
