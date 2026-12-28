import { lazy, Suspense, useState, type ComponentType } from "react";

/** Loaded the same way as ServicesRoute, and for the same reason: see the note there. */
let Page: ComponentType | null = null;
export const loadIndia = () => import("./IndiaPage").then((m) => { Page = m.IndiaPage; });
const Lazy = lazy(() => loadIndia().then(() => ({ default: Page! })));

export function IndiaRoute() {
  const [Ready] = useState<ComponentType | null>(() => Page);
  if (Ready) return <Ready />;
  return (
    <Suspense fallback={<main id="main" className="s" aria-busy="true" />}>
      <Lazy />
    </Suspense>
  );
}
