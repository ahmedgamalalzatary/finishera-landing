import { notFound } from "next/navigation";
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
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const other = lang === "ar" ? "en" : "ar";

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-ink px-5 py-3 text-gypsum focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t.skip}
      </a>
      <SiteNav t={t.nav} switchHref={`/${other}`} switchLang={other} />
      <main id="main">
        <Hero t={t.hero} />
        <Marquee t={t.marquee} />
        <About t={t.about} />
        <Services t={t.services} />
        <BeforeAfter t={t.beforeAfter} />
        <Work t={t.work} levels={t.quote.levels} />
        <Process t={t.process} />
        <QuoteForm t={t.quote} lang={lang} />
      </main>
      <SiteFooter t={t.footer} />
      <Motion />
    </>
  );
}
