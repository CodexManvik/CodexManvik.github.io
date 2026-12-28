import { useState, type FormEvent } from "react";
import { Field, Photo, download, useForm, useSend } from "../shared/ui";
import { calendarFile, checks, dayName, fromIso, iso, longDate, nextDays, pretty, reference, type Hours } from "../shared/util";
import { site } from "./config";
import { tableSlots } from "./logic";

export interface Table {
  ref: string;
  date: string;
  time: string;
  guests: number;
  area: string;
}

export function Reserve({ now, table, setTable }: { now: Date | null; table: Table | null; setTable: (t: Table | null) => void }) {
  const [guests, setGuests] = useState(2);
  const [picked, setDate] = useState("");
  const [area, setArea] = useState<string>(site.room.areas[0].id);
  const [time, setTime] = useState("");
  const [miss, setMiss] = useState(false);
  const form = useForm({ name: "", phone: "", note: "" }, { name: checks.name, phone: checks.phone });

  const { send, busy } = useSend(site);
  const days = now ? nextDays(now, 14).map((d) => ({ d, key: iso(d), open: tableSlots(iso(d), guests, area, now).some((s) => s.free) })) : [];
  const date = days.some((d) => d.key === picked && d.open) ? picked : (days.find((d) => d.open)?.key ?? "");
  const slots = now && date ? tableSlots(date, guests, area, now) : [];
  const ok = slots.some((s) => s.time === time && s.free) ? time : "";
  const areaName = (id: string) => site.room.areas.find((a) => a.id === id)?.name ?? "";
  const sittings = [
    { name: "Lunch", list: slots.filter((s) => s.time < "17:00") },
    { name: "Dinner", list: slots.filter((s) => s.time >= "17:00") },
  ].filter((s) => s.list.length);

  return (
    <section className="room" id="reserve">
      <figure>
        <Photo img={site.room.image} sizes="(max-width: 800px) 100vw, 42vw" />
      </figure>
      <div className="room-in">
        <h2>{site.room.title}</h2>
        <p>{site.room.text}</p>
        {table ? (
          <div className="booked" role="status">
            <h3>Your table is ready for you</h3>
            <p className="booked-when">
              {longDate(table.date)}, {pretty(table.time)}
            </p>
            <p>
              {table.guests} {table.guests === 1 ? "guest" : "guests"}, {areaName(table.area)}. Reference {table.ref}.
            </p>
            <p className="row">
              <button type="button" className="btn" onClick={() => download("table.ics", calendarFile({ id: table.ref, title: `Table for ${table.guests} at ${site.name}`, date: table.date, time: table.time, minutes: 90, place: site.contact.address.join(", ") }), "text/calendar")}>
                Add to my calendar
              </button>
              <button type="button" className="btn ghost" onClick={() => setTable(null)}>
                Cancel this table
              </button>
            </p>
            {site.demo && <p className="small">Simulated reservation. No real table is held.</p>}
          </div>
        ) : (
          <form
            noValidate
            onSubmit={async (e: FormEvent) => {
              e.preventDefault();
              setMiss(!ok);
              if (!ok) return document.querySelector<HTMLElement>(".times button:not(:disabled)")?.focus();
              if (!form.check()) return;
              const t: Table = { ref: reference("TBL", date + ok + guests), date, time: ok, guests, area };
              if (await send("table", { ...t, area: areaName(area), ...form.values })) setTable(t);
            }}
          >
            <div className="room-row">
              <div>
                <h3 id="g-h">Guests</h3>
                <div className="guests" role="group" aria-labelledby="g-h">
                  {Array.from({ length: site.room.maxGuests }, (_, i) => i + 1).map((n) => (
                    <button key={n} type="button" aria-pressed={guests === n} onClick={() => setGuests(n)}>
                      {n}
                    </button>
                  ))}
                </div>
              </div>
              <fieldset>
                <legend>Where</legend>
                {site.room.areas.map((a) => (
                  <label key={a.id}>
                    <input type="radio" name="area" checked={area === a.id} onChange={() => setArea(a.id)} />
                    <span>
                      {a.name} <small>{a.text}</small>
                    </span>
                  </label>
                ))}
              </fieldset>
            </div>
            <h3 id="d-h">Day</h3>
            <div className="dates" role="group" aria-labelledby="d-h">
              {days.map(({ d, key, open }) => (
                <button key={key} type="button" disabled={!open} aria-pressed={date === key} aria-label={longDate(key) + (open ? "" : (site.hours as Hours)[d.getDay()] ? ", full" : ", closed")} onClick={() => setDate(key)}>
                  <small>{dayName(d)}</small>
                  {d.getDate()}
                </button>
              ))}
            </div>
            <div className="times" aria-live="polite">
              {sittings.map((s) => (
                <div key={s.name} role="group" aria-label={`${s.name}, ${date && dayName(fromIso(date), true)}`}>
                  <h3>{s.name}</h3>
                  <div>
                    {s.list.map((x) => (
                      <button
                        key={x.time}
                        type="button"
                        disabled={!x.free}
                        aria-pressed={ok === x.time}
                        onClick={() => {
                          setTime(x.time);
                          setMiss(false);
                        }}
                      >
                        {pretty(x.time)}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {miss && (
              <p className="field-error" role="alert">
                Choose a time for your table.
              </p>
            )}
            <div className="room-row">
              <Field label="Name" bind={form.bind("name")} error={form.errors.name} autoComplete="name" enterKeyHint="next" />
              <Field label="Mobile number" bind={form.bind("phone")} error={form.errors.phone} type="tel" inputMode="tel" autoComplete="tel" enterKeyHint="next" />
            </div>
            <Field label="Birthday, wheelchair, high chair? (optional)" bind={form.bind("note")} enterKeyHint="done" />
            <button type="submit" className="btn" disabled={busy}>
              {ok ? `Reserve for ${guests}, ${dayName(fromIso(date))} at ${pretty(ok)}` : "Reserve a table"}
            </button>
            {site.demo && <p className="small">Use made-up details. They are not saved or sent anywhere.</p>}
          </form>
        )}
      </div>
    </section>
  );
}
