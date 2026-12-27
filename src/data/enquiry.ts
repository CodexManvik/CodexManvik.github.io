import { P } from "./content";

/** Everything the enquiry form collects. Kept apart from the form so the email and the endpoint send the same text. */
export interface Quote { name: string; email: string; company: string; service: string; budget: string; timeline: string; details: string }

export const quoteSubject = (q: Quote) => `Project enquiry: ${q.service || "not sure yet"}`;
export const quoteBody = (q: Quote) => {
  const lines = [`Name: ${q.name}`, `Email: ${q.email}`];
  if (q.company) lines.push(`Company: ${q.company}`);
  lines.push(`Service: ${q.service || "Not sure yet"}`, `Budget (USD): ${q.budget || "Not sure yet"}`, `Timeline: ${q.timeline || "No fixed date"}`, "", q.details);
  return lines.join("\n");
};

export const mailto = (subject: string, body: string) => `mailto:${P.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;

/** Opens the visitor's email app without leaving the page. */
export function openMail(subject: string, body: string) {
  const a = document.createElement("a");
  a.href = mailto(subject, body);
  document.body.append(a);
  a.click();
  a.remove();
}
