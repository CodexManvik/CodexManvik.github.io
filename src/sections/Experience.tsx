import { P } from "../data/content";

export function Experience() {
  return (
    <section className="s path" id="path" data-theme="night" aria-labelledby="path-h">
      <h2 id="path-h">Experience</h2>
      <p className="joke">Three internships and a capstone. Yes, I have seen the entry-level jobs that ask for five years.</p>
      <ol className="jobs">
        {P.jobs.map((j) => (
          <li key={j.org} className="rv">
            <time>{j.when}</time>
            <h3>{j.org}</h3>
            <p className="r">{j.role}</p>
            <p className="d">{j.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
