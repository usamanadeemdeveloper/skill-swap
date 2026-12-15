export const AUTH_MESSAGES = {
  signedIn: "Welcome back!",
  signedUp: "Your account is ready. Let's set up your profile.",
  confirmEmail: "Check your inbox to confirm your email address.",
  signedOut: "You've signed out.",
  invalidCredentials: "That email and password don't match. Please try again.",
  emailNotConfirmed: "Please confirm your email address first. Check your inbox for the link.",
  signUpFailed: "We couldn't create this account. If you already have one, sign in instead.",
  captchaFailed: "The security check didn't work. Please try it again.",
  googleFailed: "Google sign-in isn't available right now. Please use your email instead.",
  demoUnavailable: "Demo accounts aren't available here.",
  callbackFailed: "That sign-in link didn't work or has expired. Please try again.",
} as const;
