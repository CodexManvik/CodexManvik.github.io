import { P } from "./content";
import { COST_FAQ, DEV_FAQ, PAGES, RAG_FAQ } from "./hire";
import { FAQ as IN_FAQ, SERVICES as IN_SERVICES, PHONE, inr, service, type ServiceId } from "./india";
import { FAQ, SERVICES } from "./services";

/** Build-time only: scripts/prerender.mjs puts this in the <head> of /services/. Built from the visible copy so the two cannot drift apart. */
const SITE = "https://codexmanvik.github.io";
const url = `${SITE}/services/`;
const person = { "@id": `${SITE}/#person` };
const lowest = Math.min(...SERVICES.map((s) => s.price));

export const servicesMeta = {
  title: "Freelance AI Developer: Automation, Chatbots & Custom Software | Manvik Talwar",
  description: `Hire a freelance AI developer for chatbots, workflow automation, document processing and MVPs. Fixed quotes from $${lowest} for clients in the US, UK, Canada and Australia.`,
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: "AI automation and custom software development services",
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${url}#service` },
        inLanguage: "en",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: P.name, item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Services", item: url },
          ],
        },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "Freelance AI automation and custom software development",
        serviceType: "AI automation and custom software development",
        url,
        provider: person,
        areaServed: ["United States", "United Kingdom", "Canada", "Australia"].map((name) => ({ "@type": "Country", name })),
        audience: { "@type": "BusinessAudience", audienceType: "Business owners and startup founders" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services and starting prices",
          itemListElement: SERVICES.map((s) => ({
            "@type": "Offer",
            priceSpecification: { "@type": "PriceSpecification", minPrice: s.price, priceCurrency: "USD" },
            itemOffered: { "@type": "Service", name: s.name, description: s.solution, provider: person },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  },
};

const indiaUrl = `${SITE}/services/india/`;
/** The same for /services/india/. The demo businesses are left out on purpose: they are fictional. */
export const indiaMeta = {
  title: "Website Developer & WhatsApp Automation for Small Business in India | Manvik Talwar",
  description: `Websites from ₹${Math.min(...IN_SERVICES.filter((s) => !s.monthly).map((s) => s.price)).toLocaleString("en-IN")} for clinics, gyms, restaurants and coaching institutes in India. WhatsApp automation and chatbots too. Try three live demos and get a price.`,
  image: `${SITE}/services/india/og.png`,
  imageAlt: "Three demo websites: a dental clinic, a gym and a restaurant",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${indiaUrl}#page`,
        url: indiaUrl,
        name: "Websites and automation for Indian businesses",
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${indiaUrl}#service` },
        inLanguage: "en-IN",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: P.name, item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Services", item: url },
            { "@type": "ListItem", position: 3, name: "India", item: indiaUrl },
          ],
        },
      },
      {
        "@type": "Service",
        "@id": `${indiaUrl}#service`,
        name: "Website development and business automation in India",
        serviceType: "Website development and business automation",
        url: indiaUrl,
        provider: person,
        areaServed: { "@type": "Country", name: "India" },
        availableChannel: { "@type": "ServiceChannel", servicePhone: { "@type": "ContactPoint", telephone: PHONE, availableLanguage: ["English", "Hindi"] } },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services and starting prices",
          itemListElement: IN_SERVICES.map((s) => ({
            "@type": "Offer",
            priceSpecification: { "@type": s.monthly ? "UnitPriceSpecification" : "PriceSpecification", minPrice: s.price, priceCurrency: "INR", ...(s.monthly && { unitCode: "MON" }) },
            itemOffered: { "@type": "Service", name: s.name, description: s.why, provider: person },
          })),
        },
      },
      { "@type": "FAQPage", "@id": `${indiaUrl}#faq`, mainEntity: IN_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  },
};

/** The three hiring pages. */
const hirePage = (o: { path: string; title: string; description: string; name: string; service: string; country?: string; crumbs: [string, string][]; faq: { q: string; a: string }[]; offers: object }) => {
  const page = SITE + o.path;
  const provider = { "@type": "Person", ...person, name: P.name, url: `${SITE}/`, jobTitle: "Freelance AI/ML developer", address: { "@type": "PostalAddress", addressLocality: "Ghaziabad", addressRegion: "Uttar Pradesh", addressCountry: "IN" } };
  return {
    title: o.title,
    description: o.description,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${page}#page`,
          url: page,
          name: o.name,
          isPartOf: { "@id": `${SITE}/#website` },
          about: { "@id": `${page}#service` },
          inLanguage: o.country ? "en-IN" : "en",
          datePublished: "2026-12-31",
          breadcrumb: { "@type": "BreadcrumbList", itemListElement: ([[P.name, "/"], ["Services", "/services/"], ...o.crumbs, [o.name, o.path]] as [string, string][]).map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + path })) },
        },
        { "@type": "Service", "@id": `${page}#service`, name: o.service, serviceType: o.service, url: page, provider, areaServed: o.country ? { "@type": "Country", name: o.country } : "Worldwide", offers: o.offers },
        { "@type": "FAQPage", "@id": `${page}#faq`, mainEntity: o.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      ],
    },
  };
};
const offer = (name: string, minPrice: number, priceCurrency: string) => ({ "@type": "Offer", name, priceSpecification: { "@type": "PriceSpecification", minPrice, priceCurrency } });
const rupees = (ids: ServiceId[]) => ids.map((id) => offer(service(id).name, service(id).price, "INR"));
const INDIA: [string, string][] = [["India", "/services/india/"]];

export const developerMeta = hirePage({
  path: PAGES.developer,
  title: "Freelance AI/ML Developer in India for RAG, Agents & MVPs | Manvik Talwar",
  description: "Hire Manvik Talwar, a freelance AI/ML developer in Ghaziabad, Delhi NCR, working remotely anywhere. RAG chatbots, LLM agents, automation and startup MVPs, with code you can read first.",
  name: "Freelance AI/ML developer in India",
  service: "Freelance AI and machine learning development",
  country: "India",
  crumbs: INDIA,
  faq: DEV_FAQ,
  offers: rupees(["chatbot", "whatsapp", "process", "dashboard"]),
});
export const costMeta = hirePage({
  path: PAGES.cost,
  title: "AI Chatbot Cost in India: Prices, Running Costs & Calculator | Manvik Talwar",
  description: `What an AI chatbot costs in India: from ${inr(service("chatbot").price)} to build, plus monthly AI usage. A price table, a calculator with running costs, and what pushes a quote up.`,
  name: "AI chatbot cost in India",
  service: "AI chatbot development",
  country: "India",
  crumbs: INDIA,
  faq: COST_FAQ,
  offers: rupees(["chatbot", "whatsapp"]),
});
const rag = SERVICES.find((s) => s.id === "chatbots")!;
export const ragMeta = hirePage({
  path: PAGES.rag,
  title: "Freelance RAG Chatbot Developer: Answers With Sources | Manvik Talwar",
  description: `Hire a freelance RAG chatbot developer. Chatbots that answer from your documents, cite the page and admit what they do not know. Try a live demo. From $${rag.price}.`,
  name: "RAG chatbot developer",
  service: "RAG chatbot development",
  crumbs: [],
  faq: RAG_FAQ,
  offers: offer(rag.name, rag.price, "USD"),
});
