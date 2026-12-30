import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { FacebookIcon, InstagramIcon, XLogoIcon, YoutubeIcon } from "@/components/icons";
import { companyLinks, contact, fleetLinks, socialLinks, telHref } from "@/data/site";
import { Logo } from "./Logo";

const socialIcons = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  x: XLogoIcon,
  youtube: YoutubeIcon,
};

function LinkColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-[15px] font-semibold text-white">{title}</h2>
      <ul className="mt-5 flex flex-col gap-3 text-[15px]">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="rounded-sm transition-colors hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const reach = [
    { icon: MapPin, text: contact.address },
    { icon: Phone, text: contact.phone, href: telHref(contact.phone) },
    { icon: Mail, text: contact.email, href: `mailto:${contact.email}` },
    { icon: Clock, text: contact.openingHours },
  ];

  return (
    <footer className="bg-ink text-white/65">
      <Container className="pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-12 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.2fr] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <Logo variant="light" />
            <p className="mt-5 max-w-[320px] text-[15px] leading-relaxed">
              Premium car rental in North Carolina. Hand-picked cars, honest prices and a local team that picks up
              the phone, day or night.
            </p>
            <ul className="mt-7 flex gap-4">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="block rounded-full text-white/55 transition-colors hover:text-white"
                    >
                      <Icon size={26} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <LinkColumn title="Company" links={companyLinks} />
          <LinkColumn title="Fleet" links={fleetLinks} />
          <div className="col-span-2 sm:col-span-1">
            <h2 className="text-[15px] font-semibold text-white">Get in touch</h2>
            <ul className="mt-5 flex flex-col gap-3.5 text-[15px]">
              {reach.map(({ icon: Icon, text, href }) => (
                <li key={text} className="flex items-start gap-3">
                  <Icon size={18} strokeWidth={1.75} aria-hidden className="mt-0.5 shrink-0 text-white/45" />
                  {href ? (
                    <a href={href} className="rounded-sm transition-colors hover:text-white">
                      {text}
                    </a>
                  ) : (
                    <span>{text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-6 sm:mt-14 sm:pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-sm">© Car Rental. All rights reserved.</p>
          <StoreBadges className="gap-3 [&_img]:h-10 [&_img]:w-[142px]" />
        </div>
      </Container>
    </footer>
  );
}
