import type { Metadata } from "next";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description: "Software and research projects by Rafat Azad.",
};

export default function Projects() {
  return (
    <div className="container">
      <header className="page-head">
        <h1>Projects</h1>
        <p className="lede">Software I’ve built and research I’m working on.</p>
      </header>

      <section className="section">
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(340px, 100%), 1fr))" }}>
          {projects.map((p) => (
            <article className="card project" id={p.slug} key={p.slug}>
              <div className="meta">
                <span className={`chip${p.status === "Live" ? " live" : ""}`}>{p.status}</span>
                <span className="muted">{p.category}</span>
              </div>
              <h2 style={{ fontSize: "1.3rem" }}>{p.title}</h2>
              <p>{p.summary}</p>
              {p.details && (
                <ul>
                  {p.details.map((d) => <li key={d}>{d}</li>)}
                </ul>
              )}
              {p.link && (
                <p><a href={p.link.href} rel="noopener">{p.link.label} →</a></p>
              )}
              <div className="tags">
                {p.stack.map((s) => <span className="chip plain" key={s}>{s}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
