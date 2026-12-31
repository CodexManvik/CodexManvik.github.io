/* Everything a client reads on /services/, plus the two settings that connect booking and the enquiry form. */

/**
 * SETTINGS. Both are optional: while they are empty, the page writes a ready-to-send email instead.
 * calendlyUrl:  your event link, for example "https://calendly.com/your-name/15min"
 * formEndpoint: a form service URL that accepts JSON, for example "https://formspree.io/f/xxxxxxxx"
 */
export const SETTINGS: { calendlyUrl: string; formEndpoint: string } = {
  calendlyUrl: "",
  formEndpoint: "",
};

/** A mistyped booking link falls back to the call request form instead of showing a broken calendar. */
export const calendlyUrl = /^https:\/\/calendly\.com\/[\w-]+(\/[\w-]+)?\/?(\?.*)?$/.test(SETTINGS.calendlyUrl) ? SETTINGS.calendlyUrl : null;
export const formEndpoint = /^https:\/\/\S+$/.test(SETTINGS.formEndpoint) ? SETTINGS.formEndpoint : null;

export type DemoId = "extract" | "ask" | "run";
export interface Service {
  id: string;
  name: string;
  price: number;
  time: string;
  problem: string;
  solution: string;
  get: string[];
  tech: string[];
  demo?: { id: DemoId; label: string };
}

export const SERVICES: Service[] = [
  {
    id: "chatbots",
    name: "Custom AI chatbots & RAG systems",
    price: 250,
    time: "1 to 3 weeks",
    problem: "Your team answers the same questions every day, and the answers are buried in PDFs, help pages and old email threads.",
    solution: "A chatbot that answers from your own documents, links every answer to its source, and says so when it does not know.",
    get: ["A chatbot for your website or your internal team", "Your documents loaded, with a simple way to add more", "A set of test questions that shows how often it is right", "Setup guide and full source code"],
    tech: ["Python", "FastAPI", "LangGraph", "Azure OpenAI or a local model", "vector and keyword search"],
    demo: { id: "ask", label: "Ask a sample handbook" },
  },
  {
    id: "agents",
    name: "AI agents & workflow automation",
    price: 300,
    time: "1 to 3 weeks",
    problem: "Someone on your team copies information between inboxes, spreadsheets and apps for hours each week.",
    solution: "Software that does those steps in order, stops to ask a person before anything risky, and keeps a record of what it did.",
    get: ["One workflow automated from start to finish", "Approval steps wherever you want a human to decide", "An activity log, and alerts when something fails", "Walkthrough call and full source code"],
    tech: ["Python", "LangGraph", "MCP", "Redis", "the apps you already use"],
    demo: { id: "run", label: "Run a sample workflow" },
  },
  {
    id: "documents",
    name: "Document processing & OCR",
    price: 200,
    time: "1 to 2 weeks",
    problem: "Invoices, forms and scans arrive as files, and someone has to type them into another system.",
    solution: "A tool that reads the files, pulls out the fields you need, checks the numbers, and sends the doubtful ones to a person.",
    get: ["Extraction for one document type", "Checks for totals, dates and missing fields", "Export to a spreadsheet, a database or your own system", "Accuracy measured on your own sample files"],
    tech: ["Python", "OCR", "AI models with fixed-format output", "FastAPI", "PostgreSQL"],
    demo: { id: "extract", label: "Read a sample invoice" },
  },
  {
    id: "mvp",
    name: "AI SaaS MVP development",
    price: 600,
    time: "3 to 6 weeks",
    problem: "You have a product idea, and you need something real to show users or investors before you spend serious money.",
    solution: "The smallest version that proves the idea: sign-in, the one feature that matters, and a live link you can share.",
    get: ["A working web app with user accounts", "The core AI feature, built and tested", "Deployed on hosting that you control", "Code written so another developer can take over"],
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Docker"],
  },
  {
    id: "apis",
    name: "Backend APIs & integrations",
    price: 150,
    time: "3 to 10 days",
    problem: "Your tools do not talk to each other, or your app gets slower every time your data grows.",
    solution: "A clean API that connects them, or a repair of the slow parts, with documentation your next developer can follow.",
    get: ["An API or integration that is tested and deployed", "Clear documentation with examples", "Sensible handling of errors and retries", "Database tuning where it is needed"],
    tech: ["FastAPI", "Rust", "PostgreSQL", "Redis", "Docker"],
  },
  {
    id: "websites",
    name: "Business websites",
    price: 150,
    time: "1 to 2 weeks",
    problem: "Your site is slow, out of date, or does not give visitors a clear way to contact you.",
    solution: "A fast site that explains what you do, works properly on phones, and makes it easy to get in touch.",
    get: ["Up to five pages, designed for mobile first", "Contact form or booking link", "Basic search setup: titles, descriptions and a sitemap", "Hosting set up in your own name"],
    tech: ["React", "Astro", "TypeScript", "static hosting"],
  },
  {
    id: "python",
    name: "Python automation",
    price: 75,
    time: "2 to 5 days",
    problem: "There is a report, a file clean-up or a data export that you redo by hand every week.",
    solution: "A script that does it in one click, or on a schedule, and tells you if anything goes wrong.",
    get: ["One script that does one job well", "Runs on your computer or on a schedule", "Plain-English instructions", "Full source code"],
    tech: ["Python", "pandas", "Excel and CSV files", "web APIs"],
  },
  {
    id: "debugging",
    name: "AI application debugging",
    price: 75,
    time: "1 to 3 days",
    problem: "Your AI feature gives wrong answers, breaks its output format, runs slowly or costs more than it should.",
    solution: "I find the cause, fix it or tell you exactly what the fix involves, and leave a test behind so it does not come back.",
    get: ["A written diagnosis in plain language", "A fix for the agreed issue", "A test that catches the problem if it returns", "Advice on cost and speed"],
    tech: ["Python", "LangGraph", "llama.cpp", "RAG evaluation", "prompt and output checks"],
  },
];

