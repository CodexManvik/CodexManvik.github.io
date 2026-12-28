import { BUSINESSES, FAQ, HELLO, WORK, wa } from "../../data/india";

export function Industries({ onPick }: { onPick: (id: string) => void }) {
  return (
    <section className="s in-ind" id="industries" data-theme="panel" aria-labelledby="ind-h">
      <h2 id="ind-h" className="sv-big">
        If this is your business
      </h2>
      <dl>
        {BUSINESSES.filter((b) => b.id !== "personal" && b.id !== "other").map((b) => (
          <div key={b.id}>
            <dt>{b.label}</dt>
            <dd>
              {b.helps}{" "}
              <a href="#estimate" onClick={() => onPick(b.id)}>
                See the cost<span className="in-vh"> for a {b.label.toLowerCase()}</span>
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Work() {
  return (
    <section className="s in-work" id="work" data-theme="night" aria-labelledby="work-h">
      <h2 id="work-h" className="sv-big">
        Built before, and open to read
      </h2>
      <ul>
        {WORK.map((w) => (
          <li key={w.title}>
            <p>{w.need}</p>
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
  );
}

export function IndiaFaq() {
  return (
    <section className="s sv-faq" id="faq" data-theme="night" aria-labelledby="faq-h">
      <div>
        <h2 id="faq-h" className="sv-big">
          Before you message
        </h2>
        <p className="lede">
          Not answered here?{" "}
          <a href={wa(HELLO)} target="_blank" rel="noopener">
            Ask on WhatsApp
          </a>
          . Hindi or English, both are fine.
        </p>
      </div>
      <div className="sv-qa">
        {FAQ.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
