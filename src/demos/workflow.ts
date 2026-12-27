/**
 * Workflow demo. Real rules running in the browser: sort a customer email, pull out the facts, check them against
 * an order table, then act, or stop and wait for a person.
 */
export type Intent = "refund" | "status" | "sales" | "unknown";
export interface Order { id: string; customer: string; item: string; value: number; status: string }

export const ORDERS: Order[] = [
  { id: "1042", customer: "Priya Shah", item: "Brass table lamp", value: 84, status: "Delivered" },
  { id: "1077", customer: "Tom Becker", item: "Oak sideboard", value: 420, status: "Delivered" },
  { id: "1093", customer: "Lena Ortiz", item: "Linen bedding set", value: 156, status: "In transit, due Thursday" },
  { id: "1101", customer: "Sam Whitlock", item: "Wool rug", value: 240, status: "Packed, ships tomorrow" },
];

export const INBOX: { id: string; from: string; subject: string; body: string }[] = [
  { id: "small", from: "Priya Shah", subject: "Lamp arrived broken", body: "Hi, order #1042 arrived with a cracked base. Could I get a refund please?\n\nPriya" },
  { id: "large", from: "Tom Becker", subject: "Refund for sideboard", body: "Hello, the sideboard from order #1077 is the wrong colour and I'd like my $420 back.\n\nTom" },
  { id: "status", from: "Lena Ortiz", subject: "Where is my parcel?", body: "Hi there, any update on order 1093? I expected delivery last week.\n\nLena" },
  { id: "sales", from: "Oakridge Offices", subject: "Bulk order", body: "We are fitting out a new office and need a quote for 40 desk lamps. Do you offer trade pricing?\n\nDana" },
];

