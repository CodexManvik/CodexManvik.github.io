import { useEffect, useRef, useState } from "react";
import { P } from "../data/content";
import { prefersReduced } from "../hooks/motion";

type Phase = "static" | "armed" | "s1" | "s2" | "done";

/** Plays a short gag once when the section is reached, then shows the list. Everything is visible without JS or with reduced motion. */
export function Skills() {
  const [phase, setPhase] = useState<Phase>("static");
  const gag = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const played = useRef(false);

  useEffect(() => {
    if (prefersReduced() || !("IntersectionObserver" in window)) return;
    setPhase("armed");
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || played.current) return;
        played.current = true;
        io.disconnect();
        setPhase("s1");
        timers.current.push(window.setTimeout(() => setPhase("s2"), 1900), window.setTimeout(() => setPhase("done"), 3600));
      },
      { threshold: 0.5 },
    );
    if (gag.current) io.observe(gag.current);
    const t = timers.current;
    return () => {
      io.disconnect();
      t.forEach(clearTimeout);
    };
  }, []);

  const skip = () => {
    played.current = true;
    timers.current.forEach(clearTimeout);
    setPhase("done");
  };

  const sk = P.skills;
  const waiting = phase === "armed" || phase === "s1" || phase === "s2";
  const [before, after] = sk["How I build"].split("Claude Code");

  return (
    <section className="s about" id="about" data-theme="panel" aria-labelledby="about-h">
      <h2 id="about-h">Skills</h2>
      <div ref={gag} className={"gag " + phase} aria-hidden="true" onClick={skip}>
        <span className="g1">Do people actually read this section?</span>
        <span className="g2">Damn. Alright, here you go.</span>
      </div>
      <div className={"skills" + (waiting ? " wait" : "")}>
        <div className="grp lang-g">
          <h3>Languages</h3>
          <ul className="lang">
            {sk.Languages.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="grp can-g">
          <h3>What I can build</h3>
          <ul className="can">
            {sk["What I can build"].map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="grp build-g">
          <h3>How I build</h3>
          <p>
            {before}
            <strong>Claude Code</strong>
            {after}
          </p>
        </div>
        <div className="grp tools-g">
          <h3>Tools I reach for most</h3>
          <ul className="tools">
            {sk["Tools I reach for most"].map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
      <ul className="awards">
        {P.awards.map((a) => (
          <li key={a} className="rv">
            {a}
          </li>
        ))}
      </ul>
    </section>
  );
}
