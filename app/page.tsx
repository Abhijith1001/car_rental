import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CalendarDays,
  CarFront,
  Headset,
  KeyRound,
  Receipt,
  Search,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { CountUp } from "@/components/motion/CountUp";
import { BrandLogos } from "@/components/ui/BrandLogos";
import { CarCard } from "@/components/ui/CarCard";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { Img } from "@/components/ui/Img";
import { SearchBar } from "@/components/ui/SearchBar";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Testimonials } from "@/components/ui/Testimonials";
import { getCar, type Car } from "@/data/cars";
import { cn } from "@/lib/cn";
import { stats } from "@/data/content";
import { imageExists } from "@/lib/images";
import { btn, btnArrow, button, mobileRail, mobileRailItem } from "@/lib/styles";
import { photos } from "@/lib/unsplash";

const trust = [
  { icon: ShieldCheck, label: "Fully insured" },
  { icon: Receipt, label: "No hidden fees" },
  { icon: CalendarCheck, label: "Free cancellation" },
  { icon: Headset, label: "24/7 support" },
];

const popularIds = [1, 4, 8, 9, 5, 2];

/** Hero buttons: compact on phones, full size from the small breakpoint up. */
const heroButton = "sm:h-12 sm:px-6 sm:text-[15px]";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Fully insured",
    text: "Comprehensive cover and 24/7 roadside assistance come with every rental.",
  },
  {
    icon: Receipt,
    title: "No hidden fees",
    text: "The price you see is the price you pay. Taxes included, no counter surprises.",
  },
  {
    icon: CalendarDays,
    title: "Free cancellation",
    text: "Plans change. Cancel for free up to 24 hours before pick-up.",
  },
  {
    icon: Truck,
    title: "Delivered to your door",
    text: "We bring the car to your home, hotel or the airport terminal.",
  },
];

const steps = [
  {
    icon: Search,
    title: "Choose location and dates",
    text: "Tell us where and when. We show every car available for your trip, with the full price up front.",
  },
  {
    icon: CarFront,
    title: "Pick your car and reserve",
    text: "Compare models, add extras like a child seat, and reserve in about two minutes. No payment until pick-up.",
  },
  {
    icon: KeyRound,
    title: "Collect the keys and drive",
    text: "Pick up at our office or the airport, or have the car delivered. Return it to any of our locations.",
  },
];

