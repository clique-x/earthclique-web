"use client";

import { useRef } from "react";
import { useScroll } from "motion/react";
import ProjectCard from "@/components/work/ProjectCard";
import MobileShowcase from "@/components/work/MobileShowcase";
import CTATile from "@/components/work/CTATile";
import { work } from "@/content/work";

/**
 * Work section — two completely different experiences per breakpoint.
 *
 * Mobile (< sm): scroll-pinned floating-phones <MobileShowcase />. Vertical
 *   scroll drives 3D phone transitions in a sticky stage; after the last
 *   project, page scroll resumes naturally.
 *
 * Desktop (sm+): the established sticky-stack of <ProjectCard />s, each
 *   card scaling down as the next slides over it. Untouched by the mobile
 *   work — this is the proven craft for wide viewports.
 */
export default function Work() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="work" className="relative pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        {/* Section header — visible on every breakpoint. */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
              Selected work
            </span>
            <h2
              className="font-fraunces leading-tight text-text"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.4rem)",
                fontWeight: 350,
              }}
            >
              Brands we&apos;ve built — and{" "}
              <em className="font-medium italic text-amber">grown</em>.
            </h2>
          </div>
          <p className="font-mono w-[34ch] max-w-full text-xs uppercase tracking-[0.14em] text-dim">
            From D2C wellness to boutique hotels to B2B export. Real sites,
            live right now.
          </p>
        </div>
      </div>

      {/* Mobile: floating-phones pinned showcase */}
      <MobileShowcase projects={work} />

      {/* Desktop: sticky-stack project cards */}
      <div
        ref={stackRef}
        className="mx-auto hidden max-w-6xl px-6 sm:block md:px-8"
      >
        {work.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={i}
            total={work.length}
            progress={scrollYProgress}
          />
        ))}
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <CTATile />
      </div>
    </section>
  );
}
