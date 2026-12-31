import { lazy, Suspense, useState, type ComponentType } from "react";

/** The pattern of ServicesRoute, for any page: the build and main.tsx wait for load(), so the first render matches the prerendered HTML. */
export function lazyPage(get: () => Promise<ComponentType>) {
  let Page: ComponentType | null = null;
  const load = () => get().then((c) => { Page = c; });
  const Lazy = lazy(() => load().then(() => ({ default: Page! })));
  function Route() {
    const [Ready] = useState<ComponentType | null>(() => Page);
    if (Ready) return <Ready />;
    return (
      <Suspense fallback={<main id="main" className="s" aria-busy="true" />}>
        <Lazy />
      </Suspense>
    );
  }
  return { load, Route };
}
