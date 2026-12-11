import { Sparkle } from "@/components/Text";

const CRAFTS = [
  "Gypsum ceilings",
  "Book-matched marble",
  "Venetian plaster",
  "Walnut joinery",
  "Hidden lighting",
  "Porcelain slabs",
  "Wall panelling",
  "Brass fixtures",
];

const TRADES = ["Plaster", "Paint", "Electrics", "Plumbing", "Flooring", "Kitchens", "Bathrooms", "Doors", "Ceilings"];

/** Two belts of the trades we do, running in opposite directions. Hover pauses them. */
export function Marquee() {
  return (
    <section aria-label="What we finish" className="grain relative overflow-hidden bg-ink py-10 text-gypsum md:py-14">
      <div className="group flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {CRAFTS.map((craft) => (
              <li key={craft} className="flex items-center">
                <span className="type-serif whitespace-nowrap px-8 text-[clamp(2.2rem,5vw,4.5rem)] italic text-brass-soft md:px-12">
                  {craft}
                </span>
                <Sparkle className="size-5 shrink-0 animate-[twinkle_3s_ease-in-out_infinite] text-brass md:size-7" />
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div className="mt-4 flex w-max animate-marquee-reverse motion-reduce:animate-none md:mt-6">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden className="flex shrink-0 items-center">
            {TRADES.map((trade) => (
              <li
                key={trade}
                className="type-display whitespace-nowrap px-6 text-[clamp(1.6rem,3.4vw,3rem)] uppercase text-transparent [-webkit-text-stroke:1px_rgb(237_238_234/0.35)] md:px-9"
              >
                {trade}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
