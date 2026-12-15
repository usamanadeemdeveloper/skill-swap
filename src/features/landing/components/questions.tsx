import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { QUESTIONS } from "@/features/landing/constants/landing.constants";

export function Questions() {
  return (
    <section id="questions" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
        <h2 className="text-4xl font-bold">Before you start</h2>
        <Accordion type="single" collapsible defaultValue={QUESTIONS[0].question}>
          {QUESTIONS.map(({ question, answer }) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger className="py-5 text-lg font-semibold">{question}</AccordionTrigger>
              <AccordionContent className="max-w-prose pb-5 text-base text-muted-foreground">{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
