import { useEffect, useRef } from "react";
import { P } from "../data/content";
import { canHover, prefersReduced } from "../hooks/motion";

const Word = ({ text }: { text: string }) => (
  <span className="ln">
    <span className="w">
      {[...text].map((ch, i) => (
        <span key={i} className="c" aria-hidden="true">
          {ch}
        </span>
      ))}
    </span>
  </span>
);

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  // Letters thin out near the pointer (variable font weight axis).
  useEffect(() => {
    const hero = ref.current;
    if (!hero || !canHover() || prefersReduced()) return;
    const letters = [...hero.querySelectorAll<HTMLElement>(".c")];
    const onMove = (e: PointerEvent) =>
      letters.forEach((l) => {
        const r = l.getBoundingClientRect();
        const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
        l.style.fontWeight = String(Math.round(900 - Math.max(0, 1 - d / 420) * 760));
      });
    const onLeave = () => letters.forEach((l) => (l.style.fontWeight = ""));
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section className="s hero" id="top" data-theme="night" ref={ref}>
      <h1 aria-label={P.name}>
        <Word text={P.first} />
        <Word text="Talwar" />
      </h1>
      <div className="hero-foot">
        <p className="role">{P.role}</p>
        <p className="intro">{P.intro}</p>
        <p className="cta">
          <a className="pill" href="#work">
            See the work
          </a>
          <a className="pill ghost" href={P.resume}>
            Resume
          </a>
          {/* Visitors in India are sent on to /services/india/ by scripts/region.js. */}
          <a className="pill ghost" href="/services/">
            Hire me for a project
          </a>
        </p>
      </div>
    </section>
  );
}
