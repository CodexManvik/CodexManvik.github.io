import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export function Letterbox() {
  return (
    <>
      <div className="bar t" aria-hidden="true" />
      <div className="bar b" aria-hidden="true" />
    </>
  );
}

export function SiteNav() {
  const [away, setAway] = useState(false);
  const { pathname } = useLocation();
  const home = pathname === "/";
  const services = /^\/services\/?$/.test(pathname);
  useEffect(() => {
    // On the home page the badge stays over the hero; elsewhere it must clear the page's first line, so it leaves almost at once.
    const onScroll = () => setAway(window.scrollY > (home ? window.innerHeight * 0.5 : 24));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);
  return (
    <header className="top">
      <a href="/#top" className={"mark" + (away ? " away" : "")} aria-label={home ? "Manvik Talwar, back to top" : "Manvik Talwar, home page"}>
        MT
      </a>
      <nav aria-label="Sections">
        <a href="/#work">Projects</a>
        <a href="/services/" className="keep" aria-current={services ? "page" : undefined}>
          Services
        </a>
        <a href="/#path">Experience</a>
        <a href="/#about">Skills</a>
        <a href={services ? "#contact" : "/#hello"}>Contact</a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <span>Manvik Talwar, 2026</span>
      <a href="/services/">Services</a>
      <Link to="/certifications/">All certifications</Link>
    </footer>
  );
}
