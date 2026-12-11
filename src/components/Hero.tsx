"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

/** Timeline in milliseconds. Every layer runs on one clock so the sequence stays in step. */
const T = {
  total: 6600,
  shellOut: [1300, 2300],
  subline: [1900, 2500, 3200, 3500],
  zoom: [3300, 4900],
  plateOut: [4700, 5000],
  settle: [3300, 6000],
  introIn: [5100, 6400],
};

const at = (ms: number) => ms / T.total;
const ZOOM = 60;

export function Hero() {
  const shellRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const stemRef = useRef<HTMLSpanElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const animations = useRef<Animation[]>([]);
  const [played, setPlayed] = useState(false);

  const play = useCallback(() => {
    animations.current.forEach((animation) => animation.cancel());
    setPlayed(false);

    // Zoom through the stem of the second "I", near the centre, so the letter swallows the screen.
    const plate = plateRef.current!;
    const plateBox = plate.getBoundingClientRect();
    const stemBox = stemRef.current!.getBoundingClientRect();
    plate.style.transformOrigin = `${stemBox.left - plateBox.left + stemBox.width / 2}px ${stemBox.top - plateBox.top + stemBox.height * 0.55}px`;

    const options: KeyframeAnimationOptions = { duration: T.total, fill: "both" };
    const smooth = "cubic-bezier(0.65, 0, 0.35, 1)";

    animations.current = [
      shellRef.current!.animate(
        [
          { offset: 0, opacity: 1, transform: "scale(1)" },
          { offset: at(T.shellOut[0]), opacity: 1, transform: "scale(1.04)", easing: smooth },
          { offset: at(T.shellOut[1]), opacity: 0, transform: "scale(1.07)" },
          { offset: 1, opacity: 0, transform: "scale(1.07)" },
        ],
        options,
      ),
      sublineRef.current!.animate(
        [
          { offset: 0, opacity: 0, transform: "translateY(12px)" },
          { offset: at(T.subline[0]), opacity: 0, transform: "translateY(12px)", easing: "ease-out" },
          { offset: at(T.subline[1]), opacity: 1, transform: "translateY(0)" },
          { offset: at(T.subline[2]), opacity: 1, transform: "translateY(0)", easing: "ease-in" },
          { offset: at(T.subline[3]), opacity: 0, transform: "translateY(0)" },
          { offset: 1, opacity: 0, transform: "translateY(0)" },
        ],
        options,
      ),
      plate.animate(
        [
          { offset: 0, transform: "scale(1)", opacity: 1 },
          // ease-in-expo: the letter seems to rush towards the viewer
          { offset: at(T.zoom[0]), transform: "scale(1)", opacity: 1, easing: "cubic-bezier(0.7, 0, 0.84, 0)" },
          { offset: at(T.plateOut[0]), transform: `scale(${ZOOM * 0.55})`, opacity: 1 },
          { offset: at(T.plateOut[1]), transform: `scale(${ZOOM})`, opacity: 0 },
          { offset: 1, transform: `scale(${ZOOM})`, opacity: 0 },
        ],
        options,
      ),
      photoRef.current!.animate(
        [
          { offset: 0, transform: "translateY(-14%) scale(1.3)" },
          { offset: at(T.settle[0]), transform: "translateY(-12%) scale(1.27)", easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
          { offset: at(T.settle[1]), transform: "translateY(0) scale(1)" },
          { offset: 1, transform: "translateY(0) scale(1)" },
        ],
        options,
      ),
      shadeRef.current!.animate(
        [
          { offset: 0, opacity: 0 },
          { offset: at(T.introIn[0]), opacity: 0, easing: "ease-out" },
          { offset: at(T.introIn[1]), opacity: 1 },
          { offset: 1, opacity: 1 },
        ],
        options,
      ),
      introRef.current!.animate(
        [
          { offset: 0, opacity: 0, transform: "translateY(28px)" },
          { offset: at(T.introIn[0] + 150), opacity: 0, transform: "translateY(28px)", easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
          { offset: at(T.introIn[1]), opacity: 1, transform: "translateY(0)" },
          { offset: 1, opacity: 1, transform: "translateY(0)" },
        ],
        options,
      ),
    ];
    animations.current[0].finished.then(() => setPlayed(true)).catch(() => {});
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const images = [...document.querySelectorAll<HTMLImageElement>("[data-hero-image]")];
    const loaded = images.map((image) =>
      image.complete ? Promise.resolve() : new Promise<void>((resolve) => image.addEventListener("load", () => resolve(), { once: true })),
    );
    let cancelled = false;
    Promise.all([...loaded, document.fonts.ready]).then(() => {
      if (!cancelled) play();
    });
    const running = animations;
    return () => {
      cancelled = true;
      running.current.forEach((animation) => animation.cancel());
    };
  }, [play]);

  return (
    <section id="top" aria-label="Introduction" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-night">
      {/* After: the finished room */}
      <div ref={photoRef} className="absolute inset-0 will-change-transform">
        <Image data-hero-image src="/images/finished.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
      </div>

      {/* White plate with the word cut out of it (screen blend: black text lets the photo through) */}
      <div
        ref={plateRef}
        aria-hidden
        className="absolute inset-0 flex items-center justify-center bg-white mix-blend-screen will-change-transform motion-reduce:hidden"
      >
        <span className="type-display whitespace-nowrap text-center text-[13.6vw] leading-none text-black portrait:text-[23.5vw] portrait:leading-[0.86]">
          FIN<span ref={stemRef}>I</span>
          <br className="hidden portrait:inline" />
          SHED
        </span>
      </div>
      <p
        ref={sublineRef}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[calc(50%+9vw)] text-center text-base text-ink opacity-0 md:text-xl portrait:top-[calc(50%+25vw)] motion-reduce:hidden"
      >
        The same room, fourteen weeks later.
      </p>

      {/* Before: the bare unit the client hands over */}
      <div ref={shellRef} className="absolute inset-0 will-change-transform motion-reduce:hidden">
        <Image
          data-hero-image
          src="/images/shell.jpg"
          alt="Bare concrete room with an unfinished floor and a sliding glass door"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-night/25" />
        <p className="absolute bottom-10 left-5 text-lg font-medium text-gypsum md:bottom-14 md:left-10 md:text-2xl">
          Day one: bare concrete.
        </p>
      </div>

      <div
        ref={shadeRef}
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night via-night/60 to-night/5 opacity-0 motion-reduce:opacity-100"
      />

      <div
        ref={introRef}
        className="absolute inset-x-0 bottom-0 mx-auto max-w-[90rem] px-5 pb-14 text-gypsum opacity-0 md:px-10 md:pb-20 motion-reduce:opacity-100"
      >
        <p className="mb-6 text-gypsum/75">Apartment in New Cairo, 165 m², finished in fourteen weeks</p>
        <h1 className="type-display max-w-[14ch] text-[clamp(2.6rem,7vw,6.75rem)]">
          Hand us a bare unit. Get the keys back to a finished home.
        </h1>
        <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[46ch] text-lg leading-relaxed text-gypsum/85">
            Full interior finishing for apartments, villas and clinics across Greater Cairo and the North Coast. One fixed
            price, one site manager, from bare concrete to move-in day.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#quote"
              className="inline-flex h-13 items-center rounded-full bg-brass px-7 font-semibold text-night transition-colors hover:bg-brass-soft"
            >
              Book a free site visit
            </a>
            <a
              href="#work"
              className="inline-flex h-13 items-center rounded-full border border-gypsum/40 px-7 font-medium transition-colors hover:border-gypsum hover:bg-gypsum/10"
            >
              See finished projects
            </a>
          </div>
        </div>
      </div>

      {played && (
        <button
          type="button"
          onClick={play}
          className="absolute right-5 top-20 inline-flex h-10 items-center gap-2 rounded-full border border-gypsum/30 bg-night/40 px-4 text-sm font-medium text-gypsum backdrop-blur-sm transition-colors hover:border-gypsum md:right-10 md:top-24"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12a9 9 0 1 0 3-6.7" />
            <path d="M3 4v5h5" />
          </svg>
          Replay
        </button>
      )}
    </section>
  );
}
