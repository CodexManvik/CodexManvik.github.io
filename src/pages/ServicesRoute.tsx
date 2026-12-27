import { lazy, Suspense, useState, type ComponentType } from "react";

/**
 * The services page is its own chunk, so other pages do not download its demos.
 * Once loadServices() has finished, the page renders straight away: the build waits for it before prerendering and
 * main.tsx waits for it before hydrating, so the HTML always matches. In-app navigation goes through Suspense.
 */
let Page: ComponentType | null = null;
export const loadServices = () => import("./ServicesPage").then((m) => { Page = m.ServicesPage; });
const Lazy = lazy(() => loadServices().then(() => ({ default: Page! })));

export function ServicesRoute() {
  const [Ready] = useState<ComponentType | null>(() => Page);
  if (Ready) return <Ready />;
  return (
    <Suspense fallback={<main id="main" className="s" aria-busy="true" />}>
      <Lazy />
    </Suspense>
  );
}
