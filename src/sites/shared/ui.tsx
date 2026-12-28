import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import type { Img, SiteBase } from "./util";

export function Photo({ img, sizes = "100vw", first, className }: { img: Img; sizes?: string; first?: boolean; className?: string }) {
  const smallW = Math.round(Math.min(700, (1000 * img.w) / img.h, img.w));
  return (
    <img
      className={className}
      src={img.src}
      srcSet={img.small ? `${img.small} ${smallW}w, ${img.src} ${img.w}w` : undefined}
      sizes={img.small ? sizes : undefined}
      width={img.w}
      height={img.h}
      alt={img.alt}
      style={img.pos ? { objectPosition: img.pos } : undefined}
      {...(first ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      decoding="async"
    />
  );
}

/** Native modal dialog: the browser handles Esc, focus and the inert page behind it. Content exists only while it is open. */
export function Modal({ open, onClose, label, className = "", children }: { open: boolean; onClose: () => void; label: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  // A press that starts and ends outside closes it, so dragging to select text never does.
  const outside = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    return e.target === ref.current && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
  };
  const pressed = useRef(false);
  return (
    <dialog ref={ref} className={"modal " + className} aria-label={label} onClose={() => close.current()} onPointerDown={(e) => (pressed.current = outside(e))} onPointerUp={(e) => pressed.current && outside(e) && ref.current?.close()}>
      {open && children}
    </dialog>
  );
}

const ToastCtx = createContext<(text: string) => void>(() => {});
export const useToast = () => useContext(ToastCtx);
export function Toasts({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState({ text: "", n: 0 });
  const box = useRef<HTMLDivElement>(null);
  const say = useCallback((text: string) => setToast((t) => ({ text, n: t.n + 1 })), []);
  useEffect(() => {
    if (!toast.text) return;
    // A popover sits above an open dialog, which a normal element cannot.
    const el = box.current;
    try {
      if (el?.matches(":popover-open")) el.hidePopover();
      el?.showPopover();
    } catch {
      /* older browser: it stays a normal fixed element */
    }
    const t = setTimeout(() => setToast((x) => ({ ...x, text: "" })), 3600);
    return () => clearTimeout(t);
  }, [toast.n, toast.text]);
  return (
    <ToastCtx.Provider value={say}>
      {children}
      <div ref={box} className={"toast" + (toast.text ? " on" : "")} popover="manual" role="status">
        {toast.text}
      </div>
    </ToastCtx.Provider>
  );
}

/** Phone, map and social links. In a demo they explain themselves, because the numbers and pages do not exist. */
export function RealLink({ demo, href, does, children, ...rest }: { demo: boolean; href: string; does: string } & ComponentPropsWithoutRef<"a">) {
  const say = useToast();
  if (!demo)
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  return (
    <button type="button" className={"linkish " + (rest.className ?? "")} onClick={() => say(`This is a demo. On a live site this ${does}.`)}>
      {children}
    </button>
  );
}

/**
 * Hands a finished booking, order or enquiry to the business. A demo sends nothing.
 * A live site posts it to `endpoint` in the config, and only shows the confirmation if that worked.
 */
export function useSend(site: SiteBase) {
  const say = useToast();
  const [busy, setBusy] = useState(false);
  const send = async (kind: string, data: Record<string, unknown>) => {
    if (site.demo) return true;
    if (busy) return false;
    setBusy(true);
    try {
      const r = await fetch(site.endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ kind, ...data }) });
      if (!r.ok) throw new Error(String(r.status));
      return true;
    } catch {
      say(`That did not go through. Please try again, or call ${site.contact.phone}.`);
      return false;
    } finally {
      setBusy(false);
    }
  };
  return { send, busy };
}

