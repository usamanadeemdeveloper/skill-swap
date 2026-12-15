import { SkillFlyer } from "@/components/shared/skill-flyer";
import { siteConfig } from "@/config/site";

export function AuthAside() {
  return (
    <aside className="hidden flex-col justify-center gap-14 overflow-hidden bg-board p-12 text-board-foreground lg:flex">
      <p className="max-w-md font-heading text-4xl leading-tight font-bold text-balance">{siteConfig.tagline}</p>
      <div className="grid max-w-md grid-cols-2 items-start gap-6" aria-hidden>
        <SkillFlyer title="Student A" teaches="Graphic Designing" learns="Python" tone="teach" className="-rotate-3" />
        <SkillFlyer
          title="Student B"
          teaches="Python"
          learns="Graphic Designing"
          tone="learn"
          className="mt-10 rotate-2"
        />
      </div>
    </aside>
  );
}
