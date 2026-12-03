import { Link } from "react-router-dom";
import { P } from "../data/content";

export function Contact() {
  return (
    <section className="s hello" id="hello" data-theme="gold" aria-labelledby="hello-h">
      <h2 id="hello-h">Say hello</h2>
      <p className="joke">Yes, I reply to emails. I know, it is rare in this market.</p>
      <a className="mail" href={`mailto:${P.email}`}>
        {P.email}
      </a>
      <p className="links">
        <a href={P.github} rel="noopener">
          GitHub
        </a>
        <a href={P.linkedin} rel="noopener">
          LinkedIn
        </a>
        <a href={P.leetcode} rel="noopener">
          LeetCode
        </a>
        <a href={P.resume}>Resume (PDF)</a>
        <Link to="/certifications/" className="certlink">
          Certifications
        </Link>
      </p>
    </section>
  );
}
