# Backend Design

Status: **awaiting owner approval**. Tables are described in [database-design.md](./database-design.md).

## 1. Overview

![Backend overview](./backend-overview.png)

```mermaid
flowchart TB
    Browser["Browser"] --> Proxy["proxy.ts<br/>refresh session, redirect"]

    subgraph Entry["Entry points"]
        Page["Server Components<br/>page data"]
        Action["Server Actions<br/>forms and changes"]
        Route["route.ts<br/>AI and chat"]
    end

    Proxy --> Page
    Proxy --> Action
    Proxy --> Route

    Action --> Guard["Shared wrapper<br/>user, rate limit, validation, errors, logs"]
    Route --> Guard
    Page --> Services
    Guard --> Services["Services<br/>business rules and permissions"]

    Services --> Repositories["Repositories<br/>queries for one entity"]
    Services --> AI["AI module<br/>Gemini and Groq"]
    Services --> Email["Email module"]
    AI -->|"read tools"| Services

    Repositories --> Generic["Generic Supabase service"]
    Generic --> DB[("PostgreSQL<br/>with Row Level Security")]
    DB -.->|"Supabase Realtime"| Live["Browser<br/>live chat updates"]
```

## 2. How a change works

Example: sending an exchange request.

```mermaid
sequenceDiagram
    actor S as Student
    participant H as Hook
    participant A as Server Action
    participant V as Exchange service
    participant R as Exchange repository
    participant D as PostgreSQL

    S->>H: Sends request
    H->>A: createExchangeAction(input)
    A->>A: Check user, rate limit and input
    A->>V: createExchange(user, input)
    V->>R: create(input)
    R->>D: create_exchange()
    D-->>R: Exchange, or rule error
    R-->>V: Exchange, or typed error
    V-->>A: Exchange
    A-->>H: success and data
    H-->>S: Success toast
    A->>A: After the response, email the partner
```

If anything fails, the wrapper turns the error into a friendly message, and the hook shows it as an error toast.

## 3. Sign-in

| Method | Flow |
| --- | --- |
| Email and password | Form -> Turnstile -> Server Action -> auth service -> Supabase Auth, which verifies the Turnstile token |
| Google | Server Action -> Google -> `/auth/callback` -> session created |

- A database trigger creates the profile on first sign-up, for both methods.
- New students complete a short setup (details and skills) before using the marketplace.
- The callback only redirects to pages inside our application.
- Error messages never reveal whether an email address is registered.

**Email confirmation must be on before launch.** Without it, someone could register with another person's email address, then share that account once the real owner signs in with Google. Supabase will send confirmations through our own email sender, because its built-in one is too limited. Demo students are created already confirmed.

## 4. Roles

| Can | Student | Admin | Super admin |
| --- | --- | --- | --- |
| Use the marketplace, exchanges, chat and AI | Yes | Yes | Yes |
| View statistics | | Yes | Yes |
| Manage skills and categories, remove reviews | | Yes | Yes |
| Suspend and restore students | | Yes | Yes |
| Make and remove admins | | | Yes |
| Read private chats | | | |

- The role is a column on `profiles`. Students have no permission to change it, and only the `set_user_role` function can.
- It is read from the database on every check, so removing an admin takes effect immediately.
- Only one super admin can exist, enforced by the database. Nobody can create, demote or suspend one through the application.
- The first super admin is set by a one-time setup script, using an email address from `.env.local`. No default password is stored in the code.
- A permissions constants file maps roles to permissions. Services check permissions, not role names.

## 5. Entry points

### Server Actions

| Feature | Actions |
| --- | --- |
| Auth | Sign up, sign in, Google sign-in, sign out |
| Profile | Update details, update skills, email setting |
| Exchanges | Create, accept, reject, cancel, confirm completion |
| Chat | Mark as read |
| Reviews | Create |
| Admin | Suspend, restore, manage skills and categories, remove review |
| Super admin | Make admin, remove admin |

### Routes

| Route | Purpose |
| --- | --- |
| `GET /auth/callback` | Completes Google sign-in |
| `POST /api/assistant` | Streams assistant replies |
| `POST /api/ai/profile-draft` | Drafts a profile from a description |
| `POST /api/ai/request-draft` | Drafts a request message |
| `POST /api/exchanges/[id]/learning-plan` | Creates and saves a learning plan |
| `GET, POST /api/exchanges/[id]/messages` | Loads older messages, sends a message |

## 6. Errors

| Code | HTTP | Example message |
| --- | --- | --- |
| `VALIDATION_ERROR` | 400 | Please check the highlighted fields. |
| `UNAUTHENTICATED` | 401 | Please sign in to continue. |
| `FORBIDDEN` | 403 | You don't have access to this. |
| `NOT_FOUND` | 404 | We couldn't find what you were looking for. |
| `CONFLICT` | 409 | You already have an open request with this student. |
| `RATE_LIMITED` | 429 | Too many attempts. Please try again shortly. |
| `AI_UNAVAILABLE` | 503 | The assistant is busy. Please try again. |
| `INTERNAL_ERROR` | 500 | Something went wrong. Please try again. |

Full details go to the log with a request ID. Users only see the message.

## 7. Rate limits

Starting values, kept in one constants file:

| Group | Limit |
| --- | --- |
| Sign-up and sign-in | 10 per 10 minutes per IP address |
| Assistant and AI drafts | 15 per minute per user |
| Exchange requests | 10 per hour per user |
| Chat messages | 30 per minute per user |
| Other changes | 60 per minute per user |

The sign-in limit is per IP address, and a university network may share one. Raise it for judging day if needed.

Marketplace search runs in Server Components, so it is limited by sign-in and page size rather than by a counter.

## 8. AI agent

```mermaid
flowchart LR
    U["Student asks"] --> R["Assistant route"]
    R --> M["Gemini<br/>Groq as fallback"]
    M -->|"looks up data"| T["Read tools"]
    T --> S["Services, as this student"]
    S --> T
    T --> M
    M -->|"suggests an action"| P["Preview card"]
    P -->|"student confirms"| A["Normal Server Action"]
    A --> S2["Service"]
```

| Tool | Type |
| --- | --- |
| Search skills and students | Read |
| Get my profile | Read |
| Get my matches | Read |
| Get my exchanges | Read |
| Suggest profile changes | Preview |
| Suggest an exchange request | Preview |

**The AI cannot change anything itself.** It only returns a preview. When the student confirms, the interface calls the same Server Action as the normal form, with the same checks.

## 9. Security summary

| Risk | Protection |
| --- | --- |
| Bots | Turnstile and rate limits |
| Reading or changing other students' data | Service checks and RLS |
| Becoming an admin | Role column is protected in the database |
| Malicious text aimed at the AI | No write tools, student's own permissions, confirmation |
| Script injection | React escaping and Content Security Policy |
| Leaked secrets | Server-only files, validated environment, `.env.local` ignored by Git |
| Internal details in errors | Central error mapping |
