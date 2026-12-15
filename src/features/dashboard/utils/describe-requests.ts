export function describeRequests(count: number): string {
  if (count === 0) return "You're up to date. No requests are waiting for you.";
  return count === 1 ? "1 request is waiting for your answer." : `${count} requests are waiting for your answer.`;
}
