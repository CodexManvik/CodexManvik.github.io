/**
 * Knowledge base demo. Real BM25 search over a small made-up handbook, running in the browser.
 * It quotes the best matching sentences with their source, and declines when the match is weak.
 */
export interface Passage { id: string; doc: string; section: string; sentences: string[] }

export const HANDBOOK: Passage[] = [
  { id: "ret-1", doc: "Returns policy", section: "Return window", sentences: ["Customers can return unused items within 30 days of delivery.", "The refund goes back to the original payment method within 5 working days of the item arriving at our warehouse.", "Sale items can be returned for store credit only."] },
  { id: "ret-2", doc: "Returns policy", section: "Damaged or faulty items", sentences: ["If an item arrives damaged, the customer should send a photo within 7 days.", "For damaged items we send a replacement or give a full refund, and we pay the return postage.", "Never ask anyone to post shattered glass back to us."] },
  { id: "ret-3", doc: "Returns policy", section: "Items we cannot take back", sentences: ["Personalised items, opened candles and gift cards cannot be returned.", "Furniture that has been assembled can only be returned if it is faulty."] },
  { id: "shp-1", doc: "Shipping guide", section: "Delivery times", sentences: ["Standard delivery inside the US takes 3 to 5 working days.", "Express delivery takes 1 to 2 working days if the order is placed before 2 pm.", "Furniture is delivered by appointment and usually takes 2 to 3 weeks."] },
  { id: "shp-2", doc: "Shipping guide", section: "Shipping costs", sentences: ["Standard shipping costs $6 and is free on orders over $75.", "Express shipping costs $18.", "Furniture delivery costs a flat $49, including carrying it to the room."] },
  { id: "shp-3", doc: "Shipping guide", section: "International orders", sentences: ["We ship to Canada, the UK and Australia.", "International orders take 7 to 14 working days.", "The customer pays any import duty or customs charge."] },
  { id: "war-1", doc: "Warranty terms", section: "What is covered", sentences: ["Furniture has a 5 year warranty and lighting has a 2 year warranty.", "The warranty covers faults in materials and workmanship.", "It does not cover normal wear, water damage or commercial use."] },
  { id: "trd-1", doc: "Trade accounts", section: "Discounts and terms", sentences: ["Trade customers get 15% off, or 20% off orders above $2,000.", "Approved trade accounts can pay by invoice within 30 days.", "Applications need a business registration number and take 2 working days to approve."] },
  { id: "sto-1", doc: "Store operations", section: "Opening hours", sentences: ["The store is open Monday to Saturday, 9 am to 6 pm, and Sunday, 11 am to 4 pm.", "We are closed on Christmas Day and New Year's Day."] },
  { id: "sto-2", doc: "Store operations", section: "Gift cards", sentences: ["Gift cards are valid for 24 months and can be used online or in store.", "A lost gift card can be replaced if the customer has the order number."] },
  { id: "stf-1", doc: "Staff handbook", section: "Holiday and leave", sentences: ["Full-time staff get 22 days of paid holiday a year, plus public holidays.", "Ask your manager for holiday at least 3 weeks ahead.", "Up to 5 unused days can be carried into the next year."] },
  { id: "stf-2", doc: "Staff handbook", section: "Sick days", sentences: ["If you are ill, message your manager before your shift starts.", "A doctor's note is needed after 3 days off sick."] },
  { id: "stf-3", doc: "Staff handbook", section: "Expenses", sentences: ["Submit expenses with a receipt by the 25th of the month and they are paid with your salary.", "Anything above $200 needs approval from a manager first."] },
  { id: "stf-4", doc: "Staff handbook", section: "Staff discount", sentences: ["Staff get 30% off full-price items after their first month.", "The discount can be used for gifts but not for resale."] },
];

export const QUESTIONS = ["How long do refunds take?", "A lamp arrived broken. What do we do?", "Do you ship to Australia, and who pays customs?", "How many vacation days do I get?", "What is the CEO's salary?"];

const STOP = new Set(
  "a an and any are as at be been but by can cannot could did do does for from get give had has have how i if in into is it its just me my of off on or our out please should so some tell than that the their them there they this to up us was we what when where which who whom why will with would you your about much many long there's what's i'm we'll take takes time happen happens".split(" "),
);
/** Everyday words mapped onto the words the handbook uses. */
const SYNONYMS: Record<string, string[]> = {
  vacation: ["holiday"], pto: ["holiday"], leave: ["holiday"], broken: ["damaged", "faulty"], smashed: ["damaged"], cracked: ["damaged"], defective: ["faulty"], arrived: ["arrives", "delivered"], arrive: ["delivered"], lose: ["lost"], losing: ["lost"], money: ["refund"],
  refunds: ["refund"], send: ["ship"], shipping: ["delivery"], deliver: ["ship"], postage: ["shipping"], abroad: ["international"], overseas: ["international"], customs: ["duty"], tax: ["duty"],
  guarantee: ["warranty"], sofa: ["furniture"], table: ["furniture"], chair: ["furniture"], desk: ["furniture"], lamp: ["lighting", "item"], light: ["lighting"], voucher: ["gift", "card"], ill: ["sick"], unwell: ["sick"], wholesale: ["trade"], business: ["trade"],
  employee: ["staff"], employees: ["staff"], price: ["cost"], cost: ["costs"], fee: ["cost"], open: ["opening", "hours"], close: ["closed"], reimbursed: ["expenses"], reimbursement: ["expenses"], claim: ["submit"],
  uk: ["international"], britain: ["uk"], england: ["uk"], candle: ["candles"], shop: ["store"], fast: ["express"], quick: ["express"], days: ["day"],
};

