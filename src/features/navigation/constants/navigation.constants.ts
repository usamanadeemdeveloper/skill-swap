import { ROUTES } from "@/constants/routes.constants";

export type NavigationArea = "user" | "admin";
type NavigationItem = { label: string; href: string; isExact?: boolean };

const USER_ITEMS: NavigationItem[] = [
  { label: "Dashboard", href: ROUTES.dashboard },
  { label: "Marketplace", href: ROUTES.marketplace },
  { label: "Matches", href: ROUTES.matches },
  { label: "Exchanges", href: ROUTES.exchanges },
  { label: "Assistant", href: ROUTES.assistant },
];

const ADMIN_ITEMS: NavigationItem[] = [
  { label: "Overview", href: ROUTES.admin, isExact: true },
  { label: "Students", href: ROUTES.adminStudents },
  { label: "Skills", href: ROUTES.adminSkills },
  { label: "Reviews", href: ROUTES.adminReviews },
  { label: "Back to app", href: ROUTES.dashboard },
];

export const NAVIGATION: Record<NavigationArea, NavigationItem[]> = { user: USER_ITEMS, admin: ADMIN_ITEMS };
