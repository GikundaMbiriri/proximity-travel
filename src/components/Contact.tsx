import Image from "next/image";
import { Logo } from "./Header";

function EnvelopeIcon() {
  return (
    <svg className="mt-0.5 size-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 7l9 7 9-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="mt-0.5 size-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.6 10.8c1.4 2.7 3.9 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="size-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.4 1.3 4.9L2 22l5.3-1.3A9.9 9.9 0 0 0 12 22c5.5 0 10-4.5 10-10S17.5 2 12 2zm5.2 14.2c-.2.6-1.2 1.1-1.9 1.2-.5.1-1.1.1-1.8-.1-1.7-.5-3.7-1.9-5.2-3.9-1.1-1.5-1.7-3-1.8-3.5-.2-.8.1-1.5.5-1.9.2-.2.5-.3.8-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.2 0 .4-.1.6l-.4.5c-.1.2-.3.3-.1.6.4.7 1.2 1.5 2 2 .7.5 1.3.7 1.6.8.2.1.4 0 .5-.1l.7-.8c.2-.2.4-.1.6 0l1.8.9c.2.1.4.2.4.4 0 .1 0 .5-.2.7z" />
    </svg>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative min-h-[640px] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/tourist_camera.jpg"
          alt="Couple walking along a pier toward overwater bungalows"
          fill
          className="object-cover object-[center_40%]"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative mx-auto max-w-[1200px] px-4 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="animate-fade-up delay-100 w-full max-w-md rounded-2xl bg-navy px-6 py-8 text-white shadow-2xl sm:px-8 sm:py-10">
          <h2 className="font-serif text-3xl tracking-wide sm:text-4xl">
            LET&apos;S <em className="italic">TALK</em>
          </h2>

          <ul className="mt-6 space-y-3 text-sm text-white/90">
            <li className="flex items-start gap-3">
              <EnvelopeIcon />
              <a
                href="mailto:travel@proximitytravel.com"
                className="hover:text-white"
              >
                travel@proximitytravel.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <PhoneIcon />
              <div>
                <p className="text-white/70">Contact Number</p>
                <a href="tel:+254114776383" className="hover:text-white">
                  +254 114 776 383
                </a>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex items-center gap-2 text-white/90">
                <FacebookIcon />
                <InstagramIcon />
              </span>
              <span className="text-sm">
                @proximitytravel · @proximitytours
              </span>
            </li>
          </ul>

          <form className="mt-8 space-y-3" action="#" method="post">
            <label className="sr-only" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Name"
              className="w-full rounded-md border border-white/30 bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-white/45 outline-none transition focus:border-white"
            />
            <label className="sr-only" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Email"
              className="w-full rounded-md border border-white/30 bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-white/45 outline-none transition focus:border-white"
            />
            <label className="sr-only" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Message"
              className="w-full resize-none rounded-md border border-white/30 bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-white/45 outline-none transition focus:border-white"
            />

            <div className="flex items-center justify-between pt-2">
              <button
                type="submit"
                className="rounded-md bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand transition hover:bg-white/90"
              >
                Send
              </button>
              <a
                href="https://wa.me/254114776383"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="flex size-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md transition hover:brightness-110"
              >
                <WhatsAppIcon />
              </a>
            </div>
          </form>

          <div className="mt-10 flex justify-center border-t border-white/15 pt-6">
            <Logo light />
          </div>
        </div>
      </div>
    </section>
  );
}
