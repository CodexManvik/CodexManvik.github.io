/**
 * Everything on /services/india/ that you may want to change: prices, timelines, services, calculator options, demos and FAQ.
 * The price list, the calculator, the demo "starting prices", the FAQ and the search engine data all read from here.
 */

/** Country code and number, digits only. This is the number printed on the public resume. */
export const WHATSAPP = "918800287735";
export const PHONE = "+91 88002 87735";

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const wa = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export type ServiceId = "portfolio" | "business" | "coaching" | "whatsapp" | "chatbot" | "process" | "dashboard" | "care";
export interface IndiaService {
  id: ServiceId;
  name: string;
  /** Starting price in rupees. */
  price: number;
  monthly?: boolean;
  /** Working days, from and to. */
  days: [number, number];
  why: string;
  get: string[];
  not: string[];
}

export const SERVICES: IndiaService[] = [
  { id: "portfolio", name: "Personal portfolio", price: 4999, days: [3, 5], why: "For doctors, lawyers, designers, students and consultants. When someone searches your name, they find a page you control.", get: ["One long page: about you, your work, contact", "Works properly on phones", "Your resume or profile as a download", "Set up so Google can find your name", "One round of changes"], not: ["Writing your content from nothing", "Blog or login area"] },
  { id: "business", name: "Business website", price: 9999, days: [7, 12], why: "For shops, clinics, gyms, restaurants, agencies and local services. People can see what you do, what it costs and how to reach you, at any hour.", get: ["Up to 5 pages", "WhatsApp, call and directions buttons that work in one tap", "Enquiry form that reaches your phone or email", "Basic search setup and Google Search Console", "Two rounds of changes"], not: ["Online booking and payments, which are add-ons", "Photography and logo design"] },
  { id: "coaching", name: "Coaching institute website", price: 14999, days: [10, 15], why: "Parents compare three or four institutes on the phone before they visit one. This puts your batches, faculty, results and fees in front of them.", get: ["Up to 8 pages: courses, batches, faculty, results, contact", "Batch timetable you can edit yourself", "Admission enquiry form, sorted by course", "Result and testimonial sections for your real students", "Two rounds of changes"], not: ["Online tests or video classes", "Student login, which I quote separately"] },
  { id: "whatsapp", name: "WhatsApp automation", price: 7999, days: [5, 10], why: "The same ten questions arrive every day. The common ones get an instant answer, and the rest come to you with the details already collected.", get: ["Welcome message and menu", "Automatic replies for up to 10 common questions", "Name, need and preferred time collected before you step in", "Every enquiry saved to a Google Sheet", "Hand-over to a person at any point"], not: ["WhatsApp Business Platform charges, billed by Meta or your provider", "Bulk messages to people who did not ask for them"] },
  { id: "chatbot", name: "AI customer support chatbot", price: 14999, days: [10, 15], why: "A chat window that answers from your own price list, policies and documents, in English or Hindi, and says so when it does not know.", get: ["Trained on up to 50 pages of your documents", "Works on your website", "Passes difficult questions to you, with the conversation", "A log of what people ask", "Tested with your real questions before launch"], not: ["AI usage charges, billed by the provider", "Medical, legal or financial advice to your customers"] },
  { id: "process", name: "Business process automation", price: 9999, days: [5, 12], why: "For work that is copied by hand between WhatsApp, Excel, email and Tally exports. One routine at a time, done the same way every time.", get: ["One workflow, automated from start to finish", "Works with Google Sheets, Excel, Gmail and most tools with an API", "An approval step wherever money or customers are involved", "A message to you if something fails", "Written guide for your team"], not: ["Subscriptions for the tools it connects", "Replacing your accounting software"] },
  { id: "dashboard", name: "Custom dashboard", price: 14999, days: [10, 18], why: "Sales, stock, attendance or fees on one screen that updates itself, so you stop asking someone to make the report.", get: ["One dashboard with up to 6 views", "Connected to one data source, such as Sheets or your database", "Login for you and your team", "Opens on a phone", "Export to Excel"], not: ["Cleaning years of old records, which I quote after seeing them", "Database hosting, where it is needed"] },
  { id: "care", name: "Website maintenance", price: 1999, monthly: true, days: [1, 2], why: "Your website stays up, correct and safe, and you do not have to learn how. Stop any month.", get: ["Up to 2 hours of changes a month: prices, photos, timings, text", "Backups and updates", "Uptime checks", "Reply within one working day"], not: ["New pages or features, which I quote separately", "Paid ads and social media posts"] },
];
export const service = (id: ServiceId) => SERVICES.find((s) => s.id === id)!;

