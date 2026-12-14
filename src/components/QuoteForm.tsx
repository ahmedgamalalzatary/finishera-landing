"use client";

import { Lines } from "@/components/Text";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AREA_MAX,
  AREA_MIN,
  CURRENT_STATES,
  FINISH_LEVELS,
  LOCATIONS,
  UNIT_TYPES,
  estimateQuote,
  formatEGP,
  validateQuote,
  type CurrentState,
  type FinishLevel,
  type Location,
  type QuoteErrors,
  type QuoteInput,
  type UnitType,
} from "@/lib/quote";
import { bookVisit } from "@/app/actions/book-visit";
import type { Dict } from "@/i18n/en";
import { fill } from "@/i18n/fill";

/** Which answers each step collects. Labels and titles come from the dictionary, in the same order. */
const STEP_FIELDS: (keyof QuoteInput)[][] = [["unitType"], ["area", "location"], ["currentState"], ["finishLevel"], ["name", "phone"]];

const SWATCHES: Record<FinishLevel, string> = {
  standard: "/images/swatch-standard.jpg",
  lux: "/images/swatch-lux.jpg",
  "super-lux": "/images/swatch-super-lux.jpg",
  "ultra-lux": "/images/swatch-ultra-lux.jpg",
};

type Form = {
  unitType?: UnitType;
  currentState?: CurrentState;
  finishLevel?: FinishLevel;
  area: number;
  location?: Location;
  extras: string[];
  start: string;
  name: string;
  phone: string;
  notes: string;
};

