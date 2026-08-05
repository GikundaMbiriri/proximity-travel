import Image from "next/image";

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
          <div className="animate-soft-float relative w-full max-w-[520px]">
            <Image
              src="/images/laptop_development.png"
              alt="Preview of the upcoming Proximity Travel website on a laptop"
              width={1200}
              height={900}
              className="h-auto w-full drop-shadow-2xl"
              sizes="(max-width: 768px) 90vw, 520px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
