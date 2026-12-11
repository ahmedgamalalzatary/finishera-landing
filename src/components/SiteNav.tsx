"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Our work" },
  { href: "#quote", label: "Pricing" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-gypsum/90 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 md:h-[4.5rem] md:px-10">
        <a href="#top" className="flex items-center" aria-label="Finishera, back to top">
          <Image src="/brand/finishera-lockup.png" alt="" width={878} height={317} priority className="h-10 w-auto md:h-12" />
        </a>

        <ul className="hidden items-center gap-9 text-[0.95rem] font-medium md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="py-2 transition-colors hover:text-ink/60">
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#quote"
              className="inline-flex h-11 items-center rounded-full bg-ink px-6 text-gypsum transition-colors hover:bg-night"
            >
              Book a site visit
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="-mr-2 inline-flex h-11 items-center gap-2 rounded-full px-3 text-[0.95rem] font-medium md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden className="relative block h-3 w-5">
            <span className={`absolute left-0 h-0.5 w-5 bg-ink transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-0.5 w-5 bg-ink transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
          </span>
        </button>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-ink/10 px-5 pb-8 pt-4 md:hidden">
        <ul className="flex flex-col">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)} className="type-wide block py-3 text-2xl font-bold">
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
          Book a site visit
        </a>
      </div>
    </header>
  );
}
