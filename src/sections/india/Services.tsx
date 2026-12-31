import { useState } from "react";
import { SEPARATE, SERVICES, inr, type ServiceId } from "../../data/india";

/** Same rows as the international price list, with what is left out shown as clearly as what is included. */
export function IndiaServices({ onPick }: { onPick: (id: ServiceId) => void }) {
  const [open, setOpen] = useState<string | null>("business");
  return (
    <section className="s work sv-list" id="services" data-theme="gold" aria-labelledby="services-h">
      <h2 id="services-h">Services and starting prices</h2>
      <p className="lede">Each price covers a small, clearly defined version. You get the exact scope, price and dates in writing, and nothing starts until you agree.</p>
      <p className="in-abroad">
        Building an AI product, or adding AI to one? See <a href="/services/india/ai-ml-developer/">AI/ML development</a> and <a href="/services/india/ai-chatbot-cost/">what a chatbot costs</a>.
        <br />
        Business outside India? <a href="/services/?region=world">See the international page, in US dollars</a>.
      </p>
      <ul className="rows">
        {SERVICES.map((s) => {
          const isOpen = open === s.id;
          const time = s.monthly ? "stop any month" : `${s.days[0]} to ${s.days[1]} working days`;
          return (
            <li key={s.id} className={"row" + (isOpen ? " open" : "")}>
              <button type="button" aria-expanded={isOpen} aria-controls={`svc-${s.id}`} onClick={() => setOpen(isOpen ? null : s.id)}>
                <span className="t">{s.name}</span>{" "}
                <span className="k">
                  <span className="sv-from">from</span> <span className="sv-price">{inr(s.price)}</span> <span className="sv-time">{s.monthly ? `a month, ${time}` : time}</span>
                </span>
              </button>
              <div className="panel" id={`svc-${s.id}`} role="region" aria-label={s.name}>
                <div>
                  <div className="in">
                    <div>
                      <p className="in-why">{s.why}</p>
                      <p className="sv-actions">
                        <a className="pill" href="#estimate" onClick={() => onPick(s.id)}>
                          Estimate my cost
                        </a>
                      </p>
                    </div>
                    <div className="in-scope">
                      <div>
                        <h3>You get</h3>
                        <ul>
                          {s.get.map((g) => (
                            <li key={g}>{g}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3>Not included</h3>
                        <ul>
                          {s.not.map((g) => (
                            <li key={g}>{g}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="in-extra">
        <h3>Billed separately, in your name</h3>
        <dl>
          {SEPARATE.map((x) => (
            <div key={x.what}>
              <dt>{x.what}</dt>
              <dd>{x.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
