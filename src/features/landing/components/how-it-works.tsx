import { Check } from "lucide-react";
import type { ReactNode } from "react";

import { SkillBadge } from "@/components/shared/skill-badge";
import { UserAvatar } from "@/components/shared/user-avatar";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <div className="space-y-3 lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-4xl font-bold">How a swap works</h2>
          <p className="text-muted-foreground">Set up your profile once. After that, a swap is one request away.</p>
        </div>
        <ol className="divide-y border-y">
          <Step
            number={1}
            title="List your skills"
            description="Say what you can teach and what you want to learn, with a level for each."
          >
            <div className="flex flex-wrap gap-2">
              <SkillBadge kind="offered">Teach: Guitar</SkillBadge>
              <SkillBadge kind="wanted">Learn: Excel</SkillBadge>
            </div>
          </Step>
          <Step
            number={2}
            title="See who fits"
            description="We show students who want what you teach and teach what you want, and tell you why."
          >
            <div className="flex items-start gap-3">
              <UserAvatar name="Sana D" size="lg" />
              <p className="text-sm">Sana can teach you Excel, and wants to learn Guitar from you.</p>
            </div>
          </Step>
          <Step
            number={3}
            title="Agree, teach, finish"
            description="They accept, you teach each other, and the swap closes when you both say it's done."
          >
            <ul className="space-y-2 text-sm">
              {["You confirmed", "Sana confirmed"].map((label) => (
                <li key={label} className="flex items-center gap-2">
                  <Check className="size-4 text-primary" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </Step>
        </ol>
      </div>
    </section>
  );
}

type StepProps = { number: number; title: string; description: string; children: ReactNode };

function Step({ number, title, description, children }: StepProps) {
  return (
    <li className="grid items-center gap-5 py-8 sm:grid-cols-[3rem_1fr_15rem]">
      <span className="font-heading text-5xl font-bold text-primary tabular-nums">{number}</span>
      <div className="space-y-1">
        <h3 className="text-2xl font-semibold">{title}</h3>
        <p className="max-w-md text-muted-foreground">{description}</p>
      </div>
      <div className="rounded-lg bg-muted p-4">{children}</div>
    </li>
  );
}