/** /services/ sends visitors in India on to /services/india/, with this demo already chosen in the calculator. */
const hire = (id: string) => `/services/?demo=${id}#websites`;
export function DemoNote({ site, does }: { site: SiteBase; does: string }) {
  const [gone, setGone] = useState(false);
  if (!site.demo || gone) return null;
  const dismiss = () => {
    setGone(true);
    try {
      localStorage.setItem("demo-note", "off");
    } catch {
      /* private mode: it is hidden for this visit only */
    }
  };
  return (
    <aside className="demo-note" aria-label="About this demo">
      <p>
        <span>
          {site.name} is a fictional business. {does}
        </span>{" "}
        <a href={hire(site.id)}>Want a website like this?</a>
      </p>
      <button type="button" onClick={dismiss} aria-label="Hide this note">
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </button>
    </aside>
  );
}
export function MadeBy({ site }: { site: SiteBase }) {
  if (!site.demo) return null;
  return (
    <p className="made-by">
      Demo site by Manvik Talwar. The business, people and prices are made up. <a href={hire(site.id)}>Want a website like this?</a>{" "}
      <a href="/demos/credits.txt">Photo credits</a>
    </p>
  );
}

/** State kept in this browser only. The first render always uses `initial`, so it matches the prebuilt HTML. */
export function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {
      /* blocked or damaged storage: start fresh */
    }
    setReady(true);
  }, [key]);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* private mode: works until the tab closes */
    }
  }, [key, value, ready]);
  return [value, setValue, ready] as const;
}

/** The visitor's clock. null until the page is live, because the HTML was built on another day. */
export function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

type Rules = Record<string, (v: string) => string>;
/** Checks a field when the visitor leaves it, clears the message as they fix it, and goes to the first problem on submit. */
export function useForm<K extends string>(fields: Record<K, string>, rules: Partial<Record<K, (v: string) => string>>) {
  const id = useId();
  const [values, setValues] = useState(fields);
  const [errors, setErrors] = useState<Partial<Record<K, string>>>({});
  const run = (k: K, v: string) => (rules as Rules)[k]?.(v) ?? "";
  return {
    values,
    set: (k: K, v: string) => setValues((x) => ({ ...x, [k]: v })),
    errors,
    bind: (k: K) => ({
      id: `${id}-${k}`,
      name: k,
      value: values[k],
      required: !!rules[k],
      "aria-invalid": !!errors[k],
      onChange: (e: { target: { value: string } }) => {
        const v = e.target.value;
        setValues((x) => ({ ...x, [k]: v }));
        if (errors[k] && !run(k, v)) setErrors((x) => ({ ...x, [k]: "" }));
      },
      onBlur: () => values[k] && setErrors((x) => ({ ...x, [k]: run(k, values[k]) })),
    }),
    check: () => {
      const next = Object.fromEntries((Object.keys(fields) as K[]).map((k) => [k, run(k, values[k])])) as Record<K, string>;
      setErrors(next);
      const bad = (Object.keys(fields) as K[]).find((k) => next[k]);
      if (bad) document.getElementById(`${id}-${bad}`)?.focus();
      return !bad;
    },
  };
}
export function Field({ label, bind, error, hint, area, ...input }: { label: string; bind: ReturnType<ReturnType<typeof useForm<string>>["bind"]>; error?: string; hint?: string; area?: boolean } & Omit<ComponentPropsWithoutRef<"input">, "label">) {
  const { id } = bind;
  const by = hint ? `${id}-h` : undefined;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {hint && (
        <small id={by} className="hint">
          {hint}
        </small>
      )}
      {area ? <textarea {...bind} rows={3} maxLength={300} aria-describedby={by} /> : <input maxLength={80} {...input} {...bind} aria-describedby={by} />}
      <p className="field-error" role="alert">
        {error}
      </p>
    </div>
  );
}

/** Moves focus to a step's heading when the step changes, so keyboard and screen reader users follow along. */
export function StepHeading({ step, children, className }: { step: string | number; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.closest("dialog")?.scrollTo(0, 0);
  }, [step]);
  return (
    <h2 ref={ref} tabIndex={-1} className={className}>
      {children}
    </h2>
  );
}

export function download(name: string, text: string, type: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/** Adds data-in when an element scrolls into view. CSS decides what that means, and content is visible without it. */
/** True when the visitor has asked their device for less motion. */
export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useInView() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("reveal-on");
    const io = new IntersectionObserver((list) => list.forEach((e) => e.isIntersecting && (e.target.setAttribute("data-in", ""), io.unobserve(e.target))), { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}
