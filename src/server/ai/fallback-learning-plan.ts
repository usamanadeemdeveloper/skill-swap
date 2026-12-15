import type { LearningPlan } from "@/schemas/learning-plan.schema";

/** Used when both AI providers are unavailable, so students always get a plan. */
export function createFallbackLearningPlan(skill: string): LearningPlan {
  return {
    summary: `Four one-hour sessions to get started with ${skill}. Adjust them together as you go.`,
    sessions: [
      {
        title: "Set your goal",
        goal: `Agree on one small thing to make or do with ${skill}.`,
        activity: "Look at two examples together and set up everything you need.",
      },
      {
        title: "Learn the basics",
        goal: "Understand the three ideas you will use most.",
        activity: "The teacher shows each idea once. The learner repeats it straight away.",
      },
      {
        title: "Build it together",
        goal: "Start the small project from your first session.",
        activity: "The learner does the work while the teacher guides and answers questions.",
      },
      {
        title: "Finish and review",
        goal: "Complete the project and decide what to practise next.",
        activity: "The learner explains every step back to the teacher.",
      },
    ],
  };
}
