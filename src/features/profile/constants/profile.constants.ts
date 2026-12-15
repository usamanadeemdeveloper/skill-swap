export const PROFILE_LIMITS = {
  nameMin: 2,
  textMax: 80,
  bioMax: 500,
  semesterMin: 1,
  semesterMax: 12,
  skillsMax: 20,
} as const;

export const PROFILE_MESSAGES = {
  drafted: "We filled in your profile. Check it, then save.",
  saved: "Your profile is saved.",
  completed: "You're all set. Here are your matches.",
  needsOffered: "Add at least one skill you can teach.",
  needsWanted: "Add at least one skill you want to learn.",
  duplicateSkill: "You can't teach and learn the same skill.",
  unknownSkill: "One of these skills is no longer available. Please choose another.",
  notificationsOn: "Email notifications are on.",
  notificationsOff: "Email notifications are off.",
} as const;
