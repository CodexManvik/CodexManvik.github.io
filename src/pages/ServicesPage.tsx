import { useState } from "react";
import { Footer } from "../components/Chrome";
import type { DemoId } from "../data/services";
import { useReveal, useSectionTheme } from "../hooks/motion";
import { Cases } from "../sections/services/Cases";
import { Contact } from "../sections/services/Contact";
import { Demos } from "../sections/services/Demos";
import { Faq, Proof, Reel } from "../sections/services/Details";
import { ServicesHero } from "../sections/services/Hero";
import { PriceList } from "../sections/services/PriceList";
import { Websites } from "../sections/services/Websites";
import { StickyBook } from "../sections/services/StickyBook";
import "../services.css";
import "../india.css";

export function ServicesPage() {
  const [service, setService] = useState("");
  const [demo, setDemo] = useState<DemoId>("extract");
  useReveal("services");
  useSectionTheme("services");
  return (
    <div className="sv">
      <main id="main">
        <ServicesHero onDemo={setDemo} />
        <PriceList onQuote={setService} onDemo={setDemo} />
        <Demos demo={demo} onDemo={setDemo} />
        <Websites onQuote={() => setService("")} />
        <Cases onQuote={setService} />
        <Reel />
        <Proof />
        <Faq />
        <Contact service={service} onService={setService} />
      </main>
      <Footer />
      <StickyBook />
    </div>
  );
}
