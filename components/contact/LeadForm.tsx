"use client";

import { useActionState, useEffect } from "react";
import { submitLead, type SubmitLeadResult } from "@/app/actions/submitLead";
import { BUDGET_OPTIONS, SERVICE_OPTIONS } from "@/lib/leadSchema";

const initialState: SubmitLeadResult = { ok: false };

const FIELD_CLASS =
  "font-hanken w-full rounded-xl border border-line bg-bg px-4 py-3.5 text-base text-text transition-[border-color,box-shadow] duration-200 focus:border-amber focus:outline-none focus:ring-2 focus:ring-[rgba(232,180,74,0.12)]";

const LABEL_CLASS =
  "font-mono mb-2 block text-[10px] uppercase tracking-wider text-dim";

const SELECT_CHEVRON =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none'><path d='M1 1.5L6 6.5L11 1.5' stroke='%23A89F8E' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/></svg>\")";

function buildWhatsAppUrl(lead: NonNullable<SubmitLeadResult["lead"]>) {
  const phone =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918755572898";
  const text = `New enquiry via Earthclique site

*Name:* ${lead.name}
*Email:* ${lead.email}
*Company:* ${lead.company || "—"}
*Needs:* ${lead.service}
*Budget:* ${lead.budget}
*Project:* ${lead.message || "—"}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export default function LeadForm() {
  const [state, formAction, isPending] = useActionState(
    submitLead,
    initialState,
  );

  useEffect(() => {
    if (!state.ok || !state.lead) return;
    window.open(buildWhatsAppUrl(state.lead), "_blank", "noopener,noreferrer");
  }, [state]);

  if (state.ok) {
    return (
      <div className="rounded-3xl border border-line bg-surface p-9">
        <h3 className="font-fraunces text-3xl text-amber">
          Brilliant — let&apos;s build. <span aria-hidden>ॐ</span>
        </h3>
        <p className="font-hanken mt-4 leading-relaxed text-dim">
          We&apos;ve opened WhatsApp with your details. If it didn&apos;t open,
          just message us directly and we&apos;ll take it from there.
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="rounded-3xl border border-line bg-surface p-9"
      noValidate
    >
      <div className="mb-5">
        <label htmlFor="lead-name" className={LABEL_CLASS}>
          Name
        </label>
        <input
          id="lead-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className={FIELD_CLASS}
          placeholder="Your full name"
        />
      </div>

      <div className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="lead-email" className={LABEL_CLASS}>
            Email
          </label>
          <input
            id="lead-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={FIELD_CLASS}
            placeholder="you@brand.com"
          />
        </div>
        <div>
          <label htmlFor="lead-company" className={LABEL_CLASS}>
            Company (optional)
          </label>
          <input
            id="lead-company"
            name="company"
            type="text"
            autoComplete="organization"
            className={FIELD_CLASS}
            placeholder="Brand or company name"
          />
        </div>
      </div>

      <div className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="lead-service" className={LABEL_CLASS}>
            What you need
          </label>
          <select
            id="lead-service"
            name="service"
            required
            defaultValue=""
            className={`${FIELD_CLASS} appearance-none bg-no-repeat pr-10`}
            style={{
              backgroundImage: SELECT_CHEVRON,
              backgroundPosition: "right 1rem center",
              backgroundSize: "12px 8px",
            }}
          >
            <option value="" disabled>
              Choose a service…
            </option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="lead-budget" className={LABEL_CLASS}>
            Budget range
          </label>
          <select
            id="lead-budget"
            name="budget"
            required
            defaultValue=""
            className={`${FIELD_CLASS} appearance-none bg-no-repeat pr-10`}
            style={{
              backgroundImage: SELECT_CHEVRON,
              backgroundPosition: "right 1rem center",
              backgroundSize: "12px 8px",
            }}
          >
            <option value="" disabled>
              Choose a range…
            </option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-5">
        <label htmlFor="lead-message" className={LABEL_CLASS}>
          Tell us about the project (optional)
        </label>
        <textarea
          id="lead-message"
          name="message"
          rows={4}
          className={`${FIELD_CLASS} resize-y`}
          placeholder="What are you trying to build, sell or grow?"
        />
      </div>

      {state.error && (
        <p className="font-hanken mb-4 text-sm text-clay" role="alert">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="font-hanken w-full rounded-full bg-amber px-6 py-4 text-base font-semibold text-[#1A1303] transition-[transform,box-shadow,background-color,opacity] duration-200 hover:-translate-y-0.5 hover:bg-amber-soft hover:shadow-[0_10px_30px_-10px_rgba(232,180,74,0.55)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Sending…" : "Send & open WhatsApp →"}
      </button>

      <p className="font-mono mt-5 text-center text-xs text-faint">
        Prefer email? Write to{" "}
        <a
          href="mailto:hello@earthclique.com"
          className="text-dim underline-offset-4 hover:text-amber hover:underline"
        >
          hello@earthclique.com
        </a>{" "}
        — we reply within 24 hours.
      </p>
    </form>
  );
}
