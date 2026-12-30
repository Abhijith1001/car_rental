import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export function ViewAllLink({ className }: { className?: string }) {
  return (
    <Link
      href="/vehicles"
      className={cn(
        "group inline-flex shrink-0 items-center gap-3 rounded-md text-lg leading-6 font-medium transition-colors hover:text-primary lg:text-xl",
        className,
      )}
    >
      View All
      <ArrowRight size={20} aria-hidden className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
