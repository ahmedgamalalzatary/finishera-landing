"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

/** Timeline in milliseconds. Every layer runs on one clock so the sequence stays in step. */
const T = {
  total: 8200,
  sketch: [250, 2300],
  notes: [1300, 2500],
  shellOut: [2700, 3600],
  subline: [3200, 3800, 4500, 4800],
  zoom: [4600, 6200],
  plateOut: [6000, 6300],
  settle: [4600, 7300],
  introIn: [6300, 8000],
};

const at = (ms: number) => ms / T.total;
const ZOOM = 60;
const EXPO = "cubic-bezier(0.16, 1, 0.3, 1)";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const stemRef = useRef<HTMLSpanElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const animations = useRef<Animation[]>([]);
  const [played, setPlayed] = useState(false);

  const play = useCallback(() => {
    animations.current.forEach((animation) => animation.cancel());
    setPlayed(false);
    window.dispatchEvent(new CustomEvent("hero", { detail: "playing" }));
    const section = sectionRef.current!;

    // Zoom through the stem of the second "I", near the centre, so the letter swallows the screen.
    const plate = plateRef.current!;
    const plateBox = plate.getBoundingClientRect();
    const stemBox = stemRef.current!.getBoundingClientRect();
    plate.style.transformOrigin = `${stemBox.left - plateBox.left + stemBox.width / 2}px ${stemBox.top - plateBox.top + stemBox.height * 0.55}px`;

    const options: KeyframeAnimationOptions = { duration: T.total, fill: "both" };
    const smooth = "cubic-bezier(0.65, 0, 0.35, 1)";
    const list: Animation[] = [];

    // 1. Gold drafting lines draw themselves over the bare room, one after another.
    const inks = [...section.querySelectorAll<SVGElement>("[data-sketch] .ink")];
    inks.forEach((ink, index) => {
      const start = T.sketch[0] + (index / inks.length) * (T.sketch[1] - T.sketch[0] - 900);
      list.push(
        ink.animate(
          [
            { offset: 0, strokeDashoffset: 1 },
            { offset: at(start), strokeDashoffset: 1, easing: "cubic-bezier(0.45, 0, 0.2, 1)" },
            { offset: at(start + 900), strokeDashoffset: 0 },
            { offset: 1, strokeDashoffset: 0 },
          ],
          options,
        ),
      );
    });
    const notes = [...section.querySelectorAll<SVGElement>("[data-sketch] .note")];
    notes.forEach((note, index) => {
      const start = T.notes[0] + (index / notes.length) * (T.notes[1] - T.notes[0] - 400);
      list.push(
        note.animate(
          [
            { offset: 0, opacity: 0, transform: "translateY(8px)" },
            { offset: at(start), opacity: 0, transform: "translateY(8px)", easing: "ease-out" },
            { offset: at(start + 400), opacity: 1, transform: "none" },
            { offset: 1, opacity: 1, transform: "none" },
          ],
          options,
        ),
      );
    });

    // 2. The bare room (with its sketch) fades away and the word appears.
    list.push(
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
      // 3. Rush through the letter into the finished room.
      plate.animate(
        [
          { offset: 0, transform: "scale(1)", opacity: 1 },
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
          { offset: at(T.introIn[0] + 900), opacity: 1 },
          { offset: 1, opacity: 1 },
        ],
        options,
      ),
    );

    // 4. The intro arrives piece by piece: lines slide out of their masks, then the rest rises.
    const items = [...section.querySelectorAll<HTMLElement>("[data-intro]")];
    items.forEach((item, index) => {
      const start = T.introIn[0] + index * 130;
      const line = item.dataset.intro === "line";
      const from = line ? "translateY(140%) rotate(2deg)" : "translateY(24px)";
      list.push(
        item.animate(
          [
            { offset: 0, opacity: line ? 1 : 0, transform: from },
            { offset: at(start), opacity: line ? 1 : 0, transform: from, easing: EXPO },
            { offset: Math.min(1, at(start + 1300)), opacity: 1, transform: "none" },
            { offset: 1, opacity: 1, transform: "none" },
          ],
          options,
        ),
      );
    });

    animations.current = list;
    list[list.length - 1].finished
      .then(() => {
        setPlayed(true);
        window.dispatchEvent(new CustomEvent("hero", { detail: "done" }));
        // Keep the room alive: a slow drift, like a camera breathing.
        animations.current.push(
          photoRef.current!.animate([{ transform: "scale(1)" }, { transform: "scale(1.08) translate(-1.5%, -1%)" }], {
            duration: 16000,
            iterations: Infinity,
            direction: "alternate",
            easing: "ease-in-out",
          }),
        );
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.dispatchEvent(new CustomEvent("hero", { detail: "done" }));
      return;
    }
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
    <section ref={sectionRef} id="top" aria-label="Introduction" className="grain relative h-[100svh] min-h-[640px] overflow-hidden bg-night">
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
        className="type-serif pointer-events-none absolute inset-x-0 top-[calc(50%+9vw)] text-center text-xl italic text-ink opacity-0 md:text-3xl portrait:top-[calc(50%+25vw)] motion-reduce:hidden"
      >
        The same room, fourteen weeks later.
      </p>

      {/* Before: the bare room, with the finish being drawn over it */}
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
        <div className="absolute inset-0 bg-night/45" />
        <Sketch />
        <p className="type-serif absolute bottom-10 left-5 text-2xl italic text-gypsum md:bottom-14 md:left-10 md:text-4xl">
          Day one: bare concrete.
        </p>
      </div>

      <div
        ref={shadeRef}
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night via-night/55 to-night/10 opacity-0 motion-reduce:opacity-100"
      />

      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[90rem] px-5 pb-12 text-gypsum md:px-10 md:pb-16">
        <p data-intro="item" className="mb-5 flex items-center gap-3 text-gypsum/80 opacity-0 motion-reduce:opacity-100">
          <span aria-hidden className="h-px w-10 bg-brass" />
          Interior finishing, Sheikh Zayed
        </p>
        <h1 className="type-serif text-[clamp(2.35rem,8vw,7.5rem)] leading-[0.98]">
          <span className="block overflow-hidden pb-[0.08em]">
            <span data-intro="line" className="block [transform:translateY(140%)] motion-reduce:[transform:none]">
              Bare concrete in.
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.1em]">
            <span data-intro="line" className="block italic text-brass-soft [transform:translateY(140%)] motion-reduce:[transform:none]">
              A finished home out.
            </span>
          </span>
        </h1>
        <div className="mt-7 flex flex-col gap-8 md:mt-9 md:flex-row md:items-end md:justify-between">
          <p data-intro="item" className="max-w-[48ch] text-lg leading-relaxed text-gypsum/85 opacity-0 motion-reduce:opacity-100">
            Plaster, gypsum ceilings, marble, joinery and lighting, all by our own crews. One fixed price and one site
            manager, from the first wall to the day you move in.
          </p>
          <div data-intro="item" className="flex flex-wrap gap-3 opacity-0 motion-reduce:opacity-100">
            <a
              data-magnetic
              href="#quote"
              className="inline-flex h-14 items-center rounded-full bg-brass px-8 font-semibold text-night transition-[background-color,transform] duration-300 ease-out-soft hover:bg-brass-soft"
            >
              Book a free site visit
            </a>
            <a
              data-magnetic
              href="#work"
              className="inline-flex h-14 items-center rounded-full border border-gypsum/40 px-8 font-medium transition-[border-color,background-color,transform] duration-300 ease-out-soft hover:border-gypsum hover:bg-gypsum/10"
            >
              See our finishing work
            </a>
          </div>
        </div>
      </div>

      <div data-intro="item" aria-hidden className="absolute bottom-12 right-5 hidden flex-col items-center gap-3 opacity-0 lg:flex xl:right-10 motion-reduce:opacity-100">
        <span className="text-xs tracking-[0.3em] text-gypsum/60 [writing-mode:vertical-rl]">SCROLL</span>
        <span className="block h-14 w-px animate-[scroll-cue_2.2s_ease-in-out_infinite] bg-brass" />
      </div>

      {played && (
        <button
          type="button"
          onClick={play}
          className="absolute right-5 top-20 inline-flex h-10 animate-[step-in_600ms_var(--ease-out-soft)] items-center gap-2 rounded-full border border-gypsum/30 bg-night/40 px-4 text-sm font-medium text-gypsum backdrop-blur-sm transition-colors hover:border-gypsum md:right-10 md:top-24"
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

/** The designer's markup over the bare room: a ceiling cove, an arched niche, a TV wall, the floor and dimensions. */
function Sketch() {
  const ink = { className: "ink", pathLength: 1, style: { strokeDasharray: 1, strokeDashoffset: 1 } } as const;
  return (
    <svg
      data-sketch
      aria-hidden
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full text-brass"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g>
        {/* Dimension across the room */}
        <path {...ink} d="M150 112 H1290" />
        <path {...ink} d="M150 100 V124 M1290 100 V124 M144 118 L156 106 M1284 118 L1296 106" />
        {/* Gypsum ceiling cove with hidden light */}
        <path {...ink} d="M150 160 V200 H215 V182 H1225 V200 H1290 V160" />
        <path {...ink} d="M230 196 Q720 236 1210 196" opacity="0.7" />
        {/* Pendant light */}
        <path {...ink} d="M560 182 V300 M530 300 H590 L575 330 H545 Z" />
        {/* Arched niche */}
        <path {...ink} d="M250 760 V440 A90 90 0 0 1 430 440 V760" />
        <path {...ink} d="M270 760 V450 A70 70 0 0 1 410 450 V760 M270 560 H410" />
        {/* TV wall in walnut panels */}
        <path {...ink} d="M820 300 H1210 V720 H820 Z" />
        <path {...ink} d="M885 300 V720 M950 300 V720 M1080 300 V720 M1145 300 V720" />
        <path {...ink} d="M955 410 H1075 V500 H955 Z" />
        {/* Floor in large marble slabs */}
        <path {...ink} d="M80 780 H1360" />
        <path {...ink} d="M320 780 L250 900 M620 780 L600 900 M920 780 L960 900 M1210 780 L1300 900" />
        {/* Height dimension */}
        <path {...ink} d="M1340 160 V780 M1328 160 H1352 M1328 780 H1352" />
        {/* Leader lines */}
        <path {...ink} d="M660 210 L700 250 H760" />
        <path {...ink} d="M430 600 L480 630 H540" />
        <path {...ink} d="M1080 720 L1040 690" />
      </g>
      <g fill="currentColor" stroke="none" className="font-serif" fontStyle="italic" fontSize="26">
        <text className="note" x="672" y="100" textAnchor="middle" style={{ opacity: 0 }}>
          6.40 m
        </text>
        <text className="note" x="770" y="258" style={{ opacity: 0 }}>
          gypsum cove, hidden LED
        </text>
        <text className="note" x="550" y="638" style={{ opacity: 0 }}>
          arched niche, Venetian plaster
        </text>
        <text className="note" x="905" y="760" style={{ opacity: 0 }}>
          walnut TV wall
        </text>
        <text className="note" x="1326" y="480" textAnchor="end" style={{ opacity: 0 }}>
          3.10
        </text>
        <text className="note" x="760" y="858" style={{ opacity: 0 }}>
          marble 60 × 120
        </text>
      </g>
    </svg>
  );
}
