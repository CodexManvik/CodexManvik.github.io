import "../shared/base.css";
import "./style.css";
import { useState, type FormEvent } from "react";
import { DemoNote, Field, MadeBy, Modal, Photo, RealLink, StepHeading, Toasts, download, useForm, useNow, useSend, useStored } from "../shared/ui";
import { DAYS, calendarFile, checks, dayName, fromIso, groupHours, inr, iso, longDate, openState, pretty, reference, type Hours } from "../shared/util";
import { site, type Coach, type Goal, type Kind, type Plan } from "./config";
import { WEEK, bmi, classOf, coachOf, price, sessions, type Session } from "./logic";

const NAV = [
  ["#timetable", "Timetable"],
  ["#membership", "Membership"],
  ["#coaches", "Coaches"],
  ["#floor", "The floor"],
  ["#find", "Find us"],
];
const hours = site.hours as Hours;
type Open = null | { kind: "trial"; session?: string } | { kind: "join"; plan: string };

function Logo() {
  if (site.logo) return <img src={site.logo} alt={site.name} height={36} />;
  const [a, ...rest] = site.logoWord.split(/O(.*)/s);
  return (
    <span className="logo" aria-hidden="true">
      {a}
      <svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="12" />
        <circle cx="20" cy="20" r="14" fill="none" stroke="var(--lime)" strokeWidth="2.5" />
      </svg>
      {rest[0]}
    </span>
  );
}

