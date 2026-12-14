import Image from "next/image";
import type { CSSProperties } from "react";
import { Lines, Words } from "@/components/Text";
import type { Dict } from "@/i18n/en";

const STATS = [
  { value: 5, suffix: "" },
  { value: 150, suffix: "+" },
  { value: 6, suffix: "" },
  { value: 2, suffix: "" },
];

export function About({ t }: { t: Dict["about"] }) {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden">
      <div className="mx-auto max-w-[90rem] px-5 py-24 md:px-10 md:py-36">
        <h2 id="about-title" data-lines className="type-serif text-[clamp(2.6rem,6vw,5.5rem)]">
          <Lines lines={[t.title[0], <em key="b" className="text-brass">{t.title[1]}</em>]} />
        </h2>

        <p data-scrub className="type-serif mt-14 max-w-[30ch] text-[clamp(1.6rem,3.2vw,2.9rem)] leading-[1.18] md:ml-[16%] md:mt-20">
          <Words text={t.body} />
        </p>

        <div className="mt-24 grid items-center gap-14 md:mt-32 md:grid-cols-12 md:gap-10">
          <figure className="md:col-span-7">
            <FloorPlan label={t.planLabel} text={t.planNotes} />
            <figcaption data-reveal className="mt-4 text-sm text-gypsum/60" style={{ "--d": 600 } as CSSProperties}>
              {t.planCaption}
            </figcaption>
          </figure>

          <figure className="md:col-span-4 md:col-start-9">
            <div data-curtain className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <div data-parallax className="absolute -inset-y-[8%] inset-x-0" style={{ "--speed": -14 } as CSSProperties}>
                <Image
                  src="/images/craft.jpg"
                  alt={t.craftAlt}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption data-reveal className="mt-3 text-sm text-gypsum/60">
              {t.craftCaption}
            </figcaption>
          </figure>
        </div>

        <dl className="mt-24 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-gypsum/15 pt-12 md:mt-32 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <div key={index} data-reveal style={{ "--d": index * 120 } as CSSProperties}>
              <dt className="sr-only">{t.stats[index]}</dt>
              <dd>
                <span className="latin type-serif block text-[clamp(3.5rem,7vw,6rem)] text-gypsum">
                  <span dir="ltr" data-count={stat.value} data-suffix={stat.suffix}>
                    {stat.value}
                    {stat.suffix}
                  </span>
                </span>
                <span aria-hidden className="mt-3 block max-w-[22ch] text-gypsum/70">
                  {t.stats[index]}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** A two-bedroom plan that draws itself: walls first, then doors, furniture, dimensions and notes. */
function FloorPlan({ label, text }: { label: string; text: Dict["about"]["planNotes"] }) {
  const strokes: [string, number?][] = [
    // Outer walls (double line)
    ["M20 20 H700 V460 H20 Z"],
    ["M32 32 H688 V448 H32 Z"],
    // Interior walls
    ["M300 32 V260 M300 330 V448"],
    ["M300 220 H470 M530 220 H688"],
    ["M470 220 V448"],
    // Door swings
    ["M300 260 A70 70 0 0 1 370 330 M300 330 H370", 0.8],
    ["M470 220 A60 60 0 0 0 530 160 V220", 0.8],
    // Windows
    ["M90 20 V32 M200 20 V32 M90 26 H200 M560 448 V460 M660 448 V460 M560 454 H660", 0.8],
    // Living: sofa, coffee table, rug
    ["M70 300 H250 V380 H70 Z M70 300 V330 H250 V300", 0.7],
    ["M120 230 H200 V270 H120 Z", 0.7],
    ["M60 210 H260 V400 H60 Z", 0.35],
    // Kitchen counter and island
    ["M44 44 H280 V90 M44 44 V170 H90", 0.7],
    ["M130 120 H250 V160 H130 Z", 0.7],
    // Bedroom: bed with pillows, wardrobe
    ["M520 60 H660 V190 H520 Z M535 70 H585 V95 H535 Z M595 70 H645 V95 H595 Z", 0.7],
    ["M330 44 H450 V80 H330 Z", 0.7],
    // Bathroom: tub and basin
    ["M490 300 H670 V360 H490 Z M505 312 H655 V348 H505 Z", 0.7],
    ["M600 420 A22 22 0 0 1 644 420", 0.7],
    // Dimensions
    ["M20 500 H700 M20 490 V510 M700 490 V510 M14 506 L26 494 M694 506 L706 494", 0.6],
    ["M740 20 V460 M730 20 H750 M730 460 H750", 0.6],
  ];
  const notes = [
    { x: 360, y: 530, text: text.width, anchor: "middle" as const },
    { x: 760, y: 248, text: text.depth, anchor: "start" as const },
    { x: 44, y: 204, text: text.living, anchor: "start" as const },
    { x: 330, y: 140, text: text.bedroom, anchor: "start" as const },
    { x: 490, y: 400, text: text.bath, anchor: "start" as const },
  ];

  return (
    <svg
      data-draw
      role="img"
      aria-label={label}
      direction="ltr"
      viewBox="0 0 800 560"
      className="w-full text-gypsum"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {strokes.map(([d, opacity = 1], index) => (
        <path
          key={index}
          className="ink"
          pathLength={1}
          d={d}
          opacity={opacity}
          stroke={index >= strokes.length - 2 ? "var(--color-brass)" : undefined}
          style={{ "--i": index } as CSSProperties}
        />
      ))}
      <g fill="var(--color-brass)" stroke="none" fontSize="17" fontStyle="italic" className="font-serif">
        {notes.map((note, index) => (
          <text
            key={note.text}
            className="note"
            x={note.x}
            y={note.y}
            textAnchor={note.anchor}
            style={{ "--i": strokes.length + index * 2 } as CSSProperties}
          >
            {note.text}
          </text>
        ))}
      </g>
    </svg>
  );
}
