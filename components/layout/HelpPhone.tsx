import { Phone } from "lucide-react";
import { contact, telHref } from "@/data/site";
import { cn } from "@/lib/cn";

export function HelpPhone({ className }: { className?: string }) {
  return (
    <a href={telHref(contact.helpPhone)} className={cn("group inline-flex items-center gap-3 rounded-xl", className)}>
      <span className="flex size-10 items-center justify-center rounded-full bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white">
        <Phone size={17} strokeWidth={2} aria-hidden />
      </span>
      <span className="leading-tight">
        <span className="block text-xs text-muted">24/7 support</span>
        <span className="block text-sm font-semibold text-ink">{contact.helpPhone}</span>
      </span>
    </a>
  );
}
