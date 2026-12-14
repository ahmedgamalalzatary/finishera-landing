import type { FinishLevel } from "@/lib/quote";

/** The facts of each project. The words for each language live in src/i18n under work.projects[id]. */
export const PROJECTS = [
  { id: "soft-living", finish: "super-lux", weeks: 6, image: "/images/work/living.jpg" },
  { id: "tv-wall", finish: "super-lux", weeks: 5, image: "/images/work/tv-wall.jpg" },
  { id: "dining", finish: "ultra-lux", weeks: 6, image: "/images/work/dining.jpg" },
  { id: "bedroom", finish: "super-lux", weeks: 4, image: "/images/work/bedroom.jpg" },
  { id: "bath", finish: "super-lux", weeks: 3, image: "/images/work/bath.jpg" },
  { id: "handover", finish: "lux", weeks: 8, image: "/images/work/handover-living.jpg" },
  { id: "kitchen", finish: "lux", weeks: 4, image: "/images/work/kitchen.jpg" },
] as const satisfies readonly { id: string; finish: FinishLevel; weeks: number; image: string }[];

export type ProjectId = (typeof PROJECTS)[number]["id"];
