import StylizedQ from "@/components/decor/StylizedQ";
import StylizedI from "@/components/decor/StylizedI";

const STUDIO_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Nexus AI", href: "#nexus-ai" },
  { label: "Approach", href: "#approach" },
] as const;

const CONNECT_LINKS = [
  { label: "Email", href: "mailto:hello@earthclique.com" },
  { label: "WhatsApp", href: "#" },
  { label: "Start a project", href: "#contact" },
] as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-bg-2/40">
      <div className="mx-auto max-w-6xl px-6 pt-15 pb-10 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <a
              href="/"
              className="font-fraunces flex items-baseline gap-1.5 text-2xl font-semibold text-text"
              aria-label="Earthclique home"
            >
              <span aria-label="Earthclique">
                Earthcl<StylizedI /><StylizedQ />ue
              </span>
            </a>
            <p className="font-hanken max-w-xs text-sm leading-relaxed text-dim">
              A digital growth studio building AI-powered sites, SEO engines,
              and lead automation for ambitious brands.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
              Studio
            </h3>
            <ul className="flex flex-col gap-2">
              {STUDIO_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-hanken text-sm text-dim transition-colors hover:text-text"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
              Connect
            </h3>
            <ul className="flex flex-col gap-2">
              {CONNECT_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-hanken text-sm text-dim transition-colors hover:text-text"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-[26px] sm:flex-row sm:items-center sm:justify-between">
          <p className="font-hanken text-xs text-faint">
            © {year} Earthclique Technologies. All rights reserved.
          </p>
          <p className="font-hanken text-xs text-faint">
            Crafted with intention{" "}
            <span className="text-amber" aria-hidden>
              ॐ
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
