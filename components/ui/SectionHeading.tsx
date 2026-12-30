import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Eyebrow + heading + optional intro, with an optional action (link/button) beside it. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  action,
  align = "left",
  tone = "dark",
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div
      data-reveal
      className={cn(
        "flex flex-col gap-5 md:gap-6",
        center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn(center ? "max-w-[680px]" : "max-w-[640px]")}>
        {eyebrow && <p className={cn("eyebrow", tone === "light" && "text-white/70")}>{eyebrow}</p>}
        <h2 id={id} className={cn("text-h2 mt-3", tone === "light" ? "text-white" : "text-ink")}>
          {title}
        </h2>
        {description && (
          <p className={cn("mt-3 text-[15px] leading-relaxed text-pretty sm:mt-4 sm:text-[17px]", tone === "light" ? "text-white/70" : "text-body")}>
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
