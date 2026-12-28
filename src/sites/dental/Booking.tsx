import { useMemo, useState, type FormEvent } from "react";
import { download, Field, Photo, StepHeading, useForm, useNow, useSend } from "../shared/ui";
import { calendarFile, checks, dayName, fromIso, inr, iso, longDate, nextDays, pretty, reference, slotsFor, type Hours } from "../shared/util";
import { site, type Doctor, type Treatment } from "./config";

export interface Visit {
  ref: string;
  treatment: string;
  doctor: string;
  date: string;
  time: string;
}
export interface Start {
  treatment?: string;
  doctor?: string;
}
export const treatmentOf = (id: string) => site.treatments.find((t) => t.id === id) as Treatment;
export const doctorOf = (id: string) => site.doctors.find((d) => d.id === id) as Doctor;

export function freeSlots(doctor: Doctor, date: string, minutes: number, now: Date, visits: Visit[]) {
  if (!doctor.days.includes(fromIso(date).getDay())) return [];
  const taken = visits.filter((v) => v.date === date && v.doctor === doctor.id).map((v) => v.time);
  return slotsFor(site.hours as Hours, date, doctor.id, now, { every: 30, length: Math.min(minutes, 90), notice: 60, demo: site.demo, taken });
}
/** The first opening with any dentist, for the line under the headline. */
export function nextFree(now: Date, visits: Visit[]) {
  for (const day of nextDays(now, 14)) {
    const all = site.doctors.flatMap((d) => freeSlots(d as unknown as Doctor, iso(day), 40, now, visits).filter((s) => s.free).map((s) => ({ doctor: d.id as string, date: iso(day), time: s.time })));
    if (all.length) return all.sort((a, b) => a.time.localeCompare(b.time))[0];
  }
  return null;
}

const STEPS = ["Treatment", "Dentist", "Date", "Time", "Your details", "Review"];

