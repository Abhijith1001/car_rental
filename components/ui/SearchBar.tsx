"use client";

import { useRouter } from "next/navigation";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CalendarDays, CarFront, ChevronDown, MapPin, Search } from "lucide-react";
import { vehicleGroups } from "@/data/cars";
import { locations } from "@/data/site";
import { toQuery } from "@/lib/booking";
import { cn } from "@/lib/cn";
import { button } from "@/lib/styles";
import { useToday } from "@/lib/useToday";

export type SearchValues = { location: string; start: string; end: string; type: string };
type Errors = Partial<Record<keyof SearchValues, string>>;

const order: (keyof SearchValues)[] = ["location", "start", "end", "type"];
const typeOptions = vehicleGroups.filter((group) => group.slug !== "all");

function validate(values: SearchValues): Errors {
  const errors: Errors = {};
  if (!values.location) errors.location = "Choose a pick-up location.";
  if (!values.start) errors.start = "Add a pick-up date.";
  if (!values.end) errors.end = "Add a return date.";
  else if (values.start && values.end <= values.start) errors.end = "Return must be after pick-up.";
  return errors;
}

/**
 * Location, dates and car type. On submit it opens /vehicles with the search in the URL,
 * so results, prices and the car page all know the trip.
 */
export function SearchBar({
  initial,
  variant = "hero",
  className,
}: {
  initial?: Partial<SearchValues>;
  variant?: "hero" | "bar";
  className?: string;
}) {
  const id = useId();
  const router = useRouter();
  const today = useToday();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<SearchValues>({ location: "", start: "", end: "", type: "", ...initial });
  const [errors, setErrors] = useState<Errors>({});

  function update(name: keyof SearchValues, value: string) {
    const next = { ...values, [name]: value };
    setValues(next);
    if (errors[name] || (name === "start" && errors.end)) {
      const fresh = validate(next);
      setErrors((current) => ({ ...current, [name]: fresh[name], end: fresh.end }));
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = order.find((key) => nextErrors[key]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    router.push(`/vehicles${toQuery(values)}`);
  }

  const control =
    "mt-1 block w-full appearance-none truncate bg-transparent pr-6 text-[15px] font-medium text-ink outline-none";

  function renderField({
    name,
    label,
    icon,
    children,
    className,
  }: {
    name: keyof SearchValues;
    label: string;
    icon: ReactNode;
    children: ReactNode;
    className?: string;
  }) {
    const error = errors[name];
    return (
      <div
        className={cn(
          // Phones: filled tiles. Desktop: one row of transparent fields split by hairlines.
          "relative min-w-0 rounded-xl bg-surface px-3.5 py-2.5 transition-[background-color,box-shadow] lg:bg-transparent lg:px-4 lg:py-3 lg:hover:bg-surface",
          className,
          "has-[:focus-visible]:bg-surface has-[:focus-visible]:shadow-[inset_0_0_0_2px_var(--color-primary)]",
          error && "shadow-[inset_0_0_0_1.5px_var(--color-danger)]",
          "lg:after:absolute lg:after:top-1/2 lg:after:-right-0.5 lg:after:h-9 lg:after:w-px lg:after:-translate-y-1/2 lg:after:bg-line lg:last-of-type:after:hidden",
        )}
      >
        <label htmlFor={`${id}-${name}`} className="flex items-center gap-1.5 text-xs font-medium text-muted">
          {icon}
          {label}
        </label>
        {children}
        {error && (
          <p id={`${id}-${name}-error`} className="mt-1 text-xs font-medium text-danger">
            {error}
          </p>
        )}
      </div>
    );
  }

  function invalid(name: keyof SearchValues) {
    return errors[name] ? { "aria-invalid": true as const, "aria-describedby": `${id}-${name}-error` } : {};
  }

  function dateInput(name: "start" | "end", min: string) {
    const value = values[name];
    return (
      <div className="relative">
        <input
          id={`${id}-${name}`}
          name={name}
          type="date"
          value={value}
          min={min || undefined}
          onChange={(event) => update(name, event.target.value)}
          onClick={(event) => {
            try {
              event.currentTarget.showPicker();
            } catch {
              /* showPicker is not available in every browser */
            }
          }}
          className={cn(control, "pr-0", !value && "date-empty")}
          {...invalid(name)}
        />
        {!value && (
          <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 flex items-center text-[15px] font-medium text-muted">
            Add date
          </span>
        )}
      </div>
    );
  }

  const chevron = <ChevronDown size={16} aria-hidden className="pointer-events-none absolute right-0 bottom-0.5 text-muted" />;

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      role="search"
      aria-label="Find a car"
      className={cn(
        "rounded-[22px] bg-white p-2",
        variant === "hero" ? "shadow-float" : "border border-line shadow-card",
        className,
      )}
    >
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto] lg:items-center lg:gap-0">
        {renderField({
          name: "location",
          label: "Pick-up location",
          className: "col-span-2 lg:col-span-1",
          icon: <MapPin size={14} aria-hidden />,
          children: (
            <div className="relative">
              <select
                id={`${id}-location`}
                name="location"
                value={values.location}
                onChange={(event) => update("location", event.target.value)}
                className={cn(control, !values.location && "text-muted")}
                {...invalid("location")}
              >
                <option value="">Where are you going?</option>
                {locations.map((location) => (
                  <option key={location} value={location} className="text-ink">
                    {location}
                  </option>
                ))}
              </select>
              {chevron}
            </div>
          ),
        })}
        {renderField({
          name: "start",
          label: "Pick-up date",
          icon: <CalendarDays size={14} aria-hidden />,
          children: dateInput("start", today),
        })}
        {renderField({
          name: "end",
          label: "Return date",
          icon: <CalendarDays size={14} aria-hidden />,
          children: dateInput("end", values.start || today),
        })}
        {renderField({
          name: "type",
          label: "Car type",
          icon: <CarFront size={14} aria-hidden />,
          children: (
            <div className="relative">
              <select
                id={`${id}-type`}
                name="type"
                value={values.type}
                onChange={(event) => update("type", event.target.value)}
                className={control}
              >
                <option value="">Any type</option>
                {typeOptions.map((group) => (
                  <option key={group.slug} value={group.slug}>
                    {group.label}
                  </option>
                ))}
              </select>
              {chevron}
            </div>
          ),
        })}
        <button type="submit" className={cn(button("primary", "lg"), "h-auto min-h-14 w-full px-4 lg:ml-2 lg:h-[60px] lg:w-auto lg:px-7")}>
          <Search size={18} aria-hidden />
          Search cars
        </button>
      </div>
    </form>
  );
}
