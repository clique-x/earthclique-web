type Step = { num: string; title: string; desc: string };

export default function Process({ steps }: { steps: readonly Step[] }) {
  return (
    <section className="relative border-t border-line bg-bg-2 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="mb-14 flex flex-col gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
            How we work
          </span>
          <h2
            className="font-fraunces max-w-[24ch] leading-tight tracking-tight text-text"
            style={{
              fontSize: "clamp(1.8rem, 3.8vw, 2.8rem)",
              fontWeight: 350,
            }}
          >
            Four steps. No surprises.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 md:gap-y-16 lg:grid-cols-4 lg:gap-x-8">
          {steps.map((step) => (
            <div key={step.num} className="flex flex-col gap-5 border-t border-line pt-6">
              <span
                className="font-fraunces text-text"
                style={{
                  fontSize: "clamp(3rem, 5.5vw, 4.5rem)",
                  fontWeight: 300,
                  lineHeight: 0.85,
                }}
              >
                {step.num}
              </span>
              <h3 className="font-fraunces text-xl font-medium leading-tight tracking-tight text-text">
                {step.title}
              </h3>
              <p className="font-hanken text-[0.95rem] leading-relaxed text-dim">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
