# SkillSwap

@plan.md

Follow `plan.md` above: it holds the scope, rules and progress.

- Continue from the first unchecked task in section 7, and stop at every **GATE** for the owner's approval.
- Mark a task `[x]` only after it works and its checks pass.
- Use pnpm only.
- Add shadcn/ui components with `pnpm dlx shadcn@latest add <component>`. Never write them by hand.
- Keep the layers: `route.ts` or `*.action.ts` `-> service -> repository -> generic Supabase service`.
- Keep logic in hooks and out of JSX. One responsibility per file.
- Never commit secrets or ask the owner to paste them into chat.
