/**
 * Copy and numbers for the three hiring pages:
 * /services/india/ai-ml-developer/, /services/rag-chatbot-developer/ and /services/india/ai-chatbot-cost/.
 * Prices come from india.ts and services.ts, so there is one place to change them.
 */
import { CALC, inr, service, type FeatureId } from "./india.ts";

export const PAGES = {
  developer: "/services/india/ai-ml-developer/",
  rag: "/services/rag-chatbot-developer/",
  cost: "/services/india/ai-chatbot-cost/",
};
const GH = "https://github.com/CodexManvik";
type Faq = { q: string; a: string }[];

/* ---------- AI/ML developer ---------- */

export interface Question {
  q: string;
  /** The reply that should worry a buyer. */
  bad: string;
  mine: string;
  proof?: { href: string; label: string };
}
export const QUESTIONS: Question[] = [
  {
    q: "What does it do when it does not know?",
    bad: "It will always give an answer.",
    mine: "It says so, and passes the question to a person. My document assistant has a strict setting that refused 10 of the 11 test questions it should have refused. It also refused 6 it could have answered. You decide which mistake costs you more.",
    proof: { href: `${GH}/Agentic-Rag-for-Distributed-Content`, label: "Read the test results" },
  },
  {
    q: "How will you show me that it works?",
    bad: "The demo looks great.",
    mine: "With your own questions. We write a test set before launch and run it after every change, so you see how often it is right. I publish these numbers for my own projects, including the poor ones.",
    proof: { href: `${GH}/Agentic-Rag-for-Distributed-Content`, label: "See how I measure" },
  },
  {
    q: "What can the AI do without asking anyone?",
    bad: "It is fully autonomous.",
    mine: "Only what is on a list you approved. In IntelliOps, my Deloitte capstone, the AI picks from a fixed set of actions, a person approves each one, and a fix that does not hold is rolled back.",
    proof: { href: "/intelliops/", label: "See IntelliOps" },
  },
  {
    q: "What will I pay every month after launch?",
    bad: "AI is cheap, do not worry about it.",
    mine: "You get an estimate with the quote. On an insurance claims engine I cut the AI calls for each line of a bill from about 11 to 1, because calls are what you pay for.",
    proof: { href: PAGES.cost, label: "Work out a running cost" },
  },
  {
    q: "Can our data stay on our own servers?",
    bad: "Everyone uses ChatGPT, it is fine.",
    mine: "Yes. That same claims engine can run on a model on your own machine or on a cloud service, and you choose. The assistant I built at Path Infotech was deployed on the company's own servers.",
    proof: { href: `${GH}/policy-automate`, label: "Read the claims engine code" },
  },
  {
    q: "What happens if you disappear?",
    bad: "I would never do that.",
    mine: "Another developer picks it up. You get the full source code, the automated tests and a setup guide, and accounts are opened in your name from the first day.",
    proof: { href: GH, label: "Look through my code" },
  },
  {
    q: "Who have you built this for?",
    bad: "Many clients, but I cannot name any.",
    mine: "Four internships, a Deloitte capstone and my own products. I am new to freelancing, so I will not show you a wall of client logos. I show you the code, and you see your project working before the final payment.",
    proof: { href: "/#path", label: "See where I have worked" },
  },
];
export const questionList = () => ["Questions to ask an AI developer before you hire one", "", ...QUESTIONS.map((x, i) => `${i + 1}. ${x.q}\n   Worry if you hear: "${x.bad}"`), "", `From https://codexmanvik.github.io${PAGES.developer}`].join("\n");

const from = (id: Parameters<typeof service>[0]) => `from ${inr(service(id).price)}`;
export const BUILDS: { name: string; text: string; price?: string; href?: string; link?: string }[] = [
  { name: "RAG chatbots", text: "Answers from your documents, with a link to the page each answer came from.", price: from("chatbot"), href: PAGES.rag, link: "Try one" },
  { name: "WhatsApp automation", text: "Common questions answered at once, details collected before you step in.", price: from("whatsapp"), href: "/services/india/#services", link: "What is included" },
  { name: "Workflow automation", text: "One routine between Sheets, email and your other tools, done the same way every time.", price: from("process"), href: "/services/india/#services", link: "What is included" },
  { name: "Dashboards", text: "Sales, stock or fees on one screen that updates itself.", price: from("dashboard"), href: "/services/india/#services", link: "What is included" },
  { name: "LLM agents", text: "Software that works through several steps, uses your tools and stops for approval." },
  { name: "Startup MVPs", text: "Sign-in, the one feature that matters and a live link to show users or investors." },
  { name: "Document reading and OCR", text: "Invoices, forms and scans turned into checked data, with the doubtful ones sent to a person." },
  { name: "Machine learning models", text: "Image models and anomaly detection, scored against a simple baseline first." },
];

