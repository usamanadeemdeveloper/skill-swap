export const LANDING_SECTIONS = [
  { id: "how-it-works", label: "How it works" },
  { id: "skills", label: "Skills" },
  { id: "questions", label: "Questions" },
] as const;

/** Shown first in the swap builder. The visitor can change both. */
export const DEFAULT_SWAP = { teachSlug: "graphic-designing", learnSlug: "python-programming" } as const;

export const QUESTIONS = [
  {
    question: "Does it cost anything?",
    answer:
      "No. There are no prices, payments or credits on SkillSwap. The only thing you give is a skill you already have.",
  },
  {
    question: "Do I need to be an expert to teach?",
    answer:
      "No. You choose a level for each skill, so the other student knows what to expect. If you can explain it to a beginner, it counts.",
  },
  {
    question: "How are students matched?",
    answer:
      "We look for students who teach something you want and want something you teach. Every match shows you the exact skills behind it.",
  },
  {
    question: "What if I change my mind?",
    answer:
      "You can cancel a request until it is accepted, and you can decline any request you receive. Nothing starts until everyone agrees.",
  },
  {
    question: "Who can see my email address?",
    answer:
      "Other students can't. They see your name, department, semester, bio and skills, and only when they are signed in.",
  },
] as const;
