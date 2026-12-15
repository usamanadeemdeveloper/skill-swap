# SkillSwap: Project Plan

Single source of truth for scope, rules and progress. Read this before doing any work.

**Goal:** a marketplace where university students exchange skills without money.
**Context:** AIRICE '26 Vibe Coding Challenge. 2 hours, individual.
**Judged on:** functionality, relevance, innovation, UI/UX, AI utilization, technical understanding.

## 1. How we work

1. Work through section 7 in order, one task at a time.
2. Mark a task `[x]` only when it works and its checks pass. Never mark partial work as done.
3. Order: mandatory features (M1-M7), AI (A2, A3), platform features (A6-A8), then extras (A4, A5).
4. If scope or a decision changes, update this file first.
5. When behaviour or structure changes, update the matching document in the same task.
6. Stop for the owner's approval at every **GATE**.

## 2. Competition rules

- Everything is built during the competition. No pre-built projects, templates of finished apps or copied work.
- AI tools are allowed. Help from other people is not.
- Features must really work and save data. No static mock-ups.
- No prices, payments or money of any kind.
- No passwords, API keys or other secrets in the repository or the video.
- The owner must be able to explain the code to judges, so prefer simple over clever.

## 3. Scope

### Mandatory (from the question paper)

| ID | Feature | Done when |
| --- | --- | --- |
| M1 | Student profile | A student can create and edit their information, offered skills and desired skills |
| M2 | Skill marketplace | Available skills, and the students offering them, can be browsed |
| M3 | Search and filter | Students can be found by skill or category |
| M4 | Skill matching | Students with complementary skills are recommended, with the reason shown |
| M5 | Exchange requests | Requests can be sent, accepted and rejected |
| M6 | Exchange dashboard | Pending, accepted and completed exchanges are tracked |
| M7 | User interface | Attractive, responsive and easy to use |

**Acceptance scenario:** A offers Graphic Designing and wants Python Programming. B offers Python Programming and wants Graphic Designing. Each must be recommended to the other.

### Approved additions

| ID | Feature | Notes |
| --- | --- | --- |
| A1 | Accounts | Email and password (protected by Turnstile) or Google |
| A2 | AI agent | Answers from live data; drafts profiles, finds matches, prepares requests |
| A3 | AI learning plan | Generated per exchange, with a non-AI fallback |
| A4 | Three-way swaps | A teaches B, B teaches C, C teaches A |
| A5 | Ratings | Only after a completed exchange |
| A6 | User-to-user chat | Real-time, between members of an accepted exchange |
| A7 | Email notifications | New request, accepted, rejected, completed, and first unread chat message. Can be turned off |
| A8 | Admin panel | Statistics, suspend or restore students, manage skills and categories, remove reviews. One super admin makes and removes admins |

A6, A7 and A8 are required by the owner. Only A4 and A5 may be cut if time runs out.

## 4. Tech stack

Package manager: **pnpm only**. Versions checked on 2026-12-15.

| Purpose | Choice | Version |
| --- | --- | --- |
| Framework | Next.js (App Router), React | 16.5.1, 19.3.1 |
| Language | TypeScript, strict | **6.0.3** |
| Styling | Tailwind CSS, shadcn/ui, lucide-react | 4.3.5, 4.24.1, 1.92.0 |
| Motion and themes | motion, next-themes | 15.0.2, 0.4.6 |
| Database and auth | supabase-js, @supabase/ssr | 2.120.0, 0.12.7 |
| URL filters | nuqs | 2.10.3 |
| Forms and validation | React Hook Form, resolvers, Zod | 7.93.0, 7.0.20, 4.6.7 |
| AI | Vercel AI SDK (`ai`, `@ai-sdk/react`) | 7.1.5, 4.0.201 |
| AI providers | Gemini (`@ai-sdk/google`), Groq (`@ai-sdk/groq`) | 4.0.139, 4.0.95 |
| Rate limiting | Our own PostgreSQL function | No library |
| Bot protection | @marsidev/react-turnstile | 1.7.0 |
| Environment validation | @t3-oss/env-nextjs | 0.13.11 |
| Logging | pino, pino-pretty (development) | 10.4.0, 13.2.0 |
| Notifications | sonner | 2.0.8 |
| Code quality | ESLint, Prettier | **9.39.5**, 3.10.3 |

**Deliberately not the newest major version:**
- TypeScript 7: `eslint-config-next` and `typescript-eslint` require a version below 6.1.
- ESLint 10: `eslint-plugin-react`, `-import` and `-jsx-a11y` support up to version 9.

