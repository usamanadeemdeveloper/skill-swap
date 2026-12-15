/** For example: "Computer Science, semester 5". */
export function describeStudent(department: string | null, semester: number | null): string {
  return [department, semester && `semester ${semester}`].filter(Boolean).join(", ");
}
