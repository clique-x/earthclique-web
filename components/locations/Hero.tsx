import Link from "next/link";

type Props = {
  cityName: string;
  countryName: string;
  flag: string;
  h1: string;
  heroLead: string;
};

export default function LocationHero({
  cityName,
  countryName,
  flag,
  h1,
  heroLead,
}: Props) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <nav
          aria-label="Breadcrumb"
          className="liquid-glass font-mono mb-10 inline-flex max-w-full items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-faint sm:px-5 sm:py-2.5 sm:text-xs"
        >
          <Link href="/" className="transition-colors hover:text-text">
            Home
          </Link>
          <span aria-hidden className="text-faint/60">
            ·
          </span>
          <Link
            href="/#markets"
            className="transition-colors hover:text-text"
          >
            Locations
          </Link>
          <span aria-hidden className="hidden text-faint/60 sm:inline">
            ·
          </span>
          <span className="hidden text-dim sm:inline">
            {cityName}, {countryName}
          </span>
        </nav>

        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <span aria-hidden className="text-2xl sm:text-3xl">
              {flag}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
              {cityName} · {countryName}
            </span>
          </div>

          <h1
            className="font-fraunces max-w-[24ch] leading-[1.05] tracking-tight text-text"
            style={{
              fontSize: "clamp(2.2rem, 5.5vw, 4.4rem)",
              fontWeight: 350,
            }}
          >
            {h1}
          </h1>
          <p className="font-hanken max-w-[62ch] text-lg leading-relaxed text-dim">
            {heroLead}
          </p>
        </div>
      </div>
    </section>
  );
}
