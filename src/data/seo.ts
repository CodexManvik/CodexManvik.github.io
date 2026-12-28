import { P } from "./content";
import { FAQ as IN_FAQ, SERVICES as IN_SERVICES, PHONE } from "./india";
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
