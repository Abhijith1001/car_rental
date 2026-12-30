"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowUpDown, CalendarDays, CarFront, MapPin } from "lucide-react";
import { CarCard } from "@/components/ui/CarCard";
import { SearchBar } from "@/components/ui/SearchBar";
import { vehicleGroups, type Car, type VehicleGroupSlug } from "@/data/cars";
import { locations } from "@/data/site";
import { formatDay, isISODate, rentalDays, toQuery } from "@/lib/booking";
import { cn } from "@/lib/cn";
import { btn } from "@/lib/styles";

export type FleetItem = Car & { exists: boolean };
type Sort = "recommended" | "price-asc" | "price-desc" | "rating";
type Trip = { location: string; start: string; end: string };

const sorts: { value: Sort; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

function isGroup(value: string | null): value is VehicleGroupSlug {
  return vehicleGroups.some((group) => group.slug === value);
}

function sortCars(items: FleetItem[], sort: Sort) {
  const sorted = [...items];
  if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
  if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating || b.trips - a.trips);
  return sorted;
}

function FleetView({ items, initialGroup, trip }: { items: FleetItem[]; initialGroup: VehicleGroupSlug; trip: Trip }) {
  const [active, setActive] = useState<VehicleGroupSlug>(initialGroup);
  const [sort, setSort] = useState<Sort>("recommended");
  const group = vehicleGroups.find((g) => g.slug === active) ?? vehicleGroups[0];
  const visible = sortCars(group.type === null ? items : items.filter((item) => item.type === group.type), sort);
  const days = rentalDays(trip.start, trip.end);
  const query = toQuery({ location: trip.location, start: days ? trip.start : "", end: days ? trip.end : "" });

  function select(slug: VehicleGroupSlug) {
    setActive(slug);
    const params = new URLSearchParams(window.location.search);
    if (slug === "all") params.delete("type");
    else params.set("type", slug);
    const search = params.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${search ? `?${search}` : ""}`);
  }

  return (
    <>
      <div className="relative z-10 -mt-6 animate-fade-up px-2.5 [animation-delay:200ms] sm:-mt-10 sm:px-6 lg:-mt-12 lg:px-10">
        <SearchBar
          variant="hero"
          initial={{ location: trip.location, start: trip.start, end: trip.end, type: active === "all" ? "" : active }}
        />
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:mt-10 lg:mt-12 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
        <div
          role="group"
          aria-label="Filter by car type"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:-mx-10 md:px-10 lg:mx-0 lg:px-0 lg:pb-0"
        >
          {vehicleGroups.map((g) => {
            const pressed = g.slug === active;
            const count = g.type === null ? items.length : items.filter((item) => item.type === g.type).length;
            return (
              <button
                key={g.slug}
                type="button"
                aria-pressed={pressed}
                onClick={() => select(g.slug)}
                className={cn(
                  "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-5 text-[15px] font-medium transition-colors duration-200",
                  pressed ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink/30",
                )}
              >
                {g.label}
                <span className={cn("text-xs tabular-nums", pressed ? "text-white/60" : "text-muted")}>{count}</span>
              </button>
            );
          })}
        </div>

        <label className="inline-flex items-center gap-2 self-start text-sm text-muted lg:self-auto">
          <ArrowUpDown size={15} aria-hidden />
          <span className="sr-only sm:not-sr-only">Sort by</span>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as Sort)}
            className="h-11 rounded-full border border-line bg-white pr-9 pl-4 text-[15px] font-medium text-ink outline-none hover:border-ink/30 focus-visible:border-primary"
          >
            {sorts.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted" role="status" aria-live="polite">
        <span className="font-medium text-ink">
          {visible.length} {visible.length === 1 ? "car" : "cars"} available
        </span>
        {trip.location && (
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} aria-hidden />
            {trip.location}
          </span>
        )}
        {days > 0 && (
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays size={14} aria-hidden />
            {formatDay(trip.start)} – {formatDay(trip.end)} · {days} {days === 1 ? "day" : "days"}
          </span>
        )}
      </p>

      {visible.length > 0 ? (
        <div className="mt-5 grid gap-3 sm:mt-6 sm:gap-5 md:grid-cols-2 lg:gap-6 xl:grid-cols-3">
          {visible.map((car, index) => (
            <CarCard
              key={car.id}
              car={car}
              exists={car.exists}
              query={query}
              days={days}
              headingLevel="h2"
              layout="list"
              revealIndex={index % 3}
            />
          ))}
        </div>
      ) : (
        <div className="mt-6 flex animate-fade-up flex-col items-center rounded-[22px] border border-dashed border-line px-6 py-16 text-center">
          <CarFront size={44} strokeWidth={1.25} aria-hidden className="text-muted" />
          <h2 className="mt-4 text-xl font-semibold">No {group.label.toLowerCase()} available</h2>
          <p className="mt-2 max-w-[420px] text-[15px] text-body">Try another car type or browse the whole fleet.</p>
          <button type="button" onClick={() => select("all")} className={cn(btn.dark, "mt-6")}>
            Show all cars
          </button>
        </div>
      )}
    </>
  );
}

function tripFrom(params: URLSearchParams | null): Trip {
  const start = params?.get("start") ?? "";
  const end = params?.get("end") ?? "";
  const location = params?.get("location") ?? "";
  return {
    location: locations.includes(location) ? location : "",
    start: isISODate(start) ? start : "",
    end: isISODate(end) ? end : "",
  };
}

/** Reads ?type=, ?location=, ?start= and ?end= so searches and footer links open the right view. */
export function VehicleBrowser({ items }: { items: FleetItem[] }) {
  const searchParams = useSearchParams();
  const param = searchParams.get("type");
  const initialGroup = isGroup(param) ? param : "all";
  return <FleetView key={searchParams.toString()} items={items} initialGroup={initialGroup} trip={tripFrom(searchParams)} />;
}

/** Server-rendered fallback (all cars, no trip) shown until the URL is read. */
export function VehicleBrowserFallback({ items }: { items: FleetItem[] }) {
  return <FleetView items={items} initialGroup="all" trip={tripFrom(null)} />;
}