/** Shown beside every price. */
export const SEPARATE = [
  { what: "Domain name", text: "Usually ₹800 to ₹1,500 a year for .in or .com. Bought in your name, so you own it." },
  { what: "Hosting, where needed", text: "Many small websites can run on a free plan. Booking systems and dashboards may need a paid one." },
  { what: "Subscriptions", text: "Payment gateways, SMS, email and WhatsApp providers bill you directly." },
  { what: "AI and API usage", text: "Charged by the provider, based on use. I estimate it in your quote." },
];

/* ---------- Calculator ---------- */
export type FeatureId = "booking" | "payments" | "cart" | "language" | "admin" | "integration";
export const CALC = {
  /** Pages covered by the starting price. Each page after that costs `extraPage`. */
  pagesIncluded: { portfolio: 1, business: 5, coaching: 8 },
  extraPage: 800,
  maxPages: 25,
  /** The top of the range is the total plus this share. */
  spread: 0.3,
  features: [
    { id: "booking", label: "Online booking", note: "Dates, times and confirmations", price: 6000, days: 4 },
    { id: "payments", label: "Online payments", note: "UPI, cards and receipts through a gateway", price: 5000, days: 3 },
    { id: "cart", label: "Menu or catalogue with cart", note: "Search, filters, order and bill", price: 8000, days: 5 },
    { id: "language", label: "Second language", note: "Hindi or another Indian language", price: 3500, days: 2 },
    { id: "admin", label: "Edit it yourself", note: "Change prices, photos and text without me", price: 6000, days: 4 },
    { id: "integration", label: "Connect other software", note: "Sheets, CRM, Tally exports, Zoho and similar", price: 5000, days: 3 },
  ] as { id: FeatureId; label: string; note: string; price: number; days: number }[],
  automations: ["whatsapp", "chatbot", "process", "dashboard"] as ServiceId[],
};

export type SiteKind = "none" | "portfolio" | "business" | "coaching";
export interface Selection {
  business: string;
  site: SiteKind;
  pages: number;
  features: FeatureId[];
  automations: ServiceId[];
  care: boolean;
}
export const BUSINESSES: { id: string; label: string; site: SiteKind; features: FeatureId[]; automations: ServiceId[]; helps: string }[] = [
  { id: "clinic", label: "Clinic or hospital", site: "business", features: ["booking"], automations: [], helps: "Patients book a doctor and a time without calling. Fees and timings are answered before they ask." },
  { id: "coaching", label: "Coaching institute", site: "coaching", features: [], automations: ["whatsapp"], helps: "Batches, faculty and results in one place. Admission enquiries arrive with the class and subject filled in." },
  { id: "gym", label: "Gym or studio", site: "business", features: ["booking"], automations: [], helps: "Memberships compared clearly, a timetable people can filter, and free trials booked at eleven at night." },
  { id: "restaurant", label: "Restaurant or café", site: "business", features: ["cart", "booking"], automations: [], helps: "Your own ordering page and table bookings, beside the apps that take a share of every order." },
  { id: "salon", label: "Salon or spa", site: "business", features: ["booking"], automations: ["whatsapp"], helps: "Clients pick a stylist and a slot, and the common questions get an instant answer on WhatsApp." },
  { id: "shop", label: "Shop or D2C brand", site: "business", features: ["cart", "payments"], automations: [], helps: "A catalogue customers can search and share, with orders that reach you on WhatsApp." },
  { id: "property", label: "Real estate", site: "business", features: ["admin"], automations: ["whatsapp"], helps: "Listings you update yourself, and enquiries that arrive with budget and area already asked." },
  { id: "office", label: "CA, law or consulting firm", site: "business", features: [], automations: ["process"], helps: "A site that earns trust, and document collection that stops needing five reminders." },
  { id: "personal", label: "Just me", site: "portfolio", features: [], automations: [], helps: "One good page that comes up when people search your name." },
  { id: "other", label: "Something else", site: "business", features: [], automations: [], helps: "Tell me how a normal day runs. I will say where software would help and where it would not." },
];

