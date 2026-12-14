"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Dict } from "@/i18n/en";

export function SiteNav({ t, switchHref, switchLang }: { t: Dict["nav"]; switchHref: string; switchLang: string }) {
  const LINKS = [
    { href: "#services", label: t.links.services },
    { href: "#work", label: t.links.work },
    { href: "#process", label: t.links.process },
    { href: "#quote", label: t.links.quote },
  ];

  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  // While the hero's intro plays (white letter plate), the bar stays solid so it stays readable.
  const [heroDone, setHeroDone] = useState(false);

  useEffect(() => {
    const listen = (event: Event) => setHeroDone((event as CustomEvent<string>).detail === "done");
    window.addEventListener("hero", listen);
    return () => window.removeEventListener("hero", listen);
  }, []);

  useEffect(() => {
    const check = () => setSolid(window.scrollY > window.innerHeight * 0.85);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  const light = heroDone && !solid && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-500 ${
        light ? "border-b border-transparent text-gypsum" : "border-b border-ink/10 bg-gypsum/90 text-ink backdrop-blur-md"
      }`}
    >
      <nav aria-label={t.label} className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 md:h-[4.5rem] md:px-10">
        <a href="#top" className="relative flex items-center" aria-label={t.home}>
          <Image
            src="/brand/finishera-lockup.png"
            alt=""
            width={878}
            height={317}
            priority
            className={`h-10 w-auto transition-opacity duration-500 md:h-12 ${light ? "opacity-0" : "opacity-100"}`}
          />
          <Image
            src="/brand/finishera-lockup-light.png"
            alt=""
            width={878}
            height={317}
            priority
            className={`absolute start-0 h-10 w-auto transition-opacity duration-500 md:h-12 ${light ? "opacity-100" : "opacity-0"}`}
          />
        </a>

        <ul className="hidden items-center gap-9 text-[0.95rem] font-medium md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="group relative py-2">
                {link.label}
                <span
                  aria-hidden
                  className="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-brass transition-transform duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-100 rtl:origin-left rtl:group-hover:origin-right"
                />
              </a>
            </li>
          ))}
          <li>
            <a
              href={switchHref}
              hrefLang={switchLang}
              lang={switchLang}
              aria-label={t.switchName}
              className="inline-flex h-11 items-center rounded-full border border-current/25 px-4 transition-colors hover:border-brass hover:text-brass"
            >
              {t.switchLabel}
            </a>
          </li>
          <li>
            <a
              data-magnetic
              href="#quote"
              className={`inline-flex h-11 items-center rounded-full px-6 transition-[background-color,color,transform] duration-300 ease-out-soft ${
                light ? "bg-brass text-night hover:bg-brass-soft" : "bg-ink text-gypsum hover:bg-night"
              }`}
            >
              {t.cta}
            </a>
          </li>
        </ul>

        <div className="-me-2 flex items-center gap-1 md:hidden">
          <a
            href={switchHref}
            hrefLang={switchLang}
            lang={switchLang}
            aria-label={t.switchName}
            className="inline-flex h-11 items-center rounded-full px-3 text-[0.95rem] font-medium"
          >
            {t.switchLabel}
          </a>
        <button
          type="button"
          className="inline-flex h-11 items-center gap-2 rounded-full px-3 text-[0.95rem] font-medium md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? t.close : t.menu}
          <span aria-hidden className="relative block h-3 w-5">
            <span className={`absolute left-0 h-0.5 w-5 bg-current transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-0.5 w-5 bg-current transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
          </span>
        </button>
        </div>
      </nav>

      {/* Reading progress */}
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 block h-0.5 origin-left bg-brass rtl:origin-right"
        style={{ transform: "scaleX(var(--page, 0))" }}
      />

      <div id="mobile-menu" hidden={!open} className="border-t border-ink/10 px-5 pb-8 pt-4 md:hidden">
        <ul className="flex flex-col">
          {LINKS.map((link, index) => (
            <li key={link.href} className="animate-[step-in_500ms_var(--ease-out-soft)_both]" style={{ animationDelay: `${index * 60}ms` }}>
              <a href={link.href} onClick={() => setOpen(false)} className="type-serif block py-3 text-3xl">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#quote"
          onClick={() => setOpen(false)}
          className="mt-5 flex h-12 items-center justify-center rounded-full bg-ink font-medium text-gypsum"
        >
          {t.cta}
        </a>
      </div>
    </header>
  );
}
