import type { Enums, Tables } from "@/types/database.types";

export type UserRole = Enums<"user_role">;

export type CurrentUser = {
  id: string;
  email: string;
  profile: Tables<"profiles">;
};
