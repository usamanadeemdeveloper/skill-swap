import "server-only";

import { generateText, Output } from "ai";
import type { z } from "zod";

import { AppError } from "@/server/errors/app-error";

import { AI_LIMITS, type AiTask } from "./ai.constants";
import { getModel } from "./get-model";

type Options<S extends z.ZodType> = { task: AiTask; schema: S; instructions: string; prompt: string };

/** Asks for an answer in a fixed shape. The schema is checked before we use it. */
export async function generateStructured<S extends z.ZodType>({ task, schema, instructions, prompt }: Options<S>) {
  const model = getModel(task);
  try {
    const { output } = await generateText({
      model,
      instructions,
      prompt,
      output: Output.object({ schema }),
      maxRetries: 0,
      abortSignal: AbortSignal.timeout(AI_LIMITS.draftTimeoutMs),
    });
    return schema.parse(output) as z.output<S>;
  } catch (cause) {
    throw new AppError("AI_UNAVAILABLE", { cause });
  }
}