export type DemoId = "dental" | "gym" | "restaurant";
export const DEMOS: { id: DemoId; name: string; business: string; kind: string; title: string; text: string; benefits: string[]; similar: string; colour: string }[] = [
  { id: "dental", name: "Ivory Dental Studio", business: "clinic", kind: "Dental clinic", title: "Patients book without calling", text: "Choose a treatment, a dentist, a day and a free slot. Past dates and taken times cannot be picked.", benefits: ["Fees shown up front, so fewer calls that only ask the price", "The right dentist for each treatment, chosen by the site", "Confirmation with a calendar file, so fewer forgotten visits"], similar: "a clinic website like Ivory Dental Studio", colour: "#1f3a30" },
  { id: "gym", name: "FORGE Fitness Club", business: "gym", kind: "Gym", title: "Visitors turn into free trials", text: "Plans compared side by side, monthly to annual. A timetable that filters. A trial booked in two steps.", benefits: ["Annual plans show the saving, which makes them easier to sell", "Trials booked at any hour, with the class already chosen", "Classes show places left, so people decide sooner"], similar: "a gym website like FORGE Fitness Club", colour: "#cdf545" },
  { id: "restaurant", name: "Saffron & Smoke", business: "restaurant", kind: "Restaurant", title: "Orders and tables, from your own page", text: "A menu with search and veg filters, a cart that remembers, a clear bill, and table reservations by date and party size.", benefits: ["Repeat customers can order from you directly", "A bill that shows packing, delivery and GST before checkout", "Tables booked with date, time and guests already filled in"], similar: "a restaurant website like Saffron & Smoke", colour: "#4a1020" },
];

/** The little films. d and p are where the customer taps, in percent, on the wide and the phone screens. note is what the owner receives. */
export const PLAY: Record<DemoId, { d: [number, number][]; p: [number, number][]; at: string; note: [string, string] }> = {
  dental: { d: [[80, 6], [63, 55]], p: [[38, 95], [81, 44]], at: "11:42 pm", note: ["New booking", "Cleaning, Thursday 10:30 am"] },
  gym: { d: [[87, 6], [45, 71]], p: [[29, 95], [50, 74]], at: "6:05 am", note: ["New free trial", "Boxing basics, today 7:30 pm"] },
  restaurant: { d: [[91, 5], [83, 33]], p: [[28, 96], [50, 66]], at: "10:58 pm", note: ["New order, ₹2,137", "3 dishes, tomorrow 1:00 pm"] },
};

const included = (site: SiteKind) => (site === "none" ? 0 : CALC.pagesIncluded[site]);
export function preset(businessId: string): Selection {
  const b = BUSINESSES.find((x) => x.id === businessId) ?? BUSINESSES[0];
  return { business: b.id, site: b.site, pages: included(b.site), features: [...b.features], automations: [...b.automations], care: false };
}
const roundTo = (n: number, step: number) => Math.round(n / step) * step;

export function estimate(s: Selection) {
  const lines: { label: string; price: number }[] = [];
  let from = 0;
  let to = 0;
  const add = (label: string, price: number, days: [number, number]) => {
    lines.push({ label, price });
    from += days[0];
    to += days[1];
  };
  if (s.site !== "none") {
    const base = service(s.site);
    add(base.name, base.price, base.days);
    const extra = Math.max(0, s.pages - included(s.site));
    if (extra) add(`${extra} extra ${extra === 1 ? "page" : "pages"}`, extra * CALC.extraPage, [extra * 0.4, extra * 0.6]);
  }
  for (const id of s.automations) add(service(id).name, service(id).price, service(id).days);
  // Booking, payments and the rest need a website or an automation to live in.
  if (lines.length) for (const f of CALC.features) if (s.features.includes(f.id)) add(f.label, f.price, [f.days * 0.75, f.days * 1.25]);
  const low = lines.reduce((t, l) => t + l.price, 0);
  const weeks = [Math.max(1, Math.round(from / 5)), Math.max(1, Math.ceil(to / 5))];
  return {
    lines,
    low,
    high: low ? roundTo(low * (1 + CALC.spread), 500) - 1 : 0,
    monthly: s.care ? service("care").price : 0,
    time: !lines.length ? "" : weeks[0] === weeks[1] ? `about ${weeks[0]} ${weeks[0] === 1 ? "week" : "weeks"}` : `${weeks[0]} to ${weeks[1]} weeks`,
  };
}
export const demoPrice = (id: DemoId) => estimate(preset(DEMOS.find((d) => d.id === id)!.business)).low;

