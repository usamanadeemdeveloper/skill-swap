# Project Architecture

A guide for anyone joining the project. The full rules are in [plan.md](../plan.md), section 5.

## 1. The idea

The code is split in two ways:

- **By feature:** everything the interface needs for chat is in `features/chat`.
- **By layer:** each server file does one job and only talks to the layer below it.

```text
Component -> hook -> Server Action or route -> service -> repository -> generic Supabase service -> PostgreSQL
Page (Server Component) ----------------------> service -> ...
```

## 2. Where things go

| I need to add | Put it in |
| --- | --- |
| A page | `src/app/(group)/.../page.tsx` |
| Something visible in one feature | `src/features/<feature>/components` |
| Something visible in several features | `src/components/shared` |
| A shadcn/ui component | Run `pnpm dlx shadcn@latest add <component>` |
| State, effects or handlers | `src/features/<feature>/hooks` |
| A form or change | `src/features/<feature>/actions` |
| A browser call to a route | `src/features/<feature>/api` |
| Input validation | `src/features/<feature>/schemas` |
| A business rule | `src/server/services` |
| A database query | `src/server/repositories` |
| A table or column change | `supabase/migrations` |
| An AI tool or prompt | `src/server/ai` |
| A user-facing message | The feature's `constants` folder |

## 3. Example: exchanges

```text
src/features/exchanges/
  components/exchange-card.tsx        Shows an exchange
  hooks/use-respond-to-exchange.ts    Accept and reject, loading state, toast
  actions/respond-to-exchange.action.ts
  schemas/respond-to-exchange.schema.ts
  types/exchange.types.ts
  constants/exchange-messages.constants.ts

src/server/
  services/exchange.service.ts        Rules: who may respond, and when
  repositories/exchange.repository.ts Queries
  supabase/base.repository.ts         Generic Supabase service
```

## 4. Layouts

| Group | Who | Layout |
| --- | --- | --- |
| `(public)` | Everyone | Header and footer |
| `(auth)` | Signed-out visitors | Centred card |
| `(user)` | Signed-in students | App navigation |
| `(admin)/admin` | Admins and the super admin | Admin navigation |

## 5. Adding a feature

1. Add a migration if the database changes, then regenerate the types.
2. Write the repository, then the service.
3. Write the schema, then the action or route.
4. Write the hook, then the component.
5. Add it to a page, with loading, empty and error states.
6. Check it by hand on mobile and desktop.
7. Update the documentation and mark it done in `plan.md`.

## 6. Other documents

- [Database design](./database-design.md): ERD, indexes and RLS
- [Backend design](./backend-design.md): diagrams, roles, errors and AI
