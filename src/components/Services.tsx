"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Lines } from "@/components/Text";

const SERVICES: { name: string; body: string; image: string; icon: string }[] = [
  {
    name: "Gypsum ceilings and lighting",
    body: "Coves, drops and shadow gaps with hidden LED, laid out on the lighting plan before a single board goes up.",
    image: "/images/work/handover-living.jpg",
    icon: "M4 10V14H10V12H38V14H44V10 M12 17Q24 21 36 17 M24 12V26 M20 26H28L26 30H22Z",
  },
  {
    name: "Marble and flooring",
    body: "Book-matched marble, porcelain slabs and oak herringbone, levelled on a laser-checked screed.",
    image: "/images/work/lounge.jpg",
    icon: "M6 6H42V42H6Z M6 24H42 M24 6V42 M12 12L18 18 M30 30L36 36",
  },
  {
    name: "Kitchens and joinery",
    body: "Kitchens, wardrobes, doors and TV walls built in our own workshop and fitted by the people who made them.",
    image: "/images/work/kitchen-grey.jpg",
    icon: "M6 18H42V42H6Z M6 26H42 M18 26V42 M30 26V42 M14 32V36 M34 32V36 M10 18V10H38V18",
  },
  {
    name: "Bathrooms and plumbing",
    body: "New pipes back to the riser, waterproofing tested for 48 hours, then stone, glass and brass.",
    image: "/images/work/bath-vanity.jpg",
    icon: "M6 24H42V30A10 10 0 0 1 32 40H16A10 10 0 0 1 6 30Z M12 24V10A4 4 0 0 1 20 10 M14 40L12 44 M34 40L36 44",
  },
  {
    name: "Wall panelling and wardrobes",
    body: "Walnut, oak and fluted panels with lit niches, so a plain wall becomes the room's main feature.",
    image: "/images/work/stone-wall.jpg",
    icon: "M6 6H42V42H6Z M15 6V42 M24 6V42 M33 6V42 M26 22H31",
  },
  {
    name: "Plaster, paint and electrics",
    body: "Two coats of plaster checked with a straightedge, every socket on the drawing, then paint or Venetian plaster.",
    image: "/images/work/on-site.jpg",
    icon: "M8 34L30 12L36 18L14 40H8Z M27 15L33 21 M34 6L42 14 M38 30V42 M32 36H44",
  },
];

/** Hover a row: a photo of that work follows the cursor. Touch screens see it inside the row. */
export function Services() {
  const [active, setActive] = useState<number | null>(null);
  const floaterRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const floater = floaterRef.current;
    if (!floater || !window.matchMedia("(pointer: fine)").matches) return;
    const position = { x: target.current.x, y: target.current.y };
    let frame = 0;
    const loop = () => {
      position.x += (target.current.x - position.x) * 0.12;
      position.y += (target.current.y - position.y) * 0.12;
      const tilt = Math.max(-10, Math.min(10, (target.current.x - position.x) * 0.08));
      floater.style.transform = `translate3d(${position.x}px, ${position.y}px, 0) rotate(${tilt}deg)`;
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="services" aria-labelledby="services-title" className="bg-gypsum">
      <div className="mx-auto max-w-[90rem] px-5 pb-24 md:px-10 md:pb-36">
        <div className="flex flex-col gap-6 border-t border-line pt-20 md:flex-row md:items-end md:justify-between md:pt-28">
          <h2 id="services-title" data-lines className="type-serif text-[clamp(2.6rem,6vw,5.5rem)]">
            <Lines lines={["Every trade,", <em key="b">one team.</em>]} />
          </h2>
          <p data-reveal className="max-w-[40ch] text-lg text-ink/75">
            Six crews on our payroll cover every part of the finish, so nobody on your site is waiting for somebody else.
          </p>
        </div>

        <ul className="mt-14 border-t border-ink/15 md:mt-20" onPointerLeave={() => setActive(null)}>
          {SERVICES.map((service, index) => (
            <li
              key={service.name}
              data-reveal
              data-cursor="View"
              style={{ "--d": index * 80 } as CSSProperties}
              onPointerEnter={() => setActive(index)}
              onPointerMove={(event) => {
                target.current = { x: event.clientX, y: event.clientY };
              }}
              className="group relative border-b border-ink/15"
            >
              <span
                aria-hidden
                className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-700 ease-out-expo group-hover:scale-y-100"
              />
              <div className="relative grid grid-cols-[3rem_1fr] items-center gap-x-5 gap-y-3 py-8 transition-colors duration-500 group-hover:text-gypsum md:grid-cols-[4rem_1.3fr_1fr_3rem] md:gap-x-10 md:px-4 md:py-10">
                <svg
                  data-draw
                  aria-hidden
                  viewBox="0 0 48 48"
                  className="size-12 text-brass md:size-14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path className="ink" pathLength={1} d={service.icon} />
                </svg>
                <h3 className="type-serif text-[clamp(1.7rem,3.4vw,3rem)] transition-transform duration-700 ease-out-expo md:group-hover:translate-x-4">
                  {service.name}
                </h3>
                <p className="col-span-2 text-ink/70 transition-colors duration-500 group-hover:text-gypsum/75 md:col-span-1">
                  {service.body}
                </p>
                <span
                  aria-hidden
                  className="hidden size-12 place-items-center rounded-full border border-current transition-transform duration-500 ease-out-soft group-hover:-rotate-45 group-hover:border-brass group-hover:text-brass md:grid"
                >
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
                <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-sm md:hidden">
                  <Image src={service.image} alt="" fill sizes="100vw" className="object-cover" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* The photo that follows the cursor */}
      <div
        ref={floaterRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
      >
        <div
          className={`relative -ml-40 -mt-28 h-56 w-80 overflow-hidden rounded-sm shadow-2xl transition-[clip-path,opacity] duration-500 ease-out-expo ${active === null ? "opacity-0 [clip-path:inset(50%_50%_50%_50%)]" : "opacity-100 [clip-path:inset(0)]"}`}
        >
          {SERVICES.map((service, index) => (
            <Image
              key={service.name}
              src={service.image}
              alt=""
              fill
              sizes="20rem"
              className={`object-cover transition-[opacity,scale] duration-700 ease-out-expo ${active === index ? "scale-100 opacity-100" : "scale-125 opacity-0"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