export default function Home() {
  const popular = popularIds.map((id) => getCar(id)).filter((car): car is Car => Boolean(car));

  return (
    <>
      {/* Hero */}
      <section className="pt-3 lg:pt-4">
        <Container>
          <div className="relative isolate overflow-hidden rounded-[28px] bg-ink">
            <Img
              src={photos.hero}
              alt="Black Mercedes-AMG GT parked by the harbour at dusk"
              fill
              preload
              sizes="(min-width: 1440px) 1296px, 100vw"
              className="-z-10 animate-hero-zoom object-cover object-[62%_60%]"
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,12,24,0.62)_0%,rgba(8,12,24,0.8)_100%)] md:bg-[linear-gradient(90deg,rgba(8,12,24,0.9)_0%,rgba(8,12,24,0.55)_45%,rgba(8,12,24,0)_100%)]"
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-ink/70 to-transparent" />

            <div className="max-w-[700px] px-5 pt-7 pb-24 sm:px-10 sm:pt-12 sm:pb-32 lg:px-16 lg:pt-16 lg:pb-28">
              <p className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/15 bg-white/10 py-1.5 pr-3.5 pl-1.5 text-[13px] text-white/90 backdrop-blur-sm sm:pr-4 sm:pl-2 sm:text-sm">
                <span className="flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-ink">
                  <Star size={12} strokeWidth={0} fill="currentColor" aria-hidden className="text-star" />
                  4.9
                </span>
                Loved by 20,000+ drivers
              </p>
              <h1 className="text-display mt-5 animate-fade-up text-white [animation-delay:80ms] sm:mt-6">
                Premium cars for every journey
              </h1>
              <p className="mt-3 max-w-[540px] animate-fade-up text-[15px] leading-relaxed text-white/75 [animation-delay:160ms] sm:mt-5 sm:text-[17px] lg:text-lg">
                Hand-picked Mercedes, Porsche and Toyota models, delivered clean and fully insured.
                <span className="hidden sm:inline"> Book in two minutes and cancel free up to 24 hours before pick-up.</span>
              </p>
              <div className="mt-6 flex animate-fade-up flex-wrap gap-2.5 [animation-delay:240ms] sm:mt-8 sm:gap-3">
                <Link href="/vehicles" className={cn(button("primary", "sm"), heroButton)}>
                  Browse the fleet
                  <ArrowRight size={17} aria-hidden className={btnArrow} />
                </Link>
                <Link href="#how-it-works" className={cn(button("ghostLight", "sm"), heroButton, "max-sm:hidden")}>
                  How it works
                </Link>
              </div>
            </div>
          </div>

          <div className="relative z-10 -mt-16 animate-fade-up px-2.5 [animation-delay:320ms] sm:-mt-20 sm:px-6 lg:-mt-16 lg:px-10">
            <SearchBar variant="hero" />
          </div>

          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 px-1 text-[13px] font-medium text-body sm:mt-8 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-10 sm:px-0 sm:text-sm">
            {trust.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-2">
                <Icon size={18} strokeWidth={1.75} aria-hidden className="text-primary" />
                {label}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <BrandLogos />

      {/* Popular cars */}
      <section aria-labelledby="popular-title" className="section-y">
        <Container>
          <SectionHeading
            id="popular-title"
            eyebrow="Our fleet"
            title="Popular cars this week"
            description="Every car is under three years old, professionally cleaned between rentals and ready when you are."
            action={
              <Link href="/vehicles" className={btn.outline}>
                View all cars
                <ArrowRight size={17} aria-hidden className={btnArrow} />
              </Link>
            }
          />
          <div className={cn(mobileRail, "mt-8 md:grid-cols-2 lg:mt-12 xl:grid-cols-3")}>
            {popular.map((car, index) => (
              <CarCard key={car.id} car={car} exists={imageExists(car.image)} revealIndex={index % 3} className={mobileRailItem} />
            ))}
          </div>
        </Container>
      </section>

      {/* Why us */}
      <section aria-labelledby="why-title" className="section-y pt-0 lg:pt-0">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal="left" className="relative">
            <Img
              src={photos.homeInfo}
              alt="Driver's hands on the steering wheel on an open road"
              width={620}
              height={640}
              sizes="(min-width: 1024px) 620px, 92vw"
              className="aspect-[16/10] h-auto w-full rounded-[24px] object-cover sm:aspect-[4/3] sm:rounded-[28px] lg:aspect-[31/32]"
            />
            <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-4 shadow-float backdrop-blur-sm sm:bottom-8 sm:left-8 sm:p-4 sm:pr-5">
              <span className="flex size-11 items-center justify-center rounded-xl bg-success-soft text-success">
                <BadgeCheck size={22} strokeWidth={1.75} aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block text-[15px] font-semibold text-ink">Free cancellation</span>
                <span className="block text-sm text-muted">Up to 24h before pick-up</span>
              </span>
            </div>
          </div>

          <div>
            <SectionHeading
              id="why-title"
              eyebrow="Why Car Rental"
              title="Rent with complete peace of mind"
              description="We've spent 25 years making car rental simple. Transparent prices, immaculate cars and people who answer the phone."
            />
            <ul className="mt-8 grid gap-x-8 gap-y-6 sm:mt-10 sm:grid-cols-2 sm:gap-y-8">
              {reasons.map(({ icon: Icon, title, text }, index) => (
                <li key={title} data-reveal style={{ "--reveal-i": index } as CSSProperties} className="flex gap-4 sm:block">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary sm:size-12">
                    <Icon size={22} strokeWidth={1.75} aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-ink sm:mt-4 sm:text-lg">{title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-body sm:mt-1.5">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section id="how-it-works" aria-labelledby="how-title" className="section-y scroll-mt-6 bg-surface">
        <Container>
          <SectionHeading
            id="how-title"
            eyebrow="How it works"
            title="On the road in three easy steps"
            description="No queues, no paperwork marathons. Most customers book in under two minutes."
            align="center"
          />
          <ol className="relative mt-8 grid gap-3 sm:mt-12 md:grid-cols-3 md:gap-5 lg:mt-14 lg:gap-6">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <li
                key={title}
                data-reveal
                style={{ "--reveal-i": index } as CSSProperties}
                className="relative flex items-start gap-4 rounded-[20px] border border-line bg-white p-5 shadow-card md:block md:rounded-[22px] md:p-7 md:text-center lg:p-8"
              >
                <span className="relative flex size-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-white md:mx-auto md:size-14">
                  <Icon size={24} strokeWidth={1.75} aria-hidden />
                  <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white ring-4 ring-white">
                    {index + 1}
                  </span>
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink md:mt-6 md:text-lg">{title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-body md:mt-2">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div data-reveal className="mt-8 flex justify-center sm:mt-10">
            <Link href="/vehicles" className={btn.dark}>
              Start your booking
              <ArrowRight size={17} aria-hidden className={btnArrow} />
            </Link>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section aria-labelledby="facts-title" className="section-y">
        <Container>
          <div className="bg-ink-glow grid gap-8 overflow-hidden rounded-[24px] px-5 py-10 sm:rounded-[28px] sm:px-10 sm:py-12 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-16 lg:px-16 lg:py-16">
            <div data-reveal>
              <p className="eyebrow text-white/60">Facts in numbers</p>
              <h2 id="facts-title" className="text-h2 mt-3 text-white">
                Trusted on the road since 1999
              </h2>
              <p className="mt-4 max-w-[440px] text-[17px] leading-relaxed text-white/65">
                From airport runs to cross-country adventures, thousands of drivers choose us every month.
              </p>
            </div>
            <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10">
              {stats.map(({ value, label }, index) => (
                <li
                  key={label}
                  data-reveal="zoom"
                  style={{ "--reveal-i": index } as CSSProperties}
                  className="bg-ink/60 p-5 backdrop-blur-sm sm:p-6 lg:p-8"
                >
                  <p className="font-display text-[32px] font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                    <CountUp value={value} />
                  </p>
                  <p className="mt-2 text-sm text-white/60 lg:text-[15px]">{label}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <Testimonials />
      <CtaBand />
    </>
  );
}
