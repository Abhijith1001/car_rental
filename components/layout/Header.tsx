import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { btn, button } from "@/lib/styles";
import { cn } from "@/lib/cn";
import { DesktopNav, MobileNav } from "./HeaderNav";
import { HelpPhone } from "./HelpPhone";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="site-header sticky top-0 z-30 bg-white">
      <Container className="grid h-[72px] grid-cols-[1fr_auto] items-center gap-6 lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
        <Logo className="justify-self-start" />
        <DesktopNav />
        <div className="hidden items-center gap-6 justify-self-end lg:flex">
          <HelpPhone className="hidden xl:inline-flex" />
          <Link href="/vehicles" className={button("primary", "sm")}>
            Book a car
          </Link>
        </div>
        <MobileNav>
          <HelpPhone />
          <Link href="/vehicles" className={cn(btn.primary, "mt-5 w-full")}>
            Book a car
          </Link>
        </MobileNav>
      </Container>
    </header>
  );
}
