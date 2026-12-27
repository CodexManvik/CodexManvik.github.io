import { P } from "./content";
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
