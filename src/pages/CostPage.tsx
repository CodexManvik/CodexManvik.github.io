import { useState } from "react";
import { Footer } from "../components/Chrome";
import { mailto } from "../data/enquiry";
import { botPrice, COST_FAQ, COST_ROWS, COST_START, DRIVERS, EXTRAS, extraPrice, KINDS, MODEL_SOURCE, MODELS, PAGES, roundUp, RUPEES_PER_DOLLAR, servicesOf, TOKENS, usageCost, type CostPick } from "../data/hire";
import { estimate, inr, service, wa } from "../data/india";
import { useReveal, useSectionTheme } from "../hooks/motion";
import { HireFaq, HireHero } from "../sections/HireParts";
import { IndiaContact, WhatsAppFloat } from "../sections/india/Contact";
import { Rolling } from "../sections/india/Play";
import { WaIcon } from "../sections/india/WhatsApp";
import "../services.css";
import "../india.css";
import "../hire.css";

const HELLO = "Hi Manvik, I want a chatbot for my business. We are ";
const num = (n: number) => n.toLocaleString("en-IN");

function Estimator() {
  const [p, setP] = useState<CostPick>(COST_START);
  const ai = p.kind !== "whatsapp";
  const e = estimate({ business: "other", site: "none", pages: 0, features: p.extras, automations: [...servicesOf(p.kind)], care: p.care });
  const usage = ai ? roundUp(usageCost(p.model, p.answers)) : 0;
  const model = MODELS.find((m) => m.id === p.model)!;
  const monthly = usage + e.monthly;
  const whatsapp = p.kind !== "chatbot";
  const besides = [ai && "hosting", whatsapp && "WhatsApp charges"].filter(Boolean).join(" and ");
  const text = [
    "Hi Manvik, I used the chatbot calculator on your website.",
    "",
    `I need: ${p.kind === "both" ? "WhatsApp replies and an AI chatbot on my website" : KINDS.find((k) => k.id === p.kind)!.label}`,
    p.extras.length ? `Extras: ${EXTRAS.filter((x) => p.extras.includes(x.id)).map((x) => x.label).join(", ")}` : "",
    ai ? `Answers a month: about ${num(p.answers)}` : "",
    p.care ? "Maintenance: yes" : "",
    `Estimate shown: ${inr(e.low)} to ${inr(e.high)} to build${monthly ? `, about ${inr(monthly)} a month` : ""}, plus ${besides}`,
    "",
    "My business and city: ",
  ]
    .filter((x, i, all) => x || all[i - 1])
    .join("\n");

  return (
    <section className="s in-calc" id="estimate" data-theme="panel" aria-labelledby="est-h">
      <h2 id="est-h" className="sv-big hr-wide">
        Work out your own bill
      </h2>
      <p className="lede">Most quotes show the first number and forget the second. This shows both.</p>
      <div className="in-calc-grid">
        <form onSubmit={(ev) => ev.preventDefault()}>
          <fieldset className="in-chips">
            <legend>What you need</legend>
            {KINDS.map((k) => (
              <label key={k.id}>
                <input type="radio" name="kind" checked={p.kind === k.id} onChange={() => setP({ ...p, kind: k.id })} />
                <span>{k.label}</span>
              </label>
            ))}
          </fieldset>
          <p className="hr-note" style={{ marginTop: "-1.2rem" }}>
            {KINDS.find((k) => k.id === p.kind)!.note}
          </p>
          {ai && (
            <>
              <div className="in-pages">
                <label htmlFor="answers">
                  AI answers a month <output htmlFor="answers">{num(p.answers)}</output>
                </label>
                <input id="answers" type="range" min="200" max="20000" step="200" value={p.answers} onChange={(ev) => setP({ ...p, answers: +ev.target.value })} />
                <p>About {num(Math.max(1, Math.round(p.answers / 30)))} a day.</p>
              </div>
              <fieldset className="in-chips">
                <legend>AI model</legend>
                {MODELS.map((m) => (
                  <label key={m.id}>
                    <input type="radio" name="model" checked={p.model === m.id} onChange={() => setP({ ...p, model: m.id })} />
                    <span>{m.label}</span>
                  </label>
                ))}
                <p className="hr-note">Budget for the larger one. If the small one passes your test questions, you pay less.</p>
              </fieldset>
            </>
          )}
          <fieldset className="in-list">
            <legend>Extras</legend>
            {EXTRAS.map((x) => (
              <label key={x.id}>
                <input type="checkbox" checked={p.extras.includes(x.id)} onChange={() => setP({ ...p, extras: p.extras.includes(x.id) ? p.extras.filter((y) => y !== x.id) : [...p.extras, x.id] })} />
                <span>
                  <strong>{x.label}</strong> <small>{x.note}</small>
                </span>
                <span>+{inr(extraPrice(x.id))}</span>
              </label>
            ))}
            <label>
              <input type="checkbox" checked={p.care} onChange={() => setP({ ...p, care: !p.care })} />
              <span>
                <strong>Monthly maintenance</strong> <small>Changes, backups and checks. Stop any month.</small>
              </span>
              <span>{inr(service("care").price)} a month</span>
            </label>
          </fieldset>
        </form>

        <div className="in-total hr-bill" id="total">
          <div role="status">
            <section aria-label="Paid once">
              <h3>Paid once</h3>
              <p className="hr-sum">
                <Rolling value={e.low} show={inr} /> <small>to</small> <Rolling value={e.high} show={inr} />
              </p>
              <p>Ready in {e.time}.</p>
            </section>
            <section aria-label="Paid every month" style={{ paddingTop: "1.2rem" }}>
              <h3>{monthly ? `Every month, plus ${besides}` : "Every month"}</h3>
              {/* Never a big zero: WhatsApp still bills for messages, and that amount is not known here. */}
              <p className="hr-sum">{monthly ? <Rolling value={monthly} show={inr} /> : "WhatsApp charges"}</p>
              {ai && (
                <p>
                  {p.care ? `About ${inr(usage)} of that is AI usage, paid` : "For AI usage, paid"} to the AI provider and not to me.
                </p>
              )}
              {!ai && <p>There is no AI bill. Meta or your WhatsApp provider charges you directly, depending on the messages you send. I estimate that in your quote.</p>}
            </section>
          </div>
          <ul>
            {e.lines.map((l) => (
              <li key={l.label}>
                <span>{l.label}</span>
                <span>{inr(l.price)}</span>
              </li>
            ))}
          </ul>
          <a className="pill in-wa" href={wa(text)} target="_blank" rel="noopener">
            <WaIcon /> Send this on WhatsApp
          </a>
          <p className="in-small">
            You can edit the message before you send it. Prefer email? <a href={mailto("Chatbot enquiry", text)}>Send it by email</a>.
          </p>
          <p className="in-small">An estimate, not a quote. Hosting, a domain and WhatsApp charges are not in the monthly figure.</p>
        </div>
      </div>
      {ai && <p className="hr-math">
        How AI usage is worked out: I count {num(TOKENS.input)} tokens read and {num(TOKENS.output)} written for each answer. That covers three AI calls (judging the evidence, writing the reply, checking the sources) and the earlier messages in the chat. Long chats and retries cost more. A token is about three quarters of an English word, and Hindi usually needs more. The example prices are for {model.name}, ${model.input} per million tokens read and ${model.output} per million written, from <a href={MODEL_SOURCE}>Anthropic's price list</a> on 31 December 2026, at ₹{RUPEES_PER_DOLLAR} to the dollar and before tax. Other providers charge differently.
      </p>}
    </section>
  );
}

