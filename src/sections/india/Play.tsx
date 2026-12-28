import { useEffect, useRef, useState } from "react";
import { DEMOS, PLAY, type DemoId } from "../../data/india";
import { prefersReduced } from "../../hooks/motion";
import { WaIcon } from "./WhatsApp";

/** Real screens from a demo, stacked. `scene` picks the one on top, and the dot shows where the customer taps next. */
function Screens({ id, kind, scene, load }: { id: DemoId; kind: "d" | "p"; scene: number; load: boolean }) {
  const taps = PLAY[id][kind];
  const [w, h] = kind === "d" ? [800, 500] : [400, 866];
  return (
    <>
      {load && [2, 3].map((n) => <img key={n} className={"in-scene" + (scene >= n - 1 ? " on" : "")} src={`/services/india/play-${id}-${kind}${n}.webp`} width={w} height={h} alt="" />)}
      {load && taps.map(([x, y], i) => <i key={i} className={"in-tap" + (scene === i ? " on" : "")} style={{ left: `${x}%`, top: `${y}%` }} />)}
    </>
  );
}

/** How long each stage stays: the site, the choice, the confirmation, the message to the owner. */
const STAGES = [1500, 1700, 1300, 2600];
const ROUNDS = 2;

/** The three demos take turns: a customer books, then the owner's phone gets the message. Stops by itself after two rounds. */
export function HeroFilm({ first = false }: { first?: boolean }) {
  const [ready, setReady] = useState(false);
  const [met, setMet] = useState(false);
  const on = ready && met; // motion is allowed, and the film has been on screen, so the extra screens may load
  const [playing, setPlaying] = useState(true);
  const [seen, setSeen] = useState(false);
  const [step, setStep] = useState(0);
  const strip = useRef<HTMLUListElement>(null);
  const touched = useRef(false);
  const total = DEMOS.length * STAGES.length * ROUNDS;
  const over = step >= total;
  const active = over ? -1 : Math.floor(step / STAGES.length) % DEMOS.length;
  const stage = step % STAGES.length;
  const run = on && playing && seen && !over;

  useEffect(() => {
    if (prefersReduced() || !("IntersectionObserver" in window)) return;
    // Wait until the page has settled, so the film never slows the first paint.
    const start = () => setTimeout(() => setReady(true), 1600);
    let t = 0 as unknown as ReturnType<typeof setTimeout>;
    const go = () => (t = start());
    if (document.readyState === "complete") go();
    else addEventListener("load", go, { once: true });
    const io = new IntersectionObserver(([e]) => {
      setSeen(e.isIntersecting);
      if (e.isIntersecting) setMet(true);
    }, { threshold: 0.3 });
    io.observe(strip.current!);
    return () => {
      clearTimeout(t);
      removeEventListener("load", go);
      io.disconnect();
    };
  }, []);
  useEffect(() => {
    if (!run) return;
    const t = setTimeout(() => setStep((s) => s + 1), STAGES[stage]);
    return () => clearTimeout(t);
  }, [run, step, stage]);
  // On phones the strip follows the film, until the visitor scrolls it themself.
  useEffect(() => {
    const el = strip.current!;
    if (!run || stage !== 0 || touched.current || el.scrollWidth <= el.clientWidth) return;
    const li = el.children[active] as HTMLElement;
    el.scrollTo({ left: li.offsetLeft - (el.clientWidth - li.offsetWidth) / 2, behavior: "smooth" });
  }, [run, stage, active]);

  return (
    <div className="in-film-wrap">
      <ul className="in-film" aria-label="Live demo websites" ref={strip} onPointerDown={() => (touched.current = true)} onWheel={() => (touched.current = true)}>
        {DEMOS.map((d, i) => {
          const live = i === active;
          return (
            <li key={d.id} className={live && on ? "live" : ""}>
              <a href={`/demos/${d.id}/`}>
                <span className="in-screens">
                  <img src={`/services/india/play-${d.id}-d1.webp`} width="800" height="500" alt={`Home page of ${d.name}`} loading={first ? undefined : "lazy"} fetchPriority={first && i === 0 ? "high" : undefined} />
                  <Screens id={d.id} kind="d" scene={live ? Math.min(stage, 2) : 0} load={on} />
                </span>
                <span className="in-tag">
                  <strong>{d.kind}</strong> Open the demo
                </span>
                <span className={"in-note" + (live && stage === 3 ? " on" : "")} aria-hidden="true">
                  <WaIcon size={26} />
                  <span>
                    <b>{PLAY[d.id].note[0]}</b>
                    {PLAY[d.id].note[1]}
                  </span>
                  <small>{PLAY[d.id].at}</small>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <p className="in-film-say">
        <span>Your customer books. You get the message. These are examples from the demos.</span>
        {on && (
          <button
            type="button"
            onClick={() => {
              if (over) setStep(0);
              setPlaying(over ? true : !playing);
            }}
          >
            {over ? "Play again" : playing ? "Pause" : "Play"}
          </button>
        )}
      </p>
    </div>
  );
}

/** The phone beside each demo books something once, when it scrolls into view. Pointing at the picture plays it again. */
export function PhonePlay({ id }: { id: DemoId }) {
  const box = useRef<HTMLSpanElement>(null);
  const [scene, setScene] = useState(0);
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (prefersReduced() || !("IntersectionObserver" in window)) return;
    const el = box.current!;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setTurn(1), io.disconnect()), { threshold: 0.6 });
    io.observe(el);
    const again = () => setTurn((t) => t + 1);
    const pic = el.closest("a")!;
    pic.addEventListener("pointerenter", again);
    return () => {
      io.disconnect();
      pic.removeEventListener("pointerenter", again);
    };
  }, []);
  useEffect(() => {
    if (!turn) return;
    setScene(0);
    const a = setTimeout(() => setScene(1), 1400);
    const b = setTimeout(() => setScene(2), 3000);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [turn]);
  return (
    <span className="in-phone" ref={box}>
      <img src={`/services/india/play-${id}-p1.webp`} width="400" height="866" alt="" loading="lazy" decoding="async" />
      <Screens id={id} kind="p" scene={turn ? scene : -1} load={turn > 0} />
    </span>
  );
}

/** A price that rolls to its new value, so the visitor sees what their choice did. Screen readers get only the final one. */
export function Rolling({ value, show }: { value: number; show: (n: number) => string }) {
  const [now, setNow] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const a = from.current;
    if (a === value) return;
    if (prefersReduced()) {
      from.current = value;
      setNow(value);
      return;
    }
    const t0 = performance.now();
    let id = requestAnimationFrame(function tick(t) {
      const p = Math.min(1, Math.max(0, (t - t0) / 550));
      from.current = Math.round(a + (value - a) * (1 - (1 - p) ** 4));
      setNow(from.current);
      if (p < 1) id = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(id);
  }, [value]);
  return (
    <>
      <span className="in-vh">{show(value)}</span>
      <span aria-hidden="true">{show(now)}</span>
    </>
  );
}
