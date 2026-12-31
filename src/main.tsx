import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import { cost, developer, rag } from "./pages/hireRoutes";
import { loadIndia } from "./pages/IndiaRoute";
import { loadServices } from "./pages/ServicesRoute";

// Old HashRouter links (/#/certifications) still land on the right page.
const oldLink = location.hash.startsWith("#/");
if (oldLink) history.replaceState(null, "", location.hash.slice(1));

function start() {
  const app = (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
  const root = document.getElementById("root")!;
  // Prerendered pages hydrate so the painted HTML is kept; the dev server and 404.html have no markup to reuse,
  // and an old link lands on the home page HTML while showing another page.
  if (root.firstElementChild && !oldLink) hydrateRoot(root, app);
  else createRoot(root).render(app);
}

// The services pages have their own chunks, and hydration must match the prerendered HTML, so fetch the chunk first.
// This is a promise and not a top-level await: that chunk imports this one, and awaiting it here would deadlock.
const chunks: Record<string, () => Promise<unknown>> = {
  "/services": loadServices,
  "/services/india": loadIndia,
  "/services/india/ai-ml-developer": developer.load,
  "/services/india/ai-chatbot-cost": cost.load,
  "/services/rag-chatbot-developer": rag.load,
};
const chunk = chunks[location.pathname.replace(/\/$/, "")];
if (chunk) chunk().then(start, start);
else start();
