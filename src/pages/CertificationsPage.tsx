import { useState } from "react";
import { Link } from "react-router-dom";
import { Footer } from "../components/Chrome";
import { certifications } from "../data/certifications";
import { useReveal, useSectionTheme } from "../hooks/motion";

export function CertificationsPage() {
  const [open, setOpen] = useState<string | null>(null);
  useReveal("certs");
  useSectionTheme("certs");
  return (
    <>
      <main id="main">
        <section className="s work certs" data-theme="gold" aria-labelledby="certs-h">
          <Link to="/" className="back">
            Back to the portfolio
          </Link>
          <h1 id="certs-h">Certifications</h1>
          <p className="lede">
            {certifications.length} certificates, earned alongside the projects they fed into. Open one for what it covered and the original PDF.
          </p>
          <ul className="rows">
            {certifications.map((c, i) => {
              const isOpen = open === c.title;
              const id = `cert-${i}`;
              return (
                <li key={c.title} className={"row rv" + (isOpen ? " open" : "")}>
                  <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? null : c.title)}>
                    <span className="t">{c.title}</span>
                    <span className="k">
                      {c.issuer}, {c.date}
                    </span>
                  </button>
                  <div className="panel" id={id} role="region" aria-label={c.title}>
                    <div>
                      <div className="in one">
                        <div>
                          <p>{c.description}</p>
                          <p className="stk">{c.skills.join(", ")}</p>
                          {c.verifyUrl && (
                            <p>
                              <a href={encodeURI(c.verifyUrl)} target="_blank" rel="noopener noreferrer" aria-label={`View the ${c.title} certificate (opens a PDF in a new tab)`}>
                                View certificate
                              </a>
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
