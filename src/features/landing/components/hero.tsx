import { siteConfig } from "@/config/site";
import type { SkillOption } from "@/types/skill.types";

import { SwapBuilder } from "./swap-builder";

export function Hero({ skills }: { skills: SkillOption[] }) {
  return (
    <section className="overflow-hidden bg-board text-board-foreground">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <SwapBuilder skills={skills}>
          <div className="space-y-5">
            <h1 className="text-5xl leading-[1.02] font-bold sm:text-6xl xl:text-7xl">{siteConfig.tagline}</h1>
            <p className="max-w-lg text-lg text-board-muted">
              SkillSwap is a marketplace where university students teach each other. You trade skills, never money.
            </p>
          </div>
        </SwapBuilder>
      </div>
    </section>
  );
}
