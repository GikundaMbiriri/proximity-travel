export function Hero() {
  return (
    <section
      className="relative h-[52vh] min-h-[320px] w-full overflow-hidden bg-[#C4A574] bg-cover bg-center sm:h-[62vh] sm:min-h-[420px] lg:h-[70vh]"
      style={{ backgroundImage: "url('/placeholders/hero.svg')" }}
      role="img"
      aria-label="Safari vehicle on the plains with a mountain rising above the clouds"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />
    </section>
  );
}