/** The message that opens in WhatsApp. The visitor can edit it before sending. */
export function enquiry(s: Selection, like?: DemoId) {
  const e = estimate(s);
  const b = BUSINESSES.find((x) => x.id === s.business);
  const out = ["Hi Manvik, I used the calculator on your website.", "", `Business: ${b?.label ?? "Other"}`];
  if (like) out.push(`I would like ${DEMOS.find((d) => d.id === like)!.similar}.`);
  if (s.site !== "none") out.push(`Website: ${service(s.site).name}, ${s.pages} ${s.pages === 1 ? "page" : "pages"}`);
  if (s.automations.length) out.push(`Automation: ${s.automations.map((a) => service(a).name).join(", ")}`);
  if (e.low && s.features.length) out.push(`Features: ${CALC.features.filter((f) => s.features.includes(f.id)).map((f) => f.label).join(", ")}`);
  if (s.care) out.push(`Maintenance: yes, ${inr(service("care").price)} a month`);
  if (e.low) out.push(`Estimate shown: ${inr(e.low)} to ${inr(e.high)}`);
  else if (s.care) out.push("I already have a website that needs looking after.");
  else out.push("I have not picked anything yet.");
  out.push( "", "My business name and city: ");
  return out.join("\n");
}
export const HELLO = "Hi Manvik, I found your website. I run a ";

/** Work the visitor can check, matched to what they would be buying. */
export const WORK: { need: string; title: string; text: string; href: string; link: string }[] = [
  { need: "Chatbots", title: "Sofia, a document assistant", text: "Built during an internship at Path Infotech and deployed on company servers. Every answer links to the page it came from.", href: "https://github.com/CodexManvik/Sofia-A-Chatbot-For-Realtime-Document-Insights", link: "Read the code" },
  { need: "Automation", title: "Insurance claims engine", text: "Built during an internship at Niva Bupa Health Insurance. Rules decide the clear cases and uncertain ones go to a person.", href: "https://github.com/CodexManvik/policy-automate", link: "Read the code" },
  { need: "Dashboards", title: "IntelliOps console", text: "Built in the Deloitte Capstone Programme. A live operations dashboard where every action waits for a person to approve it.", href: "/intelliops/", link: "See the project" },
  { need: "Websites", title: "Discord plugins site", text: "A full product website with a page and a download for each of eighteen plugins, checked automatically on every change.", href: "/discord-plugins/", link: "Open the website" },
];

export const FAQ: { q: string; a: string }[] = [
  { q: "Will this bring me more customers?", a: "Nobody can honestly promise you a number, and I will not. A website removes reasons to leave: it answers price, timing and location questions, and makes contacting you one tap. How many people see it depends on your Google profile, your reviews, your location and any ads you run. I set up the basics and tell you what to do next." },
  { q: "What does the price not include?", a: "Your domain name, hosting where a paid plan is needed, subscriptions such as payment gateways or WhatsApp providers, and AI or API usage. These are billed to you directly and stay in your name. I list the expected cost of each one in your quote." },
  { q: "How do I pay?", a: "For projects up to ₹25,000, half before I start and half on delivery. Larger projects are split into stages, and each stage ends with something you can open and check. We agree the payment method in the quote." },
  { q: "Are the demo businesses real clients?", a: "No. Ivory Dental Studio, FORGE and Saffron & Smoke are fictional. I built them to show what I can make for your kind of business. The bookings, carts and calculators really work, but nothing is sent anywhere." },
  { q: "I have no photos, logo or text. Can we still start?", a: "Yes. Send me what you have on WhatsApp, even rough notes and phone photos. I arrange and edit your text, and I can use licensed stock photos until you have your own. A designed logo or a photo shoot is separate." },
  { q: "Who owns the website?", a: "You do, after the final payment. The domain is registered in your name, and you get the files and the logins. If you want to move to another developer later, you can." },
  { q: "Can I make changes myself?", a: "Small text and price changes are simple if you choose the edit-it-yourself option. Otherwise send me the change, or take the monthly maintenance plan." },
  { q: "Do you meet in person?", a: "Most work happens online, over WhatsApp, calls and screen sharing, and you see a working link at every stage. I live in Ghaziabad, and I can come to your office for projects where the budget covers the time and travel." },
];
