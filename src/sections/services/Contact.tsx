import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { P } from "../../data/content";
import { mailto, onPhone, openMail, quoteBody, quoteSubject, type Quote } from "../../data/enquiry";
import { BUDGETS, calendlyUrl, formEndpoint, SERVICES, TIMELINES } from "../../data/services";

/** Shown after an email has been written. It never claims the message was sent, because only Gmail or the visitor's email app knows that. */
function Written({ subject, body }: { subject: string; body: string }) {
  const [copied, setCopied] = useState<"no" | "yes" | "failed">("no");
  const box = useRef<HTMLDivElement>(null);
  const phone = onPhone(); // Safe here: this only ever renders after a click.
  useEffect(() => box.current?.focus(), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
      setCopied("yes");
    } catch {
      setCopied("failed");
    }
  };
  return (
    <div className="sv-written" ref={box} tabIndex={-1} role="group" aria-label="Your message is written">
      <p>
        <strong>{phone ? "Your email app" : "Gmail"} should have opened. Press send there and it reaches me.</strong>
      </p>
      <p>
        {phone ? (
          "If nothing opened, copy the message and send it to "
        ) : (
          <>
            Not on Gmail? <a href={mailto(subject, body)}>Use your email app instead</a>, or copy the message and send it to{" "}
          </>
        )}
        <a href={`mailto:${P.email}`}>{P.email}</a>.
      </p>
      <pre tabIndex={0} aria-label="Your message">
        {body}
      </pre>
      <button type="button" className="sv-btn" onClick={copy}>
        {copied === "yes" ? "Copied" : "Copy the message"}
      </button>
      <span role="status">{copied === "failed" ? "Copying was blocked. Select the text above and copy it by hand." : ""}</span>
    </div>
  );
}

function CalendlyBox({ url }: { url: string }) {
  // The calendar loads only after a click, so it costs nothing and sets no cookies until someone wants to book.
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const check = () => location.hash === "#book" && setOpen(true);
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);
  // Calendly reports how tall each step is, so the box fits it instead of leaving empty space.
  const [height, setHeight] = useState<number>();
  useEffect(() => {
    const fit = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com" || e.data?.event !== "calendly.page_height") return;
      const px = parseInt(e.data.payload?.height, 10);
      if (px > 200) setHeight(Math.min(Math.max(px + 4, 420), 760)); // 4px for the border; a long list of times scrolls inside
    };
    window.addEventListener("message", fit);
    return () => window.removeEventListener("message", fit);
  }, []);
  const src = new URL(url);
  // Same cream and black as the quote form next to it.
  Object.entries({ embed_type: "Inline", embed_domain: "1", background_color: "fff6e2", text_color: "0e0e12", primary_color: "0e0e12" }).forEach(([k, v]) => src.searchParams.set(k, v));
  return (
    <>
      {open ? (
        <iframe className="sv-cal" style={{ height }} src={src.href} title="Pick a time for a free 15-minute call" />
      ) : (
        <button type="button" className="pill" onClick={() => setOpen(true)}>
          Show available times
        </button>
      )}
      <p className="sv-small">
        Calendar not loading?{" "}
        <a href={url} target="_blank" rel="noopener">
          Open it in a new tab
        </a>{" "}
        or email me.
      </p>
    </>
  );
}

const HOURS = Array.from({ length: 15 }, (_, i) => i + 7);

