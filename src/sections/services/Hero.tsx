import type { DemoId } from "../../data/services";

const TRY: { id: DemoId; label: string; note: string }[] = [
  { id: "extract", label: "Read an invoice", note: "and check that it adds up" },
  { id: "ask", label: "Ask a handbook", note: "and see where the answer came from" },
  { id: "run", label: "Run a refund", note: "and decide who has to approve it" },
];

export function ServicesHero({ onDemo }: { onDemo: (id: DemoId) => void }) {
  return (
    <section className="s sv-hero" id="top" data-theme="night">
      <h1>
        <span className="ln">
          <span className="w">Hand the busywork</span>
        </span>{" "}
        <span className="ln sv-out">
          <span className="w">to software</span>
        </span>
      </h1>
      <div className="sv-pitch">
        <p className="role">AI automation and custom software development</p>
        <p className="intro">
          I build chatbots, automated workflows and custom apps for business owners and startup founders. You get a written quote at a fixed price, starting from $75, and the code belongs to you.
        </p>
        <p className="cta">
          <a className="pill" href="#book">
            Book a free 15-minute consultation
          </a>
          <a className="pill ghost" href="#services">
            Explore services
          </a>
        </p>
      </div>
      <nav className="sv-try" aria-label="Live demos">
        <p>Try one now:</p>
        <ul>
          {TRY.map((t) => (
            <li key={t.id}>
              <a href="#demos" onClick={() => onDemo(t.id)}>
                <strong>{t.label}</strong> <span>{t.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
