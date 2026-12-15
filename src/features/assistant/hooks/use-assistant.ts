"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useState, type FormEvent } from "react";

import type { AssistantMessage } from "@/server/ai/tools/assistant-tools";

export function useAssistant() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, setMessages, status, stop, error, regenerate } = useChat<AssistantMessage>({
    transport: new DefaultChatTransport({ api: "/api/assistant" }),
  });
  const isBusy = status === "submitted" || status === "streaming";

  const ask = (text: string) => {
    if (!text.trim() || isBusy) return;
    sendMessage({ text: text.trim() });
    setInput("");
  };
  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    ask(input);
  };

  return {
    messages,
    input,
    setInput,
    ask,
    onSubmit,
    isBusy,
    isWaiting: status === "submitted",
    hasError: Boolean(error),
    retry: () => regenerate(),
    stop,
    startAgain: () => setMessages([]),
  };
}
