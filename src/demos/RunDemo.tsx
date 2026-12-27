import { useEffect, useId, useRef, useState } from "react";
import { prefersReduced } from "../hooks/motion";
import { INBOX, plan, type Plan, type Step } from "./workflow";

type Run = { plan: Plan; shown: number; answer: null | "yes" | "no" };

export function RunDemo() {
  const id = useId();
  const [mail, setMail] = useState(INBOX[1].id);
  const [body, setBody] = useState(INBOX[1].body);
  const [limit, setLimit] = useState(100);
  const [run, setRun] = useState<Run | null>(null);
  const [log, setLog] = useState<string[]>([]);
  const out = useRef<HTMLDivElement>(null);

  const p = run?.plan;
  const before = p?.steps.length ?? 0;
  const waiting = !!run && !!p && p.route === "approve" && run.shown >= before && !run.answer;
  const all: Step[] = p ? [...p.steps, ...(run!.answer === "no" ? p.onReject : p.route === "approve" && !run!.answer ? [] : p.onDone)] : [];
  const done = !!run && !waiting && run.shown >= all.length;

  // Steps appear one at a time so you can follow the order they happen in.
  useEffect(() => {
    if (!run || waiting || done) return;
    const t = window.setTimeout(() => setRun((r) => r && { ...r, shown: r.shown + 1 }), prefersReduced() ? 0 : 420);
    return () => clearTimeout(t);
  }, [run, waiting, done]);

  const logged = useRef<Run["plan"] | null>(null);
  useEffect(() => {
    if (!done || !run || logged.current === run.plan) return;
    logged.current = run.plan;
    setLog((l) => [run.answer === "no" ? run.plan.rejectLog : run.plan.log, ...l].slice(0, 5));
  }, [done, run]);

  const reset = () => setRun(null);
  const start = () => setRun({ plan: plan(body, limit), shown: 0, answer: null });
  const decide = (answer: "yes" | "no") => {
    setRun((r) => r && { ...r, answer });
    out.current?.focus({ preventScroll: true }); // the buttons disappear, so keep keyboard focus in the results
  };
  const reply = p && (run!.answer === "no" ? p.rejectReply : p.reply);

  return (
    <div className="sv-stage">
      <div className="sv-in">
        <div className="sv-pick" role="group" aria-label="Sample emails">
          {INBOX.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mail === m.id}
              onClick={() => {
                setMail(m.id);
                setBody(m.body);
                reset();
              }}
            >
              {m.subject}
            </button>
          ))}
        </div>
        <div className="sv-letter">
          <label htmlFor={`${id}-body`}>Incoming email from {INBOX.find((m) => m.id === mail)!.from}</label>
          <textarea
            id={`${id}-body`}
            rows={6}
            value={body}
            onChange={(e) => {
              setBody(e.target.value.slice(0, 1500));
              reset();
            }}
          />
        </div>
        <div className="sv-rule">
          <label htmlFor={`${id}-limit`}>
            Ask me before refunding more than <output htmlFor={`${id}-limit`}>${limit}</output>
          </label>
          <input
            id={`${id}-limit`}
            type="range"
            min={0}
            max={500}
            step={10}
            value={limit}
            aria-valuetext={`$${limit}`}
            onChange={(e) => {
              setLimit(+e.target.value);
              reset();
            }}
          />
        </div>
        <button type="button" className="sv-btn" onClick={start} disabled={!!run && !done}>
          {done ? "Run it again" : "Run the workflow"}
        </button>
      </div>

      <div className="sv-out-pane" ref={out} tabIndex={-1} role="group" aria-label="Workflow progress">
        {!run && (
          <div className="sv-idle">
            <p>Press the button and watch each step. Then lower or raise the refund limit and run it again.</p>
          </div>
        )}
        <div aria-live="polite">
          {run && (
            <ol className="sv-steps">
              {all.slice(0, run.shown).map((s, i) => (
                <li key={i + s.title}>
                  <strong>{s.title}</strong>
                  <span>{s.detail}</span>
                </li>
              ))}
            </ol>
          )}
          {waiting && (
            <div className="sv-gate">
              <p>{p!.question}</p>
              <button type="button" className="sv-btn" onClick={() => decide("yes")}>
                Approve refund
              </button>
              <button type="button" className="sv-btn ghost" onClick={() => decide("no")}>
                Decline
              </button>
            </div>
          )}
          {done && reply && (
            <blockquote className="sv-page">
              <p className="sv-page-t">Reply the customer would get</p>
              <p>{reply}</p>
            </blockquote>
          )}
        </div>
        {log.length > 0 && (
          <div className="sv-log">
            <h3>Activity log</h3>
            <ul>
              {log.map((l, i) => (
                <li key={log.length - i}>{l}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <p className="sv-label">
        <strong>What is real here:</strong> the sorting, the order lookup, the limit and the approval step run live in your browser. <strong>What is simulated:</strong> no refund or email is sent, and the orders are made up. In a client build, these steps connect to your inbox, shop and payment system.
      </p>
    </div>
  );
}
