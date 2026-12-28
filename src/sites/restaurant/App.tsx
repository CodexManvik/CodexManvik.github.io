import "../shared/base.css";
import "./style.css";
import { useDeferredValue, useEffect, useState } from "react";
import { DemoNote, MadeBy, Modal, Photo, RealLink, Toasts, useNow, useStored, useToast } from "../shared/ui";
import { groupHours, inr, iso, longDate, openState, pretty, type Hours } from "../shared/util";
import { site, type Dish } from "./config";
import { HEAT, bill, dishOf, lines, noFilters, search, type Cart, type Filters } from "./logic";
import { Checkout } from "./Checkout";
import { Fire, toss } from "./Fire";
import { Reserve, type Table } from "./Reserve";

const NAV = [
  ["#menu", "Menu"],
  ["#reserve", "Reserve"],
  ["#house", "The house"],
  ["#visit", "Visit"],
];
const hours = site.hours as Hours;
export type How = "delivery" | "pickup";

export function Logo() {
  if (site.logo) return <img src={site.logo} alt={site.name} height={48} />;
  return (
    <span className="logo">
      <svg viewBox="8 6 24 28" aria-hidden="true">
        <g fill="none" stroke="var(--brass)" strokeWidth="2" strokeLinecap="round">
          <path d="M20 32C14 25 25 19 20 8" />
          <path d="M16 31C8 26 15 19 11 13" />
          <path d="M24 31C32 26 25 19 29 13" />
        </g>
      </svg>
      {site.name}
    </span>
  );
}

/** The square symbols used on Indian menus: green dot for vegetarian, brown triangle for non-vegetarian. */
export function Mark({ diet }: { diet: Dish["diet"] }) {
  const veg = diet === "veg";
  return (
    <svg className="mark" viewBox="0 0 20 20" width="18" height="18" role="img" aria-label={veg ? "Vegetarian" : "Non-vegetarian"}>
      <rect x="1.2" y="1.2" width="17.6" height="17.6" fill="#fff" stroke={veg ? "#0b7a34" : "#8a3b12"} strokeWidth="2.2" />
      {veg ? <circle cx="10" cy="10" r="4.6" fill="#0b7a34" /> : <path d="M10 4.8l5.4 9.6H4.6z" fill="#8a3b12" />}
    </svg>
  );
}

