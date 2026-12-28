import { addDays, hhmm, iso, mins, slotsFor, type Hours } from "../shared/util.ts";
import { site, type Dish } from "./config.ts";

export const HEAT = ["Mild", "Medium", "Hot"];
/** Key is "dish id|heat". Heat is empty when the dish has no choice. */
export type Cart = Record<string, number>;
export const dishOf = (key: string) => site.dishes.find((d) => d.id === key.split("|")[0]) as Dish | undefined;
/** Drops dishes that have since left the menu, so an old saved cart cannot break the page. */
export const lines = (cart: Cart) =>
  Object.entries(cart).flatMap(([key, qty]) => {
    const dish = dishOf(key);
    return dish && qty > 0 ? [{ key, dish, qty, heat: key.split("|")[1] ?? "", sum: dish.price * qty }] : [];
  });

export function bill(cart: Cart, how: "delivery" | "pickup") {
  const list = lines(cart);
  const o = site.order;
  const food = list.reduce((s, l) => s + l.sum, 0);
  const packing = food ? o.packing : 0;
  const delivery = how === "pickup" || !food || food >= o.freeDeliveryOver ? 0 : o.delivery;
  const gst = Math.round((food + packing) * o.gst);
  return { count: list.reduce((s, l) => s + l.qty, 0), food, packing, delivery, gst, total: food + packing + delivery + gst, short: how === "delivery" ? Math.max(0, o.deliveryMinimum - food) : 0, toFree: how === "delivery" ? Math.max(0, o.freeDeliveryOver - food) : 0 };
}

export interface Filters {
  q: string;
  diet: "all" | "veg" | "nonveg";
  jain: boolean;
  glutenFree: boolean;
  mild: boolean;
}
export const noFilters: Filters = { q: "", diet: "all", jain: false, glutenFree: false, mild: false };
export function search(f: Filters) {
  const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
  return (site.dishes as readonly Dish[]).filter((d) => {
    const text = `${d.name} ${d.hindi ?? ""} ${d.line} ${d.more} ${site.cats.find((c) => c.id === d.cat)?.name}`.toLowerCase();
    return words.every((w) => text.includes(w)) && (f.diet === "all" || d.diet === f.diet) && (!f.jain || !!d.jain) && (!f.glutenFree || !!d.glutenFree) && (!f.mild || d.heat < 2);
  });
}

/** Times an order can be ready: "now" if the kitchen is open, then every half hour today and tomorrow. */
export function orderTimes(now: Date, wait: number) {
  const out: { value: string; day: string; time: string }[] = [];
  const at = now.getHours() * 60 + now.getMinutes();
  for (const i of [0, 1, 2]) {
    const d = addDays(now, i);
    for (const [a, b] of (site.hours as Hours)[d.getDay()] ?? []) {
      if (i === 0 && at >= mins(a) && at <= mins(b) - 30) out.push({ value: "now", day: "Today", time: `As soon as possible, about ${wait} minutes` });
      for (let m = mins(a) + 30; m <= mins(b); m += 30) if (i > 0 || m > at + wait) out.push({ value: `${iso(d)} ${hhmm(m)}`, day: i === 0 ? "Today" : i === 1 ? "Tomorrow" : d.toLocaleDateString("en-IN", { weekday: "long" }), time: hhmm(m) });
    }
  }
  return out;
}
/** Bigger groups have fewer free tables, so the key includes the table size. */
export const tableSlots = (date: string, guests: number, area: string, now: Date) => slotsFor(site.hours as Hours, date, area + Math.ceil(guests / 2), now, { every: 30, length: 90, notice: 45, demo: site.demo });
