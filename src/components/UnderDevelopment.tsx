const LAPTOP_SCREEN = "/placeholders/laptop-screen.svg";

export function UnderDevelopment() {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-16 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="animate-fade-up max-w-xl">
          <h2 className="font-serif text-[2rem] leading-tight text-foreground sm:text-[2.6rem]">
            Website{" "}
            <em className="italic text-foreground/90">under development</em>
          </h2>

          <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-muted sm:text-base">
            <p>
              Our full site is being carefully crafted — just like the journeys
              we design. We&apos;re refining every detail so your next adventure
              feels as seamless online as it does on the ground.
            </p>
            <p>
              In the meantime, we&apos;d love to hear from you. Reach out for a
              free quote, trip ideas, or a conversation about where you want to
              go next.
            </p>
            <p>
              Immersive travel is our heartbeat — and we can&apos;t wait to
              share more soon.
            </p>
            <p className="pt-2">
              Warmly,
              <br />
              <strong className="font-semibold text-foreground">
                The Proximity Travel Team
              </strong>
            </p>
          </div>
        </div>

        <div className="animate-fade-up delay-200 flex justify-center lg:justify-end">
          <div className="animate-soft-float relative w-full max-w-[420px]">
            <div className="rounded-[1.1rem] border border-[#c8c8c8] bg-gradient-to-b from-[#e8e8e8] to-[#bdbdbd] p-2.5 shadow-[0_25px_50px_-20px_rgba(0,0,0,0.35)] sm:p-3">
              <div
                className="relative aspect-[16/10] overflow-hidden rounded-md bg-navy bg-cover bg-center"
                style={{ backgroundImage: `url('${LAPTOP_SCREEN}')` }}
                role="img"
                aria-label="Preview of the upcoming Proximity Travel website"
              >
                <div className="absolute inset-x-0 top-0 flex items-center gap-1.5 bg-white/95 px-3 py-2">
                  <span className="size-1.5 rounded-full bg-brand/80" />
                  <span className="size-1.5 rounded-full bg-muted/40" />
                  <span className="size-1.5 rounded-full bg-muted/40" />
                  <span className="ml-2 text-[0.5rem] font-semibold uppercase tracking-widest text-muted">
                    Proximity Travel
                  </span>
                </div>
              </div>
              <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-[#9a9a9a]" />
            </div>
            <p className="mt-3 text-center text-[0.65rem] uppercase tracking-[0.18em] text-muted/70">
              Placeholder mockup
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
