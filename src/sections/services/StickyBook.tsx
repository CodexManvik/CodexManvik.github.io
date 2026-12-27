import { useEffect, useState } from "react";

/** Stays out of the way while the hero or the contact section is on screen, since both already offer the call. */
export function StickyBook() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const zones = ["#top", "#contact"].map((s) => document.querySelector(s)).filter((e): e is Element => !!e);
    if (!("IntersectionObserver" in window) || zones.length < 2) return;
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      // Below the contact section only the footer is left, so stay hidden there too.
      setShow(seen.size === 0 && zones[1].getBoundingClientRect().top > 0);
    });
    zones.forEach((z) => io.observe(z));
    return () => io.disconnect();
  }, []);
  return (
    <a className={"sv-sticky" + (show ? " on" : "")} href="#book" tabIndex={show ? undefined : -1} aria-hidden={!show}>
      Book a free 15-min call
    </a>
  );
}
