import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, CalendarSync, CarFront, Check, ChevronRight, Headset, Route } from "lucide-react";
import { FaqAccordion } from "@/components/about/FaqAccordion";
import { VideoModal } from "@/components/about/VideoModal";
import { CountUp } from "@/components/motion/CountUp";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { Img } from "@/components/ui/Img";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Testimonials } from "@/components/ui/Testimonials";
import { faqs, stats } from "@/data/content";
import { imageExists } from "@/lib/images";
import { btn, btnArrow } from "@/lib/styles";
import { photos } from "@/lib/unsplash";

export const metadata: Metadata = {
  title: "About us",
  description: "Since 1999 we've made premium car rental simple: hand-picked cars, honest prices and a local team that's there 24/7.",
};

const VIDEO_SRC = "/videos/about.mp4";

const values = [
  {
    icon: CarFront,
    title: "A fleet for every trip",
    text: "From efficient hybrids to the Mercedes-Maybach S 580, choose from more than 540 cars across 20 premium brands.",
  },
  {
    icon: Headset,
    title: "Support that answers",
    text: "A real person picks up in under a minute, 24 hours a day. No call centres, no scripts.",
  },
  {
    icon: Route,
    title: "Freedom to explore",
    text: "Unlimited mileage on every rental and no fees for crossing state lines. Go where the road takes you.",
  },
  {
    icon: CalendarSync,
    title: "Flexible by design",
    text: "Change dates, swap cars or extend your trip in a couple of taps, with free cancellation up to 24 hours ahead.",
  },
];

const highlights = [
  "Hand-picked, low-mileage cars under three years old",
  "Every car cleaned and inspected between rentals",
  "A local team available 24/7 by phone or chat",
  "Pick up at our office, the airport or your door",
];

export default function AboutPage() {
  return (
    <>
      {/* Intro */}
      <section className="pt-6 pb-14 sm:pt-8 sm:pb-16 lg:pt-14 lg:pb-24">
        <Container className="grid items-center gap-10 sm:gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <nav aria-label="Breadcrumb" className="animate-fade-up">
              <ol className="flex items-center gap-1.5 text-sm text-muted">
                <li>
                  <Link href="/" className="rounded-sm hover:text-ink">
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight size={14} aria-hidden />
                  <span aria-current="page" className="font-medium text-ink">
                    About us
                  </span>
                </li>
              </ol>
            </nav>
            <h1 className="text-h1 mt-5 animate-fade-up [animation-delay:80ms]">We make premium car rental simple</h1>
            <p className="mt-5 max-w-[540px] animate-fade-up text-[17px] leading-relaxed text-body [animation-delay:160ms]">
              For more than 25 years we&apos;ve helped travellers, families and businesses across North Carolina get on
              the road in cars they love, with honest prices and service that feels personal.
            </p>
            <div className="mt-8 flex animate-fade-up flex-wrap gap-3 [animation-delay:240ms]">
              <Link href="/vehicles" className={btn.primary}>
                Browse the fleet
                <ArrowRight size={17} aria-hidden className={btnArrow} />
              </Link>
              <Link href="/contact" className={btn.outline}>
                Contact us
              </Link>
            </div>
          </div>

          <div className="relative animate-fade-up [animation-delay:200ms]">
            <div className="group relative overflow-hidden rounded-[28px] bg-ink">
              <Img
                src={photos.aboutVideo}
                alt="Car driving along a winding mountain road at sunset"
                width={720}
                height={540}
                preload
                sizes="(min-width: 1024px) 680px, 92vw"
                className="aspect-[4/3] h-auto w-full object-cover opacity-90 transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
              <VideoModal src={VIDEO_SRC} exists={imageExists(VIDEO_SRC)} />
              <p className="absolute bottom-5 left-5 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white backdrop-blur-md">
                Watch our story
              </p>
            </div>
            <div className="absolute -bottom-6 left-6 hidden rounded-2xl bg-white p-5 shadow-float sm:block lg:-left-8">
              <p className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink">1999</p>
              <p className="mt-1 text-sm text-muted">Family-run since day one</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section aria-label="Car Rental in numbers" className="pb-14 sm:pb-16 lg:pb-24">
        <Container>
          <ul className="grid grid-cols-2 overflow-hidden rounded-[24px] border border-line lg:grid-cols-4">
            {stats.map(({ value, label }, index) => (
              <li
                key={label}
                data-reveal
                style={{ "--reveal-i": index } as CSSProperties}
                className="border-line p-5 text-center max-lg:nth-[-n+2]:border-b max-lg:odd:border-r sm:p-6 lg:p-10 lg:not-last:border-r"
              >
                <p className="font-display text-[32px] font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
                  <CountUp value={value} />
                </p>
                <p className="mt-2 text-sm text-muted lg:text-[15px]">{label}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="section-y bg-surface">
        <Container>
          <SectionHeading
            id="values-title"
            eyebrow="What we stand for"
            title="Where every drive feels extraordinary"
            description="Four promises guide everything we do, from the cars we buy to the way we answer the phone."
            align="center"
          />
          <ul className="mt-8 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:mt-14 lg:grid-cols-4 lg:gap-6">
            {values.map(({ icon: Icon, title, text }, index) => (
              <li
                key={title}
                data-reveal
                style={{ "--reveal-i": index } as CSSProperties}
                className="flex gap-4 rounded-[20px] border border-line bg-white p-5 shadow-card transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift sm:block sm:rounded-[22px] sm:p-7"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary sm:size-12">
                  <Icon size={22} strokeWidth={1.75} aria-hidden />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink sm:mt-5 sm:text-lg">{title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-body sm:mt-2">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Story */}
      <section aria-labelledby="story-title" className="section-y">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="lg:order-2" data-reveal="right">
            <Img
              src={photos.aboutMemories}
              alt="Couple smiling in the front seats of a car"
              width={620}
              height={560}
              sizes="(min-width: 1024px) 620px, 92vw"
              className="aspect-[16/10] h-auto w-full rounded-[24px] object-cover sm:aspect-[4/3] sm:rounded-[28px] lg:aspect-[31/28]"
            />
          </div>
          <div>
            <SectionHeading
              id="story-title"
              eyebrow="Our story"
              title="Unforgettable memories start on the road"
              description="Car Rental began in 1999 with three cars and a simple promise: treat every customer like a neighbour. Today we look after more than 540 cars and 20,000 drivers a year, and that promise hasn't changed."
            />
            <ul className="mt-8 flex flex-col gap-4">
              {highlights.map((item, index) => (
                <li
                  key={item}
                  data-reveal
                  style={{ "--reveal-i": index } as CSSProperties}
                  className="flex items-start gap-3 text-[15px] leading-relaxed text-ink"
                >
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                    <Check size={14} strokeWidth={2.5} aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <div className="bg-surface">
        <Testimonials />
      </div>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-title" className="section-y scroll-mt-6">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="faq-title"
              eyebrow="FAQ"
              title="Questions? We've got answers"
              description="Everything you need to know about booking, paying and picking up your car."
            />
            <p data-reveal className="mt-6 text-[15px] text-body">
              Still need help?{" "}
              <Link href="/contact" className="font-semibold text-primary underline-offset-4 hover:underline">
                Contact our team
              </Link>
            </p>
          </div>
          <div data-reveal style={{ "--reveal-i": 1 } as CSSProperties}>
            <FaqAccordion items={faqs} />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
