import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

export function Stars({ rating = 5, size = 16, className }: { rating?: number; size?: number; className?: string }) {
  return (
    <span role="img" aria-label={`Rated ${rating} out of 5`} className={cn("inline-flex gap-0.5 text-star", className)}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={size}
          aria-hidden
          strokeWidth={0}
          fill="currentColor"
          className={index < Math.round(rating) ? undefined : "opacity-25"}
        />
      ))}
    </span>
  );
}
