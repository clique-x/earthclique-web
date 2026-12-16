import { Home, Mail, MessageCircle } from "lucide-react";
import LeadForm from "@/components/contact/LeadForm";

const WHATSAPP =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918755572898";

const CONTACTS = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@earthclique.com",
    href: "mailto:hello@earthclique.com",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+91 87555 72898",
    href: `https://wa.me/${WHATSAPP}`,
  },
  {
    icon: Home,
    label: "Studio",
    value: "earthclique.com · India",
    href: "https://earthclique.com",
  },
] as const;

export default function Contact() {
  return (
    <section id="contact" className="pb-15 pt-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-faint">
              Let&apos;s talk
            </span>
            <h2
              className="font-fraunces mb-5 mt-2 leading-tight tracking-tight text-text"
              style={{
                fontSize: "clamp(2rem, 4.4vw, 3.2rem)",
                fontWeight: 350,
              }}
            >
              Tell us what you want to{" "}
              <em className="font-medium italic text-amber">grow</em>.
            </h2>
            <p className="font-hanken mb-9 max-w-[38ch] leading-relaxed text-dim">
              Book a free growth audit. We&apos;ll look at your brand and show
              you exactly where the leads are leaking — no obligation.
            </p>

            <ul className="flex flex-col gap-[18px]">
              {CONTACTS.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      href.startsWith("http") ? "noopener noreferrer" : undefined
                    }
                    className="group inline-flex items-center gap-3.5 text-text transition-colors hover:text-amber"
                  >
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-line-strong text-amber transition-colors group-hover:border-amber">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <span>
                      <span className="font-mono block text-[10px] uppercase tracking-wider text-faint">
                        {label}
                      </span>
                      <span className="font-hanken mt-1 block text-base">
                        {value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <LeadForm />
        </div>
      </div>
    </section>
  );
}
