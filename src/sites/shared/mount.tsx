import type { ComponentType } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { themeCss, type SiteBase } from "./util";

/** Starts a demo site. The built page already has its HTML, title and colours; the dev server gets them here. */
export function mount(App: ComponentType, site: SiteBase) {
  const root = document.getElementById("root")!;
  if (root.firstElementChild) {
    hydrateRoot(root, <App />);
    return;
  }
  document.title = site.meta.title;
  const style = document.createElement("style");
  style.textContent = themeCss(site);
  document.head.append(style);
  createRoot(root).render(<App />);
}
