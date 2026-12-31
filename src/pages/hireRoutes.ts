import { lazyPage } from "./lazyPage";

export const developer = lazyPage(() => import("./DeveloperPage").then((m) => m.DeveloperPage));
export const rag = lazyPage(() => import("./RagPage").then((m) => m.RagPage));
export const cost = lazyPage(() => import("./CostPage").then((m) => m.CostPage));
