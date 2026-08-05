import Image from "next/image";

export function Hero() {
  return (
    <section className="relative h-[52vh] min-h-[320px] w-full overflow-hidden sm:h-[62vh] sm:min-h-[420px] lg:h-[70vh]">
      <Image
        src="/images/tourist_with_green_car.jpg"
        alt="Safari vehicle on the plains with a mountain rising above the clouds"
        fill
        priority
        className="animate-fade-in object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />
    </section>
  );
}
