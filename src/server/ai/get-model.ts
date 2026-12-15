import "server-only";

import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createGroq } from "@ai-sdk/groq";
import { wrapLanguageModel } from "ai";

import { env } from "@/config/env";
import { AppError } from "@/server/errors/app-error";
import { logger } from "@/server/logger/logger";

import { AI_LIMITS, AI_MODELS, TASK_PROVIDERS, type AiProvider, type AiTask } from "./ai.constants";

type Model = ReturnType<ReturnType<typeof createGoogleGenerativeAI>>;

function createModel(provider: AiProvider): Model | null {
  if (provider === "gemini") {
    const apiKey = env.GOOGLE_GENERATIVE_AI_API_KEY;
    return apiKey ? createGoogleGenerativeAI({ apiKey })(AI_MODELS.gemini) : null;
  }
  return env.GROQ_API_KEY ? createGroq({ apiKey: env.GROQ_API_KEY })(AI_MODELS.groq) : null;
}

/** A provider that hangs counts as a failed one. */
function withTimeout<T>(request: PromiseLike<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("AI provider timed out")), AI_LIMITS.firstChoiceTimeoutMs);
    request.then(resolve, reject).then(() => clearTimeout(timer));
  });
}

/**
 * Returns one model that switches to the backup provider by itself.
 * Providers reject a failed request before sending any text, so the user never sees half an answer twice.
 */
export function getModel(task: AiTask): Model {
  const [first, backup] = TASK_PROVIDERS[task].map(createModel).filter((model) => model !== null);
  if (!first) throw new AppError("AI_UNAVAILABLE", { message: "AI features aren't switched on yet." });
  if (!backup) return first;

  const reportSwitch = (error: unknown) =>
    logger.warn(
      { task, from: first.provider, to: backup.provider, reason: error instanceof Error ? error.name : "unknown" },
      "AI provider switched",
    );

  return wrapLanguageModel({
    model: first,
    middleware: {
      wrapStream: async ({ doStream, params }) => {
        try {
          return await withTimeout(doStream());
        } catch (error) {
          if (params.abortSignal?.aborted) throw error;
          reportSwitch(error);
          return backup.doStream(params);
        }
      },
      wrapGenerate: async ({ doGenerate, params }) => {
        try {
          return await withTimeout(doGenerate());
        } catch (error) {
          if (params.abortSignal?.aborted) throw error;
          reportSwitch(error);
          return backup.doGenerate(params);
        }
      },
    },
  });
}
