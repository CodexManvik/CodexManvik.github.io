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

/** Gmail's compose window in the browser, filled in. */
export const gmail = (subject: string, body: string) => `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(P.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Phones and tablets, where the email app is the better place to write. An iPad calls itself a Mac, but a Mac has no touch screen. */
export const onPhone = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

/**
 * Opens the written email without leaving the page: the email app on a phone, Gmail in a new tab on a computer,
 * where the default email app is often one the visitor never set up.
 */
export function openMail(subject: string, body: string) {
  const a = document.createElement("a");
  if (onPhone()) a.href = mailto(subject, body);
  else {
    a.href = gmail(subject, body);
    a.target = "_blank";
    a.rel = "noopener";
  }
  document.body.append(a);
  a.click();
  a.remove();
}
