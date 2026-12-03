import { useRef, useState } from "react";
import { Art } from "../components/Art";
import { ART } from "../data/art";
import { P } from "../data/content";
import { canHover, prefersReduced } from "../hooks/motion";

export function Work() {
  const [open, setOpen] = useState<string | null>(null);
  const [peek, setPeek] = useState<string | null>(null);
  const peekRef = useRef<HTMLDivElement>(null);

  const toggle = (id: string) => {
    setPeek(null);
    setOpen((cur) => (cur === id ? null : id));
  };

  return (
    <section className="s work" id="work" data-theme="gold" aria-labelledby="work-h">
      <h2 id="work-h">Selected work</h2>
      <ul className="rows">
        {P.projects.map((p) => {
          const isOpen = open === p.id;
          return (
            <li key={p.id} className={"row rv" + (isOpen ? " open" : "")}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`panel-${p.id}`}
                onClick={() => toggle(p.id)}
                onPointerEnter={() => {
                  if (!isOpen && canHover() && !prefersReduced()) setPeek(p.id);
                }}
                onPointerLeave={() => setPeek(null)}
                onPointerMove={(e) => {
                  const el = peekRef.current;
                  if (el) {
                    el.style.left = e.clientX + 150 + "px";
                    el.style.top = e.clientY + "px";
                  }
                }}
              >
                <span className="t">{p.title}</span>
                <span className="k">{p.kind}</span>
              </button>
              <div className="panel" id={`panel-${p.id}`} role="region" aria-label={p.title}>
                <div>
                  <div className="in">
                    <Art id={p.id} className="art" />
                    <div>
                      <p className="ctx">{p.context}</p>
                      <p>{p.summary}</p>
                      <ul>
                        {p.facts.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                      <p className="stk">{p.stack.join(", ")}</p>
                      <p>
                        {p.repo && (
                          <a href={p.repo} rel="noopener">
                            GitHub
                          </a>
                        )}
                        {p.live && (
                          <a href={p.live} rel="noopener">
                            Live
                          </a>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="more">
        Also built:{" "}
        {P.other.map((o, i) => (
          <span key={o.title}>
            {i > 0 && ", "}
            <a href={o.href} rel="noopener">
              {o.title}
            </a>
          </span>
        ))}
        .
      </p>
      <div
        ref={peekRef}
        className={"peek" + (peek ? " on" : "")}
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: peek ? ART[peek] : "" }}
      />
    </section>
  );
}
