import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { btn } from "@/lib/styles";

export default function NotFound() {
  return (
    <section className="pt-16 pb-24 text-center lg:pt-24 lg:pb-32">
      <Container>
        <p className="eyebrow">Error 404</p>
        <h1 className="text-h1 mt-3">Page not found</h1>
        <p className="mx-auto mt-4 max-w-[480px] text-[17px] leading-relaxed text-body">
          We couldn&apos;t find what you were looking for. The car may no longer be available.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/vehicles" className={cn(btn.primary)}>
            Browse vehicles
          </Link>
          <Link href="/" className={btn.outline}>
            Go home
          </Link>
        </div>
      </Container>
    </section>
  );
}
