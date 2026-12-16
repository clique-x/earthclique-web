"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

type Props = {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  delay?: number;
  stagger?: number;
};

const EASE = [0.16, 1, 0.3, 1] as const;

export default function WordsPullUp({
  text,
  className,
  showAsterisk = false,
  delay = 0,
  stagger = 0.08,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const words = text.split(" ");

  return (
    <span ref={ref} className={className}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <span key={i} className="inline-block overflow-hidden align-bottom">
            <motion.span
              className="inline-block whitespace-nowrap"
              initial={{ y: "0.4em", opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : undefined}
              transition={{
                duration: 0.85,
                delay: delay + i * stagger,
                ease: EASE,
              }}
            >
              {showAsterisk && isLast ? (
                <span className="relative inline-block">
                  {word}
                  <span
                    className="absolute font-normal"
                    style={{
                      top: "0.18em",
                      right: "-0.32em",
                      fontSize: "0.31em",
                    }}
                    aria-hidden
                  >
                    *
                  </span>
                </span>
              ) : (
                word
              )}
              {!isLast && " "}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
