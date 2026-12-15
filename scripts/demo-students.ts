import type { Enums } from "../src/types/database.types.ts";

type DemoSkill = [slug: string, level: Enums<"skill_level">];

export type DemoStudent = {
  key: string;
  fullName: string;
  department: string;
  semester: number;
  bio: string;
  offered: DemoSkill[];
  wanted: DemoSkill[];
};

/** Fictional students. The first two follow the question paper's example scenario. */
export const DEMO_STUDENTS: DemoStudent[] = [
  {
    key: "ayesha",
    fullName: "Ayesha Demo",
    department: "Media Sciences",
    semester: 5,
    bio: "I design posters for campus events and want to automate the boring parts with code.",
    offered: [
      ["graphic-designing", "advanced"],
      ["logo-design", "intermediate"],
    ],
    wanted: [
      ["python-programming", "beginner"],
      ["video-editing", "beginner"],
    ],
  },
  {
    key: "bilal",
    fullName: "Bilal Demo",
    department: "Computer Science",
    semester: 6,
    bio: "I teach by building small projects together. Looking to make my own apps look better.",
    offered: [
      ["python-programming", "advanced"],
      ["sql-and-databases", "intermediate"],
    ],
    wanted: [
      ["graphic-designing", "beginner"],
      ["public-speaking", "beginner"],
    ],
  },
  {
    key: "hira",
    fullName: "Hira Demo",
    department: "Business Administration",
    semester: 4,
    bio: "Debate society member. I can help you feel calm in front of a class.",
    offered: [
      ["public-speaking", "advanced"],
      ["digital-marketing", "intermediate"],
    ],
    wanted: [
      ["excel", "intermediate"],
      ["graphic-designing", "beginner"],
    ],
  },
  {
    key: "daniyal",
    fullName: "Daniyal Demo",
    department: "Electrical Engineering",
    semester: 7,
    bio: "I edit short films at weekends.",
    offered: [
      ["video-editing", "advanced"],
      ["photography", "intermediate"],
    ],
    wanted: [
      ["logo-design", "beginner"],
      ["web-development", "beginner"],
    ],
  },
  {
    key: "zoya",
    fullName: "Zoya Demo",
    department: "Software Engineering",
    semester: 3,
    bio: "Front-end developer in progress. Happy to pair on your first website.",
    offered: [
      ["web-development", "intermediate"],
      ["react", "intermediate"],
    ],
    wanted: [
      ["ui-ux-design", "beginner"],
      ["content-writing", "beginner"],
    ],
  },
  {
    key: "omar",
    fullName: "Omar Demo",
    department: "Psychology",
    semester: 2,
    bio: "I write for the campus magazine.",
    offered: [
      ["content-writing", "advanced"],
      ["english-speaking", "advanced"],
    ],
    wanted: [
      ["photography", "beginner"],
      ["python-programming", "beginner"],
    ],
  },
  {
    key: "sana",
    fullName: "Sana Demo",
    department: "Data Science",
    semester: 8,
    bio: "Spreadsheets are my love language. I want to play one full song before I graduate.",
    offered: [
      ["excel", "advanced"],
      ["data-analysis", "advanced"],
      ["machine-learning", "intermediate"],
    ],
    wanted: [
      ["guitar", "beginner"],
      ["public-speaking", "intermediate"],
    ],
  },
  {
    key: "fahad",
    fullName: "Fahad Demo",
    department: "Architecture",
    semester: 5,
    bio: "Guitar player and 3D modeller. I learn best with a whiteboard.",
    offered: [
      ["guitar", "advanced"],
      ["3d-modelling", "advanced"],
      ["ui-ux-design", "intermediate"],
    ],
    wanted: [
      ["data-analysis", "beginner"],
      ["react", "beginner"],
    ],
  },
];