## 5. Architecture rules

### Backend layers

```text
route.ts          \
*.action.ts        -> service -> repository -> generic Supabase service -> PostgreSQL
Server Component  /
```

| Layer | Does | Never does |
| --- | --- | --- |
| `route.ts` | Parse and validate input, call one service, return a response | Business rules or queries |
| `*.action.ts` | The same job as a route, for changes made from our interface | Business rules or queries |
| Service | Business rules, permissions, combining repositories | HTTP objects or Supabase calls |
| Repository | Queries for one entity | Business rules |
| Generic Supabase service | Shared typed CRUD, pagination, error translation | Anything entity-specific |

- Dependencies point one way. No layer is skipped, including by server components and AI tools.
- Every route uses one shared handler for authentication, rate limits, validation, logging and errors. Every action uses a matching shared wrapper with the same checks and response shape.

**Which entry point to use**

| Use | For |
| --- | --- |
| Server Component calling a service | Page data, including search, filters and paging through the URL |
| Server Action | Forms and changes: sign-in, profile, exchange requests, reviews, admin edits |
| `route.ts` | AI streaming, sending and loading chat messages, other reads the browser must make itself |

- Never fetch data with Server Actions, and never build both an action and a route for the same job.
- Chat sending uses a route because Next.js runs a browser's actions one at a time, which would delay quick messages.
- Server Actions are public endpoints. Hiding a button does not protect them, so the wrapper always checks the user and input.

### Frontend

- Add shadcn/ui components with its CLI only: `pnpm dlx shadcn@latest add <component>`. Never write them by hand. Check for an existing shadcn component before building a custom one.
- JSX files only render. State, effects, data fetching and handlers live in custom hooks.
- Components call hooks. Hooks call Server Actions for changes, or API client functions that call routes.
- Pages in `app/` only compose feature components.
- Server Components by default. Use `"use client"` only where interaction needs it.
- Every data view has loading, empty and error states.
- Every page that loads data has a `loading.tsx` with a shadcn `Skeleton` matching its layout. A top progress bar shows navigation, and buttons show a spinner while saving.
- Light and dark mode through `next-themes`, following the device by default.

### Folder structure

```text
src/
  app/                  Routes, layouts and api/**/route.ts only
  features/<feature>/   auth, profiles, skills, marketplace, matching, exchanges, chat,
                        assistant, admin
    components/         Presentation only
    hooks/              UI logic
    actions/            Server Actions
    api/                Browser calls to our routes
    schemas/            Zod schemas
    types/
    constants/
    utils/
  server/
    services/
    repositories/
    supabase/           Clients and the generic service
    ai/                 Provider, tools and prompts
    email/              Provider and templates
    http/               Route handler, action wrapper, responses, error mapping
    errors/
    rate-limit/
    logger/
  components/
    ui/                 shadcn/ui
    shared/             Reused by two or more features
  hooks/                Shared hooks
  lib/                  Configured third-party libraries
  config/               Environment and site settings
  constants/  types/  utils/
  proxy.ts
supabase/
  migrations/
  seed.sql
docs/
```

### Route groups and layouts

```text
src/app/
  layout.tsx            Root: fonts, theme, providers, toaster
  (public)/             Landing page. Marketing header and footer
  (auth)/               sign-in, sign-up. Centred card
  (user)/               dashboard, profile, marketplace, matches, exchanges, assistant
                        App navigation and user menu
  (admin)/admin/        Overview, students, skills, categories, reviews
                        Admin navigation
  api/                  Route handlers, with admin endpoints in api/admin/
```

- Group names do not appear in URLs. Admin pages sit in a real `admin` folder, so `/admin/...` never clashes with user pages.
- Each group has its own `layout.tsx`, `loading.tsx` and `error.tsx` where useful. Shared navigation parts are reused, not copied.
- Layouts control appearance, not security: they do not re-run on every navigation. `proxy.ts` redirects early, and every admin page and service checks the role again.

### Code conventions

- One responsibility per file, even when the file is small.
- Files use `kebab-case`, components `PascalCase`, hooks `use-*.ts`, and layers `*.action.ts`, `*.service.ts`, `*.repository.ts`, `*.schema.ts`.
- Constants, types, schemas and utils never sit inside component, service or repository files. A component's own props type is the exception.
- Features do not import each other's internals. Shared code moves to a shared folder once a second feature needs it.
- No `any`, magic strings, dead code or `console.log`.
- Derive types from Zod schemas and generated database types instead of repeating them.
- Use a well-maintained library when it clearly beats custom code. Record it in section 4.

