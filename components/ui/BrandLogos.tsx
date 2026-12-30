import type { CSSProperties } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";

const brands = [
  { name: "Mercedes-Benz", src: "/brands/mercedes.svg", width: 40, height: 40 },
  { name: "Toyota", src: "/brands/toyota.svg", width: 62, height: 41 },
  { name: "BMW", src: "/brands/bmw.svg", width: 42, height: 42 },
  { name: "Audi", src: "/brands/audi.svg", width: 92, height: 30 },
  { name: "Ford", src: "/brands/ford.svg", width: 84, height: 33 },
  { name: "Jeep", src: "/brands/jeep.svg", width: 82, height: 33 },
];

export function BrandLogos() {
  return (
    <section aria-labelledby="brands-title" className="pt-10 pb-0 sm:pt-14 sm:pb-4 lg:pt-20">
      <Container>
        <h2 id="brands-title" className="text-center font-sans text-sm font-medium tracking-normal text-muted">
          Over 540 cars from the brands you love
        </h2>
        <ul className="mt-6 grid grid-cols-3 place-items-center gap-y-6 sm:mt-8 sm:grid-cols-6 sm:gap-y-8">
          {brands.map((brand, index) => (
            <li key={brand.name} data-reveal="fade" style={{ "--reveal-i": index } as CSSProperties}>
              <Image
                src={brand.src}
                alt={brand.name}
                width={brand.width}
                height={brand.height}
                style={{ width: brand.width, height: brand.height }}
                className="opacity-45 grayscale transition-opacity duration-300 hover:opacity-90"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
