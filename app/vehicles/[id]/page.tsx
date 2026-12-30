import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowRight,
  Briefcase,
  Check,
  ChevronRight,
  Cog,
  DoorOpen,
  Fuel,
  Gauge,
  MapPin,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { CarCard } from "@/components/ui/CarCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookingPanel, BookingPanelFallback } from "@/components/vehicles/BookingPanel";
import { CarGallery } from "@/components/vehicles/CarGallery";
import { MobileBookingBar } from "@/components/vehicles/MobileBookingBar";
import { carGallery, carName, cars, getCar, included, policies } from "@/data/cars";
import { imageExists } from "@/lib/images";
import { cn } from "@/lib/cn";
import { btn, btnArrow, mobileRail, mobileRailItem } from "@/lib/styles";

// The whole page depends on the car id, so it can't share one App Shell across
// links. Every id is prerendered below; navigations wait for that page.
export const instant = false;

export function generateStaticParams() {
  return cars.map((car) => ({ id: String(car.id) }));
}

export async function generateMetadata({ params }: PageProps<"/vehicles/[id]">): Promise<Metadata> {
  const { id } = await params;
  const car = getCar(id);
  if (!car) return { title: "Car not found" };
  return {
    title: carName(car),
    description: `Rent the ${carName(car)} from $${car.price} per day. Insurance, roadside assistance and free cancellation included.`,
  };
}

export default async function CarDetailsPage({ params }: PageProps<"/vehicles/[id]">) {
  const { id } = await params;
  const car = getCar(id);
  if (!car) notFound();

  const name = carName(car);
  const exists = imageExists(car.image);
  const images = [
    { src: car.image, alt: name, exists },
    ...carGallery.map((image) => ({ ...image, exists: imageExists(image.src) })),
  ];
  const specs = [
    { icon: Users, label: "Seats", value: String(car.seats) },
    { icon: Cog, label: "Gearbox", value: car.gearbox },
    { icon: Fuel, label: "Fuel", value: car.fuel },
    { icon: DoorOpen, label: "Doors", value: String(car.doors) },
    { icon: Briefcase, label: "Luggage", value: `${car.bags} ${car.bags === 1 ? "bag" : "bags"}` },
    { icon: Gauge, label: "Power", value: car.power },
  ];
  const similar = [
    ...cars.filter((other) => other.id !== car.id && other.type === car.type),
    ...cars.filter((other) => other.type !== car.type),
  ].slice(0, 3);

  return (
    <>
      <section className="pt-4 pb-14 sm:pt-6 sm:pb-16 lg:pt-10 lg:pb-24">
        <Container>
          <nav aria-label="Breadcrumb" className="animate-fade-up">
            <ol className="flex items-center gap-1.5 text-sm text-muted">
              <li>
                <Link href="/" className="rounded-sm hover:text-ink">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight size={14} aria-hidden />
                <Link href="/vehicles" className="rounded-sm hover:text-ink">
                  Vehicles
                </Link>
              </li>
              <li className="flex min-w-0 items-center gap-1.5">
                <ChevronRight size={14} aria-hidden className="shrink-0" />
                <span aria-current="page" className="truncate font-medium text-ink">
                  {name}
                </span>
              </li>
            </ol>
          </nav>

          <div className="mt-4 flex animate-fade-up flex-col gap-3 [animation-delay:80ms] sm:mt-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
              <span className="rounded-full bg-primary-soft px-3 py-1 font-semibold text-primary">{car.type}</span>
              <span className="inline-flex items-center gap-1 text-body">
                <Star size={15} strokeWidth={0} fill="currentColor" aria-hidden className="text-star" />
                <span className="font-semibold text-ink">{car.rating.toFixed(1)}</span>
                <span>· {car.trips} trips</span>
              </span>
              <span className="inline-flex items-center gap-1 text-body">
                <MapPin size={15} aria-hidden />
                Cary &amp; Raleigh-Durham, NC
              </span>
            </div>
            <h1 className="text-h1">{name}</h1>
          </div>

          <div className="mt-6 grid gap-10 sm:mt-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-12 xl:gap-16">
            <div className="min-w-0 animate-fade-up [animation-delay:160ms]">
              <CarGallery images={images} />

              <div className="mt-10 sm:mt-12">
                <h2 className="text-2xl font-semibold tracking-[-0.02em]">Overview</h2>
                <p className="mt-3 max-w-[720px] text-[15px] leading-relaxed text-body sm:mt-4 sm:text-[17px]">{car.description}</p>
                <ul className="mt-6 grid grid-cols-3 gap-2 sm:mt-8 sm:gap-3">
                  {specs.map(({ icon: Icon, label, value }) => (
                    <li key={label} className="flex flex-col gap-2 rounded-2xl border border-line p-3 sm:flex-row sm:items-center sm:gap-3.5 sm:p-4">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface text-ink sm:size-11">
                        <Icon size={20} strokeWidth={1.75} aria-hidden />
                      </span>
                      <span className="leading-tight">
                        <span className="block text-xs text-muted">{label}</span>
                        <span className="mt-0.5 block text-sm font-semibold text-ink sm:text-[15px]">{value}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 grid gap-8 border-t border-line pt-10 sm:mt-12 sm:gap-10 sm:pt-12 md:grid-cols-2">
                <div>
                  <h2 className="text-xl font-semibold tracking-[-0.02em]">Features</h2>
                  <ul className="mt-5 flex flex-col gap-3">
                    {car.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-[15px] text-body">
                        <Check size={18} aria-hidden className="mt-0.5 shrink-0 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="text-xl font-semibold tracking-[-0.02em]">Included in every rental</h2>
                  <ul className="mt-5 flex flex-col gap-3">
                    {included.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[15px] text-body">
                        <ShieldCheck size={18} aria-hidden className="mt-0.5 shrink-0 text-success" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-12 border-t border-line pt-12">
                <h2 className="text-xl font-semibold tracking-[-0.02em]">Rental policies</h2>
                <dl className="mt-5 grid gap-3 sm:grid-cols-3">
                  {policies.map((policy) => (
                    <div key={policy.title} className="rounded-2xl bg-surface p-5">
                      <dt className="text-[15px] font-semibold text-ink">{policy.title}</dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-body">{policy.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <aside id="booking" aria-label="Booking" className="scroll-mt-24 animate-fade-up [animation-delay:240ms] lg:sticky lg:top-24 lg:self-start">
              <Suspense fallback={<BookingPanelFallback car={car} exists={exists} />}>
                <BookingPanel car={car} exists={exists} />
              </Suspense>
            </aside>
          </div>
        </Container>
        <MobileBookingBar price={car.price} rating={car.rating} trips={car.trips} />
      </section>

      <section aria-labelledby="similar-title" className="section-y bg-surface">
        <Container>
          <SectionHeading
            id="similar-title"
            eyebrow="Keep exploring"
            title="You might also like"
            action={
              <Link href="/vehicles" className={btn.outline}>
                View all cars
                <ArrowRight size={17} aria-hidden className={btnArrow} />
              </Link>
            }
          />
          <div className={cn(mobileRail, "mt-8 md:grid-cols-2 lg:mt-10 xl:grid-cols-3")}>
            {similar.map((other, index) => (
              <CarCard key={other.id} car={other} exists={imageExists(other.image)} revealIndex={index} className={mobileRailItem} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
