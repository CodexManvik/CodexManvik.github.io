import { HELLO, wa } from "../../data/india";
import { HeroFilm } from "./Play";
import { WaIcon } from "./WhatsApp";

export function IndiaHero() {
  return (
    <section className="s sv-hero in-hero" id="top" data-theme="night">
      <h1>
        <span className="ln">
          <span className="w">More enquiries,</span>
        </span>{" "}
        <span className="ln sv-out">
          <span className="w">less running around</span>
        </span>
      </h1>
      <div className="sv-pitch">
        <p className="role">Websites, AI and automation for Indian businesses</p>
        <p className="intro">
          I build websites that let people check your prices, book a slot or place an order without calling you, and AI chatbots and WhatsApp tools that answer the repeat questions. Websites from ₹4,999, with the price in writing before we start.
        </p>
        <p className="cta">
          <a className="pill in-wa" href={wa(HELLO)} target="_blank" rel="noopener">
            <WaIcon /> Ask me on WhatsApp
          </a>
          <a className="pill ghost" href="#demos">
            Explore live demos
          </a>
        </p>
      </div>
      <HeroFilm first />
    </section>
  );
}
