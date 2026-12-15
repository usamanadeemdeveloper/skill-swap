export const ROUTES = {
  home: "/",
  signIn: "/sign-in",
  signUp: "/sign-up",
  authCallback: "/auth/callback",
  onboarding: "/onboarding",
  dashboard: "/dashboard",
  marketplace: "/marketplace",
  matches: "/matches",
  exchanges: "/exchanges",
  exchange: (id: string) => `/exchanges/${id}`,
  student: (id: string) => `/students/${id}`,
  profile: "/profile",
  assistant: "/assistant",
  admin: "/admin",
  adminStudents: "/admin/students",
  adminSkills: "/admin/skills",
  adminReviews: "/admin/reviews",
} as const;

export const AUTH_ROUTES: readonly string[] = [ROUTES.signIn, ROUTES.signUp];
export const PUBLIC_ROUTES: readonly string[] = [ROUTES.home, ROUTES.authCallback, ...AUTH_ROUTES];
export const NEXT_PARAM = "next";
