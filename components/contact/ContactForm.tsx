"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { ChevronDown, CircleCheck, Send } from "lucide-react";
import { cn } from "@/lib/cn";
import { btn, field } from "@/lib/styles";

type Values = { name: string; email: string; phone: string; topic: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { name: "", email: "", phone: "", topic: "New booking", message: "" };
const topics = ["New booking", "Existing booking", "Corporate & long-term rental", "Something else"];

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (values.message.trim().length < 10) errors.message = "Tell us a little more (at least 10 characters).";
  return errors;
}

export function ContactForm() {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sentTo, setSentTo] = useState<string | null>(null);

  function update(name: keyof Values, value: string) {
    const next = { ...values, [name]: value };
    setValues(next);
    if (errors[name]) setErrors((current) => ({ ...current, [name]: validate(next)[name] }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = (["name", "email", "message"] as const).find((key) => nextErrors[key]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setSentTo(values.name.trim().split(/\s+/)[0]);
    setValues(empty);
  }

  function invalid(name: keyof Values) {
    return errors[name] ? { "aria-invalid": true as const, "aria-describedby": `${id}-${name}-error` } : {};
  }

  function error(name: keyof Values) {
    return errors[name] ? (
      <p id={`${id}-${name}-error`} className="mt-1.5 text-xs font-medium text-danger">
        {errors[name]}
      </p>
    ) : null;
  }

  const label = "mb-1.5 block text-sm font-medium text-ink";

  return (
    <div className="rounded-[24px] border border-line bg-white p-5 shadow-card sm:p-8 lg:p-10">
      <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-[-0.02em]">
        Send us a message
      </h2>
      <p className="mt-2 text-[15px] text-body">We usually reply within an hour, seven days a week.</p>

      <div role="status" aria-live="polite">
        {sentTo && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl bg-success-soft p-4 text-[15px] text-success">
            <CircleCheck size={20} aria-hidden className="mt-0.5 shrink-0" />
            <p>
              Thanks, {sentTo}! Your message is on its way. We&apos;ll get back to you shortly.
            </p>
          </div>
        )}
      </div>

      <form ref={formRef} noValidate onSubmit={onSubmit} aria-labelledby={`${id}-title`} className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Full name
          </label>
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            className={cn(field, "h-12")}
            {...invalid("name")}
          />
          {error("name")}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>
            Email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            className={cn(field, "h-12")}
            {...invalid("email")}
          />
          {error("email")}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={label}>
            Phone <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            className={cn(field, "h-12")}
          />
        </div>
        <div>
          <label htmlFor={`${id}-topic`} className={label}>
            Topic
          </label>
          <div className="relative">
            <select
              id={`${id}-topic`}
              name="topic"
              value={values.topic}
              onChange={(event) => update("topic", event.target.value)}
              className={cn(field, "h-12 appearance-none pr-10")}
            >
              {topics.map((topic) => (
                <option key={topic}>{topic}</option>
              ))}
            </select>
            <ChevronDown size={16} aria-hidden className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-muted" />
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-message`} className={label}>
            Message
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={5}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            placeholder="Dates, car, pick-up location… anything that helps us help you."
            className={cn(field, "resize-y py-3 leading-relaxed")}
            {...invalid("message")}
          />
          {error("message")}
        </div>
        <div className="sm:col-span-2">
          <button type="submit" className={cn(btn.primary, "w-full sm:w-auto")}>
            <Send size={16} aria-hidden />
            Send message
          </button>
        </div>
      </form>
    </div>
  );
}
