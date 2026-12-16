import Image from "next/image";
import Link from "next/link";
import { work } from "@/content/work";

export default function RelatedWork({ slugs }: { slugs: readonly string[] }) {
  const items = slugs
    .map((slug) => work.find((w) => w.slug === slug))
    .filter((w): w is (typeof work)[number] => Boolean(w));

  if (items.length === 0) return null;

  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:text-xs">
              Recent work
            </span>
            <h2
              className="font-fraunces max-w-[24ch] leading-tight tracking-tight text-text"
              style={{
                fontSize: "clamp(1.8rem, 3.8vw, 2.8rem)",
                fontWeight: 350,
              }}
            >
              Brands we&apos;ve shipped this for.
            </h2>
          </div>
          <Link
            href="/#work"
            className="font-mono group inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-[10px] uppercase tracking-[0.18em] text-text transition-colors hover:border-amber hover:text-amber sm:px-6 sm:py-3 sm:text-xs"
          >
            See all work
            <span
              aria-hidden
              className="inline-block transition-transform duration-300 group-hover:translate-x-[2px]"
            >
              →
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((project) => (
            <a
              key={project.slug}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-line-strong"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-bg-2">
                <Image
                  src={project.cover}
                  alt={project.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-col gap-3 p-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                  {project.industryTag}
                </span>
                <h3 className="font-fraunces text-xl font-medium leading-tight text-text">
                  {project.title} ↗
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
