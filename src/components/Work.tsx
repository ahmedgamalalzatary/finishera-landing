"use client";

import Image from "next/image";
import { useState } from "react";
import { PROJECTS } from "@/content/projects";

export function Work() {
  const [openId, setOpenId] = useState<string | null>(PROJECTS[0].id);

  return (
    <section id="work" aria-labelledby="work-title" className="bg-night text-gypsum">
      <div className="mx-auto max-w-[90rem] px-5 py-24 md:px-10 md:py-36">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="work-title" className="type-display text-[clamp(2.2rem,5vw,4.5rem)]">
            Handed over this year
          </h2>
          <p className="max-w-[42ch] text-gypsum/70">
            Five of the units we finished in 2026. Open one to see what we did and how long it took.
          </p>
        </div>

        <ul className="mt-14 border-t border-gypsum/15 md:mt-20">
          {PROJECTS.map((project) => {
            const open = openId === project.id;
            return (
              <li key={project.id} className="border-b border-gypsum/15">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${project.id}-panel`}
                    onClick={() => setOpenId(open ? null : project.id)}
                    className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-7 text-left md:grid-cols-[1fr_18rem_auto] md:py-9"
                  >
                    <span className="type-display text-[clamp(1.9rem,5.2vw,4.75rem)] transition-colors group-hover:text-brass">
                      {project.title}
                    </span>
                    <span className="col-start-1 row-start-2 text-gypsum/65 md:col-start-2 md:row-start-1">
                      {project.place}, {project.area}
                    </span>
                    <span
                      aria-hidden
                      className={`col-start-2 row-span-2 grid size-12 place-items-center rounded-full border border-gypsum/30 transition-transform duration-500 ease-out-soft md:col-start-3 md:row-span-1 md:size-14 ${open ? "rotate-45 border-brass text-brass" : ""}`}
                    >
                      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <path d="M12 4v16M4 12h16" />
                      </svg>
                    </span>
                  </button>
                </h3>

                <div
                  id={`${project.id}-panel`}
                  role="region"
                  aria-label={project.title}
                  className={`grid transition-[grid-template-rows] duration-700 ease-out-soft motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden" inert={!open}>
                    <div className="grid gap-8 pb-12 md:grid-cols-12 md:gap-10 md:pb-16">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-sm md:col-span-7">
                        <Image src={project.image} alt={project.alt} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
                      </div>
                      <div className="md:col-span-5 md:pt-2">
                        <p className="max-w-[48ch] text-lg leading-relaxed text-gypsum/85">{project.summary}</p>
                        <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-gypsum/15 py-5">
                          <div>
                            <dt className="text-sm text-gypsum/55">Finish</dt>
                            <dd className="mt-1 font-semibold">{project.finish}</dd>
                          </div>
                          <div>
                            <dt className="text-sm text-gypsum/55">Handed over in</dt>
                            <dd className="mt-1 font-semibold">{project.weeks} weeks</dd>
                          </div>
                          <div>
                            <dt className="text-sm text-gypsum/55">Unit</dt>
                            <dd className="mt-1 font-semibold">{project.unit}</dd>
                          </div>
                        </dl>
                        <ul className="mt-6 space-y-2.5 text-gypsum/80">
                          {project.scope.map((item) => (
                            <li key={item} className="flex gap-3">
                              <span aria-hidden className="mt-[0.6em] h-px w-4 shrink-0 bg-brass" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
