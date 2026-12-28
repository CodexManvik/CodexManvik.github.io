import "../shared/base.css";
import "./style.css";
import { useEffect, useRef, useState } from "react";
import { calm, DemoNote, MadeBy, Modal, Photo, RealLink, Toasts, useInView, useNow, useStored } from "../shared/ui";
import { DAYS, groupHours, inr, iso, longDate, openState, pretty, type Hours } from "../shared/util";
import { Arch, Logo, Smile, StreetMap } from "./art";
import { Booking, doctorOf, nextFree, treatmentOf, type Start, type Visit } from "./Booking";
import { site, type Doctor } from "./config";

const NAV = [
  ["#treatments", "Treatments and fees"],
  ["#doctors", "Dentists"],
  ["#clinic", "The clinic"],
  ["#visit-us", "Hours and location"],
];
const hours = site.hours as Hours;

export function App() {
  const now = useNow();
  const [visits, setVisits] = useStored<Visit[]>("ivory-visits", []);
  const [booking, setBooking] = useState<Start | null>(null);
  const [detail, setDetail] = useState("");
  const [menu, setMenu] = useState(false);
  useInView();

  const upcoming = now ? visits.filter((v) => v.date >= iso(now)).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0] : undefined;
  const free = now ? nextFree(now, visits) : null;
  const book = (s: Start = {}) => {
    setDetail("");
    setMenu(false);
    setBooking(s);
  };

  return (
    <Toasts>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <DemoNote site={site} does="Bookings are simulated." />
      <header className="head">
        <a href="#top" aria-label={`${site.name}, top of page`}>
          <Logo />
        </a>
        <nav aria-label="Main">
          {NAV.map(([h, t]) => (
            <a key={h} href={h}>
              {t}
            </a>
          ))}
        </nav>
        <button type="button" className="btn small" onClick={() => book()}>
          Book a visit
        </button>
        <button type="button" className="menu-btn" onClick={() => setMenu(true)} aria-haspopup="dialog">
          Menu
        </button>
      </header>
      <Modal open={menu} onClose={() => setMenu(false)} label="Menu" className="menu">
        <button type="button" className="bk-x" onClick={() => setMenu(false)}>
          Close
        </button>
        <nav aria-label="Main, mobile">
          {NAV.map(([h, t]) => (
            <a key={h} href={h} onClick={() => setMenu(false)}>
              {t}
            </a>
          ))}
        </nav>
        <button type="button" className="btn" onClick={() => book()}>
          Book a visit
        </button>
      </Modal>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-text">
            <h1>{site.hero.title}</h1>
            <p>{site.hero.text}</p>
            <div className="next">
              {upcoming ? (
                <>
                  <p>
                    <span>Your next visit</span>
                    <b>
                      {longDate(upcoming.date)}, {pretty(upcoming.time)}
                    </b>
                    <span>
                      {treatmentOf(upcoming.treatment).name} with {doctorOf(upcoming.doctor).name}
                    </span>
                  </p>
                  <button type="button" className="btn quiet" onClick={() => setVisits((v) => v.filter((x) => x.ref !== upcoming.ref))}>
                    Cancel this visit
                  </button>
                </>
              ) : (
                <>
                  <p>
                    <span>Next opening</span>
                    <b>{free ? `${longDate(free.date)}, ${pretty(free.time)}` : "Checking the diary"}</b>
                    <span>{free ? `with ${doctorOf(free.doctor).name}` : "One moment"}</span>
                  </p>
                  <button type="button" className="btn" onClick={() => book()}>
                    Book a visit
                  </button>
                </>
              )}
            </div>
          </div>
          <figure className="hero-img">
            <Photo img={site.hero.image} first sizes="(max-width: 800px) 100vw, 48vw" />
          </figure>
        </section>

        <Treatments onOpen={setDetail} />
        <FirstVisit />
        <Doctors onBook={(id) => book({ doctor: id })} />
        <Compare />
        <Gallery />

        <section className="where" id="visit-us">
          <div className="where-map">
            <StreetMap />
          </div>
          <div className="where-text">
            <h2>Hours and location</h2>
            <p className="open">{now ? openState(hours, now).text : "See the hours below"}</p>
            <table>
              <caption className="vh">Opening hours</caption>
              <tbody>
                {groupHours(hours).map((r) => (
                  <tr key={r.label} className={now && r.days.includes(now.getDay()) ? "today" : ""}>
                    <th scope="row">{r.label}</th>
                    <td>{r.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <address>
              {site.contact.address.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
            <p>{site.contact.landmark}</p>
            <p className="where-links">
              <RealLink demo={site.demo} href={site.contact.mapUrl} does="opens directions in Google Maps">
                Get directions
              </RealLink>
              <RealLink demo={site.demo} href={`tel:${site.contact.phone.replace(/\s/g, "")}`} does="calls the clinic">
                Call {site.contact.phone}
              </RealLink>
              <RealLink demo={site.demo} href={`https://wa.me/${site.contact.whatsapp}`} does="opens a WhatsApp chat with the front desk">
                WhatsApp the front desk
              </RealLink>
            </p>
          </div>
        </section>

        <section className="faq" id="questions">
          <h2>Things people ask before they sit down</h2>
          <div>
            {site.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="foot-call">
          <p>Been putting it off? Most people have.</p>
          <button type="button" className="btn light" onClick={() => book({ treatment: "checkup" })}>
            Book a check-up
          </button>
        </div>
        <div className="foot-row">
          <Logo />
          <p>{site.contact.address.join(", ")}</p>
          <p>
            <RealLink demo={site.demo} href={`mailto:${site.contact.email}`} does="opens an email to the clinic">
              {site.contact.email}
            </RealLink>
          </p>
          <p className="foot-social">
            {site.social.map((s) => (
              <RealLink key={s.name} demo={site.demo} href={s.url} does={`opens the clinic's ${s.name} page`}>
                {s.name}
              </RealLink>
            ))}
          </p>
        </div>
        <MadeBy site={site} />
      </footer>

      <div className="stick">
        <button type="button" className="btn" onClick={() => book()}>
          Book a visit
        </button>
        <RealLink demo={site.demo} href={`tel:${site.contact.phone.replace(/\s/g, "")}`} does="calls the clinic" className="btn quiet">
          Call
        </RealLink>
      </div>

      <TreatmentDetail id={detail} onClose={() => setDetail("")} onBook={(id) => book({ treatment: id })} />
      <Modal open={!!booking} onClose={() => setBooking(null)} label="Book a visit" className="panel">
        {booking && <Booking start={booking} visits={visits} onBook={(v) => setVisits((x) => [...x, v])} onClose={() => setBooking(null)} />}
      </Modal>
    </Toasts>
  );
}

function Treatments({ onOpen }: { onOpen: (id: string) => void }) {
  const [concern, setConcern] = useState("");
  const c = site.concerns.find((x) => x.id === concern);
  const list = c ? c.treatments.map((id) => treatmentOf(id)) : site.treatments;
  return (
    <section className="treat" id="treatments">
      <div className="finder" data-reveal>
        <h2>Where should we look?</h2>
        <p>Pick what is bothering you. We will show the likely treatments and what they cost.</p>
        <Arch on={c?.teeth ?? []} />
        <div className="concerns" role="group" aria-label="What is bothering you">
          {site.concerns.map((x) => (
            <button key={x.id} type="button" aria-pressed={concern === x.id} onClick={() => setConcern(concern === x.id ? "" : x.id)}>
              {x.label}
            </button>
          ))}
        </div>
      </div>
      <div className="fees">
        <h2>Treatments and fees</h2>
        <p className="fees-note" role="status">
          {c ? c.note : "Starting fees, including taxes. Your own fee is confirmed in writing before any work begins."}
        </p>
        <ul key={concern}>
          {list.map((t) => (
            <li key={t.id}>
              <button type="button" onClick={() => onOpen(t.id)} aria-haspopup="dialog">
                <span className="fee-name">{t.name}</span>
                <span className="fee-line">{t.line}</span>
                <span className="fee-price">
                  <small>from</small> {inr(t.from)}
                </span>
              </button>
            </li>
          ))}
        </ul>
        {c && (
          <button type="button" className="text-btn" onClick={() => setConcern("")}>
            Show all {site.treatments.length} treatments
          </button>
        )}
      </div>
    </section>
  );
}

function TreatmentDetail({ id, onClose, onBook }: { id: string; onClose: () => void; onBook: (id: string) => void }) {
  const t = id ? treatmentOf(id) : null;
  return (
    <Modal open={!!t} onClose={onClose} label={t?.name ?? "Treatment"} className="panel detail">
      {t && (
        <>
          <Photo img={t.image} sizes="(max-width: 800px) 100vw, 640px" className="detail-img" />
          <button type="button" className="bk-x" onClick={onClose}>
            Close
          </button>
          <div className="detail-text">
            <h2>{t.name}</h2>
            <p className="bk-lead">{t.about}</p>
            <dl className="facts">
              <div>
                <dt>Fee from</dt>
                <dd>
                  {inr(t.from)}
                  {t.unit && <small> {t.unit}</small>}
                </dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>{t.minutes} min</dd>
              </div>
              <div>
                <dt>Visits</dt>
                <dd>{t.visits}</dd>
              </div>
            </dl>
            <h3>What happens</h3>
            <ol>
              {t.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <h3>Afterwards</h3>
            <p>{t.after}</p>
            <p className="detail-by">Done by {t.doctors.map((d) => doctorOf(d).name).join(", ")}</p>
            <button type="button" className="btn" onClick={() => onBook(t.id)}>
              Book this treatment
            </button>
          </div>
        </>
      )}
    </Modal>
  );
}

function FirstVisit() {
  return (
    <section className="visit">
      <figure data-reveal>
        <Photo img={site.visit.image} sizes="(max-width: 800px) 100vw, 60vw" />
      </figure>
      <div className="visit-text">
        <h2>{site.visit.title}</h2>
        <ol>
          {site.visit.steps.map((s) => (
            <li key={s.at}>
              <time>{s.at}</time>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Doctors({ onBook }: { onBook: (id: string) => void }) {
  return (
    <section className="docs" id="doctors">
      <h2>Three dentists. You choose who you see, and you keep them.</h2>
      <ul>
        {(site.doctors as unknown as Doctor[]).map((d) => (
          <li key={d.id}>
            <figure data-reveal>
              <Photo img={d.image} sizes="(max-width: 800px) 100vw, 33vw" />
            </figure>
            <h3>{d.name}</h3>
            <p className="doc-role">{d.role}</p>
            <p>{d.about}</p>
            <dl>
              <div>
                <dt>Studied</dt>
                <dd>{d.studied}</dd>
              </div>
              <div>
                <dt>Speaks</dt>
                <dd>{d.speaks}</dd>
              </div>
              <div>
                <dt>In on</dt>
                <dd>{[1, 2, 3, 4, 5, 6, 0].filter((x) => d.days.includes(x)).map((x) => DAYS[x].slice(0, 3)).join(", ")}</dd>
              </div>
            </dl>
            <button type="button" className="text-btn" onClick={() => onBook(d.id)}>
              Book with {d.name.split(" ").slice(0, 2).join(" ")}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Compare() {
  const [kind, setKind] = useState<string>(site.compare[0].id);
  const [at, setAt] = useState(50);
  const c = site.compare.find((x) => x.id === kind)!;
  const stage = useRef<HTMLElement>(null);
  const stop = useRef(() => {});
  // The line sweeps across once, so visitors see the result and that it can be dragged. Touching it takes over.
  useEffect(() => {
    if (calm() || !("IntersectionObserver" in window)) return;
    let id = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        id = requestAnimationFrame(function tick(t) {
          const p = Math.min(1, Math.max(0, (t - t0) / 3000));
          setAt(Math.round(50 - 42 * Math.sin(p * Math.PI * 2) * (1 - p * 0.35)));
          if (p < 1) id = requestAnimationFrame(tick);
        });
      },
      { threshold: 0.7 },
    );
    io.observe(stage.current!);
    stop.current = () => {
      io.disconnect();
      cancelAnimationFrame(id);
    };
    return () => stop.current();
  }, []);
  return (
    <section className="cmp" aria-labelledby="cmp-h">
      <div className="cmp-text">
        <h2 id="cmp-h">What changes, drawn honestly</h2>
        <p>These are illustrations, not patients. At your visit you see photos of your own teeth and, for aligners, a 3D preview of the result.</p>
        <div className="seg" role="group" aria-label="Treatment to compare">
          {site.compare.map((x) => (
            <button key={x.id} type="button" aria-pressed={kind === x.id} onClick={() => setKind(x.id)}>
              {x.label}
            </button>
          ))}
        </div>
      </div>
      <figure className="cmp-stage" ref={stage} onPointerDown={() => stop.current()} onKeyDown={() => stop.current()} style={{ "--at": `${at}%` } as React.CSSProperties}>
        <div className="cmp-after">
          <Smile kind={kind} state="after" />
        </div>
        <div className="cmp-before">
          <Smile kind={kind} state="before" />
        </div>
        <span className="cmp-line" aria-hidden="true" />
        <input type="range" min="0" max="100" value={at} onChange={(e) => setAt(+e.target.value)} aria-label={`Compare before and after ${c.label.toLowerCase()}`} aria-valuetext={`${at}% before, ${100 - at}% after`} />
        <figcaption>
          <span>Before: {c.before}</span>
          <span>After: {c.after}</span>
        </figcaption>
      </figure>
    </section>
  );
}

function Gallery() {
  const [big, setBig] = useState(-1);
  const strip = useRef<HTMLUListElement>(null);
  const move = (d: number) => strip.current?.scrollBy({ left: d * strip.current.clientWidth * 0.7, behavior: "smooth" });
  const n = site.gallery.length;
  return (
    <section className="gal" id="clinic">
      <div className="gal-head">
        <h2>Four rooms, one front desk, a lot of daylight</h2>
        <p className="gal-nav">
          <button type="button" onClick={() => move(-1)} aria-label="Scroll photos back">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Scroll photos forward">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </p>
      </div>
      <ul ref={strip}>
        {site.gallery.map((g, i) => (
          <li key={g.text} style={{ aspectRatio: `${g.image.w}/${g.image.h}` }}>
            <button type="button" onClick={() => setBig(i)} aria-label={`Enlarge: ${g.image.alt}`}>
              <Photo img={g.image} sizes="(max-width: 800px) 85vw, 50vw" />
            </button>
          </li>
        ))}
      </ul>
      <Modal open={big >= 0} onClose={() => setBig(-1)} label="Clinic photo" className="light-box">
        {big >= 0 && (
          <figure>
            <Photo img={site.gallery[big].image} sizes="100vw" />
            <figcaption>
              <span aria-live="polite">{site.gallery[big].text}</span>
              <span>
                <button type="button" onClick={() => setBig((big + n - 1) % n)}>
                  Previous
                </button>
                <button type="button" onClick={() => setBig((big + 1) % n)}>
                  Next
                </button>
                <button type="button" onClick={() => setBig(-1)}>
                  Close
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </Modal>
    </section>
  );
}
