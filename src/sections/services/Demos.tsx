import { useRef, type KeyboardEvent } from "react";
import { AskDemo } from "../../demos/AskDemo";
import { ExtractDemo } from "../../demos/ExtractDemo";
import { RunDemo } from "../../demos/RunDemo";
import type { DemoId } from "../../data/services";

const TABS: { id: DemoId; label: string }[] = [
  { id: "extract", label: "Read a document" },
  { id: "ask", label: "Ask a handbook" },
  { id: "run", label: "Run a workflow" },
];

export function Demos({ demo, onDemo }: { demo: DemoId; onDemo: (id: DemoId) => void }) {
  const refs = useRef<Partial<Record<DemoId, HTMLButtonElement | null>>>({});
  const onKey = (e: KeyboardEvent) => {
    const i = TABS.findIndex((t) => t.id === demo);
    const next = { ArrowRight: (i + 1) % 3, ArrowDown: (i + 1) % 3, ArrowLeft: (i + 2) % 3, ArrowUp: (i + 2) % 3, Home: 0, End: 2 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    onDemo(TABS[next].id);
    refs.current[TABS[next].id]?.focus();
  };
  return (
    <section className="s sv-demos" id="demos" data-theme="panel" aria-labelledby="demos-h">
      <h2 id="demos-h" className="sv-big">
        Try it before you call
      </h2>
      <p className="lede">Three small versions of what I build. They run in your browser on made-up data, and nothing you type is sent anywhere. Change the text and see what happens.</p>
      <div className="sv-tabs" role="tablist" aria-label="Demos" onKeyDown={onKey}>
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={demo === t.id}
            aria-controls={`demo-${t.id}`}
            tabIndex={demo === t.id ? 0 : -1}
            ref={(el) => {
              refs.current[t.id] = el;
            }}
            onClick={() => onDemo(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="demo-extract" aria-labelledby="tab-extract" hidden={demo !== "extract"}>
        <ExtractDemo />
      </div>
      <div role="tabpanel" id="demo-ask" aria-labelledby="tab-ask" hidden={demo !== "ask"}>
        <AskDemo />
      </div>
      <div role="tabpanel" id="demo-run" aria-labelledby="tab-run" hidden={demo !== "run"}>
        <RunDemo />
      </div>
    </section>
  );
}
