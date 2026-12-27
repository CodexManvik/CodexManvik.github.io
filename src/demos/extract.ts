/**
 * Document extraction demo. Real rule-based parsing that runs in the browser: it finds fields in pasted text,
 * keeps the position of each one so the page can highlight the source, and checks the arithmetic.
 */
export type FieldKey = "vendor" | "customer" | "number" | "issued" | "due" | "subtotal" | "tax" | "shipping" | "discount" | "total";
export interface Field {
  key: FieldKey;
  label: string;
  value: string;
  start: number;
  end: number;
}
export interface LineItem { description: string; qty: number; unit: number; amount: number; start: number; end: number }
export interface Check { ok: boolean; text: string }
export interface Extraction {
  fields: Field[];
  items: LineItem[];
  checks: Check[];
  currency: string;
  status: "ready" | "review" | "empty";
}

const MONEY = String.raw`(?:US\$|A\$|C\$|[$£€])?\s?-?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{1,2})?`;
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const DATE =
  /\b(\d{4}-\d{2}-\d{2}|\d{1,2}[/.]\d{1,2}[/.]\d{2,4}|\d{1,2}(?:st|nd|rd|th)?\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?,?\s+\d{4}|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{1,2}(?:st|nd|rd|th)?,?\s+\d{4})\b/i;

