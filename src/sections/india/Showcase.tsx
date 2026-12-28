import { DEMOS, demoPrice, inr, type DemoId } from "../../data/india";
import { PhonePlay } from "./Play";

export function Showcase({ onPick }: { onPick: (id: DemoId) => void }) {
  return (
    <section className="s in-show" id="demos" data-theme="night" aria-labelledby="demos-h">
      <h2 id="demos-h" className="sv-big">
        Try them like a customer would
      </h2>
      <p className="lede">Three complete websites for three made-up businesses. Book a visit, join the gym, order dinner. Everything works, and nothing is sent anywhere.</p>
      {DEMOS.map((d) => (
        <article key={d.id} className="in-demo" style={{ "--demo": d.colour } as React.CSSProperties}>
          <a className="in-shots" href={`/demos/${d.id}/`} tabIndex={-1} aria-hidden="true">
            <img src={`/services/india/${d.id}.webp`} srcSet={`/services/india/${d.id}-s.webp 800w, /services/india/${d.id}.webp 1440w`} sizes="(max-width: 900px) 92vw, 60vw" width="1440" height="900" alt="" loading="lazy" decoding="async" />
            <PhonePlay id={d.id} />
          </a>
          <div className="in-demo-text">
            <p className="in-kind">
              {d.name}, {d.kind.toLowerCase()} demo
            </p>
            <h3>{d.title}</h3>
            <p>{d.text}</p>
            <ul>
              {d.benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p className="in-from">
              A site like this starts at <strong>{inr(demoPrice(d.id))}</strong>
            </p>
            <p className="sv-actions">
              <a className="pill" href={`/demos/${d.id}/`}>
                Open live demo<span className="in-vh">: {d.name}</span>
              </a>
              <a className="pill ghost" href="#estimate" onClick={() => onPick(d.id)}>
                Request something similar<span className="in-vh"> to {d.name}</span>
              </a>
            </p>
          </div>
        </article>
      ))}
    </section>
  );
}