export function App() {
  const now = useNow();
  const [cart, setCart] = useStored<Cart>("saffron-cart", {});
  const [how, setHow] = useStored<How>("saffron-how", "delivery");
  const [table, setTable] = useStored<Table | null>("saffron-table", null);
  const [dish, setDish] = useState<Dish | null>(null);
  const [panel, setPanel] = useState<"" | "cart" | "checkout" | "menu">("");
  const b = bill(cart, how);
  const add = (key: string, n: number) =>
    setCart((c) => {
      const next = { ...c, [key]: Math.min(20, Math.max(0, (c[key] ?? 0) + n)) };
      if (!next[key]) delete next[key];
      return next;
    });
  const live = table && now && table.date >= iso(now) ? table : null;

  return (
    <Toasts>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <DemoNote site={site} does="Orders and reservations are simulated." />
      <header className="head">
        <nav aria-label="Main">
          {NAV.map(([h, t]) => (
            <a key={h} href={h}>
              {t}
            </a>
          ))}
        </nav>
        <button type="button" className="head-menu" onClick={() => setPanel("menu")} aria-haspopup="dialog">
          Menu
        </button>
        <a href="#top" className="head-logo" aria-label={`${site.name}, top of page`}>
          <Logo />
        </a>
        <button type="button" className="head-cart" onClick={() => setPanel("cart")} aria-haspopup="dialog">
          Your order{b.count > 0 && <b> ({b.count})</b>}
        </button>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-img">
            <Photo img={site.hero.image} first sizes="(max-width: 800px) 100vw, 60vw" />
            <Fire />
          </div>
          <h1 aria-label={site.name}>
            {site.hero.title.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </h1>
          <div className="hero-text">
            <p lang="hi">{site.hero.hindi}</p>
            <p>{site.hero.text}</p>
            <p className="hero-go">
              <a className="btn" href="#menu">
                Order for home
              </a>
              <a className="btn ghost" href="#reserve">
                Reserve a table
              </a>
            </p>
            <p className="hero-open">{now ? openState(hours, now).text : "Lunch and dinner, closed on Mondays"}</p>
          </div>
        </section>

        <Signatures onOpen={setDish} />
        <Menu cart={cart} add={add} onOpen={setDish} how={how} setHow={setHow} onCheckout={() => setPanel("checkout")} />
        <Reserve now={now} table={live} setTable={setTable} />

        <section className="house" id="house">
          <h2>The house</h2>
          <ul>
            {site.gallery.map((g) => (
              <li key={g.src}>
                <Photo img={g} sizes="(max-width: 800px) 80vw, 45vw" />
              </li>
            ))}
          </ul>
        </section>

        <section className="visit" id="visit">
          <h2>Come hungry</h2>
          <div>
            <h3>Hours</h3>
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
            <h3>Address</h3>
            <address>
              {site.contact.address.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
            <p>{site.contact.note}</p>
            <p className="visit-links">
              <RealLink demo={site.demo} href={site.contact.mapUrl} does="opens directions in Google Maps">
                Directions
              </RealLink>
              <RealLink demo={site.demo} href={`tel:${site.contact.phone.replace(/\s/g, "")}`} does="calls the restaurant">
                {site.contact.phone}
              </RealLink>
              <RealLink demo={site.demo} href={`https://wa.me/${site.contact.whatsapp}`} does="opens a WhatsApp chat with the restaurant">
                WhatsApp
              </RealLink>
            </p>
          </div>
        </section>
      </main>

      <footer className="foot">
        <Logo />
        <p className="foot-links">
          {site.social.map((s) => (
            <RealLink key={s.name} demo={site.demo} href={s.url} does={`opens the restaurant's ${s.name} page`}>
              {s.name}
            </RealLink>
          ))}
          <RealLink demo={site.demo} href={`mailto:${site.contact.email}`} does="opens an email to the restaurant">
            {site.contact.email}
          </RealLink>
        </p>
        <MadeBy site={site} />
      </footer>

      <div className="stick">
        {b.count ? (
          <button type="button" className="stick-cart" onClick={() => setPanel("cart")}>
            <span>
              {b.count} {b.count === 1 ? "item" : "items"}, {inr(b.food)}
            </span>
            <span>View order</span>
          </button>
        ) : (
          <>
            <a href="#menu">Order for home</a>
            <a href="#reserve">Reserve a table</a>
          </>
        )}
      </div>

      <DishDetail dish={dish} onClose={() => setDish(null)} add={add} />
      <Modal open={panel === "menu"} onClose={() => setPanel("")} label="Navigation" className="nav-sheet">
        <button type="button" className="close" onClick={() => setPanel("")}>
          Close
        </button>
        <nav aria-label="Main, mobile">
          {NAV.map(([h, t]) => (
            <a key={h} href={h} onClick={() => setPanel("")}>
              {t}
            </a>
          ))}
        </nav>
      </Modal>
      <Modal open={panel === "cart" || panel === "checkout"} onClose={() => setPanel("")} label={panel === "checkout" ? "Checkout" : "Your order"} className="drawer">
        <button type="button" className="close" onClick={() => setPanel("")}>
          Close
        </button>
        {panel === "cart" && (
          <div className="drawer-in">
            <h2>Your order</h2>
            <CartBox cart={cart} add={add} how={how} setHow={setHow} onCheckout={() => setPanel("checkout")} onBrowse={() => setPanel("")} />
          </div>
        )}
        {panel === "checkout" && <Checkout now={now} cart={cart} how={how} setHow={setHow} onBack={() => setPanel("cart")} onPlaced={() => setCart({})} onClose={() => setPanel("")} />}
      </Modal>
      <span className="vh" role="status">
        {live ? `Table booked for ${longDate(live.date)} at ${pretty(live.time)}` : ""}
      </span>
    </Toasts>
  );
}

function Signatures({ onOpen }: { onOpen: (d: Dish) => void }) {
  return (
    <section className="sig" aria-labelledby="sig-h">
      <h2 id="sig-h">{site.signatures.title}</h2>
      {site.signatures.picks.map((p) => {
        const d = dishOf(p.dish)!;
        return (
          <article key={d.id}>
            <figure>{d.image && <Photo img={d.image} sizes="(max-width: 800px) 90vw, 50vw" />}</figure>
            <div>
              <p lang="hi">{d.hindi}</p>
              <h3>{d.name}</h3>
              <p>{p.note}</p>
              <button type="button" className="link" onClick={() => onOpen(d)}>
                Add to order, {inr(d.price)}
              </button>
            </div>
          </article>
        );
      })}
    </section>
  );
}

function Stepper({ qty, label, onChange }: { qty: number; label: string; onChange: (n: number) => void }) {
  return (
    <span className="step" role="group" aria-label={`Quantity of ${label}`}>
      <button type="button" onClick={() => onChange(-1)} aria-label={`Remove one ${label}`}>
        −
      </button>
      <output>{qty}</output>
      <button type="button" onClick={() => onChange(1)} aria-label={`Add one ${label}`}>
        +
      </button>
    </span>
  );
}

function Heat({ n }: { n: number }) {
  if (n < 2) return null;
  return <span className="heat">{n === 3 ? "Very hot" : "Spicy"}</span>;
}

interface CartProps {
  cart: Cart;
  add: (key: string, n: number) => void;
  how: How;
  setHow: (h: How) => void;
  onCheckout: () => void;
}
function Menu({ onOpen, ...cartProps }: CartProps & { onOpen: (d: Dish) => void }) {
  const { cart, add } = cartProps;
  const say = useToast();
  const [f, setF] = useState<Filters>(noFilters);
  const [at, setAt] = useState<string>(site.cats[0].id);
  const found = search(useDeferredValue(f));
  const cats = site.cats.filter((c) => found.some((d) => d.cat === c.id));
  const filtered = JSON.stringify(f) !== JSON.stringify(noFilters);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAt(e.target.id.slice(4))), { rootMargin: "-25% 0px -65%" });
    document.querySelectorAll(".cat").forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [cats.length]);
  useEffect(() => {
    const a = document.querySelector<HTMLElement>(`.cats [href="#cat-${at}"]`);
    if (a?.parentElement) a.parentElement.scrollTo({ left: a.offsetLeft - 40 });
  }, [at]);

  return (
    <section className="menu" id="menu">
      <div className="menu-head">
        <h2>The menu</h2>
        <search>
          <label htmlFor="q" className="vh">
            Search the menu
          </label>
          <input id="q" type="search" placeholder="Search for a dish or ingredient" value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} autoComplete="off" enterKeyHint="search" />
          <div className="diet" role="group" aria-label="Filters">
            {(["veg", "nonveg"] as const).map((d) => (
              <button key={d} type="button" aria-pressed={f.diet === d} onClick={() => setF({ ...f, diet: f.diet === d ? "all" : d })}>
                <span aria-hidden="true">
                  <Mark diet={d} />
                </span>
                {d === "veg" ? "Veg" : "Non-veg"}
              </button>
            ))}
            {(
              [
                ["jain", "Jain option"],
                ["glutenFree", "No gluten"],
                ["mild", "Not spicy"],
              ] as const
            ).map(([k, t]) => (
              <button key={k} type="button" aria-pressed={f[k]} onClick={() => setF({ ...f, [k]: !f[k] })}>
                {t}
              </button>
            ))}
          </div>
        </search>
      </div>
      <div className="menu-grid">
        <nav className="cats" aria-label="Menu sections">
          {cats.map((c) => (
            <a key={c.id} href={`#cat-${c.id}`} aria-current={at === c.id ? "true" : undefined}>
              {c.name}
            </a>
          ))}
        </nav>
        <div className="list">
          <p className="vh" role="status">
            {found.length} dishes
          </p>
          {cats.map((c) => (
            <section key={c.id} className="cat" id={`cat-${c.id}`} aria-labelledby={`h-${c.id}`}>
              <h3 id={`h-${c.id}`}>
                {c.name} <span lang="hi">{c.hindi}</span>
              </h3>
              <ul>
                {found
                  .filter((d) => d.cat === c.id)
                  .map((d) => {
                    const mine = Object.keys(cart).filter((k) => k.split("|")[0] === d.id);
                    const qty = mine.reduce((s, k) => s + cart[k], 0);
                    return (
                      <li key={d.id}>
                        <button type="button" className="dish" onClick={() => onOpen(d)} aria-haspopup="dialog" aria-label={`${d.name}, ${inr(d.price)}, details`}>
                          {d.image ? <Photo img={d.image} sizes="112px" /> : <span className="no-img" aria-hidden="true" lang="hi">{d.hindi}</span>}
                          <span className="dish-text">
                            <span className="dish-name">
                              <Mark diet={d.diet} />
                              <b>{d.name}</b>
                              <i />
                              <span>{inr(d.price)}</span>
                            </span>
                            <span className="dish-line">
                              {d.line} <Heat n={d.heat} />
                            </span>
                          </span>
                        </button>
                        <span className="dish-add">
                          {qty > 0 && mine.length === 1 ? (
                            <Stepper qty={qty} label={d.name} onChange={(n) => add(mine[0], n)} />
                          ) : (
                            <button
                              type="button"
                              className="add"
                              aria-label={`Add ${d.name}`}
                              onClick={(e) => {
                                if (d.askHeat) return onOpen(d);
                                toss(e.currentTarget);
                                add(d.id + "|", 1);
                                say(`${d.name} added`);
                              }}
                            >
                              {qty ? `Add (${qty})` : "Add"}
                            </button>
                          )}
                        </span>
                      </li>
                    );
                  })}
              </ul>
            </section>
          ))}
          {!found.length && (
            <div className="empty">
              <h3>Nothing on the menu matches that</h3>
              <p>Try a single ingredient, such as paneer or lamb, or clear the filters.</p>
              <button type="button" className="btn dark" onClick={() => setF(noFilters)}>
                Show the full menu
              </button>
            </div>
          )}
          {filtered && found.length > 0 && (
            <button type="button" className="link" onClick={() => setF(noFilters)}>
              Clear search and filters
            </button>
          )}
        </div>
        <aside className="side" aria-label="Your order">
          <h3>Your order</h3>
          <CartBox {...cartProps} />
        </aside>
      </div>
    </section>
  );
}