/** Money is handled in whole cents, so 0.1 + 0.2 style rounding never causes a false mismatch. */
export const toCents = (s: string) => Math.round(parseFloat(s.replace(/[^\d.-]/g, "")) * 100);
export const formatMoney = (cents: number, currency: string) => {
  const n = (Math.abs(cents) / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (cents < 0 ? "-" : "") + currency + n;
};

/** Day-month order is genuinely unknowable for 04/05/2026, so that case is reported instead of guessed. */
export function parseDate(raw: string): { time: number | null; ambiguous: boolean } {
  const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (iso) return { time: Date.UTC(+iso[1], +iso[2] - 1, +iso[3]), ambiguous: false };
  const num = raw.match(/^(\d{1,2})[/.](\d{1,2})[/.](\d{2,4})$/);
  if (num) {
    const [a, b] = [+num[1], +num[2]];
    const y = +num[3] < 100 ? 2000 + +num[3] : +num[3];
    if (a <= 12 && b <= 12 && a !== b) return { time: null, ambiguous: true };
    if (a > 31 || b > 31 || (a > 12 && b > 12)) return { time: null, ambiguous: false };
    return a > 12 ? { time: Date.UTC(y, b - 1, a), ambiguous: false } : { time: Date.UTC(y, a - 1, b), ambiguous: false };
  }
  const day = raw.match(/\b(\d{1,2})(?:st|nd|rd|th)?\b/);
  const year = raw.match(/\b(\d{4})\b/);
  const month = MONTHS.findIndex((m) => raw.toLowerCase().includes(m));
  if (!day || !year || month < 0) return { time: null, ambiguous: false };
  return { time: Date.UTC(+year[1], month, +day[1]), ambiguous: false };
}

const TITLE_LINE = /^(tax\s+)?(invoice|receipt|purchase order|order|bill|quote|statement)\b/i;
const SUMMARY_LINE = /^(sub\s*-?\s*total|total|grand total|amount due|balance|tax|sales tax|vat|gst|hst|shipping|delivery|postage|freight|discount|item|description|qty|payment|paid)\b/i;

/** "VAT No: GB123456789" and similar lines hold a registration number, not an amount. */
const REGISTRATION = /^(?:(?:tax|vat|gst|hst|gst\/hst|sales tax|company|business)\b[\s/.:]*(?:id\b|no\b|number\b|num\b|reg|#)|(?:abn|acn|ein|tin|eori)\b)/i;

export function extract(text: string): Extraction {
  const fields: Field[] = [];
  const items: LineItem[] = [];
  const checks: Check[] = [];
  const put = (key: FieldKey, label: string, value: string, start: number) => {
    if (value && !fields.some((f) => f.key === key)) fields.push({ key, label, value, start, end: start + value.length });
  };

  const symbol = text.match(/US\$|A\$|C\$|[$£€]/)?.[0];
  const code = text.match(/\b(USD|GBP|EUR|AUD|CAD)\b/)?.[1];
  const byCode: Record<string, string> = { USD: "$", GBP: "£", EUR: "€", AUD: "A$", CAD: "C$" };
  const currency = symbol ?? (code ? byCode[code] : "");

  const amounts: Partial<Record<FieldKey, number>> = {};
  const ambiguous: string[] = [];
  const times: { issued?: number; due?: number } = {};

  let offset = 0;
  let expectCustomer = false;
  for (const raw of text.split("\n")) {
    const base = offset;
    offset += raw.length + 1;
    const line = raw.trim();
    if (!line) continue;
    const lineStart = base + raw.indexOf(line);

    if (expectCustomer) {
      put("customer", "Customer", line, lineStart);
      expectCustomer = false;
      continue;
    }

    const cust = line.match(/^(?:bill(?:ed)?\s+to|customer|client|ship\s+to|sold\s+to)\s*:?\s*(.*)$/i);
    if (cust) {
      if (cust[1]) put("customer", "Customer", cust[1], lineStart + line.length - cust[1].length);
      else expectCustomer = true;
      continue;
    }

    const num = line.match(/\b(?:invoice|inv|receipt|order|po|purchase order|reference|ref)\b\s*(?:no\.?|number|num|#)?\s*[:#]?\s*((?=[A-Z0-9-]*\d)[A-Z0-9][A-Z0-9-]{2,})\b/i);
    if (num) put("number", "Document number", num[1], lineStart + line.lastIndexOf(num[1]));

    const date = line.match(DATE);
    if (date) {
      const isDue = /\b(due|pay by|payable|deliver(?:y)? by|needed by|before)\b/i.test(line);
      const key = isDue ? "due" : "issued";
      if (!fields.some((f) => f.key === key)) {
        put(key, isDue ? "Due date" : "Issue date", date[0], lineStart + date.index!);
        const parsed = parseDate(date[0]);
        if (parsed.ambiguous) ambiguous.push(date[0]);
        if (parsed.time !== null) times[key] = parsed.time;
      }
      continue;
    }

    if (REGISTRATION.test(line)) continue;

    // Summary amounts: the last money value on the line.
    if (SUMMARY_LINE.test(line)) {
      // Drop percentages first, or "Tax 8%" with no amount would read as 8 dollars.
      const all = [...line.matchAll(new RegExp(MONEY + String.raw`(?![\d.]*\s?%)(?![\d.])`, "g"))].filter((m) => /\d/.test(m[0]));
      const last = all.at(-1);
      if (last) {
        const value = last[0].trim();
        const start = lineStart + last.index! + last[0].indexOf(value);
        const kind: [FieldKey, string] | null = /^sub/i.test(line)
          ? ["subtotal", "Subtotal"]
          : /^(tax|sales tax|vat|gst|hst)/i.test(line)
            ? ["tax", "Tax"]
            : /^(shipping|delivery|postage|freight)/i.test(line)
              ? ["shipping", "Shipping"]
              : /^discount/i.test(line)
                ? ["discount", "Discount"]
                : /^(total|grand total|amount due|balance)/i.test(line)
                  ? ["total", "Total"]
                  : null;
        if (kind && amounts[kind[0]] === undefined) {
          amounts[kind[0]] = toCents(value);
          put(kind[0], kind[1], value, start);
        }
      }
      continue;
    }

    // "4 x Oak shelf @ $45.00 = $180.00"
    const times_ = line.match(new RegExp(String.raw`^[-*•]?\s*(\d+)\s*(?:x|×)\s+(.+?)\s+(?:@|at)\s*(${MONEY})(?:\s*(?:each)?\s*[=:]?\s*(${MONEY}))?(?:\s*each)?\.?$`, "i"));
    // "Oak shelf   4   45.00   180.00"
    const table = line.match(new RegExp(String.raw`^(.*?[A-Za-z].*?)\s+(\d+)\s+(${MONEY})\s+(${MONEY})$`));
    // "Flat white      $4.50"
    const single = line.match(new RegExp(String.raw`^(.*?[A-Za-z].*?)(?:\s{2,}|\t+|\s+(?=[$£€]))(${MONEY})$`));
    const span = { start: lineStart, end: lineStart + line.length };
    if (times_) {
      const qty = +times_[1];
      const unit = toCents(times_[3]);
      items.push({ description: times_[2], qty, unit, amount: times_[4] ? toCents(times_[4]) : qty * unit, ...span });
      continue;
    }
    if (table) {
      items.push({ description: table[1].trim(), qty: +table[2], unit: toCents(table[3]), amount: toCents(table[4]), ...span });
      continue;
    }
    if (single && !num) {
      const amount = toCents(single[2]);
      items.push({ description: single[1].trim(), qty: 1, unit: amount, amount, ...span });
      continue;
    }

    if (!fields.some((f) => f.key === "vendor")) {
      const from = line.match(/^from\s*:\s*(.+)$/i);
      if (from) put("vendor", "Supplier", from[1], lineStart + line.length - from[1].length);
      else if (!TITLE_LINE.test(line) && !num && !items.length && line.length < 60 && !/[:@]|^(hi|hello|dear|please)\b/i.test(line)) put("vendor", "Supplier", line, lineStart);
    }
  }

  if (!fields.length && !items.length) return { fields, items, checks, currency, status: "empty" };

  // Checks: this is the part that catches expensive mistakes.
  const money = (c: number) => formatMoney(c, currency);
  const badRow = items.find((i) => i.qty * i.unit !== i.amount);
  if (badRow) checks.push({ ok: false, text: `${badRow.description}: ${badRow.qty} × ${money(badRow.unit)} is ${money(badRow.qty * badRow.unit)}, but the line says ${money(badRow.amount)}.` });

  const sum = items.reduce((t, i) => t + i.amount, 0);
  if (items.length && amounts.subtotal !== undefined)
    checks.push(sum === amounts.subtotal ? { ok: true, text: `Line items add up to the subtotal of ${money(sum)}.` } : { ok: false, text: `Line items add up to ${money(sum)}, but the subtotal says ${money(amounts.subtotal)}.` });

  const start = amounts.subtotal ?? (items.length ? sum : undefined);
  if (amounts.total !== undefined && start !== undefined) {
    const expected = start + (amounts.tax ?? 0) + (amounts.shipping ?? 0) - Math.abs(amounts.discount ?? 0);
    checks.push(expected === amounts.total ? { ok: true, text: `The total of ${money(expected)} is correct.` } : { ok: false, text: `The total should be ${money(expected)}, but the document says ${money(amounts.total)}. That is a difference of ${money(Math.abs(expected - amounts.total))}.` });
  } else if (amounts.total === undefined && items.length) {
    checks.push({ ok: false, text: `No total is stated. The lines add up to ${money(sum)}.` });
  }

  if (!items.length) checks.push({ ok: false, text: amounts.total !== undefined ? "No line items found, so the total could not be checked." : "No line items or total found." });

  for (const d of ambiguous) checks.push({ ok: false, text: `${d} could be day first or month first. A person should confirm it.` });
  if (times.issued !== undefined && times.due !== undefined && times.due < times.issued) checks.push({ ok: false, text: "The due date is earlier than the issue date." });
  if (!fields.some((f) => f.key === "number")) checks.push({ ok: false, text: "No document number found." });

  return { fields, items, checks, currency, status: checks.every((c) => c.ok) && checks.length ? "ready" : "review" };
}

const cell = (v: string | number) => {
  // A leading =, +, - or @ would run as a formula when the file is opened in a spreadsheet.
  let s = String(v);
  if (typeof v === "string" && /^[=+\-@]/.test(s)) s = "'" + s;
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
export function toCsv(x: Extraction): string {
  const number = x.fields.find((f) => f.key === "number")?.value ?? "";
  const vendor = x.fields.find((f) => f.key === "vendor")?.value ?? "";
  const rows: (string | number)[][] = [["document", "supplier", "description", "quantity", "unit_price", "amount"]];
  for (const i of x.items) rows.push([number, vendor, i.description, i.qty, (i.unit / 100).toFixed(2), (i.amount / 100).toFixed(2)]);
  return rows.map((r) => r.map(cell).join(",")).join("\r\n");
}

export const SAMPLES: { id: string; name: string; text: string }[] = [
  {
    id: "invoice",
    name: "Supplier invoice",
    text: `Bramble Paper Supply
INVOICE  INV-20418
Date: 12 March 2026
Due: 11 April 2026

Bill to: Tallow & Finch

Item          Qty  Price Amount
Gift boxes     40   2.10  84.00
Kraft tape     12   3.75  45.00
Tissue paper   25   1.60  40.00

Subtotal               $169.00
Sales tax 8%            $13.52
Shipping                $12.00
Total                  $194.52`,
  },
  {
    id: "mistake",
    name: "Invoice with a mistake",
    text: `Copperfield Lighting
INVOICE  CL-7731
Date: 04/05/2026
Due: 30 May 2026

Bill to: Tallow & Finch

Item          Qty  Price Amount
Brass lamp      6  48.00 288.00
Linen shade     6  19.50 117.00
Bulb, warm     20   3.20  64.00

Subtotal               £469.00
VAT 20%                 £93.80
Total                  £652.80`,
  },
  {
    id: "email",
    name: "Order sent by email",
    text: `From: Oakridge Offices
Order ref: PO-3390
Needed by: June 18, 2026

Hi, please send us:
- 12 x Walnut tray @ $28.00
- 4 x Desk lamp @ $64.50
- 30 x Coaster set @ $9.00

Same address as last time.
Thanks, Dana`,
  },
];
