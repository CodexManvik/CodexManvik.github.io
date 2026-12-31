import { useEffect, useState } from "react";
import { Footer } from "../components/Chrome";
import { DEMOS, preset, service, type DemoId, type ServiceId } from "../data/india";
import { useReveal, useSectionTheme } from "../hooks/motion";
import { AiWork } from "../sections/india/AiWork";
import { Calculator } from "../sections/india/Calculator";
import { IndiaContact, WhatsAppFloat } from "../sections/india/Contact";
import { IndiaHero } from "../sections/india/Hero";
import { IndiaFaq, Industries, Work } from "../sections/india/Details";
import { IndiaServices } from "../sections/india/Services";
import { Showcase } from "../sections/india/Showcase";
import { Proof, Reel } from "../sections/services/Details";
import "../services.css";
import "../india.css";
import "../hire.css";

export function IndiaPage() {
  const [pick, setPick] = useState(() => preset("clinic"));
  const [like, setLike] = useState<DemoId>();
  useReveal("india");
  useSectionTheme("india");

  const chooseDemo = (id: DemoId) => {
    setPick(preset(DEMOS.find((d) => d.id === id)!.business));
    setLike(id);
  };
  const chooseBusiness = (id: string) => {
    setPick(preset(id));
    setLike(undefined);
  };
  const chooseService = (id: ServiceId) => {
    const s = service(id);
    setLike(undefined);
    setPick((p) => {
      if (id === "care") return { ...p, site: "none", features: [], automations: [], care: true };
      if (id === "portfolio" || id === "business" || id === "coaching") {
        const b = preset(id === "portfolio" ? "personal" : id === "coaching" ? "coaching" : p.business === "personal" || p.business === "coaching" ? "other" : p.business);
        return { ...b, site: id, features: [], automations: [] };
      }
      return { ...p, site: "none", features: [], automations: [s.id], care: false };
    });
  };

  // A demo site links here as /services/india/?demo=gym#estimate. Read after mount: the HTML was built without it.
  useEffect(() => {
    try {
      localStorage.removeItem("region"); // Opening this page undoes an earlier choice of the international one.
    } catch {
      /* private mode */
    }
    const id = DEMOS.find((d) => d.id === new URLSearchParams(location.search).get("demo"))?.id;
    if (id) chooseDemo(id);
    if (id && location.hash) requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView());
  }, []);

  return (
    <div className="sv in">
      <main id="main">
        <IndiaHero />
        <IndiaServices onPick={chooseService} />
        <Calculator pick={pick} like={like} setPick={setPick} onBusiness={chooseBusiness} />
        <Showcase onPick={chooseDemo} />
        <AiWork />
        <Industries onPick={chooseBusiness} />
        <Reel />
        <Work />
        <Proof />
        <IndiaFaq />
        <IndiaContact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
