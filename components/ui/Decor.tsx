import Image from "next/image";
import { cn } from "@/lib/cn";

/** Faint tire-track graphic used on the purple banners. */
export function TireTracks({
  className,
  flip = false,
  eager = false,
}: {
  className?: string;
  flip?: boolean;
  /** Set on above-the-fold usages so the browser does not lazy-load the hero graphic. */
  eager?: boolean;
}) {
  return (
    <Image
      src="/decor/tire-tracks.svg"
      alt=""
      aria-hidden
      width={900}
      height={400}
      loading={eager ? "eager" : undefined}
      className={cn("pointer-events-none absolute select-none", flip && "-scale-x-100", className)}
    />
  );
}

export function CarSilhouette({
  view,
  className,
  reveal,
}: {
  view: "side" | "front";
  className?: string;
  /** Scroll-in direction (see [data-reveal] in globals.css). */
  reveal?: "left" | "right" | "zoom" | "fade";
}) {
  const size = view === "side" ? { width: 654, height: 228 } : { width: 358, height: 239 };
  return (
    <Image
      src={`/decor/car-${view}.svg`}
      alt=""
      aria-hidden
      data-reveal={reveal}
      {...size}
      className={cn("pointer-events-none absolute select-none", className)}
    />
  );
}
