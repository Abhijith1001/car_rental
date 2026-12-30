import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { contact, telHref } from "@/data/site";
import { cn } from "@/lib/cn";
import { btn, btnArrow } from "@/lib/styles";
import { photos } from "@/lib/unsplash";
import { Container } from "./Container";
import { Img } from "./Img";

export function CtaBand({
  title = "Ready for your next road trip?",
  text = "Reserve in two minutes and pay at pick-up. Free cancellation up to 24 hours before your trip.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="pb-14 sm:pb-16 lg:pb-24">
      <Container>
        <div data-reveal="zoom" className="relative isolate overflow-hidden rounded-[28px] bg-ink">
          <Img
            src={photos.cta}
            alt=""
            fill
            sizes="(min-width: 1440px) 1296px, 100vw"
            className="-z-10 object-cover object-[50%_60%]"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(11,18,32,0.9)_0%,rgba(11,18,32,0.7)_45%,rgba(11,18,32,0.2)_100%)]" />
          <div className="max-w-[620px] px-5 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-20">
            <h2 id="cta-title" className="text-h2 text-white">
              {title}
            </h2>
            <p className="mt-3 max-w-[480px] text-[15px] leading-relaxed text-white/75 sm:mt-4 sm:text-[17px]">{text}</p>
            <div className="mt-6 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
              <Link href="/vehicles" className={btn.light}>
                Find your car
                <ArrowRight size={17} aria-hidden className={btnArrow} />
              </Link>
              <a href={telHref(contact.helpPhone)} className={cn(btn.ghostLight)}>
                <Phone size={16} aria-hidden />
                {contact.helpPhone}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