export const usd = (n: number) => "$" + n.toLocaleString("en-US");

/** relation says exactly whose work this was. None of these are freelance client projects. */
export interface Case {
  id: string;
  title: string;
  relation: string;
  problem: string;
  solution: string;
  results: string[];
  figure: { kind: "bars"; before: number; after: number; unit: string; label: string; ticks?: boolean } | { kind: "line"; text: string; label: string };
  service: string;
  link?: { href: string; label: string };
}

export const CASES: Case[] = [
  {
    id: "claims",
    title: "Insurance claims, read and checked",
    relation: "Internship project, Niva Bupa Health Insurance",
    problem: "Every health claim has to be checked against policy rules, waiting periods and exclusions, and part of the evidence is a hospital discharge summary written in free text.",
    solution: "A seven-step pipeline. Fixed rules make most of the decisions, an AI model reads the discharge summary, and anything uncertain goes to a human reviewer.",
    results: ["AI calls for each line of a bill cut from about 11 to 1 by checking the rules in one batch", "Unclear claims go to a review queue instead of getting an automatic verdict", "77 automated tests"],
    figure: { kind: "bars", before: 11, after: 1, unit: "AI calls", label: "AI calls per line of a bill", ticks: true },
    service: "documents",
    link: { href: "https://github.com/CodexManvik/policy-automate", label: "See the code" },
  },
  {
    id: "intelliops",
    title: "Fixing servers, with a human saying yes",
    relation: "Capstone project, Deloitte Capstone Programme",
    problem: "When a system fails, one fault can set off hundreds of alerts. People lose time working out which one matters before they can start fixing it.",
    solution: "A platform that groups alerts into incidents, ranks the likely causes and suggests a fix from an approved list. A person approves every action, and it can be rolled back automatically.",
    results: ["Rebuilt from Python to Rust: idle memory fell from about 500 MiB to 111 MiB", "The AI can only choose from a fixed list of safe actions", "Every action is written to an audit trail"],
    figure: { kind: "bars", before: 500, after: 111, unit: "MiB", label: "Memory used while idle" },
    service: "agents",
    link: { href: "https://codexmanvik.github.io/intelliops/", label: "See the project site" },
  },
  {
    id: "sofia",
    title: "Staff questions, answered with sources",
    relation: "Internship project, Path Infotech",
    problem: "Staff had to search through internal policy documents to answer everyday questions.",
    solution: "An assistant that answers from the company's own PDFs and links each answer to the document it came from.",
    results: ["Every answer links to its source, so staff can check it", "Deployed on the company's own servers"],
    figure: { kind: "line", text: "Every answer cites its source", label: "The rule the assistant was built around" },
    service: "chatbots",
  },
  {
    id: "interview",
    title: "A practice interview, live on the web",
    relation: "Team project, built with Archit Badoni",
    problem: "Practising for an interview alone, or with one chatbot, feels nothing like facing a panel.",
    solution: "A web app with three AI interviewers who take turns, each with a separate voice. Questions come from your resume and the job description.",
    results: ["Live and open for anyone to try", "Video analysis runs in the browser, so footage never leaves your computer", "More than 1,250 automated tests"],
    figure: { kind: "line", text: "Idea to live product", label: "The same path as an MVP build" },
    service: "mvp",
    link: { href: "https://interview-mirror-hy2n.vercel.app", label: "Try it live" },
  },
];

