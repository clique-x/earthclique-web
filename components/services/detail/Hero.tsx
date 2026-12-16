import Link from "next/link";

type Props = {
  num: string;
  industryTag: string;
  h1: string;
  heroLead: string;
};

export default function Hero({ num, industryTag, h1, heroLead }: Props) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        {/* Breadcrumb — single-line pill; industryTag tail shown on ≥sm
            because the same tag is repeated as a label above the H1 below
            anyway, so dropping it on phones keeps the pill compact and
            avoids a multi-line collapse. */}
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
            href="/#services"
            className="transition-colors hover:text-text"
          >
            Services
          </Link>
          <span aria-hidden className="hidden text-faint/60 sm:inline">
            ·
          </span>
          <span className="hidden max-w-[42ch] truncate text-dim sm:inline">
            {industryTag}
          </span>
        </nav>

        <div className="flex flex-col gap-10 md:flex-row md:items-end md:gap-16">
          <span
            className="font-fraunces leading-[0.85] text-text"
            style={{
              fontSize: "clamp(4rem, 11vw, 9rem)",
              fontWeight: 300,
            }}
          >
            {num}
          </span>

          <div className="flex flex-1 flex-col gap-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
              {industryTag}
            </span>
            <h1
              className="font-fraunces leading-[1.05] tracking-tight text-text"
              style={{
                fontSize: "clamp(2rem, 5vw, 4rem)",
                fontWeight: 350,
              }}
            >
              {h1}
            </h1>
            <p className="font-hanken max-w-[60ch] text-lg leading-relaxed text-dim">
              {heroLead}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
