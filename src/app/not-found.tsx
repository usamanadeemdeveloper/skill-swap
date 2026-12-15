import { StatusMessage } from "@/components/shared/status-message";
import { ROUTES } from "@/constants/routes.constants";

export default function NotFound() {
  return (
    <StatusMessage
      title="We can't find that page"
      description="The link may be old, or the page may have moved."
      linkHref={ROUTES.home}
      linkLabel="Go to the home page"
    />
  );
}
