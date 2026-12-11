"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { Lines } from "@/components/Text";

/**
 * Day one against handover day. Drag the handle (or use the arrow keys).
 * The first time it scrolls into view it sweeps by itself to show what it does.
 */
export function BeforeAfter() {
  const frameRef = useRef<HTMLDivElement>(null);
  const rangeRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const frame = frameRef.current!;
    const range = rangeRef.current!;
    const set = (value: number) => {
      frame.style.setProperty("--split", `${value}%`);
      range.value = String(Math.round(value));
    };
    set(50);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let touched = false;
    const stop = () => {
      touched = true;
      cancelAnimationFrame(raf);
    };
    range.addEventListener("pointerdown", stop);
    range.addEventListener("keydown", stop);

    // 50 → 88 → 12 → 50, eased, once.
    const keys = [50, 88, 12, 50];
    const sweep = () => {
      const start = performance.now();
      const leg = 1300;
      const tick = (now: number) => {
        if (touched) return;
        const t = (now - start) / leg;
        const i = Math.min(keys.length - 2, Math.floor(t));
        const local = Math.min(1, t - i);
        const eased = local < 0.5 ? 4 * local ** 3 : 1 - (-2 * local + 2) ** 3 / 2;
        set(keys[i] + (keys[i + 1] - keys[i]) * eased);
        if (t < keys.length - 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setTimeout(sweep, 500);
      },
      { threshold: 0.6 },
    );
    observer.observe(frame);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      range.removeEventListener("pointerdown", stop);
      range.removeEventListener("keydown", stop);
    };
  }, []);

  return (
    <section aria-labelledby="ba-title" className="grain relative overflow-hidden bg-night py-24 text-gypsum md:py-36">
      <div className="mx-auto max-w-[90rem] px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="ba-title" data-lines className="type-serif text-[clamp(2.6rem,6vw,5.5rem)]">
            <Lines lines={["Same walls.", <em key="b" className="text-brass-soft">Fourteen weeks apart.</em>]} />
          </h2>
          <p data-reveal className="max-w-[38ch] text-lg text-gypsum/70">
            Drag the handle to compare the room on the day we got the keys with the day we gave them back.
          </p>
        </div>

        <div
          ref={frameRef}
          data-curtain
          data-cursor="Drag"
          className="relative mt-12 aspect-[4/5] select-none overflow-hidden rounded-sm outline-offset-4 outline-brass has-[input:focus-visible]:outline-2 sm:aspect-[16/9] md:mt-16"
          style={{ "--split": "50%" } as CSSProperties}
        >
          <div className="absolute inset-0">
            <Image src="/images/finished.jpg" alt="The finished living room on handover day" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 [clip-path:inset(0_calc(100%-var(--split))_0_0)]">
              <Image src="/images/shell.jpg" alt="The same room on day one, bare concrete" fill sizes="100vw" className="object-cover" />
            </div>

            <span className="type-serif pointer-events-none absolute left-4 top-4 rounded-full bg-night/60 px-4 py-1.5 text-lg italic backdrop-blur-sm md:left-6 md:top-6">
              Day one
            </span>
            <span className="type-serif pointer-events-none absolute right-4 top-4 rounded-full bg-night/60 px-4 py-1.5 text-lg italic backdrop-blur-sm md:right-6 md:top-6">
              Handover
            </span>

            {/* Handle */}
            <div aria-hidden className="pointer-events-none absolute inset-y-0 left-[var(--split)] w-px -translate-x-1/2 bg-brass">
              <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-brass bg-night/70 text-brass backdrop-blur-md">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
                </svg>
              </span>
            </div>

            <input
              ref={rangeRef}
              type="range"
              min={0}
              max={100}
              defaultValue={50}
              aria-label="Compare day one with handover day"
              onInput={(event) => frameRef.current!.style.setProperty("--split", `${event.currentTarget.value}%`)}
              className="absolute inset-0 size-full cursor-ew-resize opacity-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
