import type { CSSProperties } from "react";
import { QuoteIcon } from "@/components/icons";
import { testimonials } from "@/data/content";
import { cn } from "@/lib/cn";
import { mobileRail, mobileRailItem } from "@/lib/styles";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Stars } from "./Stars";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

export function Testimonials() {
  return (
    <section aria-labelledby="reviews-title" className="section-y">
      <Container>
        <SectionHeading
          id="reviews-title"
          eyebrow="Reviews"
          title="Loved by 20,000+ drivers"
          description="Rated 4.9 out of 5 by customers who rented with us for business trips, family holidays and special weekends."
          align="center"
        />
        <ul className={cn(mobileRail, "mt-8 sm:mt-12 md:grid-cols-3 lg:mt-14")}>
          {testimonials.map((review, index) => (
            <li key={review.name} data-reveal style={{ "--reveal-i": index } as CSSProperties} className={mobileRailItem}>
              <figure className="flex h-full flex-col rounded-[22px] border border-line bg-white p-6 shadow-card transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift sm:p-7 lg:p-8">
                <div className="flex items-center justify-between">
                  <Stars />
                  <QuoteIcon className="h-6 w-auto text-primary/20" />
                </div>
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink sm:mt-5 sm:text-[17px]">
                  <p>“{review.quote}”</p>
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                  <span
                    aria-hidden
                    className="flex size-11 items-center justify-center rounded-full bg-primary-soft font-display text-sm font-semibold text-primary"
                  >
                    {initials(review.name)}
                  </span>
                  <span>
                    <span className="block text-[15px] font-semibold text-ink">{review.name}</span>
                    <span className="block text-sm text-muted">{review.detail}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
