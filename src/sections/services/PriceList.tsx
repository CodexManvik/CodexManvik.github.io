import { useState } from "react";
import { SERVICES, usd, type DemoId } from "../../data/services";

/** Same rows as "Selected work" on the home page, with the price set as large as the name. */
export function PriceList({ onQuote, onDemo }: { onQuote: (id: string) => void; onDemo: (id: DemoId) => void }) {
  const [open, setOpen] = useState<string | null>(SERVICES[0].id);
  return (
    <section className="s work sv-list" id="services" data-theme="gold" aria-labelledby="services-h">
      <h2 id="services-h">Services and starting prices</h2>
      <p className="lede">Prices are in US dollars, for a small and clearly defined version of each service. Your quote depends on scope, and you see it in writing before any work starts. Want a chatbot that answers from your documents? <a href="/services/rag-chatbot-developer/">See how I build RAG chatbots</a>.</p>
      <ul className="rows">
        {SERVICES.map((s) => {
          const isOpen = open === s.id;
          return (
            <li key={s.id} className={"row" + (isOpen ? " open" : "")}>
              <button type="button" aria-expanded={isOpen} aria-controls={`svc-${s.id}`} onClick={() => setOpen(isOpen ? null : s.id)}>
                <span className="t">{s.name}</span>{" "}
                <span className="k">
                  <span className="sv-from">from</span> <span className="sv-price">{usd(s.price)}</span> <span className="sv-time">{s.time}</span>
                </span>
              </button>
              <div className="panel" id={`svc-${s.id}`} role="region" aria-label={s.name}>
                <div>
                  <div className="in">
                    <div>
                      <h3>The problem</h3>
                      <p>{s.problem}</p>
                      <h3>What I build</h3>
                      <p>{s.solution}</p>
                    </div>
                    <div>
                      <h3>What you get</h3>
                      <ul>
                        {s.get.map((g) => (
                          <li key={g}>{g}</li>
                        ))}
                      </ul>
                      <p className="sv-meta">
                        <strong>Usual delivery:</strong> {s.time}
                        <br />
                        <strong>Built with:</strong> {s.tech.join(", ")}
                      </p>
                      <p className="sv-actions">
                        <a className="pill" href="#quote" onClick={() => onQuote(s.id)}>
                          Get a quote for this
                        </a>
                        {s.demo && (
                          <a className="pill ghost" href="#demos" onClick={() => onDemo(s.demo!.id)}>
                            {s.demo.label}
                          </a>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="more">
        Need something that is not on the list?{" "}
        <a href="#quote" onClick={() => onQuote("")}>
          Describe it and I will tell you if I can build it
        </a>
        .
      </p>
    </section>
  );
}
