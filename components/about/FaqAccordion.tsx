"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

export type FaqItem = { question: string; answer: string };

/** Single-open accordion; the first item starts open. */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const id = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, index) => {
        const expanded = open === index;
        const buttonId = `${id}-q${index}`;
        const panelId = `${id}-a${index}`;
        return (
          <li
            key={item.question}
            className={cn(
              "rounded-2xl border transition-[border-color,background-color] duration-300",
              expanded ? "border-transparent bg-surface" : "border-line bg-white hover:border-ink/25",
            )}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
                className="flex w-full items-center justify-between gap-6 rounded-2xl px-5 py-5 text-left text-base leading-snug font-semibold text-ink sm:px-6 lg:text-[17px]"
              >
                {item.question}
                <span
                  aria-hidden
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full transition-[rotate,background-color,color] duration-500 ease-out-expo",
                    expanded ? "rotate-45 bg-ink text-white" : "bg-surface text-ink",
                  )}
                >
                  <Plus size={16} strokeWidth={2} />
                </span>
              </button>
            </h3>
            {/* Always rendered so it can animate; `inert` keeps the closed answer out of tab order and the a11y tree. */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!expanded}
              className={cn(
                "grid transition-[grid-template-rows,opacity,margin] duration-500 ease-out-expo",
                expanded ? "-mt-1 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="max-w-[720px] px-5 pb-6 text-[15px] leading-relaxed text-body sm:px-6">
                  {item.answer}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
