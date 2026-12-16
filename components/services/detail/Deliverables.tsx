type Item = { title: string; desc: string };

export default function Deliverables({
  title,
  items,
}: {
  title: string;
  items: readonly Item[];
}) {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
              The work
            </span>
            <h2
              className="font-fraunces max-w-[24ch] leading-tight tracking-tight text-text"
              style={{
                fontSize: "clamp(1.8rem, 3.8vw, 2.8rem)",
                fontWeight: 350,
              }}
            >
              {title}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="group relative flex flex-col gap-4 rounded-2xl border border-line bg-surface p-7 transition-colors duration-300 hover:border-line-strong"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-fraunces text-xl font-medium leading-tight tracking-tight text-text">
                {item.title}
              </h3>
              <p className="font-hanken text-[0.95rem] leading-relaxed text-dim">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
