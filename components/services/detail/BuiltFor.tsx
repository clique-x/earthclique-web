type Item = { label: string; desc: string };

export default function BuiltFor({ items }: { items: readonly Item[] }) {
  return (
    <section className="relative border-y border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="mb-12 flex flex-col gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
            Who this is for
          </span>
          <h2
            className="font-fraunces max-w-[24ch] leading-tight tracking-tight text-text"
            style={{ fontSize: "clamp(1.6rem, 3.4vw, 2.6rem)", fontWeight: 350 }}
          >
            Built for the founders we already know.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex flex-col gap-4 bg-bg p-7 transition-colors duration-300 hover:bg-surface"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber">
                0{i + 1}
              </span>
              <h3 className="font-fraunces text-xl font-medium leading-tight text-text">
                {item.label}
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
