import { useReveal, useSectionTheme } from "../hooks/motion";
import { Footer } from "../components/Chrome";
import { Contact } from "../sections/Contact";
import { Experience } from "../sections/Experience";
import { Hero } from "../sections/Hero";
import { Skills } from "../sections/Skills";
import { Work } from "../sections/Work";

export function HomePage() {
  useReveal("home");
  useSectionTheme("home");
  return (
    <>
      <main id="main">
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
