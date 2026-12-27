import { useMemo, useState, type CSSProperties } from "react";
import { extract, formatMoney, SAMPLES, toCsv } from "./extract";

export function ExtractDemo() {
  const [sample, setSample] = useState(SAMPLES[0].id);
  const [text, setText] = useState(SAMPLES[0].text);
  const [hot, setHot] = useState<string | null>(null);
  const x = useMemo(() => extract(text), [text]);

  // Cut the text at every field and line item, so the page can highlight what was read.
  const parts = useMemo(() => {
    const spans = [...x.fields.map((f) => ({ id: f.key as string, start: f.start, end: f.end })), ...x.items.map((it, i) => ({ id: `item-${i}`, start: it.start, end: it.end }))].sort((a, b) => a.start - b.start);
    const out: { id?: string; text: string }[] = [];
    let at = 0;
    for (const s of spans) {
      if (s.start < at) continue;
      if (s.start > at) out.push({ text: text.slice(at, s.start) });
      out.push({ id: s.id, text: text.slice(s.start, s.end) });
      at = s.end;
    }
    out.push({ text: text.slice(at) + "\n" });
    return out;
  }, [x, text]);

  const download = () => {
    const url = URL.createObjectURL(new Blob([toCsv(x)], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "extracted-lines.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const problems = x.checks.filter((c) => !c.ok).length;
  const status = x.status === "empty" ? "Nothing to read yet" : x.status === "ready" ? "Ready to export" : `${problems} ${problems === 1 ? "thing" : "things"} for a person to check`;
  let mark = 0;

  return (
    <div className="sv-stage">
      <div className="sv-in">
        <div className="sv-pick" role="group" aria-label="Sample documents">
          {SAMPLES.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={sample === s.id}
              onClick={() => {
                setSample(s.id);
                setText(s.text);
              }}
            >
              {s.name}
            </button>
          ))}
        </div>
        <div className="sv-doc">
          <pre aria-hidden="true" key={sample}>
            {parts.map((p, i) =>
              p.id ? (
                <mark key={i} className={hot === p.id ? "hot" : ""} style={{ "--i": mark++ } as CSSProperties}>
                  {p.text}
                </mark>
              ) : (
                <span key={i}>{p.text}</span>
              ),
            )}
          </pre>
          <textarea aria-label="Document text. Edit it and the results update." value={text} onChange={(e) => setText(e.target.value.slice(0, 4000))} spellCheck={false} autoComplete="off" autoCapitalize="off" />
        </div>
        <p className="sv-hint">Click in the document and change a number, or paste your own text.</p>
      </div>

      <div className="sv-out-pane">
        <p className={"sv-status " + x.status} role="status">
          {status}
        </p>
        <dl className="sv-fields">
          {x.fields.map((f) => (
            <div key={f.key} onPointerEnter={() => setHot(f.key)} onPointerLeave={() => setHot(null)}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        {x.items.length > 0 && (
          <table className="sv-table">
            <caption>Line items</caption>
            <thead>
              <tr>
                <th scope="col">Item</th>
                <th scope="col">Qty</th>
                <th scope="col">Price</th>
                <th scope="col">Amount</th>
              </tr>
            </thead>
            <tbody>
              {x.items.map((it, i) => (
                <tr key={i} onPointerEnter={() => setHot(`item-${i}`)} onPointerLeave={() => setHot(null)}>
                  <td>{it.description}</td>
                  <td>{it.qty}</td>
                  <td>{formatMoney(it.unit, x.currency)}</td>
                  <td>{formatMoney(it.amount, x.currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {x.checks.length > 0 && (
          <ul className="sv-checks" aria-label="Checks">
            {x.checks.map((c) => (
              <li key={c.text} className={c.ok ? "ok" : "bad"}>
                <span role="img" aria-label={c.ok ? "Passed" : "Needs checking"}>
                  {c.ok ? "✓" : "!"}
                </span>
                {c.text}
              </li>
            ))}
          </ul>
        )}
        <button type="button" className="sv-btn" onClick={download} disabled={!x.items.length}>
          Download the lines as CSV
        </button>
      </div>
      <p className="sv-label">
        <strong>What is real here:</strong> the reading and the checks run live in your browser, using fixed rules on typed text. <strong>In a client build:</strong> OCR and an AI model handle scans, photos and untidy layouts, and the same checks run on the result.
      </p>
    </div>
  );
}
