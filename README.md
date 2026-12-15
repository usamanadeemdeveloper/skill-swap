# SkillSwap

**Teach what you know. Learn what you don't.**

SkillSwap is a marketplace where university students exchange skills with each other, without money. If you can teach Graphic Designing and want to learn Python, it finds the student who can teach Python and wants to learn Graphic Designing.

Built for the AIRICE '26 Vibe Coding Challenge.

## Demo video

[`docs/demo.mp4`](docs/demo.mp4) shows the working app and its main features.

## Features

| Required feature | What it does |
| --- | --- |
| Student profile | Create and edit your details, the skills you teach and the skills you want |
| Skill marketplace | Browse students, or every skill with the number of students who teach it |
| Search and filter | Search by skill or name, and filter by category. Filters live in the URL |
| Skill matching | Recommends students whose skills complement yours, and shows the reason |
| Exchange requests | Send, accept, decline and cancel requests |
| Exchange dashboard | Follow pending, accepted and completed exchanges |
| User interface | Responsive, light and dark mode, loading, empty and error states |

**Beyond the requirements**

- **AI assistant** that answers from live data and prepares swap requests. You always confirm before anything is sent.
- **AI profile writer, message writer and learning plans**, using Gemini and Groq. Each one backs up the other.
- **Three-way swaps:** you teach one student, and someone else teaches you.
- **Real-time chat** for accepted exchanges, and **email notifications** you can turn off.
- **Reviews** after a completed exchange.
- **Admin panel** with student, admin and super admin roles.

## Technology

Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui, Supabase (PostgreSQL, Auth, Realtime), Vercel AI SDK, Zod and Cloudflare Turnstile.

## Run it yourself

You need Node.js 22.18 or newer, pnpm, and either Docker (local database) or a Supabase project.

1. Install the packages and create your settings file:

   ```bash
   pnpm install
   cp .env.example .env.local
   ```

2. Set up the database. Choose one:

   - **Local:** run `supabase start`, then copy the URL, publishable key and secret key it prints into `.env.local`.
   - **Hosted:** run `supabase link --project-ref <your-project>` and `supabase db push`, then copy the keys from the Supabase dashboard.

3. Fill in the other values in `.env.local`. For local testing, use Cloudflare's public test site key `1x00000000000000000000AA`. AI and email keys are optional: the required features work without them.

4. Optional: add fictional students, then start the app.

   ```bash
   pnpm setup:demo
   pnpm dev
   ```

5. To create the super admin, sign up with the address in `SUPER_ADMIN_EMAIL`, then run `pnpm setup:super-admin`.

For a hosted project, also do this in the Supabase dashboard: add your Turnstile secret key under Attack Protection, enable the Google provider, and set the Site URL and the `/auth/callback` redirect URL.

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm typecheck` | Check types |
| `pnpm lint` | Check code quality |
| `pnpm setup:demo` | Add fictional students |
| `pnpm setup:super-admin` | Give one account the super admin role |

## How it is built

Every request follows one path, so each file has one job:

```text
page, *.action.ts or route.ts -> service -> repository -> generic Supabase service -> PostgreSQL
```

Security does not depend on the interface: Row Level Security, server-side validation, rate limits and role checks protect every request. Admins cannot read private chats.

| Document | Contents |
| --- | --- |
| [Project architecture](docs/project-architecture.md) | Layers, folders and request flow |
| [Database design](docs/database-design.md) | ERD, relationships and security rules |
| [Backend design](docs/backend-design.md) | Errors, security and AI flow |
| [API reference](docs/api-reference.md) | Routes and Server Actions |
| [Project plan](plan.md) | Scope, decisions and progress |