export function CostPage() {
  useReveal("cost");
  useSectionTheme("cost");
  return (
    <div className="sv in">
      <main id="main">
        <HireHero
          top="AI chatbot cost"
          out="in India"
          role="Real prices, from the person who builds it"
          intro={`I charge from ${inr(botPrice("chatbot"))} for an AI chatbot that answers from your documents, and from ${inr(botPrice("whatsapp"))} for WhatsApp replies without AI. Running the AI costs extra. For 1,000 answers a month, I would budget about ${inr(roundUp(usageCost("large", 1000)))} on a strong model, or about ${inr(roundUp(usageCost("small", 1000)))} on a small one, plus hosting.`}
        >
          <a className="pill" href="#estimate">
            Work out my cost
          </a>
          <a className="pill ghost" href="#prices">
            See the price table
          </a>
        </HireHero>

        <section className="s hr-short" id="prices" data-theme="gold" aria-labelledby="prices-h">
          <h2 id="prices-h" className="sv-big hr-wide">
            What you get at each price
          </h2>
          <p className="lede">These are my starting prices, not a market average. Use them to check what any other quote leaves out.</p>
          <table className="hr-table">
            <thead>
              <tr>
                <th scope="col">Type</th>
                <th scope="col">What it does</th>
                <th scope="col">Starts at</th>
                <th scope="col">Time</th>
                <th scope="col">You also pay for</th>
              </tr>
            </thead>
            <tbody>
              {COST_ROWS.map((r) => (
                <tr key={r.what}>
                  <th scope="row">{r.what}</th>
                  <td>{r.text}</td>
                  <td className="hr-big">{r.price}</td>
                  <td className="hr-day">{r.time}</td>
                  <td data-label="You also pay for:">{r.run}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <Estimator />

        <section className="s in-ind" id="drivers" data-theme="night" aria-labelledby="drivers-h">
          <h2 id="drivers-h" className="sv-big hr-wide">
            What pushes the price up
          </h2>
          <dl>
            {DRIVERS.map((d) => (
              <div key={d.up}>
                <dt>{d.up}</dt>
                <dd>{d.why}</dd>
              </div>
            ))}
          </dl>
          <p className="lede" style={{ marginTop: "2.5rem", marginBottom: 0 }}>
            Comparing quotes? Here are <a href={`${PAGES.developer}#questions`}>seven questions to ask every developer</a>, with my own answers. You can also <a href={`${PAGES.rag}#demo`}>try a chatbot that shows its sources</a>.
          </p>
        </section>

        <HireFaq title="Money questions" faq={COST_FAQ} hello={HELLO} />
        <IndiaContact title="Get a price for yours" lead="Tell me what customers keep asking you, and where the answers live today. I reply with a rough price, a rough running cost, and whether you need AI at all." hello={HELLO} />
      </main>
      <Footer />
      <WhatsAppFloat hello={HELLO} />
    </div>
  );
}
