export const UNIT_TYPES = [
  { value: "apartment", label: "Apartment", factor: 1 },
  { value: "duplex", label: "Duplex or penthouse", factor: 1.08 },
  { value: "villa", label: "Villa", factor: 1.15 },
  { value: "office", label: "Office", factor: 0.95 },
  { value: "clinic", label: "Clinic or shop", factor: 1.1 },
] as const;

export const CURRENT_STATES = [
  { value: "core-shell", label: "Bare concrete", hint: "Core and shell, nothing installed", factor: 1 },
  { value: "semi-finished", label: "Semi-finished", hint: "Plaster and pipes are in", factor: 0.75 },
  { value: "renovation", label: "Needs renovation", hint: "Old finishes to strip out first", factor: 1.1 },
] as const;

export const FINISH_LEVELS = [
  { value: "standard", label: "Standard", hint: "Ceramic floors, plastic paint, local fixtures", rate: [6_000, 8_000], pace: 0.8 },
  { value: "lux", label: "Lux", hint: "Porcelain, gypsum ceilings, branded fixtures", rate: [8_000, 9_000], pace: 1 },
  { value: "super-lux", label: "Super lux", hint: "Marble accents, hidden lighting, custom joinery", rate: [9_500, 14_000], pace: 1.3 },
  { value: "ultra-lux", label: "Ultra super lux", hint: "Imported marble, smart home, bespoke everything", rate: [15_000, 20_000], pace: 1.6 },
] as const;

export const LOCATIONS = [
  { value: "sheikh-zayed", label: "Sheikh Zayed" },
  { value: "october", label: "6th of October" },
  { value: "new-giza", label: "New Giza" },
  { value: "zayed-compounds", label: "Beverly Hills or Allegria" },
  { value: "new-cairo", label: "New Cairo" },
  { value: "new-capital", label: "New Administrative Capital" },
  { value: "north-coast", label: "North Coast" },
  { value: "other", label: "Somewhere else" },
] as const;

export type UnitType = (typeof UNIT_TYPES)[number]["value"];
export type CurrentState = (typeof CURRENT_STATES)[number]["value"];
export type FinishLevel = (typeof FINISH_LEVELS)[number]["value"];
export type Location = (typeof LOCATIONS)[number]["value"];

export const AREA_MIN = 40;
export const AREA_MAX = 2_000;

export type QuoteInput = {
  unitType?: UnitType;
  currentState?: CurrentState;
  finishLevel?: FinishLevel;
  area: number;
  location?: Location;
  name: string;
  phone: string;
};

export type Estimate = { low: number; high: number; weeks: number };

const roundTo10k = (value: number) => Math.round(value / 10_000) * 10_000;

const areaInRange = (area: number) => Number.isFinite(area) && area >= AREA_MIN && area <= AREA_MAX;

export function estimateQuote(
  input: Pick<QuoteInput, "area" | "unitType" | "currentState" | "finishLevel">,
): Estimate | null {
  const unit = UNIT_TYPES.find((u) => u.value === input.unitType);
  const state = CURRENT_STATES.find((s) => s.value === input.currentState);
  const finish = FINISH_LEVELS.find((f) => f.value === input.finishLevel);
  if (!unit || !state || !finish || !areaInRange(input.area)) return null;

  const factor = unit.factor * state.factor;
  const weeks = Math.min(52, Math.round(6 + (input.area / 25) * finish.pace * state.factor));
  return {
    low: roundTo10k(input.area * finish.rate[0] * factor),
    high: roundTo10k(input.area * finish.rate[1] * factor),
    weeks,
  };
}

export function formatEGP(value: number): string {
  if (value >= 1_000_000) {
    const millions = Math.round(value / 10_000) / 100;
    return `EGP ${millions}M`;
  }
  return `EGP ${Math.round(value / 1_000)}K`;
}

export function normalizePhone(raw: string): string | null {
  let digits = raw.replace(/[\s\-().]/g, "");
  if (digits.startsWith("+20")) digits = `0${digits.slice(3)}`;
  else if (digits.startsWith("0020")) digits = `0${digits.slice(4)}`;
  return /^01[0125]\d{8}$/.test(digits) ? digits : null;
}

export type QuoteErrors = Partial<Record<keyof QuoteInput, string>>;

export function validateQuote(input: Partial<QuoteInput> & Pick<QuoteInput, "area" | "name" | "phone">): QuoteErrors {
  const errors: QuoteErrors = {};
  if (!input.unitType) errors.unitType = "Choose the type of space.";
  if (!input.currentState) errors.currentState = "Choose what state the space is in today.";
  if (!input.finishLevel) errors.finishLevel = "Choose a finish level.";
  if (!areaInRange(input.area)) errors.area = "Enter an area between 40 and 2,000 m².";
  if (!input.location) errors.location = "Choose where the space is.";
  if (input.name.trim().length < 2) errors.name = "Enter your name.";
  if (!input.phone.trim()) errors.phone = "Enter a mobile number so the site manager can call you.";
  else if (!normalizePhone(input.phone)) errors.phone = "Enter an 11-digit Egyptian mobile number starting with 01.";
  return errors;
}
