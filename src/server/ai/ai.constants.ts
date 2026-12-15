export const AI_MODELS = { gemini: "gemini-3.5-flash-lite", groq: "openai/gpt-oss-120b" } as const;

export type AiProvider = keyof typeof AI_MODELS;
export type AiTask = keyof typeof TASK_PROVIDERS;

/** The first provider answers. The second takes over when the first one fails. */
export const TASK_PROVIDERS = {
  assistant: ["gemini", "groq"],
  learningPlan: ["gemini", "groq"],
  profileDraft: ["groq", "gemini"],
  messageDraft: ["groq", "gemini"],
} as const satisfies Record<string, readonly AiProvider[]>;

export const AI_LIMITS = {
  steps: 6,
  outputTokens: 1500,
  // Low, because answers repeat live data and should not be creative.
  assistantTemperature: 0.2,
  draftTimeoutMs: 40_000,
  firstChoiceTimeoutMs: 12_000,
} as const;
