import { ClosingCall } from "@/features/landing/components/closing-call";
import { Hero } from "@/features/landing/components/hero";
import { HowItWorks } from "@/features/landing/components/how-it-works";
import { Questions } from "@/features/landing/components/questions";
import { SkillCatalogue } from "@/features/landing/components/skill-catalogue";
import { getSkillCatalogue } from "@/server/services/skill.service";

export default async function HomePage() {
  const skills = await getSkillCatalogue();

  return (
    <>
      <Hero skills={skills} />
      <HowItWorks />
      <SkillCatalogue skills={skills} />
      <Questions />
      <ClosingCall />
    </>
  );
}