const SIGNALS: Record<Exclude<Intent, "unknown">, [RegExp, number][]> = {
  refund: [[/\brefund/i, 3], [/\bmoney back\b/i, 3], [/\bback\b/i, 1], [/\breturn(?:ed|ing|s)?\b/i, 2], [/\b(broken|damaged|cracked|faulty|wrong|smashed|defective)\b/i, 2]],
  status: [[/\bwhere(?:'s| is)\b/i, 2], [/\b(track|tracking|update|status)\b/i, 2], [/\b(deliver(?:y|ed)?|arriv(?:e|ing)|shipped|parcel|package|late)\b/i, 1]],
  sales: [[/\b(quote|bulk|wholesale|trade)\b/i, 3], [/\b(pricing|price list|catalogue|catalog)\b/i, 2], [/\b(buy|order for|need|fitting out)\b/i, 1]],
};
export const INTENT_LABEL: Record<Intent, string> = { refund: "Refund request", status: "Order status question", sales: "Sales enquiry", unknown: "Not sure" };

export interface Step { title: string; detail: string }
export interface Plan {
  intent: Intent;
  /** auto: finishes alone. approve: needs a yes or no. human: handed to a person with a reason. */
  route: "auto" | "approve" | "human";
  steps: Step[];
  question?: string;
  onDone: Step[];
  onReject: Step[];
  reply: string;
  rejectReply: string;
  log: string;
  rejectLog: string;
}

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
/** "15 chairs by" is a quantity plus the start of the next phrase, so keep only the item. */
const TRAILING = /\s+(?:a|an|and|as|asap|at|before|by|can|delivered|do|for|from|if|in|is|next|of|on|or|our|please|that|the|this|to|we|with|within|you|your)$/i;
const usd = (n: number) => "$" + n.toLocaleString("en-US", { maximumFractionDigits: 2 });

export function plan(message: string, limit: number): Plan {
  const scores = (Object.keys(SIGNALS) as (keyof typeof SIGNALS)[])
    .map((k) => ({ k, s: SIGNALS[k].reduce((t, [re, w]) => t + (re.test(message) ? w : 0), 0) }))
    .sort((a, b) => b.s - a.s);
  const clear = scores[0].s >= 2 && scores[0].s > scores[1].s;
  const intent: Intent = clear ? scores[0].k : "unknown";

  const orderId = message.match(/(?:order|#)\s*(?:no\.?|number)?\s*#?\s*(\d{3,6})\b/i)?.[1];
  const order = ORDERS.find((o) => o.id === orderId);
  const asked = message.match(/\$\s?(\d[\d,]*(?:\.\d{1,2})?)/)?.[1];
  const amount = asked ? parseFloat(asked.replace(/,/g, "")) : undefined;
  const amountOf = message.match(/\b(\d{1,5})\s+(?!days?\b|weeks?\b|months?\b|years?\b|hours?\b|am\b|pm\b)([a-z]+(?:\s[a-z]+)?)/i);

  const qty = amountOf && { count: amountOf[1], item: amountOf[2].replace(TRAILING, "") };

  const found = [orderId && `order ${orderId}`, amount !== undefined && usd(amount), intent === "sales" && qty && `${qty.count} ${qty.item}`].filter(Boolean).join(", ");
  const steps: Step[] = [
    { title: "Sort the email", detail: INTENT_LABEL[intent] },
    { title: "Pull out the facts", detail: found || "No order number or amount" },
  ];
  const base = { intent, steps, onDone: [] as Step[], onReject: [] as Step[], reply: "", rejectReply: "", log: "", rejectLog: "" };
  const human = (why: string): Plan => ({
    ...base,
    route: "human",
    onDone: [{ title: "Hand to a person", detail: why }],
    log: `${INTENT_LABEL[intent]}: passed to a person. ${why}`,
  });

  if (intent === "unknown") return human("The email does not clearly fit any rule, so nothing is sent automatically.");

  if (intent === "sales") {
    const need = qty ? `${qty.count} ${qty.item}` : "your order";
    return {
      ...base,
      route: "auto",
      steps: [...steps, { title: "Check the customer list", detail: "New contact" }],
      onDone: [{ title: "Create a sales lead", detail: qty ? `Interested in ${need}` : "Quantity to confirm" }, { title: "Send the first reply", detail: "Asks for the delivery address and date" }],
      reply: `Thanks for getting in touch. We can help with ${need}. Could you tell us the delivery address and the date you need everything by? We will send a trade quote once we have those.`,
      log: `Sales enquiry: lead created${qty ? ` for ${need}` : ""}, first reply sent.`,
    };
  }

  if (!orderId) return human("There is no order number to check.");
  if (!order) return human(`Order ${orderId} is not in the order table.`);
  steps.push({ title: "Look up the order", detail: `${order.item}, ${usd(order.value)}, ${lowerFirst(order.status)}` });
  const first = order.customer.split(" ")[0];

  if (intent === "status")
    return {
      ...base,
      route: "auto",
      onDone: [{ title: "Send the reply", detail: "Includes the live order status" }],
      reply: `Hi ${first}, here is the latest on order ${order.id} (${order.item}): ${lowerFirst(order.status)}.`,
      log: `Order ${order.id}: status sent to ${order.customer}.`,
    };

  const refund = amount ?? order.value;
  if (refund > order.value) return human(`The email asks for ${usd(refund)}, but the order was only ${usd(order.value)}.`);
  const needsYes = refund > limit;
  steps.push({ title: "Check the refund rule", detail: needsYes ? `${usd(refund)} is above your ${usd(limit)} limit` : `${usd(refund)} is within your ${usd(limit)} limit` });
  return {
    ...base,
    route: needsYes ? "approve" : "auto",
    question: needsYes ? `Refund ${usd(refund)} to ${order.customer} for order ${order.id}?` : undefined,
    onDone: [{ title: "Issue the refund", detail: `${usd(refund)} to ${order.customer}` }, { title: "Send the reply", detail: "Confirms the amount" }],
    onReject: [{ title: "No refund issued", detail: "You said no, so no money moves" }, { title: "Send the reply", detail: "Asks for a photo and more detail" }],
    reply: `Hi ${first}, sorry about the trouble with your ${order.item.toLowerCase()}. We have refunded ${usd(refund)} to your original payment method.`,
    rejectReply: `Hi ${first}, thanks for letting us know about your ${order.item.toLowerCase()}. Could you send us a photo and a little more detail so we can look into it?`,
    log: `Order ${order.id}: ${usd(refund)} refunded${needsYes ? " after your approval" : " automatically"}.`,
    rejectLog: `Order ${order.id}: ${usd(refund)} refund declined by you.`,
  };
}