export const PLACES: { what: string; text: string }[] = [
  { what: "Remote", text: "Anywhere in India or abroad. Calls, WhatsApp and screen sharing, with a working link you can open as we go." },
  { what: "On site", text: "I live in Ghaziabad, next to Delhi and Noida. I come to your office, there or in another city, for projects where the budget covers the time and travel." },
  { what: "Price", text: "Quoted per project, not per hour. You get the scope, the price and the dates in writing before anything starts." },
  { what: "Payment", text: "Up to ₹25,000, half before and half on delivery. Above that, in stages, and each stage ends with something you can open." },
  { what: "Language", text: "English or Hindi." },
];

export const DEV_FAQ: Faq = [
  { q: "How much does it cost to hire a freelance AI developer in India?", a: `It depends on what is being built. My own starting prices are ${inr(service("chatbot").price)} for a chatbot that answers from your documents, ${inr(service("whatsapp").price)} for WhatsApp automation, ${inr(service("process").price)} for one automated workflow and ${inr(service("dashboard").price)} for a dashboard. Agents, MVPs and machine learning models are quoted after a call, because their scope varies too much for one number.` },
  { q: "Do you work with startups that only have an idea?", a: "Yes. We first cut the idea down to the one feature that proves it. If an existing tool can test it without custom code, I will tell you to use that first." },
  { q: "Should I hire a freelancer or an agency?", a: "An agency suits you if you need several people at once, or a formal support contract. A freelancer suits a project that one person can hold in their head. You talk directly to whoever writes the code, and you do not pay for the layers in between." },
  { q: "Which tools do you use?", a: "Mostly Python and FastAPI, LangGraph for agents, PostgreSQL and Redis for data, and React for screens. For AI models I have used Azure OpenAI, Groq, and open models through llama.cpp and Ollama. I pick the model after testing it on your examples." },
  { q: "Can you fix or finish an AI project someone else started?", a: "Yes. I read the code first and write down what is wrong, what is worth keeping and what the repair costs. You can take that to any developer." },
];

/* ---------- RAG chatbot developer ---------- */

export const PIPELINE: { title: string; tools: string; text: string }[] = [
  { title: "Read your files", tools: "PDF, Word, web pages, OCR", text: "Text comes out with its page number and heading attached, so a source can be shown later." },
  { title: "Find the passage", tools: "Vector and BM25 search", text: "Two searches run together. One matches meaning. The other matches exact words, such as a product code." },
  { title: "Judge the evidence", tools: "LangGraph", text: "Is this enough to answer? If not, it rewords the search and tries again, or stops." },
  { title: "Write the reply", tools: "The model you choose", text: "The model may use only the passages it was given, and marks which one supports each sentence." },
  { title: "Check the sources", tools: "Citation validation", text: "A reply with an unsupported sentence is written again. If it still fails, the bot says it does not know." },
];

export const FAILURES: { seen: string; cause: string; fix: string }[] = [
  { seen: "It answers with great confidence, and it is wrong", cause: "Nothing told it that the search came back empty.", fix: "A check on the evidence before it writes, and permission to say no." },
  { seen: "It quotes last year's price", cause: "Old and new files are both in the index.", fix: "Dates and versions stored with each passage, and old ones removed when a file is replaced." },
  { seen: "It cannot find a part number", cause: "Meaning-based search is weak at exact codes.", fix: "Keyword search running beside it." },
  { seen: "It misreads tables", cause: "The table was cut into loose lines.", fix: "Tables kept whole, with their headings repeated." },
  { seen: "It got worse after an update", cause: "Nobody was measuring.", fix: "A fixed set of test questions, run on every change." },
];

