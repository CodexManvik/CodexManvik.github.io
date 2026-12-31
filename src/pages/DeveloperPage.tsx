import { useState } from "react";
import { Footer } from "../components/Chrome";
import { P } from "../data/content";
import { BUILDS, DEV_FAQ, PLACES, QUESTIONS, questionList } from "../data/hire";
import { wa } from "../data/india";
import { useReveal, useSectionTheme } from "../hooks/motion";
import { HireFaq, HireHero } from "../sections/HireParts";
import { IndiaContact, WhatsAppFloat } from "../sections/india/Contact";
import { WaIcon } from "../sections/india/WhatsApp";
import "../services.css";
import "../india.css";
import "../hire.css";

const HELLO = "Hi Manvik, I need an AI/ML developer. The project is ";

function Interview() {
  const [copied, setCopied] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(questionList());
      setCopied("Copied. Paste them into any chat.");
    } catch {
      setCopied("Copying was blocked by the browser. Select the questions by hand.");
    }
  };
  return (
    <section className="s" id="questions" data-theme="gold" aria-labelledby="q-h">
      <h2 id="q-h" className="sv-big hr-wide">
        Ask every developer these
      </h2>
      <p className="lede">Send the same seven questions to everyone on your shortlist and compare the replies. These are mine. I expect them to hold up better than most, and each one links to something you can check.</p>
      <ol className="hr-ask">
        {QUESTIONS.map((x) => (
          <li key={x.q}>
            <h3>{x.q}</h3>
            <div>
              <p className="hr-say hr-bad">
                <b>Worry if you hear</b>“{x.bad}”
              </p>
              <p className="hr-say hr-mine">
                <b>My answer</b>
                {x.mine}
                {x.proof && (
                  <>
                    <br />
                    <a href={x.proof.href}>{x.proof.label}</a>
                  </>
                )}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <p className="hr-copy">
        <button type="button" className="pill" onClick={copy}>
          Copy the seven questions
        </button>
        <span role="status">{copied}</span>
      </p>
    </section>
  );
}

export function DeveloperPage() {
  useReveal("developer");
  useSectionTheme("developer");
  return (
    <div className="sv in">
      <main id="main">
        <HireHero
          top="Freelance AI/ML developer"
          out="in India"
          role="Ghaziabad, Delhi NCR. Remote anywhere."
          intro="I am Manvik Talwar. I build RAG chatbots, LLM agents, automation and startup MVPs. You talk to the person who writes the code, and you can read that code before you hire me."
        >
          <a className="pill in-wa" href={wa(HELLO)} target="_blank" rel="noopener">
            <WaIcon /> Tell me your project
          </a>
          <a className="pill ghost" href="#questions">
            Put me to the test
          </a>
        </HireHero>
        <Interview />
        <section className="s hr-short" id="services" data-theme="night" aria-labelledby="b-h">
          <h2 id="b-h" className="sv-big">
            What I can build
          </h2>
          <p className="lede">Starting prices cover a small, clearly defined version. The rest I quote after a call, because one number would be a guess.</p>
          <dl className="hr-builds">
            {BUILDS.map((b) => (
              <div key={b.name}>
                <dt>{b.name}</dt>
                <dd>
                  {b.text}{" "}
                  {b.href && (
                    <a href={b.href}>
                      {b.link}
                      <span className="in-vh">: {b.name}</span>
                    </a>
                  )}
                </dd>
                <dd className={"hr-price" + (b.price ? "" : " hr-quoted")}>{b.price ?? "quoted after a call"}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="s hr-short" id="how" data-theme="panel" aria-labelledby="h-h">
          <h2 id="h-h" className="sv-big">
            Working with me
          </h2>
          <dl className="hr-facts">
            {PLACES.map((x) => (
              <div key={x.what}>
                <dt>{x.what}</dt>
                <dd>{x.text}</dd>
              </div>
            ))}
            <div>
              <dt>Background</dt>
              <dd>
                Final-year B.Tech in AI and ML, with internships at PlexusCare, Niva Bupa, TechLearn and Path Infotech. <a href={P.resume}>Resume</a>, <a href={P.github}>GitHub</a>, <a href={P.linkedin}>LinkedIn</a>.
              </dd>
            </div>
          </dl>
        </section>
        <HireFaq title="Before you hire" faq={DEV_FAQ} hello={HELLO} />
        <IndiaContact title="What do you want built?" lead="Two lines are enough. I reply with whether I can build it, a rough price and how long it would take. If you do not need AI for it, I will tell you that too." hello={HELLO} />
      </main>
      <Footer />
      <WhatsAppFloat hello={HELLO} />
    </div>
  );
}
