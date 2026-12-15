"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { SkillFlyer } from "@/components/shared/skill-flyer";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes.constants";
import { useSwapBuilder } from "@/features/landing/hooks/use-swap-builder";
import type { SkillOption } from "@/types/skill.types";

import { SentenceSelect } from "./sentence-select";

/** Visitors write their own notice and see the one that would match it. */
export function SwapBuilder({ skills, children }: { skills: SkillOption[]; children: ReactNode }) {
  const { teach, learn, changeTeach, changeLearn, rememberSwap } = useSwapBuilder(skills);
  if (!teach || !learn) return children;

  return (
    <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
      <div className="space-y-9">
        {children}
        <div className="max-w-lg space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <SentenceSelect id="teach" label="I can teach" skills={skills} value={teach.slug} onChange={changeTeach} />
            <SentenceSelect
              id="learn"
              label="I want to learn"
              skills={skills}
              value={learn.slug}
              onChange={changeLearn}
            />
          </div>
          <Button
            asChild
            size="lg"
            className="h-12 w-full bg-paper-teach text-base text-ink hover:bg-paper-teach/85 sm:w-auto sm:px-7"
          >
            <Link href={ROUTES.signUp} onClick={rememberSwap}>
              Find my match
            </Link>
          </Button>
        </div>
      </div>
      <div className="mx-auto grid w-full max-w-lg grid-cols-2 items-start gap-4 sm:gap-6">
        <SkillFlyer
          key={`you-${teach.id}-${learn.id}`}
          title="You"
          teaches={teach.name}
          learns={learn.name}
          tone="teach"
          className="-rotate-3 animate-in duration-500 fade-in slide-in-from-top-4"
        />
        <SkillFlyer
          key={`match-${teach.id}-${learn.id}`}
          title="Your match"
          teaches={learn.name}
          learns={teach.name}
          tone="learn"
          className="mt-12 rotate-2 animate-in delay-150 duration-500 fill-mode-both fade-in slide-in-from-top-4"
        />
      </div>
    </div>
  );
}
