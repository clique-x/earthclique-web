type Stat = { label: string; value: string };

type Props = {
  title: string;
  bullets: readonly string[];
  pricing: readonly Stat[];
};

export default function WhyUs({ title, bullets, pricing }: Props) {
  return (
    <section className="relative border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid gap-12 md:grid-cols-5 md:gap-16">
          <div className="md:col-span-3 flex flex-col gap-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
              Why work with us
            </span>
            <h2
              className="font-fraunces leading-tight tracking-tight text-text"
              style={{
                fontSize: "clamp(1.8rem, 3.8vw, 2.8rem)",
                fontWeight: 350,
              }}
            >
              {title}
            </h2>
            <ul className="mt-2 flex flex-col gap-3">
              {bullets.map((b) => (
                <li
                  key={b}
                  className="font-hanken flex items-start gap-3 text-base leading-relaxed text-dim sm:text-lg"
                >
                  <span
                    aria-hidden
                    className="mt-2.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-amber"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
              Typical engagement
            </span>
            <div className="flex flex-col divide-y divide-line rounded-[20px] border border-line bg-bg-2">
              {pricing.map((p) => (
                <div
                  key={p.label}
                  className="flex items-baseline justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
                    {p.label}
                  </span>
                  <span className="font-fraunces text-base text-text sm:text-lg">
                    {p.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
