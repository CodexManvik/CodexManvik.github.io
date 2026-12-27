import { Link } from "react-router-dom";
import { certifications } from "../../data/certifications";
import { P } from "../../data/content";
import { FAQ, PROOF, STEPS } from "../../data/services";

/** How I work, as five frames of film. The steps happen in this order, so they are numbered. */
export function Reel() {
  return (
    <section className="s sv-process" id="process" data-theme="gold" aria-labelledby="process-h">
      <h2 id="process-h" className="sv-big">
        How I work
      </h2>
      <ol className="sv-reel">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <span className="sv-n" aria-hidden="true">
              {i + 1}
            </span>
            <h3>{s.title}</h3>
            <p className="sv-when">{s.time}</p>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Proof() {
  return (
    <section className="s sv-proof" id="proof" data-theme="panel" aria-labelledby="proof-h">
      <h2 id="proof-h" className="sv-big">
        Check me before you hire me
      </h2>
      <div className="sv-about">
        <p>
          I work alone, so the person on the call is the person who writes your code. I am a final-year computer science student in India with internships and a capstone behind me. I do not have a wall of client logos to show you. I have work you can open and check.
        </p>
        <p>
          <a href={P.github} rel="noopener">
            GitHub
          </a>
          <a href={P.linkedin} rel="noopener">
            LinkedIn
          </a>
          <a href={P.resume}>Resume (PDF)</a>
        </p>
      </div>
      <div className="sv-cols">
        <div>
          <h3>Experience</h3>
          <ul>
            {P.jobs.map((j) => (
              <li key={j.org}>
                <strong>{j.org}</strong>
                <span>
                  {j.role}, {j.when}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Open source</h3>
          <ul>
            {PROOF.open.map((o) => (
              <li key={o.title}>
                <a href={o.href} rel="noopener">
                  {o.title}
                </a>
                <span>{o.text}</span>
              </li>
            ))}
            <li>
              <strong>Smart India Hackathon 2025</strong>
              <span>National semi-finalist, with a tool that answers plain-language questions about ocean data</span>
            </li>
          </ul>
        </div>
        <div>
          <h3>Certificates</h3>
          <ul>
            {PROOF.courses.map((c) => (
              <li key={c.title}>
                <a href={encodeURI(c.href)}>{c.title}</a>
                <span>{c.note}</span>
              </li>
            ))}
            <li>
              <Link to="/certifications/">All {certifications.length} certificates</Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="s sv-faq" id="faq" data-theme="night" aria-labelledby="faq-h">
      <div>
        <h2 id="faq-h" className="sv-big">
          Fair questions
        </h2>
        <p className="lede">
          Not answered here? <a href={`mailto:${P.email}`}>Email me</a>. Asking costs nothing.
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
