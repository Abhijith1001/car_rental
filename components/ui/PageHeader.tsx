import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Container } from "./Container";

/** Light band at the top of inner pages: breadcrumb, title and intro. */
export function PageHeader({
  title,
  description,
  crumbs,
  children,
}: {
  title: string;
  description?: ReactNode;
  crumbs: { href?: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="pt-3 lg:pt-4">
      <Container>
        <div className="relative overflow-hidden rounded-[24px] bg-surface px-5 py-9 sm:rounded-[28px] sm:px-10 sm:py-12 lg:px-14 lg:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(43,89,255,0.14),transparent)]"
          />
          <nav aria-label="Breadcrumb" className="relative animate-fade-up">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
              {crumbs.map((crumb, index) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  {index > 0 && <ChevronRight size={14} aria-hidden />}
                  {crumb.href ? (
                    <Link href={crumb.href} className="rounded-sm transition-colors hover:text-ink">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-medium text-ink">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="text-h1 relative mt-3 max-w-[760px] animate-fade-up [animation-delay:80ms] sm:mt-4">{title}</h1>
          {description && (
            <p className="relative mt-3 max-w-[620px] animate-fade-up text-[15px] leading-relaxed text-pretty text-body [animation-delay:160ms] sm:mt-4 sm:text-[17px]">
              {description}
            </p>
          )}
          {children}
        </div>
      </Container>
    </section>
  );
}
