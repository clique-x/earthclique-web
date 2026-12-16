"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  imageHeight: number;
  alt: string;
  scrollDuration?: number;
  onClick?: () => void;
  className?: string;
};

export default function PhoneFrame({
  src,
  imageHeight,
  alt,
  scrollDuration = 26,
  onClick,
  className = "",
}: Props) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [viewportH, setViewportH] = useState(0);

  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return;

    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { threshold: 0.2 }
    );
    io.observe(node);

    const ro = new ResizeObserver(() => setViewportH(node.clientHeight));
    ro.observe(node);
    setViewportH(node.clientHeight);

    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open ${alt} live site in a mobile-sized window`}
      className={`group relative block rounded-[44px] bg-[#1c1c1e] p-[6px] shadow-[0_30px_70px_-30px_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.05)] transition-transform duration-500 ease-out hover:scale-[1.02] ${className}`}
    >
      {/* Dynamic Island */}
      <div
        aria-hidden
        className="absolute left-1/2 top-[14px] z-10 h-[22px] w-[96px] -translate-x-1/2 rounded-full bg-black"
      />

      {/* Side button hint (subtle) */}
      <div
        aria-hidden
        className="absolute right-[-2px] top-[80px] h-[48px] w-[2px] rounded-l-sm bg-[#0a0a0b]"
      />

      {/* Viewport */}
      <div
        ref={viewportRef}
        data-in-view={inView ? "true" : "false"}
        className="project-frame relative overflow-hidden rounded-[38px] bg-bg"
        style={
          {
            "--scroll-duration": `${scrollDuration}s`,
            "--frame-h": `${viewportH}px`,
            aspectRatio: "9 / 19.5",
          } as React.CSSProperties
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          width={390}
          height={imageHeight}
          loading="lazy"
          decoding="async"
          className="project-page-scroller"
          style={{ aspectRatio: `390 / ${imageHeight}` }}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-[rgba(20,18,13,0.45)] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-[rgba(20,18,13,0.45)] to-transparent" />
      </div>

      {/* Hover hint chip */}
      <div className="pointer-events-none absolute inset-x-3 bottom-4 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span className="font-mono inline-flex items-center gap-1.5 rounded-full bg-[rgba(0,0,0,0.78)] px-3.5 py-2 text-[10px] uppercase tracking-[0.18em] text-text backdrop-blur-md">
          Open live
          <span aria-hidden>↗</span>
        </span>
      </div>
    </button>
  );
}
