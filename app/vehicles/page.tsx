import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHeader } from "@/components/ui/PageHeader";
import { VehicleBrowser, VehicleBrowserFallback, type FleetItem } from "@/components/vehicles/VehicleBrowser";
import { cars } from "@/data/cars";
import { imageExists } from "@/lib/images";

export const metadata: Metadata = {
  title: "Vehicles",
  description: "Browse premium sedans, SUVs, sports cars and vans. Insurance, roadside assistance and free cancellation included.",
};

export default function VehiclesPage() {
  const items: FleetItem[] = cars.map((car) => ({ ...car, exists: imageExists(car.image) }));

  return (
    <>
      <PageHeader
        title="Find your perfect car"
        description="Every rental includes comprehensive insurance, 24/7 roadside assistance and free cancellation up to 24 hours before pick-up."
        crumbs={[{ href: "/", label: "Home" }, { label: "Vehicles" }]}
      >
        <div className="h-4 sm:h-8 lg:h-10" />
      </PageHeader>
      <section className="pb-16 lg:pb-24">
        <Container>
          <Suspense fallback={<VehicleBrowserFallback items={items} />}>
            <VehicleBrowser items={items} />
          </Suspense>
        </Container>
      </section>
      <CtaBand title="Not sure which car to choose?" text="Our team knows every car in the fleet. Call us and we'll match you with the right one for your trip." />
    </>
  );
}
