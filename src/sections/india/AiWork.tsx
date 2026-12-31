import { BUILDS, PAGES } from "../../data/hire";
import { AskDemo } from "../../demos/AskDemo";

const AI = ["RAG chatbots", "LLM agents", "Startup MVPs", "Document reading and OCR", "Machine learning models"];

/** The AI side of the India page: one chatbot to try, then what else can be built. */
export function AiWork() {
  return (
    <section className="s sv-demos" id="ai" data-theme="panel" aria-labelledby="ai-h">
      <h2 id="ai-h" className="sv-big hr-wide">
        AI and machine learning
      </h2>
      <p className="lede">This is my main work. Try a small chatbot that answers from a shop's handbook, shows the page it used, and says so when the answer is not there. Yours would read your own documents.</p>
      <AskDemo />
      <dl className="hr-builds" style={{ marginTop: "3rem" }}>
        {BUILDS.filter((b) => AI.includes(b.name)).map((b) => (
          <div key={b.name}>
            <dt>{b.name}</dt>
            <dd>{b.text}</dd>
            <dd className={"hr-price" + (b.price ? "" : " hr-quoted")}>{b.price ?? "quoted after a call"}</dd>
          </div>
        ))}
      </dl>
      <p className="sv-actions" style={{ marginTop: "2rem" }}>
        <a className="pill" href={PAGES.developer}>
          Hire me for AI/ML work
        </a>
        <a className="pill ghost" href={PAGES.cost}>
          Work out a chatbot's cost
        </a>
      </p>
    </section>
  );
}
