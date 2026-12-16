type Stat = { label: string; value: string };

type Props = {
  title: string;
  body: string;
  stats: readonly Stat[];
};

export default function MarketContext({ title, body, stats }: Props) {
  return (
    <section className="relative border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid gap-12 md:grid-cols-5 md:gap-16">
          <div className="md:col-span-3 flex flex-col gap-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
              Local market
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
            <p className="font-hanken max-w-[60ch] text-base leading-relaxed text-dim sm:text-lg">
              {body}
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col gap-1.5 rounded-2xl border border-line bg-bg-2 p-5 sm:rounded-[20px] sm:p-6"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                  {s.label}
                </span>
                <span
                  className="font-fraunces text-text"
                  style={{
                    fontSize: "clamp(1.4rem, 3vw, 2rem)",
                    fontWeight: 350,
                  }}
                >
                  {s.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