export function Booking({ start, visits, onBook, onClose }: { start: Start; visits: Visit[]; onBook: (v: Visit) => void; onClose: () => void }) {
  const now = useNow();
  const [treatment, setTreatment] = useState(start.treatment ?? "");
  const [doctor, setDoctor] = useState(start.doctor ?? "");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [step, setStep] = useState(start.treatment ? (start.doctor ? 2 : 1) : 0);
  const [done, setDone] = useState<Visit | null>(null);
  const form = useForm({ name: "", phone: "", note: "" }, { name: checks.name, phone: checks.phone });

  const t = treatment ? treatmentOf(treatment) : null;
  const d = doctor ? doctorOf(doctor) : null;
  const days = useMemo(() => (now ? nextDays(now, 28) : []), [now && iso(now)]); // eslint-disable-line
  const slots = d && t && date && now ? freeSlots(d, date, t.minutes, now, visits) : [];
  const parts = [
    { name: "Morning", list: slots.filter((s) => s.time < "12:00") },
    { name: "Afternoon", list: slots.filter((s) => s.time >= "12:00" && s.time < "17:00") },
    { name: "Evening", list: slots.filter((s) => s.time >= "17:00") },
  ].filter((p) => p.list.length);
  const treatments = site.treatments.filter((x) => !start.doctor || (x.doctors as readonly string[]).includes(start.doctor));

  const pickTreatment = (id: string) => {
    setTreatment(id);
    const ok = doctor && (treatmentOf(id).doctors as string[]).includes(doctor);
    if (!ok) setDoctor("");
    setDate("");
    setTime("");
    setStep(ok ? 2 : 1);
  };
  const pickDoctor = (id: string) => {
    setDoctor(id);
    setDate("");
    setTime("");
    setStep(2);
  };
  const { send, busy } = useSend(site);
  const confirm = async () => {
    const v: Visit = { ref: reference("IDS", date + time + doctor), treatment, doctor, date, time };
    if (!(await send("appointment", { ...v, ...form.values }))) return;
    onBook(v);
    setDone(v);
  };

  if (done && t && d)
    return (
      <div className="bk bk-done">
        <button type="button" className="bk-x" onClick={onClose} aria-label="Close">
          Close
        </button>
        <svg className="bk-tick" viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r="38" />
          <path d="M24 41l11 11 21-24" />
        </svg>
        <StepHeading step="done">See you on {longDate(done.date)}</StepHeading>
        <p className="bk-lead">
          {pretty(done.time)}, with {d.name}, for {t.name.toLowerCase()}.
        </p>
        <dl className="bk-sum">
          <div>
            <dt>Reference</dt>
            <dd>{done.ref}</dd>
          </div>
          <div>
            <dt>Allow</dt>
            <dd>{t.minutes} minutes</dd>
          </div>
          <div>
            <dt>Where</dt>
            <dd>{site.contact.address.join(", ")}</dd>
          </div>
        </dl>
        <div className="bk-go">
          <button
            type="button"
            className="btn"
            onClick={() => download("appointment.ics", calendarFile({ id: done.ref, title: `${t.name} at ${site.name}`, date: done.date, time: done.time, minutes: t.minutes, place: site.contact.address.join(", "), note: `Reference ${done.ref}` }), "text/calendar")}
          >
            Add to my calendar
          </button>
          <button type="button" className="btn quiet" onClick={onClose}>
            Back to the website
          </button>
        </div>
        {site.demo && <p className="bk-demo">This was a simulation. Nothing was sent, and no real appointment exists.</p>}
      </div>
    );

  return (
    <div className="bk">
      <header className="bk-top">
        <p>Book a visit</p>
        <button type="button" className="bk-x" onClick={onClose}>
          Close
        </button>
      </header>
      <nav aria-label="Booking steps">
        <ol className="bk-steps">
          {STEPS.map((s, i) => (
            <li key={s} aria-current={i === step ? "step" : undefined} className={i < step ? "past" : ""}>
              {i < step ? (
                <button type="button" onClick={() => setStep(i)}>
                  {s}
                  <span className="vh">, change</span>
                </button>
              ) : (
                <span>{s}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <div className="bk-body">
        {step === 0 && (
          <>
            <StepHeading step={step}>What do you need?</StepHeading>
            <p className="bk-lead">Not sure? Choose a check-up and we will work it out together.</p>
            <ul className="bk-list">
              {treatments.map((x) => (
                <li key={x.id}>
                  <button type="button" aria-pressed={treatment === x.id} onClick={() => pickTreatment(x.id)}>
                    <b>{x.name}</b>
                    <span>{x.minutes} min</span>
                    <span>from {inr(x.from)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        {step === 1 && t && (
          <>
            <StepHeading step={step}>Who would you like to see?</StepHeading>
            <p className="bk-lead">These dentists do {t.name.toLowerCase()}.</p>
            <ul className="bk-docs">
              {t.doctors.map(doctorOf).map((x) => (
                <li key={x.id}>
                  <button type="button" aria-pressed={doctor === x.id} onClick={() => pickDoctor(x.id)}>
                    <Photo img={x.image} sizes="90px" />
                    <span>
                      <b>{x.name}</b>
                      <span>{x.role}</span>
                      <span>Speaks {x.speaks}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        {step === 2 && d && t && now && (
          <>
            <StepHeading step={step}>Which day suits you?</StepHeading>
            <p className="bk-lead">Days {d.name} is not in, and days that are full, cannot be chosen.</p>
            <div className="bk-cal">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((n) => (
                <span key={n} aria-hidden="true">
                  {n}
                </span>
              ))}
              {days.map((day, i) => {
                const key = iso(day);
                const free = freeSlots(d, key, t.minutes, now, visits).filter((s) => s.free).length;
                return (
                  <button
                    key={key}
                    type="button"
                    style={i === 0 ? { gridColumnStart: ((day.getDay() + 6) % 7) + 1 } : undefined}
                    disabled={!free}
                    aria-pressed={date === key}
                    aria-label={`${longDate(key)}, ${free ? `${free} free` : "not available"}`}
                    onClick={() => {
                      setDate(key);
                      setTime("");
                      setStep(3);
                    }}
                  >
                    <b>{day.getDate()}</b>
                    <small>{i === 0 || day.getDate() === 1 ? day.toLocaleDateString("en-IN", { month: "short" }) : free ? `${free} free` : ""}</small>
                  </button>
                );
              })}
            </div>
          </>
        )}
        {step === 3 && d && (
          <>
            <StepHeading step={step}>{longDate(date)}</StepHeading>
            <p className="bk-lead">Times with {d.name}. Crossed-out times are taken.</p>
            {parts.map((p) => (
              <div key={p.name} className="bk-part" role="group" aria-label={p.name}>
                <h3>{p.name}</h3>
                <div>
                  {p.list.map((s) => (
                    <button
                      key={s.time}
                      type="button"
                      disabled={!s.free}
                      aria-pressed={time === s.time}
                      onClick={() => {
                        setTime(s.time);
                        setStep(4);
                      }}
                    >
                      {pretty(s.time)}
                      {!s.free && <span className="vh">, taken</span>}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </>
        )}
        {step === 4 && (
          <form
            noValidate
            onSubmit={(e: FormEvent) => {
              e.preventDefault();
              if (form.check()) setStep(5);
            }}
          >
            <StepHeading step={step}>Who is the visit for?</StepHeading>
            <p className="bk-lead">{site.demo ? "Use made-up details. They are not saved or sent anywhere." : "We use these only to confirm your visit."}</p>
            <Field label="Name" bind={form.bind("name")} error={form.errors.name} autoComplete="name" enterKeyHint="next" />
            <Field label="Mobile number" bind={form.bind("phone")} error={form.errors.phone} type="tel" inputMode="tel" autoComplete="tel" enterKeyHint="done" />
            <Field label="Anything we should know? (optional)" hint="For example: nervous about injections, or needs step-free access." bind={form.bind("note")} area />
            <button type="submit" className="btn">
              Review the booking
            </button>
          </form>
        )}
        {step === 5 && t && d && (
          <>
            <StepHeading step={step}>Does this look right?</StepHeading>
            <dl className="bk-sum">
              {[
                ["Treatment", t.name, 0],
                ["Dentist", d.name, 1],
                ["Date", longDate(date), 2],
                ["Time", `${pretty(time)}, about ${t.minutes} minutes`, 3],
                ["Name", form.values.name, 4],
                ["Mobile", form.values.phone, 4],
              ].map(([k, v, to]) => (
                <div key={k as string}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                  <dd>
                    <button type="button" onClick={() => setStep(to as number)}>
                      Change<span className="vh"> {(k as string).toLowerCase()}</span>
                    </button>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="bk-fee">
              Fee from <b>{inr(t.from)}</b>
              {t.unit ? ` ${t.unit}` : ""}. Pay at the clinic, after your dentist confirms the amount in writing.
            </p>
            <button type="button" className="btn" onClick={confirm} disabled={busy}>
              Confirm the booking
            </button>
          </>
        )}
      </div>
      {(t || d || date) && (
        <p className="bk-so-far" aria-hidden="true">
          {[t?.name, d?.name, date && `${dayName(fromIso(date))} ${fromIso(date).getDate()}`, time && pretty(time)].filter(Boolean).join(" / ")}
        </p>
      )}
    </div>
  );
}
