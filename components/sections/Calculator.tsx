"use client";

import { useState } from "react";
import { Check } from "lucide-react";

type ServiceType = "design" | "development" | "both";
type Timeline = "regular" | "fast" | "rush";

const SERVICE_OPTIONS: { value: ServiceType; label: string }[] = [
  { value: "design", label: "Only Design" },
  { value: "development", label: "Only Development" },
  { value: "both", label: "Design + Development" },
];

const TIMELINE_OPTIONS: {
  value: Timeline;
  label: string;
  extra: string;
}[] = [
  { value: "rush", label: "Within 7 Days", extra: "+$100 / page" },
  { value: "fast", label: "Within 14 Days", extra: "+$25 / page" },
  { value: "regular", label: "Regular speed", extra: "Based on discussion" },
];

const SERVICE_CONFIG: Record<ServiceType, { base: number; perPage: number }> = {
  design: { base: 399, perPage: 100 },
  development: { base: 199, perPage: 100 },
  both: { base: 499, perPage: 200 },
};

const fmt = (n: number) => `$${n.toLocaleString()}`;

export default function Calculator() {
  const [serviceType, setServiceType] = useState<ServiceType>("both");
  const [pages, setPages] = useState(5);
  const [needContent, setNeedContent] = useState(false);
  const [needSEO, setNeedSEO] = useState(false);
  const [timeline, setTimeline] = useState<Timeline>("regular");

  const calculatePrice = () => {
    const cfg = SERVICE_CONFIG[serviceType];
    let total = Math.max(cfg.base, cfg.base + (pages - 1) * cfg.perPage);
    if (needContent) total += pages * 50;
    if (needSEO) total += pages * 50;
    if (timeline === "rush") total += pages * 100;
    if (timeline === "fast") total += pages * 25;
    return total;
  };

  const agencyCost =
    8000 + (pages - 1) * (serviceType === "both" ? 1000 : 400);
  const freelancerCost =
    3000 + (pages - 1) * (serviceType === "both" ? 500 : 200);
  const yourPrice = calculatePrice();

  return (
    <section id="calculator" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-12 flex flex-col items-center gap-4 text-center md:mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
            Project estimation calculator
          </span>
          <h2
            className="font-fraunces max-w-2xl leading-tight text-text"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", fontWeight: 350 }}
          >
            A <em className="font-medium italic text-amber">premium</em> site,{" "}
            transparently priced.
          </h2>
          <p className="font-hanken max-w-xl text-sm leading-relaxed text-dim sm:text-base">
            Tune the variables and see your live estimate against what an agency
            or freelancer would charge.
          </p>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-line lg:grid-cols-2">
          {/* LEFT — Form */}
          <div className="divide-y divide-line bg-surface p-7 sm:p-8 lg:p-12">
            {/* 1. Service type */}
            <fieldset className="pb-7 sm:pb-8">
              <legend className="font-fraunces mb-5 text-lg font-light text-text">
                What kind of service do you need?
              </legend>
              <div className="flex flex-col gap-3.5">
                {SERVICE_OPTIONS.map((opt) => {
                  const active = serviceType === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setServiceType(opt.value)}
                      className="group flex items-center gap-3 text-left"
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                          active ? "border-amber" : "border-line-strong"
                        }`}
                      >
                        {active && (
                          <span className="h-2 w-2 rounded-full bg-amber" />
                        )}
                      </span>
                      <span
                        className={`font-hanken text-sm transition-colors sm:text-base ${
                          active ? "text-text" : "text-dim group-hover:text-text"
                        }`}
                      >
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 2. Pages slider */}
            <div className="py-7 sm:py-8">
              <div className="mb-5 flex items-baseline justify-between">
                <h3 className="font-fraunces text-lg font-light text-text">
                  Number of pages
                </h3>
                <span
                  className="font-fraunces text-3xl font-light leading-none text-amber"
                  aria-live="polite"
                >
                  {pages}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                step={1}
                value={pages}
                onChange={(e) => setPages(Number(e.target.value))}
                className="range-amber w-full"
                aria-label="Number of pages"
              />
              <div className="mt-2.5 flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                <span>1</span>
                <span>30</span>
              </div>
            </div>

            {/* 3. Add-ons */}
            <fieldset className="py-7 sm:py-8">
              <legend className="font-fraunces mb-5 text-lg font-light text-text">
                Add-ons
              </legend>
              <div className="flex flex-col gap-3.5">
                {(
                  [
                    {
                      checked: needContent,
                      toggle: () => setNeedContent((v) => !v),
                      label: "I need help with content",
                      extra: "+$50 / page",
                    },
                    {
                      checked: needSEO,
                      toggle: () => setNeedSEO((v) => !v),
                      label: "Optimise the site for SEO",
                      extra: "+$50 / page",
                    },
                  ] as const
                ).map((cb, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={cb.toggle}
                    aria-pressed={cb.checked}
                    className="group flex items-center justify-between gap-3 text-left"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-colors ${
                          cb.checked
                            ? "border-amber bg-amber"
                            : "border-line-strong bg-transparent"
                        }`}
                      >
                        {cb.checked && (
                          <Check size={12} strokeWidth={3} className="text-bg" />
                        )}
                      </span>
                      <span
                        className={`font-hanken text-sm transition-colors sm:text-base ${
                          cb.checked
                            ? "text-text"
                            : "text-dim group-hover:text-text"
                        }`}
                      >
                        {cb.label}
                      </span>
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-amber sm:text-xs">
                      {cb.extra}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            {/* 4. Timeline */}
            <fieldset className="pt-7 sm:pt-8">
              <legend className="font-fraunces mb-5 text-lg font-light text-text">
                How fast do you need this?
              </legend>
              <div className="flex flex-col gap-3.5">
                {TIMELINE_OPTIONS.map((opt) => {
                  const active = timeline === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setTimeline(opt.value)}
                      className="group flex items-center justify-between gap-3 text-left"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                            active ? "border-amber" : "border-line-strong"
                          }`}
                        >
                          {active && (
                            <span className="h-2 w-2 rounded-full bg-amber" />
                          )}
                        </span>
                        <span
                          className={`font-hanken text-sm transition-colors sm:text-base ${
                            active
                              ? "text-text"
                              : "text-dim group-hover:text-text"
                          }`}
                        >
                          {opt.label}
                        </span>
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-amber sm:text-xs">
                        {opt.extra}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* RIGHT — Estimation */}
          <div className="bg-bg-2 p-7 sm:p-8 lg:p-12">
            <div className="mb-7 sm:mb-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
                Estimated cost
              </span>
              <h3 className="font-fraunces mt-2 text-2xl font-light leading-tight text-text sm:text-3xl">
                Your project, three ways.
              </h3>
              <p className="font-hanken mt-3 text-sm leading-relaxed text-dim">
                Live estimate based on your selections — compared to what a
                typical agency or freelancer would quote for the same scope.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
                <p className="font-hanken text-sm text-dim">
                  Typical agency, minimum
                </p>
                <p className="font-fraunces mt-2 text-3xl font-light leading-none text-text/70 line-through decoration-line-strong sm:text-4xl">
                  {fmt(agencyCost)}
                </p>
                <p className="font-hanken mt-2 text-xs text-faint">
                  + slow ramp-up, retainer fees, hand-off friction
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
                <p className="font-hanken text-sm text-dim">
                  Regular freelancer, minimum
                </p>
                <p className="font-fraunces mt-2 text-3xl font-light leading-none text-text/70 line-through decoration-line-strong sm:text-4xl">
                  {fmt(freelancerCost)}
                </p>
                <p className="font-hanken mt-2 text-xs text-faint">
                  + back-and-forth, no growth engine after handoff
                </p>
              </div>

              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber to-clay p-5 text-bg shadow-[0_24px_60px_-24px_rgba(232,180,74,0.55)] sm:p-6">
                <p className="font-hanken text-sm font-medium opacity-90">
                  With Earthclique
                </p>
                <p
                  className="font-fraunces mt-2 leading-none"
                  style={{
                    fontSize: "clamp(2.5rem, 6vw, 3.5rem)",
                    fontWeight: 400,
                  }}
                >
                  {fmt(yourPrice)}
                </p>
                <p className="font-hanken mt-2 text-xs opacity-85 sm:text-sm">
                  Save money, time, and the headache.
                </p>
              </div>
            </div>

            <a
              href="#contact"
              className="font-hanken mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-text transition-colors duration-200 hover:border-amber hover:text-amber"
            >
              Lock this quote — Free Growth Audit
              <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
