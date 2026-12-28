import { BUSINESSES, CALC, DEMOS, enquiry, estimate, inr, service, wa, type DemoId, type Selection, type SiteKind } from "../../data/india";
import { mailto } from "../../data/enquiry";
import { Rolling } from "./Play";
import { WaIcon } from "./WhatsApp";

const SITES: { id: SiteKind; label: string }[] = [
  { id: "business", label: "Business website" },
  { id: "coaching", label: "Coaching website" },
  { id: "portfolio", label: "Personal portfolio" },
  { id: "none", label: "No website" },
];
const toggle = <T,>(list: T[], x: T) => (list.includes(x) ? list.filter((y) => y !== x) : [...list, x]);

interface Props {
  pick: Selection;
  like?: DemoId;
  setPick: (s: Selection) => void;
  onBusiness: (id: string) => void;
}
export function Calculator({ pick, like, setPick, onBusiness }: Props) {
  const e = estimate(pick);
  const text = enquiry(pick, like);
  const pagesIn = pick.site === "none" ? 0 : CALC.pagesIncluded[pick.site];
  const demo = DEMOS.find((d) => d.id === like);
  return (
    <section className="s in-calc" id="estimate" data-theme="panel" aria-labelledby="calc-h">
      <h2 id="calc-h" className="sv-big">
        What would mine cost?
      </h2>
      <p className="lede">
        {demo ? `Set up for ${demo.similar}. Change anything you like.` : "Choose your business and I will fill in what most people like you need. Change anything you like."}
      </p>
      <div className="in-calc-grid">
        <form onSubmit={(ev) => ev.preventDefault()}>
          <fieldset className="in-chips">
            <legend>Your business</legend>
            {BUSINESSES.map((b) => (
              <label key={b.id}>
                <input type="radio" name="business" checked={pick.business === b.id} onChange={() => onBusiness(b.id)} />
                <span>{b.label}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="in-chips">
            <legend>Website</legend>
            {SITES.map((s) => (
              <label key={s.id}>
                <input type="radio" name="site" checked={pick.site === s.id} onChange={() => setPick({ ...pick, site: s.id, pages: s.id === "none" ? 0 : CALC.pagesIncluded[s.id] })} />
                <span>{s.label}</span>
              </label>
            ))}
          </fieldset>
          {pick.site !== "none" && (
            <div className="in-pages">
              <label htmlFor="pages">
                Pages <output htmlFor="pages">{pick.pages}</output>
              </label>
              <input id="pages" type="range" min="1" max={CALC.maxPages} value={pick.pages} onChange={(ev) => setPick({ ...pick, pages: +ev.target.value })} />
              <p>
                {pagesIn === 1 ? "1 page is" : `${pagesIn} pages are`} included. Each extra page adds {inr(CALC.extraPage)}.
              </p>
            </div>
          )}
          <fieldset className="in-list">
            <legend>Automation</legend>
            {CALC.automations.map((id) => (
              <label key={id}>
                <input type="checkbox" checked={pick.automations.includes(id)} onChange={() => setPick({ ...pick, automations: toggle(pick.automations, id) })} />
                <span>
                  <strong>{service(id).name}</strong>
                </span>
                <span>+{inr(service(id).price)}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="in-list">
            <legend>Features</legend>
            {CALC.features.map((f) => (
              <label key={f.id}>
                <input type="checkbox" checked={pick.features.includes(f.id)} onChange={() => setPick({ ...pick, features: toggle(pick.features, f.id) })} />
                <span>
                  <strong>{f.label}</strong> <small>{f.note}</small>
                </span>
                <span>+{inr(f.price)}</span>
              </label>
            ))}
            <label>
              <input type="checkbox" checked={pick.care} onChange={() => setPick({ ...pick, care: !pick.care })} />
              <span>
                <strong>Monthly maintenance</strong> <small>Changes, backups and checks</small>
              </span>
              <span>{inr(service("care").price)} a month</span>
            </label>
          </fieldset>
          {e.low > 0 && (
            <a className="in-peek" href="#total">
              <strong>
                <Rolling value={e.low} show={inr} /> to <Rolling value={e.high} show={inr} />
              </strong>{" "}
              See the details
            </a>
          )}
        </form>
        <div className="in-total" id="total">
          <div role="status">
            {e.low ? (
              <>
                <p className="in-total-t">Likely range</p>
                <p className="in-range">
                  <span>
                    <Rolling value={e.low} show={inr} />
                  </span>{" "}
                  <small>to</small>{" "}
                  <span>
                    <Rolling value={e.high} show={inr} />
                  </span>
                </p>
                <p>
                  Ready in {e.time}
                  {e.monthly > 0 && `, then ${inr(e.monthly)} a month`}.
                </p>
              </>
            ) : e.monthly ? (
              <>
                <p className="in-total-t">Maintenance only</p>
                <p className="in-range">
                  <span>{inr(e.monthly)}</span> <small>a month</small>
                </p>
                <p>For a website you already have. Stop any month.</p>
              </>
            ) : (
              <p className="in-total-t">Pick a website or an automation to see a price.</p>
            )}
          </div>
          {e.lines.length > 0 && (
            <ul>
              {e.lines.map((l) => (
                <li key={l.label}>
                  <span>{l.label}</span>
                  <span>{inr(l.price)}</span>
                </li>
              ))}
            </ul>
          )}
          <a className="pill in-wa" href={wa(text)} target="_blank" rel="noopener">
            <WaIcon /> Send this on WhatsApp
          </a>
          <p className="in-small">
            Opens WhatsApp with your choices written out. You can edit the message before you send it. Prefer email? <a href={mailto("Website enquiry", text)}>Send it by email</a>.
          </p>
          <p className="in-small">An estimate, not a quote. Domain, hosting, subscriptions and API usage are separate.</p>
        </div>
      </div>
    </section>
  );
}
