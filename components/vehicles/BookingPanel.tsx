"use client";

import { useSearchParams } from "next/navigation";
import { useId, useRef, useState, type FormEvent } from "react";
import { CalendarDays, ChevronDown, CircleCheck, Lock, MapPin, Star, X } from "lucide-react";
import { ImageOrPlaceholder } from "@/components/ui/ImageOrPlaceholder";
import { carName, extras, taxRate, type Car, type ExtraId } from "@/data/cars";
import { locations } from "@/data/site";
import { formatDay, isISODate, money, rentalDays } from "@/lib/booking";
import { cn } from "@/lib/cn";
import { btn, button, field } from "@/lib/styles";
import { useToday } from "@/lib/useToday";

type Trip = { location: string; start: string; end: string };
type TripErrors = Partial<Record<keyof Trip, string>>;
type Contact = { name: string; email: string; phone: string };
type ContactErrors = Partial<Record<keyof Contact, string>>;

function validateTrip(trip: Trip): TripErrors {
  const errors: TripErrors = {};
  if (!trip.location) errors.location = "Choose a pick-up location.";
  if (!trip.start) errors.start = "Add a pick-up date.";
  if (!trip.end) errors.end = "Add a return date.";
  else if (trip.start && trip.end <= trip.start) errors.end = "Return must be after pick-up.";
  return errors;
}

function validateContact(contact: Contact): ContactErrors {
  const errors: ContactErrors = {};
  if (!contact.name.trim()) errors.name = "Enter your full name.";
  if (!contact.email.trim()) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())) errors.email = "Enter a valid email address.";
  if (contact.phone.replace(/\D/g, "").length < 7) errors.phone = "Enter a phone number we can reach you on.";
  return errors;
}

const label = "mb-1.5 block text-sm font-medium text-ink";
const errorText = "mt-1.5 text-xs font-medium text-danger";