function CallRequest() {
  const id = useId();
  // Days and time zone depend on the visitor, so they are filled in after the page has loaded.
  const [days, setDays] = useState<Date[]>([]);
  const [zone, setZone] = useState("");
  const [day, setDay] = useState(0);
  const [hour, setHour] = useState(10);
  const [topic, setTopic] = useState("");
  const [sent, setSent] = useState<{ subject: string; body: string; n: number } | null>(null);
  useEffect(() => {
    const list: Date[] = [];
    const d = new Date();
    while (list.length < 8) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0 && d.getDay() !== 6) list.push(new Date(d.getFullYear(), d.getMonth(), d.getDate()));
    }
    setDays(list);
    setZone(Intl.DateTimeFormat().resolvedOptions().timeZone ?? "");
  }, []);

  const pretty = (d: Date, opts: Intl.DateTimeFormatOptions) => d.toLocaleString("en-US", opts);
  const time = (h: number) => pretty(new Date(2026, 0, 5, h), { hour: "numeric", minute: "2-digit" });
  const when = days[day] && new Date(days[day].getFullYear(), days[day].getMonth(), days[day].getDate(), hour);
  const india = when && { text: pretty(when, { timeZone: "Asia/Kolkata", weekday: "long", hour: "numeric", minute: "2-digit" }), hour: +when.toLocaleString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", hour12: false }) % 24 };
  const late = !!india && india.hour < 7;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!when || !india) return;
    const subject = "Free 15-minute consultation";
    const body = ["Hi Manvik,", "", "I would like to book a free 15-minute call.", "", `Preferred time: ${pretty(when, { weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit" })} (${zone || "my local time"})`, `In India: ${india.text}`, `About: ${topic.trim() || "I will explain on the call"}`].join("\n");
    openMail(subject, body);
    setSent((s) => ({ subject, body, n: (s?.n ?? 0) + 1 }));
  };

  return (
    <form onSubmit={submit}>
      <div className="sv-two">
        <div className="sv-field">
          <label htmlFor={`${id}-day`}>Day</label>
          <select id={`${id}-day`} value={day} onChange={(e) => setDay(+e.target.value)}>
            {days.length ? days.map((d, i) => <option key={i} value={i}>{pretty(d, { weekday: "short", month: "short", day: "numeric" })}</option>) : <option value={0}>Next weekday</option>}
          </select>
        </div>
        <div className="sv-field">
          <label htmlFor={`${id}-hour`}>Time</label>
          <select id={`${id}-hour`} value={hour} onChange={(e) => setHour(+e.target.value)}>
            {HOURS.map((h) => (
              <option key={h} value={h}>
                {time(h)}
              </option>
            ))}
          </select>
        </div>
      </div>
      <p className="sv-small" role="status">
        {india ? `Shown in your local time${zone.includes("/") ? ` (${zone.split("/").pop()!.replace(/_/g, " ")})` : ""}. That is ${india.text} for me in India.${late ? " It is the middle of my night, so I may suggest a nearby time." : ""}` : "Pick a day and a time that suit you."}
      </p>
      <div className="sv-field">
        <label htmlFor={`${id}-topic`}>What is it about? (optional)</label>
        <input id={`${id}-topic`} value={topic} maxLength={200} onChange={(e) => setTopic(e.target.value)} autoComplete="off" />
      </div>
      <button type="submit" className="pill">
        Request this time by email
      </button>
      {sent && <Written key={sent.n} subject={sent.subject} body={sent.body} />}
    </form>
  );
}

type Errors = Partial<Record<keyof Quote, string>>;
const EMPTY: Quote = { name: "", email: "", company: "", service: "", budget: "", timeline: "", details: "" };
function validate(q: Quote): Errors {
  const e: Errors = {};
  if (!q.name.trim()) e.name = "Enter your name so I know who to reply to.";
  if (!q.email.trim()) e.email = "Enter your email address so I can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(q.email.trim())) e.email = "Enter an email address in the format you@example.com.";
  if (q.details.trim().length < 20) e.details = "Describe the project in a sentence or two (at least 20 characters).";
  return e;
}

