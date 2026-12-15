import { StatusMessage } from "@/components/shared/status-message";
import { ROUTES } from "@/constants/routes.constants";

export default function UserAreaNotFound() {
  return (
    <StatusMessage
      title="We couldn't find that"
      description="It may have been removed, or you may not have access to it."
      linkHref={ROUTES.dashboard}
      linkLabel="Go to your dashboard"
    />
  );
}