### Errors, messages and logs

- Services throw typed errors. One central handler maps them to HTTP responses.
- Response shape: `{ success: true, data }` or `{ success: false, error: { code, message, fields? } }`.
- Success and error toasts are triggered centrally through sonner, with friendly text from constants files.
- Users never see stack traces, SQL or provider errors.
- Logs are structured and carry a request ID. Never log passwords, tokens, keys or full AI conversations.

### Security

- Row Level Security on every table. Requests use the signed-in user's session.
- The Supabase secret key is used only for seeding, rate limit checks, finding an email recipient's address and admin account actions. It stays in server-only files and never runs ordinary user queries.
- Roles are `student`, `admin` and one `super_admin`, stored in `profiles.role`, which users cannot edit. Services check permissions on every request.
- Admins cannot read private chats. Admin actions are logged.
- `proxy.ts` refreshes sessions and redirects. It is not the security boundary: services and RLS enforce permissions.
- Validate all input on the server with Zod.
- Turnstile on sign-up and sign-in, verified on the server side.
- Rate limits on authentication, writes, chat and AI, with the strictest on AI. One atomic PostgreSQL function counts requests by user ID, or by hashed IP address before sign-in.
- Security headers, including a Content Security Policy, in the Next.js configuration.
- Secrets only in `.env.local`. `.env.example` contains names without values.

### AI agent

- Tools call our services with the signed-in user's permissions. No raw SQL and no secret key.
- Reads run directly. Anything that saves or sends needs the user's confirmation in the interface.
- Treat profile text and other stored content as data, never as instructions.
- Limit steps, input size and output size per request.

| Task | First choice | Fallback | Why |
| --- | --- | --- | --- |
| Assistant with tools | Gemini | Groq | Several steps and more context |
| Learning plan | Gemini | Groq, then a fixed template | Longer, structured output |
| Profile draft from a description | Groq | Gemini | Short and needs a fast reply |
| Request message draft | Groq | Gemini | Short and needs a fast reply |

- Services ask for a task, never a provider. One constants file maps each task to its models, so changing a model is a one-line edit.
- Switch to the fallback on rate limits, timeouts and provider errors, only before any text has reached the user. After that, show a friendly retry message.
- Do not switch on invalid input or safety refusals.
- Both providers use the same tools, schemas and safety rules. Log which provider answered, without the conversation.
- Confirm current model names and tool support in the provider documentation during setup.
- Send providers only the data a task needs. Never send email addresses or private chats.
- The seven mandatory features must work when AI is unavailable.

### Chat and email

- Sending a message goes through our API layers. Only live updates use a direct Supabase Realtime subscription, protected by RLS and wrapped in a hook.
- Emails are sent after the response, so they never slow a request. A failed email is logged and never breaks the action.

### Performance

- No caching libraries, Redis or cache layer. Speed comes from good queries and indexes.
- Search, filters and pages live in the URL and are loaded by Server Components. Small custom hooks handle the few browser reads, such as older chat messages.

- **Target:** under 500 ms for normal API responses on the deployed app. AI replies are streamed and exempt.
- Host the application and database in the same or neighbouring regions, close to Pakistan.
- Index foreign keys and filtered columns. Paginate lists. Select only needed columns. No N+1 queries.
- Run matching inside PostgreSQL rather than loading all students into the application.

### Database

- Third normal form. Every table needs a clear reason to exist.
- Enforce rules with foreign keys, unique constraints and checks.
- Requests and exchanges share one lifecycle: `pending -> accepted -> completed`, `pending -> rejected`, or `pending -> cancelled`.
- All schema changes are migrations.

## 6. Documentation

| File | Purpose |
| --- | --- |
| `plan.md` | Scope, rules and progress |
| `CLAUDE.md` | Makes every new AI session follow this plan |
| `README.md` | Overview, features, setup and demo links |
| `docs/project-architecture.md` | Layers, folders and request flow |
| `docs/database-design.md` | ERD, relationships, indexes and RLS |
| `docs/backend-design.md` | Backend diagram, error flow, security and AI flow |
| `docs/api-reference.md` | Endpoints, inputs and responses |

## 7. Progress

### Phase 0: Plan
- [x] Question paper reviewed
- [x] Stack and additions approved
- [x] Package versions and compatibility checked
- [x] `plan.md` and `CLAUDE.md` written
- [x] **GATE:** owner approves this plan

### Phase 1: Design
- [x] `docs/database-design.md` with ERD
- [x] **GATE:** owner approves the ERD
- [x] `docs/backend-design.md` with diagram
- [x] `docs/project-architecture.md`
- [x] **GATE:** owner approves the backend design