export function Bill({ cart, how }: { cart: Cart; how: How }) {
  const b = bill(cart, how);
  return (
    <dl className="bill">
      <div>
        <dt>Food</dt>
        <dd>{inr(b.food)}</dd>
      </div>
      <div>
        <dt>Packing</dt>
        <dd>{inr(b.packing)}</dd>
      </div>
      {how === "delivery" && (
        <div>
          <dt>Delivery</dt>
          <dd>{b.delivery ? inr(b.delivery) : "Free"}</dd>
        </div>
      )}
      <div>
        <dt>GST, {site.order.gst * 100}% on food and packing</dt>
        <dd>{inr(b.gst)}</dd>
      </div>
      <div>
        <dt>To pay</dt>
        <dd>{inr(b.total)}</dd>
      </div>
    </dl>
  );
}
export function HowPick({ how, setHow }: { how: How; setHow: (h: How) => void }) {
  return (
    <div className="how" role="group" aria-label="Delivery or pickup">
      {(["delivery", "pickup"] as const).map((h) => (
        <button key={h} type="button" aria-pressed={how === h} onClick={() => setHow(h)}>
          {h === "delivery" ? "Delivery" : "Pickup"}
        </button>
      ))}
    </div>
  );
}

function CartBox({ cart, add, how, setHow, onCheckout, onBrowse }: CartProps & { onBrowse?: () => void }) {
  const list = lines(cart);
  const b = bill(cart, how);
  if (!list.length)
    return (
      <div className="cart-empty">
        <p>Nothing here yet. Most tables of two order one thing from the coals, one slow pot and three breads.</p>
        {onBrowse && (
          <a className="btn dark" href="#menu" onClick={onBrowse}>
            See the menu
          </a>
        )}
      </div>
    );
  return (
    <>
      <HowPick how={how} setHow={setHow} />
      <ul className="cart">
        {list.map((l) => (
          <li key={l.key}>
            <span>
              {l.dish.name}
              {l.heat && <small>{l.heat}</small>}
            </span>
            <Stepper qty={l.qty} label={l.dish.name} onChange={(n) => add(l.key, n)} />
            <span className="cart-sum">{inr(l.sum)}</span>
          </li>
        ))}
      </ul>
      {b.delivery > 0 && !b.short && <p className="tip">Add {inr(b.toFree)} more for free delivery.</p>}
      <Bill cart={cart} how={how} />
      {b.short > 0 ? (
        <p className="tip">
          Delivery starts at {inr(site.order.deliveryMinimum)}. Add {inr(b.short)} more, or switch to pickup.
        </p>
      ) : (
        <button type="button" className="btn wide" onClick={onCheckout}>
          Go to checkout
        </button>
      )}
    </>
  );
}

