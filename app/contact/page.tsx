import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { Img } from "@/components/ui/Img";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { blogPosts } from "@/data/content";
import { contact, telHref } from "@/data/site";
import { cn } from "@/lib/cn";
import { mobileRail, mobileRailItem } from "@/lib/styles";
import { photos } from "@/lib/unsplash";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Questions about a booking or need help choosing a car? Call, email or visit us. We're here 7 days a week.",
};

const blogAlts = {
  blog1: "Sports cars on display in a showroom",
  blog2: "Light blue SUV parked outdoors",
  blog3: "Silver SUV driving through the city",
} as const;

export default function ContactPage() {
  const channels: {
    icon: typeof Phone;
    title: string;
    lines: { text: string; href?: string }[];
  }[] = [
    {
      icon: Phone,
      title: "Call us",
      lines: [
        { text: contact.phone, href: telHref(contact.phone) },
        {
          text: `24/7 help: ${contact.helpPhone}`,
          href: telHref(contact.helpPhone),
        },
      ],
    },
    {
      icon: Mail,
      title: "Email us",
      lines: [{ text: contact.email, href: `mailto:${contact.email}` }],
    },
    { icon: MapPin, title: "Visit us", lines: [{ text: contact.address }] },
    {
      icon: Clock,
      title: "Opening hours",
      lines: [{ text: contact.openingHours }],
    },
  ];

  return (
    <>
      <PageHeader
        title="We're here to help"
        description="Questions about a booking or need help choosing a car? Our local team replies within an hour, seven days a week."
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]}
      />

      <section aria-label="Contact us" className="py-8 sm:py-12 lg:py-16">
        <Container className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-8">
          <div className="animate-fade-up">
            <ContactForm />
          </div>

          <div className="flex animate-fade-up flex-col gap-6 [animation-delay:120ms]">
            <ul className="grid gap-3 sm:grid-cols-2">
              {channels.map(({ icon: Icon, title, lines }, index) => (
                <li
                  key={title}
                  data-reveal
                  style={{ "--reveal-i": index } as CSSProperties}
                  className="flex min-w-0 gap-4 rounded-[20px] border border-line bg-white p-4 shadow-card sm:block sm:p-5"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Icon size={18} strokeWidth={1.75} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-[15px] font-semibold text-ink sm:mt-4">
                      {title}
                    </h2>
                    {lines.map((line) =>
                      line.href ? (
                        <a
                          key={line.text}
                          href={line.href}
                          className="mt-1 block rounded-sm text-sm break-words text-body transition-colors hover:text-primary"
                        >
                          {line.text}
                        </a>
                      ) : (
                        <p key={line.text} className="mt-1 text-sm text-body">
                          {line.text}
                        </p>
                      ),
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <div className="relative min-h-[240px] flex-1 overflow-hidden rounded-[24px]">
              <Img
                src={photos.contact}
                alt="Purple sports car in our showroom"
                fill
                preload
                sizes="(min-width: 1024px) 520px, 92vw"
                className="object-cover"
              />
              <p className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-medium text-ink shadow-card">
                <span className="size-2 rounded-full bg-success" aria-hidden />
                Showroom open daily, 10am – 10pm
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="blog"
        aria-labelledby="blog-title"
        className="section-y scroll-mt-6 bg-surface"
      >
        <Container>
          <SectionHeading
            id="blog-title"
            eyebrow="Travel tips"
            title="Guides for a better road trip"
            description="Practical advice from our team on choosing cars, saving money and finding the best drives nearby."
          />
          <ul
            className={cn(mobileRail, "mt-8 sm:mt-10 md:grid-cols-3 lg:mt-12")}
          >
            {blogPosts.map((post, index) => (
              <li
                key={post.title}
                data-reveal
                style={{ "--reveal-i": index } as CSSProperties}
                className={mobileRailItem}
              >
                <article className="group h-full overflow-hidden rounded-[22px] border border-line bg-white shadow-card transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Img
                      src={photos[post.image]}
                      alt={blogAlts[post.image]}
                      fill
                      sizes="(min-width: 768px) 400px, 92vw"
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-6">
                    <p className="flex items-center gap-2 text-xs font-medium text-muted">
                      <span className="rounded-full bg-primary-soft px-2.5 py-1 font-semibold text-primary">
                        {post.tag}
                      </span>
                      {post.readTime}
                    </p>
                    <h3 className="mt-3 text-lg leading-snug font-semibold text-ink">
                      {post.title}
                    </h3>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
