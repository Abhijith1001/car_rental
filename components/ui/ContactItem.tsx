import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Orange circle icon with a label above a stronger value. */
export function ContactItem({
  icon,
  label,
  value,
  href,
  size = "sm",
  className,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
  size?: "sm" | "lg";
  className?: string;
}) {
  const large = size === "lg";
  const valueNode = href ? (
    <a href={href} className="rounded-sm transition-colors hover:text-primary">
      {value}
    </a>
  ) : (
    value
  );
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full bg-accent text-white",
          large ? "size-16" : "size-10",
        )}
        aria-hidden
      >
        {icon}
      </span>
      <div className={cn(large ? "text-lg leading-6 lg:text-xl" : "text-base leading-[1.45]")}>
        <p className="text-muted">{label}</p>
        <p className="font-medium">{valueNode}</p>
      </div>
    </div>
  );
}
