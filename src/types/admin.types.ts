import type { ExchangeCounts } from "@/types/exchange.types";
import type { StudentIdentity } from "@/types/student.types";
import type { UserRole } from "@/types/user.types";

export type AdminStats = {
  students: number;
  suspended: number;
  skills: number;
  reviews: number;
  exchanges: ExchangeCounts;
};

export type AdminStudent = StudentIdentity & { department: string | null; role: UserRole; isSuspended: boolean };
