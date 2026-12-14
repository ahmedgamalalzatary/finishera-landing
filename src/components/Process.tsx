import type { CSSProperties } from "react";
import { Lines } from "@/components/Text";
import type { Dict } from "@/i18n/en";

/** The gold line fills as you scroll; each step's marker lights when the line reaches it. */
export function Process({ t }: { t: Dict["process"] }) {
  return (
    <section id="process" aria-labelledby="process-title" className="grain relative overflow-hidden bg-ink text-gypsum">
      <div className="mx-auto grid max-w-[90rem] gap-16 px-5 py-24 md:grid-cols-12 md:gap-10 md:px-10 md:py-36">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <h2 id="process-title" data-lines className="type-serif text-[clamp(2.6rem,6vw,5.5rem)]">
              <Lines lines={[t.title[0], <em key="b" className="text-brass-soft">{t.title[1]}</em>]} />
            </h2>
            <p data-reveal className="mt-8 max-w-[38ch] text-lg text-gypsum/70">
              {t.intro}
            </p>
          </div>
        </div>

        <ol data-progress className="relative md:col-span-6 md:col-start-7">
          <span aria-hidden className="absolute bottom-0 start-[1.4rem] top-0 w-px bg-gypsum/15" />
          <span
            aria-hidden
            className="absolute start-[1.4rem] top-0 h-full w-px origin-top bg-brass motion-reduce:!scale-y-100"
            style={{ transform: "scaleY(clamp(0, calc(var(--p, 0) * 1.9 - 0.45), 1))" }}
          />
          {t.steps.map((step, index) => (
            <li
              key={step.title}
              data-reveal
              className="relative grid grid-cols-[2.8rem_1fr] gap-x-6 pb-16 last:pb-0 md:gap-x-10 md:pb-24"
              style={{ "--d": 100 } as CSSProperties}
            >
              <span
                aria-hidden
                className="type-serif relative z-10 grid size-11 place-items-center rounded-full border border-brass bg-ink text-xl italic text-brass"
              >
                {index + 1}
              </span>
              <div>
                <p className="text-sm text-brass-soft/80">{step.when}</p>
                <h3 className="type-serif mt-1 text-[clamp(1.8rem,3vw,2.6rem)]">{step.title}</h3>
                <p className="mt-4 max-w-[44ch] text-gypsum/75">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
