"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { motion } from "motion/react";
import { TiltCard } from "@/components/ui/tilt-card";
import NumberTicker from "@/components/nexus/NumberTicker";
import PulsingDot from "@/components/nexus/PulsingDot";

const FEATURES = [
  "WhatsApp & email replies, 24/7",
  "Lead scoring & auto-qualification",
  "Abandoned-enquiry & win-back sequences",
  "One dashboard for every conversation",
] as const;

const TIMELINE = [
  { label: "New lead captured", status: "done" },
  { label: "Qualified · score 87/100", status: "done" },
  { label: "WhatsApp follow-up sent", status: "done" },
  { label: "Nurture sequence", status: "running" },
  { label: "Booking confirmed", status: "pending" },
] as const;

const EASE = [0.2, 0.7, 0.2, 1] as const;

export default function NexusAI() {
  return (
    <section id="nexus" className="py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div
          className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-surface to-bg-2"
          style={{ padding: "clamp(36px, 6vw, 72px)" }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-[120px] -top-[120px] h-[420px] w-[420px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(232,180,74,0.16), transparent 70%)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="font-mono inline-flex items-center gap-2 rounded-full border border-line-strong px-3.5 py-1.5 text-xs uppercase tracking-wider text-amber">
                <span aria-hidden className="text-amber">
                  ॐ
                </span>
                Our Product · Nexus AI
              </span>

              <h2
                className="font-fraunces mt-6 max-w-[18ch] leading-tight tracking-tight text-text"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 350 }}
              >
                Leads don&apos;t sleep. Neither should your{" "}
                <em className="font-medium italic text-amber">follow-up</em>.
              </h2>

              <p
                className="font-hanken mt-5 max-w-[46ch] leading-relaxed text-dim"
                style={{ fontSize: "1.05rem" }}
              >
                Nexus AI is our marketing-automation engine. It captures every
                enquiry, qualifies it, and nurtures it across WhatsApp, email
                and web — so no lead ever slips through the cracks.
              </p>

              <ul className="mt-7 flex flex-col gap-3.5">
                {FEATURES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[0.98rem] text-text"
                  >
                    <Check
                      aria-hidden
                      className="mt-0.5 h-5 w-5 flex-shrink-0 text-sage"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="#contact"
                className="font-hanken mt-8 inline-flex items-center gap-2 rounded-full bg-amber px-5 py-2.5 text-sm font-semibold text-[#1A1303] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:bg-amber-soft hover:shadow-[0_10px_30px_-10px_rgba(232,180,74,0.55)]"
              >
                Request a demo →
              </Link>
            </div>

            <TiltCard className="font-mono rounded-2xl border border-line bg-bg p-7 text-sm shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
              <div className="mb-2 flex items-baseline justify-between border-b border-line pb-4">
                <span className="text-xs uppercase tracking-wider text-faint">
                  Leads handled today
                </span>
                <span className="font-fraunces text-3xl font-medium text-text">
                  <NumberTicker target={142} duration={2000} />
                </span>
              </div>

              {TIMELINE.map((row, i) => (
                <motion.div
                  key={row.label}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.12,
                    ease: EASE,
                  }}
                  className="flex items-center justify-between border-b border-line py-3.5 text-dim last:border-none"
                >
                  <span>{row.label}</span>
                  {row.status === "done" && (
                    <span className="text-sage">● done</span>
                  )}
                  {row.status === "running" && (
                    <span className="flex items-center gap-1.5 text-amber">
                      <PulsingDot />
                      running
                    </span>
                  )}
                  {row.status === "pending" && (
                    <span className="text-faint">● pending</span>
                  )}
                </motion.div>
              ))}
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