function BookingPanelView({ car, exists, initial }: { car: Car; exists: boolean; initial: Trip }) {
  const id = useId();
  const today = useToday();
  const formRef = useRef<HTMLFormElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [trip, setTrip] = useState<Trip>(initial);
  const [errors, setErrors] = useState<TripErrors>({});
  const [chosen, setChosen] = useState<ExtraId[]>([]);

  const days = rentalDays(trip.start, trip.end);
  const lines = extras
    .filter((extra) => chosen.includes(extra.id))
    .map((extra) => ({ ...extra, amount: extra.per === "day" ? extra.price * days : extra.price }));
  const rental = car.price * days;
  const subtotal = rental + lines.reduce((sum, line) => sum + line.amount, 0);
  const taxes = Math.round(subtotal * taxRate);
  const total = subtotal + taxes;

  function update(name: keyof Trip, value: string) {
    const next = { ...trip, [name]: value };
    setTrip(next);
    if (errors[name] || (name === "start" && errors.end)) {
      const fresh = validateTrip(next);
      setErrors((current) => ({ ...current, [name]: fresh[name], end: fresh.end }));
    }
  }

  function toggle(extra: ExtraId) {
    setChosen((current) => (current.includes(extra) ? current.filter((item) => item !== extra) : [...current, extra]));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateTrip(trip);
    setErrors(nextErrors);
    const firstInvalid = (["location", "start", "end"] as const).find((key) => nextErrors[key]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    dialogRef.current?.showModal();
  }

  function invalid(name: keyof Trip) {
    return errors[name] ? { "aria-invalid": true as const, "aria-describedby": `${id}-${name}-error` } : {};
  }

  return (
    <>
      <form
        ref={formRef}
        noValidate
        onSubmit={onSubmit}
        aria-labelledby={`${id}-title`}
        className="rounded-[24px] border border-line bg-white p-6 shadow-lift sm:p-7"
      >
        <h2 id={`${id}-title`} className="sr-only">
          Book the {carName(car)}
        </h2>
        <div className="flex items-end justify-between gap-4">
          <p className="leading-none">
            <span className="font-display text-[34px] font-semibold tracking-[-0.03em] text-ink">{money(car.price)}</span>
            <span className="text-[15px] text-muted"> /day</span>
          </p>
          <p className="inline-flex items-center gap-1 text-sm text-body">
            <Star size={14} strokeWidth={0} fill="currentColor" aria-hidden className="text-star" />
            <span className="font-semibold text-ink">{car.rating.toFixed(1)}</span>({car.trips} trips)
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label htmlFor={`${id}-location`} className={label}>
              Pick-up location
            </label>
            <div className="relative">
              <MapPin size={16} aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted" />
              <select
                id={`${id}-location`}
                name="location"
                value={trip.location}
                onChange={(event) => update("location", event.target.value)}
                className={cn(field, "h-12 appearance-none pr-10 pl-10", !trip.location && "text-muted")}
                {...invalid("location")}
              >
                <option value="">Select a location</option>
                {locations.map((location) => (
                  <option key={location} value={location} className="text-ink">
                    {location}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} aria-hidden className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-muted" />
            </div>
            {errors.location && (
              <p id={`${id}-location-error`} className={errorText}>
                {errors.location}
              </p>
            )}
          </div>
          {(["start", "end"] as const).map((name) => (
            <div key={name}>
              <label htmlFor={`${id}-${name}`} className={label}>
                {name === "start" ? "Pick-up" : "Return"}
              </label>
              <div className="relative">
                <input
                  id={`${id}-${name}`}
                  name={name}
                  type="date"
                  value={trip[name]}
                  min={(name === "end" ? trip.start : "") || today || undefined}
                  onChange={(event) => update(name, event.target.value)}
                  onClick={(event) => {
                    try {
                      event.currentTarget.showPicker();
                    } catch {
                      /* showPicker is not available in every browser */
                    }
                  }}
                  className={cn(field, "h-12 pl-10 text-sm", !trip[name] && "date-empty")}
                  {...invalid(name)}
                />
                <CalendarDays size={16} aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted" />
                {!trip[name] && (
                  <span aria-hidden className="pointer-events-none absolute inset-y-0 left-10 flex items-center text-sm text-muted">
                    Add date
                  </span>
                )}
              </div>
              {errors[name] && (
                <p id={`${id}-${name}-error`} className={errorText}>
                  {errors[name]}
                </p>
              )}
            </div>
          ))}
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-medium text-ink">Extras</legend>
          <ul className="mt-2.5 flex flex-col gap-2">
            {extras.map((extra) => {
              const checked = chosen.includes(extra.id);
              return (
                <li key={extra.id}>
                  <label
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 transition-colors",
                      checked ? "border-primary bg-primary-soft" : "border-line hover:border-ink/25",
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(extra.id)}
                      className="size-4 shrink-0 rounded accent-primary"
                    />
                    <span className="min-w-0 flex-1 leading-tight">
                      <span className="block text-sm font-medium text-ink">{extra.label}</span>
                      <span className="block text-xs text-muted">{extra.note}</span>
                    </span>
                    <span className="text-sm font-medium whitespace-nowrap text-ink">
                      {money(extra.price)}
                      <span className="font-normal text-muted">{extra.per === "day" ? "/day" : ""}</span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>

        <div className="mt-6 border-t border-line pt-5" aria-live="polite">
          {days > 0 ? (
            <dl className="flex flex-col gap-2.5 text-[15px]">
              <div className="flex justify-between gap-4 text-body">
                <dt>
                  {money(car.price)} × {days} {days === 1 ? "day" : "days"}
                </dt>
                <dd className="text-ink">{money(rental)}</dd>
              </div>
              {lines.map((line) => (
                <div key={line.id} className="flex justify-between gap-4 text-body">
                  <dt>{line.label}</dt>
                  <dd className="text-ink">{money(line.amount)}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-4 text-body">
                <dt>Taxes & fees</dt>
                <dd className="text-ink">{money(taxes)}</dd>
              </div>
              <div className="mt-1 flex items-baseline justify-between gap-4 border-t border-line pt-3.5">
                <dt className="font-semibold text-ink">Total</dt>
                <dd className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">{money(total)}</dd>
              </div>
            </dl>
          ) : (
            <p className="text-sm text-muted">Choose your dates to see the total price.</p>
          )}
        </div>

        <button type="submit" className={cn(button("primary", "lg"), "mt-5 w-full")}>
          Reserve now
        </button>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
          <Lock size={12} aria-hidden />
          No payment today · Free cancellation up to 24h before pick-up
        </p>
      </form>

      <ReserveDialog
        dialogRef={dialogRef}
        car={car}
        exists={exists}
        trip={trip}
        days={days}
        total={total}
        extras={lines.map((line) => line.label)}
      />
    </>
  );
}

function ReserveDialog({
  dialogRef,
  car,
  exists,
  trip,
  days,
  total,
  extras: chosenExtras,
}: {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  car: Car;
  exists: boolean;
  trip: Trip;
  days: number;
  total: number;
  extras: string[];
}) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [contact, setContact] = useState<Contact>({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [reference, setReference] = useState<string | null>(null);

  function update(name: keyof Contact, value: string) {
    const next = { ...contact, [name]: value };
    setContact(next);
    if (errors[name]) setErrors((current) => ({ ...current, [name]: validateContact(next)[name] }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(contact);
    setErrors(nextErrors);
    const firstInvalid = (["name", "email", "phone"] as const).find((key) => nextErrors[key]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setReference(`CR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`);
  }

  function onClose() {
    if (reference) {
      setReference(null);
      setContact({ name: "", email: "", phone: "" });
    }
    setErrors({});
  }

  const fields: { name: keyof Contact; label: string; type: string; autoComplete: string }[] = [
    { name: "name", label: "Full name", type: "text", autoComplete: "name" },
    { name: "email", label: "Email", type: "email", autoComplete: "email" },
    { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  ];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={`${id}-title`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
      className="m-auto max-h-[calc(100dvh-32px)] w-[min(520px,calc(100vw-32px))] rounded-[24px] bg-white p-0 text-ink shadow-float backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-[-0.02em]">
            {reference ? "You're all set!" : "Complete your reservation"}
          </h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close"
            className="-mt-1 -mr-2 flex size-10 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink"
          >
            <X size={20} aria-hidden />
          </button>
        </div>

        <div className="mt-5 flex gap-4 rounded-2xl bg-surface p-3">
          <div className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-xl">
            <ImageOrPlaceholder src={car.image} alt="" exists={exists} fill sizes="96px" className="object-cover" />
          </div>
          <div className="min-w-0 text-sm leading-snug">
            <p className="font-semibold text-ink">{carName(car)}</p>
            {isISODate(trip.start) && isISODate(trip.end) && (
              <p className="mt-1 text-body">
                {formatDay(trip.start)} – {formatDay(trip.end)} · {days} {days === 1 ? "day" : "days"}
              </p>
            )}
            <p className="truncate text-body">{trip.location}</p>
            {chosenExtras.length > 0 && <p className="truncate text-muted">+ {chosenExtras.join(", ")}</p>}
            <p className="mt-1 font-semibold text-ink">Total {money(total)}</p>
          </div>
        </div>

        {reference ? (
          <div role="status" className="mt-6 text-center">
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-success-soft text-success">
              <CircleCheck size={28} strokeWidth={1.75} aria-hidden />
            </span>
            <p className="mt-4 text-[15px] leading-relaxed text-body">
              Your reservation <span className="font-semibold text-ink">{reference}</span> has been received. We&apos;ll
              confirm by email at <span className="font-medium text-ink">{contact.email}</span> shortly. You pay at
              pick-up.
            </p>
            <button type="button" onClick={() => dialogRef.current?.close()} className={cn(btn.dark, "mt-6 w-full")}>
              Done
            </button>
          </div>
        ) : (
          <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
            {fields.map((item) => (
              <div key={item.name}>
                <label htmlFor={`${id}-${item.name}`} className={label}>
                  {item.label}
                </label>
                <input
                  id={`${id}-${item.name}`}
                  name={item.name}
                  type={item.type}
                  autoComplete={item.autoComplete}
                  value={contact[item.name]}
                  onChange={(event) => update(item.name, event.target.value)}
                  className={cn(field, "h-12")}
                  {...(errors[item.name]
                    ? { "aria-invalid": true as const, "aria-describedby": `${id}-${item.name}-error` }
                    : {})}
                />
                {errors[item.name] && (
                  <p id={`${id}-${item.name}-error`} className={errorText}>
                    {errors[item.name]}
                  </p>
                )}
              </div>
            ))}
            <button type="submit" className={cn(button("primary", "lg"), "mt-2 w-full")}>
              Confirm reservation
            </button>
            <p className="text-center text-xs text-muted">No payment today. You&apos;ll pay at pick-up.</p>
          </form>
        )}
      </div>
    </dialog>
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

/** Booking panel, prefilled from ?location=&start=&end= when the visitor came from a search. */
export function BookingPanel({ car, exists }: { car: Car; exists: boolean }) {
  const searchParams = useSearchParams();
  return <BookingPanelView key={searchParams.toString()} car={car} exists={exists} initial={tripFrom(searchParams)} />;
}

export function BookingPanelFallback({ car, exists }: { car: Car; exists: boolean }) {
  return <BookingPanelView car={car} exists={exists} initial={tripFrom(null)} />;
}
