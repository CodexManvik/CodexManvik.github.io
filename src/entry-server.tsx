import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { loadServices } from "./pages/ServicesRoute";

export { servicesMeta } from "./data/seo";
export { loadServices };

/** Build-time only: scripts/prerender.mjs writes this HTML into dist so crawlers that skip JS still see content. */
export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
}
