import { addDays, iso, mins } from "../shared/util.ts";
import { site, type Coach, type GymClass, type Plan } from "./config.ts";

export const classOf = (id: string) => site.classes.find((c) => c.id === id) as GymClass;
export const coachOf = (id: string) => site.coaches.find((c) => c.id === id) as Coach;
export const WEEK = [1, 2, 3, 4, 5, 6, 0];

export function price(plan: Plan, termId: string) {
  const term = site.terms.find((t) => t.id === termId)!;
  // Discounted prices are rounded to end in 9. The full price is used exactly as written.
  const perMonth = term.off ? Math.round((plan.monthly * (1 - term.off)) / 10) * 10 - 1 : plan.monthly;
  const joining = site.joining.freeOn === termId ? 0 : site.joining.fee;
  return { perMonth, total: perMonth * term.months, saved: (plan.monthly - perMonth) * term.months, joining, today: perMonth * term.months + joining };
}

export interface Session {
  key: string;
  date: string;
  time: string;
  cls: GymClass;
  left: number;
}
/** Classes for the coming seven days. In a demo the places left are made up, but stay the same for a given class and day. */
export function sessions(now: Date, booked: string[] = []): Session[] {
  return Array.from({ length: 7 }, (_, i) => addDays(now, i)).flatMap((d, i) =>
    site.timetable
      .filter(([day, time]) => day === d.getDay() && (i > 0 || mins(time) > now.getHours() * 60 + now.getMinutes() + 30))
      .map(([, time, id]) => {
        const cls = classOf(id);
        const key = `${iso(d)} ${time} ${id}`;
        const seed = [...key].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7);
        return { key, date: iso(d), time, cls, left: Math.max(0, (site.demo ? (seed % (cls.places + 2)) - 1 : cls.places) - (booked.includes(key) ? 1 : 0)) };
      }),
  );
}

export function bmi(cm: number, kg: number) {
  const value = kg / (cm / 100) ** 2;
  const band = site.bmi.bands.find((b) => +value.toFixed(1) < b.upTo)!;
  return { value: +value.toFixed(1), band, healthy: [Math.ceil(18.5 * (cm / 100) ** 2), Math.floor(22.9 * (cm / 100) ** 2)] as const };
}
