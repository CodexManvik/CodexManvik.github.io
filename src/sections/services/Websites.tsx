import { DEMOS } from "../../data/india";
import { HeroFilm } from "../india/Play";

/** The three demo websites, shared with /services/india/. */
export function Websites({ onQuote }: { onQuote: () => void }) {
  return (
    <section className="s in-webs" id="websites" data-theme="night" aria-labelledby="websites-h">
      <h2 id="websites-h" className="sv-big">
        Websites that take the booking
      </h2>
      <p className="lede">Three complete websites for three made-up businesses. Book a visit, join the gym, order dinner. Everything works, and nothing is sent anywhere.</p>
      <HeroFilm />
      <ul className="in-webs-list">
        {DEMOS.map((d) => (
          <li key={d.id}>
            <h3>{d.title}</h3>
            <p>{d.text}</p>
            <a href={`/demos/${d.id}/`}>Open {d.name}</a>
          </li>
        ))}
      </ul>
      <p className="sv-actions">
        <a className="pill" href="#quote" onClick={onQuote}>
          Get a quote for a website
        </a>
      </p>
    </section>
  );
}
