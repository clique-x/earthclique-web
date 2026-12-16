/**
 * Site-wide ambient backdrop using the actual hand-drawn mandala from
 * `/public/mandala.png` (cropped from the supplied reference, STAEDTLER
 * logo removed, transparent background retained).
 *
 * The PNG is monochrome line art with an alpha channel — used here as a
 * CSS `mask-image` over a soft-gold backdrop, so the lines pick up the
 * brand amber tone without being baked into the file. That lets us tweak
 * shade/opacity from CSS rather than re-exporting the asset.
 *
 * Placement strategy (responsive — sized to the right unit per breakpoint):
 *  - **Mobile** (< sm): primary mandala sized in vw (70vw) so it stays
 *    proportional on portrait viewports. Pushed mostly off-screen to the
 *    right (right-[-40vw]) so only a subtle wedge shows — ambient, not
 *    dominant. Lower opacity (4.5%) because the wedge is closer to content.
 *  - **Tablet & desktop** (≥ sm): the dramatic 125vh placement returns.
 *    Landscape viewports give that sizing room to feel monumental.
 *  - **Secondary mandala** (top-left, counter-spinning): hidden below md
 *    so phones stay light; subtle parallax depth on desktop.
 *
 *  All honour prefers-reduced-motion (keyframes in globals.css).
 *  `pointer-events-none` + `aria-hidden`, z-0 with content lifted to z-10.
 */
export default function MandalaBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Primary — mobile: 90vw vertically centered, ~60% visible; sm+: dramatic */}
      <div
        className="
          absolute -translate-y-1/2

          /* mobile — vw-based, meaningful ambient presence (not dominant, not tiny) */
          right-[-30vw] top-1/2 h-[90vw] w-[90vw] [opacity:0.06]

          /* sm and up — original vh-based dramatic placement */
          sm:right-[-22vh] sm:top-1/2 sm:h-[125vh] sm:w-[125vh]
          sm:[opacity:0.085] md:[opacity:0.1]
        "
      >
        <div className="mandala-spin h-full w-full">
          <MandalaTile color="#f1c977" />
        </div>
      </div>

      {/* Secondary — top-left, smaller, counter-spin (md+ only) */}
      <div className="absolute left-[-14vh] top-[8vh] hidden h-[55vh] w-[55vh] [opacity:0.05] md:block">
        <div className="mandala-spin-reverse h-full w-full">
          <MandalaTile color="#e8b44a" />
        </div>
      </div>
    </div>
  );
}

function MandalaTile({ color }: { color: string }) {
  return (
    <div
      className="h-full w-full"
      style={{
        backgroundColor: color,
        WebkitMaskImage: "url(/mandala.png)",
        maskImage: "url(/mandala.png)",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
  );
}
