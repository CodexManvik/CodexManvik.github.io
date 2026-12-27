import { CASES, SERVICES, type Case } from "../../data/services";

function Figure({ f }: { f: Case["figure"] }) {
  if (f.kind === "line")
    return (
      <figure className="sv-fig">
        <p className="sv-line">{f.text}</p>
        <figcaption>{f.label}</figcaption>
      </figure>
    );
  // Bars are drawn to scale: the shorter one is after/before of the longer one.
  const bar = (n: number, name: string) => (
    <div className={"sv-bar " + name.toLowerCase()}>
      <span className="sv-num">{n}</span>
      <span className="sv-track" aria-hidden="true">
        {f.ticks ? Array.from({ length: f.before }, (_, i) => <i key={i} className={i < n ? "on" : ""} />) : <i className="on" style={{ flex: `0 0 ${(n / f.before) * 100}%` }} />}
      </span>
      <span className="sv-when">
        {n === 1 ? f.unit.replace(/s$/, "") : f.unit} {name.toLowerCase()}
      </span>
    </div>
  );
  return (
    <figure className="sv-fig">
      {bar(f.before, "Before")}
      {bar(f.after, "After")}
      <figcaption>{f.label}</figcaption>
    </figure>
  );
}

export function Cases({ onQuote }: { onQuote: (id: string) => void }) {
  return (
    <section className="s sv-cases" id="cases" data-theme="night" aria-labelledby="cases-h">
      <h2 id="cases-h" className="sv-big">
        Problems I have worked on
      </h2>
      <p className="lede">These come from my internships, a capstone and a team project. None of them is freelance client work, and each one says so. The figures are ones I have already made public.</p>
      {CASES.map((c) => (
        <article key={c.id} className="sv-case rv" aria-labelledby={`case-${c.id}`}>
          <Figure f={c.figure} />
          <div>
            <h3 id={`case-${c.id}`}>{c.title}</h3>
            <p className="r">{c.relation}</p>
            <dl>
              <dt>Problem</dt>
              <dd>{c.problem}</dd>
              <dt>Solution</dt>
              <dd>{c.solution}</dd>
              <dt>Result</dt>
              <dd>
                <ul>
                  {c.results.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </dd>
            </dl>
            <p className="sv-links">
              {c.link && (
                <a href={c.link.href} rel="noopener">
                  {c.link.label}
                </a>
              )}
              <a href="#quote" onClick={() => onQuote(c.service)}>
                Ask about {SERVICES.find((s) => s.id === c.service)!.name}
              </a>
            </p>
          </div>
        </article>
      ))}
    </section>
  );
}
