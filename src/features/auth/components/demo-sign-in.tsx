import { Button } from "@/components/ui/button";
import type { DemoAccountKey } from "@/constants/demo.constants";
import { DEMO_ACCOUNTS } from "@/features/auth/constants/demo-accounts.constants";

type Props = { isDisabled: boolean; onSelect: (key: DemoAccountKey) => void };

export function DemoSignIn({ isDisabled, onSelect }: Props) {
  return (
    <section aria-labelledby="demo-title" className="space-y-3 rounded-lg bg-muted p-4">
      <div>
        <h2 id="demo-title" className="text-sm font-medium">
          Just looking? Use a demo account
        </h2>
        <p className="text-sm text-muted-foreground">
          No sign-up needed. Complete the security check, then choose one.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {DEMO_ACCOUNTS.map(({ key, label, hint }) => (
          <Button
            key={key}
            type="button"
            variant="outline"
            className="h-auto flex-col gap-0 py-2"
            disabled={isDisabled}
            onClick={() => onSelect(key)}
          >
            {label}
            <span className="text-xs font-normal text-muted-foreground">{hint}</span>
          </Button>
        ))}
      </div>
    </section>
  );
}
