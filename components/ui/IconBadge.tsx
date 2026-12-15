import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function IconBadge({
  icon: Icon,
  className,
  iconClassName = "h-5 w-5 text-teal",
}: {
  icon: LucideIcon;
  className?: string;
  iconClassName?: string;
}) {
  return (
    <span
      className={cn(
        "flex h-12 w-12 items-center justify-center rounded-full glass-on-white transition-all duration-300 group-hover:scale-110 group-hover:bg-teal/15 group-hover:border-teal/35 group-hover:shadow-md group-hover:shadow-teal/10",
        className
      )}
    >
      <Icon
        className={cn(
          iconClassName,
          "transition-transform duration-300 group-hover:scale-105"
        )}
        strokeWidth={1.75}
      />
    </span>
  );
}