export const STEPS: { title: string; text: string; time: string }[] = [
  { title: "Discovery call", time: "15 minutes, free", text: "You describe the problem. I tell you whether software is the right answer, and roughly what it would cost." },
  { title: "Scope and quotation", time: "In writing", text: "You get a short document with what I will build, what is left out, the price and the dates. Nothing starts until you agree." },
  { title: "Development", time: "Regular updates", text: "You see working versions along the way, so there are no surprises at the end." },
  { title: "Review and testing", time: "Two rounds of changes", text: "You try it with your real cases. I fix what is wrong and adjust what does not fit." },
  { title: "Delivery and support", time: "14 days of fixes", text: "You get the code, the setup guide and a walkthrough. I fix bugs in the agreed scope for 14 days at no charge." },
];

/** Facts taken from the certificates in public/certifications and from public repositories. */
export const PROOF = {
  courses: [
    { title: "Deep Learning, IIT Ropar (NPTEL)", note: "88%, top 5% of 3,322 certified", href: "/certifications/Deep Learning.pdf" },
    { title: "Design and Analysis of Algorithms, NPTEL", note: "75%, top 5% of 1,696 certified", href: "/certifications/Design and Analysis of Algorithms.pdf" },
    { title: "Azure AI: Document Intelligence, Microsoft", note: "Reading documents and searching them", href: "/certifications/Microsoft Azure AI Fundamentals- Document Intelligence.pdf" },
    { title: "System Administration II, Red Hat Academy", note: "Linux servers, networking and security", href: "/certifications/Red Hat System Administration II (RH134).pdf" },
  ],
  open: [
    { title: "Aethel", text: "A desktop AI agent for Windows that asks before it acts and can undo what it did. More than 1,000 tests.", href: "https://github.com/CodexManvik/Aethel" },
    { title: "Agentic RAG", text: "A document assistant that checks its own citations and declines to answer when the evidence is weak.", href: "https://github.com/CodexManvik/Agentic-Rag-for-Distributed-Content" },
    { title: "Discord plugins", text: "Eighteen free plugins, a website for them, and automatic checks on every change.", href: "https://github.com/CodexManvik/discord-plugins" },
  ],
};

export const FAQ: { q: string; a: string }[] = [
  { q: "How does pricing work?", a: "The prices on this page are starting prices in US dollars for a small, clearly defined version. After the call you get a written quote with a fixed scope and a fixed price. If you want something added later, I quote it separately before doing it." },
  { q: "How long will my project take?", a: "Small scripts and fixes take days. Chatbots, workflows and document tools usually take one to three weeks, and an MVP takes three to six. Your quote has its own dates, and they depend on scope and on how quickly I get access and feedback." },
  { q: "How many revisions are included?", a: "Two rounds of changes within the agreed scope. Bugs do not count as revisions. If something does not work the way the quote says it should, I fix it." },
  { q: "Who owns the source code?", a: "You do, once the final payment is made. You get the full code and the setup guide. Open-source libraries keep their own licences, and I tell you which ones I used." },
  { q: "Will you keep my information confidential?", a: "Yes. I am happy to sign your NDA before you share anything sensitive. I do not publish client work or name clients without written permission. If your data should not leave your systems, I can build with AI models that run on your own servers." },
  { q: "How do payments work?", a: "For projects up to $300, half is due before I start and half on delivery. Larger projects are split into milestones, and each one is tied to something you can see working. We agree the payment method in the quote." },
  { q: "Do you work with clients outside India?", a: "Yes. I work remotely with clients anywhere, and this page is written for the US, UK, Canada and Australia. I am in Ghaziabad, India, so calls usually land in your morning, or in your afternoon if you are in Australia. Between calls I work in writing, so you always have a record of what was decided." },
  { q: "What happens after delivery?", a: "I fix bugs in the agreed scope for 14 days at no charge. After that you can book small fixes as you need them, or ask for a quote on the next version. Because you have the code and the guide, you are never locked in to me." },
  { q: "Are there running costs?", a: "Sometimes. Hosting and AI services such as OpenAI bill you directly, based on use. I estimate those costs in your quote, and I can use models that run on your own hardware if you would rather avoid a monthly bill." },
];

export const BUDGETS = ["Under $150", "$150 to $300", "$300 to $600", "$600 to $1,500", "Over $1,500", "Not sure yet"];
export const TIMELINES = ["As soon as possible", "Within a month", "In one to three months", "No fixed date"];
