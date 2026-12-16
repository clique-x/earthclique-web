import Link from "next/link";

type Props = {
  title: string;
  sub: string;
};

export default function CTA({ title, sub }: Props) {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center md:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-line-strong bg-surface p-10 sm:rounded-[36px] sm:p-14 md:rounded-[44px] md:p-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(50% 60% at 50% 0%, rgba(232,180,74,0.12), transparent 70%)",
            }}
          />
          <div className="relative flex flex-col items-center gap-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
              Next step
            </span>
            <h2
              className="font-fraunces max-w-[20ch] leading-[1.05] tracking-tight text-text"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.2rem)",
                fontWeight: 350,
              }}
            >
              {title}
            </h2>
            <p className="font-hanken max-w-[52ch] text-base leading-relaxed text-dim sm:text-lg">
              {sub}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/#contact"
                className="font-mono inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-[11px] uppercase tracking-[0.18em] text-[#1A1303] transition-transform hover:scale-[1.02] sm:px-7 sm:py-3.5 sm:text-xs"
              >
                Start a project
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/#work"
                className="font-mono group inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-[11px] uppercase tracking-[0.18em] text-text transition-colors hover:border-amber hover:text-amber sm:px-7 sm:py-3.5 sm:text-xs"
              >
                See recent work
                <span
                  aria-hidden
                  className="inline-block transition-transform duration-300 group-hover:translate-x-[2px]"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
