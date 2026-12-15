/** Fictional accounts that reviewers can open with one click. The password stays on the server. */
export const DEMO_ACCOUNT_KEYS = ["ayesha", "bilal", "admin"] as const;

export type DemoAccountKey = (typeof DEMO_ACCOUNT_KEYS)[number];

export const DEMO_EMAIL_DOMAIN = "demo.skillswap.test";
