import Image from "next/image";
import { storeLinks } from "@/data/site";
import { cn } from "@/lib/cn";

export function StoreBadges({
  variant = "black",
  className,
}: {
  variant?: "black" | "white";
  className?: string;
}) {
  const badges = [
    { href: storeLinks.appStore, src: `/badges/app-store-${variant}.svg`, label: "Download on the App Store" },
    { href: storeLinks.googlePlay, src: `/badges/google-play-${variant}.svg`, label: "Get it on Google Play" },
  ];
  return (
    <ul className={cn("flex flex-wrap", className)}>
      {badges.map((badge) => (
        <li key={badge.src}>
          <a
            href={badge.href}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-lg transition-opacity hover:opacity-80"
          >
            <Image src={badge.src} alt={badge.label} width={170} height={48} className="h-12 w-[170px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
