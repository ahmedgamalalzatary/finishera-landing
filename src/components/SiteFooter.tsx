import Image from "next/image";
import { Letters, Sparkle } from "@/components/Text";

export function SiteFooter() {
  return (
    <footer className="grain relative overflow-hidden bg-night text-gypsum">
      <div className="mx-auto max-w-[90rem] px-5 pb-10 pt-20 md:px-10 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div data-reveal className="md:col-span-5">
            <Image src="/brand/finishera-lockup-light.png" alt="Finishera, interior finishing and decor" width={878} height={317} className="h-14 w-auto" />
            <p className="mt-8 max-w-[38ch] text-gypsum/70">
              An interior finishing company in Sheikh Zayed, working across 6th of October, New Giza and Greater Cairo.
            </p>
          </div>

          <div data-reveal className="md:col-span-3 md:col-start-7">
            <h2 className="type-serif text-2xl italic text-brass-soft">Visit the studio</h2>
            <address className="mt-4 not-italic leading-relaxed text-gypsum/70">
              Building 7, Central Axis
              <br />
              Sheikh Zayed City, Giza
              <br />
              Saturday to Thursday, 10am to 7pm
            </address>
          </div>

          <div data-reveal className="md:col-span-3">
            <h2 className="type-serif text-2xl italic text-brass-soft">Talk to us</h2>
            <ul className="mt-4 space-y-2 text-gypsum/70">
              {[
                ["tel:+201001234567", "0100 123 4567"],
                ["https://wa.me/201001234567", "WhatsApp"],
                ["mailto:hello@finishera.com", "hello@finishera.com"],
                ["https://instagram.com/", "Instagram"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="group relative transition-colors hover:text-gypsum">
                    {label}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-brass transition-transform duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          data-letters
          aria-hidden
          className="type-serif mt-20 flex justify-between overflow-hidden text-[min(17.5vw,15.5rem)] leading-[0.85] text-gypsum/90 md:mt-28"
        >
          <Letters text="Finishera" />
        </p>

        <div className="mt-10 flex flex-col gap-3 border-t border-gypsum/15 pt-8 text-sm text-gypsum/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Finishera. All rights reserved.</p>
          <p className="flex items-center gap-3">
            <Sparkle className="size-3 animate-[twinkle_3s_ease-in-out_infinite] text-brass" />
            Every installation carries a two-year warranty.
          </p>
        </div>
      </div>
    </footer>
  );
}