### Phase 2: Foundation
- [x] Git repository and Next.js project with pnpm
- [x] TypeScript, ESLint, Prettier and folder structure
- [x] Environment validation and `.env.example`
- [x] Next.js configuration, security headers and `proxy.ts`
- [x] Logger, typed errors, route handler, action wrapper and response format
- [x] Rate limiter
- [x] Supabase clients and generic service
- [x] Migrations, RLS, generated types and sample data
- [x] shadcn/ui set up with its CLI
- [x] Design system, themes and central toasts
- [x] Route groups and layouts: public, auth, user and admin
- [x] First version of `README.md`

### Phase 3: Mandatory features
- [ ] A1 Accounts: email with Turnstile, and Google
- [x] M1 Student profile
- [x] M2 Skill marketplace
- [x] M3 Search and filter
- [x] M4 Skill matching
- [x] M5 Exchange requests
- [x] M6 Exchange dashboard
- [x] M7 Responsive and accessibility check on every screen
- [x] First deployment

### Phase 4: AI
- [x] Gemini and Groq setup, task mapping, fallback and streaming
- [x] Read tools: skills, students, matches, own exchanges
- [x] Assistant interface
- [x] Agent action: fill in a profile from a description
- [x] Agent action: find a match and prepare a request
- [x] Confirmation step for every action
- [x] A3 Learning plan with fallback

### Phase 5: Platform features
- [x] A6 Real-time chat with unread counts
- [ ] A7 Email notifications with an on/off setting
- [x] A8 Roles, permissions and super admin setup script
- [x] A8 Admin panel: statistics, students, skills, categories and reviews

### Phase 6: Extras, if time allows
- [x] A4 Three-way swaps
- [x] A5 Ratings

### Phase 7: Submission
- [x] Type check, lint and production build pass
- [x] Manual check of every feature, including the acceptance scenario
- [x] API response times measured against 500 ms
- [x] Security check: RLS, secrets and rate limits
- [x] `README.md` and `docs/api-reference.md` complete
- [x] Repository on GitHub and accessible to judges
- [ ] Final deployment checked
- [x] Demo video recorded and accessible
- [ ] Owner prepared for judges' questions
- [x] Links submitted before the deadline

## 8. Open questions

| Question | Needed by | Default |
| --- | --- | --- |
| How much time is left, and what is the exact deadline? | Now | Follow the phase order |
| Are the Supabase, Vercel, Gemini and Groq keys ready? Turnstile is ready. | Phase 2 | Owner is preparing them |
| Can email confirmation be on, sent through our own email sender? | Before launch | Yes. It prevents account sharing with Google sign-in |
| Name, colours and theme? | Phase 2 | SkillSwap, light and dark |

## 9. Decisions

| Date | Decision | Reason |
| --- | --- | --- |
| 2026-12-15 | Supabase instead of SQLite | Owner's choice; provides auth and RLS |
| 2026-12-15 | TypeScript 6 and ESLint 9 | Newer majors are not supported by the lint setup |
| 2026-12-15 | AI uses services, not direct database access | Prevents data leaks through malicious prompts |
| 2026-12-15 | Chat, email notifications and admin panel added | Required by the owner |
| 2026-12-15 | shadcn/ui components only through the CLI | Required by the owner |
| 2026-12-15 | Separate route groups for public, auth, user and admin | Each area gets its own layout and access rules |
| 2026-12-15 | Server Actions for changes, routes for browser reads and streaming | Both share the same services, so rules are never duplicated |
| 2026-12-15 | Gemini and Groq, split by task, each backing up the other | Owner's choice; AI keeps working if one provider fails |
| 2026-12-15 | No Upstash, TanStack Query or other caching | Owner's choice; PostgreSQL handles rate limits |
| 2026-12-15 | Email and Google sign-in | Owner's choice |
| 2026-12-15 | Role-based access with one super admin | Owner's choice; only the super admin manages admins |
| 2026-12-15 | Gmail app password for email | No domain, and Resend needs one to email other people |
| 2026-12-15 | Gemini 3.5 Flash Lite | The newest Flash model was overloaded, and Lite answers in about a second |
| 2026-12-15 | Deploy from a second Vercel account | The first account is blocked by its usage limits |
| 2026-12-15 | One-click demo accounts for reviewers | Judges can sign in without the owner, and no password is published |
| 2026-12-15 | No automated tests | Owner's choice; features are checked by hand |
| 2026-12-15 | Agent actions need confirmation | The user stays in control of what is saved or sent |