const stem = (w: string) => {
  if (w.length <= 3) return w;
  return w
    .replace(/^deliver(y|ies|ed|ing|s)$/, "deliver")
    .replace(/'s$/, "")
    .replace(/(ies)$/, "y")
    .replace(/(sses)$/, "ss")
    .replace(/(ing|ed)$/, "")
    .replace(/([^s])s$/, "$1")
    .replace(/e$/, "");
};
const words = (s: string) => s.toLowerCase().replace(/[’]/g, "'").match(/[a-z0-9$%][a-z0-9'%]*/g) ?? [];
export const terms = (s: string) => words(s).filter((w) => !STOP.has(w)).map(stem);

const index = HANDBOOK.map((p) => {
  // Section and document names describe the passage, so they count more than once.
  const tokens = [...terms(p.sentences.join(" ")), ...terms(p.section), ...terms(p.section), ...terms(p.doc)];
  const tf = new Map<string, number>();
  tokens.forEach((t) => tf.set(t, (tf.get(t) ?? 0) + 1));
  return { p, tf, len: tokens.length };
});
const avg = index.reduce((t, d) => t + d.len, 0) / index.length;
const idf = (t: string) => {
  const n = index.filter((d) => d.tf.has(t)).length;
  return Math.log(1 + (index.length - n + 0.5) / (n + 0.5));
};

export interface Source { id: string; doc: string; section: string; score: number }
export interface Answer {
  kind: "answer" | "declined" | "empty";
  quotes: { text: string; source: number }[];
  sources: Source[];
  /** Share of the question's meaning (by term weight) that the best passage covers, 0 to 1. */
  coverage: number;
}

/** "How long" wants a duration and "how much" wants a price, so sentences that contain one rank higher. */
const wants = (q: string): RegExp | null =>
  /\b(how long|when|how soon|how fast)\b/i.test(q) ? /\d+ (?:working )?(?:days?|weeks?|months?|years?)|\b\d+th\b|\d [ap]m/i : /\b(how much|cost|price)\b/i.test(q) ? /\$\d|\d%/ : null;

export function ask(question: string): Answer {
  const kind = wants(question);
  const raw = words(question).filter((w) => !STOP.has(w));
  if (!raw.length) return { kind: "empty", quotes: [], sources: [], coverage: 0 };
  // Each question word becomes a group: matching the word or any synonym covers it.
  const groups = raw.map((w) => [stem(w), ...(SYNONYMS[w] ?? SYNONYMS[w.replace(/s$/, "")] ?? []).map(stem)]);

  const scored = index
    .map(({ p, tf, len }) => {
      let score = 0;
      let covered = 0;
      let weight = 0;
      for (const g of groups) {
        // The rarest known form sets the weight; a word the handbook never uses counts as fully unknown.
        const known = g.filter((t) => index.some((d) => d.tf.has(t)));
        const w = known.length ? Math.max(...known.map(idf)) : Math.log(1 + index.length / 0.5);
        weight += w;
        const best = Math.max(0, ...g.map((t) => { const f = tf.get(t) ?? 0; return f ? (idf(t) * f * 2.2) / (f + 1.2 * (0.25 + (0.75 * len) / avg)) : 0; }));
        score += best;
        if (best > 0) covered += w;
      }
      if (kind && p.sentences.some((x) => kind.test(x))) score *= 1.25;
      return { p, score, coverage: weight ? covered / weight : 0 };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);

  const top = scored[0];
  const sources = scored.slice(0, 3).map((s) => ({ id: s.p.id, doc: s.p.doc, section: s.p.section, score: s.score }));
  if (!top || top.coverage < 0.5) return { kind: "declined", quotes: [], sources, coverage: top?.coverage ?? 0 };

  const flat = new Set(groups.flat());
  const pick = (p: Passage, n: number) => {
    const ranked = p.sentences
      .map((text, i) => ({ text, i, s: terms(text).reduce((t, w, k, all) => t + (flat.has(w) && all.indexOf(w) === k ? idf(w) : 0), 0) * (kind?.test(text) ? 1.6 : 1) }))
      .sort((a, b) => b.s - a.s || a.i - b.i);
    const kept = ranked.filter((r, k) => k === 0 || (k < n && r.s > 0 && r.s >= ranked[0].s * 0.55));
    return kept.sort((a, b) => a.i - b.i).map((r) => r.text);
  };
  const quotes = pick(top.p, 2).map((text) => ({ text, source: 1 }));
  const second = scored[1];
  if (second && second.score >= top.score * 0.8 && second.coverage >= 0.5) quotes.push(...pick(second.p, 1).map((text) => ({ text, source: 2 })));
  return { kind: "answer", quotes, sources, coverage: top.coverage };
}
