import type { Match } from "@/types/match.types";

/** For example: "Sara teaches Python, and you teach Design." */
export function explainMatch({ fullName, theyTeach, youTeach }: Match): string {
  const firstName = fullName.split(" ")[0];
  const names = (skills: { name: string }[]) => new Intl.ListFormat("en").format(skills.map(({ name }) => name));
  return `${firstName} can teach you ${names(theyTeach)}, and wants to learn ${names(youTeach)} from you.`;
}
