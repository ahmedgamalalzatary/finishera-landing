"use client";

import { useEffect } from "react";

const REVEAL = "[data-reveal],[data-lines],[data-curtain],[data-draw],[data-letters],[data-count]";
const SCROLLED = "[data-scrub],[data-parallax],[data-progress]";

/**
 * One observer and one scroll loop drive every scroll effect on the page.
 * Sections only mark elements with data attributes; CSS does the rest.
 */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reveal once when 15% of the element is on screen.
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          element.classList.add("is-in");
          if (element.dataset.count !== undefined) countUp(element, reduced);
          reveal.unobserve(element);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" },
    );
    const watch = (scope: ParentNode) => scope.querySelectorAll<HTMLElement>(REVEAL).forEach((element) => {
      if (!element.classList.contains("is-in")) reveal.observe(element);
    });
    watch(document);
    // Pick up elements that mount later (planner steps, hot reloads).
    const mutations = new MutationObserver((records) => {
      for (const record of records) record.addedNodes.forEach((node) => node instanceof HTMLElement && watch(node.parentNode ?? node));
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    // Scroll-linked progress: --p runs 0 → 1 while the element crosses the screen.
    const scrolled = [...document.querySelectorAll<HTMLElement>(SCROLLED)];
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const max = root.scrollHeight - height;
      root.style.setProperty("--page", String(max > 0 ? window.scrollY / max : 0));
      for (const element of scrolled) {
        const box = element.getBoundingClientRect();
        if (box.bottom < -height || box.top > height * 2) continue;
        const progress = (height - box.top) / (height + box.height);
        element.style.setProperty("--p", Math.min(1, Math.max(0, progress)).toFixed(4));
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      reveal.disconnect();
      mutations.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return <Cursor />;
}

function countUp(element: HTMLElement, reduced: boolean) {
  const target = Number(element.dataset.count);
  const suffix = element.dataset.suffix ?? "";
  if (reduced) return;
  const start = performance.now();
  const duration = 2000;
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 4);
    element.textContent = `${Math.round(target * eased)}${suffix}`;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/** A brass ring that trails the pointer, grows over links and pulls "magnetic" buttons towards it. */
function Cursor() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ring = document.getElementById("cursor-ring");
    const dot = document.getElementById("cursor-dot");
    const label = document.getElementById("cursor-label");
    if (!fine || reduced || !ring || !dot || !label) return;

    let x = -100;
    let y = -100;
    let rx = x;
    let ry = y;
    let frame = 0;
    let magnet: HTMLElement | null = null;

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = requestAnimationFrame(loop);
    };

    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      document.body.dataset.pointer = "on";
      const target = (event.target as Element).closest<HTMLElement>("a, button, [data-cursor], input[type=range], label");
      const text = target?.dataset.cursor;
      ring.dataset.state = text ? "label" : target ? "link" : "";
      label.textContent = text ?? "";

      const nextMagnet = (event.target as Element).closest<HTMLElement>("[data-magnetic]");
      if (magnet && magnet !== nextMagnet) magnet.style.transform = "";
      magnet = nextMagnet;
      if (magnet) {
        const box = magnet.getBoundingClientRect();
        const dx = (x - (box.left + box.width / 2)) * 0.28;
        const dy = (y - (box.top + box.height / 2)) * 0.38;
        magnet.style.transform = `translate(${dx}px, ${dy}px)`;
      }
    };
    const leave = () => {
      document.body.dataset.pointer = "";
      if (magnet) magnet.style.transform = "";
      magnet = null;
    };

    frame = requestAnimationFrame(loop);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div aria-hidden className="cursor-layer pointer-events-none fixed inset-0 z-[70]">
      <div id="cursor-ring" className="absolute -left-5 -top-5 will-change-transform">
        <div className="cursor-ring grid size-10 place-items-center rounded-full border border-brass transition-[scale,background-color,border-color] duration-300 ease-out-soft">
          <span id="cursor-label" className="text-[0.42rem] font-semibold tracking-wide text-night" />
        </div>
      </div>
      <div id="cursor-dot" className="absolute -left-[3px] -top-[3px] size-1.5 rounded-full bg-brass will-change-transform" />
    </div>
  );
}
