"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { money } from "@/lib/booking";
import { cn } from "@/lib/cn";
import { button } from "@/lib/styles";

/**
 * Phones only: a bar pinned to the bottom of the screen with the price and a link down to
 * the booking panel. It slides away while the panel (#booking) or the footer is on screen.
 */
export function MobileBookingBar({ price, rating, trips }: { price: number; rating: number; trips: number }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const targets = [document.getElementById("booking"), document.querySelector("footer")].filter(
      (el): el is HTMLElement => el !== null,
    );
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setHidden(visible.size > 0);
    });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={hidden}
      className={cn(
        "fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white/95 px-5 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-[0_-12px_32px_-20px_rgba(16,24,40,0.35)] backdrop-blur-md transition-[translate] duration-500 ease-out-expo lg:hidden",
        hidden && "translate-y-full",
      )}
    >
      <div className="mx-auto flex max-w-[680px] items-center justify-between gap-4">
        <p className="leading-tight">
          <span className="font-display text-xl font-semibold text-ink">{money(price)}</span>
          <span className="text-sm text-muted"> /day</span>
          <span className="mt-0.5 flex items-center gap-1 text-xs text-body">
            <Star size={12} strokeWidth={0} fill="currentColor" aria-hidden className="text-star" />
            {rating.toFixed(1)} · {trips} trips
          </span>
        </p>
        <a href="#booking" className={button("primary", "sm")}>
          Check availability
        </a>
      </div>
    </div>
  );
}
