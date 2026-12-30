import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function PageTitle({ title }: { title: string }) {
  return (
    <section className="pt-10 pb-8 text-center lg:pt-[60px] lg:pb-[68px]">
      <Container>
        <h1 className="text-h2 animate-fade-up lg:leading-[1.5]">{title}</h1>
        <nav aria-label="Breadcrumb" className="mt-2.5 animate-fade-up text-lg leading-[1.5] [animation-delay:120ms]">
          <ol className="inline-flex items-center gap-1.5">
            <li>
              <Link href="/" className="rounded-sm text-black/40 transition-colors hover:text-primary">
                Home
              </Link>
            </li>
            <li aria-hidden className="text-black/40">
              /
            </li>
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
      </Container>
    </section>
  );
}
