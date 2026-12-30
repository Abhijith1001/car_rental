import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, Cog, Fuel, Star, Users } from "lucide-react";
import type { Car } from "@/data/cars";
import { money } from "@/lib/booking";
import { cn } from "@/lib/cn";
import { ImageOrPlaceholder } from "./ImageOrPlaceholder";

/**
 * Fleet card. The model name is the card's single link (stretched over the whole card).
 * Works in server and client components; `exists` says whether a local image file is present.
 * `layout="list"` turns the card into a compact row (photo left) on phones, for long result lists.
 */
export function CarCard({
  car,
  exists = true,
  query = "",
  days = 0,
  headingLevel = "h3",
  revealIndex,
  className,
  layout = "grid",
}: {
  car: Car;
  exists?: boolean;
  /** Booking details to carry to the car page, e.g. "?start=…&end=…". */
  query?: string;
  /** Rental length, to show the trip total. */
  days?: number;
  headingLevel?: "h2" | "h3";
  revealIndex?: number;
  className?: string;
  layout?: "grid" | "list";
}) {
  const Heading = headingLevel;
  /** Classes that apply only to the phone row layout. */
  const row = (classes: string) => (layout === "list" ? classes : "");
  const specs = [
    { icon: Users, label: `${car.seats} seats` },
    { icon: Cog, label: car.gearbox },
    { icon: Fuel, label: car.fuel },
  ];

  return (
    <div
      data-reveal
      className={className}
      style={revealIndex === undefined ? undefined : ({ "--reveal-i": revealIndex } as CSSProperties)}
    >
      <article
        className={cn(
          "group relative flex h-full flex-col rounded-[22px] border border-line bg-white p-2.5 shadow-card transition-[translate,box-shadow,border-color] duration-500 ease-out-expo hover:-translate-y-1 hover:border-transparent hover:shadow-lift",
          row("max-sm:flex-row max-sm:gap-3 max-sm:rounded-[18px] max-sm:p-2"),
        )}
      >
        <div
          className={cn(
            "relative aspect-[16/10] overflow-hidden rounded-2xl bg-surface",
            row("max-sm:aspect-auto max-sm:min-h-[124px] max-sm:w-[40%] max-sm:shrink-0 max-sm:rounded-xl"),
          )}
        >
          <ImageOrPlaceholder
            src={car.image}
            alt=""
            exists={exists}
            fill
            sizes={layout === "list" ? "(min-width: 1280px) 400px, (min-width: 768px) 45vw, (min-width: 640px) 92vw, 40vw" : "(min-width: 1280px) 400px, (min-width: 768px) 45vw, 92vw"}
            className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
          />
          <span className={cn("absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur-sm", row("max-sm:hidden"))}>
            {car.type}
          </span>
          <span
            className={cn(
              "absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-ink/70 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm",
              row("max-sm:top-2 max-sm:right-auto max-sm:left-2 max-sm:px-2 max-sm:py-0.5"),
            )}
          >
            <Star size={12} strokeWidth={0} fill="currentColor" aria-hidden className="text-star" />
            {car.rating.toFixed(1)}
            <span className="sr-only"> out of 5</span>
          </span>
        </div>

        <div className={cn("flex min-w-0 flex-1 flex-col px-3 pt-4 pb-3", row("max-sm:px-0 max-sm:pt-1 max-sm:pr-1 max-sm:pb-0.5"))}>
          <p aria-hidden className={cn("text-[13px] font-medium text-muted", row("max-sm:text-xs"))}>
            {car.make}
            {layout === "list" && <span className="sm:hidden"> · {car.type}</span>}
          </p>
          <Heading className={cn("mt-0.5 text-lg leading-snug font-semibold text-ink", row("max-sm:text-base"))}>
            <Link
              href={`/vehicles/${car.id}${query}`}
              className="rounded-sm after:absolute after:inset-0 after:rounded-[22px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-primary"
            >
              <span className="sr-only">{car.make} </span>
              {car.model}
            </Link>
          </Heading>
          <ul className={cn("mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-body", row("max-sm:mt-1.5 max-sm:gap-x-3 max-sm:gap-y-1 max-sm:text-xs"))}>
            {specs.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-1.5">
                <Icon size={15} strokeWidth={1.75} aria-hidden className="text-muted" />
                {label}
              </li>
            ))}
          </ul>

          <div className={cn("mt-auto pt-5", row("max-sm:pt-2.5"))}>
            <div className={cn("flex items-end justify-between gap-3 border-t border-line pt-4", row("max-sm:gap-2 max-sm:border-0 max-sm:pt-0"))}>
              <p className="leading-tight">
                <span className={cn("font-display text-2xl font-semibold tracking-[-0.02em] text-ink", row("max-sm:text-xl"))}>
                  {money(car.price)}
                </span>
                <span className="text-sm text-muted"> /day</span>
                {days > 0 && (
                  <span className="mt-1 block text-xs text-muted">
                    {money(car.price * days)} total · {days} {days === 1 ? "day" : "days"}
                  </span>
                )}
              </p>
              <span
                aria-hidden
                className={cn(
                  "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-primary-soft px-4 text-sm font-semibold text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white",
                  row("max-sm:size-9 max-sm:justify-center max-sm:px-0"),
                )}
              >
                <span className={row("max-sm:hidden")}>Book now</span>
                <ArrowRight size={15} className="transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
