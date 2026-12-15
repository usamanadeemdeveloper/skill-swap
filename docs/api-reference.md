# API reference

Every endpoint needs a signed-in, active user unless marked public. Each one checks the session, rate limit and input before calling a service.

## Response shape

```ts
{ success: true, data: T }
{ success: false, error: { code: string, message: string, fields?: Record<string, string[]> } }
```

| Code | Status | Meaning |
| --- | --- | --- |
| `VALIDATION_ERROR` | 400 | The input is wrong. See `fields` |
| `UNAUTHENTICATED` | 401 | Not signed in |
| `FORBIDDEN` | 403 | Signed in, but not allowed |
| `NOT_FOUND` | 404 | Does not exist, or is not yours |
| `CONFLICT` | 409 | Clashes with existing data |
| `RATE_LIMITED` | 429 | Too many requests |
| `AI_UNAVAILABLE` | 503 | Both AI providers failed |
| `INTERNAL_ERROR` | 500 | Unexpected error, logged with a request ID |

## Routes

| Method and path | Input | Returns | Limit |
| --- | --- | --- | --- |
| `GET /api/exchanges/:id/messages` | `?before=<message id>` (optional) | Up to 30 messages, oldest first | 60 per minute |
| `POST /api/exchanges/:id/messages` | `{ body }`, 1 to 2000 characters | The new message | 30 per minute |
| `POST /api/assistant` | `{ messages }`, AI SDK UI messages | A stream of text and tool results | 15 per minute |
| `GET /auth/callback` (public) | `?code` from Google or an email link | Redirects into the app | None |

## Server Actions

| Action | Input | Limit |
| --- | --- | --- |
| `signUpAction` (public) | `{ fullName, email, password, captchaToken }` | 10 per 10 minutes |
| `signInAction` (public) | `{ email, password, captchaToken }` | 10 per 10 minutes |
| `saveProfileAction` | `{ fullName, department, semester, bio, skills }` | 60 per minute |
| `setEmailNotificationsAction` | `{ isEnabled }` | 60 per minute |
| `draftProfileAction` | `{ description }` | 15 per minute |
| `draftMessageAction` | `{ recipientName, youLearn, youTeach }` | 15 per minute |
| `createExchangeAction` | `{ lessons: [{ teacherId, learnerId, skillId }], message }`, 2 or 3 lessons | 10 per hour |
| `respondToExchangeAction` | `{ exchangeId, accept }` | 60 per minute |
| `cancelExchangeAction` | `{ exchangeId }` | 60 per minute |
| `confirmExchangeAction` | `{ exchangeId }` | 60 per minute |
| `createLearningPlanAction` | `{ exchangeId }` | 15 per minute |
| `markReadAction` | `{ exchangeId }` | 60 per minute |
| `createReviewAction` | `{ lessonId, rating, comment }` | 60 per minute |

## Admin actions

| Action | Input | Role |
| --- | --- | --- |
| `setSuspensionAction` | `{ userId, isSuspended }` | Admin |
| `setRoleAction` | `{ userId, role }`, `student` or `admin` | Super admin |
| `addSkillAction` | `{ name, categoryId }` | Admin |
| `removeSkillAction` | `{ id }` | Admin |
| `addCategoryAction` | `{ name }` | Admin |
| `removeReviewAction` | `{ id }` | Admin |
