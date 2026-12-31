import type { ReactNode } from "react";
import { P } from "../data/content";
import { wa } from "../data/india";

/** First screen of the hiring pages. The two lines are one heading, set the same way as on the services pages. */
export function HireHero({ top, out, role, intro, children }: { top: string; out: string; role: string; intro: ReactNode; children: ReactNode }) {
  return (
    <section className="s sv-hero hr-hero" id="top" data-theme="night" style={{ paddingBottom: "clamp(2.5rem,6vw,5rem)" }}>
      <h1>
        <span className="ln">
          <span className="w">{top}</span>
        </span>{" "}
        <span className="ln sv-out">
          <span className="w">{out}</span>
        </span>
      </h1>
      <div className="sv-pitch">
        <p className="role">{role}</p>
        <p className="intro">{intro}</p>
        <p className="cta">{children}</p>
      </div>
    </section>
  );
}

export function HireFaq({ title, faq, hello }: { title: string; faq: { q: string; a: string }[]; hello?: string }) {
  return (
    <section className="s sv-faq hr-short" id="faq" data-theme="night" aria-labelledby="faq-h">
      <div>
        <h2 id="faq-h" className="sv-big">
          {title}
        </h2>
        <p className="lede">
          Not answered here?{" "}
          {hello ? (
            <a href={wa(hello)} target="_blank" rel="noopener">
              Ask on WhatsApp
            </a>
          ) : (
            <a href={`mailto:${P.email}`}>Email me</a>
          )}
          .
        </p>
      </div>
      <div className="sv-qa">
        {faq.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
