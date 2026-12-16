"use client";

import { motion } from "motion/react";

export default function PulsingDot() {
  return (
    <motion.span
      aria-hidden
      className="inline-block h-2 w-2 rounded-full bg-current"
      animate={{ opacity: [1, 0.4, 1] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}
