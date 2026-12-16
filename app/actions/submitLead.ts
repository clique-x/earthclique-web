"use server";

import { Resend } from "resend";
import { leadSchema, type LeadData } from "@/lib/leadSchema";

function renderLeadEmail(lead: LeadData) {
  const row = (label: string, value: string) =>
    `<tr><td style="padding:8px 14px;color:#6E665A;font:600 11px/1.4 ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;vertical-align:top;width:140px;">${label}</td><td style="padding:8px 14px;color:#1A1303;font:400 15px/1.5 ui-sans-serif,system-ui,sans-serif;">${value}</td></tr>`;
  return `<div style="background:#0E0D0B;padding:32px;font-family:ui-sans-serif,system-ui,sans-serif;color:#F3EEE4;">
    <h2 style="font-family:Georgia,serif;font-weight:400;color:#E8B44A;margin:0 0 18px;">New Earthclique enquiry</h2>
    <table style="background:#F3EEE4;border-radius:12px;overflow:hidden;border-collapse:collapse;width:100%;max-width:560px;">
      ${row("Name", escapeHtml(lead.name))}
      ${row("Email", escapeHtml(lead.email))}
      ${row("Company", escapeHtml(lead.company || "—"))}
      ${row("Service", escapeHtml(lead.service))}
      ${row("Budget", escapeHtml(lead.budget))}
      ${row("Message", escapeHtml(lead.message || "—").replace(/\n/g, "<br/>"))}
    </table>
  </div>`;
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export type SubmitLeadResult = {
  ok: boolean;
  error?: string;
  lead?: LeadData;
};

export async function submitLead(
  _prev: SubmitLeadResult,
  formData: FormData,
): Promise<SubmitLeadResult> {
  const raw = {
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    company: formData.get("company") ?? "",
    service: formData.get("service") ?? "",
    budget: formData.get("budget") ?? "",
    message: formData.get("message") ?? "",
  };

  const parsed = leadSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please fill in name, email, service, and budget.",
    };
  }

  const lead = parsed.data;

  if (process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from:
          process.env.RESEND_FROM_EMAIL ??
          "Earthclique <noreply@earthclique.com>",
        to: process.env.RESEND_TO_EMAIL ?? "hello@earthclique.com",
        subject: `New lead: ${lead.name} — ${lead.service}`,
        html: renderLeadEmail(lead),
      });
    } catch (err) {
      console.error("[submitLead] Resend send failed:", err);
    }
  }

  if (process.env.NEXUS_AI_WEBHOOK_URL) {
    try {
      await fetch(process.env.NEXUS_AI_WEBHOOK_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(lead),
      });
    } catch (err) {
      console.error("[submitLead] Nexus webhook failed:", err);
    }
  }

  return { ok: true, lead };
}
