import { About } from "@/components/About";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Motion } from "@/components/Motion";
import { Process } from "@/components/Process";
import { QuoteForm } from "@/components/QuoteForm";
import { Services } from "@/components/Services";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-ink px-5 py-3 text-gypsum focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteNav />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <BeforeAfter />
        <Work />
        <Process />
        <QuoteForm />
      </main>
      <SiteFooter />
      <Motion />
    </>
  );
}