export function QuoteForm({ t, lang }: { t: Dict["quote"]; lang: "ar" | "en" }) {
  const EMPTY: Form = { area: 150, extras: [], start: t.starts[0], name: "", phone: "", notes: "" };
  const STEPS = t.steps.map((item, index) => ({ ...item, fields: STEP_FIELDS[index] }));
  const money = (value: number) => formatEGP(value, t);
  const [form, setForm] = useState<Form>(EMPTY);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [sent, setSent] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const trapRef = useRef<HTMLInputElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  // Move focus to the new question only after the visitor has started using the planner.
  const [engaged, setEngaged] = useState(false);

  const estimate = estimateQuote(form);

  useEffect(() => {
    if (engaged) headingRef.current?.focus({ preventScroll: true });
  }, [step, sent, engaged]);

  const update = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (key in errors) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const goTo = (index: number) => {
    setEngaged(true);
    setErrors({});
    setStep(index);
  };

  const stepErrors = (index: number, values: Form = form) => {
    const all = validateQuote(values, t.errors);
    return Object.fromEntries(STEPS[index].fields.filter((field) => all[field]).map((field) => [field, all[field]])) as QuoteErrors;
  };

  const next = (values: Form = form) => {
    const found = stepErrors(step, values);
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }
    if (step < STEPS.length - 1) {
      goTo(step + 1);
      return;
    }
    // Last step: email the request to the office, then show the confirmation.
    setEngaged(true);
    setSending(true);
    setSendFailed(false);
    bookVisit({ lang, ...values, website: trapRef.current?.value })
      .then((result) => (result.ok ? setSent(result.reference) : setSendFailed(true)))
      .catch(() => setSendFailed(true))
      .finally(() => setSending(false));
  };

  /** Single-choice steps move on as soon as a choice is made. */
  const choose = <K extends "unitType" | "currentState">(key: K, value: Form[K]) => {
    const values = { ...form, [key]: value };
    setForm(values);
    window.setTimeout(() => next(values), 280);
  };

  const reachable = (index: number) =>
    index <= step || STEPS.slice(0, index).every((_, i) => !Object.keys(stepErrors(i)).length);

  const reset = () => {
    setForm(EMPTY);
    setSent(null);
    goTo(0);
  };

  const edit = (index: number) => (!sent && reachable(index) ? () => goTo(index) : undefined);

  return (
    <section id="quote" aria-labelledby="quote-title" className="mx-auto max-w-[90rem] px-5 py-24 md:px-10 md:py-36">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 id="quote-title" data-lines className="type-serif text-[clamp(2.6rem,6vw,5.5rem)]">
          <Lines lines={[t.title[0], <em key="b">{t.title[1]}</em>]} />
        </h2>
        <p data-reveal className="max-w-[44ch] text-lg text-gypsum/75">
          {t.intro}
        </p>
      </div>

      <div data-reveal className="mt-12 grid overflow-hidden rounded-lg shadow-[0_40px_120px_-50px_rgba(0,0,0,0.8)] md:mt-16 lg:grid-cols-[1fr_24rem]">
        {/* The planner */}
        <div className="flex min-h-[38rem] flex-col bg-white text-ink">
          {sent ? (
            <div className="flex flex-1 flex-col justify-center p-7 md:p-14">
              <p aria-hidden className="grid size-14 place-items-center rounded-full bg-brass text-night">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
              </p>
              <h3 ref={headingRef} tabIndex={-1} className="type-wide mt-8 text-3xl font-bold outline-none md:text-5xl">
                {t.sentTitle}
              </h3>
              <p className="mt-5 max-w-[50ch] text-lg text-ink/75">
                {fill(t.sentBody, { name: form.name.trim().split(/\s+/)[0], phone: form.phone.trim() })}{" "}
                <strong dir="ltr" className="whitespace-nowrap text-ink">{sent}</strong>.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-10 inline-flex h-12 w-fit items-center rounded-full border border-ink/25 px-6 font-medium transition-colors hover:border-ink"
              >
                {t.again}
              </button>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                next();
              }}
              className="flex flex-1 flex-col"
            >
              {/* Bot trap: hidden from people and screen readers, filled in only by bots. */}
              <input ref={trapRef} name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              <nav aria-label={t.stepsLabel} className="border-b border-line px-5 md:px-10">
                <ol className="flex gap-1.5 py-4 md:gap-2">
                  {STEPS.map((item, index) => {
                    const done = index < step;
                    const current = index === step;
                    return (
                      <li key={item.label} className="min-w-0 flex-1">
                        <button
                          type="button"
                          disabled={!reachable(index)}
                          onClick={() => goTo(index)}
                          aria-current={current ? "step" : undefined}
                          className="group flex w-full flex-col gap-2.5 rounded-sm py-1 text-start disabled:cursor-not-allowed"
                        >
                          <span
                            aria-hidden
                            className={`h-1 w-full rounded-full transition-colors duration-500 ${done ? "bg-ink" : current ? "bg-brass" : "bg-line"}`}
                          />
                          <span
                            className={`truncate text-xs font-medium sm:text-sm ${current ? "text-ink" : done ? "text-ink/70 group-hover:text-ink" : "text-ink/40"}`}
                          >
                            <span className="sr-only">{fill(t.stepSr, { n: index + 1 })}</span>
                            {item.label}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              <div
                key={step}
                className="flex-1 animate-[step-in_450ms_var(--ease-out-soft)] px-5 py-9 motion-reduce:animate-none md:px-10 md:py-12"
              >
                <p className="text-ink/55">{fill(t.stepOf, { n: step + 1, total: STEPS.length })}</p>
                <h3
                  ref={headingRef}
                  tabIndex={-1}
                  className="type-wide mt-2 text-[clamp(1.75rem,3vw,2.6rem)] font-bold leading-tight outline-none"
                >
                  {STEPS[step].title}
                </h3>

                <div className="mt-8 md:mt-10">
                  {step === 0 && (
                    <Choices error={errors.unitType} className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
                      {UNIT_TYPES.map((unit) => (
                        <Tile key={unit.value} selected={form.unitType === unit.value} onClick={() => choose("unitType", unit.value)}>
                          <UnitIcon type={unit.value} />
                          <span className="mt-6 font-semibold leading-snug">{t.units[unit.value]}</span>
                        </Tile>
                      ))}
                    </Choices>
                  )}

                  {step === 1 && (
                    <div className="space-y-10">
                      <div>
                        <label htmlFor="area" className="text-lg font-semibold">
                          {t.area}
                        </label>
                        <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-5">
                          <div dir="ltr" className="flex items-baseline gap-2">
                            {/* A hidden copy of the number sizes the field to its digits. */}
                            <span className="type-display inline-grid text-6xl md:text-7xl">
                              <span aria-hidden className="invisible col-start-1 row-start-1 whitespace-pre px-0.5 pb-1">
                                {Number.isNaN(form.area) ? "00" : form.area}
                              </span>
                              <input
                                id="area"
                                type="number"
                                inputMode="numeric"
                                min={AREA_MIN}
                                max={AREA_MAX}
                                value={Number.isNaN(form.area) ? "" : form.area}
                                onChange={(event) => update("area", event.target.valueAsNumber)}
                                aria-invalid={errors.area ? true : undefined}
                                aria-describedby={errors.area ? "area-error" : undefined}
                                className="col-start-1 row-start-1 w-0 min-w-full border-b-2 border-ink/15 bg-transparent px-0.5 pb-1 outline-none transition-colors [appearance:textfield] focus:border-brass aria-invalid:border-red-700 [&::-webkit-inner-spin-button]:appearance-none"
                              />
                            </span>
                            <span className="type-wide text-2xl font-bold text-ink/50">{t.sqm}</span>
                          </div>
                          <input
                            type="range"
                            aria-label={t.areaRange}
                            min={AREA_MIN}
                            max={600}
                            step={5}
                            value={Math.min(600, Number.isNaN(form.area) ? AREA_MIN : form.area)}
                            onChange={(event) => update("area", event.target.valueAsNumber)}
                            className="h-2 min-w-56 flex-1 cursor-pointer accent-ink"
                          />
                        </div>
                        {errors.area && (
                          <p id="area-error" className="mt-3 font-medium text-red-700">
                            {errors.area}
                          </p>
                        )}
                      </div>
                      <fieldset>
                        <legend className="text-lg font-semibold">{t.location}</legend>
                        <Choices error={errors.location} className="mt-4 flex flex-wrap gap-2.5">
                          {LOCATIONS.map((location) => (
                            <Pill key={location.value} selected={form.location === location.value} onClick={() => update("location", location.value)}>
                              {t.locations[location.value]}
                            </Pill>
                          ))}
                        </Choices>
                      </fieldset>
                    </div>
                  )}

                  {step === 2 && (
                    <Choices error={errors.currentState} className="grid gap-3 md:grid-cols-3">
                      {CURRENT_STATES.map((state) => (
                        <Tile key={state.value} selected={form.currentState === state.value} onClick={() => choose("currentState", state.value)}>
                          <span>
                            <span className="type-wide block text-xl font-bold">{t.states[state.value].label}</span>
                            <span className="mt-2 block text-sm opacity-70">{t.states[state.value].hint}</span>
                          </span>
                          <span className="mt-8 text-sm font-medium">
                            {state.factor === 1
                              ? t.basePrice
                              : state.factor < 1
                                ? fill(t.less, { n: Math.round((1 - state.factor) * 100) })
                                : fill(t.more, { n: Math.round((state.factor - 1) * 100) })}
                          </span>
                        </Tile>
                      ))}
                    </Choices>
                  )}

                  {step === 3 && (
                    <div className="space-y-10">
                      <Choices error={errors.finishLevel} className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                        {FINISH_LEVELS.map((level) => {
                          const selected = form.finishLevel === level.value;
                          return (
                            <button
                              key={level.value}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => update("finishLevel", level.value)}
                              className={`group overflow-hidden rounded-md border text-start transition-[border-color,box-shadow] duration-300 ${selected ? "border-ink shadow-[0_0_0_2px_var(--color-ink)]" : "border-line hover:border-ink/40"}`}
                            >
                              <span className="relative block aspect-[4/3] overflow-hidden">
                                <Image
                                  src={SWATCHES[level.value]}
                                  alt=""
                                  fill
                                  sizes="(min-width: 1280px) 14vw, 45vw"
                                  className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                                />
                                {selected && (
                                  <span aria-hidden className="absolute end-3 top-3 grid size-8 place-items-center rounded-full bg-ink text-gypsum">
                                    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4">
                                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                                    </svg>
                                  </span>
                                )}
                              </span>
                              <span className="block p-4">
                                <span className="block font-semibold">{t.levels[level.value].label}</span>
                                <span className="mt-1 block text-sm text-ink/60">{t.levels[level.value].hint}</span>
                                <span className="mt-3 block text-sm font-medium">
                                  {fill(t.rate, { low: level.rate[0].toLocaleString("en"), high: level.rate[1].toLocaleString("en") })}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </Choices>
                      <fieldset>
                        <legend className="text-lg font-semibold">{t.extrasTitle}</legend>
                        <p className="mt-1 text-ink/60">{t.extrasHint}</p>
                        <div className="mt-4 flex flex-wrap gap-2.5">
                          {t.extras.map((extra) => {
                            const on = form.extras.includes(extra);
                            return (
                              <Pill
                                key={extra}
                                selected={on}
                                onClick={() => update("extras", on ? form.extras.filter((item) => item !== extra) : [...form.extras, extra])}
                              >
                                <span aria-hidden className="me-1.5">
                                  {on ? "✓" : "+"}
                                </span>
                                {extra}
                              </Pill>
                            );
                          })}
                        </div>
                      </fieldset>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
                      <Line id="name" label={t.name} error={errors.name}>
                        <input
                          id="name"
                          autoComplete="name"
                          value={form.name}
                          onChange={(event) => update("name", event.target.value)}
                          aria-invalid={errors.name ? true : undefined}
                          aria-describedby={errors.name ? "name-error" : undefined}
                          className={lineInput}
                        />
                      </Line>
                      <Line id="phone" label={t.phone} error={errors.phone}>
                        <input
                          id="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="01X XXXX XXXX"
                          dir="ltr"
                          value={form.phone}
                          onChange={(event) => update("phone", event.target.value)}
                          aria-invalid={errors.phone ? true : undefined}
                          aria-describedby={errors.phone ? "phone-error" : undefined}
                          className={lineInput}
                        />
                      </Line>
                      <fieldset className="sm:col-span-2">
                        <legend className="font-semibold">{t.startTitle}</legend>
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          {t.starts.map((option) => (
                            <Pill key={option} selected={form.start === option} onClick={() => update("start", option)}>
                              {option}
                            </Pill>
                          ))}
                        </div>
                      </fieldset>
                      <Line id="notes" label={t.notes} className="sm:col-span-2">
                        <textarea
                          id="notes"
                          rows={2}
                          placeholder={t.notesPlaceholder}
                          value={form.notes}
                          onChange={(event) => update("notes", event.target.value)}
                          className={`${lineInput} resize-none`}
                        />
                      </Line>
                    </div>
                  )}
                </div>
              </div>

              {sendFailed && (
                <p role="alert" className="mx-5 mb-4 rounded-md bg-red-50 px-4 py-3 font-medium text-red-800 md:mx-10">
                  {t.sendError}{" "}
                  <a href="tel:+201505336443" dir="ltr" className="whitespace-nowrap underline underline-offset-4">
                    0150 533 6443
                  </a>
                </p>
              )}
              <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-5 md:px-10">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => goTo(step - 1)}
                    className="inline-flex h-12 items-center rounded-full px-4 font-medium text-ink/70 transition-colors hover:text-ink"
                  >
                    {t.back}
                  </button>
                ) : (
                  <span />
                )}
                <div className="flex items-center gap-5">
                  {estimate && (
                    <p className="hidden text-sm text-ink/60 sm:block lg:hidden">
                      {money(estimate.low)} – {money(estimate.high)}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={sending}
                    className={`inline-flex h-13 disabled:cursor-wait disabled:opacity-70 items-center rounded-full px-8 font-semibold transition-colors ${step === STEPS.length - 1 ? "bg-brass text-night hover:bg-brass-soft" : "bg-ink text-gypsum hover:bg-night"}`}
                  >
                    {sending ? t.sending : step === STEPS.length - 1 ? t.submit : t.next}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* The spec sheet fills in as the client answers */}
        <aside aria-label={t.spec} className="flex flex-col bg-ink p-7 text-gypsum md:p-9">
          <div className="flex items-baseline justify-between">
            <h3 className="type-wide text-xl font-bold">{t.spec}</h3>
            {sent && <p className="text-sm font-medium text-brass">{sent}</p>}
          </div>
          <dl className="mt-6 flex-1 divide-y divide-dashed divide-gypsum/15 border-y border-dashed border-gypsum/15">
            <SpecRow t={t} term={t.specRows.space} value={form.unitType && t.units[form.unitType]} onEdit={edit(0)} />
            <SpecRow t={t} term={t.specRows.area} value={step > 1 || form.location ? `${form.area} ${t.sqm}` : undefined} onEdit={edit(1)} />
            <SpecRow t={t} term={t.specRows.location} value={form.location && t.locations[form.location]} onEdit={edit(1)} />
            <SpecRow t={t} term={t.specRows.condition} value={form.currentState && t.states[form.currentState].label} onEdit={edit(2)} />
            <SpecRow t={t} term={t.specRows.finish} value={form.finishLevel && t.levels[form.finishLevel].label} onEdit={edit(3)} />
            <SpecRow t={t} term={t.specRows.extras} value={form.extras.length ? form.extras.join(t.listSep) : undefined} />
          </dl>
          <div aria-live="polite" className="mt-8">
            <p className="text-sm text-gypsum/60">{t.estimateTitle}</p>
            {estimate ? (
              <>
                <p className="type-display mt-2 text-[2.6rem] leading-none text-brass">
                  <span className="block">
                    {money(estimate.low)}
                    <span className="type-wide text-[0.5em] font-bold text-gypsum/45"> {t.to}</span>
                  </span>
                  <span className="block">{money(estimate.high)}</span>
                </p>
                <p className="mt-3">{fill(t.weeks, { n: estimate.weeks })}</p>
              </>
            ) : (
              <p className="mt-2 text-gypsum/80">{t.estimateEmpty}</p>
            )}
            <p className="mt-6 text-sm leading-relaxed text-gypsum/50">
              {t.estimateNote}
            </p>
          </div>
        </aside>
      </div>

      <p className="mt-8 text-gypsum/70">
        {t.callPrefix}{" "}
        <a href="tel:+201505336443" dir="ltr" className="font-semibold text-gypsum underline decoration-brass decoration-2 underline-offset-4">
          0150 533 6443
        </a>
        {t.callSuffix}
      </p>
    </section>
  );
}

const lineInput =
  "w-full border-b-2 border-ink/15 bg-transparent pb-2.5 pt-1 text-xl outline-none transition-colors placeholder:text-ink/30 focus:border-brass aria-invalid:border-red-700";

function Choices({ error, className, children }: { error?: string; className: string; children: ReactNode }) {
  return (
    <>
      <div className={className}>{children}</div>
      {error && (
        <p role="alert" className="mt-4 font-medium text-red-700">
          {error}
        </p>
      )}
    </>
  );
}

function Tile({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex min-h-40 flex-col items-start justify-between rounded-md border p-5 text-start transition-colors duration-300 ${selected ? "border-ink bg-ink text-gypsum" : "border-line bg-gypsum/40 hover:border-ink/40 hover:bg-gypsum"}`}
    >
      {children}
    </button>
  );
}

function Pill({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center rounded-full border px-4.5 font-medium transition-colors ${selected ? "border-ink bg-ink text-gypsum" : "border-line hover:border-ink/40"}`}
    >
      {children}
    </button>
  );
}

function Line({
  id,
  label,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-2 font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

function SpecRow({ t, term, value, onEdit }: { t: Dict["quote"]; term: string; value?: string; onEdit?: () => void }) {
  return (
    <div className="flex items-baseline gap-4 py-3.5">
      <dt className="w-24 shrink-0 text-sm text-gypsum/55">{term}</dt>
      <dd className={`flex-1 ${value ? "font-medium" : "text-gypsum/35"}`}>{value ?? t.notChosen}</dd>
      {value && onEdit && (
        <button
          type="button"
          onClick={onEdit}
          className="text-sm text-gypsum/55 underline-offset-4 transition-colors hover:text-brass hover:underline"
        >
          {t.edit}
          <span className="sr-only"> {term}</span>
        </button>
      )}
    </div>
  );
}

function UnitIcon({ type }: { type: UnitType }) {
  const paths: Record<UnitType, ReactNode> = {
    apartment: (
      <>
        <path d="M7 37V6h20v31" />
        <path d="M3 37h34" />
        <path d="M12 12h3M19 12h3M12 18h3M19 18h3M12 24h3M19 24h3" />
        <path d="M15 37v-6h4v6" />
      </>
    ),
    duplex: (
      <>
        <path d="M5 37V9h26v28" />
        <path d="M3 37h34M5 23h26" />
        <path d="M10 37v-4h5v-4h5v-4h5" />
        <path d="M11 14h4M21 14h4" />
      </>
    ),
    villa: (
      <>
        <path d="M3 18 20 5l17 13" />
        <path d="M7 15v22h26V15" />
        <path d="M3 37h34" />
        <path d="M16 37v-9h8v9" />
      </>
    ),
    office: (
      <>
        <path d="M4 37V12h14v25M18 37V4h18v33" />
        <path d="M2 37h36" />
        <path d="M23 10h3M29 10h3M23 16h3M29 16h3M23 22h3M29 22h3M8 18h6M8 24h6" />
      </>
    ),
    clinic: (
      <>
        <rect x="5" y="8" width="30" height="29" rx="1" />
        <path d="M3 37h34" />
        <path d="M20 15v12M14 21h12" />
      </>
    ),
  };
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 40"
      className="size-10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[type]}
    </svg>
  );
}
