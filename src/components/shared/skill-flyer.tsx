import { cn } from "@/lib/utils";

const TEAR_OFF_STRIPS = ["", "", "invisible", "", "origin-top rotate-6", "", ""];

type SkillFlyerProps = { title: string; teaches: string; learns: string; tone: "teach" | "learn"; className?: string };

/** A noticeboard flyer with tear-off strips. One strip is always already taken. */
export function SkillFlyer({ title, teaches, learns, tone, className }: SkillFlyerProps) {
  return (
    <article
      className={cn(
        "relative text-ink drop-shadow-xl",
        tone === "teach" ? "[--paper:var(--paper-teach)]" : "[--paper:var(--paper-learn)]",
        className,
      )}
    >
      <span className="absolute -top-2 left-1/2 z-10 size-4 -translate-x-1/2 rounded-full bg-destructive shadow-md" />
      <div className="space-y-4 rounded-t-sm bg-(--paper) px-5 pt-6 pb-5">
        <p className="text-sm font-medium">{title}</p>
        <dl className="space-y-3">
          <div>
            <dt className="text-sm">I can teach</dt>
            <dd className="font-heading text-2xl leading-tight font-bold text-balance">{teaches}</dd>
          </div>
          <div>
            <dt className="text-sm">I want to learn</dt>
            <dd className="font-heading text-2xl leading-tight font-bold text-balance">{learns}</dd>
          </div>
        </dl>
      </div>
      <div className="grid grid-cols-7" aria-hidden>
        {TEAR_OFF_STRIPS.map((style, index) => (
          <span
            key={index}
            className={cn(
              "flex h-24 items-center justify-center border-t border-r border-dashed border-ink/35 bg-(--paper) py-2 last:border-r-0",
              style,
            )}
          >
            <span className="max-h-full truncate text-[0.6875rem] font-medium [writing-mode:vertical-rl]">
              {teaches}
            </span>
          </span>
        ))}
      </div>
    </article>
  );
}
