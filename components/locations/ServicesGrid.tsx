type Service = { title: string; desc: string };

type Props = {
  title: string;
  items: readonly Service[];
};

export default function ServicesGrid({ title, items }: Props) {
  return (
    <section className="relative border-t border-line bg-bg-2 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="mb-12 flex flex-col gap-4 sm:mb-14">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
            What we ship
          </span>
          <h2
            className="font-fraunces max-w-[26ch] leading-tight tracking-tight text-text"
            style={{
              fontSize: "clamp(1.8rem, 3.8vw, 2.8rem)",
              fontWeight: 350,
            }}
          >
            {title}
          </h2>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {items.map((s, i) => (
            <li
              key={s.title}
              className="group relative flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-6 transition-colors hover:border-amber/40 sm:rounded-[24px] sm:p-7"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                className="font-fraunces text-xl leading-snug tracking-tight text-text sm:text-2xl"
                style={{ fontWeight: 400 }}
              >
                {s.title}
              </h3>
              <p className="font-hanken text-[0.95rem] leading-relaxed text-dim sm:text-base">
                {s.desc}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
