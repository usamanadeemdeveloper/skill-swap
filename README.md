# SkillSwap

**Teach what you know. Learn what you don't.**

SkillSwap is a marketplace where university students exchange skills with each other, without money. If you can teach Graphic Designing and want to learn Python, it finds the student who can teach Python and wants to learn Graphic Designing.

Built for the AIRICE '26 Vibe Coding Challenge.

**Live app:** https://codewards-skill-swap.vercel.app

## Demo video

[`docs/demo.mp4`](docs/demo.mp4) shows the working app and its main features in under five minutes.

![SkillSwap landing page](docs/screenshot-landing.png)

![AI assistant answering from live data](docs/screenshot-assistant.png)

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
- **Real-time chat** for accepted exchanges, and **email notifications** you can turn off (needs SMTP settings).
- **Reviews** after a completed exchange.
- **Admin panel** with student, admin and super admin roles.

## Technology

Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui, Supabase (PostgreSQL, Auth, Realtime), Vercel AI SDK, Zod and Cloudflare Turnstile.

## Review it in two minutes

No installation or account needed.

1. Open https://codewards-skill-swap.vercel.app/sign-in
2. Complete the security check, then choose a demo account:

| Button | What you can do |
| --- | --- |
| **Ayesha** | Teaches Graphic Designing, wants Python Programming |
| **Bilal** | Teaches Python Programming, wants Graphic Designing |
| **Admin** | Opens the admin panel: statistics, students, skills, categories and reviews |

To see both sides of a swap, open Ayesha in a normal window and Bilal in a private window. Then follow [Try the main features](#try-the-main-features).

The demo accounts are fictional and shared, so you may see another reviewer's requests. The demo admin is a normal admin. Only the private super admin can appoint or remove admins.

## Run it yourself

This takes about five minutes. Everything runs on your own computer, and no paid account is needed.

**Install these first**

- [Node.js](https://nodejs.org) 22.18 or newer
- [pnpm](https://pnpm.io/installation)
- [Docker Desktop](https://www.docker.com/products/docker-desktop), opened and running
- [Supabase CLI](https://supabase.com/docs/guides/local-development/cli/getting-started)

**1. Get the code**

```bash
git clone https://github.com/usamanadeemdeveloper/skill-swap.git
cd skill-swap
pnpm install
cp .env.example .env.local
```

**2. Start the database**

```bash
supabase start
```

The first start downloads Supabase, so it can take a few minutes. It also creates every table, security rule and skill for you.

**3. Fill in `.env.local`**

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | `http://127.0.0.1:55321` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | The publishable key printed by `supabase start` |
| `SUPABASE_SECRET_KEY` | The secret key printed by `supabase start` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | `1x00000000000000000000AA` (Cloudflare's public test key) |
| `DEMO_PASSWORD` | Any password with at least 8 characters. It also turns on the demo buttons |
| `SUPER_ADMIN_EMAIL` | Any address, such as `admin@example.com` |
| `GOOGLE_GENERATIVE_AI_API_KEY`, `GROQ_API_KEY` | Optional, for the AI features. Both have free keys: [Gemini](https://aistudio.google.com), [Groq](https://console.groq.com) |
| `SMTP_*`, `EMAIL_FROM` | Optional, for email notifications |

Run `supabase status` to see the keys again. All seven required features work without the optional keys.

**4. Add the demo students and start the app**

```bash
pnpm setup:demo
pnpm dev
```

Open http://localhost:3000.

## Try the main features

Use the demo buttons on the sign-in page, or sign in with these addresses and the `DEMO_PASSWORD` you chose.

| Sign in as | Teaches | Wants to learn |
| --- | --- | --- |
| `ayesha@demo.skillswap.test` | Graphic Designing, Logo Design | Python Programming, Video Editing |
| `bilal@demo.skillswap.test` | Python Programming, SQL and Databases | Graphic Designing, Public Speaking |

Use two browsers, or a normal and a private window, so both students are signed in at once.

1. **Matching:** open **Matches** as Ayesha. Bilal is recommended, with the reason. Ayesha is recommended to Bilal too.
2. **Request:** as Ayesha, choose **Request a swap** and send it.
3. **Accept or decline:** as Bilal, open **Exchanges** and accept.
4. **Chat and plan:** open the exchange in both windows. Messages arrive live. Choose **Write my plan** for a learning plan.
5. **Complete:** choose **Mark as done** as both students, then leave a review.
6. **Marketplace:** search for a skill, filter by category, or open **All skills**.
7. **Profile:** open the menu in the top right corner to edit your details and skills.
8. **Assistant** (needs an AI key): ask "Find my best match and prepare a request".

**Admin panel:** create an account with your `SUPER_ADMIN_EMAIL`, run the command below, then refresh the page and choose **Admin panel** in the account menu.

```bash
pnpm setup:super-admin
```

## If something goes wrong

| Problem | Fix |
| --- | --- |
| `supabase start` fails | Check that Docker Desktop is running |
| "Invalid environment variables" | A required value is missing in `.env.local`. Restart `pnpm dev` after changing it |
| Demo sign-in fails | Run `pnpm setup:demo` again. It resets the demo accounts to your current `DEMO_PASSWORD` |
| "AI features aren't switched on yet" | Add a Gemini or Groq key, then restart |
| Google sign-in fails locally | It only works with a hosted Supabase project that has Google enabled. Use email locally |

## Use a hosted Supabase project

1. Run `supabase link --project-ref <your-project>`, then `supabase db push`.
2. Copy the URL and keys from Project Settings > API Keys into `.env.local`.
3. Under Authentication, add your Turnstile secret key in Attack Protection, enable Google, and set the Site URL and the `/auth/callback` redirect URL.
4. To deploy, import the repository into a Next.js host and add the same variables, except `SUPER_ADMIN_EMAIL`. Leave out `DEMO_PASSWORD` too if you don't want public demo accounts. Set `NEXT_PUBLIC_APP_URL` to the live address.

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