export const RAG_WORK: { title: string; relation: string; text: string; href: string; link: string }[] = [
  { title: "Sofia", relation: "Internship, Path Infotech", text: "A document assistant for staff, deployed on the company's own servers. PDFs are indexed with Azure Cognitive Search, and every answer carries clickable sources.", href: `${GH}/Sofia-A-Chatbot-For-Realtime-Document-Insights`, link: "Read the code" },
  { title: "Agentic RAG", relation: "Personal project", text: "Runs fully on local models. On its test set the fast setting found a relevant source for 20 of the 29 questions that had an answer. It is a small test, and the README says so.", href: `${GH}/Agentic-Rag-for-Distributed-Content`, link: "Read the code and results" },
  { title: "FloatChat-AI", relation: "Smart India Hackathon 2025, national semi-finalist", text: "Plain-language questions over 88,541 ocean measurements. Questions about numbers go to the database, and the rest go to semantic search.", href: `${GH}/FloatChat-AI`, link: "Read the code" },
];

export const RAG_FAQ: Faq = [
  { q: "What is a RAG chatbot?", a: "RAG stands for retrieval-augmented generation. The chatbot first searches your own documents, then writes its answer from what it found. That lets it answer about your business and show where each answer came from, which a general chatbot cannot do." },
  { q: "Do I need RAG or a fine-tuned model?", a: "Usually RAG. Fine-tuning changes how a model writes, and it is a poor way to teach facts that change. If your problem is that the bot does not know your prices or policies, you need retrieval." },
  { q: "Which AI model will you use?", a: "Whichever passes your test questions at the lowest cost. I have built with Azure OpenAI, Groq-hosted models, and open models that run on your own machine. The code keeps the model separate, so you can change it later." },
  { q: "Can my documents stay private?", a: "Yes. The search index and the model can both run on your own servers, so no document leaves them. A local model needs suitable hardware and is often weaker than the best hosted ones. I show you both on your own questions before you decide." },
  { q: "Where can the chatbot live?", a: "On your website, inside an internal tool, or behind an API that your own app calls. Slack, WhatsApp and similar channels are possible too, and I quote the connection separately." },
  { q: "How accurate will it be?", a: "I cannot promise a number before seeing your documents, and nobody honestly can. I can promise that you will know the number. We agree a set of test questions, and you see the score before you decide to launch." },
];

/* ---------- Chatbot cost ---------- */

/** Published prices per million tokens in US dollars. Source: MODEL_SOURCE, read on 31 December 2026. */
export const MODEL_SOURCE = "https://platform.claude.com/docs/en/about-claude/pricing";
export const MODELS = [
  { id: "small", label: "Small, cheap model", name: "Claude Haiku 5.5", input: 0.1, output: 0.5 },
  { id: "large", label: "Larger, stronger model", name: "Claude Sonnet 5.6", input: 2, output: 10 },
] as const;
export type ModelId = (typeof MODELS)[number]["id"];
/** What one answer uses over three AI calls (judge the evidence, write, check the sources), with the earlier chat included. */
export const TOKENS = { input: 10000, output: 800 };
/** Rounded from the reference rate in late December 2026. */
export const RUPEES_PER_DOLLAR = 92;

export const usageCost = (model: ModelId, answers: number) => {
  const m = MODELS.find((x) => x.id === model)!;
  return ((TOKENS.input * m.input + TOKENS.output * m.output) / 1e6) * answers * RUPEES_PER_DOLLAR;
};
/** Small bills are rounded up to the next rupee, larger ones to the next ten, so the page never shows less than the sum. */
export const roundUp = (n: number) => (n <= 0 ? 0 : n < 100 ? Math.ceil(n - 1e-9) : Math.ceil(n / 10 - 1e-9) * 10);

export type BotKind = "whatsapp" | "chatbot" | "both";
export const KINDS: { id: BotKind; label: string; note: string }[] = [
  { id: "whatsapp", label: "WhatsApp replies", note: "Fixed answers to your ten most common questions. No AI, so no usage bill from an AI provider." },
  { id: "chatbot", label: "AI chatbot on my website", note: "Answers in its own words, from up to 50 pages of your documents." },
  { id: "both", label: "Both", note: "WhatsApp for the common questions, the AI chatbot on your website for the rest." },
];
export const EXTRAS: { id: FeatureId; label: string; note: string }[] = [
  { id: "integration", label: "Connect other software", note: "Google Sheets, a CRM, Zoho and similar" },
  { id: "admin", label: "Edit answers yourself", note: "Change prices, files and text without me" },
  { id: "booking", label: "Take bookings", note: "Dates, times and confirmations" },
  { id: "payments", label: "Take payments", note: "UPI, cards and receipts through a gateway" },
];
export const servicesOf = (k: BotKind) => (k === "both" ? (["whatsapp", "chatbot"] as const) : ([k] as const));
export const extraPrice = (id: FeatureId) => CALC.features.find((f) => f.id === id)!.price;
export const botPrice = (k: BotKind) => servicesOf(k).reduce((t, id) => t + service(id).price, 0);

