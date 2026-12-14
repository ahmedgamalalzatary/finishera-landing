"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { PROJECTS } from "@/content/projects";
import { Lines } from "@/components/Text";
import type { Dict } from "@/i18n/en";
import { fill } from "@/i18n/fill";

/**
 * On wide screens the section pins and the cards slide sideways as you scroll down.
 * On phones the title sits above a swipeable row of cards, with a swipe cue and a progress line.
 */
export function Work({ t, levels }: { t: Dict["work"]; levels: Dict["quote"]["levels"] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  // Phones: fill the progress line as the row is swiped, and nudge the row once so the swipe is obvious.
  useEffect(() => {
    const row = rowRef.current!;
    const section = sectionRef.current!;
    const progress = () => {
      const max = row.scrollWidth - row.clientWidth;
      // Right-to-left rows report negative scroll positions.
      section.style.setProperty("--swipe", max > 0 ? (Math.abs(row.scrollLeft) / max).toFixed(3) : "0");
    };
    progress();
    row.addEventListener("scroll", progress, { passive: true });

    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (window.matchMedia("(min-width: 768px), (prefers-reduced-motion: reduce)").matches) return;
        const sign = getComputedStyle(row).direction === "rtl" ? -1 : 1;
        // Snapping would grab the small push and finish it to the next card, so it is off while the row nudges.
        timer = window.setTimeout(() => {
          row.style.scrollSnapType = "none";
          row.scrollBy({ left: sign * 90, behavior: "smooth" });
          timer = window.setTimeout(() => {
            row.scrollTo({ left: 0, behavior: "smooth" });
            timer = window.setTimeout(() => (row.style.scrollSnapType = ""), 700);
          }, 650);
        }, 500);
      },
      { threshold: 0.5 },
    );
    observer.observe(row);
    return () => {
      row.removeEventListener("scroll", progress);
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current!;
    const track = trackRef.current!;
    const wide = window.matchMedia("(min-width: 768px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let distance = 0;
    let frame = 0;
    // Right-to-left pages start at the right edge, so the track slides the other way.
    const sign = getComputedStyle(section).direction === "rtl" ? 1 : -1;

    const measure = () => {
      if (!wide.matches || reduced.matches) {
        section.style.height = "";
        track.style.transform = "";
        distance = 0;
        return;
      }
      distance = Math.max(0, track.scrollWidth - window.innerWidth);
      section.style.height = `${distance + window.innerHeight}px`;
      update();
    };
    const update = () => {
      frame = 0;
      if (!distance) return;
      const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / distance));
      track.style.transform = `translate3d(${sign * progress * distance}px, 0, 0)`;
      section.style.setProperty("--h", progress.toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    wide.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      wide.removeEventListener("change", measure);
    };
  }, []);

  return (
    <section ref={sectionRef} id="work" aria-labelledby="work-title" className="relative bg-night">
      <div className="overflow-hidden py-24 md:sticky md:top-0 md:flex md:h-[100svh] md:items-center md:py-0">
        {/* Phones: the title sits above and only the cards swipe. Wide screens: title and cards form one row that slides. */}
        <div ref={trackRef} className="will-change-transform md:flex md:gap-12 md:px-10 md:pt-16">
          <div className="flex flex-col justify-end px-5 md:w-[34vw] md:max-w-[34rem] md:shrink-0 md:px-0">
            <h2 id="work-title" data-lines className="type-serif text-[clamp(2.6rem,6vw,5.5rem)]">
              <Lines lines={[t.title[0], <em key="b">{t.title[1]}</em>]} />
            </h2>
            <p data-reveal className="mt-6 max-w-[36ch] text-lg text-gypsum/75">
              {t.intro} <span className="md:hidden">{t.swipe}</span>
              <span className="hidden md:inline">{t.scroll}</span>
            </p>
            <div aria-hidden className="mt-10 hidden h-px w-full bg-gypsum/15 md:block">
              <span className="block h-full origin-left bg-brass rtl:origin-right" style={{ transform: "scaleX(var(--h, 0))" }} />
            </div>
          </div>

          {/* Swipe cue, phones only */}
          <p aria-hidden className="mt-8 flex items-center gap-3 px-5 text-sm font-medium text-brass-soft md:hidden">
            {t.swipeHint}
            <svg viewBox="0 0 24 24" className="size-5 animate-[nudge_1.6s_ease-in-out_infinite] rtl:-scale-x-100 motion-reduce:animate-none" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 12h15M13 6l6 6-6 6" />
            </svg>
          </p>

          <div ref={rowRef} className="mt-5 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mt-0 md:shrink-0 md:gap-12 md:overflow-visible md:px-0 md:pb-0">
          {PROJECTS.map((project, index) => {
            const copy = t.projects[project.id];
            return (
            <article
              key={project.id}
              data-cursor={t.view}
              className={`group w-[80vw] shrink-0 snap-start md:w-[30vw] md:max-w-[30rem] ${index % 2 ? "md:mt-24" : "md:-mt-12"}`}
            >
              <div data-curtain className="relative aspect-[4/5] overflow-hidden rounded-sm" style={{ "--d": index * 90 } as CSSProperties}>
                <div
                  className="absolute -inset-x-[12%] inset-y-0 transition-[scale] duration-1000 ease-out-expo group-hover:scale-105"
                  style={{ transform: "translateX(calc((var(--h, 0.5) - 0.5) * -14%))" }}
                >
                  <Image src={project.image} alt={copy.alt} fill sizes="(min-width: 768px) 32vw, 80vw" className="object-cover" />
                </div>
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 bg-gradient-to-t from-night/80 to-transparent p-4 pt-16">
                  {copy.scope.map((item, i) => (
                    <span
                      key={item}
                      className="translate-y-3 rounded-full border border-gypsum/40 bg-night/40 px-3 py-1 text-sm text-gypsum opacity-0 backdrop-blur-sm transition-[opacity,translate] duration-500 ease-out-soft group-hover:translate-y-0 group-hover:opacity-100 max-md:translate-y-0 max-md:opacity-100"
                      style={{ transitionDelay: `${i * 70}ms` }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-5 text-sm text-gypsum/60">
                {fill(t.where, { room: copy.room, place: copy.place })}
              </p>
              <h3 className="type-serif mt-2 text-[clamp(1.7rem,2.6vw,2.4rem)]">{copy.title}</h3>
              <p className="mt-3 max-w-[42ch] text-gypsum/75">{copy.summary}</p>
              <p className="mt-4 flex items-center gap-3 text-sm font-medium">
                <span className="h-px w-6 bg-brass" aria-hidden />
                {fill(t.meta, { finish: levels[project.finish].label, weeks: project.weeks })}
              </p>
            </article>
            );
          })}
          <div aria-hidden className="w-px shrink-0 md:w-[6vw]" />
          </div>

          {/* Swipe progress, phones only */}
          <div aria-hidden className="mx-5 mt-4 h-px bg-gypsum/15 md:hidden">
            <span className="block h-full origin-left bg-brass rtl:origin-right" style={{ transform: "scaleX(max(0.08, var(--swipe, 0)))" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
