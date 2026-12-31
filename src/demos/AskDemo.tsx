import { useId, useState, type FormEvent } from "react";
import { ask, HANDBOOK, QUESTIONS } from "./knowledge";

export function AskDemo({ first = QUESTIONS[0] }: { first?: string }) {
  const id = useId();
  const [draft, setDraft] = useState(first);
  const [asked, setAsked] = useState(first);
  const [view, setView] = useState(0);
  const a = ask(asked);

  const submit = (q: string) => {
    setDraft(q);
    setAsked(q);
    setView(0);
  };
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (draft.trim()) submit(draft.trim());
  };
  const source = a.kind === "answer" ? a.sources[Math.min(view, a.sources.length - 1)] : undefined;
  const passage = source && HANDBOOK.find((p) => p.id === source.id);
  const best = a.sources[0]?.score || 1;

  return (
    <div className="sv-stage">
      <div className="sv-in">
        <form className="sv-ask" onSubmit={onSubmit}>
          <label htmlFor={id}>Ask the handbook of Tallow &amp; Finch, a made-up homeware shop</label>
          <div>
            <input id={id} value={draft} maxLength={200} onChange={(e) => setDraft(e.target.value)} enterKeyHint="search" autoComplete="off" />
            <button type="submit" className="sv-btn">
              Ask
            </button>
          </div>
        </form>
        <div className="sv-chips" role="group" aria-label="Example questions">
          {QUESTIONS.map((q) => (
            <button key={q} type="button" aria-pressed={asked === q} onClick={() => submit(q)}>
              {q}
            </button>
          ))}
        </div>
        <details className="sv-topics">
          <summary>What is in the handbook?</summary>
          <ul>
            {[...new Set(HANDBOOK.map((p) => p.doc))].map((d) => (
              <li key={d}>
                <strong>{d}:</strong> {HANDBOOK.filter((p) => p.doc === d).map((p) => p.section.toLowerCase()).join(", ")}
              </li>
            ))}
          </ul>
        </details>
      </div>

      <div className="sv-out-pane">
        <div role="status" className="sv-answer" key={asked}>
          <p className="sv-q">{asked}</p>
          {a.kind === "answer" ? (
            <p className="sv-a">
              {a.quotes.map((q, i) => (
                <span key={i}>
                  {q.text} <span className="sv-cite">[{q.source}]</span>{" "}
                </span>
              ))}
            </p>
          ) : a.kind === "declined" ? (
            <p className="sv-a">The handbook does not answer that, so I will not guess. In a real setup, this question would go to a person.</p>
          ) : (
            <p className="sv-a">Add a few more words so there is something to search for.</p>
          )}
        </div>
        {a.kind === "answer" && passage && (
          <>
            <div className="sv-sources" role="group" aria-label="Sources, best match first">
              {a.sources.map((s, i) => (
                <button key={s.id} type="button" aria-pressed={i === view} onClick={() => setView(i)}>
                  <span>
                    [{i + 1}] {s.doc}, {s.section}
                  </span>
                  <i aria-hidden="true" style={{ width: `${Math.max(4, (s.score / best) * 100)}%` }} />
                </button>
              ))}
            </div>
            <blockquote className="sv-page">
              <p className="sv-page-t">
                {passage.doc}: {passage.section}
              </p>
              <p>
                {passage.sentences.map((t) => (
                  <span key={t}>{a.quotes.some((q) => q.text === t) ? <mark>{t}</mark> : t} </span>
                ))}
              </p>
            </blockquote>
          </>
        )}
      </div>
      <p className="sv-label">
        <strong>What is real here:</strong> the search, the ranking and the refusal run live in your browser. <strong>What is simplified:</strong> the answer quotes the handbook word for word. In a client build, an AI model writes the reply from the same sources and keeps the links to them.
      </p>
    </div>
  );
}
