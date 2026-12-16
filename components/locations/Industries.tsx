type Industry = { label: string; desc: string };

type Props = {
  items: readonly Industry[];
};

export default function Industries({ items }: Props) {
  return (
    <section className="relative border-t border-line bg-bg-2 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="mb-12 flex flex-col gap-4 sm:mb-14">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
            Industries we serve here
          </span>
          <h2
            className="font-fraunces max-w-[26ch] leading-tight tracking-tight text-text"
            style={{
              fontSize: "clamp(1.8rem, 3.8vw, 2.8rem)",
              fontWeight: 350,
            }}
          >
            Where we move the needle.
          </h2>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {items.map((it) => (
            <li
              key={it.label}
              className="flex flex-col gap-2.5 rounded-[18px] border border-line bg-surface p-5 sm:rounded-[20px] sm:p-6"
            >
              <span
                className="font-fraunces text-text"
                style={{ fontSize: "1.15rem", fontWeight: 400 }}
              >
                {it.label}
              </span>
              <p className="font-hanken text-[0.9rem] leading-relaxed text-dim">
                {it.desc}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