function QuoteForm({ service, onService }: { service: string; onService: (id: string) => void }) {
  const id = useId();
  const [q, setQ] = useState<Quote>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"edit" | "sending" | "sent" | "failed">("edit");
  const [written, setWritten] = useState<{ subject: string; body: string; n: number } | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state === "sent") thanks.current?.focus();
  }, [state]);

  const full: Quote = { ...q, service: SERVICES.find((s) => s.id === service)?.name ?? "" };
  const set = (k: keyof Quote, v: string) => {
    const next = { ...q, [k]: v };
    setQ(next);
    // Once a field shows an error, clear it as soon as it is fixed.
    if (errors[k] && !validate(next)[k]) setErrors(({ [k]: _, ...rest }) => rest);
  };
  const leave = (k: keyof Quote) => {
    const problem = validate(q)[k];
    if (q[k].trim() && problem) setErrors((e) => ({ ...e, [k]: problem }));
  };

  const byEmail = () => {
    const subject = quoteSubject(full);
    const body = quoteBody(full);
    openMail(subject, body);
    setWritten((w) => ({ subject, body, n: (w?.n ?? 0) + 1 }));
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(q);
    setErrors(found);
    const first = (["name", "email", "details"] as const).find((k) => found[k]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (!formEndpoint) return byEmail();
    setState("sending");
    try {
      const trap = new FormData(e.currentTarget).get("_gotcha");
      const res = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...full, _subject: quoteSubject(full), _gotcha: trap }),
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
    } catch {
      setState("failed");
    }
  };

  const wrap = (k: keyof Quote, label: string, input: (a: object) => ReactNode, hint?: string) => (
    <div className="sv-field">
      <label htmlFor={`${id}-${k}`}>{label}</label>
      {hint && (
        <span className="sv-small" id={`${id}-${k}-h`}>
          {hint}
        </span>
      )}
      {input({ id: `${id}-${k}`, name: k, "aria-invalid": !!errors[k], "aria-describedby": [hint && `${id}-${k}-h`, errors[k] && `${id}-${k}-e`].filter(Boolean).join(" ") || undefined })}
      {errors[k] && (
        <p className="sv-error" id={`${id}-${k}-e`}>
          <span role="img" aria-label="Error">
            !
          </span>{" "}
          {errors[k]}
        </p>
      )}
    </div>
  );

  if (state === "sent")
    return (
      <div className="sv-written" ref={thanks} tabIndex={-1} role="group" aria-label="Enquiry sent">
        <p>
          <strong>Thank you, {q.name.trim()}. Your enquiry has been sent.</strong>
        </p>
        <p>I will reply to {q.email.trim()}. If you would rather talk it through, book the free call.</p>
      </div>
    );

  return (
    <form ref={form} onSubmit={submit} noValidate>
      <div className="sv-two">
        {wrap("name", "Your name", (a) => <input {...a} required autoComplete="name" maxLength={100} value={q.name} onChange={(e) => set("name", e.target.value)} onBlur={() => leave("name")} />)}
        {wrap("email", "Email", (a) => <input {...a} required type="email" autoComplete="email" maxLength={200} value={q.email} onChange={(e) => set("email", e.target.value)} onBlur={() => leave("email")} />)}
      </div>
      <div className="sv-two">
        {wrap("service", "Service", (a) => (
          <select {...a} value={service} onChange={(e) => onService(e.target.value)}>
            <option value="">Not sure yet</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        ))}
        {wrap("company", "Company (optional)", (a) => <input {...a} autoComplete="organization" maxLength={100} value={q.company} onChange={(e) => set("company", e.target.value)} />)}
      </div>
      <fieldset className="sv-budget">
        <legend>Budget in USD</legend>
        {BUDGETS.map((b) => (
          <label key={b}>
            <input type="radio" name="budget" value={b} checked={q.budget === b} onChange={() => set("budget", b)} />
            <span>{b}</span>
          </label>
        ))}
      </fieldset>
      {wrap("timeline", "When do you need it?", (a) => (
        <select {...a} value={q.timeline} onChange={(e) => set("timeline", e.target.value)}>
          <option value="">Choose one</option>
          {TIMELINES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      ))}
      {wrap(
        "details",
        "What do you want built or fixed?",
        (a) => <textarea {...a} required rows={5} maxLength={formEndpoint ? 1500 : 1000 /* some email apps drop very long links */} value={q.details} onChange={(e) => set("details", e.target.value)} onBlur={() => leave("details")} />,
        "What happens today, what should happen instead, and which tools are involved.",
      )}
      <input className="sv-trap" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="pill" disabled={state === "sending"}>
        {!formEndpoint ? "Write the email for me" : state === "sending" ? "Sending" : "Send enquiry"}
      </button>
      {!formEndpoint && <p className="sv-small">This opens Gmail, or your email app on a phone, with everything filled in. You can read it before you send it.</p>}
      {state === "failed" && (
        <div className="sv-written" role="alert">
          <p>
            <strong>The enquiry was not sent. Everything you typed is still here.</strong>
          </p>
          <p>Try again, or send it as an email instead.</p>
          <button type="button" className="sv-btn" onClick={byEmail}>
            Send it by email
          </button>
        </div>
      )}
      {written && <Written key={written.n} subject={written.subject} body={written.body} />}
    </form>
  );
}

export function Contact({ service, onService, title = "Tell me what eats your week" }: { service: string; onService: (id: string) => void; title?: string }) {
  return (
    <section className="s sv-contact" id="contact" data-theme="gold" aria-labelledby="contact-h">
      <h2 id="contact-h" className="sv-big">
        {title}
      </h2>
      <div className="sv-ways">
        <div id="book">
          <h3>Book a free 15-minute consultation</h3>
          <p>No preparation needed. You leave knowing whether it can be built and roughly what it costs, even if you never hire me.</p>
          {calendlyUrl ? <CalendlyBox url={calendlyUrl} /> : <CallRequest />}
          <p className="sv-direct">
            Prefer to write? <a href={`mailto:${P.email}`}>{P.email}</a>
          </p>
        </div>
        <div id="quote">
          <h3>Request a quotation</h3>
          <QuoteForm service={service} onService={onService} />
        </div>
      </div>
    </section>
  );
}
