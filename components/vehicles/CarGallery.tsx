"use client";

import { useState } from "react";
import { ImageOrPlaceholder } from "@/components/ui/ImageOrPlaceholder";
import { cn } from "@/lib/cn";

export type GalleryImage = { src: string; alt: string; exists: boolean };

/** Large photo with a row of thumbnails; the first image is the car itself. */
export function CarGallery({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState(0);
  const shown = images[active] ?? images[0];

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-surface">
        <ImageOrPlaceholder
          key={shown.src}
          src={shown.src}
          alt={shown.alt}
          exists={shown.exists}
          fill
          preload={active === 0}
          sizes="(min-width: 1280px) 820px, (min-width: 1024px) 60vw, 92vw"
          className="animate-fade-in object-cover"
        />
        <span className="absolute right-4 bottom-4 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-white tabular-nums backdrop-blur-sm">
          {active + 1} / {images.length}
        </span>
      </div>
      <ul className="mt-3 grid grid-cols-4 gap-3" aria-label="Photos">
        {images.map((image, index) => {
          const pressed = active === index;
          return (
            <li key={image.src}>
              <button
                type="button"
                aria-pressed={pressed}
                aria-label={`Show photo ${index + 1}: ${image.alt}`}
                onClick={() => setActive(index)}
                className={cn(
                  "relative block aspect-[4/3] w-full overflow-hidden rounded-2xl transition-[opacity,box-shadow] duration-300",
                  pressed ? "ring-2 ring-primary ring-offset-2" : "opacity-70 hover:opacity-100",
                )}
              >
                <ImageOrPlaceholder src={image.src} alt="" exists={image.exists} fill sizes="200px" className="object-cover" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
