import { CONNECTION_ERROR_MESSAGE } from "@/constants/error.constants";
import type { ApiResult } from "@/types/api.types";

/** Calls one of our routes. Always returns the standard result, even when the network fails. */
export async function callApi<T>(path: string, options?: { method: "POST"; body: unknown }): Promise<ApiResult<T>> {
  try {
    const response = await fetch(path, {
      method: options?.method ?? "GET",
      headers: options ? { "Content-Type": "application/json" } : undefined,
      body: options ? JSON.stringify(options.body) : undefined,
    });
    return (await response.json()) as ApiResult<T>;
  } catch {
    return { success: false, error: { code: "INTERNAL_ERROR", message: CONNECTION_ERROR_MESSAGE } };
  }
}
