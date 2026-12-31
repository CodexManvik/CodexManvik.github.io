import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Letterbox, SiteNav } from "./components/Chrome";
import { CertificationsPage } from "./pages/CertificationsPage";
import { cost, developer, rag } from "./pages/hireRoutes";
import { HomePage } from "./pages/HomePage";
import { IndiaRoute } from "./pages/IndiaRoute";
import { ServicesRoute } from "./pages/ServicesRoute";

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Letterbox />
      <SiteNav />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/certifications" element={<CertificationsPage />} />
        <Route path="/services" element={<ServicesRoute />} />
        <Route path="/services/india" element={<IndiaRoute />} />
        <Route path="/services/india/ai-ml-developer" element={<developer.Route />} />
        <Route path="/services/india/ai-chatbot-cost" element={<cost.Route />} />
        <Route path="/services/rag-chatbot-developer" element={<rag.Route />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}
