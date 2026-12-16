import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Website / Store",
  "App Development",
  "SEO & Content",
  "Performance Marketing",
  "AI Agents / Nexus AI",
  "Full growth package",
] as const;

export const BUDGET_OPTIONS = [
  "Under ₹50k / $1k",
  "₹50k–2L / $1k–3k",
  "₹2L–5L / $3k–7k",
  "₹5L+ / $7k+",
] as const;

export const leadSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.email(),
  company: z.string().max(120).optional().or(z.literal("")),
  service: z.enum(SERVICE_OPTIONS),
  budget: z.enum(BUDGET_OPTIONS),
  message: z.string().max(1000).optional().or(z.literal("")),
});

export type LeadData = z.infer<typeof leadSchema>;
