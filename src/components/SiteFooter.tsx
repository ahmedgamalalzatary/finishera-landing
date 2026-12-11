import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-gypsum">
      <div className="mx-auto max-w-[90rem] px-5 pb-10 pt-20 md:px-10 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image src="/brand/finishera-lockup-light.png" alt="Finishera, interior finishing and decor" width={878} height={317} className="h-14 w-auto" />
            <p className="mt-8 max-w-[38ch] text-gypsum/70">
              Interior finishing for apartments, villas and clinics across Greater Cairo and the North Coast.
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h2 className="font-semibold">Visit the studio</h2>
            <address className="mt-4 not-italic leading-relaxed text-gypsum/70">
              Building 14, South 90th Street
              <br />
              Fifth Settlement, New Cairo
              <br />
              Saturday to Thursday, 10am to 7pm
            </address>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-semibold">Talk to us</h2>
            <ul className="mt-4 space-y-2 text-gypsum/70">
              <li>
                <a href="tel:+201001234567" className="transition-colors hover:text-gypsum">
                  0100 123 4567
                </a>
              </li>
              <li>
                <a href="https://wa.me/201001234567" className="transition-colors hover:text-gypsum">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="mailto:hello@finishera.com" className="transition-colors hover:text-gypsum">
                  hello@finishera.com
                </a>
              </li>
              <li>
                <a href="https://instagram.com/" className="transition-colors hover:text-gypsum">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-gypsum/15 pt-8 text-sm text-gypsum/55 md:flex-row md:justify-between">
          <p>© 2026 Finishera. All rights reserved.</p>
          <p>Every installation carries a two-year warranty.</p>
        </div>
      </div>
    </footer>
  );
}
