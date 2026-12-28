import { useEffect, useState, type FormEvent } from "react";
import { Field, StepHeading, useForm, useSend } from "../shared/ui";
import { checks, inr, pretty, reference } from "../shared/util";
import { Bill, HowPick, type How } from "./App";
import { site } from "./config";
import { bill, lines, orderTimes, type Cart } from "./logic";

interface Props {
  now: Date | null;
  cart: Cart;
  how: How;
  setHow: (h: How) => void;
  onBack: () => void;
  onPlaced: () => void;
  onClose: () => void;
}
interface Placed {
  ref: string;
  cart: Cart;
  how: How;
  when: string;
  pay: string;
}

export function Checkout({ now, cart, how, setHow, onBack, onPlaced, onClose }: Props) {
  const o = site.order;
  const wait = how === "delivery" ? o.deliverIn : o.readyIn;
  const times = now ? orderTimes(now, wait) : [];
  const days = [...new Set(times.map((t) => t.day))];
  const [when, setWhen] = useState("");
  const chosen = times.find((t) => t.value === when) ?? times[0];
  const [pay, setPay] = useState<string>(o.payments[0]);
  const [placed, setPlaced] = useState<Placed | null>(null);
  const form = useForm(
    { name: "", phone: "", address: "", pin: "", note: "" },
    {
      name: checks.name,
      phone: checks.phone,
      address: (v) => (how === "pickup" || v.trim().length > 7 ? "" : "Enter your flat, street and area."),
      pin: (v) => (how === "pickup" ? "" : !/^\d{6}$/.test(v.trim()) ? "Enter a 6-digit PIN code." : (o.pincodes as readonly string[]).includes(v.trim()) ? "" : `We do not deliver to ${v.trim()} yet. Switch to pickup, or try 110030.`),
    },
  );
  const b = bill(cart, how);
  const { send, busy } = useSend(site);
  const say = (t: (typeof times)[number]) => (t.value === "now" ? t.time : `${t.day}, ${pretty(t.time)}`);

  if (placed) return <Status order={placed} onClose={onClose} />;
  if (!b.count || b.short)
    return (
      <div className="drawer-in">
        <h2>Your order is too small to deliver</h2>
        <p>Delivery starts at {inr(o.deliveryMinimum)}. Add something, or switch to pickup.</p>
        <button type="button" className="btn dark" onClick={onBack}>
          Back to my order
        </button>
      </div>
    );
  return (
    <form
      className="drawer-in"
      noValidate
      onSubmit={async (e: FormEvent) => {
        e.preventDefault();
        if (!chosen || !form.check()) return;
        const ref = reference("SS", chosen.value + b.total + form.values.phone);
        const items = lines(cart).map((l) => ({ dish: l.dish.name, heat: l.heat, qty: l.qty, sum: l.sum }));
        if (!(await send("order", { ref, how, when: say(chosen), pay, items, total: b.total, ...form.values }))) return;
        setPlaced({ ref, cart, how, when: say(chosen), pay });
        onPlaced();
      }}
    >
      <button type="button" className="link" onClick={onBack}>
        Back to my order
      </button>
      <StepHeading step="checkout">Checkout</StepHeading>
      <HowPick how={how} setHow={setHow} />
      <div className="field">
        <label htmlFor="when">{how === "delivery" ? "Deliver" : "Ready to collect"}</label>
        <select id="when" value={chosen?.value ?? ""} onChange={(e) => setWhen(e.target.value)}>
          {days.map((d) => (
            <optgroup key={d} label={d}>
              {times
                .filter((t) => t.day === d)
                .map((t) => (
                  <option key={t.value} value={t.value}>
                    {say(t)}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      </div>
      <Field label="Name" bind={form.bind("name")} error={form.errors.name} autoComplete="name" enterKeyHint="next" />
      <Field label="Mobile number" bind={form.bind("phone")} error={form.errors.phone} type="tel" inputMode="tel" autoComplete="tel" enterKeyHint="next" />
      {how === "delivery" ? (
        <>
          <Field label="Address" bind={form.bind("address")} error={form.errors.address} area />
          <Field label="PIN code" hint={`We deliver to ${o.pincodes.join(", ")}.`} bind={form.bind("pin")} error={form.errors.pin} inputMode="numeric" autoComplete="postal-code" maxLength={6} />
        </>
      ) : (
        <p className="tip">Collect from {site.contact.address.join(", ")}.</p>
      )}
      <Field label="Note for the kitchen (optional)" bind={form.bind("note")} area />
      <fieldset className="opts stack">
        <legend>Pay with</legend>
        {o.payments.map((p) => (
          <label key={p}>
            <input type="radio" name="pay" checked={pay === p} onChange={() => setPay(p)} />
            <span>{how === "pickup" ? p.replace("at the door", "at the counter") : p}</span>
          </label>
        ))}
      </fieldset>
      <Bill cart={cart} how={how} />
      <button type="submit" className="btn wide" disabled={busy}>
        Place order, {inr(b.total)}
      </button>
      {site.demo && <p className="small">Simulated checkout. Use made-up details. Nothing is sent, charged or cooked.</p>}
    </form>
  );
}

/** Walks through the stages of an order on a timer, to show what tracking would look like. */
function Status({ order, onClose }: { order: Placed; onClose: () => void }) {
  const [stage, setStage] = useState(0);
  const stages = ["Order received", "On the fire", order.how === "delivery" ? "On its way" : "Ready at the counter"];
  useEffect(() => {
    if (!site.demo) return; // A live site stays on "received" until real updates are connected.
    const t = setInterval(() => setStage((s) => Math.min(2, s + 1)), 3500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="drawer-in placed">
      <StepHeading step="placed">Thank you. The coals are lit.</StepHeading>
      <p>
        {order.when}. Reference <b>{order.ref}</b>.
      </p>
      <ol className="stages" aria-label="Order progress">
        {stages.map((s, i) => (
          <li key={s} className={i <= stage ? "on" : ""} aria-current={i === stage ? "step" : undefined}>
            {s}
          </li>
        ))}
      </ol>
      <p className="vh" role="status">
        {stages[stage]}
      </p>
      <ul className="cart">
        {lines(order.cart).map((l) => (
          <li key={l.key}>
            <span>
              {l.qty} x {l.dish.name}
              {l.heat && <small>{l.heat}</small>}
            </span>
            <span className="cart-sum">{inr(l.sum)}</span>
          </li>
        ))}
      </ul>
      <Bill cart={order.cart} how={order.how} />
      <p>Pay with: {order.how === "pickup" ? order.pay.replace("at the door", "at the counter") : order.pay}</p>
      <button type="button" className="btn wide" onClick={onClose}>
        Back to the restaurant
      </button>
      {site.demo && <p className="small">Simulated order, sped up so you can see each stage. Nothing was sent or charged.</p>}
    </div>
  );
}
