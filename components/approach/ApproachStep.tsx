type Props = {
  num: string;
  title: string;
  description: string;
};

export default function ApproachStep({ num, title, description }: Props) {
  return (
    <div className="flex h-full flex-col bg-bg p-9 transition-colors duration-[400ms] hover:bg-surface">
      <span
        className="font-fraunces text-amber"
        style={{
          fontWeight: 300,
          fontSize: "clamp(3rem, 5vw, 4.5rem)",
          lineHeight: 1,
          letterSpacing: "-0.02em",
        }}
      >
        {num}
      </span>
      <h3 className="font-fraunces mt-5 text-xl font-medium tracking-tight text-text">
        {title}
      </h3>
      <p className="font-hanken mt-3 text-[0.95rem] leading-relaxed text-dim">
        {description}
      </p>
    </div>
  );
}
