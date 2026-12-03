import { ART } from "../data/art";

/** Project diagrams are static, trusted SVG strings authored in data/art.ts. */
export function Art({ id, className }: { id: string; className?: string }) {
  return <div className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: ART[id] ?? "" }} />;
}
