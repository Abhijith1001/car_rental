import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollEffects } from "@/components/motion/ScrollEffects";
import "./globals.css";

/** Headings, prices, figures and the wordmark. */
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

/** Body copy, navigation, forms and buttons. */
const inter = Inter({
  variable: "--font-inter-family",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Car Rental",
    template: "%s | Car Rental",
  },
  description: "Experience the road like never before. Rent sedans, SUVs, sports cars and vans.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${inter.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:shadow"
        >
          Skip to content
        </a>
        <Header />
        {/* overflow-x-clip: elements waiting to slide in sit off to the side; clip keeps them from adding sideways scroll. */}
        <main id="main" className="flex-1 overflow-x-clip">
          {children}
        </main>
        <Footer />
        <ScrollEffects />
      </body>
    </html>
  );
}
