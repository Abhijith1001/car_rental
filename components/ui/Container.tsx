import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** 1440px frame with 72px side padding (1296px content) on desktop. */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("mx-auto w-full max-w-[1440px] px-5 md:px-10 frame:px-[72px]", className)}>
      {children}
    </div>
  );
}