export function App() {
  const now = useNow();
  const [trials, setTrials] = useStored<string[]>("forge-trials", []);
  const [open, setOpen] = useState<Open>(null);
  const [menu, setMenu] = useState(false);
  const [goal, setGoal] = useState<Goal>(site.goals[0]);
  const [term, setTerm] = useState("quarterly");
  const week = now ? sessions(now, trials) : [];
  const mine = week.find((s) => trials.includes(s.key));
  const trial = (session?: string) => {
    setMenu(false);
    setOpen({ kind: "trial", session });
  };

  return (
    <Toasts>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <DemoNote site={site} does="Bookings and memberships are simulated." />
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
        <button type="button" className="btn" onClick={() => trial()}>
          Free trial
        </button>
        <button type="button" className="burger" onClick={() => setMenu(true)} aria-label="Menu" aria-haspopup="dialog">
          <i />
          <i />
        </button>
      </header>
      <Modal open={menu} onClose={() => setMenu(false)} label="Menu" className="menu">
        <button type="button" className="x" onClick={() => setMenu(false)} aria-label="Close menu" />
        <nav aria-label="Main, mobile">
          {NAV.map(([h, t]) => (
            <a key={h} href={h} onClick={() => setMenu(false)}>
              {t}
            </a>
          ))}
        </nav>
        <button type="button" className="btn dark" onClick={() => trial()}>
          Book a free trial
        </button>
      </Modal>

      <main id="main">
        <section className="hero" id="top">
          <Photo img={site.hero.image} first className="hero-img" />
          <h1>
            {site.hero.title.map((l) => (
              <span key={l}>
                <b>{l} </b>
              </span>
            ))}
          </h1>
          <div className="hero-foot">
            <p>{site.hero.text}</p>
            {mine ? (
              <p className="mine">
                <b>
                  You are in: {mine.cls.name}, {dayName(fromIso(mine.date), true)} {pretty(mine.time)}
                </b>
                <button type="button" onClick={() => setTrials((t) => t.filter((k) => k !== mine.key))}>
                  Cancel my trial
                </button>
              </p>
            ) : (
              <button type="button" className="btn big" onClick={() => trial()}>
                Book a free trial
              </button>
            )}
          </div>
        </section>

        <Goals goal={goal} pick={setGoal} onPlan={(id) => setOpen({ kind: "join", plan: id })} />
        <Timetable now={now} week={week} trials={trials} onPick={(s) => trial(s.key)} />
        <Membership term={term} setTerm={setTerm} onJoin={(plan) => setOpen({ kind: "join", plan })} />

        <section className="rest">
          <Photo img={site.break.image} />
          <p>{site.break.text}</p>
        </section>

        <Coaches />

        <section className="floor" id="floor">
          <h2>{site.floor.title}</h2>
          <div className="mosaic">
            {site.floor.photos.map((p) => (
              <figure key={p.src}>
                <Photo img={p} sizes="(max-width: 800px) 60vw, 34vw" />
              </figure>
            ))}
          </div>
          <dl>
            {site.floor.kit.map(([n, t]) => (
              <div key={t}>
                <dt>{t}</dt>
                <dd>{n}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Bmi />

        <section className="find" id="find">
          <div>
            <h2>Find us at the old mill</h2>
            <p className="find-open">{now ? openState(hours, now).text : "Open every day"}</p>
          </div>
          <div>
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
          </div>
          <div>
            <address>
              {site.contact.address.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
            <p>{site.contact.note}</p>
            <p className="find-links">
              <RealLink demo={site.demo} href={site.contact.mapUrl} does="opens directions in Google Maps">
                Directions
              </RealLink>
              <RealLink demo={site.demo} href={`tel:${site.contact.phone.replace(/\s/g, "")}`} does="calls the front desk">
                {site.contact.phone}
              </RealLink>
              <RealLink demo={site.demo} href={`https://wa.me/${site.contact.whatsapp}`} does="opens a WhatsApp chat with the front desk">
                WhatsApp
              </RealLink>
            </p>
          </div>
        </section>
      </main>

      <footer className="foot">
        <button type="button" className="foot-cta" onClick={() => trial()}>
          <span>First session is free.</span>
          <span>Book it</span>
        </button>
        <div className="foot-row">
          <Logo />
          <p>
            {site.social.map((s) => (
              <RealLink key={s.name} demo={site.demo} href={s.url} does={`opens the club's ${s.name} page`}>
                {s.name}
              </RealLink>
            ))}
            <RealLink demo={site.demo} href={`mailto:${site.contact.email}`} does="opens an email to the club">
              {site.contact.email}
            </RealLink>
          </p>
          <MadeBy site={site} />
        </div>
      </footer>

      <div className="stick">
        <button type="button" onClick={() => trial()}>
          Free trial
        </button>
        <a href="#membership">See prices</a>
      </div>

      <Modal open={!!open} onClose={() => setOpen(null)} label={open?.kind === "join" ? "Membership enquiry" : "Book a free trial"} className="sheet">
        <button type="button" className="x" onClick={() => setOpen(null)} aria-label="Close" />
        {open?.kind === "trial" && <Trial week={week} start={open.session} onBook={(s) => setTrials([s.key])} onClose={() => setOpen(null)} />}
        {open?.kind === "join" && <Join start={open.plan} startTerm={term} onClose={() => setOpen(null)} />}
      </Modal>
    </Toasts>
  );
}

function Goals({ goal, pick, onPlan }: { goal: Goal; pick: (g: Goal) => void; onPlan: (id: string) => void }) {
  const coach = coachOf(goal.coach);
  const plan = site.plans.find((p) => p.id === goal.plan)!;
  return (
    <section className="goals" aria-labelledby="goals-h">
      <h2 id="goals-h">I want to</h2>
      <div className="goal-pick" role="group" aria-labelledby="goals-h">
        {site.goals.map((g) => (
          <button key={g.id} type="button" aria-pressed={g.id === goal.id} onClick={() => pick(g)}>
            {g.label}
          </button>
        ))}
      </div>
      <div className="goal-out" aria-live="polite">
        <div>
          <h3>{goal.title}</h3>
          <p>{goal.text}</p>
          <p>{goal.expect}</p>
          <p className="goal-who">
            Coached by <a href="#coaches">{coach.name}</a>. Best on{" "}
            <button type="button" onClick={() => onPlan(plan.id)}>
              the {plan.name} plan
            </button>
            .
          </p>
        </div>
        <ol className="bars" aria-label="A typical week">
          {goal.week.map(([what, load], i) => (
            <li key={i} data-load={load}>
              <span className="bar" style={{ "--load": load } as React.CSSProperties}>
                <span>{what}</span>
              </span>
              <b>{DAYS[WEEK[i]].slice(0, 3)}</b>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const KINDS: ("All" | Kind)[] = ["All", "Strength", "Conditioning", "Boxing", "Mobility"];
function Timetable({ now, week, trials, onPick }: { now: Date | null; week: Session[]; trials: string[]; onPick: (s: Session) => void }) {
  const [kind, setKind] = useState<(typeof KINDS)[number]>("All");
  const [easy, setEasy] = useState(false);
  const [chosen, setDay] = useState<number | null>(null);
  const today = now?.getDay() ?? 1;
  const day = chosen ?? (week.some((s) => fromIso(s.date).getDay() === today && s.date === iso(now!)) ? today : (today + 1) % 7);
  const show = (id: string) => {
    const c = classOf(id);
    return (kind === "All" || c.kind === kind) && (!easy || c.level !== "Experienced");
  };
  const total = site.timetable.filter(([, , id]) => show(id)).length;
  return (
    <section className="time" id="timetable">
      <div className="time-head">
        <h2>This week</h2>
        <div className="filters">
          <div role="group" aria-label="Type of class">
            {KINDS.map((k) => (
              <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
                {k}
              </button>
            ))}
          </div>
          <label>
            <input type="checkbox" checked={easy} onChange={(e) => setEasy(e.target.checked)} /> New to this? Hide advanced classes
          </label>
        </div>
      </div>
      <p className="vh" role="status">
        {total} classes shown
      </p>
      <div className="days" role="group" aria-label="Day">
        {WEEK.map((d) => (
          <button key={d} type="button" aria-pressed={d === day} onClick={() => setDay(d)}>
            {DAYS[d].slice(0, 3)}
          </button>
        ))}
      </div>
      <div className="grid">
        {WEEK.map((d) => {
          const list = site.timetable.filter(([x, , id]) => x === d && show(id));
          return (
            <section key={d} className={(d === day ? "on" : "") + (now && d === today ? " today" : "")} aria-label={DAYS[d]}>
              <h3>
                {DAYS[d]}
                {now && d === today && <small>today</small>}
              </h3>
              {list.map(([, time, id]) => {
                const c = classOf(id);
                const s = week.find((x) => x.time === time && x.cls.id === id && fromIso(x.date).getDay() === d);
                const yours = !!s && trials.includes(s.key);
                const closed = c.level === "Experienced";
                const state = !now ? " " : closed ? "Members only" : !s ? "Done for today" : yours ? "You are in" : s.left ? `${s.left} ${s.left === 1 ? "place" : "places"} left` : "Full";
                return (
                  <button key={time + id} type="button" className={"slot " + c.kind.toLowerCase() + (yours ? " yours" : "")} disabled={!s || !s.left || yours || closed} onClick={() => s && onPick(s)}>
                    <time>{pretty(time)}</time>
                    <b>{c.name}</b>
                    <span>
                      {c.minutes} min, {coachOf(c.coach).name.split(" ")[0]}
                    </span>
                    <span className="left">{state}</span>
                  </button>
                );
              })}
              {!list.length && <p className="none">No {kind === "All" ? "" : kind.toLowerCase() + " "}classes. The floor is open.</p>}
            </section>
          );
        })}
      </div>
      <p className="time-note">Tap a class to book it as your free trial. Members only classes need some experience.</p>
    </section>
  );
}

function Membership({ term, setTerm, onJoin }: { term: string; setTerm: (t: string) => void; onJoin: (plan: string) => void }) {
  const [tab, setTab] = useState(1);
  const plans = site.plans as unknown as Plan[];
  return (
    <section className="member" id="membership">
      <div className="member-head">
        <h2>Pay for the gym you use</h2>
        <div className="terms" role="group" aria-label="Payment period">
          {site.terms.map((t) => (
            <button key={t.id} type="button" aria-pressed={term === t.id} onClick={() => setTerm(t.id)}>
              {t.label}
              <small>{t.note}</small>
            </button>
          ))}
        </div>
      </div>
      <div className="plan-tabs" role="group" aria-label="Plan">
        {plans.map((p, i) => (
          <button key={p.id} type="button" aria-pressed={tab === i} onClick={() => setTab(i)}>
            {p.name}
          </button>
        ))}
      </div>
      <table className="plans" data-tab={tab}>
        <caption className="vh">Memberships compared, prices per month</caption>
        <thead>
          <tr>
            <td />
            {plans.map((p) => {
              const x = price(p, term);
              return (
                <th key={p.id} scope="col" className={p.best ? "best" : ""}>
                  <span className="plan-name">{p.name}</span>
                  <span className="plan-price" key={term}>
                    {inr(x.perMonth)}
                  </span>
                  <span className="plan-per">a month{term !== "monthly" && `, ${inr(x.total)} at once`}</span>
                  <span className="plan-who">{p.who}</span>
                  <button type="button" className={"btn" + (p.best ? " dark" : "")} onClick={() => onJoin(p.id)}>
                    Choose {p.name}
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {site.compare.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              {r.has.map((v, i) => (
                <td key={i} className={plans[i].best ? "best" : ""}>
                  {typeof v === "string" ? (
                    v
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                        <path d={v ? "M4 13l5 5L20 6" : "M7 12h10"} />
                      </svg>
                      <span className="vh">{v ? "Included" : "Not included"}</span>
                    </>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="member-note">
        Prices include GST. A one-time joining fee of {inr(site.joining.fee)} applies, and is waived on annual plans.
      </p>
    </section>
  );
}

function Coaches() {
  return (
    <section className="coaches" id="coaches">
      <h2>Four people who will learn your name</h2>
      <ul>
        {(site.coaches as unknown as Coach[]).map((c) => (
          <li key={c.id}>
            <figure>
              <Photo img={c.image} sizes="(max-width: 800px) 78vw, 25vw" />
            </figure>
            <h3>{c.name}</h3>
            <p className="role">{c.role}</p>
            <p>{c.about}</p>
            <p className="certs">{c.certs}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Bmi() {
  const [cm, setCm] = useState(168);
  const [kg, setKg] = useState(68);
  const r = bmi(cm, kg);
  const at = Math.min(100, Math.max(0, ((r.value - 15) / 20) * 100));
  const stops = [18.5, 23, 25].map((v) => ((v - 15) / 20) * 100);
  return (
    <section className="bmi" aria-labelledby="bmi-h">
      <div className="bmi-in">
        <h2 id="bmi-h">BMI, for what it is worth</h2>
        <label htmlFor="cm">
          Height <output>{cm} cm</output>
        </label>
        <input id="cm" type="range" min="140" max="205" value={cm} onChange={(e) => setCm(+e.target.value)} />
        <label htmlFor="kg">
          Weight <output>{kg} kg</output>
        </label>
        <input id="kg" type="range" min="38" max="150" value={kg} onChange={(e) => setKg(+e.target.value)} />
      </div>
      <div className="bmi-out">
        <p className="bmi-num" role="status">
          {r.value.toFixed(1)} <span>{r.band.label}</span>
        </p>
        <div className="bmi-scale" aria-hidden="true">
          <div style={{ gridTemplateColumns: `${stops[0]}fr ${stops[1] - stops[0]}fr ${stops[2] - stops[1]}fr ${100 - stops[2]}fr` }}>
            <i />
            <i />
            <i />
            <i />
          </div>
          <b style={{ left: `${at}%` }} />
          {[18.5, 23, 25].map((v, i) => (
            <small key={v} style={{ left: `${stops[i]}%` }}>
              {v}
            </small>
          ))}
        </div>
        <p>{r.band.say}</p>
        <p>
          At {cm} cm, the healthy range is about {r.healthy[0]} to {r.healthy[1]} kg.
        </p>
        <p className="bmi-note">{site.bmi.note}</p>
      </div>
    </section>
  );
}

function Trial({ week, start, onBook, onClose }: { week: Session[]; start?: string; onBook: (s: Session) => void; onClose: () => void }) {
  const open = week.filter((s) => s.left && s.cls.level !== "Experienced");
  const dates = [...new Set(open.map((s) => s.date))];
  const [picked, setPicked] = useState(start ?? "");
  const s = week.find((x) => x.key === picked);
  const [date, setDate] = useState(s?.date ?? dates[0] ?? "");
  const [step, setStep] = useState(s ? 1 : 0);
  const form = useForm({ name: "", phone: "", injury: "" }, { name: checks.name, phone: checks.phone });
  const [ref, setRef] = useState("");
  const { send, busy } = useSend(site);

  if (ref && s)
    return (
      <div className="ticket">
        <StepHeading step="done">You are in.</StepHeading>
        <p className="ticket-what">{s.cls.name}</p>
        <dl>
          <div>
            <dt>When</dt>
            <dd>
              {longDate(s.date)}, {pretty(s.time)}
            </dd>
          </div>
          <div>
            <dt>Coach</dt>
            <dd>{coachOf(s.cls.coach).name}</dd>
          </div>
          <div>
            <dt>Bring</dt>
            <dd>{s.cls.bring}</dd>
          </div>
          <div>
            <dt>Reference</dt>
            <dd>{ref}</dd>
          </div>
        </dl>
        <p>Come ten minutes early. Someone will show you around before you start.</p>
        <p className="row">
          <button type="button" className="btn dark" onClick={() => download("forge-trial.ics", calendarFile({ id: ref, title: `${s.cls.name} at ${site.name}`, date: s.date, time: s.time, minutes: s.cls.minutes, place: site.contact.address.join(", "), note: `Bring: ${s.cls.bring}` }), "text/calendar")}>
            Add to my calendar
          </button>
          <button type="button" className="btn line" onClick={onClose}>
            Done
          </button>
        </p>
        {site.demo && <p className="small">Simulated booking. Nothing was sent and no class is held.</p>}
      </div>
    );

  if (step === 0)
    return (
      <div className="flow">
        <p className="count">Step 1 of 2</p>
        <StepHeading step={0}>Pick a class to try</StepHeading>
        <div className="days show" role="group" aria-label="Day">
          {dates.map((d) => (
            <button key={d} type="button" aria-pressed={d === date} aria-label={longDate(d)} onClick={() => setDate(d)}>
              {dayName(fromIso(d))}
              <small>{fromIso(d).getDate()}</small>
            </button>
          ))}
        </div>
        <ul className="pick">
          {open
            .filter((x) => x.date === date)
            .map((x) => (
              <li key={x.key}>
                <button
                  type="button"
                  aria-pressed={x.key === picked}
                  onClick={() => {
                    setPicked(x.key);
                    setStep(1);
                  }}
                >
                  <time>{pretty(x.time)}</time>
                  <span>
                    <b>{x.cls.name}</b>
                    <span>{x.cls.about}</span>
                  </span>
                </button>
              </li>
            ))}
        </ul>
        <p className="small">Classes for experienced members are not open to trials.</p>
      </div>
    );

  return (
    <form
      className="flow"
      noValidate
      onSubmit={async (e: FormEvent) => {
        e.preventDefault();
        if (!s || !form.check()) return;
        const id = reference("FRG", s.key);
        if (!(await send("trial", { ref: id, class: s.cls.name, date: s.date, time: s.time, ...form.values }))) return;
        setRef(id);
        onBook(s);
      }}
    >
      <p className="count">Step 2 of 2</p>
      <StepHeading step={1}>Who is coming?</StepHeading>
      {s && (
        <p className="chosen">
          <span>
            <b>{s.cls.name}</b> {dayName(fromIso(s.date), true)}, {pretty(s.time)}
          </span>
          <button type="button" onClick={() => setStep(0)}>
            Change class
          </button>
        </p>
      )}
      <Field label="Name" bind={form.bind("name")} error={form.errors.name} autoComplete="name" enterKeyHint="next" />
      <Field label="Mobile number" bind={form.bind("phone")} error={form.errors.phone} type="tel" inputMode="tel" autoComplete="tel" enterKeyHint="done" />
      <Field label="Any injuries we should plan around? (optional)" bind={form.bind("injury")} area />
      <button type="submit" className="btn dark" disabled={busy}>
        Book my free trial
      </button>
      {site.demo && <p className="small">Use made-up details. They are not saved or sent anywhere.</p>}
    </form>
  );
}

function Join({ start, startTerm, onClose }: { start: string; startTerm: string; onClose: () => void }) {
  const [plan, setPlan] = useState(start);
  const [term, setTerm] = useState(startTerm);
  const [done, setDone] = useState("");
  const form = useForm({ name: "", phone: "", when: "" }, { name: checks.name, phone: checks.phone });
  const p = site.plans.find((x) => x.id === plan) as unknown as Plan;
  const t = site.terms.find((x) => x.id === term)!;
  const x = price(p, term);
  const { send, busy } = useSend(site);
  if (done)
    return (
      <div className="ticket">
        <StepHeading step="done">Your place is held.</StepHeading>
        <p className="ticket-what">
          {p.name}, {t.label.toLowerCase()}
        </p>
        <dl>
          <div>
            <dt>To pay</dt>
            <dd>{inr(x.today)} at the front desk, on your first day</dd>
          </div>
          <div>
            <dt>Held for</dt>
            <dd>Seven days</dd>
          </div>
          <div>
            <dt>Reference</dt>
            <dd>{done}</dd>
          </div>
        </dl>
        <p>Bring a photo ID. Your first programme review takes about half an hour.</p>
        <p className="row">
          <button type="button" className="btn dark" onClick={onClose}>
            Done
          </button>
        </p>
        {site.demo && <p className="small">Simulated enquiry. Nothing was sent and nothing was charged.</p>}
      </div>
    );
  return (
    <form
      className="flow"
      noValidate
      onSubmit={async (e: FormEvent) => {
        e.preventDefault();
        if (!form.check()) return;
        const ref = reference("FRM", plan + term + form.values.phone);
        if (await send("membership", { ref, plan: p.name, term: t.label, total: x.today, ...form.values })) setDone(ref);
      }}
    >
      <StepHeading step="join">Hold my place</StepHeading>
      <fieldset className="opts">
        <legend>Plan</legend>
        {site.plans.map((o) => (
          <label key={o.id}>
            <input type="radio" name="plan" checked={plan === o.id} onChange={() => setPlan(o.id)} />
            <span>{o.name}</span>
          </label>
        ))}
      </fieldset>
      <fieldset className="opts">
        <legend>Pay</legend>
        {site.terms.map((o) => (
          <label key={o.id}>
            <input type="radio" name="term" checked={term === o.id} onChange={() => setTerm(o.id)} />
            <span>{o.label}</span>
          </label>
        ))}
      </fieldset>
      <dl className="sum" aria-live="polite">
        <div>
          <dt>
            {inr(x.perMonth)} for {t.months} {t.months === 1 ? "month" : "months"}
          </dt>
          <dd>{inr(x.total)}</dd>
        </div>
        <div>
          <dt>Joining fee</dt>
          <dd>{x.joining ? inr(x.joining) : "Waived"}</dd>
        </div>
        <div>
          <dt>Total on day one</dt>
          <dd>{inr(x.today)}</dd>
        </div>
      </dl>
      {x.saved > 0 && <p className="saved">You save {inr(x.saved)} over paying monthly.</p>}
      <Field label="Name" bind={form.bind("name")} error={form.errors.name} autoComplete="name" enterKeyHint="next" />
      <Field label="Mobile number" bind={form.bind("phone")} error={form.errors.phone} type="tel" inputMode="tel" autoComplete="tel" enterKeyHint="next" />
      <Field label="Best time to call you (optional)" bind={form.bind("when")} enterKeyHint="done" />
      <button type="submit" className="btn dark" disabled={busy}>
        Send my enquiry
      </button>
      {site.demo && <p className="small">Use made-up details. Nothing is sent and no payment is taken.</p>}
    </form>
  );
}
