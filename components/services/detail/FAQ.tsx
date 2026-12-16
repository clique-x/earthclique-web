"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

type FAQItem = { q: string; a: string };

export default function FAQ({ items }: { items: readonly FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative border-t border-line bg-bg-2 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-6 md:px-8">
        <div className="mb-14 flex flex-col gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
            Frequently asked
          </span>
          <h2
            className="font-fraunces leading-tight tracking-tight text-text"
            style={{
              fontSize: "clamp(1.8rem, 3.8vw, 2.8rem)",
              fontWeight: 350,
            }}
          >
            Questions founders actually ask us.
          </h2>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-start justify-between gap-6 py-6 text-left sm:py-7"
                >
                  <span className="font-fraunces flex-1 text-lg leading-snug text-text sm:text-xl">
                    {item.q}
                  </span>
                  <span
                    aria-hidden
                    className={`font-mono mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-base text-dim transition-all duration-300 group-hover:border-line-strong group-hover:text-text ${
                      isOpen ? "rotate-45 border-amber/60 text-amber" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="font-hanken max-w-[64ch] pb-7 pr-12 text-[0.95rem] leading-relaxed text-dim sm:text-base">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
