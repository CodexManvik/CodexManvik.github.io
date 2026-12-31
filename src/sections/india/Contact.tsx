import { useEffect, useState, type FormEvent } from "react";
import { P } from "../../data/content";
import { HELLO, PHONE, WHATSAPP, wa } from "../../data/india";
import { WaIcon } from "./WhatsApp";

/** The form only writes a WhatsApp message. Nothing is stored or sent from this page. */
export function IndiaContact({
  title = "Tell me what takes up your day",
  lead = "Two lines are enough. I reply with whether I can help, a rough price and how long it would take. If you do not need a website, I will tell you that too.",
  hello = HELLO,
}: { title?: string; lead?: string; hello?: string }) {
  const [error, setError] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    if (!get("need")) {
      setError(true);
      e.currentTarget.querySelector<HTMLElement>("[name=need]")?.focus();
      return;
    }
    const text = ["Hi Manvik,", "", get("need"), "", get("name") && `Name: ${get("name")}`, get("business") && `Business: ${get("business")}`].filter((x, i) => x || i < 4).join("\n").trim();
    window.open(wa(text), "_blank", "noopener");
  };
  return (
    <section className="s sv-contact in-contact" id="contact" data-theme="gold" aria-labelledby="contact-h">
      <h2 id="contact-h" className="sv-big">
        {title}
      </h2>
      <div className="sv-ways">
        <div>
          <p className="in-lead">{lead}</p>
          <ul className="in-direct">
            <li>
              <a href={wa(hello)} target="_blank" rel="noopener">
                WhatsApp {PHONE}
              </a>
            </li>
            <li>
              <a href={`tel:+${WHATSAPP}`}>Call {PHONE}</a>
            </li>
            <li>
              <a href={`mailto:${P.email}`}>{P.email}</a>
            </li>
          </ul>
        </div>
        <form onSubmit={submit} noValidate>
          <div className="sv-two">
            <div className="sv-field">
              <label htmlFor="in-name">Your name</label>
              <input id="in-name" name="name" autoComplete="name" enterKeyHint="next" />
            </div>
            <div className="sv-field">
              <label htmlFor="in-business">Business and city</label>
              <input id="in-business" name="business" autoComplete="organization" enterKeyHint="next" />
            </div>
          </div>
          <div className="sv-field">
            <label htmlFor="in-need">What do you need help with?</label>
            <textarea id="in-need" name="need" rows={4} required maxLength={800} aria-invalid={error} aria-describedby={error ? "in-need-e" : undefined} onChange={() => setError(false)} />
            {error && (
              <p className="sv-error" id="in-need-e" role="alert">
                <span aria-hidden="true">!</span>Write a line about what you need, so I can answer it.
              </p>
            )}
          </div>
          <button className="pill" type="submit">
            Continue on WhatsApp
          </button>
          <p className="sv-small">This opens WhatsApp with your message ready. This page does not store or send anything.</p>
        </form>
      </div>
    </section>
  );
}

/** Phones only, and hidden while the first screen, calculator or contact section already offers WhatsApp. */
export function WhatsAppFloat({ hello = HELLO }: { hello?: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const zones = ["#top", "#estimate", "#contact"].map((s) => document.querySelector(s)).filter((e): e is Element => !!e);
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setShow(seen.size === 0 && zones[zones.length - 1].getBoundingClientRect().top > 0);
    });
    zones.forEach((z) => io.observe(z));
    return () => io.disconnect();
  }, []);
  return (
    <a className={"in-float" + (show ? " on" : "")} href={wa(hello)} target="_blank" rel="noopener" aria-label="Ask on WhatsApp" tabIndex={show ? undefined : -1} aria-hidden={!show}>
      <WaIcon size={30} />
    </a>
  );
}