function DishDetail({ dish: d, onClose, add }: { dish: Dish | null; onClose: () => void; add: (k: string, n: number) => void }) {
  return (
    <Modal open={!!d} onClose={onClose} label={d?.name ?? "Dish"} className="plate">
      {d && <DishBody key={d.id} d={d} onClose={onClose} add={add} />}
    </Modal>
  );
}
function DishBody({ d, onClose, add }: { d: Dish; onClose: () => void; add: (k: string, n: number) => void }) {
  const say = useToast();
  const [heat, setHeat] = useState(HEAT[Math.max(0, d.heat - 1)]);
  const [qty, setQty] = useState(1);
  return (
    <>
      <button type="button" className="close" onClick={onClose}>
        Close
      </button>
      {d.image && <Photo img={d.image} sizes="(max-width: 800px) 100vw, 480px" className="plate-img" />}
      <div className="plate-text">
        <p lang="hi">{d.hindi}</p>
        <h2>{d.name}</h2>
        <p className="plate-diet">
          <Mark diet={d.diet} /> {d.diet === "veg" ? "Vegetarian" : "Non-vegetarian"} <Heat n={d.heat} />
        </p>
        <p>{d.line}.</p>
        <p>{d.more}</p>
        <dl>
          <div>
            <dt>Serves</dt>
            <dd>{d.serves}</dd>
          </div>
          <div>
            <dt>Contains</dt>
            <dd>{d.contains}</dd>
          </div>
          {d.jain && (
            <div>
              <dt>Jain</dt>
              <dd>Can be made without onion and garlic. Say so in the note at checkout.</dd>
            </div>
          )}
        </dl>
        {d.askHeat && (
          <fieldset className="opts">
            <legend>How hot?</legend>
            {HEAT.map((h) => (
              <label key={h}>
                <input type="radio" name="heat" checked={heat === h} onChange={() => setHeat(h)} />
                <span>{h}</span>
              </label>
            ))}
          </fieldset>
        )}
        <div className="plate-go">
          <Stepper qty={qty} label={d.name} onChange={(n) => setQty((q) => Math.min(20, Math.max(1, q + n)))} />
          <button
            type="button"
            className="btn"
            onClick={() => {
              add(`${d.id}|${d.askHeat ? heat : ""}`, qty);
              say(`${qty > 1 ? qty + " x " : ""}${d.name} added`);
              onClose();
            }}
          >
            Add to order, {inr(d.price * qty)}
          </button>
        </div>
      </div>
    </>
  );
}
