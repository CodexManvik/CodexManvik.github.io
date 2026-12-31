import { P } from "../data/content";

const OFFERS = [
  { name: "RAG chatbots", text: "They answer from your documents and show the source.", href: "/services/rag-chatbot-developer/", link: "Try one" },
  { name: "LLM agents and automation", text: "Repeat work done for you, with a person approving the risky steps.", href: "/services/?region=world#demos", link: "Run a demo" },
  { name: "Startup MVPs", text: "The first version of your AI product, live and ready to show.", href: "/services/india/ai-ml-developer/", link: "How I work with startups" },
  { name: "Document reading and OCR", text: "Invoices, forms and scans turned into checked data.", href: "/services/?region=world#demos", link: "Read a sample invoice" },
];

export function Hire() {
  return (
    <section className="s hire" id="hire" data-theme="panel" aria-labelledby="hire-h">
      <h2 id="hire-h">Hire me for a project</h2>
      <p className="hire-say">
        Ask three developers for a chatbot and you will get three demos that look the same. Mine shows where each answer came from, admits when it does not know, and comes with the test results.
      </p>
      <dl>
        {OFFERS.map((o) => (
          <div key={o.name}>
            <dt>{o.name}</dt>
            <dd>
              {o.text} <a href={o.href}>{o.link}</a>
            </dd>
          </div>
        ))}
      </dl>
      <div className="hire-how">
        <p>
          I work remotely with clients anywhere. I live in Ghaziabad, in Delhi NCR, and come on site for the right project. You get a fixed quote in writing, and the code is yours.
        </p>
        <p className="cta">
          <a className="pill" href={`mailto:${P.email}?subject=Project%20enquiry`}>
            Email me about a project
          </a>
          {/* ?region=world: scripts/region.js would otherwise send visitors in India to the rupee page. */}
          <a className="pill ghost" href="/services/?region=world">
            Prices in dollars
          </a>
          <a className="pill ghost" href="/services/india/">
            Prices in rupees
          </a>
        </p>
      </div>
      <p className="hire-team">
        Hiring for a team instead? I am a final-year student open to AI/ML internships now and full-time roles from 2027. <a href={P.resume}>Read my resume</a>.
      </p>
    </section>
  );
}
