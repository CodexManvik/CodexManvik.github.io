// Prices, slots, bills and filters behind /services/india/ and the demo sites.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { CALC, DEMOS, demoPrice, enquiry, estimate, preset, SERVICES, wa, type Selection } from "../src/data/india.ts";
import { site as dental } from "../src/sites/dental/config.ts";
import { site as gym } from "../src/sites/gym/config.ts";
import { bmi, classOf, coachOf, price, sessions } from "../src/sites/gym/logic.ts";
import { site as food } from "../src/sites/restaurant/config.ts";
import { bill, lines, noFilters, orderTimes, search, tableSlots } from "../src/sites/restaurant/logic.ts";
import { calendarFile, mobile, openState, slotsFor, type Hours } from "../src/sites/shared/util.ts";

const none: Selection = { business: "other", site: "none", pages: 0, features: [], automations: [], care: false };

test("the agreed starting prices", () => {
  assert.deepEqual(SERVICES.map((s) => s.price), [4999, 9999, 14999, 7999, 14999, 9999, 14999, 1999]);
});
test("the estimate adds up, and extra pages count only past the included ones", () => {
  const five = estimate({ ...none, site: "business", pages: 5 });
  assert.equal(five.low, 9999);
  assert.equal(estimate({ ...none, site: "business", pages: 2 }).low, 9999);
  const more = estimate({ ...none, site: "business", pages: 8, features: ["booking", "payments"], automations: ["whatsapp"] });
  assert.equal(more.low, 9999 + 3 * CALC.extraPage + 6000 + 5000 + 7999);
  assert.equal(more.low, more.lines.reduce((t, l) => t + l.price, 0));
  assert.ok(more.high > more.low && five.high > five.low);
});
test("features alone have no price, and maintenance is monthly", () => {
  assert.equal(estimate({ ...none, features: ["booking"] }).low, 0);
  const e = estimate({ ...none, site: "portfolio", pages: 1, care: true });
  assert.deepEqual([e.low, e.monthly], [4999, 1999]);
});
test("maintenance alone is a complete enquiry", () => {
  const only = { ...none, care: true };
  assert.deepEqual([estimate(only).low, estimate(only).monthly], [0, 1999]);
  assert.match(enquiry(only), /Maintenance: yes, ₹1,999 a month/);
  assert.doesNotMatch(enquiry(only), /not picked/);
});
test("the WhatsApp link carries every choice and survives encoding", () => {
  const text = enquiry({ ...preset("restaurant"), care: true }, "restaurant");
  for (const part of ["Restaurant or café", "Saffron & Smoke", "Business website, 5 pages", "Online booking", "cart", "₹23,999", "Maintenance"]) assert.ok(text.includes(part), part);
  const url = new URL(wa(text));
  assert.equal(url.pathname, "/918800287735");
  assert.equal(url.searchParams.get("text"), text);
});
test("each demo has a preset, a price and its pictures", () => {
  for (const d of DEMOS) {
    assert.ok(demoPrice(d.id) >= 9999);
    for (const f of ["", "-s"]) assert.ok(existsSync(`public/services/india/${d.id}${f}.webp`));
    for (const k of ["d", "p"]) for (const n of [1, 2, 3]) assert.ok(existsSync(`public/services/india/play-${d.id}-${k}${n}.webp`));
  }
});

const monday = new Date(2027, 0, 4, 11, 10);
test("slots: none in the past, none on closed days, none too soon, none after closing", () => {
  const hours: Hours = [null, [["10:00", "13:00"]], null, null, null, null, null];
  const o = { every: 30, length: 60, notice: 60, demo: false };
  assert.deepEqual(slotsFor(hours, "2027-01-03", "x", monday, o), []);
  assert.deepEqual(slotsFor(hours, "2027-01-05", "x", monday, o), []);
  assert.deepEqual(slotsFor(hours, "2027-01-04", "x", monday, o).map((s) => [s.time, s.free]), [["10:00", false], ["10:30", false], ["11:00", false], ["11:30", false], ["12:00", false]]);
  assert.ok(slotsFor(hours, "2027-01-11", "x", monday, o).every((s) => s.free), "a live site invents no bookings");
  assert.equal(slotsFor(hours, "2027-01-11", "x", monday, { ...o, taken: ["10:30"] }).find((s) => s.time === "10:30")?.free, false);
});
test("opening state across the week", () => {
  const hours: Hours = [null, [["10:00", "13:00"]], [["09:00", "12:00"]], null, null, null, null];
  assert.ok(openState(hours, monday).open);
  assert.match(openState(hours, new Date(2027, 0, 4, 13, 0)).text, /tomorrow at 9:00/);
  assert.match(openState(hours, new Date(2027, 0, 5, 20, 0)).text, /Monday/);
});
test("Indian mobile numbers", () => {
  for (const ok of ["9876543210", "+91 98765 43210", "098765-43210"]) assert.equal(mobile(ok), "9876543210");
  for (const bad of ["12345", "5876543210", "98765432101", ""]) assert.equal(mobile(bad), null);
});
test("a calendar file that ends after midnight rolls to the next day", () => {
  assert.match(calendarFile({ id: "a", title: "A, b", date: "2027-01-31", time: "23:30", minutes: 90, place: "x" }), /DTEND:20270201T010000[\s\S]*SUMMARY:A\\, b/);
});

