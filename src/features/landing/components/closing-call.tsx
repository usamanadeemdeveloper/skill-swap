import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes.constants";

export function ClosingCall() {
  return (
    <section className="bg-board text-board-foreground">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-4 py-16 sm:px-6">
        <h2 className="max-w-xl text-4xl font-bold sm:text-5xl">Someone on campus wants to learn what you know.</h2>
        <Button asChild size="lg" className="h-12 bg-paper-learn px-7 text-base text-ink hover:bg-paper-learn/85">
          <Link href={ROUTES.signUp}>Create your account</Link>
        </Button>
      </div>
    </section>
  );
}
