import type { ApiResult } from "@/types/api.types";

export type ServerAction<TInput, TData> = (input: TInput) => Promise<ApiResult<TData>>;
