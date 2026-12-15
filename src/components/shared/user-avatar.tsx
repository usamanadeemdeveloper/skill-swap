import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/utils/get-initials";

type UserAvatarProps = { name: string; imageUrl?: string | null; size?: "default" | "sm" | "lg"; className?: string };

export function UserAvatar({ name, imageUrl, size, className }: UserAvatarProps) {
  return (
    <Avatar size={size} className={className}>
      {imageUrl && <AvatarImage src={imageUrl} alt="" referrerPolicy="no-referrer" />}
      <AvatarFallback className="bg-accent font-medium text-accent-foreground">{getInitials(name)}</AvatarFallback>
    </Avatar>
  );
}