test("gym: longer terms cost less a month, and annual waives joining", () => {
  for (const p of gym.plans) {
    const [m, q, a] = ["monthly", "quarterly", "annual"].map((t) => price(p as never, t));
    assert.ok(m.perMonth > q.perMonth && q.perMonth > a.perMonth);
    assert.deepEqual([m.saved, a.joining, m.joining], [0, 0, gym.joining.fee]);
    assert.equal(a.total, a.perMonth * 12);
  }
});
test("gym: the timetable only names real classes and coaches, and booking takes a place", () => {
  for (const [, , id] of gym.timetable) assert.ok(coachOf(classOf(id).coach));
  const week = sessions(monday);
  const s = week.find((x) => x.left > 1)!;
  assert.equal(sessions(monday, [s.key]).find((x) => x.key === s.key)!.left, s.left - 1);
  assert.ok(week.every((x) => x.left >= 0 && x.left <= x.cls.places));
});
test("BMI", () => {
  assert.equal(bmi(170, 65).value, 22.5);
  assert.deepEqual(bmi(170, 65).healthy, [54, 66]);
  for (const kg of [30, 53, 66, 72, 90, 200]) assert.ok(bmi(170, kg).band);
});

test("dental: every treatment has a dentist, and every dentist works on an open day", () => {
  const ids = dental.doctors.map((d) => d.id as string);
  for (const t of dental.treatments) assert.ok(t.doctors.length && t.doctors.every((d) => ids.includes(d)));
  for (const d of dental.doctors) assert.ok(d.days.some((n) => dental.hours[n]));
});

const dish = food.dishes[0];
test("restaurant: bill", () => {
  assert.equal(bill({}, "delivery").total, 0);
  const b = bill({ [dish.id + "|"]: 2 }, "delivery");
  assert.equal(b.food, dish.price * 2);
  assert.equal(b.total, b.food + b.packing + b.delivery + b.gst);
  assert.equal(b.gst, Math.round((b.food + b.packing) * food.order.gst));
  const big = bill({ [dish.id + "|"]: 20 }, "delivery");
  assert.deepEqual([big.delivery, big.short, big.toFree], [0, 0, 0]);
  assert.equal(bill({ [dish.id + "|"]: 1 }, "pickup").delivery, 0);
  assert.deepEqual(lines({ "gone|": 3, [dish.id + "|"]: 0 }), []);
});
test("restaurant: filters", () => {
  assert.equal(search(noFilters).length, food.dishes.length);
  assert.ok(search({ ...noFilters, diet: "veg" }).every((d) => d.diet === "veg"));
  assert.ok(search({ ...noFilters, jain: true }).every((d) => d.jain && d.diet === "veg"));
  assert.ok(search({ ...noFilters, q: "PANEER" }).length > 0);
  assert.equal(search({ ...noFilters, q: "sushi" }).length, 0);
});
test("restaurant: order times and tables are in the future and inside opening hours", () => {
  assert.ok(orderTimes(new Date(2027, 0, 5, 13, 0), 45).some((t) => t.value === "now"));
  for (const h of [0, 9, 13, 18, 23]) {
    const now = new Date(2027, 0, 5, h, 0);
    const times = orderTimes(now, 45);
    assert.ok(times.length);
    for (const t of times) if (t.value !== "now") assert.ok(new Date(t.value.replace(" ", "T")) > now);
  }
  assert.deepEqual(tableSlots("2027-01-04", 2, "x", monday), [], "closed on Monday");
});
test("every image a config names exists", () => {
  for (const [id, s] of Object.entries({ dental, gym, restaurant: food })) for (const [src] of JSON.stringify(s).matchAll(/img\/[\w-]+\.webp/g)) assert.ok(existsSync(`public/demos/${id}/${src}`), `${id} ${src}`);
});
