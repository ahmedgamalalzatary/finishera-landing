import Image from "next/image";

const STEPS = [
  {
    title: "Site visit",
    body: "An engineer measures the unit, checks the walls, slab and pipes, and listens to how you want to live in it. Free, within 48 hours of your call.",
  },
  {
    title: "Design and fixed price",
    body: "You get 3D renders and an itemised bill of quantities. The price you sign is the price you pay; changes only happen if you ask for them.",
  },
  {
    title: "Finishing",
    body: "Our own crews handle plaster, plumbing, electrics, ceilings, floors and joinery. Every Thursday your site manager sends photos and the week's progress.",
  },
  {
    title: "Handover",
    body: "We clean, snag and walk the unit with you room by room. Everything we install carries a two-year warranty.",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-[90rem] px-5 py-24 md:px-10 md:py-36">
      <div className="grid gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <h2 id="about-title" className="type-display text-[clamp(2.2rem,5vw,4.5rem)]">
            One contract from bare walls to move-in day.
          </h2>
          <div className="mt-10 max-w-[60ch] space-y-5 text-lg text-ink/80">
            <p>
              Finishing a new unit in Egypt usually means a different contractor for every trade, a price that keeps
              moving, and weekends spent on site chasing people. Finishera replaces all of that with one team and one
              signed price.
            </p>
            <p>
              Since 2014 we have finished more than 300 apartments, villas and clinics, from New Cairo to Sahel. Our
              engineers design it, our own crews build it, and one site manager answers your calls until the day you
              get the keys.
            </p>
          </div>
        </div>

        <figure className="md:col-span-4 md:col-start-9">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <Image
              src="/images/craft.jpg"
              alt="A Finishera plasterer smoothing a fresh wall with a trowel"
              fill
              sizes="(min-width: 768px) 30vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 text-sm text-ink/60">
            Every wall is plastered twice and checked with a two-metre straightedge before paint.
          </figcaption>
        </figure>
      </div>

      <div className="mt-24 md:mt-32">
        <h3 className="type-wide text-2xl font-bold md:text-3xl">How a project runs</h3>
        <ol className="mt-10 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <p aria-hidden className="type-display text-5xl text-brass">
                {index + 1}
              </p>
              <h4 className="mt-5 text-xl font-semibold">{step.title}</h4>
              <p className="mt-3 text-ink/75">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
