import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { CHECKS, EDU, JOBS, LINKS, MORE, NAV, PROJECTS, SKILLS } from "./data";

const cv = (c: string) => ({ "--c": c }) as CSSProperties;

function Tags({ items, c }: { items: string[]; c: string }) {
  return (
    <ul className="tags" style={cv(c)}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function SectionHead({ c, children }: { c: string; children: ReactNode }) {
  return (
    <div className="sh" style={cv(c)}>
      <span />
      <h2>{children}</h2>
    </div>
  );
}

export function Sidebar({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  return (
    <aside className="side">
      <div className="side-top">
        <div className="side-bar">
          <strong className="logo">Akshitha K.</strong>
          <button className="theme" type="button" onClick={onToggle}>
            {dark ? "Light mode" : "Dark mode"}
          </button>
        </div>
        <h1>Sree Sesha Akshitha Kuruganti</h1>
        <p className="lede">
          I’m a front-end engineer who builds production React and TypeScript applications,
          connects them to REST APIs, and tests them until they’re dependable.
        </p>
        <div className="btns">
          <a className="btn solid" href="#contact">Get in touch</a>
          <a className="btn solid" href="/api/resume/download" download="Akshitha-Kuruganti-Resume.pdf">Download resume</a>
          <a className="btn" href={LINKS.github} rel="noopener">GitHub</a>
          <a className="btn" href={LINKS.linkedin} rel="noopener">LinkedIn</a>
        </div>
      </div>
      <nav aria-label="Sections" className="side-nav">
        {NAV.map(([id, label, c]) => (
          <a key={id} href={`#${id}`} style={cv(c)}>
            <i aria-hidden="true" />
            {label}
          </a>
        ))}
      </nav>
      <p className="side-foot">© Sree Sesha Akshitha Kuruganti</p>
    </aside>
  );
}

export function CheckPanel() {
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => clearTimeout(timer.current), []);

  const start = () => {
    if (running) return;
    setCount(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(CHECKS.length);
      return;
    }
    setRunning(true);
    let i = 0;
    const next = () => {
      i += 1;
      setCount(i);
      if (i < CHECKS.length) timer.current = window.setTimeout(next, 450);
      else setRunning(false);
    };
    next();
  };

  const finished = count === CHECKS.length;

  return (
    <div className="panel">
      <div className="panel-head">
        <p>What my work at Techsophy has covered. Run the checks to see.</p>
        <button className="btn c solid" style={cv("var(--violet)")} type="button" disabled={running} onClick={start}>
          {finished ? "Run again" : "Run checks"}
        </button>
      </div>
      <ul className="tests" aria-live="polite">
        {CHECKS.map((k, i) => {
          const done = i < count;
          return (
            <li key={k.t} className={done ? "done" : ""} style={cv(k.c)}>
              <span className="mark" aria-hidden="true">{done ? "✓" : ""}</span>
              <span>{k.t}</span>
            </li>
          );
        })}
      </ul>
      <p className="summary">{finished ? `${CHECKS.length} of ${CHECKS.length} checks passed.` : ""}</p>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience">
      <SectionHead c="var(--violet)">Experience</SectionHead>
      <div className="grid wide">
      {JOBS.map((j) => (
        <article className="card" key={j.title} style={cv(j.c)}>
          <span className="when">{j.when}</span>
          <h3>{j.title}</h3>
          <p className="sub">{j.place}</p>
          <List items={j.points} />
        </article>
      ))}
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects">
      <SectionHead c="var(--coral)">Projects</SectionHead>
      <div className="grid wide">
      {PROJECTS.map((p) => (
        <article className="card" key={p.title} style={cv(p.c)}>
          <h3>{p.title}</h3>
          <Tags items={p.tags} c={p.c} />
          {p.intro && <p style={{ margin: "0 0 8px" }}>{p.intro}</p>}
          <List items={p.points} />
        </article>
      ))}
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills">
      <SectionHead c="var(--teal)">Skills</SectionHead>
      <div className="grid">
        {SKILLS.map((s) => (
          <div className="card" key={s.name} style={cv(s.c)}>
            <h3>{s.name}</h3>
            <Tags items={s.items} c={s.c} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education">
      <SectionHead c="var(--amber)">Education</SectionHead>
      <div className="grid wide">
      {EDU.map((e) => (
        <article className="card" key={e.title} style={cv(e.c)}>
          <span className="when">{e.when}</span>
          <h3>{e.title}</h3>
          <p className="sub">{e.sub}</p>
          <p style={{ margin: 0 }}>{e.extra}</p>
          {e.coursework && <p style={{ margin: "8px 0 0" }}>Coursework: {e.coursework}</p>}
        </article>
      ))}
      </div>
    </section>
  );
}

export function More() {
  return (
    <section id="more">
      <SectionHead c="var(--pink)">More about me</SectionHead>
      <div className="grid more-grid">
        <div className="card" style={cv("var(--violet)")}>
          <h3>Certifications</h3>
          <List items={MORE.certifications} />
        </div>
        <div className="card" style={cv("var(--coral)")}>
          <h3>Achievements</h3>
          <List items={MORE.achievements} />
        </div>
        <div className="card" style={cv("var(--teal)")}>
          <h3>Workshops and hackathons</h3>
          <List items={MORE.activities} />
        </div>
        <div className="card" style={cv("var(--sky)")}>
          <h3>Languages I speak</h3>
          <Tags items={MORE.spoken} c="var(--sky)" />
        </div>
        <div className="card" style={cv("var(--amber)")}>
          <h3>Strengths</h3>
          <Tags items={MORE.strengths} c="var(--amber)" />
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact">
      <SectionHead c="var(--sky)">Contact</SectionHead>
      <p>I’m open to front-end roles. The quickest way to reach me is email.</p>
      <div className="btns" style={cv("var(--sky)")}>
        <a className="btn c solid" href={LINKS.email}>akshitha.kuruganti@gmail.com</a>
        <a className="btn c" href={LINKS.linkedin} rel="noopener">LinkedIn</a>
        <a className="btn c" href={LINKS.github} rel="noopener">GitHub</a>
      </div>
    </section>
  );
}