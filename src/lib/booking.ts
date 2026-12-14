import { ar } from "@/i18n/ar";
import { en } from "@/i18n/en";
import {
  CURRENT_STATES,
  FINISH_LEVELS,
  LOCATIONS,
  UNIT_TYPES,
  estimateQuote,
  formatEGP,
  normalizePhone,
  validateQuote,
  type CurrentState,
  type FinishLevel,
  type Location,
  type UnitType,
} from "@/lib/quote";

/** What the planner sends when a visitor asks for a site visit. */
export type BookingRequest = {
  lang: "ar" | "en";
  unitType?: string;
  currentState?: string;
  finishLevel?: string;
  area: number;
  location?: string;
  extras: string[];
  start: string;
  name: string;
  phone: string;
  notes: string;
  /** Hidden field people never see; bots fill it in. */
  website?: string;
};

export type Booking = {
  lang: "ar" | "en";
  unitType: UnitType;
  currentState: CurrentState;
  finishLevel: FinishLevel;
  area: number;
  location: Location;
  extras: string[];
  start: string;
  name: string;
  phone: string;
  notes: string;
  reference: string;
};

const oneOf = <T extends string>(list: readonly { value: T }[], value: unknown) =>
  list.find((item) => item.value === value)?.value;

/** Collapse whitespace (no line breaks in headers) and cap the length. */
const clean = (value: unknown, max: number) =>
  String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

/**
 * Check a request the same way the planner does, plus what only the server can enforce:
 * known values only, bounded text, and the bot trap. Returns null for anything that does not pass.
 */
export function parseBooking(raw: BookingRequest): Booking | null {
  if (!raw || typeof raw !== "object" || clean(raw.website, 200)) return null;
  const lang = raw.lang === "en" ? "en" : "ar";
  const t = lang === "en" ? en.quote : ar.quote;

  const unitType = oneOf(UNIT_TYPES, raw.unitType);
  const currentState = oneOf(CURRENT_STATES, raw.currentState);
  const finishLevel = oneOf(FINISH_LEVELS, raw.finishLevel);
  const location = oneOf(LOCATIONS, raw.location);
  const area = Number(raw.area);
  const name = clean(raw.name, 80);
  const phone = clean(raw.phone, 30);
  if (Object.keys(validateQuote({ unitType, currentState, finishLevel, area, location, name, phone }, t.errors)).length) return null;

  const extras = Array.isArray(raw.extras) ? t.extras.filter((extra) => raw.extras.includes(extra)) : [];
  const start = t.starts.includes(raw.start) ? raw.start : t.starts[0];
  const digits = normalizePhone(phone)!;

  return {
    lang,
    unitType: unitType!,
    currentState: currentState!,
    finishLevel: finishLevel!,
    area,
    location: location!,
    extras,
    start,
    name,
    phone: digits,
    notes: String(raw.notes ?? "").trim().slice(0, 1000),
    reference: `FN-${digits.slice(-4)}${area % 100}`,
  };
}

/** The email the office receives: Arabic first, with the English term beside each answer. */
export function bookingEmail(booking: Booking) {
  const a = ar.quote;
  const e = en.quote;
  const estimate = estimateQuote(booking);
  const both = (arabic: string, english: string) => (arabic === english ? arabic : `${arabic} (${english})`);

  const rows: [string, string][] = [
    ["الاسم / Name", booking.name],
    ["الموبايل / Mobile", booking.phone],
    ["نوع الوحدة / Space", both(a.units[booking.unitType], e.units[booking.unitType])],
    ["المساحة / Area", `${booking.area} m²`],
    ["الموقع / Location", both(a.locations[booking.location], e.locations[booking.location])],
    ["الحالة / Condition", both(a.states[booking.currentState].label, e.states[booking.currentState].label)],
    ["التشطيب / Finish", both(a.levels[booking.finishLevel].label, e.levels[booking.finishLevel].label)],
    ["الإضافات / Add-ons", booking.extras.join("، ") || "—"],
    ["البدء / Start", booking.start],
    [
      "التقدير / Estimate",
      estimate ? `${formatEGP(estimate.low, e)} – ${formatEGP(estimate.high, e)} EGP, ~${estimate.weeks} weeks` : "—",
    ],
    ["لغة الموقع / Site language", booking.lang === "ar" ? "العربية" : "English"],
  ];

  const text = [
    `طلب معاينة جديد ${booking.reference}`,
    `New site visit request ${booking.reference}`,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "ملاحظات / Notes:",
    booking.notes || "—",
  ].join("\n");

  return {
    subject: `طلب معاينة ${booking.reference} | ${booking.name} | ${booking.phone}`,
    text,
  };
}
