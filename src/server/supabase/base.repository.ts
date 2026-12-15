import "server-only";

import type { PostgrestError } from "@supabase/supabase-js";

import { translateDatabaseError } from "@/server/errors/translate-database-error";
import type { Tables, TablesInsert, TablesUpdate } from "@/types/database.types";

import type { AppSupabaseClient, TableName } from "./supabase.types";

type QueryResult<T> = { data: T; error: PostgrestError | null };

/**
 * The generic Supabase service. Every repository extends it for shared CRUD and error handling.
 * Supabase cannot resolve column names for a generic table, so the casts stay inside this file.
 */
export abstract class BaseRepository<T extends TableName> {
  constructor(
    protected readonly client: AppSupabaseClient,
    private readonly table: T,
    private readonly idColumn: string = "id",
  ) {}

  async findById(id: string | number): Promise<Tables<T> | null> {
    const result = await this.client
      .from(this.table as TableName)
      .select("*")
      .eq(this.idColumn as never, id as never)
      .maybeSingle();
    return this.unwrap(result) as Tables<T> | null;
  }

  async insert(values: TablesInsert<T>): Promise<void> {
    this.unwrap(await this.client.from(this.table as TableName).insert(values as never));
  }

  async updateById(id: string | number, values: TablesUpdate<T>): Promise<void> {
    const result = await this.client
      .from(this.table as TableName)
      .update(values as never)
      .eq(this.idColumn as never, id as never);
    this.unwrap(result);
  }

  async deleteById(id: string | number): Promise<void> {
    const result = await this.client
      .from(this.table as TableName)
      .delete()
      .eq(this.idColumn as never, id as never);
    this.unwrap(result);
  }

  /** For results that must always exist, such as a function's return value. */
  protected unwrapRequired<R>(result: QueryResult<R | null>): R {
    const data = this.unwrap(result);
    if (data === null) throw new Error(`Expected a result from ${this.table}`);
    return data;
  }

  protected unwrap<R>({ data, error }: QueryResult<R>): R {
    if (error) throw translateDatabaseError(error);
    return data;
  }
}
