"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { CircleCheck } from "lucide-react";
import { CalendarIcon, ChevronIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { btn } from "@/lib/styles";

type Variant = "light" | "purple";

type Values = {
  carType: string;
  rentalPlace: string;
  returnPlace: string;
  rentalDate: string;
  returnDate: string;
};
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { carType: "", rentalPlace: "", returnPlace: "", rentalDate: "", returnDate: "" };

const carTypes = ["Sedan", "Cabriolet", "Pickup", "SUV", "Minivan"];
const places = ["Cary, NC", "Raleigh, NC", "Durham, NC", "Chapel Hill, NC", "Raleigh-Durham Airport (RDU)"];

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.carType) errors.carType = "Choose a car type.";
  if (!values.rentalPlace) errors.rentalPlace = "Choose a place of rental.";
  if (!values.returnPlace) errors.returnPlace = "Choose a place of return.";
  if (!values.rentalDate) errors.rentalDate = "Choose a rental date.";
  if (!values.returnDate) errors.returnDate = "Choose a return date.";
  else if (values.rentalDate && values.returnDate <= values.rentalDate)
    errors.returnDate = "Return date must be after the rental date.";
  return errors;
}

export function BookingForm({ variant = "light", className }: { variant?: Variant; className?: string }) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const purple = variant === "purple";

  function update(name: keyof Values, value: string) {
    const next = { ...values, [name]: value };
    setValues(next);
    setSubmitted(false);
    if (errors[name]) {
      const nextErrors = validate(next);
      setErrors((current) => ({ ...current, [name]: nextErrors[name] }));
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = (Object.keys(empty) as (keyof Values)[]).find((key) => nextErrors[key]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      setSubmitted(false);
      return;
    }
    setValues(empty);
    setSubmitted(true);
  }

  const fieldBase = cn(
    "h-[38px] w-full appearance-none rounded-xl border border-transparent pr-10 pl-4 text-base transition-colors outline-none",
    "focus-visible:outline-2 focus-visible:outline-offset-1",
    purple
      ? "bg-white/10 text-white hover:bg-white/15 focus-visible:outline-white"
      : "bg-surface text-black hover:bg-[#f3f3f3] focus-visible:outline-primary",
  );
  const placeholderColor = purple ? "text-white/80" : "text-black/60";
  const iconColor = purple ? "text-white" : "text-black";
  const errorColor = purple ? "text-[#ffd9d9]" : "text-[#d4242f]";

  function errorProps(name: keyof Values) {
    return errors[name]
      ? { "aria-invalid": true as const, "aria-describedby": `${id}-${name}-error` }
      : {};
  }

  function errorText(name: keyof Values) {
    if (!errors[name]) return null;
    return (
      <p id={`${id}-${name}-error`} className={cn("mt-1 pl-1 text-xs", errorColor)}>
        {errors[name]}
      </p>
    );
  }

  function select(name: keyof Values, label: string, options: string[]) {
    const value = values[name];
    return (
      <div key={name}>
        <label htmlFor={`${id}-${name}`} className="sr-only">
          {label}
        </label>
        <div className="relative">
          <select
            id={`${id}-${name}`}
            name={name}
            value={value}
            onChange={(event) => update(name, event.target.value)}
            className={cn(fieldBase, !value && placeholderColor, errors[name] && "border-[#ff6b6b]")}
            {...errorProps(name)}
          >
            <option value="" disabled hidden>
              {label}
            </option>
            {options.map((option) => (
              <option key={option} value={option} className="text-black">
                {option}
              </option>
            ))}
          </select>
          <ChevronIcon className={cn("pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2", iconColor)} />
        </div>
        {errorText(name)}
      </div>
    );
  }

  function dateField(name: keyof Values, label: string, min?: string) {
    const value = values[name];
    return (
      <div key={name}>
        <label htmlFor={`${id}-${name}`} className="sr-only">
          {label}
        </label>
        <div className="group relative">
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
            className={cn(fieldBase, "relative block", !value && "date-empty", errors[name] && "border-[#ff6b6b]")}
            {...errorProps(name)}
          />
          {!value && (
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute inset-y-0 left-4 flex items-center text-base group-focus-within:hidden",
                placeholderColor,
              )}
            >
              {label}
            </span>
          )}
          <CalendarIcon className={cn("pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2", iconColor)} />
        </div>
        {errorText(name)}
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-labelledby={`${id}-title`}
      className={cn(
        "flex w-full flex-col gap-10 rounded-[20px] p-6 sm:p-10",
        purple ? "bg-brand text-white" : "bg-white text-black shadow-[0_30px_60px_-28px_rgba(20,8,80,0.55)]",
        className,
      )}
    >
      <h2 id={`${id}-title`} className="text-center text-[28px] leading-8 font-semibold">
        Book your car
      </h2>
      <div className="flex flex-col gap-5">
        {select("carType", "Car type", carTypes)}
        {select("rentalPlace", "Place of rental", places)}
        {select("returnPlace", "Place of return", places)}
        {dateField("rentalDate", "Rental date")}
        {dateField("returnDate", "Return date", values.rentalDate)}
      </div>
      <div>
        <button type="submit" className={cn(btn.primary, "w-full")}>
          Book now
        </button>
        <div role="status" aria-live="polite">
          {submitted && (
            <p
              className={cn(
                "mt-4 flex items-start gap-2 rounded-xl px-4 py-3 text-sm",
                purple ? "bg-white/15 text-white" : "bg-[#eefaf1] text-[#17663a]",
              )}
            >
              <CircleCheck size={18} aria-hidden className="mt-px shrink-0" />
              Thank you! Your booking request has been received.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
