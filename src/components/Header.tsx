const navLinks = [
  { label: "Destinations", href: "#", hasDropdown: true },
  { label: "Travel Style", href: "#", hasDropdown: true },
  { label: "Trips", href: "#" },
  { label: "Why Us", href: "#" },
  { label: "Sustainability", href: "#" },
];

function ChevronDown() {
  return (
    <svg
      className="ml-1 inline-block size-3 opacity-70"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden
    >
      <path
        d="M2.5 4.5L6 8L9.5 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="size-5" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.6 10.8c1.4 2.7 3.9 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="size-5" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M3 7l9 7 9-7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="/" className="group flex flex-col leading-none">
      <span
        className={`font-sans text-[1.35rem] font-bold tracking-[0.08em] sm:text-[1.55rem] ${
          light ? "text-white" : "text-brand"
        }`}
      >
        PROXIMITY
      </span>
      <span
        className={`mt-1 text-[0.55rem] font-medium tracking-[0.22em] sm:text-[0.62rem] ${
          light ? "text-white/80" : "text-muted"
        }`}
      >
        HEARTBEAT OF TRAVEL
      </span>
    </a>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-white">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
        <Logo />

        <div className="hidden items-center gap-5 text-brand md:flex">
          <a
            href="tel:+254114776383"
            aria-label="Call us"
            className="transition-opacity hover:opacity-70"
          >
            <PhoneIcon />
          </a>
          <a
            href="mailto:travel@proximitytravel.com"
            aria-label="Email us"
            className="transition-opacity hover:opacity-70"
          >
            <MailIcon />
          </a>
        </div>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-foreground/85 transition-colors hover:text-brand"
            >
              {link.label}
              {link.hasDropdown ? <ChevronDown /> : null}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-full bg-brand px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand-dark sm:px-5"
        >
          Free Quote
        </a>
      </div>
    </header>
  );
}

export { Logo };
