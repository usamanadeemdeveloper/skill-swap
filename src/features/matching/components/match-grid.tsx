import type { Match } from "@/types/match.types";

import { MatchCard } from "./match-card";

export function MatchGrid({ matches, userId }: { matches: Match[]; userId: string }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {matches.map((match) => (
        <li key={match.id}>
          <MatchCard match={match} userId={userId} />
        </li>
      ))}
    </ul>
  );
}