export const COST_ROWS: { what: string; text: string; price: string; time: string; run: string }[] = [
  { what: "WhatsApp replies", text: "A menu and automatic answers to 10 common questions. No AI.", price: inr(botPrice("whatsapp")), time: `${service("whatsapp").days.join(" to ")} working days`, run: "WhatsApp charges from Meta or your provider" },
  { what: "AI chatbot", text: "Answers from up to 50 pages of your documents, in English or Hindi.", price: inr(botPrice("chatbot")), time: `${service("chatbot").days.join(" to ")} working days`, run: "AI usage, and hosting where needed" },
  { what: "AI chatbot connected to your software", text: "The same, and it can look things up in a sheet or CRM.", price: inr(botPrice("chatbot") + extraPrice("integration")), time: "2 to 4 weeks", run: "AI usage, hosting, and the software you connect" },
  { what: "AI chatbot and WhatsApp replies", text: "One for your website, one for your number.", price: inr(botPrice("both")), time: "3 to 5 weeks", run: "All of the above that apply" },
  { what: "Custom assistant", text: "Staff logins, thousands of pages, private servers or an AI agent that takes actions.", price: "Quoted", time: "Agreed in the quote", run: "Estimated in the quote" },
];

export const DRIVERS: { up: string; why: string }[] = [
  { up: "Messy documents", why: "Clean text files are quick. Photographed pages, scanned tables and four versions of one price list are most of the work." },
  { up: "Actions, not only answers", why: "Reading out a refund policy is simple. Issuing the refund needs logins, limits, approvals and a record of who did what." },
  { up: "Live information", why: "Stock, order status and appointments need a connection to the software that holds them." },
  { up: "Different answers for different people", why: "Once staff and customers may see different things, every search has to respect who is asking." },
  { up: "Private hosting", why: "Keeping everything on your own servers is possible, and you then pay for the hardware and its upkeep." },
];

export const COST_FAQ: Faq = [
  { q: "How much does an AI chatbot cost in India?", a: `I charge from ${inr(service("chatbot").price)} for an AI chatbot that answers from up to 50 pages of your documents, and from ${inr(service("whatsapp").price)} for WhatsApp replies without AI. These are my own prices. Other developers and agencies set theirs differently, so compare what is included before you compare the totals.` },
  { q: "What is the monthly cost of running an AI chatbot?", a: `Three things: AI usage, hosting where it is needed, and maintenance if you want it. With the assumptions on this page, 1,000 answers cost about ${inr(roundUp(usageCost("small", 1000)))} on a small model and about ${inr(roundUp(usageCost("large", 1000)))} on a larger one. My maintenance plan is ${inr(service("care").price)} a month and optional.` },
  { q: "Can the chatbot run on my ChatGPT or Claude subscription?", a: "No. A monthly plan such as ChatGPT Plus or Claude Pro is for one person using the app. A chatbot on your website uses the provider's API, which is a separate account billed by how much text is read and written. A quiet month costs less and a busy one costs more, and I help you set a spending limit where the provider offers one. Some ready-made chatbot platforms do charge a flat monthly fee, usually with a cap on messages." },
  { q: "Why do chatbot quotes differ so much?", a: "The word covers very different things. A menu with fixed replies, an assistant that reads your documents and an agent that changes orders are three different projects. Ask each developer what happens when the bot does not know the answer, who pays for AI usage, and whether you own the code." },
  { q: "Can I build one myself for free?", a: "For a handful of fixed questions, often yes. The free WhatsApp Business app has greeting, away and quick replies. Pay a developer when the answers live in long documents, when the bot must connect to your systems, or when a wrong answer would cost you a customer." },
  { q: "Can I start small and add more later?", a: "Yes, and I recommend it. Start with the questions you answer most, read the log for a month, then pay for what people really ask." },
];

export interface CostPick { kind: BotKind; extras: FeatureId[]; answers: number; model: ModelId; care: boolean }
export const COST_START: CostPick = { kind: "chatbot", extras: [], answers: 1000, model: "large", care: false };
