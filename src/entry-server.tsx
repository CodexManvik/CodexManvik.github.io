import type { ComponentType } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { cost, developer, rag } from "./pages/hireRoutes";
import { loadIndia } from "./pages/IndiaRoute";
import { loadServices } from "./pages/ServicesRoute";
import { App as Dental } from "./sites/dental/App";
import { site as dental } from "./sites/dental/config";
import { App as Gym } from "./sites/gym/App";
import { site as gym } from "./sites/gym/config";
import { App as Restaurant } from "./sites/restaurant/App";
import { site as restaurant } from "./sites/restaurant/config";
import { themeCss, type SiteBase } from "./sites/shared/util";

export { costMeta, developerMeta, indiaMeta, ragMeta, servicesMeta } from "./data/seo";
export const loadPages = () => Promise.all([loadServices(), loadIndia(), developer.load(), rag.load(), cost.load()]);

/** Build-time only: scripts/prerender.mjs writes this HTML into dist so crawlers that skip JS still see content. */
export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
}

/** The demo sites are separate pages with their own scripts and styles. */
export const demoSites = ([[Dental, dental], [Gym, gym], [Restaurant, restaurant]] as [ComponentType, SiteBase][]).map(([Site, site]) => ({ site, css: themeCss(site), html: () => renderToString(<Site />) }));
