export const ASSISTANT_LIMITS = { messageMax: 1000, historyMax: 30, historyCharactersMax: 60_000 } as const;

export const ASSISTANT_SUGGESTIONS = [
  "Find my best match and prepare a request",
  "Who can teach me something about design?",
  "What's happening with my exchanges?",
  "Which skills should I add to get more matches?",
] as const;

export const TOOL_LABELS: Record<string, string> = {
  "tool-listSkills": "Checked the skill list",
  "tool-searchStudents": "Searched the marketplace",
  "tool-findMatches": "Checked your matches",
  "tool-listMyExchanges": "Checked your exchanges",
  "tool-prepareRequest": "Prepared a request",
};
