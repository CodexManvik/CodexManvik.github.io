/** Shared by the three demo sites: money, dates, opening hours, slots and saved state. No React, no network. */

export const inr = (n: number) => (n < 0 ? "-" : "") + "₹" + Math.abs(Math.round(n)).toLocaleString("en-IN");

export interface Img {
  src: string;
  alt: string;
  /** Pixel size of the file, so the page keeps the right space while it loads. */
  w: number;
  h: number;
  /** Optional smaller file for phones. */
  small?: string;
  /** CSS object-position, when a crop needs steering. */
  pos?: string;
}
/** img/<name>.webp plus img/<name>-s.webp. For a single file, write { src, alt, w, h } instead. */
export const photo = (name: string, alt: string, w: number, h: number, pos?: string): Img => ({ src: `img/${name}.webp`, small: `img/${name}-s.webp`, alt, w, h, pos });

/** Index 0 is Sunday. null means closed. Several sittings are allowed: [["12:00","15:30"],["19:00","23:00"]]. */
export type Hours = (([string, string][]) | null)[];
export const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const mins = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3);
export const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
export const pretty = (t: string) => {
  const h = +t.slice(0, 2);
  return `${h % 12 || 12}:${t.slice(3)}\u00a0${h < 12 ? "am" : "pm"}`;
};

export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const fromIso = (s: string) => new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10));
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const nextDays = (from: Date, n: number) => Array.from({ length: n }, (_, i) => addDays(from, i));
export const dayName = (d: Date, long = false) => d.toLocaleDateString("en-IN", { weekday: long ? "long" : "short" });
export const longDate = (s: string) => fromIso(s).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

export const hoursText = (h: Hours[number]) => (h ? h.map(([a, b]) => `${pretty(a)} to ${pretty(b)}`).join(", ") : "Closed");
/** Monday first, with neighbouring days that share the same hours joined into one row. */
export function groupHours(hours: Hours) {
  const rows: { from: number; to: number; text: string; days: number[] }[] = [];
  for (const d of [1, 2, 3, 4, 5, 6, 0]) {
    const text = hoursText(hours[d]);
    const last = rows.at(-1);
    if (last && last.text === text) {
      last.to = d;
      last.days.push(d);
    } else rows.push({ from: d, to: d, text, days: [d] });
  }
  return rows.map((r) => ({ label: r.from === r.to ? DAYS[r.from] : `${DAYS[r.from]} to ${DAYS[r.to]}`, text: r.text, days: r.days }));
}
export function openState(hours: Hours, now: Date) {
  const m = now.getHours() * 60 + now.getMinutes();
  for (const [a, b] of hours[now.getDay()] ?? []) {
    if (m >= mins(a) && m < mins(b)) return { open: true, text: `Open now, until ${pretty(b)}` };
    if (m < mins(a)) return { open: false, text: `Opens today at ${pretty(a)}` };
  }
  for (let i = 1; i < 8; i++) {
    const next = hours[(now.getDay() + i) % 7];
    if (next) return { open: false, text: `Closed now, opens ${i === 1 ? "tomorrow" : DAYS[(now.getDay() + i) % 7]} at ${pretty(next[0][0])}` };
  }
  return { open: false, text: "Closed" };
}

const hash = (s: string) => [...s].reduce((h, c) => ((h << 5) - h + c.charCodeAt(0)) | 0, 7) >>> 0;
export interface Slot {
  time: string;
  free: boolean;
}
/**
 * Slots for one day. A demo has no real diary, so about a quarter are marked taken, always the same ones for a given day.
 * On a live site every slot inside opening hours is offered, unless `taken` lists it: load those from the real diary.
 * docs/TEMPLATES.md, "Connect a backend", shows how.
 */
export function slotsFor(hours: Hours, date: string, key: string, now: Date, opts: { every: number; length: number; notice: number; demo: boolean; taken?: string[] }): Slot[] {
  const out: Slot[] = [];
  const today = iso(now);
  if (date < today) return out;
  for (const [a, b] of hours[fromIso(date).getDay()] ?? [])
    for (let m = mins(a); m + opts.length <= mins(b); m += opts.every) {
      const time = hhmm(m);
      const tooSoon = date === today && m < now.getHours() * 60 + now.getMinutes() + opts.notice;
      out.push({ time, free: !tooSoon && !(opts.demo && hash(date + time + key) % 4 === 0) && !opts.taken?.includes(time) });
    }
  return out;
}

export const reference = (prefix: string, seed: string) => `${prefix}-${(hash(seed) % 46656).toString(36).toUpperCase().padStart(3, "0")}${(hash(seed + "x") % 1296).toString(36).toUpperCase().padStart(2, "0")}`;

/** Indian mobile number, with or without +91 or a leading 0. Returns the ten digits or null. */
export const mobile = (s: string) => /^(?:\+?91|0)?([6-9]\d{9})$/.exec(s.replace(/[\s()-]/g, ""))?.[1] ?? null;

export const checks = {
  name: (v: string) => (v.trim().length > 1 ? "" : "Enter a name, so the booking has one."),
  phone: (v: string) => (mobile(v) ? "" : "Enter a 10-digit mobile number, such as 98765\u00a043210."),
};

/** A calendar file the visitor can open in Google Calendar, Outlook or Apple Calendar. Built in the browser. */
export function calendarFile(e: { title: string; date: string; time: string; minutes: number; place: string; note?: string; id: string }) {
  const at = (add: number) => {
    const m = mins(e.time) + add;
    const d = addDays(fromIso(e.date), Math.floor(m / 1440));
    return iso(d).replace(/-/g, "") + "T" + hhmm(m % 1440).replace(":", "") + "00";
  };
  const safe = (s: string) => s.replace(/[\\;,]/g, (c) => "\\" + c).replace(/\n/g, "\\n");
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//demo//EN", "BEGIN:VEVENT", `UID:${e.id}`, `DTSTAMP:${at(0)}`, `DTSTART:${at(0)}`, `DTEND:${at(e.minutes)}`, `SUMMARY:${safe(e.title)}`, `LOCATION:${safe(e.place)}`, `DESCRIPTION:${safe(e.note ?? "")}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}

export interface SiteMeta {
  title: string;
  description: string;
  /** Browser bar colour on phones. */
  themeColor: string;
  /** The live address, such as "https://example.in/". Used for search engines once `demo` is false. */
  url?: string;
}
/** What the build needs from each site's config file. */
export interface SiteBase {
  /** true: show the "fictional business" strip and keep the page out of search engines. Set to false for a real client. */
  demo: boolean;
  id: "dental" | "gym" | "restaurant";
  name: string;
  /** Where bookings and orders are posted as JSON. Only used when `demo` is false, and then it is required. */
  endpoint: string;
  contact: { phone: string } & Record<string, unknown>;
  meta: SiteMeta;
  colors: Record<string, string>;
}
export const themeCss = (c: SiteBase) => `:root{${Object.entries(c.colors).map(([k, v]) => `--${k}:${v}`).join(";")}}`;
