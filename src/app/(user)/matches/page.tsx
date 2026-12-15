import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { StatusMessage } from "@/components/shared/status-message";
import { ROUTES } from "@/constants/routes.constants";
import { ThreeWayCard } from "@/features/matching/components/three-way-card";
import { MatchGrid } from "@/features/matching/components/match-grid";
import { getMatches, getThreeWayMatches } from "@/server/services/match.service";
import { requireOnboardedPageUser } from "@/server/services/session.service";

export const metadata: Metadata = { title: "Matches" };

export default async function MatchesPage() {
  const user = await requireOnboardedPageUser();
  const [matches, threeWayMatches] = await Promise.all([getMatches(user), getThreeWayMatches()]);

  return (
    <div className="space-y-8">
      <PageHeader title="Your matches" description="These students teach what you want, and want what you teach." />
      {matches.length > 0 ? (
        <MatchGrid matches={matches} userId={user.id} />
      ) : (
        <StatusMessage
          title="No matches yet"
          description="Add more skills to your profile. Each one gives you more ways to match."
          linkHref={ROUTES.profile}
          linkLabel="Add skills"
        />
      )}
      {threeWayMatches.length > 0 && (
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold">Three-way swaps</h2>
            <p className="text-muted-foreground">You teach one student, and someone else teaches you.</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {threeWayMatches.map((match) => (
              <li key={`${match.second.id}-${match.third.id}`}>
                <ThreeWayCard match={match} user={{ id: user.id, fullName: user.profile.full_name }} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
