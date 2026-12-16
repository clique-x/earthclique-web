"use client";

import KineticCard from "@/components/services/KineticCard";
import { services } from "@/content/services";

export default function Services() {
  return (
    <section id="services" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
              What we do
            </span>
            <h2
              className="font-fraunces max-w-[18ch] leading-tight tracking-tight text-text"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.4rem)",
                fontWeight: 350,
              }}
            >
              Six ways we turn attention into{" "}
              <em className="font-medium italic text-amber">revenue</em>.
            </h2>
          </div>
          <p className="font-mono max-w-[30ch] text-xs uppercase tracking-[0.14em] text-dim">
            Every service points at one outcome — more qualified customers,
            fewer wasted clicks.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {services.map((service, i) => (
            <KineticCard key={service.num} index={i} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
