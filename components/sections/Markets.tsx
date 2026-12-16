"use client";

import { motion } from "motion/react";
import LiveReachMap from "@/components/markets/LiveReachMap";
import InteractiveMarketCard from "@/components/markets/InteractiveMarketCard";
import { markets } from "@/content/markets";

const EASE = [0.2, 0.7, 0.2, 1] as const;

export default function Markets() {
  return (
    <section id="markets" className="py-28">
      {/* Headline — stays in max-w-6xl */}
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="mb-12 flex flex-col gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
            Built for two worlds
          </span>
          <h2
            className="font-fraunces max-w-[22ch] leading-tight tracking-tight text-text"
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3.4rem)",
              fontWeight: 350,
            }}
          >
            One studio.{" "}
            <em className="font-medium italic text-amber">
              India and the world
            </em>
            .
          </h2>
          <p className="font-hanken mt-2 max-w-[58ch] text-base leading-relaxed text-dim sm:text-lg">
            From a base in Dehradun, we ship for ambitious brands across India
            and around the world — same studio, same craft, on every continent
            our clients trade in.
          </p>
        </div>
      </div>

      {/* Map — full-bleed panoramic strip, breaks out of the container */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.8, ease: EASE }}
        className="mb-16 w-full"
      >
        <LiveReachMap />
      </motion.div>

      {/* Proof cards — back inside max-w-6xl */}
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {markets.map((market, i) => (
            <motion.div
              key={market.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
            >
              <InteractiveMarketCard market={market} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
