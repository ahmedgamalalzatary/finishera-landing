export const UNIT_TYPES = [
  { value: "apartment", factor: 1 },
  { value: "duplex", factor: 1.08 },
  { value: "villa", factor: 1.15 },
  { value: "office", factor: 0.95 },
  { value: "clinic", factor: 1.1 },
] as const;

export const CURRENT_STATES = [
  { value: "core-shell", factor: 1 },
  { value: "semi-finished", factor: 0.75 },
  { value: "renovation", factor: 1.1 },
] as const;

export const FINISH_LEVELS = [
  { value: "standard", rate: [6_000, 8_000], pace: 0.8 },
  { value: "lux", rate: [8_000, 9_000], pace: 1 },
  { value: "super-lux", rate: [9_500, 14_000], pace: 1.3 },
  { value: "ultra-lux", rate: [15_000, 20_000], pace: 1.6 },
] as const;

export const LOCATIONS = [
  { value: "sheikh-zayed" },
  { value: "october" },
  { value: "new-giza" },
  { value: "zayed-compounds" },
  { value: "new-cairo" },
  { value: "new-capital" },
  { value: "north-coast" },
  { value: "other" },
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

/** "1.25M" / "850K" in English, "1.25 مليون" / "850 ألف" in Arabic: the patterns come from the dictionary. */
export function formatEGP(value: number, units: { million: string; thousand: string }): string {
  if (value >= 1_000_000) return units.million.replace("{n}", String(Math.round(value / 10_000) / 100));
  return units.thousand.replace("{n}", String(Math.round(value / 1_000)));
}

export function normalizePhone(raw: string): string | null {
  let digits = raw.replace(/[\s\-().]/g, "");
  if (digits.startsWith("+20")) digits = `0${digits.slice(3)}`;
  else if (digits.startsWith("0020")) digits = `0${digits.slice(4)}`;
  return /^01[0125]\d{8}$/.test(digits) ? digits : null;
}

export type QuoteErrors = Partial<Record<keyof QuoteInput, string>>;

export type QuoteMessages = {
  unitType: string;
  currentState: string;
  finishLevel: string;
  area: string;
  location: string;
  name: string;
  phoneMissing: string;
  phoneInvalid: string;
};

export function validateQuote(
  input: Partial<QuoteInput> & Pick<QuoteInput, "area" | "name" | "phone">,
  messages: QuoteMessages,
): QuoteErrors {
  const errors: QuoteErrors = {};
  if (!input.unitType) errors.unitType = messages.unitType;
  if (!input.currentState) errors.currentState = messages.currentState;
  if (!input.finishLevel) errors.finishLevel = messages.finishLevel;
  if (!areaInRange(input.area)) errors.area = messages.area;
  if (!input.location) errors.location = messages.location;
  if (input.name.trim().length < 2) errors.name = messages.name;
  if (!input.phone.trim()) errors.phone = messages.phoneMissing;
  else if (!normalizePhone(input.phone)) errors.phone = messages.phoneInvalid;
  return errors;
}
