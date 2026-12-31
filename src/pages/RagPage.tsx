import { useState } from "react";
import { Footer } from "../components/Chrome";
import { FAILURES, PAGES, PIPELINE, RAG_FAQ, RAG_WORK } from "../data/hire";
import { SERVICES, usd } from "../data/services";
import { AskDemo } from "../demos/AskDemo";
import { useReveal, useSectionTheme } from "../hooks/motion";
import { HireFaq, HireHero } from "../sections/HireParts";
import { Contact } from "../sections/services/Contact";
import { StickyBook } from "../sections/services/StickyBook";
import "../services.css";
import "../india.css";
import "../hire.css";

const RAG = SERVICES.find((s) => s.id === "chatbots")!;

export function RagPage() {
  const [service, setService] = useState(RAG.id);
  useReveal("rag");
  useSectionTheme("rag");
  return (
    <div className="sv">
      <main id="main">
        <HireHero
          top="RAG chatbots that"
          out="show their source"
          role="Freelance RAG chatbot developer"
          intro={`I am Manvik Talwar, a developer in India working with clients anywhere. I build chatbots that answer from your documents, link to the page they used, and say so when the answer is not there. From ${usd(RAG.price)}.`}
        >
          <a className="pill" href="#demo">
            Try to catch it out
          </a>
          <a className="pill ghost" href="#book">
            Book a free 15-minute call
          </a>
        </HireHero>

        <section className="s sv-demos" id="demo" data-theme="panel" aria-labelledby="demo-h">
          <h2 id="demo-h" className="sv-big hr-wide">
            It knows when to say no
          </h2>
          <p className="lede">The first question has no answer in the handbook, and the chatbot says so. Now ask it something real and check the page it quotes. It runs in your browser, and nothing you type is sent anywhere.</p>
          <AskDemo first="What is the CEO's salary?" />
        </section>

        <section className="s sv-process" id="how" data-theme="gold" aria-labelledby="how-h">
          <h2 id="how-h" className="sv-big hr-wide">
            How an answer gets made
          </h2>
          <ol className="sv-reel">
            {PIPELINE.map((s, i) => (
              <li key={s.title}>
                <span className="sv-n" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{s.title}</h3>
                <p className="sv-when">{s.tools}</p>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="s hr-short" id="failures" data-theme="night" aria-labelledby="fail-h">
          <h2 id="fail-h" className="sv-big hr-wide">
            How RAG chatbots go wrong
          </h2>
          <p className="lede">If you already have a chatbot that does one of these, I can repair it. You do not always need a new one.</p>
          <table className="hr-table">
            <thead>
              <tr>
                <th scope="col">What you see</th>
                <th scope="col">The usual cause</th>
                <th scope="col">What I build in</th>
              </tr>
            </thead>
            <tbody>
              {FAILURES.map((f) => (
                <tr key={f.seen}>
                  <th scope="row">{f.seen}</th>
                  <td data-label="Cause:">{f.cause}</td>
                  <td data-label="Fix:">{f.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="s in-work hr-three" id="work" data-theme="panel" aria-labelledby="work-h">
          <h2 id="work-h" className="sv-big hr-wide">
            Three I have built
          </h2>
          <p className="lede">None of these was freelance client work. All three are open for you to read.</p>
          <ul>
            {RAG_WORK.map((w) => (
              <li key={w.title}>
                <p>{w.relation}</p>
                <h3>{w.title}</h3>
                <p>
                  {w.text}{" "}
                  <a href={w.href} rel="noopener">
                    {w.link}
                    <span className="in-vh">: {w.title}</span>
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="s hr-short" id="price" data-theme="gold" aria-labelledby="price-h">
          <div className="hr-offer">
            <div>
              <h2 id="price-h" className="sv-big">
                From {usd(RAG.price)}
              </h2>
              <p>
                Usually {RAG.time}. That covers a small, clearly defined first version. You get the scope, price and dates in writing, and nothing starts until you agree.
              </p>
              <p>
                In India? See <a href={PAGES.cost}>chatbot costs in rupees</a>.
              </p>
            </div>
            <div>
              <h3>What you get</h3>
              <ul>
                {RAG.get.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
              <h3>What raises the price</h3>
              <ul>
                <li>Scanned pages, complex tables or thousands of files</li>
                <li>Logins, and different answers for different people</li>
                <li>Connections to Slack, WhatsApp, a CRM or your own app</li>
                <li>Models and search running on your own servers</li>
              </ul>
              <a className="pill" href="#quote">
                Get a quote
              </a>
            </div>
          </div>
        </section>

        <HireFaq title="RAG, in plain words" faq={RAG_FAQ} />
        <Contact title="What should it know?" service={service} onService={setService} />
      </main>
      <Footer />
      <StickyBook />
    </div>
  );
}
