import Link from "next/link";
import { cn } from "@/lib/cn";

/** Brand mark (the car from /logo.svg, drawn in currentColor) and wordmark. */
export function Logo({ variant = "dark", className }: { variant?: "dark" | "light"; className?: string }) {
  const light = variant === "light";
  return (
    <Link
      href="/"
      aria-label="Car Rental home"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-lg font-display text-[19px] font-semibold tracking-[-0.02em]",
        light ? "text-white" : "text-ink",
        className,
      )}
    >
      <span
        className={cn(
          "flex size-10 items-center justify-center rounded-xl",
          light ? "bg-white text-ink" : "bg-ink text-white",
        )}
      >
        <svg viewBox="0 0 48 32" aria-hidden className="h-[17px] w-[26px]">
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M9 11 L11 6 C12 4 14 2.5 17 2.5 L31 2.5 C34 2.5 36 4 37 6 L39 11 L41.5 11 C43 11 44 12 44 13 L44 13.5 C44 14.3 43.4 15 42.5 15 L42 15 C44.5 16.5 46 18.5 46 21.5 L46 27 C46 28 45.3 28.5 44.5 28.5 L44.5 30 C44.5 31 43.7 31.5 42.8 31.5 L39 31.5 C38 31.5 37.3 31 37.3 30 L37.3 28.5 L10.7 28.5 L10.7 30 C10.7 31 10 31.5 9 31.5 L5.2 31.5 C4.3 31.5 3.5 31 3.5 30 L3.5 28.5 C2.7 28.5 2 28 2 27 L2 21.5 C2 18.5 3.5 16.5 6 15 L5.5 15 C4.6 15 4 14.3 4 13.5 L4 13 C4 12 5 11 6.5 11 Z M13.2 7.2 C13.8 5.8 15 5 16.8 5 L31.2 5 C33 5 34.2 5.8 34.8 7.2 L36.4 11.2 L11.6 11.2 Z M5 18.2 C7.8 18.2 10.8 18.8 12.6 20 L12.1 21.3 C9.4 21.3 6.8 20.8 5.2 19.9 Z M43 18.2 C40.2 18.2 37.2 18.8 35.4 20 L35.9 21.3 C38.6 21.3 41.2 20.8 42.8 19.9 Z M16 24.2 C16 23.3 16.8 22.7 18 22.7 L30 22.7 C31.2 22.7 32 23.3 32 24.2 C32 25.1 31.2 25.7 30 25.7 L18 25.7 C16.8 25.7 16 25.1 16 24.2 Z"
          />
        </svg>
      </span>
      Car Rental
    </Link>
  );
}
